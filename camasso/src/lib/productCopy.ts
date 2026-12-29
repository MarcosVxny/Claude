/**
 * Textos longos das páginas de produto (SEO), gerados por categoria. RASCUNHO: revisar com a Camasso e,
 * quando chegar o catálogo, trocar por texto específico de cada produto. Não contém valores técnicos.
 */
export type Block = { h: string; p: string[]; list?: string[] };
export type Config = { title: string; desc: string; options: string[] };
export type Copy = {
  segments: string[];
  config: Config[];
  sections: (name: string) => Block[];
  faq: (name: string) => { q: string; a: string }[];
};

const OUTSOURCING = [
  "O que o contrato inclui: equipamento em comodato, manutenção preventiva e corretiva, substituição de peças e equipamentos e suporte técnico (outsourcing atendido no estado de São Paulo).",
  "Sem custo de aquisição: você usa o equipamento e paga pelo serviço, com custo previsível e sem imobilizar capital.",
];

const common = (name: string, uso: string, escolha: string[], insumo: string): Block[] => [
  {
    h: `${name} para a sua operação`,
    p: [
      `${name} é um item do portfólio da Camasso, empresa de Barueri (SP) que atende desde 2006 hospitais, laboratórios, indústrias, varejo e órgãos públicos com identificação, impressão e autoatendimento.`,
      uso,
    ],
  },
  {
    h: `Como escolher ${name.toLowerCase().startsWith("pulseira") || name.toLowerCase().startsWith("etiqueta") || name.toLowerCase().startsWith("ribbon") ? "o produto certo" : "o equipamento certo"}`,
    p: ["Antes de decidir, vale responder a poucas perguntas sobre a rotina de uso:"],
    list: escolha,
  },
  { h: "Insumos e compatibilidade", p: [insumo] },
];

const equip = (name: string, uso: string, escolha: string[], insumo: string): Block[] => [
  ...common(name, uso, escolha, insumo),
  { h: "Outsourcing Camasso", p: OUTSOURCING },
  {
    h: "Instalação, manutenção e suporte",
    p: [
      "Nossa equipe técnica acompanha o equipamento durante todo o contrato. Em caso de falha, atuamos na correção e, quando necessário, substituímos peças ou o equipamento para que a sua operação não pare.",
      "O outsourcing é atendido no estado de São Paulo, com a estrutura própria da Camasso, e você tem um único parceiro para equipamento, insumos e suporte.",
    ],
  },
  {
    h: "Pronto para contratar",
    p: ["Preencha o formulário no fim desta página. Conte o volume e o tipo de operação e a Camasso monta a proposta de outsourcing com o equipamento e os insumos ideais."],
  },
];

const insumo = (name: string, uso: string, escolha: string[], comp: string): Block[] => [
  ...common(name, uso, escolha, comp),
  {
    h: "Fabricação própria e qualidade",
    p: [
      "Produzimos em Barueri (SP), com controle de qualidade e prazo previsível.",
      "Medidas, cores e personalização podem ser definidas sob demanda. Fale com a nossa equipe para receber uma proposta.",
    ],
  },
  {
    h: "Entrega em todo o Brasil",
    p: ["Atendemos hospitais, indústrias, varejo e órgãos públicos de todo o país, com reposição programada para você nunca ficar sem material."],
  },
];

const faqBase = (name: string, tipo: "equip" | "insumo") => [
  {
    q: `Como contratar ${name}?`,
    a: tipo === "equip"
      ? "Pelo botão “Quero contratar outsourcing” desta página ou pelo formulário no fim da página. A nossa equipe entende a operação e envia a proposta."
      : "Pelo botão desta página ou pelo formulário no fim da página. A nossa equipe confirma medidas e quantidades e envia a proposta.",
  },
  {
    q: "A Camasso atende todo o Brasil?",
    a: "Entregamos insumos e equipamentos em todo o país. O outsourcing, com manutenção e suporte técnico, é atendido no estado de São Paulo.",
  },
  {
    q: "Posso receber o catálogo?",
    a: "Pode. Use o botão “Ver catálogo” para abrir o catálogo em PDF ou peça o atualizado pelo formulário no fim da página.",
  },
  tipo === "equip"
    ? { q: "O que está incluído no outsourcing?", a: "Equipamento em comodato, manutenção preventiva e corretiva, substituição de peças e equipamentos e suporte técnico, no estado de São Paulo." }
    : { q: "Dá para personalizar medidas e cores?", a: "Sim, sob demanda. Informe a aplicação e a quantidade e a nossa equipe indica a melhor configuração." },
];

export const COPY: Record<string, Copy> = {
  pulseiras: {
    segments: ["hospitalar-e-saude", "hotelaria-eventos-e-entretenimento", "laboratorios-e-diagnostico"],
    config: [
      { title: "Tipo de pulseira", desc: "Escolha a linha de acordo com o paciente e o uso.", options: ["Premium", "Soft", "Neonatal", "Classificação de risco"] },
      { title: "Apresentação", desc: "Como a pulseira é fornecida para a impressora.", options: ["Cartucho", "Rolo", "Folha", "Personalizado"] },
      { title: "Impressão", desc: "A informação impressa na pulseira.", options: ["Nome e prontuário", "Código de barras", "QR Code", "Dados personalizados"] },
    ],
    sections: (n) => insumo(n, "A identificação correta do paciente reduz erros de atendimento e aumenta a segurança em todas as etapas, da recepção à alta. A pulseira acompanha o paciente com nome, prontuário e código de barras.", ["Qual o perfil do paciente: adulto, infantil ou recém-nascido?", "Por quanto tempo ela será usada (atendimento rápido ou internação longa)?", "Será usada para identificação ou para classificação de risco por cor?", "Qual impressora de pulseira você utiliza?"], "As pulseiras são compatíveis com as impressoras de pulseira fornecidas em comodato pela Camasso. Se você já tem impressora, confirme o modelo com a nossa equipe antes de pedir."),
    faq: (n) => [...faqBase(n, "insumo"), { q: "A pulseira resiste a água e álcool?", a: "Sim, as pulseiras de identificação hospitalar da Camasso são resistentes a água e álcool e têm fechamento adesivo inviolável." }],
  },
  etiquetas: {
    segments: ["logistica-armazens-distribuicao-e-transporte", "industria", "varejo-supermercados-e-conveniencia"],
    config: [
      { title: "Material", desc: "O material define a durabilidade da etiqueta.", options: ["Couché", "BOPP", "Poliéster"] },
      { title: "Tipo de impressão", desc: "Com ou sem ribbon.", options: ["Térmica direta (sem ribbon)", "Transferência térmica (com ribbon)"] },
      { title: "Formato", desc: "Medidas e apresentação.", options: ["Em rolo", "Medidas sob demanda", "Personalizado"] },
    ],
    sections: (n) => insumo(n, "A etiqueta certa garante leitura, rastreabilidade e durabilidade da identificação, seja no estoque, na expedição, na prateleira ou no laboratório.", ["Em que superfície e ambiente ela será aplicada (umidade, atrito, calor)?", "Por quanto tempo a informação precisa durar?", "A impressão é térmica direta ou por transferência térmica?", "Quais medidas a sua impressora e o seu produto exigem?"], "Etiquetas de transferência térmica usam ribbon: cera para papel, misto para BOPP e resina para poliéster. A Camasso fornece os dois e indica a combinação ideal."),
    faq: (n) => [...faqBase(n, "insumo"), { q: "Preciso de ribbon?", a: "Depende da impressão: etiquetas de transferência térmica usam ribbon; as de térmica direta, não." }],
  },
  ribbons: {
    segments: ["industria", "laboratorios-e-diagnostico", "logistica-armazens-distribuicao-e-transporte"],
    config: [
      { title: "Tipo de ribbon", desc: "Cada tipo combina com uma superfície.", options: ["Cera", "Misto", "Resina"] },
      { title: "Compatibilidade", desc: "O ribbon deve combinar com a etiqueta e a impressora.", options: ["Couché", "BOPP", "Poliéster"] },
    ],
    sections: (n) => insumo(n, "O ribbon transfere a tinta para a etiqueta. A combinação entre ribbon, etiqueta e impressora define a nitidez e a resistência da impressão.", ["Qual material de etiqueta você usa?", "A impressão precisa resistir a atrito, calor ou produtos químicos?", "Qual a largura exigida pela impressora?"], "Cera combina com papel couché, misto com BOPP e resina com poliéster. A Camasso indica o ribbon certo para a sua etiqueta."),
    faq: (n) => faqBase(n, "insumo"),
  },
  unitarizacao: {
    segments: ["farmacia", "hospitalar-e-saude"],
    config: [{ title: "Compatibilidade", desc: "Máquinas unitarizadoras atendidas.", options: ["Opuspac", "SisnacMed", "Mea Modul"] }],
    sections: (n) => insumo(n, "A dispensação unitária de medicamentos exige embalagem e impressão confiáveis para garantir rastreabilidade do medicamento até o paciente.", ["Qual máquina unitarizadora você utiliza?", "Qual o volume mensal de embalagens?", "Você usa ribbon Near Edge?"], "Embalagens e ribbons compatíveis com Opuspac, SisnacMed e Mea Modul."),
    faq: (n) => faqBase(n, "insumo"),
  },
  "impressoras-termicas": {
    segments: ["hospitalar-e-saude", "logistica-armazens-distribuicao-e-transporte", "varejo-supermercados-e-conveniencia"],
    config: [
      { title: "Tipo de impressão", desc: "Com ou sem ribbon.", options: ["Térmica direta (sem ribbon)", "Transferência térmica (com ribbon)"] },
      { title: "Insumo compatível", desc: "O que a impressora imprime.", options: ["Pulseira em rolo", "Etiqueta em rolo", "Personalizado"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
    sections: (n) => equip(n, "Impressoras térmicas imprimem etiquetas, pulseiras e cupons com rapidez e baixo custo de operação, sem tinta ou toner. São a base da identificação em hospitais, laboratórios, logística e varejo.", ["O que você vai imprimir: pulseiras, etiquetas ou cupons?", "Qual o volume diário de impressão?", "O ambiente é de uso desktop ou industrial?", "Como o equipamento vai se conectar (USB, rede)?"], "Fornecemos as pulseiras, etiquetas e ribbons compatíveis, de fabricação própria, com reposição programada."),
    faq: (n) => [...faqBase(n, "equip"), { q: "Qual a diferença entre térmica direta e transferência térmica?", a: "Na térmica direta, o calor escurece o próprio papel, sem ribbon. Na transferência térmica, o calor transfere a tinta do ribbon para a etiqueta, com maior durabilidade." }],
  },
  "impressoras-epson": {
    segments: ["hospitalar-e-saude", "educacao-e-bibliotecas", "orgaos-publicos"],
    config: [{ title: "Cor", desc: "Monocromática ou colorida.", options: ["Monocromática", "Colorida"] }, { title: "Contratação", desc: "Como ter o equipamento.", options: ["Compra (revenda Camasso)", "Outsourcing"] }],
    sections: (n) => equip(n, "As impressoras Epson WorkForce Pro imprimem documentos do escritório com jato de tinta PrecisionCore Heat-Free: rápidas, com bolsas de tinta de alto rendimento e baixo consumo de energia.", ["Quantas páginas a equipe imprime por mês?", "Precisa de cores ou só preto e branco?", "Precisa copiar, digitalizar e enviar fax?"], "Bolsas de tinta originais Epson fornecidas pela Camasso no contrato."),
    faq: (n) => faqBase(n, "equip"),
  },
  totens: {
    segments: ["hospitalar-e-saude", "orgaos-publicos", "varejo-supermercados-e-conveniencia"],
    config: [{ title: "Aplicação", desc: "Onde o totem atua.", options: ["Triagem e check-in", "Emissão de senha", "Autoatendimento de varejo"] }, { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] }],
    sections: (n) => equip(n, "Totens de autoatendimento reduzem filas, agilizam o atendimento e liberam a equipe para tarefas de mais valor.", ["Qual o fluxo de pessoas e o espaço disponível?", "O totem fará triagem, senha ou venda?", "Qual sistema ele vai integrar?"], "Totens com impressora de cupom e tela touch, com insumos fornecidos pela Camasso."),
    faq: (n) => faqBase(n, "equip"),
  },
  pdvs: {
    segments: ["varejo-supermercados-e-conveniencia", "farmacia", "alimentos-bebidas-e-restaurantes"],
    config: [{ title: "Posição", desc: "Onde o PDV fica.", options: ["Caixa", "Balcão"] }, { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] }],
    sections: (n) => equip(n, "O PDV é o coração do caixa: tela touch, Android e impressora de cupom em um só equipamento.", ["Quantos caixas e qual o movimento?", "Qual sistema de vendas você usa?", "Qual o espaço no balcão?"], "Bobinas e insumos de impressão fornecidos pela Camasso."),
    faq: (n) => faqBase(n, "equip"),
  },
  "telas-interativas": {
    segments: ["educacao-e-bibliotecas", "industria", "orgaos-publicos"],
    config: [{ title: "Tamanho", desc: "Telas de 43 a 86 polegadas.", options: ["43\"", "55\"", "65\"", "75\"", "86\""] }, { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] }],
    sections: (n) => equip(n, "Telas interativas 4K com touch screen transformam reuniões, treinamentos e aulas em experiências colaborativas.", ["Qual o tamanho da sala e do grupo?", "Será fixa na parede ou móvel?", "Quais aplicativos serão usados?"], "Acessórios e suporte conforme a instalação."),
    faq: (n) => faqBase(n, "equip"),
  },
  notebooks: {
    segments: ["industria", "educacao-e-bibliotecas", "orgaos-publicos"],
    config: [{ title: "Contratação", desc: "Como ter o equipamento.", options: ["Locação (outsourcing)", "Compra"] }],
    sections: (n) => equip(n, "Computadores para a operação da sua empresa, com suporte técnico e reposição em caso de falha.", ["Quantas máquinas e para qual uso?", "Locação ou compra?"], "Periféricos e suporte conforme a necessidade."),
    faq: (n) => faqBase(n, "equip"),
  },
};

export const copyFor = (category: string) => COPY[category] ?? COPY["impressoras-termicas"];
