const sines = 'https://www.apsinesalgarve.pt/port-of-sines/the-port/terminals/container-terminal/';
const leixoes = 'https://leixoes.apdl.pt/en/the-port/';
const ics2 = 'https://taxation-customs.ec.europa.eu/customs/customs-security/import-control-system-2_en';
const eori = 'https://taxation-customs.ec.europa.eu/customs/customs-procedure-imports-and-exports/customs-operations/economic-operators-registration-and-identification-number-eori_en';
const receiving = '/images/operations/warehouse-receiving-count-candid-v1.webp';
const loaded = '/images/operations/container-loading-forklift-wide-v1.webp';
const securing = '/images/operations/carton-cargo-net-restraint-anonymized.webp';

export const portugalCopy = {
  en: {
    name: 'Portugal',
    title: 'Sea freight from China to Portugal',
    searchTitle: 'China to Portugal Sea Freight | Sines & Leixões',
    description: 'Compare container freight to Sines or Leixões, LCL collection, and delivery to a Lisbon or Porto area warehouse.',
    serviceType: 'Sea freight quotation and delivery assessment',
    intro: 'Buying commercial equipment or replenishing a warehouse from China? Compare full-container pickup at Sines with the options via Leixões for northern Portugal. For smaller orders, confirm the warehouse where loose cargo is released.',
    ask: 'Compare freight quotes',
    quoteHeading: 'Where will your team receive the goods?',
    options: [
      {id:'sines', source:'portugal_freight', shipmentType:'FCL', deliveryScope:'terminal', title:'Collect a full container at Sines', detail:'Use the same container size and cargo-ready date when comparing quotes. Confirm the discharge terminal, local release charges, equipment free time and empty return point.', destination:'Portugal · Sines terminal pickup', notes:'Quote FCL pickup at Sines. Confirm available sailing, release fees, free time, and empty return point.', action:'Ask about Sines FCL'},
      {id:'leixoes', source:'portugal_freight', shipmentType:'LCL', deliveryScope:'terminal', title:'Collect LCL cargo for the Porto area', detail:'For loose cartons or crates, ask whether the service can use Leixões. Confirm the named deconsolidation warehouse, date of availability and cargo release charges.', destination:'Portugal · Leixões / Porto LCL collection', notes:'Assess LCL service for the Porto area. Confirm port, named deconsolidation depot and collection charges.', action:'Ask about Porto-area LCL'},
      {id:'portugal-door', source:'portugal_freight', deliveryScope:'warehouse', title:'Deliver to a Lisbon or Porto-area warehouse', detail:'Provide the postcode, unloading access and receiving hours. Ask for a separate inland delivery estimate with the truck and unloading arrangements explained.', destination:'Portugal · Lisbon or Porto warehouse delivery', notes:'Assess warehouse delivery in Portugal. Confirm postcode, appointment, vehicle access and unloading before quoting.', action:'Assess warehouse delivery'},
    ],
    quoteNote: 'Heaven Born checks sailings, cargo acceptance and the scope of delivery for each shipment.',
    planningHeading: 'Compare what is payable through collection',
    planning: [
      ['Get each cost through the handover point', 'Keep ocean freight, terminal or deconsolidation fees, and inland delivery on separate lines. Compare a full box and LCL only after each quote shows how and where the cargo is handed over.'],
      ['Check the port on the booking', 'Sines and Leixões have container terminals. Ask for the actual discharge terminal and any transshipment before comparing sailings. For warehouse delivery, add the truck leg to the receiving address.'],
      ['Use separate arrival and collection dates', 'Vessel arrival is one milestone. Ask the agent when release and, for LCL, deconsolidation are expected before booking a truck or a receiving slot.'],
    ],
    checksHeading: 'Check before handing over the shipment in China',
    checks: [
      ['Confirm importer and filing arrangements', 'Ask the importer and broker to check the EORI and customs scope. Ask the carrier or other filing party what data is needed for the EU entry summary declaration and when it is due.'],
      ['Check the packing data and labels', 'Use the final invoice, packing list, number of pieces and gross weights. For consolidated lots, keep a supplier and carton reference for each package.'],
      ['Plan the receiving handover', 'Confirm the carrier appointment, vehicle access and lifting equipment. Ask who handles unloading and any waiting time at the consignee address.'],
    ],
    sources: [['Port of Sines · Container terminal',sines],['Port of Leixões · Terminal information',leixoes],['European Commission · ICS2',ics2],['European Commission · EORI',eori]],
    photosHeading: 'Loading and consolidation in China',
    photos: [
      {src:receiving,alt:'Warehouse team counting cartons',caption:'Origin warehouse reference. Verify quantities when receiving each supplier’s cartons.'},
      {src:loaded,alt:'Forklift working at a container door',caption:'Origin loading reference. Confirm the crate dimensions before finalizing the load plan.'},
      {src:securing,alt:'Cargo restrained with a net',caption:'Origin securing reference. Check restraints and clearances before closing the container.'},
    ],
    faq: [
      ['Which Portuguese port should I ask about?', 'Send the final postcode along with cargo dimensions. Compare Sines and Leixões for the available sailing, release point and inland distance.'],
      ['Can several suppliers send stock to one warehouse in China?', 'Ask about consolidation and confirm the warehouse cutoff, each supplier’s labels and the packing data before scheduling pickups.'],
      ['When can I arrange the truck after arrival?', 'Use the actual release or deconsolidation notice and the named collection address. Ask the local agent which charges must be paid before collection.'],
    ],
    final: 'Send the China pickup city, cargo-ready date, carton or crate dimensions and gross weight. Add the final postcode, if you need delivery to a warehouse.',
  },
  zh: {
    name: '葡萄牙',
    title: '中国到葡萄牙海运',
    searchTitle: '中国到葡萄牙海运｜锡尼什、雷克索斯整柜与拼箱',
    description: '比较中国到葡萄牙锡尼什、雷克索斯的整柜、拼箱和提货费用，并按地址评估里斯本或波尔图仓库派送。',
    serviceType: '海运询价与货物交付评估',
    intro: '从中国采购设备或给葡萄牙仓库补货？先比较锡尼什港提柜与经雷克索斯港到葡萄牙北部的安排。小批量拼箱要单独核对拆箱仓和可提货日期。',
    ask: '比较提货与派送报价',
    quoteHeading: '货到葡萄牙后在哪里交接？',
    options: [
      {id:'sines', source:'portugal_freight', shipmentType:'FCL', deliveryScope:'terminal', title:'锡尼什整柜码头自提', detail:'用同一箱型和货好日期比价，核对实际卸货码头、当地放货费用、免用箱期和返空点。', destination:'葡萄牙 · 锡尼什整柜码头自提', notes:'核对锡尼什整柜可选船期、当地提柜费、免用箱期和返空点。', action:'询锡尼什整柜运费'},
      {id:'leixoes', source:'portugal_freight', shipmentType:'LCL', deliveryScope:'terminal', title:'波尔图周边拼箱自提', detail:'少量纸箱或设备木箱先核对能否走雷克索斯，询盘要写明目的地拆箱仓、放货费用和提货时间。', destination:'葡萄牙 · 雷克索斯／波尔图周边拼箱自提', notes:'核对波尔图周边 LCL 的卸货港、拆箱仓、可提货日期及当地交接费用。', action:'询波尔图周边拼箱运费'},
      {id:'portugal-door', source:'portugal_freight', deliveryScope:'warehouse', title:'派送到里斯本或波尔图仓库', detail:'填写收货邮编、收货时段和卸货条件，要求分列当地卡车、等候和卸货的费用及责任。', destination:'葡萄牙 · 里斯本或波尔图仓库', notes:'按收货邮编、预约限制、车型及卸货条件评估到仓费用。', action:'评估派送到仓'},
    ],
    quoteNote: '华正邦泰按所选交付点、货物资料和实际船期逐票确认可承运范围。',
    planningHeading: '费用要比到买家实际接货的位置',
    planning: [
      ['分列海运、放货与当地派送', '整柜按箱核价，拼箱先提供每件外箱或木箱的尺寸和毛重。把目的地码头费或拆箱仓费用列出来，再比较送仓和自提。'],
      ['订舱时确认卸货港和码头', '锡尼什和雷克索斯都有集装箱码头。比价时向承运人核对所选航次、是否中转和实际卸货码头。送仓还需计算当地卡车段。'],
      ['船到港和货可提分开看', '到港时间只是一个节点。提柜前等代理放货；拼箱则还要确认拆箱完成日期、仓库地址和收费。'],
    ],
    checksHeading: '从中国起运前应核对的资料',
    checks: [
      ['确认进口商与申报责任', '由进口商及其代理确认 EORI 和清关安排。请承运人或负责申报的一方告知欧盟入境概要申报所需的数据和截止时间。'],
      ['核对箱单、外箱标识与货物信息', '核实发票、装箱单、每件毛重与尺寸。多个供应商集货时按供应商和包件记录箱唛。'],
      ['先落实到仓卸货条件', '确认仓库预约、道路限行、用车、卸货设备和等候责任，再核对派送范围及费用。'],
    ],
    sources: [['锡尼什港 · 集装箱码头',sines],['雷克索斯港 · 码头资料',leixoes],['欧盟委员会 · ICS2',ics2],['欧盟委员会 · EORI',eori]],
    photosHeading: '中国端收货与装柜实景',
    photos: [
      {src:receiving,alt:'工作人员清点入仓纸箱',caption:'中国端收货参考。按供应商记录入仓包件。'},
      {src:loaded,alt:'叉车在集装箱口操作',caption:'中国端装柜参考。按包装后的外尺寸确认装柜方案。'},
      {src:securing,alt:'货网固定已包装货物',caption:'中国端固定参考。关柜前核对固定点和留空。'},
    ],
    faq: [
      ['葡萄牙走锡尼什还是雷克索斯？', '把货物尺寸、体积及最终邮编放在同一份询价里，比较实际航次、交货点和卡车距离。'],
      ['不同供应商能送到一个仓库集货吗？', '可询集货方案。确认收仓截止、各供应商箱唛与包装数据，尤其是分批到货时。'],
      ['预计到港日期能直接约提货车吗？', '等书面放货通知；拼箱还要确认拆箱完成、提货仓库和需要先支付的费用。'],
    ],
    final: '发来中国提货地、货好日期、件数、外包装尺寸和毛重。如需仓库派送，一并提交收货邮编和卸货条件。',
  },
  pt: {
    name: 'Portugal',
    title: 'Transporte marítimo da China para Portugal',
    searchTitle: 'Frete marítimo da China para Portugal | Sines e Leixões',
    description: 'Compare o transporte de contentor completo e de carga em grupagem para Sines ou Leixões e peça uma cotação de entrega no armazém.',
    serviceType: 'Cotação de transporte marítimo e avaliação da entrega',
    intro: 'Vai comprar equipamento na China ou repor o stock em Portugal? Compare o levantamento de um contentor completo em Sines com as opções via Leixões para o norte do país. Para carga em grupagem, confirme o armazém onde poderá levantar a mercadoria.',
    ask: 'Comparar cotações',
    quoteHeading: 'Onde quer receber a mercadoria?',
    options: [
      {id:'sines', source:'portugal_freight', shipmentType:'FCL', deliveryScope:'terminal', title:'Levantamento de um contentor completo em Sines', detail:'Compare o mesmo tipo de contentor e a mesma data de disponibilidade da carga. Confirme o terminal de descarga, os encargos locais, o período livre e o depósito de devolução do contentor vazio.', destination:'Portugal · terminal de Sines', notes:'Pedir cotação FCL para levantamento em Sines, incluindo encargos locais, período livre e devolução do contentor.', action:'Pedir cotação de FCL para Sines'},
      {id:'leixoes', source:'portugal_freight', shipmentType:'LCL', deliveryScope:'terminal', title:'Levantamento de carga em grupagem na zona do Porto', detail:'Para caixas ou caixotes, confirme se o serviço pode ser feito via Leixões. Peça o nome do armazém de desconsolidação, a data de levantamento e os encargos locais.', destination:'Portugal · Leixões / zona do Porto, carga em grupagem', notes:'Avaliar carga em grupagem para a zona do Porto e confirmar o porto, armazém e encargos de levantamento.', action:'Pedir cotação de grupagem para o Porto'},
      {id:'portugal-door', source:'portugal_freight', deliveryScope:'warehouse', title:'Entrega num armazém na zona de Lisboa ou do Porto', detail:'Indique o código postal, o horário de receção e as condições de descarga. Peça o transporte rodoviário em separado, com indicação do veículo e das responsabilidades na descarga.', destination:'Portugal · armazém na zona de Lisboa ou do Porto', notes:'Avaliar entrega em armazém com código postal, marcação, acesso do veículo e condições de descarga.', action:'Avaliar entrega em armazém'},
    ],
    quoteNote: 'A Heaven Born confirma, para cada envio, os serviços disponíveis, a aceitação da carga e as condições de entrega.',
    planningHeading: 'Compare os custos até ao ponto de entrega',
    planning: [
      ['Separe o frete dos encargos locais', 'Peça o preço por contentor no FCL. Na grupagem, indique as dimensões exteriores e o peso bruto de cada volume. Compare os custos do terminal ou armazém e o transporte terrestre em linhas separadas.'],
      ['Confirme o porto na reserva', 'Sines e Leixões têm terminais de contentores. Confirme o terminal de descarga, o itinerário e eventuais transbordos. Se pedir entrega em armazém, inclua o percurso de camião.'],
      ['Distinga a chegada da data de levantamento', 'Antes de marcar o transporte rodoviário, peça a previsão de libertação da carga e, na grupagem, a data em que o armazém conclui a desconsolidação.'],
    ],
    checksHeading: 'Confirmações antes do embarque na China',
    checks: [
      ['Confirme quem trata da importação e da declaração', 'Peça ao importador e ao despachante para confirmarem o EORI e o âmbito do desalfandegamento. Verifique com o responsável pela declaração sumária de entrada quais os dados necessários e o prazo.'],
      ['Verifique a documentação e as marcas dos volumes', 'Confirme a fatura, a lista de embalagem, o peso bruto e as dimensões. Associe cada caixa ao respetivo fornecedor quando houver consolidação de vários lotes.'],
      ['Combine as condições de receção no armazém', 'Verifique a marcação, o acesso do camião e o equipamento de descarga. Confirme também quem assume os custos de espera, caso existam.'],
    ],
    sources: [['Porto de Sines · Terminal de contentores',sines],['Porto de Leixões · Informação do porto',leixoes],['Comissão Europeia · ICS2',ics2],['Comissão Europeia · EORI',eori]],
    photosHeading: 'Receção e carregamento na China',
    photos: [
      {src:receiving,alt:'Equipa a contar caixas no armazém',caption:'Receção na origem. Confirme os volumes recebidos de cada fornecedor.'},
      {src:loaded,alt:'Empilhador à entrada de um contentor',caption:'Carregamento na origem. Use as dimensões exteriores das embalagens no plano de carga.'},
      {src:securing,alt:'Mercadoria acondicionada com uma rede de retenção',caption:'Acondicionamento na origem. Verifique a fixação antes de fechar o contentor.'},
    ],
    faq: [
      ['Devo pedir cotação para Sines ou Leixões?', 'Envie o código postal e as dimensões da carga. Compare os serviços disponíveis, o ponto de levantamento e o percurso por estrada.'],
      ['Posso juntar mercadoria de vários fornecedores na China?', 'Peça uma avaliação de consolidação e confirme o prazo de receção, os dados da embalagem e as marcas de cada fornecedor.'],
      ['Quando devo reservar o camião para levantar a carga?', 'Aguarde a confirmação de libertação da carga ou de conclusão da desconsolidação e confirme a morada e os encargos antes de enviar o camião.'],
    ],
    final: 'Envie a cidade de recolha na China, a data em que a carga fica pronta, as dimensões e o peso bruto dos volumes. Para entrega em armazém, inclua o código postal e as condições de descarga.',
  },
} as const;
