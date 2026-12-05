import { Maximize2 } from 'lucide-react';
import type { Language } from '../../i18n/translations';
import { useLanguage } from '../../contexts/LanguageContext';
import { servicePhotos, type ServicePhotoId } from './servicePhotoSelection';
import { photoLabels, servicePhotoAlt } from './servicePhotoCopy';

const alternateLanguages = { es: 0, fr: 1, ru: 2, ar: 3, pt: 4, tr: 5 } as const;
export function servicePhotoDescription(id: ServicePhotoId, language: Language) {
  return language === 'en' || language === 'zh'
    ? servicePhotos[id][language]
    : servicePhotoAlt[id][alternateLanguages[language]];
}

export default function ServicePhotoStrip({ ids, slot, layout = 'standard' }: {
  ids: readonly ServicePhotoId[];
  slot: string;
  layout?: 'standard' | 'compact' | 'reference' | 'step' | 'inset';
}) {
  const { language } = useLanguage();
  const labels = photoLabels[language];
  const sizes = {
    compact: '(max-width: 640px) 44vw, (max-width: 1000px) 23vw, 320px',
    step: '(max-width: 760px) 112px, (max-width: 1024px) 24vw, 350px',
    inset: '(max-width: 640px) 192px, 280px',
    reference: '(max-width: 640px) 84vw, 420px',
    standard: ids.length > 1
      ? '(max-width: 640px) 46vw, (max-width: 1080px) 30vw, 440px'
      : '(max-width: 640px) 92vw, (max-width: 1000px) 44vw, 480px',
  }[layout];

  return <div className={`service-photo-strip service-photo-strip--${layout}`} data-service-photo-slot={slot} data-photo-count={ids.length}>
    {ids.map(id => {
      const photo = servicePhotos[id];
      const description = servicePhotoDescription(id, language);
      const isSampleChart = id === '52';
      const image = <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} width={photo.width} height={photo.height}
        alt={description} loading="lazy" decoding="async" className="service-photo-frame" data-service-photo={id} />;
      return <figure key={id} className={isSampleChart ? 'service-photo-figure service-photo-figure--document' : 'service-photo-figure'}>
        {isSampleChart ? (
          <a className="service-photo-enlarge" href={photo.src} target="_blank" rel="noopener" aria-label={`${labels.open} · ${description}`}>
            {image}
            <span aria-hidden="true"><Maximize2 size={15} /></span>
          </a>
        ) : image}
      </figure>;
    })}
  </div>;
}
