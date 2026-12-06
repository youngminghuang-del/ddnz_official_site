import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { Language } from '../../i18n/translations';
import { factoryGalleryCopy, factoryPhotos as photos, type FactoryCopy } from './homeFactoryGalleryCopy';
import './home-factory-gallery.css';

const media = '/media/home-factory-gallery/';

type GalleryProps = { language: Language; localizedCopy?: never } | { language: 'th' | 'vi'; localizedCopy: FactoryCopy };

export default function HomeFactoryGallery({ language, localizedCopy }: GalleryProps) {
  const section = useRef<HTMLElement>(null);
  const zoom = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const copy = language === 'th' || language === 'vi' ? localizedCopy : factoryGalleryCopy[language];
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
          <p>{copy.intro.map(line => <span key={line}>{line}{' '}</span>)}</p>
        </header>
        <div className="home-factory-gallery__grid">
          {photos.map((photo, index) => {
            const [title, caption] = copy.photos[photo.id];
            return (
              <figure key={photo.id} data-photo-id={photo.id} className={index === 0 ? 'home-factory-gallery__lead' : undefined}>
                <button type="button" className="home-factory-gallery__zoom" aria-label={`${copy.enlarge} — ${title}`} onClick={() => {
                  setActive(index);
                  zoom.current?.showModal();
                }}>
                  <img src={`${media}${photo.id}-card.webp`} alt={title} loading="lazy" decoding="async" style={{ objectPosition: photo.position }} />
                  <span aria-hidden="true"><Maximize2 size={15} /></span>
                </button>
                <figcaption><strong>{title}</strong><p>{caption}</p></figcaption>
              </figure>
            );
          })}
        </div>
        <footer className="home-factory-gallery__footer">
          <p>{copy.footer}</p>
          <a href="#preview-process">{copy.process} <ArrowRight size={16} aria-hidden="true" /></a>
        </footer>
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
          <button type="button" autoFocus onClick={() => zoom.current?.close()} aria-label={copy.close}><X size={22} aria-hidden="true" /></button>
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
          <button type="button" onClick={() => turn(-1)}><ChevronLeft size={18} aria-hidden="true" /> {copy.previous}</button>
          <p aria-live="polite" dir="ltr">{number.format(active === null ? 0 : active + 1)} / {number.format(photos.length)}</p>
          <button type="button" onClick={() => turn(1)}>{copy.next} <ChevronRight size={18} aria-hidden="true" /></button>
        </div>
      </dialog>
    </section>
  );
}
