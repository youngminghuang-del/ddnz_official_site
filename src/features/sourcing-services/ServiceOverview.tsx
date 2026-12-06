import { ArrowRight, ClipboardCheck, Factory, SearchCheck, Ship } from 'lucide-react';
import { canonicalSitePath } from '../../lib/notionArticleRouting';
import { navigationPath } from '../../lib/productLanguageRouting';
import { trackEvent } from '../../lib/analytics';
import type { Language } from '../../i18n/translations';
import { factoryGalleryCopy } from '../product-positioning/homeFactoryGalleryCopy';
import { entryKeywords } from '../search-intent/entry-keywords.mjs';
import { serviceOverviewCopy, type ServicePath } from './serviceOverviewCopy';
import ServicePhotoStrip, { servicePhotoDescription } from './ServicePhotoStrip';
import { servicePhotoPlacement, servicePhotos } from './servicePhotoSelection';
import { photoLabels } from './servicePhotoCopy';
import './service-overview.css';

const wholesaleQuote = '/get-a-quote/?leadGoal=Product+Sourcing&source=sourcing_services';
const supplierSearch = '/sourcing-services/supplier-search/';
const heroId = servicePhotoPlacement.hero[0][0];
const heroPhoto = servicePhotos[heroId];
const destinations = [
  { id: 'wholesale', Icon: Factory, photoSlots: [0, 1], paths: ['/products/'] },
  { id: 'supplier_search', Icon: SearchCheck, photoSlots: [2, 3], paths: [supplierSearch] },
  { id: 'existing_order', Icon: ClipboardCheck, photoSlots: [4, 5], paths: [
    '/get-a-quote/?leadGoal=Supplier+Inspection+%26+Consolidation&source=sourcing_services',
    '/sourcing-services/inspection-quality-control/',
    '/sourcing-services/consolidation-export/',
  ] },
  { id: 'freight', Icon: Ship, photoSlots: [6, 7, 8], paths: [
    '/get-a-quote/?leadGoal=Freight+Export&source=sourcing_services',
    '/services/lcl-shipping-from-china/',
    '/services/air-freight/',
    '/services/ddp-shipping-from-china/',
  ] },
] as const;

function recordServiceAction(action: ServicePath, placement: 'hero' | 'service_cards', linkIndex = 0) {
  trackEvent('service_overview_action', {
    service_action: action,
    cta_location: placement,
    action_index: linkIndex + 1,
  });
}

export default function ServiceOverview({ language }: { language: Language }) {
  const copy = serviceOverviewCopy[language];
  const href = (path: string) => canonicalSitePath(navigationPath(path, language));
  const factory = factoryGalleryCopy[language];

  return (
    <>
      <header className="service-overview-hero ddnz-ribbon-surface" aria-labelledby="service-overview-title">
        <div className="service-overview-layout">
          <div>
            <h1 id="service-overview-title">{entryKeywords[language].servicesTitle}</h1>
            <p>{copy.intro}</p>
            <div className="service-overview-actions">
              <a className="service-overview-primary" href={href(wholesaleQuote)} onClick={() => recordServiceAction('wholesale', 'hero')}>
                {copy.wholesale} <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="service-overview-secondary" href={href(supplierSearch)} onClick={() => recordServiceAction('supplier_search', 'hero')}>
                {copy.cards.supplier_search[2]}
              </a>
            </div>
          </div>
          <a className="service-overview-photo" data-service-photo-slot="hero-1" href={href('/#preview-accountability')}>
            <img
              src={heroPhoto.src}
              srcSet={heroPhoto.srcSet}
              sizes="(max-width: 600px) 76px, (max-width: 850px) 92vw, 44vw"
              width={heroPhoto.width}
              height={heroPhoto.height}
              fetchPriority="high"
              alt={servicePhotoDescription(heroId, language)}
              data-service-photo={heroId}
            />
            <span>{factory.title} <ArrowRight size={18} aria-hidden="true" /></span>
          </a>
        </div>
      </header>
      <section id="service-options" className="service-overview-options" aria-labelledby="service-options-title">
        <h2 id="service-options-title">{copy.options}</h2>
        <div className="service-overview-grid">
          {destinations.map(({ id, Icon, paths, photoSlots }) => {
            const [title, description, ...labels] = copy.cards[id];
            return (
              <article key={id} className="service-overview-card">
                <div className="service-overview-card-copy">
                  <Icon size={24} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ul>
                    {paths.map((path, linkIndex) => (
                      <li key={path}>
                        <a href={href(path)} onClick={() => recordServiceAction(id, 'service_cards', linkIndex)}>
                          {labels[linkIndex]} <ArrowRight size={16} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`service-card-photos service-card-photos--${id}`}>
                  {photoSlots.map(index => (
                    <div className="service-card-photo-group" key={index}>
                      <ServicePhotoStrip ids={servicePhotoPlacement.services[index]} slot={`services-${index + 1}`} layout="compact" />
                      {id === 'freight' && <p className="service-card-photo-label">{photoLabels[language].kind[index - 6]}</p>}
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
