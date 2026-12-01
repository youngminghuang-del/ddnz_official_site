import type { FreightPhoto } from '../FreightPhotoStory';

type QuoteOption = {
  label: string;
  detail: string;
  destination: string;
  notes: string;
};

export type HandoverCopy = {
  title: string;
  subtitle: string;
  description: string;
  compareTitle: string;
  compareText: string;
  preparationTitle: string;
  preparationIntro: string;
  checks: string[];
  arrivalTitle: string;
  arrivalText: string;
  photosTitle: string;
  photos: (FreightPhoto & { alt: string; caption: string; detail: string })[];
  quoteTitle: string;
  quoteNotes: string;
  options: QuoteOption[];
};

export const chineseWestAfricaHandover: Partial<Record<string, HandoverCopy>> = {
  'ivory-coast': {
    title: '中国到科特迪瓦货运：阿比让提柜与送仓报价',
    subtitle: '在阿比让给仓库补货或收设备？比较码头提柜和送仓的费用，先核对放货、卸柜和还空分别由谁负责。',
    description: '中国发货到科特迪瓦阿比让。比较港口提柜和送仓报价，提前确认码头、放货联系人、港杂、卸货和还空费用。',
    compareTitle: '给阿比让仓库补货，按最终收货点比价',
    compareText: '同一票货可以问两份报价：一份到港后由买家安排提柜，一份送到指定仓库。分别核对海上运输、目的港操作和送仓费用，再看卸柜与还空是否计入。',
    preparationTitle: '订舱前备齐阿比让提柜和卸货资料',
    preparationIntro: '先请科特迪瓦进口方确认本票货物所需的清关资料，再与承运方核对到港通知送给谁。',
    checks: [
      '用发票和装箱单核对进口方、收货人、品名、木箱件数和毛重。',
      '用到港单证核对具体码头，向当地代理确认放货通知、提柜预约和免用期。',
      '送仓时提供门牌、进场车型、仓库收货时间和卸柜条件。设备有重件时注明最大件尺寸和重量。',
      '报价中分列码头操作、短驳、等待、卸柜和空箱归还，逐项标明费用由哪一方承担。',
    ],
    arrivalTitle: '柜到阿比让后，先核对放货再安排提柜',
    arrivalText: '自提时让收货方确认司机授权、可提柜时间和还空地点。送仓时先约好库方签收人和卸柜设备；如果库区进不了集装箱车，请承运方确认是否需要在外场拆柜换车并另行报价。',
    photosTitle: '装柜、核对箱单和港后卸货的参考图',
    photos: [
      { file: 'ru-container-origin', width: 760, height: 428, alt: '柜门旁有叉车的已装货集装箱', caption: '装柜后核对最大件', detail: '把设备木箱的外尺寸和毛重交给仓库，先确认到仓后能否卸出。' },
      { file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%', alt: '集装箱内堆放着大小不一的纸箱', caption: '同柜补货核对箱号', detail: '将箱号和件数交给进口方及库方，卸柜时按箱单逐件验收。' },
      { file: 'ru-unloading-reference', width: 760, height: 553, alt: '工作人员在集装箱和厢式货车之间搬运包件', caption: '仓库进不了大车时核对拆柜安排', detail: '请报价方注明拆柜地点、短驳车辆和二次搬运费。' },
    ],
    quoteTitle: '选一个阿比让报价范围',
    quoteNotes: '请比较阿比让提柜与送仓，注明到港码头、放货、港杂、短驳、卸柜和还空责任。',
    options: [
      { label: '按阿比让提柜询价', detail: '适合有当地提柜车辆的收货方。请写明码头、可提柜时间、提柜费用和还空点。', destination: '科特迪瓦 · 阿比让提柜', notes: '请报阿比让到港后自提，列出实际码头、放货通知、提柜预约及适用的港杂和还空费用。' },
      { label: '按阿比让送仓询价', detail: '发来仓库门牌、收货时间和卸柜设备，便于把送仓与卸柜分别计价。', destination: '科特迪瓦 · 阿比让仓库', notes: '请按阿比让指定仓库报价，分列港口提柜、短驳、等待、卸柜和返空。仓库地址、能进场的车型和可签收时段待确认。' },
    ],
  },
  togo: {
    title: '中国到多哥货运：洛美本地提货与跨境转运',
    subtitle: '收货人在多哥，还是货到洛美后继续去另一国？先确定最终地址，再分开问到港、港后交接和跨境续运的费用。',
    description: '从中国发货到多哥洛美，按本地收货或经洛美跨境转运拆分报价。明确最终国家和城市、港后接货方及过境所需资料。',
    compareTitle: '经洛美中转的货物，报清报价在哪一站结束',
    compareText: '先向承运方确认洛美是卸船后交接的港口，还是后程方案中的一站。货要继续出境时，请另列港后交接、跨境运输及最终交付的时间和费用，注明各段的接货方。',
    preparationTitle: '在中国集货时就区分多哥本地货和过境货',
    preparationIntro: '同批向多家工厂采购时，按最终国家、城市和收货人分清每个货包，再决定在起运地还是港后分拨。',
    checks: [
      '给每箱标记最终收货城市和联系人，准备一份按交付点分组的箱单。',
      '本地提货给出洛美接货联系人。计划续运时另给最终国家、城市、进口方和收货地址。',
      '交由当地代理确认货物是否可按拟定路径过境、需要的资料和接驳车辆。',
      '写清洛美港后在哪交接、谁接单，以及最终哪一方签收。遇到需要拆批时单列分拨和仓储费用。',
    ],
    arrivalTitle: '洛美之后还有一段时，把责任写到最后交付点',
    arrivalText: '本地买家可按洛美指定交接点比较报价。跨境买家先确认港后继续承运的一方和最终进口方，要求在书面方案里列明过境评估、车辆接驳和签收点，再判断报价是否涵盖最后一段。',
    photosTitle: '分拨、交接和签收的参考图',
    photos: [
      { file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%', alt: '箱内摆放着木箱和固定在托盘上的货物', caption: '拼装前按交付点分批', detail: '本地货和续运货各用清楚的唛头，标记卸货时应先分出的批次。' },
      { file: 'tm-staged-cargo', width: 760, height: 575, alt: '有顶作业区堆放着木箱和包件', caption: '货物换车前交接', detail: '确认下一段车辆到场时间，由双方核对件数并记录接货人。' },
      { file: 'ar-receiving-scan', width: 760, height: 1189, focus: 'center 54%', alt: '工作人员在纸箱旁使用条码扫描器', caption: '核对下一段接收记录', detail: '按箱单核对去向与箱号，保留港后交接和最终签收的记录。' },
    ],
    quoteTitle: '按洛美本地收货或跨境续运分别询价',
    quoteNotes: '请先确认洛美是最终交接点还是跨境中转，写明接货方、最终国家与城市，拆分港后和跨境费用。',
    options: [
      { label: '按洛美本地提货询价', detail: '适合最终收货人在多哥的订单。请提供洛美接货联系人和拟交接点。', destination: '多哥 · 洛美本地提货', notes: '请按洛美本地收货报价，注明卸货码头、放货手续、提货地点与港后费用。' },
      { label: '按经洛美跨境续运询价', detail: '请填写最终国家和城市、进口方和收货地址，便于确认港后接驳与续运。', destination: '经多哥洛美 · 跨境续运', notes: '请评估经洛美转往最终收货地的方案，注明最终国家和城市、过境资料、接驳运输、交接人与签收凭证。' },
    ],
  },
};
