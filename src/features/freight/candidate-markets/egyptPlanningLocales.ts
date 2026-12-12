type CopyPair = readonly [string, string];
type Triplet<T> = readonly [T, T, T];

export type EgyptPlanningCopy = {
  costsNav: string;
  costTitle: string;
  costs: Triplet<CopyPair>;
  costPhotoAlts: Triplet<string>;
  rateExample: { title: string; unit: string; detail: string; source: string };
  sailingExample: { title: string; unit: string; detail: string; sourceLabels: readonly [string, string] };
  transit: { nav: string; title: string; lead: string; stages: Triplet<CopyPair> };
};

type LocalizedEgyptPlanning = EgyptPlanningCopy & {
  hero: { title: string; intro: string };
  search: { title: string; description: string };
  pickupCta: string;
  warehouseCta: string;
  articleLabel: string;
};

export const egyptPlanningLocales = {
  zh: {
    hero: {
      title: '中国到埃及海运拼箱',
      intro: '先看上海到亚历山大的海运费和到港时效，再比较拆箱仓自提与送开罗仓的费用。提供包装尺寸、毛重和备货日，可按同一交付点询价。',
    },
    search: {
      title: '中国到埃及海运拼箱｜运费、时效与开罗到仓',
      description: '查上海到亚历山大拼箱海运参考运费和到港时效，分开比较拆箱仓自提、目的港费用和开罗送仓报价。发货前核对 ACID。',
    },
    pickupCta: '询亚历山大或代盖赫莱自提价',
    warehouseCta: '询开罗到仓价',
    articleLabel: '埃及拼箱与 ACID 指南（阿语）',
    costsNav: '查看拼箱运费',
    costTitle: '中国到埃及拼箱要多少钱？',
    costs: [
      ['起运费用与海运费', '先确认是供应商送仓还是上门提货。提供包装后的尺寸和毛重，同时问计费体积或重量、最低收费和报价有效期。'],
      ['埃及拆箱与放货费用', '问清实际拆箱仓、放货费及仓储从哪天开始计费。让报价列清哪些费用由收货人承担，报关和税费另列。'],
      ['开罗末段派送', '用同一个开罗收货地址比较自找卡车和委托送仓。确认车辆能否进场、等待怎么计费、卸货由谁负责。'],
    ],
    costPhotoAlts: ['仓库人员在地磅旁清点纸箱', '叉车在开柜处搬运托盘', '托盘货物在卡车旁等候派送'],
    rateExample: {
      title: '上海至亚历山大 · 2026 年第四季度市场参考',
      unit: '美元／计费立方米',
      detail: '按 3 个计费立方米算，海运段约 300–420 美元。中国起运杂费、目的港操作、税费和开罗送仓分别核价。发来备货日、尺寸和重量，由 HB 确认本票报价。',
      source: 'DDPLINK 运价参考',
    },
    sailingExample: {
      title: '上海开航至亚历山大到港',
      unit: '天海运段',
      detail: 'CMA CGM BEX2 的两个公开航次分别为 2026 年 11 月 12 日至 12 月 10 日、10 月 12 日至 11 月 16 日。集货、放货和开罗派送时间另算。',
      sourceLabels: ['11 月航次', '10 月航次'],
    },
    transit: {
      nav: '查看到港与到仓时效',
      title: '从开船到开罗签收，分别确认三个日期',
      lead: '把仓库最晚收货日告诉货代，再从交付日倒推车辆预约、最晚放货日和可赶上的船期。',
      stages: [
        ['船到港', '按中国仓库截止收货时间对照船期，问明计划靠泊码头和是否中转。'],
        ['拆箱后可自提', '到港后等拆箱、清关和仓库放货。请当地代理明确哪天可派车、仓储何时起算。'],
        ['送开罗仓签收', '放货后安排车辆和收货预约。给出地址、收货时段、门高限制和卸货方式。'],
      ],
    },
  },
  es: {
    hero: {
      title: 'Envíos marítimos LCL de China a Egipto',
      intro: 'Calcule el flete a Alejandría y compare retirar los bultos en el depósito de desconsolidación con recibirlos en su almacén de El Cairo. Revise las fechas desde la salida del buque hasta la entrega.',
    },
    search: {
      title: 'Flete de China a Egipto | Costos y plazos LCL',
      description: 'Consulte el flete LCL a Alejandría, los plazos de navegación y los cargos de retiro o entrega en El Cairo. Compare los conceptos antes de contratar.',
    },
    pickupCta: 'Cotizar retiro en Alejandría o El Dekheila',
    warehouseCta: 'Cotizar entrega en un almacén de El Cairo',
    articleLabel: 'Guía de LCL y ACID para Egipto (en árabe)',
    costsNav: 'Consultar costos LCL',
    costTitle: '¿Cuánto cuesta enviar carga LCL de China a Egipto?',
    costs: [
      ['Origen y flete marítimo', 'Si embarca pedidos de varios proveedores, separe recogida, recepción y consolidación. Entregue el peso bruto y las medidas embaladas para comprobar la unidad de cobro y el mínimo.'],
      ['Desconsolidación y retiro', 'Pida la dirección del almacén que entregará los bultos y un desglose de manipulación, liberación y almacenaje. Compruebe qué paga su agente, además del despacho y los impuestos.'],
      ['Camión a El Cairo', 'Compare la recogida por su transportista con la entrega al mismo domicilio. Indique el horario de recepción y confirme si la tarifa incluye la espera y la descarga.'],
    ],
    costPhotoAlts: ['Personal registra bultos junto a una báscula de almacén', 'Montacargas mueve palés en un contenedor abierto', 'Mercancía paletizada junto al camión de reparto'],
    rateExample: {
      title: 'Shanghái a Alejandría · referencia de mercado del cuarto trimestre de 2026',
      unit: 'USD por m³ facturable',
      detail: 'Con 3 m³ facturables, el tramo marítimo suma entre 300 y 420 USD. Los gastos de origen, la manipulación en destino, los impuestos y el reparto a El Cairo se cotizan por separado. HB confirma el precio con los datos de la carga y la fecha en que estará lista.',
      source: 'Referencia de DDPLINK',
    },
    sailingExample: {
      title: 'De la salida de Shanghái a la llegada del buque a Alejandría',
      unit: 'días de navegación',
      detail: 'Dos ejemplos de CMA CGM BEX2 en 2026: del 12 de noviembre al 10 de diciembre y del 12 de octubre al 16 de noviembre. Añada el tiempo de consolidación, liberación y reparto.',
      sourceLabels: ['Salida de noviembre', 'Salida de octubre'],
    },
    transit: {
      nav: 'Consultar tiempos de entrega',
      title: '¿Cuándo se pueden recibir los bultos en Egipto?',
      lead: 'Indique la fecha en que terminará de embalar y cuándo puede recibir el almacén. Compruebe estas tres fechas antes de escoger la salida.',
      stages: [
        ['Llegada del buque', 'Confirme el cierre de recepción en origen, la fecha de embarque y la llegada prevista a la terminal indicada.'],
        ['Bultos disponibles', 'Pida al agente una previsión de desconsolidación y retirada tras el despacho. Pregunte a partir de qué día se factura el almacenaje.'],
        ['Entrega en almacén', 'Reserve el camión una vez confirmada la retirada. Envíe al transportista el horario y el equipo de descarga disponible en El Cairo.'],
      ],
    },
  },
  fr: {
    hero: {
      title: 'Groupage maritime de Chine vers l’Égypte',
      intro: 'Comparez le coût et le délai du fret LCL vers Alexandrie. Chiffrez séparément le retrait au dépôt de dégroupage et le camion après mainlevée jusqu’à votre entrepôt au Caire.',
    },
    search: {
      title: 'Fret Chine–Égypte | Tarifs et délais de groupage LCL',
      description: 'Estimez le fret maritime de Chine vers Alexandrie et comparez le retrait au dépôt avec une livraison au Caire. Vérifiez les délais et les frais par étape.',
    },
    pickupCta: 'Voir le prix du retrait à Alexandrie ou El Dekheila',
    warehouseCta: 'Chiffrer la livraison au Caire',
    articleLabel: 'Guide du groupage et de l’ACID en Égypte (en arabe)',
    costsNav: 'Voir les frais de groupage',
    costTitle: 'Quel prix pour un groupage maritime Chine–Égypte ?',
    costs: [
      ['Collecte en Chine et fret maritime', 'Indiquez les dimensions et le poids brut après emballage. Demandez à partir de quel dépôt le devis s’applique, quelle unité est facturée et quel minimum est retenu.'],
      ['Dégroupage et remise des colis', 'Faites préciser le dépôt de remise, les frais de manutention et de mainlevée, ainsi que la date de début du stockage payant. Le courtage et les droits doivent être identifiables.'],
      ['Camion jusqu’au Caire', 'Demandez un prix après mainlevée pour la même adresse de réception. Vérifiez les frais d’attente et si le transporteur doit prévoir le déchargement.'],
    ],
    costPhotoAlts: ['Contrôle de colis près d’une balance d’entrepôt', 'Chariot élévateur manipulant des palettes devant un conteneur ouvert', 'Palettes préparées à côté d’un camion'],
    rateExample: {
      title: 'Shanghai–Alexandrie · repère de marché T4 2026',
      unit: 'USD par m³ facturable',
      detail: 'Pour 3 m³ facturables, le fret maritime représente 300 à 420 USD. Les frais au départ et à l’arrivée, les droits et la livraison au Caire sont chiffrés séparément. Communiquez la date de disponibilité et les dimensions des colis à HB pour obtenir un devis.',
      source: 'Repère tarifaire de DDPLINK',
    },
    sailingExample: {
      title: 'Du départ de Shanghai à l’arrivée du navire à Alexandrie',
      unit: 'jours en mer',
      detail: 'Deux exemples de traversée CMA CGM BEX2 en 2026 : du 12 novembre au 10 décembre et du 12 octobre au 16 novembre. Prévoyez en plus le groupage, la mainlevée et le camion.',
      sourceLabels: ['Départ de novembre', 'Départ d’octobre'],
    },
    transit: {
      nav: 'Voir les délais de livraison',
      title: 'Quel délai jusqu’à la remise des marchandises ?',
      lead: 'Partez du créneau où votre entrepôt peut réceptionner. Demandez au transitaire de distinguer les trois étapes suivantes.',
      stages: [
        ['Arrivée au port', 'Confirmez la date limite de dépôt en Chine, le départ retenu, les éventuels transbordements et le terminal d’arrivée.'],
        ['Colis prêts au retrait', 'Le dégroupage et la mainlevée déterminent le premier créneau d’enlèvement. Vérifiez l’avis de disponibilité et le début des frais de stockage.'],
        ['Livraison au Caire', 'Fixez le créneau du camion avec le réceptionnaire. Précisez l’accès au quai et le matériel de déchargement requis.'],
      ],
    },
  },
  ru: {
    hero: {
      title: 'Сборные грузы из Китая в Египет морем',
      intro: 'Проверьте фрахт и срок до Александрии. Сравните выдачу после расконсолидации в Александрии или Эль-Дехейле с доставкой на склад в Каире после выпуска.',
    },
    search: {
      title: 'Доставка из Китая в Египет морем | Тарифы и сроки LCL',
      description: 'Сравните морской фрахт до Александрии, местные сборы и доставку сборного груза на склад в Каире. Отдельно проверьте даты прибытия, выдачи и доставки.',
    },
    pickupCta: 'Рассчитать самовывоз в Александрии или Эль-Дехейле',
    warehouseCta: 'Рассчитать доставку на склад в Каире',
    articleLabel: 'Руководство по LCL и ACID для Египта (на арабском)',
    costsNav: 'Посмотреть расходы на LCL',
    costTitle: 'Сколько стоит сборная перевозка из Китая в Египет?',
    costs: [
      ['Расходы в Китае и морской фрахт', 'Укажите, нужна ли машина от поставщика до склада. Для расчёта тарифа и минимального сбора сообщите габариты упакованных мест и вес брутто.'],
      ['Расконсолидация и выдача', 'Запросите адрес склада выдачи, сборы за обработку и выдачу, а также дату начала платного хранения. Согласуйте с брокером расходы на оформление и пошлины.'],
      ['Автодоставка в Каир', 'Сравните собственный самовывоз и доставку до одного и того же склада. Уточните доступ для машины, стоимость ожидания и кто разгружает груз.'],
    ],
    costPhotoAlts: ['Сотрудники склада проверяют коробки рядом с весами', 'Погрузчик перемещает палеты у открытого контейнера', 'Груз на палетах подготовлен к отправке грузовиком'],
    rateExample: {
      title: 'Шанхай — Александрия · рыночный ориентир на IV квартал 2026 года',
      unit: 'долларов США за расчётный м³',
      detail: 'При расчётном объёме 3 м³ морское плечо составляет 300–420 долларов США. Сборы в Китае и Египте, пошлины и доставка в Каир рассчитываются отдельно. Для предложения HB нужны дата готовности, габариты и масса груза.',
      source: 'Рыночный ориентир DDPLINK',
    },
    sailingExample: {
      title: 'От выхода из Шанхая до прибытия в Александрию',
      unit: 'дней морского перехода',
      detail: 'Два рейса CMA CGM BEX2 в 2026 году: с 12 ноября по 10 декабря и с 12 октября по 16 ноября. На консолидацию, выдачу и доставку в Каир закладывайте отдельные сроки.',
      sourceLabels: ['Ноябрьский рейс', 'Октябрьский рейс'],
    },
    transit: {
      nav: 'Проверить сроки доставки',
      title: 'Когда можно забрать груз и когда он будет на складе?',
      lead: 'Если поставка нужна к определённой дате, попросите расписать путь до склада по трём контрольным точкам.',
      stages: [
        ['Судно в порту', 'Уточните срок приёмки в Китае, дату выхода судна, перевалки и планируемый терминал в Египте.'],
        ['Груз доступен для вывоза', 'После выгрузки контейнер нужно расконсолидировать, а груз оформить и выпустить. Попросите сообщить первое окно выдачи и начало платного хранения.'],
        ['Приёмка в Каире', 'После выпуска согласуйте машину и время подачи. Сверьте часы работы склада и условия разгрузки с получателем.'],
      ],
    },
  },
  pt: {
    hero: {
      title: 'Frete marítimo LCL da China para o Egito',
      intro: 'Confira o frete e o prazo até Alexandria e compare a retirada no armazém de destino com a entrega em um endereço no Cairo. Separe as despesas locais antes de fechar o embarque.',
    },
    search: {
      title: 'Frete China–Egito | Preços, prazos LCL e entrega no Cairo',
      description: 'Consulte o preço de referência e o prazo do frete marítimo da China para Alexandria. Compare retirada em armazém e entrega no Cairo por etapa.',
    },
    pickupCta: 'Cotar retirada em Alexandria ou El Dekheila',
    warehouseCta: 'Cotar entrega em armazém no Cairo',
    articleLabel: 'Guia de LCL e ACID no Egito (em árabe)',
    costsNav: 'Ver custos do frete LCL',
    costTitle: 'Quanto custa o frete marítimo LCL da China para o Egito?',
    costs: [
      ['Coleta na China e frete marítimo', 'Se a mercadoria vier de vários fornecedores, confirme de quem será a coleta até o armazém. Verifique as dimensões embaladas, o peso bruto e a cobrança mínima.'],
      ['Desconsolidação e retirada no Egito', 'Peça o nome e o endereço do armazém onde os volumes serão retirados. Confira a data de início da armazenagem e se o recebedor pagará manuseio e liberação. Separe desembaraço e tributos.'],
      ['Transporte rodoviário ao Cairo', 'Informe bairro, endereço do armazém e horário de recebimento. Confirme se a cotação cobre espera e descarga no destino.'],
    ],
    costPhotoAlts: ['Conferência de volumes junto a uma balança de piso', 'Empilhadeira movimenta paletes na abertura do contêiner', 'Carga paletizada ao lado de um caminhão'],
    rateExample: {
      title: 'Xangai a Alexandria · referência de mercado do 4º trimestre de 2026',
      unit: 'USD por m³ faturável',
      detail: 'Com 3 m³ faturáveis, o trecho marítimo fica entre 300 e 420 USD. Coleta, taxas de origem e destino, tributos e entrega no Cairo são calculados à parte. Envie a data em que a carga estará pronta e as medidas para solicitar uma cotação à HB.',
      source: 'Referência de preços da DDPLINK',
    },
    sailingExample: {
      title: 'Da saída de Xangai à chegada do navio a Alexandria',
      unit: 'dias de navegação',
      detail: 'Dois exemplos da programação CMA CGM BEX2 em 2026: 12 de novembro a 10 de dezembro e 12 de outubro a 16 de novembro. Some os prazos de consolidação, liberação e entrega rodoviária.',
      sourceLabels: ['Saída de novembro', 'Saída de outubro'],
    },
    transit: {
      nav: 'Ver prazos de entrega',
      title: 'Do embarque à entrega no Cairo, quais datas conferir?',
      lead: 'Passe a data de prontidão da carga e o horário de recebimento no destino. Peça previsões separadas para as três etapas.',
      stages: [
        ['Chegada do navio', 'Confirme o prazo para entrada no armazém de origem, o embarque previsto e o terminal de chegada. Considere transbordos da rota.'],
        ['Volumes liberados para retirada', 'Depois da chegada, confirme a desconsolidação e a liberação. Pergunte a primeira data de retirada e quando começa a cobrança de armazenagem.'],
        ['Entrega no armazém', 'Programe o caminhão após a liberação. Combine a janela de recebimento, o acesso e o equipamento para descarregar.'],
      ],
    },
  },
  tr: {
    hero: {
      title: 'Çin’den Mısır’a parsiyel denizyolu taşımacılığı',
      intro: 'İskenderiye’ye navlunu ve geminin varış süresini görün. İskenderiye veya El Dekheila’daki ayrıştırma deposundan alım ile Kahire’deki adresinize teslimi ayrı ayrı fiyatlandırın.',
    },
    search: {
      title: 'Çin’den Mısır’a deniz taşımacılığı | LCL navlun ve süre',
      description: 'Çin’den İskenderiye’ye parsiyel navlun ve gemi süresini karşılaştırın. Ambardan teslim ile Kahire’ye kamyon teslimini ayrı fiyatlandırın.',
    },
    pickupCta: 'İskenderiye veya El Dekheila alımı için teklif alın',
    warehouseCta: 'Kahire’de depoya teslim teklifi alın',
    articleLabel: 'Mısır LCL ve ACID rehberi (Arapça)',
    costsNav: 'Parsiyel navlun kalemlerini görün',
    costTitle: 'Çin’den Mısır’a parsiyel deniz navlunu ne kadar?',
    costs: [
      ['Çin çıkış giderleri ve deniz navlunu', 'Tedarikçinin konsolidasyon deposuna teslim edip etmediğini belirtin. Paketli ölçüleri ve brüt ağırlığı göndererek ücret birimini, asgari bedeli ve teklifin geçerlilik süresini sorun.'],
      ['Varışta ayrıştırma ve ambardan alım', 'Teslim emrindeki ambar adresini, ayrıştırma ücretini ve ardiye başlangıcını önceden isteyin. Gümrük işlemleri ve vergileri ayrı kalemler olarak görün.'],
      ['Kahire’ye kamyon nakliyesi', 'Kendi aracınızla alım ile depoya teslim ücretini aynı adres üzerinden karşılaştırın. Kapı giriş koşulunu, bekleme ücretini ve boşaltmayı kimin yapacağını teyit edin.'],
    ],
    costPhotoAlts: ['Depo tartısının yanında koli bilgileri kaydediliyor', 'Forklift açık konteyner kapısında paletleri taşıyor', 'Kamyonun yanında sevke hazırlanan paletli yükler'],
    rateExample: {
      title: 'Şanghay – İskenderiye · 2026 son çeyrek piyasa referansı',
      unit: 'USD / ücretlendirilen m³',
      detail: 'Ücretlendirilen hacim 3 m³ ise deniz ayağı 300–420 USD tutar. Çin ve Mısır yerel giderleri, vergiler ve Kahire’ye teslim ayrıca hesaplanır. Kendi teklifiniz için HB’ye yükün hazır olacağı günü ve paket ölçülerini gönderin.',
      source: 'DDPLINK piyasa referansı',
    },
    sailingExample: {
      title: 'Şanghay kalkışından İskenderiye varışına',
      unit: 'gün deniz taşıması',
      detail: '2026 CMA CGM BEX2 programından iki örnek: 12 Kasım–10 Aralık ve 12 Ekim–16 Kasım. Toplama, ambarda teslim ve Kahire nakliyesi için ayrı süre isteyin.',
      sourceLabels: ['Kasım seferi', 'Ekim seferi'],
    },
    transit: {
      nav: 'Varış ve teslim sürelerine bakın',
      title: 'Yük ne zaman alınabilir ve Kahire’ye ne zaman ulaşır?',
      lead: 'Seferleri karşılaştırırken yükün hazır olacağı tarihi ve Kahire’deki kabul saatini iletin. Üç farklı tarih isteyin.',
      stages: [
        ['Geminin limana varışı', 'Çin’de deponun son kabul tarihini, kalkış ve varış planını, varsa aktarmayı teyit edin.'],
        ['Yükün ambardan alınabilmesi', 'Konteyner açılıp koliler ayrıldıktan sonra gümrük ve ambar teslim onaylarını kontrol edin. Ardiye hangi gün başlıyor, sorun.'],
        ['Kahire’de teslim', 'Teslim onayından sonra kamyon ve depo randevusunu ayarlayın. Alıcının ekipman ve boşaltma koşullarını nakliyeciye bildirin.'],
      ],
    },
  },
  th: {
    hero: {
      title: 'ขนส่งทางเรือแบบ LCL จากจีนไปอียิปต์',
      intro: 'ดูค่าระวางและระยะเวลาเดินเรือถึงอเล็กซานเดรีย แล้วเปรียบเทียบการรับของจากคลังแยกสินค้าในอเล็กซานเดรียหรือเอลเดเคลากับการส่งถึงคลังในไคโร',
    },
    search: {
      title: 'ขนส่งจากจีนไปอียิปต์ | ราคาและระยะเวลาเรือ LCL',
      description: 'ดูค่าระวางอ้างอิงและเวลาเรือถึงอเล็กซานเดรีย เทียบค่ารับของที่คลังแยกสินค้ากับค่ารถส่งถึงคลังในไคโร',
    },
    pickupCta: 'ขอราคารับเองที่อเล็กซานเดรียหรือเอลเดเคลา',
    warehouseCta: 'ขอราคาส่งถึงคลังในไคโร',
    articleLabel: 'คู่มือ LCL และ ACID สำหรับอียิปต์ (ภาษาอาหรับ)',
    costsNav: 'ดูค่าขนส่ง LCL',
    costTitle: 'ส่ง LCL จากจีนไปอียิปต์ราคาเท่าไร?',
    costs: [
      ['ค่าใช้จ่ายต้นทางและค่าระวางเรือ', 'ระบุว่าจะรับจากผู้ขายหรือให้ส่งเข้าคลังรวมสินค้า แจ้งขนาดหลังแพ็กและน้ำหนักรวมเพื่อเช็กหน่วยคิดเงินกับค่าขั้นต่ำ'],
      ['ค่าแยกสินค้าและปล่อยของปลายทาง', 'ขอชื่อและที่อยู่คลังที่ปล่อยสินค้า แยกค่าเปิดตู้ ค่าปล่อยของและค่าฝากเก็บออกจากค่าดำเนินพิธีการและภาษี'],
      ['ค่ารถไปคลังในไคโร', 'ให้ที่อยู่และเวลารับของเดียวกันในการเทียบราคา ขอให้ระบุค่ารอรถ เงื่อนไขรถเข้าคลัง และผู้รับผิดชอบขนลง'],
    ],
    costPhotoAlts: ['พนักงานตรวจกล่องข้างเครื่องชั่งในคลัง', 'รถยกเคลื่อนพาเลตที่ปากตู้คอนเทนเนอร์', 'พาเลตเตรียมจัดส่งอยู่ข้างรถบรรทุก'],
    rateExample: {
      title: 'เซี่ยงไฮ้–อเล็กซานเดรีย · ราคาอ้างอิงตลาดไตรมาส 4 ปี 2026',
      unit: 'ดอลลาร์สหรัฐต่อลูกบาศก์เมตรที่คิดเงิน',
      detail: 'ถ้าคิดเงินที่ 3 ลูกบาศก์เมตร ค่าระวางเรืออยู่ที่ 300–420 ดอลลาร์สหรัฐ ค่าต้นทาง ค่าดำเนินการปลายทาง ภาษี และค่ารถไปไคโรคิดแยก ส่งขนาดกล่องและวันสินค้าพร้อมให้ HB ตรวจราคาของเที่ยวจริง',
      source: 'ราคาอ้างอิงจาก DDPLINK',
    },
    sailingExample: {
      title: 'จากเรือออกเซี่ยงไฮ้ถึงอเล็กซานเดรีย',
      unit: 'วันเดินเรือ',
      detail: 'ตัวอย่างตารางเรือ CMA CGM BEX2 สองเที่ยวในปี 2026 คือ 12 พฤศจิกายนถึง 10 ธันวาคม และ 12 ตุลาคมถึง 16 พฤศจิกายน เผื่อเวลาแยกสำหรับรวมสินค้า ปล่อยของ และรถส่งคลัง',
      sourceLabels: ['เที่ยวเดือนพฤศจิกายน', 'เที่ยวเดือนตุลาคม'],
    },
    transit: {
      nav: 'ดูระยะเวลาถึงปลายทาง',
      title: 'เรือถึงวันไหน และคลังรับของได้เมื่อไร?',
      lead: 'แจ้งวันที่ของพร้อมและช่วงเวลาที่คลังปลายทางรับของได้ จากนั้นขอวันคาดการณ์แยกเป็นสามช่วง',
      stages: [
        ['เรือถึงท่า', 'ยืนยันวันปิดรับสินค้าที่คลังรวม วันเรือออก และท่าเทียบเรือปลายทาง รวมถึงกำหนดถ่ายลำถ้ามี'],
        ['รับสินค้าที่คลังแยก', 'หลังเปิดตู้และผ่านขั้นตอนปล่อยของ ให้ยืนยันวันแรกที่รถเข้ารับได้และวันที่เริ่มเก็บค่าฝากสินค้า'],
        ['ส่งถึงคลังในไคโร', 'จองรถและเวลารับของหลังทราบกำหนดปล่อย ระบุทางเข้าคลังกับอุปกรณ์ขนลงที่มี'],
      ],
    },
  },
  vi: {
    hero: {
      title: 'Vận chuyển hàng lẻ đường biển từ Trung Quốc đến Ai Cập',
      intro: 'Xem cước và thời gian tàu đến Alexandria, rồi so sánh nhận hàng tại kho rút hàng ở Alexandria hoặc El Dekheila với giao kho Cairo sau khi hàng được giải phóng.',
    },
    search: {
      title: 'Vận chuyển Trung Quốc – Ai Cập | Cước và thời gian LCL',
      description: 'Tham khảo cước biển LCL và thời gian tàu đến Alexandria. Tách phí nhận hàng tại kho rút hàng và cước xe giao kho Cairo.',
    },
    pickupCta: 'Báo giá nhận tại Alexandria hoặc El Dekheila',
    warehouseCta: 'Báo giá giao kho tại Cairo',
    articleLabel: 'Hướng dẫn LCL và ACID cho Ai Cập (tiếng Ả Rập)',
    costsNav: 'Xem cước và phụ phí LCL',
    costTitle: 'Gửi hàng lẻ từ Trung Quốc đi Ai Cập tốn bao nhiêu?',
    costs: [
      ['Chi phí đầu Trung Quốc và cước biển', 'Xác định hàng được giao vào kho gom hay cần lấy tận xưởng. Gửi số kiện, kích thước sau đóng gói và trọng lượng cả bì để xác nhận cách tính và cước tối thiểu.'],
      ['Rút hàng và giao kiện tại Ai Cập', 'Yêu cầu địa chỉ kho rút hàng, phí giao kiện và ngày bắt đầu tính lưu kho. Tách riêng phí thủ tục, thuế và các khoản người nhận phải trả.'],
      ['Xe giao đến kho Cairo', 'Nếu có nhà xe riêng, dùng cùng địa chỉ kho nhận và điểm lấy hàng để so sánh. Xác nhận phí chờ, lối xe vào và bên phụ trách dỡ hàng.'],
    ],
    costPhotoAlts: ['Nhân viên kho kiểm kiện bên cân sàn', 'Xe nâng chuyển pallet tại cửa container mở', 'Pallet hàng đặt cạnh xe tải để giao nội địa'],
    rateExample: {
      title: 'Thượng Hải đi Alexandria · cước tham khảo quý IV năm 2026',
      unit: 'USD trên mỗi m³ tính cước',
      detail: 'Nếu tính cước theo 3 m³, chặng biển vào khoảng 300–420 USD. Phí đầu đi, thao tác đầu đến, thuế và xe đến Cairo tính riêng. Gửi ngày sẵn hàng và kích thước kiện để HB báo giá theo lô.',
      source: 'Cước tham khảo từ DDPLINK',
    },
    sailingExample: {
      title: 'Từ lúc tàu rời Thượng Hải đến khi cập Alexandria',
      unit: 'ngày đường biển',
      detail: 'Hai lịch tàu CMA CGM BEX2 năm 2026: 12/11 đến 10/12 và 12/10 đến 16/11. Tính riêng thời gian gom hàng, giải phóng hàng và giao kho Cairo.',
      sourceLabels: ['Chuyến tháng 11', 'Chuyến tháng 10'],
    },
    transit: {
      nav: 'Xem thời gian đến cảng và giao kho',
      title: 'Khi nào tàu đến, lấy được hàng và giao đến kho?',
      lead: 'Nêu ngày hàng sẵn ở Trung Quốc và khung giờ phía Cairo nhận hàng. Chốt ba mốc dự kiến trước khi chọn chuyến.',
      stages: [
        ['Tàu đến cảng', 'Xác nhận ngày chốt nhận tại kho gom, lịch tàu, cảng chuyển tải nếu có và bến dỡ dự kiến.'],
        ['Hàng sẵn sàng để nhận', 'Tách thời gian rút hàng và làm thủ tục khỏi ngày tàu đến. Yêu cầu đại lý xác nhận giờ lấy và ngày tính lưu kho.'],
        ['Giao kho tại Cairo', 'Đặt xe sau khi được xác nhận lịch lấy hàng. Báo trước khung giờ nhận, lối xe vào và thiết bị dỡ.'],
      ],
    },
  },
} satisfies Record<'zh' | 'es' | 'fr' | 'ru' | 'pt' | 'tr' | 'th' | 'vi', LocalizedEgyptPlanning>;

export function egyptPlanningLocale(locale: string): LocalizedEgyptPlanning | undefined {
  return Object.hasOwn(egyptPlanningLocales, locale) ? egyptPlanningLocales[locale as keyof typeof egyptPlanningLocales] : undefined;
}
