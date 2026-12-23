import { thailandPriceLocales } from './thailandPriceLocales';
import { bangkokSeaDDP } from '../../landed-cost/thailandTariff.mjs';

export const thailandPrices = [
  { id: 'sea-ddp', prices: [bangkokSeaDDP.price, 990], unit: 'volume', ddp: true, land: false },
  { id: 'road-bulky', prices: [1350, 1550], unit: 'volume', ddp: true, land: true },
  { id: 'road-heavy', prices: [19, 25], unit: 'weight', ddp: true, land: true },
  { id: 'sea-parcel', prices: [17, 19, 19], unit: 'weight', ddp: false, land: false },
  { id: 'parcel-consolidation', prices: [21, 16], unit: 'weight', ddp: false, land: false },
] as const;

type ServiceId = (typeof thailandPrices)[number]['id'];

export type ThailandPriceStrings = {
  nav: string;
  heading: string;
  intro: string;
  quote: string;
  bangkok: string;
  thailand: string;
  units: Record<'volume' | 'weight', string>;
  standard: readonly [string, string];
  parcel: readonly [string, string, string];
  consolidation: readonly [string, string];
  special: string;
  unloading: string;
  services: Record<ServiceId, { title: string; timing: string; packing?: string }>;
};

export const thailandPriceCopy = {
  ...thailandPriceLocales,
  zh: {
    nav: 'DDP 与小包报价',
    heading: '中国到泰国运费与派送时效',
    intro: '曼谷海运、陆运双清包税到门。发小件可比较海运小包专线与泰国全境集运。',
    quote: '按此线路询价',
    bangkok: '泰国曼谷',
    thailand: '泰国',
    units: { volume: '元／立方米', weight: '元／公斤' },
    standard: ['普货', '商检货'],
    parcel: ['普货', '敏感货', '商检货'],
    consolidation: ['首重 1 公斤', '续重'],
    special: '特殊敏感货单独询价。',
    unloading: '超大或超重货物由收货人自备卸货设备和人员。',
    services: {
      'sea-ddp': {
        title: '海运双清包税（DDP）',
        timing: '开船后约 13–17 天到曼谷，含曼谷到门派送。普货 1 方起计。',
      },
      'road-bulky': {
        title: '陆运双清包税（DDP）· 泡货',
        timing: '发车后 6–8 天，含曼谷到门派送。',
      },
      'road-heavy': {
        title: '陆运双清包税（DDP）· 重货',
        timing: '发车后 6–8 天，含曼谷到门派送。30 公斤起。',
      },
      'sea-parcel': {
        title: '海运小包专线',
        timing: '20 公斤起寄。单件不超过 50 公斤，最长边不超过 100 厘米，可一票多件。',
      },
      'parcel-consolidation': {
        title: '泰国集运 · 全境含派送',
        timing: '适用 0.5–5 公斤小包。实重不超过 2 公斤且仅用快递袋包装时免计体积重。实重超过 2 公斤的包裹，所有包装都要计体积重。',
        packing: '免计体积重的快递袋包裹内外均不能有纸盒或纸箱。',
      },
    },
  },
  en: {
    nav: 'DDP and parcel rates',
    heading: 'China to Thailand shipping rates and delivery times',
    intro: 'Compare ocean and road DDP to a Bangkok address, plus sea parcels and parcel consolidation for Thailand.',
    quote: 'Request a quote for this service',
    bangkok: 'Bangkok, Thailand',
    thailand: 'Thailand',
    units: { volume: 'CNY/m³', weight: 'CNY/kg' },
    standard: ['General cargo', 'Goods requiring inspection'],
    parcel: ['General cargo', 'Sensitive goods', 'Goods requiring inspection'],
    consolidation: ['First 1 kg', 'Additional weight'],
    special: 'Request a separate quote for special sensitive cargo.',
    unloading: 'For oversized or overweight cargo, the consignee must arrange unloading equipment and staff.',
    services: {
      'sea-ddp': {
        title: 'Ocean freight · DDP to Bangkok',
        timing: '13–17 days from sailing to Bangkok. Door delivery in Bangkok is included. General cargo has a 1 m³ minimum.',
      },
      'road-bulky': {
        title: 'Road freight · DDP for light, bulky cargo',
        timing: '6–8 days from truck departure. Door delivery in Bangkok is included.',
      },
      'road-heavy': {
        title: 'Road freight · DDP for heavy cargo',
        timing: '6–8 days from truck departure. Door delivery in Bangkok is included. Minimum 30 kg.',
      },
      'sea-parcel': {
        title: 'Sea parcel service',
        timing: 'Minimum 20 kg per shipment. Each piece may weigh up to 50 kg and measure up to 100 cm on its longest side. One shipment can contain multiple pieces.',
      },
      'parcel-consolidation': {
        title: 'Parcel consolidation · delivery across Thailand',
        timing: 'For parcels from 0.5 to 5 kg. Parcels weighing up to 2 kg by actual weight qualify for a volumetric-weight exemption when packed only in a courier bag. Above 2 kg, volumetric weight applies regardless of packaging.',
        packing: 'The courier bag must contain no paperboard or corrugated boxes for the exemption to apply.',
      },
    },
  },
  th: {
    nav: 'ราคา DDP และพัสดุ',
    heading: 'ค่าขนส่งและระยะเวลาส่งสินค้าจากจีนมาไทย',
    intro: 'เช็กค่าส่งจากจีนมาไทย เทียบทางเรือและรถแบบ DDP รวมพิธีการศุลกากร ภาษี และส่งถึงที่อยู่ในกรุงเทพฯ พร้อมเรตพัสดุทางเรือและรวมพัสดุส่งทั่วไทย',
    quote: 'ขอราคาบริการนี้',
    bangkok: 'กรุงเทพฯ ประเทศไทย',
    thailand: 'ประเทศไทย',
    units: { volume: 'หยวน/ลบ.ม.', weight: 'หยวน/กก.' },
    standard: ['สินค้าทั่วไป', 'สินค้าที่ต้องตรวจสอบ'],
    parcel: ['สินค้าทั่วไป', 'สินค้าอ่อนไหว', 'สินค้าที่ต้องตรวจสอบ'],
    consolidation: ['กิโลกรัมแรก', 'น้ำหนักส่วนเพิ่ม'],
    special: 'สินค้าพิเศษที่ต้องประเมินเพิ่มเติม กรุณาขอราคาแยก',
    unloading: 'สินค้าขนาดใหญ่พิเศษหรือมีน้ำหนักเกิน ผู้รับต้องจัดเตรียมอุปกรณ์และคนลงสินค้าเอง',
    services: {
      'sea-ddp': {
        title: 'ขนส่งทางเรือแบบ DDP รวมภาษีถึงกรุงเทพฯ',
        timing: 'เรือออกแล้วประมาณ 13–17 วันถึงกรุงเทพฯ รวมค่าส่งถึงที่ในกรุงเทพฯ สินค้าทั่วไปคิดขั้นต่ำ 1 ลบ.ม.',
      },
      'road-bulky': {
        title: 'ขนส่งทางรถแบบ DDP สำหรับสินค้าเบาที่กินพื้นที่',
        timing: '6–8 วันนับจากรถออก รวมค่าจัดส่งถึงที่อยู่ในกรุงเทพฯ',
      },
      'road-heavy': {
        title: 'ขนส่งทางรถแบบ DDP สำหรับสินค้าหนัก',
        timing: '6–8 วันนับจากรถออก รวมค่าจัดส่งถึงที่อยู่ในกรุงเทพฯ ขั้นต่ำ 30 กก.',
      },
      'sea-parcel': {
        title: 'พัสดุทางเรือ',
        timing: 'ขั้นต่ำ 20 กก. ต่อชิปเมนต์ แต่ละชิ้นหนักไม่เกิน 50 กก. ด้านยาวที่สุดไม่เกิน 100 ซม. ส่งหลายชิ้นในชิปเมนต์เดียวได้',
      },
      'parcel-consolidation': {
        title: 'รวมพัสดุจากจีน · รวมค่าจัดส่งทั่วไทย',
        timing: 'สำหรับพัสดุ 0.5–5 กก. พัสดุที่มีน้ำหนักจริงไม่เกิน 2 กก. และใช้ถุงส่งพัสดุอย่างเดียว จะไม่คิดน้ำหนักตามปริมาตร หากหนักเกิน 2 กก. จะคำนวณน้ำหนักตามปริมาตรทุกแบบบรรจุภัณฑ์',
        packing: 'พัสดุที่ขอยกเว้นการคิดน้ำหนักตามปริมาตรต้องไม่มีกล่องกระดาษทั้งด้านในและด้านนอก',
      },
    },
  },
} as const satisfies Record<string, ThailandPriceStrings>;

export type ThailandPriceLocale = keyof typeof thailandPriceCopy;
