const crate = '/images/operations/equipment-crate-blocking-anonymized.webp';
const container = '/images/operations/container-loading-forklift-wide-v1.webp';
const consolidation = '/images/operations/warehouse-barcode-scan-candid-v1.webp';

export const thailandDeliveryCopy = {
  en: {
    title: 'Sea freight from China to Thailand',
    searchTitle: 'China to Thailand Sea Freight | Laem Chabang & Bangkok',
    description: 'Compare China to Thailand FCL and LCL freight. Quote Laem Chabang port pickup, Bangkok warehouse delivery or equipment delivery to Chonburi and Rayong.',
    intro: 'Buying machinery for an eastern Thailand factory or restocking a Bangkok warehouse? Compare Laem Chabang port pickup with delivery to your postcode, and price consolidated cargo separately from a full container.',
    summary: 'Check the actual port and terminal on the booking, then compare direct sailings and transshipment against the date your team can receive the cargo.',
    routeText: 'For heavy crates, start with access and unloading at the plant. For mixed cartons, start with the Bangkok-area depot where the consolidator will release your shipment.',
    heading: 'Choose where the Thailand freight quote ends',
    options: [
      {
        id: 'laem-chabang',
        title: 'Full-container pickup at Laem Chabang',
        detail: 'For an importer with a local trucker, name the discharge terminal and confirm release instructions, free time and the empty-return depot. Ask which terminal charges your agent will pay locally.',
        destination: 'Thailand · Laem Chabang (THLCH), terminal pickup',
        notes: 'Quote full-container sea freight to Laem Chabang terminal pickup. Confirm the discharge terminal, local charges, release, free time and empty-return point.',
        action: 'Quote Laem Chabang pickup',
      },
      {
        id: 'bangkok',
        title: 'Consolidated cargo for a Bangkok warehouse',
        detail: 'Give the postcode, carton count and dimensions per SKU. Ask the consolidator to name the port and the deconsolidation depot, then separate depot release fees from delivery to your warehouse. A Bangkok address alone does not identify the arrival port.',
        destination: 'Thailand · Bangkok warehouse (LCL delivery)',
        notes: 'Quote LCL to a Bangkok-area warehouse. Confirm the loading port, actual arrival port, deconsolidation depot, storage and last-mile delivery, with destination charges itemised.',
        action: 'Quote Bangkok LCL delivery',
      },
      {
        id: 'eastern-factory',
        title: 'Equipment delivery to Chonburi or Rayong',
        detail: 'For a crated machine, send the heaviest crate’s weight and lifting points, gate clearance and unloading slot. Confirm whether the plant can take a container trailer or needs a truck transfer and hired lifting equipment.',
        destination: 'Thailand · Chonburi / Rayong factory via Laem Chabang',
        notes: 'Quote via Laem Chabang to a Chonburi or Rayong factory. Separate port pickup, trailer or truck transfer, on-site lifting, waiting and empty return. Confirm the consignee postcode and gate access.',
        action: 'Quote factory delivery',
      },
    ],
    photoHeading: 'Packing, loading and consolidation checks',
    photos: [
      {src: crate, alt: 'A crated load with blocking inside a container', caption: 'Equipment packing reference. Ask the factory to show the lifting points and identify the heaviest crate before pickup.'},
      {src: container, alt: 'Cargo positioned inside a shipping container at its open doors', caption: 'Container-loading reference. Confirm whether there is room to unload at the Thai consignee’s site.'},
      {src: consolidation, alt: 'Worker scanning labels on cartons at a warehouse', caption: 'Consolidation reference. Match cartons to each supplier’s packing list before comparing Bangkok LCL delivery.'},
    ],
  },
  zh: {
    title: '中国到泰国海运',
    searchTitle: '中国到泰国海运｜林查班整柜、曼谷拼箱与送厂',
    description: '比较中国到泰国的整柜与拼箱运费。可按林查班码头提柜、曼谷仓库补货或春武里和罗勇工厂收设备分列港杂、送货、卸货和还柜费用。',
    intro: '曼谷仓库补货，还是给泰国东部工厂发设备？按林查班到港提柜、曼谷拼箱到仓、春武里或罗勇送厂分别核价。先把卸货条件和最终收货地址写清，再比较整柜与拼箱。',
    summary: '订舱时核对实际卸货港和码头，按仓库能收货的日期比较直达与中转。',
    routeText: '发设备时先看工厂能否进拖车、由谁吊装。多款纸箱补货时，先确认拆箱仓和实际放货点，再决定自提还是送仓。',
    heading: '林查班提柜、曼谷到仓、东部工厂交付怎么选？',
    options: [
      {
        id: 'laem-chabang',
        title: '林查班整柜到港自提',
        detail: '已有报关代理和本地车队时，先核对具体卸货码头、放货方式和还空柜地点。请报价写明免堆免箱期限，以及港口哪些费用由代理另付。',
        destination: '泰国 · 林查班码头（THLCH，自提）',
        notes: '询林查班整柜到港自提。请核对卸货码头、港杂、放货、免堆免箱和空柜返还点。',
        action: '询林查班到港价',
      },
      {
        id: 'bangkok',
        title: '曼谷仓库拼箱补货',
        detail: '把收货邮编、逐款箱数和外箱尺寸发来。先问拼箱走哪个到港码头、在哪个仓拆箱、什么时候可提，再把拆箱放货和末段送仓分列。',
        destination: '泰国 · 曼谷仓库（拼箱到仓）',
        notes: '询曼谷拼箱到仓。请确认起运港、实际目的港、拆箱放货仓，分列当地港仓费用和末段派送。',
        action: '询曼谷拼箱到仓',
      },
      {
        id: 'eastern-factory',
        title: '送设备到春武里或罗勇工厂',
        detail: '提供最重木箱的毛重、吊点、厂门净高和卸货时间。若工厂不能进集装箱拖车，请同时核小车换装与现场吊装，由谁安排吊车也要在报价中确认。',
        destination: '泰国 · 春武里／罗勇工厂（经林查班）',
        notes: '询经林查班送春武里或罗勇工厂。分列提柜、换车、送厂、现场吊装、等候和还空柜，核对门牌邮编和车辆进场限制。',
        action: '询泰国东部送厂价',
      },
    ],
    photoHeading: '木箱设备和多款补货如何备运',
    photos: [
      {src: crate, alt: '柜内带木质固定结构的设备装运包装', caption: '设备木箱参考。报价前确认最重木箱和吊点。'},
      {src: container, alt: '从柜门看装载后的集装箱及货物', caption: '装柜实拍参考。同步核对目的地卸货空间和叉车条件。'},
      {src: consolidation, alt: '仓库工作人员扫描散货外箱标签', caption: '散货集货参考。装运前用箱唛对应各供应商的装箱单。'},
    ],
  },
} as const;
