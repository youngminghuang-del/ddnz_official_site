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
  ...thaiServiceRoutes,
};

export function thaiPreviewDestination(pathname) {
  const route = pathname.replace(/\/+$/, '');
  if (route === '/shipping-from-china-to-thailand') return thaiRoutes.freight;
  if (route === '/get-a-quote') return thaiRoutes.quote;
  if (!route) return thaiRoutes.home;
  return Object.values(thaiServiceRoutes).find(path => thaiPreviewBasePath(path) === route);
}

export function thaiPreviewBasePath(pathname) {
  return pathname.replace(/^\/th(?=\/|$)/, '').replace(/\/+$/, '') || '/';
}
