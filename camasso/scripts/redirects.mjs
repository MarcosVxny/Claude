// Gera public/.htaccess (Apache da Locaweb) a partir de seo/redirects.json e confere o build.
// Uso, depois do `npx next build`:  node scripts/redirects.mjs
// - Cada URL antiga vira um 301 direto para a página nova (um salto só, sem cadeia).
// - Falha se algum destino não existir em out/ (página que sumiu ou link digitado errado).
import { existsSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const HOST = "https://www.camasso.com.br";
const { redirects } = JSON.parse(readFileSync(join(ROOT, "seo/redirects.json"), "utf8"));

const esc = (s) => s.replace(/[.+*?^$()[\]{}|\\]/g, "\\$&");
const errors = [];
const seen = new Set();
const rules = [];

for (const { de, para } of redirects) {
  if (seen.has(de)) errors.push(`URL antiga repetida: ${de}`);
  seen.add(de);
  const from = de.replace(/^\//, "");
  // /catalogos -> /catalogos/ só sem a barra (com a barra já é a página nova: senão vira loop)
  const sameDir = para === `${de}/`;
  rules.push(`RewriteRule ^${esc(from)}${sameDir ? "" : "/?"}$ ${HOST}${para} [R=301,L,NE]`);
  if (existsSync(join(ROOT, "out"))) {
    const file = para.endsWith("/") ? `out${para}index.html` : `out${para}`;
    if (!existsSync(join(ROOT, file))) errors.push(`destino não existe no build: ${de} -> ${para}`);
    // uma URL antiga não pode engolir uma página do site novo
    if (!sameDir && existsSync(join(ROOT, `out${de}/index.html`)) && de !== "/solucoes") errors.push(`${de} é uma página do site novo e está sendo redirecionada`);
  }
}

const htaccess = `# Site Camasso (Next.js estático). Gerado por scripts/redirects.mjs a partir de seo/redirects.json: não editar à mão.
Options -MultiViews -Indexes
DirectorySlash Off
DirectoryIndex index.html
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
RewriteEngine On

# 1. URLs do site antigo -> páginas novas (301 direto para https://www, um salto só)
${rules.join("\n")}

# 2. Arquivos antigos: catálogo em PDF que não existe mais, drivers e certificados
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^catalogos/.+\\.pdf$ ${HOST}/catalogos/ [R=301,L]
RewriteRule ^help-desk/ ${HOST}/suporte/drivers/ [R=301,L]
RewriteRule ^(certificacoes|imagens/pdf)/ ${HOST}/quem-somos/ [R=301,L]
RewriteRule ^pdf/ ${HOST}/catalogos/ [R=301,L]
RewriteRule ^informacoes/ ${HOST}/blog/ [R=301,L]

# 3. Pasta sem barra no fim (/insumos/pulseiras) -> com barra, já em https://www (o DirectorySlash do
#    Apache faria isso passando por http, por trás do nginx da Locaweb)
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^(.+[^/])$ ${HOST}/$1/ [R=301,L,NE]

# 4. Domínio único: www e https. A Locaweb tem um nginx na frente do Apache: o https chega como
#    X-Forwarded-Proto, por isso as duas condições (sem isso a regra entraria em loop).
RewriteCond %{HTTP_HOST} !^www\\. [NC]
RewriteRule ^(.*)$ ${HOST}/$1 [R=301,L,NE]
RewriteCond %{HTTPS} off
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteRule ^(.*)$ ${HOST}/$1 [R=301,L,NE]
</IfModule>

<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType text/html "access plus 0 seconds"
ExpiresByType image/webp "access plus 1 year"
ExpiresByType image/png "access plus 1 year"
ExpiresByType image/jpeg "access plus 1 year"
ExpiresByType application/javascript "access plus 1 year"
ExpiresByType text/css "access plus 1 year"
ExpiresByType font/woff2 "access plus 1 year"
ExpiresByType video/mp4 "access plus 1 year"
ExpiresByType model/gltf-binary "access plus 1 year"
</IfModule>

<IfModule mod_mime.c>
AddType model/gltf-binary .glb
AddType font/woff2 .woff2
</IfModule>
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css text/plain application/javascript text/javascript application/json image/svg+xml model/gltf-binary
</IfModule>
`;

writeFileSync(join(ROOT, "public/.htaccess"), htaccess);
if (existsSync(join(ROOT, "out"))) copyFileSync(join(ROOT, "public/.htaccess"), join(ROOT, "out/.htaccess"));
console.log(`${redirects.length} redirecionamentos escritos em public/.htaccess`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
