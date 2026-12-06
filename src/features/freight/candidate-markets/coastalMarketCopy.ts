import type { SeaDeliveryOption, SeaEvidencePhoto } from './SeaDeliverySections';

import { portugalCopy } from './portugalCopy';
import { vietnameseCoastalMarket } from '../../vietnamese-preview/coastalMarkets';

export const coastalMarketSlugs = ['sri-lanka', 'greece', 'portugal'] as const;
export type CoastalMarket = typeof coastalMarketSlugs[number];

export function isCoastalMarket(slug: string): slug is CoastalMarket {
  return coastalMarketSlugs.includes(slug as CoastalMarket);
}

type TextGroup = readonly (readonly [title: string, detail: string])[];
export type MarketCopy = {
  name: string;
  title: string;
  searchTitle: string;
  description: string;
  serviceType: string;
  intro: string;
  ask: string;
  quoteHeading: string;
  options: readonly SeaDeliveryOption[];
  quoteNote: string;
  planningHeading: string;
  planning: TextGroup;
  checksHeading: string;
  checks: TextGroup;
  sources: readonly (readonly [label: string, href: string])[];
  photosHeading: string;
  photos: readonly SeaEvidencePhoto[];
  faq: TextGroup;
  final: string;
};

const cix = 'https://www.cma-cgm.com/ebusiness/schedules/line-services/flyer/CIX?route=1';
const colomboTerminals = 'https://www.slpa.lk/port-colombo/terminals';
const sriLankaCustoms = 'https://www.customs.gov.lk/services/importing-goods/';
const sriLankaInland = 'https://www.maersk.com/local-information/imea/sri-lanka';
const piraeusRoute = 'https://www.cma-cgm.com/ebusiness/schedules/line-services/flyer/BEX';
const thessalonikiTerminal = 'https://www.thpa.gr/container-handling/';
const greekImports = 'https://www.maersk.com/local-information/europe/greece/import';
const ics2 = 'https://taxation-customs.ec.europa.eu/customs/customs-security/import-control-system-2_en';

const ccBySa = {url: 'https://creativecommons.org/licenses/by-sa/4.0/', label: 'CC BY-SA 4.0'};
const colomboPortPhoto = {
  src: '/images/freight/sri-lanka/colombo-harbour.webp',
  source: 'https://commons.wikimedia.org/wiki/File:ColomboHarbour-November2015-01.JPG',
};
const piraeusPortPhoto = {
  src: '/images/freight/greece/piraeus-container-terminal.webp',
  source: 'https://commons.wikimedia.org/wiki/File:Container_port_of_Piraeus_2026.jpg',
};

export const coastalMarketCopy = {
  portugal: portugalCopy,
  'sri-lanka': {
    en: {
      name: 'Sri Lanka',
      title: 'Sea freight from China to Sri Lanka',
      searchTitle: 'China to Sri Lanka Sea Freight | Colombo FCL & LCL',
      description: 'Compare China to Colombo sea freight for a full container or LCL cargo. Ask about terminal pickup, CFS collection, or onward delivery to Kandy.',
      serviceType: 'Sea freight quotation and cargo delivery assessment',
      intro: 'Buying cartons of packaging, fittings or machinery parts from China? Choose between collecting a full container at Colombo, taking loose cargo from a CFS, or pricing a truck to Kandy after release.',
      ask: 'Choose how to receive your cargo',
      quoteHeading: 'Where will you collect the shipment?',
      options: [
        {id:'colombo-fcl', title:'Colombo full-container pickup', detail:'For buyers with a broker and a truck. Compare the same box size and readiness date, then confirm the discharge terminal, equipment free time and the empty-return depot.', destination:'Sri Lanka · Colombo FCL terminal pickup', notes:'Quote Colombo FCL terminal pickup. Confirm discharge terminal, release charges, equipment free time and empty-return depot.', action:'Ask for a Colombo FCL quote'},
        {id:'colombo-cfs', title:'Colombo LCL warehouse collection', detail:'For small orders from one or several suppliers. List each package and check where the consolidated cargo is unpacked, when your pieces can be collected and what the warehouse charges.', destination:'Sri Lanka · Colombo LCL CFS pickup', notes:'Quote Colombo LCL with CFS pickup. Review each package, LCL availability, named CFS, cargo release and local handling charges.', action:'Ask for a Colombo LCL quote'},
        {id:'kandy', title:'Kandy delivery after release', detail:'When stock goes inland, send the delivery address and describe the unloading area. Ask the driver and broker where cargo changes hands and who pays for waiting time.', destination:'Sri Lanka · Kandy delivery address', notes:'Assess delivery to Kandy after Colombo release. Quote inland transport separately and confirm vehicle access, unloading and waiting charges.', action:'Assess delivery to Kandy'},
      ],
      quoteNote: 'HB checks the available sailings, cargo acceptance and the consignee’s pickup or delivery arrangement against each enquiry.',
      planningHeading: 'Compare the bill at the point where you take delivery',
      planning: [
        ['FCL and LCL use a different cost basis', 'Ask for the box rate in FCL. For LCL, give the outside dimensions and gross weight of each package so the quote can show its charging basis, minimums and CFS handling. Compare both through collection.'],
        ['Read the arrival date and the collection date separately', 'A sailing schedule can show when the ship is due in Colombo. Ask the agent for the expected release date and, for LCL, when deconsolidation is expected to finish.'],
        ['Distinguish Colombo from its terminals', 'CMA CGM’s CIX service information lists China calls and Colombo. Use the picked voyage to verify the actual discharge terminal. The delivery order or agent then identifies where the truck or consignee collects the cargo.'],
      ],
      checksHeading: 'What your broker needs before the vessel arrives',
      checks: [
        ['Start with the importer and the release documents', 'Provide the consignee, invoice, packing list and draft transport document. The importer’s broker can confirm the CusDec filing and whether additional paperwork applies to the goods.'],
        ['Match supplier cartons to the consolidation list', 'Mark each outer carton with a supplier and package reference. Keep item counts, dimensions and gross weights available so the CFS handover can be checked against the documents.'],
        ['Price the inland leg with local access in mind', 'For delivery inland, confirm who books the truck after release, whether the consignee has a forklift and what happens if the receiving appointment changes.'],
      ],
      sources: [['CMA CGM · China–Colombo service information',cix],['Sri Lanka Ports Authority · Colombo terminals',colomboTerminals],['Sri Lanka Customs · import declaration and release',sriLankaCustoms],['Maersk · Sri Lanka inland services',sriLankaInland]],
      photosHeading: 'Colombo Harbour and origin cargo checks',
      photos: [
        {src:colomboPortPhoto.src, alt:'Ships and container cranes at Colombo Harbour', caption:'Colombo Harbour in 2015, photographed by Rehman Abubakr. Resized and reformatted for the web.',credit:{url:colomboPortPhoto.source,label:'Original photo',license:ccBySa}},
        {src:'/images/operations/warehouse-receiving-count-candid-v1.webp',alt:'Warehouse worker checks cartons during receiving',caption:'Origin receiving reference. Record each supplier’s cartons before consolidation.'},
        {src:'/images/operations/carton-cargo-net-restraint-anonymized.webp',alt:'Cargo net restraining packaged goods',caption:'Origin securing reference. Leave space for restraints when quoting the loaded dimensions.'},
      ],
      faq: [
        ['Can my suppliers deliver separately to the China consolidation warehouse?', 'Ask for the receiving cutoff, warehouse address and required carton marks for each supplier. If one lot misses the cutoff, check the cost of waiting versus sending it separately.'],
        ['Does the port ETA tell me when I can collect LCL cargo?', 'Check the release notice and CFS deconsolidation status. Ask for the pickup depot and its charges before sending the truck.'],
        ['Can I compare Colombo pickup with delivery to Kandy?', 'Use the same cargo details, sailing and release assumptions for both. Confirm the collection charges in Colombo and price the truck, unloading and any waiting time separately.'],
      ],
      final: 'Send your China pickup city, supplier count, ready date and each package’s dimensions and gross weight. Add the CFS pickup preference or the Kandy delivery address if applicable.',
    },
    zh: {
      name: '斯里兰卡',
      title: '中国到斯里兰卡海运',
      searchTitle: '中国到斯里兰卡海运｜科伦坡整柜、拼箱运费询价',
      description: '比较中国到斯里兰卡科伦坡的整柜与拼箱运费，核对码头提柜、拆箱仓提货、清关和康提派送的报价范围。',
      serviceType: '海运询价与货物交付评估',
      intro: '从中国采购包装耗材、五金或设备零件？先确认货到科伦坡后是码头提整柜、到拆箱仓自提散货，还是放行后送康提。交接点不同，目的地收费也不同。',
      ask: '选提货方式询价',
      quoteHeading: '在码头、拆箱仓，还是康提交接？',
      options: [
        {id:'colombo-fcl', title:'科伦坡整柜码头自提', detail:'收货人已有报关代理和提柜车队时，按同一箱型、货好日期核主运费，再确认实际卸货码头、免用箱期和空箱还柜点。', destination:'斯里兰卡 · 科伦坡整柜码头自提', notes:'按科伦坡整柜码头自提核价，确认卸货码头、放货费用、免用箱期和空柜归还点。', action:'询科伦坡整柜运费'},
        {id:'colombo-cfs', title:'科伦坡拼箱拆箱仓提货', detail:'少量补货或几个供应商集货时，提交每件外包装数据，确认拼箱收货截止、目的地拆箱仓、可提日期和仓库收费。', destination:'斯里兰卡 · 科伦坡拼箱拆箱仓自提', notes:'询科伦坡 LCL 拆箱仓自提。确认包装数据、拼箱受理、拆箱仓位置、放货和仓库操作费。', action:'询科伦坡拼箱运费'},
        {id:'kandy', title:'科伦坡放行后送康提', detail:'填写详细收货地址和卸货条件。先核当地代理何时交车，再核车型、等候计费和收货方能否自行卸货。', destination:'斯里兰卡 · 康提收货地址', notes:'评估科伦坡放行后到康提，分列卡车、等候与卸货费用，确认入场条件和签收责任。', action:'评估康提派送'},
      ],
      quoteNote: 'HB 按货物、船期和收货人安排核对可承运范围，逐票确认提货或送仓条件。',
      planningHeading: '把报价比到同一个提货节点',
      planning: [
        ['整柜按柜核，拼箱看计费吨和仓费', '整柜报价锁定箱型和装货日期。拼箱提交逐件长宽高、毛重，让报价列明计费依据、最低收费和目的地拆箱仓费用，再比较到手成本。'],
        ['船到、货放行和可提货分开问', '船司船期只给出船舶预计到港。整柜还需确认放货；拼箱另问拆箱完成和分拨可提日期，安排提货车时预留这个间隔。'],
        ['科伦坡是港口，提货要认实际码头或仓库', 'CMA CGM 的 CIX 航线资料列有中国起运港和科伦坡。实际卸货码头、提柜闸口或拆箱仓，以该票船期、放货文件及代理通知为准。'],
      ],
      checksHeading: '开船前给清关代理哪些资料？',
      checks: [
        ['先对进口方和 CusDec', '把收货人、发票、装箱单和运输单证草稿交给当地代理。由进口方核对 CusDec 申报和货物适用的补充文件。'],
        ['多个供应商分开核件数', '外箱保留供应商和批次标识，装箱单保留逐件重量、尺寸及箱数，防止到仓分拨时混单或漏件。'],
        ['内陆送货按现场卸货条件核价', '补充康提交付地址、收货时段、场地限高及叉车条件。提前写明谁安排放行后的车辆、等候和卸货。'],
      ],
      sources: [['CMA CGM · 中国至科伦坡航线资料',cix],['斯里兰卡港务局 · 科伦坡码头',colomboTerminals],['斯里兰卡海关 · 进口申报及放行',sriLankaCustoms],['Maersk · 斯里兰卡内陆运输',sriLankaInland]],
      photosHeading: '科伦坡港与起运端装运参考',
      photos: [
        {src:colomboPortPhoto.src,alt:'科伦坡港的船舶和集装箱起重机',caption:'科伦坡港，Rehman Abubakr 摄于 2015 年。网页版本已缩放并转换格式。',credit:{url:colomboPortPhoto.source,label:'原始照片',license:ccBySa}},
        {src:'/images/operations/warehouse-receiving-count-candid-v1.webp',alt:'仓库人员在收货时清点纸箱',caption:'起运端收货作业参考。合并前记录各供应商的到仓件数。'},
        {src:'/images/operations/carton-cargo-net-restraint-anonymized.webp',alt:'网兜固定已包装货物',caption:'起运端货物固定参考。量装载尺寸时也要给加固材料和绑扎留空间。'},
      ],
      faq: [
        ['几个中国供应商能分别送仓再一起装吗？','询价时先注明各批的货好日期、供应商、件数和驻仓安排。如果有一批晚于截止时间，再比较顺延合并还是分开出运的成本。'],
        ['科伦坡到港当天能提拼箱货吗？','先核放货及拆箱完成时间，再确认可提日期和仓库地址。卡车预约按实际收货窗口安排。'],
        ['科伦坡自提和康提到货怎么比？','用相同起运日期、货量和清关边界核价。把科伦坡提货前费用与续程车费、等候及卸货分别列出来。'],
      ],
      final: '发来中国提货城市、供应商数量、货好日期、每件外包装尺寸与毛重；需要目的地拆箱仓自提或内陆派送时，注明提货方式或详细地址。',
    },
  },
  greece: {
    en: {
      name: 'Greece',
      title: 'Sea freight from China to Greece',
      searchTitle: 'China to Greece Sea Freight | Piraeus & Thessaloniki',
      description: 'Compare shipping from China to Piraeus or Thessaloniki. Check cargo release, FCL and LCL destination charges and warehouse delivery in Attica.',
      serviceType: 'Sea freight quotation and port delivery assessment',
      intro: 'Importing shop fixtures, furniture or factory parts from China? Get a port quote for Piraeus or Thessaloniki and compare it with the cost of getting the same cargo to your receiving address.',
      ask: 'Compare port and warehouse quotes',
      quoteHeading: 'Choose the Greek handover point before comparing quotes',
      options: [
        {id:'piraeus', title:'Piraeus pickup for the Athens area', detail:'For importers collecting around Attica. Ask the carrier to name the discharge terminal, local agent and release point. For FCL, put the empty-return depot and deadline on the quote.', destination:'Greece · Piraeus terminal pickup', notes:'Quote Piraeus as the discharge port. Confirm terminal or warehouse release, pickup charges, and the empty-return depot when applicable.', action:'Price Piraeus pickup'},
        {id:'thessaloniki', title:'Thessaloniki for northern Greece', detail:'For buyers receiving in central Macedonia or farther north. Ask whether the offered voyage unloads in Thessaloniki and whether the inland quote starts from that terminal.', destination:'Greece · Thessaloniki terminal pickup', notes:'Quote Thessaloniki as discharge port, check connecting sailing if needed, and itemize release and pickup charges.', action:'Price Thessaloniki pickup'},
        {id:'attica', title:'Delivery to an Attica warehouse', detail:'Give the postcode, unloading hours and vehicle limits when the receiver needs stock brought to its own dock. Have the quote show waiting, unloading and container return separately.', destination:'Greece · Attica warehouse delivery', notes:'Assess delivery to an Attica warehouse after release. Confirm postcode, slot, vehicle access, unloading, waiting and any container return.', action:'Price delivery in Attica'},
      ],
      quoteNote: 'HB assesses the available ocean route and handover scope for the cargo, importer and receiving address.',
      planningHeading: 'Which port gets the cargo to your buyer more efficiently?',
      planning: [
        ['Piraeus: check the itinerary and terminal', 'CMA CGM’s published BEX service route includes calls in China and Piraeus. Compare the vessel and discharge terminal for the proposed booking, then price the truck leg if delivery is in Attica.'],
        ['Thessaloniki: compare the northbound leg', 'The Port of Thessaloniki lists its Pier 6 container terminal. For a northern destination, compare unloading there against Piraeus plus inland trucking, using the same delivery deadline and weight.'],
        ['FCL at the terminal and LCL at the warehouse', 'FCL typically needs a vehicle slot and an empty-return plan. For groupage, ask the forwarder to name the unloading warehouse and when you can collect the separate packages.'],
      ],
      checksHeading: 'Avoid missing the release window',
      checks: [
        ['Ask who files the ICS2 entry information', 'Send the parties and goods information requested by the carrier or house filer. Confirm the first EU entry and the ENS data deadline with the filing party.'],
        ['Confirm the importer and customs release', 'Have the importer and broker check the EORI, goods description and classification and the invoice and packing data. Ask where clearance occurs and who obtains release before sending the truck.'],
        ['Separate storage from vehicle and equipment time', 'Check when each clock starts and what is included in the written offer. For an empty return, include the named depot and who makes the appointment.'],
      ],
      sources: [['CMA CGM · China–Piraeus BEX service information',piraeusRoute],['Port of Thessaloniki · container terminal',thessalonikiTerminal],['Maersk · Greece import and release information',greekImports],['European Commission · ICS2 filing',ics2]],
      photosHeading: 'Greek port and packing references',
      photos: [
        {src:piraeusPortPhoto.src,alt:'Container cranes and yard at the Port of Piraeus',caption:'Piraeus container port, photographed by Aaaatu in May 2026. Resized and reformatted for the web.',credit:{url:piraeusPortPhoto.source,label:'Original photo',license:ccBySa}},
        {src:'/images/operations/warehouse-wheel-hub-pallet-inspection-client-case.webp',alt:'Inspection of parts on pallets in a warehouse',caption:'Origin inspection reference. Confirm the type of pallet and gross weight before deciding on equipment.'},
        {src:'/images/operations/container-loading-forklift-wide-v1.webp',alt:'Forklift at an open container with packaged goods',caption:'Origin loading reference. Check loading and unloading space for the proposed equipment.'},
      ],
      faq: [
        ['Is Piraeus or Thessaloniki better for northern Greece?', 'Compare each bill’s port of discharge, any connecting sailing, the first available collection date and the truck cost to your address. The shortest ocean leg can still be followed by a longer inland leg.'],
        ['Does an ocean quote cover the Athens warehouse leg?', 'Ask the provider to name the delivery postcode, truck type and unloading boundary on the quote. Check whether storage, duties and tax or vehicle waiting are billed separately.'],
        ['Can I use a port-to-port quote for an island delivery?', 'Ask for the exact island and delivery address. Price the mainland handover, any ferry transfer and the island delivery separately to confirm the scope.'],
      ],
      final: 'Share the China pickup location and ready date, equipment or package dimensions, goods and gross weight. Give the chosen port or postcode and the latest date your warehouse can receive the cargo.',
    },
    zh: {
      name: '希腊',
      title: '中国到希腊海运',
      searchTitle: '中国到希腊海运｜比雷埃夫斯、塞萨洛尼基运费',
      description: '核对中国到希腊比雷埃夫斯与塞萨洛尼基的整柜和拼箱方案，分列码头放货、还柜及雅典周边到仓运费。',
      serviceType: '海运询价与港口交付评估',
      intro: '从中国进口门店货架、家具或工厂配件？先比较卸在比雷埃夫斯还是塞萨洛尼基，再把码头自提与雅典周边送仓分别核价，订舱前弄清提货和还柜由谁负责。',
      ask: '按卸货港或仓库询价',
      quoteHeading: '雅典周边、希腊北部，在哪卸更合适？',
      options: [
        {id:'piraeus', title:'比雷埃夫斯港自提', detail:'适合在雅典及阿提卡安排提货的买家。请船司列明卸货码头、放货代理及提柜点，整柜另核空柜返还和期限。', destination:'希腊 · 比雷埃夫斯港自提', notes:'按比雷埃夫斯卸货核价，确认码头或拆箱仓放货、提货相关费用及适用的还柜点。', action:'询比雷埃夫斯港运费'},
        {id:'thessaloniki', title:'塞萨洛尼基港自提', detail:'北部工厂或仓库收货时，请船司确认是否卸在塞萨洛尼基当地码头，若需要换船，另核后程船期和货物可提日期。', destination:'希腊 · 塞萨洛尼基港自提', notes:'按塞萨洛尼基卸货核价；核对是否需接驳、放货安排、当地提货费用。', action:'询塞萨洛尼基港运费'},
        {id:'attica', title:'雅典周边及阿提卡到仓', detail:'给出邮编、月台时段和车长限制。对照报价中的卸货、车辆等候及整柜还箱，确认谁安排和承担。', destination:'希腊 · 雅典周边阿提卡仓库', notes:'评估放货后送雅典周边仓。按收货邮编、车型、卸货、车辆等候和适用的还柜费用拆分。', action:'询阿提卡到仓费用'},
      ],
      quoteNote: 'HB 按货物、进口方和实际收货地址核对船期、目的港操作及交付范围。',
      planningHeading: '选港先看最终收货地',
      planning: [
        ['比雷埃夫斯：核对挂港和卸货码头', 'CMA CGM 公布的 BEX 航线列有中国挂港和比雷埃夫斯。订舱时对照实际航次和卸货码头，收货在阿提卡的可再核短驳。'],
        ['塞萨洛尼基：把两种北部交付方案算到同一地址', '塞萨洛尼基港务局公布了 6 号码头的集装箱作业区。对比在当地卸货与在比雷埃夫斯卸货后卡车北运，把船期、可提日期和完整到仓费用放在一起看。'],
        ['整柜提柜和拼箱提件分开安排', '整柜通常要核闸口和空柜归还；拼箱则请代理说明拆箱仓地址、计费依据、可提件数及仓库放货时间。'],
      ],
      checksHeading: '订舱和到港之间，先确认三项交接',
      checks: [
        ['明确谁提交 ICS2 的 ENS', '向船司或分单申报方提供准确的货物和交易方资料。首入欧盟口岸及申报截止时间由申报方按该票航次核对。'],
        ['进口方与放货代理提前对单', '由进口商与代理核对 EORI、货描、税则分类、发票和装箱单，确认清关地点并取得放货确认，再安排车辆。'],
        ['堆存、用箱和车辆等候分别记账', '让报价分别写清各类费用何时起算及免费期。整柜还箱另确认预约方、还柜堆场和适用费用。'],
      ],
      sources: [['CMA CGM · 中国至比雷埃夫斯 BEX 航线',piraeusRoute],['塞萨洛尼基港务局 · 集装箱码头',thessalonikiTerminal],['Maersk · 希腊进口与放货资料',greekImports],['欧盟委员会 · ICS2 申报要求',ics2]],
      photosHeading: '比雷埃夫斯港与装柜前核对',
      photos: [
        {src:piraeusPortPhoto.src,alt:'比雷埃夫斯港的集装箱集散区和岸桥',caption:'比雷埃夫斯集装箱港，Aaaatu 摄于 2026 年 5 月。网页版本已缩放并转换格式。',credit:{url:piraeusPortPhoto.source,label:'原始照片',license:ccBySa}},
        {src:'/images/operations/warehouse-wheel-hub-pallet-inspection-client-case.webp',alt:'仓库里的托盘与配件核验',caption:'起运端托盘核验参考。询柜前先确认托盘形态和毛重。'},
        {src:'/images/operations/container-loading-forklift-wide-v1.webp',alt:'叉车在载有包装货物的集装箱门口作业',caption:'起运端装柜参考。按箱型核装卸空间，并提前和目的地确认卸货设备。'},
      ],
      faq: [
        ['往希腊北部运货，哪个港更合适？','把两份方案核到同一个仓库地址，比较卸货港、是否要接驳、预计可提日期和卡车费用。船段先到也可能需要更长的内陆段。'],
        ['报价写到比雷埃夫斯，是否包含送雅典仓库？','按收货邮编请货代另列卡车费、卸货和等候，确认税费、仓储与还柜由哪一方承担。'],
        ['收货地址在希腊岛屿，怎样核价？','提供岛名、邮编和卸货条件，按实际路线分别确认大陆提货、轮渡接驳和岛上派送。'],
      ],
      final: '发来中国提货地点、货好日期、货物品名、箱件尺寸和毛重；注明目标卸货港或收货邮编，以及仓库最晚收货日。',
    },
  },
} as const satisfies Record<CoastalMarket, Record<'en'|'zh', MarketCopy>>;

export const coastalThaiCopy = {
  'sri-lanka': {
    name: 'ศรีลังกา',
    title: 'ขนส่งทางเรือจากจีนไปศรีลังกา',
    searchTitle: 'ขนส่งจากจีนไปศรีลังกา | ราคา FCL และ LCL ถึงโคลัมโบ',
    description: 'เทียบค่าเรือจากจีนไปโคลัมโบทั้งตู้เต็มและตู้รวม ขอราคาถึงเทอร์มินัล คลังแยกสินค้า CFS หรือปลายทางในแคนดี',
    serviceType: 'ประเมินค่าขนส่งทางเรือและจุดส่งมอบ',
    intro: 'ซื้อวัสดุบรรจุภัณฑ์ ฮาร์ดแวร์ หรืออะไหล่จากจีน? เทียบการรับตู้ที่โคลัมโบ รับของรายชิ้นจากคลัง CFS หรือส่งต่อถึงแคนดีหลังปล่อยสินค้า',
    ask: 'เลือกวิธีรับสินค้าเพื่อขอราคา',
    quoteHeading: 'จะรับสินค้าที่ท่า ที่คลังแยก หรือส่งถึงแคนดี?',
    options: [
      {id:'colombo-fcl', shipmentType:'FCL', deliveryScope:'terminal', title:'รับตู้เต็มที่โคลัมโบ', detail:'เหมาะเมื่อมีตัวแทนออกของและรถรับตู้แล้ว ใช้ขนาดตู้และวันที่พร้อมส่งเหมือนกันเมื่อเทียบราคา ตรวจชื่อเทอร์มินัล ระยะปลอดค่าใช้ตู้ และจุดคืนตู้เปล่า', destination:'ศรีลังกา · รับตู้เต็มที่โคลัมโบ', notes:'ขอราคา FCL ถึงโคลัมโบ ยืนยันเทอร์มินัล ค่าปล่อยสินค้า ระยะปลอดค่าใช้ตู้ และจุดคืนตู้เปล่า', action:'ขอราคา FCL ถึงโคลัมโบ'},
      {id:'colombo-cfs', shipmentType:'LCL', deliveryScope:'warehouse', title:'รับตู้รวมที่คลัง CFS โคลัมโบ', detail:'แจ้งจำนวนและขนาดแต่ละหีบห่อเมื่อส่งล็อตเล็กหรือรวมของหลายโรงงาน ถามชื่อคลังเปิดตู้ วันรับของได้ และค่าดำเนินการของคลัง', destination:'ศรีลังกา · รับสินค้า LCL ที่ CFS โคลัมโบ', notes:'ขอราคา LCL ถึงคลัง CFS โคลัมโบ เช็กบรรจุภัณฑ์ การรับขน สถานที่ปล่อยของ และค่าใช้จ่ายคลัง', action:'ขอราคา LCL ถึงโคลัมโบ'},
      {id:'kandy', deliveryScope:'warehouse', title:'ส่งต่อถึงแคนดีหลังปล่อยสินค้า', detail:'ให้ที่อยู่และข้อจำกัดพื้นที่ขนลง ยืนยันจุดที่ตัวแทนส่งต่อให้รถ ผู้ขนลง และค่ารอรถ', destination:'ศรีลังกา · ที่อยู่รับสินค้าในแคนดี', notes:'แยกค่ารถจากโคลัมโบไปแคนดีหลังปล่อยสินค้า พร้อมประเมินทางเข้ารถ อุปกรณ์ขนลง และค่ารอ', action:'ประเมินค่ารถถึงแคนดี'},
    ],
    quoteNote: 'HB ตรวจเที่ยวเรือ การรับขน และเงื่อนไขรับหรือส่งต่อกับข้อมูลจริงของแต่ละเที่ยว',
    planningHeading: 'เทียบค่าขนส่งให้ถึงจุดรับเดียวกัน',
    planning: [
      ['ตู้เต็มคิดต่อตู้ ตู้รวมดูหน่วยคิดเงินและค่าคลัง', 'ตู้เต็มให้ขอราคาตามขนาดตู้ ส่วนตู้รวมให้แจ้งขนาดภายนอกและน้ำหนักรวมแต่ละชิ้น เพื่อแสดงหน่วยคิดเงิน ยอดขั้นต่ำ และค่า CFS ให้ครบจนถึงจุดรับ'],
      ['แยกวันเรือถึงจากวันรับสินค้าได้', 'ตารางเรือแสดงวันคาดว่าจะถึงโคลัมโบ ให้ตัวแทนแจ้งวันปล่อยสินค้า และวันคลังเปิดตู้เสร็จสำหรับล็อต LCL'],
      ['ยืนยันชื่อเทอร์มินัลหรือคลังจริง', 'เส้นทาง CIX ของ CMA CGM มีท่าต้นทางในจีนและโคลัมโบ ตรวจเทอร์มินัลที่เที่ยวจองใช้ แล้วอ้างใบสั่งปล่อยสินค้าและข้อมูลตัวแทนเพื่อจัดรถรับที่ถูกจุด'],
    ],
    checksHeading: 'เอกสารที่ตัวแทนต้องใช้ก่อนเรือถึง',
    checks: [
      ['ตรวจข้อมูลผู้รับและ CusDec', 'ให้ชื่อผู้รับ ใบกำกับสินค้า ใบรายการบรรจุหีบห่อ และร่างเอกสารขนส่งแก่ตัวแทน ให้ตัวแทนยืนยันการยื่น CusDec และเอกสารเพิ่มเติมตามชนิดสินค้า'],
      ['แยกกล่องตามผู้ขาย', 'ระบุผู้ขายและเลขกล่องบนบรรจุภัณฑ์ จดจำนวน ขนาด กับน้ำหนักรวม เพื่อเทียบของที่ CFS ปล่อยกับรายการ'],
      ['ประเมินค่ารถตามหน้างานจริง', 'ยืนยันผู้จองรถหลังปล่อยสินค้า รถยกที่ปลายทาง เวลานัด และค่าใช้จ่ายหากต้องเปลี่ยนนัดรับ'],
    ],
    sources: [['CMA CGM · ตารางเส้นทางจีน–โคลัมโบ',cix],['การท่าเรือศรีลังกา · เทอร์มินัลโคลัมโบ',colomboTerminals],['ศุลกากรศรีลังกา · นำเข้าและปล่อยสินค้า',sriLankaCustoms],['Maersk · ขนส่งทางบกในศรีลังกา',sriLankaInland]],
    photosHeading: 'ท่าเรือโคลัมโบและตัวอย่างตรวจของต้นทาง',
    photos: [
      {src:colomboPortPhoto.src, alt:'เรือและเครนตู้สินค้าที่โคลัมโบ', caption:'ท่าเรือโคลัมโบ ถ่ายโดย Rehman Abubakr เมื่อปี 2015 ปรับขนาดสำหรับเว็บ',credit:{url:colomboPortPhoto.source,label:'ภาพต้นฉบับ',license:ccBySa}},
      {src:'/images/operations/warehouse-receiving-count-candid-v1.webp',alt:'เจ้าหน้าที่คลังตรวจนับกล่อง',caption:'บันทึกจำนวนกล่องแยกตามผู้ขายก่อนรวมสินค้า'},
      {src:'/images/operations/carton-cargo-net-restraint-anonymized.webp',alt:'ตาข่ายยึดสินค้าที่แพ็กแล้ว',caption:'เผื่อพื้นที่ติดตั้งสายรัดและวัสดุยึดสินค้าเมื่อประเมินขนาดบรรทุก'},
    ],
    faq: [
      ['ให้ผู้ขายส่งเข้าคลังจีนคนละรอบได้ไหม?', 'ถามที่อยู่ เวลาปิดรับ และเครื่องหมายกล่องสำหรับแต่ละราย ถ้าล็อตหนึ่งไม่ทัน ให้เทียบต้นทุนการรอกับการส่งแยก'],
      ['เรือถึงวันไหนรับตู้รวมได้วันนั้นหรือไม่?', 'เช็กประกาศปล่อยของและผลเปิดตู้ที่ CFS ก่อนส่งรถ ให้ยืนยันคลังและค่าใช้จ่ายตามจริง'],
      ['เปรียบเทียบรับโคลัมโบกับส่งแคนดีอย่างไร?', 'ใช้ข้อมูลสินค้า เที่ยวเรือ และเงื่อนไขปล่อยของชุดเดียวกัน เทียบค่าโคลัมโบและเพิ่มค่ารถ ค่าขนลง และค่ารอในแผนไปแคนดี'],
    ],
    final: 'แจ้งเมืองรับของในจีน จำนวนผู้ขาย วันที่พร้อมส่ง ขนาดและน้ำหนักรวมแต่ละชิ้น พร้อมระบุว่าจะรับเองที่ CFS หรือให้ส่งถึงที่อยู่ในแคนดี',
  },
  greece: {
    name: 'กรีซ',
    title: 'ขนส่งทางเรือจากจีนไปกรีซ',
    searchTitle: 'ขนส่งจากจีนไปกรีซ | ค่าระวางถึงไพรีอัสหรือเทสซาโลนีกี',
    description: 'เทียบค่าเรือจากจีนไปไพรีอัสหรือเทสซาโลนีกี ตรวจค่าปล่อยสินค้า ค่าคลังตู้รวม และค่ารถถึงคลังในแอตติกา',
    serviceType: 'ประเมินค่าขนส่งทางเรือและการรับสินค้าที่ท่า',
    intro: 'นำเข้าชั้นวาง เฟอร์นิเจอร์ หรืออะไหล่โรงงานจากจีน? ขอราคาถึงไพรีอัสหรือเทสซาโลนีกี แล้วเทียบกับค่ารวมถึงที่อยู่รับสินค้าจริง',
    ask: 'ขอราคาเปรียบเทียบถึงท่าหรือคลัง',
    quoteHeading: 'เลือกจุดส่งมอบในกรีซก่อนเทียบราคา',
    options: [
      {id:'piraeus', deliveryScope:'terminal', title:'รับที่ไพรีอัสสำหรับพื้นที่เอเธนส์', detail:'ขอชื่อเทอร์มินัล ตัวแทน และจุดปล่อยของ หากรับตู้เต็ม ให้ระบุลานคืนตู้และวันครบกำหนดในใบเสนอราคา', destination:'กรีซ · รับสินค้าที่ท่าไพรีอัส', notes:'ประเมินลงเรือที่ไพรีอัส ยืนยันเทอร์มินัลหรือคลังปล่อยของ ค่ารับ และลานคืนตู้ตามกรณี', action:'ขอราคาถึงไพรีอัส'},
      {id:'thessaloniki', deliveryScope:'terminal', title:'รับที่เทสซาโลนีกีสำหรับกรีซตอนเหนือ', detail:'หากรับของที่มาซิโดเนียตอนกลางหรือจังหวัดทางเหนือ ให้เช็กว่าเที่ยวเสนอจะลงท่านี้และคิดค่ารถต่อจากเทอร์มินัลเดียวกัน', destination:'กรีซ · รับสินค้าที่เทสซาโลนีกี', notes:'ประเมินลงเรือที่เทสซาโลนีกี ตรวจเรือต่อและแยกค่าปล่อยของกับค่ารับสินค้าที่ท่า', action:'ขอราคาถึงเทสซาโลนีกี'},
      {id:'attica', deliveryScope:'warehouse', title:'ส่งถึงคลังในแอตติกา', detail:'แจ้งรหัสไปรษณีย์ เวลาขนลง และข้อจำกัดรถสำหรับคลังปลายทาง แยกค่ารอ ค่าขนลง และค่าคืนตู้ในใบเสนอราคา', destination:'กรีซ · ส่งถึงคลังในแอตติกา', notes:'ประเมินส่งถึงคลังในแอตติกาหลังปล่อยสินค้า ยืนยันรหัสไปรษณีย์ เวลานัด ข้อจำกัดรถ การขนลง ค่ารอ และเงื่อนไขคืนตู้', action:'ขอราคาส่งถึงคลังแอตติกา'},
    ],
    quoteNote: 'HB ยืนยันเส้นทางและขอบเขตส่งมอบตามสินค้า ผู้นำเข้า และที่อยู่รับของจริง',
    planningHeading: 'เลือกท่าเรือตามที่อยู่ผู้รับ',
    planning: [
      ['ไพรีอัส: ตรวจเที่ยวเรือและเทอร์มินัล', 'เส้นทาง BEX ของ CMA CGM ระบุท่าในจีนและไพรีอัส ตรวจเที่ยวเรือและเทอร์มินัลที่เสนอ แล้วขอค่ารถต่อเมื่อปลายทางอยู่ในแอตติกา'],
      ['เทสซาโลนีกี: เทียบค่ารถไปตอนเหนือ', 'ท่าเรือเทสซาโลนีกีระบุเทอร์มินัลตู้สินค้าที่ท่าเทียบเรือหมายเลข 6 เทียบกับลงไพรีอัสแล้วต่อรถ โดยกำหนดวันส่งมอบและน้ำหนักเดียวกัน'],
      ['รับตู้เต็มที่ท่าหรือรับตู้รวมที่คลัง', 'ตู้เต็มควรจองเวลารถและวางแผนคืนตู้ ตู้รวมให้ถามชื่อคลังแยกสินค้าและวันรับกล่องแต่ละชิ้น'],
    ],
    checksHeading: 'เตรียมข้อมูลให้พร้อมก่อนวันปล่อยสินค้า',
    checks: [
      ['ยืนยันผู้ยื่น ENS ในระบบ ICS2', 'ส่งข้อมูลคู่ค้าและสินค้าให้สายเรือหรือผู้ยื่นใบตราส่งย่อย ยืนยันจุดแรกที่เข้าอียูและกำหนดส่งข้อมูล ENS กับผู้ยื่น'],
      ['ยืนยันผู้นำเข้าและสถานที่ออกของ', 'ให้ผู้นำเข้าและตัวแทนตรวจ EORI คำอธิบาย พิกัดสินค้า ใบกำกับ และรายการบรรจุ ยืนยันสถานที่ออกของและการอนุมัติปล่อยสินค้าก่อนจัดรถ'],
      ['แยกค่าฝากเก็บ ค่าตู้ และค่ารอรถ', 'ขอเวลาเริ่มคิดค่าใช้จ่ายและรายการที่รวมในใบเสนอราคาเป็นลายลักษณ์อักษร หากมีการคืนตู้ ให้ระบุลานและผู้จองเวลา'],
    ],
    sources: [['CMA CGM · เส้นทาง BEX จีน–ไพรีอัส',piraeusRoute],['ท่าเรือเทสซาโลนีกี · เทอร์มินัลตู้สินค้า',thessalonikiTerminal],['Maersk · นำเข้าและปล่อยสินค้าในกรีซ',greekImports],['คณะกรรมาธิการยุโรป · ระบบ ICS2',ics2]],
    photosHeading: 'ภาพท่าไพรีอัสและงานเตรียมสินค้าต้นทาง',
    photos: [
      {src:piraeusPortPhoto.src,alt:'เครนและลานตู้สินค้าที่ไพรีอัส',caption:'ท่าเรือตู้สินค้าที่ไพรีอัส ถ่ายโดย Aaaatu ในเดือนพฤษภาคม 2026 ปรับขนาดสำหรับเว็บ',credit:{url:piraeusPortPhoto.source,label:'ภาพต้นฉบับ',license:ccBySa}},
      {src:'/images/operations/warehouse-wheel-hub-pallet-inspection-client-case.webp',alt:'ตรวจชิ้นส่วนบนพาเลตในคลัง',caption:'ยืนยันประเภทพาเลตและน้ำหนักรวมก่อนเลือกตู้และอุปกรณ์'},
      {src:'/images/operations/container-loading-forklift-wide-v1.webp',alt:'รถยกหน้าตู้ที่บรรจุสินค้า',caption:'เช็กพื้นที่ยกทั้งตอนโหลดและตอนขนลงสำหรับตู้ที่เลือก'},
    ],
    faq: [
      ['ส่งไปกรีซตอนเหนือเลือกท่าไหนดี?', 'เทียบท่าลงเรือ เที่ยวต่อ วันรับได้ และค่ารถถึงที่อยู่เดียวกัน ระยะทางเรือที่สั้นกว่าอาจมีช่วงรถยาวกว่า'],
      ['ราคาเรือรวมส่งคลังเอเธนส์หรือไม่?', 'ขอให้ใบเสนอราคาระบุรหัสไปรษณีย์ ประเภทรถ และผู้รับผิดชอบขนลง พร้อมแยกค่าฝากเก็บ อากร ภาษี และค่ารอรถ'],
      ['ใช้ราคาจากท่าเรือถึงท่าเรือเพื่อส่งถึงเกาะได้ไหม?', 'ส่งชื่อเกาะและที่อยู่รับของ แล้วแยกค่ารับที่แผ่นดินใหญ่ ค่าเรือเฟอร์รี และค่ารถไปถึงจุดส่งบนเกาะ'],
    ],
    final: 'ส่งเมืองรับสินค้าในจีน วันที่สินค้าพร้อม ชื่อสินค้า ขนาดกล่องหรืออุปกรณ์ และน้ำหนักรวม พร้อมระบุท่าเรือหรือรหัสไปรษณีย์และวันสุดท้ายที่คลังรับได้',
  },
} as const satisfies Record<Exclude<CoastalMarket,'portugal'>, MarketCopy>;

export function getCoastalMarketCopy(country: CoastalMarket, locale: string): MarketCopy {
  if (locale === 'vi') return vietnameseCoastalMarket(country, country === 'portugal' ? coastalMarketCopy.portugal.en : coastalThaiCopy[country]);
  if (locale === 'th' && country !== 'portugal') return coastalThaiCopy[country];
  if (country === 'portugal' && locale === 'pt') return coastalMarketCopy.portugal.pt;
  return coastalMarketCopy[country][locale === 'zh' ? 'zh' : 'en'];
}
