import { omanGalleryThai, omanGalleryVietnamese } from './gulfGalleryThai';
import ui from './gulfUi.json';
import type { GulfLocale } from './gulfLocale';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import content from './omanCargoGallery.json';
const photos = content.images;

export default function OmanCargoGallery({ locale }: { locale: GulfLocale | 'th' | 'vi' }) {
 const [selected, setSelected] = useState(0);
 const buttons = useRef<(HTMLButtonElement | null)[]>([]);
 const id = useId();
 const photo = photos[selected];
 const localized = locale==='vi' ? omanGalleryVietnamese : omanGalleryThai;
 const native = locale==='vi' || locale==='th';
 const ar = locale === 'ar';
 const selectWithKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
  let next = index;
  if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = photos.length - 1;
  else if (event.key === 'ArrowRight') next = (index + (ar ? -1 : 1) + photos.length) % photos.length;
  else if (event.key === 'ArrowLeft') next = (index + (ar ? 1 : -1) + photos.length) % photos.length;
  else return;
  event.preventDefault();setSelected(next);buttons.current[next]?.focus();
 };
 return <div className="gulf-cargo-references oman-cargo-gallery" data-oman-gallery>
  <p className="gulf-reference-heading">{(native?localized.heading:content.galleryTitle[locale])}</p>
  <figure id={`${id}-image`}>
   <div className="oman-gallery-frame"><img key={photo.id} data-gallery-main src={photo.src} width={photo.width} height={photo.height} alt={(native?localized.alt[selected]:photo.alt[locale])} loading="lazy" decoding="async" /><span className="oman-gallery-overlay">{native?localized.alt[selected]:photo.title[locale]}</span></div>
   <figcaption aria-live="polite" aria-atomic="true"><span className="oman-gallery-count" dir="ltr">{selected+1} / {photos.length}</span><p>{(native?localized.captions[selected]:photo.caption[locale])}</p></figcaption>
  </figure>
  <div className="oman-gallery-thumbnails" role="group" aria-label={(native?localized.choose:ui[locale].choosePhoto)}>
   {photos.map((item,index) => <button key={item.id} type="button" ref={element => { buttons.current[index] = element; }} aria-controls={`${id}-image`} aria-pressed={selected === index} aria-label={`${index+1}: ${(native?localized.alt[index]:item.title[locale])}`} onClick={() => setSelected(index)} onKeyDown={event => selectWithKey(event,index)}>
    <img src={item.thumbnail} width={item.width} height={item.height} alt="" loading="lazy" decoding="async" /><span aria-hidden="true">{index+1}</span>
   </button>)}
  </div>
 </div>;
}
