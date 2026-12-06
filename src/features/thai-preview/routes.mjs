export const thaiServiceRoutes = {
  'supplier-search': '/th/sourcing-services/supplier-search/',
  'inspection-quality-control': '/th/sourcing-services/inspection-quality-control/',
  'consolidation-export': '/th/sourcing-services/consolidation-export/',
};

export function thaiServiceKind(pathname) {
  const path = pathname.replace(/\/?$/, '/');
  return Object.keys(thaiServiceRoutes).find(kind => thaiServiceRoutes[kind] === path);
}

export const thaiRoutes = {
  home: '/th/',
  freight: '/th/shipping-from-china-to-thailand/',
  quote: '/th/get-a-quote/',
  sourcing: '/th/sourcing-services/',
  products: '/th/products/',
  insights: '/th/insights/',
  ...thaiServiceRoutes,
};

export function thaiPreviewDestination(pathname) {
  const route = pathname.replace(/\/+$/, '') || '/';
  return Object.values(thaiRoutes).find(path => thaiPreviewBasePath(path) === route);
}

export function thaiPreviewBasePath(pathname) {
  return pathname.replace(/^\/th(?=\/|$)/, '').replace(/\/+$/, '') || '/';
}


export function thaiInternalLink(path) {
  const suffixAt = path.search(/[?#]/);
  const base = suffixAt < 0 ? path : path.slice(0, suffixAt);
  const match = thaiPreviewDestination(base);
  return match
    ? { href: match + (suffixAt < 0 ? '' : path.slice(suffixAt)), hrefLang: 'th' }
    : { href: path, hrefLang: 'en' };
}
