import coreEquivalents from './equivalents.json' with {type:'json'};

const nativeLanguages = ['ja', 'ko'];

export const eastAsiaSiteBases = Object.keys(coreEquivalents);

export function eastAsiaSiteRoute(path) {
  const normalized = path.replace(/\/?$/, '/');
  const locale = normalized.slice(1, 3);
  if (!nativeLanguages.includes(locale) || normalized[3] !== '/') return undefined;
  const base = normalized.slice(3);
  if (normalized === '/ja/shipping-from-china-to-japan/' || normalized === '/ko/shipping-from-china-to-south-korea/') return undefined;
  return Object.hasOwn(coreEquivalents, base) ? { locale, base } : undefined;
}

export function eastAsiaSiteBase(path) {
  const normal = ('/' + path).replace(/^\/+/, '/').replace(/\/?$/, '/');
  const native = eastAsiaSiteRoute(normal);
  if (native) return native.base;
  if (Object.hasOwn(coreEquivalents, normal)) return normal;
  return eastAsiaSiteBases.find(base => Object.values(coreEquivalents[base]).includes(normal));
}

export const eastAsiaSitePath = (locale, base) => '/' + locale + base;

function localeEnabled(language) {
  if (language !== 'th' && language !== 'vi') return true;
  const key = language === 'th' ? 'VITE_DDNZ_THAI_RELEASE' : 'VITE_DDNZ_VIETNAMESE_RELEASE';
  const client = language === 'th' ? import.meta.env?.VITE_DDNZ_THAI_RELEASE : import.meta.env?.VITE_DDNZ_VIETNAMESE_RELEASE;
  return (client ?? (typeof process === 'undefined' ? undefined : process.env[key])) === '1';
}

export function eastAsiaSiteAlternates(base) {
  const members = coreEquivalents[base];
  if (!members) return undefined;
  return [...Object.entries(members).filter(([language]) => localeEnabled(language)), ...nativeLanguages.map(locale => [locale, eastAsiaSitePath(locale, base)])]
    .map(([hrefLang, path]) => ({hrefLang, href: 'https://www.ddnzglobal.com' + path}));
}

export function eastAsiaSiteNativeLinks(path) {
  const base = eastAsiaSiteBase(path);
  return base ? nativeLanguages.map(hrefLang => ({hrefLang, href: 'https://www.ddnzglobal.com' + eastAsiaSitePath(hrefLang, base)})) : [];
}
