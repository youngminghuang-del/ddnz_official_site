import { ArrowUpRight } from 'lucide-react';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';
import { buyerGuideSources, countryBuyerGuideCopy, type BuyerGuide, type BuyerGuideCountry } from './countryBuyerGuideCopy';

export function countryBuyerGuide(country: string, locale: string): BuyerGuide | undefined {
  if (!Object.hasOwn(countryBuyerGuideCopy, country)) return;
  const guides: Partial<Record<string, BuyerGuide>> = countryBuyerGuideCopy[country as BuyerGuideCountry];
  return Object.hasOwn(guides, locale) ? guides[locale] : undefined;
}

export default function CountryBuyerGuide({ country, locale, prefix }: {
  country: string;
  locale: string;
  prefix: string;
}) {
  const copy = countryBuyerGuide(country, locale);
  if (!copy) return null;
  const { label, destination, notes, shipmentType } = copy.quote;
  const context = new URLSearchParams({
    leadGoal: 'Freight Export',
    source: 'international_country',
    freightRoute: '1',
    deliveryScope: 'warehouse',
    destinationText: destination,
    notes,
    ...(shipmentType && { shipmentType }),
  });
  return (
    <section id="quote-planning" className="gulf-section" aria-labelledby="quote-planning-title" data-buyer-quote-guide={country}>
      <h2 id="quote-planning-title">{copy.title}</h2>
      <p>{copy.intro}</p>
      <div className="candidate-mode-grid">
        {copy.cards.map(([heading, answer]) => (
          <article key={heading}><h3>{heading}</h3><p>{answer}</p></article>
        ))}
      </div>
      <p className="gulf-actions mt-6">
        <a className="gulf-cta" data-buyer-guide-quote {...quoteLinkProps(prefix + '/get-a-quote/?' + context)}>
          {label} <ArrowUpRight size={17} aria-hidden="true"/>
        </a>
      </p>
      <div className="candidate-related">
        <a href={buyerGuideSources[country as BuyerGuideCountry]}>{copy.reference} <span aria-hidden="true">↗</span></a>
        {copy.article && <a href="/tr/blog/china-ambarli-lcl-pallet-volume/">{copy.article} <span aria-hidden="true">↗</span></a>}
      </div>
    </section>
  );
}
