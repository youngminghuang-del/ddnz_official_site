import { Fragment } from 'react';
import { vietnameseLatinCountries } from '../vietnamese-preview/locales/latin-countries';
import { vietnameseRoutes } from '../vietnamese-preview/routes.mjs';
import { vietnameseHomeLink } from '../vietnamese-preview/homeLocale';
import { CountryGatewayMap } from '../../components/FreightRouteMap';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { ThaiBreadcrumbs } from '../thai-preview/pageIdentity';
import { ThaiMarketRatePreview } from '../thai-preview/ThaiFreightRates';
import { thaiLatinRoutes, thaiRegionRoutes, thaiRoutes } from '../thai-preview/routes.mjs';
import BrazilPortGallery from './BrazilPortGallery';
import CountryTransitPlanner from './CountryTransitPlanner';
import FreightRelatedLinks from './FreightRelatedLinks';
import { FreightChapters } from './GulfChapters';
import { EcuadorProcessPhoto } from './LatinDoorVisuals';
import { latinCountriesThai, type ThaiLatinCountry } from './latinCountriesThai';
import { latinDoorMarkets, isLatinDoorMarket } from './latinDoorMarket';

export const vietnameseLatinFaqLabels = ['Những khoản nào cần tách khỏi phí cảng?','Xưởng cần gửi gì cho nhà nhập khẩu trước khi đặt?'] as const;
export function vietnameseLatinTrail(country:ThaiLatinCountry) {
  return [
    {name:'Trang chủ',path:vietnameseRoutes.home},
    {name:'Vận tải biển',path:vietnameseRoutes.sea},
    {name:vietnameseLatinCountries[country].name,path:'/vi/shipping-from-china-to-'+country+'/'},
  ];
}

export default function ThaiLatinCountryContent({country,locale='th'}:{country:ThaiLatinCountry;locale?:'th'|'vi'}){
  const vi=locale==='vi';
  const c = vi ? vietnameseLatinCountries[country] : latinCountriesThai[country];
  const quotePath = vi ? vietnameseRoutes.quote : thaiRoutes.quote;
  const latinDoor = isLatinDoorMarket(country);
  const isEcuador = country==='ecuador';
  const routeAnchors = country==='mexico' ? ['mexico-scope','mexico-import','mexico-costs','mexico-quote']
    : country==='brazil' ? ['freight-route-options','import-rules','brazil-cargo','brazil-quote']
    : ['quotation','import-rules','factory-handoff','route-faq'];
  const groups = vi ? ['Tuyến và báo giá','Thủ tục nhập khẩu','Chuẩn bị tại xưởng','Trước khi đặt'] : ['เส้นทางและขอราคา','พิธีการนำเข้า','เตรียมสินค้าที่โรงงาน','ก่อนจอง'];
  const quote = (scope:string,note:string)=>quoteLinkProps(quotePath+'?'+new URLSearchParams({
    source:'international_country',leadGoal:'Freight Export',
    destinationText:scope==='terminal'?c.name+' · '+c.port:c.name,notes:note,
    ...(scope && {deliveryScope:scope,freightRoute:'1'}),
    ...(scope==='door' && {deliveryAssessment:'1'}),
  }));
  return <main id="main-content" className="country-editorial market-preparation gulf-page candidate-freight" lang={locale} data-country-cargo-planning={country}>
    <div className="gulf-wrap">
       {vi ? <nav className="gulf-breadcrumb" aria-label="Đường dẫn">
        {vietnameseLatinTrail(country).map(({name,path},i)=><Fragment key={path}>{i>0&&<span aria-hidden="true"> / </span>}
          {i===2 ? <span aria-current="page">{name}</span> : <a href={path}>{name}</a>}
        </Fragment>)}
      </nav> : <ThaiBreadcrumbs route={thaiLatinRoutes[country]} className="gulf-breadcrumb"/>}
      <header className="gulf-hero"><div className="gulf-hero-copy">
        <p className="gulf-eyebrow">{c.name} · {c.port}</p><h1>{c.title}</h1><p className="gulf-lede">{c.intro}</p>
        <div className="gulf-actions"><a className="gulf-cta" {...quote('',c.intro)}>{vi?'Yêu cầu báo giá ↗':'ขอราคาขนส่ง ↗'}</a><a className="gulf-secondary" href={'#'+routeAnchors[0]}>{vi?'So sánh phương án ↓':'เทียบทางเลือก ↓'}</a></div>
      </div><div className="candidate-hero-map"><CountryGatewayMap country={country} locale={locale} destination={c.name}/></div></header>
      <FreightChapters items={routeAnchors.map((id,i)=>({id,label:groups[i]}))} ariaLabel={vi?'Trong trang này':'หัวข้อในหน้านี้'} reading={vi?'Đang đọc · ':'กำลังอ่าน · '}/>
      <section id={routeAnchors[0]} className="gulf-section candidate-scenarios">
        <h2>{vi?'So phương án đến ':'เปรียบเทียบทางขนส่งไป'}{c.name}</h2>
        <div className="candidate-mode-grid">{c.routes.map(([title,detail])=><article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div>
        <div className="candidate-scenario-grid mt-6">
          <article data-quote-scenario="port"><h3>{vi?'Tự nhận tại cảng':'รับเองที่ท่าเรือ'}</h3><p>{vi?'Xin tên bến hoặc kho rút, các khoản xử lý đầu đến và phí giải phóng.':'ขอชื่อเทอร์มินัลหรือคลังเปิดตู้ รวมค่าจัดการปลายทางและปล่อยของ'}</p><a className="candidate-scenario-cta" {...quote('terminal',c.routes[0][1])}>{vi?'Hỏi giá tới cảng ↗':'ขอราคาถึงท่า ↗'}</a></article>
          <article data-quote-scenario="door"><h3>{vi?'Giao đến địa chỉ nhận':'ส่งถึงที่อยู่ผู้รับ'}</h3><p>{c.arrival}</p><a className="candidate-scenario-cta" {...quote('door',c.arrival)}>{vi?'Hỏi giá giao tận nơi ↗':'ขอราคาส่งถึงที่ ↗'}</a></article>
          <article data-quote-scenario="clearance"><h3>{vi?'Kiểm thủ tục trước khi gửi':'ตรวจพิธีการก่อนส่ง'}</h3><p>{c.badge}</p><a className="candidate-scenario-cta" {...quote('',c.customs.join('\n'))}>{vi?'Gửi thông tin đánh giá ↗':'ส่งข้อมูลเพื่อประเมิน ↗'}</a></article>
        </div>
      </section>
      {isEcuador && <CountryTransitPlanner country="ecuador" locale={locale} />}
      <div id="cost-transit">{!vi && <ThaiMarketRatePreview country={country} name={c.name} />}</div>
      <section id={routeAnchors[1]} className="gulf-section"><p className="gulf-eyebrow">{c.badge}</p><h2>{vi?'Chứng từ và bên phụ trách trước khi xuất':'เอกสารและผู้รับผิดชอบก่อนส่งออก'}</h2>
        <ol className="latin-door-steps">{c.customs.map(step=><li key={step}>{step}</li>)}</ol>
        {latinDoor && <p><a href={latinDoorMarkets[country].authorityUrl}>{latinDoorMarkets[country].authority} ↗</a>{country==='dominican-republic' && <> · <a href="https://vucerd.gob.do/">VUCE-RD ↗</a></>}</p>}
      </section>
      {country==='brazil' && <BrazilPortGallery locale={locale} />}
      <section id={routeAnchors[2]} className="gulf-section gulf-split">
        <div><h2>{vi?'Chuẩn bị hàng và hồ sơ tại xưởng Trung Quốc':'เตรียมสินค้าและเอกสารที่โรงงานในจีน'}</h2><p>{c.preparation}</p>
        <a href={vi?vietnameseRoutes.consolidation:thaiRoutes['consolidation-export']}>{vi?'Xem dịch vụ gom và chuẩn bị xuất khẩu ↗':'ดูบริการรวมสินค้าและเตรียมส่งออก ↗'}</a></div>
        {isEcuador && <EcuadorProcessPhoto locale={locale} kind="measurement" />}
      </section>
      {isEcuador && <section className="gulf-section gulf-split" id="ecuador-import-start">
        <div><h2>{vi?'Kiểm hồ sơ trước khi gom và đóng container':'ตรวจเอกสารก่อนรวมสินค้าและบรรจุตู้'}</h2>
          <p>{vi?'Trước khi xếp, nhà nhập khẩu đối chiếu hóa đơn, phiếu đóng gói, vận đơn và chứng từ xuất xứ. Nếu xin ưu đãi theo hiệp định Trung Quốc–Ecuador, kiểm điều kiện theo từng mặt hàng và nộp bằng chứng tương ứng.':'ก่อนโหลด ให้ผู้นำเข้าตรวจใบกำกับ บัญชีบรรจุ ใบตราส่ง และหลักฐานถิ่นกำเนิด หากขอใช้สิทธิภายใต้ข้อตกลงจีน–เอกวาดอร์ ให้ตรวจเงื่อนไขทีละรายการและยื่นหลักฐานที่ตรงสินค้า'}</p>
          <p>{vi?'Nếu có nhiều xưởng, chốt tên bên xuất và ngày đối chiếu lần cuối trước khi niêm phong.':'สำหรับหลายโรงงาน ให้ตกลงชื่อผู้ส่งออกและวันที่ตรวจยอดสุดท้ายก่อนปิดตู้'}</p></div>
        <EcuadorProcessPhoto locale={locale} kind="consolidation" />
      </section>}
      {country==='mexico' && <section id="mexico-fieldwork" className="gulf-section">
        <h2>{vi?'Ví dụ nhận và dỡ hàng tại kho Mexico':'ตัวอย่างรับและลงสินค้าที่คลังในเม็กซิโก'}</h2><p>{vi?'Xác nhận phạm vi giao có gồm công dỡ, xe nâng và bên nhận tại kho.':'ตรวจว่าการส่งถึงที่รวมค่าลงสินค้า รถยก และคนรับที่คลังหรือไม่'}</p>
        <div className="gulf-split">{[['5',vi?'Xe đến kho và di chuyển pallet':'รถถึงคลังและเคลื่อนพาเลต'],['1',vi?'Mở container':'เปิดตู้คอนเทนเนอร์'],['3',vi?'Chuyển hàng vào kho':'ขนสินค้าเข้าคลัง']].map(([id,label])=><figure key={id}><video controls playsInline muted preload="none" aria-label={label} poster={`/media/freight-20260919/mexico-${id}.jpg`} src={`/media/freight-20260919/mexico-${id}.mp4`} /><figcaption>{label}</figcaption></figure>)}</div>
      </section>}
      <section id={routeAnchors[3]} className="gulf-section latin-door-faq"><h2>{vi?'Câu hỏi trước khi gửi yêu cầu':'คำถามก่อนส่งข้อมูลขอราคา'}</h2>
        <details><summary>{vi?vietnameseLatinFaqLabels[0]:'ค่าใช้จ่ายอะไรต้องขอแยกจากค่าท่า?'}</summary><p>{c.arrival}</p></details>
        <details><summary>{vi?vietnameseLatinFaqLabels[1]:'โรงงานต้องส่งอะไรให้ผู้นำเข้าก่อนจอง?'}</summary><p>{c.preparation}</p></details>
        <a className="gulf-cta" {...quote('',c.arrival)}>{vi?'Gửi thông tin để hỏi giá ↗':'ส่งรายละเอียดเพื่อขอราคา ↗'}</a>
      </section>
      <p data-freight-provider>{vi?'DDNZ điều phối mua và xuất tại Trung Quốc. Heaven Born vận chuyển theo phạm vi đã thống nhất.':'DDNZ ประสานการจัดซื้อและส่งออกในจีน · Heaven Born ดำเนินการขนส่งตามขอบเขตที่ตกลง'}</p>
      <a className="gulf-secondary" {...(vi?vietnameseHomeLink('/shipping-from-china-to-latin-america/'):{href:thaiRegionRoutes['latin-america']})}>{vi?'Xem các tuyến Mỹ Latinh ↗':'ดูเส้นทางลาตินอเมริกา ↗'}</a>
    </div>
    <FreightRelatedLinks country={country} locale={locale} />
  </main>;
}
