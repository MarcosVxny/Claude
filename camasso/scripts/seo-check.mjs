// Confere o SEO do build (out/). Uso, depois do `npx next build`:  node scripts/seo-check.mjs
// Falha com: título/descrição repetidos ou fora do tamanho, h1 diferente de 1, canonical errado, link interno quebrado,
// página fora do sitemap ou sem nenhum link apontando para ela, e texto principal repetido entre páginas.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "../out");
const HOST = "https://www.camasso.com.br";
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const dec = (s) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const sitemap = readFileSync(join(OUT, "sitemap.xml"), "utf8");
const err = [];
const warn = [];
const by = { título: new Map(), descrição: new Map() };
const linked = new Map();
const paras = new Map();
const pages = [];

for (const f of walk(OUT).filter((f) => f.endsWith("index.html"))) {
  const path = "/" + relative(OUT, f).replace(/index\.html$/, "");
  if (/^\/(_not-found|404|solucoes)\/$/.test(path)) continue; // /solucoes/ só redireciona
  const html = readFileSync(f, "utf8");
  const body = html.replace(/<script[\s\S]*?<\/script>/g, "");
  const title = dec(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
  const desc = dec(html.match(/<meta name="description" content="(.*?)"/)?.[1] ?? "");
  pages.push(path);
  for (const [k, v] of [["título", title], ["descrição", desc]]) {
    if (by[k].has(v)) err.push(`${k} repetido: ${path} e ${by[k].get(v)}`);
    by[k].set(v, path);
  }
  if (title.length < 20 || title.length > 62) err.push(`título com ${title.length} caracteres: ${path}`);
  if (desc.length < 100 || desc.length > 165) err.push(`descrição com ${desc.length} caracteres: ${path}`);
  const h1 = body.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) err.push(`${h1} h1: ${path}`);
  if (html.match(/<link rel="canonical" href="(.*?)"/)?.[1] !== HOST + path) err.push(`canonical errado: ${path}`);
  if (!sitemap.includes(`<loc>${HOST}${path}</loc>`)) err.push(`fora do sitemap: ${path}`);
  if (/<img(?![^>]*\balt=)[^>]*>/.test(body)) err.push(`imagem sem alt: ${path}`);
  for (const [, h] of body.matchAll(/<img[^>]*?src="(\/[^"]+)"/g)) if (!existsSync(join(OUT, decodeURIComponent(h)))) err.push(`foto que não existe em ${path}: ${h}`);
  // links do conteúdo (sem menu e rodapé, que estão em todas as páginas)
  const main = body.replace(/<header[\s\S]*?<\/header>/g, "").replace(/<footer[\s\S]*?<\/footer>/g, "");
  for (const [, h] of body.matchAll(/href="(\/[^"#?]*)/g)) {
    const file = join(OUT, decodeURIComponent(h));
    if (!existsSync(h.endsWith("/") ? join(file, "index.html") : file)) err.push(`link quebrado em ${path}: ${h}`);
    if (h.endsWith("/") === false && !/\.\w+$/.test(h)) err.push(`link sem barra no fim em ${path}: ${h}`);
  }
  for (const [, h] of main.matchAll(/href="(\/[^"#?]*)/g)) if (h !== path) linked.set(h, (linked.get(h) ?? 0) + 1);
  for (const [, p] of main.matchAll(/<p[^>]*>([^<]{140,})<\/p>/g)) paras.set(p, [...(paras.get(p) ?? []), path]);
}
for (const p of pages) if (!linked.has(p) && !/^\/$|politica|termos/.test(p)) warn.push(`só o menu leva a: ${p}`);
for (const [p, list] of paras) if (new Set(list).size > 3) warn.push(`parágrafo igual em ${new Set(list).size} páginas: "${dec(p).slice(0, 90)}…"`);

warn.forEach((w) => console.log("aviso:", w));
console.log(`${pages.length} páginas conferidas, ${err.length} erros, ${warn.length} avisos`);
if (err.length) {
  err.forEach((e) => console.error("ERRO:", e));
  process.exit(1);
}
