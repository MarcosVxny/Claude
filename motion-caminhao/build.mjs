import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
const out = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', write: false });
const js = out.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
writeFileSync('caminhao.html', readFileSync('src/index.html', 'utf8').replace('/*BUNDLE*/', () => js));
