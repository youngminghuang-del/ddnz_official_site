import { lclInternationalCopy } from './lclInternationalCopy';
import en from './locales/lcl/en.json';
import zh from './locales/lcl/zh.json';
import es from './locales/lcl/es.json';
import vi from './locales/lcl/vi.json';
import ja from './locales/lcl/ja.json';
import ko from './locales/lcl/ko.json';

const copies = { en, zh, es, vi, ja, ko, ...lclInternationalCopy };
export type LclLocale = keyof typeof copies;
type ServiceCopy = Omit<typeof en, 'unload'> & Partial<Record<
  'split' | 'claim' | 'compare' | 'pallet' | 'unload' | 'packing' | 'route' | 'warehouse' | 'delivery', string
>>;
export function lclServiceCopy(locale: LclLocale): ServiceCopy {
  return copies[locale];
}
