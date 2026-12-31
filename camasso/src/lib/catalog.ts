/**
 * Catálogo do site (estrutura inspirada no Simpress): Equipamentos e Insumos → categoria → produto.
 * RASCUNHO de conteúdo: nomes, textos e fichas vêm do site atual da Camasso; onde não há dado confirmado a ficha
 * diz "Sob consulta". Para incluir um produto ou categoria, edite SOMENTE este arquivo.
 */
import { SEGMENTS } from "@/components/sections/data";

export type Family = "equipamentos" | "insumos";

export type Product = {
  slug: string;
  category: string;
  name: string;
  short: string;
  description: string;
  image: string;
  /** Filtros da listagem */
  linha?: string;
  marca?: string;
  highlights: string[];
  /** Informações gerais (primeiras linhas da ficha técnica) */
  specs: [string, string][];
  /** Tabelas adicionais da ficha técnica (modelos, hardware, dimensões…), vindas do catálogo em PDF */
  groups?: { title: string; rows: [string, string][] }[];
  /** Galeria de fotos (4) */
  gallery?: string[];
  /** Segmentos (slugs) em que o produto opera ("Nichos") */
  segmentos?: string[];
  /** "Mercados atendidos" literais do catálogo */
  mercados?: string[];
  /** Catálogos em PDF (arquivos em /public/catalogos) */
  catalogos?: { label: string; file: string }[];
  /** Opções de configuração específicas do produto (se ausente, usa as da categoria) */
  config?: { title: string; desc: string; options: string[] }[];
  /** Variações escolhíveis na página (ex.: com/sem cutter); trocam o vídeo da galeria quando há vídeo com o mesmo rótulo */
  variants?: { title: string; options: { label: string; note: string }[] };
  /** Preenchido na página (servidor) quando existe vídeo do produto em public/video/produtos */
  hasVideo?: boolean;
  /** usos extras para o filtro "Onde você vai usar?", aprovados pelo Marcos além dos mercados do catálogo (rótulos de USOS) */
  usosExtra?: string[];
  /** Fotos de uma versão só (chave = rótulo da versão, ex.: "Com cutter"); as de `gallery` valem para todas */
  variantImages?: Record<string, string[]>;
};

export type Category = {
  family: Family;
  slug: string;
  name: string;
  /** Título da página (h1), quando diferente do nome do menu */
  h1?: string;
  intro: string;
  image: string;
  /** Banner de fundo do bloco na página-mãe (1920×738) e lado do texto */
  /** Foto de segmento (2000×848) para o bloco da página-mãe: texto à esquerda sobre desfoque suave */
  photo?: string;
  /** Enquadramento da foto no celular (classe object-[x_y]) */
  photoPos?: string;
  /** Etiqueta curta acima do título no bloco */
  tag?: string;
  banner?: string;
  /** Versão celular do banner (390×581; o primeiro bloco 390×665, passa por trás do menu) */
  bannerMobile?: string;
  bannerText?: "center" | "left" | "right";
  linhas: string[];
  marcas: string[];
  /** Seção da página-mãe: título e vantagens (rascunho) */
  headline: string;
  benefits: string[];
};

const P = "/img/produtos";
const CONSULT = "Sob consulta";

export const FAMILIES: Record<Family, { name: string; h1: string; title: string; description: string }> = {
  equipamentos: {
    name: "Equipamentos",
    h1: "Impressoras térmicas, totens, PDVs, telas e notebooks",
    title: "Equipamentos para a sua operação.",
    description: "Impressoras térmicas, impressoras Epson, totens, PDVs, notebooks e telas interativas, em compra ou comodato. Outsourcing com suporte técnico no estado de São Paulo.",
  },
  insumos: {
    name: "Insumos",
    h1: "Pulseiras, etiquetas, ribbons e unitarização de fábrica",
    title: "Insumos de fabricação própria.",
    description: "Pulseiras, etiquetas, ribbons e embalagens de unitarização produzidas em Barueri (SP) e entregues em todo o Brasil.",
  },
};

export const CATEGORIES: Category[] = [
  // ---- Insumos
  {
    family: "insumos",
    slug: "pulseiras",
    name: "Pulseiras",
    h1: "Pulseiras hospitalares e de identificação",
    intro: "Pulseiras de identificação para hospitais, eventos, festivais, shows, parques e controle de acesso, com impressão de nome, prontuário, código de barras e QR Code e fechamento adesivo inviolável. O tipo certo depende de quanto tempo a pulseira precisa durar.",
    image: `${P}/pulseira-premium.jpg`,
    photo: "/img/banners/foto-pulseiras.webp",
    photoPos: "object-[64%_center]",
    tag: "Identificação de pacientes e eventos",
    banner: "/img/banners/hub-pulseiras.webp",
    bannerText: "left",
    linhas: ["Premium", "Soft", "Cartucho", "Classificação em rolo", "Classificação em folha", "Pronto atendimento"],
    marcas: ["Camasso"],
    headline: "Identificação segura do paciente, do início ao fim.",
    benefits: ["Resistente a água e álcool", "Material hipoalergênico", "Fechamento adesivo inviolável", "Impressão de nome, prontuário e código de barras"],
  },
  {
    family: "insumos",
    slug: "etiquetas",
    name: "Etiquetas",
    h1: "Etiquetas térmicas adesivas",
    intro: "Etiquetas térmicas autoadesivas em Couché, BOPP e Poliéster para varejo, indústria e saúde. Fabricação própria.",
    image: `${P}/etiqueta-bopp.jpg`,
    photo: "/img/banners/foto-etiquetas.webp",
    photoPos: "object-[50%_center]",
    tag: "Fabricação própria",
    banner: "/img/banners/hub-etiquetas.webp",
    bannerText: "center",
    linhas: ["Couché", "BOPP", "Poliéster", "Aviso", "Inflamável", "Medicamentos", "Tag", "Vestuário"],
    marcas: ["Camasso"],
    headline: "Etiquetas de fabricação própria, na medida da sua operação.",
    benefits: ["Couché, BOPP e Poliéster", "Medidas sob demanda", "Rastreabilidade por código de barras", "Entrega em todo o Brasil"],
  },
  {
    family: "insumos",
    slug: "ribbons",
    name: "Ribbons",
    h1: "Ribbons de cera, misto e resina",
    intro: "Ribbons de transferência térmica em Cera, Misto e Resina, para etiquetas e pulseiras de papel ou plástico, em diversas impressoras térmicas.",
    image: `${P}/ribbon-resina.jpg`,
    photo: "/img/banners/foto-ribbons.webp",
    photoPos: "object-[62%_center]",
    tag: "Transferência térmica",
    banner: "/img/banners/hub-ribbons.webp",
    bannerText: "right",
    linhas: ["Cera", "Misto", "Resina"],
    marcas: ["Camasso"],
    headline: "O ribbon certo para cada superfície.",
    benefits: ["Cera, misto e resina", "Compatível com as impressoras Camasso", "Reposição automática no comodato", "Impressão nítida e durável"],
  },
  {
    family: "insumos",
    slug: "unitarizacao",
    name: "Unitarização",
    h1: "Embalagens para unitarização",
    intro: "Embalagens para dispensação unitária de medicamentos, compatíveis com Opuspac, SisnacMed e Mea Modul.",
    image: `${P}/unitarizacao-embalagem.jpg`,
    photo: "/img/banners/foto-unitarizacao.webp",
    photoPos: "object-[60%_center]",
    tag: "Farmácia hospitalar",
    banner: "/img/banners/hub-unitarizacao.webp",
    bannerText: "left",
    linhas: ["Embalagem", "SisnacMed", "Mea Modul"],
    marcas: ["Camasso"],
    headline: "Dispensação unitária com segurança na farmácia hospitalar.",
    benefits: ["Compatível com Opuspac, SisnacMed e Mea Modul", "Ribbon Near Edge para unitarizadoras", "Fabricação própria", "Rastreabilidade do medicamento"],
  },
  // ---- Equipamentos
  {
    family: "equipamentos",
    slug: "impressoras-termicas",
    name: "Impressoras térmicas",
    intro: "Impressoras térmicas para etiquetas, pulseiras e cupons, em comodato, com manutenção e suporte técnico no estado de São Paulo.",
    image: "/img/banners/impressoras.webp",
    photo: "/img/banners/foto-impressoras-termicas.webp",
    tag: "Comodato com manutenção inclusa",
    banner: "/img/banners/hub-impressoras-termicas.webp",
    bannerMobile: "/img/banners/hub-impressoras-termicas-m.webp",
    bannerText: "center",
    linhas: ["Desktop", "Industrial", "Pulseira", "Cupom"],
    marcas: ["Camasso"],
    headline: "Impressoras térmicas em comodato, sem custo de aquisição.",
    benefits: ["Etiquetas, pulseiras e cupons", "Manutenção preventiva e corretiva", "Substituição de peças e equipamentos", "Suporte técnico no estado de São Paulo"],
  },
  {
    family: "equipamentos",
    slug: "impressoras-epson",
    name: "Impressoras Epson",
    intro: "Impressoras e multifuncionais Epson WorkForce Pro para escritórios e grupos de trabalho, com revenda Camasso e outsourcing com manutenção e suporte técnico no estado de São Paulo.",
    image: "/img/p/epson-workforce-pro-wf-c5890-1.webp",
    photo: "/img/banners/foto-impressoras-epson.webp",
    photoPos: "object-[70%_center]",
    tag: "Revenda e outsourcing",
    linhas: ["Monocromática", "Colorida"],
    marcas: ["Epson"],
    headline: "Impressoras Epson WorkForce Pro, na compra ou no outsourcing.",
    benefits: ["Multifuncionais e impressoras jato de tinta", "Monocromáticas e coloridas", "Revenda Camasso", "Outsourcing com suporte no estado de São Paulo"],
  },
  {
    family: "equipamentos",
    slug: "totens",
    name: "Totens de autoatendimento",
    intro: "Totens interativos para varejo, saúde e serviços públicos, com tela touch e conectividade completa.",
    image: "/img/banners/totens.webp",
    photo: "/img/banners/foto-totens.webp",
    photoPos: "object-[40%_center]",
    tag: "Autoatendimento",
    banner: "/img/banners/hub-totens.webp",
    bannerMobile: "/img/banners/hub-totens-m.webp",
    bannerText: "center",
    linhas: ["Pro", "Smart"],
    marcas: ["Camasso"],
    headline: "Autoatendimento que acelera a fila.",
    benefits: ["Tela touch e emissão de senha", "Triagem e check-in sem balcão", "Android e conectividade completa", "Em comodato, com suporte em SP"],
  },
  {
    family: "equipamentos",
    slug: "pdvs",
    name: "PDVs",
    intro: "Terminais de ponto de venda com tela touch e Android, em comodato, para varejo, supermercados e farmácias.",
    image: "/img/banners/pdvs.webp",
    photo: "/img/banners/foto-pdvs.webp",
    tag: "Varejo e farmácias",
    banner: "/img/banners/hub-pdvs.webp",
    bannerMobile: "/img/banners/hub-pdvs-m.webp",
    bannerText: "center",
    linhas: ["HD-780Pro", "HD-280F"],
    marcas: ["Camasso"],
    headline: "Ponto de venda rápido e confiável.",
    benefits: ["Tela touch com Android", "Impressora de cupom integrada", "Para varejo, supermercados e farmácias", "Em comodato, com suporte em SP"],
  },
  {
    family: "equipamentos",
    slug: "telas-interativas",
    name: "Telas interativas",
    intro: "Telas interativas com touch screen para salas de reunião, treinamento e educação: 43 polegadas em Full HD e 65, 75 ou 86 polegadas em 4K.",
    image: "/img/banners/telas.webp",
    photo: "/img/banners/foto-telas-interativas.webp",
    tag: "Reuniões, treinamentos e aulas",
    banner: "/img/banners/hub-telas-interativas.webp",
    bannerMobile: "/img/banners/hub-telas-interativas-m.webp",
    bannerText: "right",
    linhas: ['43"', '65" a 86"'],
    marcas: ["Camasso"],
    headline: "Telas para reunir, treinar e ensinar.",
    benefits: ["4K com touch screen", "De 43 a 86 polegadas", "Reuniões, treinamento e educação", "Em comodato, com suporte em SP"],
  },
  {
    family: "equipamentos",
    slug: "notebooks",
    name: "Notebooks",
    intro: "Computadores para a operação da sua empresa, em compra ou locação, com o suporte da Camasso.",
    image: "/img/solucoes/notebooks.jpg",
    photo: "/img/banners/foto-notebooks.webp",
    tag: "Para a equipe da sua empresa",
    banner: "/img/banners/hub-notebooks.webp",
    bannerMobile: "/img/banners/hub-notebooks-m.webp",
    bannerText: "left",
    linhas: [],
    marcas: [],
    headline: "Computadores para a operação da sua empresa.",
    benefits: ["Compra ou locação", "Suporte técnico da Camasso", "Reposição em caso de falha", "Sob consulta"],
  },
];

const spec = (rows: [string, string][]) => rows;

export { PRODUCTS } from "./productsData";
import { PRODUCTS } from "./productsData";

export const categoriesOf = (family: Family) => CATEGORIES.filter((c) => c.family === family);
export const categoryBy = (family: Family, slug: string) => CATEGORIES.find((c) => c.family === family && c.slug === slug);
export const productsOf = (category: string) => PRODUCTS.filter((p) => p.category === category);
export const productBy = (category: string, slug: string) => PRODUCTS.find((p) => p.category === category && p.slug === slug);

// ---------- Segmentos (Para sua empresa) ----------
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const SEGMENT_LIST = SEGMENTS.map((s) => ({ ...s, slug: slugify(s.title) }));
export const segmentBy = (slug: string) => SEGMENT_LIST.find((s) => s.slug === slug);

/** Converte os links antigos (/pulseiras/, /impressoras/ …) para o caminho novo do catálogo. */
export const LEGACY_HREF: Record<string, string> = {
  "/pulseiras/": "/insumos/pulseiras/",
  "/etiquetas/": "/insumos/etiquetas/",
  "/ribbons/": "/insumos/ribbons/",
  "/unitarizacao/": "/insumos/unitarizacao/",
  "/impressoras/": "/equipamentos/impressoras-termicas/",
  "/totens/": "/equipamentos/totens/",
  "/pdvs/": "/equipamentos/pdvs/",
  "/telas-interativas/": "/equipamentos/telas-interativas/",
  "/notebooks/": "/equipamentos/notebooks/",
};

// ---------- Menu principal ----------
export type MenuLink = { label: string; href: string; text?: string; external?: boolean; image?: string };
export type MenuGroup = { label: string; href?: string; cols: { title?: string; links: MenuLink[] }[]; footer?: MenuLink };

export const MENU: MenuGroup[] = [
  {
    label: "Soluções",
    href: "/solucoes/outsourcing/",
    cols: [{ links: [{ label: "Outsourcing", href: "/solucoes/outsourcing/", text: "Equipamento, manutenção e suporte em um só contrato." }] }],
  },
  {
    label: "Equipamentos",
    href: "/equipamentos/",
    cols: [{ links: categoriesOf("equipamentos").map((c) => ({ label: c.name, href: `/equipamentos/${c.slug}/`, image: c.image })) }],
    footer: { label: "Ver todos os equipamentos", href: "/equipamentos/" },
  },
  {
    label: "Insumos",
    href: "/insumos/",
    cols: [{ links: categoriesOf("insumos").map((c) => ({ label: c.name, href: `/insumos/${c.slug}/`, image: c.image })) }],
    footer: { label: "Ver todos os insumos", href: "/insumos/" },
  },
  {
    label: "Para sua empresa",
    // sem página própria: o clique só abre a lista de segmentos (cada segmento fica em camasso.com.br/<segmento>/)
    cols: [
      { links: SEGMENT_LIST.slice(0, 6).map((s) => ({ label: s.title, href: `/${s.slug}/` })) },
      { links: SEGMENT_LIST.slice(6).map((s) => ({ label: s.title, href: `/${s.slug}/` })) },
    ],
  },
  {
    label: "Institucional",
    href: "/quem-somos/",
    cols: [
      {
        links: [
          { label: "Quem somos", href: "/quem-somos/" },
          { label: "Trabalhe conosco", href: "https://www.linkedin.com/company/camasso/jobs/", external: true },
        ],
      },
    ],
  },
  {
    label: "Conteúdos",
    href: "/blog/",
    cols: [
      {
        links: [
          { label: "Blog", href: "/blog/" },
          { label: "Catálogos", href: "/catalogos/" },
          { label: "YouTube", href: "https://www.youtube.com/@camassosolucoes7538", external: true },
          { label: "Instagram", href: "https://www.instagram.com/camasso_do_brasil/", external: true },
        ],
      },
    ],
  },
];
