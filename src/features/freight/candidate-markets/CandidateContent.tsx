import { DoorJump } from '../DoorQuote';
import { thailandPriceCopy } from './thailandPriceCopy';
import { ThailandShippingPrices } from './ThailandShippingPrices';
import { ThailandCases } from './FreightCaseLinks';
import { AustraliaQuotes, MelbourneArrival } from './OceaniaFreight';
import { australia } from './oceaniaCopy';
import MarketCalculatorLinks from '../../landed-cost/MarketCalculatorLinks';
import CountryBuyerGuide, { countryBuyerGuide } from './CountryBuyerGuide';
import CountryFreightFrame from './CountryFreightFrame';
import CountryFreightHero from './CountryFreightHero';
import LocalizedCountryFreightContent from './LocalizedCountryFreightContent';
import { localizedCountryMarket } from './country-locales';
import EgyptFreightContent from './EgyptFreightContent';
import GuatemalaFreightContent from './GuatemalaFreightContent';
import CoastalMarketContent from './CoastalMarketContent';
import { isCoastalMarket } from './coastalMarketCopy';
import SyriaFreightContent from './SyriaFreightContent';
import UgandaFreightContent from './UgandaFreightContent';
import NewZealandFreightContent from './NewZealandFreightContent';
import ThailandDeliveryContent from './ThailandDeliveryContent';
import SensitiveAirFreightScenarios from '../SensitiveAirFreightScenarios';
import {Fragment} from 'react';
import {PortMarketContent} from './PortMarketContent';
import {isPortMarketCountry} from './portMarkets';
import {ArrowRight, Ship, PackageCheck, Truck, FileText} from 'lucide-react';
import { MarketImportRules, MarketRateOverview, marketGuide, type MarketRateRow } from './MarketGuides';
import { getMarketDecisionCopy } from './marketDecisionCopy';
import scenarioCopy from './quoteScenarioCopy.json';
import usRouteCopy from './usRouteCopy.json';
import usCopy from './usCopy.json';
import {chicagoCopy, chicagoLocalPath} from './chicagoCopy';
import {UsFreightPhoto, UsFreightPhotoCreditsLink} from './UsFreightPhotos';
import {UsRouteNavigation, UsRoutePlanner} from './UsRoutePlanner';
import {UsFreightTransit, UsWarehouseQuote} from './UsFreightSearchGuidance';
import { QuoteScenarios } from './QuoteScenarios';
import { RoutePhotoStory } from './RoutePhotoStory';
import tradeCopy from './southAfricaTradeCopy.json';
import eastAfricaTradeCopy from './eastAfricaTradeCopy.json';
import eastAfricaAirCopy from './eastAfricaAirCopy.json';
import { eastAfricaBuyerZh } from './eastAfricaBuyerZh';
import { EastAfricaTrade } from './EastAfricaTrade';
import { EastAfricaAirFreight } from './EastAfricaAirFreight';
import { EastAfricaFreightReference } from './EastAfricaFreightReference';
import { SouthAfricaAirFreight, SouthAfricaTrade } from './SouthAfricaTrade';
import { SouthAfricaFreightReference } from './SouthAfricaFreightReference';
import { FactoryHandoff } from './FactoryHandoff';
import FreightRatePreview from '../rates/FreightRatePreview';
import {CountryGatewayMap} from '../../../components/FreightRouteMap';
import {quoteLinkProps} from '../../../lib/quoteLinkPolicy.mjs';
import {candidateData,candidateQuoteDestination,candidateCopy,candidateInfo,candidateTrail,candidatePrefix,europeCandidateSlugs,pacificCandidateSlugs,eastAfricaSlugs,isEastAfrica,isSeaCandidate,candidateSeaLabel,candidatePath,type CandidateCountry,type CandidateLocale} from './model';

export default function CandidateContent({country,locale,initialRates=[]}:{country:CandidateCountry;locale:CandidateLocale;initialRates?:readonly MarketRateRow[]}) {
 const localized = localizedCountryMarket(country, locale);
 if (localized) return <LocalizedCountryFreightContent country={country} locale={locale} market={localized}/>;
 if (country === 'egypt') return <EgyptFreightContent locale={locale === 'ar' ? 'ar' : 'en'}/>;
 if (country === 'guatemala') return <GuatemalaFreightContent/>;
 if (isCoastalMarket(country)) return <CoastalMarketContent country={country} locale={locale === 'zh' || locale === 'pt' ? locale : 'en'}/>;
 if (country === 'syria') return <SyriaFreightContent locale={locale === 'zh' ? 'zh' : 'en'}/>;
 if (country === 'uganda') return <UgandaFreightContent locale={locale === 'zh' ? 'zh' : 'en'}/>;
 if (country === 'new-zealand') return <NewZealandFreightContent locale={locale === 'zh' ? 'zh' : 'en'}/>;
 if (isPortMarketCountry(country)) return <PortMarketContent country={country} locale={locale}/>;
 const m=candidateData[country],c=candidateCopy(country,locale),p=candidateInfo(country,locale),prefix=candidatePrefix(locale);
 const quoteFor = (destinationText: string, notes: string) => quoteLinkProps(`${prefix}/get-a-quote/?${new URLSearchParams({leadGoal:'Freight Export',source:'international_country',destinationText,notes})}`);
 const quote = quoteFor(candidateQuoteDestination(country,locale,p.name), `${c.summary}\n${c.quoteNote}`);
 const breadcrumb=candidateTrail(country,locale);
 const sea=isSeaCandidate(country);
 const decision = getMarketDecisionCopy(country, locale);
 const documents = decision?.documents ?? [
  [c.invoice, c.invoiceFields],
  [c.packing, c.packingFields],
  [c.transportDocument, c.transportFields],
 ];
 const isSouthAfrica = country === 'south-africa';
 const eastAfrica = isEastAfrica(country);
 const eastAfricaZh = eastAfrica && locale === 'zh' ? eastAfricaBuyerZh[country] : null;
 const au = country === 'australia' ? locale : null;
 const isUs = country === 'united-states';
 const usEnglish = isUs && locale === 'en';
 const buyerGuide = countryBuyerGuide(country, locale);
 const rateOverview = <FreightRatePreview context={country} locale={locale} renderOverview={payload => <MarketRateOverview country={country} locale={locale} rows={payload?.rows ?? initialRates}/>}/>;
 const thailandLocale = country === 'thailand' ? locale : null;
 const modes=[
  [c.fcl,c.fclBody],
  [c.lcl,c.lclBody],
  [c.air.replace('{airport}',m.airport),c.airBody],
 ];
 return <CountryFreightFrame country={country} language={p.language} rtl={locale==='ar'}>
   <nav className="gulf-breadcrumb" aria-label={c.breadcrumb} data-freight-breadcrumb>{breadcrumb.map((b,n)=><Fragment key={b.path}>{n>0&&<span aria-hidden="true"> / </span>}{n===breadcrumb.length-1?<span aria-current="page">{b.name}</span>:<a href={b.path}>{b.name}</a>}</Fragment>)}</nav>
   <CountryFreightHero clearWhatsApp={isUs} map={<CountryGatewayMap country={country} locale={locale} destination={p.name}/>}>
     <p className="gulf-eyebrow">{au ? australia[au].eyebrow : thailandLocale ? 'FCL / LCL / DDP' : isUs ? usRouteCopy[locale].eyebrow : `${sea ? p.name : c.europe} · ${m.gateway.toUpperCase()}`}</p>
     <h1>{au === 'zh' ? c.title.split('｜').map(line => <span className="au-title-line" key={line}>{line}</span>) : c.title}</h1>
     <p className="gulf-lede">{isUs || thailandLocale ? c.intro : p.description}</p>
     {usEnglish ? <UsWarehouseQuote/> : <>
      <p className="candidate-hero-detail">{c.summary}</p>
      <div className="gulf-actions">
       {thailandLocale ? <a className="gulf-cta" href="#thailand-shipping-prices">{locale === 'zh' ? '比较海运、陆运和小包价格' : locale === 'en' ? 'Compare sea, road and parcel rates' : thailandPriceCopy[locale].nav} ↓</a> : au ? <a className="gulf-cta" href="#quotation">{australia[au].ask} ↓</a> : <a className="gulf-cta" {...quote}>{c.ask} ↗</a>}
       {au && <DoorJump locale={au}/> }
       {!isUs && <a className="gulf-secondary" href="#arrival">{c.arrivalLink} ↓</a>}
      </div>
      {isUs && <UsRouteNavigation locale={locale}/>}
     </>}
   </CountryFreightHero>
   <nav className="gulf-chapters" aria-label={c.onPage}>{thailandLocale && <a href="#thailand-shipping-prices">{locale === 'zh' ? '曼谷 DDP 与小包' : locale === 'en' ? 'Bangkok DDP and parcels' : thailandPriceCopy[locale].nav}</a>}<a href="#quotation">{decision?.quoteNav ?? scenarioCopy[locale].title}</a><a href="#cost-transit">{marketGuide[locale].costNav}</a>{buyerGuide && <a href="#quote-planning">{buyerGuide.nav}</a>}{usEnglish && <a href="#us-routes">U.S. gateways</a>}<a href="#routes">{c.routes}</a>{isSouthAfrica && <><a href="#air-freight">{tradeCopy[locale].air.nav}</a><a href="#local-trade">{tradeCopy[locale].nav}</a></>}{eastAfrica && <><a href="#air-freight">{eastAfricaAirCopy[locale].nav}</a><a href="#local-trade">{eastAfricaTradeCopy[locale].nav}</a></>}<a href="#import-rules">{marketGuide[locale].rulesNav}</a><a href="#preparation">{decision?.documentNav ?? c.documents}</a><a href="#arrival">{c.arrival}</a></nav>
   <MarketCalculatorLinks country={country} locale={locale} />
   {thailandLocale && <ThailandShippingPrices locale={thailandLocale}/>}
   {usEnglish && <>{rateOverview}<UsFreightTransit/></>}
   {isUs && <UsRoutePlanner locale={locale} countryName={p.name} quoteFor={quoteFor}/>}
   {au ? <AustraliaQuotes locale={au}/> : <QuoteScenarios country={country} locale={locale}/>}
   {buyerGuide && <CountryBuyerGuide country={country} locale={locale} prefix={prefix}/>}
   {isSouthAfrica ? <SouthAfricaFreightReference locale={locale}/> : eastAfrica ? <EastAfricaFreightReference country={country} locale={locale}/> : !usEnglish && rateOverview}
   <section id="routes" className="gulf-section"><p className="gulf-eyebrow">01 / {c.routeChoice}</p><h2>{c.routeHeading}</h2><div className="candidate-mode-grid">{modes.map(([title,text],n)=><article key={title}><span className="candidate-number">0{n+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="candidate-route-note"><Ship size={25} aria-hidden="true"/><div><h3>{c.sailing}</h3>{c.routeText && <p>{c.routeText}</p>}<p>{c.sailingBody}</p></div></div><RoutePhotoStory country={country} locale={locale}/></section>
   {isSouthAfrica && <><SouthAfricaAirFreight locale={locale}/><SouthAfricaTrade locale={locale}/></>}
   {eastAfrica && <><EastAfricaAirFreight country={country} locale={locale}/><EastAfricaTrade country={country} locale={locale}/></>}
   {thailandLocale && <ThailandCases locale={thailandLocale}/>}
   <MarketImportRules country={country} locale={locale}/>
   <section id="preparation" className="gulf-section"><p className="gulf-eyebrow">03 / {c.documentCheck}</p><h2>{decision?.documentHeading ?? c.documents}</h2><div className="candidate-document-flow" role="group" aria-label={decision?.documentNav ?? c.documentWorkflow}>{documents.map(([a,b],n)=><article key={a}><div><FileText size={24}/><span>0{n+1}</span></div><h3>{a}</h3><p>{b}</p></article>)}</div><p>{decision?.documentText ?? c.documentText}</p>{!sea&&<a className="candidate-document-link" href={`${prefix}/shipping-from-china-to-europe/#europe-documents`}>
    <span className="candidate-document-thumbnail" dir="ltr" aria-hidden="true">
     {['INV', 'PL', 'B/L'].map(label => <span key={label}><b>{label}</b><i/></span>)}
    </span>
    <span><strong>{c.documentLink}</strong><small>{c.documentLinkBody}</small></span>
    <ArrowRight className="candidate-direction" size={20} aria-hidden="true"/>
   </a>}
    <FactoryHandoff country={country} locale={locale}/>
   </section>
   {au ? <MelbourneArrival locale={au}/> : (thailandLocale === "en" || thailandLocale === "zh") ? <ThailandDeliveryContent locale={thailandLocale}/> : <section id="arrival" className="gulf-section"><p className="gulf-eyebrow">04 / {c.arrivalSection}</p><h2>{c.gatewayHeading}</h2>{c.gatewayText && <p>{c.gatewayText}</p>}<div className="candidate-handover"><article><PackageCheck size={28}/><h3>{c.release}</h3><p>{c.releaseBody}</p>{isUs && <UsFreightPhoto locale={locale} kind="terminal"/>}</article><article><Truck size={28}/><h3>{c.addressDelivery}</h3><p>{c.inlandText}</p>{isUs && <UsFreightPhoto locale={locale} kind="rail"/>}</article></div>{eastAfricaZh && <p><a className="underline underline-offset-4" href={eastAfricaZh.portAuthority.href}>{eastAfricaZh.portAuthority.label} ↗</a></p>}</section>}
   {'freightQuestion' in c && c.freightQuestion && <section className="gulf-section candidate-market-guide">
    <details className="candidate-scenario-details">
     <summary>{c.freightQuestion[0]}</summary>
     <p>{c.freightQuestion[1]}</p>
    </details>
   </section>}
   <SensitiveAirFreightScenarios market={country} locale={locale}/>
   <section className="gulf-section candidate-final"><p className="gulf-eyebrow">05 / {c.shipment}</p><h2>{c.shipmentHeading}</h2><p>{c.shipmentBody}</p><p data-freight-provider>{c.providerBody}</p><a className="gulf-cta" {...quote}>{c.ask} ↗</a><div className="candidate-related"><a href={sea?`${prefix}/services/sea-freight/`:`${prefix}/shipping-from-china-to-europe/`}>{sea?candidateSeaLabel(locale):c.europeLink} ↗</a><a href={`${prefix}/services/lcl-shipping-from-china/`}>{c.lclLink} ↗</a><a href={`${prefix}/sourcing-services/consolidation-export/`}>{c.consolidationLink} ↗</a>{!isSouthAfrica && (eastAfrica?eastAfricaSlugs:sea?pacificCandidateSlugs:europeCandidateSlugs).filter(s=>s!==country).map(s=><a key={s} href={candidatePath(s,locale)}>{candidateInfo(s,locale).name} ↗</a>)}</div>

    {isUs && <p><a href={prefix + '/services/ddp-shipping-from-china/'}>{usCopy[locale].ddpLink} <span aria-hidden="true">↗</span></a></p>}
    {isUs && <a href={chicagoLocalPath(locale)} data-chicago-parent-link data-native-navigation>{chicagoCopy[locale].h1} ↗</a>}
    {isUs && <UsFreightPhotoCreditsLink locale={locale}/>}
   </section>
  </CountryFreightFrame>;
}
