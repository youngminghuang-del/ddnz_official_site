import { thaiInspectionEvidence } from './thaiCopy';
import { useLanguage } from '../../contexts/LanguageContext';
import { inspectionEvidenceCopy } from './inspectionEvidenceCopy';

export default function InspectionEvidence({ quoteHref, locale }: { quoteHref: string; locale?: 'th' }) {
  const { language } = useLanguage();
  const c = locale === 'th' ? thaiInspectionEvidence : inspectionEvidenceCopy[language];

  return (
    <section id="inspection-evidence" className="scroll-mt-24 bg-[#f8f7f4] py-10 sm:py-14" dir={language === 'ar' ? 'rtl' : 'ltr'} aria-labelledby="inspection-evidence-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-3 lg:grid-cols-2 lg:gap-12">
          <h2 id="inspection-evidence-title" className="max-w-lg text-[clamp(1.55rem,3vw,2.25rem)] font-semibold leading-tight">{c[0]}</h2>
          <p className="text-base leading-7 text-slate-600">{c[1]}</p>
        </div>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div>
            <ol role="list" className="m-0 list-none divide-y divide-slate-200 border-y border-slate-200 p-0">
              {[4, 6, 8].map((n, i) => (
                <li className="flex items-start gap-3 py-3 sm:py-4" key={n}>
                  <bdi className="mt-1 shrink-0 text-sm text-purple-700" aria-hidden="true">0{i + 1}</bdi>
                  <div><h3 className="text-base font-semibold sm:text-lg">{c[n]}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{c[n + 1]}</p></div>
                </li>
              ))}
            </ol>
            <a className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-purple-900 underline underline-offset-4" href={quoteHref}>
              {c[10]} <span aria-hidden="true">{language === 'ar' ? '←' : '→'}</span>
            </a>
          </div>
          <figure className="m-0">
            <div className="overflow-hidden rounded-xl bg-slate-950">
              <video className="block aspect-video max-h-[420px] w-full object-contain" controls playsInline preload="none"
                poster="/images/product-showcase/audio/function-light-check-poster-v1.webp" aria-label={c[2]} src="/images/product-showcase/audio/function-light-check-v1.mp4" />
            </div>
            <figcaption className="mt-2">
              <strong className="text-base font-semibold">{c[2]}</strong><p className="mt-1 max-w-lg text-sm leading-6 text-slate-600">{c[3]}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
