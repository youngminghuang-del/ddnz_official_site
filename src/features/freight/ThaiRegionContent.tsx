import { Fragment } from 'react';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { vietnameseHomeLink } from '../vietnamese-preview/homeLocale';
import { vietnameseRouteFor, vietnameseRoutes } from '../vietnamese-preview/routes.mjs';
import { vietnameseOceanRegions, type VietnameseOceanRegion } from '../vietnamese-preview/locales/ocean-regions';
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

export function vietnameseRegionTrail(region:ThaiFreightRegion|VietnameseOceanRegion) {
  return [['Trang chủ', vietnameseRoutes.home], ['Vận tải biển', vietnameseRoutes.sea], [(region in vietnameseCentralRegions ? vietnameseCentralRegions[region as ThaiFreightRegion] : vietnameseOceanRegions[region as VietnameseOceanRegion]).name, vietnameseRouteFor(thaiRegionRoutes[region])!]];
}

export default function ThaiRegionContent({ region, locale='th' }: { region: ThaiFreightRegion | keyof typeof oceanRegions; locale?:'th'|'vi' }) {
  const central = region==='central-africa' || region==='central-america' ? region : null;
  const ocean = region as keyof typeof oceanRegions;
  const vi = locale==='vi';
  const oceanVi = vi && ocean in vietnameseOceanRegions ? vietnameseOceanRegions[ocean as VietnameseOceanRegion] : null;
  const regional = oceanVi ?? oceanRegions[ocean];
  const center = vi && central ? vietnameseCentralRegions[central] : null;
  const localHandover = center ?? (central && thaiRegionHandover[central]);
  const c = localHandover || regional;
  const link = vi ? vietnameseHomeLink : thaiInternalLink;
  const countryRoutes = central ? Object.entries(center?.countries ?? countries[central]).map(([slug, name]) =>
    [slug, name, ((center?.text ?? thaiRegionHandover[central].text).focus as Readonly<Record<string,string>>)[slug]]) : regional.focus;
  const handover = regionHandover(region, locale);
  const quote = (vi ? vietnameseRoutes.quote : thaiRoutes.quote) + '?' + new URLSearchParams({
    leadGoal: 'Freight Export', source: 'international_country', destinationText: c.name,
  });
  return <main id="main-content" className="country-editorial freight-region-unified freight-editorial freight-next freight-region-stage" lang={locale}>
    <header className="freight-region-intro"><div className="freight-wrap">
      {vi ? <nav className="freight-region-breadcrumb" aria-label="Đường dẫn">{vietnameseRegionTrail(region as ThaiFreightRegion|VietnameseOceanRegion).map(([name,href],index)=>
        <Fragment key={href}>{index>0&&<span aria-hidden="true"> / </span>}{index===2?<span aria-current="page">{name}</span>:<a href={href}>{name}</a>}</Fragment>)}</nav> : <ThaiBreadcrumbs route={thaiRegionRoutes[region]} className="freight-region-breadcrumb" />}
      <p className="freight-kicker">{vi?'Vận chuyển từ Trung Quốc':'ขนส่งจากจีน'}</p><h1>{c.title}</h1>
      <p className="freight-intro">{c.subtitle}</p>
      <div className="freight-region-actions"><a className="freight-cta" href="#country-routes">{vi?'Chọn quốc gia đến':'เลือกประเทศปลายทาง'} ↓</a><a {...(vi?quoteLinkProps(quote):{href:quote})}>{vi?'Hỏi giá vận chuyển':'ขอราคาขนส่ง'} ↗</a></div>
    </div></header>
    {!vi && <ThaiMarketRatePreview country={region} name={c.name} />}
    <DoorDeliveryLink locale={locale} context={region} destination={vi?c.name:undefined} />
    <section id={region === 'europe' ? 'europe-port-network' : region==='latin-america'?'latin-america-route-map':undefined} className="freight-region-map-section" aria-labelledby="region-map-heading"><div className="freight-wrap">
      <div className="freight-region-section-head"><p className="freight-kicker">{vi?'Cảng và điểm nhận hàng':'ท่าเรือและจุดรับสินค้า'}</p><h2 id="region-map-heading">{localHandover ? localHandover.text.network : regional.network}</h2></div>
      {central
        ? <figure className={central === 'central-africa' ? 'new-central-route' : 'market-region-route'}>
          <p>{vi?'Trung Quốc':'จีน'} <span aria-hidden="true">→</span> {center?.port ?? gateways[central]}</p><figcaption>{localHandover && localHandover.diagram}</figcaption>
        </figure>
        : <RegionalFreightMap region={ocean} locale={locale} title={regional.network} description={regional.mapDescription} />}
      {region === 'europe' && <div className="europe-port-map-links"><p>{regional.mapDescription}</p>
        <div>{(vi?[['Valencia','Port of Valencia, Spain'],['Hamburg','Port of Hamburg, Germany']]:[['บาเลนเซีย','Port of Valencia, Spain'],['ฮัมบูร์ก','Port of Hamburg, Germany']]).map(([name,query]) => <a key={name} href={`https://www.google.com/maps/search/?${new URLSearchParams({api:'1',query})}`} target="_blank" rel="noopener noreferrer">{name} · Google Maps ↗</a>)}</div>
      </div>}
      <ChinaOriginGuide locale={locale} destination={c.name} />
      {(region === 'west-africa' || region === 'middle-east' || region === 'latin-america') && <OriginDestinationOpportunities context={region} locale={locale} />}
    </div></section>
    <SensitiveAirFreightScenarios market={region} locale={locale} />
    {region === 'europe' && <><div className="freight-wrap"><CandidateRegionLinks locale={locale} /></div><CentralAsiaRouteOptions locale={locale} destination="europe" /></>}
    <section id="country-routes" className="freight-wrap freight-section">
      <h2>{localHandover ? localHandover.text.routes : regional.routes}</h2>
      <div className="mt-8 border-t border-[#dedde1]">{countryRoutes.map(([slug, name, focus], index) =>
        <a className="freight-country" key={slug} {...link(`/shipping-from-china-to-${slug}/`)}>
          <span className="font-mono text-[#8c7398]" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <h3>{name}</h3><p>{focus}</p><span className="freight-arrow" aria-hidden="true">↗</span>
        </a>
      )}</div>
    </section>
    {region === 'latin-america' && <section className="freight-wrap freight-section" data-ecuador-region-entry>
      <h2>{vi?'Giao tới địa chỉ ở Ecuador và Cộng hòa Dominica':'ส่งถึงที่ในเอกวาดอร์และสาธารณรัฐโดมินิกัน'}</h2>
      <p>{vi?'Kiểm bên khai, phí lấy cảng và phí xe tới địa chỉ thực ở từng nước.':'ตรวจผู้ดำเนินพิธีการ ค่ารับจากท่า และค่ารถถึงที่อยู่จริงตามประเทศปลายทาง'}</p>
      <div className="freight-region-actions">
        <a className="freight-cta" {...link('/shipping-from-china-to-ecuador/')}>{vi?'Tuyến Ecuador':'เส้นทางไปเอกวาดอร์'} ↗</a>
        <a {...link('/shipping-from-china-to-dominican-republic/')}>{vi?'Tuyến Cộng hòa Dominica':'เส้นทางไปสาธารณรัฐโดมินิกัน'} ↗</a>
      </div>
    </section>}
    {handover ? <>
      <RegionHandoverPhotos handover={handover} />
      <RegionHandoverPlanning handover={handover} prefix={vi?"/vi":"/th"} />
    </> : <>
      {region === 'west-africa' ? <NigeriaMarketGuide locale={locale} compact /> : region==='europe' ? <section id="europe-handover" className="freight-region-evidence"><div className="freight-wrap freight-section">
       <h2>{vi?'Gom LCL và nhận container nguyên tại cảng':'รวมสินค้าลงตู้ LCL และรับตู้เต็มที่ท่าเรือ'}</h2>
       <div className="freight-region-evidence-grid">
        <article><img src="/media/freight-20260918/factory-container.jpg" alt={vi?"Đóng container ở đầu Trung Quốc":"ภาพจัดสินค้าลงตู้ที่ต้นทางในจีน"} loading="lazy" /><p>{vi?'Ảnh đóng hàng đầu Trung Quốc để đối chiếu cách sắp xếp trước khi xuất.':'ภาพบรรจุสินค้าต้นทางในจีน ใช้ดูการจัดวางก่อนส่ง'}</p></article>
        <article><img src="/media/freight-europe/lcl-consolidation-technical.webp" alt="" width="960" height="720" loading="lazy" /><p>{vi?'Sơ đồ gom LCL của nhiều người gửi chung container và tách theo vận đơn tại đầu nhận.':'ภาพรวมสินค้า LCL จากผู้ส่งหลายรายในตู้เดียวกัน แล้วแยกตามใบตราส่งที่ปลายทาง'}</p></article>
        <article><img src="/media/freight-europe/port-pickup-technical.webp" alt="" width="960" height="720" loading="lazy" /><p>{vi?'Khi nhận nguyên container, kiểm giấy tờ và giải phóng, hẹn xe, đếm và ký nhận tại kho.':'ขั้นตอนรับตู้เต็ม ตรวจเอกสารและสถานะปล่อย นัดรถรับ แล้วตรวจนับและลงชื่อรับที่คลัง'}</p></article>
       </div>
       <EuropeDocumentExamples locale={locale} />
      </div></section> : (region==='middle-east' || region==='latin-america') && <section className="freight-region-evidence"><div className="freight-wrap freight-section">
       <h2>{vi?'Ví dụ đóng hàng, nối chuyến và nhận hàng':'ตัวอย่างการบรรทุก จุดส่งต่อ และการรับสินค้า'}</h2>
       <div className="freight-region-evidence-grid">
        <article><h3>{vi?'Đầu Trung Quốc':'ต้นทางจีน'}</h3><img src={region==='latin-america'?'/images/operations/peru-tile-loading-case.webp':'/media/freight-20260918/factory-container.jpg'} alt={vi?"Xếp hàng tại Trung Quốc":"การบรรทุกสินค้าที่ต้นทางในจีน"} loading="lazy" /><p>{vi?'Ảnh tham khảo cách xếp và cố định trong container trước khi xuất.':'ภาพอ้างอิงการจัดและยึดสินค้าในตู้ก่อนออกจากจีน'}</p></article>
        <article><h3>{vi?'Cảng chuyển tiếp':'ท่าเรือส่งต่อ'}</h3><div className="freight-region-gateway-list">{(oceanVi?.gateways??regionGateways[region]).map(gateway=><div key={gateway}><strong>{gateway}</strong></div>)}</div></article>
        <article><h3>{vi?'Nhận và dỡ hàng':'รับสินค้าและลงของ'}</h3>{region==='middle-east' ? <><img src="/media/freight-20260919/uae-kitchen-unloading.jpg" alt={vi?"Dỡ thiết bị bếp tại UAE":"ลงอุปกรณ์ครัวที่ปลายทางในสหรัฐอาหรับเอมิเรตส์"} loading="lazy" /><p>{vi?'Ảnh dỡ thiết bị bếp tại UAE. Xác nhận địa chỉ và cách dỡ của lô cần gửi.':'ภาพลงสินค้าจากงานจริงในสหรัฐอาหรับเอมิเรตส์ ให้ตรวจที่อยู่และวิธีลงของสำหรับงานของคุณ'}</p><a {...link('/shipping-from-china-to-uae/')}>{vi?'Xem phương án đi UAE':'ดูแผนขนส่งไปสหรัฐอาหรับเอมิเรตส์'} ↗</a></> : <p>{vi?'Xin lệnh giải phóng, giấy hẹn lấy và xác nhận nhập kho cho chuyến thực.':'ขอใบปล่อย เอกสารนัดรับ และหลักฐานรับเข้าคลังสำหรับเที่ยวของคุณ'}</p>}</article>
       </div>
      </div></section>}
      <section className="freight-wrap freight-section" aria-labelledby="thai-regional-quote-planning">
        <h2 id="thai-regional-quote-planning">{vi?'Chuẩn bị thông tin để so cùng phạm vi':'เตรียมข้อมูลให้เทียบใบเสนอราคาได้ครบ'}</h2>
        <div className="freight-steps">{regional.planning.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
        <a className="freight-cta mt-8" {...(vi?quoteLinkProps(quote):{href:quote})}>{vi?'Hỏi giá vận chuyển':'ขอราคาขนส่ง'} ↗</a>
      </section>
    </>}
    <FreightRelatedLinks region={region} locale={locale} />
  </main>;
}
