/**
 * Texto que descreve cada foto (alt): serve para leitor de tela e para o Google Imagens (v141).
 * Descreve o que se vê, com o nome do produto. Sem lista de palavras-chave.
 */
const A: Record<string, string[]> = {
  "pulseira-premium-adulto": ["Pulseira hospitalar branca Premium para adulto, aberta, com dados do paciente", "Pulseira hospitalar branca sendo fechada no pulso do paciente", "Lacre da pulseira hospitalar pressionado pela enfermagem", "Leitor de código de barras lendo a pulseira do paciente", "Pulseira hospitalar Premium com nome, nascimento, mãe e prontuário", "Lacre inviolável em zigue-zague da pulseira hospitalar", "Rolo de pulseira hospitalar branca Premium", "Pulseiras hospitalares Premium em sete cores", "Pulseira hospitalar azul e branca no pulso", "Lacre vermelho da pulseira hospitalar Premium"],
  "pulseira-premium-infantil": ["Pulseira de identificação infantil hospitalar, aberta", "Pulseira infantil sendo colocada no pulso de uma criança", "Ajuste da pulseira hospitalar no braço da criança", "Leitor de código de barras na pulseira infantil", "Pulseira infantil com nome da criança e nome da mãe", "Lacre inviolável da pulseira hospitalar infantil", "Rolo de pulseira de identificação infantil"],
  "pulseira-premium-neonatal": ["Pulseira neonatal para recém-nascido, aberta", "Pulseira de identificação no tornozelo do recém-nascido", "Enfermagem colocando a pulseira neonatal no bebê", "Leitura do código de barras na pulseira do bebê", "Mãe e bebê com pulseiras de identificação da maternidade", "Área de dados da pulseira neonatal com RN, nascimento e prontuário", "Ponta da pulseira neonatal com adesivo inviolável", "Rolo de pulseira neonatal"],
  "pulseira-soft": ["Rolo de pulseira hospitalar Soft", "Pulseira Soft sendo colocada no pulso de um paciente internado"],
  "pulseira-cartucho": ["Cartuchos de pulseira hospitalar", "Pulseira de cartucho no pulso do paciente", "Pulseiras de cartucho na mãe e no recém-nascido"],
  "pulseira-classificacao-em-rolo": ["Pulseira amarela de risco de queda, aberta", "Pulseira de risco de queda no pulso do paciente", "Enfermagem fechando a pulseira amarela de risco de queda", "Pulseira de classificação com a frase risco de queda", "Lacre inviolável da pulseira de classificação amarela", "Rolo de pulseira de risco de queda", "Rolos de pulseira de classificação em várias cores", "Pulseiras coloridas de alergia, queda, restrição de membro e outros alertas", "Pulseira vermelha de alergia no pulso do paciente", "Lacre da pulseira de classificação rosa"],
  "pulseira-em-folhas": ["Pulseiras em folha coloridas para eventos e hospitais", "Pulseira em folha verde com QR Code no pulso", "Pulseira em folha verde, aberta", "Folha de pulseiras vermelhas com texto e QR Code", "Folha de pulseiras azuis para impressão em lote", "Lacre branco inviolável da pulseira em folha", "Folhas de pulseira de identificação em cinco cores"],
  "pulseira-folha-autismo": ["Pulseira de autismo com estampa de quebra-cabeça", "Detalhe do lacre branco e do quebra-cabeça na pulseira de autismo", "Três pulseiras de autismo em folha", "Folha inteira de pulseiras de autismo"],
  "pulseira-folha-doencas-ocultas": ["Pulseira de girassol para deficiências ocultas", "Detalhe dos girassóis e do lacre branco da pulseira", "Três pulseiras de girassol em folha", "Folha inteira de pulseiras de girassol"],
  "pulseira-pronto-atendimento": ["Pulseira de papel para pronto atendimento, aberta", "Pulseira de papel sendo colocada no pulso do paciente", "Dados do paciente impressos na pulseira DIA", "Leitor conferindo a pulseira no pronto atendimento", "Pulseira DIA com nome, prontuário e atendimento", "Lacre da pulseira de papel", "Rolo de pulseira de papel DIA"],
  "etiqueta-bopp": ["Etiqueta de BOPP com nome, lote, validade e código de barras", "Etiqueta de BOPP em frasco de xampu", "Etiqueta de BOPP molhada sem perder a impressão", "Rolo de etiquetas de BOPP impressas", "Etiqueta de identificação em bolsa de sangue", "Etiqueta em lata de alimento", "Etiqueta em frasco de produto químico", "Etiqueta em frasco de laboratório", "Bolsas de sangue identificadas com etiqueta"],
  "etiqueta-couche": ["Etiqueta de envio em papel couché com código de barras", "Etiqueta de envio colada em caixa de papelão", "Etiqueta couché soltando do papel de proteção", "Rolo de etiquetas de envio impressas", "Etiqueta de envio em pacote de loja online", "Etiqueta de entrega colada em encomenda", "Etiqueta em tubo de amostra", "Etiqueta amarela de aviso em embalagem de componente eletrônico", "Caixas de papelão com etiqueta de logística"],
  "etiqueta-poliester": ["Etiqueta de patrimônio em poliéster prata com código de barras", "Etiqueta de patrimônio colada em armário de equipamento", "Etiqueta de poliéster em superfície metálica", "Rolo de etiquetas de patrimônio", "Etiqueta técnica em equipamento elétrico", "Etiqueta técnica em fonte de energia", "Etiqueta de autoclave em tubo"],
  "impressora-de-pulseira-gs2208d": ["Impressora de pulseira hospitalar GS-2208D", "Impressora GS-2208D com pulseira saindo pela frente", "Impressora de pulseiras GS-2208D aberta com o rolo", "Conexões da impressora de pulseiras GS-2208D"],
  "impressora-de-etiqueta-ga2408t": ["Impressora de etiqueta adesiva GA-2408T imprimindo", "Impressora de etiquetas GA-2408T de frente", "Impressora GA-2408T aberta com rolo e ribbon", "Conexões da impressora de etiquetas GA-2408T"],
  "impressora-de-etiqueta-ga2408t-cutter": ["Impressora de etiquetas GA-2408T com cutter", "Módulo cutter da impressora GA-2408T"],
  "impressora-industrial-gi2408t": ["Impressora industrial GI-2408T imprimindo etiqueta de envio", "Impressora industrial GI-2408T de frente", "Impressora industrial GI-2408T aberta com ribbon e rolo", "Traseira da impressora industrial GI-2408T"],
  "impressora-de-cupom-wp80c": ["Impressora de cupom WP80C", "Impressora de cupom WP80C de frente", "Impressora WP80C com cupom impresso", "Conexões da impressora de cupom WP80C"],
  "embalagem-unitarizacao": ["Embalagem de unitarização com ampola e tarja preta", "Embalagem para dose unitária na mão, em farmácia hospitalar", "Ampola unitarizada com nome, lote, validade e código de barras", "Farmacêutica separando medicamentos em dose unitária", "Abre-fácil da embalagem de unitarização com tarja preta", "Bobina de embalagem de unitarização com tarja", "Embalagens de unitarização com tarja em sete cores", "Cinco medidas de embalagem de unitarização lado a lado"],
  "compatibilidade-sisnacmed": ["Comprimido em embalagem de unitarização para SisnacMed", "Abertura da embalagem de unitarização com serrilha", "Serrilha lateral da embalagem de PEBD", "Bobina de embalagem para equipamento SisnacMed"],
  "compatibilidade-mea-modul": ["Embalagem de unitarização para Mea Modul com dados do medicamento", "Leitura do código de barras em dose unitária ao lado do leito", "Nome, lote e validade impressos na embalagem unitária", "Bobina de filme PET/PE para Mea Modul"],
  "ribbon-cera": ["Ribbon de cera azul", "Três rolos de ribbon de cera"],
  "ribbon-misto": ["Ribbon misto prateado", "Rolo de ribbon misto sobre a mesa"],
  "ribbon-resina": ["Ribbon de resina dourado", "Rolo de ribbon de resina sobre a mesa"],
  "epson-workforce-pro-wf-c5890": ["Multifuncional colorida Epson WorkForce Pro WF-C5890", "Epson WF-C5890 com gavetas de papel extras", "Epson WF-C5890 com papel na bandeja traseira", "Alimentador de documentos da Epson WF-C5890", "Gaveta de papel da Epson WF-C5890"],
  "epson-workforce-pro-wf-m5399": ["Impressora Epson WorkForce Pro WF-M5399", "Epson WF-M5399 de frente", "Epson WF-M5399 imprimindo", "Painel e saída de papel da Epson WF-M5399", "Epson WF-M5399 com a bandeja aberta"],
  "epson-workforce-pro-wf-m5899": ["Multifuncional Epson WorkForce Pro WF-M5899", "Epson WF-M5899 com alimentador de documentos", "Tela touch da Epson WF-M5899", "Epson WF-M5899 imprimindo em preto e branco"],
  "totem-pro": ["Totem de autoatendimento PRO", "Totem PRO de frente", "Totem PRO com menu de senha e pulseira impressa", "Totem PRO de lado"],
  "totem-smart": ["Totem de autoatendimento Smart", "Totem Smart de frente", "Totem Smart emitindo senha", "Totem Smart de lado"],
  "pdv-hd280f": ["PDV HD-280F com tela touch", "PDV HD-280F de frente", "PDV HD-280F com a venda na tela", "Suporte de ferro do PDV HD-280F"],
  "pdv-hd780pro": ["PDV HD-780Pro com impressora integrada", "PDV HD-780Pro de frente", "PDV HD-780Pro imprimindo o cupom", "PDV HD-780Pro de lado"],
  "tela-interativa-43": ["Tela interativa de 43 polegadas", "Tela de 43 polegadas de frente", "Tela de 43 polegadas chamando senha em consultório", "Tela de 43 polegadas na vertical em recepção"],
  "tela-interativa-4k-65-75-86": ["Tela interativa 4K", "Tela interativa 4K de frente", "Tela interativa 4K com painel de vendas em reunião", "Telas interativas de 65, 75 e 86 polegadas lado a lado"],
};
const SINGLE: Record<string, string> = {
  "etiqueta-bopp-rolo": "Rolo de etiquetas de BOPP em branco",
  "etiqueta-couche-rolo": "Rolo de etiquetas de papel couché em branco",
  "etiqueta-poliester-rolo": "Rolo de etiquetas de poliéster",
  "etiqueta-aviso-1": "Etiquetas de aviso de risco em tambores e extintor",
  "etiqueta-inflamavel-1": "Etiqueta de líquido inflamável ao lado de outros símbolos de risco",
  "etiqueta-medicamentos-1": "Frascos de medicamento com etiqueta",
  "etiqueta-tag-de-mala-1": "Tag de identificação presa na alça da mala",
  "etiqueta-vestuario-1": "Etiqueta de composição costurada em roupa",
  "embalagem-unitarizacao-sem-tarja": "Embalagem de unitarização sem tarja",
  "pulseira-folha-autismo-folha": "Folha inteira de pulseiras de autismo",
  "pulseira-folha-doencas-ocultas-folha": "Folha inteira de pulseiras de girassol",
};

/** Alt de uma foto; sem descrição própria, usa o nome do produto com o número da foto. */
export function altOf(src: string, name: string): string {
  const f = src.split("/").pop()!.replace(/\.\w+$/, "");
  if (SINGLE[f]) return SINGLE[f];
  const m = f.match(/^(.*)-(\d+)$/);
  if (!m) return name;
  return A[m[1]]?.[+m[2] - 1] ?? (m[2] === "1" ? name : `${name}, foto ${m[2]}`);
}
