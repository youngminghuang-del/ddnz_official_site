import { DoorDelivery } from '../DoorQuote';
import { ArrowUpRight } from 'lucide-react';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';
import { australia, newZealand, type FreightBrief, type OceaniaLocale } from './oceaniaCopy';

type Props = {locale: OceaniaLocale};
const candidatePrefix = (locale: OceaniaLocale) => locale === 'en' ? '' : locale === 'zh' ? '/zh-cn' : '/' + locale;
const candidatePath = (country: 'australia' | 'new-zealand', locale: OceaniaLocale) =>
  candidatePrefix(locale) + '/shipping-from-china-to-' + country + '/';
const abf = 'https://www.abf.gov.au/importing-exporting-and-manufacturing/cargo-reporting-and-transhipped-goods';

function quoteForBrief(locale: Props['locale'], {destination, notes, deliveryScope, shipmentType}: Pick<FreightBrief, 'destination' | 'notes' | 'shipmentType' | 'deliveryScope'>) {
  const query = new URLSearchParams({
    source: 'international_country', leadGoal: 'Freight Export', destinationText: destination, notes,
    ...((locale === 'ja' || locale === 'ko') && {freightPreference: 'Sea'}),
    ...(deliveryScope && {freightRoute: '1', deliveryScope}),
    ...(shipmentType && {shipmentType}),
  });
  return quoteLinkProps(candidatePrefix(locale) + '/get-a-quote/?' + query);
}

function ShipmentCards({locale, briefs}: Props & {briefs: readonly FreightBrief[]}) {
  return <div className="oceania-briefs">
    {briefs.map(brief => <article key={brief.id}>
      <img src={brief.src} alt={brief.alt} loading="lazy" decoding="async" />
      <h3>{brief.title}</h3>
      <p>{brief.detail}</p>
      <a className="candidate-scenario-cta" data-sea-delivery-quote={brief.id} {...quoteForBrief(locale, brief)}>
        {brief.action} <ArrowUpRight size={17} aria-hidden="true"/>
      </a>
    </article>)}
  </div>;
}

export function AustraliaEnquiry({locale, topic}: Props & {topic: 'port' | 'customs'}) {
  const brief = australia[locale][topic];
  return <a className="candidate-scenario-cta" data-sea-delivery-quote={brief.id} {...quoteForBrief(locale, brief)}>
    {brief.action} <ArrowUpRight size={17} aria-hidden="true"/>
  </a>;
}

export function AustraliaQuotes({locale}: Props) {
  const c = australia[locale];
  return <>
    <DoorDelivery locale={locale} country="australia"/>
    <section id="quotation" className="gulf-section">
      <h2>{c.heading}</h2>
      <ShipmentCards locale={locale} briefs={c.scenarios}/>
    </section>
  </>;
}

export function MelbourneArrival({locale}: Props) {
  const c = australia[locale];
  return <section id="arrival" className="gulf-section">
    <h2>{c.arrival}</h2>
    <p>{c.lead}</p>
    <div className="candidate-handover">
      {c.rows.map(([heading, text]) => <article key={heading}><h3>{heading}</h3><p>{text}</p></article>)}
    </div>
    <a className="candidate-scenario-cta" data-sea-delivery-quote="melbourne-storage"
      {...quoteForBrief(locale, {destination: c.scenarios[0].destination, notes: c.storageBrief})}>
      {c.storage} <ArrowUpRight size={17} aria-hidden="true"/>
    </a>
    <div className="candidate-related">
      <a href={abf + '/business-models'}>{c.docs} ↗</a>
      <a href={abf + '/cargo-reports/sea-cargo-types'}>{c.lcl} ↗</a>
      <a data-native-navigation href="/blog/foshan-wood-furniture-shipping-sydney-documents/" hrefLang="en">{c.sydney} ↗</a>
      <a data-native-navigation href="/blog/foshan-sofas-perth-40hq-loading-plan/" hrefLang="en">{c.perth} ↗</a>
      <a href={candidatePath('new-zealand', locale)}>{c.other} ↗</a>
    </div>
  </section>;
}

const lclLabels = {
  zh: '海运拼箱计费与交付', en: 'LCL charges and delivery', fr: 'Tarifs et livraison en groupage',
  es: 'Costes y entrega de carga consolidada', ru: 'Стоимость и доставка сборных грузов',
  pt: 'Frete e entrega de carga consolidada', ar: 'تكاليف الشحن الجزئي والتسليم',
  tr: 'Parsiyel yük ücretleri ve teslimat', vi: 'Cước và giao hàng lẻ', th: 'ค่าเรือและการส่งมอบสินค้าแบบไม่เต็มตู้',
};

export function AucklandFurniture({locale}: Props) {
  const c = newZealand[locale];
  return <section id="auckland-furniture" className="gulf-section">
    <h2>{c.heading}</h2>
    <p>{c.lead}</p>
    <ShipmentCards locale={locale} briefs={c.scenarios}/>
    <div className="candidate-related">
      <a data-native-navigation href="/blog/foshan-wooden-chairs-new-zealand-fumigation/" hrefLang="en">{c.reading} ↗</a>
      <a href="https://www.mpi.govt.nz/import/forest-products/wood-products/steps-to-importing-wood-products">{c.wood} ↗</a>
      <a href={candidatePrefix(locale) + '/sourcing-services/consolidation-export/'}>{c.loading} ↗</a>
      {locale !== 'ja' && locale !== 'ko' && <a href={candidatePrefix(locale) + '/services/lcl-shipping-from-china/'}>{lclLabels[locale]} ↗</a>}
      <a href={candidatePath('australia', locale)}>{c.other} ↗</a>
    </div>
  </section>;
}
