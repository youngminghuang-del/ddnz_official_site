import en from './chicago-copy/en.json';
import zh from './chicago-copy/zh.json';
import fr from './chicago-copy/fr.json';
import es from './chicago-copy/es.json';
import ru from './chicago-copy/ru.json';
import ar from './chicago-copy/ar.json';
import pt from './chicago-copy/pt.json';
import tr from './chicago-copy/tr.json';
import th from './chicago-copy/th.json';
import vi from './chicago-copy/vi.json';

export const chicagoCopy = { en, zh, fr, es, ru, ar, pt, tr, th, vi } satisfies Record<string, typeof en>;
export type ChicagoLocale = keyof typeof chicagoCopy;
export const chicagoLocales: ChicagoLocale[] = ['en', 'zh', 'fr', 'es', 'ru', 'ar', 'pt', 'tr', 'th', 'vi'];
export const chicagoSlug = '/shipping-from-china-to-chicago/';
export const siteOrigin = 'https://www.ddnzglobal.com';

export function chicagoLang(locale: ChicagoLocale) {
  return locale === 'zh' ? 'zh-CN' : locale;
}

export function chicagoLocalPath(locale: ChicagoLocale, path = chicagoSlug) {
  return locale === 'en' ? path : '/' + chicagoLang(locale).toLowerCase() + path;
}

export function chicagoLocaleFor(path: string) {
  const normalized = path.replace(/\/?$/, '/');
  return chicagoLocales.find(locale => chicagoLocalPath(locale) === normalized);
}

export const chicagoAlternates = chicagoLocales.map(locale => ({
  hrefLang: locale === 'zh' ? 'zh-cn' as const : locale,
  href: siteOrigin + chicagoLocalPath(locale),
}));
