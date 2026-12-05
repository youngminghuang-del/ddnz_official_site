import type { Language } from '../../i18n/translations';
import { useLanguage } from '../../contexts/LanguageContext';
import { servicePhotos, type ServicePhotoId } from './servicePhotoSelection';
import { photoLabels, servicePhotoAlt } from './servicePhotoCopy';

const alternateLanguages = { es: 0, fr: 1, ru: 2, ar: 3, pt: 4, tr: 5 } as const;
const photoSources: Partial<Record<ServicePhotoId, { path: string; credit?: string }>> = {
  '40': { path: '/how-we-work/' },
  '41': { path: 'https://www.pexels.com/photo/boxes-being-loaded-onto-an-airplane-9749472/', credit: 'Ethan Nguyen / Pexels' },
  '42': { path: '/blog/china-central-asia-road-vs-rail/#photo-f' },
  '43': { path: '/blog/ramadan-2027-gulf-stock-china-sea-air-shipping/#image-d' },
  '52': { path: '/blog/magsafe-ring-stand-sourcing-four-sample-comparison/' },
  '54': { path: '/zh-cn/services/ddp-shipping-from-china/' },
  '56': { path: '/zh-cn/services/ddp-shipping-from-china/' },
};

export function servicePhotoDescription(id: ServicePhotoId, language: Language) {
  return language === 'en' || language === 'zh'
    ? servicePhotos[id][language]
    : servicePhotoAlt[id][alternateLanguages[language]];
}

export default function ServicePhotoStrip({ ids, slot, layout = 'standard' }: {
  ids: readonly ServicePhotoId[];
  slot: string;
  layout?: 'standard' | 'compact' | 'reference' | 'wide';
}) {
  const { language } = useLanguage();
  const labels = photoLabels[language];
  const sizes = layout === 'compact'
    ? '(max-width: 640px) 46vw, (max-width: 980px) 26vw, 250px'
    : layout === 'wide'
      ? '(max-width: 760px) 92vw, 640px'
      : ids.length > 1
        ? '(max-width: 640px) 46vw, (max-width: 1080px) 30vw, 440px'
        : '(max-width: 640px) 92vw, (max-width: 1000px) 44vw, 480px';

  return <div className={`service-photo-strip service-photo-strip--${layout}`} data-service-photo-slot={slot} data-photo-count={ids.length}>
    {ids.map(id => {
      const photo = servicePhotos[id];
      const description = servicePhotoDescription(id, language);
      const source = photoSources[id];
      const document = id === '40' || id === '52';
      const image = <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} width={photo.width} height={photo.height}
        alt={description} loading="lazy" decoding="async" className="service-photo-frame" data-service-photo={id} />;
      return <figure key={id} className={document ? 'service-photo-figure service-photo-figure--document' : 'service-photo-figure'}>
        {document ? <a href={photo.src} target="_blank" rel="noopener" aria-label={`${labels.open} · ${description}`}>{image}</a> : image}
        {source && <figcaption>{source.credit && <>{source.credit} · </>}<a href={source.path}>{labels.source}</a></figcaption>}
      </figure>;
    })}
  </div>;
}
