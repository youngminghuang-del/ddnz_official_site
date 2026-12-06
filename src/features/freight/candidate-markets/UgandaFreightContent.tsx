import { Fragment } from 'react';
import { ArrowDown, ArrowUpRight, ClipboardList, Plane, Ship, Truck } from 'lucide-react';
import { CountryGatewayMap } from '../../../components/FreightRouteMap';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';
import { candidatePrefix, candidateTrail } from './model';
import { ThaiBreadcrumbs } from '../../thai-preview/pageIdentity';
import { thaiRoutes } from '../../thai-preview/routes.mjs';
import { ugandaCopy } from './ugandaCopy';

const chapters = ['quotation', 'cost-transit', 'preparation', 'uganda-photos'] as const;
const routes = [
  ['depot', 'international_country', Ship],
  ['warehouse', 'international_country', Truck],
  ['airport', 'air_freight', Plane],
] as const;

const photos = [
  '/images/operations/warehouse-barcode-scan-candid-v1.webp',
  '/images/operations/container-loading-forklift-wide-v1.webp',
  '/images/freight/uganda/container-unloading.webp',
] as const;
const sources = [
  'https://www.ttcanc.org/corridor-infrastructure/road-network/',
  'https://ura.go.ug/storage/2026/11/Groupage-Cargo-booklet.pdf',
  'https://caa.go.ug/entebbe-international-airport/',
] as const;

export default function UgandaFreightContent({ locale }: { locale: keyof typeof ugandaCopy }) {
  const copy = ugandaCopy[locale];
  const thai = locale === 'th';
  const prefix = thai ? '/th' : candidatePrefix(locale);
  const lang = locale === 'zh' ? 'zh-CN' : locale;
  const breadcrumb = thai ? [] : candidateTrail('uganda', locale);

  return (
    <main id="main-content" className="country-editorial gulf-page candidate-freight" lang={lang} data-country-cargo-planning="uganda">
      <div className="gulf-wrap">
        {thai ? <ThaiBreadcrumbs route={thaiRoutes.uganda} className="gulf-breadcrumb" /> : <nav className="gulf-breadcrumb" aria-label={copy.breadcrumb} data-freight-breadcrumb>
          {breadcrumb.map((item, index) => (
            <Fragment key={item.path}>
              {index > 0 && <span aria-hidden="true"> / </span>}
              {index === breadcrumb.length - 1 ? <span aria-current="page">{item.name}</span> : <a href={item.path}>{item.name}</a>}
            </Fragment>
          ))}
        </nav>}
        <header className="gulf-hero">
          <div className="gulf-hero-copy">
            <p className="gulf-eyebrow">{copy.kicker}</p>
            <h1>{copy.title}</h1>
            <p className="gulf-lede">{copy.intro}</p>
            <div className="gulf-actions">
              <a className="gulf-cta" href="#quotation">{copy.ask} <ArrowDown size={17} aria-hidden="true"/></a>
            </div>
          </div>
          <div className="candidate-hero-map"><CountryGatewayMap country="uganda" locale={locale} destination={copy.name}/></div>
        </header>
        <nav className="gulf-chapters" aria-label={copy.chapterLabel}>
          {chapters.map((id, index) => <a key={id} href={'#' + id}>{copy.chapters[index]}</a>)}
        </nav>
        <section id="quotation" className="gulf-section">
          <h2>{copy.quoteHeading}</h2>
          <div className="candidate-mode-grid">
            {routes.map(([scope, source, Icon], index) => {
              const {title, description, action, destination, notes} = copy.routes[index];
              const params = new URLSearchParams({leadGoal:'Freight Export', source, destinationText:destination, notes});
              if (thai) params.set('deliveryScope', scope === 'warehouse' ? 'warehouse' : 'terminal');
              return (
                <article key={scope}>
                  <Icon size={25} aria-hidden="true"/>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a className="candidate-scenario-cta" data-uganda-quote={scope} {...quoteLinkProps(prefix + '/get-a-quote/?' + params)}>
                    {action} <ArrowUpRight size={17} aria-hidden="true"/>
                  </a>
                </article>
              );
            })}
          </div>
          <p>{copy.quoteNote}</p>
        </section>
        <section id="cost-transit" className="gulf-section">
          <h2>{copy.costHeading}</h2>
          <div className="candidate-mode-grid">
            {copy.costs.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>
        <section id="preparation" className="gulf-section">
          <h2>{copy.docsHeading}</h2>
          <div className="candidate-handover">
            {copy.documents.map(([title, text]) => <article key={title}><ClipboardList size={23} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="candidate-related">
            {sources.map((source, index) => <a key={source} href={source}>{copy.sources[index]} <span aria-hidden="true">↗</span></a>)}
          </div>
        </section>
        <section id="uganda-photos" className="gulf-section">
          <h2>{copy.photoHeading}</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {photos.map((src, index) => (
              <figure key={src} className="m-0">
                <img className="aspect-[4/3] w-full rounded-xl object-cover" src={src} alt={copy.photos[index][0]} loading="lazy" decoding="async"/>
                <figcaption className="candidate-hero-detail">{copy.photos[index][1]}</figcaption>
              </figure>
            ))}
          </div>
          <a className="gulf-secondary" href={prefix + '/services/sea-freight/#destination-records'}>{copy.filmLink} <span aria-hidden="true">↗</span></a>
        </section>
        <section id="freight-questions" className="gulf-section candidate-market-guide">
          <h2>{copy.faqHeading}</h2>
          {copy.faq.map(([question, answer]) => (
            <details key={question} className="candidate-scenario-details"><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
        <section className="gulf-section candidate-final">
          <h2>{copy.finalHeading}</h2>
          <p>{copy.finalText}</p>
          <p data-freight-provider>{copy.provider}</p>
          <a className="gulf-cta" href="#quotation">{copy.ask} <ArrowDown size={17} aria-hidden="true"/></a>
        </section>
      </div>
    </main>
  );
}
