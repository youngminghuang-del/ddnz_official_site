import { ArrowRight, ArrowUpRight, Check, Clock3, MapPin, PackageCheck, Plane, Ship, Truck } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import Footer from '../../../components/Footer';
import SEO from '../../../components/SEO';
import SourcingHomepageNav from '../../../components/SourcingHomepageNav';
import { COMPANY } from '../../../config/companyIdentity';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';
import CountryFreightFrame from '../candidate-markets/CountryFreightFrame';
import CountryFreightHero from '../candidate-markets/CountryFreightHero';
import { UsWarehouseQuote } from '../candidate-markets/UsFreightSearchGuidance';
import { getUsLane, siteOrigin, usLaneAlternates, usLaneParent, usLanePaths } from './usLanes';
import { usLaneLocales, usLaneRoute, usLocalePath } from './routes.mjs';
import { chicagoLang, type ChicagoLocale } from '../candidate-markets/chicagoCopy';
import { siteLanguageNames } from '../../../lib/productLanguageRouting';
import { ThaiSiteFooter, ThaiSiteHeader } from '../../thai-preview/ThaiSiteChrome';
import { VietnameseSiteFooter, VietnameseSiteHeader } from '../../vietnamese-preview/VietnameseSitePage';
import '../freight.css';
import '../gulf-stories.css';
import '../country-editorial.css';
import '../candidate-markets/candidate.css';
import './us-lane.css';

export default function UsLanePage() {
  const { pathname } = useLocation();
  const match = usLaneRoute(pathname);
  if (!match) return null;
  const locale = match.locale as ChicagoLocale;
  const content = getUsLane(locale, match.path);
  if (!content) return null;
  const { lane, ui, cards } = content;
  const lang = chicagoLang(locale);
  const rtl = locale === 'ar';
  const local = (path: string) => usLocalePath(locale, path);
  const path = local(lane.path);
  const quotePath = local('/get-a-quote/');
  const url = siteOrigin + path;
  const air = lane.mode === 'air';
  const title = lane.title.endsWith('DDNZ') ? lane.title : lane.title + ' | DDNZ';
  const ModeIcon = air ? Plane : Ship;
  const source = air ? 'air_freight' : 'international_country';
  const servicePath = local(air ? '/services/air-freight/' : '/services/sea-freight/');
  const localizedReference = (ref: {label:string;href:string}) => {
    const { href, label } = ref;
    if (href.startsWith('/blog/')) return { href, label: ui.article };
    if (locale === 'en') return ref;
    if (href === '/services/lcl-shipping-from-china/') return { href: local(href), label: ui.lcl };
    if (href === '/services/air-freight/') return { href: local(href), label: ui.airService };
    if (href === '/shipping-from-china-to-chicago/') return { href: local(href), label: ui.chicago };
    if (usLanePaths.some(path => path === href)) return { href: local(href), label: getUsLane(locale, href)?.lane.name ?? label };
    return { href, label: ui.source };
  };
  const trail = [
    { name: ui.home, href: local('/') },
    { name: ui.parent, href: local(usLaneParent) },
    { name: lane.name, href: path },
  ];
  const seoLinks = usLaneAlternates(lane.path);
  const quote = quoteLinkProps(quotePath + '?' + new URLSearchParams({
    leadGoal: 'Freight Export', source, freightRoute: '1', deliveryScope: 'terminal', entryPage: path,
    destinationText: lane.pickupDestination, notes: lane.warehouseNotes,
  }));
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url, url, name: lane.h1, description: lane.description, inLanguage: lang,
        mainEntity: { '@id': url + '#service' }, breadcrumb: { '@id': url + '#breadcrumb' } },
      { '@type': 'Service', '@id': url + '#service', url, name: lane.h1, description: lane.description,
        serviceType: air ? ui.airService : ui.oceanService,
        provider: { '@type': 'Organization', '@id': siteOrigin + '/#heaven-born', name: locale === 'zh' ? COMPANY.freightZh : COMPANY.freightEn },
        areaServed: { '@type': 'Place', name: lane.area, containedInPlace: { '@type': 'Country', name: 'United States', identifier: 'US' } } },
      { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
        itemListElement: trail.map(({ href, name }, index) => ({ '@type': 'ListItem', position: index + 1, name, item: siteOrigin + href })) },
    ],
  };

  const languageLinks = <nav data-crawlable-languages="true" aria-label={ui.pageLanguage}
    className="flex flex-wrap justify-center gap-x-5 gap-y-3 px-6 py-5 text-sm">
    {usLaneLocales.map(item => <a key={item} href={usLocalePath(item, lane.path)} lang={chicagoLang(item)} hrefLang={chicagoLang(item)}
      data-native-navigation aria-current={item === locale ? 'page' : undefined} className="underline underline-offset-4">
      {item === 'th' ? 'ไทย' : item === 'vi' ? 'Tiếng Việt' : siteLanguageNames[item]}
    </a>)}
  </nav>;
  return <div className="ddnz-home us-lane-page" lang={lang} dir={rtl ? 'rtl' : 'ltr'} data-us-lane>
    <SEO title={title} description={lane.description} canonicalPath={path} contentLanguage={locale}
      alternateUrls={seoLinks} image={lane.photo.src} />
    <script type="application/ld+json">{JSON.stringify(graph)}</script>
    {locale === 'th' ? <ThaiSiteHeader page={path} articleAlternates={seoLinks} />
      : locale === 'vi' ? <VietnameseSiteHeader path={path} alternates={seoLinks} />
      : <SourcingHomepageNav showFreightExecutor pageAlternates={seoLinks} supportedLanguages={['en','zh','fr','es','ru','ar','pt','tr']} />}
    <CountryFreightFrame country="united-states" language={lang} rtl={rtl}>
      <nav className="gulf-breadcrumb us-lane-breadcrumb" aria-label={ui.breadcrumb}>
        {trail.slice(0, -1).map(({ href, name }) => <span key={href}>
          <a href={href} data-native-navigation>{name}</a><span aria-hidden="true"> / </span>
        </span>)}
        <span aria-current="page">{lane.name}</span>
      </nav>
      <CountryFreightHero clearWhatsApp map={
        <div className="us-lane-visual">
          <figure>
            <img src={lane.photo.src} width={lane.photo.width} height={lane.photo.height} alt={lane.photo.alt}
              fetchPriority="high" decoding="async" />
            <figcaption>{lane.photo.caption}{lane.photo.credit && <>
              {' '}<a href={lane.photo.credit.href}>{lane.photo.credit.label}</a>
              {' · '}<a href={lane.photo.credit.licenseHref}>{lane.photo.credit.license}</a>
            </>}</figcaption>
          </figure>
          <ol className="us-lane-route" aria-label={ui.route}>
            {lane.route.map((stop, index) => <li key={stop}>{index > 0 && <ArrowRight size={15} aria-hidden="true" />}{stop}</li>)}
          </ol>
        </div>
      }>
        <p className="gulf-eyebrow"><ModeIcon size={17} aria-hidden="true" /> {air ? ui.air : ui.ocean}</p>
        <h1>{lane.h1}</h1>
        <p className="gulf-lede">{lane.intro}</p>
        <UsWarehouseQuote destinationText={lane.destination} notes={lane.warehouseNotes} source={source}
          quotePath={quotePath} navLabel={ui.onPage} rateLabel={ui.cost} transitLabel={ui.timing}
          secondaryAction={<a className="us-lane-pickup" data-us-lane-pickup {...quote}>{lane.pickupLabel} <ArrowUpRight size={17} aria-hidden="true" /></a>}
          formCopy={{ zip: ui.zip, placeholder: lane.zipExample, warehouse: ui.warehouse, help: ui.help }} />
      </CountryFreightHero>
      <nav className="gulf-chapters" aria-label={ui.onPage}>
        <a href="#pickup">{ui.pickupTitle}</a><a href="#cost-transit">{ui.cost}</a>
        <a href="#us-transit-time">{ui.timing}</a><a href="#quote-checklist">{ui.ready}</a>
      </nav>
      <section id="pickup" className="gulf-section us-lane-section" aria-labelledby="lane-pickup-heading">
        <h2 id="lane-pickup-heading">{lane.pickupTitle}</h2>
        <div className="us-lane-grid us-lane-grid--two">
          {lane.pickup.map(({ title: choice, body, source: ref }, index) => {
            const Icon = index === 0 ? MapPin : PackageCheck;
            const photo = cards[index];
            return <article key={choice}>
              <img className="us-lane-card-photo" src={photo.src} alt={photo.alt} width={384} height={216} loading="lazy" decoding="async" />
              <Icon size={22} aria-hidden="true" /><h3>{choice}</h3><p>{body}</p>
              {ref && <a href={localizedReference(ref).href}>{localizedReference(ref).label} <ArrowUpRight size={14} aria-hidden="true" /></a>}
            </article>;
          })}
        </div>
      </section>
      <section id="cost-transit" className="gulf-section us-lane-section" aria-labelledby="lane-cost-heading">
        <h2 id="lane-cost-heading">{lane.costTitle}</h2>
        {lane.costIntro && <p>{lane.costIntro}</p>}
        <dl className="us-lane-costs">
          {lane.costs.map(({ title: cost, body, source: ref }) => <div key={cost}>
            <dt>{cost}</dt><dd>{body}{ref && <> <a href={localizedReference(ref).href}>{localizedReference(ref).label} <ArrowUpRight size={14} aria-hidden="true" /></a></>}</dd>
          </div>)}
        </dl>
      </section>
      <section id="us-transit-time" className="gulf-section us-lane-section" aria-labelledby="lane-timing-heading">
        <h2 id="lane-timing-heading">{lane.timingTitle}</h2>
        <div className="us-lane-grid">
          {lane.timing.map(({ title: stage, body, source: ref }, index) => {
            const Icon = [ModeIcon, Clock3, Truck][index];
            return <article key={stage}><Icon size={22} aria-hidden="true" /><h3>{stage}</h3><p>{body}</p>
              {ref && <a href={localizedReference(ref).href}>{localizedReference(ref).label} <ArrowUpRight size={14} aria-hidden="true" /></a>}
            </article>;
          })}
        </div>
      </section>
      <section id="quote-checklist" className="gulf-section us-lane-section us-lane-checklist" aria-labelledby="lane-check-heading">
        <div>
          <h2 id="lane-check-heading">{lane.readyTitle}</h2>
          <a href="#us-warehouse-quote" className="gulf-cta">{ui.enterZip} <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <ul>{lane.ready.map(detail => <li key={detail}><Check size={20} aria-hidden="true" />{detail}</li>)}</ul>
      </section>
      <nav className="candidate-related us-lane-related" aria-label={ui.related}>
        <a href={local(usLaneParent)} data-native-navigation>{ui.parent} <ArrowUpRight size={15} aria-hidden="true" /></a>
        {!air && <a href={servicePath} data-native-navigation>{ui.oceanService} <ArrowUpRight size={15} aria-hidden="true" /></a>}
        {lane.related.map(ref => {
          const { label, href } = localizedReference(ref);
          return <a key={href} href={href} data-native-navigation>{label} <ArrowUpRight size={15} aria-hidden="true" /></a>;
        })}
        {locale === 'en' && !air && lane.name === 'Los Angeles and Long Beach' &&
          <a href="/media-credits/us-freight/">Photo credits <ArrowUpRight size={15} aria-hidden="true" /></a>}
      </nav>
    </CountryFreightFrame>
    {locale === 'th' ? <ThaiSiteFooter page={path} articleAlternates={seoLinks} />
      : locale === 'vi' ? <VietnameseSiteFooter path={path} alternates={seoLinks} />
      : <Footer languageLinks={languageLinks} />}
  </div>;
}
