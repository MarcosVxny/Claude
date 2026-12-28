/**
 * Conteúdo do site Camasso. Para trocar textos, produtos, contatos ou links,
 * edite SOMENTE este arquivo: os componentes só leem daqui.
 * Fonte: site atual da Camasso (camasso-site-completo-com-drivers.zip).
 */

export const COMPANY = {
  name: "Camasso",
  legalName: "Camasso Comercio e Serviços de Informática LTDA",
  cnpj: "10.822.670/0001-47",
  since: 2006,
  whatsapp: "5511975361817",
  whatsappLabel: "(11) 97536-1817",
  phone: "(11) 5567-7200",
  phoneHref: "+551155677200",
  email: "comercial@camasso.com.br",
  addressLines: ["Estrada dos Romeiros, 2008", "Vila São Silvestre, Barueri", "São Paulo - SP", "04378-000"],
  hours: "Segunda a sexta, das 8h às 18h",
};

export const wa = (msg: string) => `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(msg)}`;
export const WA_DEFAULT = wa("Olá! Quero saber mais sobre as soluções da Camasso.");

export const LINKS = {
  areaCliente: "https://camasso.tomticket.com/",
  trabalheConosco: "https://www.linkedin.com/company/camasso/jobs/",
  suporte: "/suporte/",
  privacidade: "/politica-de-privacidade/",
  termos: "/termos-de-uso/",
};

export const NAV = [
  { label: "Soluções", href: "/solucoes/" },
  { label: "Produtos", href: "/produtos/" },
  { label: "Serviços", href: "/servicos-camasso/" },
  { label: "Catálogo", href: "/catalogos/" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export const TOPBAR = [
  { label: "Suporte", href: LINKS.suporte },
  { label: "Área do cliente", href: LINKS.areaCliente },
  { label: "Trabalhe conosco", href: LINKS.trabalheConosco },
];

export const HERO = {
  eyebrow: "A Camasso resolve",
  text: "Pulseiras, etiquetas, impressoras, PDVs e totens com fabricação própria e entrega em todo o Brasil. Outsourcing com suporte técnico no estado de São Paulo.",
  cta: { label: "Conhecer soluções", href: "#solucoes" },
  video: "/video/camasso-hero.mp4",
  poster: "/video/camasso-hero-poster.jpg",
  // Dor do cliente (linha pequena) e benefício (título). Textos de rascunho, baseados no site atual: revisar.
  messages: [
    {
      pain: "Pulseira que solta, apaga ou borra?",
      benefit: "Pulseiras resistentes a água e álcool, com fechamento inviolável.",
    },
    {
      pain: "Custo alto para ter impressoras e manutenção?",
      benefit: "Impressoras em comodato: sem custo de aquisição e com suporte técnico no estado de São Paulo.",
    },
    {
      pain: "Operação parada por falta de suprimento?",
      benefit: "Etiquetas e ribbons de fabricação própria, com reposição e entrega para todo o Brasil.",
    },
    {
      pain: "Fila e demora no atendimento?",
      benefit: "PDVs e totens de autoatendimento que agilizam o balcão e o caixa.",
    },
    {
      pain: "Insegurança na identificação de pacientes e produtos?",
      benefit: "Rastreabilidade e identificação segura, com operação certificada ISO.",
    },
  ],
};

export const TRUST = [
  { big: `Desde ${COMPANY.since}`, small: "no mercado de identificação e impressão" },
  { big: "+10 mil", small: "produtos por mês" },
  { big: "ISO 9001 · 14001 · 45001", small: "operação certificada" },
  { big: "Todo o Brasil", small: "entrega de insumos e equipamentos" },
];

const P = "/img/produtos";

/** Cards de soluções da home (5, como no Simpress: SimPrinter, SimMobile, SimPc...). */
// Ordem pensada para que cards vizinhos nunca tenham tons de cor parecidos
// (verde, azul, amarelo, menta, roxo, lima, azul, pêssego, lavanda).
export const SOLUTIONS = [
  { label: "Identificação hospitalar", name: "Pulseiras", text: "Premium, Soft, Neonatal e mais.", href: "/insumos/pulseiras/", image: "/img/solucoes/pulseiras.jpg" },
  { label: "Rastreabilidade", name: "Etiquetas", text: "Couché, BOPP e Poliéster.", href: "/insumos/etiquetas/", image: "/img/solucoes/etiquetas.jpg" },
  { label: "Atendimento", name: "PDVs", text: "Terminais touch com impressora.", href: "/equipamentos/pdvs/", image: "/img/solucoes/pdvs.jpg" },
  { label: "Impressão térmica", name: "Ribbons", text: "Cera, misto e resina.", href: "/insumos/ribbons/", image: "/img/solucoes/ribbons.jpg" },
  { label: "Autoatendimento", name: "Totens", text: "Triagem e check-in sem fila.", href: "/equipamentos/totens/", image: "/img/solucoes/totens.jpg" },
  { label: "Farmácia hospitalar", name: "Unitarização", text: "Embalagens para unitarizadoras.", href: "/insumos/unitarizacao/", image: "/img/solucoes/unitarizacao.jpg" },
  { label: "Em comodato", name: "Impressoras", text: "Etiqueta, pulseira e cupom.", href: "/equipamentos/impressoras-termicas/", image: "/img/solucoes/impressoras.jpg" },
  { label: "Tecnologia e inovação", name: "Telas Interativas", text: "4K touch, de 43 a 86 polegadas.", href: "/equipamentos/telas-interativas/", image: "/img/solucoes/telas-interativas.jpg" },
  { label: "Compra ou locação", name: "Notebooks", text: "Para a operação da sua empresa.", href: "/equipamentos/notebooks/", image: "/img/solucoes/notebooks.jpg" },
];

export const CATEGORIES = [
  {
    title: "Pulseiras",
    text: "Pulseiras de identificação hospitalar: Premium, Soft, Classificação de Risco, Neonatal e Cartucho. Resistentes a água e álcool.",
    image: `${P}/pulseira-premium.jpg`,
    href: "/insumos/pulseiras/",
  },
  {
    title: "Etiquetas",
    text: "Etiquetas térmicas autoadesivas em Couché, BOPP e Poliéster para varejo, indústria e saúde. Fabricação própria.",
    image: `${P}/etiqueta-bopp.jpg`,
    href: "/insumos/etiquetas/",
  },
  {
    title: "Unitarização",
    text: "Embalagens para dispensação unitária de medicamentos, compatíveis com SisnacMed e Mea Modul.",
    image: `${P}/unitarizacao-embalagem.jpg`,
    href: "/insumos/unitarizacao/",
  },
  {
    title: "Impressoras",
    text: "Impressoras térmicas para etiquetas, pulseiras e cupons, em comodato, com suporte técnico no estado de São Paulo.",
    image: `${P}/impressora-de-etiqueta.jpg`,
    href: "/equipamentos/impressoras-termicas/",
  },
  {
    title: "Ribbon",
    text: "Ribbons de transferência térmica em Cera, Misto e Resina, compatíveis com as impressoras Camasso.",
    image: `${P}/ribbon-resina.jpg`,
    href: "/insumos/ribbons/",
  },
  {
    title: "Telas interativas",
    text: "Telas interativas 4K com touch screen para salas de reunião, treinamento e educação.",
    image: `${P}/tela-interativa-43.jpg`,
    href: "/equipamentos/telas-interativas/",
  },
  {
    title: "PDV",
    text: "Terminais de ponto de venda com tela touch e Android, em comodato, para varejo, supermercados e farmácias.",
    image: `${P}/pdv-hd780pro.jpg`,
    href: "/equipamentos/pdvs/",
  },
  {
    title: "Totens de autoatendimento",
    text: "Totens interativos para varejo, saúde e serviços públicos, com tela touch 4K e conectividade completa.",
    image: `${P}/totem-pro.jpg`,
    href: "/equipamentos/totens/",
  },
];

/** Segmentos atendidos (hospitais, indústria, comércio e eventos, conforme o site atual). */
export const SEGMENTS = [
  {
    image: "/img/segmentos/01-hospitalar.jpg",
    title: "Hospitalar e saúde",
    text: "Hospitais e clínicas particulares, UPAs, pronto-socorro, maternidades, UTIs neonatais, laboratórios, ambulatórios de grandes empresas, centros de parto humanizado, diagnóstico por imagem, hemodiálise, hemoterapia e home care.",
    items: [
      "Pulseiras: Premium, Soft, Dia, Classificação, Neonatal, em Folha e Cartucho",
      "Impressora GS2208D",
      "Etiquetas hospitalares, de autoclave, de bolsa de sangue e de medicamentos",
      "Ribbon resina e misto",
      "Autoatendimento: Totem PRO e Smart (triagem e check-in)",
      "Tela Interativa 43\" e outsourcing",
    ],
    href: "/insumos/pulseiras/",
  },
  {
    image: "/img/segmentos/02-farmacia.jpg",
    title: "Farmácia",
    text: "Farmácias, drogarias e farmácias hospitalares: atendimento, unitarização e dispensação de medicamentos.",
    items: [
      "Embalagem de unitarização (compatível com Opuspac, SisnacMed e Mea Modul)",
      "Ribbon Near Edge para unitarizadoras",
      "Etiquetas de farmácia",
      "Totem e impressora de cupom WP80C",
    ],
    href: "/insumos/unitarizacao/",
  },
  {
    image: "/img/segmentos/03-laboratorio.jpg",
    title: "Laboratórios e diagnóstico",
    text: "Identificação de amostras e pacientes com rastreabilidade.",
    items: ["Impressoras GS2208D e GA2408T", "Etiquetas para laboratório", "Ribbon resina"],
    href: "/insumos/etiquetas/",
  },
  {
    image: "/img/segmentos/04-logistica.jpg",
    title: "Logística, armazéns, distribuição e transporte",
    text: "Etiquetagem de remessa, expedição e estoque.",
    items: ["Impressoras GA2408T e Gi2408T", "Ribbon cera e misto", "Etiquetas de logística e remessa"],
    href: "/insumos/etiquetas/",
  },
  {
    image: "/img/segmentos/05-industria.jpg",
    title: "Indústria",
    text: "Indústria pesada, produção em larga escala, automotivo e químico.",
    items: ["Impressora Gi2408T", "Etiquetas industriais, de produtos químicos e de segurança", "Ribbon resina"],
    href: "/insumos/etiquetas/",
  },
  {
    image: "/img/segmentos/06-varejo.jpg",
    title: "Varejo, supermercados e conveniência",
    text: "Agilidade no caixa e no autoatendimento.",
    items: ["Impressora de cupom WP80C", "PDV: HD280F e PDV Pro", "Totens de autoatendimento", "Impressora GA2408T e ribbon cera"],
    href: "/equipamentos/pdvs/",
  },
  {
    image: "/img/segmentos/07-alimentos.jpg",
    title: "Alimentos, bebidas e restaurantes",
    text: "Identificação de produtos e pedidos em fast-food e indústria alimentícia.",
    items: ["Impressora de cupom WP80C", "Totens para fast-food", "Etiquetas de alimentos, bebidas e frutas, incluindo BOPP freezer"],
    href: "/insumos/etiquetas/",
  },
  {
    image: "/img/segmentos/08-hotelaria.jpg",
    title: "Hotelaria, eventos e entretenimento",
    text: "Hotelaria e resorts, parques, eventos, controle de acesso e de visitantes (inclusive na indústria).",
    items: ["Impressora GS2208D", "Totens de autoatendimento", "Pulseiras de identificação e acesso"],
    href: "/insumos/pulseiras/",
  },
  {
    image: "/img/segmentos/09-educacao.jpg",
    title: "Educação e bibliotecas",
    text: "Tecnologia para escolas, salas de aula e bibliotecas.",
    items: ["Tela Interativa 43\" (escolas e salas de aula)", "Totens (bibliotecas)"],
    href: "/equipamentos/telas-interativas/",
  },
  {
    image: "/img/segmentos/10-orgaos_publicos.jpg",
    title: "Órgãos públicos",
    text: "Fornecimento por licitação.",
    items: ["Ribbon misto e demais soluções do catálogo, via licitação"],
    href: "/catalogos/",
  },
  {
    image: "/img/segmentos/11-ativos.jpg",
    title: "Controle de ativos e patrimônio",
    text: "Identificação durável de bens e ativos fixos.",
    items: ["Etiquetas de patrimônio e de ativo fixo (poliéster)", "Ribbon resina ou misto"],
    href: "/insumos/etiquetas/",
  },
] as const;

export const FEATURED = [
  {
    bg: "#0a3d34",
    title: "Pulseiras de identificação",
    text: "Fabricação própria, em BOPP e papel, com impressão de nome, prontuário, código de barras e QR Code.",
    items: ["Premium e Soft", "Classificação de risco", "Neonatal e infantil"],
    href: "/insumos/pulseiras/",
    cta: "Ver pulseiras",
    image: "/img/cards/01-pulseiras.jpg",
    wa: "Pulseiras",
  },
  {
    bg: "#0a2a2a",
    title: "Etiquetas térmicas",
    text: "Etiquetas autoadesivas para identificação, rastreabilidade e logística, com entrega nacional.",
    items: ["Couché, BOPP e Poliéster", "Hospitalar e código de barras", "Unitarização para farmácia"],
    href: "/insumos/etiquetas/",
    cta: "Ver etiquetas",
    image: "/img/cards/02-etiquetas.jpg",
    wa: "Etiquetas",
  },
  {
    bg: "#0b4a3a",
    title: "Impressoras em comodato",
    text: "Equipamento sem custo de aquisição, com manutenção e suporte técnico inclusos, no estado de São Paulo.",
    items: ["Impressora de etiqueta e de pulseira", "Impressora industrial e de cupom", "Reposição de ribbon automática"],
    href: "/equipamentos/impressoras-termicas/",
    cta: "Ver impressoras",
    image: "/img/cards/03-impressoras.jpg",
    wa: "Impressoras",
  },
  {
    bg: "#073b30",
    title: "PDV",
    text: "Terminais de ponto de venda com tela touch e conectividade completa para o balcão e o caixa.",
    items: ["PDV HD280F e PDV Pro", "Impressora de cupom integrada", "Em comodato"],
    href: "/equipamentos/pdvs/",
    cta: "Ver PDVs",
    image: "/img/cards/04-pdv.jpg",
    wa: "PDV",
  },
  {
    bg: "#0a3d34",
    title: "Totens de autoatendimento",
    text: "Triagem, check-in e atendimento sem fila, com tela interativa e emissão de senha.",
    items: ["Totem PRO e Totem Smart", "Hospitais, varejo e fast-food", "Android e conectividade completa"],
    href: "/equipamentos/totens/",
    cta: "Ver totens",
    image: "/img/cards/05-totens.jpg",
    wa: "Totens",
  },
  {
    bg: "#0a2a2a",
    title: "Telas interativas",
    text: "Telas 4K com touch screen para salas de reunião, treinamento e educação, de 43 a 86 polegadas.",
    items: ["Reuniões e treinamentos", "Escolas e salas de aula", "Clínicas e consultórios"],
    href: "/equipamentos/telas-interativas/",
    cta: "Ver telas",
    image: "/img/cards/06-telas_interativas.jpg",
    wa: "Telas interativas",
  },
  {
    bg: "#0b4a3a",
    title: "Notebooks",
    text: "Computadores para a operação da sua empresa, em compra ou locação, com o suporte da Camasso.",
    items: ["Compra ou locação", "Suporte técnico em São Paulo", "Para equipes e filiais"],
    href: "/equipamentos/notebooks/",
    cta: "Ver notebooks",
    image: "/img/cards/07-notebooks.jpg",
    wa: "Notebooks",
  },
];

export const ABOUT = {
  eyebrow: "Quem somos",
  title: "Inovação em cada detalhe da produção.",
  text: "Somos uma empresa versátil e consolidada, referência em soluções para identificação. Com estrutura própria e dinâmica, atendemos com excelência todo o território nacional.",
  image: "/img/camasso-fachada.jpg",
  stats: [
    { big: `Desde ${COMPANY.since}`, small: "no mercado" },
    { big: "+10 mil", small: "produtos por mês" },
  ],
  pillars: [
    { title: "Nossos valores", text: "Ética, transparência, inovação, foco no cliente, trabalho em equipe, perseverança e superação." },
    {
      title: "Missão",
      text: "Implementamos soluções em produtos e serviços que geram agilidade e economia para os nossos clientes, com qualidade e excelência no atendimento.",
    },
    {
      title: "Visão",
      text: "Queremos inovar e ser referência no mercado, trazendo a melhor experiência e a maior confiabilidade aos nossos clientes e parceiros.",
    },
  ],
};

export const CERTS = [
  { code: "ISO 9001", label: "Quality Assurance Management", img: "/certificacoes/iso_9001.png", pdf: "/certificacoes/certificado-filial-9001.pdf" },
  { code: "ISO 14001", label: "Environmental Management", img: "/certificacoes/iso_14001.png", pdf: "/certificacoes/certificado-filial-14001.pdf" },
  { code: "ISO 45001", label: "Occupational Health & Safety", img: "/certificacoes/iso_45001.png", pdf: "/certificacoes/certificado-filial-18001.pdf" },
];

export const FAQ = [
  {
    q: "A Camasso atende em todo o Brasil?",
    a: "Para insumos e venda de equipamentos, sim: entregamos em todo o território nacional, com logística otimizada. O outsourcing (comodato com manutenção e suporte técnico) é atendido no estado de São Paulo.",
  },
  {
    q: "Onde comprar?",
    a: "As compras são feitas a partir da personalização de necessidades feita pelos nossos analistas. Você pode solicitar pelo formulário de contato.",
  },
  {
    q: "Como funciona a locação de impressoras?",
    a: "Nosso modelo de outsourcing inclui o fornecimento do equipamento, manutenção preventiva e corretiva e substituição de peças, transformando seu custo fixo em operacional.",
  },
  {
    q: "As pulseiras hospitalares são seguras?",
    a: "Sim. Utilizamos materiais hipoalergênicos e fechamento adesivo 3M inviolável, seguindo os protocolos internacionais de segurança do paciente.",
  },
  {
    q: "Tem alguma sugestão de melhoria ou algo que não saiu como esperado?",
    a: "Fale diretamente com a gestão da Camasso. Qualidade e confiança começam pela escuta.",
  },
];

export const INTERESTS = [
  "Pulseiras",
  "Etiquetas",
  "Unitarização",
  "Impressoras",
  "Ribbon",
  "Telas interativas",
  "PDV",
  "Totens de autoatendimento",
  "Outro assunto",
];

export const MODELS = ["Compra", "Locação / comodato", "Ainda não sei"];

export const FOOTER_COLS = [
  {
    title: "Equipamentos e insumos",
    links: [
      { label: "Impressoras térmicas", href: "/equipamentos/impressoras-termicas/" },
      { label: "Totens de autoatendimento", href: "/equipamentos/totens/" },
      { label: "PDVs", href: "/equipamentos/pdvs/" },
      { label: "Pulseiras", href: "/insumos/pulseiras/" },
      { label: "Etiquetas", href: "/insumos/etiquetas/" },
      { label: "Ribbons", href: "/insumos/ribbons/" },
    ],
  },
  {
    title: "Soluções",
    links: [
      { label: "Outsourcing", href: "/solucoes/outsourcing/" },
      { label: "Suporte", href: LINKS.suporte },
      { label: "Área do cliente", href: LINKS.areaCliente },
    ],
  },
  {
    title: "Institucional",
    links: [
      { label: "Quem somos", href: "/quem-somos/" },
      { label: "Certificações", href: "/certificacoes/" },
      { label: "Política de privacidade", href: LINKS.privacidade },
      { label: "Termos de uso", href: LINKS.termos },
      { label: "Trabalhe conosco", href: LINKS.trabalheConosco },
    ],
  },
];

export const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/camasso_do_brasil/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/camasso/" },
  { label: "YouTube", href: "https://www.youtube.com/@camassosolucoes7538" },
  { label: "Facebook", href: "https://www.facebook.com/camassodobrasil/" },
];
