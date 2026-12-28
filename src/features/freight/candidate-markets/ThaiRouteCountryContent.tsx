import { DoorJump } from '../DoorQuote';
import { AustraliaQuotes, MelbourneArrival, AustraliaEnquiry } from './OceaniaFreight';
import MarketCalculatorLinks from '../../landed-cost/MarketCalculatorLinks';
import { Fragment } from 'react';
import CountryBuyerGuide, { countryBuyerGuide } from './CountryBuyerGuide';
import { vietnameseRouteCountries } from '../../vietnamese-preview/locales/route-countries';
import { vietnameseHomeLink } from '../../vietnamese-preview/homeLocale';
import { vietnameseRoutes } from '../../vietnamese-preview/routes.mjs';
import VietnameseFreightRates from '../../vietnamese-preview/VietnameseFreightRates';
import { vietnameseFreightTrail } from './LocalizedCountryFreightContent';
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
import { chicagoCopy, chicagoLocalPath } from './chicagoCopy';
import { UsFreightPhoto,UsFreightPhotoCreditsLink } from './UsFreightPhotos';
import { RoutePhotoStory } from './RoutePhotoStory';
import { candidateData, seaMarketBadges } from './model';
import { thaiRouteCountries, type RouteCountryCopy, type ThaiRouteCountry } from './thaiRouteCountries';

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

const viModes = [
  ['Hàng nguyên container (FCL)','So loại container, tải trọng và hạn hạ. Tách phí nhận và trả vỏ ở đầu đến.'],
  ['Hàng lẻ đường biển (LCL)','Gửi kích thước từng kiện, trọng lượng cả bì và giờ nhận. Xác nhận kho rút và phí xử lý.'],
  ['Hàng không cho lô gấp','Gửi kích thước, trọng lượng và ngày cần. Xác nhận trọng lượng tính cước và khả năng nhận theo chuyến.'],
];
const viDocuments = [
  ['Hóa đơn thương mại','Đối chiếu bên mua, bên bán, mô tả, số lượng, trị giá, tiền tệ và điều kiện giao.'],
  ['Phiếu đóng gói','Đối chiếu số kiện, nhãn, kích thước, trọng lượng tịnh và trọng lượng cả bì của lô.'],
  ['Vận đơn','Kiểm người nhận, bên được thông báo, cảng dỡ, số kiện, trọng lượng và cách giải phóng.'],
];

export default function ThaiRouteCountryContent({ country, locale = 'th' }: { country: ThaiRouteCountry; locale?: 'th' | 'vi' }) {
  const vi = locale === 'vi';
  const c: RouteCountryCopy = vi ? (vietnameseRouteCountries[country] ?? thaiRouteCountries[country]) : thaiRouteCountries[country];
  const internalLink = vi ? vietnameseHomeLink : thaiInternalLink;
  const trail = vi ? vietnameseFreightTrail(country,c.name) : [];
  const quotePath = vi ? vietnameseRoutes.quote : thaiRoutes.quote;
  const buyerGuide = countryBuyerGuide(country, locale);
  const european = Boolean(c.badges);
  const american = country==='united-states';
  const eastAfrica = isEastAfrica(country);
  const southAfrica = country==='south-africa';
  const badges = c.badges ?? seaMarketBadges[country as keyof typeof seaMarketBadges];
  const factory = c.factory;
  const coast = c.name+' · '+c.port;
  const quote = (scope: string, notes: string, destination = scope === 'door' || (country === 'australia' && !scope) ? c.name : coast) => quoteLinkProps(quotePath + '?' + new URLSearchParams({
    leadGoal: 'Freight Export', source: 'international_country',
    destinationText: destination,
    ...(scope && {freightRoute:'1',deliveryScope:scope}),
    ...(scope === 'door' && {deliveryAssessment:'1'}),
    notes,
  }));
  const examples = eastAfrica || southAfrica ? ['kenya','tanzania','south-africa','uganda','egypt'] as const : european ? ['france','netherlands','united-kingdom'] as const : country === 'canada' || country === 'australia'
    ? ['canada','australia','new-zealand'] as const : country === 'japan' || country === 'south-korea'
      ? ['japan','south-korea'] as const : ['vietnam','malaysia','singapore','indonesia','philippines'] as const;
  return <main id="main-content" className="country-editorial gulf-page candidate-freight" lang={locale} data-country-cargo-planning={country}>
    <div className="gulf-wrap">
      {vi ? <nav className="gulf-breadcrumb" aria-label="Đường dẫn">
        {trail.map(({name,path},i)=><Fragment key={path}>{i>0&&<span aria-hidden="true"> / </span>}
          {i+1===trail.length ? <span aria-current="page">{name}</span> : <a href={path}>{name}</a>}
        </Fragment>)}
      </nav> : <ThaiBreadcrumbs route={thaiRouteCountryRoutes[country]} className="gulf-breadcrumb" />}
      <header className="gulf-hero">
        <div className="gulf-hero-copy"><p className="gulf-eyebrow">{country === 'australia' ? 'FCL / LCL' : coast}</p><h1>{c.title}</h1>
          <p className="gulf-lede">{c.intro}</p><p className="candidate-hero-detail">{c.summary}</p>
          <div className="gulf-actions">{country === 'australia' && <DoorJump locale={locale}/>}<a className="gulf-cta" {...quote('',c.summary)}>{vi ? 'Yêu cầu báo giá ↗' : 'ขอราคาขนส่ง ↗'}</a><a className="gulf-secondary" href="#arrival">{vi ? 'Xem điểm nhận ↓' : 'ดูจุดรับสินค้า ↓'}</a></div>
          {american && <UsRouteNavigation locale={locale} />}
        </div>
        <div className="candidate-hero-map"><CountryGatewayMap country={country} locale={locale} destination={c.name}/></div>
      </header>
      <nav className="gulf-chapters" aria-label={vi ? 'Trong trang này' : 'หัวข้อในหน้านี้'}>
        <a href="#quotation">{vi ? 'Phạm vi báo giá' : 'แบบขอราคา'}</a><a href="#cost-transit">{vi ? 'Cước và thời gian' : 'ค่าขนส่งและระยะเวลา'}</a><a href="#routes">{vi ? 'Phương thức vận tải' : 'วิธีขนส่ง'}</a>
        {buyerGuide && <a href="#quote-planning">{buyerGuide.nav}</a>}
        {(eastAfrica || southAfrica) && <><a href="#air-freight">{vi ? 'Hàng không' : 'ทางอากาศ'}</a><a href="#local-trade">{vi ? 'Mua sỉ cho nhà phân phối' : 'จัดซื้อสำหรับตัวแทนจำหน่าย'}</a></>}
        <a href="#import-rules">{vi ? 'Thủ tục nhập khẩu' : 'พิธีการนำเข้า'}</a><a href="#preparation">{vi ? 'Chứng từ trước khi gửi' : 'เอกสารก่อนส่ง'}</a><a href="#arrival">{vi ? 'Nhận hàng tại điểm đến' : 'รับสินค้าปลายทาง'}</a>
      </nav>
      <MarketCalculatorLinks country={country} locale={locale} />
      {american && <UsRoutePlanner locale={locale} countryName={c.name} quoteFor={(destination,notes)=>quote('',notes,destination)} />}
      {country === 'australia' ? <AustraliaQuotes locale={locale}/> : <section id="quotation" className="gulf-section candidate-scenarios" aria-labelledby="quote-scenario-title">
        <h2 id="quote-scenario-title">{vi ? 'Chọn báo giá theo phạm vi giao nhận' : 'เลือกราคาให้ตรงขอบเขตการขนส่ง'}</h2>
        <div className="candidate-scenario-grid">
          <article data-quote-scenario="port"><Ship size={23} aria-hidden="true"/><h3>{vi ? 'Tự nhận tại cảng' : 'รับเองที่ท่าเรือ'}</h3>
            <p>{c.collection}</p><a className="candidate-scenario-detail" href="#cost-transit">{vi ? 'Xem cước và thời gian tàu' : 'ดูค่าขนส่งและเวลาเดินเรือ'}</a>
            <a className="candidate-scenario-cta" {...quote('terminal',c.collection)}>{vi ? 'Hỏi giá đến cảng ' : 'ขอราคาถึงท่าเรือ '}<ArrowRight size={16} aria-hidden="true"/></a>
          </article>
          <article data-quote-scenario="door"><Truck size={23} aria-hidden="true"/><h3>{vi ? 'Giao tới địa chỉ kho' : 'ส่งถึงคลังตามที่อยู่'}</h3><p>{c.delivery}</p>
            <details><summary>{vi ? 'Xem các khoản cần tách trong báo giá' : 'ดูรายการที่ควรให้แยกราคา'}</summary><p>{c.door}</p></details>
            <a className="candidate-scenario-cta" {...quote('door',c.door)}>{vi ? 'Hỏi giá đến kho ' : 'ขอราคาส่งถึงคลัง '}<ArrowRight size={16} aria-hidden="true"/></a>
          </article>
          <article data-quote-scenario="clearance"><ClipboardList size={23} aria-hidden="true"/><h3>{vi ? 'Kiểm thủ tục trước khi đặt' : 'ตรวจพิธีการก่อนจอง'}</h3>
            <p className="candidate-scenario-tag"><bdi>{badges[3]}</bdi></p>
            <details><summary>{vi ? 'Xem các bước nhà nhập khẩu cần xác nhận' : 'ดูขั้นตอนที่ผู้นำเข้าต้องยืนยัน'}</summary><ol>{c.checks.map(check=><li key={check}>{check}</li>)}</ol></details>
            <a className="candidate-scenario-cta" {...quote('',c.checks.join('\n'))}>{vi ? 'Gửi thông tin đánh giá ' : 'ส่งข้อมูลเพื่อประเมิน '}<ArrowRight size={16} aria-hidden="true"/></a>
          </article>
        </div>
      </section>}
      {buyerGuide && <CountryBuyerGuide country={country} locale={locale} prefix={vi ? '/vi' : '/th'} />}
      {eastAfrica ? <EastAfricaFreightReference country={country} locale={locale} /> : southAfrica
        ? <SouthAfricaFreightReference locale={locale} />
        : vi ? <VietnameseFreightRates market={{country,name:c.name,port:c.port}} /> : <ThaiMarketRatePreview country={country} name={c.name} overview={{country,port:c.port}} />}
      <section id="routes" className="gulf-section">
        <h2>{vi ? 'So sánh hàng nguyên container, hàng lẻ và hàng không' : 'เทียบขนส่งเต็มตู้ ไม่เต็มตู้ และทางอากาศ'}</h2>
        <div className="candidate-mode-grid">{(vi ? viModes : modes).map(([title,body],i)=><article key={title}><span className="candidate-number" aria-hidden="true">{i+1}</span>
          <h3>{i===2 ? title+' · '+candidateData[country].airport : title}</h3><p>{body}</p>
        </article>)}</div>
        <div className="candidate-route-note"><Ship size={25} aria-hidden="true"/><div><h3>{vi ? 'Kiểm lịch tàu và thời gian theo tuyến' : 'ตรวจเที่ยวเรือและระยะเวลาตามเส้นทาง'}</h3><p>{c.sailing}</p></div></div>
        {(country==='philippines' || country==='united-kingdom') && <RoutePhotoStory country={country} locale={locale}/>}
      </section>
      {eastAfrica && <><EastAfricaAirFreight country={country} locale={locale} /><EastAfricaTrade country={country} locale={locale} /></>}
      {southAfrica && <><SouthAfricaAirFreight locale={locale} /><SouthAfricaTrade locale={locale} /></>}
      <section id="import-rules" className="gulf-section candidate-market-guide">
        <h2>{vi ? 'Hồ sơ nhập khẩu và các mục đối chiếu' : 'เอกสารนำเข้าและรายการที่ต้องตรวจ'}</h2>
        <div className="candidate-policy-grid">{c.customs.map((check,i)=>{
          const Icon=[ClipboardList,ReceiptText,ShieldCheck][i];
          return <article key={badges[i]}><h3 className="candidate-policy-label"><Icon size={20} aria-hidden="true"/><bdi>{badges[i]}</bdi></h3><p>{check}</p></article>;
        })}</div>
        {country === 'australia' && <AustraliaEnquiry locale={locale} topic="customs"/>}
        {american && vi && <a href="https://www.help.cbp.gov/s/article/Article-1868?language=en_US" target="_blank" rel="noopener noreferrer">Hướng dẫn thời hạn khai ISF của CBP ↗</a>}
        {american && <UsFreightPhoto locale={locale} kind="customs" />}
      </section>
      <section id="preparation" className="gulf-section"><h2>{vi ? 'Đối chiếu chứng từ trước khi hạ hàng' : 'เทียบเอกสารก่อนนำสินค้าเข้าท่า'}</h2><p>{c.documents}</p>
        <div className="candidate-document-flow">{(vi ? viDocuments : documents).map(([title,body])=><article key={title}><FileText size={24} aria-hidden="true"/><h3>{title}</h3><p>{body}</p></article>)}</div>
        {european && <a className="candidate-document-link" {...internalLink('/shipping-from-china-to-europe/#europe-documents')}>{vi ? 'Xem mẫu chứng từ đường biển ↗' : 'ดูตัวอย่างเอกสารทางเรือและวิธีเทียบข้อมูล ↗'}</a>}
        {factory && <section id="factory-handoff" className="candidate-factory-handoff"><h3>{vi ? 'Kiểm hàng trước khi bàn giao cho hãng vận chuyển' : 'ตรวจสินค้าก่อนส่งมอบให้ผู้ขนส่ง'}</h3>
          <ol>{factory[2].map(([title,body])=><li key={title}><strong>{title}</strong><p>{body}</p></li>)}</ol>
          <a {...internalLink(factory[0])}>{factory[1]} ↗</a>
        </section>}
      </section>
      {country === 'australia' ? <MelbourneArrival locale={locale}/> : <section id="arrival" className="gulf-section"><h2>{c.arrival}</h2><div className="candidate-handover">
        <article><PackageCheck size={28} aria-hidden="true"/><h3>{vi ? 'Giải phóng và lấy khỏi cảng' : 'การปล่อยและรับออกจากท่า'}</h3><p>{c.collection}</p>{american && <UsFreightPhoto locale={locale} kind="terminal" />}</article>
        <article><Truck size={28} aria-hidden="true"/><h3>{vi ? 'Chuyển tiếp đến địa chỉ nhận' : 'ส่งต่อถึงที่อยู่ผู้รับ'}</h3><p>{c.delivery}</p>{american && <UsFreightPhoto locale={locale} kind="rail" />}</article>
      </div></section>}
      {c.question && <section className="gulf-section candidate-market-guide"><details className="candidate-scenario-details">
        <summary>{c.question[0]}</summary><p>{c.question[1]}</p>
      </details></section>}
      <SensitiveAirFreightScenarios market={country} locale={locale}/>
      <section className="gulf-section candidate-final"><h2>{vi ? 'Gửi thông tin để hỏi giá theo tuyến' : 'ส่งรายละเอียดเพื่อขอราคาตามเส้นทาง'}</h2>
        <p>{vi ? 'Gửi nơi lấy, loại hàng, số kiện, kích thước, trọng lượng cả bì, ngày sẵn và địa chỉ đến. Ghi rõ nhận tại cảng hay giao tiếp.' : 'แจ้งเมืองต้นทาง ประเภทสินค้า จำนวนกล่อง ขนาด น้ำหนักรวม วันพร้อมส่ง และที่อยู่ปลายทาง ให้ระบุว่าต้องการรับจากท่าเองหรือให้จัดส่งต่อ'}</p>
        <p data-freight-provider>{vi ? 'DDNZ điều phối nhận và chuẩn bị hàng tại Trung Quốc. Heaven Born đánh giá và vận chuyển theo phạm vi đã thống nhất.' : 'DDNZ ประสานการรับและเตรียมสินค้าฝั่งจีน ส่วน Heaven Born ประเมินและดำเนินการขนส่งตามขอบเขตที่ตกลง'}</p>
        <a className="gulf-cta" {...quote('',c.summary)}>{vi ? 'Yêu cầu báo giá ↗' : 'ขอราคาขนส่ง ↗'}</a>
        <div className="candidate-related">
          {european && <a {...internalLink('/shipping-from-china-to-europe/')}>{vi ? 'Xem tuyến vận tải đến châu Âu ↗' : 'ดูเส้นทางขนส่งในยุโรป ↗'}</a>}
          <a href={vi ? vietnameseRoutes.sea : thaiRoutes.sea}>{vi ? 'Vận tải biển nguyên container ↗' : 'ขนส่งทางเรือเต็มตู้ ↗'}</a><a href={vi ? vietnameseRoutes.lcl : thaiRoutes.lcl}>{vi ? 'Vận tải biển hàng lẻ ↗' : 'ขนส่งทางเรือไม่เต็มตู้ ↗'}</a>
          <a href={vi ? vietnameseRoutes.ddp : thaiRoutes.ddp}>{vi ? 'So phạm vi giao đến địa chỉ ↗' : 'เปรียบเทียบขอบเขตส่งถึงที่ ↗'}</a><a href={vi ? vietnameseRoutes.consolidation : thaiRoutes['consolidation-export']}>{vi ? 'Gom hàng trước khi xuất ↗' : 'รวมสินค้าก่อนส่งออก ↗'}</a>
          {examples.filter(slug=>slug!==country).map(slug=><a key={slug} {...internalLink(`/shipping-from-china-to-${slug}/`)}>{vi ? (vietnameseRouteCountries[slug as ThaiRouteCountry]?.name ?? ({'new-zealand':'New Zealand',egypt:'Ai Cập',uganda:'Uganda',vietnam:'Việt Nam',kenya:'Kenya',tanzania:'Tanzania','south-africa':'Nam Phi'} as Record<string,string>)[slug] ?? slug) : slug==='new-zealand'?'นิวซีแลนด์':slug==='egypt'?'อียิปต์':slug==='uganda'?'ยูกันดา':thaiRouteCountries[slug].name} ↗</a>)}
        </div>
        {american && <a href={chicagoLocalPath(locale)} data-chicago-parent-link data-native-navigation>{chicagoCopy[locale].h1} ↗</a>}
        {american && <UsFreightPhotoCreditsLink locale={locale} />}
      </section>
    </div>
  </main>;
}
