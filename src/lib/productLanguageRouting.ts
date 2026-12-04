import { merchandisingPaths } from '../features/refrigeration/merchandisingRoutes.mjs';
import {audioCategoryPaths} from '../features/audio/category-routes.mjs';
import { mobilePaths } from '../features/mobile-sourcing/routes.mjs';
import type { Language } from '../i18n/translations';
import { canonicalSitePath } from './notionArticleRouting';
import { inductionCookingPath, steamCabinetPath, noodleCookerPath, soupBunCookerPath, hotCookingPath, kitchenCategoryPaths, kitchenPackagePath, kitchenPackageScenarioPaths } from '../features/commercial-kitchen/routes.mjs';
import { buyerGuidePaths, hasProductTranslation, isLocalizedProductPath, localizedProductPath } from './productLocalization.mjs';

export const navigationPrefixes: Record<Language, string> = {
  en: '', zh: '/zh-cn', ru: '/ru', fr: '/fr', es: '/es', ar: '/ar', pt: '/pt', tr: '/tr',
};

export const allNavigationLanguages = Object.keys(navigationPrefixes) as Language[];
export const freightDestinationLanguages: Language[] = [...allNavigationLanguages];
const fullyLocalizedFreightServicePaths = new Set([
  '/services/sea-freight',
  '/services/air-freight',
  '/services/amazon-fba',
  '/services/warehouse-services',
  '/services/lcl-shipping-from-china',
  '/services/dangerous-goods-shipping-from-china',
]);

import { foodProcessingRoutes } from '../features/food-processing/pages.mjs';

export const englishProductPaths = [
  '/sourcing/portable-power-stations-from-china','/sourcing/electric-bicycles-from-china','/sourcing/electric-tricycles-from-china','/sourcing/electric-utility-vehicles-from-china','/sourcing/home-energy-storage-from-china',
  '/sourcing/electric-scooters-from-china',
  ...audioCategoryPaths,
  ...foodProcessingRoutes,
  ...buyerGuidePaths, ...mobilePaths,
  inductionCookingPath, steamCabinetPath, noodleCookerPath, soupBunCookerPath, hotCookingPath, ...merchandisingPaths, ...kitchenCategoryPaths, kitchenPackagePath, ...kitchenPackageScenarioPaths,
  '/products', '/sourcing-services', '/refrigeration-equipment',
  '/sourcing/commercial-kitchen-equipment-from-china', '/sourcing/audio-speakers-from-china',
  '/sourcing/outdoor-products-from-china',
  '/portable-power/selection-guide', '/sourcing/portable-compressor-fridges-from-china', '/sourcing/portable-air-conditioners-from-china',
  '/screen-protectors', '/screen-protectors/compare', '/screen-protectors/guides',
  '/screen-protectors/guides/price-differences', '/screen-protectors/guides/curved-glass',
  '/screen-protectors/videos', '/screen-protectors/calculator', '/screen-protectors/brief',
] as const;

const productAliases: Record<string, string> = {
  '/commercial-kitchen': '/sourcing/commercial-kitchen-equipment-from-china',
  '/audio-speakers': '/sourcing/audio-speakers-from-china',
  '/mobile-accessories': '/sourcing/mobile-accessories-from-china',
  '/outdoor-products': '/sourcing/outdoor-products-from-china',
};

export function isNavigationLanguage(value: unknown): value is Language {
  return typeof value === 'string' && Object.hasOwn(navigationPrefixes, value);
}

/** Only offer language switches that keep the visitor on the same authored page. */
export function supportedNavigationLanguages(path: string): Language[] {
  const route = splitNavigationPath(path).pathname;
  if (route === hotCookingPath) return ['zh'];
  if (route === '/shipping-from-china-to-egypt') return ['en', 'ar'];
  if (route === '/shipping-from-china-to-guatemala') return ['es'];
  if (route === '/shipping-from-china-to-sri-lanka' || route === '/shipping-from-china-to-greece') return ['en', 'zh'];
  if (route === '/shipping-from-china-to-syria') return ['en', 'zh'];
  if (route === '/shipping-from-china-to-uganda' || route === '/shipping-from-china-to-new-zealand') return ['en', 'zh'];
  if(route==='/shipping-from-china-to-ecuador') return allNavigationLanguages;
  if(route==='/services/ddp-shipping-from-china') return allNavigationLanguages;
  if(['/sourcing/home-energy-storage-from-china','/sourcing/electric-bicycles-from-china','/sourcing/electric-tricycles-from-china','/sourcing/electric-utility-vehicles-from-china','/sourcing/portable-power-stations-from-china','/sourcing/electric-scooters-from-china'].includes(route)) return allNavigationLanguages;
  if (route.startsWith('/shipping-from-china-to-')) return freightDestinationLanguages;
  if (route.startsWith('/services/') && !fullyLocalizedFreightServicePaths.has(route)) return freightDestinationLanguages;
  return allNavigationLanguages;
}

/** Match complete prefix segments: /fridge and /arabic are ordinary English paths. */
export function splitNavigationPath(path: string) {
  const [, rawPath = '/', suffix = ''] = path.match(/^([^?#]*)([?#].*)?$/) || [];
  let pathname = rawPath.replace(/\/+$/, '') || '/';
  const entry = Object.entries(navigationPrefixes).find(([, prefix]) =>
    prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`)));
  if (entry) pathname = pathname.slice(entry[1].length) || '/';
  return { pathname, suffix, locale: entry?.[0] as Language | undefined };
}

export function englishProductPath(path: string): string | undefined {
  const { pathname } = splitNavigationPath(path);
  if (Object.hasOwn(productAliases, pathname)) return productAliases[pathname];
  return (englishProductPaths as readonly string[]).includes(pathname) ? pathname : undefined;
}

export function isEnglishProductPath(path: string) {
  return englishProductPath(path) !== undefined && !isLocalizedProductPath(path);
}

/** Product links use an authored translation when one exists; other guides stay English. */
export function navigationPath(path: string, language: Language) {
  if (splitNavigationPath(path).pathname==='/sourcing/electric-scooter-spare-parts-from-china') return canonicalSitePath(`${navigationPrefixes[language]}/sourcing/electric-scooter-spare-parts-from-china${splitNavigationPath(path).suffix}`);
  const { pathname, suffix } = splitNavigationPath(path);
  if(pathname==='/services/ddp-shipping-from-china') return `${navigationPrefixes[language]}${pathname}${suffix}`;
  const product = englishProductPath(path);
  const supported = supportedNavigationLanguages(pathname);
  const targetLanguage = supported.includes(language) ? language : supported[0];
  if (product && hasProductTranslation(product, targetLanguage)) return localizedProductPath(`${product}${suffix}`, targetLanguage);
  return canonicalSitePath(`${product || `${navigationPrefixes[targetLanguage]}${pathname === '/' ? '' : pathname}` || '/'}${suffix}`);
}

export function navigationState(state: unknown, language: Language) {
  return { ...(state && typeof state === 'object' && !Array.isArray(state) ? state : {}), navigationLanguage: language };
}

/** Authored language URLs win. Untranslated English guides keep the navigation preference. */
export function resolveNavigationLanguage(path: string, current: Language, state?: unknown): Language {
  const { locale } = splitNavigationPath(path);
  if (locale) return locale;
  if (hasProductTranslation(path, 'en')) return 'en';
  if (!isEnglishProductPath(path)) return 'en';
  const remembered = state && typeof state === 'object' && 'navigationLanguage' in state
    ? state.navigationLanguage : undefined;
  return isNavigationLanguage(remembered) ? remembered : current;
}

export function englishProductRedirect(path: string, current: Language, state?: unknown) {
  const product = englishProductPath(path);
  if (!product) return undefined;
  return {
    to: navigationPath(`${product}${splitNavigationPath(path).suffix}`, resolveNavigationLanguage(path, current, state)),
    state: navigationState(state, resolveNavigationLanguage(path, current, state)),
  };
}

export function routeHashId(hash: string) {
  if (!hash || hash === '#') return undefined;
  try { return decodeURIComponent(hash.slice(1)); } catch { return hash.slice(1); }
}

/** Native hash anchors may reuse React Router's key, so the full URL is part of the identity. */
export function scrollPositionKey(location: { key: string; pathname: string; search: string; hash: string }) {
  return JSON.stringify([location.key, location.pathname, location.search, location.hash]);
}

/** Phone's controller owns its internal forward navigation; history restoration wins on POP. */
export function routeScrollAction({ pathname, previousPathname, hash, navigationType, hasSavedPosition }: {
  pathname: string; previousPathname?: string; hash: string;
  navigationType: 'POP' | 'PUSH' | 'REPLACE'; hasSavedPosition: boolean;
}): 'restore' | 'hash' | 'top' | 'preserve' | 'phone' {
  if (navigationType === 'POP' && hasSavedPosition) return 'restore';
  if (pathname === previousPathname && !hash) return 'preserve';
  const route = splitNavigationPath(pathname).pathname;
  if (route.startsWith('/screen-protectors') && !buyerGuidePaths.includes(route) && isEnglishProductPath(pathname)) return 'phone';
  if (routeHashId(hash)) return 'hash';
  if (navigationType === 'POP') return 'preserve';
  return 'top';
}
