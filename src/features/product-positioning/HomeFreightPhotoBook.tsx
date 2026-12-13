import { eastAsiaFreightHome } from '../east-asia-site/homeFreightCopy';
import { useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const operation = '/images/operations/';
const evidence = '/media/evidence/2026-08-14/';
const photos = [
  { src: operation + 'container-loading-forklift-anonymized.jpg', position: '52% 54%', vi: 'Xếp hàng vào container bằng xe nâng', en: 'Forklift loading', zh: '叉车装柜', th: 'ใช้รถยกบรรทุกสินค้าเข้าตู้' },
  { src: operation + 'warehouse-receiving-count-candid-v1.webp', position: '48% 51%', vi: 'Nhận và kiểm đếm kiện tại kho', en: 'Cargo receiving', zh: '入仓清点', th: 'ตรวจนับสินค้าเข้าคลัง' },
  { src: operation + 'lithium-battery-pallet-lashing-anonymized.webp', position: '50% 56%', vi: 'Chằng giữ pallet trong container', en: 'Pallet securing', zh: '柜内货物固定', th: 'ยึดพาเลตในตู้ให้แน่น' },
  { src: evidence + 'mobile-accessories-container-loading-04-redacted.webp', position: '48% 64%', vi: 'Bàn giao container sau khi đóng hàng', en: 'Container handover', zh: '装柜交接', th: 'ส่งมอบตู้หลังบรรจุสินค้า' },
] as const;

const labels = {
  vi: { title:'Ảnh thực tế tại đầu đi ở Trung Quốc', previous:'Ảnh trước', next:'Ảnh tiếp theo' },
  th: { title:'ภาพขนส่งจริงที่ต้นทางในจีน', previous:'ภาพก่อนหน้า', next:'ภาพถัดไป' },
  en: { title:'China-origin freight photos', previous:'Previous photo', next:'Next photo' },
  zh: { title:'中国起运端实拍', previous:'上一张实拍', next:'下一张实拍' },
};

export function HomeFreightPhotoBook({ language }: { language: keyof typeof labels | 'ja' | 'ko' }) {
  const native = language === 'ja' || language === 'ko' ? eastAsiaFreightHome[language].photos : undefined;
  const text = native ? {title:native[0],previous:native[1],next:native[2]} : labels[language as keyof typeof labels];
  const photoLabel = (index:number) => native?.[3+index] ?? photos[index][language as keyof typeof labels];
  const [page, setPage] = useState({ index: 0, previous: -1, direction: 1, turn: 0 });
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swipeTime = useRef(0);
  const move = (direction: number) => {
    setPage(current => ({
      index: (current.index + direction + photos.length) % photos.length,
      previous: current.index,
      direction,
      turn: current.turn + 1,
    }));
  };

  const handleKeys = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  };

  return (
    <figure className="home-freight-book" aria-label={text.title} onKeyDown={handleKeys}>
      <div className="home-freight-book-image"
        onTouchStart={event => {
          const finger = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: finger.clientX, y: finger.clientY } : null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={event => {
          const start = touch.current;
          touch.current = null;
          if (!start || event.touches.length > 0) return;
          const finger = event.changedTouches[0];
          const dx = finger.clientX - start.x;
          const dy = finger.clientY - start.y;
          if (Math.abs(dx) > 42 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
            swipeTime.current = Date.now();
            move(dx < 0 ? 1 : -1);
          }
        }}
      >
        <button type="button" className="home-freight-book-page" aria-label={text.next}
          onClick={event => {
            if (event.detail === 0 || Date.now() - swipeTime.current > 420) move(1);
          }}>
          {photos.map((photo, index) => {
            const depth = (index - page.index + photos.length) % photos.length;
            return (
              <span key={photo.src} className="home-freight-book-sheet" data-depth={depth} aria-hidden={depth !== 0}>
                <img src={photo.src} alt={depth === 0 ? photoLabel(page.index) : ''}
                  className={depth === 0 ? 'is-current' : undefined}
                  style={{ objectPosition: photo.position }} loading="lazy" decoding="async" draggable={false} />
              </span>
            );
          })}
        </button>
        {page.previous >= 0 && (
          <div key={page.turn} className={`home-freight-book-animation${page.direction < 0 ? ' home-freight-book-animation--back' : ''}`}
            aria-hidden="true" onAnimationEnd={event => {
              if (event.target !== event.currentTarget) return;
              setPage(current => current.turn === page.turn ? { ...current, previous: -1 } : current);
            }}>
            <div className="home-freight-book-leaf">
              <img src={photos[page.previous].src} alt="" style={{ objectPosition: photos[page.previous].position }} />
              <div className="home-freight-book-leaf-back" />
            </div>
          </div>
        )}
      </div>
      <figcaption>
        <div className="home-freight-book-footer">
          <div className="home-freight-book-caption" aria-live="polite" aria-atomic="true">
            <span>{text.title} · {page.index + 1} / {photos.length}</span>
            <strong>{photoLabel(page.index)}</strong>
          </div>
          <div className="home-freight-book-controls">
            <button type="button" onClick={() => move(-1)} aria-label={text.previous}><ChevronLeft size={20} strokeWidth={1.7} aria-hidden="true" /></button>
            <button type="button" onClick={() => move(1)} aria-label={text.next}><ChevronRight size={20} strokeWidth={1.7} aria-hidden="true" /></button>
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
