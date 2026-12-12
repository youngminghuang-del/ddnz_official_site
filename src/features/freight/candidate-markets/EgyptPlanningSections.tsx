import type { EgyptPlanningCopy } from './egyptPlanningLocales';

const costPhotos = [
  { src: '/images/operations/warehouse-receiving-count-candid-v1.webp', position: '50% 64%' },
  { src: '/images/posts/china-new-york-new-jersey-lcl-christmas-pickup/forklift-unpacking-ocean-container.jpg', position: '50% 55%' },
  { src: '/images/operations/central-asia-wheel-hub-case-truck.webp', position: '50% 37%' },
] as const;

const egyptMarketRateSource = 'https://ddplink.com/blog/sea-shipping-from-china-to-egypt/';
const egyptSailingSources = [
  'https://www.cma-cgm.com/ebusiness/schedules/voyage/export-pdf?fileType=pdf&searchMode=NextService&voyageReference=PHX080W19',
  'https://www.cma-cgm.com/ebusiness/schedules/voyage/export-pdf?fileType=pdf&voyageReference=PHX000W19',
] as const;

export default function EgyptPlanningSections({ copy }: { copy: EgyptPlanningCopy }) {
  const { rateExample, sailingExample, transit, costPhotoAlts } = copy;
  return <>
      <section id="cost-transit" className="gulf-section">
        <h2>{copy.costTitle}</h2>
        <aside data-egypt-rate-example className="rounded-xl border border-[#d8cce2] bg-[#f4f1f6] p-5 sm:p-6">
          <h3>{rateExample.title}</h3>
          <div className="mb-3 mt-2 flex flex-wrap items-baseline gap-x-2">
            <bdi dir="ltr" className="text-3xl font-bold tabular-nums text-[var(--ddnz-ink)]">100–140</bdi>
            <span className="font-semibold">{rateExample.unit}</span>
          </div>
          <p>{rateExample.detail}</p>
          <a href={egyptMarketRateSource}>{rateExample.source} <span aria-hidden="true">↗</span></a>
        </aside>
        <div className="candidate-mode-grid">
          {copy.costs.map(([title, text], i) => <article key={title}>
            <img
              src={costPhotos[i].src}
              alt={costPhotoAlts[i]}
              width={560}
              height={315}
              loading="lazy"
              decoding="async"
              className="mb-4 aspect-video w-full rounded-lg object-cover"
              style={{ objectPosition: costPhotos[i].position }}
            />
            <h3>{title}</h3><p>{text}</p>
          </article>)}
        </div>
      </section>
      <section id="delivery-time" className="gulf-section" aria-labelledby="egypt-delivery-time-title">
        <h2 id="egypt-delivery-time-title">{transit.title}</h2>
        <p>{transit.lead}</p>
        <aside data-egypt-sailing-example className="rounded-xl border border-[#d8cce2] bg-[#f4f1f6] p-5 sm:p-6">
          <h3>{sailingExample.title}</h3>
          <div className="mb-3 mt-2 flex flex-wrap items-baseline gap-x-2">
            <bdi dir="ltr" className="text-3xl font-bold tabular-nums text-[var(--ddnz-ink)]">28–35</bdi>
            <span className="font-semibold">{sailingExample.unit}</span>
          </div>
          <p>{sailingExample.detail}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {egyptSailingSources.map((href, i) => <a key={href} href={href}>{sailingExample.sourceLabels[i]} <span aria-hidden="true">↗</span></a>)}
          </div>
        </aside>
        <div className="candidate-document-flow">
          {transit.stages.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>
  </>;
}
