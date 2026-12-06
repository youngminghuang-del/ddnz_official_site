import { vietnameseHomeLink } from '../../vietnamese-preview/homeLocale';
import { vietnameseEastAfrica, vietnameseEastAfricaTrade } from './africa-vi';
import { thaiEastAfrica,thaiEastAfricaTrade } from './africa-th';
import {ArrowRight, Container, Package, Plane} from 'lucide-react';
import {quoteLinkProps} from '../../../lib/quoteLinkPolicy.mjs';
import copy from './eastAfricaTradeCopy.json';
import countryCopy from './eastAfricaCopy.json';
import {candidatePrefix, type CandidateLocale, type EastAfricaCountry} from './model';

const mobile = '/images/product-showcase/mobile';
const kitchen = '/images/product-showcase/kitchen';
const marketPhotos = {
 kenya: {
  phone: {src:`${mobile}/phone-case-packout-proof-v2.webp`, width:1200, height:817},
  kitchen: {src:`${kitchen}/kitchen-factory-inspection-sanitized.webp`, width:1536, height:1024},
 },
 tanzania: {
  phone: {src:`${mobile}/phone-case-finish-samples-v1.webp`, width:1000, height:1334},
  kitchen: {src:`${kitchen}/kitchen-refrigeration-sanitized.webp`, width:1445, height:1088},
 },
};

export function EastAfricaTrade({country, locale}: {country:EastAfricaCountry; locale:CandidateLocale | 'th' | 'vi'}) {
 const c = (locale==='vi'?vietnameseEastAfricaTrade:locale==='th'?thaiEastAfricaTrade:copy[locale]);
 const market = c[country];
 const {name, port} = (locale==='vi'?vietnameseEastAfrica[country]:locale==='th'?thaiEastAfrica[country]:countryCopy[country][locale]);
 const prefix = (locale==='vi'?'/vi':locale==='th'?'/th':candidatePrefix(locale));
 const images = marketPhotos[country];
 const quote = (source: 'lcl_shipping' | 'international_country', mode: string, details: string) =>
  quoteLinkProps(`${prefix}/get-a-quote/?${new URLSearchParams({
   leadGoal: 'Freight Export',
   source,
   destinationText: `${name} · ${port}`,
   notes: `${mode}\n${details}`,
  })}`);
 return <section id="local-trade" className="gulf-section east-africa-trade" aria-labelledby="local-trade-title">
  <h2 id="local-trade-title">{c.title}</h2>
  <div className="east-africa-market-grid">
   <article>
    <figure className="m-0">
     <img {...images.phone} alt={market.phoneAlt} loading="lazy" decoding="async"/>
     <figcaption className="mt-2 text-sm text-slate-600">{market.phoneAlt}</figcaption>
    </figure>
    <h3>{c.phoneTitle}</h3>
    <p>{market.phone}</p>
    <a {...(locale==='vi'?vietnameseHomeLink('/phone-cases/'):{href:prefix+'/phone-cases/'})}>{c.phoneLink} <ArrowRight size={16} className="candidate-direction" aria-hidden="true"/></a>
   </article>
   <article>
    <figure className="m-0">
     <img {...images.kitchen} alt={market.kitchenAlt} loading="lazy" decoding="async"/>
     <figcaption className="mt-2 text-sm text-slate-600">{market.kitchenAlt}</figcaption>
    </figure>
    <h3>{c.kitchenTitle}</h3>
    <p>{market.kitchen}</p>
    <a {...(locale==='vi'?vietnameseHomeLink('/sourcing/commercial-kitchen-equipment-from-china/'):{href:prefix+'/sourcing/commercial-kitchen-equipment-from-china/'})}>{c.kitchenLink} <ArrowRight size={16} className="candidate-direction" aria-hidden="true"/></a>
   </article>
  </div>
  <h3 className="east-africa-trade-routes-title">{c.routesTitle}</h3>
  <div className="candidate-policy-grid">
   <article data-trade-mode="air">
    <div className="candidate-policy-label"><Plane size={20} aria-hidden="true"/><bdi>{locale === 'vi' ? 'HÀNG KHÔNG' : locale === 'zh' ? '空运' : 'AIR'}</bdi></div>
    <h3>{c.airTitle}</h3><p>{c.airBody}</p>
    <a href="#air-freight">{c.quote} <ArrowRight size={16} className="candidate-direction" aria-hidden="true"/></a>
   </article>
   <article data-trade-mode="lcl">
    <div className="candidate-policy-label"><Package size={20} aria-hidden="true"/><bdi>LCL</bdi></div>
    <h3>{c.lclTitle}</h3><p>{c.lclBody}</p>
    <a {...quote('lcl_shipping','LCL',c.lclBody)}>{c.quote} <ArrowRight size={16} className="candidate-direction" aria-hidden="true"/></a>
   </article>
   <article data-trade-mode="fcl">
    <div className="candidate-policy-label"><Container size={20} aria-hidden="true"/><bdi>FCL</bdi></div>
    <h3>{c.fclTitle}</h3><p>{c.fclBody}</p>
    <a {...quote('international_country','FCL',c.fclBody)}>{c.quote} <ArrowRight size={16} className="candidate-direction" aria-hidden="true"/></a>
   </article>
  </div>
 </section>;
}
