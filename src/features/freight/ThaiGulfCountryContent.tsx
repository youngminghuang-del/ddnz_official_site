import { Fragment } from 'react';
import { vietnameseGulfCountries } from '../vietnamese-preview/locales/gulf-countries';
import { vietnameseRoutes } from '../vietnamese-preview/routes.mjs';
import { vietnameseHomeLink } from '../vietnamese-preview/homeLocale';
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

const vietnameseSources: Partial<Record<ThaiGulfCountry,readonly [string,string]>> = {
  uae:['Cảng Jebel Ali','Abu Dhabi Ports'],
  qatar:['Thủ tục hải quan Qatar','Hướng dẫn Al Nadeeb'],
  oman:['Cảng Sohar','Hải quan Oman'],
};
const vietnameseExamples = {
  qatar:{...examples.qatar,caption:'Kiểm nhận hàng từ nhiều xưởng tại Trung Quốc',phase:'Kiểm nhãn và số nhận trước khi gom'},
  oman:{...examples.oman,caption:'Xếp hàng ở đầu Trung Quốc',phase:'Kiểm điểm nâng và chằng giữ trước khi xuất'},
};
const vietnameseSteps = [
  ['Tàu đến cảng','Xác nhận ngày đến, thông báo và bên phối hợp giải phóng.'],
  ['Mở container và kiểm đếm','Chốt nơi mở, người kiểm và cách ghi thiếu hoặc hỏng.'],
  ['Xếp lên xe giao đoạn cuối','Gửi kích thước, trọng lượng và thiết bị xe cần có.'],
  ['Nhập kho','Xác nhận giờ dỡ, người ký nhận và bãi trả vỏ.'],
];
export function vietnameseGulfTrail(country:ThaiGulfCountry) {
  return [
    {name:'Trang chủ',path:vietnameseRoutes.home},
    {name:'Vận tải biển',path:vietnameseRoutes.sea},
    {name:vietnameseGulfCountries[country].name,path:'/vi/shipping-from-china-to-'+country+'/'},
  ];
}

export default function ThaiGulfCountryContent({ country, locale='th' }: {country:ThaiGulfCountry;locale?:'th'|'vi'}) {
  const vi = locale==='vi';
  const c = vi ? vietnameseGulfCountries[country] : gulfCountriesThai[country];
  const media = vi ? vietnameseExamples : examples;
  const quotePath = vi ? vietnameseRoutes.quote : thaiRoutes.quote;
  const story = country==='oman' || country==='qatar' ? country : null;
  const uae = country==='uae';
  const quoteAnchor = uae?'uae-quote':'gulf-quote';
  const chapters = [
    {id:uae?'delivery-scope':'gulf-section-0',label:vi?'Hàng hóa và phạm vi giao':'สินค้าและขอบเขตส่งมอบ'},
    {id:uae?'uae-routing':'gulf-section-2',label:vi?'Đường biển, hàng không và điểm nhận':'ทางเรือ ทางอากาศ และจุดรับ'},
    {id:uae?'arrival-handover':'gulf-section-3',label:vi?'Thủ tục và nhận hàng':'พิธีการและรับสินค้า'},
    {id:quoteAnchor,label:vi?'Báo giá':'ขอราคา'},
  ];
  const quote = (scope?:'terminal'|'door') => quoteLinkProps(quotePath+'?'+new URLSearchParams({
    leadGoal:'Freight Export',source:uae?'uae_country':'international_country',
    destinationText:scope==='terminal'?c.name+' · '+c.port:c.name,
    notes:scope==='door'?c.delivery:c.prep,
    ...(scope && {deliveryScope:scope,freightRoute:'1'}),
    ...(scope==='door' && {deliveryAssessment:'1'}),
  }));
  return <main id="main-content" lang={locale} className={`country-editorial freight-editorial gulf-page gulf-${country}`} data-country-cargo-planning={country}>
    <div className="gulf-wrap">
       {vi ? <nav className="gulf-breadcrumb" aria-label="Đường dẫn">
        {vietnameseGulfTrail(country).map(({name,path},i)=><Fragment key={path}>{i>0&&<span aria-hidden="true"> / </span>}
          {i===2 ? <span aria-current="page">{name}</span> : <a href={path}>{name}</a>}
        </Fragment>)}
      </nav> : <ThaiBreadcrumbs route={thaiGulfRoutes[country]} className="gulf-breadcrumb"/>}
      <header className="gulf-hero">
        <div className="gulf-hero-copy"><p className="gulf-eyebrow">{c.name} · {c.port}</p><h1>{c.title}</h1><p className="gulf-lede">{c.intro}</p>
          <div className="gulf-actions"><a className="gulf-cta" href={'#'+quoteAnchor}>{vi?'Yêu cầu báo giá ↓':'ขอราคาขนส่ง ↓'}</a><a className="gulf-secondary" href={'#'+chapters[0].id}>{vi?'Xem thông tin trước khi đặt ↓':'ดูรายละเอียดก่อนจอง ↓'}</a></div>
        </div>
        {story ? <figure className="gulf-hero-image"><img src={`/media/freight-20261014/${media[story].video}-poster.jpg`} alt={media[story].caption} width="540" height={story==='qatar'?'756':'984'} fetchPriority="high" /></figure>
          : <div className="candidate-hero-map"><CountryGatewayMap locale={locale} country={country} destination={c.name}/></div>}
      </header>
      <FreightChapters items={chapters} ariaLabel={vi?'Trong trang này':'หัวข้อในหน้านี้'} reading={vi?'Đang đọc · ':'กำลังอ่าน · '}/>
      <SensitiveAirFreightScenarios market={country} locale={locale} />
      <section id={chapters[0].id} className="gulf-section">
        <h2>{vi ? story==='qatar'?'Gom đơn từ nhiều xưởng':story==='oman'?'Kiểm kích thước kiện và thứ tự dỡ':'Chọn nhận cảng hoặc giao theo địa chỉ' : story==='qatar'?'รวมรายการสั่งซื้อหลายโรงงาน':story==='oman'?'ตรวจขนาดลังและลำดับลงสินค้าก่อนจอง':'เลือกว่าจะรับที่ท่าหรือส่งถึงที่'}</h2>
        <p>{c.prep}</p>
        {story==='qatar' && <><QatarCargoGallery locale={locale} group="production" /><QatarCargoGallery locale={locale} group="style" /></>}
        {story==='oman' && <OmanCargoGallery locale={locale} />}
        <div className="candidate-scenario-grid mt-6">
          <article data-quote-scenario="port"><h3>{vi?'Tự lấy tại cảng':'รับเองที่ท่า'}</h3><p>{c.port} · {vi?'Xác nhận bến và người lấy sau giải phóng':'ตรวจเทอร์มินัลและผู้รับหลังปล่อยสินค้า'}</p><a className="candidate-scenario-cta" {...quote('terminal')}>{vi?'Hỏi giá đến cảng ↗':'ขอราคาถึงท่าเรือ ↗'}</a></article>
          <article data-quote-scenario="door"><h3>{vi?'Giao theo địa chỉ':'ส่งถึงที่อยู่ผู้รับ'}</h3><p>{c.delivery}</p><a className="candidate-scenario-cta" {...quote('door')}>{vi?'Hỏi giá giao tận nơi ↗':'ขอราคาส่งถึงที่ ↗'}</a></article>
        </div>
      </section>
      {story && <section id="gulf-section-1" className="gulf-section gulf-media-section">
        <h2>{media[story].phase}</h2>
        <figure className={`gulf-video gulf-video-${story}`}>
          <video controls playsInline preload="none" poster={`/media/freight-20261014/${media[story].video}-poster.jpg`} width="540" height={story==='qatar'?'756':'984'} aria-label={media[story].caption}>
            <source src={`/media/freight-20261014/${media[story].video}.mp4`} type="video/mp4"/>
            <track kind="captions" src={`/media/${locale}/${media[story].video}.vtt`} srcLang={locale} label={vi?'Tiếng Việt':'ไทย'} default/>
          </video><figcaption>{media[story].caption}</figcaption>
        </figure>
      </section>}
      <section id={chapters[1].id} className="gulf-section"><h2>{vi?'So chuyến và điểm nhận ở':'เทียบเที่ยวและจุดส่งมอบที่'} {c.city}</h2>
        <div className="candidate-mode-grid">{c.modes.map(([title,detail])=><article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div>
        {story==='qatar' && <QatarCargoGallery locale={locale} group="packing" />}
        {story && <div className="mt-6"><CountryGatewayMap locale={locale} country={country} destination={c.name}/></div>}
      </section>
      {!vi && <ThaiMarketRatePreview country={country} name={c.name}/>}
      {story && <GulfCargoJourney locale={locale} country={story} data={{
        label:vi?'Từ xưởng đến người nhận':'ตั้งแต่โรงงานถึงผู้รับ',title:vi?'Thông tin cần kiểm tra trước mỗi lần bàn giao':'ตรวจข้อมูลก่อนส่งต่อแต่ละช่วง',intro:c.intro,
        steps:[
          {title:vi?'Chuẩn bị hàng tại xưởng':'โรงงานเตรียมสินค้า',detail:c.prep},
          {title:vi?'Nhập kho và kiểm đếm':'เข้าคลังและตรวจนับ',detail:vi?'Đối chiếu mã, kích thước và trọng lượng từng kiện đã nhận.':'เทียบป้ายกล่อง ขนาด และน้ำหนักตามหีบที่ได้รับ'},
          {title:vi?'Vận chuyển quốc tế':'ขนส่งระหว่างประเทศ',detail:c.modes[0][1]},
          {title:vi?'Thủ tục đầu đến':'พิธีการปลายทาง',detail:c.compliance},
          {title:vi?'Bàn giao và kiểm nhận':'ส่งมอบและตรวจรับ',detail:c.delivery},
        ],
        note:vi?'Dùng hồ sơ và địa chỉ thật để xác định trách nhiệm với hãng vận chuyển và đại lý.':'ใช้เอกสารและที่อยู่จริงเพื่อยืนยันผู้รับผิดชอบกับผู้ขนส่งและตัวแทน',cta:vi?'Gửi thông tin báo giá':'ส่งข้อมูลเพื่อขอราคา',
      }}/>}
      <section id={chapters[2].id} className="gulf-section"><h2>{vi?'Chứng từ trước khi gửi và nhận sau giải phóng':'เอกสารก่อนส่งและการรับหลังปล่อย'}</h2>
        <p>{c.compliance}</p><p>{c.delivery}</p>
        {sources[country] && <div className="gulf-actions">{sources[country].map(([label,href],i)=><a key={href} href={href}>{vi ? vietnameseSources[country]?.[i] ?? label : label} ↗</a>)}</div>}
        {uae && <><div id="destination-records" className="gulf-split">{[
          {src:'/media/freight-additions-20260918/uae',label:vi?'Ví dụ mở container và dỡ hàng tại UAE':'ตัวอย่างเปิดตู้และลงสินค้าในสหรัฐอาหรับเอมิเรตส์'},
          {src:'/media/freight-20260919/uae-kitchen-unloading',label:vi?'Dỡ và nhập kho thiết bị bếp':'ลงอุปกรณ์ครัวและรับเข้าคลัง'},
        ].map(({src,label})=><figure key={src}><video controls playsInline muted preload="none" poster={src+'.jpg'} src={src+'.mp4'} aria-label={label} /><figcaption>{label}</figcaption></figure>)}</div>
          <div className="freight-steps">{(vi ? vietnameseSteps : handoverSteps).map(([title,detail])=><article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div></>}
      </section>
      <DoorDeliveryLink locale={locale} context={country} destination={c.name}/>
      {story && <section id="gulf-section-4" className="gulf-section"><h2>{vi ? story==='oman'?'Chuẩn bị nơi nhận và thiết bị nâng':'So giá theo cùng phạm vi' : story==='oman'?'เตรียมไซต์รับของและอุปกรณ์ยก':'เทียบราคาภายใต้ขอบเขตเดียวกัน'}</h2><p>{c.delivery}</p></section>}
      <section className="gulf-section gulf-faq" id="gulf-section-5"><h2>{vi?'Câu hỏi trước khi đặt':'คำถามก่อนจองขนส่ง'}</h2><div>{c.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
      <section className="gulf-quote-intro" id={quoteAnchor}>
        <h2>{vi?'Hỏi giá theo hàng và địa chỉ':'ขอราคาตามข้อมูลสินค้าและที่อยู่'}</h2><p>{vi?'Gửi thành phố lấy tại Trung Quốc, kích thước, trọng lượng, ngày sẵn, nhà nhập khẩu, phương án lấy và điều kiện dỡ.':'แจ้งเมืองรับที่จีน ขนาดและน้ำหนักหีบ วันพร้อมส่ง ชื่อผู้นำเข้า แผนรับจากท่า และข้อกำหนดการลงสินค้า'}</p>
        <p data-freight-provider>{vi?'DDNZ điều phối ở Trung Quốc. Heaven Born vận chuyển theo phạm vi đã chốt.':'DDNZ ประสานต้นทางจีน · Heaven Born ดำเนินการขนส่งตามขอบเขตที่ตกลง'}</p>
        <a className="gulf-cta" {...quote()}>{vi?'Mở biểu mẫu báo giá ↗':'ไปแบบฟอร์มขอราคา ↗'}</a>
        <div className="gulf-actions">
          <a href={vi?vietnameseRoutes.consolidation:thaiRoutes['consolidation-export']}>{vi?'Gom hàng từ nhiều xưởng ↗':'รวมสินค้าจากหลายโรงงาน ↗'}</a>
          <a href={vi?vietnameseRoutes.lcl:thaiRoutes.lcl}>{vi?'Vận tải biển hàng lẻ ↗':'ขนส่งทางเรือไม่เต็มตู้ ↗'}</a>
          <a {...(vi?vietnameseHomeLink('/shipping-from-china-to-middle-east/'):{href:thaiRegionRoutes['middle-east']})}>{vi?'Xem tuyến Trung Đông ↗':'ดูเส้นทางตะวันออกกลาง ↗'}</a>
        </div>
      </section>
    </div>
    <FreightRelatedLinks country={country} locale={locale} />
  </main>;
}
