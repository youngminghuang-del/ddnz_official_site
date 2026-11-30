import type { FreightPhoto } from './FreightPhotoStory';

type FreightCopy = {
  headline: string;
  subheadline: string;
  description?: string;
  photoStory?: {
    title: string;
    entries: (FreightPhoto & {alt: string; caption: string; detail: string})[];
  };
  arrival: string;
  arrivalText?: string;
  preparation: string;
  checks: readonly (readonly [string, string])[];
  equipment: string;
  equipmentBody: string;
  faqTitle: string;
  faqs: readonly (readonly [string, string])[];
  next: string;
  brief: string;
};

export const portugueseCountryFreight: Partial<Record<string, FreightCopy>> = {
  kuwait: {
    headline: 'Frete da China ao Kuwait: estoque em um depósito ou por loja',
    subheadline: 'Compra de vários fornecedores na China? Compare concentrar o estoque em um depósito na Cidade do Kuwait com distribuir lotes para as lojas.',
    description: 'Cote frete da China ao Kuwait para abastecer lojas. Compare entrega em um depósito e distribuição por filial, com custos separados por endereço.',
    arrival: 'Defina o destino das caixas antes da coleta',
    arrivalText: 'Use um endereço de depósito se a sua equipe vai fazer a distribuição local. Para entrega por loja, indique os endereços, os horários em que cada filial aceita mercadoria e os volumes de cada uma.',
    preparation: 'Como organizar um pedido para várias lojas',
    checks: [
      ['Passe a lista de caixas por filial', 'Identifique fornecedor, código do produto, peso e destino em cada volume. Faça a soma por loja para ver se algum endereço precisa de uma segunda viagem.'],
      ['Combine quem separa e confere os lotes', 'Informe se o comprador vai separar no depósito ou precisa desse serviço antes da distribuição. Confirme quem pode assinar o recebimento em cada endereço e como registrar faltas.'],
    ],
    equipment: 'Itens que devem chegar juntos à mesma loja',
    equipmentBody: 'Se a loja depende de uma máquina e de seus acessórios para abrir ou repor o estoque, marque as caixas com o mesmo destino e avise quais volumes precisam ser entregues juntos.',
    faqTitle: 'Dúvidas sobre entrega para várias lojas no Kuwait',
    faqs: [
      ['Posso pedir uma proposta só até o meu depósito?', 'Informe o endereço do depósito e deixe a distribuição por conta da sua equipe. Confirme o horário de descarga e quais custos serão cobrados até a primeira entrega.'],
      ['O que muda no preço quando há várias paradas?', 'Peça que o orçamento separe triagem, transporte a cada loja, espera e nova tentativa quando o local estiver fechado. Compare usando a mesma carga e os mesmos endereços.'],
    ],
    next: 'Cote um depósito ou entregas por filial',
    brief: 'Envie as origens na China, a semana em que as caixas estarão prontas, as quantidades e o endereço de cada entrega. Indique quais volumes podem dividir o mesmo veículo.',
    photoStory: {
      title: 'Como separar, consolidar e conferir os lotes',
      entries: [
        {file:'uk-groupage-loading',width:760,height:980,focus:'center 65%',alt:'Caixas de madeira e paletes fixados dentro de um contêiner',caption:'Carregamento consolidado',detail:'Informe quais paletes seguem juntos e quais precisam ficar acessíveis para a primeira entrega.'},
        {file:'ar-consolidation',width:760,height:878,focus:'center 68%',alt:'Caixas de tamanhos diferentes empilhadas em um contêiner',caption:'Marcação por loja',detail:'Use a mesma marcação na caixa e na lista por filial para facilitar a separação.'},
        {file:'ar-receiving-scan',width:760,height:1189,focus:'center 54%',alt:'Pessoa usando leitor de código ao lado de caixas',caption:'Conferência por endereço',detail:'Combine quem compara as etiquetas com a lista e registra a entrega de cada lote.'},
      ],
    },
  },
  'saudi-arabia': {
    headline: 'Frete da China à Arábia Saudita: equipamentos para cozinhas',
    subheadline: 'Vai montar uma cozinha em Riade? Compare a retirada no terminal indicado em Jidá com a entrega no restaurante. Informe medidas das caixas e condições de descarga.',
    description: 'Cote equipamentos de cozinha da China à Arábia Saudita. Compare retirada em Jidá e entrega em Riade, com descarga e documentos por modelo.',
    arrival: 'Confirme a entrega no restaurante antes de reservar',
    arrivalText: 'Se o orçamento usar Jidá, peça o terminal efetivo e quem retira após a liberação. Para receber no restaurante em Riade, informe endereço, acesso do caminhão e se há espaço para tirar as caixas e levá-las até a área de recebimento.',
    preparation: 'O que conferir antes de fechar a compra e o frete',
    checks: [
      ['Revise as máquinas com o importador', 'Envie modelo, tensão, finalidade e ficha técnica de cada equipamento. Peça ao importador que confirme os documentos aplicáveis antes do embarque.'],
      ['Planeje o dia em que a cozinha recebe a carga', 'Informe as dimensões das caixas, o peso do item mais pesado e se o restaurante tem doca ou equipamento de elevação. Combine horário e ordem de descarga com a equipe da obra.'],
    ],
    equipment: 'Equipamentos e acessórios necessários à instalação',
    equipmentBody: 'Relacione forno, fritadeira, bancada ou outros itens pelo modelo e pelo fornecedor. Marque quais acessórios acompanham cada máquina e diga se alguma caixa não pode ser empilhada.',
    faqTitle: 'Dúvidas sobre a chegada dos equipamentos em Riade',
    faqs: [
      ['O frete até Jidá inclui a entrega em Riade?', 'Veja onde a proposta termina. Se a entrega ao restaurante estiver prevista, peça linhas separadas para retirada do terminal, viagem até Riade, espera e descarga no endereço.'],
      ['Como cotar entrega em um restaurante sem doca?', 'Envie as medidas do acesso, o horário permitido e a maior caixa. Peça que o operador confirme veículo e equipamento de descarga e diga até onde os volumes serão entregues.'],
    ],
    next: 'Cote a retirada no porto ou a entrega no restaurante',
    brief: 'Envie a lista de máquinas da China, a data disponível para coleta, as dimensões das maiores caixas e o endereço final. Diga quem fará a liberação da carga e quem precisa descarregar no restaurante.',
    photoStory: {
      title: 'Embalagem, amarração e descarga dos volumes',
      entries: [
        {file:'cl-origin-container',width:760,height:865,focus:'center 67%',alt:'Contêiner aberto sobre um semirreboque dentro de um armazém',caption:'Preparação para o embarque',detail:'Meça as caixas antes de coletar e indique o volume mais pesado.'},
        {file:'tm-staged-cargo',width:760,height:575,alt:'Caixas de madeira e volumes em uma área de carga coberta',caption:'Caixas prontas para movimentação',detail:'Combine como proteger e içar os volumes que exigem manuseio especial.'},
        {file:'ru-unloading-reference',width:760,height:553,alt:'Equipe movendo caixas entre um contêiner e um veículo de carga',caption:'Espaço para a descarga',detail:'Informe a altura de acesso e se haverá alguém com equipamento de movimentação no local.'},
      ],
    },
  },
  kazakhstan: {
    headline: 'Frete da China ao Cazaquistão: reposição em Almaty',
    subheadline: 'Precisa repor estoque em Almaty? Compare a retirada no terminal ferroviário com a entrega rodoviária ao seu armazém usando a mesma data-limite de recebimento.',
    description: 'Cote frete da China para Almaty, no Cazaquistão. Compare ferrovia até o terminal e rodoviário ao armazém, com prazos e custos por trecho.',
    arrival: 'Confirme quando o estoque estará disponível em Almaty',
    arrivalText: 'Informe a data em que o estoque precisa estar no armazém. Se a proposta terminar no terminal ferroviário, some o tempo para liberação, retirada e transporte local antes de comparar com a entrega rodoviária.',
    preparation: 'O que informar para comparar as duas propostas',
    checks: [
      ['Passe a data de disponibilidade de cada fornecedor', 'Se as fábricas liberarem a mercadoria em dias diferentes, identifique o lote prioritário e a data-limite de recebimento. Pergunte quanto custa aguardar a consolidação ou separar a reposição urgente.'],
      ['Combine o agendamento com o armazém', 'Confirme o endereço, o horário da doca e o contato que recebe os paletes em Almaty. Se o comprador for retirar no terminal, indique quem agenda o veículo local e recebe o aviso de liberação.'],
    ],
    equipment: 'Paletes de estoque e peças de reposição',
    equipmentBody: 'Agrupe a lista de paletes por fornecedor e produto, com peso e dimensões externas. Identifique as caixas que precisam chegar primeiro e confirme se a doca consegue descarregar o palete mais pesado.',
    faqTitle: 'Dúvidas sobre a reposição do estoque em Almaty',
    faqs: [
      ['Como comparar um prazo até o terminal e outro até o armazém?', 'Peça a data prevista de disponibilização no terminal e o tempo para retirar e chegar à doca. Só então compare a previsão de recebimento com a proposta rodoviária.'],
      ['E se uma fábrica atrasar a entrega ao depósito na China?', 'Informe quais itens não podem esperar. Peça ao transportador o impacto em data e custo se o lote prioritário seguir separado, sem alterar os demais volumes da comparação.'],
    ],
    next: 'Cote a reposição com a mesma data de recebimento',
    brief: 'Envie cidades de coleta na China, datas por fornecedor, lista de paletes e endereço em Almaty. Indique se a sua equipe já tem transporte do terminal até o armazém.',
  },
  turkmenistan: {
    headline: 'Frete da China ao Turcomenistão: retirada ou entrega em Asgabate',
    subheadline: 'Vai receber máquinas ou peças em Asgabate (Ashgabat)? Compare a retirada pelo importador com a entrega no armazém e confirme quem fornece o equipamento de descarga.',
    description: 'Cote máquinas e peças da China ao Turcomenistão. Compare retirada em Asgabate e entrega no armazém, com custos de carga e descarga separados.',
    arrival: 'Defina quem pega a carga após a liberação em Asgabate',
    arrivalText: 'Se o importador retirar o equipamento, peça o local, o horário e o procedimento de autorização do motorista. Para envio a um armazém em Asgabate ou em Turcomenabate, dê o endereço completo e confirme se a proposta inclui apenas a entrega ou também a descarga.',
    preparation: 'Verifique se a máquina cabe no veículo e no portão',
    checks: [
      ['Confirme a autorização de retirada', 'Peça ao importador que valide os documentos aplicáveis, o contato de liberação e os dados que o motorista deve apresentar no local de retirada.'],
      ['Dimensione a descarga no endereço final', 'Informe altura do portão, espaço para manobra e peso, centro de gravidade e pontos de içamento da caixa. Combine quem fornece a empilhadeira ou o guindaste e quem assina o recebimento.'],
    ],
    equipment: 'Ficha da caixa da máquina',
    equipmentBody: 'Anexe um desenho ou foto da caixa com dimensões, peso bruto e pontos de içamento. No caso de retirada, confirme a capacidade tanto do veículo do comprador quanto do equipamento disponível para carregar a caixa.',
    faqTitle: 'Dúvidas sobre retirada e descarga no Turcomenistão',
    faqs: [
      ['Posso enviar meu próprio veículo para retirar a carga?', 'Confirme com o importador o endereço e as regras do ponto de retirada. Peça ao operador a capacidade de carregamento para verificar se o veículo é compatível com a caixa.'],
      ['A entrega no endereço inclui tirar a máquina do caminhão?', 'Peça que a proposta diga quem descarrega e com qual equipamento. Inclua o horário da doca e o tempo de espera previsto se o recebimento atrasar.'],
    ],
    next: 'Cote retirada em Asgabate ou entrega até o seu endereço',
    brief: 'Informe a origem na China, o peso e as dimensões do maior volume e o responsável pela importação. Para entrega no armazém, acrescente o endereço, as condições de acesso e o equipamento de descarga.',
  },
  kyrgyzstan: {
    headline: 'Frete da China ao Quirguistão: entregas em Bishkek e Osh',
    subheadline: 'Compra de várias fábricas na China? Cote um armazém em Bishkek ou entregas separadas em Bishkek e Osh, com os custos de cada destino.',
    arrival: 'Defina o destino de cada volume antes da coleta',
    preparation: 'Como preparar a entrega em duas cidades',
    checks: [
      ['Separe a lista de volumes por cidade', 'Identifique cada caixa com fornecedor, comprador e armazém de destino. Some o peso e a quantidade de volumes de Bishkek e de Osh em linhas separadas.'],
      ['Confirme quem recebe cada parte', 'Entregue ao importador a relação de volumes por comprador e confirme com ele os documentos aplicáveis. Informe o horário do armazém e quem assina a entrega em cada cidade.'],
    ],
    equipment: 'Máquinas e peças de fornecedores diferentes',
    equipmentBody: 'Se as máquinas vão para Bishkek e as peças para Osh, indique o destino de cada caixa na fábrica. Informe o peso da máquina embalada e confirme se o armazém que a recebe tem equipamento para movimentá-la.',
    faqTitle: 'Dúvidas sobre dividir a entrega entre Bishkek e Osh',
    faqs: [
      ['Dá para pedir apenas uma entrega em Bishkek?', 'Solicite o orçamento até um único endereço e esclareça se os volumes para Osh serão retirados pelo comprador ou seguirão em uma segunda viagem contratada à parte.'],
      ['Como comparar o custo de duas entregas?', 'Use a mesma carga e data de disponibilidade nas propostas. Peça que separem a triagem, a segunda entrega e qualquer descarga cobrada em cada endereço.'],
    ],
    next: 'Cote um armazém em Bishkek ou entregas em duas cidades',
    brief: 'Envie as cidades de coleta na China, a semana em que a carga estará pronta e a lista de volumes por destino. Para duas entregas, informe os endereços de Bishkek e Osh e o responsável pelo recebimento em cada um.',
  },
  tajikistan: {
    headline: 'Frete da China ao Tadjiquistão: entrega em Dushanbe ou Khujand',
    subheadline: 'Cote máquinas ou peças até Dushanbe ou Khujand. Compare rodoviário e ferrovia com caminhão, com transferência e descarga no orçamento.',
    arrival: 'Compare as duas propostas até o mesmo endereço',
    preparation: 'O que confirmar na transferência e na descarga',
    checks: [
      ['Confirme a estação atendida pela proposta', 'Na opção ferroviária, peça o nome da estação final, o local onde a carga passa ao caminhão e o contato de quem agenda a retirada. Confira se a caixa mais pesada pode ser movimentada ali.'],
      ['Informe as condições para entrar e descarregar', 'Passe o portão de acesso, o horário da doca e a capacidade da empilhadeira em Dushanbe ou Khujand. Confirme com o importador os documentos da carga antes de reservar a coleta.'],
    ],
    equipment: 'Máquinas embaladas para transferência entre trem e caminhão',
    equipmentBody: 'Envie as medidas da caixa, o peso bruto e os pontos de içamento. Peça ao operador que confirme como a caixa sairá do trem e se o mesmo volume pode ser descarregado no endereço final.',
    faqTitle: 'Dúvidas sobre a última etapa no Tadjiquistão',
    faqs: [
      ['O prazo ferroviário inclui a entrega no armazém?', 'Confira onde termina a contagem. Chegada à estação, liberação para retirada e recebimento no armazém são marcos diferentes e devem aparecer separadamente na proposta.'],
      ['Qual proposta devo pedir para uma máquina pesada?', 'Peça a comparação até a mesma doca. Inclua no pedido a capacidade de içamento no ponto de transferência, a eventual espera do caminhão e quem fornece o equipamento da descarga final.'],
    ],
    next: 'Solicite duas propostas para o mesmo local de entrega',
    brief: 'Mande a origem na China, a data em que a carga estará pronta, a ficha da embalagem e o endereço de Dushanbe ou Khujand. No orçamento com ferrovia, peça a identificação da estação e do trecho final de caminhão.',
  },
};
