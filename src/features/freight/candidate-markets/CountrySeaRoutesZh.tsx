import { ArrowUpRight, ChevronDown, Globe2 } from 'lucide-react';
import { FreightSectionMark } from '../FreightSectionVisual';
import { candidateInfo, candidatePath, type CandidateCountry } from './model';

const groups: readonly { label: string; countries: readonly (readonly [country: CandidateCountry, flag: string])[] }[] = [
  { label: '北美', countries: [['canada', 'ca'], ['united-states', 'us']] },
  { label: '大洋洲', countries: [['australia', 'au'], ['new-zealand', 'nz']] },
  { label: '东亚', countries: [['japan', 'jp'], ['south-korea', 'kr']] },
  {
    label: '东南亚',
    countries: [['vietnam', 'vn'], ['malaysia', 'my'], ['singapore', 'sg'], ['thailand', 'th'], ['indonesia', 'id'], ['philippines', 'ph']],
  },
  { label: '南亚', countries: [['sri-lanka', 'lk']] },
  { label: '欧洲', countries: [['italy', 'it'], ['belgium', 'be'], ['poland', 'pl'], ['sweden', 'se'], ['turkey', 'tr']] },
  { label: '非洲', countries: [['egypt', 'eg'], ['morocco', 'ma'], ['kenya', 'ke'], ['tanzania', 'tz'], ['uganda', 'ug'], ['south-africa', 'za']] },
];

export default function CountrySeaRoutesZh() {
  return (
    <section className="freight-wrap freight-section freight-routes" id="country-sea-routes" aria-labelledby="country-sea-routes-title">
      <link rel="stylesheet" href="/media/freight-20260918/freight-destinations.css" precedence="freight-intent" />
      <div className="freight-routes-heading">
        <div>
          <h2 id="country-sea-routes-title"><FreightSectionMark icon={Globe2} />按目的地查看海运路线</h2>
          <p>选择国家查看航线、港口和当地交付说明。</p>
        </div>
      </div>
      <div className="freight-route-slides">
        {groups.map(({ label, countries }, index) => (
          <details className="freight-route-slide group" key={label} name="sea-destination-region" open={index === 0}>
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2">
              {label}
              <ChevronDown className="shrink-0 transition-transform group-open:rotate-180" size={19} aria-hidden="true" />
            </summary>
            <ul className="pb-1" style={{ minBlockSize: 0 }}>
              {countries.map(([country, flag]) => (
                <li key={country}>
                  <a href={candidatePath(country, 'zh')}>
                    <span aria-hidden="true" className="freight-destination-flag"
                      style={{ backgroundImage: `url(/images/flags/sea-destinations/${flag}.svg)` }} />
                    <span>{candidateInfo(country, 'zh').name}</span>
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
