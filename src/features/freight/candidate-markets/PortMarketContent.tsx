import { TurkeyComparison, turkeyPlanning } from './FreightCaseLinks';
import MarketCalculatorLinks from '../../landed-cost/MarketCalculatorLinks';
import CountryBuyerGuide, { countryBuyerGuide } from './CountryBuyerGuide';
import {useState} from 'react';
import {ClipboardList, Clock3, ReceiptText, ShieldCheck, Ship} from 'lucide-react';
import {CountryGatewayMap} from '../../../components/FreightRouteMap';
import {quoteLinkProps} from '../../../lib/quoteLinkPolicy.mjs';
import {candidatePrefix, candidateTrail, sharedCopy, candidateLanguage, type CandidateLocale} from './model';
import {portMarketCopy, portMarketLabels, portMarkets, type PortMarketCountry} from './portMarkets';
import { ThaiBreadcrumbs } from '../../thai-preview/pageIdentity';
import { thaiInternalLink, thaiPortMarketRoutes, thaiRoutes } from '../../thai-preview/routes.mjs';
import { portMarketThaiCopy } from './portMarketThaiCopy';
import { vietnamesePortMarkets } from '../../vietnamese-preview/portMarkets';
import { vietnameseHomeLink } from '../../vietnamese-preview/homeLocale';
import { vietnameseRoutes } from '../../vietnamese-preview/routes.mjs';
import { vietnameseFreightTrail } from './LocalizedCountryFreightContent';
import guide from './marketGuideCopy.json';
import scenarios from './quoteScenarioCopy.json';

const thaiLabels = {
  onPage: 'หัวข้อในหน้านี้',
  documents: 'เตรียมสินค้าที่โรงงาน',
  arrivalLink: 'รับสินค้าปลายทาง',
  providerBody: 'DDNZ ประสานงานต้นทางในจีน ทีม Heaven Born ประเมินและให้บริการขนส่งตามขอบเขตที่ตกลง',
  ask: 'ขอใบเสนอราคา',
};
const thaiScenario = {
  title: 'ดูค่าขนส่งและเวลาเดินเรือ',
  port: 'รับสินค้าเองที่ท่าเรือ',
  portQuote: 'ขอราคาถึงท่าเรือ',
  door: 'ส่งต่อถึงที่อยู่ผู้รับ',
  doorQuote: 'ขอราคาส่งถึงคลัง',
};
const thaiGuide = {
  costNav: 'ค่าขนส่งและเวลาเดินเรือ',
  rulesNav: 'เอกสารนำเข้า',
  rulesTitle: 'ตรวจเอกสารและขั้นตอนนำเข้า',
  days: 'วัน',
};

const viLabels = {
  rates: 'Cước và thời gian tham khảo · Quý IV năm 2026', transit: 'Thời gian tàu tham khảo', rate: 'Trung vị thị trường 40HQ', shanghai: 'Thượng Hải', china: 'Trung Quốc',
  scope: 'Cước biển tham khảo từ các cảng Trung Quốc. Phí bến, thủ tục hải quan, thuế và giao kho tính riêng. Xác nhận chuyến và điểm chuyển tải trước khi đặt chỗ.',
};
const viCommon = {
  breadcrumb: 'Đường dẫn', onPage: 'Trong trang này', documents: 'Chuẩn bị hàng tại xưởng', arrivalLink: 'Nhận hàng tại điểm đến',
  providerBody: 'DDNZ điều phối đầu Trung Quốc. Heaven Born đánh giá và vận chuyển theo phạm vi đã thống nhất.', ask: 'Yêu cầu báo giá',
};
const viScenario = {title: 'Xem cước và thời gian tàu',port: 'Tự lấy hàng tại cảng',portQuote: 'Hỏi giá đến cảng',door: 'Chuyển tiếp đến địa chỉ nhận',doorQuote: 'Hỏi giá giao kho'};
const viGuide = {costNav: 'Cước và thời gian tàu',rulesNav: 'Hồ sơ nhập khẩu',rulesTitle: 'Kiểm tra hồ sơ và thủ tục nhập khẩu',days: 'ngày'};

const customsIcons = [ClipboardList, ReceiptText, ShieldCheck];

export function PortMarketContent({country, locale}: {country: PortMarketCountry; locale: CandidateLocale | 'th' | 'vi'}) {
  const thai = locale === 'th';
  const vi = locale === 'vi';
  const c = vi ? vietnamesePortMarkets[country] : thai ? portMarketThaiCopy[country] : portMarketCopy[country][locale];
  const labels = vi ? viLabels : portMarketLabels[locale];
  const market = portMarkets[country];
  const common = vi ? viCommon : thai ? thaiLabels : sharedCopy[locale];
  const scenario = vi ? viScenario : thai ? thaiScenario : scenarios[locale];
  const pageGuide = vi ? viGuide : thai ? thaiGuide : guide[locale];
  const prefix = vi ? '/vi' : thai ? '/th' : candidatePrefix(locale);
  const countryLanguage = vi || thai ? locale : candidateLanguage(locale);
  const currency = new Intl.NumberFormat(countryLanguage);
  const breadcrumb = vi ? vietnameseFreightTrail(country,c.name) : thai ? [] : candidateTrail(country, locale);
  const breadcrumbLabel = vi ? viCommon.breadcrumb : thai ? undefined : sharedCopy[locale].breadcrumb;
  const connection = 'connection' in c ? c.connection : null;
  const factory = vi ? vietnameseHomeLink(market.factoryPath) : thai ? thaiInternalLink(market.factoryPath) : { href: prefix + market.factoryPath };
  const trPlan = turkeyPlanning(country, locale);
  const buyerGuide = countryBuyerGuide(country, locale);
  const chapters = [['cost-transit',pageGuide.costNav], ['import-rules',pageGuide.rulesNav], ['factory-handoff',common.documents], ['arrival',common.arrivalLink]];
  const [active, setActive] = useState('cost-transit');
  const quote = (destinationText: string, notes: string, door = false) => {
    const params = new URLSearchParams({leadGoal: 'Freight Export', source: 'international_country', destinationText, notes});
    if (thai || vi) params.set('deliveryScope', door ? 'warehouse' : 'terminal');
    if (door && 'doorAssessment' in market) params.set('deliveryAssessment', '1');
    return quoteLinkProps(`${prefix}/get-a-quote/?${params}`);
  };

  return <main id="main-content" className="country-editorial gulf-page candidate-freight" lang={countryLanguage} dir={locale === 'ar' ? 'rtl' : 'ltr'} data-country-cargo-planning={country}>
    <div className="gulf-wrap">
      {thai ? <ThaiBreadcrumbs route={thaiPortMarketRoutes[country]} className="gulf-breadcrumb" /> : <nav className="gulf-breadcrumb" aria-label={breadcrumbLabel} data-freight-breadcrumb>
        {breadcrumb.map((item, i) => i === breadcrumb.length - 1
          ? <span key={item.path} aria-current="page">{item.name}</span>
          : <span key={item.path}><a href={item.path}>{item.name}</a><span aria-hidden="true"> / </span></span>)}
      </nav>}
      <header className="gulf-hero">
        <div className="gulf-hero-copy" data-whatsapp-clear>
          <h1>{c.title}</h1>
          <p className="gulf-lede">{c.intro}</p>
          <div className="gulf-actions"><a className="gulf-cta" href="#cost-transit">{scenario.title} ↓</a></div>
        </div>
        <div className="candidate-hero-map" data-whatsapp-clear><CountryGatewayMap country={country} locale={locale} destination={c.name}/></div>
      </header>
      <nav className={vi ? 'gulf-chapters vi-numbered-chapters' : 'gulf-chapters'} aria-label={common.onPage}>
        {trPlan && <a href="#turkey-comparison">{trPlan.nav}</a>}
        {buyerGuide && <a href="#quote-planning">{buyerGuide.nav}</a>}
        {chapters.map(([id, title], index) => <a key={id} href={'#' + id} aria-current={vi && active === id ? 'location' : undefined} onClick={vi ? () => setActive(id) : undefined}>
          {vi && <span aria-hidden="true">0{index + 1} · </span>}{title}</a>)}
      </nav>
      <MarketCalculatorLinks country={country} locale={locale} />
      {buyerGuide && <CountryBuyerGuide country={country} locale={locale} prefix={prefix}/>}
      <section className="gulf-section candidate-market-guide" id="cost-transit" aria-labelledby="cost-transit-title">
        <h2 id="cost-transit-title">{labels.rates}</h2>
        <div className="candidate-port-cards">
          {market.ports.map((port, i) => {
            const name = c.ports[i];
            const destination = `${c.name} · ${name}`;
            const routeNote = `${name} (${port.code})`;
            return <article key={port.code} data-port-rate={port.code}>
              <p className="candidate-policy-label"><bdi>{port.code}</bdi></p>
              <h3>{name}</h3>
              <dl>
                <div><dt><Clock3 size={18} aria-hidden="true"/>{trPlan && locale==='tr' ? 'Tahmini deniz transit süresi' : labels.transit}</dt>
                  <dd><strong><bdi>{port.days}</bdi> {pageGuide.days}</strong>
                    <span><bdi>{port.shanghai ? labels.shanghai : labels.china}</bdi> · <bdi>{name}</bdi></span>
                    <a href={port.transitUrl}><bdi>{port.transitSource}</bdi> ↗</a></dd></div>
                <div><dt><Ship size={18} aria-hidden="true"/>{trPlan?.rate ?? labels.rate}</dt>
                  <dd><strong><bdi>USD {currency.format(port.rate)}</bdi></strong><a href={port.rateUrl}>JHZ ↗</a></dd></div>
              </dl>
              <div className="candidate-port-actions">
                <a className="candidate-scenario-cta" data-port-quote={port.code} {...quote(destination, `${scenario.port} · ${routeNote}`)}>{scenario.portQuote} ↗</a>
                <a className="candidate-scenario-cta" data-door-quote={port.code} {...quote(`${c.name} · ${c.inland}`, `${scenario.door} · ${routeNote}\n${c.delivery}`, true)}>{scenario.doorQuote} ↗</a>
              </div>
            </article>;
          })}
        </div>
        <p className="candidate-market-sample">{trPlan?.scope ?? labels.scope}{'transitBasis' in c && ` ${c.transitBasis}`}</p>
      </section>
      {trPlan && <TurkeyComparison copy={trPlan} prefix={prefix}/>}
      <section className="gulf-section candidate-market-guide" id="import-rules" aria-labelledby="import-rules-title">
        <h2 id="import-rules-title">{pageGuide.rulesTitle}</h2>
        <div className="candidate-policy-grid">{market.customsBadges.map((badge, i) => {
          const Icon = customsIcons[i];
          return <article key={badge}>
            <h3 className="candidate-policy-label"><Icon size={20} aria-hidden="true"/><bdi>{badge}</bdi></h3>
            <p>{c.customs[i]}</p>
          </article>;
        })}</div>
        <div className="candidate-port-actions">{market.authorities.map(({name, url}) => <a href={url} key={url}><bdi>{name}</bdi> ↗</a>)}</div>
      </section>
      <section className="gulf-section candidate-factory-panel" id="factory-handoff" aria-labelledby="factory-handoff-title">
        <div>
          <h2 id="factory-handoff-title">{c.factoryTitle}</h2>
          {c.factory.map(text => <p key={text}>{text}</p>)}
          <a className="candidate-scenario-cta" {...factory}>{c.factoryLink}{'hrefLang' in factory && factory.hrefLang === 'en' ? (vi ? ' (tiếng Anh)' : thai ? ' (ภาษาอังกฤษ)' : '') : ''} ↗</a>
        </div>
        <figure>
          <img {...market.photo} loading="lazy" decoding="async" alt={c.photo}/>
          <figcaption>{c.photo}</figcaption>
        </figure>
      </section>
      <section className="gulf-section candidate-final" id="arrival" aria-labelledby="arrival-title">
        <h2 id="arrival-title">{common.arrivalLink}</h2>
        <p>{c.delivery}</p>
        {connection && <p>{connection} <a href="https://www.cma-cgm.com/ebusiness/schedules/line-services/flyer/MPS?route=1"><bdi>CMA CGM · MPS</bdi> ↗</a></p>}
        <details className="candidate-scenario-details"><summary>{c.faq[0]}</summary><p>{c.faq[1]}</p></details>
        <p data-freight-provider>{common.providerBody}</p>
        <a className="gulf-cta" {...quote(c.name, c.intro)}>{common.ask} ↗</a>
        {thai && <div className="candidate-related">
          <a href={thaiRoutes.sea}>ขนส่งทางเรือแบบเต็มตู้ (FCL) ↗</a>
          <a href={thaiRoutes.lcl}>ขนส่งทางเรือแบบไม่เต็มตู้ (LCL) ↗</a>
        </div>}
        {vi && <div className="candidate-related">
          <a href={vietnameseRoutes.sea}>Vận tải biển nguyên container (FCL) ↗</a>
          <a href={vietnameseRoutes.lcl}>Vận tải biển hàng lẻ (LCL) ↗</a>
        </div>}
      </section>
    </div>
  </main>;
}
