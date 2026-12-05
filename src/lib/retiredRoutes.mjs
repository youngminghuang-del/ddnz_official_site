import legacyIndexRedirects from '../data/legacyIndexRedirects.json' with { type: 'json' };
export { legacyIndexRedirects };

// Use the final destination directly when emitting links to legacy aliases.
export const retiredRoutes = Object.freeze({
 '/zh': '/zh-cn/',
 '/blog/turkey-kitchen-equipment-dealers-china-sourcing-margin-checklist': '/sourcing/commercial-kitchen-equipment-from-china/',
 '/blog/commercial-kitchen-equipment-china-nigeria-dealer-first-container': '/sourcing/kitchen-equipment-for-distributors/',
 '/blog/portable-power-stations-china-dealer-range-camping-outage-backup': '/portable-power/selection-guide/',
 '/screen-protector-media/media/001-drop-ball-impact.mp4/': '/screen-protector-media/media/001-drop-ball-impact.mp4',
});

const languageHomes = /^\/(?:zh-cn|es|ar|ru|fr|pt|tr)$/;
const verifiedPagePaths = new Set([
 '/how-we-work',
 '/sourcing/commercial-kitchen-equipment-from-china',
 '/sourcing/outdoor-products-from-china',
 ...['argentina', 'bahrain', 'brazil', 'chile', 'kuwait', 'mexico', 'oman', 'peru', 'qatar', 'saudi-arabia']
  .map(country => `/shipping-from-china-to-${country}`),
]);

export function repairedInternalHref(value, base='https://www.ddnzglobal.com') {
 if(typeof value!=='string'||!value||value.startsWith('#'))return value;
 try {
  const u=new URL(value,base);
  if(!['http:','https:'].includes(u.protocol)||![new URL(base).hostname,'www.ddnzglobal.com','ddnzglobal.com'].includes(u.hostname))return value;
  const path=u.pathname.replace(/\/$/,'');
  const pathWithoutLocale=path.replace(/^\/(?:zh-cn|es|ar|ru|fr|pt|tr)(?=\/)/,'');
  const existingAlias=retiredRoutes[u.pathname]||retiredRoutes[path];
  if(existingAlias)return existingAlias+u.search+u.hash;
  // Paths relative to the current document must keep their context.
  if(!/^(?:\/|https?:\/\/)/i.test(value))return value;
  const legacyTarget=legacyIndexRedirects[`${path}/`];
  if(legacyTarget)return legacyTarget+u.search+u.hash;
  if(u.pathname===path&&(languageHomes.test(path)||verifiedPagePaths.has(pathWithoutLocale)))return `${path}/${u.search}${u.hash}`;
  return value;
 }catch{return value;}
}
