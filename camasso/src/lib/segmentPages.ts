/**
 * Conteúdo das páginas "Para sua empresa" (segmentos), no modelo Simpress:
 * a página fala que a Camasso atende o setor de ponta a ponta (jornada, vantagens, o que fornecemos em ícones,
 * diferenciais, sustentabilidade e formulário). NÃO lista produtos; cada item de "O que fornecemos" tem só um botão
 * que leva para a página da categoria (regra do Marcos, v136).
 */
export type IconKey =
  | "totem" | "pulseira" | "etiqueta" | "impressora" | "pdv" | "tela" | "notebook" | "ribbon" | "unitarizacao"
  | "recepcao" | "exame" | "farmacia" | "escritorio" | "estoque" | "caminhao" | "fabrica" | "loja" | "cozinha"
  | "hotel" | "evento" | "escola" | "biblioteca" | "cidadao" | "patrimonio" | "inventario" | "seguranca";

export type SegStep = { icon: IconKey; title: string; lead: string; bullets: string[]; image: string };
export type SegLink = { label: string; href: string };
export type SegSolution = { icon: IconKey; title: string; text: string; links: SegLink[] };
export type SegContent = {
  tag: string;
  heroTitle: string;
  heroText: string;
  journeyTitle: string;
  journeyText: string;
  steps: SegStep[];
  advantages: { title: string; text: string }[];
  solutionsTitle: string;
  solutions: SegSolution[];
  closing: string;
  closingText: string;
};

const IMG = {
  totem: "/img/banners/foto-totens.webp",
  totemEspera: "/img/cards/05-totens.jpg",
  pulseira: "/img/banners/foto-pulseiras.webp",
  pulseiraLeitura: "/img/p/pulseira-premium-adulto-4.webp",
  pulseiraAplicacao: "/img/p/pulseira-premium-adulto-3.webp",
  neonatal: "/img/p/pulseira-premium-neonatal-3.webp",
  enfermeiraBolsa: "/img/banners/foto-etiquetas.webp",
  unitarizacao: "/img/p/embalagem-unitarizacao-4.webp",
  unitarizacaoMao: "/img/p/compatibilidade-sisnacmed-2.webp",
  impressoras: "/img/banners/foto-impressoras-termicas.webp",
  ribbons: "/img/banners/foto-ribbons.webp",
  pdv: "/img/banners/foto-pdvs.webp",
  padaria: "/img/cards/04-pdv.jpg",
  telas: "/img/banners/foto-telas-interativas.webp",
  reuniao: "/img/cards/06-telas_interativas.jpg",
  notebooks: "/img/banners/foto-notebooks.webp",
  notebookMesa: "/img/cards/07-notebooks.jpg",
  galpao: "/img/blog/etiquetas.webp",
  caixa: "/img/p/etiqueta-couche-2.webp",
  pedido: "/img/p/etiqueta-couche-3.webp",
  frasco: "/img/p/etiqueta-bopp-2.webp",
  patrimonio: "/img/p/etiqueta-poliester-2.webp",
  patrimonioClose: "/img/p/etiqueta-poliester-3.webp",
  pulseiraEvento: "/img/p/pulseira-em-folhas-2.webp",
  outsourcing: "/img/blog/outsourcing.webp",
  autoatendimento: "/img/blog/autoatendimento.webp",
};

/** Diferenciais da Camasso: iguais em todos os segmentos. */
export const DIFERENCIAIS = [
  { icon: "seguranca", title: "Outsourcing com manutenção inclusa", text: "Equipamento sem custo de aquisição, com manutenção preventiva e corretiva e troca de peças no mesmo contrato." },
  { icon: "fabrica", title: "Fabricação própria de insumos", text: "Pulseiras, etiquetas e embalagens produzidas em Barueri (SP), com controle de qualidade do início ao fim." },
  { icon: "caminhao", title: "Suporte em SP, entrega no Brasil", text: "Outsourcing com suporte técnico no estado de São Paulo; insumos e equipamentos entregues em todo o Brasil." },
  { icon: "patrimonio", title: "Mais de 20 anos de mercado", text: "Desde 2006 em ambientes críticos como hospitais, indústrias e operações logísticas." },
  { icon: "escritorio", title: "Um só parceiro", text: "Equipamento, insumo e suporte com a mesma empresa: menos fornecedores, menos chamados, mais controle." },
] as const satisfies readonly { icon: IconKey; title: string; text: string }[];

export const SUSTENTABILIDADE = [
  { title: "Logística reversa", text: "No outsourcing, o equipamento volta para a Camasso ao fim do contrato e é reaproveitado ou destinado corretamente." },
  { title: "Impressão sem tinta", text: "A impressão térmica dispensa tinta e toner, e a produção sob demanda reduz sobras e desperdício." },
  { title: "Mais vida útil", text: "Manutenção preventiva e troca de peças prolongam a vida dos equipamentos e reduzem o descarte." },
];

const CAT: Record<string, SegLink> = {
  pulseiras: { label: "Ver pulseiras", href: "/insumos/pulseiras/" },
  etiquetas: { label: "Ver etiquetas", href: "/insumos/etiquetas/" },
  ribbons: { label: "Ver ribbons", href: "/insumos/ribbons/" },
  unitarizacao: { label: "Ver unitarização", href: "/insumos/unitarizacao/" },
  impressoras: { label: "Ver impressoras", href: "/equipamentos/impressoras-termicas/" },
  totens: { label: "Ver totens", href: "/equipamentos/totens/" },
  pdvs: { label: "Ver PDVs", href: "/equipamentos/pdvs/" },
  telas: { label: "Ver telas", href: "/equipamentos/telas-interativas/" },
  notebooks: { label: "Ver notebooks", href: "/equipamentos/notebooks/" },
};
const BY_ICON: Partial<Record<IconKey, string>> = { pulseira: "pulseiras", etiqueta: "etiquetas", ribbon: "ribbons", unitarizacao: "unitarizacao", impressora: "impressoras", totem: "totens", pdv: "pdvs", tela: "telas", notebook: "notebooks" };
/** Botões do item: a categoria do ícone e, se o título junta outra (ex.: "Telas e notebooks"), a segunda também. */
const linksFor = (icon: IconKey, title: string): SegLink[] => {
  const keys = [BY_ICON[icon]];
  const t = title.toLowerCase();
  const also: [RegExp, string][] = [[/notebook/, "notebooks"], [/telas/, "telas"], [/etiquetas/, "etiquetas"], [/impressoras de cupom/, "impressoras"]];
  for (const [re, k] of also) if (re.test(t) && !keys.includes(k)) keys.push(k);
  return keys.filter(Boolean).map((k) => CAT[k!]);
};
const S = (icon: IconKey, title: string, text: string): SegSolution => ({ icon, title, text, links: linksFor(icon, title) });

export const SEGMENT_CONTENT: Record<string, SegContent> = {
  "hospitalar-e-saude": {
    tag: "Hospitais, clínicas e UPAs",
    heroTitle: "Outsourcing de equipamentos e insumos para a saúde",
    heroText: "Tecnologia, identificação e suporte integrados para cuidar de cada etapa da jornada do paciente, da recepção à alta.",
    journeyTitle: "Inovação na jornada do paciente",
    journeyText: "Tecnologia aplicada em todas as etapas do ambiente crítico da saúde.",
    steps: [
      { icon: "recepcao", title: "Recepção e triagem", image: IMG.totemEspera, lead: "Totens de autoatendimento para check-in, emissão de senha, atualização de cadastro e pesquisa de satisfação.", bullets: ["Menos filas e menor tempo de espera", "Experiência digital para o paciente", "Equipe da recepção livre para os casos que precisam de atenção"] },
      { icon: "pulseira", title: "Identificação do paciente", image: IMG.pulseira, lead: "Pulseiras impressas na hora, com nome, prontuário, código de barras e QR Code, do adulto ao neonatal.", bullets: ["Segurança do paciente do início ao fim", "Cores para classificação de risco e alertas", "Leitura rápida em toda a jornada"] },
      { icon: "exame", title: "Atendimento e exames", image: IMG.enfermeiraBolsa, lead: "Impressoras térmicas e etiquetas para identificar amostras, medicamentos, soros e bolsas de sangue.", bullets: ["Dupla checagem entre a pulseira e o rótulo", "Etiquetas resistentes à umidade e ao manuseio", "Rastreabilidade em cada procedimento"] },
      { icon: "farmacia", title: "Farmácia hospitalar", image: IMG.unitarizacao, lead: "Embalagens de unitarização compatíveis com as principais máquinas do mercado para a dose certa no leito.", bullets: ["Dispensação por dose unitária", "Identificação com dados variáveis e tarjas coloridas", "Menos perdas e mais controle do estoque"] },
      { icon: "escritorio", title: "Backoffice e equipe", image: IMG.notebookMesa, lead: "Notebooks para o administrativo e telas interativas para reuniões, treinamentos e passagem de plantão.", bullets: ["Equipamentos prontos para uso", "Treinamentos mais dinâmicos", "Troca rápida em caso de falha"] },
    ],
    advantages: [
      { title: "Segurança do paciente", text: "Identificação padronizada que reduz erros em medicação, coleta e procedimentos." },
      { title: "Atendimento ágil", text: "Fluxo de entrada automatizado, com menos filas e mais tempo para o cuidado." },
      { title: "Operação sem parada", text: "Manutenção, reposição de insumos e suporte para equipamentos que não podem parar." },
    ],
    solutionsTitle: "O que a Camasso fornece para a saúde",
    solutions: [
      S("pulseira", "Pulseiras de identificação", "Para adulto, infantil e neonatal, de classificação de risco e de pronto atendimento."),
      S("impressora", "Impressoras térmicas", "Para pulseiras e etiquetas, em comodato com manutenção inclusa."),
      S("etiqueta", "Etiquetas hospitalares", "Para amostras, medicamentos, soros, prontuários e bolsas de sangue."),
      S("unitarizacao", "Unitarização", "Embalagens para dispensação de medicamentos por dose unitária."),
      S("totem", "Totens de autoatendimento", "Check-in, senha, triagem e pesquisa de satisfação."),
      S("tela", "Telas e notebooks", "Para treinamentos, reuniões, passagem de plantão e administrativo."),
    ],
    closing: "Foque nos seus pacientes. Nós cuidamos dos equipamentos.",
    closingText: "Conte quais são os desafios da sua instituição e montamos a solução ideal com você.",
  },
  farmacia: {
    tag: "Farmácias, drogarias e farmácia hospitalar",
    heroTitle: "Tecnologia e insumos para farmácias",
    heroText: "Do balcão à farmácia hospitalar: agilidade no atendimento, controle na dispensação e identificação segura de medicamentos.",
    journeyTitle: "Inovação em cada etapa da farmácia",
    journeyText: "Tecnologia para vender, dispensar e controlar com segurança.",
    steps: [
      { icon: "pdv", title: "Balcão e caixa", image: IMG.pdv, lead: "PDVs e impressoras de cupom para um atendimento rápido, do orçamento ao pagamento.", bullets: ["Caixa mais ágil nos horários de pico", "Equipamentos compactos para o balcão", "Suporte técnico quando precisar"] },
      { icon: "totem", title: "Autoatendimento", image: IMG.totem, lead: "Totens para senha, consulta de preço e programas de fidelidade.", bullets: ["Menos filas no balcão", "Cliente mais autônomo", "Atendente focado na orientação farmacêutica"] },
      { icon: "farmacia", title: "Farmácia hospitalar", image: IMG.unitarizacao, lead: "Embalagens de unitarização para a dispensação por dose unitária, compatíveis com as principais máquinas do mercado.", bullets: ["Dose certa para cada paciente", "Dados variáveis e tarjas coloridas", "Rastreabilidade do lote ao leito"] },
      { icon: "estoque", title: "Estoque e identificação", image: IMG.frasco, lead: "Etiquetas e impressoras térmicas para identificar produtos, prateleiras e manipulados.", bullets: ["Etiquetas legíveis e resistentes", "Organização do estoque", "Reposição de insumos sem ruptura"] },
    ],
    advantages: [
      { title: "Dispensação segura", text: "Medicamentos identificados por dose, com menos erros e menos perdas." },
      { title: "Atendimento rápido", text: "Balcão e caixa equipados para vender mais nos horários de pico." },
      { title: "Controle do estoque", text: "Identificação padronizada que facilita inventário, validade e reposição." },
    ],
    solutionsTitle: "O que a Camasso fornece para farmácias",
    solutions: [
      S("unitarizacao", "Unitarização", "Embalagens em BOPP, PEBD e PET/PE para as principais unitarizadoras."),
      S("ribbon", "Ribbons", "Para a impressão de dados variáveis nas embalagens e etiquetas."),
      S("etiqueta", "Etiquetas", "Para produtos, prateleiras, manipulados e farmácia hospitalar."),
      S("pdv", "PDVs e impressoras de cupom", "Para o caixa e o balcão de atendimento."),
      S("totem", "Totens de autoatendimento", "Senha, consulta de preço e fidelidade."),
      S("impressora", "Impressoras térmicas", "Em comodato, com manutenção e suporte inclusos."),
    ],
    closing: "Foque nos seus clientes. Nós cuidamos dos equipamentos.",
    closingText: "Conte como funciona a sua farmácia e indicamos a solução ideal.",
  },
  "laboratorios-e-diagnostico": {
    tag: "Laboratórios e centros de diagnóstico",
    heroTitle: "Tecnologia e identificação para laboratórios",
    heroText: "Rastreabilidade de pacientes e amostras, do cadastro ao laudo, com equipamentos e insumos de um só parceiro.",
    journeyTitle: "Inovação na jornada do exame",
    journeyText: "Identificação confiável em cada etapa, da recepção à liberação do resultado.",
    steps: [
      { icon: "recepcao", title: "Recepção e cadastro", image: IMG.autoatendimento, lead: "Totens para check-in, senha e atualização de cadastro antes da coleta.", bullets: ["Menos tempo de espera", "Dados do paciente conferidos na entrada", "Equipe focada no atendimento"] },
      { icon: "pulseira", title: "Identificação do paciente", image: IMG.pulseiraLeitura, lead: "Pulseiras com código de barras para conferir o paciente em cada etapa.", bullets: ["Leitura rápida por scanner", "Menos trocas de amostra", "Mais segurança no atendimento"] },
      { icon: "exame", title: "Coleta e amostras", image: IMG.enfermeiraBolsa, lead: "Impressoras térmicas e etiquetas que resistem a umidade, refrigeração e manuseio.", bullets: ["Etiqueta impressa na hora da coleta", "Código de barras legível nos equipamentos de análise", "Rastreabilidade da amostra"] },
      { icon: "escritorio", title: "Laudos e administrativo", image: IMG.notebooks, lead: "Notebooks para a equipe e telas interativas para reuniões técnicas e treinamentos.", bullets: ["Equipamentos prontos para uso", "Suporte técnico especializado", "Troca rápida em caso de falha"] },
    ],
    advantages: [
      { title: "Rastreabilidade", text: "Paciente e amostra identificados com o mesmo padrão, do cadastro ao laudo." },
      { title: "Menos retrabalho", text: "Etiquetas legíveis e resistentes evitam recoleta e perda de amostras." },
      { title: "Operação contínua", text: "Manutenção e reposição de insumos para não parar a rotina de coleta." },
    ],
    solutionsTitle: "O que a Camasso fornece para laboratórios",
    solutions: [
      S("etiqueta", "Etiquetas para amostras", "Resistentes à umidade, à refrigeração e ao manuseio."),
      S("impressora", "Impressoras térmicas", "Para etiquetas e pulseiras, em comodato com manutenção inclusa."),
      S("pulseira", "Pulseiras de identificação", "Para conferir o paciente em cada etapa."),
      S("ribbon", "Ribbons", "Para impressão durável em etiquetas sintéticas."),
      S("totem", "Totens de autoatendimento", "Check-in, senha e cadastro."),
      S("notebook", "Notebooks e telas", "Para o administrativo, reuniões e treinamentos."),
    ],
    closing: "Foque nos seus exames. Nós cuidamos dos equipamentos.",
    closingText: "Conte como é a rotina do seu laboratório e montamos a solução com você.",
  },
  "logistica-armazens-distribuicao-e-transporte": {
    tag: "Logística, armazéns e transporte",
    heroTitle: "Tecnologia e etiquetagem para a logística",
    heroText: "Impressão de alto volume, etiquetas confiáveis e suporte para que o recebimento, o estoque e a expedição não parem.",
    journeyTitle: "Inovação em toda a cadeia logística",
    journeyText: "Identificação e rastreabilidade do recebimento à entrega.",
    steps: [
      { icon: "estoque", title: "Recebimento e estoque", image: IMG.galpao, lead: "Impressoras térmicas e etiquetas para identificar paletes, caixas e endereços de estoque.", bullets: ["Inventário mais rápido", "Leitura confiável do código de barras", "Menos erros de endereçamento"] },
      { icon: "caminhao", title: "Separação e expedição", image: IMG.caixa, lead: "Etiquetas de remessa e de volume impressas na hora, prontas para a transportadora.", bullets: ["Expedição sem gargalo", "Etiquetas que aderem em papelão e plástico", "Rastreabilidade de cada volume"] },
      { icon: "impressora", title: "Impressão de alto volume", image: IMG.impressoras, lead: "Impressoras industriais e desktop para turnos longos, com ribbon e etiqueta adequados a cada uso.", bullets: ["Equipamentos para operação contínua", "Manutenção e troca de peças inclusas", "Reposição de insumos programada"] },
      { icon: "escritorio", title: "Gestão e equipe", image: IMG.notebooks, lead: "Notebooks para o time de gestão e telas interativas para reuniões de operação e treinamentos.", bullets: ["Equipamentos prontos para uso", "Suporte técnico especializado", "Troca rápida em caso de falha"] },
    ],
    advantages: [
      { title: "Expedição sem parada", text: "Equipamentos e insumos dimensionados para o volume da sua operação." },
      { title: "Rastreabilidade", text: "Cada palete, caixa e volume identificado com código legível." },
      { title: "Custo previsível", text: "Outsourcing com manutenção inclusa no lugar de compra e conserto." },
    ],
    solutionsTitle: "O que a Camasso fornece para a logística",
    solutions: [
      S("impressora", "Impressoras térmicas e industriais", "Para alto volume, em comodato com manutenção inclusa."),
      S("etiqueta", "Etiquetas de logística", "Para remessa, volume, palete e endereçamento."),
      S("ribbon", "Ribbons", "Cera, misto e resina para cada tipo de etiqueta."),
      S("notebook", "Notebooks", "Para a equipe de gestão e o administrativo."),
      S("tela", "Telas interativas", "Para reuniões de operação e treinamentos."),
    ],
    closing: "Foque nas entregas. Nós cuidamos dos equipamentos.",
    closingText: "Conte o volume e a rotina da sua operação e dimensionamos a solução.",
  },
  industria: {
    tag: "Indústria",
    heroTitle: "Tecnologia e identificação para a indústria",
    heroText: "Rastreabilidade na produção, controle de patrimônio e de acesso, com equipamentos robustos e suporte técnico especializado.",
    journeyTitle: "Inovação do chão de fábrica ao escritório",
    journeyText: "Identificação durável para ambientes exigentes.",
    steps: [
      { icon: "fabrica", title: "Produção e rastreabilidade", image: IMG.ribbons, lead: "Impressoras industriais, etiquetas e ribbons para identificar lotes, produtos e componentes.", bullets: ["Impressão contínua em turnos longos", "Etiquetas resistentes a calor, óleo e abrasão", "Rastreabilidade de cada lote"] },
      { icon: "patrimonio", title: "Patrimônio e ativos", image: IMG.patrimonio, lead: "Etiquetas de poliéster para identificar máquinas, ferramentas e ativos fixos.", bullets: ["Inventário mais rápido", "Identificação que dura anos", "Controle por código de barras"] },
      { icon: "recepcao", title: "Controle de visitantes", image: IMG.totem, lead: "Totens de autoatendimento e pulseiras para o controle de acesso de visitantes e prestadores.", bullets: ["Entrada registrada e organizada", "Identificação visível dentro da planta", "Mais segurança na portaria"] },
      { icon: "escritorio", title: "Treinamentos e gestão", image: IMG.telas, lead: "Telas interativas para treinamentos de segurança e reuniões, e notebooks para a equipe.", bullets: ["Treinamentos mais dinâmicos", "Equipamentos prontos para uso", "Suporte técnico especializado"] },
    ],
    advantages: [
      { title: "Rastreabilidade", text: "Lotes e componentes identificados em toda a linha de produção." },
      { title: "Robustez", text: "Equipamentos e insumos escolhidos para ambientes industriais." },
      { title: "Segurança", text: "Controle de acesso e treinamentos para quem circula na planta." },
    ],
    solutionsTitle: "O que a Camasso fornece para a indústria",
    solutions: [
      S("impressora", "Impressoras industriais", "Para impressão contínua, em comodato com manutenção inclusa."),
      S("etiqueta", "Etiquetas industriais e de patrimônio", "Em couché, BOPP e poliéster, para cada ambiente."),
      S("ribbon", "Ribbons", "Cera, misto e resina para impressão durável."),
      S("pulseira", "Pulseiras de acesso", "Para visitantes e prestadores de serviço."),
      S("totem", "Totens de autoatendimento", "Para a portaria e o controle de visitantes."),
      S("tela", "Telas e notebooks", "Para treinamentos, reuniões e o administrativo."),
    ],
    closing: "Foque na produção. Nós cuidamos dos equipamentos.",
    closingText: "Conte como é a sua planta e indicamos a solução ideal.",
  },
  "varejo-supermercados-e-conveniencia": {
    tag: "Varejo, supermercados e conveniência",
    heroTitle: "Tecnologia para o varejo",
    heroText: "Caixa ágil, autoatendimento e etiquetagem confiável para vender mais e atender melhor em todas as lojas.",
    journeyTitle: "Inovação na jornada de compra",
    journeyText: "Tecnologia do estoque ao caixa.",
    steps: [
      { icon: "pdv", title: "Caixa", image: IMG.pdv, lead: "PDVs e impressoras de cupom para um checkout rápido, inclusive nos horários de pico.", bullets: ["Menos filas no caixa", "Equipamentos compactos e confiáveis", "Suporte técnico em todas as lojas"] },
      { icon: "totem", title: "Autoatendimento", image: IMG.autoatendimento, lead: "Totens para pedidos, consulta de preço e pagamento.", bullets: ["Cliente mais autônomo", "Mais vendas por hora", "Equipe livre para atender"] },
      { icon: "etiqueta", title: "Etiquetagem de produtos", image: IMG.frasco, lead: "Impressoras térmicas e etiquetas para produtos, gôndolas e balança.", bullets: ["Preço e código sempre legíveis", "Etiquetas para refrigerados e congelados", "Reposição de insumos programada"] },
      { icon: "escritorio", title: "Retaguarda", image: IMG.notebooks, lead: "Notebooks para a gestão das lojas e telas para treinamentos e comunicação interna.", bullets: ["Equipamentos prontos para uso", "Padronização entre as lojas", "Troca rápida em caso de falha"] },
    ],
    advantages: [
      { title: "Checkout rápido", text: "Caixa e autoatendimento equipados para vender mais por hora." },
      { title: "Padrão em todas as lojas", text: "Os mesmos equipamentos e o mesmo suporte da matriz às filiais." },
      { title: "Custo previsível", text: "Outsourcing com manutenção inclusa, sem compra de equipamento." },
    ],
    solutionsTitle: "O que a Camasso fornece para o varejo",
    solutions: [
      S("pdv", "PDVs", "Para o caixa e o balcão, em compra ou outsourcing."),
      S("impressora", "Impressoras de cupom e de etiqueta", "Em comodato, com manutenção e suporte inclusos."),
      S("totem", "Totens de autoatendimento", "Pedido, consulta de preço e pagamento."),
      S("etiqueta", "Etiquetas", "Para produtos, gôndolas, balança e congelados."),
      S("ribbon", "Ribbons", "Para impressão de etiquetas de produto."),
      S("notebook", "Notebooks e telas", "Para a retaguarda e treinamentos."),
    ],
    closing: "Foque nas vendas. Nós cuidamos dos equipamentos.",
    closingText: "Conte quantas lojas você tem e como elas funcionam, e montamos a solução.",
  },
  "alimentos-bebidas-e-restaurantes": {
    tag: "Alimentos, bebidas e restaurantes",
    heroTitle: "Tecnologia para alimentos e restaurantes",
    heroText: "Pedido, cozinha e identificação de produtos funcionando juntos, do fast-food à indústria de alimentos.",
    journeyTitle: "Inovação do pedido à entrega",
    journeyText: "Tecnologia para atender rápido e identificar com segurança.",
    steps: [
      { icon: "totem", title: "Pedido no autoatendimento", image: IMG.totem, lead: "Totens para o cliente montar o pedido e pagar sem fila.", bullets: ["Mais pedidos por hora", "Ticket médio maior com sugestões", "Equipe focada na produção"] },
      { icon: "cozinha", title: "Caixa e cozinha", image: IMG.padaria, lead: "PDVs e impressoras de cupom para o caixa e para os pedidos da cozinha.", bullets: ["Pedido certo na cozinha", "Cupons rápidos e legíveis", "Suporte técnico quando precisar"] },
      { icon: "etiqueta", title: "Identificação de produtos", image: IMG.frasco, lead: "Etiquetas e impressoras térmicas para validade, lote, ingredientes e embalagens.", bullets: ["Etiquetas para refrigerados e congelados", "Informações sempre legíveis", "Controle de validade"] },
      { icon: "estoque", title: "Estoque e distribuição", image: IMG.galpao, lead: "Etiquetas de logística e impressoras para o estoque e a expedição.", bullets: ["Rastreabilidade de lotes", "Expedição sem gargalo", "Reposição de insumos programada"] },
    ],
    advantages: [
      { title: "Atendimento rápido", text: "Autoatendimento e caixa equipados para os horários de pico." },
      { title: "Segurança alimentar", text: "Validade, lote e ingredientes sempre identificados." },
      { title: "Operação sem parada", text: "Manutenção e reposição de insumos para cozinha e caixa." },
    ],
    solutionsTitle: "O que a Camasso fornece para alimentos e restaurantes",
    solutions: [
      S("totem", "Totens de autoatendimento", "Para pedido e pagamento sem fila."),
      S("pdv", "PDVs", "Para o caixa e o balcão."),
      S("impressora", "Impressoras de cupom e de etiqueta", "Em comodato, com manutenção inclusa."),
      S("etiqueta", "Etiquetas para alimentos", "Para validade, lote, refrigerados e congelados."),
      S("ribbon", "Ribbons", "Para impressão em etiquetas de embalagem."),
    ],
    closing: "Foque nos seus clientes. Nós cuidamos dos equipamentos.",
    closingText: "Conte como funciona a sua operação e indicamos a solução ideal.",
  },
  "hotelaria-eventos-e-entretenimento": {
    tag: "Hotelaria, eventos e entretenimento",
    heroTitle: "Tecnologia para hotelaria e eventos",
    heroText: "Check-in rápido, controle de acesso e identificação de hóspedes e visitantes, com equipamentos e suporte de um só parceiro.",
    journeyTitle: "Inovação na experiência do hóspede",
    journeyText: "Da chegada à saída, com mais agilidade e segurança.",
    steps: [
      { icon: "hotel", title: "Check-in e recepção", image: IMG.totem, lead: "Totens de autoatendimento para check-in, emissão de ingressos e informações.", bullets: ["Menos filas na chegada", "Experiência digital para o hóspede", "Recepção focada no atendimento"] },
      { icon: "pulseira", title: "Acesso e identificação", image: IMG.pulseiraEvento, lead: "Pulseiras para controle de acesso em hotéis, resorts, parques, piscinas e eventos.", bullets: ["Cores por área ou tipo de acesso", "Resistentes à água e ao uso", "Identificação visível à distância"] },
      { icon: "impressora", title: "Impressão na hora", image: IMG.impressoras, lead: "Impressoras térmicas para pulseiras, ingressos e etiquetas impressas no momento da entrada.", bullets: ["Nome, QR Code e código de barras", "Agilidade em grandes volumes", "Manutenção e suporte inclusos"] },
      { icon: "evento", title: "Reuniões e eventos", image: IMG.telas, lead: "Telas interativas para salas de reunião, convenções e eventos corporativos.", bullets: ["Apresentações mais interativas", "Equipamentos prontos para uso", "Suporte técnico especializado"] },
    ],
    advantages: [
      { title: "Chegada sem fila", text: "Check-in e emissão de ingressos automatizados." },
      { title: "Acesso controlado", text: "Cada hóspede e visitante identificado na área certa." },
      { title: "Estrutura para eventos", text: "Telas, impressoras e insumos para operações temporárias e de grande volume." },
    ],
    solutionsTitle: "O que a Camasso fornece para hotelaria e eventos",
    solutions: [
      S("pulseira", "Pulseiras de acesso", "Para hotéis, resorts, parques, piscinas e eventos."),
      S("impressora", "Impressoras térmicas", "Para pulseiras, ingressos e etiquetas."),
      S("totem", "Totens de autoatendimento", "Check-in, ingressos e informações."),
      S("tela", "Telas interativas", "Para reuniões, convenções e eventos."),
      S("notebook", "Notebooks", "Para a recepção e o administrativo."),
    ],
    closing: "Foque nos seus hóspedes. Nós cuidamos dos equipamentos.",
    closingText: "Conte como é o seu espaço ou evento e montamos a solução com você.",
  },
  "educacao-e-bibliotecas": {
    tag: "Escolas, universidades e bibliotecas",
    heroTitle: "Tecnologia para a educação",
    heroText: "Salas de aula interativas, autoatendimento em bibliotecas e secretarias e equipamentos para professores e equipes.",
    journeyTitle: "Inovação no dia a dia da escola",
    journeyText: "Tecnologia que aproxima alunos, professores e gestão.",
    steps: [
      { icon: "escola", title: "Sala de aula", image: IMG.telas, lead: "Telas interativas para aulas mais dinâmicas, com conteúdo digital e escrita na tela.", bullets: ["Mais participação dos alunos", "Aulas com vídeo, internet e anotações", "Instalação e suporte inclusos"] },
      { icon: "biblioteca", title: "Biblioteca e secretaria", image: IMG.autoatendimento, lead: "Totens de autoatendimento para empréstimo, devolução, senhas e informações.", bullets: ["Menos filas na secretaria", "Atendimento fora do horário de pico", "Equipe livre para outras tarefas"] },
      { icon: "notebook", title: "Professores e equipe", image: IMG.notebookMesa, lead: "Notebooks para professores, coordenação e administrativo.", bullets: ["Equipamentos prontos para uso", "Troca rápida em caso de falha", "Suporte técnico especializado"] },
      { icon: "patrimonio", title: "Patrimônio e acervo", image: IMG.patrimonio, lead: "Etiquetas e impressoras para identificar equipamentos, mobiliário e livros.", bullets: ["Inventário mais rápido", "Controle por código de barras", "Etiquetas que duram"] },
    ],
    advantages: [
      { title: "Aulas mais interativas", text: "Tecnologia que prende a atenção e facilita o ensino." },
      { title: "Atendimento ágil", text: "Secretaria e biblioteca com autoatendimento." },
      { title: "Sem custo de compra", text: "Outsourcing com manutenção inclusa para toda a rede." },
    ],
    solutionsTitle: "O que a Camasso fornece para a educação",
    solutions: [
      S("tela", "Telas interativas", "Para salas de aula, auditórios e reuniões."),
      S("totem", "Totens de autoatendimento", "Para bibliotecas e secretarias."),
      S("notebook", "Notebooks", "Para professores, coordenação e administrativo."),
      S("etiqueta", "Etiquetas de patrimônio", "Para equipamentos, mobiliário e acervo."),
      S("impressora", "Impressoras térmicas", "Para etiquetas e identificação."),
    ],
    closing: "Foque no ensino. Nós cuidamos dos equipamentos.",
    closingText: "Conte como é a sua escola ou rede de ensino e indicamos a solução.",
  },
  "orgaos-publicos": {
    tag: "Órgãos públicos",
    heroTitle: "Tecnologia e insumos para órgãos públicos",
    heroText: "Atendimento ao cidadão, saúde pública e controle de patrimônio, com fornecimento por licitação e entrega de insumos em todo o Brasil.",
    journeyTitle: "Inovação no serviço público",
    journeyText: "Tecnologia para atender melhor o cidadão.",
    steps: [
      { icon: "cidadao", title: "Atendimento ao cidadão", image: IMG.totem, lead: "Totens de autoatendimento para senhas, agendamentos e serviços.", bullets: ["Menos filas", "Atendimento mais organizado", "Acessível para todos"] },
      { icon: "pulseira", title: "Saúde pública", image: IMG.pulseira, lead: "Pulseiras, etiquetas e impressoras para UPAs, hospitais e unidades de saúde.", bullets: ["Segurança do paciente", "Classificação de risco por cores", "Rastreabilidade de amostras e medicamentos"] },
      { icon: "patrimonio", title: "Patrimônio público", image: IMG.patrimonio, lead: "Etiquetas de poliéster para identificar bens e ativos.", bullets: ["Inventário organizado", "Identificação que dura anos", "Controle por código de barras"] },
      { icon: "escritorio", title: "Administração", image: IMG.reuniao, lead: "Notebooks e telas interativas para as equipes e salas de reunião.", bullets: ["Equipamentos prontos para uso", "Suporte técnico especializado", "Troca rápida em caso de falha"] },
    ],
    advantages: [
      { title: "Fornecimento por licitação", text: "Documentação e processos para contratação pública." },
      { title: "Entrega em todo o Brasil", text: "Insumos e equipamentos em qualquer estado; outsourcing no estado de São Paulo." },
      { title: "Mais de 20 anos de mercado", text: "Desde 2006 atendendo operações críticas." },
    ],
    solutionsTitle: "O que a Camasso fornece para órgãos públicos",
    solutions: [
      S("totem", "Totens de autoatendimento", "Senhas, agendamentos e serviços ao cidadão."),
      S("pulseira", "Pulseiras e etiquetas", "Para unidades de saúde e identificação."),
      S("impressora", "Impressoras térmicas", "Para pulseiras e etiquetas."),
      S("ribbon", "Ribbons", "Cera, misto e resina."),
      S("tela", "Telas e notebooks", "Para as equipes e salas de reunião."),
    ],
    closing: "Foque no cidadão. Nós cuidamos dos equipamentos.",
    closingText: "Conte a necessidade do seu órgão e preparamos a proposta.",
  },
  "controle-de-ativos-e-patrimonio": {
    tag: "Controle de ativos e patrimônio",
    heroTitle: "Identificação para controle de ativos",
    heroText: "Etiquetas duráveis, impressoras e ribbons para identificar, inventariar e controlar bens e ativos fixos.",
    journeyTitle: "Inovação no controle de patrimônio",
    journeyText: "Do cadastro do bem ao inventário.",
    steps: [
      { icon: "patrimonio", title: "Identificação do bem", image: IMG.patrimonio, lead: "Etiquetas de poliéster com número e código de barras para cada ativo.", bullets: ["Resistentes a atrito, umidade e produtos químicos", "Identificação que dura anos", "Personalizadas com a sua marca"] },
      { icon: "impressora", title: "Impressão", image: IMG.ribbons, lead: "Impressoras térmicas e ribbons de resina ou misto para impressão durável.", bullets: ["Numeração sequencial", "Código sempre legível", "Manutenção e suporte inclusos"] },
      { icon: "inventario", title: "Inventário", image: IMG.patrimonioClose, lead: "Leitura por código de barras para inventários rápidos e sem erro.", bullets: ["Menos tempo de inventário", "Dados confiáveis", "Controle de movimentação"] },
      { icon: "escritorio", title: "Gestão", image: IMG.notebooks, lead: "Notebooks para a equipe que faz a gestão do patrimônio.", bullets: ["Equipamentos prontos para uso", "Suporte técnico especializado", "Troca rápida em caso de falha"] },
    ],
    advantages: [
      { title: "Durabilidade", text: "Etiquetas e impressão feitas para durar toda a vida útil do bem." },
      { title: "Inventário rápido", text: "Código de barras legível que agiliza a conferência." },
      { title: "Um só parceiro", text: "Etiqueta, ribbon, impressora e suporte com a Camasso." },
    ],
    solutionsTitle: "O que a Camasso fornece para controle de ativos",
    solutions: [
      S("etiqueta", "Etiquetas de patrimônio", "Em poliéster, para ativos fixos."),
      S("ribbon", "Ribbons", "Resina e misto para impressão durável."),
      S("impressora", "Impressoras térmicas", "Em comodato, com manutenção inclusa."),
      S("notebook", "Notebooks", "Para a equipe de gestão."),
    ],
    closing: "Foque na gestão. Nós cuidamos da identificação.",
    closingText: "Conte quantos bens você precisa identificar e indicamos a solução.",
  },
};
