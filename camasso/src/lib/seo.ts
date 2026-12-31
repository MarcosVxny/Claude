/**
 * Título e descrição de busca (Google) de cada página, escritos com os termos do Search Console (v141).
 * Regras: título até 60 caracteres e descrição entre 110 e 160, sempre únicos (o build falha se repetir: scripts/seo-check.mjs).
 * O nome que aparece na página (h1) não muda aqui.
 */
import type { Metadata } from "next";

type Seo = [title: string, description: string];

export const SEO: Record<string, Seo> = {
  "/": ["Camasso: pulseiras, etiquetas e impressoras térmicas", "Fabricamos pulseiras hospitalares, etiquetas e ribbons em Barueri (SP) e alugamos impressoras térmicas, totens e PDVs no estado de São Paulo."],
  "/equipamentos/": ["Impressoras, totens, PDVs e telas interativas | Camasso", "Impressoras térmicas e Epson, totens, PDVs, telas interativas e notebooks: compra em todo o Brasil ou outsourcing com suporte no estado de São Paulo."],
  "/insumos/": ["Pulseiras, etiquetas e ribbons de fábrica | Camasso", "Pulseiras de identificação, etiquetas térmicas, ribbons e embalagens de unitarização feitos em Barueri (SP) e entregues em todo o Brasil."],
  "/solucoes/outsourcing/": ["Outsourcing de impressão e equipamentos em SP | Camasso", "Impressoras, totens, PDVs e notebooks com manutenção, peças e insumos em uma mensalidade. Outsourcing atendido em todo o estado de São Paulo."],
  "/quem-somos/": ["Quem somos: a Camasso desde 2006, em Barueri (SP)", "Conheça a Camasso: desde 2006 fabricando pulseiras, etiquetas e ribbons em Barueri e cuidando dos equipamentos de quem não pode errar."],
  "/suporte/": ["Suporte técnico de impressoras em SP | Camasso", "Assistência para impressoras, totens, PDVs e telas da Camasso em todo o estado de São Paulo, com manutenção preventiva e corretiva no local."],
  "/suporte/drivers/": ["Drivers GS-2208D, GA-2408T e GI-2408T | Camasso", "Baixe drivers, firmware e utilitários das impressoras GS-2208D, GA-2408T, GI-2408T e de cupom 58 mm. Filtre pela sua impressora e instale."],
  "/catalogos/": ["Catálogos em PDF: pulseiras, etiquetas e mais | Camasso", "Baixe os catálogos em PDF de pulseiras hospitalares, etiquetas, ribbons, unitarização, impressoras, totens, PDVs e telas, com medidas e materiais."],
  "/blog/": ["Blog Camasso: guias de pulseiras, etiquetas e impressão", "Guias sobre cores de pulseira hospitalar, etiquetas, ribbons, impressoras térmicas, unitarização e outsourcing, com base nos nossos catálogos."],
  "/politica-de-privacidade/": ["Política de Privacidade | Camasso", "Como a Camasso coleta, usa e protege os dados pessoais enviados pelo site, conforme a LGPD, e como pedir a correção ou a exclusão deles."],
  "/termos-de-uso/": ["Termos de Uso | Camasso", "Regras de uso do site da Camasso: conteúdo, informações de produtos, links externos e responsabilidades de quem navega e envia formulários."],

  // ---------- Categorias ----------
  "/insumos/pulseiras/": ["Pulseira hospitalar e de identificação | Camasso", "Pulseiras de identificação hospitalar de fábrica: adulto, infantil, neonatal, classificação de risco e folha. Compare duração e material."],
  "/insumos/etiquetas/": ["Etiquetas térmicas adesivas de fábrica | Camasso", "Etiquetas térmicas em couché, BOPP e poliéster para hospital, logística, patrimônio, farmácia e indústria, na medida que você precisa."],
  "/insumos/ribbons/": ["Ribbon de cera, misto e resina | Camasso", "Ribbons para impressora de transferência térmica. Veja qual combina com a sua etiqueta: cera para papel, misto para uso geral, resina para plástico."],
  "/insumos/unitarizacao/": ["Embalagem para unitarização de medicamentos | Camasso", "Embalagens para dose unitária, com ou sem tarja, para equipamentos Opuspac, SisnacMed e Mea Modul. Fabricação própria em Barueri (SP)."],
  "/equipamentos/impressoras-termicas/": ["Impressora térmica: compra e locação em SP | Camasso", "Impressora térmica de etiqueta, pulseira e cupom. Compre com entrega no Brasil ou alugue com manutenção no estado de São Paulo."],
  "/equipamentos/impressoras-epson/": ["Impressoras Epson WorkForce Pro | Camasso", "Impressoras e multifuncionais Epson WorkForce Pro com bolsa de tinta para escritórios. Revenda Camasso e outsourcing no estado de São Paulo."],
  "/equipamentos/totens/": ["Totem de autoatendimento e check-in | Camasso", "Totens para senha, check-in, triagem e pedidos em hospitais, lojas e restaurantes. Compare o Totem PRO, de 21,5 polegadas, e o Totem Smart."],
  "/equipamentos/pdvs/": ["PDV touch com impressora integrada | Camasso", "Terminais de ponto de venda com tela touch, Android POS e impressora de cupom integrada para lojas, mercados e farmácias. Compare os modelos."],
  "/equipamentos/telas-interativas/": ["Tela interativa touch de 43 a 86 polegadas | Camasso", "Telas interativas para sala de aula, reunião e treinamento: 43 polegadas Full HD e 65, 75 ou 86 polegadas em 4K, com toque de até 40 pontos."],
  "/equipamentos/notebooks/": ["Locação e venda de notebooks para empresas | Camasso", "Notebooks para a sua equipe, em compra ou locação, com suporte da Camasso e reposição em caso de falha. Conte quantos você precisa."],

  // ---------- Pulseiras ----------
  "/insumos/pulseiras/pulseira-premium-adulto/": ["Pulseira hospitalar adulto Premium em BOPP | Camasso", "Pulseira hospitalar adulto de 24 x 270 mm, resistente a água e álcool, com lacre e duração mínima de 10 dias. Impressão térmica direta, em rolo."],
  "/insumos/pulseiras/pulseira-premium-infantil/": ["Pulseira de identificação infantil hospitalar | Camasso", "Pulseira infantil de 20 x 210 mm, macia, ajustável e resistente a água. Lacre inviolável e no mínimo 10 dias de uso para pediatria."],
  "/insumos/pulseiras/pulseira-premium-neonatal/": ["Pulseira neonatal para recém-nascido (RN) | Camasso", "Pulseira de identificação para recém-nascido, com área de 40 mm para os dados. Modelos branco, ursinho rosa e ursinho azul para maternidades."],
  "/insumos/pulseiras/pulseira-soft/": ["Pulseira hospitalar Soft, macia para internação | Camasso", "Pulseira macia e leve para adultos internados: não irrita a pele, resiste a água e suor e dura no mínimo 5 dias. Medida de 24 x 270 mm."],
  "/insumos/pulseiras/pulseira-cartucho/": ["Pulseira em cartucho para ZD510 e HC100 | Camasso", "Cartucho de pulseiras adulto, infantil e neonatal para as impressoras ZD510 e HC100. BOPP com adesivo inviolável e no mínimo 10 dias de uso."],
  "/insumos/pulseiras/pulseira-classificacao-em-rolo/": ["Pulseira de classificação de risco em rolo | Camasso", "Pulseira colorida de classificação e alerta, de 15 x 270 mm em BOPP, com textos como alergia e risco de queda. Dura no mínimo 10 dias."],
  "/insumos/pulseiras/pulseira-em-folhas/": ["Pulseira em folha para eventos e hospitais | Camasso", "Pulseira em folha com 29 cores, texto e QR Code, para eventos, visitantes e classificação. Impressão em lote, a laser ou térmica, uso de 1 dia."],
  "/insumos/pulseiras/pulseira-folha-autismo/": ["Pulseira de autismo (TEA) quebra-cabeça | Camasso", "Pulseira em folha com o quebra-cabeça colorido para identificar pessoas com autismo em hospitais, clínicas e recepções. Lacre inviolável."],
  "/insumos/pulseiras/pulseira-folha-doencas-ocultas/": ["Pulseira girassol para deficiências ocultas | Camasso", "Pulseira em folha com girassóis sobre fundo verde, para pessoas com deficiências ocultas em hospitais e no controle de visitantes. Uso de 1 dia."],
  "/insumos/pulseiras/pulseira-pronto-atendimento/": ["Pulseira de papel para pronto atendimento | Camasso", "Pulseira DIA, 100% papel, para UPA, pronto atendimento e locais de alta rotatividade. Medida de 24 x 270 mm, impressão com ribbon, uso de 1 dia."],

  // ---------- Etiquetas ----------
  "/insumos/etiquetas/etiqueta-bopp/": ["Etiqueta BOPP para freezer, água e hospital | Camasso", "Etiqueta em BOPP que resiste a freezer, condensação e contato com água. Fosca, brilhante, prata ou transparente, para alimentos, saúde e bebidas."],
  "/insumos/etiquetas/etiqueta-couche/": ["Etiqueta couché para código de barras | Camasso", "Etiqueta adesiva em papel couché para envio, estoque e código de barras. Opção econômica para ambiente seco, com versão removível e tag de 150 g."],
  "/insumos/etiquetas/etiqueta-poliester/": ["Etiqueta de patrimônio em poliéster | Camasso", "Etiqueta de poliéster para patrimônio, ativo fixo e indústria: resiste a calor, poeira e líquidos, em ambiente interno e externo. Durabilidade muito alta."],
  "/insumos/etiquetas/etiqueta-aviso/": ["Etiqueta de aviso e sinalização de risco | Camasso", "Etiquetas de aviso para tambores, frascos e embalagens de produtos químicos, em poliéster com ribbon de resina e símbolos conforme o seu projeto."],
  "/insumos/etiquetas/etiqueta-inflamavel/": ["Etiqueta de produto inflamável | Camasso", "Etiqueta com o losango vermelho e a chama para identificar líquidos e produtos inflamáveis. Poliéster resistente a contato com líquidos."],
  "/insumos/etiquetas/etiqueta-medicamentos/": ["Etiqueta para medicamentos e farmácia | Camasso", "Etiqueta em BOPP para frascos e caixas de medicamento, com nome, dose, lote, validade e código de barras. Feita na medida da embalagem."],
  "/insumos/etiquetas/etiqueta-tag-de-mala/": ["Tag de mala e bagagem com código de barras | Camasso", "Tag para mala, bagagem e volumes em BOPP térmico ou couché 150 g, com nome, destino e código de barras. Para hotéis, transporte e remessa."],
  "/insumos/etiquetas/etiqueta-vestuario/": ["Etiqueta de roupa em nylon resinado | Camasso", "Etiqueta de composição para roupas em nylon resinado, com tamanho e instruções de lavagem. Aguenta lavagens e calor, impressa com ribbon de resina."],

  // ---------- Ribbons e unitarização ----------
  "/insumos/ribbons/ribbon-cera/": ["Ribbon de cera para etiqueta de papel | Camasso", "Ribbon de cera para impressão rápida em couché e outros papéis. Bom custo-benefício para logística, varejo e estoque, em ambiente seco e interno."],
  "/insumos/ribbons/ribbon-misto/": ["Ribbon misto (cera e resina) | Camasso", "Ribbon misto para etiquetas de papel, BOPP e polipropileno: resiste mais a atrito e umidade que a cera e custa menos que a resina pura."],
  "/insumos/ribbons/ribbon-resina/": ["Ribbon de resina para BOPP e poliéster | Camasso", "Ribbon de resina, preto ou branco, para etiquetas de BOPP, poliéster e PVC expostas a calor, atrito e produtos químicos. Impressão de longo prazo."],
  "/insumos/unitarizacao/embalagem-unitarizacao/": ["Embalagem para dose unitária, Opuspac | Camasso", "Embalagem em BOPP de 30 micras para dose unitária, com abre-fácil, com ou sem tarja, compatível com Opus 30G, 30X, 30E e AIVAK Pro."],
  "/insumos/unitarizacao/compatibilidade-sisnacmed/": ["Embalagem compatível com SisnacMed em PEBD | Camasso", "Embalagem de unitarização em PEBD de 130 micras para Totalpack e Unidose da SisnacMed, de 50 x 50 a 100 x 200 mm, com serrilha e tarja colorida."],
  "/insumos/unitarizacao/compatibilidade-mea-modul/": ["Embalagem para Mea Modul MU2000 e MU3000 | Camasso", "Filme PET/PE fotossensível de 40 micras para Mea Modul MU2000 e MU3000: rolo de 157 mm de largura e 893 metros, com abre-fácil e tarja."],

  // ---------- Equipamentos ----------
  "/equipamentos/impressoras-termicas/impressora-de-pulseira-gs2208d/": ["Impressora de pulseira hospitalar GS-2208D | Camasso", "Impressora de pulseiras de identificação de pacientes, de mesa, térmica direta e sem ribbon. USB e Ethernet, com Wi-Fi e Bluetooth opcionais."],
  "/equipamentos/impressoras-termicas/impressora-de-etiqueta-ga2408t/": ["Impressora de etiqueta adesiva GA-2408T | Camasso", "Impressora térmica de etiquetas GA-2408T: 203 dpi, até 203 mm/s, com ou sem ribbon e cutter opcional. Para loja, estoque, farmácia e laboratório."],
  "/equipamentos/impressoras-termicas/impressora-industrial-gi2408t/": ["Impressora industrial de etiquetas GI-2408T | Camasso", "Impressora térmica industrial GI-2408T, com base de metal, rolo de até 203 mm e ribbon de 450 m. Para expedição e produção com alto volume."],
  "/equipamentos/impressoras-termicas/impressora-de-cupom-wp80c/": ["Impressora de cupom WP80C 80 mm | Camasso", "Impressora térmica de cupom WP80C: 80 mm, 200 mm/s, corte automático e ESC/POS, com drivers para Windows, Linux, Android e Mac."],
  "/equipamentos/impressoras-epson/epson-workforce-pro-wf-m5899/": ["Epson WorkForce Pro WF-M5899 multifuncional | Camasso", "Multifuncional Epson WF-M5899 monocromática A4: imprime, copia, digitaliza e envia fax. Bolsa de tinta para até 40.000 páginas ISO."],
  "/equipamentos/impressoras-epson/epson-workforce-pro-wf-m5399/": ["Epson WorkForce Pro WF-M5399 impressora | Camasso", "Impressora Epson WF-M5399 em preto e branco, só impressão, a 25 ISO ppm, com frente e verso automático e até 1.830 folhas com gavetas opcionais."],
  "/equipamentos/impressoras-epson/epson-workforce-pro-wf-c5890/": ["Epson WorkForce Pro WF-C5890 colorida | Camasso", "Multifuncional colorida Epson WF-C5890 para escritório: 25 ISO ppm em preto e em cores, alimentador de 50 folhas e tela touch de 4,3 polegadas."],
  "/equipamentos/totens/totem-pro/": ["Totem PRO com impressora de pulseira | Camasso", "Totem de autoatendimento de 21,5 polegadas com impressora de pulseiras e de cupom, leitor de QR Code e de digital e webcam para check-in e triagem."],
  "/equipamentos/totens/totem-smart/": ["Totem Smart compacto para autoatendimento | Camasso", "Totem touch compacto para emitir senha e agilizar a recepção, com impressora de 80 mm, corte automático e projeto conforme a ABNT NBR 9050."],
  "/equipamentos/pdvs/pdv-hd780pro/": ["PDV HD-780Pro com Core i3 e tela 15,6\" | Camasso", "PDV HD-780Pro para frente de caixa: Intel Core i3, tela de 15,6 polegadas, impressora térmica integrada e Android POS gratuito incluso."],
  "/equipamentos/pdvs/pdv-hd280f/": ["PDV HD-280F econômico com impressora | Camasso", "PDV HD-280F: opção econômica para o caixa, com impressora integrada, Android POS gratuito e compatibilidade com Android e Windows."],
  "/equipamentos/telas-interativas/tela-interativa-43/": ["Tela interativa 43 polegadas Full HD | Camasso", "Tela interativa de 43 polegadas Full HD com toque de 24 pontos, HDMI, Wi-Fi e Bluetooth. Cabe em recepções, clínicas e salas pequenas."],
  "/equipamentos/telas-interativas/tela-interativa-4k-65-75-86/": ["Tela interativa 4K de 65, 75 e 86 polegadas | Camasso", "Tela interativa 4K para escolas, auditórios e salas de reunião: 65, 75 ou 86 polegadas, toque de 40 pontos e sistema Android e Windows."],

  // ---------- Segmentos ----------
  "/hospitalar-e-saude/": ["Identificação hospitalar: pulseira, etiqueta e totem", "Pulseiras, etiquetas, impressoras e totens para hospitais, clínicas, UPAs e maternidades, com insumo de fabricação própria e suporte em São Paulo."],
  "/farmacia/": ["Soluções para farmácia e farmácia hospitalar | Camasso", "Unitarização, etiquetas de medicamento, impressora de cupom e autoatendimento para drogarias e farmácias hospitalares, do estoque ao balcão."],
  "/laboratorios-e-diagnostico/": ["Etiquetas e impressoras para laboratório | Camasso", "Etiqueta que aguenta frio e líquido, impressora e ribbon de resina para identificar tubos e amostras do começo ao fim da rotina do laboratório."],
  "/logistica-armazens-distribuicao-e-transporte/": ["Etiquetas e impressoras para logística | Camasso", "Etiqueta de envio, impressora industrial e ribbon para expedição, armazém e transporte, com reposição programada e locação em São Paulo."],
  "/industria/": ["Etiquetas industriais e impressora térmica | Camasso", "Etiquetas que resistem a calor, poeira e produto químico, impressora industrial e ribbon de resina para a linha de produção não parar."],
  "/varejo-supermercados-e-conveniencia/": ["PDV, totem e etiqueta para supermercado | Camasso", "PDV, impressora de cupom, totem e etiqueta de preço para lojas, mercados e conveniências venderem com menos fila, em compra ou outsourcing."],
  "/alimentos-bebidas-e-restaurantes/": ["Totem e etiquetas para alimentos e bebidas | Camasso", "Totem de pedidos para fast-food, impressora de cupom e etiquetas de validade que aguentam freezer e geladeira, para restaurante e indústria."],
  "/hotelaria-eventos-e-entretenimento/": ["Pulseiras para eventos, hotéis e parques | Camasso", "Pulseiras coloridas com lacre para pista, camarote, piscina e all inclusive, impressora de pulseiras e totem de check-in para hotéis e eventos."],
  "/educacao-e-bibliotecas/": ["Tela interativa e totem para escolas | Camasso", "Tela touch para sala de aula, totem para biblioteca e notebooks para escolas, cursos e universidades, com suporte técnico no estado de São Paulo."],
  "/orgaos-publicos/": ["Fornecedor para órgãos públicos e licitações | Camasso", "Pulseiras, etiquetas, ribbons, impressoras e totens para prefeituras, hospitais públicos e autarquias, com fornecimento por licitação."],
  "/controle-de-ativos-e-patrimonio/": ["Etiqueta de patrimônio e controle de ativos | Camasso", "Etiqueta de poliéster com código de barras, impressora e ribbon para numerar móveis, máquinas e computadores e fazer o inventário sem retrabalho."],
};

/** Metadados de uma página (título, descrição, canonical e compartilhamento). `image` = foto que aparece ao compartilhar. */
export function pageMeta(path: string, image = "/img/camasso-fachada.jpg"): Metadata {
  const s = SEO[path];
  if (!s) throw new Error(`Falta título/descrição em src/lib/seo.ts para ${path}`);
  return metaFrom(path, s[0], s[1], image);
}

export function metaFrom(path: string, title: string, description: string, image: string, type: "website" | "article" = "website"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Camasso", locale: "pt_BR", type, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  };
}

/** Título/descrição de busca dos artigos antigos do blog (os guias novos já trazem os seus em blogGuias.ts). */
export const BLOG_SEO: Record<string, Seo> = {
  "pulseiras-autismo-e-doencas-ocultas": ["Pulseira de autismo e girassol: como usar no hospital", "O que significam o quebra-cabeça e o girassol nas pulseiras, o que dizem as leis e onde usar na recepção, na triagem e com visitantes."],
  "como-escolher-a-pulseira-de-identificacao-do-paciente": ["Como escolher a pulseira de identificação do paciente", "Tempo de internação, perfil do paciente e tipo de impressora: os três pontos que definem a pulseira hospitalar certa para cada setor."],
  "pulseira-premium-por-que-dura-10-dias": ["Pulseira hospitalar em BOPP: por que dura 10 dias", "Entenda por que a pulseira de BOPP aguenta água, álcool, suor e uma internação inteira, e quando ela vale mais que a de papel."],
  "pulseira-neonatal-identificacao-do-recem-nascido": ["Pulseira neonatal: identificação do recém-nascido", "Formato, área de impressão e conforto: o que muda na pulseira do recém-nascido em relação à de adulto e onde vão os dados do bebê."],
  "identificacao-de-criancas-pulseira-infantil": ["Pulseira infantil hospitalar: por que usar a própria", "Pulseira de adulto escorrega no pulso da criança. Veja a medida, o lacre e a resistência a água da pulseira de identificação infantil."],
  "pulseiras-de-classificacao-de-risco-cores-na-triagem": ["Pulseira de classificação de risco: cores e Manchester", "Vermelho, laranja, amarelo, verde e azul: tempos do protocolo de Manchester e como escolher a pulseira de classificação de risco."],
  "pulseira-soft-conforto-na-internacao": ["Pulseira macia para internação: conheça a Soft", "Para quem fica dias internado, conforto conta. Veja quando usar a Pulseira Soft, o que ela resiste e como se compara com a Premium."],
  "pulseira-em-folha-eventos-parques-e-piscinas": ["Pulseira para eventos, parques e piscinas em folha", "Impressão em lote, 29 cores e lacre inviolável: como usar a pulseira em folha para controlar a entrada de eventos, parques e piscinas."],
  "pulseira-dia-no-pronto-atendimento": ["Pulseira de papel para UPA e pronto atendimento", "O paciente fica poucas horas, a pulseira também. Veja como a Pulseira DIA, em papel, identifica com segurança e custa menos."],
  "pulseira-em-cartucho-troca-rapida": ["Pulseira em cartucho: quando usar com ZD510 e HC100", "O cartucho encaixa pronto na impressora e a troca é rápida. Veja os tamanhos, as impressoras compatíveis e quando compensa."],
  "bopp-couche-ou-poliester-qual-etiqueta-escolher": ["BOPP, couché ou poliéster: qual etiqueta escolher", "Compare os três materiais de etiqueta por resistência, ambiente e ribbon e descubra qual usar em caixa, freezer, frasco e patrimônio."],
  "termica-direta-ou-transferencia-termica": ["Térmica direta ou transferência térmica: diferença", "Uma imprime sem ribbon, a outra precisa dele. Entenda a diferença, quanto tempo a impressão dura e qual usar em etiqueta e pulseira."],
  "etiquetas-para-refrigeracao-e-umidade": ["Etiqueta para freezer e câmara fria: por que BOPP", "Papel enruga na geladeira. Veja por que o BOPP é a etiqueta para freezer, câmara fria e umidade e qual ribbon usar com ele."],
  "etiquetas-de-patrimonio-por-que-poliester": ["Etiqueta de patrimônio: por que usar poliéster", "A etiqueta de patrimônio precisa durar tanto quanto o bem. Veja o material, o ribbon e os dados para um inventário sem retrabalho."],
  "etiquetas-para-logistica-e-codigo-de-barras": ["Etiqueta para logística e código de barras: qual usar", "Couché ou BOPP para envio, estoque e código de barras: compare o ambiente, o manuseio e o ribbon antes de comprar o próximo lote."],
  "ribbon-de-cera-misto-ou-resina": ["Ribbon de cera, misto ou resina: qual usar", "Cada ribbon combina com um material de etiqueta. Compare resistência, velocidade e custo para acertar a escolha na primeira compra."],
  "quando-o-ribbon-de-resina-e-indispensavel": ["Ribbon de resina: quando ele é indispensável", "Calor, atrito e produto químico apagam a impressão comum. Veja em quais etiquetas e pulseiras o ribbon de resina não pode faltar."],
  "como-combinar-etiqueta-e-ribbon": ["Tabela de etiqueta e ribbon: como combinar", "A impressão sai com o dedo? Pode ser o ribbon errado. Veja a combinação certa para couché, BOPP, poliéster e nylon resinado."],
  "o-que-e-unitarizacao-de-medicamentos": ["O que é unitarização de medicamentos", "Cada dose em sua embalagem, com nome, lote e validade. Entenda o que é unitarização e como ela apoia a segurança do paciente."],
  "como-escolher-a-medida-da-embalagem-de-unitarizacao": ["Medidas da embalagem de unitarização: qual escolher", "Comprimido, ampola, frasco ou kit: veja a medida de embalagem de unitarização que serve para cada item da farmácia hospitalar."],
  "embalagens-compativeis-opuspac-sisnacmed-mea-modul": ["Embalagem para Opuspac, SisnacMed e Mea Modul", "BOPP, PEBD ou PET/PE? Cada equipamento de unitarização pede um filme. Veja qual embalagem serve em qual modelo antes de comprar."],
  "impressora-de-pulseiras-o-que-considerar-no-hospital": ["Impressora de pulseira de paciente: como escolher", "Tamanho, largura do rolo, conexão e ribbon: o que avaliar na impressora de pulseira de identificação de paciente antes de comprar ou alugar."],
  "impressora-de-etiquetas-com-ou-sem-cutter": ["Impressora de etiquetas com cutter: vale a pena?", "O cutter corta a etiqueta sozinho. Veja em quais operações ele economiza tempo e quando a impressora sem cortador já resolve."],
  "impressora-desktop-ou-industrial": ["Impressora de etiqueta desktop ou industrial", "Volume por dia, tamanho do rolo e ambiente: compare a impressora de etiquetas de mesa com a industrial e veja qual cabe na sua operação."],
  "impressora-de-cupom-80-mm-e-corte-automatico": ["Impressora de cupom 80 mm com corte automático", "Por que a bobina de 80 mm e o corte automático aceleram o caixa, e o que conferir de conexão e driver em uma impressora de cupom."],
  "como-o-totem-de-autoatendimento-reduz-filas": ["Totem de autoatendimento: como ele reduz filas", "Check-in, senha e pulseira sem passar pelo balcão. Veja onde o totem ajuda de verdade e o que continua precisando de gente."],
  "totem-pro-ou-totem-smart": ["Totem PRO ou Totem Smart: compare antes de escolher", "Um imprime pulseira e lê digital, o outro é compacto. Compare os dois totens de autoatendimento por recurso, espaço e tipo de atendimento."],
  "como-escolher-um-pdv-para-frente-de-caixa": ["Como escolher um PDV para frente de caixa", "Processador, tela, impressora integrada e sistema: o que olhar em um PDV e a diferença entre os modelos HD-780Pro e HD-280F."],
  "telas-interativas-para-reunioes-aulas-e-treinamentos": ["Tela interativa para sala de aula e reunião", "De 43 a 86 polegadas: veja qual tela interativa combina com a sala, quantas pessoas tocam ao mesmo tempo e quando o 4K faz diferença."],
  "outsourcing-de-equipamentos-quando-vale-a-pena": ["Outsourcing de equipamentos: quando vale a pena", "Pagar pelo uso ou comprar? Veja em quais situações o outsourcing de equipamentos compensa, o que entra no contrato e onde atendemos."],
  "custos-escondidos-na-compra-de-equipamentos": ["Comprar ou alugar equipamento: custos escondidos", "Peça, conserto, parada e troca: some o que não aparece na nota fiscal antes de decidir entre comprar e alugar impressoras e totens."],
};
