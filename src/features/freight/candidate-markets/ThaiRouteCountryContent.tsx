import { ArrowRight, ClipboardList, FileText, PackageCheck, ReceiptText, ShieldCheck, Ship, Truck } from 'lucide-react';
import { CountryGatewayMap } from '../../../components/FreightRouteMap';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';
import { ThaiBreadcrumbs } from '../../thai-preview/pageIdentity';
import { ThaiMarketRatePreview } from '../../thai-preview/ThaiFreightRates';
import { thaiInternalLink, thaiRouteCountryRoutes, thaiRoutes } from '../../thai-preview/routes.mjs';
import SensitiveAirFreightScenarios from '../SensitiveAirFreightScenarios';
import { isEastAfrica } from './model';
import { EastAfricaAirFreight } from './EastAfricaAirFreight';
import { EastAfricaFreightReference } from './EastAfricaFreightReference';
import { EastAfricaTrade } from './EastAfricaTrade';
import { SouthAfricaAirFreight,SouthAfricaTrade } from './SouthAfricaTrade';
import { SouthAfricaFreightReference } from './SouthAfricaFreightReference';
import { UsRoutePlanner,UsRouteNavigation } from './UsRoutePlanner';
import { UsFreightPhoto,UsFreightPhotoCreditsLink } from './UsFreightPhotos';
import { RoutePhotoStory } from './RoutePhotoStory';
import { candidateData, seaMarketBadges } from './model';
import { thaiRouteCountries, type ThaiRouteCountry } from './thaiRouteCountries';

const modes = [
  ['ทางเรือเต็มตู้ (FCL)', 'เทียบขนาดตู้ น้ำหนักที่รับได้ และวันปิดรับที่ท่า แยกค่ารับและคืนตู้เปล่าที่ปลายทาง'],
  ['ทางเรือไม่เต็มตู้ (LCL)', 'แจ้งขนาดแต่ละกล่อง น้ำหนักรวม และเวลาที่รับได้ ให้ระบุคลังเปิดตู้และแยกค่าจัดการปลายทาง'],
  ['ทางอากาศสำหรับของด่วน', 'แจ้งขนาดบรรจุ น้ำหนัก และวันต้องการรับ ให้ตรวจน้ำหนักที่คิดเงินและเที่ยวบินสำหรับสินค้าที่แจ้ง'],
];
const documents = [
  ['ใบกำกับสินค้าพาณิชย์', 'ตรวจชื่อผู้ซื้อและผู้ขาย รายการสินค้า จำนวน มูลค่า สกุลเงิน และเงื่อนไขการค้า'],
  ['บัญชีบรรจุหีบห่อ', 'ตรวจจำนวนกล่อง ป้าย ขนาด น้ำหนักสุทธิและน้ำหนักรวมของล็อตที่บรรจุจริง'],
  ['ใบตราส่งสินค้า', 'ตรวจผู้รับ ผู้รับแจ้ง ท่าที่ลงสินค้า จำนวนหีบห่อ น้ำหนัก และวิธีปล่อยสินค้า'],
];

export default function ThaiRouteCountryContent({ country }: { country: ThaiRouteCountry }) {
  const c = thaiRouteCountries[country];
  const european = 'badges' in c;
  const american = country==='united-states';
  const eastAfrica = isEastAfrica(country);
  const southAfrica = country==='south-africa';
  const badges = european ? c.badges : seaMarketBadges[country as keyof typeof seaMarketBadges];
  const factory = 'factory' in c ? c.factory : undefined;
  const coast = c.name+' · '+c.port;
  const quote = (scope: string, notes: string, destination = scope === 'door' ? c.name : coast) => quoteLinkProps(thaiRoutes.quote + '?' + new URLSearchParams({
    leadGoal: 'Freight Export', source: 'international_country',
    destinationText: destination,
    ...(scope && {freightRoute:'1',deliveryScope:scope}),
    ...(scope === 'door' && {deliveryAssessment:'1'}),
    notes,
  }));
  const examples = eastAfrica || southAfrica ? ['kenya','tanzania','south-africa','uganda','egypt'] as const : european ? ['france','netherlands','united-kingdom'] as const : country === 'canada' || country === 'australia'
    ? ['canada','australia','new-zealand'] as const : country === 'japan' || country === 'south-korea'
      ? ['japan','south-korea'] as const : ['vietnam','malaysia','singapore','indonesia','philippines'] as const;
  return <main id="main-content" className="country-editorial gulf-page candidate-freight" lang="th" data-country-cargo-planning={country}>
    <div className="gulf-wrap">
      <ThaiBreadcrumbs route={thaiRouteCountryRoutes[country]} className="gulf-breadcrumb" />
      <header className="gulf-hero">
        <div className="gulf-hero-copy"><p className="gulf-eyebrow">{coast}</p><h1>{c.title}</h1>
          <p className="gulf-lede">{c.intro}</p><p className="candidate-hero-detail">{c.summary}</p>
          <div className="gulf-actions"><a className="gulf-cta" {...quote('',c.summary)}>ขอราคาขนส่ง ↗</a><a className="gulf-secondary" href="#arrival">ดูจุดรับสินค้า ↓</a></div>
          {american && <UsRouteNavigation locale="th" />}
        </div>
        <div className="candidate-hero-map"><CountryGatewayMap country={country} locale="th" destination={c.name}/></div>
      </header>
      <nav className="gulf-chapters" aria-label="หัวข้อในหน้านี้">
        <a href="#quotation">แบบขอราคา</a><a href="#cost-transit">ค่าขนส่งและระยะเวลา</a><a href="#routes">วิธีขนส่ง</a>
        {(eastAfrica || southAfrica) && <><a href="#air-freight">ทางอากาศ</a><a href="#local-trade">จัดซื้อสำหรับตัวแทนจำหน่าย</a></>}
        <a href="#import-rules">พิธีการนำเข้า</a><a href="#preparation">เอกสารก่อนส่ง</a><a href="#arrival">รับสินค้าปลายทาง</a>
      </nav>
      {american && <UsRoutePlanner locale="th" countryName={c.name} quoteFor={(destination,notes)=>quote('',notes,destination)} />}
      <section id="quotation" className="gulf-section candidate-scenarios" aria-labelledby="quote-scenario-title">
        <h2 id="quote-scenario-title">เลือกราคาให้ตรงขอบเขตการขนส่ง</h2>
        <div className="candidate-scenario-grid">
          <article data-quote-scenario="port"><Ship size={23} aria-hidden="true"/><h3>รับเองที่ท่าเรือ</h3>
            <p>{c.collection}</p><a className="candidate-scenario-detail" href="#cost-transit">ดูค่าขนส่งและเวลาเดินเรือ</a>
            <a className="candidate-scenario-cta" {...quote('terminal',c.collection)}>ขอราคาถึงท่าเรือ <ArrowRight size={16} aria-hidden="true"/></a>
          </article>
          <article data-quote-scenario="door"><Truck size={23} aria-hidden="true"/><h3>ส่งถึงคลังตามที่อยู่</h3><p>{c.delivery}</p>
            <details><summary>ดูรายการที่ควรให้แยกราคา</summary><p>{c.door}</p></details>
            <a className="candidate-scenario-cta" {...quote('door',c.door)}>ขอราคาส่งถึงคลัง <ArrowRight size={16} aria-hidden="true"/></a>
          </article>
          <article data-quote-scenario="clearance"><ClipboardList size={23} aria-hidden="true"/><h3>ตรวจพิธีการก่อนจอง</h3>
            <p className="candidate-scenario-tag"><bdi>{badges[3]}</bdi></p>
            <details><summary>ดูขั้นตอนที่ผู้นำเข้าต้องยืนยัน</summary><ol>{c.checks.map(check=><li key={check}>{check}</li>)}</ol></details>
            <a className="candidate-scenario-cta" {...quote('',c.checks.join('\n'))}>ส่งข้อมูลเพื่อประเมิน <ArrowRight size={16} aria-hidden="true"/></a>
          </article>
        </div>
      </section>
      {eastAfrica ? <EastAfricaFreightReference country={country} locale="th" /> : southAfrica
        ? <SouthAfricaFreightReference locale="th" />
        : <ThaiMarketRatePreview country={country} name={c.name} overview={{country,port:c.port}} />}
      <section id="routes" className="gulf-section">
        <h2>เทียบขนส่งเต็มตู้ ไม่เต็มตู้ และทางอากาศ</h2>
        <div className="candidate-mode-grid">{modes.map(([title,body],i)=><article key={title}><span className="candidate-number" aria-hidden="true">{i+1}</span>
          <h3>{i===2 ? title+' · '+candidateData[country].airport : title}</h3><p>{body}</p>
        </article>)}</div>
        <div className="candidate-route-note"><Ship size={25} aria-hidden="true"/><div><h3>ตรวจเที่ยวเรือและระยะเวลาตามเส้นทาง</h3><p>{c.sailing}</p></div></div>
        {(country==='philippines' || country==='united-kingdom') && <RoutePhotoStory country={country} locale="th"/>}
      </section>
      {eastAfrica && <><EastAfricaAirFreight country={country} locale="th" /><EastAfricaTrade country={country} locale="th" /></>}
      {southAfrica && <><SouthAfricaAirFreight locale="th" /><SouthAfricaTrade locale="th" /></>}
      <section id="import-rules" className="gulf-section candidate-market-guide">
        <h2>เอกสารนำเข้าและรายการที่ต้องตรวจ</h2>
        <div className="candidate-policy-grid">{c.customs.map((check,i)=>{
          const Icon=[ClipboardList,ReceiptText,ShieldCheck][i];
          return <article key={badges[i]}><h3 className="candidate-policy-label"><Icon size={20} aria-hidden="true"/><bdi>{badges[i]}</bdi></h3><p>{check}</p></article>;
        })}</div>
        {american && <UsFreightPhoto locale="th" kind="customs" />}
      </section>
      <section id="preparation" className="gulf-section"><h2>เทียบเอกสารก่อนนำสินค้าเข้าท่า</h2><p>{c.documents}</p>
        <div className="candidate-document-flow">{documents.map(([title,body])=><article key={title}><FileText size={24} aria-hidden="true"/><h3>{title}</h3><p>{body}</p></article>)}</div>
        {european && <a className="candidate-document-link" href={thaiRoutes.europe+'#europe-documents'}>ดูตัวอย่างเอกสารทางเรือและวิธีเทียบข้อมูล ↗</a>}
        {factory && <section id="factory-handoff" className="candidate-factory-handoff"><h3>ตรวจสินค้าก่อนส่งมอบให้ผู้ขนส่ง</h3>
          <ol>{factory[2].map(([title,body])=><li key={title}><strong>{title}</strong><p>{body}</p></li>)}</ol>
          <a {...thaiInternalLink(factory[0])}>{factory[1]} ↗</a>
        </section>}
      </section>
      <section id="arrival" className="gulf-section"><h2>{c.arrival}</h2><div className="candidate-handover">
        <article><PackageCheck size={28} aria-hidden="true"/><h3>การปล่อยและรับออกจากท่า</h3><p>{c.collection}</p>{american && <UsFreightPhoto locale="th" kind="terminal" />}</article>
        <article><Truck size={28} aria-hidden="true"/><h3>ส่งต่อถึงที่อยู่ผู้รับ</h3><p>{c.delivery}</p>{american && <UsFreightPhoto locale="th" kind="rail" />}</article>
      </div></section>
      {'question' in c && <section className="gulf-section candidate-market-guide"><details className="candidate-scenario-details">
        <summary>{c.question[0]}</summary><p>{c.question[1]}</p>
      </details></section>}
      <SensitiveAirFreightScenarios market={country} locale="th"/>
      <section className="gulf-section candidate-final"><h2>ส่งรายละเอียดเพื่อขอราคาตามเส้นทาง</h2>
        <p>แจ้งเมืองต้นทาง ประเภทสินค้า จำนวนกล่อง ขนาด น้ำหนักรวม วันพร้อมส่ง และที่อยู่ปลายทาง ให้ระบุว่าต้องการรับจากท่าเองหรือให้จัดส่งต่อ</p>
        <p data-freight-provider>DDNZ ประสานการรับและเตรียมสินค้าฝั่งจีน ส่วน Heaven Born ประเมินและดำเนินการขนส่งตามขอบเขตที่ตกลง</p>
        <a className="gulf-cta" {...quote('',c.summary)}>ขอราคาขนส่ง ↗</a>
        <div className="candidate-related">
          {european && <a href={thaiRoutes.europe}>ดูเส้นทางขนส่งในยุโรป ↗</a>}
          <a href={thaiRoutes.sea}>ขนส่งทางเรือเต็มตู้ ↗</a><a href={thaiRoutes.lcl}>ขนส่งทางเรือไม่เต็มตู้ ↗</a>
          <a href={thaiRoutes.ddp}>เปรียบเทียบขอบเขตส่งถึงที่ ↗</a><a href={thaiRoutes['consolidation-export']}>รวมสินค้าก่อนส่งออก ↗</a>
          {examples.filter(slug=>slug!==country).map(slug=><a key={slug} {...thaiInternalLink(`/shipping-from-china-to-${slug}/`)}>{slug==='new-zealand'?'นิวซีแลนด์':slug==='egypt'?'อียิปต์':slug==='uganda'?'ยูกันดา':thaiRouteCountries[slug].name} ↗</a>)}
        </div>
        {american && <UsFreightPhotoCreditsLink locale="th" />}
      </section>
    </div>
  </main>;
}
