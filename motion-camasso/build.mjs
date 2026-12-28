import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
for (const [js, html, out] of [['main', 'index', 'outsourcing'], ['film', 'film', 'manutencao']]) {
  const r = await build({ entryPoints: [`src/${js}.js`], bundle: true, minify: true, format: 'iife', write: false, loader: { '.png': 'dataurl', '.glb': 'binary' } });
  const code = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
  writeFileSync(`${out}.html`, readFileSync(`src/${html}.html`, 'utf8').replace('/*BUNDLE*/', () => code));
}
