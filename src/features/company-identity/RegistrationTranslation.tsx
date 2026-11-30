import { useId, useRef, useState } from 'react';
import { X } from 'lucide-react';

export type RegistrationField = {
  label: string;
  translation: string;
  value?: string;
};

type Props = {
  brand: string;
  asset: string;
  fields: readonly RegistrationField[];
};

export default function RegistrationTranslation({ brand, asset, fields }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [view, setView] = useState<'english' | 'chinese'>('english');

  return (
    <div className="registration-translation" lang="en" dir="ltr">
      <button type="button" onClick={() => {
        setView('english');
        dialog.current?.showModal();
      }} aria-haspopup="dialog">
        English translation
      </button>
      <dialog ref={dialog} className="registration-translation__dialog" aria-labelledby={titleId}>
        <header className="registration-translation__header">
          <div>
            <h3 id={titleId}>{brand} registration record</h3>
            <p>English reference translation · Chinese registry extract dated 29 September 2026</p>
          </div>
          <form method="dialog">
            <button type="submit" aria-label="Close English translation"><X size={22} /></button>
          </form>
        </header>
        <div className="registration-translation__body">
          <div className="registration-translation__switch" role="group" aria-label="Document language">
            <button type="button" aria-pressed={view === 'english'} onClick={() => setView('english')}>English reference</button>
            <button type="button" aria-pressed={view === 'chinese'} onClick={() => setView('chinese')}>Chinese original</button>
          </div>
          <p className="registration-translation__scroll-hint">Swipe across to view all columns.</p>
          <div className="registration-translation__sheet-scroll" tabIndex={0} role="region" aria-label="Registration document. Scroll to read the full document.">
            <div className="registration-translation__sheet" data-view={view}>
              <img src={`${asset}.webp`} width={1550} height={515} loading="lazy" decoding="async" alt={view === 'chinese' ? `Original watermarked Chinese registration extract · ${brand}` : ''} />
              {view === 'english' && (
                <dl className="registration-translation__aligned" aria-label="English reference translation in original field order">
                  {fields.map(field => (
                    <div key={field.label}>
                      <dt>{field.translation}</dt>
                      <dd>{field.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
          <p>The Chinese record prevails. English company names shown are used by DDNZ for reference.</p>
          <a href={`${asset}.webp`} target="_blank" rel="noopener noreferrer">Open original Chinese image</a>
        </div>
      </dialog>
    </div>
  );
}
