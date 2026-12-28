import { ThaiFactories } from '../DoorQuote';
import { thaiShipping } from './thailandBuyerLocales';
import { ArrowRight } from 'lucide-react';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';
import { thailandPriceCopy, thailandPrices, type ThailandPriceLocale, type ThailandPriceStrings } from './thailandPriceCopy';
import { thailandShippingSearch } from './thailandShippingSearch';

const photos = {
  'sea-ddp': '/images/freight/thailand-price-cards/yantian-container.webp',
  'road-bulky': '/images/freight/route-photo-stories/kg-road-loading-384.webp',
  'road-heavy': '/images/freight/route-photo-stories/tj-forklift-transfer-384.webp',
  'sea-parcel': '/images/freight/thailand-price-cards/carton-measurement.webp',
  'parcel-consolidation': '/images/freight/route-photo-stories/door-carton-count-384.webp',
};

export function ThailandShippingPrices({ locale }: { locale: ThailandPriceLocale }) {
  const copy: ThailandPriceStrings = thailandPriceCopy[locale];
  const extra = locale === 'zh' || locale === 'en' || locale === 'th' ? null : thaiShipping[locale];
  const amounts = new Intl.NumberFormat(locale === 'zh' ? 'zh-CN' : locale);
  const prefix = locale === 'en' ? '' : locale === 'zh' ? '/zh-cn' : '/' + locale;

  const cards = thailandPrices.map(({ id, prices, unit, ddp, land }, index) => {
    const service = copy.services[id];
    const labels = id === 'sea-parcel' ? copy.parcel : id === 'parcel-consolidation' ? copy.consolidation : copy.standard;
    const params = new URLSearchParams({
      leadGoal: 'Freight Export',
      source: land ? 'land_door_delivery' : id === 'parcel-consolidation' ? 'warehouse_services' : 'thailand_freight',
      destinationText: ddp ? copy.bangkok : copy.thailand,
      notes: service.title + ' · ' + copy.units[unit],
      entryPage: prefix + '/shipping-from-china-to-thailand/',
      freightPreference: land ? 'Land' : id === 'parcel-consolidation' ? 'Warehouse' : 'Sea',
      freightRoute: '1',
      ...(ddp ? { deliveryScope: 'door', deliveryAssessment: '1', deliveryTerms: 'DDP' } : {}),
    });

    return (
      <article key={id} data-thailand-shipping-price={id} className="th-price-card">
        <header className="flex items-start gap-3">
          <img src={photos[id]} alt={thailandShippingSearch[locale].photos[index]} width={112} height={80}
            loading="lazy" decoding="async" className="th-price-photo" />
          <div className="min-w-0">
            <h3 className="text-lg font-semibold">{service.title}</h3>
            <p>{service.timing}</p>
          </div>
        </header>
        <dl className="my-3 divide-y divide-slate-200 border-y border-slate-200">
          {prices.map((price, index) => (
            <div key={labels[index]} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
              <dt>{labels[index]}</dt>
              <dd className="m-0 whitespace-nowrap"><bdi><strong>{amounts.format(price)}</strong> {copy.units[unit]}</bdi></dd>
            </div>
          ))}
        </dl>
        {land && <p className="text-sm">{copy.unloading}</p>}
        {ddp && <p className="text-sm">{copy.special}</p>}
        {service.packing && <p className="text-sm">{service.packing}</p>}
        <div className="mt-auto">
          {id === 'sea-ddp' && <a className="th-ddp-calculator" data-native-navigation href={prefix + '/tools/landed-cost-calculator/#th'}>
            {extra?.calc ?? ({zh:'按箱数和尺寸算普货运费',en:'Calculate general cargo by carton size',th:'คำนวณค่าส่งสินค้าทั่วไปจากขนาดกล่อง'} as Record<string,string>)[locale]} ↗
          </a>}
          <a {...quoteLinkProps(prefix + '/get-a-quote/?' + params)} className="candidate-scenario-cta" aria-label={copy.quote + ' · ' + service.title}>
            {copy.quote} <ArrowRight size={16} className="rtl:rotate-180" aria-hidden="true" />
          </a>
        </div>
      </article>
    );
  });

  return (
    <section id="thailand-shipping-prices" className="gulf-section candidate-market-guide" aria-labelledby="thailand-shipping-prices-title">
      <h2 id="thailand-shipping-prices-title">{copy.heading}</h2>
      <p>{copy.intro}</p>
      <div className="th-price-grid">
        {cards.slice(0, 3)}
      </div>
      <ThaiFactories locale={locale}/>
      <details className="th-parcel-rates">
        <summary>{extra?.parcel ?? ({zh:'海运小包与泰国全境集运价格',en:'Sea parcel and nationwide consolidation rates',th:'ค่าขนส่งพัสดุทางเรือและค่ารวมพัสดุส่งทั่วไทย'} as Record<string,string>)[locale]}</summary>
        <div className="th-price-grid">{cards.slice(3)}</div>
      </details>
    </section>
  );
}
