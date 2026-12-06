import { vietnameseEastAfrica, vietnameseEastAfricaAir, vietnameseEastAfricaTrade } from './africa-vi';
import { thaiEastAfrica,thaiEastAfricaAir,thaiEastAfricaTrade } from './africa-th';
import {Clock3, Plane, ReceiptText} from 'lucide-react';
import {quoteLinkProps} from '../../../lib/quoteLinkPolicy.mjs';
import airCopy from './eastAfricaAirCopy.json';
import tradeCopy from './eastAfricaTradeCopy.json';
import countryCopy from './eastAfricaCopy.json';
import {candidateData, candidatePrefix, type CandidateLocale, type EastAfricaCountry} from './model';

const originPhotos = {
 kenya: {src:'/images/cargo-inspection-origin-operations.webp', width:1536, height:1024},
 tanzania: {src:'/images/operations/warehouse-barcode-scan-candid-v1.webp', width:1003, height:1568},
};

export function EastAfricaAirFreight({country, locale}: {country:EastAfricaCountry; locale:CandidateLocale | 'th' | 'vi'}) {
 const c = (locale==='vi'?vietnameseEastAfricaAir:locale==='th'?thaiEastAfricaAir:airCopy[locale]);
 const air = c[country];
 const market = (locale==='vi'?vietnameseEastAfrica[country]:locale==='th'?thaiEastAfrica[country]:countryCopy[country][locale]);
 const airport = candidateData[country].airport;
 const city = country === 'kenya' ? market.inland : market.port;
 const prefix = (locale==='vi'?'/vi':locale==='th'?'/th':candidatePrefix(locale));
 const quote = quoteLinkProps(`${prefix}/get-a-quote/?${new URLSearchParams({
  leadGoal: 'Freight Export',
  source: 'air_freight',
  destinationText: `${market.name} · ${city} (${airport})`,
  notes: `${air.title}\n${c.rateText}`,
 })}`);
 return <section id="air-freight" className="gulf-section candidate-market-guide" aria-labelledby="east-africa-air-title">
  <div className="candidate-policy-label"><Plane size={20} aria-hidden="true"/><bdi>{airport}</bdi></div>
  <h2 id="east-africa-air-title">{air.title}</h2>
  <div className="east-africa-air-intro">
   <p>{air.body}</p>
   <figure>
    <img {...originPhotos[country]} alt={(locale==='vi'?vietnameseEastAfricaTrade:locale==='th'?thaiEastAfricaTrade:tradeCopy[locale])[country].airAlt} loading="lazy" decoding="async"/>
    <figcaption>{(locale==='vi'?vietnameseEastAfricaTrade:locale==='th'?thaiEastAfricaTrade:tradeCopy[locale]).airCaption}</figcaption>
   </figure>
  </div>
  <div className="candidate-handover">
   <article><Clock3 size={24} aria-hidden="true"/><h3>{c.timeTitle}</h3><p>{c.timeText}</p></article>
   <article><ReceiptText size={24} aria-hidden="true"/><h3>{c.rateTitle}</h3><p>{c.rateText}</p></article>
  </div>
  <div className="gulf-actions">
   <a className="gulf-cta" {...quote}>{c.quote} ↗</a>
   <a className="gulf-secondary" href={`${prefix}/services/air-freight/`}>{c.service} ↗</a>
  </div>
 </section>;
}
