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
  text: "Pulseiras, etiquetas, impressoras, PDVs e totens com fabricação própria, comodato e suporte técnico em todo o Brasil.",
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
      benefit: "Impressoras em comodato: sem custo de aquisição e com suporte técnico nacional.",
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
  { big: "Todo o Brasil", small: "entrega e suporte nacional" },
];

const P = "/img/produtos";

/** Cards de soluções da home (5, como no Simpress: SimPrinter, SimMobile, SimPc...). */
export const SOLUTIONS = [
  {
    name: "Pulseiras",
    tag: "Identificação hospitalar",
    text: "Pulseiras Premium, Soft, Classificação de Risco, Neonatal e Cartucho. Resistentes a água e álcool, com fabricação própria.",
    href: "/pulseiras/",
    color: "#0fb34b",
    image: "",
  },
  {
    name: "Etiquetas",
    tag: "Etiquetas e unitarização",
    text: "Etiquetas térmicas autoadesivas em Couché, BOPP e Poliéster, e embalagens de unitarização compatíveis com SisnacMed e Mea Modul.",
    href: "/etiquetas/",
    color: "#7dd758",
    image: "",
  },
  {
    name: "Impressoras",
    tag: "Impressoras e ribbons",
    text: "Impressoras térmicas para etiquetas, pulseiras e cupons, em comodato, com ribbons Cera, Misto e Resina e suporte técnico nacional.",
    href: "/impressoras/",
    color: "#14c8a8",
    image: "",
  },
  {
    name: "PDV e Totens",
    tag: "Atendimento e autoatendimento",
    text: "Terminais de ponto de venda e totens interativos com tela touch, Android e conectividade completa, em comodato.",
    href: "/pdvs/",
    color: "#34d399",
    image: "",
  },
  {
    name: "Telas Interativas",
    tag: "Tecnologia e inovação",
    text: "Telas interativas 4K com touch screen para salas de reunião, treinamento e educação, de 43 a 86 polegadas.",
    href: "/telas-interativas/",
    color: "#a3e635",
    image: "",
  },
  {
    // Texto provisório: a Camasso ainda não tem página de notebooks no site atual. Revisar.
    name: "Notebooks",
    tag: "Computadores e mobilidade",
    text: "Notebooks para a operação da sua empresa, em compra ou locação, com a estrutura de atendimento e suporte da Camasso.",
    href: "/notebooks/",
    color: "#22c55e",
    image: "",
  },
];

export const CATEGORIES = [
  {
    title: "Pulseiras",
    text: "Pulseiras de identificação hospitalar: Premium, Soft, Classificação de Risco, Neonatal e Cartucho. Resistentes a água e álcool.",
    image: `${P}/pulseira-premium.jpg`,
    href: "/pulseiras/",
  },
  {
    title: "Etiquetas",
    text: "Etiquetas térmicas autoadesivas em Couché, BOPP e Poliéster para varejo, indústria e saúde. Fabricação própria.",
    image: `${P}/etiqueta-bopp.jpg`,
    href: "/etiquetas/",
  },
  {
    title: "Unitarização",
    text: "Embalagens para dispensação unitária de medicamentos, compatíveis com SisnacMed e Mea Modul.",
    image: `${P}/unitarizacao-embalagem.jpg`,
    href: "/unitarizacao/",
  },
  {
    title: "Impressoras",
    text: "Impressoras térmicas para etiquetas, pulseiras e cupons, em comodato, com suporte técnico nacional.",
    image: `${P}/impressora-de-etiqueta.jpg`,
    href: "/impressoras/",
  },
  {
    title: "Ribbon",
    text: "Ribbons de transferência térmica em Cera, Misto e Resina, compatíveis com as impressoras Camasso.",
    image: `${P}/ribbon-resina.jpg`,
    href: "/ribbons/",
  },
  {
    title: "Telas interativas",
    text: "Telas interativas 4K com touch screen para salas de reunião, treinamento e educação.",
    image: `${P}/tela-interativa-43.jpg`,
    href: "/telas-interativas/",
  },
  {
    title: "PDV",
    text: "Terminais de ponto de venda com tela touch e Android, em comodato, para varejo, supermercados e farmácias.",
    image: `${P}/pdv-hd780pro.jpg`,
    href: "/pdvs/",
  },
  {
    title: "Totens de autoatendimento",
    text: "Totens interativos para varejo, saúde e serviços públicos, com tela touch 4K e conectividade completa.",
    image: `${P}/totem-pro.jpg`,
    href: "/totens/",
  },
];

/** Segmentos atendidos (hospitais, indústria, comércio e eventos, conforme o site atual). */
export const SEGMENTS = [
  {
    icon: "hospital",
    image: "",
    title: "Hospitais e clínicas",
    text: "Identificação segura de pacientes com pulseiras, etiquetas hospitalares e impressoras térmicas, incluindo neonatal e Protocolo de Manchester.",
    href: "/pulseiras/",
  },
  {
    icon: "factory",
    image: "",
    title: "Indústria",
    text: "Etiquetas e ribbons para rastreabilidade, código de barras e identificação de produtos, com impressoras industriais em comodato.",
    href: "/etiquetas/",
  },
  {
    icon: "store",
    image: "",
    title: "Comércio e varejo",
    text: "PDVs, totens de autoatendimento, etiquetas de preço e balança para agilizar o atendimento no balcão e no caixa.",
    href: "/pdvs/",
  },
  {
    icon: "calendar",
    image: "",
    title: "Eventos",
    text: "Pulseiras de identificação e controle de acesso, com impressão rápida de nome e código de barras ou QR Code.",
    href: "/pulseiras/",
  },
] as const;

export const FEATURED = [
  {
    bg: "#0a3d34",
    title: "Pulseiras de identificação",
    text: "Fabricação própria, em BOPP e papel, com impressão de nome, prontuário, código de barras e QR Code.",
    items: ["Premium e Soft", "Classificação de risco", "Neonatal e infantil"],
    href: "/pulseiras/",
    cta: "Ver pulseiras",
    image: `${P}/pulseira-classificacao-rolo.jpg`,
    wa: "Pulseiras",
  },
  {
    bg: "#0a2a2a",
    title: "Etiquetas térmicas",
    text: "Etiquetas autoadesivas para identificação, rastreabilidade e logística, com entrega nacional.",
    items: ["Couché, BOPP e Poliéster", "Hospitalar e código de barras", "Etiqueta para balança"],
    href: "/etiquetas/",
    cta: "Ver etiquetas",
    image: `${P}/etiqueta-hospitalar.jpg`,
    wa: "Etiquetas",
  },
  {
    bg: "#0b4a3a",
    title: "Impressoras em comodato",
    text: "Equipamento sem custo de aquisição, com manutenção e suporte técnico nacional inclusos.",
    items: ["Impressora de etiqueta e de pulseira", "Impressora industrial e de cupom", "Reposição de ribbon automática"],
    href: "/impressoras/",
    cta: "Ver impressoras",
    image: `${P}/impressora-de-pulseira.jpg`,
    wa: "Impressoras",
  },
  {
    bg: "#073b30",
    title: "PDV, totens e telas interativas",
    text: "Tecnologia para atendimento e autoatendimento, com tela touch e conectividade completa.",
    items: ["PDV HD280F e HD780Pro", "Totem Pro e Totem Smart", "Telas interativas 4K"],
    href: "/produtos/",
    cta: "Ver todos os produtos",
    image: "/img/produtos/pdv-varejo.jpg",
    wa: "PDV, totens e telas interativas",
  },
];

export const ABOUT = {
  eyebrow: "Quem somos",
  title: "Inovação em cada detalhe da produção.",
  text: "A Camasso é uma empresa versátil e consolidada que se destaca em soluções para identificação. Com uma estrutura própria e dinâmica, atende com excelência a todo o território nacional.",
  image: "/img/equipe.jpg",
  stats: [
    { big: `Desde ${COMPANY.since}`, small: "no mercado" },
    { big: "+10 mil", small: "produtos por mês" },
  ],
  pillars: [
    { title: "Valores", text: "Ética, transparência, inovação, foco no cliente, trabalho em equipe, perseverança e superação." },
    {
      title: "Missão",
      text: "Implementar soluções em produtos e serviços que gerem agilidade e economia a nossos clientes, com qualidade e excelência em atendimento.",
    },
    {
      title: "Visão",
      text: "Inovar e destacar-se como referência no mercado, trazendo a melhor experiência e maior confiabilidade aos nossos clientes e parceiros.",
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
    a: "Sim, atendemos com excelência a todo o território nacional, com logística otimizada para garantir entregas rápidas e seguras em qualquer estado.",
  },
  {
    q: "Onde comprar?",
    a: "As compras são feitas a partir da personalização de necessidades feita pelos nossos analistas. Você pode solicitar via WhatsApp.",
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
    title: "Menu",
    links: [
      { label: "Home", href: "/" },
      { label: "Catálogo", href: "/catalogos/" },
      { label: "Contato", href: "#contato" },
      { label: "Sobre nós", href: "#sobre" },
      { label: "Informações", href: "/servicos-informacoes/" },
    ],
  },
  {
    title: "Soluções",
    links: [
      { label: "Serviços", href: "/servicos-camasso/" },
      { label: "Soluções", href: "/solucoes/" },
      { label: "Suporte", href: LINKS.suporte },
      { label: "FAQ", href: "/faq/" },
      { label: "Área do cliente", href: LINKS.areaCliente },
    ],
  },
  {
    title: "Informações",
    links: [
      { label: "Política de privacidade", href: LINKS.privacidade },
      { label: "Termos de uso", href: LINKS.termos },
      { label: "Certificações", href: "/certificacoes/" },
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
