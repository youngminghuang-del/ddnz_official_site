type Scenario = readonly [title: string, detail: string];
type MarketCopy = {
  destination: string;
  intro: string;
  scenarios: readonly [Scenario, Scenario];
};

export const sensitiveAirScenarios = {
  oman: {
    vi: {
      destination:'Oman',
      intro:'Nếu đội bảo trì tại Oman cần phụ tùng từ Trung Quốc, cung cấp hạn nhận và khai rõ pin hoặc chất lỏng trước khi xưởng giao.',
      scenarios:[
        ['Thiết bị đo cầm tay dùng pin','Gửi mã thiết bị và pin, thông số định mức và cách đóng cùng hoặc riêng. Chốt người nhận tại công trình.'],
        ['Chất lỏng dùng trong kỳ bảo trì','Gửi tên hàng chính xác, tài liệu thành phần sẵn có, lượng mỗi bình và giờ nhận để kiểm điều kiện hãng bay.'],
      ],
    },
    en: {
      destination: 'Oman',
      intro: 'When a maintenance job in Oman depends on a part from China, give us the site receiving date and flag any batteries or liquids before the supplier sends the cartons.',
      scenarios: [
        ['A handheld tester with a battery for a service visit', 'Send the tester and battery model, battery rating, and whether it is installed or packed separately. Confirm who can receive the unit at the agreed site.'],
        ['Maintenance fluid for a planned shutdown', 'Identify the exact product, formulation document if available, and volume per container. Give the receiving window so the airline decision and local handoff can be planned together.'],
      ],
    },
    zh: {
      destination: '阿曼',
      intro: '阿曼现场检修等中国配件时，请先给出现场收货日期，并在工厂发货前说明货里是否有电池或液体。',
      scenarios: [
        ['带电检测仪赶现场检修', '提供仪器和电池型号、电池额定参数，说明是装在仪器内还是单独随箱，并确认现场由谁接收。'],
        ['停机维护前补一批维护液', '提供准确品名、已有成分文件和单容器容量，并说明现场收货时段，便于一起核对航司是否接收和到货交接。'],
      ],
    },
    ar: {
      destination: 'عُمان',
      intro: 'إذا كانت صيانة موقع في عُمان تعتمد على قطعة من الصين، حدّد موعد الاستلام وأبلغنا بوجود أي بطاريات أو سوائل قبل أن يرسل المورّد الطرود.',
      scenarios: [
        ['جهاز فحص ببطارية لزيارة صيانة', 'أرسل طراز الجهاز والبطارية وقدرتها، وبيّن هل البطارية مركّبة أم معبّأة على حدة. حدّد من يستلم الجهاز في الموقع.'],
        ['سائل صيانة قبل توقف مجدول', 'حدّد اسم المنتج والكمية في كل عبوة وأرفق بيانات التركيب إن توفرت. أعطنا نافذة الاستلام لبحث قبول الشحنة وتسليمها محلياً.'],
      ],
    },
  },
  'saudi-arabia': {
    en: {
      destination: 'Saudi Arabia',
      intro: 'If stock from China is for a Saudi store opening or launch, separate the items needed for opening day and tell us which products need an air acceptance review.',
      scenarios: [
        ['Fragrance samples for a shop launch', 'List the exact samples, container sizes and whether they use a pressurised dispenser. Ask the Saudi importer which product records are needed before dispatch.'],
        ['Battery-powered label printers for new stores', 'List printer and battery models and identify any spare batteries in the order. Provide receiving hours for the distribution centre and the launch deadline.'],
      ],
    },
    zh: {
      destination: '沙特阿拉伯',
      intro: '沙特新店等中国首批到货时，先列出开店必须到齐的商品，再标明哪些产品要做空运收货审核。',
      scenarios: [
        ['新店上市前寄香氛样品', '分项列出样品、单瓶容量及是否为加压喷雾。请沙特进口方在发货前确认本票需要的产品资料。'],
        ['新店配带电标签打印机', '列出打印机、电池型号和订单内的备用电池，补上配送中心收货时间及开店前最晚到货日。'],
      ],
    },
    ar: {
      destination: 'السعودية',
      intro: 'إذا كانت البضاعة من الصين لافتتاح متجر أو إطلاق منتج في السعودية، افصل ما يلزم ليوم الافتتاح وحدّد الأصناف التي تحتاج إلى مراجعة القبول الجوي.',
      scenarios: [
        ['عينات عطور قبل افتتاح متجر', 'اذكر المنتجات وأحجام العبوات وما إذا كانت مضغوطة. اطلب من المستورد السعودي تأكيد بيانات المنتج المطلوبة قبل الإرسال.'],
        ['طابعات ملصقات تعمل بالبطارية للفروع الجديدة', 'أرسل طرازات الطابعات والبطاريات وميّز البطاريات الاحتياطية. حدّد ساعات استقبال مركز التوزيع وآخر موعد قبل الافتتاح.'],
      ],
    },
  },
  uae: {
    vi: {
      destination:'Các Tiểu vương quốc Ả Rập Thống nhất',
      intro:'Với lô linh kiện gấp đến UAE, cung cấp đúng mã hàng và địa chỉ cuối. Khai các thành phần cần hãng bay kiểm trước khi lấy.',
      scenarios:[
        ['Phụ tùng có pin cho đội sửa','Gửi mã bộ phận và pin, thông số và cách lắp hoặc đóng tách. Nêu ngày công trình cần nhận.'],
        ['Hộp chất lỏng hoặc vật tư kỹ thuật','Khai tên sản phẩm, thể tích mỗi hộp, số kiện và hồ sơ an toàn nếu có để kiểm điều kiện vận chuyển.'],
      ],
    },
    en: {
      destination: 'United Arab Emirates',
      intro: 'Consolidating orders from several Chinese suppliers for a UAE distributor? Identify restricted items by carton before pickup and state whether the receiving point is local or an onward handoff.',
      scenarios: [
        ['Mixed cosmetics cartons for a distributor', 'List perfume, sprays and other liquids separately by supplier and carton. Send the product information for each and name the party that will take delivery in the UAE.'],
        ['Power banks in a mixed accessories order', 'Identify standalone power banks separately from equipment with batteries installed. Send model and rating details, and tell us which other cartons could move independently if acceptance differs.'],
      ],
    },
    zh: {
      destination: '阿联酋',
      intro: '给阿联酋经销商合并多家中国供应商的订单时，提货前按箱标出需要空运审核的商品，并说明是当地收货还是交给下一程承运方。',
      scenarios: [
        ['化妆品混单发给经销商', '按供应商和箱号分列香水、喷雾和其他液体，提供各产品资料，并指定在阿联酋接货的一方。'],
        ['配件订单夹带独立销售的充电宝', '把充电宝与设备内置电池分开列明，提供型号和额定参数。若收货条件不同，请标出可独立出运的其他箱件。'],
      ],
    },
    ar: {
      destination: 'الإمارات',
      intro: 'عند تجميع طلبات من مورّدين في الصين لموزّع في الإمارات، حدّد الطرود التي تحتاج إلى مراجعة قبل الاستلام واذكر نقطة التسليم المحلي أو التسليم للناقل التالي.',
      scenarios: [
        ['طلب مستحضرات تجميل من عدة مورّدين', 'أدرج العطور والبخاخات والسوائل الأخرى حسب المورّد ورقم الطرد. أرسل بيانات كل منتج وحدّد الجهة التي ستتسلّم الشحنة في الإمارات.'],
        ['بطاريات شحن متنقلة ضمن طلب إكسسوارات', 'أدرج بطاريات الشحن المتنقلة على حدة عن الأجهزة ذات البطارية المركّبة. أرسل الطراز والقدرة وحدّد الطرود التي يمكن شحنها مستقلة إذا اختلف القبول.'],
      ],
    },
  },
  europe: {
    th: {
      destination: 'ยุโรป',
      intro: 'หากส่งของด่วนไปศูนย์ซ่อมหรือไซต์งานในยุโรป ให้ระบุประเทศ รหัสไปรษณีย์ ผู้รับหลังเที่ยวบินและผู้ตรวจเอกสารก่อนจอง',
      scenarios: [
        ['อุปกรณ์ทดแทนตามการรับประกัน','แจ้งรุ่น สภาพ และว่ามีแบตเตอรี่ในตัวหรือส่งแยก แจ้งกำหนดรับสุดท้ายของศูนย์ซ่อม'],
        ['ตัวอย่างกาวสำหรับทดลองผลิต','แจ้งชื่อผลิตภัณฑ์ ขนาดบรรจุ เอกสารความปลอดภัยที่มี พร้อมวันนัดรับเข้าคลังและกำหนดทดลอง'],
      ],
    },
    en: {
      destination: 'Europe',
      intro: 'For a European service centre or project site, give the final country and postcode in the first inquiry. Clarify who takes over after the flight and whether the importer has confirmed the product paperwork.',
      scenarios: [
        ['Warranty replacement equipment for a service centre', 'Identify the exact replacement model, whether it contains a battery, and its condition. Give the service centre’s receipt deadline and tell us whether a separate battery is also needed.'],
        ['Adhesive samples for a production trial', 'Share the product identification, supplier safety information if available, and pack sizes. Give the plant’s receiving appointment and the deadline for the trial.'],
      ],
    },
    zh: {
      destination: '欧洲',
      intro: '发往欧洲维修中心或项目现场，首次询价请给出最终国家和邮编，同时说明落地后谁接货，以及进口方是否已经核对产品资料。',
      scenarios: [
        ['维修中心急需保修替换设备', '提供准确型号，说明设备是否带电池和货物当前状况，并说明是否另需独立电池及维修中心收货截止日。'],
        ['工厂试产需要胶黏剂样品', '给出准确品名、已有供应商安全资料和单包装规格，并附工厂收货预约及试产日期。'],
      ],
    },
    fr: {
      destination: 'Europe',
      intro: 'Pour un centre de réparation ou un site de production européen, indiquez le pays final et le code postal. Précisez qui réceptionne à l’arrivée et si l’importateur a vérifié le dossier produit.',
      scenarios: [
        ['Appareil de remplacement sous garantie pour un atelier', 'Communiquez le modèle, l’état de l’appareil et la présence éventuelle d’une batterie. Donnez la date limite de réception et signalez toute batterie expédiée à part.'],
        ['Échantillons de colle pour un essai en usine', 'Précisez la référence, le conditionnement et les données de sécurité disponibles. Indiquez le créneau de réception et la date prévue de l’essai.'],
      ],
    },
  },
  canada: {
    vi: {
      destination:'Canada',
      intro:'Với phụ tùng cần gấp tại kho Canada, cung cấp địa chỉ và mã bưu chính. Khai rõ pin và vật tư bảo trì trước khi lấy.',
      scenarios:[
        ['Mô-đun pin thay thế để sửa tại chỗ','Gửi mã, thông số, tình trạng và cho biết pin đóng riêng hay đi cùng máy. Nêu nhà nhập khẩu và người nhận ở kho.'],
        ['Vật tư bảo trì cho nhiều điểm sửa','Liệt kê mã, cỡ kiện và tài liệu an toàn sẵn có. Cho biết nơi nào cần trước và kiện nào có thể nhận sau.'],
      ],
    },
    th: {
      destination: 'แคนาดา',
      intro: 'กรณีส่งอะไหล่ด่วนไปคลังหรือทีมซ่อมในแคนาดา ให้แจ้งที่อยู่และรหัสไปรษณีย์ พร้อมแจงรายการแบตเตอรี่และวัสดุบำรุงรักษาก่อนนัดรับต้นทาง',
      scenarios: [
        ['โมดูลแบตเตอรี่ทดแทนสำหรับซ่อมหน้างาน','แจ้งรุ่น ค่าพิกัด สภาพ และว่าส่งแยกจากเครื่องหรือไม่ พร้อมชื่อผู้นำเข้าและผู้รับที่คลัง'],
        ['วัสดุบำรุงรักษาสำหรับหลายศูนย์ซ่อม','แจกแจงรุ่นสินค้า ขนาดบรรจุ และเอกสารความปลอดภัยที่ผู้ผลิตมี ให้ระบุว่าศูนย์ไหนต้องรับก่อนและกล่องไหนรอได้'],
      ],
    },
    en: {
      destination: 'Canada',
      intro: 'When urgent stock from China must reach a Canadian depot or field team, provide the street address and postal code. Identify batteries and maintenance products before pickup.',
      scenarios: [
        ['A replacement battery module for field service', 'Give the module model, rating, condition and whether it travels on its own. Name the Canadian importer and the depot receiving contact.'],
        ['Maintenance cartridges for several workshops', 'List product references, container sizes and available supplier safety information. State which workshop needs them first and which cartons can wait.'],
      ],
    },
    zh: {
      destination: '加拿大',
      intro: '中国急件发往加拿大维修网点或仓库时，请填写街道地址及邮编。提货前逐项标明电池和维护用品，便于核对承运和收货安排。',
      scenarios: [
        ['现场维修急需替换电池模块', '说明模块型号、额定参数、货物状况及是否独立运输，并提供加拿大进口方和仓库接货联系人。'],
        ['多个维修网点补维护用耗材', '列出准确品名、包装规格及已有供应商安全资料。注明最急的网点和收货日期，标出可另行安排的箱件。'],
      ],
    },
    fr: {
      destination: 'Canada',
      intro: 'Pour un envoi urgent de Chine vers un dépôt canadien, communiquez l’adresse et le code postal. Identifiez les batteries et les produits d’entretien avant l’enlèvement.',
      scenarios: [
        ['Module de batterie pour une intervention sur site', 'Indiquez le modèle, la capacité et l’état du module. Précisez s’il voyage séparément et nommez l’importateur ainsi que le contact au dépôt.'],
        ['Cartouches de maintenance pour plusieurs ateliers', 'Listez les références, le conditionnement et les données de sécurité disponibles. Indiquez quel atelier doit être servi en premier et à quelle date.'],
      ],
    },
  },
  'latin-america': {
    en: {
      destination: 'Latin America',
      intro: 'For a distributor in Latin America, state the final country and city. Give the importer and receiving deadline for each order, especially when supplier cartons are for different markets.',
      scenarios: [
        ['Battery-powered replacement units for warranty orders', 'Separate warranty units by final country. Give the exact model and condition, battery configuration, importer and deadline for each destination.'],
        ['Cosmetic samples for a distributor’s product selection', 'Send a sample list by formulation and pack size, with sprays identified separately. Clarify which samples need to reach each buyer first and who receives them.'],
      ],
    },
    zh: {
      destination: '拉丁美洲',
      intro: '中国供应商的货要发给不同拉美经销商时，请按订单列出最终国家、城市、进口方及收货截止日。',
      scenarios: [
        ['售后订单急需带电替换设备', '按最终收货国分批，提供准确型号、货物状况、电池装载方式，以及每个目的地的进口方和收货日期。'],
        ['经销商选品需要化妆品样品', '按配方和单包装规格列样品清单，单列喷雾。注明每位买家最先要收到哪些样品，以及由谁签收。'],
      ],
    },
    es: {
      destination: 'Latinoamérica',
      intro: 'Si un pedido desde China se reparte entre distribuidores de Latinoamérica, indique el país y la ciudad finales, el importador y la fecha de recepción de cada lote.',
      scenarios: [
        ['Equipos con batería para atender garantías', 'Separe las unidades por país de destino. Indique el modelo, su estado y cómo va la batería, además del importador y la fecha límite de recepción.'],
        ['Muestras de cosméticos para seleccionar el surtido', 'Prepare la lista por fórmula y tamaño de envase, con los aerosoles identificados por separado. Indique qué muestras necesita primero cada comprador y quién las recibe.'],
      ],
    },
    pt: {
      destination: 'América Latina',
      intro: 'Se a compra na China atende distribuidores em países diferentes da América Latina, informe país, cidade, importador e data de recebimento de cada lote.',
      scenarios: [
        ['Equipamentos com bateria para reposição em garantia', 'Separe as unidades por país de destino. Informe o modelo, a condição do aparelho, como a bateria segue, o importador e o prazo de recebimento.'],
        ['Amostras de cosméticos para definir o mix da loja', 'Liste fórmula e volume por embalagem, identificando aerossóis à parte. Informe quais amostras cada comprador precisa receber primeiro e quem fará o recebimento.'],
      ],
    },
  },
} satisfies Record<string, Partial<Record<string, MarketCopy>>>;

type Market = keyof typeof sensitiveAirScenarios;

export function sensitiveAirMarketCopy(market: string, locale: string): MarketCopy | undefined {
  if (!Object.hasOwn(sensitiveAirScenarios, market)) return;
  const translations: Partial<Record<string, MarketCopy>> = sensitiveAirScenarios[market as Market];
  return translations[locale];
}
