import { merchandisingPaths } from '../refrigeration/merchandisingRoutes.mjs';
import newMarkets from '../freight/new-markets/markets.json' with {type:'json'};
import { inductionCookingPath, steamCabinetPath, noodleCookerPath, soupBunCookerPath, kitchenCategoryPaths, kitchenPackagePath, kitchenPackageScenarioPaths } from '../commercial-kitchen/routes.mjs';
import { buyerGuidePaths } from '../buyer-guides/routes.mjs';
import { audioCategoryPaths, audioCategoryRoot } from '../audio/category-routes.mjs';
import { foodProcessingRoutes } from '../food-processing/pages.mjs';

export const thaiServiceRoutes = {
  'supplier-search': '/th/sourcing-services/supplier-search/',
  'inspection-quality-control': '/th/sourcing-services/inspection-quality-control/',
  'consolidation-export': '/th/sourcing-services/consolidation-export/',
};

export function thaiServiceKind(pathname) {
  const path = pathname.replace(/\/?$/, '/');
  return Object.keys(thaiServiceRoutes).find(kind => thaiServiceRoutes[kind] === path);
}

export const thaiPortMarketRoutes = {
  belgium: '/th/shipping-from-china-to-belgium/',
  italy: '/th/shipping-from-china-to-italy/',
  morocco: '/th/shipping-from-china-to-morocco/',
  poland: '/th/shipping-from-china-to-poland/',
  sweden: '/th/shipping-from-china-to-sweden/',
  turkey: '/th/shipping-from-china-to-turkey/',
};

export const thaiFoodRoot = '/th' + foodProcessingRoutes[0] + '/';
const thaiFoodRoutes = Object.fromEntries(foodProcessingRoutes.map(path => [path, '/th' + path + '/']));

const thaiAudioRoutes = Object.fromEntries(audioCategoryPaths.map(path => [path, '/th' + path + '/']));

export const thaiKitchenPackageRoot = '/th' + kitchenPackagePath + '/';
const thaiKitchenPackageRoutes = Object.fromEntries([kitchenPackagePath,...kitchenPackageScenarioPaths].map(path => [path, '/th' + path + '/']));

export const thaiRegionRoutes = {
  'middle-east': '/th/shipping-from-china-to-middle-east/',
  'latin-america': '/th/shipping-from-china-to-latin-america/',
  'central-asia': '/th/shipping-from-china-to-central-asia/',
  europe: '/th/shipping-from-china-to-europe/',
  'west-africa': '/th/shipping-from-china-to-west-africa/',
  'central-africa': '/th/shipping-from-china-to-central-africa/',
  'central-america': '/th/shipping-from-china-to-central-america/',
};

export const thaiRouteCountryRoutes = {
  kenya: '/th/shipping-from-china-to-kenya/',
  tanzania: '/th/shipping-from-china-to-tanzania/',
  'south-africa': '/th/shipping-from-china-to-south-africa/',
  'united-states': '/th/shipping-from-china-to-united-states/',
  france: '/th/shipping-from-china-to-france/',
  netherlands: '/th/shipping-from-china-to-netherlands/',
  'united-kingdom': '/th/shipping-from-china-to-united-kingdom/',
  australia: '/th/shipping-from-china-to-australia/',
  canada: '/th/shipping-from-china-to-canada/',
  japan: '/th/shipping-from-china-to-japan/',
  'south-korea': '/th/shipping-from-china-to-south-korea/',
  vietnam: '/th/shipping-from-china-to-vietnam/',
  malaysia: '/th/shipping-from-china-to-malaysia/',
  singapore: '/th/shipping-from-china-to-singapore/',
  indonesia: '/th/shipping-from-china-to-indonesia/',
  philippines: '/th/shipping-from-china-to-philippines/',
};

export const thaiLandCountryRoutes = {
  kazakhstan:'/th/shipping-from-china-to-kazakhstan/',uzbekistan:'/th/shipping-from-china-to-uzbekistan/',
  kyrgyzstan:'/th/shipping-from-china-to-kyrgyzstan/',tajikistan:'/th/shipping-from-china-to-tajikistan/',
  turkmenistan:'/th/shipping-from-china-to-turkmenistan/',russia:'/th/shipping-from-china-to-russia/',
};

export const thaiUsedGoodsRoutes = {
  ghana:'/th/shipping-from-china-to-ghana/',india:'/th/shipping-from-china-to-india/',
  bangladesh:'/th/shipping-from-china-to-bangladesh/',pakistan:'/th/shipping-from-china-to-pakistan/',
};

export const thaiEditorialMarketRoutes = {
  nigeria:'/th/shipping-from-china-to-nigeria/',peru:'/th/shipping-from-china-to-peru/',
};
export const thaiLatinRoutes = {
  ecuador:'/th/shipping-from-china-to-ecuador/','dominican-republic':'/th/shipping-from-china-to-dominican-republic/',
  mexico:'/th/shipping-from-china-to-mexico/',brazil:'/th/shipping-from-china-to-brazil/',
  chile:'/th/shipping-from-china-to-chile/',argentina:'/th/shipping-from-china-to-argentina/',
};
export const thaiGulfRoutes = {
  'saudi-arabia':'/th/shipping-from-china-to-saudi-arabia/',uae:'/th/shipping-from-china-to-uae/',
  kuwait:'/th/shipping-from-china-to-kuwait/',bahrain:'/th/shipping-from-china-to-bahrain/',
  qatar:'/th/shipping-from-china-to-qatar/',oman:'/th/shipping-from-china-to-oman/',
};
export const thaiRoutes = {
  ...thaiGulfRoutes,
  ...thaiLatinRoutes,
  ...thaiEditorialMarketRoutes,
  ...thaiUsedGoodsRoutes,
  ...thaiLandCountryRoutes,
  ...thaiRouteCountryRoutes,
  ...thaiRegionRoutes,
  home: '/th/',
  mobile: '/th/sourcing/mobile-accessories-from-china/',
  cases: '/th/phone-cases/',
  casesCompare: '/th/phone-cases/materials-and-pricing/',
  straps: '/th/phone-straps-charms/',
  film: '/th/screen-protectors/',
  filmCompare: '/th/screen-protectors/compare/',
  filmGuide: '/th/screen-protectors/guides/',
  filmPriceGuide: '/th/screen-protectors/guides/price-differences/',
  filmCurvedGuide: '/th/screen-protectors/guides/curved-glass/',
  filmCalculator: '/th/screen-protectors/calculator/',
  filmVideos: '/th/screen-protectors/videos/',
  outdoor: '/th/sourcing/outdoor-products-from-china/',
  powerGuide: '/th/portable-power/selection-guide/',

  freight: '/th/shipping-from-china-to-thailand/',
  egypt: '/th/shipping-from-china-to-egypt/',
  guatemala: '/th/shipping-from-china-to-guatemala/',
  greece: '/th/shipping-from-china-to-greece/',
  sriLanka: '/th/shipping-from-china-to-sri-lanka/',
  uganda: '/th/shipping-from-china-to-uganda/',
  syria: '/th/shipping-from-china-to-syria/',
  newZealand: '/th/shipping-from-china-to-new-zealand/',
  quote: '/th/get-a-quote/',
  sourcing: '/th/sourcing-services/',
  products: '/th/products/',
  kitchen: '/th/sourcing/commercial-kitchen-equipment-from-china/',
  induction: '/th'+inductionCookingPath+'/',
  ...Object.fromEntries([steamCabinetPath,noodleCookerPath,soupBunCookerPath].map(path => [path,'/th'+path+'/'])),
  coffee: '/th/sourcing/commercial-coffee-machines-from-china/',
  portablePower: '/th/sourcing/portable-power-stations-from-china/',
  portableAc: '/th/sourcing/portable-air-conditioners-from-china/',
  portableFridge: '/th/sourcing/portable-compressor-fridges-from-china/',
  refrigeration: '/th/refrigeration-equipment/',
  ...Object.fromEntries(merchandisingPaths.map(path => [path,'/th'+path+'/'])),
  audio: '/th' + audioCategoryRoot + '/',
  ...thaiAudioRoutes,
  ...thaiKitchenPackageRoutes,
  ...Object.fromEntries(kitchenCategoryPaths.map(path => [path, '/th'+path+'/'])),
  ...Object.fromEntries(buyerGuidePaths.map(path => [path, '/th' + path + '/'])),
  tricycles: '/th/sourcing/electric-tricycles-from-china/',
  utilityVehicles: '/th/sourcing/electric-utility-vehicles-from-china/',
  scooters: '/th/sourcing/electric-scooters-from-china/',
  scooterParts: '/th/sourcing/electric-scooter-spare-parts-from-china/',
  bicycles: '/th/sourcing/electric-bicycles-from-china/',
  homeStorage: '/th/sourcing/home-energy-storage-from-china/',
  insights: '/th/insights/',
  about: '/th/about/',
  workflow: '/th/how-we-work/',
  sea: '/th/services/sea-freight/',
  lcl: '/th/services/lcl-shipping-from-china/',
  dangerous: '/th/services/dangerous-goods-shipping-from-china/',
  ddp: '/th/services/ddp-shipping-from-china/',
  air: '/th/services/air-freight/',
  fba: '/th/services/amazon-fba/',
  warehouse: '/th/services/warehouse-services/',
  ...thaiServiceRoutes,
  ...thaiPortMarketRoutes,
  ...Object.fromEntries(Object.keys(newMarkets).map(country => [country, '/th/shipping-from-china-to-'+country+'/'])),
  ...thaiFoodRoutes,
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
