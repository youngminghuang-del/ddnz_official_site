export const thaiRoutes = {
  home: '/th/',
  freight: '/th/shipping-from-china-to-thailand/',
  quote: '/th/get-a-quote/',
};

export function thaiPreviewDestination(pathname) {
  const route = pathname.replace(/\/+$/, '');
  if (route === '/shipping-from-china-to-thailand') return thaiRoutes.freight;
  if (route === '/get-a-quote') return thaiRoutes.quote;
  if (!route) return thaiRoutes.home;
}

export function thaiPreviewBasePath(pathname) {
  return pathname.replace(/^\/th(?=\/|$)/, '').replace(/\/+$/, '') || '/';
}
