import {Clock3, Ship} from 'lucide-react';
import {candidateLanguage, type CandidateLocale} from './model';
import { thaiUsEvidence,thaiUsPortNames } from './us-th';
import evidence from './usEvidenceCopy.json';
import {localizedPacificPort} from '../locales/index.mjs';

const indexDate = '2026-12-03';
const drewry = 'https://www.drewry.co.uk/maritime-research-opinion-browser/world-container-index-assessed-by-drewry';
const csl = 'https://www.cslglobe.com/ship-to-usa/#available-fcl-sailings-and-rates';
const eastSchedule = 'https://www.cma-cgm.com/assets/public/documents/CBX_2.pdf';

const samples = [
 {
  port: 'LOS ANGELES', origin: 'yantian', time: '13–21', tariff: 6696,
  source: 'CMA CGM', url: 'https://www.cma-cgm.com/assets/public/documents/08%20HUASHENG%20FEEDER-HONG%20KONG%20via%20YANTIAN%20to%20USWC%20%26%20GULF%20_3.pdf?VersionId=Dcy4yPIxiTyzvatoWLl0q7_EguBCFSXQ',
 },
 {
  port: 'LONG BEACH', origin: 'xiamen', time: '17–18', quarterRate: 5200,
  source: 'CMA CGM · YANGTSE', url: 'https://www.cma-cgm.com/ebusiness/schedules/line-services/schedules/YANGTSE?Direction=Next&LastPageIndex=0',
 },
 {port: 'NEW YORK / NEW JERSEY', origin: 'shanghai', time: '34', tariff: 7405, source: 'CMA CGM · CBX', url: eastSchedule},
 {port: 'SAVANNAH', origin: 'shanghai', time: '41', quarterRate: 7000, source: 'CMA CGM · CBX', url: eastSchedule},
 {
  port: 'HOUSTON', origin: 'yantian', time: '27–28', quarterRate: 6400, source: 'CMA CGM · GMXP',
  url: 'https://www.cma-cgm.com/ebusiness/schedules/line-services/exportserviceschedules?ScheduleCode=GMXP&ScheduleName=Gulf+of+Mexico+Express+%28GMXP%29',
 },
 {
  port: 'CHICAGO', origin: 'losAngeles', time: '78', railOnly: true,
  quarterRate: 7700, source: 'BNSF · Expedited',
  url: 'https://intermodal.bnsf.com/ship-with-bnsf/intermodal/faq.page',
 },
] as const;

export function UsFreightReference({locale}: {locale: CandidateLocale | 'th'}) {
 const c = (locale==='th'?thaiUsEvidence:evidence[locale]);
 const number = new Intl.NumberFormat((locale==='th'?'th':candidateLanguage(locale)));
 return <div data-us-freight-reference>
  <p>{c.lead}</p>
  <div className="candidate-us-freight-samples">
   {samples.map(sample => {
    const port = locale==='th'?thaiUsPortNames[sample.port]:localizedPacificPort(sample.port, locale);
    const railOnly = 'railOnly' in sample;
    return <article key={sample.port} data-us-rate-sample={sample.port}>
     <h3>{port}</h3>
     <dl>
      <div><dt><Clock3 size={17} aria-hidden="true"/>{railOnly ? c.rail : c.ocean}</dt>
       <dd><strong><bdi>{sample.time}</bdi> {railOnly ? c.hours : c.days}</strong>
        <span>{c.origins[sample.origin]} → {port}</span>
        <a href={sample.url}>{sample.source} ↗</a>
       </dd>
      </div>
      <div><dt><Ship size={17} aria-hidden="true"/>{'quarterRate' in sample ? c.quarterRate : c.price}</dt>
       <dd>{'tariff' in sample ? <>
        <strong><bdi>USD {number.format(sample.tariff)}</bdi> <small>{c.unit}</small></strong>
        <span>{c.origins.shanghai} → {sample.port === 'NEW YORK / NEW JERSEY' ? c.origins.newYork : port}</span>
        <span><a href={drewry}>Drewry WCI ↗</a> · <time dateTime={indexDate}>{indexDate}</time></span>
       </> : <>
        <strong><bdi>USD {number.format(sample.quarterRate)}</bdi> <small>40HQ</small></strong>
        <span>{c.origins.ningbo} → {port}</span>
        <a href={csl}>CSL ↗</a>
       </>}</dd>
      </div>
     </dl>
    </article>;
   })}
  </div>
  <p className="candidate-market-sample">{c.scope}</p>
 </div>;
}
