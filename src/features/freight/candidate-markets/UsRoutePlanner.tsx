import {useState} from 'react';
import {ArrowRight, ArrowDown} from 'lucide-react';
import {localizedPacificPort} from '../locales/index.mjs';
import type {quoteLinkProps} from '../../../lib/quoteLinkPolicy.mjs';
import type {CandidateLocale} from './model';
import { thaiUsRoutes,thaiUsPortNames } from './us-th';
import { vietnameseUsRoutes } from './us-vi';
import routeCopy from './usRouteCopy.json';
import { getUsLaneNav } from '../us-lanes/laneNav';

const oceanLaneByRegion = { west: 'california', east: 'newYork', gulf: 'houston' };

const destinations = {
 west: ['LOS ANGELES', 'LONG BEACH'],
 east: ['NEW YORK / NEW JERSEY', 'SAVANNAH'],
 gulf: ['HOUSTON'],
 inland: ['CHICAGO'],
} as const;
const routes = ['west', 'east', 'gulf', 'inland'] as const;

export function UsRouteNavigation({locale}: {locale: CandidateLocale | 'th' | 'vi'}) {
 const copy = (locale==='vi'?vietnameseUsRoutes:locale==='th'?thaiUsRoutes:routeCopy[locale]);
 return <nav className="candidate-us-route-navigation" aria-label={copy.heading}>
  {routes.map(route => <a key={route} href={`#us-${route}`}>{copy.routes[route][0]} <ArrowDown size={13} aria-hidden="true"/></a>)}
 </nav>;
}

export function UsRoutePlanner({locale, countryName, quoteFor}: {
 locale: CandidateLocale | 'th' | 'vi';
 countryName: string;
 quoteFor: (destination: string, notes: string) => ReturnType<typeof quoteLinkProps>;
}) {
 const copy = (locale==='vi'?vietnameseUsRoutes:locale==='th'?thaiUsRoutes:routeCopy[locale]);
 const [preference, setPreference] = useState('both');
 const laneLinks = getUsLaneNav(locale);
 const lax = laneLinks.find(lane => lane.id === 'lax');
 const preferenceLabel = preference === 'both' ? copy.compareBoth : copy.modes[Number(preference)][0];
 return <section id="us-routes" className="gulf-section candidate-us-routes" aria-labelledby="us-routes-title">
  <h2 id="us-routes-title">{copy.heading}</h2>
  <label className="candidate-us-route-preference">
   {copy.preference}
   <select value={preference} onChange={event => setPreference(event.target.value)}>
    <option value="both">{copy.compareBoth}</option>
    {copy.modes.map(([title], index) => <option key={title} value={index}>{title}</option>)}
   </select>
  </label>
  <div className="candidate-us-route-grid">
   {routes.map(route => {
    const [title, area, description] = copy.routes[route];
    const detail = route === 'inland' ? undefined : laneLinks.find(lane => lane.id === oceanLaneByRegion[route]);
    return <article key={route} id={`us-${route}`} aria-labelledby={`us-${route}-title`}>
     <h3 id={`us-${route}-title`}>{title}</h3>
     <p className="candidate-us-route-area">{area}</p>
     <p>{description}</p>
     <div className="candidate-us-route-actions">
      {destinations[route].map(port => {
       const name = locale==='th'?thaiUsPortNames[port]:localizedPacificPort(port, locale==='vi'?'en':locale);
       const quote = quoteFor(`${countryName} · ${name}`, `${title}\n${description}\n${copy.preference} – ${preferenceLabel}`);
       return <a key={port} className="candidate-scenario-cta" data-us-route-quote={route} {...quote}>
        <span>{copy.ask} <bdi>{name}</bdi></span><ArrowRight className="candidate-direction" size={16} aria-hidden="true"/>
       </a>;
      })}
     </div>
     {detail && <a className="candidate-scenario-detail" href={detail.href} data-us-lane-link data-native-navigation>{detail.label} <ArrowRight size={15} aria-hidden="true" /></a>}
    </article>;
   })}
  </div>
  {lax && <p className="candidate-us-transit-next">
    <a href={lax.href} data-us-lane-link data-native-navigation>{lax.label} <ArrowRight size={15} aria-hidden="true" /></a>
  </p>}
  <div className="candidate-us-sailing-comparison">
   <h3>{copy.comparison}</h3>
   <dl>{copy.modes.map(([title, description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
  </div>
 </section>;
}
