import { ArrowDown, ArrowRight, ClipboardList, FileText, ReceiptText, ShieldCheck, Ship, Truck } from 'lucide-react';
import { CountryGatewayMap } from '../../components/FreightRouteMap';
import CountryFreightHero from '../freight/candidate-markets/CountryFreightHero';
import { SeaDeliveryOptions, SeaEvidenceGallery } from '../freight/candidate-markets/SeaDeliverySections';
import { thailandDeliveryCopy } from '../freight/candidate-markets/thailandDeliveryCopy';
import { thaiFreightOptions, thaiFreightScenarios, thaiSearchCopy } from './copy';
import ThaiFreightRates from './ThaiFreightRates';
import { thaiRoutes } from './routes.mjs';
import '../freight/freight.css';
import '../freight/gulf-stories.css';
import '../freight/country-editorial.css';
import '../freight/candidate-markets/candidate.css';

const chapters = [
  ['quotation', 'ขอราคาตามรูปแบบการขนส่ง'],
  ['cost-transit', 'ค่าขนส่งและระยะเวลา'],
  ['routes', 'เส้นทางและวิธีขนส่ง'],
  ['import-rules', 'พิธีการนำเข้า'],
  ['preparation', 'เอกสารและการเตรียมสินค้า'],
  ['arrival', 'จุดส่งมอบในไทย'],
] as const;

const doorCharges = [
  ['ต้นทางในจีน', 'ค่ารับสินค้าจากผู้ขาย ค่ารวมสินค้า และค่าดำเนินการส่งออก'],
  ['ขนส่งทางเรือ', 'ค่าระวางและค่าธรรมเนียมตามเส้นทางและขนาดตู้ที่ใช้'],
  ['พิธีการนำเข้า', 'แยกค่าบริการตัวแทนออกจากอากรและภาษีที่เรียกเก็บจริง'],
  ['ส่งถึงที่', 'ค่ารถส่งถึงปลายทาง ค่ารอ ค่ายกลง และค่าคืนตู้ตามที่ตกลง'],
] as const;

const clearanceSteps = [
  'ระบุผู้นำเข้าหรือตัวแทนที่รับผิดชอบการยื่นใบขนสินค้าขาเข้า',
  'ตรวจพิกัดสินค้า เอกสารประกอบ และใบอนุญาตที่อาจต้องใช้',
  'ยืนยันการชำระอากร ภาษี และขั้นตอนตรวจปล่อย ก่อนนัดรถรับสินค้า',
];

const modes = [
  ['เต็มตู้ (FCL)', 'เหมาะสำหรับสินค้าปริมาณมากหรืออุปกรณ์ที่ต้องวางแผนการจัดตู้ เลือกขนาดตู้ตามจำนวน ขนาด และน้ำหนักรวม'],
  ['ไม่เต็มตู้ (LCL)', 'เหมาะสำหรับสินค้าที่ใช้พื้นที่ไม่เต็มตู้ ระบุปริมาตร น้ำหนัก และคลังที่ใช้แยกสินค้าที่ปลายทาง'],
  ['ขนส่งทางอากาศ', 'สำหรับชิ้นส่วนเร่งด่วนหรือสินค้าทดลอง ให้ยืนยันสนามบิน สุวรรณภูมิ (BKK) หรือจุดรับจริง พร้อมน้ำหนักที่ใช้คิดค่าขนส่ง'],
] as const;

const importChecks = [
  { icon: ClipboardList, badge: 'e-Customs', title: 'ใบขนสินค้าขาเข้า', detail: 'ตกลงว่าใครจะยื่นใบขนในไทย และตรวจชื่อผู้รับสินค้า พิกัดศุลกากร และเอกสารกับตัวแทนก่อนส่งออก' },
  { icon: ReceiptText, badge: 'HS · VAT', title: 'อากรขาเข้าและภาษีมูลค่าเพิ่ม', detail: 'ให้นายหน้าศุลกากรตรวจพิกัด มูลค่าที่ใช้คำนวณ และเอกสารแหล่งกำเนิดที่เกี่ยวข้องก่อนประเมินยอดภาษี' },
  { icon: ShieldCheck, badge: 'มอก. (TISI)', title: 'มาตรฐานบังคับและใบอนุญาต', detail: 'ตรวจตามประเภทและรุ่นว่าสินค้าอยู่ในรายการมาตรฐานบังคับหรือควบคุมการนำเข้าหรือไม่ และยืนยันเอกสารที่ต้องมี' },
] as const;

const documents = [
  ['ใบกำกับราคาสินค้า (Commercial Invoice)', 'ตรวจชื่อผู้ขายและผู้ซื้อ รายละเอียดสินค้า จำนวน ราคา สกุลเงิน และเงื่อนไขการส่งมอบ'],
  ['รายการบรรจุสินค้า (Packing List)', 'แยกจำนวนหีบห่อ ขนาด น้ำหนักสุทธิและน้ำหนักรวมตามรายการ พร้อมระบุเครื่องหมายบนลัง'],
  ['ใบตราส่งสินค้า (Bill of Lading)', 'ตรวจผู้รับสินค้า ท่าเรือต้นทาง ท่าเรือปลายทาง และวิธีปล่อยสินค้าให้ตรงกับใบจอง'],
] as const;

const factorySteps = [
  ['เก็บข้อมูลจากโรงงาน', 'ชั่งน้ำหนักรวมและวัดลังแต่ละใบ ระบุจุดศูนย์ถ่วง ช่องสอดงา หรือจุดยก'],
  ['ตรวจแผนจัดตู้ก่อนรับสินค้า', 'เทียบขนาดและน้ำหนักต่อชิ้นกับตู้และอุปกรณ์ยก แล้วนัดรับให้ทันกำหนดปิดรับตู้ที่ท่าเรือ'],
  ['ส่งต่อข้อมูลให้ผู้รับในไทย', 'ยืนยันเวลานัดลงสินค้า ทางเข้ารถ และผู้จัดหาอุปกรณ์ยกก่อนส่งถึงโรงงาน'],
] as const;

const deliveryPhotos = [
  ['ลังไม้และกล่องบนพาเลตในตู้สินค้า', 'ก่อนเข้ารับสินค้า ตรวจน้ำหนักลังที่หนักที่สุด จุดยก และเงื่อนไขการวางซ้อน'],
  ['การจัดวางสินค้าบริเวณประตูตู้', 'ก่อนจัดส่งถึงโรงงาน ตรวจพื้นที่ให้รถเข้าถึงและอุปกรณ์ลงสินค้า'],
  ['พนักงานสแกนฉลากกล่องที่คลังสินค้า', 'งานไม่เต็มตู้ควรเทียบฉลากกับรายการบรรจุสินค้าของผู้ขายแต่ละราย'],
];

const quoteHref = (scenario: string) => thaiRoutes.quote + '?' + new URLSearchParams({ scenario });

function ThaiQuoteScenarios() {
  const icons = [Ship, Truck, ClipboardList];
  return (
    <section id="quotation" className="gulf-section candidate-scenarios" aria-labelledby="thai-quote-scenarios">
      <h2 id="thai-quote-scenarios">ขอราคาตามรูปแบบการขนส่ง</h2>
      <div className="candidate-scenario-grid">
        {thaiFreightScenarios.map(({ id, place, detail }, index) => {
          const Icon = icons[index];
          return <article key={id} data-quote-scenario={id}>
            <Icon size={23} aria-hidden="true" />
            <h3>{place}</h3><p>{detail}</p>
            {id === 'port' && <a className="candidate-scenario-detail" href="#cost-transit">ดูค่าขนส่งและระยะเวลาเดินเรือ</a>}
            {id === 'door' && <details>
              <summary>ดูรายการค่าใช้จ่ายแยกตามช่วง</summary>
              <dl>{doorCharges.map(([label, description]) => <div key={label}><dt>{label}</dt><dd>{description}</dd></div>)}</dl>
            </details>}
            {id === 'clearance' && <details>
              <summary>ดูขั้นตอนที่ควรตรวจสอบ</summary>
              <ol>{clearanceSteps.map(step => <li key={step}>{step}</li>)}</ol>
            </details>}
            <a className="candidate-scenario-cta" href={quoteHref(id)}>{id === 'clearance' ? 'ขอให้ตรวจสอบการนำเข้า' : 'ขอราคาตามรูปแบบนี้'}<ArrowRight size={16} aria-hidden="true" /></a>
          </article>;
        })}
      </div>
    </section>
  );
}

export default function ThaiFreightPage() {
  const quoteAction = 'ขอราคาขนส่ง';
  const quoteOptions = thaiFreightOptions.map(option => ({
    id: option.id, title: option.place, detail: option.detail,
    destination: option.destination, notes: option.detail, action: quoteAction,
  }));

  return (
    <main id="main-content" className="country-editorial gulf-page candidate-freight thai-country-freight" lang="th" data-country-cargo-planning="thailand">
      <div className="gulf-wrap">
        <nav className="gulf-breadcrumb" aria-label="เส้นทางหน้าเว็บ" data-freight-breadcrumb>
          <a href={thaiRoutes.home}>หน้าแรก</a><span aria-hidden="true"> / </span><span aria-current="page">ขนส่งจากจีนมาไทย</span>
        </nav>
        <CountryFreightHero map={<CountryGatewayMap country="thailand" locale="th" destination="ประเทศไทย" />}>
          <p className="gulf-eyebrow">ประเทศไทย · แหลมฉบัง</p>
          <h1>{thaiSearchCopy.freight.heading}</h1>
          <p className="gulf-lede">นำเข้าสินค้าเพื่อเติมสต็อกในกรุงเทพฯ หรือส่งเครื่องจักรไปโรงงานทางภาคตะวันออก เปรียบเทียบการรับที่ท่าเรือแหลมฉบังกับการส่งถึงคลังหรือโรงงานตามที่อยู่จริง</p>
          <p className="candidate-hero-detail">เลือกขนส่งแบบเต็มตู้ (FCL) หรือไม่เต็มตู้ (LCL) ตามขนาด น้ำหนัก และกำหนดรับสินค้า</p>
          <div className="gulf-actions">
            <a className="gulf-cta" href={thaiRoutes.quote}>{quoteAction} ↗</a>
            <a className="gulf-secondary" href="#arrival">ดูทางเลือกการส่งมอบ <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </CountryFreightHero>
        <nav className="gulf-chapters" aria-label="หัวข้อในหน้านี้">
          {chapters.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        </nav>
        <ThaiQuoteScenarios />
        <ThaiFreightRates />
        <section id="routes" className="gulf-section">
          <h2>เลือกวิธีขนส่งและจุดส่งมอบก่อนเทียบราคา</h2>
          <div className="candidate-mode-grid">{modes.map(([title, detail], index) => <article key={title}>
            <span className="candidate-number">0{index + 1}</span><h3>{title}</h3><p>{detail}</p>
          </article>)}</div>
          <div className="candidate-route-note">
            <Ship size={25} aria-hidden="true" /><div>
              <h3>เรือตรงหรือถ่ายลำ</h3>
              <p>ตรวจท่าเทียบเรือตามใบจอง และเทียบวันถึงปลายทางกับวันที่คลังหรือโรงงานพร้อมรับสินค้า</p>
              <p>หากมีลังเครื่องจักร ให้ยืนยันว่ารถลากตู้เข้าโรงงานได้หรือจำเป็นต้องเปลี่ยนรถและนัดรถเครน</p>
            </div>
          </div>
        </section>
        <section id="import-rules" className="gulf-section candidate-market-guide">
          <h2>พิธีการนำเข้าและข้อกำหนดของสินค้าในไทย</h2>
          <div className="candidate-policy-grid">{importChecks.map(({ icon: Icon, badge, title, detail }) => (
            <article key={badge}><div className="candidate-policy-label"><Icon size={20} aria-hidden="true" /><bdi>{badge}</bdi></div>
              <h3>{title}</h3><p>{detail}</p>
            </article>
          ))}</div>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <li><a href="https://www.customs.go.th/th/import-procedures" className="underline underline-offset-4">ขั้นตอนนำเข้า · กรมศุลกากร ↗</a></li>
            <li><a href="https://www.tisi.go.th/website/standardlist/comp_thai/th" className="underline underline-offset-4">รายการมาตรฐานบังคับ · สมอ. ↗</a></li>
          </ul>
        </section>
        <section id="preparation" className="gulf-section">
          <h2>เตรียมเอกสารและข้อมูลสินค้าก่อนส่งออก</h2>
          <div className="candidate-document-flow" role="group" aria-label="เอกสารที่ใช้ตรวจสอบ">
            {documents.map(([title, detail], index) => <article key={title}>
              <div><FileText size={24} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{title}</h3><p>{detail}</p>
            </article>)}
          </div>
          <p>สำหรับการประเมินราคา ให้ระบุเมืองรับสินค้าในจีน วันที่สินค้าพร้อม ขนาดและน้ำหนักรวม รวมถึงรหัสไปรษณีย์ปลายทางและข้อจำกัดในการลงสินค้า</p>
          <section id="factory-handoff" className="candidate-factory-handoff" aria-labelledby="thai-factory-handoff">
            <h3 id="thai-factory-handoff">เตรียมเครื่องจักรจากโรงงานจีนก่อนส่งไปแหลมฉบัง</h3>
            <ol>{factorySteps.map(([title, detail]) => <li key={title}><strong>{title}</strong><p>{detail}</p></li>)}</ol>
            <a href="/services/sea-freight/" hrefLang="en">ดูบริการจองเรือจากจีน (ภาษาอังกฤษ) <ArrowRight size={16} aria-hidden="true" /></a>
          </section>
        </section>
        <section id="arrival" className="gulf-section">
          <h2>รับที่แหลมฉบัง ส่งถึงคลังกรุงเทพฯ หรือส่งถึงโรงงาน</h2>
          <SeaDeliveryOptions options={quoteOptions} prefix="/th" quoteHref={quoteHref} />
          <h3 className="mt-10">ตัวอย่างการบรรจุ จัดตู้ และตรวจสินค้าก่อนส่ง</h3>
          <SeaEvidenceGallery photos={thailandDeliveryCopy.en.photos.map(({ src }, index) => ({
            src, alt: deliveryPhotos[index][0], caption: deliveryPhotos[index][1],
          }))} />
        </section>
        <section className="gulf-section candidate-market-guide">
          <details className="candidate-scenario-details">
            <summary>ค่าขนส่งจากแหลมฉบังถึงโรงงานรวมค่ารถเครนหรือไม่?</summary>
            <p>ให้ระบุในใบเสนอราคาว่าผู้รับหรือผู้ขนส่งเป็นผู้จัดรถเครน และแยกค่ายกลง ค่ารอ และค่าเปลี่ยนรถตามเงื่อนไขของสถานที่จริง</p>
          </details>
        </section>
        <section className="gulf-section candidate-final">
          <h2>ส่งรายละเอียดเพื่อขอราคาตามจุดส่งมอบ</h2>
          <p data-freight-provider>DDNZ ประสานการรับสินค้าและการส่งออกในจีน ส่วน Heaven Born ตรวจเส้นทาง ขอบเขตบริการ และค่าใช้จ่ายของแต่ละเที่ยว</p>
          <a className="gulf-cta" href={thaiRoutes.quote}>{quoteAction} ↗</a>
          <div className="candidate-related">
            <a href="/services/sea-freight/" hrefLang="en">ขนส่งทางเรือแบบเต็มตู้ (ภาษาอังกฤษ) ↗</a>
            <a href="/services/lcl-shipping-from-china/" hrefLang="en">ขนส่งแบบไม่เต็มตู้ (ภาษาอังกฤษ) ↗</a>
            <a href="/sourcing-services/consolidation-export/" hrefLang="en">รวมสินค้าจากหลายผู้ขาย (ภาษาอังกฤษ) ↗</a>
          </div>
        </section>
      </div>
    </main>
  );
}
