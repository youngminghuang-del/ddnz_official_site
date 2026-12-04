import { Fragment } from 'react';
import { ArrowDown } from 'lucide-react';
import { CountryGatewayMap } from '../../../components/FreightRouteMap';
import { candidateLanguage, candidatePrefix, candidateTrail, sharedCopy, type CandidateCountry, type CandidateLocale } from './model';
import { localizedCountryMarket, localizedFreightPhotos, syriaTransitReference } from './country-locales';
import { localizedFreightLabels } from './country-locales/labels';
import type { LocalizedPair } from './country-locales/types';
import { SeaDeliveryOptions, SeaEvidenceGallery } from './SeaDeliverySections';

function FreightDetails({items}: {items: readonly LocalizedPair[]}) {
 return items.map(([heading, detail]) => <article key={heading}><h3>{heading}</h3><p>{detail}</p></article>);
}

function FreightReferences({links}: {links: readonly (readonly [string, string, string?])[]}) {
 return (
  <div className="candidate-related">
   {links.map(([label, url, language]) => (
    <a key={url} href={url} hrefLang={language}><bdi>{label}</bdi> <span aria-hidden="true">↗</span></a>
   ))}
  </div>
 );
}

export default function LocalizedCountryFreightContent({country, locale, market}: {
 country: CandidateCountry;
 locale: CandidateLocale;
 market: NonNullable<ReturnType<typeof localizedCountryMarket>>;
}) {
 const {copy, name, routes, photos, sources} = market;
 const labels = localizedFreightLabels[locale];
 const common = sharedCopy[locale];
 const prefix = candidatePrefix(locale);
 const trail = candidateTrail(country, locale);
 const chapters = [
  ['quotation', labels.quote],
  ['cost-transit', labels.cost],
  ['preparation', common.documents],
  ['route-photos', labels.photos],
 ];
 const options = copy.routes.map(([title, detail], index) => {
  const {id, places, source} = routes[index];
  return {
   id, title, detail, source,
   destination: [name, ...places.map(i => copy.places[i])].join(' · '),
   notes: [title, detail].join('\n'),
   action: labels.quote,
  };
 });

 return (
  <main id="main-content" className="country-editorial gulf-page candidate-freight" lang={candidateLanguage(locale)} dir={locale === 'ar' ? 'rtl' : 'ltr'} data-country-cargo-planning={country}>
   <div className="gulf-wrap">
    <nav className="gulf-breadcrumb" aria-label={common.breadcrumb} data-freight-breadcrumb>
     {trail.map(({name: label, path}, index) => (
      <Fragment key={path}>
       {index > 0 && <span aria-hidden="true"> / </span>}
       {index === trail.length - 1 ? <span aria-current="page">{label}</span> : <a href={path}>{label}</a>}
      </Fragment>
     ))}
    </nav>
    <header className="gulf-hero">
     <div className="gulf-hero-copy">
      <h1>{copy.title}</h1>
      <p className="gulf-lede">{copy.intro}</p>
      <div className="gulf-actions"><a className="gulf-cta" href="#quotation">{labels.quote} <ArrowDown size={17} aria-hidden="true"/></a></div>
     </div>
     <div className="candidate-hero-map"><CountryGatewayMap country={country} locale={locale} destination={name}/></div>
    </header>
    <nav className="gulf-chapters" aria-label={common.onPage}>
     {chapters.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
    </nav>
    <section id="quotation" className="gulf-section">
     <h2>{common.routeHeading}</h2>
     <SeaDeliveryOptions options={options} prefix={prefix}/>
    </section>
    <section id="cost-transit" className="gulf-section">
     <h2>{labels.cost}</h2>
     <div className="candidate-mode-grid"><FreightDetails items={copy.costs}/></div>
     {copy.transit && <div id="beirut-transshipment" className="scroll-mt-40 mt-8">
      <h3>{copy.transit[0]}</h3>
      <div className="candidate-mode-grid mt-4"><p>{copy.transit[1]}</p><p>{copy.transit[2]}</p></div>
      <FreightReferences links={[syriaTransitReference]}/>
     </div>}
    </section>
    <section id="preparation" className="gulf-section">
     <h2>{common.documents}</h2>
     <div className="candidate-handover"><FreightDetails items={copy.documents}/></div>
     <FreightReferences links={sources}/>
    </section>
    <section id="route-photos" className="gulf-section">
     <h2>{labels.photos}</h2>
     <SeaEvidenceGallery photos={photos.map(key => ({...localizedFreightPhotos[key], alt:labels.photoText[key], caption:labels.photoText[key]}))}/>
     {country === 'uganda' && <a className="gulf-secondary mt-6" href={prefix + '/services/sea-freight/#destination-records'}>{labels.unloadVideo} <span aria-hidden="true">↗</span></a>}
    </section>
    {copy.questions && <section className="gulf-section candidate-market-guide">
     <h2>{labels.faq}</h2>
     {copy.questions.map(([heading, detail]) => (
      <details key={heading} className="candidate-scenario-details"><summary>{heading}</summary><p>{detail}</p></details>
     ))}
    </section>}
    <section className="gulf-section candidate-final">
     <h2>{common.shipmentHeading}</h2>
     <p>{common.shipmentBody}</p>
     <p data-freight-provider>{common.providerBody}</p>
     <a className="gulf-cta" href="#quotation">{labels.quote} <ArrowDown size={17} aria-hidden="true"/></a>
    </section>
   </div>
  </main>
 );
}
