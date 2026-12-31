/**
 * Descrição completa de cada produto (v141): texto próprio, sem modelo repetido entre páginas.
 * Só dados do catálogo. Produto novo precisa de uma entrada aqui (senão usa o texto genérico de productCopy.ts).
 */
import type { Block } from "./productCopy";

export const PRODUCT_TEXT: Record<string, Block[]> = {
  // ============================== PULSEIRAS ==============================
  "pulseira-premium-adulto": [
    { h: "Para internações de vários dias", p: ["Quem fica internado toma banho, troca de leito, passa por exame e higieniza as mãos o tempo todo. A Premium Adulto foi feita para continuar legível no meio disso: é de BOPP, resiste a água, álcool e suor e dura no mínimo 10 dias. Na maioria das internações, uma pulseira acompanha o paciente da entrada até a alta."] },
    { h: "O que cabe na impressão", p: ["A área de impressão é de 24 x 110 mm, logo depois do lacre. Dá para colocar nome completo, data de nascimento, nome da mãe, prontuário e código de barras sem apertar a letra."] },
    { h: "Branca ou colorida", p: ["Para identificar o paciente, a branca é a mais usada, porque dá contraste para a leitura. As outras cores ajudam a separar setores ou sinalizar um cuidado, conforme o protocolo do hospital."] },
    { h: "Quando escolher outra", p: ["Se o paciente fica só algumas horas, a Pulseira DIA custa menos. Se a queixa é de incômodo na pele, a Soft é mais macia. Se a impressora é ZD510 ou HC100, o formato é o cartucho."] },
  ],
  "pulseira-premium-infantil": [
    { h: "Feita para o pulso da criança", p: ["A Premium Infantil mede 20 x 210 mm: é mais estreita e mais curta que a de adulto. Isso evita sobra de material, que a criança puxa, morde ou enrosca. O material é macio e flexível, e o ajuste acompanha pulsos de tamanhos diferentes."] },
    { h: "Banho, suor e brincadeira", p: ["Resiste a água, álcool, suor e produtos de higiene hospitalar por no mínimo 10 dias. O lacre é inviolável: se alguém tirar a pulseira, ela não fecha de novo."] },
    { h: "Dados que ajudam na pediatria", p: ["A área de 20 x 150 mm é comprida e recebe o nome da criança, o nome da mãe ou do responsável, a data de nascimento e o código. Como a criança nem sempre consegue dizer o próprio nome, a pulseira é a principal conferência antes de um medicamento."] },
    { h: "Para bebês", p: ["Em recém-nascidos, use a Premium Neonatal, que tem formato próprio e pode ir no tornozelo."] },
  ],
  "pulseira-premium-neonatal": [
    { h: "Um formato diferente das outras", p: ["Ela tem uma parte larga, onde ficam os dados, e uma tira fina que dá a volta no tornozelo ou no pulso do bebê. A área de impressão tem 40 mm, só nessa parte larga."] },
    { h: "O bebê e a mãe na mesma rotina", p: ["Na maternidade, a pulseira do recém-nascido leva os dados da mãe e o prontuário do bebê. Quando o bebê volta do exame ou do banho, a equipe compara as duas pulseiras antes da entrega."] },
    { h: "Pele sensível", p: ["O material é suave e leve, e o formato evita apertos e irritação. Mesmo assim, o ajuste precisa ser revisto, porque o peso do bebê muda nos primeiros dias."] },
    { h: "Três modelos", p: ["Branco, ursinho rosa e ursinho azul. A escolha é estética: quem identifica o bebê são os dados impressos."] },
  ],
  "pulseira-soft": [
    { h: "Conforto primeiro", p: ["Idosos, pacientes com a pele fina e quem dorme de lado sentem a borda da pulseira. A Soft tem superfície macia e leve para incomodar menos em internações de média e longa duração."] },
    { h: "Quanto ela dura", p: ["A duração mínima é de 5 dias, metade da Premium. Em internações mais longas, planeje a troca e confira os dados de novo com o paciente na hora de substituir."] },
    { h: "Fora do hospital", p: ["Por ser confortável, também é usada em eventos de mais de um dia, parques, piscinas e controle de visitantes na indústria. São 7 opções de cor para separar os grupos."] },
    { h: "Impressão", p: ["É térmica direta, sem ribbon, com área de 24 x 110 mm. A medida de 24 x 270 mm é a mesma da Premium Adulto, então as duas podem ser usadas na mesma impressora de pulseiras."] },
  ],
  "pulseira-cartucho": [
    { h: "Só para ZD510 e HC100", p: ["Este é o primeiro ponto a conferir. O cartucho encaixa apenas nesses dois modelos de impressora. Se a sua é outra, o formato certo é o rolo ou a folha."] },
    { h: "Troca em segundos", p: ["As pulseiras vêm dentro do cartucho, sem rolo solto para alinhar. Quem está na recepção troca sem abrir a impressora por completo, o que ajuda em plantões com muita gente usando o mesmo equipamento."] },
    { h: "Três tamanhos", p: ["Adulto com 25 x 279 mm, infantil com 25 x 177,8 mm e neonatal com 25 x 152 mm. Mantenha um cartucho de cada tamanho por ponto de impressão em hospitais que atendem todas as idades."] },
    { h: "Resistência", p: ["O material é BOPP, com adesivo inviolável e duração mínima de 10 dias. Resiste a água, álcool e ao manuseio durante a internação."] },
  ],
  "pulseira-classificacao-em-rolo": [
    { h: "O alerta escrito, não só a cor", p: ["Nem todo mundo no plantão lembra o que cada cor quer dizer. Por isso a classificação vem impressa e repetida ao longo da pulseira: alergia, risco de queda, restrição de membro, risco nutricional, não reanimar, risco de fuga ou alerta."] },
    { h: "Estreita, para usar junto com a de identificação", p: ["Com 15 mm de largura, ela divide o pulso com a pulseira branca do paciente sem cobrir os dados. A de identificação diz quem é; a de classificação diz qual cuidado tomar."] },
    { h: "Na triagem e na internação", p: ["Na emergência, a cor mostra a prioridade. No leito, avisa sobre o risco. Como cada hospital define as suas cores, o texto e a cor podem ser ajustados ao seu protocolo."] },
    { h: "Eventos e parques", p: ["O mesmo rolo separa pista, camarote e equipe, ou o dia de acesso. Resiste a água e suor e dura no mínimo 10 dias."] },
  ],
  "pulseira-em-folhas": [
    { h: "Muitas pulseiras de uma vez", p: ["A folha traz várias pulseiras lado a lado. Você imprime o lote antes do evento ou do plantão, destaca e entrega. É a opção mais prática quando o texto é igual para todo mundo ou quando a fila chega de uma vez."] },
    { h: "Aceita impressora a laser", p: ["É compatível com impressoras a laser e térmicas, então dá para começar sem comprar uma impressora de pulseiras. O material é similar a Tyvek, um papel sintético leve."] },
    { h: "29 cores para organizar", p: ["Dá para usar uma cor por setor, por dia, por idade ou por tipo de ingresso. A arte pode ter logo, texto e QR Code. O lacre fica sempre branco."] },
    { h: "Para um dia", p: ["A duração indicada é de 1 dia. Para hóspedes, internados ou eventos longos, prefira um modelo em rolo."] },
  ],
  "pulseira-folha-autismo": [
    { h: "Para a equipe reconhecer de longe", p: ["Barulho, luz forte e espera longa podem ser difíceis para uma pessoa com autismo. A estampa de quebra-cabeça avisa a recepção, a triagem e a segurança de que aquele atendimento pede mais calma, sem precisar explicar em voz alta."] },
    { h: "Como oferecer", p: ["O uso é opcional. O melhor é perguntar à pessoa ou ao responsável, em particular, se quer a pulseira. Ela não substitui documento nem laudo."] },
    { h: "O que combinar com a equipe", p: ["A pulseira só ajuda se todos souberem o que fazer: falar de forma direta, avisar antes de tocar, reduzir a espera e permitir o acompanhante."], },
    { h: "Formato", p: ["Vem em folha, com 18 x 240 mm, lacre branco inviolável e estampa até a ponta. O uso é de 1 dia, ideal para consulta, exame e pronto atendimento."] },
  ],
  "pulseira-folha-doencas-ocultas": [
    { h: "Quando a dificuldade não aparece", p: ["Surdez parcial, epilepsia, fibromialgia e muitas outras condições não são visíveis. O girassol é o símbolo nacional das deficiências ocultas e pede uma coisa simples: mais tempo e paciência no atendimento."] },
    { h: "O mesmo desenho do cordão", p: ["Quem já conhece o cordão de girassol reconhece a pulseira. Ela é útil para quem chegou sem o cordão ou não pode usar nada no pescoço durante um exame."] },
    { h: "Na recepção", p: ["Deixe a folha à mão e um aviso discreto no balcão, para a pessoa pedir se quiser. Treine a equipe para perguntar “como posso ajudar?” em vez de pedir explicações sobre a condição."] },
    { h: "Formato", p: ["São pulseiras de 18 x 240 mm em folha, com girassóis sobre fundo verde, lacre branco inviolável e uso de 1 dia."] },
  ],
  "pulseira-pronto-atendimento": [
    { h: "O tempo de uma consulta", p: ["Em UPA, emergência e pronto-socorro, a maioria das pessoas vai embora no mesmo dia. A DIA é de papel, com duração mínima de 1 dia: identifica durante todo o atendimento sem pagar pela resistência de uma pulseira de internação."] },
    { h: "Espaço para os dados", p: ["Ela tem a mesma largura da Premium, 24 mm, e a mesma área de impressão de 24 x 110 mm. Se o paciente for internado, basta imprimir a pulseira nova com os mesmos dados."] },
    { h: "Use com ribbon", p: ["A impressão é por transferência térmica. Confira se a impressora trabalha com ribbon e mantenha os dois insumos no estoque."] },
    { h: "Cuidados", p: ["Por ser papel, evite molhar. Se a pessoa vai tomar banho ou ficar em observação por mais tempo, troque por um modelo em BOPP."] },
  ],

  // ============================== ETIQUETAS ==============================
  "etiqueta-bopp": [
    { h: "Plástico no lugar do papel", p: ["O BOPP é um filme plástico. Por isso não enruga na geladeira, não rasga com o manuseio e aguenta contato com água, suor e condensação. É a etiqueta para produto que sai do freezer, para o frasco do banheiro e para a rotina do hospital."] },
    { h: "Aparência", p: ["Existe em branco brilhante, fosco, prata e transparente. O transparente deixa a embalagem aparecer e é usado em bebidas e cosméticos. O prata dá destaque sem precisar de rótulo de alumínio."] },
    { h: "O ribbon faz diferença", p: ["Use resina quando houver água, frio ou atrito. O misto atende ambiente seco, como cosméticos e farmácia. A cera é mais indicada para papel."] },
    { h: "Subtipos especiais", p: ["O catálogo inclui versão para autoclave, tag térmico e duplo liner para remessa. Diga onde a etiqueta vai ser colada e a equipe indica o subtipo."] },
  ],
  "etiqueta-couche": [
    { h: "A etiqueta do dia a dia", p: ["Couché é papel com acabamento liso, que dá boa definição para código de barras. É a escolha econômica para caixa, prateleira, estoque e promoção, sempre em lugar seco."] },
    { h: "Fixa ou removível", p: ["O adesivo acrílico e o de borracha são para fixar. O removível sai com mais facilidade, bom para preço promocional e controle temporário. O tag de 150 g não tem cola e vai pendurado."] },
    { h: "Impressão rápida", p: ["Com ribbon de cera, a impressora trabalha em velocidade alta e com pouca energia. É a combinação mais comum em expedição."] },
    { h: "Onde não usar", p: ["Em freezer, banheiro, área externa ou perto de produto químico. Nesses casos, o BOPP e o poliéster duram mais e evitam reetiquetar."] },
  ],
  "etiqueta-poliester": [
    { h: "Para durar tanto quanto o bem", p: ["Patrimônio e ativo fixo são conferidos uma vez por ano, às vezes por muitos anos. O poliéster tem durabilidade muito alta, em ambiente interno e externo, e mantém o número legível no inventário seguinte."] },
    { h: "Prata ou branco", p: ["O cromo fosco tem aparência de plaqueta metálica e combina com móveis e computadores. O branco brilhante dá mais contraste para ler o código de barras de longe."] },
    { h: "Na indústria", p: ["Aguenta alta temperatura e poeira, então serve para máquina, motor, quadro elétrico e peça em processo. Para produto químico, há subtipos em polietileno."] },
    { h: "Antes de colar", p: ["Limpe a superfície com álcool e espere secar. Escolha um ponto plano, longe de alças e tampas, e sempre o mesmo em cada tipo de equipamento: isso acelera o inventário."] },
  ],
  "etiqueta-aviso": [
    { h: "O risco visível antes do contato", p: ["Quem pega um tambor precisa saber o que tem dentro antes de abrir. A etiqueta de aviso traz os símbolos e o texto do seu projeto, em destaque, no próprio recipiente."] },
    { h: "Material para respingo", p: ["O produto químico escorre pela embalagem. Por isso a indicação é poliéster, com subtipos em polietileno e BOPP contracolado, e impressão com ribbon de resina."] },
    { h: "Quem define o conteúdo", p: ["Os símbolos, as frases e as cores seguem a ficha de segurança do produto e as normas do seu setor. A área de segurança do trabalho da empresa aprova a arte, e a Camasso produz na medida."] },
    { h: "Tamanho", p: ["Pense na distância de leitura: um tambor visto do corredor pede uma etiqueta bem maior que a de um frasco de bancada."] },
  ],
  "etiqueta-inflamavel": [
    { h: "Losango vermelho, reconhecido na hora", p: ["A chama sobre fundo vermelho é o aviso de líquido inflamável em tambores, galões, frascos e caixas. Ela orienta quem transporta, quem armazena e quem atende uma emergência."] },
    { h: "Onde colar", p: ["Em uma face lisa e visível, nunca sobre a tampa ou por cima de outra etiqueta. Em caixas, repita em mais de um lado, porque a pilha esconde a frente."] },
    { h: "Resistente ao próprio produto", p: ["O catálogo indica poliéster para contato com líquidos, com ribbon de resina e durabilidade alta. Papel comum mancha e perde a cor justamente quando há vazamento."] },
    { h: "Combine com outros avisos", p: ["Muitos produtos têm mais de um risco. Dá para montar o conjunto com símbolos de corrosivo, tóxico ou perigoso ao meio ambiente na mesma arte."] },
  ],
  "etiqueta-medicamentos": [
    { h: "Informação que evita troca", p: ["Remédios diferentes vêm em frascos parecidos. Uma etiqueta com nome e dose em letra grande, lote, validade e código de barras diminui a chance de pegar o errado na prateleira."] },
    { h: "Material para a farmácia", p: ["Para ambiente seco, o catálogo indica BOPP fosco borracha ou prata brilho, com ribbon misto e durabilidade média. Se o frasco vai para a geladeira, a resina é a melhor escolha."] },
    { h: "Fracionou, etiquetou", p: ["Sempre que o medicamento sai da embalagem original, a identificação precisa ir junto. Para comprimidos e ampolas, a embalagem de unitarização já recebe os dados impressos."] },
    { h: "Medida", p: ["Meça a parte reta do frasco. Etiqueta maior que a área plana dobra na curva e o leitor não consegue ler o código."] },
  ],
  "etiqueta-tag-de-mala": [
    { h: "Pendurada, não colada", p: ["A tag vai presa na alça, sem cola na mala. É fácil de colocar, fácil de ler e sai sem deixar marca."] },
    { h: "Dois materiais", p: ["O BOPP térmico aguenta manuseio e umidade, bom para transporte e remessa. O couché de 150 g é firme, mais econômico e indicado para lugar seco, como a guarda de bagagem do hotel."] },
    { h: "O que imprimir", p: ["Nome, destino, número do volume e código de barras. Em hotel, vale incluir o número da reserva e a data de saída, para achar a mala sem abrir uma por uma."] },
    { h: "Outros usos", p: ["Serve também para sacolas de evento, peças em conserto, chaves e lotes em estoque, onde colar uma etiqueta não é opção."] },
  ],
  "etiqueta-vestuario": [
    { h: "Feita para ir à máquina", p: ["A etiqueta de composição fica na roupa durante toda a vida útil da peça. O nylon resinado aguenta lavagens e calor, e o ribbon de resina mantém o texto legível."] },
    { h: "O que costuma ir nela", p: ["Composição do tecido, tamanho, instruções de lavagem e dados do fabricante. Confira a exigência do seu produto com quem cuida da parte regulatória da confecção."] },
    { h: "Imprima na sua produção", p: ["Com impressora de transferência térmica, você muda o tamanho e a composição a cada lote, sem estocar milhares de etiquetas prontas de cada modelo."] },
    { h: "Costura", p: ["Ela não é adesiva: vai costurada. Deixe uma margem sem texto na parte que entra na costura."] },
  ],

  // ============================== RIBBONS ==============================
  "ribbon-cera": [
    { h: "Velocidade e economia", p: ["A cera derrete entre 65 °C e 70 °C, a menor temperatura entre os três ribbons. A impressora trabalha mais rápido e gasta menos energia, o que faz diferença em quem imprime etiqueta o dia todo."] },
    { h: "Combina com papel", p: ["Couché, papel velino e papel transtérmico são porosos e seguram bem a cera. A impressão sai nítida e com bom contraste para o leitor."] },
    { h: "O limite dela", p: ["Risca com facilidade e tem resistência muito baixa a produtos químicos. Se a etiqueta vai atritar no transporte ou encostar em álcool, suba para o misto."] },
    { h: "Teste rápido", p: ["Imprima, espere alguns segundos e passe o dedo com força. Se a tinta sair do papel, aumente um pouco a temperatura no driver antes de trocar de ribbon."] },
  ],
  "ribbon-misto": [
    { h: "O meio do caminho", p: ["Mistura cera e resina. Resiste melhor a atrito e umidade que a cera, sem o custo e a energia que a resina pede. Para quem usa mais de um tipo de etiqueta na mesma impressora, evita ficar trocando de ribbon."] },
    { h: "Papel e plástico", p: ["Funciona em couché, papel sintético, BOPP, polipropileno e polietileno. É a indicação do catálogo para farmácia e remessa."] },
    { h: "Onde rende mais", p: ["Etiqueta de caixa que passa por esteira, produto manuseado na loja, controle de ativos em área coberta e hospital em uso moderado."] },
    { h: "Quando não basta", p: ["Contato com produto químico, atrito forte e calor constante pedem resina, que tem resistência alta nos três pontos."] },
  ],
  "ribbon-resina": [
    { h: "Para impressão que não pode sumir", p: ["É o ribbon mais resistente: aguenta calor, atrito e produtos químicos. Em etiqueta de amostra, de patrimônio ou de produto químico, perder o texto significa perder a rastreabilidade."] },
    { h: "Precisa de superfície lisa", p: ["A resina se fixa em BOPP, poliéster, polipropileno, PVC e nylon. Em papel poroso não compensa: custa mais e não mostra a vantagem."] },
    { h: "Preto ou branco", p: ["Além do preto, existe em branco, para imprimir sobre etiqueta escura ou transparente."] },
    { h: "Ajuste da impressora", p: ["Ela pede mais energia e velocidade média. Se a impressão sair falhada, reduza a velocidade e aumente a temperatura aos poucos. Confira também se a cabeça de impressão está limpa."] },
  ],

  // ============================== UNITARIZAÇÃO ==============================
  "embalagem-unitarizacao": [
    { h: "Cada dose com o seu nome", p: ["Ao separar o comprimido da caixa, a informação fica para trás. A embalagem unitária leva nome, dose, lote, validade e código de barras até o leito, e a versão com frente transparente deixa ver o que está dentro."] },
    { h: "Escolha pela medida do item", p: ["60 x 60 mm para comprimido em blister, 60 x 100 mm para ampolas até 3 ml, 70 x 130 mm para frascos até 10 ml, 90 x 150 mm para frasco com ampola e 90 x 180 mm para kits."] },
    { h: "Com tarja ou sem tarja", p: ["A tarja colorida no meio ajuda a separar grupos de medicamentos no olhar, como a tarja preta. Se o hospital já usa outro sistema de sinalização, a versão sem tarja deixa a embalagem limpa."] },
    { h: "Selagem e abertura", p: ["A selagem lateral protege até o uso, com temperatura entre 138 °C e 145 °C. O abre-fácil evita tesoura à beira do leito."] },
  ],
  "compatibilidade-sisnacmed": [
    { h: "Mais espessa", p: ["Os equipamentos SisnacMed trabalham com PEBD, e esta embalagem tem 130 micras. É um filme encorpado, que protege ampolas e frascos no transporte entre a farmácia e o andar."] },
    { h: "Modelos atendidos", p: ["Totalpack e a linha Unidose: 5060, 5060 A2, 50, 50 A2 e 30DX. Antes de pedir, confira o modelo escrito na plaqueta do equipamento."] },
    { h: "Abre pela serrilha", p: ["As serrilhas laterais permitem rasgar com a mão, inclusive com luva. As tarjas coloridas ajudam a farmácia a separar os grupos na dispensação."] },
    { h: "Medidas", p: ["De 50 x 50 mm até 100 x 200 mm. Escolha a menor em que o item entra sem forçar: sobra de filme ocupa espaço na gaveta e no carrinho."] },
  ],
  "compatibilidade-mea-modul": [
    { h: "Filme para MU2000 e MU3000", p: ["Estes equipamentos formam e selam a embalagem a partir do rolo. Por isso o que você compra é o filme, com 157 mm de largura, e não saquinhos prontos."] },
    { h: "Proteção contra a luz", p: ["O PET/PE fotossensível é indicado para medicamentos que precisam ficar protegidos da luz. Confirme na bula quais itens da sua lista têm essa exigência."] },
    { h: "Menos parada para trocar o rolo", p: ["São 893 metros por rolo, com diâmetro de 280 mm. Em farmácias que unitarizam grandes lotes, isso reduz as interrupções."] },
    { h: "Impressão e abertura", p: ["Os dados são impressos por transferência térmica e a embalagem tem abre-fácil e tarja colorida. A selagem é feita no próprio equipamento."] },
  ],

  // ============================== IMPRESSORAS TÉRMICAS ==============================
  "impressora-de-pulseira-gs2208d": [
    { h: "Pequena o bastante para o balcão", p: ["Com 129 mm de largura e 1,35 kg, ela cabe ao lado do computador da recepção, do posto de enfermagem ou do carrinho. É uma impressora só para pulseira, então a de etiqueta fica livre para a farmácia e o laboratório."] },
    { h: "Sem ribbon", p: ["A impressão é térmica direta. O único insumo é o rolo de pulseiras, com largura de 18 a 65 mm e até 127 mm de diâmetro. Ela serve para os modelos em rolo de impressão térmica direta, como a Premium e a Soft."] },
    { h: "Conversa com o seu sistema", p: ["Aceita as linguagens TSPL, EPL, ZPL, ZPL II e DPL. Sistemas hospitalares que já imprimem em outra impressora térmica costumam funcionar com pouca mudança. Vem com USB e Ethernet, e Wi-Fi e Bluetooth são opcionais."] },
    { h: "Pulseira de papel é outra história", p: ["A Pulseira DIA usa ribbon, que esta impressora não tem. Para ela, fale com a equipe sobre um modelo de transferência térmica."] },
  ],
  "impressora-de-etiqueta-ga2408t": [
    { h: "Uma impressora, vários setores", p: ["Ela imprime com ribbon e sem ribbon. De manhã pode fazer etiqueta de envio em térmica direta e, à tarde, etiqueta de BOPP com resina para o laboratório. Basta trocar o insumo."] },
    { h: "Velocidade e definição", p: ["São 203 mm por segundo, com 203 dpi e largura de impressão de 104 mm. É o suficiente para código de barras de produto, etiqueta de envio e texto pequeno legível."] },
    { h: "Com cutter ou sem", p: ["O cortador guilhotina separa cada etiqueta na saída. Vale para etiqueta contínua, de tamanho variável ou entregue na mão do cliente. Se a sua já vem recortada no rolo, a versão sem cutter resolve."] },
    { h: "Quando pensar na industrial", p: ["O rolo máximo é de 127 mm de diâmetro. Se você troca de rolo várias vezes por turno ou o ambiente tem muita poeira, compare com a GI-2408T."] },
  ],
  "impressora-industrial-gi2408t": [
    { h: "Feita para o galpão", p: ["A base é de metal e a tampa tem janela para ver quanto falta de etiqueta sem abrir. São 9,65 kg que não saem do lugar em bancada de expedição ou de linha."] },
    { h: "Rolo grande, menos parada", p: ["Aceita rolo de até 203 mm de diâmetro e ribbon de 450 metros. A velocidade é a mesma da impressora de mesa, 203 mm por segundo. O ganho está em passar mais tempo imprimindo e menos tempo trocando insumo."] },
    { h: "Etiqueta larga", p: ["Trabalha com mídia de 20 a 120 mm e imprime até 104 mm. Atende etiqueta de palete, de caixa, de produto químico e de componente automotivo."] },
    { h: "Relógio e aviso sonoro", p: ["O relógio interno coloca data e hora na etiqueta mesmo sem depender do computador. O buzzer avisa quando algo precisa de atenção, útil em lugar barulhento."] },
  ],
  "impressora-de-cupom-wp80c": [
    { h: "Cupom que sai cortado", p: ["Ela imprime a 200 mm por segundo e corta o papel sozinha, de forma parcial, para o cupom não cair no chão. Em horário de pico, são segundos a menos por cliente."] },
    { h: "No caixa, na cozinha e no totem", p: ["Além do cupom da venda, imprime pedido para a cozinha, senha de atendimento e comprovante. Com 80 mm de largura, cabe mais texto por linha que as de 58 mm."] },
    { h: "Fala a língua do seu sistema", p: ["O comando é ESC/POS, o mais comum em ponto de venda, e há drivers para Windows, Linux, Android e Mac. Ela também abre a gaveta de dinheiro."] },
    { h: "Só papel térmico", p: ["Não usa tinta nem ribbon. O insumo é a bobina de 80 mm. Guarde longe do sol e do calor, porque o papel térmico escurece."] },
  ],

  // ============================== EPSON ==============================
  "epson-workforce-pro-wf-m5899": [
    { h: "Quatro funções para o setor", p: ["Imprime, copia, digitaliza e envia fax. O alimentador puxa 50 folhas de uma vez, frente e verso, para digitalizar contrato, prontuário ou nota sem ficar virando página."] },
    { h: "Só preto, e muito preto", p: ["A bolsa de tinta rende até 40.000 páginas ISO. Em um setor que imprime milhares de páginas por mês, isso significa passar meses sem trocar suprimento. A recomendação é de até 8.300 páginas por mês."] },
    { h: "Sem calor na impressão", p: ["A tecnologia PrecisionCore Heat-Free não precisa aquecer para fixar a tinta, como faz uma laser. Gasta pouca energia e a primeira página não espera a máquina esquentar."] },
    { h: "Para quem é", p: ["Administrativo de hospital, escola, órgão público e escritório que quase não usam cor. Se você precisa de gráfico e apresentação coloridos, veja a WF-C5890."] },
  ],
  "epson-workforce-pro-wf-m5399": [
    { h: "Só imprime, e faz isso bem", p: ["Nem todo setor precisa de scanner. A WF-M5399 é para o ponto que só solta papel: faturamento, expedição, secretaria e receituário. Menos funções significa menos coisa para dar defeito."] },
    { h: "Volume alto sem trocar tinta toda hora", p: ["A bolsa rende até 40.000 páginas ISO em preto. Com três gavetas opcionais, a capacidade chega a 1.830 folhas, quase quatro pacotes de papel."] },
    { h: "Frente e verso", p: ["Faz automático, a 16 páginas ISO por minuto. Em um só lado, são 25 por minuto. Deixar o frente e verso como padrão no computador já reduz bastante o consumo de papel."] },
    { h: "Combine com uma multifuncional", p: ["Uma saída comum é ter uma WF-M5899 para o andar, que digitaliza, e unidades da WF-M5399 nos pontos de mais impressão."] },
  ],
  "epson-workforce-pro-wf-c5890": [
    { h: "Cor sem perder velocidade", p: ["Imprime a 25 páginas ISO por minuto em preto e em cores. Apresentação, gráfico, material de aula e comunicado interno saem no mesmo ritmo do texto."] },
    { h: "Tinta por bolsa", p: ["São até 10.000 páginas ISO em preto e 5.000 em cores. Vale medir a proporção de cor da sua equipe: se quase tudo é preto, um modelo monocromático ao lado economiza a tinta colorida."] },
    { h: "Digitaliza os dois lados", p: ["O alimentador de 50 folhas lê frente e verso. Junto com a tela de 4,3 polegadas, facilita enviar documento digitalizado sem voltar ao computador."] },
    { h: "Para quem é", p: ["Escritórios, escolas, clínicas e lojas que querem uma máquina só para o grupo. A resolução chega a 4.800 x 1.200 dpi."] },
  ],

  // ============================== TOTENS ==============================
  "totem-pro": [
    { h: "Do check-in à pulseira, no mesmo lugar", p: ["O paciente chega, lê o QR Code ou coloca o dedo no leitor, confirma os dados na tela de 21,5 polegadas e já sai com a pulseira impressa. A recepção cuida de quem precisa de ajuda."] },
    { h: "O que já vem dentro", p: ["Impressora térmica de cupom, impressora de pulseiras, leitor de QR Code, leitor de digital, webcam Full HD e alto-falantes. O cortador automático aguenta até 1,5 milhão de cortes."] },
    { h: "Integração", p: ["Tem processador Intel, 8 GB de memória e SSD de 128 GB, com Windows ou Android. Ele se conecta a PDV, ERP e plataformas online. Antes da proposta, conte qual sistema você usa."] },
    { h: "Onde instalar", p: ["Fica em pé, na vertical. Escolha um ponto perto da entrada, com tomada, rede e espaço para uma pessoa em cadeira de rodas se aproximar."] },
  ],
  "totem-smart": [
    { h: "O essencial, em um corpo compacto", p: ["O Smart cuida de senha, consulta, check-in e cupom na tela touch. Se você precisa imprimir pulseira ou ler QR Code e digital, o modelo é o PRO."] },
    { h: "Acessível", p: ["O projeto segue a ABNT NBR 9050, a norma de acessibilidade. Deixe espaço livre na frente para uma pessoa em cadeira de rodas se aproximar."] },
    { h: "Tela no tamanho do lugar", p: ["O padrão é 23,6 polegadas, com opções de 21,5 a 65. Uma tela maior funciona como painel e atendimento ao mesmo tempo."] },
    { h: "Impressão rápida", p: ["A impressora de 80 mm trabalha a 250 mm por segundo, com corte automático. Em uma praça de alimentação, a senha sai antes de o cliente guardar a carteira."] },
  ],

  // ============================== PDVs ==============================
  "pdv-hd780pro": [
    { h: "Tudo em uma peça", p: ["Tela de 15,6 polegadas, computador e impressora de cupom no mesmo corpo. O balcão fica com menos cabo, menos fonte e mais espaço para o cliente."] },
    { h: "Impressora feita para o movimento", p: ["Imprime cupom não fiscal de 80 mm a 250 mm por segundo, corta sozinha e tem vida útil de 150 km de papel. É pensada para caixa que não para."] },
    { h: "Conexões de sobra", p: ["São cinco portas USB, três delas 2.0, além de serial, HDMI e Ethernet. Dá para ligar leitor de código de barras, balança, gaveta e teclado sem usar adaptador."] },
    { h: "Sistema", p: ["Funciona com Windows e Android e traz um software POS gratuito para Android. Se você já tem um sistema de vendas, confirme a compatibilidade com a nossa equipe antes de fechar."] },
  ],
  "pdv-hd280f": [
    { h: "Para começar com o caixa organizado", p: ["É a opção econômica para pequeno varejo, quiosque, conveniência e restaurante. Usa o mesmo processador Intel Core i3 do modelo Pro, com 4 GB de memória e SSD de 128 GB."] },
    { h: "Diferença para o HD-780Pro", p: ["O HD-280F tem quatro portas USB, uma a menos que o Pro. Para quem usa só leitor e teclado, sobra. Para um caixa com balança, gaveta e outros acessórios, o Pro dá mais folga."] },
    { h: "Fixação", p: ["O suporte é de ferro e pode ser fixado no balcão, o que ajuda em lugar com muito movimento. O teclado físico é opcional."] },
    { h: "Venda sem custo de software", p: ["O POS gratuito para Android permite começar a registrar vendas logo depois da instalação. Quem prefere Windows pode usar o próprio sistema."] },
  ],

  // ============================== TELAS ==============================
  "tela-interativa-43": [
    { h: "Cabe onde a grande não cabe", p: ["Com 43 polegadas, vai bem em consultório, recepção, sala de aula pequena e loja. Pode ficar deitada ou em pé, conforme o conteúdo."] },
    { h: "Painel de dia, quadro na reunião", p: ["Ela repete vídeos e imagens sozinha, com horário programado, divisão de tela e legenda. Quando a equipe precisa, vira quadro para escrever e apresentar, com 24 pontos de toque."] },
    { h: "Já vem com computador", p: ["Tem processador Intel i3, 8 GB de memória, SSD de 128 GB e Windows 10. Não precisa de um computador escondido atrás da parede."] },
    { h: "Ligada o dia todo", p: ["Foi feita para operar 24 horas por dia, 7 dias por semana, com painel de 60.000 horas de vida útil e vidro temperado de 3 mm."] },
  ],
  "tela-interativa-4k-65-75-86": [
    { h: "Escolha pelo fundo da sala", p: ["O tamanho certo é o que a última fileira consegue ler. A de 65 polegadas é o padrão para sala de reunião. A de 75 dá presença em sala de aula. A de 86 é para auditório e treinamento com muita gente."] },
    { h: "Várias pessoas escrevendo", p: ["São 40 pontos de toque simultâneos, com precisão de até 1 mm. Aceita dedo, caneta e mão com luva, o que ajuda em hospital e laboratório."] },
    { h: "Imagem e reflexo", p: ["Resolução 4K e vidro antirreflexo de 4 mm. O brilho se ajusta à luz do ambiente, então a tela continua legível perto da janela."] },
    { h: "Funciona com o que você já usa", p: ["Tem Windows 10 Pro embarcado e é compatível com Windows, Linux, Android e macOS. Conecta por HDMI, DisplayPort, Wi-Fi e Bluetooth."] },
  ],
};
