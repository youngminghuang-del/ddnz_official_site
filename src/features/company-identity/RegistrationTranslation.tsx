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
  locale?: 'vi';
};

export default function RegistrationTranslation({ brand, asset, fields, locale }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [view, setView] = useState<'english' | 'chinese'>('english');

  const vi = locale === 'vi';
  return (
    <div className="registration-translation" lang={vi ? 'vi' : 'en'} dir="ltr">
      <button type="button" onClick={() => {
        setView('english');
        dialog.current?.showModal();
      }} aria-haspopup="dialog">
        {vi ? 'Bản dịch tiếng Việt' : 'English translation'}
      </button>
      <dialog ref={dialog} className="registration-translation__dialog" aria-labelledby={titleId}>
        <header className="registration-translation__header">
          <div>
            <h3 id={titleId}>{vi ? `Hồ sơ đăng ký ${brand}` : `${brand} registration record`}</h3>
            <p>{vi ? 'Bản dịch tham khảo · Trích lục tiếng Trung ngày 29/09/2026' : 'English reference translation · Chinese registry extract dated 29 September 2026'}</p>
          </div>
          <form method="dialog">
            <button type="submit" aria-label={vi ? 'Đóng bản dịch' : 'Close English translation'}><X size={22} /></button>
          </form>
        </header>
        <div className="registration-translation__body">
          <div className="registration-translation__switch" role="group" aria-label={vi ? 'Ngôn ngữ hồ sơ' : 'Document language'}>
            <button type="button" aria-pressed={view === 'english'} onClick={() => setView('english')}>{vi ? 'Bản dịch tiếng Việt' : 'English reference'}</button>
            <button type="button" aria-pressed={view === 'chinese'} onClick={() => setView('chinese')}>{vi ? 'Bản gốc tiếng Trung' : 'Chinese original'}</button>
          </div>
          <p className="registration-translation__scroll-hint">{vi ? 'Vuốt ngang để xem đủ các cột.' : 'Swipe across to view all columns.'}</p>
          <div className="registration-translation__sheet-scroll" tabIndex={0} role="region" aria-label={vi ? 'Hồ sơ đăng ký có thể cuộn ngang' : 'Registration document. Scroll to read the full document.'}>
            <div className="registration-translation__sheet" data-view={view}>
              <img src={`${asset}.webp`} width={1550} height={515} loading="lazy" decoding="async" alt={view === 'chinese' ? (vi ? `Bản gốc trích lục tiếng Trung · ${brand}` : `Original watermarked Chinese registration extract · ${brand}`) : ''} />
              {view === 'english' && (
                <dl className="registration-translation__aligned" aria-label={vi ? 'Bản dịch tiếng Việt theo thứ tự trường gốc' : 'English reference translation in original field order'}>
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
          <p>{vi ? 'Đối chiếu với hồ sơ gốc tiếng Trung nếu có khác biệt.' : 'The Chinese record prevails. English company names shown are used by DDNZ for reference.'}</p>
          <a href={`${asset}.webp`} target="_blank" rel="noopener noreferrer">{vi ? 'Mở ảnh gốc tiếng Trung' : 'Open original Chinese image'}</a>
        </div>
      </dialog>
    </div>
  );
}
