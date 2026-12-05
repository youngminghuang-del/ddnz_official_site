import { ArrowDown } from 'lucide-react';
import { CountryGatewayMap } from '../../components/FreightRouteMap';
import CountryFreightHero from '../freight/candidate-markets/CountryFreightHero';
import { SeaDeliveryOptions, SeaEvidenceGallery } from '../freight/candidate-markets/SeaDeliverySections';
import { thailandDeliveryCopy } from '../freight/candidate-markets/thailandDeliveryCopy';
import { thaiFreightOptions, thaiSearchCopy } from './copy';
import { thaiRoutes } from './routes.mjs';
import '../freight/freight.css';
import '../freight/gulf-stories.css';
import '../freight/country-editorial.css';
import '../freight/candidate-markets/candidate.css';

const chapters = [
  ['quotation', 'เปรียบเทียบจุดส่งมอบ'],
  ['cost-transit', 'ค่าใช้จ่ายและระยะเวลา'],
  ['preparation', 'ข้อมูลที่ควรเตรียม'],
  ['arrival', 'การรับสินค้าในไทย'],
] as const;

const rateFactors = [
  ['ค่าขนส่งทางเรือ', 'แจ้งเมืองต้นทาง วันที่สินค้าพร้อม ปริมาตรและน้ำหนัก เพื่อเทียบราคาเต็มตู้กับราคาแบบไม่เต็มตู้ตามข้อมูลชุดเดียวกัน'],
  ['ค่าใช้จ่ายที่ปลายทาง', 'แยกค่าท่าเรือ ค่าคลังแยกสินค้า และค่ารถส่งถึงที่ ระบุรหัสไปรษณีย์และจุดที่จะลงสินค้าในใบเสนอราคา'],
  ['ระยะเวลาขนส่ง', 'เทียบเที่ยวเรือตรงกับเที่ยวที่มีการถ่ายลำตามวันรับสินค้า และยืนยันวันออกเรือกับผู้ขนส่งก่อนจอง'],
] as const;

const deliveryPhotos = [
  ['ลังไม้และกล่องบนพาเลตในตู้สินค้า', 'ก่อนเข้ารับสินค้า ตรวจน้ำหนักลังที่หนักที่สุด จุดยก และเงื่อนไขการวางซ้อน'],
  ['การจัดวางสินค้าบริเวณประตูตู้', 'ก่อนจัดส่งถึงโรงงาน ตรวจพื้นที่ให้รถเข้าถึงและอุปกรณ์ลงสินค้า'],
  ['พนักงานสแกนฉลากกล่องที่คลังสินค้า', 'งานไม่เต็มตู้ควรเทียบฉลากกับรายการบรรจุสินค้าของผู้ขายแต่ละราย'],
];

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
            <a className="gulf-secondary" href="#quotation">ดูทางเลือกการส่งมอบ <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </CountryFreightHero>
        <nav className="gulf-chapters" aria-label="หัวข้อในหน้านี้">
          {chapters.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        </nav>
        <section id="quotation" className="gulf-section">
          <h2>รับที่แหลมฉบัง ส่งถึงคลังกรุงเทพฯ หรือส่งถึงโรงงาน</h2>
          <SeaDeliveryOptions options={quoteOptions} prefix="/th" quoteHref={id => thaiRoutes.quote + '?scenario=' + id} />
        </section>
        <section id="cost-transit" className="gulf-section">
          <h2>เปรียบเทียบค่าใช้จ่ายและระยะเวลาขนส่ง</h2>
          <div className="candidate-mode-grid">{rateFactors.map(([title, detail]) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div>
        </section>
        <section id="preparation" className="gulf-section">
          <h2>ข้อมูลที่ควรเตรียมก่อนขอราคา</h2>
          <ul className="list-disc ps-6">
            <li>เมืองรับสินค้าในจีน วันที่สินค้าพร้อม และจำนวนผู้ขาย</li>
            <li>ประเภทสินค้า จำนวน ขนาดบรรจุภัณฑ์ และน้ำหนักรวม</li>
            <li>จุดส่งมอบในไทย รหัสไปรษณีย์ และข้อจำกัดในการลงสินค้า</li>
          </ul>
        </section>
        <section id="arrival" className="gulf-section">
          <h2>เตรียมรับสินค้าที่คลังหรือโรงงาน</h2>
          <SeaEvidenceGallery photos={thailandDeliveryCopy.en.photos.map(({ src }, index) => ({
            src, alt: deliveryPhotos[index][0], caption: deliveryPhotos[index][1],
          }))} />
        </section>
        <section className="gulf-section candidate-final">
          <h2>ส่งรายละเอียดเพื่อขอราคาตามจุดส่งมอบ</h2>
          <p data-freight-provider>DDNZ ประสานการรับสินค้าและการส่งออกในจีน ส่วน Heaven Born ตรวจเส้นทาง ขอบเขตบริการ และค่าใช้จ่ายของแต่ละเที่ยว</p>
          <a className="gulf-cta" href={thaiRoutes.quote}>{quoteAction} ↗</a>
        </section>
      </div>
    </main>
  );
}
