import MarketCalculatorLinks from '../../landed-cost/MarketCalculatorLinks';
import CountryBuyerGuide, { countryBuyerGuide } from './CountryBuyerGuide';
import { CountryGatewayMap } from '../../../components/FreightRouteMap';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';
import { ThaiBreadcrumbs } from '../../thai-preview/pageIdentity';
import { thaiRoutes } from '../../thai-preview/routes.mjs';
import { egyptCopy } from './egyptCopy';
import EgyptPlanningSections from './EgyptPlanningSections';
import { egyptPlanningLocales } from './egyptPlanningLocales';

const photos = [
  ['/images/freight/route-photo-stories/ar-consolidation-760.webp', '/images/freight/route-photo-stories/ar-consolidation-384.webp'],
  ['/images/operations/warehouse-barcode-scan-candid-v1.webp'],
  ['/images/operations/container-loading-forklift-wide-v1.webp'],
] as const;

export default function EgyptFreightContent({ locale }: { locale: keyof typeof egyptCopy }) {
  const c = egyptCopy[locale];
  const arabic = locale === 'ar';
  const thai = locale === 'th';
  const localized = egyptPlanningLocales.th;
  const planning = thai ? localized : egyptCopy[locale];
  const prefix = thai ? '/th' : arabic ? '/ar' : '';
  const seaPath = prefix + '/services/sea-freight/';
  const quote = (index: 0 | 1) => quoteLinkProps(prefix + '/get-a-quote/?' + new URLSearchParams({
    leadGoal: 'Freight Export',
    source: 'international_country',
    destinationText: c.quotes[index][2],
    notes: c.quotes[index][3],
    ...(!arabic && { shipmentType: 'LCL', freightRoute: '1', deliveryScope: index === 0 ? 'terminal' : 'warehouse' }),
  }));
  const buyerGuide = countryBuyerGuide('egypt', locale);
  const chapters = [['quotation', c.quoteNav], ['cost-transit', planning.costsNav], ['delivery-time', planning.transit.nav], ['preparation', c.documentsNav], ['route-photos', c.photoTitle]] as const;
  const guide = buyerGuide && <CountryBuyerGuide country="egypt" locale={locale} prefix={prefix}/>;
  const pickupLabel = planning.pickupCta;
  const warehouseLabel = planning.warehouseCta;

  return <main id="main-content" lang={locale} dir={arabic ? 'rtl' : 'ltr'} className="country-editorial gulf-page candidate-freight" data-country-cargo-planning="egypt">
    <div className="gulf-wrap">
      {thai ? <ThaiBreadcrumbs route={thaiRoutes.egypt} className="gulf-breadcrumb" /> : <nav className="gulf-breadcrumb" aria-label={arabic ? 'مسار التنقل' : 'Breadcrumb'} data-freight-breadcrumb>
        <a href={prefix + '/'}>{arabic ? 'الرئيسية' : 'Home'}</a>
        <span aria-hidden="true"> / </span>
        <a href={seaPath}>{arabic ? 'الشحن البحري' : 'Sea freight'}</a>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{c.name}</span>
      </nav>}
      <header className="gulf-hero">
        <div className="gulf-hero-copy">
          <h1>{c.title}</h1>
          <p className="gulf-lede">{c.intro}</p>
          <div className="gulf-actions">
            <a className="gulf-cta" {...quote(1)}>{warehouseLabel} <span aria-hidden="true">↗</span></a>
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              <a className="gulf-secondary" href="#cost-transit">{planning.costsNav} <span aria-hidden="true">↓</span></a>
              <a className="gulf-secondary" href="#delivery-time">{planning.transit.nav} <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
        <div className="candidate-hero-map"><CountryGatewayMap country="egypt" locale={locale} destination={c.name}/></div>
      </header>
      <nav className="gulf-chapters" aria-label={thai ? 'หัวข้อในหน้านี้' : arabic ? 'أقسام الصفحة' : 'On this page'}>
        {chapters.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        {buyerGuide && <a href="#quote-planning">{buyerGuide.nav}</a>}
      </nav>
      <MarketCalculatorLinks country="egypt" locale={locale} />
      <section id="quotation" className="gulf-section">
        <h2>{c.quoteTitle}</h2>
        <div className="candidate-handover">
          {([0, 1] as const).map(i => <article key={i}>
            <h3>{c.quotes[i][0]}</h3>
            <p>{c.quotes[i][1]}</p>
            <a className="gulf-secondary" {...quote(i)}>{i === 0 ? pickupLabel : warehouseLabel} <span aria-hidden="true">↗</span></a>
          </article>)}
        </div>
      </section>
      <EgyptPlanningSections copy={planning}/>
      {guide}
      <section id="preparation" className="gulf-section">
        <h2>{c.docsTitle}</h2>
        <div className="candidate-document-flow">
          {c.documents.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
        <div className="candidate-related">
          <a href={thai ? "https://www.nafeza.gov.eg/web/m/docs-af091d8b410cfab6e59c5bd4a4ee04b32e6703fb968a65564f036fa8.pdf" : "https://www.nafeza.gov.eg/en/faq/What%20is%20the%20Freight%20forwarder%20role%20in%20ACI%20process%20%3F/153"}>{c.reference} <span aria-hidden="true">↗</span></a>
          <a href="/ar/blog/china-egypt-lcl-cost-acid/" hrefLang="ar">{thai ? localized.articleLabel : c.article} <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section id="route-photos" className="gulf-section">
        <h2>{c.photoTitle}</h2>
        <div className="candidate-photo-grid grid gap-4 sm:grid-cols-3">
          {photos.map(([src, small], i) => <figure key={src} className="m-0">
            <img className="aspect-[4/3] w-full rounded-xl object-cover" src={src} srcSet={small ? small + ' 384w, ' + src + ' 760w' : undefined} sizes={small ? '(min-width: 640px) 30vw, 100vw' : undefined} alt={c.photos[i][0]} loading="lazy" decoding="async"/>
            <figcaption className="pt-2">{c.photos[i][1]}</figcaption>
          </figure>)}
        </div>
      </section>
      <section className="gulf-section candidate-final">
        <h2>{c.finalTitle}</h2><p>{c.finalText}</p><p data-freight-provider>{c.provider}</p>
        <a className="gulf-cta" {...quote(1)}>{warehouseLabel} <span aria-hidden="true">↗</span></a>
      </section>
    </div>
  </main>;
}
