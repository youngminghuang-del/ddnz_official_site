export const lanePaths = /** @type {const} */ ({
  houston: '/shipping-from-china-to-houston/',
  california: '/shipping-from-china-to-los-angeles-long-beach/',
  newYork: '/shipping-from-china-to-new-york-new-jersey/',
  lax: '/air-freight-from-china-to-los-angeles/',
});

export const usLaneLocales = /** @type {const} */ (['en', 'zh', 'fr', 'es', 'ru', 'ar', 'pt', 'tr', 'th', 'vi']);

export function usLocalePath(locale, path) {
  return locale === 'en' ? path : '/' + (locale === 'zh' ? 'zh-cn' : locale) + path;
}

export function usLaneRoute(pathname) {
  const normalized = pathname.replace(/\/?$/, '/');
  const match = normalized.match(/^\/(zh-cn|fr|es|ru|ar|pt|tr|th|vi)(?=\/)/);
  const path = match ? normalized.slice(match[0].length) : normalized;
  if (!Object.values(lanePaths).some(lane => lane === path)) return undefined;
  const locale = match?.[1] === 'zh-cn' ? 'zh' : match?.[1] || 'en';
  return { path, locale };
}
