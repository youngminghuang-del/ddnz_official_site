import { createContext, useContext } from 'react';
import { eastAsiaSiteBase, eastAsiaSitePath } from './routes.mjs';
import type { SiteLocale } from './contentTypes';

export const EastAsiaHomepageScope = createContext<{
  locale: SiteLocale;
  labelFor: (path: string) => string | undefined;
} | null>(null);
export const useEastAsiaHomepage = () => useContext(EastAsiaHomepageScope);

export function eastAsiaHomePath(locale: SiteLocale, path: string) {
  const [pathname, suffix = ''] = path.match(/^([^?#]*)([?#].*)?$/)?.slice(1) ?? ['/'];
  const base = eastAsiaSiteBase(pathname);
  if (!base) return path;
  // Existing product modules may use a section ID specific to the original page.
  return eastAsiaSitePath(locale, base) + (suffix.startsWith('#') && base !== '/' ? '' : suffix);
}

const destinationCodes: Record<string,string> = {
  Japan:'JP', 'South Korea':'KR', 'Saudi Arabia':'SA', 'United Arab Emirates':'AE', Singapore:'SG',
  Qatar:'QA', Nigeria:'NG', Ghana:'GH', Kenya:'KE', Mexico:'MX', Brazil:'BR', Chile:'CL', Peru:'PE',
  Kazakhstan:'KZ', Uzbekistan:'UZ', 'United Kingdom':'GB', Poland:'PL', Canada:'CA', Vietnam:'VN',
  'South Africa':'ZA', India:'IN', Pakistan:'PK', 'New Zealand':'NZ', Thailand:'TH', Syria:'SY',
  Egypt:'EG', Tanzania:'TZ', Uganda:'UG', Guatemala:'GT', France:'FR', Italy:'IT', Portugal:'PT',
  Turkey:'TR', Australia:'AU', 'United States':'US', Germany:'DE', Netherlands:'NL',
};
const names = {
  ja: new Intl.DisplayNames(['ja'], {type:'region'}),
  ko: new Intl.DisplayNames(['ko'], {type:'region'}),
};
export function eastAsiaDestination(locale: SiteLocale, english: string) {
  const code = destinationCodes[english];
  return code ? names[locale].of(code) ?? english : english;
}
