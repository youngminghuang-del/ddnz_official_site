import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { thaiInternalLink } from '../thai-preview/routes.mjs';
import { DdnzPrimaryLink } from '../../components/DdnzUi';
import type { SourcingServiceLocale } from './copy';
import { buildQuoteHref } from '../../lib/quoteLinks';
import { trackEvent } from '../../lib/utils';
import { consolidationShippingCopy } from './consolidationShippingCopy';
import { servicePhotoDescription } from './ServicePhotoStrip';
import { servicePhotos, type ServicePhotoId } from './servicePhotoSelection';
import './consolidation-shipping.css';

const seaPhotoAlt: Record<SourcingServiceLocale, string> = {
  th: 'กำลังบรรจุลังไม้และพาเลตเข้าตู้สินค้ารวมแบบ LCL',
  en: 'Crates and pallets being loaded into a shared shipping container',
  zh: '木箱和托盘货正在装入海运拼箱集装箱',
  es: 'Cajones y palés durante la carga de un contenedor compartido',
  fr: 'Caisses et palettes en cours de chargement dans un conteneur partagé',
  ru: 'Ящики и палеты при загрузке сборного контейнера',
  ar: 'صناديق ومنصات أثناء تحميل حاوية شحن مشتركة',
  pt: 'Caixas e paletes durante o carregamento de um contêiner compartilhado',
  tr: 'Parsiyel yük konteynerine yüklenen sandık ve paletler',
};

const airPhotoLocation: Record<SourcingServiceLocale, string> = {
  th: 'การบรรทุกสินค้าทางอากาศที่นครโฮจิมินห์',
  en: 'Air cargo loading in Ho Chi Minh City',
  zh: '胡志明市机场空运装机现场',
  es: 'Carga aérea en Ciudad Ho Chi Minh',
  fr: 'Chargement aérien à Hô Chi Minh-Ville',
  ru: 'Погрузка авиагруза в Хошимине',
  ar: 'تحميل الشحن الجوي في مدينة هو تشي منه',
  pt: 'Carregamento aéreo na Cidade de Ho Chi Minh',
  tr: 'Ho Chi Minh şehrinde hava kargo yüklemesi',
};

function ServiceFieldPhoto({ id, language }: { id: ServicePhotoId; language: SourcingServiceLocale }) {
  const photo = servicePhotos[id];
  return (
    <img src={photo.src} srcSet={photo.srcSet}
      sizes="(max-width: 899px) calc(100vw - 32px), (max-width: 1280px) 47vw, 544px"
      width={photo.width} height={photo.height} alt={servicePhotoDescription(id, language)}
      loading="lazy" decoding="async" />
  );
}

export default function ConsolidationShipping({ language, prefix }: { language: SourcingServiceLocale; prefix: string }) {
  const { heading, intro, warehouse, sea, air } = consolidationShippingCopy[language];
  const seaQuote = buildQuoteHref({ intent: 'Freight Export', language, source: 'lcl_shipping' });
  const airQuote = buildQuoteHref({ intent: 'Freight Export', language, source: 'air_freight' });
  const lclQuote = language === 'zh' || language === 'en' || language === 'th'
    ? seaQuote + '&freightRoute=1&shipmentType=LCL'
    : seaQuote;

  return (
    <section id="consolidation-shipping" className="consolidation-shipping" aria-labelledby="consolidation-shipping-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="consolidation-shipping-intro">
          <h2 id="consolidation-shipping-title">
            {heading.split('\n').map(phrase => <span key={phrase}>{phrase}</span>)}
          </h2>
          <p>{intro}</p>
        </header>

        <article id="warehouse-repacking" className="consolidation-story">
          <h3>{warehouse.title}</h3>
          <figure className="consolidation-story-photo">
            <ServiceFieldPhoto id="25" language={language} />
          </figure>
          <ol className="consolidation-story-body consolidation-repack-steps">
            {warehouse.steps.map((step, index) => (
              <li key={step}>
                <span aria-hidden="true">{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </article>

        <article id="ocean-lcl" className="consolidation-story consolidation-story--sea">
          <h3>{sea.title}</h3>
          <figure className="consolidation-story-photo">
            <img src="/media/lcl-20260920/loading-in-progress.webp" width={1200} height={1547} alt={seaPhotoAlt[language]}
              loading="lazy" decoding="async" />
          </figure>
          <div className="consolidation-story-body">
            <p>{sea.fit}</p>
            <p>{sea.pricing}</p>
            <div className="consolidation-story-actions">
              <DdnzPrimaryLink
                to={lclQuote} reloadDocument={language === 'th'}
                tracking
                onClick={() => trackEvent('quote_click', { cta_location: 'consolidation_ocean_lcl', lead_goal: 'Freight Export' })}
              >
                {sea.quote}
              </DdnzPrimaryLink>
              <Link to={language === 'th' ? thaiInternalLink('/services/lcl-shipping-from-china/').href : prefix + '/services/lcl-shipping-from-china/'} reloadDocument={language === 'th'} hrefLang={language === 'th' ? 'th' : undefined} className="consolidation-guide-link">
                {sea.guide} <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        <article id="air-replenishment" className="consolidation-story consolidation-story--air">
          <h3>{air.title}</h3>
          <figure className="consolidation-story-photo">
            <ServiceFieldPhoto id="41" language={language} />
            <figcaption>{airPhotoLocation[language]}</figcaption>
          </figure>
          <div className="consolidation-story-body">
            <p>{air.fit}</p>
            <ul className="consolidation-air-checks">
              {air.checks.map(check => <li key={check}>{check}</li>)}
            </ul>
          </div>
          <div className="consolidation-air-examples">
            <dl>
              {air.examples.map(([category, detail]) => (
                <div key={category}>
                  <dt>{category}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
            <DdnzPrimaryLink
              to={airQuote} reloadDocument={language === 'th'}
              tracking
              onClick={() => trackEvent('quote_click', { cta_location: 'consolidation_air_replenishment', lead_goal: 'Freight Export' })}
            >
              {air.quote}
            </DdnzPrimaryLink>
          </div>
        </article>
      </div>
    </section>
  );
}
