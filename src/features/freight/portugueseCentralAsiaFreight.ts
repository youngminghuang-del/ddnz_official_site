type FreightCopy = {
  headline: string;
  subheadline: string;
  arrival: string;
  preparation: string;
  checks: readonly (readonly [string, string])[];
  equipment: string;
  equipmentBody: string;
  faqTitle: string;
  faqs: readonly (readonly [string, string])[];
  next: string;
  brief: string;
};

export const portugueseCentralAsiaFreight: Partial<Record<string, FreightCopy>> = {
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
