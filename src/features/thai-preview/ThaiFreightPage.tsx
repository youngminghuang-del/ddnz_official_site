import { ArticleTip } from '../ArticleTip';
import { ThailandShippingPrices } from '../freight/candidate-markets/ThailandShippingPrices';
import { ThailandCases } from '../freight/candidate-markets/FreightCaseLinks';
import MarketCalculatorLinks from '../landed-cost/MarketCalculatorLinks';
import CountryBuyerGuide, { countryBuyerGuide } from '../freight/candidate-markets/CountryBuyerGuide';
import type { ReactNode } from 'react';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { vietnameseHomeLink } from '../vietnamese-preview/homeLocale';
import { vietnameseThailand } from '../vietnamese-preview/locales/thailand';
import { vietnameseRoutes } from '../vietnamese-preview/routes.mjs';
import VietnameseFreightRates from '../vietnamese-preview/VietnameseFreightRates';
import { ArrowDown, ArrowRight, ClipboardList, FileText, ReceiptText, ShieldCheck, Ship, Truck } from 'lucide-react';
import { CountryGatewayMap } from '../../components/FreightRouteMap';
import CountryFreightHero from '../freight/candidate-markets/CountryFreightHero';
import { SeaDeliveryOptions, SeaEvidenceGallery } from '../freight/candidate-markets/SeaDeliverySections';
import { thailandDeliveryCopy } from '../freight/candidate-markets/thailandDeliveryCopy';
import { thaiFreightOptions, thaiFreightScenarios, thaiSearchCopy } from './copy';
import { ThaiBreadcrumbs } from './pageIdentity';
import ThaiFreightRates from './ThaiFreightRates';
import { thaiInternalLink, thaiRoutes, thaiServiceRoutes } from './routes.mjs';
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

const quoteHref = (scenario?: string) => thaiRoutes.quote + '?' + new URLSearchParams(scenario
  ? { scenario }
  : { leadGoal: 'Freight Export', source: 'thailand_freight', dest: 'Thailand' });

function vietnameseThailandQuote(scenario?: typeof vietnameseThailand.scenarios[number]) {
  return quoteLinkProps(vietnameseRoutes.quote+'?'+new URLSearchParams({
    leadGoal:'Freight Export',source:'thailand_freight',destinationText:scenario?.destination??vietnameseThailand.name,
    ...(scenario && {notes:scenario.detail}),
    ...(scenario?.scope&&{freightRoute:'1',deliveryScope:scenario.scope}),
  }));
}

function ThaiQuoteScenarios({vi}:{vi:boolean}) {
  const icons = [Ship, Truck, ClipboardList];
  return (
    <section id="quotation" className="gulf-section candidate-scenarios" aria-labelledby="thai-quote-scenarios">
      <h2 id="thai-quote-scenarios">{vi?vietnameseThailand.quoteHeading:'ขอราคาตามรูปแบบการขนส่ง'}</h2>
      <div className="candidate-scenario-grid">
        {(vi?vietnameseThailand.scenarios:thaiFreightScenarios).map(({ id, place, detail }, index) => {
          const Icon = icons[index];
          return <article key={id} data-quote-scenario={id}>
            <Icon size={23} aria-hidden="true" />
            <h3>{place}</h3><p>{detail}</p>
            {id === 'port' && <a className="candidate-scenario-detail" href="#cost-transit">{vi?vietnameseThailand.costLink:'ดูค่าขนส่งและระยะเวลาเดินเรือ'}</a>}
            {id === 'door' && <details>
              <summary>{vi?vietnameseThailand.doorDetails:'ดูรายการค่าใช้จ่ายแยกตามช่วง'}</summary>
              <dl>{(vi?vietnameseThailand.doorCharges:doorCharges).map(([label, description]) => <div key={label}><dt>{label}</dt><dd>{description}</dd></div>)}</dl>
            </details>}
            {id === 'clearance' && <details>
              <summary>{vi?vietnameseThailand.customsDetails:'ดูขั้นตอนที่ควรตรวจสอบ'}</summary>
              <ol>{(vi?vietnameseThailand.clearanceSteps:clearanceSteps).map(step => <li key={step}>{step}</li>)}</ol>
            </details>}
            <a className="candidate-scenario-cta" {...(vi?vietnameseThailandQuote(vietnameseThailand.scenarios[index]):{href:quoteHref(id)})}>{vi?(id==='clearance'?vietnameseThailand.customsQuote:vietnameseThailand.typeQuote):id === 'clearance' ? 'ขอให้ตรวจสอบการนำเข้า' : 'ขอราคาตามรูปแบบนี้'}<ArrowRight size={16} aria-hidden="true" /></a>
          </article>;
        })}
      </div>
    </section>
  );
}

export default function ThaiFreightPage({locale='th',breadcrumbs}:{locale?:'th'|'vi';breadcrumbs?:ReactNode}={}) {
  const vi=locale==='vi', c=vietnameseThailand;
  const buyerGuide = countryBuyerGuide('thailand', locale);
  const internalLink=vi?vietnameseHomeLink:thaiInternalLink;
  const actionProps=vi?vietnameseThailandQuote():{href:quoteHref()};
  const quoteAction = vi?c.quote:'ขอราคาขนส่ง';
  const quoteOptions = thaiFreightOptions.map(option => ({
    id: option.id, title: option.place, detail: option.detail,
    destination: option.destination, notes: option.detail, action: quoteAction,
  }));

  return (
    <main id="main-content" className="country-editorial gulf-page candidate-freight thai-country-freight" lang={locale} data-country-cargo-planning="thailand">
      <div className="gulf-wrap">
        {breadcrumbs ?? <ThaiBreadcrumbs route={thaiRoutes.freight} className="gulf-breadcrumb" />}
        <CountryFreightHero map={<CountryGatewayMap country="thailand" locale={locale} destination={vi?c.name:"ประเทศไทย"} />}>
          <p className="gulf-eyebrow">{vi?c.eyebrow:'ประเทศไทย · แหลมฉบัง'}</p>
          <h1>{vi?c.title:thaiSearchCopy.freight.heading}</h1>
          <p className="gulf-lede">{vi?c.intro:'นำเข้าสินค้าเพื่อเติมสต็อกในกรุงเทพฯ หรือส่งเครื่องจักรไปโรงงานทางภาคตะวันออก เปรียบเทียบการรับที่ท่าเรือแหลมฉบังกับการส่งถึงคลังหรือโรงงานตามที่อยู่จริง'}</p>
          <p className="candidate-hero-detail">{vi?c.summary:'สินค้าทั่วไปทางเรือแบบ DDP เริ่มต้น 790 หยวนต่อลูกบาศก์เมตร คิดขั้นต่ำ 1 คิว ใช้เวลาประมาณ 13–17 วันจากวันเรือออกถึงกรุงเทพฯ'}</p>
          <div className="gulf-actions">
            {vi ? <a className="gulf-cta" {...actionProps}>{quoteAction} ↗</a> : <a className="gulf-cta" href="#thailand-shipping-prices">เทียบค่าขนส่งทางเรือและทางรถ ↓</a>}
            <a className="gulf-secondary" href="#arrival">{vi?c.arrivalLink:'ดูทางเลือกการส่งมอบ'} <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </CountryFreightHero>
        <nav className="gulf-chapters" aria-label={vi?c.chapter:"หัวข้อในหน้านี้"}>
          <a href="#thailand-shipping-prices">{vi ? 'Cước DDP và bưu kiện' : 'ราคา DDP และพัสดุ'}</a>
        {buyerGuide && <a href="#quote-planning">{buyerGuide.nav}</a>}
          {(vi?c.chapters:chapters).map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        </nav>
        <MarketCalculatorLinks country="thailand" locale={locale} />
        <ThailandShippingPrices locale={locale}/>
        <ThaiQuoteScenarios vi={vi} />
        {buyerGuide && <CountryBuyerGuide country="thailand" locale={locale} prefix={vi ? "/vi" : "/th"}/>}
        {vi?<VietnameseFreightRates market={{country:'thailand',name:c.name,port:'Laem Chabang'}}/>:<ThaiFreightRates />}
        <section id="routes" className="gulf-section">
          <h2>{vi?c.routesHeading:'เลือกวิธีขนส่งและจุดส่งมอบก่อนเทียบราคา'}</h2>
          <div className="candidate-mode-grid">{(vi?c.modes:modes).map(([title, detail], index) => <article key={title}>
            <span className="candidate-number">0{index + 1}</span><h3>{title}</h3><p>{detail}</p>
          </article>)}</div>
          <div className="candidate-route-note">
            <Ship size={25} aria-hidden="true" /><div>
              <h3>{vi?c.sailingHeading:'เรือตรงหรือถ่ายลำ'}</h3>
              <p>{vi?c.sailing:'ตรวจท่าเทียบเรือตามใบจอง และเทียบวันถึงปลายทางกับวันที่คลังหรือโรงงานพร้อมรับสินค้า'}</p>
              <p>{vi?c.equipment:'หากมีลังเครื่องจักร ให้ยืนยันว่ารถลากตู้เข้าโรงงานได้หรือจำเป็นต้องเปลี่ยนรถและนัดรถเครน'}</p>
            </div>
          </div>
        </section>
        <section id="import-rules" className="gulf-section candidate-market-guide">
          <h2>{vi?c.importHeading:'พิธีการนำเข้าและข้อกำหนดของสินค้าในไทย'}</h2>
          <div className="candidate-policy-grid">{importChecks.map(({ icon: Icon, badge, title, detail }, i) => (
            <article key={badge}><div className="candidate-policy-label"><Icon size={20} aria-hidden="true" /><bdi>{vi&&i===2?'TISI':badge}</bdi></div>
              <h3>{vi?c.imports[i][0]:title}</h3><p>{vi?c.imports[i][1]:detail}</p>
            </article>
          ))}</div>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <li><a href="https://www.customs.go.th/th/import-procedures" className="underline underline-offset-4">{vi?c.customsSource:'ขั้นตอนนำเข้า · กรมศุลกากร'} ↗</a></li>
            <li><a href="https://www.tisi.go.th/website/standardlist/comp_thai/th" className="underline underline-offset-4">{vi?c.standardsSource:'รายการมาตรฐานบังคับ · สมอ.'} ↗</a></li>
          </ul>
        </section>
        <section id="preparation" className="gulf-section">
          <h2>{vi?c.preparation:'เตรียมเอกสารและข้อมูลสินค้าก่อนส่งออก'}</h2>
          <div className="candidate-document-flow" role="group" aria-label={vi?c.docsLabel:"เอกสารที่ใช้ตรวจสอบ"}>
            {(vi?c.documents:documents).map(([title, detail], index) => <article key={title}>
              <div><FileText size={24} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{title}</h3><p>{detail}</p>
            </article>)}
          </div>
          <p>{vi?c.priceBrief:'สำหรับการประเมินราคา ให้ระบุเมืองรับสินค้าในจีน วันที่สินค้าพร้อม ขนาดและน้ำหนักรวม รวมถึงรหัสไปรษณีย์ปลายทางและข้อจำกัดในการลงสินค้า'}</p>
          <section id="factory-handoff" className="candidate-factory-handoff" aria-labelledby="thai-factory-handoff">
            <h3 id="thai-factory-handoff">{vi?c.factoryHeading:'เตรียมเครื่องจักรจากโรงงานจีนก่อนส่งไปแหลมฉบัง'}</h3>
            <ol>{(vi?c.factorySteps:factorySteps).map(([title, detail]) => <li key={title}><strong>{title}</strong><p>{detail}</p></li>)}</ol>
            <a {...internalLink('/services/sea-freight/')}>{vi?c.seaLink:'ดูบริการจองเรือจากจีน'} <ArrowRight size={16} aria-hidden="true" /></a>
          </section>
        </section>
        <ThailandCases locale={locale}/>
        <section id="arrival" className="gulf-section">
          <h2>{vi?c.arrival:'รับที่แหลมฉบัง ส่งถึงคลังกรุงเทพฯ หรือส่งถึงโรงงาน'}</h2>
          <SeaDeliveryOptions options={vi?c.options.map(option=>({...option,notes:option.detail,action:c.typeQuote})):quoteOptions} prefix={vi?"/vi":"/th"} quoteHref={vi?undefined:quoteHref} />
          <h3 className="mt-10">{vi?c.photosHeading:'ตัวอย่างการบรรจุ จัดตู้ และตรวจสินค้าก่อนส่ง'}</h3>
          <SeaEvidenceGallery photos={thailandDeliveryCopy.en.photos.map(({ src }, index) => ({
            src, alt: (vi?c.photos:deliveryPhotos)[index][0], caption: (vi?c.photos:deliveryPhotos)[index][1],
          }))} />
          {!vi && <ArticleTip topic="bangkok" />}
        </section>
        <section className="gulf-section candidate-market-guide">
          <details className="candidate-scenario-details">
            <summary>{vi?c.question:'ค่าขนส่งจากแหลมฉบังถึงโรงงานรวมค่ารถเครนหรือไม่?'}</summary>
            <p>{vi?c.answer:'ให้ระบุในใบเสนอราคาว่าผู้รับหรือผู้ขนส่งเป็นผู้จัดรถเครน และแยกค่ายกลง ค่ารอ และค่าเปลี่ยนรถตามเงื่อนไขของสถานที่จริง'}</p>
          </details>
        </section>
        <section className="gulf-section candidate-final">
          <h2>{vi?c.finalHeading:'ส่งรายละเอียดเพื่อขอราคาตามจุดส่งมอบ'}</h2>
          <p data-freight-provider>{vi?c.provider:'DDNZ ประสานการรับสินค้าและการส่งออกในจีน ส่วน Heaven Born ตรวจเส้นทาง ขอบเขตบริการ และค่าใช้จ่ายของแต่ละเที่ยว'}</p>
          <a className="gulf-cta" {...actionProps}>{quoteAction} ↗</a>
          <div className="candidate-related">
            <a {...internalLink('/services/sea-freight/')}>{vi?c.fcl:'ขนส่งทางเรือแบบเต็มตู้'} ↗</a>
            <a {...internalLink('/services/lcl-shipping-from-china/')}>{vi?c.lcl:'ขนส่งแบบไม่เต็มตู้'} ↗</a>
            <a href={vi?vietnameseRoutes.consolidation:thaiServiceRoutes['consolidation-export']}>{vi?c.consolidation:'รวมสินค้าจากหลายผู้ขาย'} ↗</a>
          </div>
        </section>
      </div>
    </main>
  );
}
