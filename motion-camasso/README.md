# Camasso: motion do Outsourcing

O scroll leva o Dolphin Mini adesivado pela cidade até o cliente.

- `outsourcing.html`: página interativa (abre direto no navegador).
- `outsourcing.mp4`: a mesma animação em vídeo (16 s, 1280×720).
- `manutencao.mp4` / `manutencao.html`: vídeo de 15 s (1920×1080, sem áudio) com o técnico fazendo a manutenção; termina na TV com "Tudo funcionando". `manutencao-celular.mp4` é a versão em pé (1080×1920), e o HTML troca sozinho para esse enquadramento em telas em pé (campo `p` de cada corte em `src/film.js`). Gerado por `npm run video:manutencao`; cenas e cortes em `src/film.js` e `src/room.js`, equipamentos em `src/products.js`, pessoas em `src/people.js`.
- `pessoas/`: modelos realistas do técnico e da cliente (`.glb`) e o script `gerar.py`, que os cria a partir da biblioteca MakeHuman (malha, peles, cabelos e roupas; o projeto MakeHuman declara esses arquivos como CC0, uso livre inclusive comercial). Rosto, roupa e cores se mudam no fim do script.
- Textos e cores: `CONFIG` no topo de `src/main.js`. Carro e adesivagem: `src/car.js`.

Depois de editar: `npm install` e `npm run video` (precisa de ffmpeg e do Chromium do Playwright).
