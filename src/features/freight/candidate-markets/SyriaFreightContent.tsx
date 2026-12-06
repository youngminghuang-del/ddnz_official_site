import { Fragment } from 'react';
import { ArrowDown, ArrowUpRight, Ship, Truck } from 'lucide-react';
import { CountryGatewayMap } from '../../../components/FreightRouteMap';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';
import { ThaiBreadcrumbs } from '../../thai-preview/pageIdentity';
import { thaiRoutes } from '../../thai-preview/routes.mjs';
import { candidatePrefix, candidateTrail } from './model';
import { beirutSchedule, syriaCopy, syriaPhotoSource, syriaSources } from './syriaCopy';

const sections = ['quotation', 'cost-transit', 'preparation', 'route-photos'] as const;
const photoPaths = [
  '/images/freight/syria/latakia-harbour.webp',
  '/images/operations/container-loading-forklift-wide-v1.webp',
  '/images/operations/warehouse-barcode-scan-candid-v1.webp',
] as const;

export default function SyriaFreightContent({ locale }: { locale: keyof typeof syriaCopy }) {
  const copy = syriaCopy[locale];
  const prefix = locale === 'th' ? '/th' : candidatePrefix(locale);
  const trail = locale === 'th' ? null : candidateTrail('syria', locale);

  return (
    <main id="main-content" className="country-editorial gulf-page candidate-freight" lang={locale === 'zh' ? 'zh-CN' : locale} data-country-cargo-planning="syria">
      <div className="gulf-wrap">
        {trail ? <nav className="gulf-breadcrumb" aria-label={copy.breadcrumb} data-freight-breadcrumb>
          {trail.map((item, index) => (
            <Fragment key={item.path}>
              {index > 0 && <span aria-hidden="true"> / </span>}
              {index === trail.length - 1 ? <span aria-current="page">{item.name}</span> : <a href={item.path}>{item.name}</a>}
            </Fragment>
          ))}
        </nav> : <ThaiBreadcrumbs route={thaiRoutes.syria} className="gulf-breadcrumb" />}
        <header className="gulf-hero">
          <div className="gulf-hero-copy">
            <h1>{copy.title}</h1>
            <p className="gulf-lede">{copy.intro}</p>
            <div className="gulf-actions">
              <a className="gulf-cta" href="#quotation">{copy.ask} <ArrowDown size={17} aria-hidden="true"/></a>
            </div>
          </div>
          <div className="candidate-hero-map">
            <CountryGatewayMap country="syria" locale={locale} destination={copy.name}/>
          </div>
        </header>
        <nav className="gulf-chapters" aria-label={copy.nav}>
          {sections.map((id, index) => <a key={id} href={'#' + id}>{copy.chapters[index]}</a>)}
        </nav>
        <section id="quotation" className="gulf-section">
          <h2>{copy.quoteHeading}</h2>
          <div className="candidate-mode-grid">
            {copy.quoteOptions.map(({scope, title, detail, action, destination, notes}) => {
              const Icon = scope === 'damascus' ? Truck : Ship;
              const params = new URLSearchParams({
                leadGoal: 'Freight Export',
                source: 'international_country',
                destinationText: destination,
                notes,
                ...(locale === 'th' && { deliveryScope: scope === 'damascus' ? 'door' : 'terminal' }),
              });
              return (
                <article key={scope}>
                  <Icon size={26} aria-hidden="true"/>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  <a className="candidate-scenario-cta" data-syria-quote={scope} {...quoteLinkProps(prefix + '/get-a-quote/?' + params)}>
                    {action} <ArrowUpRight size={17} aria-hidden="true"/>
                  </a>
                </article>
              );
            })}
          </div>
          <p className="candidate-hero-detail">{copy.quoteNote}</p>
        </section>
        <section id="cost-transit" className="gulf-section">
          <h2>{copy.costHeading}</h2>
          <div className="candidate-mode-grid">
            {copy.costs.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div id="beirut-transshipment" className="scroll-mt-40">
            <h3>{copy.transitHeading}</h3>
            <p>{copy.seaTransit}</p>
            <p>{copy.roadTransit}</p>
            <div className="candidate-related">
              <a href={beirutSchedule}>{copy.transitSource} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
        <section id="preparation" className="gulf-section">
          <h2>{copy.bookingHeading}</h2>
          <div className="candidate-document-flow">
            {copy.checks.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="candidate-related">
            {syriaSources.map((source, index) => <a key={source} href={source}>{copy.sources[index]} <span aria-hidden="true">↗</span></a>)}
          </div>
        </section>
        <section id="route-photos" className="gulf-section">
          <h2>{copy.photoHeading}</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {copy.photos.map(([alt, caption, credit], index) => (
              <figure className="m-0" key={alt}>
                <img className="aspect-[16/10] w-full rounded-xl object-cover" src={photoPaths[index]} alt={alt} loading="lazy" decoding="async"/>
                <figcaption className="candidate-hero-detail">
                  {caption}{credit && <> <a href={syriaPhotoSource} className="underline underline-offset-2">{credit}</a></>}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="gulf-section candidate-market-guide">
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
