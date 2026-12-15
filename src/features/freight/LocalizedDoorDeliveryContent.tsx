import { DdpTerms, DdpQuoteGuide, DdpBuyerQuestions } from './DdpBuyerGuide';
import { ThaiBreadcrumbs } from '../thai-preview/pageIdentity';
import { thaiRoutes } from '../thai-preview/routes.mjs';
import { thaiDdpBodyCopy } from './locales/ddp-th';
import { FreightServicePhotos } from './FreightServicePhotos';
import {freightLocalizations,localePrefix} from './locales/index.mjs';
import type { Language } from '../../i18n/translations';
import { LclDdpHero, LclDdpQuote, LclDdpScreening } from './LclDdpScope';
export default function LocalizedDoorDeliveryContent({locale}:{locale:Language | 'th'}){
 const d=locale==='th'?thaiDdpBodyCopy:freightLocalizations[locale].door;const prefix=localePrefix(locale);
 return <main id="main-content" className="freight-editorial freight-next ddp-page" lang={locale} dir={locale==='ar'?'rtl':'ltr'}>
 <LclDdpHero locale={locale} breadcrumb={locale==='th'?<ThaiBreadcrumbs route={thaiRoutes.ddp} className="gulf-breadcrumb" />:<nav className="gulf-breadcrumb" aria-label={d.breadcrumb}><a href={prefix+'/'}>{d.home}</a> / <a href={prefix+'/services/sea-freight/'}>{d.freight}</a> / {d.breadcrumb}</nav>} />
 <DdpTerms locale={locale} />
 <DdpQuoteGuide locale={locale} />
 <section className="freight-wrap freight-section freight-service-primary-section">
   <h2>{d.prepHeading}</h2>
   <FreightServicePhotos service="door" locale={locale} />
   <ol className="ddp-handover-steps">{d.steps.map((step: string) => <li key={step}>{step}</li>)}</ol>
   <p className="ddp-rule">{d.reference}</p>
 </section>
 <LclDdpScreening locale={locale} />
 <DdpBuyerQuestions locale={locale} />
 <section className="freight-evidence"><div className="freight-wrap freight-section"><h2>{d.rolesHeading}</h2><p>{d.rolesText}</p><div className="freight-links">{['sea-freight','lcl-shipping-from-china','air-freight','amazon-fba'].map((slug,i)=><a href={prefix+'/services/'+slug+'/'} key={slug}>{d.services[i]}</a>)}</div><div className="freight-links"><LclDdpQuote locale={locale} /></div></div></section>
 </main>;
}
