import type { Language } from '../../i18n/translations';

type ServiceCards = {
  wholesale: [title: string, description: string, catalogue: string];
  supplier_search: [title: string, description: string, compare: string];
  existing_order: [title: string, description: string, quote: string, inspection: string, consolidation: string];
  freight: [title: string, description: string, quote: string, sea: string, air: string, door: string];
};

export type ServicePath = keyof ServiceCards;

type ServiceOverviewCopy = {
  intro: string;
  wholesale: string;
  options: string;
  cards: ServiceCards;
};

export const serviceOverviewCopy: Record<Language, ServiceOverviewCopy> = {
  zh: {
    intro: 'DDNZ 在中国制造和出口产品，为批发商、经销商和项目买家提供批量供货与 OEM/ODM 定制。也可协助找供应商、出货前验货、集货和出口交接。',
    wholesale: '获取批发报价',
    options: '按订单阶段选择服务',
    cards: {
      wholesale: ['批量采购与定制', '提供型号或产品参考、数量和目标市场。可确认样品、起订量、交期和品牌包装要求。', '查看产品目录'],
      supplier_search: ['找工厂与比较报价', '提供产品参考、规格和数量。按同一配置比较工厂报价，确认起订量、样品与交期。', '找供应商与比价'],
      existing_order: ['已有订单的验货与集货', '提供订单、供应商和备货日期。按约定核对产品、箱数、包装及装箱单，再衔接出运。', '提交验货与集货需求', '查看出货前验货范围', '查看集货与出口交接'],
      freight: ['中国出口与国际货运', '货物和供应商已确定，可直接询问海运、空运、铁路或到门方案。华正邦泰（Heaven Born）按约定范围执行国际货运。', '获取货运报价', '海运拼箱（LCL）', '国际空运', '评估 DDP 到门方案'],
    },
  },
  en: {
    intro: 'DDNZ manufactures and exports products from China for wholesalers, distributors and project buyers. Ask about bulk supply and OEM/ODM, or get help comparing suppliers, inspecting goods and preparing orders for export.',
    wholesale: 'Get a wholesale quote',
    options: 'Choose a service for your order',
    cards: {
      wholesale: ['Wholesale & customization', 'Share a model or product reference, quantities and target market. Discuss samples, minimum order quantities, lead times and branded packaging.', 'Browse the product catalogue'],
      supplier_search: ['Supplier search and quotes', 'Share a product reference, specifications and quantities. Compare factory offers on the same basis and confirm samples, minimum orders and lead times.', 'Find and compare suppliers'],
      existing_order: ['Inspect and consolidate orders', 'Already placed an order? Share suppliers and ready dates. Agree on product checks, carton counts, packing lists and the export handoff.', 'Request inspection or consolidation', 'Pre-shipment inspection scope', 'Consolidation and export handoff'],
      freight: ['Export & international freight', 'Already know what you are shipping? Ask about sea, air, rail or door-to-door options. Heaven Born handles international freight within the agreed scope.', 'Get a freight quote', 'Less-than-container-load (LCL) shipping', 'International air freight', 'Review DDP delivery options'],
    },
  },
  es: {
    intro: 'DDNZ fabrica y exporta productos desde China para mayoristas, distribuidores y compradores de proyectos. Consulte el suministro en volumen y OEM/ODM, o solicite ayuda para comparar proveedores, inspeccionar y preparar pedidos para exportar.',
    wholesale: 'Solicitar cotización mayorista',
    options: 'Elija un servicio para su pedido',
    cards: {
      wholesale: ['Compra al por mayor y personalización', 'Indique el modelo o la referencia, las cantidades y el mercado de destino. Consulte muestras, cantidades mínimas, plazos y embalaje de marca.', 'Ver el catálogo de productos'],
      supplier_search: ['Búsqueda y comparación de proveedores', 'Indique la referencia, las especificaciones y las cantidades. Compare cotizaciones de fábrica con las mismas condiciones y confirme muestras, mínimos y plazos.', 'Buscar y comparar proveedores'],
      existing_order: ['Inspección y consolidación de pedidos', 'Si ya realizó el pedido, indique los proveedores y las fechas de disponibilidad. Acuerde la revisión del producto, el conteo de cajas, los datos de embalaje y la entrega al equipo de exportación.', 'Solicitar inspección o consolidación', 'Alcance de la inspección antes del envío', 'Consolidación y preparación para la exportación'],
      freight: ['Exportación y transporte internacional', 'Si ya conoce la carga, consulte opciones marítimas, aéreas, ferroviarias o puerta a puerta. Heaven Born se encarga del transporte internacional según lo acordado.', 'Solicitar cotización de transporte', 'Transporte marítimo LCL', 'Transporte aéreo internacional', 'Evaluar la entrega DDP'],
    },
  },
  fr: {
    intro: 'DDNZ fabrique et exporte depuis la Chine pour les grossistes, les distributeurs et les acheteurs de projets. Demandez une offre en volume ou OEM/ODM, ou faites-vous accompagner pour comparer les fournisseurs, inspecter et préparer vos commandes pour l’export.',
    wholesale: 'Demander un devis de gros',
    options: 'Choisissez un service selon votre commande',
    cards: {
      wholesale: ['Achat en gros et personnalisation', 'Indiquez le modèle ou la référence, les quantités et le marché de destination. Précisez vos besoins en échantillons, quantités minimales, délais et emballages à votre marque.', 'Voir le catalogue de produits'],
      supplier_search: ['Recherche et comparaison de fournisseurs', 'Indiquez la référence, les spécifications et les quantités. Comparez les devis des usines sur la même base, puis confirmez les échantillons, minimums et délais.', 'Trouver et comparer des fournisseurs'],
      existing_order: ['Inspection et regroupement des commandes', 'Pour une commande déjà passée, indiquez les fournisseurs et les dates de disponibilité. Convenez des contrôles des produits et des cartons, de la liste de colisage et du passage à l’expédition.', 'Demander une inspection ou un regroupement', 'Périmètre de l’inspection avant expédition', 'Regroupement et préparation à l’export'],
      freight: ['Export et transport international', 'Vous connaissez déjà la marchandise à expédier ? Demandez une solution maritime, aérienne, ferroviaire ou porte-à-porte. Heaven Born assure le transport international selon le périmètre convenu.', 'Demander un devis de transport', 'Fret maritime LCL', 'Fret aérien international', 'Évaluer une livraison DDP'],
    },
  },
  ru: {
    intro: 'DDNZ производит и экспортирует товары из Китая для оптовиков, дистрибьюторов и проектных заказчиков. Предлагаем оптовые поставки и OEM/ODM, помогаем сравнить поставщиков, проверить товар и подготовить заказы к экспорту.',
    wholesale: 'Запросить оптовую цену',
    options: 'Выберите услугу для вашего заказа',
    cards: {
      wholesale: ['Оптовые закупки и производство на заказ', 'Сообщите модель или артикул, объём партии и рынок сбыта. Уточните образцы, минимальную партию, сроки и фирменную упаковку.', 'Посмотреть каталог товаров'],
      supplier_search: ['Поиск поставщиков и сравнение цен', 'Укажите товар, требования и объём. Сравните предложения фабрик на одинаковых условиях и уточните образцы, минимальную партию и сроки.', 'Найти и сравнить поставщиков'],
      existing_order: ['Инспекция и консолидация заказов', 'Для размещённого заказа укажите поставщиков и даты готовности. Согласуйте проверку товара, количество коробок, упаковочные данные и передачу груза в перевозку.', 'Запросить инспекцию или консолидацию', 'Проверка перед отправкой', 'Консолидация и подготовка к экспорту'],
      freight: ['Экспорт и международная доставка', 'Если груз уже известен, уточните варианты доставки морем, авиацией, по железной дороге или до двери. Международную перевозку выполняет Heaven Born в согласованном объёме.', 'Запросить тариф на перевозку', 'Морские сборные перевозки (LCL)', 'Международные авиаперевозки', 'Оценить доставку DDP'],
    },
  },
  ar: {
    intro: 'تصنّع DDNZ المنتجات وتصدّرها من الصين لتجار الجملة والموزعين ومشتري المشاريع. اطلب التوريد بالجملة أو التخصيص بنظام OEM/ODM، أو اطلب المساعدة في مقارنة الموردين وفحص البضائع وتجهيز الطلبات للتصدير.',
    wholesale: 'اطلب عرض سعر للجملة',
    options: 'اختر الخدمة المناسبة لمرحلة طلبك',
    cards: {
      wholesale: ['الشراء بالجملة والتخصيص', 'أرسل الطراز أو مرجع المنتج والكميات والسوق المستهدفة. استفسر عن العينات والحد الأدنى للطلب والمهلة والتغليف بعلامتك التجارية.', 'تصفح كتالوج المنتجات'],
      supplier_search: ['البحث عن الموردين ومقارنة العروض', 'أرسل مرجع المنتج والمواصفات والكميات. قارن عروض المصانع على أساس واحد وأكّد العينات والحد الأدنى للطلب والمهلة.', 'ابحث عن موردين وقارن بينهم'],
      existing_order: ['فحص الطلبات وتجميعها', 'إذا كنت قد طلبت البضائع، أرسل أسماء الموردين ومواعيد الجاهزية. اتفق على فحص المنتجات وعدد الصناديق وبيانات التعبئة وتسليم الشحنة للتصدير.', 'اطلب الفحص أو التجميع', 'نطاق الفحص قبل الشحن', 'التجميع وتجهيز الطلبات للتصدير'],
      freight: ['التصدير والشحن الدولي', 'إذا كانت البضاعة معروفة، استفسر عن الشحن البحري أو الجوي أو بالسكك الحديدية أو التوصيل إلى الباب. تتولى Heaven Born الشحن الدولي وفق النطاق المتفق عليه.', 'اطلب عرض سعر للشحن', 'الشحن البحري الجزئي (LCL)', 'الشحن الجوي الدولي', 'قيّم التوصيل إلى الباب بنظام DDP'],
    },
  },
  pt: {
    intro: 'A DDNZ fabrica e exporta da China para atacadistas, distribuidores e compradores de projetos. Consulte o fornecimento em volume e OEM/ODM ou solicite apoio para comparar fornecedores, inspecionar e preparar pedidos para exportação.',
    wholesale: 'Solicitar cotação no atacado',
    options: 'Escolha um serviço para o seu pedido',
    cards: {
      wholesale: ['Atacado e personalização', 'Informe o modelo ou a referência do produto, as quantidades e o mercado de destino. Consulte amostras, pedido mínimo, prazos e embalagem com sua marca.', 'Ver o catálogo de produtos'],
      supplier_search: ['Busca e comparação de fornecedores', 'Informe a referência, as especificações e as quantidades. Compare propostas de fábricas nas mesmas condições e confirme amostras, pedido mínimo e prazos.', 'Encontrar e comparar fornecedores'],
      existing_order: ['Inspeção e consolidação de pedidos', 'Se o pedido já foi feito, informe os fornecedores e as datas de disponibilidade. Combine a inspeção dos produtos, a contagem de caixas, os dados de embalagem e o encaminhamento para exportação.', 'Solicitar inspeção ou consolidação', 'Escopo da inspeção antes do embarque', 'Consolidação e preparação para exportação'],
      freight: ['Exportação e frete internacional', 'Com a carga definida, consulte opções marítimas, aéreas, ferroviárias ou porta a porta. A Heaven Born executa o transporte internacional conforme o escopo acordado.', 'Solicitar cotação de frete', 'Frete marítimo LCL', 'Frete aéreo internacional', 'Avaliar a entrega DDP'],
    },
  },
  tr: {
    intro: 'DDNZ, toptancılar, distribütörler ve proje alıcıları için Çin’de üretim ve ihracat yapar. Toplu tedarik ve OEM/ODM için teklif alın veya tedarikçi karşılaştırma, sevkiyat öncesi denetim ve ihracat hazırlığı için destek isteyin.',
    wholesale: 'Toptan fiyat teklifi alın',
    options: 'Siparişinize uygun hizmeti seçin',
    cards: {
      wholesale: ['Toptan alım ve özelleştirme', 'Modeli veya ürün referansını, miktarı ve hedef pazarı paylaşın. Numune, asgari sipariş adedi, termin ve markalı ambalaj seçeneklerini görüşün.', 'Ürün kataloğunu inceleyin'],
      supplier_search: ['Tedarikçi arama ve teklif karşılaştırma', 'Ürün referansını, teknik şartları ve miktarı paylaşın. Fabrika tekliflerini aynı koşullarda karşılaştırın ve numune, asgari adet ile termini teyit edin.', 'Tedarikçi bulun ve karşılaştırın'],
      existing_order: ['Sipariş denetimi ve konsolidasyon', 'Sipariş verildiyse tedarikçileri ve hazır olma tarihlerini bildirin. Ürün kontrolü, koli sayısı, paketleme kayıtları ve ihracat teslimini kararlaştırın.', 'Denetim veya konsolidasyon talep edin', 'Sevkiyat öncesi denetim kapsamı', 'Konsolidasyon ve ihracat hazırlığı'],
      freight: ['İhracat ve uluslararası taşımacılık', 'Yükünüz belli ise deniz, hava, demir yolu veya kapıya teslim seçeneklerini sorun. Uluslararası taşımayı Heaven Born, mutabık kalınan kapsamda yürütür.', 'Navlun teklifi alın', 'Parsiyel deniz taşımacılığı (LCL)', 'Uluslararası hava taşımacılığı', 'DDP teslimat seçeneğini değerlendirin'],
    },
  },
};
