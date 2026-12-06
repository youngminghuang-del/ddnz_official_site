import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DdnzPrimaryLink } from '../../components/DdnzUi';
import type { Language } from '../../i18n/translations';
import { buildQuoteHref } from '../../lib/quoteLinks';
import { trackEvent } from '../../lib/utils';
import { consolidationShippingCopy } from './consolidationShippingCopy';

export default function ConsolidationShipping({ language, prefix }: { language: Language; prefix: string }) {
  const { heading, intro, warehouse, sea, air } = consolidationShippingCopy[language];
  const seaQuote = buildQuoteHref({ intent: 'Freight Export', language, source: 'lcl_shipping' });
  const airQuote = buildQuoteHref({ intent: 'Freight Export', language, source: 'air_freight' });
  const lclQuote = language === 'zh' || language === 'en'
    ? seaQuote + '&freightRoute=1&shipmentType=LCL'
    : seaQuote;

  return (
    <section id="consolidation-shipping" className="scroll-mt-24 border-b border-slate-200 bg-[#f6f7f9] py-10 sm:py-14" aria-labelledby="consolidation-shipping-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="consolidation-shipping-title" className="text-2xl font-black sm:text-3xl">{heading}</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">{intro}</p>

        <div id="warehouse-repacking" className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
          <h3 className="text-xl font-bold">{warehouse.title}</h3>
          <ol className="mt-3 grid gap-3 lg:grid-cols-3">
            {warehouse.steps.map((step, index) => (
              <li key={step} className="flex gap-3 border-t border-slate-200 pt-3 text-sm leading-6 text-slate-700">
                <span className="shrink-0 font-bold text-[var(--ddnz-purple-strong)]">{index + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
          <article id="ocean-lcl" className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
            <h3 className="text-xl font-bold">{sea.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-700">{sea.fit}</p>
            <p className="mt-3 text-sm leading-6 text-slate-700">{sea.pricing}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <DdnzPrimaryLink
                to={lclQuote}
                tracking
                onClick={() => trackEvent('quote_click', { cta_location: 'consolidation_ocean_lcl', lead_goal: 'Freight Export' })}
              >
                {sea.quote}
              </DdnzPrimaryLink>
              <Link to={prefix + '/services/lcl-shipping-from-china/'} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--ddnz-purple-strong)] underline underline-offset-4">
                {sea.guide} <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article id="air-replenishment" className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
            <h3 className="text-xl font-bold">{air.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-700">{air.fit}</p>
            <dl className="mt-4 grid gap-x-4 gap-y-3 sm:grid-cols-2">
              {air.examples.map(([category, detail]) => (
                <div key={category} className="border-t border-slate-200 pt-2">
                  <dt className="text-sm font-bold">{category}</dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-700">{detail}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-6 text-slate-700">
              {air.checks.map(check => <li key={check}>{check}</li>)}
            </ul>
            <div className="mt-4">
              <DdnzPrimaryLink
                to={airQuote}
                tracking
                onClick={() => trackEvent('quote_click', { cta_location: 'consolidation_air_replenishment', lead_goal: 'Freight Export' })}
              >
                {air.quote}
              </DdnzPrimaryLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
