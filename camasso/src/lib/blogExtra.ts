/**
 * Complemento dos artigos antigos do blog (v141): seções e perguntas a mais, para nenhum ficar raso.
 * Mesma regra do blog: número e material só do catálogo.
 */
import type { BlogSection } from "./blog";

type Extra = { body: BlogSection[]; faq: { q: string; a: string }[] };

export const EXTRA: Record<string, Extra> = {
  "pulseiras-autismo-e-doencas-ocultas": { body: [], faq: [
    { q: "A pulseira dá direito a prioridade?", a: "O direito vem da lei, não da pulseira. Ela só ajuda a equipe a perceber a necessidade sem a pessoa precisar explicar." },
    { q: "Preciso mostrar laudo para usar?", a: "Quem define é cada serviço. A recomendação é oferecer com discrição e não exigir explicação na frente de outras pessoas." },
  ] },
  "como-escolher-a-pulseira-de-identificacao-do-paciente": { body: [
    { h: "Compare os modelos", table: { head: ["Situação", "Modelo", "Duração mínima"], rows: [["Internação de adulto", "Premium Adulto", "10 dias"], ["Pele sensível, idoso", "Soft", "5 dias"], ["Criança", "Premium Infantil", "10 dias"], ["Recém-nascido", "Premium Neonatal", "10 dias"], ["Consulta e emergência", "DIA", "1 dia"], ["Impressora ZD510 ou HC100", "Cartucho", "10 dias"]] } },
  ], faq: [
    { q: "Um hospital precisa de mais de um modelo?", a: "Quase sempre. O comum é ter um para internação, um para pronto atendimento e os de criança e recém-nascido, quando há pediatria e maternidade." },
    { q: "Posso usar a mesma impressora para todos?", a: "Para os de impressão térmica direta em rolo, sim, dentro da largura aceita. A DIA pede ribbon e o cartucho pede ZD510 ou HC100." },
  ] },
  "pulseira-premium-por-que-dura-10-dias": { body: [
    { h: "Como fazer a pulseira durar", list: ["Seque o pulso antes de colocar.", "Feche o lacre em uma parte lisa, sem dobrar a ponta.", "Deixe folga de um dedo entre a pulseira e a pele.", "Confira a leitura do código no banho e na troca de plantão."] },
    { h: "Quando trocar antes", p: ["Troque se o nome não estiver legível, se o código não ler ou se o braço inchar. A pulseira nova precisa ser conferida com o paciente, como na admissão."] },
  ], faq: [
    { q: "Pode molhar no banho?", a: "Pode. A Premium resiste a água, álcool, suor e produtos de higiene hospitalar." },
    { q: "Ela existe em outras cores?", a: "Sim, são 7 opções. Para identificar o paciente, a branca é a mais usada." },
  ] },
  "pulseira-neonatal-identificacao-do-recem-nascido": { body: [
    { h: "Na rotina da maternidade", list: ["Coloque a pulseira ainda na sala de parto, antes de separar mãe e bebê.", "Prefira o tornozelo, que solta menos.", "Confira a pulseira da mãe e a do bebê toda vez que ele voltar para o quarto.", "Revise o ajuste nos primeiros dias, porque o peso do bebê muda."] },
  ], faq: [
    { q: "O que escrever se o bebê ainda não tem nome?", a: "O costume é usar o nome da mãe junto com o prontuário do bebê. Siga o protocolo da maternidade." },
    { q: "A pulseira de ursinho serve para identificar o sexo?", a: "Não deve ser usada para isso. O modelo é estético; a identificação está nos dados impressos." },
  ] },
  "identificacao-de-criancas-pulseira-infantil": { body: [
    { h: "Infantil e adulto, lado a lado", table: { head: ["", "Infantil", "Adulto"], rows: [["Medida", "20 x 210 mm", "24 x 270 mm"], ["Área de impressão", "20 x 150 mm", "24 x 110 mm"], ["Duração mínima", "10 dias", "10 dias"], ["Cores", "Branco", "7 opções"]] } },
    { h: "Como colocar sem choro", list: ["Mostre a pulseira para a criança antes.", "Peça ao responsável para confirmar os dados em voz alta.", "Use o braço que não vai receber o acesso.", "Corte a sobra depois do lacre, sem ponta dura."] },
  ], faq: [
    { q: "Até que idade usar a infantil?", a: "O que decide é o tamanho do pulso, não a idade. Se o lacre fecha com folga de um dedo, ela serve." },
    { q: "A criança consegue tirar?", a: "O fechamento é inviolável: para tirar é preciso cortar, e ela não fecha de novo." },
  ] },
  "pulseira-soft-conforto-na-internacao": { body: [
    { h: "Soft ou Premium?", table: { head: ["", "Soft", "Premium"], rows: [["Ponto forte", "Conforto", "Resistência"], ["Duração mínima", "5 dias", "10 dias"], ["Medida", "24 x 270 mm", "24 x 270 mm"], ["Impressão", "Térmica direta", "Térmica direta"]] } },
    { h: "Para quem oferecer primeiro", p: ["Idosos, pacientes com pele fina e quem reclama da borda da pulseira. Como a medida é a mesma da Premium Adulto, a equipe pode manter os dois rolos e escolher na admissão."] },
  ], faq: [
    { q: "E se a internação passar de 5 dias?", a: "Planeje a troca e confira os dados de novo com o paciente. Se for uma internação longa, a Premium evita essa troca." },
    { q: "A Soft precisa de ribbon?", a: "Não. A impressão é térmica direta." },
  ] },
  "pulseira-em-folha-eventos-parques-e-piscinas": { body: [
    { h: "Ideias de uso das cores", list: ["Uma cor por dia, para ninguém entrar com a pulseira de ontem.", "Uma cor por área: pista, camarote, equipe e imprensa.", "Uma cor para menores de idade, conferida no bar.", "Uma cor por horário, em piscinas e brinquedos com limite de pessoas."] },
    { h: "Antes do evento", p: ["Imprima um lote de teste e leia o QR Code com o mesmo celular da portaria. Separe as folhas por cor em caixas marcadas e leve uma reserva para erro e perda."] },
  ], faq: [
    { q: "Dá para imprimir na impressora do escritório?", a: "A folha é compatível com impressoras a laser e térmicas. Faça um teste com uma folha antes do lote." },
    { q: "Serve para um festival de três dias?", a: "A duração indicada é de 1 dia. Para vários dias, use a Soft ou a de classificação em rolo." },
  ] },
  "pulseira-dia-no-pronto-atendimento": { body: [
    { h: "O caminho no pronto atendimento", list: ["O paciente chega e confirma nome completo e data de nascimento.", "A recepção imprime a pulseira e coloca no pulso.", "A triagem confere os dados e define a prioridade.", "Se houver internação, a DIA é trocada por uma pulseira em BOPP."] },
    { h: "Papel ou BOPP?", p: ["A DIA é feita 100% em papel e dura no mínimo 1 dia. A Premium é de BOPP e dura no mínimo 10. Usar a mais resistente em quem fica duas horas é gasto sem retorno; usar a de papel em quem interna gera troca e risco."] },
  ], faq: [
    { q: "A pulseira de papel pode molhar?", a: "Evite. Para banho ou contato com líquido, use um modelo em BOPP." },
    { q: "Qual é a medida?", a: "24 x 270 mm, com área de impressão de 24 x 110 mm, igual à Premium Adulto." },
  ] },
  "pulseira-em-cartucho-troca-rapida": { body: [
    { h: "Os três tamanhos", table: { head: ["Tamanho", "Medida"], rows: [["Adulto", "25 x 279 mm"], ["Infantil", "25 x 177,8 mm"], ["Neonatal", "25 x 152 mm"]] } },
    { h: "Cartucho ou rolo?", p: ["Se você já tem ZD510 ou HC100, o cartucho é o caminho natural. Se vai montar a estrutura agora, compare: o rolo funciona em mais modelos de impressora e dá mais liberdade para trocar de equipamento no futuro."] },
  ], faq: [
    { q: "O cartucho serve em outra impressora?", a: "Não. A compatibilidade é exclusiva com os modelos ZD510 e HC100." },
    { q: "Tem opção de cor?", a: "Sim, são 7 opções." },
  ] },
  "bopp-couche-ou-poliester-qual-etiqueta-escolher": { body: [
    { h: "Tabela rápida", table: { head: ["Material", "Ambiente", "Durabilidade", "Ribbon"], rows: [["Couché", "Interno e seco", "Baixa a média", "Cera"], ["BOPP", "Frio, umidade, líquido", "Média a alta", "Misto ou resina"], ["Poliéster", "Calor, poeira, externo", "Muito alta", "Resina"]] } },
    { h: "Três perguntas antes de comprar", list: ["A etiqueta vai encostar em água, óleo ou produto químico?", "Quanto tempo ela precisa ficar legível?", "A superfície é lisa, curva ou áspera?"] },
  ], faq: [
    { q: "O BOPP rasga?", a: "Muito menos que o papel, porque é um filme plástico." },
    { q: "Posso usar um só material para tudo?", a: "Pode, mas paga mais do que precisa. Caixa de estoque não precisa do material de um tambor químico." },
  ] },
  "termica-direta-ou-transferencia-termica": { body: [
    { h: "Lado a lado", table: { head: ["", "Térmica direta", "Transferência térmica"], rows: [["Usa ribbon", "Não", "Sim"], ["Insumos", "Só a etiqueta", "Etiqueta e ribbon"], ["Uso comum", "Envio, cupom, pulseira", "Estoque, patrimônio, laboratório"], ["Cuidado", "Calor e sol escurecem", "Combinar ribbon e material"]] } },
    { h: "Como saber qual é a sua", p: ["Passe a unha com força na etiqueta em branco. Se aparecer um risco escuro, ela é térmica direta. Se nada acontecer, ela precisa de ribbon."] },
  ], faq: [
    { q: "Uma impressora faz os dois?", a: "Algumas sim, como a GA-2408T e a GI-2408T. A GS-2208D, de pulseiras, é só térmica direta." },
    { q: "Etiqueta térmica direta desbota?", a: "Ela pode escurecer ou perder contraste com calor, sol e tempo. Para guardar por muitos meses, use transferência térmica." },
  ] },
  "etiquetas-para-refrigeracao-e-umidade": { body: [
    { h: "Cole antes de gelar", p: ["Etiqueta não gosta de superfície molhada. Sempre que der, aplique com o produto seco e em temperatura ambiente, pressione por alguns segundos e só depois leve para o frio."] },
    { h: "O que o catálogo indica", table: { head: ["Aplicação", "Subtipo", "Ribbon"], rows: [["Alimentos em freezer", "Fosco acrílico 22g, fosco borracha, branco brilhante", "Resina"], ["Bebidas geladas", "Transparente, fosco acrílico 22g", "Resina"], ["Hospitalar", "Branco brilhante, fosco acrílico 30g, autoclave", "Resina"]] } },
  ], faq: [
    { q: "Por que a etiqueta de papel solta no freezer?", a: "O papel absorve a umidade, enruga e perde contato com a superfície. O BOPP é plástico e não absorve água." },
    { q: "Posso usar ribbon de cera no freezer?", a: "Não é o indicado. O catálogo recomenda resina, que resiste a atrito e umidade." },
  ] },
  "etiquetas-de-patrimonio-por-que-poliester": { body: [
    { h: "O que imprimir", list: ["Número do patrimônio, em letra grande.", "Código de barras ou QR Code com o mesmo número.", "Nome da empresa ou do órgão.", "Setor, só se o bem não mudar de lugar."] },
    { h: "Como evitar retrabalho no inventário", p: ["Defina um lugar fixo para cada tipo de bem: canto superior direito do monitor, lateral da mesa, tampa do notebook. Quem confere com o leitor ganha tempo quando já sabe para onde olhar. Limpe a superfície com álcool antes de colar."] },
  ], faq: [
    { q: "Etiqueta de poliéster serve em área externa?", a: "Sim. Para ativo fixo, o catálogo indica ambiente interno e externo, com durabilidade muito alta." },
    { q: "Qual a diferença entre cromo fosco e branco?", a: "O cromo fosco parece uma plaqueta de metal. O branco brilhante dá mais contraste para o leitor." },
  ] },
  "etiquetas-para-logistica-e-codigo-de-barras": { body: [
    { h: "Por que o leitor não lê", list: ["Barra clara: aumente a temperatura ou troque o ribbon.", "Linha branca no meio: limpe a cabeça de impressão.", "Código curto demais: aumente a largura das barras.", "Etiqueta na quina da caixa: cole em uma face plana."] },
    { h: "Qual impressora acompanha o ritmo", p: ["Para bancada de expedição, a GA-2408T imprime até 203 mm por segundo. Para galpão, a GI-2408T aceita rolo de até 203 mm de diâmetro, com menos parada para troca."] },
  ], faq: [
    { q: "Etiqueta de envio precisa de ribbon?", a: "Não obrigatoriamente. Como dura poucos dias, muita operação usa térmica direta, sem ribbon." },
    { q: "Couché aguenta umidade?", a: "Pouco. Se a caixa vai passar por câmara fria ou chuva, use BOPP." },
  ] },
  "ribbon-de-cera-misto-ou-resina": { body: [
    { h: "Tabela de comparação", table: { head: ["", "Cera", "Misto", "Resina"], rows: [["Velocidade", "Alta", "Média", "Média"], ["Resistência a risco", "Baixa", "Média", "Alta"], ["Resistência química", "Muito baixa", "Média", "Alta"], ["Material", "Papel", "Papel e plástico", "Plástico"]] } },
    { h: "Ribbon errado custa caro", p: ["O barato vira retrabalho quando a etiqueta chega apagada no cliente. E o caro sobra quando a caixa só precisa durar até a entrega. Escolha pelo destino da etiqueta, não pelo preço do rolo."] },
  ], faq: [
    { q: "Como guardar o ribbon?", a: "Entre 5 °C e 35 °C, com umidade de 20% a 80%, longe do sol." },
    { q: "Qual ribbon dura mais na etiqueta?", a: "O de resina, com durabilidade de longo prazo, segundo o catálogo." },
  ] },
  "quando-o-ribbon-de-resina-e-indispensavel": { body: [
    { h: "Lista rápida: use resina se…", list: ["A etiqueta vai no freezer ou encosta em líquido.", "O produto é químico, inflamável ou corrosivo.", "A peça passa por calor ou atrito.", "O dado precisa ser lido daqui a anos, como em patrimônio.", "A etiqueta de roupa vai para a máquina de lavar."] },
    { h: "Ajuste a impressora", p: ["A resina precisa de mais energia para fixar. Comece com velocidade menor e aumente a temperatura aos poucos, até o texto sair cheio e não riscar com a unha."] },
  ], faq: [
    { q: "Posso usar resina em papel?", a: "Não compensa. A resina se fixa em superfície lisa e sintética; no papel, a cera resolve com menos custo." },
    { q: "Existe ribbon de resina branco?", a: "Sim. O catálogo traz as cores preta e branca." },
  ] },
  "como-combinar-etiqueta-e-ribbon": { body: [
    { h: "Combinações do catálogo", table: { head: ["Etiqueta", "Ribbon indicado"], rows: [["Couché", "Cera"], ["BOPP em ambiente seco", "Misto"], ["BOPP com frio, água ou líquido", "Resina"], ["Poliéster", "Resina"], ["Nylon resinado", "Resina"]] } },
    { h: "Teste em um minuto", list: ["Imprima cinco etiquetas e espere esfriar.", "Passe a unha e depois um pano úmido.", "Leia o código com o leitor.", "Se borrar, ajuste a temperatura. Se continuar, suba um tipo de ribbon."] },
  ], faq: [
    { q: "O ribbon precisa ter a mesma largura da etiqueta?", a: "Ele deve ser um pouco mais largo, para proteger a cabeça de impressão. Confirme a medida com a nossa equipe." },
    { q: "Pulseira também usa ribbon?", a: "Algumas. A Pulseira DIA, de papel, usa. A Premium e a Soft são de impressão térmica direta." },
  ] },
  "o-que-e-unitarizacao-de-medicamentos": { body: [
    { h: "O caminho da dose", list: ["A farmácia recebe a caixa e registra lote e validade.", "O equipamento separa e embala cada unidade.", "A embalagem recebe nome, dose, lote, validade e código.", "A enfermagem confere a pulseira e a dose antes de administrar."] },
    { h: "Por que o código de barras importa", p: ["Com a dose e a pulseira identificadas, o leitor compara os dois na hora. Se o medicamento não é daquele paciente, o sistema avisa antes da aplicação."] },
  ], faq: [
    { q: "Unitarizar é o mesmo que fracionar?", a: "São ideias próximas. Unitarizar é deixar cada dose em sua própria embalagem identificada, pronta para um paciente." },
    { q: "Preciso de uma máquina?", a: "As embalagens da Camasso são feitas para equipamentos Opuspac, SisnacMed e Mea Modul." },
  ] },
  "como-escolher-a-medida-da-embalagem-de-unitarizacao": { body: [
    { h: "Erros comuns na escolha", list: ["Medir só a largura e esquecer a altura do frasco.", "Usar uma medida única para tudo e desperdiçar filme.", "Não reservar espaço para o código de barras.", "Escolher sem conferir a largura aceita pelo equipamento."] },
  ], faq: [
    { q: "Qual medida serve para comprimido?", a: "A de 60 x 60 mm, para comprimido em blister." },
    { q: "Consigo unitarizar um kit?", a: "Sim. A de 90 x 180 mm é indicada para kit de vários produtos." },
  ] },
  "embalagens-compativeis-opuspac-sisnacmed-mea-modul": { body: [
    { h: "Tabela de compatibilidade", table: { head: ["Equipamento", "Material", "Espessura", "Abertura"], rows: [["Opuspac: Opus 30G, 30X, 30E e AIVAK Pro", "BOPP", "30 micras", "Abre-fácil"], ["SisnacMed: Totalpack e Unidose", "PEBD", "130 micras", "Serrilha lateral"], ["Mea Modul: MU2000 e MU3000", "PET/PE", "40 micras", "Abre-fácil"]] } },
    { h: "Antes de pedir", p: ["Anote o modelo que está na plaqueta do equipamento, a medida em uso e o consumo por mês. Com esses três dados, a proposta sai certa na primeira vez. Se trocou de equipamento há pouco tempo, peça uma amostra para testar a selagem."] },
  ], faq: [
    { q: "Posso usar a embalagem de um equipamento em outro?", a: "Não é recomendado. Cada equipamento sela um tipo de filme, em uma temperatura e largura próprias." },
    { q: "Qual ribbon usar na embalagem?", a: "A impressão é por transferência térmica. A nossa equipe indica o ribbon conforme o seu equipamento." },
  ] },
  "impressora-de-pulseiras-o-que-considerar-no-hospital": { body: [
    { h: "Onde colocar as impressoras", list: ["Recepção e internação, para a pulseira sair com o paciente presente.", "Pronto atendimento, junto da triagem.", "Maternidade, perto da sala de parto.", "Um ponto de reserva, para troca durante a noite."] },
    { h: "Perguntas para o fornecedor", list: ["Qual a largura mínima e máxima da pulseira?", "Ela funciona com o meu sistema?", "Quem conserta e em quanto tempo?", "Tem equipamento de reserva no contrato?"] },
  ], faq: [
    { q: "Qual largura de pulseira a GS-2208D aceita?", a: "Ela trabalha com mídia de 18 a 65 mm de largura, em rolo de até 127 mm de diâmetro." },
    { q: "Dá para alugar?", a: "Sim. No outsourcing, atendido no estado de São Paulo, a impressora vai com manutenção e suporte." },
  ] },
  "impressora-de-etiquetas-com-ou-sem-cutter": { body: [
    { h: "Compare pela rotina", table: { head: ["Sua rotina", "Melhor escolha"], rows: [["Etiqueta contínua, de tamanho variável", "Com cutter"], ["Uma etiqueta por atendimento, entregue na mão", "Com cutter"], ["Rolo já recortado, aplicado na hora", "Sem cutter"], ["Lote grande, guardado em rolo", "Sem cutter"]] } },
    { h: "Cuidados com a lâmina", p: ["O cortador é do tipo guilhotina. Evite cortar em cima da cola e limpe o resíduo de adesivo com frequência. Configure no driver o corte a cada etiqueta ou só no fim do lote."] },
  ], faq: [
    { q: "Posso colocar o cutter depois?", a: "Ele é um item opcional da GA-2408T. Fale com a nossa equipe para avaliar a sua impressora." },
    { q: "O cutter corta pulseira?", a: "A GA-2408T é uma impressora de etiquetas. Para pulseiras, o modelo é a GS-2208D." },
  ] },
  "impressora-desktop-ou-industrial": { body: [
    { h: "Comparação direta", table: { head: ["", "GA-2408T", "GI-2408T"], rows: [["Tipo", "Mesa", "Industrial"], ["Velocidade", "Até 203 mm/s", "Até 203 mm/s"], ["Rolo máximo", "127 mm", "203 mm"], ["Estrutura", "Plástico de parede dupla", "Base e tampa de metal"], ["Peso", "2,7 kg", "9,65 kg"]] } },
    { h: "Sinais de que é hora de mudar", list: ["A equipe troca o rolo várias vezes no turno.", "A impressora fica em lugar com poeira ou vibração.", "A fila de etiquetas atrasa a expedição.", "O conserto virou rotina."] },
  ], faq: [
    { q: "A industrial imprime mais rápido?", a: "A velocidade é a mesma nos dois modelos. O ganho da industrial está no rolo maior e na estrutura." },
    { q: "As duas usam ribbon?", a: "Sim. As duas imprimem por transferência térmica e também por térmica direta." },
  ] },
  "impressora-de-cupom-80-mm-e-corte-automatico": { body: [
    { h: "O que conferir antes de instalar", list: ["Porta: USB, serial ou rede.", "Sistema: Windows, Linux, Android ou Mac.", "Comando ESC/POS no seu programa de vendas.", "Gaveta de dinheiro ligada na impressora."] },
    { h: "Cupom apagado? Veja a causa", p: ["Papel guardado no calor escurece ou perde contraste. Falhas sempre na mesma linha costumam ser sujeira na cabeça de impressão: desligue, espere esfriar e limpe com álcool isopropílico."] },
  ], faq: [
    { q: "Ela usa tinta?", a: "Não. A impressão é térmica direta: basta a bobina de papel térmico de 80 mm." },
    { q: "Serve para a cozinha do restaurante?", a: "Sim, para imprimir pedidos. Deixe longe de vapor e gordura." },
  ] },
  "como-o-totem-de-autoatendimento-reduz-filas": { body: [
    { h: "O que o totem não resolve", p: ["Cadastro com erro, convênio recusado e pessoa com dificuldade de leitura ainda precisam de atendente. O bom projeto mantém alguém por perto nas primeiras semanas e um botão claro para chamar ajuda."] },
    { h: "Como começar", list: ["Escolha um só serviço, como senha ou check-in.", "Meça o tempo de fila antes e depois.", "Use poucas telas, com letra grande.", "Só então inclua novos serviços."] },
  ], faq: [
    { q: "O totem funciona com o meu sistema?", a: "Ele se integra a PDV, ERP e plataformas online. Conte qual sistema você usa para a equipe confirmar." },
    { q: "Precisa de internet?", a: "Precisa de rede para conversar com o seu sistema. Os totens têm porta de rede e opção de Wi-Fi." },
  ] },
  "totem-pro-ou-totem-smart": { body: [
    { h: "Compare os dois", table: { head: ["", "PRO", "Smart"], rows: [["Tela", "21,5”", "23,6” (de 21,5” a 65”)"], ["Impressão", "Cupom e pulseira", "Cupom de 80 mm"], ["Leitores", "QR Code e digital", "Não informado no catálogo"], ["Sistema", "Windows ou Android", "Windows"], ["Memória e disco", "8 GB e SSD de 128 GB", "8 GB e SSD de 128 GB"]] } },
  ], faq: [
    { q: "Qual é o melhor para hospital?", a: "O PRO, se o totem vai imprimir a pulseira no check-in. Para emitir só senha, o Smart atende." },
    { q: "Dá para alugar?", a: "Sim, em outsourcing no estado de São Paulo, com manutenção e suporte." },
  ] },
  "como-escolher-um-pdv-para-frente-de-caixa": { body: [
    { h: "Compare os modelos", table: { head: ["", "HD-780Pro", "HD-280F"], rows: [["Processador", "Intel Core i3", "Intel Core i3"], ["Memória e disco", "4 GB e SSD de 128 GB", "4 GB e SSD de 128 GB"], ["Portas USB", "5", "4"], ["Tela", "15,6”", "15,6”"], ["Impressora", "Integrada", "Integrada"]] } },
    { h: "Pense no balcão", list: ["Conte os acessórios: leitor, balança, gaveta e teclado.", "Meça o espaço, com a tela na altura dos olhos.", "Confirme se o seu sistema roda em Windows ou Android.", "Deixe a troca de bobina fácil para quem está no caixa."] },
  ], faq: [
    { q: "O PDV emite cupom fiscal?", a: "No HD-780Pro, a impressora integrada é não fiscal. A emissão de nota depende do sistema de vendas que você usa." },
    { q: "Preciso pagar pelo programa?", a: "Os dois modelos trazem um software POS gratuito para Android. Você também pode usar o seu sistema." },
  ] },
  "telas-interativas-para-reunioes-aulas-e-treinamentos": { body: [
    { h: "Compare as telas", table: { head: ["", "43”", "65”, 75” e 86”"], rows: [["Resolução", "Full HD", "4K UHD"], ["Toque simultâneo", "24 pontos", "40 pontos"], ["Sistema", "Windows 10", "Windows 10 Pro"], ["Uso típico", "Recepção, consultório, sala pequena", "Reunião, aula, auditório"]] } },
    { h: "Antes de instalar", list: ["Confira se a parede aguenta o peso.", "Deixe tomada e ponto de rede atrás da tela.", "Evite janela de frente para o vidro.", "Pense na altura de quem vai escrever."] },
  ], faq: [
    { q: "Precisa de computador separado?", a: "Não. As telas já têm processador, memória e sistema." },
    { q: "Pode ficar na vertical?", a: "Sim. Os modelos aceitam montagem em paisagem ou na vertical." },
  ] },
  "outsourcing-de-equipamentos-quando-vale-a-pena": { body: [
    { h: "Quando comprar é melhor", p: ["Se você usa pouco, tem equipe técnica própria e uma parada não atrapalha ninguém, comprar pode sair mais em conta. O outsourcing compensa quando o equipamento não pode parar."] },
    { h: "O que levar para a conversa", list: ["Quantos equipamentos e em quais endereços.", "Quantas etiquetas, pulseiras ou páginas por mês.", "Qual sistema precisa conversar com eles.", "O que mais dá problema hoje."] },
  ], faq: [
    { q: "O que está incluído?", a: "Equipamento em comodato, manutenção preventiva e corretiva, troca de peças e equipamentos e suporte técnico." },
    { q: "Atende fora de São Paulo?", a: "O outsourcing é só no estado de São Paulo. Insumos e venda de equipamentos vão para todo o Brasil." },
  ] },
  "custos-escondidos-na-compra-de-equipamentos": { body: [
    { h: "Faça a conta do ano", table: { head: ["Custo", "Pergunta"], rows: [["Peças", "Quanto gastou com cabeça de impressão e rolo?"], ["Mão de obra", "Quantas visitas técnicas pagou?"], ["Parada", "Quantas horas o setor ficou sem imprimir?"], ["Estoque", "Quanto insumo venceu ou não serviu?"], ["Tempo da equipe", "Quem cuida de abrir chamado e cobrar?"]] } },
    { h: "Compare no mesmo prazo", p: ["Some a compra e tudo o que vem depois dela e divida pelos meses de uso. Só então compare com a mensalidade. Comparar o preço da nota com a parcela do mês dá sempre a resposta errada."] },
  ], faq: [
    { q: "O equipamento alugado entra no patrimônio?", a: "No comodato, o equipamento continua sendo do fornecedor. Confirme o tratamento contábil com o seu contador." },
    { q: "Posso misturar compra e outsourcing?", a: "Pode. Muita empresa compra o que usa pouco e contrata o que não pode parar." },
  ] },
};
