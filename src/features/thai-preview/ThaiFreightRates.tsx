import { SydneyRateOverview } from '../freight/candidate-markets/SydneyRateOverview';
import { localizedDestination } from '../freight/locales/index.mjs';
import type { StandardCandidateCountry } from '../freight/candidate-markets/model';
import { MarketRateOverview } from '../freight/candidate-markets/MarketGuides';
import FreightRatePreview, { type FreightRatePresentation } from '../freight/rates/FreightRatePreview';
import { thaiRoutes } from './routes.mjs';

const originNames: Readonly<Record<string, string>> = {
  SHEKOU: 'เสอโข่ว', YANTIAN: 'เหยียนเถียน (เซินเจิ้น)', NANSHA: 'หนานซา',
  HUANGPU: 'หวงผู่', NINGBO: 'หนิงโป', SHANGHAI: 'เซี่ยงไฮ้',
};
const portNames: Readonly<Record<string, string>> = {
  'LAEM CHABANG': 'แหลมฉบัง', 'LAEM CHABANG SSP': 'แหลมฉบัง · SSP', 'LAEM CHABANG KERRY': 'แหลมฉบัง · Kerry',
};
const fees: Readonly<Record<string, string>> = {
  THC: 'ค่าดำเนินการที่ท่าเรือ (THC)',
  'SEAL CHARGE': 'ค่าซีลตู้',
  'EQUIPMENT INTERCHANGE RECEIPT': 'ค่าใบรับ–ส่งตู้ (EIR)',
  'DOC FEE': 'ค่าจัดทำเอกสาร',
  'TELEX RELEASE FEE': 'ค่าปล่อยสินค้าด้วย Telex Release',
  'VGM FEE': 'ค่าตรวจสอบน้ำหนักรวมตู้ (VGM)',
};
const weekdays: Readonly<Record<string, string>> = {
  Mon: 'จันทร์', Tue: 'อังคาร', Wed: 'พุธ', Thu: 'พฤหัสบดี', Fri: 'ศุกร์', Sat: 'เสาร์', Sun: 'อาทิตย์',
};
const reference = 'ตัวอย่างค่าขนส่งเต็มตู้ ไตรมาส 4 ปี 2026';
const notice = 'ข้อมูลอ้างอิงสำหรับวางแผน กรุณายืนยันราคา ค่าธรรมเนียม และเที่ยวเรือสำหรับสินค้าของคุณก่อนจอง';
const scope = 'ตัวอย่างนี้ครอบคลุมช่วงท่าเรือถึงท่าเรือ ค่าใช้จ่ายที่ท่าเรือ พิธีการศุลกากร ภาษี และค่ารถส่งถึงที่ต้องตรวจแยกตามรายการ';
const thaiCountryName = new Intl.DisplayNames(['th'], { type: 'region' }).of('TH') ?? 'ประเทศไทย';

const presentation: FreightRatePresentation = {
  copy: {
    fcl: 'ขนส่งทางเรือแบบเต็มตู้ (FCL)',
    heading: 'เปรียบเทียบค่าขนส่งและระยะเวลาเดินเรือตามขนาดตู้',
    regionHeading: 'เปรียบเทียบเส้นทางตามท่าเรือปลายทาง',
    intro: 'เลือกท่าเรือต้นทาง ท่าเรือปลายทาง และขนาดตู้เพื่อเทียบค่าขนส่งทางเรือและจำนวนวันเดินเรือ',
    regionIntro: 'เปรียบเทียบตัวอย่างค่าขนส่งตามเส้นทางและขนาดตู้',
    quarter: reference, period: 'ไตรมาส 4 ปี 2026', notice,
    country: 'ประเทศปลายทาง', allCountries: 'ทุกประเทศ', port: 'ท่าเรือปลายทาง', allPorts: 'ทุกท่าเรือปลายทาง',
    origin: 'ท่าเรือต้นทาง', allOrigins: 'ทุกท่าเรือต้นทาง', container: 'ขนาดตู้', ask: 'สอบถาม',
    unit: 'หน่วย', example: 'จำนวนตัวอย่าง', option: 'จำนวนรายการ',
    tableNote: 'ค่าขนส่งทางเรืออ้างอิงตามขนาดตู้ที่เลือก', regionNote: 'เปรียบเทียบตัวอย่างตามเส้นทาง',
    route: 'เส้นทาง', journey: 'ระยะเวลาเดินเรือ', freight: 'ค่าขนส่ง', periodLabel: 'ช่วงข้อมูล', actions: 'สอบถามราคา',
    days: 'วัน', feesBelow: 'ดูค่าธรรมเนียมด้านล่าง', actual: 'ยืนยันตามเที่ยวเรือที่จอง', quote: 'ขอราคาตามเส้นทางนี้',
    details: 'ดูค่าธรรมเนียมและเงื่อนไข', detailHint: 'ค่าเอกสารและค่าใช้จ่ายอื่น',
    feeHeading: 'ค่าธรรมเนียมที่ระบุในข้อมูล', feeIntro: 'ตัวอย่างค่าใช้จ่ายแยกตามขนาดตู้หรือเอกสารหนึ่งชุด',
    ticket: 'ชุดเอกสาร', missingFee: 'รายการนี้ไม่มีข้อมูลค่าธรรมเนียมแยก กรุณาขอรายละเอียดจากผู้ขนส่ง',
    feeNote: 'จำนวนเงินและสกุลเงินตามข้อมูลอ้างอิง กรุณายืนยันรายการที่รวมในใบเสนอราคา',
    scope: 'ขอบเขตค่าขนส่ง', scopeNote: scope,
    scopeBrief: 'หากส่งถึงคลังหรือโรงงาน ให้แจ้งที่อยู่และเงื่อนไขลงสินค้าเพื่อคิดค่าขนส่งช่วงปลายทาง',
    conditions: 'เงื่อนไขเที่ยวเรือ', conditionNote: 'ตรวจวันปิดรับตู้และวันออกเรือก่อนส่งสินค้าเข้าท่า',
    sailing: 'วันปิดรับตู้ / วันเรือออก',
    conditional: 'ระยะเวลาปลอดค่าใช้ตู้และค่าฝากตู้ขึ้นอยู่กับเงื่อนไขที่ยืนยันตอนจอง',
    portPending: 'รอยืนยันท่าเทียบเรือ', emptyHeading: 'ยังไม่มีตัวอย่างตามตัวกรองนี้',
    portNote: 'กรุณาระบุจุดรับสินค้าหรือท่าเรือที่ต้องการเพื่อให้ทีมตรวจสอบ',
    emptyNote: 'ลองเปลี่ยนท่าเรือหรือส่งรายละเอียดเพื่อขอราคา',
    collapse: 'แสดงน้อยลง', more: 'แสดงรายการเพิ่มเติม', bottom: 'ขอราคาตามเส้นทางและขนาดตู้ที่เลือก',
    bottomNote: 'แจ้งวันที่สินค้าพร้อมและที่อยู่ปลายทาง เพื่อแยกค่าขนส่ง ค่าท่า และค่ารถส่งถึงที่',
    send: 'ส่งรายละเอียดเพื่อขอราคา', original: 'ดูรายละเอียดเส้นทางเพิ่มเติม',
  },
  countryName: () => thaiCountryName,
  originName: origin => originNames[origin] ?? origin,
  portName: port => portNames[port] ?? port,
  routeName: (route, port) => {
    if (route.startsWith('Direct')) return 'เรือตรง';
    const via = route.replace(/^Transfer\s*/i, '').trim();
    if (!via || via.toUpperCase() === port.toUpperCase()) return 'รอยืนยันท่าเปลี่ยนถ่าย';
    return 'เปลี่ยนถ่ายที่' + (via === 'HONGKONG' ? 'ฮ่องกง' : ' ' + via);
  },
  feeName: fee => fees[fee] ?? fee,
  cutoff: cutoff => cutoff.replace(/^cutting\/ETD[：:]\s*/i, 'ปิดรับตู้ / เรือออก: ')
    .replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b/g, day => weekdays[day]),
  otherContainer: 'สอบถามค่าธรรมเนียมของตู้ขนาดนี้',
  sourceConditions: 'ยืนยันระยะเวลาปลอดค่าใช้ตู้ ข้อจำกัดน้ำหนัก และค่าธรรมเนียมเฉพาะเที่ยวเรือกับ Heaven Born',
  quoteHref: ({ origin, port, container, reference: row }) => {
    const query = new URLSearchParams({ scenario: 'fcl-reference', origin, port, container });
    if (row) query.set('reference', row);
    return thaiRoutes.quote + '?' + query;
  },
};

export function thaiFreightReference(params: URLSearchParams) {
  if (params.get('scenario') !== 'fcl-reference') return null;
  const origin = (params.get('origin') ?? '').trim();
  const port = (params.get('port') ?? '').trim();
  const container = (params.get('container') ?? '').trim();
  const row = (params.get('reference') ?? '').trim();
  return {
    origin: /^[A-Z ,.-]{1,40}$/.test(origin) ? presentation.originName(origin) : '',
    destination: Object.hasOwn(portNames, port) ? presentation.portName(port) : thaiCountryName,
    container: ['20GP', '40GP', '40HQ'].includes(container) ? container : '',
    row: /^FCL26Q4-\d{4}$/.test(row) ? row : '',
  };
}

const marketOverview = {
  costTitle: 'ค่าขนส่งและระยะเวลาเดินเรือไป{port}', sailing: 'ระยะเวลาเดินเรือ', days: 'วัน',
  routes: 'รายการอ้างอิง', main: 'ค่าขนส่งทางเรือ (USD ต่อตู้)', reference,
  origins: 'ท่าเรือต้นทางในตัวอย่าง', scope,
  other: 'กรณีส่งไม่เต็มตู้ ให้แจ้งปริมาตร น้ำหนัก และจุดรับสินค้าที่คลังแยกสินค้า ส่วนการขนส่งทางอากาศให้แจ้งขนาดบรรจุและน้ำหนักเพื่อคำนวณค่าขนส่งแยกต่างหาก',
};

export function ThaiMarketRatePreview({country,name,overview}:{country:string;name:string;overview?:{country:StandardCandidateCountry;port:string}}) {
  if (country === 'australia' && overview) return <SydneyRateOverview locale="th" presentation={{
    port:overview.port, originLabel:'ท่าเรือต้นทาง', originName:presentation.originName, copy:marketOverview,
  }}/>;
  const localized: FreightRatePresentation = {
    ...presentation,
    countryName: value => localizedDestination(value,'th') || name,
    quoteHref: ({origin,port,container,reference:row}) => {
      const query = new URLSearchParams({
        leadGoal:'Freight Export', source:'international_country', shipmentType:'FCL',
        destinationText:port && name!==port ? name+' · '+port : name, originText:presentation.originName(origin), container,
        notes:[reference,row].filter(Boolean).join(' · '),
      });
      return thaiRoutes.quote+'?'+query;
    },
  };
  return <FreightRatePreview context={country} locale="th" presentation={localized} renderOverview={overview && (payload =>
    <MarketRateOverview country={overview.country} locale="th" rows={payload?.rows ?? []}
      presentation={{port:overview.port,originLabel:'ท่าเรือต้นทาง',originName:presentation.originName,copy:marketOverview}} />
  )}/>;
}

export default function ThaiFreightRates() {
  return <FreightRatePreview context="thailand" locale="th" presentation={presentation}
    renderOverview={payload => (
      <MarketRateOverview country="thailand" locale="th" rows={payload?.rows ?? []} presentation={{
        port: 'แหลมฉบัง', originLabel: 'ท่าเรือต้นทาง', originName: presentation.originName,
        copy: marketOverview,
      }} />
    )} />;
}
