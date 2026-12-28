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
  specs: [string, string][];
};

export type Category = {
  family: Family;
  slug: string;
  name: string;
  intro: string;
  image: string;
  linhas: string[];
  marcas: string[];
  /** Seção da página-mãe: título e vantagens (rascunho) */
  headline: string;
  benefits: string[];
};

const P = "/img/produtos";
const CONSULT = "Sob consulta";

export const FAMILIES: Record<Family, { name: string; title: string; description: string }> = {
  equipamentos: {
    name: "Equipamentos",
    title: "Equipamentos para a sua operação.",
    description: "Impressoras térmicas, totens, PDVs, notebooks e telas interativas, em compra ou comodato, com suporte técnico em todo o Brasil.",
  },
  insumos: {
    name: "Insumos",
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
    intro: "Pulseiras de identificação hospitalar com impressão de nome, prontuário, código de barras e QR Code. Resistentes a água e álcool, com fechamento adesivo inviolável.",
    image: `${P}/pulseira-premium.jpg`,
    linhas: ["Premium", "Soft", "Neonatal", "Classificação de risco", "Classificação em folha", "Cartucho"],
    marcas: ["Camasso"],
    headline: "Identificação segura do paciente, do início ao fim.",
    benefits: ["Resistente a água e álcool", "Material hipoalergênico", "Fechamento adesivo inviolável", "Impressão de nome, prontuário e código de barras"],
  },
  {
    family: "insumos",
    slug: "etiquetas",
    name: "Etiquetas",
    intro: "Etiquetas térmicas autoadesivas em Couché, BOPP e Poliéster para varejo, indústria e saúde. Fabricação própria.",
    image: `${P}/etiqueta-bopp.jpg`,
    linhas: ["Couché", "BOPP", "Poliéster"],
    marcas: ["Camasso"],
    headline: "Etiquetas de fabricação própria, na medida da sua operação.",
    benefits: ["Couché, BOPP e Poliéster", "Medidas sob demanda", "Rastreabilidade por código de barras", "Entrega em todo o Brasil"],
  },
  {
    family: "insumos",
    slug: "ribbons",
    name: "Ribbons",
    intro: "Ribbons de transferência térmica em Cera, Misto e Resina, compatíveis com as impressoras Camasso.",
    image: `${P}/ribbon-resina.jpg`,
    linhas: ["Cera", "Misto", "Resina"],
    marcas: ["Camasso"],
    headline: "O ribbon certo para cada superfície.",
    benefits: ["Cera, misto e resina", "Compatível com as impressoras Camasso", "Reposição automática no comodato", "Impressão nítida e durável"],
  },
  {
    family: "insumos",
    slug: "unitarizacao",
    name: "Unitarização",
    intro: "Embalagens para dispensação unitária de medicamentos, compatíveis com Opuspac, SisnacMed e Mea Modul.",
    image: `${P}/unitarizacao-embalagem.jpg`,
    linhas: ["Embalagem", "Ribbon"],
    marcas: ["Camasso"],
    headline: "Dispensação unitária com segurança na farmácia hospitalar.",
    benefits: ["Compatível com Opuspac, SisnacMed e Mea Modul", "Ribbon Near Edge para unitarizadoras", "Fabricação própria", "Rastreabilidade do medicamento"],
  },
  // ---- Equipamentos
  {
    family: "equipamentos",
    slug: "impressoras-termicas",
    name: "Impressoras térmicas",
    intro: "Impressoras térmicas para etiquetas, pulseiras e cupons, em comodato, com manutenção e suporte técnico nacional.",
    image: `${P}/impressora-de-etiqueta.jpg`,
    linhas: ["Desktop", "Industrial", "Pulseira", "Cupom"],
    marcas: ["Gainscha"],
    headline: "Impressoras térmicas em comodato, sem custo de aquisição.",
    benefits: ["Etiquetas, pulseiras e cupons", "Manutenção preventiva e corretiva", "Substituição de peças e equipamentos", "Suporte técnico em todo o Brasil"],
  },
  {
    family: "equipamentos",
    slug: "totens",
    name: "Totens de autoatendimento",
    intro: "Totens interativos para varejo, saúde e serviços públicos, com tela touch e conectividade completa.",
    image: `${P}/totem-pro.jpg`,
    linhas: ["Triagem e check-in"],
    marcas: ["Camasso"],
    headline: "Autoatendimento que acelera a fila.",
    benefits: ["Tela touch e emissão de senha", "Triagem e check-in sem balcão", "Android e conectividade completa", "Em comodato, com suporte nacional"],
  },
  {
    family: "equipamentos",
    slug: "pdvs",
    name: "PDVs",
    intro: "Terminais de ponto de venda com tela touch e Android, em comodato, para varejo, supermercados e farmácias.",
    image: `${P}/pdv-hd780pro.jpg`,
    linhas: ["Balcão", "Caixa"],
    marcas: ["Camasso"],
    headline: "Ponto de venda rápido e confiável.",
    benefits: ["Tela touch com Android", "Impressora de cupom integrada", "Para varejo, supermercados e farmácias", "Em comodato, com suporte nacional"],
  },
  {
    family: "equipamentos",
    slug: "telas-interativas",
    name: "Telas interativas",
    intro: "Telas interativas 4K com touch screen para salas de reunião, treinamento e educação, de 43 a 86 polegadas.",
    image: `${P}/tela-interativa-43.jpg`,
    linhas: ["4K touch"],
    marcas: ["Camasso"],
    headline: "Telas 4K para reunir, treinar e ensinar.",
    benefits: ["4K com touch screen", "De 43 a 86 polegadas", "Reuniões, treinamento e educação", "Em comodato, com suporte nacional"],
  },
  {
    family: "equipamentos",
    slug: "notebooks",
    name: "Notebooks",
    intro: "Computadores para a operação da sua empresa, em compra ou locação, com o suporte da Camasso.",
    image: "/img/solucoes/notebooks.jpg",
    linhas: [],
    marcas: [],
    headline: "Computadores para a operação da sua empresa.",
    benefits: ["Compra ou locação", "Suporte técnico da Camasso", "Reposição em caso de falha", "Sob consulta"],
  },
];

const spec = (rows: [string, string][]) => rows;

export const PRODUCTS: Product[] = [
  // ---- Pulseiras
  {
    slug: "pulseira-premium",
    category: "pulseiras",
    name: "Pulseira Premium",
    short: "Pulseira de identificação hospitalar com acabamento premium e fechamento adesivo inviolável.",
    description:
      "A Pulseira Premium identifica o paciente com segurança do início ao fim do atendimento. Impressão de nome, prontuário, código de barras e QR Code, resistente a água e álcool, com material hipoalergênico e fechamento adesivo 3M inviolável.",
    image: `${P}/pulseira-premium.jpg`,
    linha: "Premium",
    marca: "Camasso",
    highlights: ["Resistente a água e álcool", "Material hipoalergênico", "Fechamento adesivo 3M inviolável", "Código de barras e QR Code"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Pulseira Premium"], ["Segmento", "Hospitalar"], ["Linha", "Adulto"], ["Impressão", "Térmica (impressora de pulseira)"], ["Disponibilidade", "Compra, com entrega em todo o Brasil"], ["Medidas e cores", CONSULT]]),
  },
  {
    slug: "pulseira-soft",
    category: "pulseiras",
    name: "Pulseira Soft",
    short: "Pulseira de toque macio para conforto em internações longas.",
    description:
      "A Pulseira Soft une identificação segura e conforto: material macio, indicado para internações prolongadas, com impressão de dados do paciente e código de barras e resistência a água e álcool.",
    image: `${P}/pulseira-soft.jpg`,
    linha: "Soft",
    marca: "Camasso",
    highlights: ["Toque macio", "Indicada para internações longas", "Resistente a água e álcool", "Fechamento adesivo inviolável"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Pulseira Soft"], ["Segmento", "Hospitalar"], ["Linha", "Adulto"], ["Impressão", "Térmica (impressora de pulseira)"], ["Disponibilidade", "Compra, com entrega em todo o Brasil"], ["Medidas e cores", CONSULT]]),
  },
  {
    slug: "pulseira-classificacao-de-risco",
    category: "pulseiras",
    name: "Pulseira de Classificação de Risco",
    short: "Pulseira colorida para triagem e classificação de risco, em rolo.",
    description:
      "Pulseiras coloridas para a classificação de risco na triagem, fornecidas em rolo para agilizar o atendimento em pronto-socorro e UPAs, com identificação clara e fechamento seguro.",
    image: `${P}/pulseira-classificacao-rolo.jpg`,
    linha: "Classificação de risco",
    marca: "Camasso",
    highlights: ["Cores para classificação de risco", "Fornecida em rolo", "Agiliza a triagem", "Resistente a água e álcool"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Pulseira de Classificação de Risco"], ["Segmento", "Hospitalar"], ["Linha", "Classificação de risco"], ["Apresentação", "Rolo"], ["Disponibilidade", "Compra, com entrega em todo o Brasil"], ["Cores", CONSULT]]),
  },
  {
    slug: "pulseira-neonatal",
    category: "pulseiras",
    name: "Pulseira Neonatal",
    short: "Pulseira pequena e macia para recém-nascidos e UTIs neonatais.",
    description:
      "A Pulseira Neonatal foi pensada para recém-nascidos: tamanho reduzido, toque macio e identificação segura da mãe e do bebê em maternidades e UTIs neonatais.",
    image: `${P}/pulseira-soft.jpg`,
    linha: "Neonatal",
    marca: "Camasso",
    highlights: ["Tamanho reduzido", "Toque macio", "Identificação mãe e bebê", "Fechamento adesivo inviolável"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Pulseira Neonatal"], ["Segmento", "Hospitalar (maternidades e UTI neonatal)"], ["Linha", "Neonatal"], ["Disponibilidade", "Compra, com entrega em todo o Brasil"], ["Medidas e cores", CONSULT]]),
  },
  {
    slug: "pulseira-cartucho",
    category: "pulseiras",
    name: "Pulseira em Cartucho",
    short: "Pulseiras em cartucho para impressoras de pulseira, com troca rápida.",
    description:
      "Pulseiras fornecidas em cartucho, com troca simples e rápida, para impressoras de pulseira em recepções, internação e eventos.",
    image: `${P}/impressora-de-pulseira.jpg`,
    linha: "Cartucho",
    marca: "Camasso",
    highlights: ["Troca rápida", "Para impressora de pulseira", "Hospitais e eventos", "Reposição com entrega nacional"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Pulseira em Cartucho"], ["Segmento", "Hospitalar e eventos"], ["Apresentação", "Cartucho"], ["Disponibilidade", "Compra, com entrega em todo o Brasil"], ["Medidas e cores", CONSULT]]),
  },
  {
    slug: "pulseira-classificacao-em-folha",
    category: "pulseiras",
    name: "Pulseira de Classificação em Folha",
    short: "Pulseira de classificação de risco fornecida em folha, para impressão e destaque.",
    description:
      "Pulseiras de classificação de risco fornecidas em folha, para uso na triagem com identificação clara por cor e fechamento seguro.",
    image: `${P}/pulseira-classificacao-rolo.jpg`,
    linha: "Classificação em folha",
    marca: "Camasso",
    highlights: ["Cores para classificação de risco", "Fornecida em folha", "Resistente a água e álcool", "Fechamento adesivo inviolável"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Pulseira de Classificação em Folha"], ["Segmento", "Hospitalar"], ["Linha", "Classificação em folha"], ["Apresentação", "Folha"], ["Disponibilidade", "Compra, com entrega em todo o Brasil"], ["Cores", CONSULT]]),
  },
  // ---- Etiquetas
  {
    slug: "etiqueta-bopp",
    category: "etiquetas",
    name: "Etiqueta BOPP",
    short: "Etiqueta térmica em BOPP, resistente à umidade e ao atrito.",
    description: "Etiqueta térmica autoadesiva em BOPP para identificação de produtos, logística e varejo, com boa resistência à umidade e ao atrito. Fabricação própria.",
    image: `${P}/etiqueta-bopp.jpg`,
    linha: "BOPP",
    marca: "Camasso",
    highlights: ["Resistente à umidade", "Para transferência térmica (com ribbon)", "Fabricação própria", "Medidas sob demanda"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Etiqueta BOPP"], ["Material", "BOPP"], ["Segmento", "Varejo, logística e indústria"], ["Impressão", "Transferência térmica"], ["Medidas", CONSULT]]),
  },
  {
    slug: "etiqueta-hospitalar",
    category: "etiquetas",
    name: "Etiqueta Hospitalar",
    short: "Etiquetas para identificação de pacientes, amostras, bolsas e medicamentos.",
    description: "Etiquetas hospitalares, de autoclave, de bolsa de sangue e de medicamentos, para identificar pacientes, amostras e materiais com rastreabilidade.",
    image: `${P}/etiqueta-hospitalar.jpg`,
    linha: "Couché",
    marca: "Camasso",
    highlights: ["Hospitalar, laboratório e farmácia", "Rastreabilidade por código de barras", "Fabricação própria", "Medidas sob demanda"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Etiqueta Hospitalar"], ["Segmento", "Saúde"], ["Impressão", "Térmica"], ["Material", CONSULT], ["Medidas", CONSULT]]),
  },
  {
    slug: "etiqueta-poliester",
    category: "etiquetas",
    name: "Etiqueta de Poliéster",
    short: "Etiqueta de alta durabilidade para ativos, patrimônio e uso industrial.",
    description: "Etiqueta em poliéster para identificação durável de bens, patrimônio e ativos fixos, e para ambientes industriais exigentes. Use com ribbon de resina ou misto.",
    image: `${P}/etiqueta-bopp.jpg`,
    linha: "Poliéster",
    marca: "Camasso",
    highlights: ["Alta durabilidade", "Patrimônio e ativos fixos", "Uso com ribbon resina ou misto", "Medidas sob demanda"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Etiqueta de Poliéster"], ["Material", "Poliéster"], ["Segmento", "Indústria e ativos"], ["Impressão", "Transferência térmica"], ["Medidas", CONSULT]]),
  },
  {
    slug: "etiqueta-couche",
    category: "etiquetas",
    name: "Etiqueta Couché",
    short: "Etiqueta térmica em papel couché para uso geral, expedição e estoque.",
    description: "Etiqueta autoadesiva em papel couché para identificação de uso geral, expedição e estoque. Use com ribbon de cera. Fabricação própria.",
    image: `${P}/etiqueta-bopp.jpg`,
    linha: "Couché",
    marca: "Camasso",
    highlights: ["Opção econômica", "Expedição e estoque", "Uso com ribbon de cera", "Medidas sob demanda"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Etiqueta Couché"], ["Material", "Papel couché"], ["Segmento", "Logística e varejo"], ["Impressão", "Transferência térmica"], ["Medidas", CONSULT]]),
  },
  // ---- Ribbons
  {
    slug: "ribbon-resina",
    category: "ribbons",
    name: "Ribbon de Resina",
    short: "Máxima resistência a atrito, calor e químicos.",
    description: "O ribbon de resina entrega a impressão mais resistente a atrito, calor e produtos químicos, ideal para etiquetas de poliéster e uso industrial e laboratorial.",
    image: `${P}/ribbon-resina.jpg`,
    linha: "Resina",
    marca: "Camasso",
    highlights: ["Resistência máxima", "Indicado para poliéster", "Compatível com as impressoras Camasso", "Reposição automática no comodato"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Ribbon de Resina"], ["Tipo", "Resina"], ["Uso", "Indústria, laboratório e ativos"], ["Medidas", CONSULT]]),
  },
  {
    slug: "ribbon-misto",
    category: "ribbons",
    name: "Ribbon Misto",
    short: "Equilíbrio entre resistência e custo para etiquetas sintéticas.",
    description: "O ribbon misto equilibra durabilidade e custo, indicado para etiquetas de BOPP e outras superfícies sintéticas em logística e varejo.",
    image: `${P}/ribbon-resina.jpg`,
    linha: "Misto",
    marca: "Camasso",
    highlights: ["Equilíbrio entre custo e resistência", "Indicado para BOPP", "Compatível com as impressoras Camasso", "Reposição com entrega nacional"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Ribbon Misto"], ["Tipo", "Misto"], ["Uso", "Logística e varejo"], ["Medidas", CONSULT]]),
  },
  {
    slug: "ribbon-cera",
    category: "ribbons",
    name: "Ribbon de Cera",
    short: "Solução econômica para etiquetas de papel de uso geral.",
    description: "O ribbon de cera é a opção econômica para etiquetas de papel couché em aplicações de uso geral, como expedição e estoque.",
    image: `${P}/ribbon-resina.jpg`,
    linha: "Cera",
    marca: "Camasso",
    highlights: ["Opção econômica", "Indicado para papel couché", "Expedição e estoque", "Reposição com entrega nacional"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Ribbon de Cera"], ["Tipo", "Cera"], ["Uso", "Expedição e estoque"], ["Medidas", CONSULT]]),
  },
  // ---- Unitarização
  {
    slug: "embalagem-unitarizacao",
    category: "unitarizacao",
    name: "Embalagem de Unitarização",
    short: "Embalagem para dispensação unitária, compatível com as principais unitarizadoras.",
    description: "Embalagens para dispensação unitária de medicamentos, compatíveis com Opuspac, SisnacMed e Mea Modul, para farmácia hospitalar.",
    image: `${P}/unitarizacao-embalagem.jpg`,
    linha: "Embalagem",
    marca: "Camasso",
    highlights: ["Compatível com Opuspac, SisnacMed e Mea Modul", "Farmácia hospitalar", "Fabricação própria", "Ribbon Near Edge para unitarizadoras"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Embalagem de Unitarização"], ["Segmento", "Farmácia hospitalar"], ["Compatibilidade", "Opuspac, SisnacMed e Mea Modul"], ["Medidas", CONSULT]]),
  },
  // ---- Impressoras térmicas
  {
    slug: "impressora-de-pulseira-gs2208d",
    category: "impressoras-termicas",
    name: "Impressora de pulseira GS2208D",
    short: "Impressora térmica desktop para pulseiras de identificação, em comodato.",
    description: "A impressora GS2208D imprime as pulseiras de identificação hospitalar com nome, prontuário e código de barras. Fornecida em comodato, com manutenção e suporte técnico nacional.",
    image: `${P}/impressora-de-pulseira.jpg`,
    linha: "Pulseira",
    marca: "Gainscha",
    highlights: ["Impressão de pulseiras", "Em comodato", "Manutenção preventiva e corretiva", "Substituição de peças"],
    specs: spec([["Fabricante", "Gainscha"], ["Produto", "Impressora GS2208D"], ["Segmento", "Pulseira"], ["Tipo", "Desktop"], ["Contratação", "Compra ou comodato (outsourcing)"], ["Largura de impressão", CONSULT], ["Velocidade máxima", CONSULT], ["Resolução (dpi)", CONSULT], ["Linguagem de impressão", CONSULT], ["Conectividade", CONSULT]]),
  },
  {
    slug: "impressora-de-etiqueta-ga2408t",
    category: "impressoras-termicas",
    name: "Impressora de etiqueta GA2408T",
    short: "Impressora térmica desktop para etiquetas de logística, laboratório e varejo.",
    description: "A GA2408T é uma impressora térmica desktop para etiquetas de logística, laboratório e varejo, em comodato com reposição de ribbon e suporte técnico nacional.",
    image: `${P}/impressora-de-etiqueta.jpg`,
    linha: "Desktop",
    marca: "Gainscha",
    highlights: ["Etiquetas de remessa, estoque e laboratório", "Em comodato", "Reposição de ribbon automática", "Suporte técnico nacional"],
    specs: spec([["Fabricante", "Gainscha"], ["Produto", "Impressora GA2408T"], ["Segmento", "Etiqueta"], ["Tipo", "Desktop"], ["Contratação", "Compra ou comodato (outsourcing)"], ["Largura de impressão", CONSULT], ["Velocidade máxima", CONSULT], ["Resolução (dpi)", CONSULT], ["Linguagem de impressão", CONSULT], ["Conectividade", CONSULT]]),
  },
  {
    slug: "impressora-industrial-gi2408t",
    category: "impressoras-termicas",
    name: "Impressora industrial Gi2408T",
    short: "Impressora industrial para alto volume de etiquetas em indústria e logística.",
    description: "A Gi2408T é a impressora industrial para alto volume de etiquetas, indicada para indústria e logística, com ribbon de resina ou cera e suporte técnico nacional.",
    image: `${P}/impressora-de-etiqueta.jpg`,
    linha: "Industrial",
    marca: "Gainscha",
    highlights: ["Alto volume de impressão", "Indústria e logística", "Em comodato", "Manutenção preventiva e corretiva"],
    specs: spec([["Fabricante", "Gainscha"], ["Produto", "Impressora Gi2408T"], ["Segmento", "Etiqueta"], ["Tipo", "Industrial"], ["Contratação", "Compra ou comodato (outsourcing)"], ["Largura de impressão", CONSULT], ["Velocidade máxima", CONSULT], ["Resolução (dpi)", CONSULT], ["Linguagem de impressão", CONSULT], ["Conectividade", CONSULT]]),
  },
  {
    slug: "impressora-de-cupom-wp80c",
    category: "impressoras-termicas",
    name: "Impressora de cupom WP80C",
    short: "Impressora térmica de cupom para PDVs e totens.",
    description: "A WP80C imprime cupons e senhas em PDVs e totens de autoatendimento, em comodato com suporte técnico nacional.",
    image: `${P}/impressora-de-etiqueta.jpg`,
    linha: "Cupom",
    marca: "Gainscha",
    highlights: ["Cupom e senha", "Para PDV e totem", "Em comodato", "Suporte técnico nacional"],
    specs: spec([["Fabricante", "Gainscha"], ["Produto", "Impressora WP80C"], ["Segmento", "Cupom"], ["Contratação", "Compra ou comodato (outsourcing)"], ["Largura de impressão", CONSULT], ["Velocidade máxima", CONSULT], ["Resolução (dpi)", CONSULT], ["Linguagem de impressão", CONSULT], ["Conectividade", CONSULT]]),
  },
  // ---- Totens
  {
    slug: "totem-pro",
    category: "totens",
    name: "Totem PRO",
    short: "Totem de autoatendimento com tela touch 4K para triagem e check-in.",
    description: "O Totem PRO leva autoatendimento ao hospital, ao varejo e ao serviço público: tela touch 4K, emissão de senha e conectividade completa, em comodato.",
    image: `${P}/totem-pro.jpg`,
    linha: "Triagem e check-in",
    marca: "Camasso",
    highlights: ["Tela touch 4K", "Emissão de senha", "Android e conectividade completa", "Em comodato"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Totem PRO"], ["Segmento", "Saúde, varejo e serviços"], ["Contratação", "Compra ou comodato (outsourcing)"], ["Dimensões e configuração", CONSULT]]),
  },
  {
    slug: "totem-smart",
    category: "totens",
    name: "Totem Smart",
    short: "Versão compacta do totem de autoatendimento para o balcão e a recepção.",
    description: "O Totem Smart traz o autoatendimento em formato compacto para recepções e balcões, com tela touch, conectividade completa e suporte técnico nacional.",
    image: `${P}/totem-pro.jpg`,
    linha: "Triagem e check-in",
    marca: "Camasso",
    highlights: ["Formato compacto", "Tela touch", "Android e conectividade completa", "Em comodato"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "Totem Smart"], ["Segmento", "Saúde, varejo e serviços"], ["Contratação", "Compra ou comodato (outsourcing)"], ["Dimensões e configuração", CONSULT]]),
  },
  // ---- PDVs
  {
    slug: "pdv-hd780pro",
    category: "pdvs",
    name: "PDV HD780 Pro",
    short: "Terminal de ponto de venda com tela touch e Android.",
    description: "O PDV HD780 Pro é um terminal com tela touch e Android para o caixa, com impressora de cupom integrada, em comodato com suporte técnico nacional.",
    image: `${P}/pdv-hd780pro.jpg`,
    linha: "Caixa",
    marca: "Camasso",
    highlights: ["Tela touch e Android", "Impressora de cupom integrada", "Em comodato", "Varejo, supermercados e farmácias"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "PDV HD780 Pro"], ["Segmento", "Varejo"], ["Contratação", "Compra ou comodato (outsourcing)"], ["Configuração", CONSULT]]),
  },
  {
    slug: "pdv-hd280f",
    category: "pdvs",
    name: "PDV HD280F",
    short: "Terminal de balcão com tela touch para atendimento rápido.",
    description: "O PDV HD280F é o terminal de balcão com tela touch para atendimento rápido em varejo, farmácias e serviços, em comodato com suporte técnico nacional.",
    image: `${P}/pdv-varejo.jpg`,
    linha: "Balcão",
    marca: "Camasso",
    highlights: ["Tela touch", "Impressora de cupom integrada", "Em comodato", "Suporte técnico nacional"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", "PDV HD280F"], ["Segmento", "Varejo"], ["Contratação", "Compra ou comodato (outsourcing)"], ["Configuração", CONSULT]]),
  },
  // ---- Telas interativas
  {
    slug: "tela-interativa-43",
    category: "telas-interativas",
    name: 'Tela interativa 43"',
    short: "Tela 4K com touch screen para reuniões, treinamento e educação.",
    description: 'A tela interativa de 43" tem resolução 4K e touch screen, para salas de reunião, treinamento, educação e consultórios. Há modelos de 43 a 86 polegadas.',
    image: `${P}/tela-interativa-43.jpg`,
    linha: "4K touch",
    marca: "Camasso",
    highlights: ["4K com touch screen", "Reuniões, treinamento e educação", "De 43 a 86 polegadas", "Em comodato"],
    specs: spec([["Fabricante", "Camasso"], ["Produto", 'Tela interativa 43"'], ["Resolução", "4K"], ["Tela", "Touch screen"], ["Contratação", "Compra ou comodato (outsourcing)"], ["Outros tamanhos", "43 a 86 polegadas, sob consulta"]]),
  },
];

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
export type MenuGroup = { label: string; href: string; cols: { title?: string; links: MenuLink[] }[]; footer?: MenuLink };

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
    href: "/para-sua-empresa/",
    cols: [
      { links: SEGMENT_LIST.slice(0, 6).map((s) => ({ label: s.title, href: `/para-sua-empresa/${s.slug}/` })) },
      { links: SEGMENT_LIST.slice(6).map((s) => ({ label: s.title, href: `/para-sua-empresa/${s.slug}/` })) },
    ],
  },
  {
    label: "Institucional",
    href: "/quem-somos/",
    cols: [
      {
        links: [
          { label: "Quem somos", href: "/quem-somos/" },
          { label: "Certificações", href: "/certificacoes/" },
          { label: "Trabalhe conosco", href: "https://www.linkedin.com/company/camasso/jobs/", external: true },
        ],
      },
    ],
  },
  {
    label: "Conteúdos",
    href: "/#blog",
    cols: [
      {
        links: [
          { label: "Blog", href: "/#blog" },
          { label: "YouTube", href: "https://www.youtube.com/@camassosolucoes7538", external: true },
        ],
      },
    ],
  },
];
