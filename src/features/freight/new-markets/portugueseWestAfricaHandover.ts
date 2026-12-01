import type { HandoverCopy } from './chineseWestAfricaHandover';

export const portugueseWestAfricaHandover: Partial<Record<string, HandoverCopy>> = {
  'ivory-coast': {
    title: 'Frete da China para a Costa do Marfim com entrega em Abidjan',
    subtitle: 'Vai repor o estoque em Abidjan? Compare o custo de retirar o contêiner com uma transportadora local e o de receber a mercadoria no seu armazém.',
    description: 'Cote o frete da China para a Costa do Marfim. Em Abidjan, compare retirada no terminal e entrega no armazém, incluindo descarga e devolução do contêiner.',
    compareTitle: 'Compare as propostas até o endereço onde o estoque será recebido',
    compareText: 'Some ao preço de retirada o valor do caminhão, da descarga e da devolução do contêiner vazio. Para a entrega no armazém, peça que os mesmos custos apareçam separados. Confira se as propostas usam a mesma carga e o mesmo endereço. Assim você consegue comparar o total e identificar quem resolve cada etapa.',
    preparationTitle: 'Combine a chegada do pedido com a janela do armazém',
    preparationIntro: 'Informe as datas em que cada fornecedor na China terá o pedido pronto e a data em que seu armazém precisa receber a reposição. A equipe pode então identificar quais itens precisam estar disponíveis primeiro.',
    checks: [
      'Envie a lista de embalagem por fornecedor e relacione as caixas ou os paletes aos pedidos de compra. Sinalize os itens com maior urgência para a reposição.',
      'Peça ao importador para conferir a fatura, os volumes e os dados de recebimento. Defina quem acompanha o aviso de chegada e a liberação do contêiner.',
      'Passe à transportadora as restrições de acesso ao endereço, o espaço para manobra e o horário da doca. Confirme com o armazém o peso que a empilhadeira pode movimentar.',
      'Se o caminhão com contêiner não puder entrar, pergunte onde será feita a transferência da carga e como serão cobrados o manuseio e a viagem até o armazém.',
    ],
    arrivalTitle: 'Confirme a liberação antes de mobilizar o caminhão',
    arrivalText: 'Verifique em qual terminal o contêiner está, a partir de quando pode ser retirado e quem autoriza o motorista. Use essa confirmação para combinar a descarga com o armazém. Peça ainda o local e o prazo aplicável para devolver o vazio, e defina quem registra a entrega e confere os volumes recebidos.',
    photosTitle: 'Referências para conferir a carga e organizar a descarga',
    photos: [
      {
        file: 'ru-container-origin', width: 760, height: 428,
        alt: 'Contêiner carregado com uma empilhadeira junto à porta',
        caption: 'Confira o volume mais pesado antes da partida',
        detail: 'Informe o peso bruto e as dimensões externas do maior engradado para o armazém separar o equipamento de descarga.',
      },
      {
        file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%',
        alt: 'Caixas de vários tamanhos empilhadas dentro de um contêiner',
        caption: 'Identifique as caixas da reposição',
        detail: 'Numere as caixas e associe cada uma à lista de embalagem para facilitar a conferência no recebimento.',
      },
      {
        file: 'ru-unloading-reference', width: 760, height: 553,
        alt: 'Equipe transferindo volumes entre um contêiner e um caminhão baú',
        caption: 'Planeje a transferência quando houver restrição de acesso',
        detail: 'Identifique o local de descarga e o tipo de veículo que pode fazer a entrega. Peça para separar esse custo na proposta.',
      },
    ],
    quoteTitle: 'Escolha como deseja receber a carga em Abidjan',
    quoteNotes: 'Quero comparar retirada no terminal de Abidjan e entrega no meu armazém. Favor detalhar terminal, liberação, transporte local, descarga e devolução do vazio.',
    options: [
      {
        label: 'Cotar com retirada no terminal de Abidjan',
        detail: 'Se você já tem uma transportadora local, confirme quais dados ela precisa para retirar e devolver o contêiner.',
        destination: 'Costa do Marfim · retirada no terminal de Abidjan',
        notes: 'Favor cotar até a retirada pelo destinatário. Informem o terminal, o procedimento de liberação, as despesas aplicáveis e o local para devolver o contêiner vazio.',
      },
      {
        label: 'Cotar com entrega no armazém em Abidjan',
        detail: 'Informe endereço, horário de atendimento e condições de acesso e descarga. Peça que a proposta detalhe quais etapas ficam a cargo do armazém.',
        destination: 'Costa do Marfim · entrega no armazém em Abidjan',
        notes: 'Preciso receber a carga em um armazém em Abidjan. Favor separar transporte local, espera, descarga e devolução do vazio. Vou confirmar acesso e horário de recebimento.',
      },
    ],
  },
  togo: {
    title: 'Frete da China para Togo com entrega ou trânsito via Lomé',
    subtitle: 'Parte da encomenda fica em Lomé e parte segue para outro país? Organize os volumes por destinatário e peça uma avaliação separada do transporte além de Togo.',
    description: 'Cote o frete da China para Togo com recebimento em Lomé. Se houver trânsito para outro país, indique o destino final para avaliar o transporte adicional.',
    compareTitle: 'Determine onde termina cada lote do pedido',
    compareText: 'Para os volumes que ficam em Togo, informe o ponto de entrega em Lomé e a pessoa que vai recebê-los. Para os que seguem viagem, solicite uma avaliação até a cidade final. Peça que o orçamento indique onde muda o responsável pela carga, quem cobre o trecho após Lomé e quais etapas ainda precisam ser contratadas.',
    preparationTitle: 'Separe os volumes por destinatário durante a consolidação',
    preparationIntro: 'Ao reunir compras de várias fábricas na China, identifique desde a origem o lote de distribuição local e os lotes que podem seguir para outros mercados. Escolha com o consolidador onde a separação poderá ser feita.',
    checks: [
      'Coloque etiquetas legíveis com o código de cada lote e sua cidade de destino. Na lista de embalagem, agrupe as quantidades por destinatário.',
      'Nomeie o contato que recebe a parte local do pedido. Quando houver trecho adicional, forneça os dados do importador e o endereço final, além do país e da cidade.',
      'Solicite ao operador do trecho seguinte uma avaliação do itinerário e dos documentos que precisará conferir. Aguarde a confirmação antes de contar com essa rota.',
      'Se os lotes só puderem ser separados após a chegada, informe a ordem de retirada e peça valores individuais para triagem, armazenagem e recarregamento.',
    ],
    arrivalTitle: 'Registre a entrega ao operador que assume a carga em Lomé',
    arrivalText: 'Quando os volumes forem transferidos, confira a quantidade por lote e anote divergências antes de assinar. Se a carga continuar via terrestre, especifique quem coleta em Lomé e quem confirma o recebimento no endereço final. Mantenha o registro da transferência ligado à mesma lista usada na origem.',
    photosTitle: 'Referências para separar lotes e registrar o recebimento',
    photos: [
      {
        file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%',
        alt: 'Engradados de madeira e volumes presos a paletes dentro de um contêiner',
        caption: 'Organize os volumes pela ordem de retirada',
        detail: 'Mostre nas etiquetas quais pedidos ficam no destino local e quais devem ser separados para seguir viagem.',
      },
      {
        file: 'tm-staged-cargo', width: 760, height: 575,
        alt: 'Engradados e outros volumes em uma área de operação coberta',
        caption: 'Conte os volumes no momento da transferência',
        detail: 'Combine a chegada do próximo veículo e registre com o operador quais lotes foram entregues.',
      },
      {
        file: 'ar-receiving-scan', width: 760, height: 1189, focus: 'center 54%',
        alt: 'Operador usando um leitor de código de barras junto às caixas',
        caption: 'Vincule o recebimento ao lote e ao destinatário',
        detail: 'Associe o comprovante de entrega aos códigos das caixas para saber quem recebeu cada parte do pedido.',
      },
    ],
    quoteTitle: 'Peça preço para Lomé ou uma avaliação do trecho seguinte',
    quoteNotes: 'Quero saber quais volumes devem ser recebidos em Lomé e quais podem seguir até outro país. Posso fornecer a relação por destinatário e os endereços finais.',
    options: [
      {
        label: 'Cotar recebimento local em Lomé',
        detail: 'Para os lotes que ficam em Togo, informe o contato e o ponto de recebimento em Lomé.',
        destination: 'Togo · recebimento local em Lomé',
        notes: 'Solicito cotação para os volumes que ficam em Togo. Favor detalhar terminal, ponto de retirada, procedimento de liberação e custos locais.',
      },
      {
        label: 'Pedir avaliação de trânsito via Lomé',
        detail: 'Informe o país, a cidade e o endereço de cada lote que seguirá viagem para que o operador possa avaliar o trecho terrestre.',
        destination: 'Via Lomé · transporte para outro país',
        notes: 'Favor avaliar a continuação do transporte após Lomé. Vou informar importador e endereço final. Detalhem os pontos de transferência, os documentos a conferir e quem comprovará a entrega.',
      },
    ],
  },
};
