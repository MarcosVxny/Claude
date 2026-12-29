/**
 * Produtos do catálogo, com dados dos catálogos oficiais em PDF da Camasso (enviados pelo Marcos).
 * Onde o catálogo não traz o dado, o campo não aparece (não inventamos valores).
 * ATENÇÃO (revisar com a Camasso): no catálogo de impressoras, a ficha da GS-2208D traz resolução/velocidade/largura que
 * parecem de um monitor (15" LCD, 1920x1080). Esses três campos foram omitidos; a ficha da WP80C repete campos de mídia
 * da GI-2408T, também omitidos.
 */
import type { Product } from "./catalog";
import { GALLERY } from "./productImages";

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
  // ================= PULSEIRAS (catálogos validados) =================
  bracelet(
    "Pulseira Premium Adulto",
    {
      slug: "pulseira-premium-adulto",
      short: "Pulseira hospitalar adulto em BOPP, térmica direta, resistente a água e álcool, com duração mínima de 10 dias.",
      description:
        "A Pulseira Premium garante a identificação imediata e segura do paciente assim que ele chega à unidade e ajuda a organizar o fluxo de entrada, evitando trocas de prontuário ou medicação. Fabricada em polímero sintético de alta resistência (BOPP), resiste a água, álcool, suor e produtos de higiene hospitalar, não rasga facilmente e dura no mínimo 10 dias. É leve, ajustável e confortável mesmo em uso prolongado.",
      highlights: ["Identificação imediata e segura na chegada à unidade", "Alta resistência a água, álcool, suor e produtos de higiene hospitalar", "Não rasga facilmente: uso prolongado de no mínimo 10 dias", "Leve, ajustável e confortável"],
      image: `${P}/pulseira-premium.jpg`,
      linha: "Premium",
    },
    [["Fabricante", C], ["Produto", "Pulseira Premium Adulto"], ["Material", "BOPP (polímero sintético de alta resistência)"], ["Resistência", "Alta"], ["Tipo de impressão", "Térmico direto"], ["Duração mínima", "10 dias"], ["Dimensões da pulseira", "24 x 270 mm"], ["Área de impressão", "24 x 110 mm"], ["Cores disponíveis", "7 opções"]],
    [],
    [
      { title: "Modelo", desc: "Tamanho conforme o paciente.", options: ["Adulto"] },
      { title: "Impressão", desc: "Impressora térmica direta, sem ribbon.", options: ["Térmico direto"] },
      { title: "Apresentação", desc: "Fornecida em rolo.", options: ["Rolo", "Personalizado"] },
    ],
  ),
  bracelet(
    "Pulseira Premium Infantil",
    {
      slug: "pulseira-premium-infantil",
      short: "Pulseira Premium infantil: identificação segura e confortável para crianças, com fechamento inviolável.",
      description:
        "Indicada para a identificação de pacientes infantis em hospitais e clínicas, pode conter nome, número de prontuário, código de barras e QR Code, com sistema de fechamento inviolável. Material macio, flexível e seguro para a pele delicada das crianças, com tamanho ajustável. Em polímero sintético (BOPP), resiste a água, álcool, suor e produtos de higiene hospitalar e dura no mínimo 10 dias.",
      highlights: ["Identificação segura e confortável para crianças", "Material macio, flexível e seguro para a pele delicada", "Tamanho ajustável: nem apertada nem solta", "Fechamento inviolável"],
      image: `${P}/pulseira-premium.jpg`,
      linha: "Premium",
    },
    [["Fabricante", C], ["Produto", "Pulseira Premium Infantil"], ["Material", "BOPP (polímero sintético de alta resistência)"], ["Resistência", "Alta"], ["Tipo de impressão", "Térmico direto"], ["Duração mínima", "10 dias"], ["Dimensões da pulseira", "20 x 210 mm"], ["Área de impressão", "20 x 150 mm"], ["Cores disponíveis", "Branco"]],
    [],
    [
      { title: "Modelo", desc: "Tamanho conforme o paciente.", options: ["Infantil"] },
      { title: "Impressão", desc: "Impressora térmica direta, sem ribbon.", options: ["Térmico direto"] },
      { title: "Apresentação", desc: "Fornecida em rolo.", options: ["Rolo", "Personalizado"] },
    ],
  ),
  bracelet(
    "Pulseira Premium Neonatal",
    {
      slug: "pulseira-premium-neonatal",
      short: "Pulseira Premium neonatal: identificação delicada e segura para recém-nascidos, em maternidades e UTIs neonatais.",
      description:
        "Especialmente indicada para a identificação de recém-nascidos em maternidades e UTIs neonatais. Permite imprimir nome, número de prontuário, código de barras e QR Code, com fechamento inviolável que garante uso único e seguro. Material suave, pensado para a pele sensível do bebê, em tamanho reduzido e ajustável, com formato ergonômico que evita apertos e irritações. Em polímero sintético ultrarresistente e leve, resiste a água, suor e produtos de higiene hospitalar e dura no mínimo 10 dias.",
      highlights: ["Identificação delicada e segura para recém-nascidos", "Tamanho reduzido e ajustável para pulsos neonatais", "Fechamento inviolável, para uso único", "Modelos branco, ursinho rosa e ursinho azul"],
      image: `${P}/pulseira-premium.jpg`,
      linha: "Premium",
    },
    [["Fabricante", C], ["Produto", "Pulseira Premium Neonatal"], ["Material", "BOPP (polímero sintético de alta resistência)"], ["Resistência", "Alta"], ["Tipo de impressão", "Térmico direto"], ["Duração mínima", "10 dias"], ["Dimensões da pulseira", "26 x 204 mm"], ["Área de impressão", "40 mm"], ["Cores disponíveis", "3 opções: branco, ursinho rosa e ursinho azul"]],
    [],
    [
      { title: "Modelo", desc: "Tamanho conforme o paciente.", options: ["Neonatal"] },
      { title: "Impressão", desc: "Impressora térmica direta, sem ribbon.", options: ["Térmico direto"] },
      { title: "Apresentação", desc: "Fornecida em rolo.", options: ["Rolo", "Personalizado"] },
    ],
  ),
  bracelet(
    "Pulseira Soft",
    {
      slug: "pulseira-soft",
      short: "Pulseira macia e flexível para internações de média e longa duração, com duração mínima de 5 dias.",
      description:
        "A Pulseira Soft é ideal para a identificação de pacientes adultos e foi desenvolvida para dar bem-estar em internações de média e longa duração. Tem superfície macia e leve, que não causa irritação na pele, e é produzida em material macio e flexível, resistente a água, suor e produtos de higiene hospitalar. Pode conter nome, número de prontuário, código de barras ou QR Code, com sistema de fechamento inviolável.",
      highlights: ["Superfície macia e leve, sem irritar a pele", "Resistente a água, suor e produtos de higiene hospitalar", "Fechamento inviolável", "Dados variáveis: nome, prontuário, código de barras ou QR Code"],
      image: `${P}/pulseira-soft.jpg`,
      linha: "Soft",
    },
    [["Fabricante", C], ["Produto", "Pulseira Soft"], ["Dimensões da pulseira", "24 x 270 mm"], ["Resistência", "Média"], ["Material", "BOPP"], ["Tipo de impressão", "Térmico direto"], ["Duração mínima", "5 dias"], ["Cores disponíveis", "7 opções"], ["Área de impressão", "24 x 110 mm"]],
    [],
    [
      { title: "Modelo", desc: "Indicada para pacientes adultos.", options: ["Adulto"] },
      { title: "Impressão", desc: "Impressora térmica direta, sem ribbon.", options: ["Térmico direto"] },
      { title: "Apresentação", desc: "Fornecida em rolo.", options: ["Rolo", "Personalizado"] },
    ],
  ),
  bracelet(
    "Pulseira em Cartucho",
    {
      slug: "pulseira-cartucho",
      short: "Pulseiras em cartucho, compatíveis exclusivamente com os equipamentos ZD510 e HC100.",
      description:
        "Pulseiras em cartucho nos tamanhos adulto, infantil e neonatal, compatíveis exclusivamente com os equipamentos dos modelos ZD510 e HC100. Têm sistema de fechamento com adesivo inviolável, são ideais para hospitais, clínicas e laboratórios com alto volume de pacientes e podem conter dados variáveis como nome, código de barras e QR Code. Em material flexível que se adapta ao pulso e não irrita a pele, resistem a água, álcool e ao manuseio durante a internação.",
      highlights: ["Compatível exclusivamente com ZD510 e HC100", "Adesivo inviolável para maior segurança", "Dados variáveis: nome, código de barras e QR Code", "Resistente a água, álcool e manuseio"],
      image: `${P}/impressora-de-pulseira.jpg`,
      linha: "Cartucho",
    },
    [["Fabricante", C], ["Produto", "Pulseira em Cartucho"], ["Compatibilidade", "Exclusivamente com os equipamentos ZD510 e HC100"], ["Resistência", "Alta"], ["Material", "BOPP"], ["Tipo de impressão", "Transferência térmica"], ["Duração mínima", "10 dias"], ["Cores disponíveis", "7 opções"], ["Área de impressão", "24 x 110 mm"]],
    [
      { title: "Cartucho Adulto", rows: [["Dimensões da pulseira", "25 x 279 mm"]] },
      { title: "Cartucho Infantil", rows: [["Dimensões da pulseira", "25 x 177,8 mm"]] },
      { title: "Cartucho Neonatal", rows: [["Dimensões da pulseira", "25 x 152 mm"]] },
    ],
    [
      { title: "Modelo", desc: "Escolha o tamanho conforme o paciente.", options: ["Adulto", "Infantil", "Neonatal"] },
      { title: "Impressora compatível", desc: "Os cartuchos funcionam exclusivamente com estes equipamentos.", options: ["ZD510", "HC100"] },
      { title: "Apresentação", desc: "Fornecida em cartucho.", options: ["Cartucho"] },
    ],
  ),
  bracelet(
    "Pulseira de Classificação em Rolo",
    {
      slug: "pulseira-classificacao-em-rolo",
      short: "Pulseira em rolo para classificação, com impressão térmica direta e mais de 20 cores.",
      description:
        "Indicada para hospitais, clínicas e laboratórios com alto fluxo de pacientes, a pulseira de classificação em rolo permite imprimir dados variáveis como nome, código de barras e QR Code, com sistema de fechamento inviolável. Produzida em material sintético de alta resistência, é compatível com impressoras térmicas diretas e resiste a água, suor, álcool e ao manuseio hospitalar. É leve, ajustável e confortável em uso prolongado.",
      highlights: ["Identificação rápida e segura em situações de emergência", "Fechamento inviolável durante todo o uso", "Resiste a água, suor, álcool e manuseio hospitalar", "Compatível com impressoras térmicas diretas"],
      image: `${P}/pulseira-classificacao-rolo.jpg`,
      linha: "Classificação em rolo",
    },
    [["Fabricante", C], ["Produto", "Pulseira de Classificação em Rolo"], ["Dimensões da pulseira", "15 x 270 mm"], ["Resistência", "Alta"], ["Material", "BOPP"], ["Tipo de impressão", "Térmico direto"], ["Duração mínima", "10 dias"], ["Cores disponíveis", "7 opções"], ["Área de impressão", "12 x 110 mm"]],
    [],
    [
      { title: "Cores", desc: "Diversas cores para a classificação.", options: ["Veja as cores no catálogo"] },
      { title: "Impressão", desc: "Impressora térmica direta, sem ribbon.", options: ["Térmico direto"] },
      { title: "Apresentação", desc: "Fornecida em rolo.", options: ["Rolo", "Personalizado"] },
    ],
  ),
  bracelet(
    "Pulseira Classificação em Folha",
    {
      slug: "pulseira-em-folhas",
      short: "Pulseira em folha: identificação prática, econômica e personalizada, em 29 cores.",
      description:
        "Identificação prática, econômica e personalizada para uso hospitalar. Produzida em papel sintético de alta resistência, própria para impressão, é compatível com impressoras laser e térmicas e permite impressão em lote diretamente da folha, otimizando o tempo das equipes. Tem fechamento com adesivo inviolável, material flexível que se adapta ao pulso e não irrita a pele, e resiste a água, álcool e ao manuseio durante a internação. Também disponível nos modelos Autismo e Doenças Ocultas.",
      highlights: ["Impressão em lote diretamente da folha", "Compatível com impressoras laser e térmicas", "29 opções de cores e modelos personalizáveis", "Modelos Autismo e Doenças Ocultas"],
      image: `${P}/pulseira-classificacao-rolo.jpg`,
      linha: "Classificação em folha",
    },
    [["Fabricante", C], ["Produto", "Pulseira Classificação em Folha"], ["Dimensões da pulseira", "18 x 240 mm"], ["Resistência", "Baixa"], ["Material", "Similar a Tyvek"], ["Tipo de impressão", "Transferência térmica"], ["Duração mínima", "1 dia"], ["Cores disponíveis", "29 opções"], ["Área de impressão", "24 x 110 mm"], ["Outros modelos", "Pulseira em folha Autismo e Doenças Ocultas"]],
    [],
    [
      { title: "Modelo", desc: "Modelo padrão e modelos de conscientização.", options: ["Padrão", "Autismo", "Doenças ocultas"] },
      { title: "Cores", desc: "Ampla gama de cores.", options: ["29 cores disponíveis"] },
      { title: "Apresentação", desc: "Fornecida em folha.", options: ["Folha", "Personalizado"] },
    ],
  ),
  // Modelos de conscientização da pulseira em folha (catálogo Classificação em Folha, "Outros modelos"): mesma base, com estampa própria
  bracelet(
    "Pulseira em Folha Autismo",
    {
      slug: "pulseira-folha-autismo",
      short: "Pulseira em folha com a estampa do quebra-cabeça colorido, para identificar pessoas com autismo (TEA).",
      description:
        "A Pulseira em Folha Autismo é a pulseira de classificação em folha da Camasso com a estampa do quebra-cabeça colorido, símbolo mundial da conscientização sobre o transtorno do espectro autista (TEA). Ajuda a equipe a reconhecer de longe quem precisa de um atendimento com mais atenção e prioridade. Tem a mesma base da pulseira em folha: material similar a Tyvek, fechamento com adesivo inviolável e uso de 1 dia. A estampa vai do lacre até a ponta da pulseira.",
      highlights: ["Estampa do quebra-cabeça colorido, símbolo da conscientização sobre o autismo", "Mesma base da pulseira em folha: leve, flexível e ajustável", "Fechamento com adesivo inviolável", "Impressão em lote diretamente da folha"],
      image: `${P}/pulseira-classificacao-rolo.jpg`,
      linha: "Autismo",
    },
    [["Fabricante", C], ["Produto", "Pulseira em Folha Autismo"], ["Base", "Pulseira Classificação em Folha"], ["Dimensões da pulseira", "18 x 240 mm"], ["Resistência", "Baixa"], ["Material", "Similar a Tyvek"], ["Tipo de impressão", "Transferência térmica"], ["Duração mínima", "1 dia"], ["Estampa", "Quebra-cabeça colorido"]],
    [],
    [
      { title: "Estampa", desc: "Quebra-cabeça colorido, como no catálogo.", options: ["Autismo (quebra-cabeça)"] },
      { title: "Apresentação", desc: "Fornecida em folha.", options: ["Folha", "Personalizado"] },
    ],
  ),
  bracelet(
    "Pulseira em Folha Doenças Ocultas",
    {
      slug: "pulseira-folha-doencas-ocultas",
      short: "Pulseira em folha com a estampa de girassóis, para identificar pessoas com deficiências ocultas.",
      description:
        "A Pulseira em Folha Doenças Ocultas é a pulseira de classificação em folha da Camasso com a estampa de girassóis sobre fundo verde, o mesmo desenho do cordão de girassol, símbolo nacional de identificação das pessoas com deficiências ocultas (Lei 14.624/2023). Sinaliza para a equipe que a pessoa pode precisar de mais tempo, paciência ou ajuda, mesmo sem uma deficiência aparente. Tem a mesma base da pulseira em folha: material similar a Tyvek, fechamento com adesivo inviolável e uso de 1 dia. A estampa vai do lacre até a ponta da pulseira.",
      highlights: ["Estampa de girassóis, o símbolo das deficiências ocultas", "Mesma base da pulseira em folha: leve, flexível e ajustável", "Fechamento com adesivo inviolável", "Impressão em lote diretamente da folha"],
      image: `${P}/pulseira-classificacao-rolo.jpg`,
      linha: "Doenças ocultas",
    },
    [["Fabricante", C], ["Produto", "Pulseira em Folha Doenças Ocultas"], ["Base", "Pulseira Classificação em Folha"], ["Dimensões da pulseira", "18 x 240 mm"], ["Resistência", "Baixa"], ["Material", "Similar a Tyvek"], ["Tipo de impressão", "Transferência térmica"], ["Duração mínima", "1 dia"], ["Estampa", "Girassóis sobre fundo verde"]],
    [],
    [
      { title: "Estampa", desc: "Girassóis sobre fundo verde, como no catálogo.", options: ["Doenças ocultas (girassol)"] },
      { title: "Apresentação", desc: "Fornecida em folha.", options: ["Folha", "Personalizado"] },
    ],
  ),
  bracelet(
    "Pulseira DIA (Pronto Atendimento)",
    {
      slug: "pulseira-pronto-atendimento",
      short: "Pulseira 100% papel para identificação rápida e segura em emergências e alta rotatividade.",
      description:
        "A Pulseira DIA garante a identificação imediata e segura do paciente assim que ele chega à unidade e ajuda a organizar o fluxo de entrada, evitando trocas de prontuário ou medicação. Confeccionada 100% em papel, foi desenvolvida para ambientes de alta rotatividade e garante legibilidade e segurança durante todo o atendimento. É leve, ajustável e confortável.",
      highlights: ["Identificação rápida e segura em situações de emergência", "100% papel, para ambientes de alta rotatividade", "Evita trocas de prontuário ou medicação", "Legibilidade e segurança durante todo o atendimento"],
      image: `${P}/pulseira-soft.jpg`,
      linha: "Pronto atendimento",
    },
    [["Fabricante", C], ["Produto", "Pulseira DIA (Pronto Atendimento)"], ["Dimensões da pulseira", "24 x 270 mm"], ["Resistência", "Baixa"], ["Material", "Papel"], ["Tipo de impressão", "Transferência térmica"], ["Duração mínima", "1 dia"], ["Cores disponíveis", "7 opções"], ["Área de impressão", "24 x 110 mm"]],
    [],
    [
      { title: "Material", desc: "100% papel.", options: ["Papel"] },
      { title: "Impressão", desc: "Transferência térmica, com ribbon.", options: ["Transferência térmica (com ribbon)"] },
      { title: "Apresentação", desc: "Fornecida em rolo.", options: ["Rolo", "Personalizado"] },
    ],
  ),

  // ================= IMPRESSORAS EPSON (revenda Camasso; fichas: site oficial da Epson, epson.com.br e fichas internacionais) =================
  ...([
    {
      slug: "epson-workforce-pro-wf-m5899",
      name: "Epson WorkForce Pro WF-M5899",
      linha: "Monocromática",
      short: "Multifuncional monocromática A4: imprime, copia, digitaliza e envia fax, a 25 ISO ppm.",
      description:
        "A WorkForce Pro WF-M5899 é a multifuncional monocromática da Epson para grupos de trabalho com grande volume de impressão. Imprime, copia, digitaliza e envia fax, tem alimentador automático de 50 folhas, frente e verso automático, tela touch colorida de 4,3 polegadas e tecnologia PrecisionCore Heat-Free, que gasta pouca energia. As bolsas de tinta de reposição rendem até 40.000 páginas ISO sem intervenção. A Camasso revende e oferece em outsourcing.",
      highlights: ["Imprime, copia, digitaliza e envia fax", "25 ISO ppm em preto, com frente e verso automático", "Bolsa de tinta para até 40.000 páginas ISO", "Até 1.830 folhas com três gavetas opcionais"],
      specs: [["Fabricante", "Epson"], ["Produto", "Multifuncional monocromática WorkForce Pro WF-M5899"], ["Funções", "Impressão, cópia, digitalização e fax"], ["Tecnologia", "Jato de tinta PrecisionCore Heat-Free"], ["Cor", "Monocromática (preto)"], ["Velocidade de impressão", "25 ISO ppm em preto (até 34 ppm em modo rascunho)"], ["Resolução máxima", "1.200 x 2.400 dpi"], ["Frente e verso", "Automático (impressão, cópia, digitalização e fax)"], ["Alimentador automático (ADF)", "50 folhas"], ["Tela", "Touch colorida de 4,3 polegadas"], ["Volume mensal recomendado", "Até 8.300 páginas"], ["Rendimento da tinta", "Até 40.000 páginas ISO em preto"]],
      groups: [
        { title: "Papel", rows: [["Capacidade", "Até 1.830 folhas com três gavetas opcionais"], ["Bandeja de saída", "Até 150 folhas"], ["Gramatura", "64 a 256 g/m²"], ["Tamanho máximo", "A4 / Ofício"]] },
        { title: "Digitalização e cópia", rows: [["Resolução óptica", "1.200 x 2.400 dpi"], ["Resolução de cópia", "600 x 1.200 dpi"]] },
        { title: "Conectividade e gerenciamento", rows: [["Interfaces", "USB 2.0, Ethernet, Wi-Fi e Wi-Fi Direct"], ["Linguagens", "PCL e PostScript 3"], ["Segurança", "SSL/TLS, IPsec e acesso controlado por usuário"]] },
      ],
      cfg: [{ title: "Funções", desc: "Multifuncional completa.", options: ["Impressão", "Cópia", "Digitalização", "Fax"] }],
    },
    {
      slug: "epson-workforce-pro-wf-m5399",
      name: "Epson WorkForce Pro WF-M5399",
      linha: "Monocromática",
      short: "Impressora monocromática A4, só impressão, a 25 ISO ppm e com frente e verso automático.",
      description:
        "A WorkForce Pro WF-M5399 é a impressora monocromática (só impressão) da Epson para quem imprime muito em preto e branco. Imprime a 25 ISO ppm, faz frente e verso automático e usa a tecnologia PrecisionCore Heat-Free, que gasta pouca energia. As bolsas de tinta de reposição rendem até 40.000 páginas ISO sem intervenção, e a capacidade chega a 1.830 folhas com três gavetas opcionais. A Camasso revende e oferece em outsourcing.",
      highlights: ["Impressora monocromática, só impressão", "25 ISO ppm em preto, com frente e verso automático", "Bolsa de tinta para até 40.000 páginas ISO", "Até 1.830 folhas com três gavetas opcionais"],
      specs: [["Fabricante", "Epson"], ["Produto", "Impressora monocromática WorkForce Pro WF-M5399"], ["Funções", "Impressão"], ["Tecnologia", "Jato de tinta PrecisionCore Heat-Free"], ["Cor", "Monocromática (preto)"], ["Velocidade de impressão", "25 ISO ppm em preto (16 ISO ppm em frente e verso)"], ["Resolução máxima", "1.200 x 2.400 dpi"], ["Frente e verso", "Automático"], ["Volume mensal recomendado", "Até 8.300 páginas"], ["Rendimento da tinta", "Até 40.000 páginas ISO em preto"]],
      groups: [
        { title: "Papel", rows: [["Capacidade padrão", "330 folhas (gaveta de 250 + bandeja traseira de 80)"], ["Capacidade máxima", "Até 1.830 folhas com três gavetas opcionais de 500"], ["Bandeja de saída", "Até 150 folhas"], ["Gramatura", "64 a 256 g/m²"], ["Tamanho máximo", "A4 / Ofício"]] },
        { title: "Conectividade", rows: [["Interfaces", "USB 2.0, Ethernet, Wi-Fi e Wi-Fi Direct"]] },
      ],
      cfg: [{ title: "Funções", desc: "Impressora de função única.", options: ["Impressão"] }],
    },
    {
      slug: "epson-workforce-pro-wf-c5890",
      name: "Epson WorkForce Pro WF-C5890",
      linha: "Colorida",
      short: "Multifuncional colorida A4: imprime, copia, digitaliza e envia fax, a 25 ISO ppm em preto e em cores.",
      description:
        "A WorkForce Pro WF-C5890 é a multifuncional colorida da Epson para escritórios. Imprime, copia, digitaliza e envia fax, a 25 ISO ppm em preto e em cores, com alimentador automático de 50 folhas, frente e verso automático e tela touch colorida de 4,3 polegadas. A tecnologia PrecisionCore Heat-Free gasta pouca energia, e as bolsas de tinta rendem até 10.000 páginas ISO em preto e 5.000 em cores. A Camasso revende e oferece em outsourcing.",
      highlights: ["Imprime, copia, digitaliza e envia fax, em cores", "25 ISO ppm em preto e em cores, com frente e verso automático", "Bolsas de tinta para até 10.000 páginas em preto e 5.000 em cores", "Até 1.830 folhas com três gavetas opcionais"],
      specs: [["Fabricante", "Epson"], ["Produto", "Multifuncional colorida WorkForce Pro WF-C5890"], ["Funções", "Impressão, cópia, digitalização e fax"], ["Tecnologia", "Jato de tinta PrecisionCore Heat-Free"], ["Cor", "Colorida"], ["Velocidade de impressão", "25 ISO ppm em preto e em cores (até 34 ppm em modo rascunho)"], ["Resolução máxima", "4.800 x 1.200 dpi"], ["Frente e verso", "Automático"], ["Alimentador automático (ADF)", "50 folhas, frente e verso"], ["Tela", "Touch colorida de 4,3 polegadas"], ["Volume mensal recomendado", "Até 8.300 páginas"], ["Rendimento da tinta", "Até 10.000 páginas ISO em preto e 5.000 em cores"]],
      groups: [
        { title: "Papel", rows: [["Capacidade padrão", "330 folhas (gaveta de 250 + bandeja multiuso de 80)"], ["Capacidade máxima", "Até 1.830 folhas com três gavetas opcionais de 500"], ["Bandeja de saída", "Até 150 folhas"], ["Gramatura", "64 a 256 g/m²"], ["Tamanho máximo", "A4 / Ofício"]] },
        { title: "Digitalização e cópia", rows: [["Resolução óptica", "1.200 x 2.400 dpi"], ["Resolução de cópia", "600 x 1.200 dpi"], ["Redução e ampliação", "25% a 400%"]] },
        { title: "Conectividade e gerenciamento", rows: [["Interfaces", "USB 2.0, Ethernet, Wi-Fi e Wi-Fi Direct"], ["Gerenciamento", "Epson Remote Services, Device Admin e Print Admin"]] },
      ],
      cfg: [{ title: "Funções", desc: "Multifuncional completa.", options: ["Impressão", "Cópia", "Digitalização", "Fax"] }],
    },
  ].map((e): Product => ({
    slug: e.slug,
    category: "impressoras-epson",
    name: e.name,
    short: e.short,
    description: e.description,
    image: `/img/p/${e.slug}-1.webp`,
    linha: e.linha,
    marca: "Epson",
    highlights: e.highlights,
    specs: e.specs as [string, string][],
    groups: e.groups as Product["groups"],
    config: [
      ...e.cfg,
      { title: "Contratação", desc: "Revenda Camasso ou outsourcing com manutenção.", options: ["Compra", "Outsourcing (estado de São Paulo)"] },
    ],
  }))),

  // ================= ETIQUETAS (catálogo Etiquetas) =================
  ...(["BOPP", "Couché", "Poliéster"] as const).map((m): Product => {
    const T: Record<string, { slug: string; short: string; desc: string; hl: string[]; mat: string; rows: [string, string][] }> = {
      BOPP: {
        slug: "etiqueta-bopp", mat: "BOPP",
        short: "Etiqueta em BOPP para câmaras frias, hospitalar, alimentos, bebidas, farmácia e laboratório.",
        desc: "A etiqueta em BOPP atende ambientes de refrigeração, condensação, contato com suor e água e líquidos, como alimentos, bebidas, hospitalar, laboratório, farmácia e remessa. Tem subtipos como fosco acrílico 22g e 30g, fosco borracha, branco brilhante, prata brilho, transparente, tag BOPP térmico e autoclave, e é impressa com ribbon de resina ou misto, conforme a aplicação.",
        hl: ["Custo-benefício e variedade de subtipos (fosco, brilhante, prata, transparente, autoclave)", "Resiste a freezer, refrigeração, condensação e contato com água", "Durabilidade média a alta, conforme a aplicação", "Compatível com ribbon de resina ou misto"],
        rows: [["Alimentos", "Fosco acrílico 22g, fosco borracha, branco brilhante · Freezer · Durabilidade alta · Ribbon resina"], ["Cosméticos", "Fosco acrílico 30g, prata brilho, transparente · Ambiente seco · Durabilidade média · Ribbon resina ou misto"], ["Hospitalar", "Branco brilhante, fosco acrílico 30g, autoclave · Contato com suor e água · Durabilidade alta · Ribbon resina"], ["Bebidas", "Transparente, fosco acrílico 22g · Refrigeração e condensação · Durabilidade alta · Ribbon resina"], ["Farmácia", "Fosco borracha, prata brilho · Ambiente seco · Durabilidade média · Ribbon misto"], ["Laboratório", "Color Works Epson, poliéster · Refrigeração e contato com líquido · Durabilidade alta · Ribbon resina"], ["Remessa", "Duplo liner 22g, fosco acrílico 22g, tag BOPP térmico · Exposição a manuseio e umidade · Durabilidade média · Ribbon misto"]],
      },
      "Couché": {
        slug: "etiqueta-couche", mat: "Couché",
        short: "Etiqueta em papel couché para código de barras, controle interno, logística e uso promocional.",
        desc: "A etiqueta em papel couché é a opção econômica para código de barras, controle interno, logística e uso promocional, em ambientes internos e secos. Tem subtipos como acrílico 22g e 30g, borracha 22g, removível, monolúcido, tag couché 150g, e é impressa com ribbon de cera.",
        hl: ["Opção econômica para ambiente interno e seco", "Subtipos: acrílico, borracha, removível, monolúcido e tag couché 150g", "Durabilidade baixa a média", "Impressão com ribbon de cera"],
        rows: [["Código de barras", "Acrílico 22g, acrílico 30g, tag couché 150g · Ambiente interno · Durabilidade média · Ribbon cera"], ["Controle interno", "Borracha 22g, removível · Ambiente interno · Durabilidade baixa · Ribbon cera"], ["Logística", "Monolúcido, removível · Ambiente seco ou úmido · Durabilidade baixa a média · Ribbon cera"], ["Promocional", "Tag couché 150g, removível, Color Works · Ambiente seco · Durabilidade baixa · Ribbon cera"]],
      },
      "Poliéster": {
        slug: "etiqueta-poliester", mat: "Poliéster",
        short: "Etiqueta em poliéster de durabilidade muito alta para ativo fixo, patrimônio e indústria.",
        desc: "A etiqueta em poliéster tem durabilidade muito alta e atende ativo fixo, patrimônio, indústria (alta temperatura e poeira), laboratório e produtos químicos, em ambientes internos e externos. Tem subtipos como cromo fosco, branco brilhante, polipropileno e polietileno, e é impressa com ribbon de resina.",
        hl: ["Durabilidade muito alta, em ambiente interno e externo", "Resiste a alta temperatura, poeira e contato com líquidos", "Subtipos: cromo fosco, branco brilhante, polipropileno e polietileno", "Impressão com ribbon de resina"],
        rows: [["Ativo fixo", "Cromo fosco, branco brilhante · Ambiente interno e externo · Durabilidade muito alta · Ribbon resina"], ["Patrimônio", "Cromo fosco, branco brilhante · Ambiente interno · Durabilidade muito alta · Ribbon resina"], ["Industrial", "Polipropileno, poliéster · Alta temperatura e poeira · Durabilidade muito alta · Ribbon resina de alta resistência"], ["Produtos químicos", "Polietileno, tag couché BOPP contracolado PE · Contato com líquidos · Durabilidade alta · Ribbon resina"]],
      },
    };
    const d = T[m];
    return {
      slug: d.slug,
      category: "etiquetas",
      name: `Etiqueta ${m}`,
      short: d.short,
      description: d.desc,
      image: `${P}/${m === "BOPP" ? "etiqueta-bopp" : "etiqueta-hospitalar"}.jpg`,
      linha: m,
      marca: C,
      highlights: d.hl,
      specs: [["Fabricante", C], ["Produto", `Etiqueta térmica ${m}`], ["Material", d.mat], ["Ribbons compatíveis", "Cera, resina e misto (conforme a aplicação)"], ["Compatibilidade", "Diferentes impressoras e ribbons"], ["Personalização", "Medidas, cores e materiais conforme o projeto"]],
      groups: [{ title: "Aplicações, subtipos e durabilidade", rows: d.rows }],
      config: [
        { title: "Material", desc: "O material define a durabilidade.", options: ["BOPP", "Couché", "Poliéster", "Papel sintético e outros"] },
        { title: "Ribbon", desc: "Cera, resina ou misto, conforme a aplicação.", options: ["Cera", "Misto", "Resina"] },
        { title: "Formato", desc: "Fornecida em rolo.", options: ["Rolo", "Personalizado"] },
      ],
    };
  }),

  // ================= ETIQUETAS POR APLICAÇÃO (tabela "Finalidade da aplicação" do catálogo Etiquetas) =================
  ...([
    {
      slug: "etiqueta-aviso", name: "Etiqueta de Aviso", linha: "Aviso",
      short: "Etiqueta de aviso e sinalização de risco para tambores, embalagens e frascos de produtos químicos.",
      desc: "A etiqueta de aviso sinaliza riscos e cuidados em tambores, embalagens e frascos, como produtos químicos, corrosivos e perigosos ao meio ambiente. Para contato com líquidos, o catálogo indica o poliéster, com subtipos como polietileno e tag couché BOPP contracolado PE, impresso com ribbon de resina para durabilidade alta. A arte e os símbolos seguem o seu projeto.",
      hl: ["Sinalização de risco em tambores, embalagens e frascos", "Poliéster para contato com líquidos", "Durabilidade alta, com ribbon de resina", "Arte e símbolos conforme o seu projeto"],
      mat: "Poliéster", sub: "Polietileno, tag couché BOPP contracolado PE", amb: "Contato com líquidos", dur: "Alta", rib: "Resina", app: "Produtos químicos",
    },
    {
      slug: "etiqueta-inflamavel", name: "Etiqueta Inflamável", linha: "Inflamável",
      short: "Etiqueta com o símbolo de inflamável para identificar líquidos e produtos inflamáveis.",
      desc: "A etiqueta inflamável identifica embalagens, tambores e frascos de líquidos e produtos inflamáveis com o losango vermelho e o símbolo da chama. Para contato com líquidos, o catálogo indica o poliéster, com subtipos como polietileno e tag couché BOPP contracolado PE, impresso com ribbon de resina para durabilidade alta. A arte segue o seu projeto.",
      hl: ["Símbolo de inflamável em destaque", "Poliéster para contato com líquidos", "Durabilidade alta, com ribbon de resina", "Arte conforme o seu projeto"],
      mat: "Poliéster", sub: "Polietileno, tag couché BOPP contracolado PE", amb: "Contato com líquidos", dur: "Alta", rib: "Resina", app: "Produtos químicos",
    },
    {
      slug: "etiqueta-medicamentos", name: "Etiqueta para Medicamentos", linha: "Medicamentos",
      short: "Etiqueta em BOPP para frascos e embalagens de medicamentos e farmácia.",
      desc: "A etiqueta para medicamentos identifica frascos e embalagens com nome, dosagem, lote, validade e código de barras. Para farmácia, o catálogo indica o BOPP, com subtipos como fosco borracha e prata brilho, em ambiente seco, impresso com ribbon misto para durabilidade média.",
      hl: ["Nome, lote, validade e código de barras", "BOPP: fosco borracha ou prata brilho", "Para ambiente seco", "Impressão com ribbon misto"],
      mat: "BOPP", sub: "Fosco borracha, prata brilho", amb: "Ambiente seco", dur: "Média", rib: "Misto", app: "Farmácia",
    },
    {
      slug: "etiqueta-tag-de-mala", name: "Tag de Mala", linha: "Tag",
      short: "Tag para identificar malas, bagagens e volumes, em BOPP térmico ou couché 150g.",
      desc: "A tag de mala identifica bagagens e volumes com nome, destino e código de barras, e vai presa na alça. O catálogo traz o tag BOPP térmico, indicado para remessa, com exposição a manuseio e umidade e ribbon misto, e o tag couché 150g, para ambiente interno e seco, com ribbon de cera.",
      hl: ["Identificação de malas, bagagens e volumes", "Tag BOPP térmico ou tag couché 150g", "BOPP aguenta manuseio e umidade", "Nome, destino e código de barras"],
      mat: "Tag BOPP térmico ou Tag couché 150g", sub: "Tag BOPP térmico, tag couché 150g", amb: "Exposição a manuseio e umidade (BOPP)", dur: "Média", rib: "Misto (BOPP) ou cera (couché)", app: "Remessa",
    },
    {
      slug: "etiqueta-vestuario", name: "Etiqueta de Vestuário", linha: "Vestuário",
      short: "Etiqueta de roupa em nylon resinado, que aguenta lavagens e calor.",
      desc: "A etiqueta de vestuário vai costurada na roupa com composição, tamanho e instruções de lavagem. O catálogo indica o nylon resinado, que aguenta lavagens e calor, impresso com ribbon de resina para durabilidade alta.",
      hl: ["Composição, tamanho e instruções de lavagem", "Nylon resinado", "Aguenta lavagens e calor", "Durabilidade alta, com ribbon de resina"],
      mat: "Nylon resinado", sub: "Nylon resinado", amb: "Lavagens e calor", dur: "Alta", rib: "Resina", app: "Vestuário",
    },
  ].map((e): Product => ({
    slug: e.slug,
    category: "etiquetas",
    name: e.name,
    short: e.short,
    description: e.desc,
    image: `/img/p/${e.slug}-1.webp`,
    linha: e.linha,
    marca: C,
    highlights: e.hl,
    specs: [["Fabricante", C], ["Produto", e.name], ["Aplicação no catálogo", e.app], ["Material", e.mat], ["Subtipos", e.sub], ["Acondicionamento", e.amb], ["Durabilidade", e.dur], ["Ribbon", e.rib], ["Personalização", "Medidas, cores e arte conforme o projeto"]],
    groups: [],
    config: [
      { title: "Material", desc: "Indicado no catálogo para esta aplicação.", options: e.mat.split(" ou ") },
      { title: "Ribbon", desc: "Conforme o material.", options: [e.rib] },
      { title: "Formato", desc: "Medida e arte sob demanda.", options: ["Rolo", "Personalizado"] },
    ],
  }))),

  // ================= RIBBONS =================
  ...(["Cera", "Misto", "Resina"] as const).map((t): Product => {
    const DD: Record<string, { short: string; desc: string; hl: string[]; rows: [string, string][]; mk: string[] }> = {
      Cera: {
        short: "Ribbon de cera: impressão rápida e excelente custo-benefício para etiquetas e pulseiras de papel.",
        desc: "O Ribbon de Cera é ideal para aplicações de alto volume que exigem rapidez e economia, com boa definição de impressão em etiquetas e pulseiras de papel, em operações logísticas e comerciais. Tem baixo consumo energético e é compatível com diversas impressoras térmicas.",
        hl: ["Impressão rápida para alta produtividade", "Excelente custo-benefício", "Boa definição em papéis", "Compatível com diversas impressoras térmicas"],
        rows: [["Espessura do filme PET", "4,5 µm ± 0,1 µm"], ["Tipo de tinta", "Cera"], ["Cor da tinta", "Preto"], ["Ponto de fusão", "65 °C – 70 °C"], ["Propriedade", "Tratamento antiestático"], ["Medidas", "Variáveis conforme aplicação"], ["Velocidade de impressão", "Alta"], ["Energia de impressão", "Baixa"], ["Resistência a arranhões", "Baixa"], ["Resistência a produtos químicos", "Muito baixa"], ["Resistência ao calor", "Baixa"], ["Substratos compatíveis", "Papel couché (fosco/brilho), papel velino, papel transtérmico e filmes"], ["Tipo de superfície", "Porosa"], ["Durabilidade da impressão", "Pulseiras: curto prazo · Etiquetas: médio prazo"], ["Ambiente de aplicação", "Seco, interno, baixa exposição"], ["Fixação da impressão", "Superficial"], ["Armazenamento", "5–35 °C; umidade 20%–80%"]],
        mk: ["Logística e armazém", "Varejo e PDV", "Controle de estoque", "Transporte e distribuição", "Indústria (uso interno)"],
      },
      Misto: {
        short: "Ribbon misto: equilíbrio entre custo e durabilidade, para papel e sintéticos.",
        desc: "O Ribbon Misto combina qualidade de impressão e resistência: durabilidade superior à cera com excelente custo-benefício para operações industriais, logísticas e hospitalares. É compatível com etiquetas de papel e materiais sintéticos como BOPP e polipropileno, com boa aderência e definição de impressão.",
        hl: ["Equilíbrio entre custo e performance", "Boa resistência a abrasão e umidade", "Maior resistência que a cera", "Versatilidade para papel e sintéticos"],
        rows: [["Espessura do filme PET", "4,5 µm ± 0,1 µm"], ["Tipo de tinta", "Cera/resina"], ["Cor da tinta", "Preto"], ["Ponto de fusão", "70 °C – 80 °C"], ["Propriedade", "Tratamento antiestático"], ["Medidas", "Variáveis conforme aplicação"], ["Velocidade de impressão", "Média"], ["Energia de impressão", "Média"], ["Resistência a arranhões", "Média"], ["Resistência a produtos químicos", "Média"], ["Resistência ao calor", "Média"], ["Substratos compatíveis", "Papel couché, papel sintético, BOPP, polipropileno (PP) e polietileno (PE)"], ["Tipo de superfície", "Semiporosa e semissintética"], ["Durabilidade da impressão", "Pulseiras: média · Etiquetas: alta"], ["Ambiente de aplicação", "Interno e externo leve"], ["Fixação da impressão", "Intermediária"], ["Armazenamento", "5–35 °C; umidade 20%–80%"]],
        mk: ["Logística e armazém", "Hospitalar (uso moderado)", "Indústria", "Distribuição e transporte", "Controle de ativos e patrimônio"],
      },
      Resina: {
        short: "Ribbon de resina: máxima durabilidade para ambientes críticos, hospitalares e industriais.",
        desc: "O Ribbon de Resina é desenvolvido para aplicações que exigem máxima durabilidade e resistência, com impressões de alta qualidade mesmo em ambientes agressivos, com exposição a produtos químicos, calor e abrasão. Indicado para etiquetas e pulseiras em BOPP, poliéster, PVC e outros sintéticos, com máxima aderência.",
        hl: ["Alta resistência química, térmica e à abrasão", "Impressão de longa duração", "Excelente fixação em materiais sintéticos", "Ideal para ambientes críticos e hospitalares"],
        rows: [["Espessura do filme PET", "4,5 µm ± 0,1 µm"], ["Tipo de tinta", "Resina"], ["Cor da tinta", "Preto / branco"], ["Ponto de fusão", "70 °C – 80 °C"], ["Propriedade", "Tratamento antiestático"], ["Medidas", "Variáveis conforme aplicação"], ["Velocidade de impressão", "Média"], ["Energia de impressão", "Alta"], ["Resistência a arranhões", "Alta"], ["Resistência a produtos químicos", "Alta"], ["Resistência ao calor", "Alta"], ["Substratos compatíveis", "BOPP, poliéster (PET), polipropileno (PP), PVC, nylon e filmes sintéticos"], ["Tipo de superfície", "Não porosa / sintética"], ["Durabilidade da impressão", "Pulseiras: longo prazo · Etiquetas: longo prazo"], ["Ambiente de aplicação", "Agressivo, hospitalar, industrial"], ["Fixação da impressão", "Alta (ancoragem forte)"], ["Armazenamento", "5–35 °C; umidade 20%–80%"]],
        mk: ["Hospitalar", "Laboratórios e farmácias", "Indústria e produção", "Logística avançada", "Identificação técnica e patrimonial"],
      },
    };
    const D = DD[t];
    return {
      slug: `ribbon-${t.toLowerCase()}`,
      category: "ribbons",
      name: `Ribbon de ${t}`,
      short: D.short,
      description: D.desc,
      image: `${P}/ribbon-resina.jpg`,
      linha: t,
      marca: C,
      highlights: D.hl,
      specs: [["Fabricante", C], ["Produto", `Ribbon de ${t}`], ...D.rows.slice(0, 7)],
      groups: [{ title: "Impressão, resistência e aplicação", rows: D.rows.slice(7) }],
      config: [
        { title: "Tipo de ribbon", desc: "Cada tipo combina com uma superfície.", options: ["Cera", "Misto", "Resina"] },
        { title: "Medidas", desc: "Variáveis conforme a aplicação e a impressora.", options: ["Sob consulta"] },
      ],
      mercados: D.mk,
    };
  }),

  // ================= UNITARIZAÇÃO =================
  {
    slug: "embalagem-unitarizacao",
    category: "unitarizacao",
    name: "Embalagem de Unitarização",
    short: "Embalagem em BOPP para dose unitária de medicamentos, compatível com Opuspac, com abre-fácil, com ou sem tarja.",
    description:
      "A Embalagem de Unitarização é a embalagem para dose unitária de medicamentos, ideal para hospitais, farmácias hospitalares e centros de distribuição. Produzida em filme BOPP de 30 micras, permite identificação unitária com dados variáveis impressos por transferência térmica (ribbon) e é compatível com os equipamentos Opuspac (Opus 30G, Opus 30X, Opus 30E e AIVAK Pro). Tem sistema abre-fácil e selagem lateral segura, que preserva a integridade do medicamento até o uso. Está disponível com tarja, colorida e no meio da embalagem, para identificação visual imediata (a tarja preta, por exemplo), ou sem tarja. Disponível de 60 x 60 mm a 90 x 200 mm.",
    image: `${P}/unitarizacao-embalagem.jpg`,
    linha: "Embalagem",
    marca: C,
    highlights: ["Impressão durável e resistente", "Sistema abre-fácil", "Com ou sem tarja colorida", "Selagem lateral segura"],
    specs: [["Fabricante", C], ["Produto", "Embalagem para unitarização de medicamentos"], ["Equipamentos compatíveis", "Opuspac: Opus 30G, Opus 30X, Opus 30E e AIVAK Pro"], ["Material", "BOPP"], ["Espessura", "30 micras"], ["Dimensões", "60 x 60 mm até 90 x 200 mm"], ["Tipo de impressão", "Transferência térmica (ribbon)"], ["Formato", "Rolo"], ["Identificação", "Tarjas coloridas e dados variáveis"], ["Diferencial", "Selagem lateral segura + abre-fácil"]],
    groups: [
      { title: "Material BOPP", rows: [["Material", "Filme BOPP (branco perolado + transparente ou branco frente/verso)"], ["Gramatura", "26,0 g/m² (± 1,5 g/m²) por parede"], ["Espessura por parede", "30 micras"], ["Espessura total", "≤ 65 micras"], ["Transparência", "Frente cristal com 95% de transparência"], ["Impressão", "Transferência térmica (ribbon)"], ["Temperatura de selagem", "138 °C a 145 °C"]] },
      { title: "Rendimento por bobina", rows: [["60 × 60 mm", "Rolos com 10.000 e 15.000 unidades"], ["60 × 100 mm", "Rolos com 5.000 e 10.000 unidades"], ["70 × 130 mm", "Rolos com 5.000 e 7.500 unidades"], ["90 × 150 mm", "Rolos com 5.000 unidades"], ["90 × 180 mm", "Rolos com 5.000 unidades"]] },
      { title: "Medidas disponíveis", rows: [["60 x 60 mm", "Comprimido em blister"], ["60 x 100 mm", "Ampolas até 3 ml"], ["70 x 130 mm", "Ampolas e frascos até 10 ml"], ["90 x 150 mm", "Frasco + ampola"], ["90 x 180 mm", "Kit de vários produtos"]] },
    ],
    config: [
      { title: "Equipamento", desc: "Compatível com a linha Opuspac.", options: ["Opus 30G", "Opus 30X", "Opus 30E", "AIVAK Pro"] },
      { title: "Medida", desc: "Conforme o medicamento.", options: ["60 x 60 mm", "60 x 100 mm", "70 x 130 mm", "90 x 150 mm", "90 x 180 mm"] },
      { title: "Tarja", desc: "Tarja colorida no meio da embalagem, como a tarja preta, ou embalagem sem tarja.", options: ["Com tarja", "Sem tarja"] },
      { title: "Impressão", desc: "Transferência térmica.", options: ["Com ribbon"] },
    ],
  },
  {
    slug: "compatibilidade-sisnacmed",
    category: "unitarizacao",
    name: "Compatibilidade SisnacMed",
    short: "Embalagem de unitarização em PEBD de 130 micras para equipamentos SisnacMed, com serrilhas laterais e alta resistência.",
    description:
      "Embalagem de unitarização compatível com os equipamentos SisnacMed (Totalpack, Unidose 5060, 5060 A2, 50, 50 A2 e 30DX). Produzida em PEBD de 130 micras, tem alta resistência, serrilhas laterais para abertura prática, tarjas coloridas para identificação rápida e selagem segura. A impressão por transferência térmica (ribbon) garante dados variáveis legíveis e duráveis. Disponível de 50 x 50 mm a 100 x 200 mm, para hospitais, farmácias hospitalares e centros de distribuição.",
    image: `${P}/unitarizacao-embalagem.jpg`,
    linha: "SisnacMed",
    marca: C,
    highlights: ["Impressão durável e resistente", "Serrilhas laterais para abertura prática", "Tarjas coloridas para identificação rápida", "Selagem segura"],
    specs: [["Fabricante", C], ["Produto", "Embalagem para unitarização de medicamentos"], ["Equipamentos compatíveis", "SisnacMed: Totalpack, Unidose 5060, 5060 A2, 50, 50 A2 e 30DX"], ["Material", "PEBD"], ["Espessura", "130 micras"], ["Dimensões", "50 x 50 mm até 100 x 200 mm"], ["Tipo de impressão", "Transferência térmica (ribbon)"], ["Formato", "Rolo"], ["Identificação", "Tarjas coloridas e dados variáveis"], ["Diferencial", "Serrilhas laterais + alta resistência"]],
    config: [
      { title: "Equipamento", desc: "Compatível com a linha SisnacMed.", options: ["Totalpack", "Unidose 5060", "5060 A2", "50", "50 A2", "30DX"] },
      { title: "Impressão", desc: "Transferência térmica.", options: ["Com ribbon"] },
    ],
  },
  {
    slug: "compatibilidade-mea-modul",
    category: "unitarizacao",
    name: "Compatibilidade Mea Modul",
    short: "Embalagem de unitarização em PET/PE fotossensível para Mea Modul MU2000 e MU3000, com selagem direta no equipamento.",
    description:
      "Embalagem de unitarização compatível com os equipamentos Mea Modul MU2000 e MU3000. Produzida em PET/PE fotossensível de 40 micras, em rolo de 157 mm de largura e Ø 280 mm, com 893 metros por rolo. Oferece alta performance, selagem direta no equipamento, sistema abre-fácil e tarjas coloridas, com impressão durável e resistente por transferência térmica (ribbon). Indicada para hospitais, farmácias hospitalares e centros de distribuição.",
    image: `${P}/unitarizacao-embalagem.jpg`,
    linha: "Mea Modul",
    marca: C,
    highlights: ["Impressão durável e resistente", "Sistema abre-fácil", "Tarjas coloridas", "Selagem direta no equipamento"],
    specs: [["Fabricante", C], ["Produto", "Embalagem para unitarização de medicamentos"], ["Equipamentos compatíveis", "Mea Modul: MU2000 e MU3000"], ["Material", "PET/PE fotossensível"], ["Espessura", "40 micras"], ["Largura", "157 mm"], ["Rolo", "Ø 280 mm"], ["Quantidade", "893 metros por rolo"], ["Tipo de impressão", "Transferência térmica (ribbon)"], ["Diferencial", "Alta performance e selagem direta no equipamento"]],
    config: [
      { title: "Equipamento", desc: "Compatível com a linha Mea Modul.", options: ["MU2000", "MU3000"] },
      { title: "Impressão", desc: "Transferência térmica.", options: ["Com ribbon"] },
    ],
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
    highlights: ["Impressão térmica direta, de alta velocidade e qualidade", "Suporte a múltiplos tipos de mídia", "Diversas opções de conectividade", "Compatível com vários padrões de código de barras"],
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
    highlights: ["Impressão térmica direta e transferência térmica", "Disponível com ou sem cutter (corte automático da etiqueta)", "Alta velocidade e precisão de impressão", "Excelente desempenho em aplicações logísticas"],
    // fotos por versão: com cutter = impressora com o módulo cortador na frente + o cortador; sem cutter = frente lisa (fotos 1–4)
    variantImages: {
      "Com cutter": ["/img/p/impressora-de-etiqueta-ga2408t-cutter-1.webp", "/img/p/impressora-de-etiqueta-ga2408t-cutter-2.webp"],
      "Sem cutter": [1, 2, 3, 4].map((n) => `/img/p/impressora-de-etiqueta-ga2408t-${n}.webp`),
    },
    variants: {
      title: "Versão",
      options: [
        { label: "Com cutter", note: "Com cortador guilhotina: a impressora corta a etiqueta automaticamente." },
        { label: "Sem cutter", note: "Versão sem o cortador." },
      ],
    },
    specs: [["Fabricante", C], ["Produto", "Impressora de Etiquetas Térmica Desktop GA-2408T"], ["Tipo de impressão", "Transferência térmica e térmica direta"], ["Resolução", "203 dpi (8 dots/mm)"], ["Velocidade de impressão", "Até 203 mm/s (~8”/s)"], ["Largura máxima de impressão", "104 mm (4,09”)"], ["Largura máxima de etiquetas", "118 mm (máx. mídia)"], ["Comprimento máximo de impressão", "Até 25.400 mm (1.000”)"], ["Tipos de mídia", mediaPrint], ["Largura de mídia", "18–65 mm (0,7”–2,5”)"], ["Espessura da mídia", "0,06–0,19 mm (2,36–7,48 mil)"], ["Diâmetro de rolo", "Até 127 mm (5”) OD"], ["Ribbon", "Espessura 0,06–0,19 mm"], ["Emulações", emul], ["Códigos de barras 1D", code1d], ["Códigos de barras 2D", codes2d], ["Rotação", "0°, 90°, 180°, 270°"]],
    groups: [
      { title: "Interface e hardware", rows: [["Processador", "ARM9 de 400 MHz, 32 bits"], ["Memória RAM", "128 MB SDRAM"], ["Memória flash (ROM)", "128 MB"], ["Interfaces", "USB 2.0 High-Speed, USB Host, Ethernet 10/100 Mbps, RS-232"], ["Opções sem fio", "Bluetooth 4.0 (opcional), Wi-Fi 802.11 b/g/n (opcional)"], ["Construção", "Design clamshell com plástico de parede dupla"], ["Controles", "1 botão Feed, 1 interruptor de energia, 5 LEDs (Online, Erro, Ribbon, Wi-Fi/Bluetooth, Comunicação)"], ["Sensores", "Cabeça aberta, fim de ribbon, reflexivo e transmissivo (ambos ajustáveis)"]] },
      { title: "Acessórios", rows: [["Inclusos", "CD com drivers/utilitário, guia rápido, cabo USB, cabo de alimentação, 2 núcleos de ribbon, fonte externa"], ["Opcionais", "Relógio de tempo real (RTC), buzzer, cortador guilhotina, peeler"]] },
      { title: "Dimensões e condições ambientais", rows: [["Dimensões (L×A×P)", "280 × 190 × 198,3 mm"], ["Peso líquido", "2,7 kg"], ["Fonte", "Externa: AC 100–240 V, 2,5 A → DC 24 V, 2,5 A, 60 W"], ["Normas de segurança", "FCC Classe A, CE Classe A, CCC, BIS, CB"], ...ambient("Conformidade com RoHS, REACH e WEEE")] },
    ],
    config: [
      { title: "Tipo de impressão", desc: "Com ou sem ribbon.", options: ["Térmica direta (sem ribbon)", "Transferência térmica (com ribbon)"] },
      { title: "Cutter", desc: "Corte automático da etiqueta (cortador guilhotina).", options: ["Com cutter", "Sem cutter"] },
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
    highlights: ["Impressão térmica direta e transferência térmica", "Alta performance para grandes volumes", "Estrutura robusta para ambientes industriais", "Suporte a mídias de maior largura e diâmetro"],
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
    highlights: ["Impressão térmica direta de alta velocidade", "Corte automático integrado (guilhotina)", "Compatível com o padrão ESC/POS", "Baixo custo operacional (sem uso de ribbon)"],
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
    short: "Autoatendimento completo com tela de 21,5”, impressoras térmica e de pulseiras, leitores e webcam.",
    description:
      "O Totem PRO é uma solução completa de autoatendimento para otimizar filas, reduzir custos operacionais e melhorar a experiência do cliente. Com alta capacidade de integração e componentes avançados (impressora de pulseiras, impressora de cupons e etiquetas, leitor de QR Code e de digital, webcam Full HD e alto-falante de alta potência), oferece autonomia e agilidade no atendimento em diversos ambientes, em estrutura robusta com proteção contra poeira e líquidos.",
    image: `${P}/totem-pro.jpg`,
    linha: "Pro",
    highlights: ["Impressora térmica integrada com cortador automático de alta durabilidade", "Interface personalizada e intuitiva", "Leitores integrados (QR Code, biometria), webcam Full HD e alto-falantes", "Integração com PDV, ERP e plataformas online"],
    specs: [["Produto", "Totem de Autoatendimento Pro com tela touch e impressora integrada"], ["Aplicações", "Emissão de pulseiras, cupons, etiquetas, autoatendimento, triagem, check-in"], ["Tamanho da tela", "21,5” LCD HD – A+"], ["Resolução", "1920 × 1080 (Full HD), 16:9"], ["Tempo de resposta", "8 ms"], ["Vida útil da tela", "50.000 horas"], ["Tipo de toque", "Capacitivo, 10 pontos, precisão de ±1 mm, conexão USB"], ["CPU", "Intel"], ["Memória RAM", "8 GB"], ["Armazenamento", "SSD 128 GB"], ["Sistema operacional", "Windows ou Android (opcional)"]],
    groups: [
      { title: "Conectividade e portas", rows: [["Rede LAN", "RJ45 (10/100/1000 Mbps)"], ["Wi-Fi / Bluetooth", "IEEE 802.11 b/g/n; Bluetooth 4.0 (opcional)"], ["Energia", "AC 100–240 V ~ 50/60 Hz"]] },
      { title: "Impressora integrada", rows: [["Tipos", "Impressora térmica + impressora de pulseiras hospitalares"], ["Drivers", "ESC/POS"], ["Fonte", "A: 12 × 24 / B: 9 × 17 / Kanji: 24 × 24"], ["Velocidade máxima", "150 mm/s"], ["Espessura do papel", "0,06 – 0,15 mm"], ["Tensão de operação", "24 VDC ± 2,4 V"], ["Vida útil do cabeçote", "100 km (aprox.)"], ["MCBF", "15.000.000 linhas"], ["Dimensões da impressora", "126,9 × 91,9 × 57,5 mm"], ["Corte", "Cortador automático (até 1,5 milhão de cortes)"]] },
      { title: "Recursos adicionais", rows: [["Leitores integrados", "QR Code, impressão digital, webcam Full HD 1080p"], ["Alto-falantes", "Alta potência, áudio multimídia de alta fidelidade"], ["Instalação", "De pé no chão, orientação vertical"], ["Estrutura", "Branco, com vidro temperado de 3 mm"]] },
    ],
    config: [
      { title: "Aplicação", desc: "Onde o totem atua.", options: ["Triagem e check-in", "Emissão de pulseiras", "Emissão de senha e cupons", "Autoatendimento"] },
      { title: "Impressão integrada", desc: "Dois tipos de impressora no mesmo totem.", options: ["Cupons e etiquetas", "Pulseiras hospitalares"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },
  {
    slug: "totem-smart",
    category: "totens",
    name: "Totem SMART",
    short: "Totem compacto de autoatendimento com tela touch, impressora térmica de 80 mm e conformidade ABNT NBR 9050.",
    description:
      "O Totem Smart é uma solução compacta e eficiente de autoatendimento, ideal para operações que precisam de agilidade, praticidade e integração com sistemas de atendimento. Tem tela touchscreen capacitiva responsiva e personalizável, impressora térmica integrada com cortador automático (até 1,5 milhão de cortes), alto-falante de alta potência e design compacto com base personalizável, atendendo à ABNT NBR 9050.",
    image: `${P}/totem-pro.jpg`,
    linha: "Smart",
    highlights: ["Design compacto e funcional", "Impressora térmica integrada de alta velocidade", "Interface touchscreen responsiva", "Conectividade versátil (LAN, Wi-Fi, Bluetooth opcional)"],
    specs: [["Produto", "Totem de Autoatendimento Smart com tela touch e impressora integrada"], ["Aplicações", "Autoatendimento, impressão de bilhetes, consultas, check-in, cupons"], ["Tamanho da tela", "23,6” (disponível de 21,5” a 65”)"], ["Resolução", "1920 × 1080 (Full HD), 16:9"], ["Tempo de resposta", "8 ms"], ["Vida útil da tela", "60.000 horas"], ["Tipo de toque", "Capacitivo (tela PCAP), 10 pontos, precisão de ±1 mm, conexão USB"], ["CPU", "Intel Core i5"], ["Memória RAM", "8 GB"], ["Armazenamento", "SSD 128 GB"], ["Sistema operacional", "Windows"]],
    groups: [
      { title: "Conectividade e portas", rows: [["HDMI / VGA", "HDMI x2 / VGA x1"], ["USB", "USB 2.0 x2 / USB 3.0 x2"], ["Entrada / saída de áudio", "P2 3,5 mm (entrada de microfone / saída de fone)"], ["Rede LAN", "RJ45 (10/100/1000 Mbps)"], ["Wi-Fi", "IEEE 802.11 b/g/n"], ["Energia", "DC, entrada para fonte de alimentação (bivolt)"]] },
      { title: "Impressora integrada", rows: [["Tipo", "Impressora térmica integrada de 80 mm, com corte automático"], ["Drivers", "ESC/POS"], ["Fonte", "A: 12 × 24 / B: 9 × 17 / Kanji: 24 × 24"], ["Velocidade", "250 mm/s"], ["Espessura do papel", "0,06 – 0,15 mm"], ["Tensão de operação", "24 VDC ± 2,4 V"], ["Vida útil do cabeçote", "100 km (aprox.)"], ["MCBF", "15.000.000 linhas"], ["Dimensões da impressora", "126,9 × 91,9 × 57,5 mm"]] },
      { title: "Recursos adicionais", rows: [["Design", "Compacto, com base personalizável e estrutura em metal de alta qualidade, em conformidade com a ABNT NBR 9050"], ["Instalação", "De pé no chão, orientação vertical ou paisagem"], ["Estrutura", "Branco com vidro temperado de superfície"], ["Som", "Estéreo 3D com alto-falante de alta potência"], ["Cores", "Branco; dimensões personalizáveis conforme o projeto"]] },
    ],
    config: [
      { title: "Tamanho da tela", desc: "Opções de tela touch.", options: ['21,5"', '23,6"', '27"', '32"', '43"', '49"', '55"', '65"'] },
      { title: "Instalação", desc: "Orientação do totem.", options: ["Vertical", "Paisagem"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },

  // ================= PDVs =================
  {
    slug: "pdv-hd780pro",
    category: "pdvs",
    name: "PDV HD-780Pro",
    short: "Terminal completo de frente de caixa com Intel Core i3, tela 15,6” e impressora térmica integrada.",
    description:
      "O PDV HD-780Pro é um terminal completo de frente de caixa, projetado para oferecer alta performance, integração e agilidade em operações comerciais. Reúne processador Intel Core i3, impressora térmica integrada de alta velocidade, sistema Android POS gratuito incluso, interface completa de conexões e estrutura robusta para uso contínuo, com suporte de ferro resistente para fixação e teclado físico opcional.",
    image: `${P}/pdv-hd780pro.jpg`,
    linha: "HD-780Pro",
    highlights: ["Processador Intel Core i3 de alto desempenho", "Impressora térmica integrada de alta velocidade", "Sistema Android POS gratuito incluso", "Estrutura robusta para uso contínuo"],
    specs: [["Modelo", "PDV HD780 Pro"], ["Processador", "Intel Core i3 2.4 GHz, 3 MB de cache"], ["Memória RAM", "4 GB DDR3"], ["Armazenamento", "128 GB SSD"], ["Sistema operacional", "Compatível com Windows e Android"], ["Software", "POS gratuito para Android"], ["Interface", "Ethernet, serial, HDMI, 2 USB 3.0, 3 USB 2.0"], ["Alimentação", "Monitor LED 15,6”, CPU integrado e impressora integrada"], ["Extras", "Suporte resistente de ferro para fixação; teclado físico opcional"]],
    groups: [{ title: "Impressora integrada", rows: [["Tipo", "Impressão térmica não fiscal de 80 mm"], ["Corte", "Cortador automático (guilhotina)"], ["Linguagem", "ESC/POS"], ["Velocidade", "250 mm/s"], ["Vida útil", "Longa duração de 150 km"]] }],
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
    short: "Solução eficiente e econômica para frente de caixa, com impressora integrada e Android POS gratuito.",
    description:
      "O PDV HD-280F é uma solução eficiente e econômica para operações de frente de caixa, que mantém desempenho e confiabilidade em ambientes comerciais. Tem excelente custo-benefício, impressora integrada, compatibilidade com Android e Windows, interface completa de conexões e estrutura resistente, com suporte de ferro para fixação, teclado físico opcional e software gratuito Android POS.",
    image: `${P}/pdv-varejo.jpg`,
    linha: "HD-280F",
    highlights: ["Excelente custo-benefício", "Impressora integrada", "Compatível com sistemas Android e Windows", "Interface completa de conexões e estrutura resistente"],
    specs: [["Modelo", "PDV HD-280F"], ["Processador", "Intel Core i3 2.4 GHz, 3 MB de cache"], ["Memória RAM", "4 GB DDR3"], ["Armazenamento", "128 GB SSD"], ["Sistema operacional", "Compatível com Windows e Android"], ["Software", "POS gratuito para Android"], ["Interface", "Ethernet, serial, HDMI, 2 USB 3.0, 2 USB 2.0"], ["Alimentação", "Monitor LED 15,6”, CPU integrado e impressora integrada"], ["Extras", "Suporte resistente de ferro para fixação; teclado físico opcional"]],
    config: [
      { title: "Sistema operacional", desc: "Software gratuito Android POS.", options: ["Windows", "Android"] },
      { title: "Periféricos", desc: "Opcionais.", options: ["Teclado físico"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },

  // ================= TELAS INTERATIVAS =================
  {
    slug: "tela-interativa-43",
    category: "telas-interativas",
    name: 'Tela Interativa 43"',
    short: "Interatividade e comunicação com máximo aproveitamento de espaço: Full HD e multitoque de 24 pontos.",
    description:
      "A Tela Interativa 43” é a solução ideal para ambientes que exigem interatividade, comunicação eficiente e otimização de espaço, combinando tecnologia touchscreen com alta qualidade de imagem. Tem multitoque com até 24 pontos simultâneos, resolução Full HD, design compacto para ambientes reduzidos e conectividade completa (HDMI, USB, Wi-Fi e Bluetooth), com recursos de sinalização digital.",
    image: `${P}/tela-interativa-43.jpg`,
    linha: '43"',
    highlights: ["Tela touchscreen com alta precisão de toque", "Multitoque com até 24 pontos simultâneos", "Resolução Full HD (1920x1080)", "Conectividade completa (HDMI, USB, Wi-Fi e Bluetooth)"],
    specs: [["Produto", "Tela Interativa com Sinalização Digital"], ["Tamanho", "43 polegadas, 16:9"], ["Resolução", "1920 × 1080 (Full HD)"], ["Tipo de toque", "Infravermelho (Touch IR), 24 pontos"], ["Precisão do toque", "±1 mm"], ["Tempo de resposta", "≤10 ms (toque) / 8 ms (painel)"], ["Brilho e contraste", "450 cd/m²; ≥1200:1"], ["Ângulo de visão", "178° horizontal / 178° vertical"], ["Cores", "16,7 milhões (8 bits)"], ["Luz de fundo", "WLED"], ["Vida útil do painel", "60.000 horas"], ["Vidro frontal", "Vidro temperado de 3 mm"], ["Dimensões visuais", "940,896 (L) × 529,254 (A) mm"], ["Instalação", "Montagem na parede (paisagem ou vertical)"], ["Cor", "Preto"]],
    groups: [
      { title: "Hardware", rows: [["Processador", "Intel i3, 4ª geração"], ["Memória RAM", "8 GB"], ["Armazenamento", "128 GB SSD"], ["Sistema operacional", "Windows 10 (multilíngue)"], ["Idiomas", "Inglês, chinês, espanhol, entre outros"]] },
      { title: "Conectividade e portas", rows: [["USB", "2x USB 2.0 / 2x USB 3.0"], ["Vídeo", "1 saída HDMI; 1 saída VGA"], ["Áudio", "1x saída de fone 3,5 mm / 1x entrada de microfone 3,5 mm"], ["Rede", "1x RJ45 (10/100 Mbps); Wi-Fi 802.11 b/g/n; Bluetooth 4.0 (opcional); 4G opcional"], ["Energia", "AC 100–240 V ~ 50/60 Hz; consumo máximo ≤85 W"]] },
      { title: "Funções e recursos", rows: [["Reprodução", "Automática e em loop"], ["Gestão", "Controle remoto, agendamento de horários, divisão de tela, legenda rolante"], ["Formatos", "MPG, AVI, MP4, MKV, MP3, JPEG, BMP, entre outros"], ["Compatibilidade", "Instalação de software externo"], ["Operação", "24 h por dia / 7 dias por semana; 0 °C a +50 °C; umidade 10–85% RH"], ["Armazenamento", "0 °C a +60 °C"]] },
    ],
    config: [
      { title: "Tamanho", desc: "Este modelo e as versões 4K de maior tamanho.", options: ['43"', '65"', '75"', '86"'] },
      { title: "Instalação", desc: "Montagem na parede.", options: ["Paisagem", "Vertical"] },
      { title: "Contratação", desc: "Como ter o equipamento.", options: ["Outsourcing (comodato)", "Compra"] },
    ],
  },
  {
    slug: "tela-interativa-4k-65-75-86",
    category: "telas-interativas",
    name: 'Tela Interativa 4K 65", 75" e 86"',
    short: "Máxima interatividade e impacto visual: 4K UHD e multitoque de 40 pontos para ambientes profissionais.",
    description:
      "As Telas Interativas de 65”, 75” e 86” foram desenvolvidas para oferecer máxima performance em ambientes corporativos, educacionais e comerciais, combinando tecnologia 4K, alta interatividade e recursos avançados de colaboração. Têm toque infravermelho de alta precisão, multitoque com até 40 pontos simultâneos, resolução 4K UHD, sistema Android/Windows de alta performance e conectividade completa com múltiplos dispositivos.",
    image: `${P}/tela-interativa-43.jpg`,
    linha: '65" a 86"',
    highlights: ["Touch IR de alta precisão, até 40 pontos simultâneos", "Resolução 4K UHD (3840x2160)", "Sistema Android / Windows com alta performance", "65” padrão corporativo, 75” impacto e presença, 86” experiência imersiva premium"],
    specs: [["Produto", "Tela Interativa com Sinalização Digital"], ["Tamanhos", '65", 75" e 86"'], ["Resolução", "3840 × 2160 (4K UHD), 16:9"], ["Tipo de toque", "Infravermelho (Touch IR), 40 pontos"], ["Precisão do toque", "≤1 mm"], ["Tempo de resposta", "10 ms"], ["Modo de sensor", "Dedo, caneta, mão com luvas ou outro meio sensível ao toque"], ["Material da superfície", "Vidro antirreflexo temperado de 4 mm"], ["Brilho", '65" e 75": 350 cd/m²; 86": 400 cd/m² (automático conforme o ambiente)'], ["Contraste", "≥4000:1"], ["Ângulo de visão", "178° horizontal / 178° vertical"], ["Instalação", "Montagem na parede (paisagem ou vertical)"], ["Part numbers", "65”: FITT-V65H6D; 75”: FITT-V75H6D; 86”: FITT-V86H6D"]],
    groups: [
      { title: "Hardware", rows: [["Processador", "Intel i5 / i7, 4 núcleos"], ["Memória RAM", "4 GB / 8 GB DDR4"], ["Armazenamento", "SSD M.2 NVMe 128 GB / 256 GB"], ["Sistema operacional", "Windows 10 Pro"], ["Placa gráfica", "UHD Graphics 630, H.265, 4K"], ["Som", "2 × 15 W"]] },
      { title: "Conectividade e portas", rows: [["USB", "2 portas USB 2.0 e 4 portas USB 3.0"], ["Vídeo", "1 HDMI e 1 DisplayPort"], ["Rede", "1 RJ45; Wi-Fi integrada; Bluetooth 5.0 embarcado; suporte a roteamento"], ["OPS", "1 porta"]] },
      { title: "Funções e condições de operação", rows: [["Compatibilidade", "Windows, Linux, Android, macOS"], ["Calibração", "Gratuita, com suporte técnico via fabricante"], ["Atualização remota", "Suportada"], ["Operação", "24 h por dia / 7 dias por semana; 0 °C a +50 °C; umidade 10–85% RH"]] },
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
const SEG = {
  hosp: "hospitalar-e-saude", farm: "farmacia", lab: "laboratorios-e-diagnostico",
  log: "logistica-armazens-distribuicao-e-transporte", ind: "industria", var: "varejo-supermercados-e-conveniencia",
  ali: "alimentos-bebidas-e-restaurantes", hot: "hotelaria-eventos-e-entretenimento", edu: "educacao-e-bibliotecas",
  ativ: "controle-de-ativos-e-patrimonio",
};
/** Nichos (segmentos), "Mercados atendidos" e catálogos em PDF de cada produto, conforme os catálogos validados. */
const EXTRA: Record<string, { usosExtra?: string[]; segmentos: string[]; mercados: string[]; catalogos: { label: string; file: string }[] }> = {
  "pulseira-premium-adulto": { segmentos: [SEG.hosp], mercados: ["Hospitais e clínicas particulares", "Unidades de pronto atendimento (UPAs)", "Clínicas de exames laboratoriais", "Ambulatórios de grandes empresas"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-pulseira-premium.pdf" }] },
  "pulseira-premium-infantil": { segmentos: [SEG.hosp], mercados: ["Hospitais e clínicas pediátricas", "Unidades de pronto atendimento (UPAs)", "Clínicas de exames laboratoriais", "Ambulatórios de empresas com atendimento infantil"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-pulseira-premium-infantil.pdf" }] },
  "pulseira-premium-neonatal": { segmentos: [SEG.hosp], mercados: ["Hospitais e maternidades", "Clínicas especializadas em pediatria e neonatologia", "UTIs neonatais", "Centros de parto humanizado"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-pulseira-neonatal.pdf" }] },
  "pulseira-soft": { segmentos: [SEG.hosp, SEG.hot, SEG.lab, SEG.ind], mercados: ["Hospitais e clínicas particulares", "Maternidades e UTIs", "Clínicas de exames laboratoriais", "Ambulatórios de grandes empresas", "Eventos, festivais e shows", "Parques, piscinas e controle de acesso", "Indústria (controle de visitantes)"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-pulseira-soft.pdf" }] },
  "pulseira-cartucho": { segmentos: [SEG.hosp], mercados: ["Hospitais e clínicas de grande porte", "Laboratórios de análises clínicas", "Ambulatórios empresariais"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-pulseira-cartucho.pdf" }] },
  "pulseira-classificacao-em-rolo": { segmentos: [SEG.hosp, SEG.hot, SEG.lab, SEG.ind], mercados: ["Unidades de pronto atendimento (UPAs)", "Setores de emergência hospitalar", "Clínicas de pronto-socorro", "Eventos, festivais e shows", "Parques, piscinas e controle de acesso", "Indústria (controle de visitantes)"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-pulseira-classificacao-rolo.pdf" }] },
  "pulseira-em-folhas": { segmentos: [SEG.hosp, SEG.hot, SEG.lab, SEG.ind], mercados: ["Hospitais e clínicas de grande porte", "Laboratórios de análises clínicas", "Ambulatórios empresariais", "Eventos, festivais e shows", "Parques, piscinas e controle de acesso", "Indústria (controle de visitantes)"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-pulseira-classificacao-folha.pdf" }] },
  "pulseira-folha-autismo": { segmentos: [SEG.hosp], mercados: ["Hospitais e clínicas", "Unidades de pronto atendimento (UPAs) e triagem", "Ambulatórios empresariais", "Controle de acesso e visitantes"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-pulseira-classificacao-folha.pdf" }] },
  "pulseira-folha-doencas-ocultas": { segmentos: [SEG.hosp], mercados: ["Hospitais e clínicas", "Unidades de pronto atendimento (UPAs) e triagem", "Ambulatórios empresariais", "Controle de acesso e visitantes"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-pulseira-classificacao-folha.pdf" }] },
  "pulseira-pronto-atendimento": { segmentos: [SEG.hosp], mercados: ["Unidades de pronto atendimento (UPAs)", "Setores de emergência hospitalar", "Clínicas de pronto-socorro"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-pulseira-dia.pdf" }] },
  "etiqueta-aviso": { segmentos: [SEG.ind, SEG.lab, SEG.log], mercados: ["Produtos químicos", "Industrial", "Laboratório", "Logística"], catalogos: [{ label: "Baixar catálogo", file: "Catalogo_-_Etiquetas.pdf" }] },
  "etiqueta-inflamavel": { segmentos: [SEG.ind, SEG.lab, SEG.log], mercados: ["Produtos químicos", "Industrial", "Laboratório", "Logística"], catalogos: [{ label: "Baixar catálogo", file: "Catalogo_-_Etiquetas.pdf" }] },
  "etiqueta-medicamentos": { segmentos: [SEG.farm, SEG.hosp], mercados: ["Farmácia", "Medicamentos", "Hospitalar"], catalogos: [{ label: "Baixar catálogo", file: "Catalogo_-_Etiquetas.pdf" }] },
  "etiqueta-tag-de-mala": { segmentos: [SEG.hot, SEG.log], mercados: ["Remessa", "Hotelaria e turismo", "Logística"], catalogos: [{ label: "Baixar catálogo", file: "Catalogo_-_Etiquetas.pdf" }] },
  "etiqueta-vestuario": { segmentos: [SEG.var, SEG.ind], mercados: ["Vestuário", "Confecção", "Varejo"], catalogos: [{ label: "Baixar catálogo", file: "Catalogo_-_Etiquetas.pdf" }] },
  "etiqueta-bopp": { segmentos: [SEG.ali, SEG.farm, SEG.hosp, SEG.lab], mercados: ["Alimentos", "Bebidas", "Cosméticos", "Farmácia", "Hospitalar", "Laboratório", "Remessa"], catalogos: [{ label: "Baixar catálogo", file: "Catalogo_-_Etiquetas.pdf" }] },
  "etiqueta-couche": { segmentos: [SEG.log, SEG.var], mercados: ["Código de barras", "Controle interno", "Logística", "Promocional"], catalogos: [{ label: "Baixar catálogo", file: "Catalogo_-_Etiquetas.pdf" }] },
  "etiqueta-poliester": { segmentos: [SEG.ativ, SEG.ind, SEG.lab], mercados: ["Ativo fixo", "Patrimônio", "Industrial", "Produtos químicos"], catalogos: [{ label: "Baixar catálogo", file: "Catalogo_-_Etiquetas.pdf" }] },
  "ribbon-cera": { segmentos: [SEG.log, SEG.var, SEG.ind], mercados: [], catalogos: [{ label: "Baixar catálogo", file: "catalogo-ribbon-cera.pdf" }] },
  "ribbon-misto": { segmentos: [SEG.log, SEG.hosp, SEG.ind, SEG.ativ], mercados: [], catalogos: [{ label: "Baixar catálogo", file: "catalogo-ribbon-misto.pdf" }] },
  "ribbon-resina": { segmentos: [SEG.hosp, SEG.lab, SEG.ind, SEG.ativ], mercados: [], catalogos: [{ label: "Baixar catálogo", file: "catalogo-ribbon-resina.pdf" }] },
  "embalagem-unitarizacao": { segmentos: [SEG.farm, SEG.hosp], mercados: ["Hospitais", "Farmácias hospitalares", "Centros de distribuição"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-unitarizacao.pdf" }, { label: "Especificações da embalagem", file: "embalagem-de-unitarizacao_1.pdf" }] },
  "compatibilidade-sisnacmed": { segmentos: [SEG.farm, SEG.hosp], mercados: ["Hospitais", "Farmácias hospitalares", "Centros de distribuição"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-unitarizacao.pdf" }] },
  "compatibilidade-mea-modul": { segmentos: [SEG.farm, SEG.hosp], mercados: ["Hospitais", "Farmácias hospitalares", "Centros de distribuição"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-unitarizacao.pdf" }] },
  "impressora-de-pulseira-gs2208d": { segmentos: [SEG.hosp, SEG.lab, SEG.hot, SEG.ind], mercados: ["Hospitais e clínicas", "Laboratórios e diagnóstico", "Pronto atendimento e UPA", "Centros médicos e ambulatórios", "Eventos e controle de acesso", "Hotelaria e resorts", "Parques e entretenimento", "Indústria (controle de visitantes)"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-impressora-pulseira-gs2208d.pdf" }] },
  // usosExtra: etiqueta também no hospital (identificação de medicamentos), aprovado pelo Marcos (v132)
  "impressora-de-etiqueta-ga2408t": { usosExtra: ["Hospital e clínica"], segmentos: [SEG.log, SEG.ind, SEG.var, SEG.lab, SEG.farm], mercados: ["Logística e armazéns", "Indústria", "Varejo", "Laboratórios", "Farmacêutico", "Distribuição"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-impressora-etiqueta-ga2408t.pdf" }] },
  "impressora-industrial-gi2408t": { segmentos: [SEG.ind, SEG.log], mercados: ["Indústria pesada", "Logística e centros de distribuição", "Produção em larga escala", "Automotivo", "Químico"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-impressora-industrial-gi2408t.pdf" }] },
  "epson-workforce-pro-wf-m5899": { segmentos: [SEG.hosp, SEG.edu, SEG.ind, SEG.var], mercados: ["Escritórios e grupos de trabalho", "Hospitalar", "Escolas e universidades", "Órgãos públicos", "Indústria (setor administrativo)", "Varejo (back office)"], catalogos: [] },
  "epson-workforce-pro-wf-m5399": { segmentos: [SEG.hosp, SEG.edu, SEG.ind, SEG.var], mercados: ["Escritórios e grupos de trabalho", "Hospitalar", "Escolas e universidades", "Órgãos públicos", "Indústria (setor administrativo)", "Varejo (back office)"], catalogos: [] },
  "epson-workforce-pro-wf-c5890": { segmentos: [SEG.hosp, SEG.edu, SEG.ind, SEG.var], mercados: ["Escritórios e grupos de trabalho", "Hospitalar", "Escolas e universidades", "Órgãos públicos", "Indústria (setor administrativo)", "Varejo (back office)"], catalogos: [] },
  "impressora-de-cupom-wp80c": { segmentos: [SEG.var, SEG.ali, SEG.farm], mercados: ["Varejo", "Restaurantes", "Farmácias", "Supermercados", "Conveniência"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-impressora-cupom-wp80c_1.pdf" }] },
  "totem-pro": { segmentos: [SEG.var, SEG.farm, SEG.hosp, SEG.ali, SEG.hot, SEG.edu], mercados: ["Varejo", "Supermercados", "Farmácias", "Hospitais", "Fast-food e restaurantes", "Hotelaria", "Bibliotecas"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-totem-pro_1.pdf" }] },
  "totem-smart": { segmentos: [SEG.var, SEG.farm, SEG.hosp, SEG.ali, SEG.hot, SEG.edu], mercados: ["Varejo", "Supermercados", "Farmácias", "Hospitais", "Fast-food e restaurantes", "Hotelaria", "Bibliotecas"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-totem-smart_1.pdf" }] },
  "pdv-hd780pro": { segmentos: [SEG.ali, SEG.var], mercados: ["Restaurantes", "Varejo", "Lojas", "Supermercados", "Food service"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-pdv-pro.pdf" }] },
  "pdv-hd280f": { segmentos: [SEG.var, SEG.ali], mercados: ["Pequeno varejo", "Restaurantes", "Lojas de conveniência", "Quiosques"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-pdv.pdf" }] },
  "tela-interativa-43": { segmentos: [SEG.hosp, SEG.edu, SEG.var], mercados: ["Clínicas e consultórios", "Escolas e salas de aula", "Recepção e atendimento", "Varejo e comunicação digital"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-tela-43.pdf" }] },
  "tela-interativa-4k-65-75-86": { segmentos: [SEG.edu, SEG.hosp, SEG.var], mercados: ["Empresas e salas de reunião corporativas", "Instituições de ensino e universidades", "Centros de treinamento", "Hospitais e centros médicos", "Varejo e comunicação digital"], catalogos: [{ label: "Baixar catálogo", file: "catalogo-tela-grande.pdf" }] },
};
export const PRODUCTS: Product[] = RAW.map((raw) => ({ ...raw, ...EXTRA[raw.slug], ...(GALLERY[raw.slug] ? { gallery: GALLERY[raw.slug], image: GALLERY[raw.slug][0] } : {}) })).map((p) =>
  INSUMOS.has(p.category)
    ? p
    : {
        ...p,
        marca: undefined,
        description: p.description.replace(/ da Camasso/g, ""),
        specs: p.specs.filter(([k]) => k !== "Fabricante" && k !== "Fornecedor"),
      },
);
