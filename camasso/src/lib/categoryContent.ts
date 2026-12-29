/**
 * Conteúdo informativo das páginas de categoria (v122): o que é, o que faz pelo negócio, qual escolher, por que a Camasso,
 * setores e dúvidas. SEM ficha técnica nem números de configuração. Tudo tirado dos catálogos validados
 * (productsData.ts) e do guia comercial de pulseiras; nada de valor técnico inventado.
 */
export type InfoIcon =
  | "tag" | "pulseira" | "cupom" | "patrimonio" | "caixa" | "fila" | "senha" | "triagem" | "loja" | "acessivel" | "integra"
  | "caixaReg" | "android" | "robusto" | "reuniao" | "aula" | "toque" | "conexao" | "equipe" | "suporte" | "troca" | "carteira"
  | "manutencao" | "fabrica" | "entrega" | "medida" | "barcode" | "agua" | "pele" | "cadeado" | "cores" | "frio" | "hospital"
  | "industria" | "quimico" | "impressora" | "nitidez" | "reposicao" | "dose" | "farmacia" | "rastreio" | "maquina" | "notebook" | "atualizado";

export type ChooserOption = {
  label: string;
  tagline: string;
  text: string;
  /** Fatos curtos (rótulo, valor) mostrados como selos */
  facts?: [string, string][];
  /** Para quem é indicado */
  fit: string[];
  /** Link para o produto/modelo */
  product?: string;
};

export type CategoryContent = {
  intro: { title: string; green: string; text: string };
  uses: { icon: InfoIcon; title: string; text: string }[];
  chooser?: { title: string; green: string; text: string; options: ChooserOption[] };
  why: { title: string; green: string; items: { icon: InfoIcon; title: string; text: string }[] };
  /** Segmentos extras quando a categoria não tem produtos com nichos */
  sectors?: string[];
  faq: { q: string; a: string }[];
  /** Mostra a sustentabilidade (só o que usa insumo) */
  sustain: boolean;
};

const COMODATO = { icon: "carteira" as const, title: "Sem custo de aquisição", text: "Em comodato: você usa o equipamento e paga uma mensalidade previsível." };
const MANUT = { icon: "manutencao" as const, title: "Manutenção inclusa", text: "Preventiva e corretiva, com troca de peças e do equipamento quando preciso." };
const SUPORTE = { icon: "suporte" as const, title: "Suporte técnico em SP", text: "Outsourcing atendido no estado de São Paulo, no local ou à distância." };
const FABRICA = { icon: "fabrica" as const, title: "Fabricação própria", text: "Produzido em Barueri (SP), com controle de qualidade do início ao fim." };
const ENTREGA = { icon: "entrega" as const, title: "Entrega em todo o Brasil", text: "Reposição programada para você não ficar sem material." };
const FAQ_SP = { q: "O outsourcing atende fora de São Paulo?", a: "O outsourcing (comodato com manutenção e suporte técnico) é atendido no estado de São Paulo. Insumos e venda de equipamentos são entregues em todo o Brasil." };

export const CATEGORY_CONTENT: Record<string, CategoryContent> = {
  // ================= EQUIPAMENTOS =================
  "impressoras-termicas": {
    intro: {
      title: "Uma impressora para cada etiqueta,",
      green: "pulseira e cupom da sua operação",
      text: "A impressora térmica imprime por calor: é rápida, silenciosa e não usa toner. Com ela você identifica pacientes, etiqueta produtos e caixas e emite cupons e senhas. Na Camasso ela vem em comodato, com manutenção e com os insumos certos no mesmo contrato.",
    },
    uses: [
      { icon: "pulseira", title: "Imprime pulseiras", text: "Impressora de pulseira para identificar pacientes, visitantes e público de eventos." },
      { icon: "caixa", title: "Imprime etiquetas", text: "Impressoras desktop e industrial para produto, caixa, remessa e estoque." },
      { icon: "cupom", title: "Emite cupons e senhas", text: "Impressora de cupom para o caixa, o balcão e o atendimento." },
      { icon: "patrimonio", title: "Identifica patrimônio", text: "Imprime etiquetas resistentes, com ribbon, para ativos e identificação técnica." },
    ],
    chooser: {
      title: "Qual impressora é a certa",
      green: "para você?",
      text: "Cada modelo nasceu para um tipo de trabalho. Escolha o que você precisa imprimir.",
      options: [
        { label: "Desktop", tagline: "Etiquetas do dia a dia", text: "Compacta, fica no balcão ou na bancada e imprime etiquetas de produto, caixa e remessa com rapidez e precisão.", facts: [["Impressão", "Térmica direta e transferência térmica"], ["Volume", "Uso diário"]], fit: ["Logística e armazéns", "Varejo", "Laboratórios", "Farmacêutico", "Distribuição"], product: "impressora-de-etiqueta-ga2408t" },
        { label: "Industrial", tagline: "Alto volume, ambiente pesado", text: "Estrutura robusta para trabalhar o dia inteiro em ambientes industriais, com mídias de maior largura e diâmetro.", facts: [["Impressão", "Térmica direta e transferência térmica"], ["Volume", "Grandes volumes"]], fit: ["Indústria pesada", "Centros de distribuição", "Produção em larga escala", "Automotivo", "Químico"], product: "impressora-industrial-gi2408t" },
        { label: "Pulseira", tagline: "Identificação de pessoas", text: "Imprime pulseiras com nome, prontuário, código de barras e QR Code, e aceita diversos tipos de mídia.", facts: [["Impressão", "Térmica direta"], ["Uso", "Pulseiras e etiquetas"]], fit: ["Hospitais e clínicas", "Laboratórios", "Pronto atendimento", "Eventos e controle de acesso", "Hotelaria e parques"], product: "impressora-de-pulseira-gs2208d" },
        { label: "Cupom", tagline: "Recibos e senhas no caixa", text: "Impressão rápida de cupons com corte automático e sem ribbon, o que deixa a operação mais barata.", facts: [["Impressão", "Térmica direta, sem ribbon"], ["Corte", "Automático"]], fit: ["Varejo", "Restaurantes", "Farmácias", "Supermercados", "Conveniência"], product: "impressora-de-cupom-wp80c" },
      ],
    },
    why: {
      title: "Por que escolher as impressoras",
      green: "da Camasso",
      items: [
        COMODATO,
        MANUT,
        { icon: "reposicao", title: "Insumo certo no mesmo contrato", text: "Etiquetas, pulseiras e ribbons indicados para cada impressora, com reposição." },
        { icon: "impressora", title: "Sem toner", text: "Impressão térmica: menos peças para trocar e menos sujeira na operação." },
        SUPORTE,
        { icon: "atualizado", title: "Parque sempre revisado", text: "Equipamentos prontos para uso, sem preocupação com obsolescência." },
      ],
    },
    faq: [
      { q: "Qual a diferença entre térmica direta e transferência térmica?", a: "Na térmica direta a impressora imprime direto no material sensível ao calor, sem ribbon: é o caso de cupons e de muitas pulseiras. Na transferência térmica um ribbon transfere a tinta para a etiqueta, o que deixa a impressão mais resistente e durável." },
      { q: "Preciso comprar a impressora?", a: "Não. No outsourcing ela vem em comodato, com manutenção e troca de peças inclusas. Também é possível comprar." },
      { q: "A Camasso fornece as etiquetas, pulseiras e ribbons?", a: "Sim. Etiquetas e pulseiras de fabricação própria e ribbons compatíveis, indicados para cada impressora e aplicação." },
      FAQ_SP,
    ],
    sustain: true,
  },
  totens: {
    intro: {
      title: "Atendimento sem fila:",
      green: "o cliente resolve sozinho",
      text: "O totem de autoatendimento faz check-in, emite senhas, faz triagem e recebe pedidos, e libera a sua equipe para o atendimento que precisa de gente. Integra com os sistemas que você já usa.",
    },
    uses: [
      { icon: "senha", title: "Check-in e senhas", text: "Chegada organizada, sem balcão lotado." },
      { icon: "triagem", title: "Triagem na recepção", text: "Direciona o paciente ou cliente para o lugar certo." },
      { icon: "loja", title: "Pedidos e autoatendimento", text: "Lojas, fast-food, hotéis e bibliotecas." },
      { icon: "pulseira", title: "Pulseira na hora", text: "O Totem Pro imprime a pulseira no próprio check-in." },
    ],
    chooser: {
      title: "Qual totem combina",
      green: "com a sua operação?",
      text: "Dois formatos: completo, para fluxo intenso, e compacto, para espaços menores.",
      options: [
        { label: "Totem Pro", tagline: "Autoatendimento completo", text: "Tela grande, impressora térmica e de pulseiras integradas, leitores de QR Code e biometria, webcam e alto-falantes. Integra com PDV, ERP e plataformas online.", facts: [["Impressão", "Cupom e pulseira"], ["Leitura", "QR Code e biometria"]], fit: ["Hospitais", "Supermercados", "Fast-food e restaurantes", "Hotelaria", "Varejo"], product: "totem-pro" },
        { label: "Totem Smart", tagline: "Compacto e acessível", text: "Design compacto, tela touch responsiva e impressora térmica integrada, em conformidade com a norma de acessibilidade ABNT NBR 9050.", facts: [["Acessibilidade", "ABNT NBR 9050"], ["Formato", "Compacto"]], fit: ["Farmácias", "Lojas", "Bibliotecas", "Recepções menores", "Hotelaria"], product: "totem-smart" },
      ],
    },
    why: {
      title: "Por que escolher os totens",
      green: "da Camasso",
      items: [
        { icon: "fila", title: "Menos fila", text: "Atendimento mais rápido e equipe livre para o que importa." },
        { icon: "integra", title: "Integra com seus sistemas", text: "PDV, ERP e plataformas online, com interface personalizada." },
        { icon: "acessivel", title: "Acessibilidade", text: "Totem Smart em conformidade com a ABNT NBR 9050." },
        COMODATO,
        MANUT,
        SUPORTE,
      ],
    },
    faq: [
      { q: "O totem funciona com o meu sistema?", a: "O Totem Pro integra com PDV, ERP e plataformas online. A nossa equipe avalia o seu sistema e indica o melhor caminho." },
      { q: "O totem imprime pulseira?", a: "Sim, o Totem Pro tem impressora de pulseiras integrada, além da impressora térmica de cupom." },
      { q: "Quem cuida da manutenção e da bobina?", a: "No outsourcing, a Camasso cuida da manutenção, da troca de peças e da reposição dos insumos." },
      FAQ_SP,
    ],
    sustain: true,
  },
  pdvs: {
    intro: {
      title: "Frente de caixa rápida",
      green: "e que não para",
      text: "Terminal de ponto de venda com tela touch e impressora de cupom integrada: menos cabos, menos peças e mais agilidade no caixa. Vem com Android POS gratuito e, em comodato, com manutenção.",
    },
    uses: [
      { icon: "caixaReg", title: "Caixa de loja e supermercado", text: "Venda rápida, cupom impresso na hora." },
      { icon: "loja", title: "Restaurantes e food service", text: "Pedidos e pagamentos no balcão." },
      { icon: "farmacia", title: "Farmácias e conveniência", text: "Atendimento ágil em balcões compactos." },
      { icon: "android", title: "Android POS incluso", text: "Sistema pronto para começar a vender." },
    ],
    chooser: {
      title: "Qual PDV é o ideal",
      green: "para o seu caixa?",
      text: "Escolha pelo movimento da sua loja.",
      options: [
        { label: "HD-780Pro", tagline: "Alto desempenho", text: "Terminal completo de frente de caixa, com processador de alto desempenho, impressora térmica integrada e estrutura robusta para uso contínuo.", facts: [["Sistema", "Android POS gratuito"], ["Uso", "Contínuo, alto movimento"]], fit: ["Supermercados", "Restaurantes", "Lojas de grande movimento", "Food service"], product: "pdv-hd780pro" },
        { label: "HD-280F", tagline: "Custo-benefício", text: "Solução eficiente e econômica, com impressora integrada, interface completa de conexões e estrutura resistente.", facts: [["Sistema", "Android e Windows"], ["Uso", "Pequeno e médio movimento"]], fit: ["Pequeno varejo", "Lojas de conveniência", "Quiosques", "Restaurantes"], product: "pdv-hd280f" },
      ],
    },
    why: {
      title: "Por que escolher os PDVs",
      green: "da Camasso",
      items: [
        { icon: "caixaReg", title: "Tudo em um", text: "Tela touch e impressora de cupom no mesmo equipamento." },
        { icon: "android", title: "Android POS gratuito", text: "Sistema incluso para começar a vender." },
        { icon: "robusto", title: "Feito para uso contínuo", text: "Estrutura resistente para o dia a dia do caixa." },
        COMODATO,
        MANUT,
        SUPORTE,
      ],
    },
    faq: [
      { q: "O PDV já vem com sistema?", a: "Sim, os dois modelos vêm com Android POS gratuito. O HD-280F também é compatível com Windows." },
      { q: "Preciso de uma impressora de cupom separada?", a: "Não. A impressora térmica de cupom já vem integrada ao PDV." },
      { q: "E se o PDV parar?", a: "No outsourcing, a Camasso faz a manutenção e troca o equipamento quando necessário." },
      FAQ_SP,
    ],
    sustain: true,
  },
  "telas-interativas": {
    intro: {
      title: "Reuniões, aulas e treinamentos",
      green: "mais interativos",
      text: "Telas com toque de alta precisão para apresentar, anotar e interagir direto na tela, com várias pessoas ao mesmo tempo. Conectividade completa e tamanhos para cada sala.",
    },
    uses: [
      { icon: "reuniao", title: "Salas de reunião", text: "Apresentações e decisões mais rápidas." },
      { icon: "aula", title: "Escolas e universidades", text: "Aulas dinâmicas e participativas." },
      { icon: "equipe", title: "Treinamentos", text: "Capacitação de equipes e passagem de plantão." },
      { icon: "loja", title: "Recepção e comunicação", text: "Informação e conteúdo para o público." },
    ],
    chooser: {
      title: "Qual tamanho é o certo",
      green: "para a sua sala?",
      text: "Do consultório ao auditório.",
      options: [
        { label: "43 polegadas", tagline: "Compacta", text: "Interatividade com máximo aproveitamento de espaço, toque de alta precisão e imagem Full HD.", facts: [["Imagem", "Full HD"], ["Ideal para", "Espaços menores"]], fit: ["Clínicas e consultórios", "Recepção e atendimento", "Salas pequenas", "Varejo"], product: "tela-interativa-43" },
        { label: "65 a 86 polegadas", tagline: "Grande formato", text: "Imagem 4K e toque para várias pessoas ao mesmo tempo. 65 polegadas para o padrão corporativo, 75 para impacto e presença e 86 para uma experiência imersiva.", facts: [["Imagem", "4K UHD"], ["Sistema", "Android / Windows"]], fit: ["Salas de reunião", "Universidades", "Centros de treinamento", "Hospitais e centros médicos"], product: "tela-interativa-4k-65-75-86" },
      ],
    },
    why: {
      title: "Por que escolher as telas",
      green: "da Camasso",
      items: [
        { icon: "toque", title: "Toque de alta precisão", text: "Várias pessoas interagindo ao mesmo tempo." },
        { icon: "conexao", title: "Conectividade completa", text: "HDMI, USB, Wi-Fi e Bluetooth." },
        { icon: "reuniao", title: "Um tamanho para cada sala", text: "De 43 a 86 polegadas." },
        COMODATO,
        MANUT,
        SUPORTE,
      ],
    },
    faq: [
      { q: "Qual tamanho escolher?", a: "A de 43 polegadas atende consultórios, recepções e salas menores. As de 65, 75 e 86 polegadas são para salas de reunião, aulas e treinamentos." },
      { q: "Consigo conectar o meu notebook?", a: "Sim. As telas têm HDMI, USB, Wi-Fi e Bluetooth." },
      { q: "A tela pode ser em comodato?", a: "Sim, em comodato com manutenção, ou para compra." },
      FAQ_SP,
    ],
    sustain: false,
  },
  "impressoras-epson": {
    intro: {
      title: "Impressoras Epson para o escritório,",
      green: "na compra ou no outsourcing",
      text: "A Camasso revende as impressoras e multifuncionais Epson WorkForce Pro e também as oferece em outsourcing: você usa o equipamento, paga uma mensalidade previsível e conta com manutenção, suporte técnico e reposição das bolsas de tinta no mesmo contrato.",
    },
    uses: [
      { icon: "impressora", title: "Imprime documentos", text: "Contratos, relatórios e formulários em A4, com frente e verso automático." },
      { icon: "equipe", title: "Atende grupos de trabalho", text: "Bolsas de tinta de alto rendimento para quem imprime muito." },
      { icon: "conexao", title: "Copia, digitaliza e envia fax", text: "Nas multifuncionais WF-M5899 e WF-C5890, com alimentador automático." },
      { icon: "cores", title: "Preto ou colorida", text: "Monocromáticas para o volume e colorida para o que precisa de cor." },
    ],
    chooser: {
      title: "Qual Epson é a certa",
      green: "para você?",
      text: "Escolha pelo que a sua equipe precisa fazer: só imprimir, ou também copiar, digitalizar e enviar fax, em preto ou em cores.",
      options: [
        { label: "WF-M5899", tagline: "Multifuncional monocromática", text: "Imprime, copia, digitaliza e envia fax em preto, com alimentador de 50 folhas e frente e verso automático.", facts: [["Velocidade", "25 ISO ppm"], ["Tinta", "Até 40.000 páginas"]], fit: ["Escritórios e grupos de trabalho", "Hospitalar", "Órgãos públicos"], product: "epson-workforce-pro-wf-m5899" },
        { label: "WF-M5399", tagline: "Impressora monocromática", text: "Só impressão, em preto, para alto volume com frente e verso automático.", facts: [["Velocidade", "25 ISO ppm"], ["Tinta", "Até 40.000 páginas"]], fit: ["Escritórios e grupos de trabalho", "Escolas e universidades", "Back office"], product: "epson-workforce-pro-wf-m5399" },
        { label: "WF-C5890", tagline: "Multifuncional colorida", text: "Imprime, copia, digitaliza e envia fax em cores, com alimentador de 50 folhas e frente e verso automático.", facts: [["Velocidade", "25 ISO ppm em cores"], ["Tinta", "10.000 preto / 5.000 cores"]], fit: ["Escritórios", "Marketing e comercial", "Escolas"], product: "epson-workforce-pro-wf-c5890" },
      ],
    },
    why: {
      title: "Por que contratar a Epson",
      green: "com a Camasso",
      items: [
        { icon: "carteira", title: "Compra ou outsourcing", text: "Revenda Camasso ou mensalidade previsível, sem custo de aquisição." },
        MANUT,
        { icon: "reposicao", title: "Tinta no mesmo contrato", text: "Reposição das bolsas de tinta no outsourcing." },
        { icon: "atualizado", title: "Baixo consumo de energia", text: "Tecnologia PrecisionCore Heat-Free, que não aquece para imprimir." },
        SUPORTE,
      ],
    },
    sectors: ["hospitalar-e-saude", "educacao-e-bibliotecas", "laboratorios-e-diagnostico", "industria", "logistica-armazens-distribuicao-e-transporte", "varejo-supermercados-e-conveniencia"],
    faq: [
      { q: "A Camasso fabrica essas impressoras?", a: "Não. As impressoras são da Epson. A Camasso faz a revenda e o outsourcing, com manutenção e suporte técnico." },
      { q: "Posso comprar em vez de contratar o outsourcing?", a: "Sim. Você pode comprar a impressora pela Camasso ou contratar o outsourcing, com manutenção e tinta no contrato." },
      FAQ_SP,
    ],
    sustain: false,
  },
  notebooks: {
    intro: {
      title: "Computadores para a sua equipe,",
      green: "prontos para trabalhar",
      text: "Notebooks para o administrativo, a gestão e as equipes da sua empresa, em compra ou locação, com o suporte da Camasso e reposição em caso de falha.",
    },
    uses: [
      { icon: "notebook", title: "Administrativo e gestão", text: "Equipamentos prontos para o dia a dia." },
      { icon: "equipe", title: "Equipes e filiais", text: "Padronização do parque em todas as unidades." },
      { icon: "aula", title: "Professores e treinamentos", text: "Para escolas, cursos e capacitação." },
      { icon: "troca", title: "Reposição em caso de falha", text: "A equipe não fica parada." },
    ],
    why: {
      title: "Por que escolher os notebooks",
      green: "da Camasso",
      items: [
        { icon: "carteira", title: "Compra ou locação", text: "O modelo que cabe no seu orçamento." },
        { icon: "suporte", title: "Suporte técnico", text: "Atendimento da Camasso quando você precisar." },
        { icon: "troca", title: "Reposição em caso de falha", text: "Equipamento substituído para a equipe seguir trabalhando." },
        { icon: "atualizado", title: "Parque atualizado", text: "Computadores prontos para uso." },
      ],
    },
    sectors: ["hospitalar-e-saude", "educacao-e-bibliotecas", "laboratorios-e-diagnostico", "industria", "logistica-armazens-distribuicao-e-transporte", "varejo-supermercados-e-conveniencia", "hotelaria-eventos-e-entretenimento", "alimentos-bebidas-e-restaurantes"],
    faq: [
      { q: "Posso alugar em vez de comprar?", a: "Sim. Os notebooks podem ser comprados ou locados, conforme a necessidade da sua empresa." },
      { q: "Quais modelos estão disponíveis?", a: "A configuração é definida sob consulta, de acordo com o uso da sua equipe. Fale com um especialista." },
      FAQ_SP,
    ],
    sustain: false,
  },

  // ================= INSUMOS =================
  pulseiras: {
    intro: {
      title: "Identificação que dura",
      green: "o tempo que precisa",
      text: "Pulseiras para identificar pacientes, visitantes e o público de eventos, com nome, prontuário, código de barras e QR Code e fechamento inviolável. A escolha depende de quanto tempo a pulseira precisa durar: quanto maior a durabilidade e a resistência, maior o investimento.",
    },
    uses: [
      { icon: "hospital", title: "Pacientes", text: "Adulto, infantil e neonatal, da recepção à alta." },
      { icon: "cores", title: "Classificação de risco", text: "Cores para triagem e pronto atendimento." },
      { icon: "fila", title: "Eventos e parques", text: "Festivais, shows, piscinas e controle de acesso." },
      { icon: "industria", title: "Visitantes", text: "Controle de visitantes na indústria e em empresas." },
    ],
    chooser: {
      title: "Qual pulseira",
      green: "escolher?",
      text: "Compare duração, resistência, tipo de impressão e indicação de cada linha.",
      options: [
        { label: "Premium", tagline: "Hospitalar, adulto, infantil e neonatal", text: "Pulseira hospitalar em BOPP, térmica direta, resistente a água, álcool, suor e produtos de higiene hospitalar. Leve, ajustável e confortável.", facts: [["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Impressão", "Térmica direta"]], fit: ["Hospitais e clínicas", "Maternidades e UTIs neonatais", "Pronto atendimento", "Clínicas de exames"], product: "pulseira-premium-adulto" },
        { label: "Cartucho", tagline: "Para ZD510 e HC100", text: "Pulseiras em cartucho, compatíveis exclusivamente com os equipamentos ZD510 e HC100: troca rápida e operação simples.", facts: [["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Impressão", "Transferência térmica"]], fit: ["Hospitais e clínicas de grande porte", "Laboratórios de análises clínicas", "Ambulatórios empresariais"], product: "pulseira-cartucho" },
        { label: "Classificação em rolo", tagline: "Mais de 20 cores", text: "Pulseira em rolo para classificação, com impressão térmica direta e mais de 20 cores para triagem e controle.", facts: [["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Impressão", "Térmica direta"]], fit: ["Pronto atendimento e emergência", "Eventos, festivais e shows", "Parques e piscinas", "Controle de visitantes"], product: "pulseira-classificacao-em-rolo" },
        { label: "Soft", tagline: "Macia e flexível", text: "Pulseira macia e flexível para internações de média e longa duração, confortável no dia a dia.", facts: [["Duração mínima", "5 dias"], ["Resistência", "Média"], ["Impressão", "Térmica direta"]], fit: ["Hospitais e maternidades", "Clínicas de exames", "Eventos e parques", "Controle de visitantes"], product: "pulseira-soft" },
        { label: "Classificação em folha", tagline: "Econômica, 29 cores", text: "Pulseira em folha: identificação prática, econômica e personalizada, em 29 cores. Dura menos e custa bem menos que a de rolo.", facts: [["Duração mínima", "1 dia"], ["Resistência", "Baixa"], ["Impressão", "Transferência térmica"]], fit: ["Eventos, festivais e shows", "Parques e piscinas", "Laboratórios", "Controle de acesso"], product: "pulseira-em-folhas" },
        { label: "Pronto atendimento", tagline: "100% papel, alta rotatividade", text: "Pulseira 100% papel para identificação rápida e segura em emergências e atendimentos de alta rotatividade.", facts: [["Duração mínima", "1 dia"], ["Resistência", "Baixa"], ["Impressão", "Transferência térmica"]], fit: ["UPAs", "Emergência hospitalar", "Pronto-socorro"], product: "pulseira-pronto-atendimento" },
      ],
    },
    why: {
      title: "Por que escolher as pulseiras",
      green: "da Camasso",
      items: [
        { icon: "agua", title: "Resistente a água e álcool", text: "Aguenta higienização, suor e o dia a dia hospitalar." },
        { icon: "pele", title: "Confortável na pele", text: "Material hipoalergênico, leve e ajustável." },
        { icon: "cadeado", title: "Fechamento inviolável", text: "Fechamento adesivo inviolável: não abre sem romper." },
        { icon: "barcode", title: "Leitura rápida", text: "Nome, prontuário, código de barras e QR Code nítidos." },
        { icon: "cores", title: "Cores para classificação", text: "Mais de 20 cores em rolo e 29 em folha." },
        FABRICA,
      ],
    },
    faq: [
      { q: "Quanto tempo dura a pulseira?", a: "Depende da linha: Premium, Cartucho e Classificação em rolo têm duração mínima de 10 dias; Soft, de 5 dias; Classificação em folha e Pronto atendimento, de 1 dia." },
      { q: "Qual impressora usar?", a: "Premium, Soft e Classificação em rolo são de impressão térmica direta. Folha e Pronto atendimento usam transferência térmica (com ribbon). As pulseiras em cartucho funcionam exclusivamente com os equipamentos ZD510 e HC100." },
      { q: "As pulseiras servem só para hospitais?", a: "Não. Premium e Cartucho são hospitalares, mas Soft e as de classificação também atendem eventos, festivais, shows, parques, piscinas e controle de acesso." },
      { q: "Posso personalizar cores e impressão?", a: "Sim. Medidas, cores e personalização podem ser definidas sob demanda. Fale com a nossa equipe." },
    ],
    sustain: true,
  },
  etiquetas: {
    intro: {
      title: "A etiqueta certa",
      green: "para o que você precisa identificar",
      text: "Da caixa de remessa ao freezer, do patrimônio ao frasco de laboratório: é o material que define quanto a etiqueta resiste. Fabricamos em Couché, BOPP e Poliéster, nas medidas da sua operação, e indicamos o ribbon certo para cada uma.",
    },
    uses: [
      { icon: "caixa", title: "Caixas e remessa", text: "Expedição, transporte e logística." },
      { icon: "frio", title: "Alimentos e bebidas", text: "Freezer, refrigeração e condensação." },
      { icon: "hospital", title: "Saúde e laboratório", text: "Contato com suor, água e líquidos." },
      { icon: "patrimonio", title: "Patrimônio e indústria", text: "Ativo fixo, poeira e alta temperatura." },
    ],
    chooser: {
      title: "O que você precisa",
      green: "etiquetar?",
      text: "Escolha a aplicação e veja o material, o ambiente, a durabilidade e o ribbon indicados.",
      options: [
        { label: "Caixas e remessa", tagline: "Logística e transporte", text: "Para caixas que passam por manuseio e umidade, a etiqueta em BOPP resiste mais. Em ambiente seco, o Couché é a opção econômica.", facts: [["Material", "BOPP ou Couché"], ["Ambiente", "Manuseio e umidade"], ["Durabilidade", "Média"], ["Ribbon", "Misto ou cera"]], fit: ["Remessa", "Logística", "Distribuição"], product: "etiqueta-bopp" },
        { label: "Código de barras e estoque", tagline: "Controle interno", text: "Em ambiente interno e seco, o papel Couché é a escolha econômica para código de barras e controle de estoque.", facts: [["Material", "Couché"], ["Ambiente", "Interno e seco"], ["Durabilidade", "Baixa a média"], ["Ribbon", "Cera"]], fit: ["Código de barras", "Controle interno", "Varejo", "Promocional"], product: "etiqueta-couche" },
        { label: "Alimentos e bebidas", tagline: "Freezer e refrigeração", text: "O BOPP aguenta freezer, refrigeração e condensação sem descolar nem apagar.", facts: [["Material", "BOPP"], ["Ambiente", "Freezer e condensação"], ["Durabilidade", "Alta"], ["Ribbon", "Resina"]], fit: ["Alimentos", "Bebidas", "Câmaras frias", "Cosméticos"], product: "etiqueta-bopp" },
        { label: "Hospital e farmácia", tagline: "Suor, água e higienização", text: "BOPP branco brilhante, fosco ou autoclave para contato com suor e água; para farmácia em ambiente seco, BOPP fosco ou prata.", facts: [["Material", "BOPP"], ["Ambiente", "Suor e água"], ["Durabilidade", "Média a alta"], ["Ribbon", "Resina ou misto"]], fit: ["Hospitalar", "Farmácia", "Laboratório"], product: "etiqueta-bopp" },
        { label: "Patrimônio e ativo fixo", tagline: "Para durar anos", text: "O poliéster tem durabilidade muito alta, em ambiente interno e externo, ideal para identificar patrimônio e ativos.", facts: [["Material", "Poliéster"], ["Ambiente", "Interno e externo"], ["Durabilidade", "Muito alta"], ["Ribbon", "Resina"]], fit: ["Ativo fixo", "Patrimônio"], product: "etiqueta-poliester" },
        { label: "Indústria e químicos", tagline: "Calor, poeira e líquidos", text: "Poliéster, polipropileno ou polietileno para alta temperatura, poeira e contato com produtos químicos.", facts: [["Material", "Poliéster, PP ou PE"], ["Ambiente", "Calor, poeira e líquidos"], ["Durabilidade", "Muito alta"], ["Ribbon", "Resina de alta resistência"]], fit: ["Indústria", "Produtos químicos", "Laboratório"], product: "etiqueta-poliester" },
      ],
    },
    why: {
      title: "Por que escolher as etiquetas",
      green: "da Camasso",
      items: [
        FABRICA,
        { icon: "medida", title: "Medidas sob demanda", text: "Tamanho, cor e material definidos para o seu projeto." },
        { icon: "tag", title: "Três materiais e muitos subtipos", text: "Couché, BOPP e Poliéster: fosco, brilhante, prata, transparente e autoclave." },
        { icon: "barcode", title: "Rastreabilidade", text: "Código de barras nítido para leitura rápida." },
        { icon: "nitidez", title: "Ribbon certo indicado", text: "Cera, misto ou resina, conforme o material e o ambiente." },
        ENTREGA,
      ],
    },
    faq: [
      { q: "Qual a diferença entre Couché, BOPP e Poliéster?", a: "Couché é papel: econômico, para ambiente interno e seco. BOPP é sintético e resiste a umidade, refrigeração e contato com água. Poliéster tem durabilidade muito alta, para patrimônio, indústria e ambientes externos." },
      { q: "Vocês fazem etiqueta na medida que eu preciso?", a: "Sim. Medidas, cores e materiais são definidos conforme o projeto, com fabricação própria em Barueri (SP)." },
      { q: "Qual ribbon usar?", a: "Couché com ribbon de cera; BOPP com resina ou misto, conforme a aplicação; Poliéster com resina." },
      { q: "Vocês entregam fora de São Paulo?", a: "Sim. Etiquetas e demais insumos são entregues em todo o Brasil." },
    ],
    sustain: true,
  },
  ribbons: {
    intro: {
      title: "Impressão nítida",
      green: "que não apaga antes da hora",
      text: "O ribbon é a fita que transfere a tinta para a etiqueta ou pulseira na impressão por transferência térmica. O tipo certo depende do material e de onde a etiqueta vai ficar: um ribbon errado apaga, borra ou não fixa.",
    },
    uses: [
      { icon: "caixa", title: "Logística e varejo", text: "Etiquetas de papel em alto volume." },
      { icon: "hospital", title: "Hospitais e laboratórios", text: "Pulseiras e etiquetas que passam por higienização." },
      { icon: "industria", title: "Indústria", text: "Calor, abrasão e produtos químicos." },
      { icon: "patrimonio", title: "Patrimônio", text: "Identificação técnica de longa duração." },
    ],
    chooser: {
      title: "Qual ribbon combina",
      green: "com a sua etiqueta?",
      text: "Cada tipo foi feito para um material e um ambiente.",
      options: [
        { label: "Cera", tagline: "Rápido e econômico", text: "Ideal para alto volume com rapidez e economia, com boa definição em etiquetas e pulseiras de papel.", facts: [["Materiais", "Papel couché, velino e transtérmico"], ["Ambiente", "Seco e interno"], ["Resistência", "Baixa"]], fit: ["Logística e armazém", "Varejo e PDV", "Controle de estoque", "Transporte"], product: "ribbon-cera" },
        { label: "Misto", tagline: "Equilíbrio custo e durabilidade", text: "Durabilidade superior à cera com ótimo custo-benefício, para papel e sintéticos como BOPP e polipropileno.", facts: [["Materiais", "Papel, BOPP, PP e PE"], ["Ambiente", "Interno e externo leve"], ["Resistência", "Média"]], fit: ["Logística", "Hospitalar (uso moderado)", "Indústria", "Controle de ativos"], product: "ribbon-misto" },
        { label: "Resina", tagline: "Máxima durabilidade", text: "Impressões que resistem a produtos químicos, calor e abrasão, com máxima aderência em materiais sintéticos.", facts: [["Materiais", "BOPP, poliéster, PP, PVC e nylon"], ["Ambiente", "Agressivo, hospitalar e industrial"], ["Resistência", "Alta"]], fit: ["Hospitalar", "Laboratórios e farmácias", "Indústria", "Identificação patrimonial"], product: "ribbon-resina" },
      ],
    },
    why: {
      title: "Por que escolher os ribbons",
      green: "da Camasso",
      items: [
        { icon: "impressora", title: "Compatível com as impressoras Camasso", text: "E com diversas impressoras térmicas do mercado." },
        { icon: "reposicao", title: "Reposição automática no comodato", text: "O ribbon chega antes de acabar." },
        { icon: "nitidez", title: "Impressão nítida e durável", text: "Leitura do código de barras sem falhas." },
        { icon: "tag", title: "O ribbon certo para cada etiqueta", text: "A nossa equipe indica cera, misto ou resina para a sua aplicação." },
        ENTREGA,
      ],
    },
    faq: [
      { q: "Qual ribbon usar em etiqueta de papel?", a: "Para papel couché em ambiente seco e interno, o ribbon de cera é o mais indicado e econômico." },
      { q: "E em etiqueta BOPP ou poliéster?", a: "Para BOPP, misto ou resina, conforme a aplicação. Para poliéster e ambientes agressivos, resina." },
      { q: "O ribbon serve na minha impressora?", a: "Os ribbons são compatíveis com as impressoras Camasso e com diversas impressoras térmicas. As medidas variam conforme a impressora: fale com a nossa equipe." },
      { q: "Vocês entregam fora de São Paulo?", a: "Sim. Ribbons e demais insumos são entregues em todo o Brasil." },
    ],
    sustain: true,
  },
  unitarizacao: {
    intro: {
      title: "Cada dose embalada,",
      green: "identificada até o leito",
      text: "Embalagens para dispensação unitária de medicamentos na farmácia hospitalar: cada dose embalada, identificada e rastreável, compatível com as principais máquinas unitarizadoras do mercado.",
    },
    uses: [
      { icon: "dose", title: "Dispensação por dose unitária", text: "A dose certa para cada paciente." },
      { icon: "cores", title: "Tarjas coloridas", text: "Identificação rápida do medicamento." },
      { icon: "rastreio", title: "Rastreabilidade", text: "Dados variáveis e código de barras na embalagem." },
      { icon: "maquina", title: "Compatível com as máquinas", text: "Opuspac, SisnacMed e Mea Modul." },
    ],
    chooser: {
      title: "Qual embalagem serve",
      green: "na sua máquina?",
      text: "Escolha pela unitarizadora da sua farmácia.",
      options: [
        { label: "Opuspac", tagline: "Embalagem em BOPP", text: "Embalagem em BOPP para unitarização de medicamentos, com sistema abre-fácil e tarjas coloridas.", facts: [["Material", "BOPP"], ["Abertura", "Abre-fácil"]], fit: ["Hospitais", "Farmácias hospitalares", "Centros de distribuição"], product: "embalagem-unitarizacao" },
        { label: "SisnacMed", tagline: "Alta resistência", text: "Embalagem em PEBD com serrilhas laterais para abertura prática, alta resistência e selagem segura.", facts: [["Material", "PEBD"], ["Abertura", "Serrilhas laterais"]], fit: ["Hospitais", "Farmácias hospitalares", "Centros de distribuição"], product: "compatibilidade-sisnacmed" },
        { label: "Mea Modul", tagline: "Selagem direta no equipamento", text: "Embalagem em PET/PE fotossensível para as máquinas Mea Modul MU2000 e MU3000, com abre-fácil e tarjas coloridas.", facts: [["Material", "PET/PE"], ["Abertura", "Abre-fácil"]], fit: ["Hospitais", "Farmácias hospitalares", "Centros de distribuição"], product: "compatibilidade-mea-modul" },
      ],
    },
    why: {
      title: "Por que escolher a unitarização",
      green: "da Camasso",
      items: [
        { icon: "maquina", title: "Compatível com as principais máquinas", text: "Opuspac, SisnacMed e Mea Modul." },
        { icon: "cores", title: "Tarjas coloridas", text: "Identificação rápida do medicamento na farmácia e na enfermagem." },
        { icon: "rastreio", title: "Rastreabilidade do medicamento", text: "Da farmácia ao leito, com dados variáveis." },
        { icon: "nitidez", title: "Impressão durável", text: "Informação legível do começo ao fim." },
        { icon: "impressora", title: "Ribbon Near Edge", text: "Ribbon indicado para unitarizadoras." },
        FABRICA,
      ],
    },
    faq: [
      { q: "A embalagem é compatível com a minha máquina?", a: "Temos embalagens compatíveis com Opuspac, SisnacMed e Mea Modul (MU2000 e MU3000). Conte qual é a sua unitarizadora e indicamos a embalagem certa." },
      { q: "Posso personalizar as tarjas?", a: "Sim. Tarjas coloridas e personalização podem ser definidas sob demanda." },
      { q: "Vocês fornecem o ribbon para a unitarizadora?", a: "Sim, o ribbon Near Edge, indicado para unitarizadoras." },
      { q: "Vocês entregam fora de São Paulo?", a: "Sim. Insumos são entregues em todo o Brasil." },
    ],
    sustain: true,
  },
};
