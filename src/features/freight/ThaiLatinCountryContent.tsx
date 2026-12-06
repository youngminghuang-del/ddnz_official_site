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

export default function ThaiLatinCountryContent({country}:{country:ThaiLatinCountry}){
  const c = latinCountriesThai[country];
  const latinDoor = isLatinDoorMarket(country);
  const isEcuador = country==='ecuador';
  const routeAnchors = country==='mexico' ? ['mexico-scope','mexico-import','mexico-costs','mexico-quote']
    : country==='brazil' ? ['freight-route-options','import-rules','brazil-cargo','brazil-quote']
    : ['quotation','import-rules','factory-handoff','route-faq'];
  const groups = ['เส้นทางและขอราคา','พิธีการนำเข้า','เตรียมสินค้าที่โรงงาน','ก่อนจอง'];
  const quote = (scope:string,note:string)=>quoteLinkProps(thaiRoutes.quote+'?'+new URLSearchParams({
    source:'international_country',leadGoal:'Freight Export',
    destinationText:scope==='terminal'?c.name+' · '+c.port:c.name,notes:note,
    ...(scope && {deliveryScope:scope,freightRoute:'1'}),
    ...(scope==='door' && {deliveryAssessment:'1'}),
  }));
  return <main id="main-content" className="country-editorial market-preparation gulf-page candidate-freight" lang="th" data-country-cargo-planning={country}>
    <div className="gulf-wrap">
      <ThaiBreadcrumbs route={thaiLatinRoutes[country]} className="gulf-breadcrumb"/>
      <header className="gulf-hero"><div className="gulf-hero-copy">
        <p className="gulf-eyebrow">{c.name} · {c.port}</p><h1>{c.title}</h1><p className="gulf-lede">{c.intro}</p>
        <div className="gulf-actions"><a className="gulf-cta" {...quote('',c.intro)}>ขอราคาขนส่ง ↗</a><a className="gulf-secondary" href={'#'+routeAnchors[0]}>เทียบทางเลือก ↓</a></div>
      </div><div className="candidate-hero-map"><CountryGatewayMap country={country} locale="th" destination={c.name}/></div></header>
      <FreightChapters items={routeAnchors.map((id,i)=>({id,label:groups[i]}))} ariaLabel="หัวข้อในหน้านี้" reading="กำลังอ่าน · "/>
      <section id={routeAnchors[0]} className="gulf-section candidate-scenarios">
        <h2>เปรียบเทียบทางขนส่งไป{c.name}</h2>
        <div className="candidate-mode-grid">{c.routes.map(([title,detail])=><article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div>
        <div className="candidate-scenario-grid mt-6">
          <article data-quote-scenario="port"><h3>รับเองที่ท่าเรือ</h3><p>ขอชื่อเทอร์มินัลหรือคลังเปิดตู้ รวมค่าจัดการปลายทางและปล่อยของ</p><a className="candidate-scenario-cta" {...quote('terminal',c.routes[0][1])}>ขอราคาถึงท่า ↗</a></article>
          <article data-quote-scenario="door"><h3>ส่งถึงที่อยู่ผู้รับ</h3><p>{c.arrival}</p><a className="candidate-scenario-cta" {...quote('door',c.arrival)}>ขอราคาส่งถึงที่ ↗</a></article>
          <article data-quote-scenario="clearance"><h3>ตรวจพิธีการก่อนส่ง</h3><p>{c.badge}</p><a className="candidate-scenario-cta" {...quote('',c.customs.join('\n'))}>ส่งข้อมูลเพื่อประเมิน ↗</a></article>
        </div>
      </section>
      {isEcuador && <CountryTransitPlanner country="ecuador" locale="th" />}
      <div id="cost-transit"><ThaiMarketRatePreview country={country} name={c.name} /></div>
      <section id={routeAnchors[1]} className="gulf-section"><p className="gulf-eyebrow">{c.badge}</p><h2>เอกสารและผู้รับผิดชอบก่อนส่งออก</h2>
        <ol className="latin-door-steps">{c.customs.map(step=><li key={step}>{step}</li>)}</ol>
        {latinDoor && <p><a href={latinDoorMarkets[country].authorityUrl}>{latinDoorMarkets[country].authority} ↗</a>{country==='dominican-republic' && <> · <a href="https://vucerd.gob.do/">VUCE-RD ↗</a></>}</p>}
      </section>
      {country==='brazil' && <BrazilPortGallery locale="th" />}
      <section id={routeAnchors[2]} className="gulf-section gulf-split">
        <div><h2>เตรียมสินค้าและเอกสารที่โรงงานในจีน</h2><p>{c.preparation}</p>
        <a href={thaiRoutes['consolidation-export']}>ดูบริการรวมสินค้าและเตรียมส่งออก ↗</a></div>
        {isEcuador && <EcuadorProcessPhoto locale="th" kind="measurement" />}
      </section>
      {isEcuador && <section className="gulf-section gulf-split" id="ecuador-import-start">
        <div><h2>ตรวจเอกสารก่อนรวมสินค้าและบรรจุตู้</h2>
          <p>ก่อนโหลด ให้ผู้นำเข้าตรวจใบกำกับ บัญชีบรรจุ ใบตราส่ง และหลักฐานถิ่นกำเนิด หากขอใช้สิทธิภายใต้ข้อตกลงจีน–เอกวาดอร์ ให้ตรวจเงื่อนไขทีละรายการและยื่นหลักฐานที่ตรงสินค้า</p>
          <p>สำหรับหลายโรงงาน ให้ตกลงชื่อผู้ส่งออกและวันที่ตรวจยอดสุดท้ายก่อนปิดตู้</p></div>
        <EcuadorProcessPhoto locale="th" kind="consolidation" />
      </section>}
      {country==='mexico' && <section id="mexico-fieldwork" className="gulf-section">
        <h2>ตัวอย่างรับและลงสินค้าที่คลังในเม็กซิโก</h2><p>ตรวจว่าการส่งถึงที่รวมค่าลงสินค้า รถยก และคนรับที่คลังหรือไม่</p>
        <div className="gulf-split">{[['5','รถถึงคลังและเคลื่อนพาเลต'],['1','เปิดตู้คอนเทนเนอร์'],['3','ขนสินค้าเข้าคลัง']].map(([id,label])=><figure key={id}><video controls playsInline muted preload="none" aria-label={label} poster={`/media/freight-20260919/mexico-${id}.jpg`} src={`/media/freight-20260919/mexico-${id}.mp4`} /><figcaption>{label}</figcaption></figure>)}</div>
      </section>}
      <section id={routeAnchors[3]} className="gulf-section latin-door-faq"><h2>คำถามก่อนส่งข้อมูลขอราคา</h2>
        <details><summary>ค่าใช้จ่ายอะไรต้องขอแยกจากค่าท่า?</summary><p>{c.arrival}</p></details>
        <details><summary>โรงงานต้องส่งอะไรให้ผู้นำเข้าก่อนจอง?</summary><p>{c.preparation}</p></details>
        <a className="gulf-cta" {...quote('',c.arrival)}>ส่งรายละเอียดเพื่อขอราคา ↗</a>
      </section>
      <p data-freight-provider>DDNZ ประสานการจัดซื้อและส่งออกในจีน · Heaven Born ดำเนินการขนส่งตามขอบเขตที่ตกลง</p>
      <a className="gulf-secondary" href={thaiRegionRoutes['latin-america']}>ดูเส้นทางลาตินอเมริกา ↗</a>
    </div>
    <FreightRelatedLinks country={country} locale="th" />
  </main>;
}
