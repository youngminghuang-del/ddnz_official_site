import { countryBuyerGuideAdditionalCopy } from './countryBuyerGuideAdditionalCopy';

export type BuyerGuide = {
  nav: string;
  title: string;
  intro: string;
  cards: readonly (readonly [title: string, answer: string])[];
  quote: { label: string; destination: string; notes: string; shipmentType?: 'LCL' };
  reference: string;
  article?: string;
};

export const buyerGuideSources = {
  turkey: 'https://www.kumport.com.tr/tarifeler/',
  egypt: 'https://www.nafeza.gov.eg/en/news/latest_update/74',
  thailand: 'https://www.boi.go.th/upload/content/Cost_of_Doing_Business_2026.pdf#page=63',
  'united-states': 'https://www.fmc.gov/detention-and-demurrage/',
} as const;

export type BuyerGuideCountry = keyof typeof buyerGuideSources;

type BuyerGuideLocale = 'en' | 'zh' | 'ar' | 'es' | 'fr' | 'pt' | 'ru' | 'th' | 'tr' | 'vi';

export const countryBuyerGuideCopy = {
  turkey: {
    ...countryBuyerGuideAdditionalCopy["turkey"],
    en: {
      nav: 'Compare the Istanbul handoff',
      title: 'Compare China-to-Türkiye freight quotes at the same Istanbul address',
      intro: 'For a few pallets, ask where your cartons will actually be released in the Ambarlı area. For a full container, compare Ambarlı and İzmit against the same delivery address and cargo-ready date.',
      cards: [
        ['Find the LCL release warehouse before booking', 'Ask for the discharge terminal, the container freight station (CFS) that will release your pallets, and the name and contact of the destination agent. Get both a CFS pickup price and a warehouse-delivery price. Check which release, handling and storage charges remain payable locally, when storage starts and whether a minimum charge applies.'],
        ['Send packed dimensions, including the pallet', 'For example, six pallets measuring 1.2 × 1.0 × 1.5 m each total 10.8 m³ before any additional packing. Give the gross weight and say whether the pallets can be stacked. Ask how the consolidator calculates chargeable volume and whether re-palletising or a pallet exchange is quoted.'],
        ['For FCL, compare truck and unloading costs as well as sailings', 'If the receiver is east of Istanbul, ask for the same delivery address via Ambarlı and İzmit. Confirm the terminal, truck access, unloading window and empty-container return depot. For a crated machine, provide the heaviest piece and lifting requirements before the truck is quoted.'],
      ],
      quote: {label:'Compare Ambarlı LCL pickup and Istanbul delivery',destination:'Türkiye · Istanbul warehouse via Ambarlı',shipmentType:'LCL',notes:'Quote the same packed shipment for collection at the actual Ambarlı-area CFS and for delivery to my Istanbul address. Name the discharge terminal, release warehouse, local handling, storage terms and final truck charges.'},
      reference: 'Kumport terminal tariff',
    },
    zh: {
      nav: '伊斯坦布尔交付怎么比价',
      title: '中国到土耳其海运，怎样按同一个伊斯坦布尔地址比价？',
      intro: '几托拼箱，先确认安巴尔勒一带的实际放货仓。整柜发往伊斯坦布尔东侧或科贾埃利时，可用同一收货地址、箱型和货好日对照安巴尔勒与伊兹米特方案。',
      cards: [
        ['拼箱自提要问到具体拆箱仓', '报价请同时写清卸船码头、拆箱放货仓（CFS）及当地代理。把「拆箱仓自提」与「送到仓库」列成两份报价，确认放货费、拆箱操作、仓储的起算日和最低收费，以及哪几项收货人须在当地支付。'],
        ['托盘外尺寸按打好包装后量', '例如 6 托，每托外尺寸 1.2 × 1.0 × 1.5 米，体积合计 10.8 立方米。补齐每托毛重和能否堆叠，再让拼箱商说明计费口径，确认换托或重新打托是否另计。'],
        ['整柜比价把车和卸货算进去', '同一地址分别核对两港卸船、提柜和空柜返还点。如果发设备，发来最重木箱、吊点、车辆可进的时段和厂门净高。起运报价低时，也要看当地拖车、现场等候、吊装是否另收。'],
      ],
      quote: {label:'对比安巴尔勒自提和伊斯坦布尔到仓',destination:'土耳其 · 伊斯坦布尔仓库（经安巴尔勒）',shipmentType:'LCL',notes:'请用同一票货对比安巴尔勒实际拆箱仓自提和伊斯坦布尔到仓。分列卸船码头、放货仓、当地操作、仓储和末段卡车。'},
      reference: 'Kumport 码头费率参考',
    },
    tr: {
      nav: 'Ambarlı’da teslimi karşılaştırın',
      title: 'Çin’den Türkiye’ye navlun teklifini aynı teslim adresiyle karşılaştırın',
      intro: 'Birkaç palet için önce Ambarlı’da yükü teslim alacağınız depoyu öğrenin. Tam konteynerde Ambarlı ve İzmit seçeneklerini aynı alıcı adresi ve yük hazır tarihiyle karşılaştırın.',
      cards: [
        ['Parsiyel yükü hangi depodan alacaksınız?', 'Tahliye terminalini, kolilerin ayrıştırılıp teslim edileceği depoyu (CFS) ve varış acentesini sorun. Depodan teslim alma ile İstanbul’daki adresinize teslim için iki teklif isteyin. Teslim, elleçleme ve depolama ücretlerini ve depolamanın hangi gün başladığını ayrı ayrı yazdırın.'],
        ['Paletin dış ölçüsünü ambalajdan sonra alın', 'Örneğin, her biri 1,2 × 1,0 × 1,5 m olan altı palet toplam 10,8 m³ yer kaplar. Brüt ağırlığı ve üst üste konulup konulamayacağını da bildirin. Navluna esas hacmin nasıl hesaplandığını ve palet değişiminin fiyata dahil olup olmadığını sorun.'],
        ['Tam konteynerde kara ayağını da fiyatlandırın', 'İstanbul’un doğusuna veya Kocaeli’ye teslim için iki limanı aynı fabrika adresiyle kıyaslayın. Konteynerin teslim alınacağı terminali, boş konteynerin iade yerini ve boşaltma saatini yazdırın. Makine sandıklarında en ağır parçayı ve kaldırma noktalarını paylaşın.'],
      ],
      quote: {label:'Ambarlı depo teslimini ve İstanbul’a teslimi karşılaştırın',destination:'Türkiye · Ambarlı üzerinden İstanbul deposu',shipmentType:'LCL',notes:'Aynı paletli yük için Ambarlı’daki ayrıştırma deposundan teslim ve İstanbul adresine teslim fiyatlarını ayırın. Terminali, depoyu, depolama koşullarını ve son taşıma ücretlerini belirtin.'},
      reference: 'Kumport terminal tarifesi',
      article: 'Palet ölçüsünden parsiyel hacim hesabı',
    },
  },
  egypt: {
    ...countryBuyerGuideAdditionalCopy["egypt"],
    en: {
      nav: 'Check ACID and cargo release',
      title: 'Check the ACID file before pricing delivery from China to Cairo',
      intro: 'Set the ocean and inland delivery scope separately. For LCL via Alexandria or El Dekheila, identify the warehouse that will release your cartons and the party handling clearance before the Cairo truck leg.',
      cards: [
        ['Ask what happens if the supplier or port changes', 'Before loading, have the Egyptian importer or its broker check Nafeza and the party details against the draft invoice and transport documents. If the exporter, consignee, port or cargo details change, give the broker the old and proposed values and confirm how the file and transport documents must be updated before shipment.'],
        ['Match the CargoX filing to the house bill', 'Agree who will send the validated documents through CargoX where applicable. For consolidated cargo, give the consolidator the shipment reference and ask how the house bill will be linked to the master bill. Check the ACID, exporter and importer identifiers on the relevant drafts before approval.'],
        ['Get the address and the trigger for each arrival charge', 'For Alexandria or El Dekheila, request the actual deconsolidation warehouse, the event that starts billable storage and the pickup release conditions. To a Cairo warehouse, quote the truck after release on a separate line, with waiting time and unloading scope. Keep brokerage and duties outside the transport subtotal unless explicitly included.'],
      ],
      quote: {label:'Price Cairo delivery after cargo release',destination:'Egypt · Cairo warehouse after cargo release',shipmentType:'LCL',notes:'Confirm the Egyptian importer and ACID workflow, the discharge port and named release warehouse. Separate LCL freight, arrival charges and post-release truck delivery. I will confirm the Cairo address and receiving hours.'},
      reference: 'Nafeza on ACID and CargoX',
    },
    zh: {
      nav: '核对 ACID 与放货',
      title: '中国到埃及拼箱，先核 ACID，再算开罗到仓',
      intro: '报价单写亚历山大港或代盖赫莱港，还要问具体在哪间拆箱仓放货。先把进口放货、当地费用与放货后的开罗卡车分开，才知道两份运价差在哪。',
      cards: [
        ['订舱后改供应商或卸货港怎么办？', '装船前由埃及进口商或报关行用 Nafeza 核对申报资料与发票、提单草稿。如果出口方、收货人、卸货港或货物资料变更，把原值和新值发给进口方，先确认 ACI 档案和运输单证需要如何更新。'],
        ['拼箱逐票核对分提单与主提单', '先约定由谁通过 CargoX 发送所需文件。多供应商集货时，另把每票货的关联资料交给拼箱商，确认主、分提单怎样对应，并逐票核对相关单证上的 ACID、进出口方编号和品名。'],
        ['比较同一放货点之后的总费用', '让服务方列出放货仓名称、仓储起算日、放货费和自提条件。送开罗时单列清关放货后卡车、等待和卸货，报关费与税费分别确认。给出收货地点和仓库签收窗口，可以避免拿港口报价与到仓价直接相比。'],
      ],
      quote: {label:'询埃及放货后送开罗仓费用',destination:'埃及 · 开罗仓库（放货后派送）',shipmentType:'LCL',notes:'请确认进口方、ACID 分工、实际卸货港和放货仓，分列中国起运、埃及放货与放货后卡车费用。我会补开罗仓库地址和收货窗口。'},
      reference: 'Nafeza 的 ACID 与 CargoX 说明',
    },
    ar: {
      nav: 'مراجعة ACID واستلام الشحنة',
      title: 'راجع ملف ACID قبل تسعير النقل من الصين إلى مستودع القاهرة',
      intro: 'في الشحن البحري المجمع إلى الإسكندرية أو الدخيلة، اطلب اسم مستودع التفريغ والاستلام. قارن سعر الاستلام منه بسعر التوصيل إلى القاهرة بعد الإفراج.',
      cards: [
        ['إذا تغيّر المورد أو ميناء التفريغ', 'قبل التحميل، اطلب من المستورد المصري أو المخلص مطابقة بيانات نافذة مع الفاتورة ومسودة مستند النقل. عند تغيير المصدّر أو المستلم أو الميناء أو وصف البضاعة، أرسل البيانات القديمة والجديدة إلى المخلص لتحديد الإجراء المطلوب في ملف ACI والمستندات قبل الشحن.'],
        ['طابق مستندات CargoX مع بوليصة الشحنة', 'اتفق على الجهة التي سترسل المستندات عبر CargoX عند انطباقه. اسأل شركة التجميع عن ربط البوليصة الفرعية بالرئيسية. راجع رقم ACID وأرقام تعريف المستورد والمصدّر في المستندات المعنية قبل اعتمادها.'],
        ['افصل رسوم الاستلام عن شاحنة القاهرة', 'حدد مستودع الاستلام، وموعد بدء التخزين المدفوع، ورسوم التفريغ والإفراج. اطلب تسعير الشاحنة بعد الإفراج والانتظار والتفريغ عند الوصول في بنود منفصلة، وأرسل عنوان المستودع وساعات الاستلام.'],
      ],
      quote: {label:'طلب سعر التوصيل إلى مستودع القاهرة بعد الإفراج',destination:'مصر · مستودع القاهرة بعد الإفراج',shipmentType:'LCL',notes:'يرجى تحديد ميناء التفريغ ومستودع الاستلام وتأكيد توزيع مسؤوليات ACID. أفصلوا رسوم الشحن والتخزين والإفراج عن رسوم الشاحنة إلى القاهرة.'},
      reference: 'تعليمات نافذة بشأن ACID وCargoX',
    },
  },
  thailand: {
    ...countryBuyerGuideAdditionalCopy["thailand"],
    en: {
      nav: 'Plan warehouse and factory arrival',
      title: 'Shipping from China to Thailand against a warehouse receiving date',
      intro: 'Use the date your receiver can take the cargo to compare services. Vessel arrival, cargo availability and the booked delivery slot are separate milestones.',
      cards: [
        ['Compare Laem Chabang and Bangkok using the same receiving postcode', 'Ask for the actual discharge terminal, then the depot where LCL cartons will be released. For Bangkok replenishment, ask for the earliest truck collection after release, the depot’s storage start date and delivery by your receiving slot. Put the delivery postcode and unloading method on both offers.'],
        ['Split a time-critical replenishment by SKU', 'If a Bangkok warehouse needs two SKUs for an imminent replenishment, get a separate price and acceptance check for those cartons only. Compare that urgent option with keeping the balance in the sea consolidation. Give the carton count, packed dimensions and gross weight for each group so the quote does not assume the whole order moves together.'],
        ['For a Rayong or Chonburi factory, quote the unloading plan', 'Send photos or dimensions of the gate and unloading space, the heaviest crate and the handling points. Ask whether the container trailer can enter, whether a smaller truck or crane is required, and how waiting and empty return would be charged if the gate slot moves.'],
      ],
      quote: {label:'Quote Bangkok delivery against my receiving slot',destination:'Thailand · Bangkok warehouse (LCL)',shipmentType:'LCL',notes:'Please identify the discharge terminal and actual release depot. Quote Bangkok LCL delivery by my receiving window and separate storage, waiting and unloading. I will send the delivery postcode and any time-critical SKU list.'},
      reference: 'Thailand BOI port directory',
    },
    zh: {
      nav: '按仓库收货日倒推',
      title: '中国到泰国海运，按曼谷仓库和东部工厂的收货窗口核价',
      intro: '到港、拆箱放货和仓库签收是三个时间点。请把仓库最迟可收货的日期放进询价，提前核对拆箱、卡车预约和现场卸货能否衔接。',
      cards: [
        ['曼谷补货按同一邮编比码头和放货仓', '询价时写清卸在哪个码头、拼箱在哪个仓拆箱、最早哪天可安排车辆。让两份报价使用同一仓库邮编和收货窗口，并分别列出放货前仓储、末段卡车和卸货费。林查班卸船也可能在其他地点放货，具体以订舱和当地操作确认为准。'],
        ['急补两款货，单独做一份箱单', '如果曼谷仓只有两款快断货，可先分出这些 SKU 的箱数、外尺寸和毛重，单独评估是否有可行的加急方案，其余走拼箱。比较时让承运方对每组分别写清预计可提和到仓日期，避免把整票货都按加急计价。'],
        ['春武里或罗勇送厂，先确认车能进、货能下', '发来最重木箱毛重、吊点、厂门净高和卸货区照片。请车队报价分列拖车到厂、需要时换小车或吊车、等候和还空柜。若工厂需提前预约，说明窗口错过后谁负责重新约车。'],
      ],
      quote: {label:'按收货窗口询曼谷拼箱到仓',destination:'泰国 · 曼谷仓库（拼箱）',shipmentType:'LCL',notes:'请写明卸货码头、拆箱放货仓及最早可提时间，按我的曼谷邮编和收货窗口分列仓储、卡车、等候和卸货。需要先评估的急补 SKU 会另外列出。'},
      reference: '泰国 BOI 港口资料',
    },
    th: {
      nav: 'วางแผนวันรับเข้าคลังหรือโรงงาน',
      title: 'ขนส่งจากจีนมาไทย ให้เทียบราคาตามวันที่ปลายทางรับสินค้าได้',
      intro: 'วันเรือถึง วันรับสินค้าออกจากคลังแยก และวันที่ผู้รับนัดรถเข้าคลังอาจไม่ตรงกัน ให้แจ้งกำหนดรับสินค้าและที่อยู่จริงก่อนขอราคา',
      cards: [
        ['ส่งเข้าคลังกรุงเทพฯ ให้เทียบจากรหัสไปรษณีย์เดียวกัน', 'ขอชื่อท่าเทียบเรือและคลังที่แยกสินค้าจริง พร้อมวันแรกที่รถรับสินค้าได้และวันเริ่มคิดค่าฝากคลัง ให้ทั้งสองใบเสนอราคาใช้ที่อยู่ เวลารับสินค้า และเงื่อนไขยกลงชุดเดียวกัน'],
        ['แยกเฉพาะรหัสสินค้าที่กำลังจะขาด', 'ถ้าคลังต้องเติมบางรุ่นก่อน ให้แยกจำนวนกล่อง ขนาดภายนอก และน้ำหนักรวมของรุ่นที่เร่งด่วน แล้วขอตรวจเงื่อนไขและราคาแยกจากสินค้าที่รอส่งทางเรือได้'],
        ['ส่งเครื่องจักรไปชลบุรีหรือระยอง ให้เช็กทางเข้าก่อน', 'แจ้งน้ำหนักลังที่หนักที่สุด จุดยก ความสูงประตู และเวลาที่โรงงานให้รถเข้า ให้แยกค่ารถเล็กหรือเครน ค่ารอ และค่าคืนตู้ หากรถลากตู้เข้าไม่ได้หรือมีการเปลี่ยนเวลานัด'],
      ],
      quote: {label:'ขอราคา LCL ส่งเข้าคลังกรุงเทพฯ ตามเวลานัด',destination:'ไทย · คลังกรุงเทพฯ (LCL)',shipmentType:'LCL',notes:'ขอชื่อท่าเทียบเรือ คลังแยกสินค้า และวันแรกที่รับออกได้ แยกค่าฝากคลัง ค่ารถ ค่ารอ และค่ายกลงตามรหัสไปรษณีย์และเวลารับสินค้าของคลัง'},
      reference: 'ข้อมูลท่าเรือจาก BOI',
    },
  },
  'united-states': {
    ...countryBuyerGuideAdditionalCopy["united-states"],
    en: {
      nav: 'Compare delivery to a US ZIP code',
      title: 'Compare China-to-US freight quotes at the same warehouse ZIP code',
      intro: 'For a Midwest warehouse, ask whether a West Coast port plus inland rail and an all-water sailing plus a truck leg are both available for your shipment. Compare them to the same warehouse ZIP code and required receiving date.',
      cards: [
        ['On the inland option, identify the final handoff', 'Ask whether the inland rail ramp is the contractual place of delivery or whether trucking to the warehouse is included. On each offer, locate the rail ramp or destination terminal, final truck leg and container return point. Confirm any separate chassis, rail storage, waiting or appointment fees.'],
        ['Work back from the warehouse appointment', 'Compare the estimated vessel arrival, the first date you can pick up the container and the earliest delivery appointment. Record the last free day at the terminal or ramp and the empty-return deadline separately. If an appointment slips, check which costs can continue to accrue and which party must arrange the return.'],
        ['Confirm who files before ocean loading', 'Have the importer or its broker confirm ISF responsibility and which information they need before the applicable filing deadline. Share the draft transport details with them once the routing and suppliers are known. A rate quote should also state who handles brokerage, the customs bond if required, and which duties or fees are excluded.'],
      ],
      quote: {label:'Compare shipping to my US warehouse ZIP code',destination:'United States · Midwest warehouse by ZIP code',notes:'Compare available ocean and inland rail/truck routes to the same warehouse ZIP and receiving date. Identify the final rail ramp or terminal and itemise drayage, chassis, waiting, return and any excluded brokerage or duty.'},
      reference: 'FMC guidance on detention and demurrage',
    },
    zh: {
      nav: '按美国仓库 ZIP 比价',
      title: '中国海运到美国仓库，用同一个 ZIP 比较海运和内陆段',
      intro: '如果收货点在芝加哥一带，可询问是否有经美西接铁路，以及经其他可用入境港接卡车的方案。用同一个收货 ZIP、货好日和最迟到仓日期比两份报价。',
      cards: [
        ['先认清提单交到港口、铁路场站还是仓库', '询价时请标出提单交付地、实际提柜场站和最终送货地址。铁路方案核对到站后卡车是否已包含；港口方案核对拖车、底盘和空柜返还点。铁路场站仓储、等待、临时堆放或预约有收费时请分列。'],
        ['用三天倒推仓库预约', '分别记录预计靠港日、箱子可提日和仓库最早预约日。码头或铁路场站的免堆截止日与空柜返还截止日分别核对。如果收货窗口错过，先问重新约车与等待期间可能产生哪项费用，并约定由谁负责返空。'],
        ['发船前与美国进口方确认申报分工', '确定由谁负责 ISF、报关和适用的保证金。把已明确的供应商和提单资料草稿提前交给申报方，由其按适用时限核对。比较报价时，把报关服务费、税费和海运及末段分开看。'],
      ],
      quote: {label:'按美国仓库 ZIP 比较到仓方案',destination:'美国 · 中西部仓库（按 ZIP 核价）',notes:'用同一收货 ZIP 和到仓窗口评估适用的海运接铁路或卡车方案。标明过港与铁路场站，分列末段卡车、底盘、等候、返空及另计的报关费用。'},
      reference: '美国 FMC 免用期与滞箱费用资料',
    },
  },
} satisfies Record<BuyerGuideCountry, Record<BuyerGuideLocale, BuyerGuide>>;
