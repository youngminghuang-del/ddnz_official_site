import { ArrowDown, ArrowUpRight, Container, MapPin, TrainFront } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import Footer from '../../../components/Footer';
import SEO from '../../../components/SEO';
import SourcingHomepageNav from '../../../components/SourcingHomepageNav';
import { COMPANY } from '../../../config/companyIdentity';
import { navigateQuoteContext } from '../../../lib/quoteLinkPolicy.mjs';
import { siteLanguageNames } from '../../../lib/productLanguageRouting';
import { ThaiSiteFooter, ThaiSiteHeader } from '../../thai-preview/ThaiSiteChrome';
import { VietnameseSiteFooter, VietnameseSiteHeader } from '../../vietnamese-preview/VietnameseSitePage';
import CountryFreightFrame from './CountryFreightFrame';
import CountryFreightHero from './CountryFreightHero';
import { UsFreightPhoto, UsFreightPhotoCreditsLink } from './UsFreightPhotos';
import { UsWarehouseQuote } from './UsFreightSearchGuidance';
import { chicagoAlternates, chicagoCopy, chicagoLang, chicagoLocaleFor, chicagoLocales, chicagoLocalPath, siteOrigin } from './chicagoCopy';
import '../freight.css';
import '../gulf-stories.css';
import '../country-editorial.css';
import './candidate.css';
import './chicago-warehouse-preview.css';

const ramps = [
  { operator: 'BNSF', name: 'Logistics Park Chicago', location: 'Elwood, IL 60421', source: 'https://www.intermodal.bnsf.com/ship-with-bnsf/support-services/facility-listings.page' },
  { operator: 'Union Pacific', name: 'Global IV', location: 'Joliet, IL 60436', source: 'https://www.up.com/customers/premium/intmap/int-chi/joliet/' },
  { operator: 'CSX', name: 'Bedford Park', location: 'Bedford Park, IL 60638', source: 'https://www.csx.com/ship-with-us/intermodal/schedules-terminals/terminal-chicago-bedford-park-il' },
];
const rateSources = [
  'https://goodhopefreight.com/shipping-to-usa/ningbo-to-chicago-container-rates.html',
  'https://drayrates.gatewaylines.com/port/chicago',
];
const timingSources = [
  'https://www.hapag-lloyd.com/content/dam/website/downloads/pdf/Hapag-Lloyd_East-West_Service_Network_2026.pdf#page=54',
  'https://m.bnsf.com/ship-with-bnsf/intermodal/faq.page',
  '#chicago-appointment',
];
const feeSources = [
  'https://www.up.com/customers/premium/resource-center/storage_charts/',
  'https://www.bnsf.com/apps/dll/dllhelp.html',
  'https://www.fmc.gov/detention-and-demurrage/',
];
const photos = [
  { src: '/images/freight/united-states/los-angeles-terminal-handling.webp', width: 1120, height: 611 },
  { src: '/images/freight/chicago/corwith-rail-yard.webp', width: 800, height: 396 },
  { src: '/images/freight/route-photo-stories/door-liftgate-unloading-960.webp', width: 960, height: 576,
    srcSet: '/images/freight/route-photo-stories/door-liftgate-unloading-384.webp 384w, /images/freight/route-photo-stories/door-liftgate-unloading-960.webp 960w',
    sizes: '(max-width: 767px) calc(100vw - 40px), 380px' },
];
const navAnchors = ['#cost-transit', '#us-transit-time', '#chicago-ramps', '#chicago-appointment'];

export default function ChicagoWarehousePreview() {
  const { pathname } = useLocation();
  const locale = chicagoLocaleFor(pathname) ?? 'en';
  const lang = chicagoLang(locale);
  const c = chicagoCopy[locale];
  const path = chicagoLocalPath(locale);
  const url = siteOrigin + path;
  const local = (suffix: string) => chicagoLocalPath(locale, suffix);
  const parent = local('/shipping-from-china-to-united-states/');
  const sea = local('/services/sea-freight/');
  const quote = local('/get-a-quote/');
  const trail = [local('/'), sea, parent, path];
  const format = new Intl.NumberFormat(lang);
  const oceanValue = format.format(8500);
  const truckValue = format.format(500) + '–' + format.format(660);
  const railQuote = quote + '?' + new URLSearchParams({
    leadGoal: 'Freight Export', source: 'international_country', freightRoute: '1', deliveryScope: 'terminal',
    shipmentType: 'FCL', destinationText: c.quote.railDestination, notes: c.throughRail[1],
  });
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url, url, name: c.h1, description: c.description, inLanguage: lang,
        mainEntity: { '@id': url + '#service' }, breadcrumb: { '@id': url + '#breadcrumb' } },
      { '@type': 'Service', '@id': url + '#service', url, name: c.h1, serviceType: c.geo.scope,
        provider: { '@type': 'Organization', '@id': siteOrigin + '/#heaven-born',
          name: locale === 'zh' ? COMPANY.freightZh : COMPANY.freightEn },
        areaServed: [{ '@type': 'City', name: c.geo.city, containedInPlace: { '@type': 'Country', name: c.geo.us, identifier: 'US' } },
          { '@type': 'Place', name: c.geo.region }], mainEntityOfPage: { '@id': url } },
      { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
        itemListElement: trail.map((href, index) => ({ '@type': 'ListItem', position: index + 1, name: c.breadcrumbs[index], item: siteOrigin + href })) },
    ],
  };
  const languageLinks = <nav data-crawlable-languages="true" aria-label={c.languageLabel}
    className="flex flex-wrap justify-center gap-x-5 gap-y-3 px-6 py-5 text-sm">
    {chicagoLocales.map(item => <a key={item} href={chicagoLocalPath(item)} lang={chicagoLang(item)} hrefLang={chicagoLang(item)}
      data-native-navigation aria-current={item === locale ? 'page' : undefined} className="underline underline-offset-4">
      {item === 'th' ? 'ไทย' : item === 'vi' ? 'Tiếng Việt' : siteLanguageNames[item]}
    </a>)}
  </nav>;

  return <div className="ddnz-home chicago-warehouse" lang={lang} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <SEO title={c.title + ' | DDNZ'} description={c.description} keywords={c.geo.scope}
      canonicalPath={path} contentLanguage={locale} alternateUrls={chicagoAlternates} image={photos[1].src} />
    <script type="application/ld+json">{JSON.stringify(graph)}</script>
    {locale === 'th' ? <ThaiSiteHeader page={path} articleAlternates={chicagoAlternates} />
      : locale === 'vi' ? <VietnameseSiteHeader path={path} alternates={chicagoAlternates} />
      : <SourcingHomepageNav showFreightExecutor pageAlternates={chicagoAlternates} supportedLanguages={['en','zh','fr','es','ru','ar','pt','tr']} />}
    <CountryFreightFrame country="chicago" language={lang} rtl={locale === 'ar'}>
      <nav className="gulf-breadcrumb" aria-label={c.breadcrumbLabel}>
        {trail.slice(0, -1).map((href, index) => <span key={href} className="chicago-crumb">
          <a href={href} data-native-navigation>{c.breadcrumbs[index]}</a><span aria-hidden="true">/</span>
        </span>)}
        <span aria-current="page">{c.breadcrumbs[3]}</span>
      </nav>
      <CountryFreightHero clearWhatsApp map={
        <div className="chicago-hero-visual">
          <UsFreightPhoto locale={locale} kind="rail" />
          <div className="chicago-route-strip" aria-label={c.routeLabel}>
            {c.routeStrip.map((stop, index) => <span className="chicago-route-stop" key={stop}>
              {index > 0 && <ArrowUpRight size={15} aria-hidden="true" />}{stop}
            </span>)}
          </div>
        </div>
      }>
        <h1>{c.h1}</h1>
        <p className="gulf-lede">{c.intro}</p>
        <UsWarehouseQuote destinationText={c.quote.warehouseDestination} notes={c.intro + ' ' + c.fees[1][1]}
          quotePath={quote} formCopy={c.quote} navLabel={c.onPageLabel} rateLabel={c.quote.rates} transitLabel={c.quote.timing} />
      </CountryFreightHero>
      <nav className="gulf-chapters" aria-label={c.onPageLabel}>
        {c.nav.map((label, index) => <a key={label} href={navAnchors[index]}>{label}</a>)}
      </nav>
      <section id="us-transit-time" className="gulf-section candidate-market-guide" aria-labelledby="chicago-route-title">
        <h2 id="chicago-route-title">{c.routesTitle}</h2>
        <div className="candidate-mode-grid candidate-us-transit-grid chicago-route-options">
          <article>
            <TrainFront size={24} aria-hidden="true" /><h3>{c.throughRail[0]}</h3>
            <p>{c.throughRail[1]}</p>
            <form action={quote} method="get" onSubmit={event => {
              event.preventDefault();
              window.location.assign(navigateQuoteContext(railQuote));
            }}>
              <button type="submit" className="candidate-scenario-cta" data-chicago-rail-quote>{c.quote.rail} <ArrowUpRight size={16} aria-hidden="true" /></button>
            </form>
          </article>
          <article>
            <Container size={24} aria-hidden="true" /><h3>{c.transload[0]}</h3>
            <p>{c.transload[1]}</p>
            <a className="candidate-scenario-detail chicago-inline-link" href="#cost-transit">{c.nav[0]} <ArrowDown size={16} aria-hidden="true" /></a>
          </article>
        </div>
        <div className="chicago-timing">
          <h3>{c.timingTitle}</h3>
          <ol className="chicago-timing-grid">
            {c.timing.map((stage, index) => <li key={stage.title}>
              <img {...photos[index]} alt={stage.alt} loading="lazy" decoding="async" />
              <div className="chicago-timing-copy">
                <h4>{stage.title}</h4><strong>{stage.value}</strong>
                <p>{stage.text}</p>
                <a href={timingSources[index]}>{stage.link} {index === 2 ? '↓' : '↗'}</a>
              </div>
            </li>)}
          </ol>
        </div>
      </section>
      <section id="chicago-ramps" className="gulf-section candidate-market-guide" aria-labelledby="chicago-ramps-title">
        <h2 id="chicago-ramps-title">{c.rampsTitle}</h2>
        <p>{c.rampsIntro}</p>
        <div className="candidate-mode-grid chicago-ramp-grid">
          {ramps.map(ramp => <article key={ramp.name}>
            <span className="chicago-operator" dir="ltr">{ramp.operator}</span>
            <h3 dir="auto">{ramp.name}</h3>
            <p><MapPin size={16} aria-hidden="true" /><bdi>{ramp.location}</bdi></p>
            <a href={ramp.source}>{c.rampLink} ↗</a>
          </article>)}
        </div>
      </section>
      <section id="cost-transit" className="gulf-section candidate-market-guide" aria-labelledby="chicago-cost-title">
        <h2 id="chicago-cost-title">{c.costTitle}</h2>
        <p>{c.costIntro}</p>
        <div className="chicago-rate-grid">
          {c.rates.map((rate, index) => <article className="chicago-rate-card" key={rate.title}>
            <h3>{rate.title}</h3>
            <p className="chicago-rate-number"><bdi>USD {index === 0 ? oceanValue : truckValue}</bdi> <span>{rate.unit}</span></p>
            <p>{rate.text}</p>
            <a href={rateSources[index]}>{rate.link} ↗</a>
          </article>)}
        </div>
        <dl className="chicago-fee-list">{c.fees.map(([label, answer]) => <div key={label}><dt>{label}</dt><dd>{answer}</dd></div>)}</dl>
        <a className="gulf-cta" href="#us-warehouse-quote">{c.quote.byZip} <ArrowUpRight size={16} aria-hidden="true" /></a>
        <div className="candidate-related">
          {c.feeSources.map((title, index) => <a href={feeSources[index]} key={title}>{title} ↗</a>)}
        </div>
      </section>
      <section id="chicago-appointment" className="gulf-section candidate-market-guide" aria-labelledby="chicago-appointment-title">
        <h2 id="chicago-appointment-title">{c.checksTitle}</h2>
        <div className="candidate-mode-grid chicago-checklist">
          {c.checks.map(([heading, body], index) => <article key={heading}>
            <h3>{heading}</h3><p>{body}</p>
            {index === 0 && <a href="https://www.help.cbp.gov/s/article/Article-1868?language=en_US">{c.isfLink} ↗</a>}
          </article>)}
        </div>
      </section>
      <section className="gulf-section candidate-final">
        <h2>{c.finalTitle}</h2>
        <p>{c.finalIntro}</p>
        <a className="gulf-cta" href="#us-warehouse-quote">{c.quote.enterZip} <ArrowUpRight size={17} aria-hidden="true" /></a>
        <div className="candidate-related">
          <a href={parent} data-native-navigation>{c.related[0]} ↗</a>
          <a href={local('/services/lcl-shipping-from-china/')} data-native-navigation>{c.related[1]} ↗</a>
          <a href="https://commons.wikimedia.org/wiki/File:25-chicago-bnsf-corwith.jpg">{c.related[2]}</a>
          <UsFreightPhotoCreditsLink locale={locale} />
        </div>
      </section>
    </CountryFreightFrame>
    {locale === 'th' ? <ThaiSiteFooter page={path} articleAlternates={chicagoAlternates} />
      : locale === 'vi' ? <VietnameseSiteFooter path={path} alternates={chicagoAlternates} />
      : <Footer languageLinks={languageLinks} />}
  </div>;
}
