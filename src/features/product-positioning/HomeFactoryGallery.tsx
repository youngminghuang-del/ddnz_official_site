import { eastAsiaFactory } from '../east-asia-site/homeCopy';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { thaiFactoryCopy } from '../thai-preview/copy';
import { vietnameseFactory } from '../vietnamese-preview/homeCopy';
import { factoryGalleryCopy, factoryPhotos } from './homeFactoryGalleryCopy';
import { factoryEvidenceCopy, type FactoryHomeLanguage } from './homeFactoryEvidenceCopy';
import './home-factory-gallery.css';

const media = '/media/home-factory-gallery/';
const photos = factoryPhotos.filter(photo => photo.id === '02' || photo.id === '12');

export default function HomeFactoryGallery({ language }: { language: FactoryHomeLanguage | 'ja' | 'ko' }) {
  const section = useRef<HTMLElement>(null);
  const zoom = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const native = language === 'ja' || language === 'ko' ? eastAsiaFactory[language] : undefined;
  const fallback = language === 'ja' || language === 'ko' ? 'en' : language;
  const controls = native?.controls ?? (fallback === 'th' ? thaiFactoryCopy : fallback === 'vi' ? vietnameseFactory : factoryGalleryCopy[fallback]);
  const copy = native ?? factoryEvidenceCopy[fallback];
  const prefix = language === 'en' ? '' : `/${language === 'zh' ? 'zh-cn' : language}`;
  const rtl = language === 'ar';
  const number = new Intl.NumberFormat(rtl ? 'ar-u-nu-arab' : language);
  const current = active === null ? null : photos[active];

  useEffect(() => {
    if (window.location.hash !== '#preview-accountability') return;
    const frame = requestAnimationFrame(() => section.current?.scrollIntoView({ block: 'start', behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, []);

  const turn = (offset: number) => setActive(index =>
    index === null ? null : (index + offset + photos.length) % photos.length,
  );

  return (
    <section ref={section} id="preview-accountability" className="home-factory-gallery" aria-labelledby="home-factory-title">
      <div className="home-factory-gallery__inner">
        <header className="home-factory-gallery__intro">
          <h2 id="home-factory-title">{copy.title}</h2>
          <p>{copy.intro}</p>
        </header>
        <div className="home-factory-gallery__grid">
          {photos.map((photo, index) => {
            const [title, caption] = copy.photos[photo.id];
            const isWorkshop = photo.id === '02';
            const productPath = isWorkshop ? 'commercial-kitchen-equipment-from-china' : 'commercial-ice-machines-from-china';
            return (
              <figure key={photo.id} data-photo-id={photo.id}>
                <button type="button" className="home-factory-gallery__zoom" aria-label={`${controls.enlarge} — ${title}`} onClick={() => {
                  setActive(index);
                  zoom.current?.showModal();
                }}>
                  <img src={`${media}${photo.id}-card.webp`} alt={title} loading="lazy" decoding="async" style={isWorkshop ? { objectPosition: photo.position } : undefined} />
                  <span data-whatsapp-clear aria-hidden="true"><Maximize2 size={15} /></span>
                </button>
                <figcaption>
                  <strong>{title}</strong><p>{caption}</p>
                  <a href={`${prefix}/sourcing/${productPath}/`}>{isWorkshop ? copy.workshopAction : copy.testAction} <ArrowRight size={16} aria-hidden="true" /></a>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <div className="home-factory-gallery__actions">
          <details className="home-factory-gallery__check-details">
            <summary data-whatsapp-clear>{copy.checksTitle} <ChevronDown size={18} aria-hidden="true" /></summary>
            <ol className="home-factory-gallery__checks">
              {copy.checks.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}
            </ol>
            <a className="home-factory-gallery__process" href="#preview-process">{controls.process} <ArrowRight size={16} aria-hidden="true" /></a>
          </details>
          <a className="ddnz-button ddnz-button-primary home-factory-gallery__enquiry" data-whatsapp-clear href="#sourcing-brief">
            {copy.enquiryAction} <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
      <dialog ref={zoom} className="home-factory-gallery__dialog" aria-labelledby="home-factory-photo-title" onClose={() => {
        swipeStart.current = null;
        setActive(null);
      }} onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          const offset = event.key === 'ArrowLeft' ? -1 : 1;
          turn(rtl ? -offset : offset);
        }
      }}>
        <div className="home-factory-gallery__dialog-header">
          <h3 id="home-factory-photo-title">{current && copy.photos[current.id][0]}</h3>
          <button type="button" autoFocus onClick={() => zoom.current?.close()} aria-label={controls.close}><X size={22} aria-hidden="true" /></button>
        </div>
        {current && <img className="home-factory-gallery__full" src={`${media}${current.id}-detail.webp`} alt={copy.photos[current.id][0]} onTouchStart={event => {
          swipeStart.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
        }} onTouchCancel={() => { swipeStart.current = null; }} onTouchEnd={event => {
          const start = swipeStart.current;
          swipeStart.current = null;
          if (!start || event.touches.length || event.changedTouches.length !== 1) return;
          const end = event.changedTouches[0];
          const dx = end.clientX - start.x;
          const dy = end.clientY - start.y;
          if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
          const offset = dx < 0 ? 1 : -1;
          turn(rtl ? -offset : offset);
        }} />}
        <div className="home-factory-gallery__dialog-footer">
          <button type="button" onClick={() => turn(-1)}><ChevronLeft size={18} aria-hidden="true" /> {controls.previous}</button>
          <p aria-live="polite" dir="ltr">{number.format(active === null ? 0 : active + 1)} / {number.format(photos.length)}</p>
          <button type="button" onClick={() => turn(1)}>{controls.next} <ChevronRight size={18} aria-hidden="true" /></button>
        </div>
      </dialog>
    </section>
  );
}
