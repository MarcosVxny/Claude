# Site Camasso (fase 1: home)

Layout base: estrutura do site Simpress (header, herói, cards, segmentos, slider, formulário, rodapé),
com estilo Hypper e margens largas. Conteúdo: site atual da Camasso.

## Rodar
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera a pasta out/ (site estático)
```

## Onde mudar o quê
- **Textos, produtos, contatos, links, FAQ, certificações:** `src/components/sections/data.ts` (único arquivo).
- **Cores, fontes, margens, botões, cards:** `src/app/globals.css` (classes `cm-*`).
- **Imagens:** `public/img/` e `public/certificacoes/`.

## Formulário de contato
Sem backend: ao enviar, abre o WhatsApp da Camasso com a mensagem pronta (nome, empresa, interesse etc.).
Para enviar também para e-mail/Ticketz/n8n, troque `onSubmit` em `src/components/sections/ContactForm.tsx`.

## Falta (próximas fases)
Páginas internas (`/pulseiras/`, `/etiquetas/`, `/impressoras/`, `/servicos/<slug>/` ×74, `/catalogos/`, `/faq/`,
`/suporte/`, etc.) mantendo as mesmas URLs do site atual para não perder SEO. Até lá, os links apontam para elas e dão 404.
