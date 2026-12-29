# Migração do camasso.com.br para o site novo, sem perder o Google

Levantamento feito em 29/12/2026 a partir dos sitemaps do site oficial (`sitemap-pages.xml` e `sitemap-services.xml`): **119 URLs**, sendo a home, 40 páginas de produto e institucionais, e 78 páginas de palavra-chave em `/servicos/...`.

## A estratégia

1. **O site novo entra inteiro, com a estrutura nova.** Nenhuma página nova muda de endereço por causa do antigo.
2. **Toda URL antiga ganha um redirecionamento 301 direto para a página nova mais parecida.** O 301 diz ao Google "esta página mudou de endereço para sempre" e passa a autoridade dela para o destino. Sempre um salto só (nada de A → B → C), sempre para `https://www.camasso.com.br/...` com a barra no fim.
3. **Produto vai para produto, categoria para categoria.** Ex.: `/pulseira-premium` → `/insumos/pulseiras/pulseira-premium-adulto/`; `/pulseiras` → `/insumos/pulseiras/`.
4. **As 78 páginas `/servicos/...` vão para a página que responde aquela busca:** aluguel e locação → Outsourcing; "pulseira para bebê / recém-nascido" → Pulseira Neonatal; "protocolo de Manchester" → artigo do blog sobre classificação de risco; "impressora para pulseira" → GS-2208D; e assim por diante.
5. **Arquivos antigos também:** PDF de catálogo que não existe mais → página Catálogos; `/help-desk/*` (drivers antigos) → Suporte > Drivers; `/certificacoes/*` → Quem somos.
6. **Canonical em todas as páginas novas** (já incluído), apontando para o endereço oficial de cada uma.

Tudo isso está no arquivo `.htaccess`, que é gerado a partir de `seo/redirects.json` com `node scripts/redirects.mjs`. O script também confere se cada destino existe no build. Testado num Apache local: as 118 URLs antigas fazem um único 301 e chegam numa página que abre.

## Passo a passo no dia da troca

1. **Antes:** baixar pelo FTP uma cópia inteira do `public_html` atual (inclusive o `.htaccess` antigo). É a volta de segurança.
2. **Antes:** no Google Search Console, exportar "Desempenho > Páginas" dos últimos 12 meses. Serve para conferir quais URLs antigas trazem cliques e acompanhar depois.
3. Gerar o build (`npx next build` e `node scripts/redirects.mjs`) e subir **o conteúdo da pasta `out/`** para o `public_html`, substituindo o site antigo. O `.htaccess` novo vai junto.
4. Testar na hora, no navegador: a home, 3 ou 4 URLs antigas (ex.: `/pulseira-premium`, `/servicos/aluguel-impressoras-sp`, `/catalogos`) e o formulário.
5. No Search Console: enviar o sitemap novo (`https://www.camasso.com.br/sitemap.xml`) e remover os antigos (`sitemap-pages.xml` e `sitemap-services.xml`). Usar "Inspecionar URL" nas páginas principais e pedir indexação.
6. **Manter o `.htaccess` com os 301 para sempre** (no mínimo 1 ano). Tirar os redirecionamentos devolve as URLs antigas como erro 404.
7. Acompanhar o Search Console por 4 a 8 semanas. Oscilação nas primeiras semanas é normal; o que importa é a tendência.

## Decisões que valem a sua confirmação

- **`/solucoes`, `/produtos` e `/faq` vão para a home.** No site antigo eram vitrines gerais e não há uma página nova equivalente. Se preferir, dá para criar uma página de FAQ e uma vitrine com todos os produtos.
- **`/certificacoes` vai para Quem somos**, porque as certificações saíram do site.
- **As páginas `/servicos/...` deixam de existir** (viram 301). No site antigo o texto delas é carregado só por JavaScript e é quase igual de uma para outra. Se o Search Console mostrar que alguma traz muitos cliques, ela pode virar um artigo do blog com aquele tema.

## Páginas principais (40)

| URL antiga | Título no site antigo | Vai para (301) |
|---|---|---|
| `/catalogos` | Catálogos | `/catalogos/` |
| `/suporte` | Suporte Tecnico | `/suporte/` |
| `/certificacoes` | Certificacoes ISO | `/quem-somos/` |
| `/faq` | FAQ | `/` |
| `/solucoes` | Solucoes em Impressao e Identificacao | `/` |
| `/produtos` | Produtos | `/` |
| `/servicos-camasso` | Outsourcing de Impressão e Identificação | `/solucoes/outsourcing/` |
| `/servicos-informacoes` | Informacoes sobre Servicos | `/blog/` |
| `/embalagem-de-unitarizacao` | Embalagem de Unitarização de Medicamentos | `/insumos/unitarizacao/embalagem-unitarizacao/` |
| `/embalagem-mea-modul` | Embalagem de Unitarização para Mea Modul | `/insumos/unitarizacao/compatibilidade-mea-modul/` |
| `/embalagem-sisnacmed` | Embalagem de Unitarização para SisnacMed | `/insumos/unitarizacao/compatibilidade-sisnacmed/` |
| `/unitarizacao` | Embalagens de Unitarização de Medicamentos | `/insumos/unitarizacao/` |
| `/etiquetas` | Etiquetas Térmicas Autoadesivas | `/insumos/etiquetas/` |
| `/ribbons` | Ribbons para Impressão Térmica: Cera, Misto e Resina | `/insumos/ribbons/` |
| `/ribbon-cera` | Ribbon Cera para Transferência Térmica | `/insumos/ribbons/ribbon-cera/` |
| `/ribbon-misto` | Ribbon Misto Cera-Resina | `/insumos/ribbons/ribbon-misto/` |
| `/ribbon-resina` | Ribbon Resina de Alta Resistência | `/insumos/ribbons/ribbon-resina/` |
| `/pulseiras` | Pulseiras de Identificação Hospitalar | `/insumos/pulseiras/` |
| `/pulseira-premium` | Pulseira Premium de Identificação Hospitalar | `/insumos/pulseiras/pulseira-premium-adulto/` |
| `/pulseira-neonatal` | 301 Moved Permanently | `/insumos/pulseiras/pulseira-premium-neonatal/` |
| `/pulseira-soft` | Pulseira Soft Hipoalergênica para Internação | `/insumos/pulseiras/pulseira-soft/` |
| `/pulseira-cartucho` | Pulseira Cartucho Z-Band para ZD510 e HC100 | `/insumos/pulseiras/pulseira-cartucho/` |
| `/pulseira-dia` | Pulseira Dia para Pronto-Atendimento | `/insumos/pulseiras/pulseira-pronto-atendimento/` |
| `/pulseira-em-folha` | Pulseira de Identificação em Folha - 29 Cores | `/insumos/pulseiras/pulseira-em-folhas/` |
| `/pulseira-em-rolo` | Pulseira em Rolo de Identificacao Hospitalar | `/insumos/pulseiras/pulseira-classificacao-em-rolo/` |
| `/pulseira-classificacao-de-risco` | Pulseira de Classificação de Risco - Protocolo de Manchester | `/insumos/pulseiras/pulseira-classificacao-em-rolo/` |
| `/impressoras` | Impressoras Térmicas: Etiquetas, Pulseiras e Cupons | `/equipamentos/impressoras-termicas/` |
| `/impressora-de-pulseira` | Impressora de Pulseiras Hospitalares | `/equipamentos/impressoras-termicas/impressora-de-pulseira-gs2208d/` |
| `/impressora-de-etiqueta` | Impressora Térmica de Etiquetas em Comodato | `/equipamentos/impressoras-termicas/impressora-de-etiqueta-ga2408t/` |
| `/impressora-industrial` | Impressora de Etiquetas Industrial de Alto Volume | `/equipamentos/impressoras-termicas/impressora-industrial-gi2408t/` |
| `/impressora-de-cupom` | Impressora Térmica de Cupom para Varejo | `/equipamentos/impressoras-termicas/impressora-de-cupom-wp80c/` |
| `/pdvs` | PDVs e Frente de Caixa: Terminais Touch Android | `/equipamentos/pdvs/` |
| `/pdv-hd280f` | PDV HD280F Terminal Touch Android | `/equipamentos/pdvs/pdv-hd280f/` |
| `/pdv-hd780pro` | PDV Pro HD780Pro Alto Desempenho | `/equipamentos/pdvs/pdv-hd780pro/` |
| `/totens` | Totens de Autoatendimento Interativos | `/equipamentos/totens/` |
| `/totem-pro` | Totem Pro de Autoatendimento Touch 4K | `/equipamentos/totens/totem-pro/` |
| `/totem-smart` | Totem Smart Compacto Android | `/equipamentos/totens/totem-smart/` |
| `/telas-interativas` | Telas Interativas 4K Touch Screen | `/equipamentos/telas-interativas/` |
| `/tela-interativa-43` | Tela Interativa 43 Polegadas 4K Touch | `/equipamentos/telas-interativas/tela-interativa-43/` |
| `/tela-interativa-grande` | Telas Interativas 65", 75" e 86" 4K | `/equipamentos/telas-interativas/tela-interativa-4k-65-75-86/` |

## Páginas de palavra-chave `/servicos/...` (78)

| URL antiga | Título no site antigo | Vai para (301) |
|---|---|---|
| `/servicos/aluguel-de-impressora-termica` | Aluguel de Impressora Térmica | `/solucoes/outsourcing/` |
| `/servicos/aluguel-de-impressoras-para-empresas` | Aluguel de Impressoras para Empresas | `/solucoes/outsourcing/` |
| `/servicos/aluguel-de-impressoras-preco-seo` | Aluguel de Impressoras Preço | `/solucoes/outsourcing/` |
| `/servicos/aluguel-impressoras-preco` | Aluguel de Impressoras com Melhor Preço | `/solucoes/outsourcing/` |
| `/servicos/aluguel-impressoras-sp` | Aluguel de Impressoras em São Paulo (SP) | `/solucoes/outsourcing/` |
| `/servicos/empresa-aluguel-impressoras-outsourcing` | Empresa de Aluguel de Impressoras | `/solucoes/outsourcing/` |
| `/servicos/empresa-impressora-termica-locacao` | Empresa de Impressora Térmica | `/solucoes/outsourcing/` |
| `/servicos/empresa-impressora-termica-sp` | Empresa de Impressora Térmica em SP | `/solucoes/outsourcing/` |
| `/servicos/impressora-termica-locacao-servico` | Impressora Térmica Locação | `/solucoes/outsourcing/` |
| `/servicos/locacao-de-impressora-preco` | Locação de Impressora Preço | `/solucoes/outsourcing/` |
| `/servicos/locacao-de-impressora-termica` | Locação de Impressora Térmica | `/solucoes/outsourcing/` |
| `/servicos/outsourcing-de-impressora-termica` | Outsourcing de Impressora Térmica | `/solucoes/outsourcing/` |
| `/servicos/tecnologia-impressora-termica-camasso` | Locação de Impressora de Etiquetas | `/solucoes/outsourcing/` |
| `/servicos/venda-e-locacao-de-impressoras-global` | Venda e Locação de Impressoras | `/solucoes/outsourcing/` |
| `/servicos/distribuidor-etiquetas-termicas` | Distribuidor de Etiquetas Térmicas | `/insumos/etiquetas/` |
| `/servicos/empresa-etiquetas-termicas-servicos` | Empresa de Etiquetas Térmicas | `/insumos/etiquetas/` |
| `/servicos/etiqueta-de-identificacao` | Etiqueta de Identificação | `/insumos/etiquetas/` |
| `/servicos/etiqueta-de-identificacao-hospitalar` | Etiqueta de Identificação Hospitalar | `/insumos/etiquetas/` |
| `/servicos/etiqueta-hospitalar` | Etiqueta Hospitalar | `/insumos/etiquetas/` |
| `/servicos/etiqueta-para-impressora-termica` | Etiqueta para Impressora Térmica | `/insumos/etiquetas/` |
| `/servicos/etiqueta-termica-onde-comprar-seo` | Etiqueta Térmica Onde Comprar | `/insumos/etiquetas/` |
| `/servicos/etiquetas-termicas-autoadesivas` | Etiquetas Térmicas Autoadesivas | `/insumos/etiquetas/` |
| `/servicos/etiquetas-termicas-insumo` | Etiquetas Térmicas | `/insumos/etiquetas/` |
| `/servicos/etiquetas-termicas-preco` | Etiquetas Térmicas Preço | `/insumos/etiquetas/` |
| `/servicos/fabrica-de-etiqueta-hospitalar` | Fábrica de Etiqueta Hospitalar | `/insumos/etiquetas/` |
| `/servicos/fabricante-etiquetas-termicas` | Fabricante Etiquetas Térmicas | `/insumos/etiquetas/` |
| `/servicos/fornecedores-de-etiquetas-termicas` | Fornecedores de Etiquetas Térmicas | `/insumos/etiquetas/` |
| `/servicos/impressao-de-etiquetas-termicas` | Impressão de Etiquetas Térmicas | `/insumos/etiquetas/` |
| `/servicos/etiquetas-couche` | Etiquetas Couché | `/insumos/etiquetas/etiqueta-couche/` |
| `/servicos/etiquetas-transferencia-termica` | Etiquetas Transferência Térmica | `/blog/termica-direta-ou-transferencia-termica/` |
| `/servicos/etiquetas-unitarizacao` | Etiquetas para unitarização de Medicamentos | `/insumos/unitarizacao/` |
| `/servicos/comprar-pulseira-de-identificacao-hospitalar` | Comprar Pulseira de Identificação Hospitalar | `/insumos/pulseiras/` |
| `/servicos/distribuidor-pulseiras-identificacao` | Distribuidor de Pulseiras de Identificação | `/insumos/pulseiras/` |
| `/servicos/empresa-pulseiras-identificacao-pacientes` | Empresa de Pulseiras de Identificação | `/insumos/pulseiras/` |
| `/servicos/fabricante-de-pulseira-de-identificacao` | Fabricante de Pulseira de Identificação | `/insumos/pulseiras/` |
| `/servicos/fabricante-de-pulseira-de-identificacao-hospitalar` | Fabricante de Pulseira de Identificação Hospitalar | `/insumos/pulseiras/` |
| `/servicos/fornecedor-de-pulseiras-de-identificacao` | Fornecedor de Pulseiras de Identificação | `/insumos/pulseiras/` |
| `/servicos/identificacao-preco` | Pulseira de Identificação Hospitalar Preço | `/insumos/pulseiras/` |
| `/servicos/pulseira-de-hospital` | Pulseira de Hospital | `/insumos/pulseiras/` |
| `/servicos/pulseira-de-identificacao` | Pulseira de Identificação | `/insumos/pulseiras/` |
| `/servicos/pulseira-de-identificacao-a-prova-dagua` | Pulseira de Identificação a Prova d'Água | `/insumos/pulseiras/` |
| `/servicos/pulseira-de-identificacao-atacado` | Pulseira de Identificação Atacado | `/insumos/pulseiras/` |
| `/servicos/pulseira-de-identificacao-hospitalar-principal` | Pulseira de Identificação Hospitalar | `/insumos/pulseiras/` |
| `/servicos/pulseira-de-identificacao-medica` | Pulseira de Identificação Médica | `/insumos/pulseiras/` |
| `/servicos/pulseira-de-identificacao-para-hospital` | Pulseira de Identificação para Hospital | `/insumos/pulseiras/` |
| `/servicos/pulseira-de-identificacao-personalizada` | Pulseira de Identificação Personalizada | `/insumos/pulseiras/` |
| `/servicos/pulseira-de-identificacao-personalizada-sao-paulo` | Pulseira de Identificação Personalizada São Paulo | `/insumos/pulseiras/` |
| `/servicos/pulseira-de-identificacao-preco` | Pulseira de Identificação Preço | `/insumos/pulseiras/` |
| `/servicos/pulseira-hospitalar` | Pulseira Hospitalar | `/insumos/pulseiras/` |
| `/servicos/pulseira-hospitalar-colorida` | Pulseira Hospitalar Colorida | `/insumos/pulseiras/` |
| `/servicos/pulseira-hospitalar-em-rolo` | Pulseira Hospitalar em Rolo | `/insumos/pulseiras/` |
| `/servicos/pulseira-identificacao-biomedical` | Pulseira de Identificação Biomedical | `/insumos/pulseiras/` |
| `/servicos/pulseira-identificacao-paciente` | Pulseira de Identificação Paciente | `/insumos/pulseiras/` |
| `/servicos/pulseira-identificacao-paciente-venda` | Pulseira de Identificação de Paciente Onde Comprar | `/insumos/pulseiras/` |
| `/servicos/pulseiras-de-identificacao-onde-comprar-em-sp` | Pulseiras de Identificação Onde Comprar em SP | `/insumos/pulseiras/` |
| `/servicos/pulseiras-de-identificacao-sp-capital` | Pulseiras de Identificação SP | `/insumos/pulseiras/` |
| `/servicos/venda-de-pulseiras-de-identificacao` | Venda de Pulseiras de Identificação | `/insumos/pulseiras/` |
| `/servicos/pulseira-hospitalar-branca` | Pulseira Hospitalar Branca | `/insumos/pulseiras/pulseira-premium-adulto/` |
| `/servicos/identificacao-hospitalar-protocolo` | Pulseira de Identificação Hospitalar Protocolo | `/blog/como-escolher-a-pulseira-de-identificacao-do-paciente/` |
| `/servicos/pulseira-de-identificacao-neonatal` | Pulseira de Identificação Neonatal | `/insumos/pulseiras/pulseira-premium-neonatal/` |
| `/servicos/pulseira-de-identificacao-para-bebe` | Pulseira de Identificação para Bebê | `/insumos/pulseiras/pulseira-premium-neonatal/` |
| `/servicos/pulseira-de-identificacao-para-recem-nascido` | Pulseira de Identificação para Recém Nascido | `/insumos/pulseiras/pulseira-premium-neonatal/` |
| `/servicos/pulseira-de-identificacao-para-recem-nascido-preco` | Pulseira de Identificação para Recém Nascido Preço | `/insumos/pulseiras/pulseira-premium-neonatal/` |
| `/servicos/pulseira-classificacao-de-risco` | Pulseira Classificação de Risco | `/blog/pulseiras-de-classificacao-de-risco-cores-na-triagem/` |
| `/servicos/pulseira-de-classificacao` | Pulseira de Classificação | `/blog/pulseiras-de-classificacao-de-risco-cores-na-triagem/` |
| `/servicos/pulseira-protocolo-de-manchester-cores` | Pulseira Protocolo de Manchester | `/blog/pulseiras-de-classificacao-de-risco-cores-na-triagem/` |
| `/servicos/impressao-de-pulseiras` | Impressão de Pulseiras | `/equipamentos/impressoras-termicas/impressora-de-pulseira-gs2208d/` |
| `/servicos/impressora-de-pulseira-hospitalar` | Impressora de Pulseira Hospitalar | `/equipamentos/impressoras-termicas/impressora-de-pulseira-gs2208d/` |
| `/servicos/impressora-para-imprimir-pulseiras` | Impressora para Imprimir Pulseiras | `/equipamentos/impressoras-termicas/impressora-de-pulseira-gs2208d/` |
| `/servicos/impressora-para-imprimir-pulseiras-de-identificacao` | Impressora para Imprimir Pulseiras de Identificação | `/equipamentos/impressoras-termicas/impressora-de-pulseira-gs2208d/` |
| `/servicos/impressora-para-pulseira-de-identificacao` | Impressora para Pulseira de Identificação | `/equipamentos/impressoras-termicas/impressora-de-pulseira-gs2208d/` |
| `/servicos/impressora-para-pulseira-de-identificacao-hospitalar` | Impressora para Pulseira de Identificação Hospitalar | `/equipamentos/impressoras-termicas/impressora-de-pulseira-gs2208d/` |
| `/servicos/impressora-para-pulseiras-geral` | Impressora para Pulseiras | `/equipamentos/impressoras-termicas/impressora-de-pulseira-gs2208d/` |
| `/servicos/impressora-termica-para-pulseiras` | Impressora Térmica para Pulseiras | `/equipamentos/impressoras-termicas/impressora-de-pulseira-gs2208d/` |
| `/servicos/impressora-de-etiqueta-termica` | Impressora de Etiqueta Térmica | `/equipamentos/impressoras-termicas/impressora-de-etiqueta-ga2408t/` |
| `/servicos/impressora-termica-codigo-de-barras` | Impressora Térmica Código de Barras | `/equipamentos/impressoras-termicas/impressora-de-etiqueta-ga2408t/` |
| `/servicos/impressora-termica-etiqueta` | Impressora Térmica Etiqueta | `/equipamentos/impressoras-termicas/impressora-de-etiqueta-ga2408t/` |
| `/servicos/impressora-termica-etiqueta-adesiva` | Impressora Térmica Etiqueta Adesiva | `/equipamentos/impressoras-termicas/impressora-de-etiqueta-ga2408t/` |
