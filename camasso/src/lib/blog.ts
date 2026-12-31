/**
 * Blog da Camasso: artigos sobre os produtos. Regra: só dados dos catálogos (medidas, materiais, durabilidade),
 * nunca valores inventados. Equipamentos não são fabricados pela Camasso (só os insumos).
 * Imagens: fotos dos próprios produtos (public/img/p) ou dos segmentos.
 */
import { GUIAS } from "./blogGuias";
import { EXTRA } from "./blogExtra";
import { BLOG_SEO } from "./seo";
import { altOf } from "./imageAlt";

export type BlogSection = { h: string; p?: string[]; list?: string[]; table?: { head: string[]; rows: string[][] }; img?: { src: string; alt: string } };
export type BlogPost = {
  slug: string;
  title: string;
  cat: BlogCat;
  image: string;
  excerpt: string;
  date: string; // AAAA-MM-DD
  min: number;
  body: BlogSection[];
  links: { label: string; href: string }[];
  /** Título e descrição do Google (o h1 continua sendo `title`) */
  seoTitle?: string;
  seoDesc?: string;
  /** Descrição da foto principal */
  alt?: string;
  faq?: { q: string; a: string }[];
  /** Fontes externas (obrigatório em assunto de saúde) */
  fontes?: { label: string; href: string }[];
};
export const BLOG_CATS = ["Pulseiras", "Etiquetas", "Ribbons", "Unitarização", "Impressoras", "Autoatendimento", "Outsourcing"] as const;
export type BlogCat = (typeof BLOG_CATS)[number];

const IP = "/img/p";
const PUL = "/insumos/pulseiras";
const ETQ = "/insumos/etiquetas";
const RIB = "/insumos/ribbons";
const UNI = "/insumos/unitarizacao";
const IMP = "/equipamentos/impressoras-termicas";

const RAW: Omit<BlogPost, "date">[] = [
  {
    slug: "pulseiras-autismo-e-doencas-ocultas",
    title: "Pulseiras de autismo e de doenças ocultas: identificação que acolhe",
    cat: "Pulseiras",
    image: `${IP}/pulseira-folha-doencas-ocultas-1.webp`,
    excerpt: "O quebra-cabeça colorido e o girassol avisam a equipe, sem palavras, que aquela pessoa pode precisar de mais atenção. Veja como usar as pulseiras em folha com essas estampas.",
    min: 5,
    body: [
      { h: "Nem toda necessidade é visível", p: ["Uma pessoa com autismo ou com uma deficiência oculta pode precisar de mais tempo, de um ambiente mais calmo ou de uma explicação mais clara, mas nada disso aparece à primeira vista. Uma pulseira com um símbolo conhecido avisa a equipe, sem que a pessoa precise se explicar a cada atendimento."] },
      { h: "O quebra-cabeça colorido: autismo", p: ["A fita quebra-cabeça é o símbolo mundial da conscientização sobre o transtorno do espectro autista (TEA). A Lei 13.977/2020 (Lei Romeo Mion), que criou a Carteira de Identificação da Pessoa com TEA (Ciptea), prevê que estabelecimentos públicos e privados podem usar a fita quebra-cabeça para sinalizar a prioridade de atendimento das pessoas com autismo.", "A Pulseira em Folha Autismo leva essa estampa em toda a pulseira, do lacre até a ponta."] },
      { h: "O girassol: deficiências ocultas", p: ["Os girassóis sobre fundo verde identificam pessoas com deficiências ocultas, aquelas que não são aparentes. A Lei 14.624/2023 incluiu no Estatuto da Pessoa com Deficiência o cordão de fita com desenhos de girassóis como símbolo nacional de identificação dessas pessoas. O uso é opcional, não condiciona nenhum direito e não dispensa documento quando ele for pedido.", "A Pulseira em Folha Doenças Ocultas reproduz essa estampa de girassóis."] },
      { h: "A mesma base da pulseira em folha", list: ["Medida de 18 x 240 mm, em material similar a Tyvek.", "Fechamento com adesivo inviolável.", "Impressão em lote diretamente da folha, por transferência térmica.", "Uso de 1 dia: ideal para consultas, exames, pronto atendimento e visitas.",] },
      { h: "Onde elas fazem diferença", p: ["Na recepção de hospitais e clínicas e no pronto atendimento e na triagem, onde a equipe reconhece de longe quem precisa de mais atenção e adapta o atendimento; e no controle de acesso e de visitantes, junto com as outras pulseiras de classificação."] },
      { h: "Um complemento, não uma obrigação", p: ["A pulseira é um recurso de acolhimento: quem decide usar é a pessoa ou o seu responsável. Ela não substitui documentos como a Ciptea nem o laudo, quando exigidos."] },
    ],
    links: [{ label: "Pulseira em Folha Autismo", href: `${PUL}/pulseira-folha-autismo/` }, { label: "Pulseira em Folha Doenças Ocultas", href: `${PUL}/pulseira-folha-doencas-ocultas/` }, { label: "Pulseira em folha", href: `${PUL}/pulseira-em-folhas/` }],
  },
  // ============================== PULSEIRAS ==============================
  {
    slug: "como-escolher-a-pulseira-de-identificacao-do-paciente",
    title: "Como escolher a pulseira de identificação do paciente",
    cat: "Pulseiras",
    image: `${IP}/pulseira-premium-adulto-3.webp`,
    excerpt: "Tempo de internação, perfil do paciente e tipo de impressora: os três pontos que definem a pulseira certa para cada setor do hospital.",
    min: 5,
    body: [
      { h: "Comece pelo tempo de uso", p: ["A primeira pergunta é quanto tempo a pulseira precisa durar no pulso. Uma internação longa pede um material resistente a água, álcool e suor por vários dias. Um atendimento rápido no pronto-socorro pede uma pulseira econômica, que dura o tempo da passagem do paciente."], list: ["Internação: Pulseira Premium, em BOPP de alta resistência, com duração mínima de 10 dias.", "Conforto em internações de média e longa duração: Pulseira Soft, macia e flexível, com duração mínima de 5 dias.", "Pronto atendimento: Pulseira DIA, 100% papel, para 1 dia."] },
      { h: "Depois, o perfil do paciente", p: ["Adultos, crianças e recém-nascidos têm pulsos de tamanhos muito diferentes. Uma pulseira grande demais escorrega; uma pequena demais aperta. Por isso a linha Premium tem versões para adulto (24 x 270 mm), infantil (20 x 210 mm) e neonatal (26 x 204 mm), todas em BOPP e com fechamento inviolável."] },
      { h: "Por fim, a impressora", p: ["A pulseira é impressa na hora, com nome, prontuário, data de nascimento, código de barras e QR Code. Premium, Soft e Classificação em Rolo são de térmica direta e saem sem ribbon; DIA, Cartucho e Folha são de transferência térmica e precisam de ribbon. Confirme qual tecnologia a sua impressora usa antes de comprar."] },
      { h: "Na dúvida, teste no seu setor", p: ["Cada operação tem a sua rotina. A nossa equipe ajuda a montar a combinação de pulseira e impressora para cada setor, da recepção à UTI."] },
    ],
    links: [{ label: "Ver todas as pulseiras", href: `${PUL}/` }, { label: "Impressora de pulseiras GS-2208D", href: `${IMP}/impressora-de-pulseira-gs2208d/` }],
  },
  {
    slug: "pulseira-premium-por-que-dura-10-dias",
    title: "Pulseira Premium: por que ela dura no mínimo 10 dias",
    cat: "Pulseiras",
    image: `${IP}/pulseira-premium-adulto-1.webp`,
    excerpt: "O BOPP de alta resistência explica por que a Premium aguenta água, álcool, suor e a rotina de uma internação.",
    min: 4,
    body: [
      { h: "O material faz a diferença", p: ["A Pulseira Premium é fabricada pela Camasso em BOPP, um polímero sintético de alta resistência. Ela resiste a água, álcool, suor e produtos de higiene hospitalar e não rasga com facilidade, mesmo depois de dias de uso."] },
      { h: "Medidas pensadas para o adulto", p: ["São 24 x 270 mm, com área de impressão de 24 x 110 mm logo depois do lacre. É espaço para nome, prontuário, código de barras e QR Code, sem que os dados passem da metade da pulseira."] },
      { h: "Leve e confortável", p: ["Mesmo resistente, a Premium é leve, ajustável e confortável em uso prolongado. Ela identifica o paciente assim que ele chega e ajuda a evitar trocas de prontuário ou medicação."] },
      { h: "Impressão sem ribbon", p: ["A Premium é impressa por térmica direta, sem ribbon. A impressão é feita na própria recepção, na hora da admissão."] },
    ],
    links: [{ label: "Pulseira Premium", href: `${PUL}/pulseira-premium-adulto/` }],
  },
  {
    slug: "pulseira-neonatal-identificacao-do-recem-nascido",
    title: "Pulseira neonatal: o que muda na identificação do recém-nascido",
    cat: "Pulseiras",
    image: `${IP}/pulseira-premium-neonatal-1.webp`,
    excerpt: "Pele sensível, pulso pequeno e nenhuma margem para erro. Veja como a Pulseira Premium Neonatal foi desenhada para a maternidade.",
    min: 4,
    body: [
      { h: "Um formato próprio", p: ["A Pulseira Premium Neonatal mede 26 x 204 mm e tem formato próprio: uma parte quadrada, onde vão os dados, e um corpo estreito e ajustável, em tamanho reduzido para o bebê."] },
      { h: "Os dados vão só na parte quadrada", p: ["A área de impressão é de 40 mm, na parte mais larga. Ali vão o nome, o número de prontuário, o código de barras e o QR Code. O corpo da pulseira fica livre."] },
      { h: "Conforto para a pele do bebê", p: ["O material é suave, pensado para a pele sensível do bebê, e o formato ergonômico evita apertos e irritações. Resiste a água, suor e produtos de higiene hospitalar por no mínimo 10 dias, com fechamento inviolável de uso único."] },
      { h: "Onde é usada", p: ["Hospitais e maternidades, clínicas de pediatria e neonatologia, UTIs neonatais e centros de parto humanizado."] },
      { h: "Três modelos", p: ["A Neonatal tem 3 opções: branco, ursinho rosa e ursinho azul."] },
    ],
    links: [{ label: "Pulseira Premium Neonatal", href: `${PUL}/pulseira-premium-neonatal/` }],
  },
  {
    slug: "identificacao-de-criancas-pulseira-infantil",
    title: "Identificação de crianças: por que usar uma pulseira própria",
    cat: "Pulseiras",
    image: `${IP}/pulseira-premium-infantil-1.webp`,
    excerpt: "Uma pulseira de adulto num pulso de criança escorrega ou incomoda. A Premium Infantil resolve com medida própria e o mesmo material resistente.",
    min: 3,
    body: [
      { h: "A medida certa", p: ["A Pulseira Premium Infantil mede 20 x 210 mm, com área de impressão de 20 x 150 mm e tamanho ajustável. O material é macio, flexível e seguro para a pele delicada das crianças."] },
      { h: "Mesma resistência da Premium", p: ["É feita em BOPP, como a versão adulta: resiste a água, álcool, suor e produtos de higiene hospitalar por no mínimo 10 dias, com fechamento inviolável."] },
      { h: "Onde ela é usada", p: ["Hospitais e clínicas pediátricas, unidades de pronto atendimento (UPAs), clínicas de exames laboratoriais e ambulatórios de empresas com atendimento infantil."] },
    ],
    links: [{ label: "Pulseira Premium Infantil", href: `${PUL}/pulseira-premium-infantil/` }],
  },
  {
    slug: "pulseiras-de-classificacao-de-risco-cores-na-triagem",
    title: "Pulseiras de classificação de risco: como as cores organizam a triagem",
    cat: "Pulseiras",
    image: `${IP}/pulseira-classificacao-em-rolo-1.webp`,
    excerpt: "Na emergência, a cor no pulso diz à equipe quem precisa de atendimento primeiro. Veja como escolher a pulseira de classificação.",
    min: 4,
    body: [
      { h: "A cor fala antes do nome", p: ["Na classificação de risco, cada cor indica uma prioridade de atendimento. Com a cor no pulso, qualquer pessoa da equipe sabe a prioridade do paciente só de olhar, sem consultar o sistema."] },
      { h: "As cores do protocolo de Manchester", p: ["É o protocolo mais conhecido de classificação de risco. São cinco cores, cada uma com um tempo de referência para o atendimento médico:"], table: { head: ["Cor", "Prioridade", "Tempo de referência"], rows: [["Vermelha", "Emergência", "Imediato"], ["Laranja", "Muito urgente", "10 minutos"], ["Amarela", "Urgente", "60 minutos"], ["Verde", "Pouco urgente", "120 minutos"], ["Azul", "Não urgente", "240 minutos"]] } },
      { h: "Quem classifica", p: ["A classificação é feita por um profissional de saúde treinado, a partir da queixa e dos sinais do paciente. Não é a ordem de chegada que decide. Se o quadro piora na espera, o paciente é avaliado de novo e a pulseira pode mudar de cor."] },
      { h: "Classificação em rolo", img: { src: `${IP}/pulseira-classificacao-em-rolo-7.webp`, alt: "Rolos de pulseira de classificação nas cores vermelha, amarela, verde, azul, laranja e roxa" }, p: ["A Pulseira de Classificação em Rolo mede 15 x 270 mm, é feita em BOPP, impressa por térmica direta e dura no mínimo 10 dias. São mais de 20 cores, o suficiente para o protocolo do hospital e para usos fora dele."] },
      { h: "Além da emergência", p: ["As mesmas cores servem para eventos, festivais, parques, piscinas e controle de visitantes na indústria: cada cor libera uma área ou um tipo de acesso."] },
    ],
    faq: [
      { q: "Pulseira de classificação substitui a de identificação?", a: "Não. A de classificação mostra a prioridade. O nome do paciente vai na pulseira de identificação, que costuma ser branca." },
      { q: "Rolo ou folha para a triagem?", a: "O rolo é impresso um a um e dura no mínimo 10 dias. A folha tem 29 cores, sai em lote e é para um dia de uso." },
    ],
    links: [{ label: "Pulseira de Classificação em Rolo", href: `${PUL}/pulseira-classificacao-em-rolo/` }, { label: "Pulseira em folha", href: `${PUL}/pulseira-em-folhas/` }],
    fontes: [{ label: "Secretaria da Saúde de SP: Classificação de Risco", href: "https://homocdr.saude.sp.gov.br/wp-content/uploads/2022/08/CLASSIFICACAO-DE-RISCO-12.8.22.pdf" }],
  },
  {
    slug: "pulseira-soft-conforto-na-internacao",
    title: "Pulseira Soft: conforto em internações de média e longa duração",
    cat: "Pulseiras",
    image: `${IP}/pulseira-soft-1.webp`,
    excerpt: "Macia, leve e flexível: a Pulseira Soft foi feita para o bem-estar do paciente adulto que fica internado por mais tempo.",
    min: 3,
    body: [
      { h: "Pensada para o bem-estar", p: ["A Pulseira Soft tem superfície macia e leve, que não causa irritação na pele. É produzida em material macio e flexível, resistente a água, suor e produtos de higiene hospitalar, e dura no mínimo 5 dias."] },
      { h: "Mesma área de impressão", p: ["Mede 24 x 270 mm, com área de impressão de 24 x 110 mm, e é impressa por térmica direta. Leva nome, prontuário, código de barras ou QR Code, depois do lacre e até a metade da pulseira, com fechamento inviolável."] },
      { h: "Também fora do hospital", p: ["A Soft também atende eventos, festivais e shows, parques, piscinas e controle de acesso, além do controle de visitantes na indústria."] },
    ],
    links: [{ label: "Pulseira Soft", href: `${PUL}/pulseira-soft/` }],
  },
  {
    slug: "pulseira-em-folha-eventos-parques-e-piscinas",
    title: "Pulseira em folha: identificação rápida para eventos, parques e piscinas",
    cat: "Pulseiras",
    image: `${IP}/pulseira-em-folhas-1.webp`,
    excerpt: "Muita gente entrando ao mesmo tempo e uma pulseira por pessoa. A pulseira em folha foi feita para isso.",
    min: 3,
    body: [
      { h: "Para alto volume e uso de um dia", p: ["A Pulseira de Classificação em Folha mede 18 x 240 mm, é feita em material similar a Tyvek e dura 1 dia. É a escolha para eventos, festas, parques, piscinas e controle de acesso."] },
      { h: "29 cores", p: ["O catálogo traz 29 cores, o que permite separar dias, áreas, setores ou tipos de ingresso só pela cor."] },
      { h: "Impressão por transferência térmica", p: ["Quando é preciso imprimir dados ou um código na pulseira, a impressão é por transferência térmica, com ribbon."] },
    ],
    links: [{ label: "Pulseira em folha", href: `${PUL}/pulseira-em-folhas/` }],
  },
  {
    slug: "pulseira-dia-no-pronto-atendimento",
    title: "Pulseira DIA: identificação econômica no pronto atendimento",
    cat: "Pulseiras",
    image: `${IP}/pulseira-pronto-atendimento-1.webp`,
    excerpt: "No pronto atendimento o paciente passa algumas horas. A Pulseira DIA, em papel, identifica com segurança pelo tempo necessário.",
    min: 3,
    body: [
      { h: "Feita para um dia", p: ["A Pulseira DIA é 100% papel, mede 24 x 270 mm e dura 1 dia. Identifica o paciente assim que ele chega e organiza o fluxo de entrada em UPAs, setores de emergência e clínicas de pronto-socorro."] },
      { h: "Sete cores", p: ["Está disponível em 7 cores: branco, verde, azul, amarelo, laranja, vermelho e roxo. As cores também podem ser usadas para a classificação de risco."] },
      { h: "Impressão com ribbon", p: ["A impressão é por transferência térmica. A área de impressão é de 24 x 110 mm."] },
    ],
    links: [{ label: "Pulseira DIA", href: `${PUL}/pulseira-pronto-atendimento/` }],
  },
  {
    slug: "pulseira-em-cartucho-troca-rapida",
    title: "Pulseira em cartucho: troca rápida na impressora",
    cat: "Pulseiras",
    image: `${IP}/pulseira-cartucho-1.webp`,
    excerpt: "O cartucho encaixa pronto na impressora. Veja quando esse formato faz sentido para hospitais com alto volume de pacientes.",
    min: 3,
    body: [
      { h: "Encaixa e imprime", p: ["Na pulseira em cartucho, as pulseiras já vêm em um cartucho que encaixa direto na impressora, o que deixa a troca rápida. São indicadas para hospitais, clínicas e laboratórios com alto volume de pacientes."] },
      { h: "Compatibilidade", p: ["Os cartuchos da Camasso são compatíveis exclusivamente com os equipamentos ZD510 e HC100, nos tamanhos adulto, infantil e neonatal. A versão adulta mede 25 x 279 mm. A impressão é por transferência térmica."] },
      { h: "Durabilidade de internação", p: ["Em BOPP flexível, que se adapta ao pulso e não irrita a pele, resiste a água, álcool e ao manuseio durante a internação, com duração mínima de 10 dias, fechamento com adesivo inviolável e 7 cores."] },
    ],
    links: [{ label: "Pulseira em cartucho", href: `${PUL}/pulseira-cartucho/` }],
  },

  // ============================== ETIQUETAS ==============================
  {
    slug: "bopp-couche-ou-poliester-qual-etiqueta-escolher",
    title: "BOPP, couché ou poliéster: qual material de etiqueta escolher",
    cat: "Etiquetas",
    image: `${IP}/etiqueta-bopp-1.webp`,
    excerpt: "O material define quanto a etiqueta dura e onde ela pode ser usada. Um guia rápido para não errar na compra.",
    min: 5,
    body: [
      { h: "Couché: o econômico para ambiente seco", p: ["O papel couché é a opção econômica para código de barras, controle interno, logística e uso promocional, em ambientes internos e secos. A durabilidade é baixa a média e a impressão é feita com ribbon de cera."] },
      { h: "BOPP: para frio, umidade e líquidos", p: ["O BOPP resiste a freezer, refrigeração, condensação e contato com água. É usado em alimentos, bebidas, cosméticos, farmácia, hospital, laboratório e remessa, com ribbon de resina ou misto."] },
      { h: "Poliéster: para durar muito", p: ["O poliéster tem durabilidade muito alta, em ambiente interno e externo. É o material de etiquetas de patrimônio, ativo fixo, indústria e produtos químicos, sempre com ribbon de resina."] },
      { h: "Resumo", list: ["Ambiente seco e uso curto: couché.", "Frio, umidade ou contato com líquidos: BOPP.", "Anos de uso, calor, poeira ou químicos: poliéster."] },
    ],
    links: [{ label: "Ver todas as etiquetas", href: `${ETQ}/` }],
  },
  {
    slug: "termica-direta-ou-transferencia-termica",
    title: "Térmica direta ou transferência térmica: qual a diferença",
    cat: "Etiquetas",
    image: `${IP}/impressora-de-etiqueta-ga2408t-3.webp`,
    excerpt: "Uma imprime sem ribbon, a outra precisa dele. Entenda quando cada tecnologia faz sentido.",
    min: 4,
    body: [
      { h: "Térmica direta", p: ["Na térmica direta, a cabeça da impressora aquece o próprio material, que escurece onde recebe calor. Não usa ribbon. Não usa ribbon, e é a tecnologia de pulseiras como a Premium e a Soft."] },
      { h: "Transferência térmica", p: ["Na transferência térmica, o calor transfere a tinta de um ribbon para a etiqueta. Com o ribbon certo (cera, misto ou resina), a impressão resiste ao ambiente de cada aplicação."] },
      { h: "Como decidir", list: ["Pulseiras Premium, Soft e Classificação em Rolo: térmica direta.", "Etiquetas que precisam resistir a umidade, calor, abrasão ou químicos: transferência térmica, com o ribbon certo.", "A impressora de etiquetas GA-2408T faz as duas."] },
    ],
    links: [{ label: "Impressora de etiquetas GA-2408T", href: `${IMP}/impressora-de-etiqueta-ga2408t/` }, { label: "Ribbons", href: `${RIB}/` }],
  },
  {
    slug: "etiquetas-para-refrigeracao-e-umidade",
    title: "Etiquetas para câmara fria e umidade: por que o BOPP",
    cat: "Etiquetas",
    image: `${IP}/etiqueta-bopp-2.webp`,
    excerpt: "Câmara fria, condensação e contato com água pedem um material próprio. Veja por que o BOPP é o indicado.",
    min: 3,
    body: [
      { h: "Frio e condensação", p: ["Quando um produto sai do frio, a umidade condensa na embalagem. O papel couché é indicado para ambientes internos e secos, por isso não é a escolha para câmara fria."] },
      { h: "A solução em BOPP", p: ["A etiqueta em BOPP resiste a freezer, refrigeração, condensação e contato com água. Para alimentos e bebidas, o catálogo indica subtipos como fosco acrílico 22g, fosco borracha, branco brilhante e transparente, com ribbon de resina."] },
      { h: "Também no hospital", p: ["No hospital, a versão branco brilhante, fosco acrílico 30g ou autoclave aguenta contato com suor e água, também com ribbon de resina."] },
    ],
    links: [{ label: "Etiqueta BOPP", href: `${ETQ}/etiqueta-bopp/` }],
  },
  {
    slug: "etiquetas-de-patrimonio-por-que-poliester",
    title: "Etiquetas de patrimônio: por que usar poliéster",
    cat: "Etiquetas",
    image: `${IP}/etiqueta-poliester-1.webp`,
    excerpt: "Uma etiqueta de patrimônio precisa durar tanto quanto o bem. O poliéster é o material indicado para isso.",
    min: 3,
    body: [
      { h: "Durabilidade muito alta", p: ["A etiqueta em poliéster tem durabilidade muito alta, em ambiente interno e externo. Resiste a alta temperatura, poeira e contato com líquidos."] },
      { h: "Subtipos para cada bem", p: ["Para ativo fixo e patrimônio, o catálogo indica cromo fosco e branco brilhante. Para a indústria, polipropileno e poliéster. Para produtos químicos, polietileno."] },
      { h: "Ribbon de resina", p: ["A impressão é sempre com ribbon de resina, que garante que código e número de patrimônio continuem legíveis por anos."] },
    ],
    links: [{ label: "Etiqueta de poliéster", href: `${ETQ}/etiqueta-poliester/` }, { label: "Ribbon de resina", href: `${RIB}/ribbon-resina/` }],
  },
  {
    slug: "etiquetas-para-logistica-e-codigo-de-barras",
    title: "Etiquetas para logística e código de barras",
    cat: "Etiquetas",
    image: `${IP}/etiqueta-couche-1.webp`,
    excerpt: "Couché ou BOPP: como escolher a etiqueta para código de barras, controle interno e logística.",
    min: 3,
    body: [
      { h: "Couché para ambiente seco", p: ["Em ambientes internos e secos, a etiqueta em couché é a opção econômica para código de barras, controle interno e logística. Para logística, o catálogo indica os subtipos monolúcido e removível, com ribbon de cera."] },
      
      { h: "Quando trocar para BOPP", p: ["Se a etiqueta vai para câmara fria, área externa ou tem contato com líquidos, o BOPP é a escolha mais segura."] },
    ],
    links: [{ label: "Etiqueta couché", href: `${ETQ}/etiqueta-couche/` }, { label: "Ribbon de cera", href: `${RIB}/ribbon-cera/` }],
  },

  // ============================== RIBBONS ==============================
  {
    slug: "ribbon-de-cera-misto-ou-resina",
    title: "Ribbon de cera, misto ou resina: qual usar",
    cat: "Ribbons",
    image: `${IP}/ribbon-resina-1.webp`,
    excerpt: "Cada ribbon combina com um material de etiqueta e com uma exigência de durabilidade. Veja como acertar a combinação.",
    min: 4,
    body: [
      { h: "Cera", p: ["O ribbon de cera é ideal para alto volume com rapidez e economia, com boa definição em etiquetas e pulseiras de papel. É o ribbon de logística, varejo e controle de estoque."] },
      { h: "Misto (cera e resina)", p: ["O ribbon misto combina qualidade de impressão e resistência: tem durabilidade superior à cera, com excelente custo-benefício, e funciona em papel e em sintéticos como BOPP e polipropileno."] },
      { h: "Resina", p: ["O ribbon de resina oferece máxima durabilidade, com resistência química, térmica e à abrasão. É indicado para etiquetas e pulseiras em BOPP, poliéster e outros sintéticos, em ambientes críticos e hospitalares."] },
    ],
    links: [{ label: "Ver todos os ribbons", href: `${RIB}/` }],
  },
  {
    slug: "quando-o-ribbon-de-resina-e-indispensavel",
    title: "Quando o ribbon de resina é indispensável",
    cat: "Ribbons",
    image: `${IP}/ribbon-resina-2.webp`,
    excerpt: "Produtos químicos, calor e abrasão exigem uma impressão de longa duração. É para isso que existe o ribbon de resina.",
    min: 3,
    body: [
      { h: "Ambientes agressivos", p: ["Laboratórios, farmácias, indústria e hospitais expõem a etiqueta a produtos químicos, calor e abrasão. São ambientes agressivos para a impressão."] },
      { h: "O que a resina garante", p: ["O ribbon de resina tem alta resistência química, térmica e à abrasão, impressão de longa duração e excelente fixação em materiais sintéticos, como BOPP, poliéster e PVC."] },
      { h: "Combine com o material certo", p: ["A resina rende o máximo em etiquetas sintéticas. Para etiqueta couché em ambiente seco, o catálogo indica o ribbon de cera."] },
    ],
    links: [{ label: "Ribbon de resina", href: `${RIB}/ribbon-resina/` }],
  },
  {
    slug: "como-combinar-etiqueta-e-ribbon",
    title: "Como combinar etiqueta e ribbon sem perder impressão",
    cat: "Ribbons",
    image: `${IP}/ribbon-misto-1.webp`,
    excerpt: "Cada material de etiqueta pede um ribbon. Use este resumo do catálogo para acertar a combinação.",
    min: 3,
    body: [
      { h: "A regra básica", list: ["Etiqueta couché: ribbon de cera.", "Etiqueta BOPP: ribbon misto ou de resina, conforme a aplicação.", "Etiqueta de poliéster: ribbon de resina."] },
      { h: "Quando subir de ribbon", p: ["Se a etiqueta vai enfrentar umidade, frio, calor ou atrito, prefira um ribbon mais resistente: o misto tem durabilidade superior à cera, e a resina oferece a máxima resistência."] },
      { h: "Peça uma indicação", p: ["Conte à nossa equipe o material, o ambiente e a impressora. A Camasso fornece etiqueta e ribbon que funcionam juntos."] },
    ],
    links: [{ label: "Ribbons", href: `${RIB}/` }, { label: "Etiquetas", href: `${ETQ}/` }],
  },

  // ============================== UNITARIZAÇÃO ==============================
  {
    slug: "o-que-e-unitarizacao-de-medicamentos",
    title: "O que é unitarização de medicamentos",
    cat: "Unitarização",
    image: `${IP}/embalagem-unitarizacao-1.webp`,
    excerpt: "Cada dose em sua própria embalagem, com identificação própria. Entenda como a unitarização apoia a segurança do paciente.",
    min: 4,
    body: [
      { h: "Uma dose, uma embalagem", p: ["Na unitarização, a farmácia hospitalar separa cada dose do medicamento em uma embalagem individual, com dados variáveis impressos. Cada dose passa a ter identificação própria."] },
      { h: "Menos erro na administração", p: ["Com a dose identificada e as tarjas coloridas, a equipe reconhece o medicamento de imediato e confere os dados antes do uso."] },
      { h: "A embalagem da Camasso", p: ["A Embalagem de Unitarização da Camasso é feita em BOPP de 30 micras, com frente cristal de 95% de transparência, sistema abre-fácil, tarjas coloridas e selagem lateral segura, que preserva a integridade do medicamento até o uso. A impressão dos dados variáveis é por transferência térmica."] },
    ],
    links: [{ label: "Embalagem de unitarização", href: `${UNI}/embalagem-unitarizacao/` }],
  },
  {
    slug: "como-escolher-a-medida-da-embalagem-de-unitarizacao",
    title: "Como escolher a medida da embalagem de unitarização",
    cat: "Unitarização",
    image: `${IP}/embalagem-unitarizacao-2.webp`,
    excerpt: "Do comprimido em blíster ao kit com frasco e ampola: cada medida tem o seu uso.",
    min: 3,
    body: [
      { h: "As medidas do catálogo", list: ["60 x 60 mm: comprimido em blíster.", "60 x 100 mm: ampolas de até 3 ml.", "70 x 130 mm: ampolas e frascos de até 10 ml.", "90 x 150 mm: frasco e ampola.", "90 x 180 mm: kit de vários produtos."] },
      { h: "Rendimento por bobina", p: ["O rendimento varia com a medida: a de 60 x 60 mm sai em rolos de 10.000 e 15.000 unidades, a de 60 x 100 mm em rolos de 5.000 e 10.000, e as de 90 x 150 mm e 90 x 180 mm em rolos de 5.000 unidades."] },
      { h: "Na dúvida", p: ["Envie à nossa equipe os itens que serão unitarizados e o equipamento usado. Indicamos a medida certa para cada um."] },
    ],
    links: [{ label: "Embalagem de unitarização", href: `${UNI}/embalagem-unitarizacao/` }],
  },
  {
    slug: "embalagens-compativeis-opuspac-sisnacmed-mea-modul",
    title: "Embalagens compatíveis com Opuspac, SisnacMed e Mea Modul",
    cat: "Unitarização",
    image: `${IP}/compatibilidade-sisnacmed-1.webp`,
    excerpt: "Cada equipamento de unitarização pede um filme diferente. Veja qual embalagem da Camasso usar em cada um.",
    min: 3,
    body: [
      { h: "Opuspac", p: ["A Embalagem de Unitarização em BOPP de 30 micras é compatível com os equipamentos Opuspac Opus 30G, Opus 30X, Opus 30E e AIVAK Pro."] },
      { h: "SisnacMed", p: ["Para os equipamentos SisnacMed, a Camasso fornece embalagem em PEBD de 130 micras, com serrilhas laterais e alta resistência."] },
      { h: "Mea Modul", p: ["Para os equipamentos Mea Modul MU2000 e MU3000, a embalagem é em PET/PE fotossensível, com selagem direta no equipamento."] },
    ],
    links: [{ label: "Compatibilidade SisnacMed", href: `${UNI}/compatibilidade-sisnacmed/` }, { label: "Compatibilidade Mea Modul", href: `${UNI}/compatibilidade-mea-modul/` }],
  },

  // ============================== IMPRESSORAS ==============================
  {
    slug: "impressora-de-pulseiras-o-que-considerar-no-hospital",
    title: "Impressora de pulseiras: o que considerar no hospital",
    cat: "Impressoras",
    image: `${IP}/impressora-de-pulseira-gs2208d-1.webp`,
    excerpt: "Tamanho, tecnologia de impressão e conectividade: o que avaliar antes de colocar uma impressora de pulseiras na recepção.",
    min: 4,
    body: [
      { h: "Compacta para a recepção", p: ["A GS-2208D é uma impressora térmica desktop de 2 polegadas, compacta e fácil de operar e configurar. Atende hospitais e clínicas, laboratórios, pronto atendimento e também eventos, hotelaria e parques."] },
      { h: "Térmica direta", p: ["Imprime por térmica direta, sem ribbon, e aceita mídias de 18 a 65 mm de largura. Tem emulações TSPL, EPL, ZPL, ZPL II e DPL e conexão USB e Ethernet, com Bluetooth e Wi-Fi opcionais."] },
      { h: "Códigos de barras e QR Code", p: ["Imprime códigos 1D e 2D, como QR Code, Data Matrix e PDF417, para que a pulseira seja lida pelos leitores e sistemas do hospital."] },
      { h: "No outsourcing", p: ["No estado de São Paulo, a impressora pode vir em comodato, com manutenção e as pulseiras no mesmo contrato."] },
    ],
    links: [{ label: "Impressora de pulseiras GS-2208D", href: `${IMP}/impressora-de-pulseira-gs2208d/` }],
  },
  {
    slug: "impressora-de-etiquetas-com-ou-sem-cutter",
    title: "Impressora de etiquetas com ou sem cutter",
    cat: "Impressoras",
    image: `${IP}/impressora-de-etiqueta-ga2408t-cutter-1.webp`,
    excerpt: "O cutter corta a etiqueta automaticamente. Veja quando ele vale a pena.",
    min: 3,
    body: [
      { h: "O que é o cutter", p: ["O cutter é um cortador guilhotina na frente da impressora. Depois de imprimir, ele corta a etiqueta automaticamente, sem que o operador precise destacar com a mão."] },
      { h: "Quando vale a pena", list: ["Lotes grandes, em que destacar à mão toma tempo.", "Quando o corte precisa sair sempre reto e no mesmo ponto."] },
      { h: "Quando não faz falta", p: ["Para volumes menores, a versão sem cutter atende bem. A GA-2408T está disponível nas duas versões."] },
    ],
    links: [{ label: "Impressora de etiquetas GA-2408T", href: `${IMP}/impressora-de-etiqueta-ga2408t/` }],
  },
  {
    slug: "impressora-desktop-ou-industrial",
    title: "Impressora desktop ou industrial: como decidir",
    cat: "Impressoras",
    image: `${IP}/impressora-industrial-gi2408t-1.webp`,
    excerpt: "A diferença não é só o tamanho. Volume, ambiente e rolo definem qual impressora de etiquetas comprar.",
    min: 4,
    body: [
      { h: "Desktop: GA-2408T", p: ["A GA-2408T imprime por transferência térmica e térmica direta, com 203 dpi, até 203 mm/s e largura de impressão de 104 mm, em design clamshell de parede dupla. Atende logística, laboratório e varejo."] },
      { h: "Industrial: GI-2408T", p: ["A GI-2408T, da Série Intelligent, tem base die-cast e tampa metálica, aceita rolos de até 203 mm de diâmetro e ribbon de 450 m. Foi feita para alto volume de etiquetas, na indústria, na produção em larga escala e em centros de distribuição."] },
      { h: "Na prática", list: ["Balcão, escritório, laboratório ou varejo: desktop.", "Alto volume, rolos grandes e uso contínuo: industrial."] },
    ],
    links: [{ label: "GA-2408T", href: `${IMP}/impressora-de-etiqueta-ga2408t/` }, { label: "GI-2408T", href: `${IMP}/impressora-industrial-gi2408t/` }],
  },
  {
    slug: "impressora-de-cupom-80-mm-e-corte-automatico",
    title: "Impressora de cupom: por que 80 mm e corte automático",
    cat: "Impressoras",
    image: `${IP}/impressora-de-cupom-wp80c-1.webp`,
    excerpt: "Recibos e cupons saem de uma impressora de cupom. Veja o que torna a WP80C rápida no dia a dia.",
    min: 3,
    body: [
      { h: "Largura de 80 mm", p: ["A WP80C imprime por térmica direta em papel de 80 mm, com 203 dpi e 200 mm/s."] },
      { h: "Corte automático", p: ["O corte automático parcial separa cada cupom sem que o operador precise rasgar o papel, o que agiliza o atendimento."] },
      { h: "Onde ela é usada", p: ["É a impressora de recibos para PDVs e totens, em varejo, restaurantes, farmácias, supermercados e lojas de conveniência. Tem comando ESC/POS, abertura de gaveta e drivers para Windows, Linux, Android e Mac."] },
    ],
    links: [{ label: "Impressora de cupom WP80C", href: `${IMP}/impressora-de-cupom-wp80c/` }],
  },

  // ============================== AUTOATENDIMENTO ==============================
  {
    slug: "como-o-totem-de-autoatendimento-reduz-filas",
    title: "Como o totem de autoatendimento reduz filas",
    cat: "Autoatendimento",
    image: `${IP}/totem-pro-1.webp`,
    excerpt: "Check-in, senha e pulseira sem passar pelo balcão. Veja como o totem libera a recepção para o que precisa de gente.",
    min: 4,
    body: [
      { h: "O balcão fica para os casos difíceis", p: ["Com o totem, o paciente ou cliente faz sozinho o que é repetitivo: check-in, retirada de senha, consulta e impressão de comprovante. A equipe da recepção fica livre para os atendimentos que pedem atenção."] },
      { h: "Tudo em um equipamento", p: ["O Totem Pro tem tela touch de 21,5\", impressora de pulseiras, impressora de cupons e etiquetas, leitor de QR Code e de digital, webcam Full HD e alto-falante, em estrutura com proteção contra poeira e líquidos. Emite pulseiras, cupons e etiquetas e faz triagem e check-in."] },
      { h: "Onde funciona", p: ["Varejo, supermercados, farmácias, hospitais, fast-food e restaurantes, hotelaria e bibliotecas."] },
    ],
    links: [{ label: "Totens de autoatendimento", href: "/equipamentos/totens/" }],
  },
  {
    slug: "totem-pro-ou-totem-smart",
    title: "Totem Pro ou Totem Smart: qual escolher",
    cat: "Autoatendimento",
    image: `${IP}/totem-smart-1.webp`,
    excerpt: "Os dois fazem autoatendimento, mas para operações diferentes. Compare antes de decidir.",
    min: 4,
    body: [
      { h: "Totem Pro: o completo", p: ["Tela touch de 21,5\" Full HD, impressora de pulseiras, impressora de cupons e etiquetas, leitor de QR Code e de digital e webcam Full HD. É o totem para hospitais que querem emitir a pulseira do paciente no próprio autoatendimento."] },
      { h: "Totem Smart: o compacto", p: ["Tela touch Full HD de 23,6\" (com opções de 21,5\" a 65\"), processador Intel Core i5, impressora térmica integrada com cortador automático (até 1,5 milhão de cortes), design compacto e conformidade com a ABNT NBR 9050."] },
      { h: "Como decidir", list: ["Precisa imprimir pulseira no autoatendimento: Totem Pro.", "Precisa de autoatendimento compacto, com consulta, bilhete e cupom: Totem Smart."] },
    ],
    links: [{ label: "Totem Pro", href: "/equipamentos/totens/totem-pro/" }, { label: "Totem Smart", href: "/equipamentos/totens/totem-smart/" }],
  },
  {
    slug: "como-escolher-um-pdv-para-frente-de-caixa",
    title: "Como escolher um PDV para frente de caixa",
    cat: "Autoatendimento",
    image: `${IP}/pdv-hd780pro-1.webp`,
    excerpt: "Processador, tela, impressora integrada e sistema: o que comparar entre o PDV HD-780Pro e o HD-280F.",
    min: 4,
    body: [
      { h: "Tudo integrado", p: ["Os dois PDVs juntam CPU, monitor LED de 15,6\" e impressora térmica no mesmo equipamento, com processador Intel Core i3, 4 GB de RAM e SSD de 128 GB. São compatíveis com Windows e Android, com POS gratuito para Android."] },
      { h: "HD-780Pro", p: ["Terminal completo de frente de caixa, com impressora térmica integrada de alta velocidade, suporte de ferro e teclado físico opcional. Atende restaurantes, varejo, lojas, supermercados e food service."] },
      { h: "HD-280F", p: ["Solução eficiente e econômica para frente de caixa, com excelente custo-benefício. Indicada para pequeno varejo, restaurantes, lojas de conveniência e quiosques."] },
    ],
    links: [{ label: "PDVs", href: "/equipamentos/pdvs/" }],
  },
  {
    slug: "telas-interativas-para-reunioes-aulas-e-treinamentos",
    title: "Telas interativas para reuniões, aulas e treinamentos",
    cat: "Autoatendimento",
    image: `${IP}/tela-interativa-4k-65-75-86-1.webp`,
    excerpt: "Escrever, apresentar e colaborar na mesma tela. Veja qual tamanho de tela interativa combina com cada sala.",
    min: 4,
    body: [
      { h: "4K de 65\" a 86\"", p: ["A tela interativa 4K tem resolução 3840 x 2160, toque infravermelho de 40 pontos e vidro antirreflexo temperado de 4 mm. Aceita dedo, caneta e até mão com luvas. Atende empresas e salas de reunião, instituições de ensino, centros de treinamento, hospitais e comunicação digital no varejo."] },
      { h: "43\" Full HD", p: ["A tela de 43\" tem resolução Full HD, toque infravermelho de 24 pontos, design compacto para ambientes reduzidos e montagem na parede, na horizontal ou na vertical. Atende clínicas e consultórios, escolas, recepções e comunicação digital no varejo."] },
      { h: "Qual tamanho", list: ["Ambiente reduzido, recepção e sinalização: 43\".", "Salas maiores, com colaboração e apresentação: 65\", 75\" ou 86\" em 4K."] },
    ],
    links: [{ label: "Telas interativas", href: "/equipamentos/telas-interativas/" }],
  },

  // ============================== OUTSOURCING ==============================
  {
    slug: "outsourcing-de-equipamentos-quando-vale-a-pena",
    title: "Outsourcing de equipamentos: quando vale a pena",
    cat: "Outsourcing",
    image: "/img/blog/outsourcing.webp",
    excerpt: "Pagar pelo uso em vez de comprar: veja quando o outsourcing faz mais sentido que a compra do equipamento.",
    min: 4,
    body: [
      { h: "O que é", p: ["No outsourcing, a empresa usa o equipamento e paga pelo uso. A Camasso cuida do equipamento, da instalação, da manutenção preventiva e corretiva, da troca de peças e do suporte técnico. Os insumos podem entrar no mesmo contrato."] },
      { h: "Quando vale a pena", list: ["Quando a operação não pode parar por falta de impressora.", "Quando a empresa não quer imobilizar capital em equipamento.", "Quando há muitos pontos de impressão para gerenciar.", "Quando insumo e equipamento precisam chegar juntos."] },
      { h: "Onde atendemos", p: ["O outsourcing da Camasso é atendido no estado de São Paulo, onde está o nosso suporte técnico. Insumos e venda de equipamentos são entregues em todo o Brasil."] },
    ],
    links: [{ label: "Outsourcing Camasso", href: "/solucoes/outsourcing/" }],
  },
  {
    slug: "custos-escondidos-na-compra-de-equipamentos",
    title: "Os custos escondidos na compra de equipamentos",
    cat: "Outsourcing",
    image: `${IP}/impressora-industrial-gi2408t-2.webp`,
    excerpt: "O preço da impressora é só o começo. Manutenção, peças e parada da operação pesam mais do que parece.",
    min: 4,
    body: [
      { h: "Além do preço de compra", p: ["Quem compra o equipamento passa a cuidar dele: manutenção, troca de peças, cabeça de impressão, suporte e substituição quando quebra."] },
      { h: "O custo da parada", p: ["Uma impressora de pulseiras parada na recepção atrasa a admissão. Uma impressora de etiquetas parada na expedição segura o caminhão. A operação para junto com o equipamento."] },
      { h: "Como o outsourcing resolve", p: ["No outsourcing, manutenção, peças e suporte estão no contrato. Quando o equipamento falha, a troca é responsabilidade da Camasso, e o custo mensal fica previsível."] },
    ],
    links: [{ label: "Outsourcing Camasso", href: "/solucoes/outsourcing/" }, { label: "Impressoras térmicas", href: `${IMP}/` }],
  },
];

// Artigos antigos: um por semana. Guias da v141: data em que foram escritos.
const start = new Date("2026-12-22T12:00:00Z");
const GUIAS_DATE = "2026-12-31";
const OLD: BlogPost[] = RAW.map((p, i) => ({
  ...p,
  // complemento (blogExtra.ts) no fim do texto, seguido das perguntas
  body: [...p.body, ...(EXTRA[p.slug]?.body ?? [])],
  faq: p.faq ?? EXTRA[p.slug]?.faq,
  min: Math.max(p.min, EXTRA[p.slug]?.body.length ? 3 : 0),
  date: new Date(start.getTime() - i * 7 * 864e5).toISOString().slice(0, 10),
  seoTitle: BLOG_SEO[p.slug]?.[0],
  seoDesc: BLOG_SEO[p.slug]?.[1],
}));
export const POSTS: BlogPost[] = [...GUIAS.map((p) => ({ ...p, date: GUIAS_DATE })), ...OLD].map((p) => ({ ...p, alt: p.alt ?? altOf(p.image, p.title) })).sort((a, b) => b.date.localeCompare(a.date));

export const postBy = (slug: string) => POSTS.find((p) => p.slug === slug);

/** Leia também: primeiro quem cita os mesmos produtos, depois quem é do mesmo tema. */
export function relatedTo(post: BlogPost, n = 3): BlogPost[] {
  const mine = new Set(post.links.map((l) => l.href));
  const at = POSTS.indexOf(post);
  const score = (p: BlogPost) => p.links.filter((l) => mine.has(l.href)).length * 2 + (p.cat === post.cat ? 3 : 0);
  // no empate, os vizinhos na lista: assim todo artigo recebe links, e não só os primeiros
  const dist = (p: BlogPost) => (POSTS.indexOf(p) - at + POSTS.length) % POSTS.length;
  return POSTS.filter((p) => p !== post).sort((a, b) => score(b) - score(a) || dist(a) - dist(b)).slice(0, n);
}

/** Guias que citam uma página de categoria ou de produto (caminho com barra no fim). */
export function guidesFor(path: string): BlogPost[] {
  // primeiro os que têm esta página como assunto principal (1º link)
  const at = (p: BlogPost) => p.links.findIndex((l) => l.href.startsWith(path));
  return POSTS.filter((p) => at(p) >= 0).sort((a, b) => at(a) - at(b));
}
export const fmtDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric", timeZone: "UTC" });
