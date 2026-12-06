import { useLanguage } from '../../contexts/LanguageContext';
import { navigationPath } from '../../lib/productLanguageRouting';
import ServicePhotoStrip from '../sourcing-services/ServicePhotoStrip';
import { servicePhotoPlacement } from '../sourcing-services/servicePhotoSelection';
import { thaiInternalLink } from '../thai-preview/routes.mjs';
import { photoLabels, thaiPhotoLabels } from '../sourcing-services/servicePhotoCopy';
import { locationCopy } from './copy';
import './sourcing-locations.css';

export default function SourcingLocations({ locale }: { locale?: 'th' } = {}) {
  const { language: siteLanguage } = useLanguage();
  const language = locale === 'th' ? 'th' : siteLanguage;
  const labels = language === 'th' ? thaiPhotoLabels : photoLabels[language];
  const c = locationCopy[language];
  const paths = ['/sourcing-services/supplier-search/', '/sourcing-services/inspection-quality-control/', '/sourcing-services/consolidation-export/'];
  return <section id="sourcing-locations" className="sourcing-locations" dir={language === 'ar' ? 'rtl' : 'ltr'} aria-labelledby="sourcing-locations-title">
    <div className="sourcing-locations__story">
      <p className="sourcing-locations__eyebrow">{c.eyebrow}</p>
      <h2 id="sourcing-locations-title">{c.title}</h2>
      <p className="sourcing-locations__intro">{c.intro}</p>
      {c.paragraphs.map(text => <p key={text}>{text}</p>)}
    </div>
    <ul className="sourcing-locations__links">
      {c.links.map(([title, body], i) => <li key={title}>
        <a {...(language === 'th' ? thaiInternalLink(paths[i]) : { href: navigationPath(paths[i], language) })}><span>{title}</span><span aria-hidden="true">{language === 'ar' ? '←' : '→'}</span></a>
        <p>{body}</p>
      </li>)}
    </ul>
    <div className="sourcing-location-photos">
      <div>
        <h3>{labels.mobile}</h3>
        <ServicePhotoStrip ids={servicePhotoPlacement.locations[0]} slot="locations-1" locale={language} />
      </div>
      <div>
        <h3>{labels.kitchen}</h3>
        <ServicePhotoStrip ids={servicePhotoPlacement.locations[1]} slot="locations-2" locale={language} />
      </div>
    </div>
  </section>;
}
