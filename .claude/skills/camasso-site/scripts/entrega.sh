#!/usr/bin/env bash
# Uso: entrega.sh v47   -> checa tipos, compila e gera camasso-site-fase1-v47.zip fora do repositório.
set -euo pipefail
V="${1:?informe a versão, ex.: v47}"
ROOT="$(git rev-parse --show-toplevel)"
OUT="${SCRATCH:-/tmp/claude-0/s/242978703464/scratchpad}"
cd "$ROOT/camasso"
npx tsc --noEmit
npx next build 2>&1 | grep -iE "compiled|error|failed" || true
node scripts/redirects.mjs
node scripts/seo-check.mjs
cd "$ROOT"
ZIP="$OUT/camasso-site-fase1-$V.zip"
rm -f "$ZIP"
zip -qr "$ZIP" camasso -x 'camasso/node_modules/*' 'camasso/.next/*' 'camasso/out/*'
echo "zip: $ZIP ($(du -h "$ZIP" | cut -f1))"
git status --short | head -5
