import { createContext, useContext } from 'react';
import { canonicalSitePath } from '../../lib/notionArticleRouting';
import { vietnameseRouteFor } from './routes.mjs';

export const VietnameseHomepageScope = createContext(false);
export const useVietnameseHomepage = () => useContext(VietnameseHomepageScope);

export function vietnameseHomePath(path: string) {
  const [pathname, suffix = ''] = path.match(/^([^?#]*)([?#].*)?$/)?.slice(1) ?? ['/'];
  return (vietnameseRouteFor(pathname) ?? canonicalSitePath(pathname)) + suffix;
}

export function vietnameseHomeLink(path: string) {
  const href = vietnameseHomePath(path);
  return { href, hrefLang: href.startsWith('/vi/') ? 'vi' : 'en' };
}

export const vietnameseDestinationNames: Record<string, string> = {
  Vietnam: 'Việt Nam', Thailand: 'Thái Lan', 'Saudi Arabia': 'Ả Rập Xê Út',
  'United Arab Emirates': 'Các Tiểu vương quốc Ả Rập Thống nhất',
  Singapore: 'Singapore', Qatar: 'Qatar', Nigeria: 'Nigeria', Ghana: 'Ghana',
  Kenya: 'Kenya', Mexico: 'Mexico', Brazil: 'Brazil', Chile: 'Chile', Peru: 'Peru',
};
