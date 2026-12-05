const freightServiceSlugs = new Set([
  'air-freight',
  'amazon-fba',
  'dangerous-goods-shipping-from-china',
  'ddp-shipping-from-china',
  'lcl-shipping-from-china',
  'sea-freight',
  'warehouse-services',
]);

export function freightStaticRoutes(sitemap) {
  return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, url]) => new URL(url).pathname)
    .filter(route => {
      const base = route.replace(/^\/(?:zh-cn|ru|fr|es|ar|pt|tr)(?=\/)/, '');
      return /^\/shipping-from-china-to-[^/]+\/$/.test(base)
        || freightServiceSlugs.has(base.match(/^\/services\/([^/]+)\/$/)?.[1]);
    });
}

export const freightHeaderPattern = /<header\b[^>]*class="ddnz-home\s[^"]*"[^>]*>/;
export const freightFooterPattern = /<footer\b[^>]*data-site-footer="unified"[^>]*>/;
