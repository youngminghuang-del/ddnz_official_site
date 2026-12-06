import { Fragment } from 'react';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { vietnameseHomeLink } from '../vietnamese-preview/homeLocale';
import { vietnameseRouteFor, vietnameseRoutes } from '../vietnamese-preview/routes.mjs';
import { vietnameseCentralRegions } from '../vietnamese-preview/locales/central-regions';
import { RegionalFreightMap } from '../../components/FreightRouteMap';
import NigeriaMarketGuide from './NigeriaMarketGuide';
import OriginDestinationOpportunities from './OriginDestinationOpportunities';
import CentralAsiaRouteOptions from './CentralAsiaRouteOptions';
import EuropeDocumentExamples from './EuropeDocumentExamples';
import { CandidateRegionLinks } from './candidate-markets/CandidateRegionLinks';
import { thaiEuropeRegion } from './thaiEuropeRegion';
import { thaiOtherRegions } from './thaiOtherRegions';
import { thaiWestAfrica } from './thaiWestAfrica';
import { ThaiBreadcrumbs } from '../thai-preview/pageIdentity';
import { ThaiMarketRatePreview } from '../thai-preview/ThaiFreightRates';
import { thaiInternalLink, thaiRegionRoutes, thaiRoutes } from '../thai-preview/routes.mjs';
import SensitiveAirFreightScenarios from './SensitiveAirFreightScenarios';
import ChinaOriginGuide from './ChinaOriginGuide';
import { DoorDeliveryLink } from './DoorDeliveryContent';
import FreightRelatedLinks from './FreightRelatedLinks';
import { regionHandover, RegionHandoverPhotos, RegionHandoverPlanning } from './RegionHandover';
import { thaiRegionHandover, type ThaiFreightRegion } from './thaiRegionHandover';

const gateways = {
  'central-africa': 'ดูอาลา (CMDLA)',
  'central-america': 'บัลโบอา / คัลเดรา / โมอิน',
};
const countries = {
  'central-africa': { cameroon: 'แคเมอรูน' },
  'central-america': { panama: 'ปานามา', 'costa-rica': 'คอสตาริกา', guatemala: 'กัวเตมาลา' },
};

const oceanRegions = {europe:thaiEuropeRegion,'west-africa':thaiWestAfrica,...thaiOtherRegions};
const regionGateways = {'middle-east':['เจเบลอาลี · AEJEA','เจดดาห์ · SAJED','ชูเวค · KWSWK'],'latin-america':['กายาโอ · PECLL','ซานโตส · BRSSZ','มันซานีโย · MXZLO']};

export function vietnameseRegionTrail(region:ThaiFreightRegion) {
  return [['Trang chủ', vietnameseRoutes.home], ['Vận tải biển', vietnameseRoutes.sea], [vietnameseCentralRegions[region].name, vietnameseRouteFor(thaiRegionRoutes[region])!]];
}

export default function ThaiRegionContent({ region, locale='th' }: { region: ThaiFreightRegion | keyof typeof oceanRegions; locale?:'th'|'vi' }) {
  const central = region==='central-africa' || region==='central-america' ? region : null;
  const ocean = region as keyof typeof oceanRegions;
  const regional = oceanRegions[ocean];
  const vi = locale==='vi' && central ? vietnameseCentralRegions[central] : null;
  const c = vi ?? (central ? thaiRegionHandover[central] : regional);
  const localHandover = vi ?? (central && thaiRegionHandover[central]);
  const countryRoutes = central ? Object.entries(vi?.countries ?? countries[central]).map(([slug, name]) =>
    [slug, name, ((vi?.text ?? thaiRegionHandover[central].text).focus as Readonly<Record<string,string>>)[slug]]) : regional.focus;
  const handover = regionHandover(region, locale);
  const quote = (vi ? vietnameseRoutes.quote : thaiRoutes.quote) + '?' + new URLSearchParams({
    leadGoal: 'Freight Export', source: 'international_country', destinationText: c.name,
  });
  return <main id="main-content" className="country-editorial freight-region-unified freight-editorial freight-next freight-region-stage" lang={locale}>
    <header className="freight-region-intro"><div className="freight-wrap">
      {vi && central ? <nav className="freight-region-breadcrumb" aria-label="Đường dẫn">{vietnameseRegionTrail(central).map(([name,href],index)=>
        <Fragment key={href}>{index>0&&<span aria-hidden="true"> / </span>}{index===2?<span aria-current="page">{name}</span>:<a href={href}>{name}</a>}</Fragment>)}</nav> : <ThaiBreadcrumbs route={thaiRegionRoutes[region]} className="freight-region-breadcrumb" />}
      <p className="freight-kicker">{vi?'Vận chuyển từ Trung Quốc':'ขนส่งจากจีน'}</p><h1>{c.title}</h1>
      <p className="freight-intro">{c.subtitle}</p>
      <div className="freight-region-actions"><a className="freight-cta" href="#country-routes">{vi?'Chọn quốc gia đến':'เลือกประเทศปลายทาง'} ↓</a><a {...(vi?quoteLinkProps(quote):{href:quote})}>{vi?'Hỏi giá vận chuyển':'ขอราคาขนส่ง'} ↗</a></div>
    </div></header>
    {!vi && <ThaiMarketRatePreview country={region} name={c.name} />}
    <DoorDeliveryLink locale={locale} context={region} destination={vi?.name} />
    <section id={region === 'europe' ? 'europe-port-network' : region==='latin-america'?'latin-america-route-map':undefined} className="freight-region-map-section" aria-labelledby="region-map-heading"><div className="freight-wrap">
      <div className="freight-region-section-head"><p className="freight-kicker">{vi?'Cảng và điểm nhận hàng':'ท่าเรือและจุดรับสินค้า'}</p><h2 id="region-map-heading">{localHandover ? localHandover.text.network : regional.network}</h2></div>
      {central
        ? <figure className={central === 'central-africa' ? 'new-central-route' : 'market-region-route'}>
          <p>{vi?'Trung Quốc':'จีน'} <span aria-hidden="true">→</span> {vi?.port ?? gateways[central]}</p><figcaption>{localHandover && localHandover.diagram}</figcaption>
        </figure>
        : <RegionalFreightMap region={ocean} locale="th" title={regional.network} description={regional.mapDescription} />}
      {region === 'europe' && <div className="europe-port-map-links"><p>{regional.mapDescription}</p>
        <div>{[['บาเลนเซีย','Port of Valencia, Spain'],['ฮัมบูร์ก','Port of Hamburg, Germany']].map(([name,query]) => <a key={name} href={`https://www.google.com/maps/search/?${new URLSearchParams({api:'1',query})}`} target="_blank" rel="noopener noreferrer">{name} · Google Maps ↗</a>)}</div>
      </div>}
      <ChinaOriginGuide locale={locale} destination={c.name} />
      {(region === 'west-africa' || region === 'middle-east' || region === 'latin-america') && <OriginDestinationOpportunities context={region} locale="th" />}
    </div></section>
    <SensitiveAirFreightScenarios market={region} locale={locale} />
    {region === 'europe' && <><div className="freight-wrap"><CandidateRegionLinks locale="th" /></div><CentralAsiaRouteOptions locale="th" destination="europe" /></>}
    <section id="country-routes" className="freight-wrap freight-section">
      <h2>{localHandover ? localHandover.text.routes : regional.routes}</h2>
      <div className="mt-8 border-t border-[#dedde1]">{countryRoutes.map(([slug, name, focus], index) =>
        <a className="freight-country" key={slug} {...(vi?vietnameseHomeLink:thaiInternalLink)(`/shipping-from-china-to-${slug}/`)}>
          <span className="font-mono text-[#8c7398]" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <h3>{name}</h3><p>{focus}</p><span className="freight-arrow" aria-hidden="true">↗</span>
        </a>
      )}</div>
    </section>
    {region === 'latin-america' && <section className="freight-wrap freight-section" data-ecuador-region-entry>
      <h2>ส่งถึงที่ในเอกวาดอร์และสาธารณรัฐโดมินิกัน</h2>
      <p>ตรวจผู้ดำเนินพิธีการ ค่ารับจากท่า และค่ารถถึงที่อยู่จริงตามประเทศปลายทาง</p>
      <div className="freight-region-actions">
        <a className="freight-cta" {...thaiInternalLink('/shipping-from-china-to-ecuador/')}>เส้นทางไปเอกวาดอร์ ↗</a>
        <a {...thaiInternalLink('/shipping-from-china-to-dominican-republic/')}>เส้นทางไปสาธารณรัฐโดมินิกัน ↗</a>
      </div>
    </section>}
    {handover ? <>
      <RegionHandoverPhotos handover={handover} />
      <RegionHandoverPlanning handover={handover} prefix={vi?"/vi":"/th"} />
    </> : <>
      {region === 'west-africa' ? <NigeriaMarketGuide locale="th" compact /> : region==='europe' ? <section id="europe-handover" className="freight-region-evidence"><div className="freight-wrap freight-section">
       <h2>รวมสินค้าลงตู้ LCL และรับตู้เต็มที่ท่าเรือ</h2>
       <div className="freight-region-evidence-grid">
        <article><img src="/media/freight-20260918/factory-container.jpg" alt="ภาพจัดสินค้าลงตู้ที่ต้นทางในจีน" loading="lazy" /><p>ภาพบรรจุสินค้าต้นทางในจีน ใช้ดูการจัดวางก่อนส่ง</p></article>
        <article><img src="/media/freight-europe/lcl-consolidation-technical.webp" alt="" width="960" height="720" loading="lazy" /><p>ภาพรวมสินค้า LCL จากผู้ส่งหลายรายในตู้เดียวกัน แล้วแยกตามใบตราส่งที่ปลายทาง</p></article>
        <article><img src="/media/freight-europe/port-pickup-technical.webp" alt="" width="960" height="720" loading="lazy" /><p>ขั้นตอนรับตู้เต็ม ตรวจเอกสารและสถานะปล่อย นัดรถรับ แล้วตรวจนับและลงชื่อรับที่คลัง</p></article>
       </div>
       <EuropeDocumentExamples locale="th" />
      </div></section> : (region==='middle-east' || region==='latin-america') && <section className="freight-region-evidence"><div className="freight-wrap freight-section">
       <h2>ตัวอย่างการบรรทุก จุดส่งต่อ และการรับสินค้า</h2>
       <div className="freight-region-evidence-grid">
        <article><h3>ต้นทางจีน</h3><img src={region==='latin-america'?'/images/operations/peru-tile-loading-case.webp':'/media/freight-20260918/factory-container.jpg'} alt="การบรรทุกสินค้าที่ต้นทางในจีน" loading="lazy" /><p>ภาพอ้างอิงการจัดและยึดสินค้าในตู้ก่อนออกจากจีน</p></article>
        <article><h3>ท่าเรือส่งต่อ</h3><div className="freight-region-gateway-list">{regionGateways[region].map(gateway=><div key={gateway}><strong>{gateway}</strong></div>)}</div></article>
        <article><h3>รับสินค้าและลงของ</h3>{region==='middle-east' ? <><img src="/media/freight-20260919/uae-kitchen-unloading.jpg" alt="ลงอุปกรณ์ครัวที่ปลายทางในสหรัฐอาหรับเอมิเรตส์" loading="lazy" /><p>ภาพลงสินค้าจากงานจริงในสหรัฐอาหรับเอมิเรตส์ ให้ตรวจที่อยู่และวิธีลงของสำหรับงานของคุณ</p><a {...thaiInternalLink('/shipping-from-china-to-uae/')}>ดูแผนขนส่งไปสหรัฐอาหรับเอมิเรตส์ ↗</a></> : <p>ขอใบปล่อย เอกสารนัดรับ และหลักฐานรับเข้าคลังสำหรับเที่ยวของคุณ</p>}</article>
       </div>
      </div></section>}
      <section className="freight-wrap freight-section" aria-labelledby="thai-regional-quote-planning">
        <h2 id="thai-regional-quote-planning">เตรียมข้อมูลให้เทียบใบเสนอราคาได้ครบ</h2>
        <div className="freight-steps">{regional.planning.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
        <a className="freight-cta mt-8" href={quote}>ขอราคาขนส่ง ↗</a>
      </section>
    </>}
    <FreightRelatedLinks region={region} locale={locale} />
  </main>;
}
