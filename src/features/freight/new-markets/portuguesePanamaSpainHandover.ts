import type { HandoverCopy } from './chineseWestAfricaHandover';

export const portuguesePanamaSpainHandover: Partial<Record<string, HandoverCopy>> = {
  panama: {
    title: 'Frete da China para o Panamá com entrega local ou em Colón',
    subtitle: 'Seu cliente recebe na Cidade do Panamá ou um operador assume os volumes em Colón? Defina o ponto de entrega e veja até onde vai a cotação.',
    description: 'Cote o frete da China para o Panamá. Confirme a descarga e compare a entrega local com a transferência para um operador em Colón antes de reservar.',
    compareTitle: 'Confirme em qual terminal a carga será liberada',
    compareText: 'Peça ao agente que identifique o porto de descarga, o terminal e o endereço de retirada. Balboa pode constar numa proposta pelo Pacífico. Se a proposta mencionar Colón, confirme o terminal e se o embarque será entregue ali ou se o porto é uma escala. Faça o orçamento até o endereço em que o destinatário ou o operador logístico assume a carga.',
    preparationTitle: 'Separe os pedidos conforme quem vai receber cada volume',
    preparationIntro: 'Se a compra reúne mercadorias de várias fábricas na China, passe ao consolidador uma lista que vincule cada caixa ao pedido, ao endereço de entrega e ao responsável pelo recebimento.',
    checks: [
      'Para entrega na Cidade do Panamá, informe o endereço completo, a janela de recebimento e o contato autorizado a assinar pelo pedido.',
      'Se a carga for entregue em um armazém de Colón, confirme o código de entrada, o contato do operador e quais lotes ele deve receber ou separar.',
      'Para os volumes que seguirão viagem, informe o destino final. Solicite ao próximo operador que avalie o itinerário, a aceitação da carga e a documentação antes de contratar esse trecho.',
      'Peça preços separados para retirada no porto, transporte até o ponto de entrega e serviços de armazém. Se houver triagem ou armazenagem enquanto a carga aguarda coleta, solicite os valores em separado.',
    ],
    arrivalTitle: 'Registre quem assume os lotes após a retirada',
    arrivalText: 'Quando o transportador descarregar, o destinatário local ou o operador em Colón deve conferir as etiquetas, registrar avarias ou faltas e assinar o recebimento. Se a entrega contratada termina no armazém, combine separadamente quem solicita a coleta seguinte e envia o comprovante de entrega no destino final.',
    photosTitle: 'Referências para separar os pedidos e registrar a entrega',
    photos: [
      {
        file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%',
        alt: 'Engradados e volumes presos a paletes dentro de um contêiner',
        caption: 'Marque os volumes para retirada por lote',
        detail: 'Identifique no rótulo quais caixas seguem para o destinatário local e quais devem ficar com o próximo operador.',
      },
      {
        file: 'tm-staged-cargo', width: 760, height: 575,
        alt: 'Engradados e outros volumes em uma área de operação coberta',
        caption: 'Confira a carga na entrega ao armazém',
        detail: 'Combine com o operador onde receberá cada lote e como vai registrar caixas faltantes, abertas ou danificadas.',
      },
      {
        file: 'ar-receiving-scan', width: 760, height: 1189, focus: 'center 54%',
        alt: 'Operador usando um leitor de código de barras junto às caixas',
        caption: 'Relacione o registro de entrada ao pedido',
        detail: 'Use o código da caixa ou o número do pedido para saber quais volumes foram entregues e quem assinou.',
      },
    ],
    quoteTitle: 'Escolha onde termina o transporte no Panamá',
    quoteNotes: 'Preciso definir se a carga será entregue na Cidade do Panamá ou ao meu operador em Colón. Detalhem o porto e o terminal de descarga, a liberação dos volumes e o trecho até o ponto de entrega.',
    options: [
      {
        label: 'Cotar entrega na Cidade do Panamá',
        detail: 'Para o pedido destinado ao mercado local, envie o endereço e o horário em que o destinatário pode receber.',
        destination: 'Panamá · entrega local na Cidade do Panamá',
        notes: 'Favor cotar a entrega ao destinatário na Cidade do Panamá. Indiquem terminal, local de liberação, transporte até o endereço e condições de recebimento.',
      },
      {
        label: 'Cotar entrega ao operador em Colón',
        detail: 'Informe quem recebe em Colón, quais volumes devem ser separados e onde começa o trecho que seu operador vai contratar.',
        destination: 'Panamá · entrega a operador em Colón',
        notes: 'Favor cotar até meu operador em Colón. Indiquem o terminal e separem retirada, entrega por lote e eventuais serviços de armazém. Peço avaliar à parte o transporte posterior.',
      },
    ],
  },
  spain: {
    title: 'Frete da China para a Espanha para receber equipamentos',
    subtitle: 'Seu instalador já tem data para receber o equipamento? Compare a retirada em Valência com a entrega na doca indicada e veja quem fornece a equipe e o material de descarga.',
    description: 'Cote o frete de equipamentos da China para a Espanha. Compare retirada em Valência e entrega ao instalador, com descarga e manuseio detalhados.',
    compareTitle: 'Compare até o ponto em que o instalador pode receber a máquina',
    compareText: 'Se contratar o caminhão, some ao preço de retirada em Valência o trajeto rodoviário e a operação de descarga no local. Para entrega contratada, identifique se o serviço termina com a chegada do veículo à doca ou com a máquina descarregada. Separe a remoção da embalagem e qualquer movimentação até a área de instalação, se forem necessárias.',
    preparationTitle: 'Dê ao transportador a ficha da embalagem e os dados da doca',
    preparationIntro: 'Antes de reservar o embarque na China, peça ao fornecedor as dimensões externas, o peso bruto e os pontos de movimentação da caixa mais pesada. Envie os dados ao instalador e à equipe de descarga.',
    checks: [
      'Confirme qual terminal de Valência está indicado nos documentos e quem recebe o aviso de liberação. Em carga consolidada, localize o depósito onde os volumes serão separados.',
      'Informe o código postal e a entrada de veículos. Verifique se o caminhão pode manobrar até a doca e se a altura da plataforma permite acesso ao equipamento.',
      'Peça ao responsável no local para conferir a capacidade da empilhadeira ou do equipamento de içamento para a embalagem indicada. Combine quem prepara os equipamentos, isola o espaço e recebe o motorista.',
      'Confira com o importador a relação de documentos da mercadoria. Peça para detalhar retirada, percurso rodoviário, tempo de espera, descarga e devolução do vazio quando houver contêiner completo.',
    ],
    arrivalTitle: 'Sincronize a liberação do equipamento e a equipe no destino',
    arrivalText: 'Confirme a disponibilidade da carga antes de agendar o caminhão. Passe ao motorista o contato da doca e o horário combinado. No recebimento, compare a identificação, o número de volumes e as condições da embalagem com a lista de carga. Registre danos visíveis antes de retirar a máquina da caixa ou aceitar a entrega.',
    photosTitle: 'Referências de embalagem, manuseio e descarga de equipamentos',
    photos: [
      {
        file: 'ru-container-origin', width: 760, height: 428,
        alt: 'Contêiner carregado com uma empilhadeira junto à porta',
        caption: 'Verifique por onde será retirada a caixa mais pesada',
        detail: 'Compare a altura e a largura da embalagem com a abertura do veículo e o acesso à doca do destinatário.',
      },
      {
        file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%',
        alt: 'Caixas de vários tamanhos empilhadas dentro de um contêiner',
        caption: 'Identifique peças e acessórios na lista de embalagem',
        detail: 'Marque os volumes que acompanham a máquina para o instalador conferir os componentes no recebimento.',
      },
      {
        file: 'ru-unloading-reference', width: 760, height: 553,
        alt: 'Equipe transferindo volumes entre um contêiner e um caminhão baú',
        caption: 'Prepare a troca de veículo se a doca exigir',
        detail: 'Confirme o local de transferência e o equipamento de movimentação antes de decidir se a carga seguirá no contêiner.',
      },
    ],
    quoteTitle: 'Cote a retirada em Valência ou a entrega no local indicado',
    quoteNotes: 'Preciso comparar a retirada do equipamento em Valência com a entrega na doca do instalador. Confirmem o terminal, o local de liberação e o que a cotação inclui na descarga.',
    options: [
      {
        label: 'Cotar retirada em Valência',
        detail: 'Se o importador já tem transportadora, confirme onde a máquina será liberada, como agendar a retirada e o que o motorista precisa apresentar.',
        destination: 'Espanha · retirada em Valência',
        notes: 'Favor cotar para retirada pelo meu transportador em Valência. Indiquem o terminal ou depósito, o procedimento de liberação e o agendamento de retirada.',
      },
      {
        label: 'Cotar entrega na doca do instalador',
        detail: 'Envie o endereço, o horário de recebimento e a ficha da embalagem. Separe as tarefas de descarga que o instalador pode assumir.',
        destination: 'Espanha · entrega na doca do instalador',
        notes: 'Favor cotar até a doca indicada. Vou fornecer endereço, código postal, acesso, dimensões do volume e equipamento disponível. Detalhem transporte, espera, descarga e movimentação adicional, se solicitada.',
      },
    ],
  },
};
