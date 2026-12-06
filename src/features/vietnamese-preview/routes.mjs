import { buyerGuidePaths } from '../buyer-guides/routes.mjs';
import { audioCategoryPaths } from '../audio/category-routes.mjs';
import { inductionCookingPath, steamCabinetPath, noodleCookerPath, soupBunCookerPath, kitchenPackagePath, kitchenPackageScenarioPaths } from '../commercial-kitchen/routes.mjs';
import { foodProcessingRoutes } from '../food-processing/pages.mjs';
import { merchandisingPaths } from '../refrigeration/merchandisingRoutes.mjs';
import { thaiGulfRoutes, thaiLatinRoutes, thaiRoutes, thaiUsedGoodsRoutes } from '../thai-preview/routes.mjs';

const base = path => path.replace(/\/+$/, '') || '/';
export const vietnameseRoutes = {
  home: '/vi/',
  country: '/vi/shipping-from-china-to-vietnam/',
  thailand: '/vi/shipping-from-china-to-thailand/',
  quote: '/vi/get-a-quote/',
  filmHome: '/vi/screen-protectors/',
  filmCompare: '/vi/screen-protectors/compare/',
  filmCalculator: '/vi/screen-protectors/calculator/',
  products: '/vi/products/',
  sourcing: '/vi/sourcing-services/',
  about: '/vi/about/',
  audio: '/vi/sourcing/audio-speakers-from-china/',
  coffee: '/vi/sourcing/commercial-coffee-machines-from-china/',
  scooters: '/vi/sourcing/electric-scooters-from-china/',
  mobile: '/vi/sourcing/mobile-accessories-from-china/',
  phoneCases: '/vi/phone-cases/',
  phoneMaterials: '/vi/phone-cases/materials-and-pricing/',
  phoneStraps: '/vi/phone-straps-charms/',
  outdoor: '/vi/sourcing/outdoor-products-from-china/',
  powerGuide: '/vi/portable-power/selection-guide/',
  kitchen: '/vi/sourcing/commercial-kitchen-equipment-from-china/',
  iceMachines: '/vi/sourcing/commercial-ice-machines-from-china/',
  electricFryers: '/vi/sourcing/commercial-electric-fryers-from-china/',
  electricGriddles: '/vi/sourcing/commercial-electric-griddles-from-china/',
  refrigeration: '/vi/refrigeration-equipment/',
  scooterParts: '/vi/sourcing/electric-scooter-spare-parts-from-china/',
  workflow: '/vi/how-we-work/',
  insights: '/vi/insights/',
  sea: '/vi/services/sea-freight/',
  lcl: '/vi/services/lcl-shipping-from-china/',
  air: '/vi/services/air-freight/',
  ddp: '/vi/services/ddp-shipping-from-china/',
  warehouse: '/vi/services/warehouse-services/',
  fba: '/vi/services/amazon-fba/',
  specialCargo: '/vi/services/dangerous-goods-shipping-from-china/',
  supplier: '/vi/sourcing-services/supplier-search/',
  inspection: '/vi/sourcing-services/inspection-quality-control/',
  consolidation: '/vi/sourcing-services/consolidation-export/',
};
export const vietnameseAudioCategoryRoutes = audioCategoryPaths.map(path => '/vi' + path + '/');
export const vietnameseKitchenPackageRoutes = [kitchenPackagePath, ...kitchenPackageScenarioPaths].map(path => '/vi' + path + '/');
export const vietnameseModelCatalogues = {power:'/vi/sourcing/portable-power-stations-from-china/',storage:'/vi/sourcing/home-energy-storage-from-china/',bicycle:'/vi/sourcing/electric-bicycles-from-china/',tricycle:'/vi/sourcing/electric-tricycles-from-china/',utility:'/vi/sourcing/electric-utility-vehicles-from-china/'};
export const vietnameseBuyerRoutes = buyerGuidePaths.map(path=>'/vi'+path+'/');
export const vietnameseCookingRoutes = [inductionCookingPath,steamCabinetPath,noodleCookerPath,soupBunCookerPath].map(path=>'/vi'+path+'/');
export const vietnameseFoodRoutes = foodProcessingRoutes.map(path => '/vi' + path + '/');
export const vietnameseMerchandisingRoutes = merchandisingPaths.map(path => '/vi' + path + '/');
export const vietnameseFilmGuideRoutes = [
 '/vi/screen-protectors/guides/',
 '/vi/screen-protectors/guides/price-differences/',
 '/vi/screen-protectors/guides/curved-glass/',
 '/vi/screen-protectors/videos/',
];
export const vietnameseFreightMarketRoutes = ['egypt','guatemala','uganda','new-zealand','syria']
 .map(country => '/vi/shipping-from-china-to-' + country + '/');
export const vietnameseCoastalMarketRoutes = ['sri-lanka','greece','portugal']
 .map(country => '/vi/shipping-from-china-to-' + country + '/');
export const vietnamesePortMarketRoutes = ['italy','morocco','belgium','poland','sweden','turkey']
 .map(country => '/vi/shipping-from-china-to-' + country + '/');
export const vietnameseRouteCountryRoutes = ['canada','australia','japan','south-korea','malaysia','singapore','indonesia','philippines','netherlands','united-kingdom','france','united-states','kenya','tanzania','south-africa']
 .map(country => '/vi/shipping-from-china-to-' + country + '/');
export const vietnameseGulfRoutes = Object.values(thaiGulfRoutes).map(path => path.replace(/^\/th\//,'/vi/'));
export const vietnameseLatinRoutes = Object.values(thaiLatinRoutes).map(path => path.replace(/^\/th\//,'/vi/'));
export const vietnameseNewMarketRoutes = ['colombia','ivory-coast','senegal','panama','costa-rica','spain','germany','togo','benin','cameroon']
 .map(country => '/vi/shipping-from-china-to-' + country + '/');
export const vietnameseUsedGoodsRoutes = Object.values(thaiUsedGoodsRoutes).map(path=>path.replace(/^\/th\//,'/vi/'));
export const vietnameseEditorialRoutes = ['nigeria','peru'].map(country=>'/vi/shipping-from-china-to-'+country+'/');
export const vietnameseCentralRegionRoutes = ['central-africa','central-america','middle-east','latin-america','west-africa','europe'].map(region=>'/vi/shipping-from-china-to-'+region+'/');
export const vietnameseLandMarketRoutes = ['kazakhstan','uzbekistan','kyrgyzstan','tajikistan','turkmenistan','russia']
 .map(country => '/vi/shipping-from-china-to-' + country + '/');
export const vietnameseCentralAsiaRoute = '/vi/shipping-from-china-to-central-asia/';
export const vietnameseCoolingRoutes = {ac:thaiRoutes.portableAc.replace(/^\/th\//,'/vi/'),fridge:thaiRoutes.portableFridge.replace(/^\/th\//,'/vi/')};
export const vietnameseImplementedRoutes = new Set([...Object.values(vietnameseRoutes), ...vietnameseAudioCategoryRoutes, ...vietnameseKitchenPackageRoutes, ...vietnameseBuyerRoutes, ...vietnameseCookingRoutes, ...Object.values(vietnameseModelCatalogues), ...vietnameseFoodRoutes, ...vietnameseMerchandisingRoutes, ...vietnameseFilmGuideRoutes, ...vietnameseFreightMarketRoutes, ...vietnameseCoastalMarketRoutes, ...vietnamesePortMarketRoutes, ...vietnameseRouteCountryRoutes, ...vietnameseGulfRoutes, ...vietnameseLatinRoutes, ...vietnameseNewMarketRoutes, ...vietnameseUsedGoodsRoutes, ...vietnameseEditorialRoutes, ...vietnameseCentralRegionRoutes, ...vietnameseLandMarketRoutes, vietnameseCentralAsiaRoute, ...Object.values(vietnameseCoolingRoutes)]);
export const vietnamesePlannedRoutes = new Set(Object.values(thaiRoutes).map(path => path.replace(/^\/th\//, '/vi/')));
vietnamesePlannedRoutes.add('/vi/shipping-from-china-to-portugal/');

export function isVietnamesePreviewEnabled() {
  return import.meta.env?.VITE_DDNZ_VIETNAMESE_PREVIEW === '1' && typeof window !== 'undefined'
    && ['127.0.0.1', 'localhost', '[::1]'].includes(window.location.hostname);
}

export function vietnameseRouteFor(path) {
  const normalized = base(path).replace(/^\/(?:vi|zh-cn|th|es|ar|ru|fr|pt|tr)(?=\/|$)/, '') || '/';
  const candidate = normalized === '/' ? '/vi/' : '/vi' + normalized + '/';
  return vietnameseImplementedRoutes.has(candidate) ? candidate : undefined;
}

export function isVietnameseReleaseEnabled() {
  return import.meta.env?.VITE_DDNZ_VIETNAMESE_RELEASE === '1'
    || (typeof process !== 'undefined' && process.env.VITE_DDNZ_VIETNAMESE_RELEASE === '1');
}

export function isVietnameseAvailable() {
  return isVietnameseReleaseEnabled() || isVietnamesePreviewEnabled();
}
