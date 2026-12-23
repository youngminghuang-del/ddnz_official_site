import auCopy from './australiaIntl.json';
import nzCopy from './newZealandIntl.json';
import type { SeaDeliveryOption } from './SeaDeliverySections';

const photos = {
  cartons: '/images/posts/foshan-wood-furniture-shipping-sydney-documents/foshan-sideboard-packing-warehouse-retouched.webp',
  container: '/images/posts/foshan-sofas-perth-40hq-loading-plan/foshan-upholstered-furniture-container-loading.jpg',
  perth: '/images/posts/foshan-sofas-perth-40hq-loading-plan/longjiang-carton-timber-reinforcement.webp',
  delivery: '/images/posts/foshan-wood-furniture-shipping-sydney-documents/delivery-truck-tail-lift-at-ground-level.webp',
  chair: '/images/posts/foshan-wooden-chairs-new-zealand-fumigation/dining-chair-seat-underside.webp',
  crate: '/images/posts/foshan-wooden-chairs-new-zealand-fumigation/export-crate-timber-runners.webp',
};

export type FreightBrief = SeaDeliveryOption & {src: string; alt: string};

const baseAustralia = {
  zh: {
    eyebrow: '整柜与拼箱 · FCL / LCL',
    ask: '按目的港和邮编询价',
    heading: '从中国发澳洲，哪一段需要报价？',
    scenarios: [
      {
        id: 'melbourne-consolidation', src: photos.cartons, alt: '家具在仓库打包，等待集货',
        title: '佛山多厂集货发墨尔本',
        detail: '浴室柜、镜子和五金分几家工厂出货？按厂列出货好日、箱数和外尺寸，按门店标箱号。镜子另附护角、外架照片和能否叠放，方便比较拼箱与整柜。',
        destination: '澳大利亚 · 墨尔本', deliveryScope: 'warehouse',
        notes: '佛山多厂集货到墨尔本仓库。请分列提货、等货仓租、按门店分箱贴标、拼箱或整柜海运及送仓费，另核易碎品包装、承运和保险范围。',
        action: '询集货到墨尔本仓库',
      },
      {
        id: 'melbourne-local', src: photos.container, alt: '打开柜门查看整柜家具的装载情况',
        title: '已订舱，询墨尔本当地费用',
        detail: '已有货代订舱，可提供到货通知、箱型或拼箱体积、预计到港日和提货点。请注明由谁报关、谁付税，以及货物放行后自提还是送仓。',
        destination: '澳大利亚 · 墨尔本港',
        notes: '已订舱，只询墨尔本目的港段。请列明清关代理费、税费、放行后提货、拖车或自提条件、卸货和还空柜费用，标出已含项目。',
        action: '询墨尔本目的港费用',
      },
      {
        id: 'sydney-warehouse', src: photos.delivery, alt: '送货车将液压尾板降到地面',
        title: '悉尼博塔尼港到仓库或门店',
        detail: '提供区名、邮编、可收货时段和最重一件的重量。门店没有叉车，先确认能否用尾板车卸货，整柜还要核对车辆进场和还柜时间。',
        destination: '澳大利亚 · 悉尼（博塔尼港）', deliveryScope: 'door',
        notes: '询悉尼博塔尼港到指定地址。请核对码头或拆箱仓提货、预约派送、尾板卸货、等待费及适用的还柜费。',
        action: '询悉尼到门运费',
      },
      {
        id: 'perth-warehouse', src: photos.perth, alt: '家具外箱用木条加固，保护箱角',
        title: '弗里曼特尔港到珀斯仓库',
        detail: '从佛山发沙发或大件家具，先量好加固后的外箱尺寸。发来珀斯收货区名和邮编，注明仓库能否接整柜。若不能，单列拆柜、换车和送仓费用。',
        destination: '澳大利亚 · 珀斯（经弗里曼特尔港）', deliveryScope: 'warehouse',
        notes: '询中国经弗里曼特尔港到珀斯仓库的海运费和时效。请按收货邮编分列港口或拼箱仓提货、送仓、卸货及适用的还柜费，整柜无法进场时另报拆柜换车费。',
        action: '询珀斯到仓运费',
      },
    ],
    arrival: '墨尔本到仓费用怎么核对？',
    lead: '先让货代标出海运报价已含的当地费用，再用同一个收货邮编比较下面几项。拼箱按提货仓核价，整柜要算到还空柜。',
    rows: [
      ['清关和税费', '由进口方与报关行确认申报安排、关税和 GST 的付款人。多厂合柜前，逐一核对供应商发票、提单和申报份数，报关服务费与查验费分开列。'],
      ['拼箱拆箱和提货', '多个收货人的拼箱须在海关监管下于持牌场所拆分。请代理写明拆箱费、放货费、可提货日和免费存放截止日，再安排提货。'],
      ['整柜拖车和还空', '问清拖车费是否含码头准入、预约、燃油及还空。仓库卸柜需要多久？把免费等候时间、超时单价和最晚还柜日写进报价。'],
      ['工地延期或分店补货', '放行后若需暂存，发来托数、天数和各店邮编。先核实可用仓位、自提时段和分批配送条件，再比较入库、仓租、出库和逐站运费。'],
    ],
    storage: '询放行后暂存与分批配送',
    storageBrief: '墨尔本放行后暂存。请按托数与天数核实仓位、入出库、客户自提及多地址分批配送费用和预约条件。',
    docs: '多厂集货申报', lcl: '拼箱拆箱要求',
    sydney: '悉尼木家具进口单证（英文）', perth: '珀斯沙发装柜方案（英文）',
    other: '中国到新西兰海运',
    port: {id: 'sydney-port', action: '只询悉尼港到港运费', destination: '澳大利亚 · 悉尼（博塔尼港）', notes: '请按起运港、货好日与箱型报价至悉尼博塔尼港，注明直航或中转、航程、附加费、舱位和有效期。', shipmentType: 'FCL', deliveryScope: 'terminal'},
    customs: {id: 'australia-clearance', action: '核对澳洲进口清关要求', destination: '澳大利亚', notes: '请核对澳洲进口申报、木包装、生物安全与清关费用。请分列报关服务费、税费及可能的查验费。'},
    rate: {reference: '2026 年第四季度 · 悉尼整柜海运费', origins: '起运港', scope: '以上为悉尼港到港海运费及航程。港杂、清关、税费和派送另计。发往墨尔本或珀斯，请按货好日和箱型另询船期与运价。'},
  },
  en: {
    eyebrow: 'FCL & LCL · Ocean freight',
    ask: 'Get a quote by port and postcode',
    heading: 'Which part of the shipment do you need priced?',
    scenarios: [
      {
        id: 'melbourne-consolidation', src: photos.cartons, alt: 'Furniture being packed at a warehouse before collection',
        title: 'Combine Foshan orders for Melbourne',
        detail: 'Buying vanities, mirrors and fittings from different factories? List ready dates and carton sizes by supplier. Mark cartons by store. For mirrors, send photos of the frame and corner protection and flag any stacking limits.',
        destination: 'Melbourne, VIC, Australia', deliveryScope: 'warehouse',
        notes: 'Compare LCL and FCL from Foshan to a Melbourne warehouse. Itemise supplier collections, storage while waiting for orders, store labelling, ocean freight and delivery. Check packing, carrier acceptance and cover for fragile items.',
        action: 'Quote supplier consolidation',
      },
      {
        id: 'melbourne-local', src: photos.container, alt: 'Furniture loaded inside an open shipping container',
        title: 'Melbourne destination charges only',
        detail: 'Already booked the sea freight? Send the arrival notice, container size or LCL volume, ETA and collection point. Tell us who will arrange clearance and whether you want to collect after release or need cartage.',
        destination: 'Port of Melbourne, VIC, Australia',
        notes: 'Freight already booked. Quote Melbourne destination charges only. Separate brokerage, taxes, depot collection, cartage, unloading and empty return. Identify charges already covered.',
        action: 'Check Melbourne local costs',
      },
      {
        id: 'sydney-warehouse', src: photos.delivery, alt: 'A delivery truck with its tail lift at ground level',
        title: 'Port Botany to a Sydney store or warehouse',
        detail: 'Send the suburb, postcode, receiving hours and heaviest piece. If the shop has no forklift, check tail-lift access. For full containers, confirm site access and when the empty can go back.',
        destination: 'Sydney, NSW, Australia · Port Botany', deliveryScope: 'door',
        notes: 'Quote delivery from Port Botany to the Sydney address. Check terminal or depot collection, booking windows, tail-lift unloading, waiting time and empty return where applicable.',
        action: 'Quote Sydney delivery',
      },
      {
        id: 'perth-warehouse', src: photos.perth, alt: 'Timber reinforcement around a furniture carton',
        title: 'Fremantle to a Perth warehouse',
        detail: 'Shipping sofas or bulky furniture from Foshan? Measure the cartons after bracing. Send the Perth suburb and postcode and tell us if the warehouse can receive a full container. If access is tight, ask for unpacking and truck delivery separately.',
        destination: 'Perth, WA, Australia via Fremantle', deliveryScope: 'warehouse',
        notes: 'Quote sea freight from China via Fremantle to a Perth warehouse. Include transit time, wharf or LCL depot collection, cartage by postcode, unloading and any empty return. If container access is restricted, price unpacking and truck transfer separately.',
        action: 'Quote Perth warehouse delivery',
      },
    ],
    arrival: 'What does delivery from the Port of Melbourne cost?',
    lead: 'Start with the local charges already covered by your ocean quote. Compare the balance to the same postcode, including depot pickup for LCL or empty return for FCL.',
    rows: [
      ['Customs and GST', 'Agree with the importer and broker who lodges the entry and pays duty and GST. For multiple suppliers, check invoices, bills of lading and the number of entries before loading. Ask for brokerage and inspection costs separately.'],
      ['LCL depot collection', 'A container shared by different consignees must be unpacked under customs control at licensed premises. Check unpack and release fees, the first collection date and the last free storage day before booking a truck.'],
      ['Container cartage', 'Does the rate include terminal access, slot booking, fuel and empty return? Check unloading time against free waiting time, the hourly rate for delays and the empty return deadline.'],
      ['Delayed fit-out or split deliveries', 'Send pallet numbers, days required and each store’s postcode. Check availability after release and collection hours before comparing receival, storage, dispatch and transport per stop.'],
    ],
    storage: 'Check storage and split delivery options',
    storageBrief: 'Melbourne after release. Check availability, receival, storage per pallet, dispatch, customer collection times and delivery costs by stop.',
    docs: 'ABF consolidation rules', lcl: 'ABF sea cargo types',
    sydney: 'Sydney timber furniture documents', perth: 'Loading sofas for Perth',
    other: 'Sea freight to New Zealand',
    port: {id: 'sydney-port', action: 'Quote port-to-port FCL to Sydney', destination: 'Port Botany, Sydney, Australia', notes: 'Quote FCL to Port Botany by load port, cargo ready date and container size. Confirm routing, transit time, surcharges, space and validity.', shipmentType: 'FCL', deliveryScope: 'terminal'},
    customs: {id: 'australia-clearance', action: 'Check Australian import requirements', destination: 'Australia', notes: 'Please check entry requirements, timber packaging and biosecurity. List brokerage, import taxes and potential inspection fees separately.'},
    rate: {routes: 'carrier options', reference: 'Q4 2026 · Sydney FCL rates', origins: 'Ports of loading', scope: 'Ocean freight and sailing times are for Sydney only. Local charges, clearance, taxes and delivery are extra. For Melbourne or Perth, request a sailing and rate for your cargo ready date and container size.'},
  },
} as const satisfies Record<'zh' | 'en', {scenarios: readonly FreightBrief[]; [key: string]: unknown}>;

const baseNewZealand = {
  zh: {
    nav: '家具集运与到仓比价',
    heading: '佛山家具到奥克兰，怎么比较两份运费？',
    lead: '同一个奥克兰邮编，一份报价在奥克兰卸船，另一份在陶朗加卸船。先核对是否含铁路转运、拆箱和最后一程，再比较哪班船赶得上仓库预约。',
    scenarios: [
      {
        id: 'auckland-lcl', src: photos.chair, alt: '木餐椅底部的框架与连接件',
        title: '餐椅拼箱，先量打包后的外箱',
        detail: '例如 12 箱餐椅，每箱 80 × 60 × 50 厘米，合计 2.88 立方米。加托后重新量整托外尺寸，再报毛重。请货代列出计费吨、最低收费和拆箱仓提货费。',
        destination: '新西兰 · 奥克兰', shipmentType: 'LCL', deliveryScope: 'warehouse',
        notes: '中国到奥克兰家具拼箱到仓。请按实际包装体积和毛重核算运费，列明最低收费、拆箱放货、可提货日和邮编派送费用。',
        action: '询奥克兰家具拼箱',
      },
      {
        id: 'auckland-fcl', src: photos.crate, alt: '出口木箱底部的实木垫条',
        title: '整柜进仓，先确认在哪里拆柜',
        detail: '先问收货仓能否作为本票货物的 MPI 批准过渡监管场所。若不能，报价要算上转运至批准场所、拆柜、放行后送仓和还空柜。家具材质与木托、垫木的处理资料分开准备。',
        destination: '新西兰 · 奥克兰（比较奥克兰港与陶朗加港）', shipmentType: 'FCL', deliveryScope: 'warehouse',
        notes: '请按同一奥克兰邮编对比奥克兰卸船与陶朗加经 MetroPort 转运两种整柜方案。分别列铁路段、MPI 场所、拆柜、还空、派送及预计到仓日。',
        action: '比较两港整柜到仓价',
      },
    ],
    reading: '佛山木椅出口新西兰，哪些材料要核对处理要求？（英文）',
    wood: 'MPI 木制品进口要求', other: '中国到澳大利亚海运', loading: '中国多厂集货与出口',
  },
  en: {
    nav: 'Furniture freight to Auckland',
    heading: 'Comparing two quotes for furniture to Auckland?',
    lead: 'One ship unloads in Auckland. Another calls at Tauranga and connects by rail to MetroPort Auckland. For the same delivery postcode, check the rail leg, unpacking and final cartage before comparing warehouse dates.',
    scenarios: [
      {
        id: 'auckland-lcl', src: photos.chair, alt: 'Timber frame and joints beneath a dining chair',
        title: 'LCL chairs from Foshan: measure the packed cartons',
        detail: 'Twelve cartons measuring 80 × 60 × 50 cm each take up 2.88 m³. If palletised, measure the finished pallets instead. Send gross weights and ask for the weight or measure basis, minimum charge and depot collection fees.',
        destination: 'Auckland, New Zealand', shipmentType: 'LCL', deliveryScope: 'warehouse',
        notes: 'Quote LCL furniture from China to an Auckland warehouse using packed dimensions and gross weight. Include minimum charges, unpacking, release, first collection date and delivery by postcode.',
        action: 'Quote Auckland LCL freight',
      },
      {
        id: 'auckland-fcl', src: photos.crate, alt: 'Solid timber runners beneath an export crate',
        title: 'Full container: where can it be unpacked?',
        detail: 'Check whether your warehouse is an MPI-approved transitional facility for this shipment. If not, allow for transfer to one, unpacking, delivery after release and empty return. Document the furniture materials separately from timber pallets and dunnage.',
        destination: 'Auckland, New Zealand via Auckland or Tauranga', shipmentType: 'FCL', deliveryScope: 'warehouse',
        notes: 'Compare FCL discharge in Auckland with Tauranga via MetroPort to one Auckland postcode. Itemise rail, transitional facility transfer, unpacking, empty return and delivery. Give the expected warehouse date for each.',
        action: 'Compare both FCL routes',
      },
    ],
    reading: 'Do wooden chairs from Foshan need fumigation?', wood: 'MPI wood product requirements',
    other: 'Sea freight to Australia', loading: 'Supplier consolidation in China',
  },
} as const satisfies Record<'zh' | 'en', {scenarios: readonly FreightBrief[]; [key: string]: unknown}>;

type ExtraLocale = keyof typeof auCopy;
export type OceaniaLocale = ExtraLocale | keyof typeof baseAustralia;

// Keep assets, IDs and form fields identical across site templates.
function translateBriefs(base: readonly FreightBrief[], translations: typeof auCopy.fr.scenarios) {
  return base.map((brief, index) => ({...brief, ...translations[index]}));
}

function forLocales<T>(build: (locale: ExtraLocale) => T) {
  const locales = Object.keys(auCopy) as ExtraLocale[];
  return Object.fromEntries(locales.map(l => [l, build(l)])) as Record<ExtraLocale, T>;
}

export const australia = {
  ...baseAustralia,
  ...forLocales(l => ({
    ...auCopy[l],
    scenarios: translateBriefs(baseAustralia.en.scenarios, auCopy[l].scenarios),
    port: {...baseAustralia.en.port, ...auCopy[l].port},
    customs: {...baseAustralia.en.customs, ...auCopy[l].customs},
  })),
};

export const newZealand = {
  ...baseNewZealand,
  ...forLocales(l => ({
    ...nzCopy[l],
    scenarios: translateBriefs(baseNewZealand.en.scenarios, nzCopy[l].scenarios),
  })),
};
