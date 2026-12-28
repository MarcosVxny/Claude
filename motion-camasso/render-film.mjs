// Gera manutencao.mp4 (15 s, 30 fps, 1920x1080) a partir de manutencao.html
// FROM=<quadro> gera só a partir daquele quadro
// --celular gera manutencao-celular.mp4 (1080x1920, em pé)
// Com argumentos: node render-film.mjs <pasta> <t1> <t2> ... salva só esses instantes
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { resolve } from 'node:path';

const args = process.argv.slice(2), tall = args.includes('--celular'), [WW, HH] = tall ? [1080, 1920] : [1920, 1080];
const [dir, ...times] = args.filter(a => a !== '--celular'), FPS = 30, N = 15 * FPS, WORKERS = 3, FROM = +(process.env.FROM ?? 0);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const open = async (width, height) => {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('pageerror', e => { console.error(e); process.exit(1); });
  await page.goto('file://' + resolve('manutencao.html') + '?capture');
  await page.waitForFunction(() => window.ready);
  return page;
};
if (dir) {
  const page = await open(WW / 1.5, HH / 1.5);
  for (const t of times) { await page.evaluate(t => window.seek(t), +t); await page.screenshot({ path: `${dir}/t${(+t).toFixed(2).padStart(5, '0')}.png` }); }
} else {
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-crf', '18', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', tall ? 'manutencao-celular.mp4' : 'manutencao.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  const pages = await Promise.all(Array.from({ length: WORKERS }, () => open(WW, HH)));
  for (let f = FROM; f < N; f += WORKERS) {
    const shots = await Promise.all(pages.map(async (p, k) => { if (f + k >= N) return; await p.evaluate(t => window.seek(t), (f + k) / FPS); return p.screenshot({ type: 'jpeg', quality: 95 }); }));
    for (const s of shots) if (s && !ff.stdin.write(s)) await once(ff.stdin, 'drain');
  }
  ff.stdin.end(); await once(ff, 'close');
}
await browser.close();
