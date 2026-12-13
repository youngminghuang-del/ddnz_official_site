import { useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { registrationCopy, type RegistrationLocale } from './registrationCopy';

export type RegistrationField = {
  label: string;
  translation: string;
  value: string;
  valueLanguage?: string;
};

type Props = {
  brand: string;
  asset: string;
  fields: readonly RegistrationField[];
  locale: RegistrationLocale;
  englishFields?: readonly RegistrationField[];
};

export default function RegistrationTranslation({ brand, asset, fields, locale, englishFields }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [view, setView] = useState<'translated' | 'chinese' | 'english'>('translated');
  const copy = registrationCopy[locale];
  const sheetCopy = view === 'english' ? registrationCopy.en : copy;
  const sheetFields = view === 'english' ? englishFields ?? fields : fields;
  const sheetLanguage = view === 'english' ? 'en' : locale === 'zh' ? 'zh-CN' : locale;
  const sheetDir = locale === 'ar' ? 'rtl' : 'ltr';
  const imageUrl = asset + '.webp';

  return (
    <div className="registration-translation" lang={locale === 'zh' ? 'zh-CN' : locale} dir={sheetDir}>
      <button type="button" onClick={() => {
        setView('translated');
        dialog.current?.showModal();
      }} aria-haspopup="dialog">
        {copy.open}
      </button>
      <dialog ref={dialog} className="registration-translation__dialog" aria-labelledby={titleId}>
        <header className="registration-translation__header">
          <div>
            <h3 id={titleId}><bdi>{brand}</bdi> · {copy.title}</h3>
            <p>{copy.date}</p>
          </div>
          <form method="dialog">
            <button type="submit" aria-label={copy.close}><X size={22} aria-hidden="true" /></button>
          </form>
        </header>
        <div className="registration-translation__body">
          <div className="registration-translation__switch" role="group" aria-label={copy.documentLanguage}>
            <button type="button" aria-pressed={view === 'translated'} onClick={() => setView('translated')}>{copy.translated}</button>
            <button type="button" aria-pressed={view === 'chinese'} onClick={() => setView('chinese')}>{copy.original}</button>
            {englishFields && <button type="button" aria-pressed={view === 'english'} onClick={() => setView('english')}>英文译文</button>}
          </div>
          <p className="registration-translation__scroll-hint">{copy.swipe}</p>
          {/* Keep each field in the same physical cell as in the Chinese extract. */}
          <div className="registration-translation__sheet-scroll" dir="ltr" tabIndex={0} role="region" aria-label={copy.region}>
            <div className="registration-translation__sheet" data-view={view}>
              <img src={imageUrl} width={1550} height={515} loading="lazy" decoding="async" alt={view === 'chinese' ? copy.originalImage + ' · ' + brand : ''} />
              {view !== 'chinese' && (
                <dl className="registration-translation__aligned" lang={sheetLanguage} aria-label={sheetCopy.order}>
                  {sheetFields.map(field => (
                    <div key={field.label}>
                      <dt dir={view === 'english' ? 'ltr' : sheetDir}>{field.translation}</dt>
                      <dd dir={view === 'english' ? 'ltr' : sheetDir}><bdi lang={field.valueLanguage}>{field.value}</bdi></dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
          <p>{copy.note}</p>
          <a href={imageUrl} target="_blank" rel="noopener noreferrer">{copy.openOriginal}</a>
        </div>
      </dialog>
    </div>
  );
}
