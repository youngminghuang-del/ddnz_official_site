import SensitiveAirFreightScenarios from './SensitiveAirFreightScenarios';
import FreightBreadcrumbs from './FreightBreadcrumbs';
import RoutePlanningDepth from './RoutePlanningDepth';
import FreightRelatedLinks from './FreightRelatedLinks';
import { Fragment, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import SourcingHomepageNav from '../../components/SourcingHomepageNav';
import Footer from '../../components/Footer';
import SEO from '../../components/SEO';
import SchemaMarkup from '../../components/SchemaMarkup';
import GetAQuote from '../../components/GetAQuote';
import OmanCargoGallery from './OmanCargoGallery';
import QatarCargoGallery from './QatarCargoGallery';
import GulfDeliveryChecklist from './GulfDeliveryChecklist';
import GulfCustomsResources from './GulfCustomsResources';
import GulfChapters from './GulfChapters';
import GulfDestinationMap, { GulfCountryMark, type GulfMapData } from './GulfDestinationMap';
import GulfCargoJourney from './GulfCargoJourney';
import maps from './gulfMaps.json';
import journeys from './gulfJourneys.json';
import stories from './gulfStories.json';
import './gulf-stories.css';

import ui from './gulfUi.json';
import { type GulfLocale as Locale, gulfLocaleFromPath, gulfLanguageTag, gulfLanguagePrefix, gulfLanguageNames, gulfLocales } from './gulfLocale';
type Country = 'qatar' | 'oman';
type Block = { type: string; text?: string; rows?: string[][] };
// Editorial text is rendered as React nodes, never injected HTML.
function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\b(LCL|FCL|DDP|DDNZ|Heaven Born|Bayan|SOHAR|kg)\b/g;
  let start = 0;
  for (const match of text.matchAll(pattern)) {
    parts.push(text.slice(start, match.index));
    parts.push(match[1] ? <a key={match.index} href={match[2]}>{match[1]}</a> : match[3] ? <strong key={match.index}>{match[3]}</strong> : <bdi key={match.index} dir="ltr">{match[4]}</bdi>);
    start = match.index! + match[0].length;
  }
  parts.push(text.slice(start));
  return <>{parts}</>;
}
function Blocks({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((block, i) => block.rows ? <dl key={i} className="gulf-records">{block.rows.slice(1).map(([label, value]) => <div key={label}><dt><Inline text={label} /></dt><dd><Inline text={value} /></dd></div>)}</dl> : block.text ? <p key={i}><Inline text={block.text} /></p> : null)}</>;
}
function Media({ country, locale }: { country: Country; locale: Locale }) {
  const id = country === 'qatar' ? 'qatar-receiving' : 'oman-loading';
  const caption = ui[locale][country].videoCaption;
  return <figure className={`gulf-video gulf-video-${country}`}>
    <video controls playsInline preload="none" poster={`/media/freight-20261014/${id}-poster.jpg`} width="540" height={country === 'qatar' ? '756' : '984'} aria-label={caption}>
      <source src={`/media/freight-20261014/${id}.mp4`} type="video/mp4" />
      {gulfLocales.map(lang => <track key={lang} kind="captions" src={`/media/freight-20261014/${id}.${lang}.vtt`} srcLang={gulfLanguageTag(lang)} label={gulfLanguageNames[lang]} default={locale === lang} />)}
    </video>
    <figcaption>{caption} <span>{ui[locale].silentVideo}</span></figcaption>
  </figure>;
}
export default function GulfFreightPage() {
  // Read the route directly so an in-app language switch never paints stale copy.
  const { pathname } = useLocation();
  const locale = gulfLocaleFromPath(pathname);
  const country: Country = pathname.includes('to-oman') ? 'oman' : 'qatar';
  const ar = locale === 'ar';
  const data = stories[country][locale];
  const map = maps[country] as GulfMapData;
  const destination = country === 'qatar' ? 'Qatar' : 'Oman';
  const sections = data.sections;
  const prefix = gulfLanguagePrefix(locale);
  const heroId = country === 'qatar' ? 'qatar-receiving' : 'oman-loading';
  const cta = (secondary = false) => <a className={secondary ? 'gulf-secondary' : 'gulf-cta'} href="#gulf-quote">{data.buttons[secondary ? 1 : 0]}<span aria-hidden="true">{ar ? '←' : '→'}</span></a>;
  const section = (index: number, visual?: ReactNode, className = '') => index === 0 ? <section className="gulf-section gulf-cargo-intro" aria-labelledby="gulf-section-0">
    <div className="gulf-copy gulf-cargo-summary"><span className="gulf-index" aria-hidden="true">01</span><h2 id="gulf-section-0" tabIndex={-1}>{sections[0].heading}</h2><Blocks blocks={sections[0].blocks.slice(0, 1)} /></div>
    {visual}
    <div className="gulf-copy gulf-cargo-details"><Blocks blocks={sections[0].blocks.slice(1)} /></div>
  </section> : className.includes('gulf-map-section') ? <section className="gulf-section gulf-arrival-section" aria-labelledby={`gulf-section-${index}`}>
    <span className="gulf-index" aria-hidden="true">04</span><h2 id={`gulf-section-${index}`} tabIndex={-1}>{sections[index].heading}</h2>
    <div className="gulf-arrival-layout">{visual}<div className="gulf-copy"><Blocks blocks={country === 'qatar' ? sections[index].blocks.slice(2) : sections[index].blocks.slice(0, 1)} /><GulfCustomsResources country={country} locale={locale} />{country === 'oman' && <Blocks blocks={sections[index].blocks.slice(1, 2)} />}</div></div>
  </section> : <section className={`gulf-section ${visual ? 'gulf-split' : ''} ${className}`} aria-labelledby={`gulf-section-${index}`}>
    <div className="gulf-copy"><span className="gulf-index" aria-hidden="true">{String(country === 'oman' ? [1, 2, 4, 5, 3][index] : index + 1).padStart(2, '0')}</span><h2 id={`gulf-section-${index}`} tabIndex={-1}>{sections[index].heading}</h2><Blocks blocks={sections[index].blocks} /></div>{visual}
  </section>;
  const faq = sections[5];
  return <div className={`ddnz-home gulf-page gulf-${country}`} dir={ar ? 'rtl' : 'ltr'} lang={gulfLanguageTag(locale)}>
    <SEO title={data.title} description={data.desc} contentLanguage={locale} />
    <SchemaMarkup type="Service" data={{ name: data.title, description: data.desc, serviceType: 'Freight planning from China', areaServed: { '@type': 'Country', name: destination }, url: `https://www.ddnzglobal.com${pathname}` }} />
    <SourcingHomepageNav showFreightExecutor />
    <main className="country-editorial" id="main-content" data-country-cargo-planning="gulf-story" data-destination={destination}>
      <div className="gulf-wrap">
        <FreightBreadcrumbs path={`/shipping-from-china-to-${country}/`} locale={locale} className="gulf-breadcrumb"/>
        <header className="gulf-hero">
          <div className="gulf-hero-copy"><p className="gulf-eyebrow">{ui[locale][country].heroEyebrow}</p><h1>{data.heading}</h1><p className="gulf-lede">{data.intro}</p><div className="gulf-actions">{cta()}{cta(true)}</div></div>
          <figure className="gulf-hero-image"><GulfCountryMark map={map} locale={locale} /><img src={`/media/freight-20261014/${heroId}-poster.jpg`} width="540" height={country === 'qatar' ? '756' : '984'} fetchPriority="high" alt={ui[locale][country].posterAlt} /><figcaption>{ui[locale][country].heroCaption}<small>{ui[locale].chinaRecord}</small></figcaption></figure>
        </header>
        <><GulfChapters country={country} locale={locale} /><SensitiveAirFreightScenarios market={country} locale={locale}/></><RoutePlanningDepth country={country} locale={locale}/>
        {country === 'qatar' ? <>
          {section(0, <QatarCargoGallery key={`production-${locale}`} group="production" locale={locale} />, 'gulf-cargo-intro')}
          <section className="gulf-section qatar-style-section"><QatarCargoGallery key={`style-${locale}`} group="style" locale={locale} /></section>
          {section(1, <Media country={country} locale={locale} />, 'gulf-media-section')}
          {section(2, <div className="qatar-packing-section"><QatarCargoGallery key={`packing-${locale}`} group="packing" locale={locale} /><aside className="gulf-distinction"><p>{ui[locale].consolidation}</p><span>{ui[locale].organisePackages}</span><hr /><p dir="ltr">LCL</p><span>{ui[locale].shareSpace}</span></aside></div>, 'qatar-consolidation-section')}
          <GulfCargoJourney data={journeys[country][locale]} locale={locale} country={country} />
          {section(3, <GulfDestinationMap map={map} locale={locale} />, 'gulf-destination gulf-map-section')}
          {section(4, undefined, 'gulf-scope')}
        </> : <>
          {section(0, <OmanCargoGallery key={locale} locale={locale} />, 'gulf-cargo-intro')}
          {section(1, <Media country={country} locale={locale} />, 'gulf-media-section')}
          {section(4, <GulfDeliveryChecklist locale={locale} />, 'gulf-handover')}
          <GulfCargoJourney data={journeys[country][locale]} locale={locale} country={country} />
          {section(2, <GulfDestinationMap map={map} locale={locale} />, 'gulf-destination gulf-map-section')}
          {section(3, undefined, 'gulf-scope')}
        </>}
        <section className="gulf-section gulf-faq" aria-labelledby="gulf-section-5"><h2 id="gulf-section-5" tabIndex={-1}>{faq.heading}</h2><div>{faq.blocks.filter(b => b.text).map((b,i) => {
          const [question, ...answer] = b.text!.split('\n');
          return <details key={i}><summary>{question.replaceAll('**','')}</summary><p><Inline text={answer.join(' ')} /></p></details>;
        })}</div></section>
        <section id="gulf-quote" className="gulf-quote-intro"><p className="gulf-eyebrow">{ui[locale].nextStep}</p><h2>{sections[6].heading}</h2><Blocks blocks={sections[6].blocks.slice(0, 1)} /></section>
      </div>
      <div className="gulf-form"><GetAQuote key={`${country}-${locale}`} presetDestination={destination} hideLandRecommendation /></div>
      <div className="gulf-wrap gulf-reading">{sections[6].blocks.slice(2).map((b,i)=><Fragment key={i}>{b.text && <p><Inline text={b.text} /></p>}</Fragment>)}</div>
    <FreightRelatedLinks country={country} locale={locale}/></main><Footer />
  </div>;
}
