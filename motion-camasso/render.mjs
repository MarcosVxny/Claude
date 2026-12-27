// Gera outsourcing.mp4 (16 s, 30 fps) a partir de outsourcing.html
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { resolve } from 'node:path';

const FPS = 30, SECONDS = 16, stills = process.argv[2];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on('pageerror', e => { console.error(e); process.exit(1); });
await page.goto('file://' + resolve('outsourcing.html') + '?capture');
await page.waitForFunction(() => window.ready);

if (stills) {
  for (const p of [0, .1, .22, .34, .55, .72, .86, 1]) {
    await page.evaluate(p => window.seek(p), p);
    await page.screenshot({ path: `${stills}/p${String(Math.round(p * 100)).padStart(3, '0')}.png` });
  }
} else {
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'outsourcing.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  const N = FPS * SECONDS;
  for (let f = 0; f < N; f++) {
    // 0,6 s parado no começo e 1,4 s no fim
    const p = Math.min(1, Math.max(0, (f / FPS - .6) / (SECONDS - 2)));
    await page.evaluate(p => window.seek(p), p);
    if (!ff.stdin.write(await page.screenshot({ type: 'jpeg', quality: 93 }))) await once(ff.stdin, 'drain');
  }
  ff.stdin.end();
  await once(ff, 'close');
}
await browser.close();
