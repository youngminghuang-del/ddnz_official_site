import {ClipboardList, Clock3, ReceiptText, ShieldCheck, Ship} from 'lucide-react';
import {CountryGatewayMap} from '../../../components/FreightRouteMap';
import {quoteLinkProps} from '../../../lib/quoteLinkPolicy.mjs';
import {candidatePrefix, candidateTrail, sharedCopy, candidateLanguage, type CandidateLocale} from './model';
import {portMarketCopy, portMarketLabels, portMarkets, type PortMarketCountry} from './portMarkets';
import { ThaiBreadcrumbs } from '../../thai-preview/pageIdentity';
import { thaiInternalLink, thaiPortMarketRoutes, thaiRoutes } from '../../thai-preview/routes.mjs';
import { portMarketThaiCopy } from './portMarketThaiCopy';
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

const customsIcons = [ClipboardList, ReceiptText, ShieldCheck];

export function PortMarketContent({country, locale}: {country: PortMarketCountry; locale: CandidateLocale | 'th'}) {
  const thai = locale === 'th';
  const c = thai ? portMarketThaiCopy[country] : portMarketCopy[country][locale];
  const labels = portMarketLabels[locale];
  const market = portMarkets[country];
  const common = thai ? thaiLabels : sharedCopy[locale];
  const scenario = thai ? thaiScenario : scenarios[locale];
  const pageGuide = thai ? thaiGuide : guide[locale];
  const prefix = thai ? '/th' : candidatePrefix(locale);
  const countryLanguage = thai ? 'th' : candidateLanguage(locale);
  const currency = new Intl.NumberFormat(countryLanguage);
  const breadcrumb = thai ? [] : candidateTrail(country, locale);
  const connection = 'connection' in c ? c.connection : null;
  const factory = thai ? thaiInternalLink(market.factoryPath) : { href: prefix + market.factoryPath };
  const quote = (destinationText: string, notes: string, door = false) => {
    const params = new URLSearchParams({leadGoal: 'Freight Export', source: 'international_country', destinationText, notes});
    if (thai) params.set('deliveryScope', door ? 'warehouse' : 'terminal');
    if (door && 'doorAssessment' in market) params.set('deliveryAssessment', '1');
    return quoteLinkProps(`${prefix}/get-a-quote/?${params}`);
  };

  return <main id="main-content" className="country-editorial gulf-page candidate-freight" lang={countryLanguage} dir={locale === 'ar' ? 'rtl' : 'ltr'} data-country-cargo-planning={country}>
    <div className="gulf-wrap">
      {thai ? <ThaiBreadcrumbs route={thaiPortMarketRoutes[country]} className="gulf-breadcrumb" /> : <nav className="gulf-breadcrumb" aria-label={sharedCopy[locale].breadcrumb} data-freight-breadcrumb>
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
      <nav className="gulf-chapters" aria-label={common.onPage}>
        <a href="#cost-transit">{pageGuide.costNav}</a>
        <a href="#import-rules">{pageGuide.rulesNav}</a>
        <a href="#factory-handoff">{common.documents}</a>
        <a href="#arrival">{common.arrivalLink}</a>
      </nav>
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
                <div><dt><Clock3 size={18} aria-hidden="true"/>{labels.transit}</dt>
                  <dd><strong><bdi>{port.days}</bdi> {pageGuide.days}</strong>
                    <span><bdi>{port.shanghai ? labels.shanghai : labels.china}</bdi> · <bdi>{name}</bdi></span>
                    <a href={port.transitUrl}><bdi>{port.transitSource}</bdi> ↗</a></dd></div>
                <div><dt><Ship size={18} aria-hidden="true"/>{labels.rate}</dt>
                  <dd><strong><bdi>USD {currency.format(port.rate)}</bdi></strong><a href={port.rateUrl}>JHZ ↗</a></dd></div>
              </dl>
              <div className="candidate-port-actions">
                <a className="candidate-scenario-cta" data-port-quote={port.code} {...quote(destination, `${scenario.port} · ${routeNote}`)}>{scenario.portQuote} ↗</a>
                <a className="candidate-scenario-cta" data-door-quote={port.code} {...quote(`${c.name} · ${c.inland}`, `${scenario.door} · ${routeNote}\n${c.delivery}`, true)}>{scenario.doorQuote} ↗</a>
              </div>
            </article>;
          })}
        </div>
        <p className="candidate-market-sample">{labels.scope}{'transitBasis' in c && ` ${c.transitBasis}`}</p>
      </section>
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
          <a className="candidate-scenario-cta" {...factory}>{c.factoryLink}{thai && 'hrefLang' in factory && factory.hrefLang === 'en' ? ' (ภาษาอังกฤษ)' : ''} ↗</a>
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
      </section>
    </div>
  </main>;
}
