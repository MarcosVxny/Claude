/**
 * Produtos do catálogo, com dados dos catálogos oficiais em PDF da Camasso (enviados pelo Marcos).
 * Onde o catálogo não traz o dado, o campo não aparece (não inventamos valores).
 * ATENÇÃO (revisar com a Camasso): no catálogo de impressoras, a ficha da GS-2208D traz resolução/velocidade/largura que
 * parecem de um monitor (15" LCD, 1920x1080). Esses três campos foram omitidos; a ficha da WP80C repete campos de mídia
 * da GI-2408T, também omitidos.
 */
import type { Product } from "./catalog";

const P = "/img/produtos";
const C = "Camasso";
type R = [string, string][];

const warranty = "Impressora: 2 anos; Cabeçote: 25 km ou 12 meses; Rolo: 50 km ou 12 meses";
const mediaPrint = "Contínua, die-cut, black mark, fan-fold, notched";
const codes2d = "QR, Micro QR, PDF417, Micro PDF417, Data Matrix, MaxiCode, Aztec";
const code1d = "Code 11, 39, 93, 128, UPC-A/E, UCC-128, Codabar, EAN-8/13, Interleaved 2 of 5, ITF14, MSI, entre outros";
const emul = "TSPL, EPL, ZPL, ZPL II, DPL";
const ambient = (extra: string): R => [["Operação", "5 °C a 40 °C; umidade 25–85% (sem condensação)"], ["Armazenamento", "–40 °C a 60 °C; umidade 10–90% (sem condensação)"], ["Sustentabilidade", extra]];

const bracelet = (name: string, p: Partial<Product> & Pick<Product, "slug" | "short" | "description" | "highlights" | "image" | "linha">, specs: R, groups: Product["groups"], cfg?: Product["config"]): Product => ({
  category: "pulseiras",
  name,
  marca: C,
  specs,
  groups,
  config: cfg,
  ...p,
});

const RAW: Product[] = [
  // ================= PULSEIRAS =================
  bracelet(
    "Pulseira Premium",
    {
      slug: "pulseira-premium",
      short: "Pulseira hospitalar em BOPP térmico: resistente a água e álcool, com durabilidade mínima de 10 dias.",
      description:
        "A Pulseira Premium é feita de BOPP térmico, um material macio, antialérgico, atraumático e anatômico, resistente a sangue, sabão e produtos de higiene. Possui adesivo hotmelt de alto TAC, aplicado apenas no lacre, e uma barreira protetora para maior durabilidade e legibilidade dos dados impressos.",
      highlights: ["Resistente à água: pode ser usada durante o banho ou procedimentos com contato com água", "Resistente ao álcool, comum em ambientes de saúde", "Durabilidade mínima de 10 dias", "Cantos arredondados, sem risco de cortes ou arranhões"],
      image: `${P}/pulseira-premium.jpg`,
      linha: "Premium",
    },
    [["Fabricante", C], ["Produto", "Pulseira Premium"], ["Segmento", "Hospitalar"], ["Material", "BOPP térmico, antialérgico, atraumático e anatômico"], ["Adesivo", "Hotmelt de alto TAC, aplicado apenas no lacre"], ["Durabilidade mínima", "10 dias"], ["Impressão", "Térmica direta"], ["Modelos", "Adulto, Infantil e Neonatal ajustável"]],
    [
      { title: "Modelo Adulto", rows: [["Dimensão da pulseira", "24 x 270 mm"], ["Área de impressão", "24 x 110 mm"], ["Quantidade por rolo", "200 pulseiras / 54 metros por rolo"], ["Embalagem", "10 rolos por caixa"], ["Cores disponíveis", "7 opções"], ["Código do produto", "90090002"]] },
      { title: "Modelo Infantil", rows: [["Dimensão da pulseira", "20 x 175 mm"], ["Área de impressão", "20 x 90 mm"], ["Quantidade por rolo", "300 pulseiras / 54 metros por rolo"], ["Embalagem", "12 rolos por caixa"], ["Cores disponíveis", "1 opção"], ["Código do produto", "90090061"]] },
      { title: "Modelo Neonatal ajustável", rows: [["Dimensão da pulseira", "20 x 195 mm"], ["Área de impressão", "45 mm"], ["Quantidade por rolo", "200 pulseiras / 60 metros por rolo"], ["Embalagem", "10 rolos por caixa"], ["Cores disponíveis", "1 opção"], ["Código do produto", "90090137"]] },
    ],
    [
      { title: "Modelo", desc: "Escolha o tamanho conforme o paciente.", options: ["Adulto", "Infantil", "Neonatal ajustável"] },
      { title: "Tipo de impressão", desc: "Impressão térmica direta, sem ribbon.", options: ["Térmica direta (sem ribbon)"] },
      { title: "Apresentação", desc: "Fornecida em rolo.", options: ["Rolo", "Personalizado"] },
    ],
  ),
  bracelet(
    "Pulseira Soft",
    {
      slug: "pulseira-soft",
      short: "O melhor custo-benefício em pulseiras térmicas, indicada para internações de curta duração.",
      description:
        "A Pulseira Soft é a melhor opção em termos de custo-benefício na categoria de pulseiras térmicas. Projetada para oferecer segurança e conforto, é ideal para ambientes hospitalares que precisam de uma solução eficiente e econômica, especialmente em internações de curta duração, em que a identificação rápida e precisa dos pacientes é essencial.",
      highlights: ["Resiste a banhos regulares em temperaturas moderadas", "Adequada à exposição a produtos à base de álcool", "Conforto para pacientes ativos", "Resistência mínima esperada de até 5 dias"],
      image: `${P}/pulseira-soft.jpg`,
      linha: "Soft",
    },
    [["Fabricante", C], ["Produto", "Pulseira Soft"], ["Segmento", "Hospitalar"], ["Material", "BOPP térmico"], ["Durabilidade esperada", "Até 5 dias"], ["Impressão", "Térmica direta"], ["Modelo", "Adulto"]],
    [{ title: "Modelo Adulto", rows: [["Dimensão da pulseira", "24 x 270 mm"], ["Área de impressão", "90 mm"], ["Quantidade por rolo", "200 pulseiras / 54 metros por rolo"], ["Embalagem", "10 rolos por caixa"], ["Cores disponíveis", "7 opções"], ["Código do produto", "90090139"]] }],
    [
      { title: "Modelo", desc: "Disponível no modelo adulto.", options: ["Adulto"] },
      { title: "Tipo de impressão", desc: "Impressão térmica direta, sem ribbon.", options: ["Térmica direta (sem ribbon)"] },
      { title: "Apresentação", desc: "Fornecida em rolo.", options: ["Rolo", "Personalizado"] },
    ],
  ),
  bracelet(
    "Pulseira em Cartucho",
    {
      slug: "pulseira-cartucho",
      short: "Pulseiras em cartucho com micro chip, para os equipamentos ZD510 e HC100.",
      description:
        "Nossas pulseiras para uso em cartuchos são equipadas com micro chip, que detecta automaticamente o tipo e o tamanho da pulseira e ajusta as configurações para garantir a melhor qualidade de impressão. Os cartuchos são compatíveis exclusivamente com os equipamentos dos modelos ZD510 e HC100.",
      highlights: ["Tamanhos neonatal, infantil e adulto", "Carregamento rápido e fácil do cartucho", "Configuração automática da velocidade de impressão", "Impressão térmica direta de códigos de barras, texto e gráficos"],
      image: `${P}/impressora-de-pulseira.jpg`,
      linha: "Cartucho",
    },
    [["Fabricante", C], ["Produto", "Pulseira em Cartucho"], ["Segmento", "Hospitalar"], ["Material", "BOPP térmico"], ["Compatibilidade", "Exclusiva com os equipamentos ZD510 e HC100"], ["Impressão", "Térmica direta"], ["Cores", "Branca, amarela, verde, azul, laranja, vermelha e lilás"], ["Resistência", "Água, sabonetes, espumas, álcool e outros produtos"]],
    [
      { title: "Modelo Adulto", rows: [["Dimensão da pulseira", "25 x 279 mm"], ["Área de impressão", "24 x 110 mm"], ["Quantidade por rolo", "200 pulseiras / 56 metros por rolo"], ["Embalagem", "6 rolos por caixa"], ["Cores disponíveis", "7 opções"], ["Código do produto", "90090086"]] },
      { title: "Modelo Infantil", rows: [["Dimensão da pulseira", "25 x 177,8 mm"], ["Área de impressão", "24 x 110 mm"], ["Quantidade por rolo", "300 pulseiras / 54 metros por rolo"], ["Embalagem", "6 rolos por caixa"], ["Cores disponíveis", "1 opção"], ["Código do produto", "90090122"]] },
      { title: "Modelo Neonatal ajustável", rows: [["Dimensão da pulseira", "25 x 152 mm"], ["Área de impressão", "45 mm"], ["Quantidade por cartucho", "350 pulseiras / 54 metros"], ["Embalagem", "6 cartuchos por caixa"], ["Cores disponíveis", "1 opção"], ["Código do produto", "90090114"]] },
    ],
    [
      { title: "Modelo", desc: "Escolha o tamanho conforme o paciente.", options: ["Adulto", "Infantil", "Neonatal ajustável"] },
      { title: "Impressora compatível", desc: "Os cartuchos funcionam exclusivamente com estes equipamentos.", options: ["ZD510", "HC100"] },
      { title: "Apresentação", desc: "Fornecida em cartucho.", options: ["Cartucho"] },
    ],
  ),
  bracelet(
    "Pulseira de Classificação em Rolo",
    {
      slug: "pulseira-classificacao-em-rolo",
      short: "Pulseira de classificação de risco em rolo, com lacre picotado inviolável.",
      description:
        "Nossas pulseiras de classificação em rolo são essenciais para categorizar pacientes, proporcionando um sistema claro e eficiente de gestão de riscos em ambientes hospitalares. Fabricadas com materiais de alta qualidade, oferecem durabilidade e conforto para uso prolongado, garantindo uma identificação visual precisa e segura.",
      highlights: ["Lacre picotado inviolável, com cortes de segurança contra adulteração", "Resistente a rasgos, água, produtos químicos, calor e frio", "Cortes de segurança impedem tentativas de violação", "Desenvolvida para suportar diferentes condições de uso"],
      image: `${P}/pulseira-classificacao-rolo.jpg`,
      linha: "Classificação de risco",
    },
    [["Fabricante", C], ["Produto", "Pulseira de Classificação em Rolo"], ["Segmento", "Hospitalar"], ["Material", "BOPP térmico"], ["Lacre", "Picotado inviolável, com cortes de segurança"], ["Apresentação", "Rolo"]],
    [{ title: "Modelo Papel", rows: [["Dimensão da pulseira", "15 x 270 mm"], ["Área de impressão", "24 x 110 mm"], ["Quantidade por rolo", "200 pulseiras / 54 metros por rolo"], ["Embalagem", "16 rolos por caixa"], ["Cores disponíveis", "5 opções"]] }],
    [
      { title: "Cores", desc: "Cinco opções para a classificação.", options: ["5 cores disponíveis"] },
      { title: "Tipo de impressão", desc: "Impressão térmica direta, sem ribbon.", options: ["Térmica direta (sem ribbon)"] },
      { title: "Apresentação", desc: "Fornecida em rolo.", options: ["Rolo", "Personalizado"] },
    ],
  ),
  bracelet(
    "Pulseira em Folhas",
    {
      slug: "pulseira-em-folhas",
      short: "Pulseiras de classificação em folha, em papel sintético, em até 29 cores.",
      description:
        "Nossas pulseiras de classificação em folha são essenciais para categorizar pacientes, proporcionando um sistema claro e eficiente de gestão de riscos em ambientes hospitalares. Confeccionada em papel sintético brilhante e resistente, com lacre inviolável, sem látex, permite a impressão de dados em toda a sua extensão e oferece conforto para uso prolongado.",
      highlights: ["Ampla gama de cores: 29 opções", "Papel sintético brilhante e resistente", "Lacre inviolável e sem látex", "Impressão de dados em toda a extensão"],
      image: `${P}/pulseira-classificacao-rolo.jpg`,
      linha: "Em folhas",
    },
    [["Fabricante", C], ["Produto", "Pulseira em Folhas"], ["Segmento", "Hospitalar"], ["Material", "Papel sintético brilhante (BOPP térmico)"], ["Lacre", "Inviolável"], ["Látex", "Não contém"], ["Modelos", "Adulto, Autismo e Doenças ocultas"]],
    [
      { title: "Modelo Adulto", rows: [["Dimensão da pulseira", "20 x 240 mm"], ["Área de impressão", "17 x 210 mm"], ["Quantidade por folha", "10 pulseiras"], ["Cores disponíveis", "29 opções"]] },
      { title: "Modelo Autismo", rows: [["Dimensão da pulseira", "20 x 240 mm"], ["Área de impressão", "17 x 210 mm"], ["Quantidade por folha", "10 pulseiras"], ["Cores disponíveis", "29 opções"]] },
      { title: "Modelo Doenças ocultas", rows: [["Dimensão da pulseira", "20 x 240 mm"], ["Área de impressão", "17 x 210 mm"], ["Quantidade por folha", "10 pulseiras"], ["Cores disponíveis", "29 opções"]] },
    ],
    [
      { title: "Modelo", desc: "Escolha conforme a necessidade de identificação.", options: ["Adulto", "Autismo", "Doenças ocultas"] },
      { title: "Cores", desc: "Ampla gama de cores.", options: ["29 cores disponíveis"] },
      { title: "Apresentação", desc: "Fornecida em folha, 10 pulseiras por folha.", options: ["Folha"] },
    ],
  ),
  bracelet(
    "Pulseira Pronto Atendimento",
    {
      slug: "pulseira-pronto-atendimento",
      short: "Pulseira econômica para identificação rápida em UPAs, pronto-socorro e entrada do hospital.",
      description:
        "A pulseira de pronto atendimento é um modelo desenvolvido exclusivamente para uso em pronto atendimento médico, ideal para aplicações que pedem rapidez e descarte no mesmo dia. Combina qualidade com excelente custo-benefício e está disponível em papel (100% papel) e em BOPP térmico sem barreira de resistência.",
      highlights: ["Identificação segura por transferência térmica direta", "Redução de custos no pronto atendimento", "Agilidade na identificação na chegada ao hospital, UPA e PS", "Disponível em papel e em BOPP térmico"],
      image: `${P}/pulseira-soft.jpg`,
      linha: "Pronto atendimento",
    },
    [["Fabricante", C], ["Produto", "Pulseira Pronto Atendimento"], ["Segmento", "Hospitalar (UPA, pronto-socorro)"], ["Uso", "Aplicações com descarte no mesmo dia"], ["Impressão", "Térmica direta"], ["Modelos", "Papel e BOPP"]],
    [
      { title: "Modelo Papel", rows: [["Dimensão da pulseira", "24 x 270 mm"], ["Área de impressão", "90 mm (lacre: 24 x 110 mm)"], ["Material", "100% papel"], ["Quantidade por rolo", "200 pulseiras / 54 metros por rolo"], ["Embalagem", "10 rolos por caixa"], ["Cores disponíveis", "7 opções"]] },
      { title: "Modelo BOPP", rows: [["Dimensão da pulseira", "24 x 270 mm"], ["Área de impressão", "90 mm (lacre: 24 x 110 mm)"], ["Material", "BOPP térmico, sem barreira de resistência"], ["Quantidade por rolo", "200 pulseiras / 54 metros por rolo"], ["Embalagem", "10 rolos por caixa"], ["Cores disponíveis", "7 opções"]] },
    ],
    [
      { title: "Material", desc: "Duas opções para uso de curta duração.", options: ["Papel", "BOPP"] },
      { title: "Tipo de impressão", desc: "Impressão térmica direta, sem ribbon.", options: ["Térmica direta (sem ribbon)"] },
      { title: "Apresentação", desc: "Fornecida em rolo.", options: ["Rolo", "Personalizado"] },
    ],
  ),

  // ================= ETIQUETAS =================
  ...(["BOPP", "Couché", "Poliéster"] as const).map((m): Product => {
    const d = {
      BOPP: { slug: "etiqueta-bopp", img: `${P}/etiqueta-bopp.jpg`, short: "Etiqueta em BOPP (branco ou transparente), alta resistência a umidade e refrigeração.", desc: "O BOPP é o material indicado para ambientes com umidade, refrigeração e contato com líquidos, como alimentos, bebidas, hospitalar e laboratório. Está disponível nas opções branco e transparente, em vários subtipos, e é impresso com ribbon de resina ou misto.", ribbon: "Resina ou misto", dur: "Média a alta", uses: "Alimentos, bebidas, cosméticos, farmácia, hospitalar, laboratório e remessa", hl: ["Branco e transparente", "Resiste a refrigeração, condensação e contato com líquidos", "Subtipos: fosco acrílico, fosco borracha, branco brilhante, prata brilho, tag BOPP térmico, autoclave", "Impressão com ribbon de resina ou misto"] },
      "Couché": { slug: "etiqueta-couche", img: `${P}/etiqueta-bopp.jpg`, short: "Etiqueta em papel couché, fosco ou brilhante, para uso geral em ambiente interno.", desc: "O papel couché, fosco ou brilhante, é a opção econômica para identificação em ambiente interno e seco, como código de barras, controle interno, logística e uso promocional. A impressão é feita com ribbon de cera.", ribbon: "Cera", dur: "Baixa a média", uses: "Código de barras, controle interno, logística, promocional", hl: ["Papel couché fosco ou brilhante", "Opção econômica para ambiente interno", "Subtipos: acrílico 22g e 30g, borracha 22g, removível, monolúcido, tag couché 150g", "Impressão com ribbon de cera"] },
      "Poliéster": { slug: "etiqueta-poliester", img: `${P}/etiqueta-bopp.jpg`, short: "Etiqueta em poliéster (cromo fosco ou prata), durabilidade muito alta para ativos e indústria.", desc: "O poliéster, disponível em cromo fosco ou prata, é o material de maior durabilidade: indicado para ativo fixo, patrimônio, indústria, produtos químicos e laboratório, em ambientes internos e externos, com alta temperatura, poeira e contato com líquidos. A impressão usa ribbon de resina.", ribbon: "Resina (alta resistência)", dur: "Alta a muito alta", uses: "Ativo fixo, patrimônio, industrial, produtos químicos e laboratório", hl: ["Cromo fosco ou prata", "Durabilidade muito alta, em ambiente interno e externo", "Resiste a alta temperatura, poeira e líquidos", "Impressão com ribbon de resina"] },
    }[m];
    return {
      slug: d.slug,
      category: "etiquetas",
      name: `Etiqueta ${m}`,
      short: d.short,
      description: d.desc,
      image: d.img,
      linha: m,
      marca: C,
      highlights: d.hl,
      specs: [["Fabricante", C], ["Produto", `Etiqueta térmica ${m}`], ["Material", m === "Couché" ? "Papel couché (fosco ou brilhante)" : m === "BOPP" ? "BOPP (branco ou transparente)" : "Poliéster (cromo fosco ou prata)"], ["Aplicações", d.uses], ["Durabilidade esperada", d.dur], ["Ribbon indicado", d.ribbon], ["Impressão", "Térmica (transferência térmica)"], ["Medidas e cores", "Diversas, sob demanda"]],
      config: [
        { title: "Material", desc: "O material define a durabilidade.", options: ["BOPP", "Couché", "Poliéster", "Outros (papel sintético, nylon resinado)"] },
        { title: "Ribbon", desc: `Indicado para esta etiqueta: ${d.ribbon.toLowerCase()}.`, options: ["Cera", "Misto", "Resina"] },
        { title: "Formato", desc: "Diversas cores e dimensões.", options: ["Rolo", "Personalizado"] },
      ],
    };
  }),

  // ================= RIBBONS =================
  ...(["Cera", "Misto", "Resina"] as const).map((t): Product => ({
    slug: `ribbon-${t.toLowerCase()}`,
    category: "ribbons",
    name: `Ribbon de ${t}`,
    short: { Cera: "Ribbon de cera para etiquetas de papel couché, em ambiente interno e seco.", Misto: "Ribbon misto para etiquetas de BOPP e uso em expedição.", Resina: "Ribbon de resina para a maior resistência: poliéster, indústria e laboratório." }[t],
    description: {
      Cera: "O ribbon de cera é a opção econômica para etiquetas de papel couché, indicado para código de barras, controle interno, logística e uso promocional em ambiente interno e seco.",
      Misto: "O ribbon misto equilibra resistência e custo e é indicado para etiquetas de BOPP e de couché ou BOPP em remessa e expedição, com exposição a manuseio e umidade.",
      Resina: "O ribbon de resina entrega a máxima resistência a atrito, calor, umidade e produtos químicos. É o indicado para etiquetas de poliéster e BOPP em alimentos, bebidas, hospitalar, laboratório, indústria e patrimônio.",
    }[t],
    image: `${P}/ribbon-resina.jpg`,
    linha: t,
    marca: C,
    highlights: { Cera: ["Opção econômica", "Para papel couché", "Ambiente interno e seco", "Compatível com as impressoras Camasso"], Misto: ["Equilíbrio entre custo e resistência", "Para BOPP e couché", "Exposição a manuseio e umidade", "Compatível com as impressoras Camasso"], Resina: ["Resistência máxima", "Para poliéster e BOPP", "Refrigeração, calor e líquidos", "Compatível com as impressoras Camasso"] }[t],
    specs: [["Fabricante", C], ["Produto", `Ribbon de ${t}`], ["Tipo", t], ["Etiquetas compatíveis", { Cera: "Papel couché", Misto: "Couché e BOPP", Resina: "BOPP e poliéster" }[t]], ["Aplicações", { Cera: "Código de barras, controle interno, logística, promocional", Misto: "Remessa, farmácia, cosméticos", Resina: "Alimentos, hospitalar, laboratório, indústria, patrimônio" }[t]], ["Medidas", "Sob consulta (conforme a impressora)"]],
    config: [
      { title: "Tipo de ribbon", desc: "Cada tipo combina com uma superfície.", options: ["Cera", "Misto", "Resina"] },
      { title: "Etiqueta compatível", desc: "O ribbon deve combinar com a etiqueta.", options: ["Couché", "BOPP", "Poliéster"] },
    ],
  })),

  // ================= UNITARIZAÇÃO =================
  {
    slug: "embalagem-opuspac",
    category: "unitarizacao",
    name: "Embalagem Unitarização Opuspac",
    short: "Embalagens exclusivas para os equipamentos Opus 30G, 30X, 30E e AIVAK Pro.",
    description:
      "Nossas embalagens de unitarização são desenvolvidas com materiais de alta qualidade para garantir segurança, praticidade e conformidade em todo o processo de dispensação de medicamentos. Esta linha é exclusiva para os equipamentos Opuspac: Opus 30G, Opus 30X, Opus 30E e AIVAK Pro.",
    image: `${P}/unitarizacao-embalagem.jpg`,
    linha: "Opuspac",
    marca: C,
    highlights: ["Impressão durável e resistente", "Sistema abre-fácil", "Tarjas coloridas para identificação rápida", "Selagem lateral segura"],
    specs: [["Fabricante", C], ["Produto", "Embalagem de unitarização para Opuspac"], ["Equipamentos", "Opus 30G, Opus 30X, Opus 30E e AIVAK Pro"], ["Material", "BOPP (branco perolado + transparente ou branco frente e verso)"], ["Dimensões", "60x60 mm, 60x100 mm, 70x80 mm, 70x130 mm, 90x150 mm, 90x200 mm"], ["Espessura", "30 micras"], ["Impressão", "Termo transferência (ribbon)"]],
    config: [{ title: "Equipamento", desc: "Embalagem exclusiva para estes modelos.", options: ["Opus 30G", "Opus 30X", "Opus 30E", "AIVAK Pro"] }, { title: "Impressão", desc: "Termo transferência.", options: ["Com ribbon"] }],
  },
  {
    slug: "embalagem-sisnacmed",
    category: "unitarizacao",
    name: "Embalagem Unitarização SisnacMed",
    short: "Embalagens em PEBD para os equipamentos SisnacMed.",
    description:
      "Embalagens de unitarização produzidas em PEBD de alta qualidade, garantindo segurança e conformidade na dispensação de medicamentos. Compatíveis com os equipamentos SisnacMed Totalpack, Unidose 5060, Unidose 5060 A2, Unidose 50, Unidose 50 A2 e Unidose 30DX.",
    image: `${P}/unitarizacao-embalagem.jpg`,
    linha: "SisnacMed",
    marca: C,
    highlights: ["Impressão durável e resistente", "Serrilhas laterais para abertura prática", "Tarjas coloridas para identificação rápida", "Selagem segura"],
    specs: [["Fabricante", C], ["Produto", "Embalagem de unitarização para SisnacMed"], ["Equipamentos", "Totalpack, Unidose 5060, Unidose 5060 A2, Unidose 50, Unidose 50 A2 e Unidose 30DX"], ["Material", "Filme transparente PEBD"], ["Dimensões", "50x50 mm, 50x110 mm, 60x115 mm, 70x70 mm, 70x130 mm, 100x150 mm, 100x200 mm"], ["Espessura", "130 micras"], ["Impressão", "Termo transferência (ribbon)"]],
    config: [{ title: "Equipamento", desc: "Compatível com a linha SisnacMed.", options: ["Totalpack", "Unidose 5060", "Unidose 5060 A2", "Unidose 50", "Unidose 50 A2", "Unidose 30DX"] }, { title: "Impressão", desc: "Termo transferência.", options: ["Com ribbon"] }],
  },
  {
    slug: "embalagem-mea-modul",
    category: "unitarizacao",
    name: "Embalagem Unitarização Mea Modul",
    short: "Embalagens em PET/PE para os equipamentos Mea Modul MU2000 e MU3000.",
    description:
      "Embalagens compatíveis com os equipamentos Mea Modul MU2000 e MU3000, desenvolvidas para alta performance e confiabilidade na dispensação unitária de medicamentos, com selagem direta no equipamento.",
    image: `${P}/unitarizacao-embalagem.jpg`,
    linha: "Mea Modul",
    marca: C,
    highlights: ["Impressão durável e resistente", "Sistema abre-fácil", "Tarjas coloridas", "Selagem direta no equipamento"],
    specs: [["Fabricante", C], ["Produto", "Embalagem de unitarização para Mea Modul"], ["Equipamentos", "MU2000 e MU3000"], ["Material", "PET/PE transparente ou branco perolado fotossensível"], ["Largura", "157 mm"], ["Rolo", "Ø 280 mm; 893 metros por rolo"], ["Espessura", "40 micras"], ["Impressão", "Termo transferência (ribbon)"]],
    config: [{ title: "Equipamento", desc: "Compatível com a linha Mea Modul.", options: ["MU2000", "MU3000"] }, { title: "Impressão", desc: "Termo transferência.", options: ["Com ribbon"] }],
  },

  // ================= IMPRESSORAS TÉRMICAS =================
  {
    slug: "impressora-de-pulseira-gs2208d",
    category: "impressoras-termicas",
    name: "Impressora de Pulseiras GS-2208D",
    short: "Impressora térmica desktop de 2 polegadas para pulseiras, com conectividade versátil.",
    description:
      "A GS-2208D é a impressora térmica desktop de 2 polegadas da Camasso para pulseiras de identificação. Compacta e fácil de operar e configurar, reúne alta produtividade, flexibilidade de mídia e conectividade versátil (USB, Ethernet, Bluetooth e Wi-Fi opcionais), com emulações TSPL, EPL, ZPL, ZPL II e DPL.",
    image: `${P}/impressora-de-pulseira.jpg`,
    linha: "Pulseira",
    marca: C,
    highlights: ["Portabilidade total", "Conectividade versátil", "Flexibilidade de mídia", "Fácil de operar e configurar"],
    specs: [["Fabricante", C], ["Produto", "Impressora Térmica Desktop GS-2208D (2 polegadas)"], ["Tipo de impressão", "Térmica direta"], ["Tipos de mídia", mediaPrint], ["Largura de mídia", "18–65 mm (0,7”–2,5”)"], ["Espessura da mídia", "0,06–0,19 mm (2,36–7,48 mil)"], ["Diâmetro de rolo", "Até 127 mm (5”) OD"], ["Sensores", "Cabeça aberta, reflexivo (ajustável), transmissivo (fixo), front-reflective"], ["Emulações", emul], ["Códigos de barras 1D", code1d], ["Códigos de barras 2D", codes2d + ", Grid Matrix"], ["Rotação", "0°, 90°, 180°, 270°"]],
    groups: [
      { title: "Interface e hardware", rows: [["CPU", "ARM9, 400 MHz, 32 bits"], ["Memória RAM", "64 MB SDRAM"], ["Memória ROM", "32 MB Flash (opcional 128 MB)"], ["Interfaces", "USB 2.0, USB Host, Ethernet 10/100 Mbps, Bluetooth 4.x (opcional), Wi-Fi (opcional)"], ["Alimentação", "Fonte externa 100–240 V AC → 24 V DC, 2,5 A, 60 W"]] },
      { title: "Dimensões e condições ambientais", rows: [["Dimensões (L×A×P)", "129 × 165,3 × 244,3 mm"], ["Peso líquido", "1,35 kg"], ["Carcaça", "ABS plástico"], ...ambient("Conformidade com RoHS, REACH e WEEE"), ["Garantia", warranty]] },
    ],
    config: [
      { title: "Tipo de impressão", desc: "Impressão térmica direta, sem ribbon.", options: ["Térmica direta (sem ribbon)"] },
      { title: "Insumo compatível", desc: "O que a impressora imprime.", options: ["Pulseira em rolo", "Etiqueta em rolo", "Personalizado"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },
  {
    slug: "impressora-de-etiqueta-ga2408t",
    category: "impressoras-termicas",
    name: "Impressora de Etiquetas GA-2408T",
    short: "Impressora térmica desktop de etiquetas, 203 dpi e até 203 mm/s.",
    description:
      "A GA-2408T é a impressora térmica desktop de etiquetas da Camasso, com transferência térmica e térmica direta, resolução de 203 dpi, velocidade de até 203 mm/s e largura de impressão de 104 mm. Design clamshell de parede dupla, conectividade versátil e alta produtividade para logística, laboratório e varejo.",
    image: `${P}/impressora-de-etiqueta.jpg`,
    linha: "Desktop",
    marca: C,
    highlights: ["Transferência térmica e térmica direta", "203 dpi e até 203 mm/s", "Largura de impressão de 104 mm", "Cinco LEDs indicadores e acessórios opcionais (RTC, buzzer, cortador, peeler)"],
    specs: [["Fabricante", C], ["Produto", "Impressora de Etiquetas Térmica Desktop GA-2408T"], ["Tipo de impressão", "Transferência térmica e térmica direta"], ["Resolução", "203 dpi (8 dots/mm)"], ["Velocidade de impressão", "Até 203 mm/s (~8”/s)"], ["Largura máxima de impressão", "104 mm (4,09”)"], ["Largura máxima de etiquetas", "118 mm (máx. mídia)"], ["Comprimento máximo de impressão", "Até 25.400 mm (1.000”)"], ["Tipos de mídia", mediaPrint], ["Largura de mídia", "18–65 mm (0,7”–2,5”)"], ["Espessura da mídia", "0,06–0,19 mm (2,36–7,48 mil)"], ["Diâmetro de rolo", "Até 127 mm (5”) OD"], ["Ribbon", "Espessura 0,06–0,19 mm"], ["Emulações", emul], ["Códigos de barras 1D", code1d], ["Códigos de barras 2D", codes2d], ["Rotação", "0°, 90°, 180°, 270°"]],
    groups: [
      { title: "Interface e hardware", rows: [["Processador", "ARM9 de 400 MHz, 32 bits"], ["Memória RAM", "128 MB SDRAM"], ["Memória flash (ROM)", "128 MB"], ["Interfaces", "USB 2.0 High-Speed, USB Host, Ethernet 10/100 Mbps, RS-232"], ["Opções sem fio", "Bluetooth 4.0 (opcional), Wi-Fi 802.11 b/g/n (opcional)"], ["Construção", "Design clamshell com plástico de parede dupla"], ["Controles", "1 botão Feed, 1 interruptor de energia, 5 LEDs (Online, Erro, Ribbon, Wi-Fi/Bluetooth, Comunicação)"], ["Sensores", "Cabeça aberta, fim de ribbon, reflexivo e transmissivo (ambos ajustáveis)"]] },
      { title: "Acessórios", rows: [["Inclusos", "CD com drivers/utilitário, guia rápido, cabo USB, cabo de alimentação, 2 núcleos de ribbon, fonte externa"], ["Opcionais", "Relógio de tempo real (RTC), buzzer, cortador guilhotina, peeler"]] },
      { title: "Dimensões e condições ambientais", rows: [["Dimensões (L×A×P)", "280 × 190 × 198,3 mm"], ["Peso líquido", "2,7 kg"], ["Fonte", "Externa: AC 100–240 V, 2,5 A → DC 24 V, 2,5 A, 60 W"], ["Normas de segurança", "FCC Classe A, CE Classe A, CCC, BIS, CB"], ...ambient("Conformidade com RoHS, REACH e WEEE")] },
    ],
    config: [
      { title: "Tipo de impressão", desc: "Com ou sem ribbon.", options: ["Térmica direta (sem ribbon)", "Transferência térmica (com ribbon)"] },
      { title: "Insumo compatível", desc: "O que a impressora imprime.", options: ["Etiqueta em rolo", "Ribbon (cera, misto ou resina)", "Personalizado"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },
  {
    slug: "impressora-industrial-gi2408t",
    category: "impressoras-termicas",
    name: "Impressora Industrial GI-2408T",
    short: "Impressora térmica industrial (Série Intelligent), base robusta e alto volume.",
    description:
      "A GI-2408T (Série Intelligent) é a impressora térmica industrial da Camasso para alto volume de etiquetas, com estrutura robusta (base die-cast e tampa metálica com janela de visualização), 203 dpi, até 203 mm/s, relógio em tempo real e buzzer integrados, e suporte a rolos de até 203 mm e ribbon de 450 m.",
    image: `${P}/impressora-de-etiqueta.jpg`,
    linha: "Industrial",
    marca: C,
    highlights: ["Base robusta die-cast e tampa metálica", "203 dpi e até 203 mm/s", "Rolos de até 203 mm e ribbon de 450 m", "Relógio em tempo real (RTC) e buzzer integrados"],
    specs: [["Fabricante", C], ["Produto", "Impressora Térmica Industrial GI-2408T (Série Intelligent)"], ["Tipo de impressão", "Transferência térmica e térmica direta"], ["Resolução", "203 dpi (8 dots/mm)"], ["Velocidade de impressão", "Até 203 mm/s (~8”/s)"], ["Largura máxima de impressão", "104 mm (4,09”)"], ["Comprimento máximo de impressão", "Até 15.000 mm (600”) na versão PLUS"], ["Tipos de mídia", "Contínua, die-cut, black mark, fan-fold (externa)"], ["Largura de mídia", "20–120 mm (0,78”–4,72”)"], ["Espessura da mídia", "0,06–0,254 mm (2,36–10 mil)"], ["Diâmetro de rolo", "Até 203 mm (8”) OD"], ["Ribbon", "450 m, OD máximo 105 mm, núcleo de 1”"], ["Sensores", "Gap transmissivo, marca preta reflexivo, cabeçote aberto, fim de ribbon, fim de etiqueta"], ["Emulações", emul], ["Códigos de barras 1D", "Code 11, 39, 128, UPC, EAN, Interleaved 2 of 5, ITF14, MSI, entre outros"], ["Códigos de barras 2D", "QR, Micro QR, PDF417, Data Matrix, MaxiCode, Aztec"], ["Rotação", "0°, 90°, 180°, 270°"]],
    groups: [
      { title: "Interface e hardware", rows: [["Processador", "ARM9 de 400 MHz, 32 bits"], ["Memória RAM", "128 MB SDRAM"], ["Memória flash (ROM)", "128 MB"], ["Interfaces", "USB 2.0, USB Host, RS-232, Ethernet 10/100 Mbps; Bluetooth e Wi-Fi opcionais"], ["Funções extras", "Relógio em tempo real (RTC) e buzzer integrados"], ["Inclusos", "CD com drivers e software, guia rápido, cabo USB, cabo de alimentação e adaptador"]] },
      { title: "Dimensões e condições ambientais", rows: [["Dimensões (L×A×P)", "425 × 255 × 265 mm"], ["Peso líquido", "9,65 kg"], ["Estrutura externa", "Base robusta (die-cast) com tampa metálica e janela de visualização"], ["Normas de segurança", "FCC Classe A, CE Classe A, CCC, BIS, CB"], ...ambient("Conformidade com RoHS, REACH e WEEE")] },
    ],
    config: [
      { title: "Tipo de impressão", desc: "Com ou sem ribbon.", options: ["Térmica direta (sem ribbon)", "Transferência térmica (com ribbon)"] },
      { title: "Insumo compatível", desc: "O que a impressora imprime.", options: ["Etiqueta em rolo", "Ribbon (cera, misto ou resina)", "Personalizado"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },
  {
    slug: "impressora-de-cupom-wp80c",
    category: "impressoras-termicas",
    name: "Impressora de Cupom WP80C",
    short: "Impressora térmica de recibos de 80 mm, 203 dpi e 200 mm/s, com corte automático.",
    description:
      "A WP80C é a impressora térmica de recibos da Camasso para PDVs e totens: impressão térmica direta de 80 mm de largura, 203 dpi, 200 mm/s, comando ESC/POS, corte automático parcial e abertura de gaveta, com drivers para Windows, Linux, Android, Mac, JPOS e OPOS.",
    image: `${P}/impressora-de-etiqueta.jpg`,
    linha: "Cupom",
    marca: C,
    highlights: ["Impressão térmica direta de 80 mm", "203 dpi e 200 mm/s", "Corte automático parcial", "Drivers: Windows, Linux, Android, Mac, JPOS e OPOS"],
    specs: [["Fabricante", C], ["Produto", "Impressora Térmica de Recibos WP80C"], ["Tipo de impressão", "Térmica direta"], ["Resolução", "203 dpi (8 dots/mm)"], ["Velocidade de impressão", "200 mm/s"], ["Largura máxima de impressão", "80 mm"], ["Comando de impressão", "ESC/POS"], ["Corte automático", "Parcial"], ["Papel", "79,5 ± 0,5 mm × φ80 mm"], ["Códigos de barras 1D", "UPC-A, UPC-E, EAN13, EAN8, CODE39, ITF, CODABAR, CODE93, CODE128"], ["Códigos de barras 2D", "QR Code (somente em portas USB+LAN)"]],
    groups: [
      { title: "Interface e recursos", rows: [["Interfaces", "USB 2.0, USB Host, RS-232, Ethernet 10/100 Mbps; Bluetooth e Wi-Fi opcionais"], ["Abertura de gaveta", "DC 24 V / 1 A"], ["Buffer de entrada", "USB+Serial: 64 Kbytes / USB+LAN: 128 Kbytes"], ["NV Flash", "256 Kbytes"], ["Drivers suportados", "Windows, JPOS, OPOS, Linux, Android, Mac"]] },
      { title: "Dimensões e condições ambientais", rows: [["Dimensões", "180 (P) × 145 (L) × 130 (A) mm"], ["Peso", "0,8 kg"], ["Operação", "5 °C – 40 °C; umidade 25–85% sem condensação"], ["Armazenamento", "–40 °C – 60 °C; umidade 10–90% sem condensação"]] },
    ],
    config: [
      { title: "Tipo de impressão", desc: "Impressão térmica direta, sem ribbon.", options: ["Térmica direta (sem ribbon)"] },
      { title: "Insumo compatível", desc: "Bobina de papel térmico para cupom.", options: ["Bobina 80 mm", "Personalizado"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },

  // ================= TOTENS =================
  {
    slug: "totem-pro",
    category: "totens",
    name: "Totem PRO",
    short: "Totem de autoatendimento com tela de 21,5”, impressora térmica e de pulseiras integradas.",
    description:
      "O Totem PRO é o autoatendimento completo da Camasso: tela touch de 21,5” Full HD, impressora térmica e impressora de pulseiras hospitalares integradas, leitor de QR Code e de digital, webcam Full HD e alto-falantes. Emite pulseiras, cupons e etiquetas e é indicado para triagem, check-in e autoatendimento em supermercados, farmácias, redes de fast-food, hospitais e mais, com interface personalizável e integração com PDVs, ERPs e plataformas online.",
    image: `${P}/totem-pro.jpg`,
    linha: "Pro",
    marca: C,
    highlights: ["Multitoque de alta precisão", "Impressão de pulseiras, cupons e etiquetas", "Gerenciamento remoto e programação de conteúdo", "Gabinete em aço, proteção contra poeira e líquidos"],
    specs: [["Fabricante", C], ["Produto", "Totem de Autoatendimento PRO com tela touch e impressora integrada"], ["Aplicações", "Emissão de pulseiras, cupons, etiquetas, autoatendimento, triagem, check-in"], ["Tamanho da tela", "21,5” LCD HD (opção de 15,6”)"], ["Resolução", "1920 × 1080 (Full HD), 16:9"], ["Tipo de toque", "Capacitivo, 10 pontos, precisão de ±1 mm"], ["Tempo de resposta", "8 ms"], ["Vida útil da tela", "60.000 horas"], ["Processador", "Intel i3 / i5 (conforme necessidade)"], ["Memória RAM", "8 GB"], ["Armazenamento", "SSD 128 GB ou mais"], ["Sistema operacional", "Windows ou Android (opcional)"], ["Rede", "LAN RJ45 (10/100/1000 Mbps); Wi-Fi IEEE 802.11 b/g/n; Bluetooth 4.0 (opcional)"]],
    groups: [
      { title: "Impressora integrada", rows: [["Tipos", "Impressora térmica + impressora de pulseiras hospitalares"], ["Driver", "ESC/POS"], ["Velocidade máxima", "150 mm/s"], ["Espessura do papel", "0,06 – 0,15 mm"], ["Vida útil do cabeçote", "Aprox. 100 km"], ["MCBF", "15.000.000 linhas"], ["Corte", "Cortador automático (até 1,5 milhão de cortes)"], ["Dimensões da impressora", "126,9 × 91,9 × 57,5 mm"]] },
      { title: "Recursos adicionais", rows: [["Leitores integrados", "QR Code, impressão digital, webcam Full HD 1080p"], ["Áudio", "Alto-falantes de alta potência"], ["Instalação", "De pé no chão, orientação vertical"], ["Estrutura", "Branca, com vidro temperado de 3 mm; gabinete em aço"], ["Cores", "Preto fosco ou branco perolado"], ["Energia", "AC 100–240 V ~ 50/60 Hz (bivolt)"]] },
    ],
    config: [
      { title: "Tamanho da tela", desc: "Duas opções de tela touch.", options: ['15,6"', '21,5"'] },
      { title: "Aplicação", desc: "Onde o totem atua.", options: ["Triagem e check-in", "Emissão de pulseiras", "Emissão de senha e cupons", "Autoatendimento de varejo"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },
  {
    slug: "totem-smart",
    category: "totens",
    name: "Totem SMART",
    short: "Totem compacto de 15”, com impressora térmica integrada de 60–80 mm.",
    description:
      "O Totem SMART é a tecnologia compacta e eficiente para otimizar o atendimento: tela touch capacitiva de 15” Full HD, impressora térmica integrada (60–80 mm) com corte automático, alto-falante de alta potência e design compacto com base personalizável. Terminal conectado ao sistema de atendimento, é ideal para supermercados, farmácias, redes de fast-food e hospitais.",
    image: `${P}/totem-pro.jpg`,
    linha: "Smart",
    marca: C,
    highlights: ["Tela touchscreen capacitiva, resposta rápida", "Impressora térmica embutida com corte automático", "Compacto, com base personalizável", "Integração com PDVs, ERPs e plataformas online"],
    specs: [["Fabricante", C], ["Produto", "Totem de Autoatendimento SMART com tela touch e impressora integrada"], ["Aplicações", "Autoatendimento, impressão de bilhetes, consultas, check-in, cupons"], ["Tamanho da tela", "15” LCD HD (15,6”)"], ["Resolução", "1920 × 1080 (Full HD), 16:9"], ["Tipo de toque", "Capacitivo (PCAp), 10 pontos, precisão de ±1 mm"], ["Tempo de resposta", "8 ms"], ["Vida útil da tela", "60.000 horas"], ["Processador", "Intel i3 / i5"], ["Memória RAM", "8 GB"], ["Armazenamento", "SSD 128 GB ou mais"], ["Sistema operacional", "Windows ou Android (opcional)"]],
    groups: [
      { title: "Conectividade e portas", rows: [["HDMI / VGA", "HDMI x2 / VGA x1"], ["USB", "USB 2.0 x2 / USB 3.0 x2"], ["Áudio", "P2 3,5 mm (entrada de microfone / saída de fone)"], ["Rede", "LAN RJ45 (10/100/1000 Mbps); Wi-Fi IEEE 802.11 b/g/n; Bluetooth 4.0 (opcional)"], ["Modem 4G", "Opcional"], ["Energia", "DC, entrada para fonte de alimentação (bivolt)"]] },
      { title: "Impressora integrada", rows: [["Tipo", "Térmica integrada (60–80 mm)"], ["Driver", "ESC/POS"], ["Velocidade máxima", "150 mm/s"], ["Espessura do papel", "0,06 – 0,15 mm"], ["Vida útil do cabeçote", "Aprox. 100 km"], ["MCBF", "15.000.000 linhas"], ["Corte", "Automático (até 1,5 milhão de cortes)"]] },
      { title: "Estrutura", rows: [["Design", "Compacto, com base personalizável e estrutura em metal de alta qualidade"], ["Instalação", "De pé no chão, orientação vertical ou paisagem"], ["Estrutura", "Branca, com vidro temperado"], ["Som", "Estéreo 3D com alto-falante de alta potência"]] },
    ],
    config: [
      { title: "Instalação", desc: "Orientação do totem.", options: ["Vertical", "Paisagem"] },
      { title: "Aplicação", desc: "Onde o totem atua.", options: ["Autoatendimento", "Check-in", "Emissão de cupons e senhas", "Consultas"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },

  // ================= PDVs =================
  {
    slug: "pdv-hd780pro",
    category: "pdvs",
    name: "PDV HD-780Pro",
    short: "PDV com Intel Core i3, tela touch de 15,6” Full HD e impressora térmica de 80 mm integrada.",
    description:
      "O PDV HD-780Pro entrega desempenho ágil e estável para qualquer sistema de frente de caixa: processador Intel Core i3 2.4 GHz, 4 GB de RAM DDR3 e SSD de 128 GB, tela touch capacitiva de 15,6” Full HD e impressora térmica não fiscal de 80 mm com guilhotina. Compatível com Windows e Android e acompanha software gratuito Android POS para restaurantes e pequenos varejistas.",
    image: `${P}/pdv-hd780pro.jpg`,
    linha: "HD-780Pro",
    marca: C,
    highlights: ["Intel Core i3 2.4 GHz, 4 GB e SSD de 128 GB", "Tela touch capacitiva de 15,6” Full HD", "Impressora térmica de 80 mm com guilhotina", "Compatível com Windows e Android, com software POS gratuito"],
    specs: [["Fabricante", C], ["Produto", "PDV HD-780Pro"], ["Processador", "Intel Core i3 2.4 GHz, 3 MB de cache"], ["Memória RAM", "4 GB DDR3"], ["Armazenamento", "SSD 128 GB"], ["Sistema operacional", "Compatível com Windows e Android"], ["Software", "POS gratuito para Android"], ["Tela", "Monitor LED touchscreen capacitivo de 15,6” Full HD (1080p)"], ["Interfaces", "Ethernet, serial, HDMI, 2 USB 3.0, 3 USB 2.0; Wi-Fi e Bluetooth"], ["Aplicações", "Supermercados, restaurantes, farmácias, lojas de conveniência"], ["Extras", "Teclado físico opcional; suporte de ferro resistente para fixação"]],
    groups: [{ title: "Impressora integrada", rows: [["Tipo", "Térmica não fiscal de 80 mm"], ["Corte", "Cortador automático (guilhotina)"], ["Linguagem", "ESC/POS"], ["Velocidade", "250 mm/s"], ["Vida útil", "Longa duração de 150 km"]] }],
    config: [
      { title: "Sistema operacional", desc: "Compatível com as plataformas de automação comercial.", options: ["Windows", "Android"] },
      { title: "Periféricos", desc: "Opcionais.", options: ["Teclado físico"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },
  {
    slug: "pdv-hd280f",
    category: "pdvs",
    name: "PDV HD-280F",
    short: "PDV com interface rica, software Android POS gratuito e suporte de ferro resistente.",
    description:
      "O PDV HD-280F é o terminal de ponto de venda da Camasso com interface rica, com vários tipos de conectores usados atualmente, e software gratuito Android POS para restaurantes e pequenos varejistas. Possui suporte resistente de ferro para fixação e teclado físico opcional. Perfeito para supermercados, restaurantes, farmácias e lojas de conveniência.",
    image: `${P}/pdv-varejo.jpg`,
    linha: "HD-280F",
    marca: C,
    highlights: ["Interface rica, com vários tipos de conectores", "Software gratuito Android POS", "Suporte resistente de ferro para fixação", "Teclado físico opcional"],
    specs: [["Fabricante", C], ["Produto", "PDV HD-280F"], ["Software", "POS gratuito para Android"], ["Aplicações", "Supermercados, restaurantes, farmácias, lojas de conveniência"], ["Extras", "Teclado físico opcional; suporte de ferro resistente para fixação"], ["Configuração completa", "Sob consulta"]],
    config: [
      { title: "Sistema operacional", desc: "Software gratuito Android POS.", options: ["Android"] },
      { title: "Periféricos", desc: "Opcionais.", options: ["Teclado físico"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },

  // ================= TELAS INTERATIVAS =================
  {
    slug: "tela-interativa-43",
    category: "telas-interativas",
    name: 'Tela Interativa 43"',
    short: "Tela interativa Full HD com sinalização digital, toque infravermelho de 24 pontos.",
    description:
      "A tela interativa combina as funções de um monitor touchscreen com recursos avançados de colaboração, ideal para ambientes corporativos, educacionais, médicos e comerciais. O modelo de 43” tem resolução Full HD, toque infravermelho de 24 pontos, Windows 10 e recursos de sinalização digital, como reprodução em loop, agendamento de horários, divisão de tela e legenda rolante.",
    image: `${P}/tela-interativa-43.jpg`,
    linha: '43"',
    marca: C,
    highlights: ["Multitoque de alta precisão (24 pontos, ±1 mm)", "Conectividade completa", "Gerenciamento remoto e programação de conteúdo", "Operação 24 horas por dia, 7 dias por semana"],
    specs: [["Fabricante", C], ["Produto", "Tela Interativa com Sinalização Digital 43”"], ["Tamanho", "43 polegadas, 16:9"], ["Resolução", "1920 × 1080 (Full HD)"], ["Tipo de toque", "Infravermelho (Touch IR), 24 pontos, precisão de ±1 mm"], ["Tempo de resposta", "≤10 ms (toque) / 8 ms (painel)"], ["Brilho e contraste", "450 cd/m²; ≥1200:1"], ["Ângulo de visão", "178° horizontal / 178° vertical"], ["Vida útil do painel", "60.000 horas"], ["Instalação", "Montagem na parede (paisagem ou vertical)"], ["Processador", "Intel i3, 4ª geração"], ["Memória e armazenamento", "8 GB de RAM; SSD 128 GB"], ["Sistema operacional", "Windows 10 (multilíngue)"]],
    groups: [
      { title: "Conectividade e portas", rows: [["USB", "2x USB 2.0 / 2x USB 3.0"], ["Vídeo", "1 saída HDMI; 1 saída VGA"], ["Áudio", "1 saída de fone 3,5 mm / 1 entrada de microfone 3,5 mm"], ["Rede", "1x RJ45 (10/100 Mbps); Wi-Fi 802.11 b/g/n; Bluetooth 4.0 (opcional); 4G opcional"], ["Energia", "AC 100–240 V ~ 50/60 Hz; consumo máximo ≤85 W"]] },
      { title: "Funções e recursos", rows: [["Reprodução", "Automática e em loop"], ["Gestão", "Controle remoto, agendamento de horários, divisão de tela, legenda rolante"], ["Formatos", "MPG, AVI, MP4, MKV, MP3, JPEG, BMP, entre outros"], ["Operação", "24 h por dia / 7 dias por semana; 0 °C a +50 °C; umidade 10–85% RH"]] },
    ],
    config: [
      { title: "Tamanho", desc: "Tela de 43 a 86 polegadas.", options: ['43"', '65"', '75"', '86"'] },
      { title: "Instalação", desc: "Montagem na parede.", options: ["Paisagem", "Vertical"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },
  {
    slug: "tela-interativa-4k-65-75-86",
    category: "telas-interativas",
    name: 'Tela Interativa 4K 65", 75" e 86"',
    short: "Telas interativas 4K UHD com toque de 40 pontos, Windows 10 Pro e ferramentas de negócios e educação.",
    description:
      "As telas interativas 4K de 65”, 75” e 86” unem resolução 3840 × 2160, toque infravermelho de 40 pontos (dedo, caneta ou mão com luvas), processador Intel i5/i7 e Windows 10 Pro. Têm ferramentas educacionais e de negócios integradas, compatibilidade ampla (Windows, Linux, Android e macOS) e instalação e manutenção simples, para reuniões, treinamentos, aulas e exposições.",
    image: `${P}/tela-interativa-43.jpg`,
    linha: '65" a 86"',
    marca: C,
    highlights: ["4K UHD, 3840 × 2160", "Toque infravermelho de 40 pontos, ≤1 mm", "Ferramentas educacionais e de negócios integradas", "Instalação e manutenção simples"],
    specs: [["Fabricante", C], ["Produto", "Tela Interativa 4K com Sinalização Digital"], ["Tamanhos", '65", 75" e 86"'], ["Resolução", "3840 × 2160 (4K UHD), 16:9"], ["Tipo de toque", "Infravermelho (Touch IR), 40 pontos, ≤1 mm, resposta de 10 ms"], ["Modo de sensor", "Dedo, caneta, mão com luvas ou outro meio sensível ao toque"], ["Brilho", '65"/75": 350 cd/m²; 86": 400 cd/m² (automático)'], ["Contraste", "≥4000:1"], ["Ângulo de visão", "178° horizontal / 178° vertical"], ["Taxa de atualização", "60 Hz"], ["Vida útil do painel", "≥50.000 horas"], ["Superfície", "Vidro antirreflexo temperado de 4 mm"], ["Part numbers", "65”: FITT-V65H6D; 75”: FITT-V75H6D; 86”: FITT-V86H6D"]],
    groups: [
      { title: "Hardware", rows: [["Processador", "Intel i5 / i7, 4 núcleos"], ["Memória RAM", "4 GB / 8 GB DDR4"], ["Armazenamento", "SSD M.2 NVMe 128 GB / 256 GB"], ["Sistema operacional", "Windows 10 Pro"], ["Placa gráfica", "UHD Graphics 630, H.265, 4K"], ["Som", "2 × 15 W"]] },
      { title: "Conectividade e portas", rows: [["USB", "2 portas USB 2.0 e 4 portas USB 3.0"], ["Vídeo", "1 HDMI e 1 DisplayPort"], ["Rede", "1 RJ45; Wi-Fi integrada; Bluetooth 5.0 embarcado; suporte a roteamento"], ["OPS", "1 porta"]] },
      { title: "Funções e condições de operação", rows: [["Compatibilidade", "Windows, Linux, Android, macOS"], ["Formatos", "Clique / PPT / Excel / PDF / Word / navegador web / aplicativos Android"], ["Calibração", "Gratuita, com suporte técnico via fabricante"], ["Atualização remota", "Suportada"], ["Operação", "24 h por dia / 7 dias por semana; 0 °C a +50 °C; umidade 10–85% RH"]] },
    ],
    config: [
      { title: "Tamanho", desc: "Três tamanhos 4K.", options: ['65"', '75"', '86"'] },
      { title: "Instalação", desc: "Montagem na parede.", options: ["Paisagem", "Vertical"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },
];

const INSUMOS = new Set(["pulseiras", "etiquetas", "ribbons", "unitarizacao"]);
/** Regra: a Camasso NÃO é fabricante de equipamentos — nada de fabricante/fornecedor/marca Camasso neles. Só insumos mostram "Camasso". */
export const PRODUCTS: Product[] = RAW.map((p) =>
  INSUMOS.has(p.category)
    ? p
    : {
        ...p,
        marca: undefined,
        description: p.description.replace(/ da Camasso/g, ""),
        specs: p.specs.filter(([k]) => k !== "Fabricante" && k !== "Fornecedor"),
      },
);
