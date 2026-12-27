---
name: camasso-site
description: Atualiza o site da Camasso (pasta camasso/, Next.js) seguindo o padrão visual e de estrutura já aprovado pelo Marcos: seções da home, regra de títulos, espaçamento, cores, animações. Usar quando pedirem para ajustar, criar ou entregar qualquer parte do site da Camasso. Ao terminar, a própria skill se atualiza com as novas regras.
---

# Skill: site da Camasso

Projeto: `camasso/` neste repositório (Next 16 App Router, `output: "export"`, `trailingSlash`, React 19, Tailwind v4, lucide-react, Inter). Branch de trabalho: a que a sessão indicar (nunca criar PR sem pedido). Idioma: português do Brasil. O Marcos quer ver o resultado, não explicações longas.

## Fluxo padrão de cada pedido
1. Ler o arquivo da seção em `camasso/src/components/sections/` antes de editar. Textos e dados ficam em `data.ts`; imagens em `camasso/public/img/`.
2. Editar. Seguir o mockup do Marcos **à risca** quando houver (ele já reclamou de desvio). Em dúvida real, escolher o mais próximo do mockup e dizer o que foi interpretado.
3. Rodar `bash .claude/skills/camasso-site/scripts/entrega.sh vNN` (tsc + build + zip). Para ver o resultado: `node .claude/skills/camasso-site/scripts/shot.js camasso/out / <saida.png> 1920 1` (também 390 para celular). Olhar a imagem antes de dizer que está pronto.
4. Commitar com os trailers da sessão, dar push na branch, enviar o zip (`camasso-site-fase1-vNN.zip`, numeração sequencial) com `SendUserFile`. Manter `git status` limpo (zips ficam na pasta de rascunho, nunca no repositório).
5. **Atualizar esta skill** (seção "Regras aprovadas" e "Estado atual") se o pedido criou ou mudou uma regra. Commitar junto.

Na resposta: dizer o que mudou, o que foi verificado (e em que largura) e o que não foi. Não afirmar que o celular ou animações foram vistos se não foram.

## Regras aprovadas (não quebrar)
- **Cores**: verde `#0fb34b` (`cm-green`), verde botão `#008542` (`cm-green-dark`), escuro `#0a2a2a` (`cm-dark`), rodapé `#061f1e`, fundo `#f4f8f6` (`cm-muted`). O site inteiro usa o fundo cinza-esverdado `cm-muted`; sem alternar branco/cinza entre seções. Sem pastéis aleatórios; cards brancos sobre o fundo.
- **Títulos de seção**: componente `SectionTitle` (parte em destaque verde, negrito + resto em cinza, alinhado à esquerda na margem do container). Variantes: `description` (texto abaixo, máx. 50% da largura, no máximo 2 linhas), `aside` (conteúdo à direita), `center` e `big` (Outsourcing). Nunca criar `h2` solto fora desse padrão sem pedido.
- **Descrições sob título**: curtas (≈ 2 linhas), nunca com palavra solta na última linha.
- **Margens**: `.cm-container` (gutter `clamp(15px,4.1vw,78px)`). Carrosséis têm o primeiro card alinhado à margem (`scrollPaddingInline`) e o último cortado na borda.
- **Altura das seções**: toda `.cm-section` tem min-height 90svh com conteúdo centralizado na vertical.
- **Espaçamento vertical**: `.cm-section` com padding 34px (mobile) / 46px (desktop); primeira seção após o Hero e última antes do rodapé com respiro maior. Setas de carrossel ficam dentro do respiro (`lg:-mb-12`), sem aumentar o espaço.
- **Sem**: etiquetas/“eyebrow” acima de títulos, gamificação, barras de progresso, temporizadores, textura exagerada, numeração em círculo, “Fase”.
- **Header**: fixo, transparente sobre o Hero (texto branco); ao rolar vira uma pílula compacta de vidro branco, centralizada (máx. 1180px, menor altura); logo isolada à esquerda, menu à direita; “Contato” com submenu (Suporte, Área do cliente, Trabalhe conosco); sem barra de horário.
- **Hero**: vídeo em loop (1080p, 60 fps, ~18 MB; reprocessado do original 720p/24fps, que é o único arquivo-fonte: para nitidez real, pedir o vídeo original do drone em 4K) com overlay e só o botão “Conhecer soluções” + botão de pausa. Sem textos rotativos.
- **Animações**: entrada ao rolar via `data-reveal` (+ `ScrollReveal`), cards com `data-reveal="card"`, linha do tempo com luz correndo. **Sem** efeito de subir no hover dos cards (causava tremor ao rolar). Respeitar `prefers-reduced-motion`.
- **Texto da empresa**: primeira pessoa do plural (“Somos…”, “Atendemos…”).
- **Dados reais**: WhatsApp +55 11 97536-1817, tel. (11) 5567-7200, comercial@camasso.com.br, Estrada dos Romeiros 2008, Vila São Silvestre, Barueri-SP 04378-000, CNPJ 10.822.670/0001-47, seg–sex 8h–18h, área do cliente https://camasso.tomticket.com/, vagas https://www.linkedin.com/company/camasso/jobs/. Fundação 2006. Não inventar dados novos; marcar rascunho quando for texto de exemplo.

## Ordem da home (`app/page.tsx`)
Header → Hero (vídeo) → Soluções (carrossel Apple, 9 cards 4:5) → Segmentos (carrossel estilo Apple TV, 11 banners 16:9; título + descrição + 8 ícones decorativos à direita) → Outsourcing (título grande central + descrição + banner de imagem) → Quem somos (centralizado como o Outsourcing: título grande, descrição, vídeo do YouTube, parágrafo, 3 números e botão; antes era 3 blocos estilo Hypper: texto à esquerda + vídeo do YouTube (dSWs_wKD3kk) à direita no lugar da fachada, com 3 mini-números (20 anos, 2.500+ clientes, 800+ parceiros) e botão “Ver nossa história” → #historia; (seção AboutValues, depois da linha do tempo:) “Nossos valores” centralizado (Eficiência, Segurança, Inovação) com descrição centralizada abaixo dos cards e 6 fotos reais inclinadas ao redor (3 de cada lado, em public/img/valores/; no celular viram grade 3x2); mapa do Brasil só quando houver dados das cidades) → Linha do tempo logo após o primeiro bloco do Quem somos (título “Linha do tempo. Vinte anos evoluindo.” + descrição centralizados; 10 marcos 2006–2026, sem painel: só a linha verde sobre o fundo; automático: ao chegar na seção começa em 2006 e avança a cada 5s em loop; mouse/foco/clique numa data pausa e mostra ela; ao sair volta para 2006 e reinicia; fora da tela nada ativo (sem automático com prefers-reduced-motion), anos alternando acima/abaixo; hover ou clique no ano mostra card branco acima) → Blog (cards de exemplo) → Contato (texto + formulário que monta mensagem de WhatsApp) → Rodapé.

## Estado atual / pendências
- Outsourcing com banner real (public/img/outsourcing) e texto + botão “Saiba mais” sobre a imagem, como em Segmentos (texto rascunho). Blog com fotos reais (public/img/blog), textos de exemplo e link `/blog/` inexistente.
- Páginas internas não criadas: /pulseiras/, /etiquetas/, /ribbons/, /unitarizacao/, /pdvs/, /totens/, /telas-interativas/, /notebooks/, /impressoras/, /produtos/, /catalogos/, /faq/, /suporte/, /certificacoes/, /servicos-camasso/, /servicos/<slug>/ (74 do site antigo, manter URLs por SEO).
- FAQ e selos ISO saíram da home (componentes `FaqAndSeals.tsx`, `FeaturedSlider.tsx` mantidos, sem uso). Missão/Visão/Valores saíram do “Quem somos”.
- Formulário só abre WhatsApp (sem backend). Fonte é Inter (a do Hypper não foi usada).
- Última versão entregue: v79.

## Ferramentas
- `scripts/shot.js <pasta-out> <url> <png> <largura> <1=página inteira>`: captura estática com Playwright (mapeia `local.test` para a pasta `out/`; sem servidor). O vídeo do Hero aparece só como pôster no Chromium headless.
- `scripts/entrega.sh vNN`: `tsc --noEmit`, `next build` e zip em `$SCRATCH` (padrão `/tmp/claude-0/s/242978703464/scratchpad`) sem `node_modules`, `.next`, `out`.

- **Linha do tempo, saída do mouse**: ao tirar o mouse de uma data, ela continua selecionada por 5s; só depois volta para 2006 e retoma o automático (nunca volta na hora).

- **Tamanho dos títulos (padrão único)**: todo h2 de seção tem 34px (mobile) / 44px (sm) / 56px (lg), igual ao “Quem somos”. Não existe mais a variação `big`. Descrição: 17px (mobile) / 19px (lg), máx. 720px quando centralizada.

- **Sem botão flutuante do WhatsApp** ("Fale com a gente"): removido a pedido. O WhatsApp fica no menu e no contato.

- **Faixa em degradê (`.cm-band`, em page.tsx)**: do Outsourcing até “Nossos valores” (inclui Quem somos e Linha do tempo) o fundo é um degradê verde (`#f4f8f6` → verde → `#f4f8f6`) e os textos ficam escuros/pretos (regras em globals.css). As seções dentro da faixa não têm `bg-cm-muted`. Blog e o resto voltam ao fundo `cm-muted`.
- **Outsourcing**: título, banner (imagem + “Saiba mais”) e 5 cards (Impressoras, Totens Auto, PDVs, Notebooks, Telas Interativas). No desktop, o card sob o mouse se expande (flex-grow) e mostra foto + texto; fechado mostra só o nome na vertical, em tons de verde. No mobile os cards ficam empilhados já com foto. Não usar `data-reveal="card"` nesses `li` (quebra a transição).
- **Nossos valores**: foto da sede (`/img/valores/fundo-fachada.webp`, enviada pelo Marcos já sem fundo e com blur, PNG/WebP com transparência) ao fundo, `object-cover object-bottom`, sem blur/opacidade extra no CSS.
- **Cores do degradê (atualiza a regra da faixa)**: `#01c25d` → `#00635a` → `#012a27` (vertical, de cima para baixo). A faixa termina em corte seco para o fundo claro do Blog, sem degradê de volta ao branco. Texto escuro só no Outsourcing; de Quem somos até Valores, texto branco. Cards de valores com anel branco sutil para não sumirem no fundo escuro.
- **Degradê da faixa, topo e base**: o topo entra suave a partir do fundo claro (`#f4f8f6` → `#01c25d` → `#00635a` → `#012a27`); só o final é corte seco. Os 3 números do Quem somos são cards verdes (`cm-green`) com texto escuro.
- **Faixa em degradê (versão atual, vale sobre as anteriores)**: só duas cores, `#00635a` e `#012a27` (sem o verde `#01c25d`), com grid de pontos brancos por cima. A faixa `.cm-band` começa nos CARDS do Outsourcing (componente `OutsourcingCards`), não no título: título e banner do Outsourcing ficam no fundo claro. Entra suave a partir do claro e termina em corte seco antes do Blog. Texto branco dentro da faixa.
- **Nossos valores**: cards maiores (min 300px de altura, 1040px de largura no 2xl) e a foto da sede ocupando a seção inteira e subindo ~65% sobre a seção de cima, por trás do conteúdo (`-z-10`, faixa com `isolate`).
- **Ritmo dentro da faixa `.cm-band`**: as seções não têm altura mínima de 90svh nem centralização vertical; todas usam o mesmo respiro vertical (`clamp(64px, 7vw, 112px)`). A regra de 90svh vale só fora da faixa. Cards de Nossos valores: grandes (min 360px), sem contorno; Inovação em teal `#0e8c7d` para não sumir no fundo escuro.
- **Cards de Nossos valores (cores)**: família de teals da marca, do mais claro ao mais escuro (`#12907d`, `#0b7567`, `#065a50`), com uma barra verde `#2bd47f` no topo de cada um. Sem verdes vivos nem preto.
- **Como funciona** (`HowItWorks.tsx`, id `como-funciona`): logo depois dos cards do Outsourcing, dentro da faixa. 5 etapas circulares ligadas por uma linha (Conversa, Proposta, Instalação, Operação, Suporte), ícone lucide + número em selo verde `#2bd47f`; no mobile vira lista vertical. Textos são rascunho a partir do que o Outsourcing já promete; trocar se o Marcos passar o processo real.
- **SEM degradê (vale sobre todas as regras de degradê acima)**: duas zonas lisas com corte seco. `.cm-zone-light` (Outsourcing, cards, Como funciona) em `#f4f8f6` com texto escuro; `.cm-band` (Quem somos, Linha do tempo, Nossos valores) em `#012a27` com texto branco. A cor muda quando começa o “Quem somos”. As duas zonas têm grid de linhas horizontais e verticais (64px) a 15% de opacidade (escuro na zona clara, branco na escura). Mesmo respiro vertical entre as seções das zonas.
- **Grid das zonas (atualiza a regra anterior)**: linhas a 8% de opacidade (não 15%), com leve blur (0.7px) e esmaecimento nos primeiros 320px de cada zona (entra em gradiente). Fica em `::before` de `.cm-zone-light` e `.cm-band`.
- **Vamos até você (substitui o banner do Outsourcing)**: animação 3D em scroll enviada pelo Marcos (carro da Camasso indo até “Sua empresa”, 700vh de rolagem). Componente `VamosAteVoce.tsx` (id `outsourcing`, usado pelo atalho do Hero) + `vamos.css` (escopo `#vamos`) + `public/outsourcing/vamos.js` (three.js embutido, ~630KB, carregado só quando a seção chega perto da tela). O script original foi alterado em 2 pontos: progresso da animação calculado pelo `#track` (e não pela página inteira) e o título “Outsourcing” trocado por “Vamos até você”. O fonte original do Marcos é `outsourcing.html`; se ele mandar versão nova, repetir esses dois ajustes. `.cm-zone-light` usa `overflow: clip` (com `hidden` o `position: sticky` quebra). O título/descrição/banner antigos do Outsourcing foram removidos; os 5 cards continuam logo depois.
- **Vamos até você, ajustes**: o título “Outsourcing” + descrição voltam acima da animação (a animação substitui só o banner). Um gradiente `#lead-in` (claro → transparente) no topo do `#track` faz a ponte entre o fundo claro e a cena e rola junto com a página. A cena não tem mais fundo cinza próprio ao redor (`#vamos` transparente): quando a animação encolhe no fim do scroll, o entorno é o fundo claro com grid dos cards do Outsourcing. A subfrase dentro da cena foi trocada para “Equipamento, manutenção e suporte em um só contrato” (para não repetir a descrição de cima), editada direto em `public/outsourcing/vamos.js`.
- **Sem texto dentro da animação**: o título “Vamos até você” e a subfrase foram removidos da cena (`headline:""` em `public/outsourcing/vamos.js`). O título da seção é só “Outsourcing” + descrição, acima da animação.
