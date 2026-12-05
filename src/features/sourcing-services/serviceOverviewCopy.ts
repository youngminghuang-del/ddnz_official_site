import type { Language } from '../../i18n/translations';

type ServiceOverviewCopy = {
  intro: string;
  wholesale: string;
  options: string;
  cards: [
    [title: string, description: string, catalogue: string],
    [title: string, description: string, inspection: string, consolidation: string, suppliers: string],
    [title: string, description: string, quote: string, sea: string, air: string, door: string],
  ];
};

export const serviceOverviewCopy: Record<Language, ServiceOverviewCopy> = {
  zh: {
    intro: 'DDNZ 在中国制造和出口产品，为批发商、经销商与项目买家提供批量供货、OEM/ODM 定制和采购支持。',
    wholesale: '获取批发报价',
    options: '按订单阶段选择服务',
    cards: [
      ['批量采购与定制', '提供型号或产品参考、数量和目标市场。可确认样品、起订量、交期和品牌包装要求。', '查看产品目录'],
      ['供应商比价、验货与集货', '正在筛选工厂，可按同一规格比价。已有订单，可按约定核对货物、包装与箱数，再安排集货出运。', '安排出货前验货', '安排多供应商集货', '寻找供应商与比价'],
      ['中国出口与国际货运', '货物和供应商已确定，可直接询问海运、空运、铁路或到门方案。华正邦泰（Heaven Born）按约定范围执行国际货运。', '获取货运报价', '海运拼箱（LCL）', '国际空运', '评估 DDP 到门方案'],
    ],
  },
  en: {
    intro: 'DDNZ manufactures and exports products from China, with bulk supply, OEM/ODM customization and sourcing support for wholesalers, distributors and project buyers.',
    wholesale: 'Get a wholesale quote',
    options: 'Choose a service for your order',
    cards: [
      ['Wholesale & customization', 'Share a model or product reference, quantities and target market. Discuss samples, minimum order quantities, lead times and branded packaging.', 'Browse the product catalogue'],
      ['Supplier comparison, inspection & consolidation', 'Compare factories against the same specification. For orders you have placed, agree on goods, packing and carton checks before consolidation.', 'Arrange a pre-shipment inspection', 'Consolidate orders from multiple suppliers', 'Find suppliers and compare quotes'],
      ['Export & international freight', 'Already know what you are shipping? Ask about sea, air, rail or door-to-door options. Heaven Born handles international freight within the agreed scope.', 'Get a freight quote', 'Less-than-container-load (LCL) shipping', 'International air freight', 'Review DDP delivery options'],
    ],
  },
  es: {
    intro: 'DDNZ fabrica y exporta desde China y ofrece suministro al por mayor, personalización OEM/ODM y apoyo en compras a mayoristas, distribuidores y compradores de proyectos.',
    wholesale: 'Solicitar cotización mayorista',
    options: 'Elija un servicio para su pedido',
    cards: [
      ['Compra al por mayor y personalización', 'Indique el modelo o la referencia, las cantidades y el mercado de destino. Consulte muestras, cantidades mínimas, plazos y embalaje de marca.', 'Ver el catálogo de productos'],
      ['Comparación de proveedores, inspección y consolidación', 'Compare fábricas con las mismas especificaciones. Para pedidos ya realizados, acuerde la revisión del producto, el embalaje y el número de cajas antes de consolidar.', 'Organizar una inspección antes del envío', 'Consolidar pedidos de varios proveedores', 'Buscar proveedores y comparar cotizaciones'],
      ['Exportación y transporte internacional', 'Si ya conoce la carga, consulte opciones marítimas, aéreas, ferroviarias o puerta a puerta. Heaven Born se encarga del transporte internacional según lo acordado.', 'Solicitar cotización de transporte', 'Transporte marítimo LCL', 'Transporte aéreo internacional', 'Evaluar la entrega DDP'],
    ],
  },
  fr: {
    intro: 'DDNZ fabrique et exporte depuis la Chine. Nous accompagnons les grossistes, les distributeurs et les acheteurs de projets pour les commandes en volume, l’OEM/ODM et la recherche de fournisseurs.',
    wholesale: 'Demander un devis de gros',
    options: 'Choisissez un service selon votre commande',
    cards: [
      ['Achat en gros et personnalisation', 'Indiquez le modèle ou la référence, les quantités et le marché de destination. Précisez vos besoins en échantillons, quantités minimales, délais et emballages à votre marque.', 'Voir le catalogue de produits'],
      ['Comparaison, inspection et regroupement', 'Comparez les usines sur le même cahier des charges. Pour une commande déjà passée, convenez des contrôles du produit, de l’emballage et du nombre de cartons avant le regroupement.', 'Organiser une inspection avant expédition', 'Regrouper les commandes de plusieurs fournisseurs', 'Trouver des fournisseurs et comparer les devis'],
      ['Export et transport international', 'Vous connaissez déjà la marchandise à expédier ? Demandez une solution maritime, aérienne, ferroviaire ou porte-à-porte. Heaven Born assure le transport international selon le périmètre convenu.', 'Demander un devis de transport', 'Fret maritime LCL', 'Fret aérien international', 'Évaluer une livraison DDP'],
    ],
  },
  ru: {
    intro: 'DDNZ производит и экспортирует товары из Китая. Мы работаем с оптовиками, дистрибьюторами и проектными заказчиками, поставляем партии товаров, выполняем заказы OEM/ODM и помогаем с закупкой.',
    wholesale: 'Запросить оптовую цену',
    options: 'Выберите услугу для вашего заказа',
    cards: [
      ['Оптовые закупки и производство на заказ', 'Сообщите модель или артикул, объём партии и рынок сбыта. Уточните образцы, минимальную партию, сроки и фирменную упаковку.', 'Посмотреть каталог товаров'],
      ['Сравнение поставщиков, инспекция и консолидация', 'Сравните фабрики по единым требованиям. Для размещённых заказов согласуйте проверку товара, упаковки и количества коробок до консолидации.', 'Заказать проверку перед отправкой', 'Объединить заказы от разных поставщиков', 'Найти поставщиков и сравнить предложения'],
      ['Экспорт и международная доставка', 'Если груз уже известен, уточните варианты доставки морем, авиацией, по железной дороге или до двери. Международную перевозку выполняет Heaven Born в согласованном объёме.', 'Запросить тариф на перевозку', 'Морские сборные перевозки (LCL)', 'Международные авиаперевозки', 'Оценить доставку DDP'],
    ],
  },
  ar: {
    intro: 'تصنّع DDNZ المنتجات وتصدّرها من الصين، وتوفر التوريد بالجملة والتخصيص بنظام OEM/ODM ودعم الشراء لتجار الجملة والموزعين ومشتري المشاريع.',
    wholesale: 'اطلب عرض سعر للجملة',
    options: 'اختر الخدمة المناسبة لمرحلة طلبك',
    cards: [
      ['الشراء بالجملة والتخصيص', 'أرسل الطراز أو مرجع المنتج والكميات والسوق المستهدفة. استفسر عن العينات والحد الأدنى للطلب والمهلة والتغليف بعلامتك التجارية.', 'تصفح كتالوج المنتجات'],
      ['مقارنة الموردين والفحص وتجميع الشحنات', 'قارن المصانع على أساس المواصفات نفسها. للطلبات القائمة، اتفق على فحص البضائع والتغليف وعدد الصناديق قبل التجميع.', 'رتّب الفحص قبل الشحن', 'اجمع طلبات من عدة موردين', 'ابحث عن موردين وقارن عروض الأسعار'],
      ['التصدير والشحن الدولي', 'إذا كانت البضاعة معروفة، استفسر عن الشحن البحري أو الجوي أو بالسكك الحديدية أو التوصيل إلى الباب. تتولى Heaven Born الشحن الدولي وفق النطاق المتفق عليه.', 'اطلب عرض سعر للشحن', 'الشحن البحري الجزئي (LCL)', 'الشحن الجوي الدولي', 'قيّم التوصيل إلى الباب بنظام DDP'],
    ],
  },
  pt: {
    intro: 'A DDNZ fabrica e exporta da China, com fornecimento em volume, personalização OEM/ODM e apoio à compra para atacadistas, distribuidores e compradores de projetos.',
    wholesale: 'Solicitar cotação no atacado',
    options: 'Escolha um serviço para o seu pedido',
    cards: [
      ['Atacado e personalização', 'Informe o modelo ou a referência do produto, as quantidades e o mercado de destino. Consulte amostras, pedido mínimo, prazos e embalagem com sua marca.', 'Ver o catálogo de produtos'],
      ['Comparação de fornecedores, inspeção e consolidação', 'Compare fábricas com as mesmas especificações. Para pedidos já feitos, combine a verificação dos produtos, embalagens e número de caixas antes da consolidação.', 'Agendar a inspeção antes do embarque', 'Consolidar pedidos de vários fornecedores', 'Encontrar fornecedores e comparar cotações'],
      ['Exportação e frete internacional', 'Com a carga definida, consulte opções marítimas, aéreas, ferroviárias ou porta a porta. A Heaven Born executa o transporte internacional conforme o escopo acordado.', 'Solicitar cotação de frete', 'Frete marítimo LCL', 'Frete aéreo internacional', 'Avaliar a entrega DDP'],
    ],
  },
  tr: {
    intro: 'DDNZ, Çin’de üretim ve ihracat yapar. Toptancılara, distribütörlere ve proje alıcılarına toplu tedarik, OEM/ODM özelleştirme ve satın alma desteği sunar.',
    wholesale: 'Toptan fiyat teklifi alın',
    options: 'Siparişinize uygun hizmeti seçin',
    cards: [
      ['Toptan alım ve özelleştirme', 'Modeli veya ürün referansını, miktarı ve hedef pazarı paylaşın. Numune, asgari sipariş adedi, termin ve markalı ambalaj seçeneklerini görüşün.', 'Ürün kataloğunu inceleyin'],
      ['Tedarikçi karşılaştırma, denetim ve konsolidasyon', 'Fabrikaları aynı teknik şartlara göre karşılaştırın. Verilmiş siparişlerde birleştirmeden önce ürün, ambalaj ve koli sayısı kontrollerini belirleyin.', 'Sevkiyat öncesi denetim planlayın', 'Farklı tedarikçilerin siparişlerini birleştirin', 'Tedarikçi bulun ve teklifleri karşılaştırın'],
      ['İhracat ve uluslararası taşımacılık', 'Yükünüz belli ise deniz, hava, demir yolu veya kapıya teslim seçeneklerini sorun. Uluslararası taşımayı Heaven Born, mutabık kalınan kapsamda yürütür.', 'Navlun teklifi alın', 'Parsiyel deniz taşımacılığı (LCL)', 'Uluslararası hava taşımacılığı', 'DDP teslimat seçeneğini değerlendirin'],
    ],
  },
};
