import { CountryGatewayMap } from '../../components/FreightRouteMap';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { ThaiBreadcrumbs } from '../thai-preview/pageIdentity';
import { ThaiMarketRatePreview } from '../thai-preview/ThaiFreightRates';
import { thaiGulfRoutes, thaiRegionRoutes, thaiRoutes } from '../thai-preview/routes.mjs';
import { DoorDeliveryLink } from './DoorDeliveryContent';
import FreightRelatedLinks from './FreightRelatedLinks';
import GulfCargoJourney from './GulfCargoJourney';
import { FreightChapters } from './GulfChapters';
import OmanCargoGallery from './OmanCargoGallery';
import QatarCargoGallery from './QatarCargoGallery';
import SensitiveAirFreightScenarios from './SensitiveAirFreightScenarios';
import { gulfCountriesThai, type ThaiGulfCountry } from './gulfCountriesThai';

const sources: Partial<Record<ThaiGulfCountry,readonly (readonly [string,string])[]>> = {
  uae:[['ท่าเรือเจเบลอาลี','https://www.dpworld.com/en/ports-terminals/uae/jebel-ali-port'],['ท่าเรืออาบูดาบี','https://www.adports.ae/']],
  qatar:[['พิธีการศุลกากรกาตาร์','https://www.customs.gov.qa/English/Procedures/UnifiedGuide/Pages/Importation.aspx'],['คู่มือ Al Nadeeb','https://customs.gov.qa/Arabic/AlNadeeb/Pages/UserManual.aspx']],
  oman:[['ท่าเรือโซฮาร์','https://soharportandfreezone.om/stevedoring-services/'],['ศุลกากรโอมาน','https://www.customs.gov.om/']],
};
const examples = {
  qatar:{video:'qatar-receiving',caption:'ตัวอย่างการตรวจรับจากหลายโรงงานก่อนส่งออกจากจีน',phase:'ตรวจป้ายและยอดรับก่อนรวมสินค้า'},
  oman:{video:'oman-loading',caption:'ตัวอย่างบรรทุกสินค้าที่จีน',phase:'ตรวจจุดยกและการยึดก่อนออกจากจีน'},
};
const handoverSteps = [
  ['เรือถึงท่า','ยืนยันวันถึง ใบแจ้งรับ และผู้ประสานปล่อยสินค้า'],
  ['เปิดตู้และนับหีบ','ตกลงจุดเปิดตู้ ผู้ตรวจนับ และวิธีบันทึกของขาดหรือเสียหาย'],
  ['รับขึ้นรถช่วงปลายทาง','แจ้งขนาดหีบ น้ำหนัก และเครื่องมือที่รถต้องมี'],
  ['รับเข้าคลัง','ยืนยันรอบลงของ ผู้ลงนาม และจุดคืนตู้เปล่า'],
];

export default function ThaiGulfCountryContent({ country }: {country:ThaiGulfCountry}) {
  const c = gulfCountriesThai[country];
  const story = country==='oman' || country==='qatar' ? country : null;
  const uae = country==='uae';
  const quoteAnchor = uae?'uae-quote':'gulf-quote';
  const chapters = [
    {id:uae?'delivery-scope':'gulf-section-0',label:'สินค้าและขอบเขตส่งมอบ'},
    {id:uae?'uae-routing':'gulf-section-2',label:'ทางเรือ ทางอากาศ และจุดรับ'},
    {id:uae?'arrival-handover':'gulf-section-3',label:'พิธีการและรับสินค้า'},
    {id:quoteAnchor,label:'ขอราคา'},
  ];
  const quote = (scope?:'terminal'|'door') => quoteLinkProps(thaiRoutes.quote+'?'+new URLSearchParams({
    leadGoal:'Freight Export',source:uae?'uae_country':'international_country',
    destinationText:scope==='terminal'?c.name+' · '+c.port:c.name,
    notes:scope==='door'?c.delivery:c.prep,
    ...(scope && {deliveryScope:scope,freightRoute:'1'}),
    ...(scope==='door' && {deliveryAssessment:'1'}),
  }));
  return <main id="main-content" lang="th" className={`country-editorial freight-editorial gulf-page gulf-${country}`} data-country-cargo-planning={country}>
    <div className="gulf-wrap">
      <ThaiBreadcrumbs route={thaiGulfRoutes[country]} className="gulf-breadcrumb"/>
      <header className="gulf-hero">
        <div className="gulf-hero-copy"><p className="gulf-eyebrow">{c.name} · {c.port}</p><h1>{c.title}</h1><p className="gulf-lede">{c.intro}</p>
          <div className="gulf-actions"><a className="gulf-cta" href={'#'+quoteAnchor}>ขอราคาขนส่ง ↓</a><a className="gulf-secondary" href={'#'+chapters[0].id}>ดูรายละเอียดก่อนจอง ↓</a></div>
        </div>
        {story ? <figure className="gulf-hero-image"><img src={`/media/freight-20261014/${examples[story].video}-poster.jpg`} alt={examples[story].caption} width="540" height={story==='qatar'?'756':'984'} fetchPriority="high" /></figure>
          : <div className="candidate-hero-map"><CountryGatewayMap locale="th" country={country} destination={c.name}/></div>}
      </header>
      <FreightChapters items={chapters} ariaLabel="หัวข้อในหน้านี้" reading="กำลังอ่าน · "/>
      <SensitiveAirFreightScenarios market={country} locale="th" />
      <section id={chapters[0].id} className="gulf-section">
        <h2>{story==='qatar'?'รวมรายการสั่งซื้อหลายโรงงาน':story==='oman'?'ตรวจขนาดลังและลำดับลงสินค้าก่อนจอง':'เลือกว่าจะรับที่ท่าหรือส่งถึงที่'}</h2>
        <p>{c.prep}</p>
        {story==='qatar' && <><QatarCargoGallery locale="th" group="production" /><QatarCargoGallery locale="th" group="style" /></>}
        {story==='oman' && <OmanCargoGallery locale="th" />}
        <div className="candidate-scenario-grid mt-6">
          <article data-quote-scenario="port"><h3>รับเองที่ท่า</h3><p>{c.port} · ตรวจเทอร์มินัลและผู้รับหลังปล่อยสินค้า</p><a className="candidate-scenario-cta" {...quote('terminal')}>ขอราคาถึงท่าเรือ ↗</a></article>
          <article data-quote-scenario="door"><h3>ส่งถึงที่อยู่ผู้รับ</h3><p>{c.delivery}</p><a className="candidate-scenario-cta" {...quote('door')}>ขอราคาส่งถึงที่ ↗</a></article>
        </div>
      </section>
      {story && <section id="gulf-section-1" className="gulf-section gulf-media-section">
        <h2>{examples[story].phase}</h2>
        <figure className={`gulf-video gulf-video-${story}`}>
          <video controls playsInline preload="none" poster={`/media/freight-20261014/${examples[story].video}-poster.jpg`} width="540" height={story==='qatar'?'756':'984'} aria-label={examples[story].caption}>
            <source src={`/media/freight-20261014/${examples[story].video}.mp4`} type="video/mp4"/>
            <track kind="captions" src={`/media/th/${examples[story].video}.vtt`} srcLang="th" label="ไทย" default/>
          </video><figcaption>{examples[story].caption}</figcaption>
        </figure>
      </section>}
      <section id={chapters[1].id} className="gulf-section"><h2>เทียบเที่ยวและจุดส่งมอบที่ {c.city}</h2>
        <div className="candidate-mode-grid">{c.modes.map(([title,detail])=><article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div>
        {story==='qatar' && <QatarCargoGallery locale="th" group="packing" />}
        {story && <div className="mt-6"><CountryGatewayMap locale="th" country={country} destination={c.name}/></div>}
      </section>
      <ThaiMarketRatePreview country={country} name={c.name}/>
      {story && <GulfCargoJourney locale="th" country={story} data={{
        label:'ตั้งแต่โรงงานถึงผู้รับ',title:'ตรวจข้อมูลก่อนส่งต่อแต่ละช่วง',intro:c.intro,
        steps:[
          {title:'โรงงานเตรียมสินค้า',detail:c.prep},
          {title:'เข้าคลังและตรวจนับ',detail:'เทียบป้ายกล่อง ขนาด และน้ำหนักตามหีบที่ได้รับ'},
          {title:'ขนส่งระหว่างประเทศ',detail:c.modes[0][1]},
          {title:'พิธีการปลายทาง',detail:c.compliance},
          {title:'ส่งมอบและตรวจรับ',detail:c.delivery},
        ],
        note:'ใช้เอกสารและที่อยู่จริงเพื่อยืนยันผู้รับผิดชอบกับผู้ขนส่งและตัวแทน',cta:'ส่งข้อมูลเพื่อขอราคา',
      }}/>}
      <section id={chapters[2].id} className="gulf-section"><h2>เอกสารก่อนส่งและการรับหลังปล่อย</h2>
        <p>{c.compliance}</p><p>{c.delivery}</p>
        {sources[country] && <div className="gulf-actions">{sources[country].map(([label,href])=><a key={href} href={href}>{label} ↗</a>)}</div>}
        {uae && <><div id="destination-records" className="gulf-split">{[
          {src:'/media/freight-additions-20260918/uae',label:'ตัวอย่างเปิดตู้และลงสินค้าในสหรัฐอาหรับเอมิเรตส์'},
          {src:'/media/freight-20260919/uae-kitchen-unloading',label:'ลงอุปกรณ์ครัวและรับเข้าคลัง'},
        ].map(({src,label})=><figure key={src}><video controls playsInline muted preload="none" poster={src+'.jpg'} src={src+'.mp4'} aria-label={label} /><figcaption>{label}</figcaption></figure>)}</div>
          <div className="freight-steps">{handoverSteps.map(([title,detail])=><article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div></>}
      </section>
      <DoorDeliveryLink locale="th" context={country}/>
      {story && <section id="gulf-section-4" className="gulf-section"><h2>{story==='oman'?'เตรียมไซต์รับของและอุปกรณ์ยก':'เทียบราคาภายใต้ขอบเขตเดียวกัน'}</h2><p>{c.delivery}</p></section>}
      <section className="gulf-section gulf-faq" id="gulf-section-5"><h2>คำถามก่อนจองขนส่ง</h2><div>{c.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
      <section className="gulf-quote-intro" id={quoteAnchor}>
        <h2>ขอราคาตามข้อมูลสินค้าและที่อยู่</h2><p>แจ้งเมืองรับที่จีน ขนาดและน้ำหนักหีบ วันพร้อมส่ง ชื่อผู้นำเข้า แผนรับจากท่า และข้อกำหนดการลงสินค้า</p>
        <p data-freight-provider>DDNZ ประสานต้นทางจีน · Heaven Born ดำเนินการขนส่งตามขอบเขตที่ตกลง</p>
        <a className="gulf-cta" {...quote()}>ไปแบบฟอร์มขอราคา ↗</a>
        <div className="gulf-actions">
          <a href={thaiRoutes['consolidation-export']}>รวมสินค้าจากหลายโรงงาน ↗</a>
          <a href={thaiRoutes.lcl}>ขนส่งทางเรือไม่เต็มตู้ ↗</a>
          <a href={thaiRegionRoutes['middle-east']}>ดูเส้นทางตะวันออกกลาง ↗</a>
        </div>
      </section>
    </div>
    <FreightRelatedLinks country={country} locale="th" />
  </main>;
}
