import { DoorJump, DoorDelivery } from '../DoorQuote';
import { AucklandFurniture } from './OceaniaFreight';
import { newZealand } from './oceaniaCopy';
import { ThaiBreadcrumbs } from '../../thai-preview/pageIdentity';
import { thaiRoutes } from '../../thai-preview/routes.mjs';
import { Fragment } from 'react';
import { ArrowDown } from 'lucide-react';
import { CountryGatewayMap } from '../../../components/FreightRouteMap';
import { candidatePrefix, candidateTrail } from './model';
import { newZealandCopy } from './newZealandCopy';
import { SeaDeliveryOptions, SeaEvidenceGallery } from './SeaDeliverySections';

const chapters = ['quotation', 'cost-transit', 'preparation', 'route-photos'] as const;
const sources = [
  'https://www.mpi.govt.nz/import/border-clearance/containers-and-cargo-border-clearance/steps-to-importing-containers-and-cargo',
  'https://www.mpi.govt.nz/import/forest-products/importing-wood-packaging-and-ispm-15-material/steps-to-importing-wood-packaging',
  'https://www.port-tauranga.co.nz/about-port-of-tauranga/our-business/our-business-our-national-network/metroport-auckland/',
  'https://www.lpc.co.nz/customer-portal/container-terminal/',
] as const;

export default function NewZealandFreightContent({ locale }: {locale: keyof typeof newZealandCopy}) {
  const copy = newZealandCopy[locale];
  const prefix = locale === 'th' ? '/th' : candidatePrefix(locale);
  const trail = locale === 'th' ? [] : candidateTrail('new-zealand', locale);

  return (
    <main id="main-content" className="country-editorial gulf-page candidate-freight" lang={locale === 'zh' ? 'zh-CN' : locale} data-country-cargo-planning="new-zealand">
      <div className="gulf-wrap">
        {locale === 'th' ? <ThaiBreadcrumbs route={thaiRoutes.newZealand} className="gulf-breadcrumb" /> : <nav className="gulf-breadcrumb" aria-label={copy.breadcrumb} data-freight-breadcrumb>
          {trail.map((item, index) => (
            <Fragment key={item.path}>
              {index > 0 && <span aria-hidden="true"> / </span>}
              {index === trail.length - 1 ? <span aria-current="page">{item.name}</span> : <a href={item.path}>{item.name}</a>}
            </Fragment>
          ))}
        </nav>}
        <header className="gulf-hero">
          <div className="gulf-hero-copy">
            <h1>{copy.title}</h1>
            <p className="gulf-lede">{copy.intro}</p>
            <div className="gulf-actions">
              <a className="gulf-cta" href="#quotation">{copy.ask} <ArrowDown size={17} aria-hidden="true"/></a>
              <DoorJump locale={locale}/>
            </div>
          </div>
          <div className="candidate-hero-map"><CountryGatewayMap country="new-zealand" locale={locale} destination={copy.name}/></div>
        </header>
        <nav className="gulf-chapters" aria-label={copy.nav}>
          {chapters.map((id, index) => <a key={id} href={'#' + id}>{copy.chapters[index]}</a>)}
          <a href="#auckland-furniture">{newZealand[locale].nav}</a>
        </nav>
        <DoorDelivery locale={locale} country="new-zealand"/>
        <section id="quotation" className="gulf-section">
          <h2>{copy.heading}</h2>
          <SeaDeliveryOptions options={copy.options} prefix={prefix}/>
        </section>
        <section id="cost-transit" className="gulf-section">
          <h2>{copy.costHeading}</h2>
          <div className="candidate-mode-grid">
            {copy.costs.map(([title, detail]) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}
          </div>
        </section>
        <AucklandFurniture locale={locale}/>
        <section id="preparation" className="gulf-section">
          <h2>{copy.clearanceHeading}</h2>
          <div className="candidate-handover">
            {copy.clearance.map(([title, detail]) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}
          </div>
          <div className="candidate-related">
            {sources.map((source, index) => <a key={source} href={source}>{copy.sources[index]} <span aria-hidden="true">↗</span></a>)}
          </div>
        </section>
        <section id="route-photos" className="gulf-section">
          <h2>{copy.photoHeading}</h2>
          <SeaEvidenceGallery photos={copy.photos}/>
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
