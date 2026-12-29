import LclService from './LclService';
import { lclInternationalCopy, type LclExtraLocale } from './lclInternationalCopy';
export function internationalLclMetadata(locale: LclExtraLocale) {
  const c = lclInternationalCopy[locale];
  return { title: `${c.title} | DDNZ Global`, desc: c.intro, keywords: '' };
}
export default function LclInternationalContent({ locale }: { locale: LclExtraLocale }) {
  return <LclService locale={locale} />;
}
