import VietnameseFullInquiry from '../inquiry/VietnameseFullInquiry';
import {isVietnameseReleaseEnabled} from './routes.mjs';
import { Fragment, useEffect, useRef, useState, type ComponentProps, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LanguageProvider } from '../../contexts/LanguageContext';
import HomepageMain from '../../pages/HomepageMain';
import HomepageSections from '../../pages/HomepageSections';
import LocalizedCountryFreightContent, { vietnameseFreightTrail } from '../freight/candidate-markets/LocalizedCountryFreightContent';
import ThaiRouteCountryContent from '../freight/candidate-markets/ThaiRouteCountryContent';
import ThaiGulfCountryContent, { vietnameseGulfTrail } from '../freight/ThaiGulfCountryContent';
import type { ThaiGulfCountry } from '../freight/gulfCountriesThai';
import { vietnameseGulfCountries } from './locales/gulf-countries';
import ThaiLatinCountryContent, { vietnameseLatinFaqLabels, vietnameseLatinTrail } from '../freight/ThaiLatinCountryContent';
import type { ThaiLatinCountry } from '../freight/latinCountriesThai';
import { vietnameseLatinCountries } from './locales/latin-countries';
import NewMarketContent, { vietnameseNewMarketTrail } from '../freight/new-markets/NewMarketContent';
import type { NewMarket } from '../freight/new-markets/model';
import { vietnameseNewMarkets } from './locales/new-markets';
import UsedGoodsContent, { vietnameseUsedGoodsTrail, type UsedGoodsCountry } from '../freight/UsedGoodsContent';
import { vietnameseUsedGoodsDestinations } from './locales/used-goods';
import '../freight/used-goods.css';
import '../freight/used-goods-port-map.css';
import type { ThaiRouteCountry } from '../freight/candidate-markets/thaiRouteCountries';
import { vietnameseRouteCountries } from './locales/route-countries';
import CoastalMarketContent from '../freight/candidate-markets/CoastalMarketContent';
import { getCoastalMarketCopy, type CoastalMarket } from '../freight/candidate-markets/coastalMarketCopy';
import { PortMarketContent } from '../freight/candidate-markets/PortMarketContent';
import type { PortMarketCountry } from '../freight/candidate-markets/portMarkets';
import ThaiCentralAsiaCountryContent from '../freight/ThaiCentralAsiaCountryContent';
import CentralAsiaOverviewContent from '../freight/CentralAsiaOverviewContent';
import type { ThaiCentralAsiaCountry } from '../freight/thaiCentralAsiaCountries';
import { vietnameseCentralAsia } from './centralAsia';
import { vietnameseLandMarkets } from './landMarkets';
import { localizedCountryMarket } from '../freight/candidate-markets/country-locales';
import type { CandidateCountry } from '../freight/candidate-markets/model';
import AudioContent from '../audio/AudioContent';
import { audioMeta } from '../audio/copy';
import { vietnameseAudioOverview } from '../audio/viBuying';
import AudioCategoryContent from '../audio/AudioCategoryContent';
import { audioCategoryMeta, audioCategoryRoot, audioCategorySchema, audioCategoryCopy, categoryIndex } from '../audio/categories';
import LocalizedPackageContent from '../commercial-kitchen/LocalizedPackageContent';
import { packageMeta, restaurantPackageCopy } from '../commercial-kitchen/packageLocalization';
import { libraryOrder } from '../commercial-kitchen/data/restaurant-scenarios.mjs';
import LocalizedPowerPage from '../portable-power-catalogue/LocalizedPowerPage';
import LocalizedStoragePage from '../home-storage/LocalizedStoragePage';
import LocalizedBicyclesPage from '../electric-bicycles/LocalizedBicyclesPage';
import { ElectricTricyclesContent } from '../electric-tricycles/ElectricTricyclesPage';
import { ElectricUtilityVehiclesContent } from '../electric-utility-vehicles/ElectricUtilityVehiclesPage';
import vietnameseTricycleCopy from '../electric-tricycles/vi.json';
import vietnameseUtilityCopy from '../electric-utility-vehicles/vi.json';
import vietnamesePowerCopy from '../portable-power-catalogue/vi.json';
import vietnameseStorageCopy from '../home-storage/vi.json';
import vietnameseBicycleCopy from '../electric-bicycles/vi.json';
import '../electric-mobility/electric-mobility.css';
import '../electric-bicycles/electric-bicycles.css';
import '../portable-power-catalogue/portable-power-catalogue.css';
import '../home-storage/home-storage.css';
import CoffeeContent from '../coffee/CoffeeContent';
import { coffeeMeta } from '../coffee/data.mjs';
import { seriesListItems, seriesModels } from '../product-series/models.mjs';
import ThaiRegionContent, { vietnameseRegionTrail } from '../freight/ThaiRegionContent';
import { vietnameseOceanRegions, type VietnameseOceanRegion } from './locales/ocean-regions';
import { vietnameseCentralRegions, type VietnameseCentralRegion } from './locales/central-regions';
import MarketLocalizedContent, { vietnameseEditorialTrail } from '../freight/MarketLocalizedContent';
import { vietnameseMarketStories } from '../freight/market-locales/vi';
import ThaiFreightPage from '../thai-preview/ThaiFreightPage';
import { vietnameseThailand } from './locales/thailand';
import BuyerGuideContent from '../buyer-guides/BuyerGuideContent';
import { buyerCopyFor, buyerGuideForPath, buyerGroupPath, buyerMeta } from '../buyer-guides/data.mjs';
import LegalModal from '../../components/LegalModal';
import '../buyer-guides/buyer-guides.css';
import CookingSelectionContent from '../commercial-kitchen/CookingSelectionContent';
import InductionCookingContent from '../commercial-kitchen/InductionCookingContent';
import { useSharedKitchenList } from '../commercial-kitchen/components/SharedKitchenList';
import { cookingSelectionBreadcrumb, cookingSelectionGroup, cookingSelectionSchema, getCookingSelectionPage } from '../commercial-kitchen/data/cookingSelectionPages.mjs';
import { getInductionPage, inductionModelsForPage } from '../commercial-kitchen/data/inductionPage.mjs';
import '../commercial-kitchen/styles/induction-catalogue.css';
import '../commercial-kitchen/components/shared-kitchen-list.css';
import LocalizedScootersPage from '../electric-mobility/LocalizedScootersPage';
import {scooterVietnamese} from '../electric-mobility/scooters-vi';
import scooters from '../electric-mobility/catalogue.json';
import LocalizedScreenProtectorContent from '../screen-protectors/LocalizedScreenProtectorContent';
import {phoneCopy} from '../screen-protectors/localization.mjs';
import MobileContent from '../mobile-sourcing/MobileContent';
import {mobileMetadata} from '../mobile-sourcing/seo.mjs';
import {copyFor as mobileCopyFor} from '../mobile-sourcing/catalog.mjs';
import {ui as mobileUi} from '../mobile-sourcing/locales.mjs';
import '../mobile-sourcing/mobile-sourcing.css';
import OutdoorContent from '../outdoor-sourcing/OutdoorContent';
import PowerGuideContent from '../outdoor-sourcing/PowerGuideContent';
import {outdoorMetadata,powerGuideMetadata} from '../outdoor-sourcing/seo.mjs';
import {outdoorCategoryFromSearch,outdoorCategorySearch} from '../outdoor-sourcing/navigation.mjs';
import '../outdoor-sourcing/outdoor.css';
import '../outdoor-sourcing/power-guide.css';
import '../catalogue-additions/supplements.css';
import LocalizedKitchenContent from '../commercial-kitchen/LocalizedKitchenContent';
import {getLocalizedKitchenMetadata} from '../commercial-kitchen/data/localization.mjs';
import LocalizedCategoryContent from '../commercial-kitchen/LocalizedCategoryContent';
import {kitchenCategories} from '../commercial-kitchen/data/categories.mjs';
import {categoryMeta,translatedCategorySchema} from '../commercial-kitchen/categoryLocalization';
import '../commercial-kitchen/styles/kitchen.css';
import '../commercial-kitchen/styles/category.css';
import RefrigerationContent from '../refrigeration/RefrigerationContent';
import vietnameseRefrigeration from '../refrigeration/locales/vi.json';
import ScooterPartsPage from '../electric-mobility/ScooterPartsPage';
import { partsMetadata } from '../electric-mobility/parts-i18n';
import scooterParts from '../electric-mobility/parts-catalogue.json';
import FilmGuideContent from '../film-guide/FilmGuideContent';
import { filmGuideKind, filmGuideText } from '../film-guide/copy';
import LocalizedFoodContent from '../food-processing/LocalizedFoodContent';
import { localizedFoodPage, localizedFoodSchema } from '../food-processing/localization';
import { MerchandisingContent, merchandisingMetadata } from '../refrigeration/MerchandisingContent';
import { merchandisingPages } from '../refrigeration/merchandisingModels.mjs';
import { bakeryDisplayPath, ingredientRailPath } from '../refrigeration/merchandisingRoutes.mjs';
import { vietnameseMerchandising } from '../refrigeration/merchandising-vi';
import LocalizedCoolingContent from '../outdoor-sourcing/LocalizedCoolingContent.jsx';
import { coolingCopy } from '../outdoor-sourcing/cooling-copy.mjs';
import { acProducts } from '../outdoor-sourcing/ac-catalog.mjs';
import { fridgeProducts } from '../outdoor-sourcing/fridge-catalog.mjs';
import '../food-processing/food-processing.css';
import '../product-series/series.css';
import '../outdoor-sourcing/outdoor.css';
import '../outdoor-sourcing/ac.css';
import '../outdoor-sourcing/fridge.css';
import '../outdoor-sourcing/cooling-localized.css';
import { getLocalizedHomeFaqs } from '../../data/homeFaqData';
import { vietnameseHomeMeta } from './homeCopy';
import { VietnameseHomepageScope } from './homeLocale';
import LocalizedCalculator from '../screen-protectors/LocalizedCalculator.jsx';
import { vietnameseCalculatorMeta } from '../screen-protectors/locales/calculator-vi.mjs';
import { readHandoff } from '../screen-protectors/handoff.mjs';
import '../screen-protectors/screen-protectors.css';
import '../screen-protectors/phone-localized.css';
import { quoteParamsForLocation } from '../../lib/quoteLinkPolicy.mjs';
import VietnameseSitePage, { VietnameseSiteHeader, VietnameseSiteFooter, vietnameseSiteBreadcrumbs } from './VietnameseSitePage';
import { sitePages } from './sitePages';
import VietnameseCountryPage, { vietnamCountryFaq } from './VietnameseCountryPage';
import VietnameseCorePages, { vietnameseLabels, vietnamesePageCopy } from './VietnameseCorePages';
import { vietnameseRoutes as route, vietnameseAudioCategoryRoutes, vietnameseKitchenPackageRoutes, vietnameseBuyerRoutes, vietnameseCookingRoutes, vietnameseModelCatalogues, vietnameseFoodRoutes, vietnameseMerchandisingRoutes, vietnameseFilmGuideRoutes, vietnameseFreightMarketRoutes, vietnameseCoastalMarketRoutes, vietnamesePortMarketRoutes, vietnameseRouteCountryRoutes, vietnameseGulfRoutes, vietnameseLatinRoutes, vietnameseNewMarketRoutes, vietnameseUsedGoodsRoutes, vietnameseCentralRegionRoutes, vietnameseEditorialRoutes, vietnameseLandMarketRoutes, vietnameseCentralAsiaRoute, vietnameseCoolingRoutes, vietnameseRouteFor } from './routes.mjs';
import { vietnameseHomePath } from './homeLocale';
import { vietnamesePortMarkets } from './portMarkets';
import '../freight/freight.css';
import '../freight/gulf-stories.css';
import '../freight/candidate-markets/candidate.css';
import './preview.css';
import { freightDescription, freightTitle, modes, quotePath, scopes } from './copy';

const quoteTitle = 'Yêu cầu báo giá vận chuyển từ Trung Quốc';
const site = 'https://www.ddnzglobal.com';

function portForPath(path: string) {
  if (!vietnamesePortMarketRoutes.includes(path)) return null;
  const country = path.slice('/vi/shipping-from-china-to-'.length, -1) as PortMarketCountry;
  return { country, copy: vietnamesePortMarkets[country] };
}

function routeCountryForPath(path: string) {
  if (!vietnameseRouteCountryRoutes.includes(path)) return null;
  const country = path.slice('/vi/shipping-from-china-to-'.length, -1) as ThaiRouteCountry;
  const copy = vietnameseRouteCountries[country];
  return copy ? {country, copy} : null;
}

function gulfForPath(path:string) {
  if (!vietnameseGulfRoutes.includes(path)) return null;
  const country = path.slice('/vi/shipping-from-china-to-'.length, -1) as ThaiGulfCountry;
  return {country,copy:vietnameseGulfCountries[country]};
}

function latinForPath(path:string) {
  if (!vietnameseLatinRoutes.includes(path)) return null;
  const country=path.slice('/vi/shipping-from-china-to-'.length,-1) as ThaiLatinCountry;
  return {country,copy:vietnameseLatinCountries[country]};
}

function newMarketForPath(path:string) {
  if (!vietnameseNewMarketRoutes.includes(path)) return null;
  const country=path.slice('/vi/shipping-from-china-to-'.length,-1) as NewMarket;
  return {country,copy:vietnameseNewMarkets[country]};
}

function usedGoodsForPath(path:string) {
  if (!vietnameseUsedGoodsRoutes.includes(path)) return null;
  const country=path.slice('/vi/shipping-from-china-to-'.length,-1) as UsedGoodsCountry;
  return {country,copy:vietnameseUsedGoodsDestinations[country]};
}

function landForPath(path: string) {
  if (!vietnameseLandMarketRoutes.includes(path)) return null;
  const country = path.slice('/vi/shipping-from-china-to-'.length, -1) as ThaiCentralAsiaCountry;
  return { country, copy: vietnameseLandMarkets[country] };
}

function coastalForPath(path: string) {
  if (!vietnameseCoastalMarketRoutes.includes(path)) return null;
  const country = path.slice('/vi/shipping-from-china-to-'.length, -1) as CoastalMarket;
  return { country, copy: getCoastalMarketCopy(country, 'vi') };
}

function marketForPath(path: string) {
  if (!vietnameseFreightMarketRoutes.includes(path)) return null;
  const country = path.slice('/vi/shipping-from-china-to-'.length, -1) as CandidateCountry;
  const market = localizedCountryMarket(country, 'vi');
  return market ? { country, market } : null;
}

function audioForPath(path: string) {
  if (!vietnameseAudioCategoryRoutes.includes(path)) return null;
  const index = categoryIndex(path);
  return { index, label: audioCategoryCopy('vi').names[index], ...audioCategoryMeta(index, 'vi') };
}

function kitchenPackageForPath(path: string) {
  if (!vietnameseKitchenPackageRoutes.includes(path)) return null;
  const slug = path === vietnameseKitchenPackageRoutes[0] ? undefined : path.split('/').at(-2);
  const copy = restaurantPackageCopy('vi');
  const meta = packageMeta(path.slice(3,-1),'vi');
  return { slug, label: slug ? copy.scenarios[libraryOrder.indexOf(slug)].name : copy.ui.title, title:meta.title.replace(/ \| DDNZ$/,''), description:meta.description };
}

const modelCatalogues = {
  [vietnameseModelCatalogues.power]: {copy:vietnamesePowerCopy, label:'Trạm điện di động', Content:LocalizedPowerPage},
  [vietnameseModelCatalogues.storage]: {copy:vietnameseStorageCopy, label:'Pin lưu trữ điện gia đình', Content:LocalizedStoragePage},
  [vietnameseModelCatalogues.bicycle]: {copy:vietnameseBicycleCopy, label:'Xe đạp điện', Content:LocalizedBicyclesPage},
  [vietnameseModelCatalogues.tricycle]: {copy:vietnameseTricycleCopy, label:'Xe ba bánh điện', Content:ElectricTricyclesContent},
  [vietnameseModelCatalogues.utility]: {copy:vietnameseUtilityCopy, label:'Xe điện bốn bánh', Content:ElectricUtilityVehiclesContent},
};

function centralRegionForPath(path:string) {
  if (!vietnameseCentralRegionRoutes.includes(path)) return null;
  const region=path.slice('/vi/shipping-from-china-to-'.length,-1) as VietnameseCentralRegion|VietnameseOceanRegion;
  return {region,copy:region in vietnameseCentralRegions ? vietnameseCentralRegions[region as VietnameseCentralRegion] : vietnameseOceanRegions[region as VietnameseOceanRegion]};
}

function editorialForPath(path:string) {
  if (!vietnameseEditorialRoutes.includes(path)) return null;
  const country = path===vietnameseEditorialRoutes[0] ? 'nigeria' : 'peru';
  return {country,copy:vietnameseMarketStories[country]} as const;
}

function buyerForPath(path:string) {
  if (!vietnameseBuyerRoutes.includes(path)) return null;
  const guide=buyerGuideForPath(path.slice(3));
  return guide ? {guide,copy:buyerCopyFor('vi').guides[guide.id],...buyerMeta(guide,'vi')} : null;
}

function cookingForPath(path:string) {
  if (!vietnameseCookingRoutes.includes(path)) return null;
  const group = cookingSelectionGroup(path.slice(3,-1));
  const page = group ? getCookingSelectionPage(group,'vi') : getInductionPage('vi');
  const crumbs = group ? cookingSelectionBreadcrumb(group,'vi') : [
    ['Trang chủ',route.home], ['Sản phẩm và OEM',route.products],
    ['Thiết bị bếp công nghiệp',vietnameseHomePath('/sourcing/commercial-kitchen-equipment-from-china/')],
    [page.label,path],
  ];
  return { group, page, crumbs };
}

function VietnameseCooking({path,cooking}:{path:string;cooking:NonNullable<ReturnType<typeof cookingForPath>>}) {
  const {add,count,status}=useSharedKitchenList('vi');
  const breadcrumbs=<ViCatalogueBreadcrumbs items={cooking.crumbs} className="kitchen-breadcrumb wrap" path={path}/>;
  return cooking.group
    ? <CookingSelectionContent group={cooking.group} locale="vi" onAdd={add} count={count} status={status} breadcrumbs={breadcrumbs}/>
    : <InductionCookingContent locale="vi" onAdd={add} count={count} status={status} breadcrumbs={breadcrumbs}/>;
}

function foodForPath(path: string) {
  return vietnameseFoodRoutes.includes(path) ? localizedFoodPage(path.slice(3, -1), 'vi') : null;
}

function coolingForPath(path: string) {
  const kind = path === vietnameseCoolingRoutes.ac ? 'ac' : path === vietnameseCoolingRoutes.fridge ? 'fridge' : null;
  if (!kind) return null;
  const copy = coolingCopy('vi');
  return { kind, label:copy[kind], title:copy[kind+'Title'], description:copy[kind === 'ac' ? 'trialAc' : 'trialFridge'], models:kind === 'ac' ? acProducts : fridgeProducts };
}

function merchandisingForPath(path: string) {
  if (!vietnameseMerchandisingRoutes.includes(path)) return null;
  const key = path.slice(3,-1);
  if (key !== bakeryDisplayPath && key !== ingredientRailPath) return null;
  const page = merchandisingPages[key];
  return { key: key as ComponentProps<typeof MerchandisingContent>['path'], page, title: vietnameseMerchandising[page.heading], description: merchandisingMetadata(key,'vi').description };
}

const breadcrumbsLabel = 'Đường dẫn';
function ViCatalogueBreadcrumbs({ items, path, className }: { items: string[][]; path: string; className: string }) {
  return <nav className={className} aria-label={breadcrumbsLabel}>
    {items.map(([label, href], index) => <Fragment key={href}>
      {index > 0 && <span aria-hidden="true"> / </span>}
      {href === path ? <span aria-current="page">{label}</span> : <a href={href}>{label}</a>}
    </Fragment>)}
  </nav>;
}

const guideCrumbs = (path: string, title: string) => [
  ['Trang chủ', route.home],
  ['Kính cường lực điện thoại', vietnameseHomePath('/screen-protectors/')],
  ...(path === vietnameseFilmGuideRoutes[0] ? [] : [['Hướng dẫn mua kính cường lực', vietnameseFilmGuideRoutes[0]]]),
  [title, path],
];

const foodCrumbs = (path: string, title: string) => [
  ['Trang chủ', route.home],
  ['Sản phẩm và OEM', route.products],
  ...(path === vietnameseFoodRoutes[0] ? [] : [['Danh mục máy chế biến thực phẩm', vietnameseFoodRoutes[0]]]),
  [title, path],
];

const merchandisingCrumbs = (path: string, label: string) => [
  ['Trang chủ', route.home],
  ['Sản phẩm và OEM', route.products],
  [vietnameseMerchandising.refrigeration, vietnameseHomePath('/refrigeration-equipment/')],
  [label, path],
];
const kitchenPackageCrumbs = (path: string, label: string) => [
  ['Trang chủ', route.home], ['Sản phẩm và OEM', route.products],
  ...(path === vietnameseKitchenPackageRoutes[0] ? [] : [['Bộ thiết bị bếp nhà hàng', vietnameseKitchenPackageRoutes[0]]]), [label, path],
];
const buyerCrumbs=(path:string,buyer:NonNullable<ReturnType<typeof buyerForPath>>) => {
  const copy=buyerCopyFor('vi');
  return [[copy.home,route.home],[copy[buyer.guide.group],vietnameseHomePath(buyerGroupPath(buyer.guide.group))],[buyer.copy.card,path]];
};
const scooterPartsCrumbs = [['Trang chủ',route.home],['Xe scooter điện',route.scooters],['Phụ tùng scooter điện',route.scooterParts]];
const audioCrumbs = (path: string, label: string) => [
  ['Trang chủ', route.home], ['Sản phẩm và OEM', route.products],
  ['Loa và thiết bị âm thanh', vietnameseHomePath(audioCategoryRoot+'/')], [label, path],
];
const coolingCrumbs = (path: string, label: string) => [['Trang chủ',route.home],['Sản phẩm và OEM',route.products],[label,path]];

const vietnameseMobilePages:Record<string,'hub'|'cases'|'compare'|'straps'> = {[route.mobile]:'hub',[route.phoneCases]:'cases',[route.phoneMaterials]:'compare',[route.phoneStraps]:'straps'};
const vietnameseKitchenCategory = (path:string) => [route.iceMachines,route.electricFryers,route.electricGriddles].some(routePath=>routePath===path) ? kitchenCategories.find(cat=>'/vi'+cat.path===path) : null;

export function vietnamesePageMetadata(path: string) {
  const country = path === route.country;
  const thailand = path === route.thailand ? vietnameseThailand : null;
  const central = path === vietnameseCentralAsiaRoute ? vietnameseCentralAsia : null;
  const quote = path === route.quote;
  const calculator = path === route.filmCalculator;
  const films = path === route.filmCompare ? phoneCopy('vi').seo.compare : path === route.filmHome ? phoneCopy('vi').seo.home : null;
  const category = vietnameseKitchenCategory(path);
  const mobileId = vietnameseMobilePages[path];
  const mobile = mobileId ? mobileMetadata(mobileId,'vi') : null;
  const outdoor = path === route.outdoor ? outdoorMetadata('vi') : path === route.powerGuide ? powerGuideMetadata('vi') : null;
  const kitchenPage = path === route.kitchen ? getLocalizedKitchenMetadata('vi') : null;
  const categoryPage = category ? categoryMeta(category,'vi') : null;
  const coldPage = path === route.refrigeration ? vietnameseRefrigeration : null;
  const scootersPage = path === route.scooters ? scooterVietnamese : null;
  const parts = path === route.scooterParts ? partsMetadata('vi') : null;
  const audioRoot = path === route.audio ? audioMeta('vi') : null;
  const coffee = path === route.coffee ? coffeeMeta('vi') : null;
  const homepage = path === route.home;
  const freightMarket = marketForPath(path);
  const coastal = coastalForPath(path);
  const port = portForPath(path);
  const land = landForPath(path);
  const routeCountry = routeCountryForPath(path);
  const gulf = gulfForPath(path);
  const latin = latinForPath(path);
  const newMarket = newMarketForPath(path);
  const usedGoods = usedGoodsForPath(path);
  const centralRegion = centralRegionForPath(path);
  const editorial = editorialForPath(path);
  const regional = gulf ?? latin ?? newMarket ?? usedGoods;
  const regionalTrail = gulf ? vietnameseGulfTrail(gulf.country) : latin ? vietnameseLatinTrail(latin.country) : newMarket ? vietnameseNewMarketTrail(newMarket.country) : usedGoods ? vietnameseUsedGoodsTrail(usedGoods.country) : null;
  const regionalFaq = gulf?.copy.faq ?? (latin ? [[vietnameseLatinFaqLabels[0],latin.copy.arrival],[vietnameseLatinFaqLabels[1],latin.copy.preparation]] : usedGoods ? usedGoods.copy.planning.faq : null);
  const market = coastal ? { country: coastal.country, destination: coastal.copy.name, title: coastal.copy.searchTitle, description: coastal.copy.description, faq: coastal.copy.faq }
    : port ? { country: port.country, destination: port.copy.name, title: port.copy.title, description: port.copy.intro, faq: [port.copy.faq] }
    : routeCountry ? {country:routeCountry.country, destination:routeCountry.copy.name, title:routeCountry.copy.title, description:routeCountry.copy.intro, faq:routeCountry.copy.question ? [routeCountry.copy.question] : undefined}
    : freightMarket ? { country: freightMarket.country, destination: freightMarket.market.name, title: freightMarket.market.search?.title ?? freightMarket.market.copy.title, description: freightMarket.market.search?.description ?? freightMarket.market.copy.intro, faq: freightMarket.market.copy.questions }
    : null;
  const destination = market?.destination ?? regional?.copy.name ?? land?.copy.name ?? central?.name ?? centralRegion?.copy.name ?? editorial?.copy.country ?? thailand?.name ?? (country ? 'Việt Nam' : null);
  const food = foodForPath(path);
  const merchandising = merchandisingForPath(path);
  const cooling = coolingForPath(path);
  const audio = audioForPath(path);
  const kitchenPackage = kitchenPackageForPath(path);
  const buyer = buyerForPath(path);
  const cooking = cookingForPath(path);
  const models = modelCatalogues[path];
  const guide = vietnameseFilmGuideRoutes.includes(path) ? filmGuideText('vi', filmGuideKind(path)) : null;
  const page = sitePages[path];
  const title = market?.title ?? regional?.copy.title ?? land?.copy.title ?? central?.title ?? centralRegion?.copy.title ?? editorial?.copy.title.replace(/ \| DDNZ$/,'') ?? merchandising?.title ?? cooling?.title ?? audio?.title ?? kitchenPackage?.title ?? models?.copy.title.replace(/ \| DDNZ(?: Global)?$/,'') ?? coffee?.title.replace(/ \| DDNZ$/,'') ?? audioRoot?.title.replace(/ \| DDNZ$/,'') ?? thailand?.title ?? buyer?.title.replace(/ \| DDNZ$/,'') ?? cooking?.page.title.replace(/ \| DDNZ$/,'') ?? films?.title.replace(/ \| DDNZ$/,'') ?? mobile?.title.replace(/ \| DDNZ(?: Global)?$/,'') ?? outdoor?.title.replace(/ \| DDNZ(?: Global)?$/,'') ?? kitchenPage?.title.replace(/ \| DDNZ$/,'') ?? categoryPage?.title.replace(/ \| DDNZ$/,'') ?? coldPage?.title ?? scootersPage?.title.replace(/ \| DDNZ Global$/,'') ?? parts?.title.replace(/ \| DDNZ$/,'') ?? (guide ? guide.title : food ? food.title : homepage ? vietnameseHomeMeta.heading : country ? freightTitle : quote ? quoteTitle : calculator ? vietnameseCalculatorMeta.title.replace(' | DDNZ', '') : (page ?? vietnamesePageCopy[path]).title);
  const description = market?.description ?? regional?.copy.intro ?? land?.copy.intro ?? central?.description ?? centralRegion?.copy.description ?? editorial?.copy.desc ?? merchandising?.description ?? cooling?.description ?? audio?.description ?? kitchenPackage?.description ?? models?.copy.summary ?? coffee?.description ?? audioRoot?.description ?? thailand?.description ?? buyer?.description ?? cooking?.page.description ?? films?.description ?? mobile?.description ?? outdoor?.description ?? kitchenPage?.description ?? categoryPage?.description ?? coldPage?.intro ?? scootersPage?.summary ?? parts?.desc ?? (guide ? guide.intro : food ? food.intro : homepage ? vietnameseHomeMeta.description : country ? freightDescription : quote ? 'Chuẩn bị yêu cầu mua hàng, kiểm hàng hoặc vận chuyển từ Trung Quốc bằng tiếng Việt.' : calculator ? vietnameseCalculatorMeta.description : (page ?? vietnamesePageCopy[path]).description);
  const parent = country || [route.lcl,route.air,route.ddp].some(item=>item===path) ? route.sea
    : [route.supplier,route.inspection,route.consolidation].some(item=>item===path) ? route.sourcing : '';
  const crumbs = mobile ? [['Trang chủ',route.home],[mobileCopyFor(mobileUi.hub,'vi'),route.mobile],...(mobileId!=='hub'?[[mobileCopyFor(mobileUi[mobileId],'vi'),path]]:[])] : outdoor ? [['Trang chủ',route.home],['Thiết bị dã ngoại',route.outdoor],...(path===route.powerGuide?[['Hướng dẫn chọn trạm điện',path]]:[])] : kitchenPage ? coolingCrumbs(path,'Thiết bị bếp công nghiệp') : categoryPage ? coolingCrumbs(path,categoryPage.title.replace(/ \| DDNZ$/,'')) : films ? [['Trang chủ',route.home],['Kính cường lực điện thoại',route.filmHome],...(path===route.filmCompare?[['So sánh kính cường lực',path]]:[])] : coldPage ? coolingCrumbs(path,'Thiết bị làm lạnh thương mại') : scootersPage ? coolingCrumbs(path,'Xe scooter điện') : parts ? scooterPartsCrumbs : cooking ? cooking.crumbs : buyer ? buyerCrumbs(path,buyer) : thailand ? vietnameseFreightTrail('thailand',thailand.name).map(item=>[item.name,item.path]) : editorial ? vietnameseEditorialTrail(editorial.country) : centralRegion ? vietnameseRegionTrail(centralRegion.region) : regionalTrail ? regionalTrail.map(item=>[item.name,item.path]) : land || central ? [['Trang chủ',route.home],['Vận tải biển',route.sea],['Trung Á',vietnameseCentralAsiaRoute],...(land ? [[land.copy.name,path]] : [])] : market ? vietnameseFreightTrail(market.country, market.destination).map(item=>[item.name,item.path]) : merchandising ? merchandisingCrumbs(path,vietnameseMerchandising[merchandising.page.label]) : cooling ? coolingCrumbs(path,cooling.label) : audio ? audioCrumbs(path,audio.label) : kitchenPackage ? kitchenPackageCrumbs(path,kitchenPackage.label) : models ? coolingCrumbs(path,models.label) : coffee ? coolingCrumbs(path,'Máy pha cà phê công nghiệp') : audioRoot ? coolingCrumbs(path,'Loa và thiết bị âm thanh') : guide ? guideCrumbs(path, guide.title) : food ? foodCrumbs(path, food.title) : page ? vietnameseSiteBreadcrumbs(path).map(crumb=>[crumb.name,crumb.path]) : [['Trang chủ', route.home], ...(parent ? [[vietnameseLabels[parent],parent]] : []),
    ...(path===route.home ? [] : [[country ? 'Việt Nam' : calculator ? 'Tính chi phí kính cường lực' : vietnameseLabels[path], path]])];
  const schema = {
    '@context':'https://schema.org', '@graph':[
      ...(['/vi/shipping-from-china-to-australia/', '/vi/shipping-from-china-to-new-zealand/', '/vi/shipping-from-china-to-thailand/', '/vi/shipping-from-china-to-turkey/'].includes(path)
        ? [{'@type':'WebPage', '@id':site+path+'#webpage', name:title, description, url:site+path, inLanguage:'vi'}] : []),
      { '@type':quote ? 'ContactPage' : destination ? 'Service' : food || merchandising || cooling || audio || kitchenPackage || models || coffee || audioRoot || cooking || parts || scootersPage || coldPage || films || category || kitchenPage || outdoor || mobile ? 'CollectionPage' : page?.kind ?? 'WebPage', name:title, description,
        url:site+path, inLanguage:'vi', ...(destination && {
          areaServed: destination, provider:{'@type':'Organization',name:'Heaven Born'},
        }) },
      ...(crumbs.length ? [{ '@type':'BreadcrumbList', itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item:site+item})) }] : []),
      ...(scootersPage ? [{ '@type':'ItemList', itemListElement:scooters.map((item,i)=>({'@type':'ListItem',position:i+1,name:scootersPage.names[i],url:site+path+'#'+item.code.toLowerCase()})) }] : []),
      ...(parts ? [{ '@type':'ItemList', itemListElement:scooterParts.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.id,url:site+path+'#'+item.slug})) }] : []),
      ...(kitchenPage ? kitchenPage.structuredData['@graph'].slice(1) : []),
      ...(category ? [translatedCategorySchema(category,'vi').mainEntity] : []),
      ...(cooking ? [cooking.group ? cookingSelectionSchema(cooking.group,'vi')['@graph'][0].mainEntity : {'@type':'ItemList',itemListElement:inductionModelsForPage.map((model,i)=>({'@type':'ListItem',position:i+1,name:model.model,url:site+path+'#model-'+model.id}))}] : []),
      ...(coffee || audioRoot ? [{ '@type':'ItemList', itemListElement:seriesListItems(seriesModels.filter(model=>model.family===(coffee?'coffee':'speaker')),'vi',path.slice(3)) }] : []),
      ...(buyer ? [{'@type':'FAQPage',mainEntity:buyer.copy.faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}] : []),
      ...(audioRoot ? [{'@type':'FAQPage',mainEntity:vietnameseAudioOverview.faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}] : []),
      ...(audio ? audioCategorySchema(audio.index, 'vi')['@graph'].filter(item=>item['@type']==='ItemList') : []),
      ...(food ? localizedFoodSchema(food, 'vi')['@graph'].filter(item=>item['@type']==='ItemList') : []),
      ...(merchandising ? [{ '@type':'ItemList', '@id':site+path+'#models', itemListElement:merchandising.page.groups.flatMap(group=>[...group.models]).map((model,index)=>({
        '@type':'ListItem', position:index+1, name:model.code, url:site+path+'#'+model.code.toLowerCase(),
      })) }] : []),
      ...(cooling ? [{ '@type':'ItemList', '@id':site+path+'#models', name:cooling.label, itemListElement:cooling.models.map((model,index)=>({
        '@type':'ListItem', position:index+1, name:model.model, url:site+path+'#'+cooling.kind+'-'+model.id,
      })) }] : []),
      ...(homepage ? [{ '@type':'FAQPage', mainEntity:getLocalizedHomeFaqs('vi').map(({ question, answer }) =>
        ({ '@type':'Question', name:question, acceptedAnswer:{ '@type':'Answer', text:answer } })) }] : []),
      ...(market?.faq?.length ? [{'@type':'FAQPage',mainEntity:market.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}] : []),
      ...(regionalFaq ? [{'@type':'FAQPage',mainEntity:regionalFaq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}] : []),
      ...(central ? [{'@type':'FAQPage',mainEntity:central.faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}] : []),
      ...(country ? [{'@type':'FAQPage',mainEntity:vietnamCountryFaq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}] : []),
    ],
  };
  return { title: title + ' | DDNZ Global', description, schema };
}

function VietnameseMeta({path}: {path:string}) {
  const {title,description,schema}=vietnamesePageMetadata(path);
  useEffect(() => {
    document.documentElement.lang = 'vi';
    document.documentElement.dir = 'ltr';
    document.title = title;
    const preview = !isVietnameseReleaseEnabled();
    const entries: Record<string,string> = preview ? {robots:'noindex, nofollow', description} : {description};
    for (const [name, value] of Object.entries(entries)) {
      let element = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.name = name;
        document.head.append(element);
      }
      element.content = value;
    }
    if (preview) document.querySelectorAll('link[rel=canonical], link[hreflang]').forEach(element => element.remove());
  }, [title, description]);
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>;
}

function QuotePage() {
  const {search}=useLocation();
  const params = quoteParamsForLocation(search, quotePath);
  const equipmentPlan = ['food_processing', 'food_processing_standing_grinders', 'film_guide', 'outdoor_products', 'portable_fridge_sourcing', 'audio_category', 'restaurant_kitchen_package', 'speaker_model_catalogue', 'coffee_model_catalogue', 'audio_speakers', 'audio_assortments', 'startup_plan', 'scooter_parts_catalogue', 'refrigeration_equipment_product', 'equipment_buying_support', 'screen_protector_localized', 'kitchen_category', 'gulf_configuration'].includes(params.get('source') ?? '')
    ? params.get('overviewBrief') : null;
  const initialMode = modes.find(mode=>mode.id===(params.get('shipmentType')?.toLowerCase() || ((params.get('freightPreference')==='Air' || params.get('source')==='air_freight') ? 'air' : '')));
  const requestedScope = params.get('deliveryScope');
  const initialScope = requestedScope === 'terminal' ? 'port' : scopes.find(scope => scope.id === requestedScope)?.id ?? '';
  const intents = [
    ['Freight Export','Vận chuyển hàng'],
    ['Product Sourcing','Mua hàng sỉ hoặc đặt sản xuất'],
    ['Supplier Inspection & Consolidation','Kiểm hàng hoặc gom đơn'],
  ];
  const [filmPlan] = useState(() => {
    try { return readHandoff(window.sessionStorage, params.toString(), Date.now(), 'vi'); }
    catch { return null; }
  });
  const [intent, setIntent] = useState(params.get('leadGoal') || 'Freight Export');
  const freight = intent === 'Freight Export';
  const [summary, setSummary] = useState<Array<[string,string]>>([]);
  const [contactError, setContactError] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const summaryHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (summary.length) summaryHeading.current?.focus(); }, [summary]);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    if (!value('email') && !value('phone')) {
      setContactError(true);
      setSummary([]);
      emailRef.current?.focus();
      return;
    }
    setContactError(false);
    const details: Array<[string,string]> = [
      ['Nhu cầu', intents.find(([id])=>id===intent)?.[1] ?? 'Vận chuyển hàng'],
      ['Phương thức', freight ? modes.find(mode=>mode.id===value('mode'))?.title ?? 'Cần tư vấn' : ''],
      ['Phạm vi', freight ? scopes.find(scope=>scope.id===value('scope'))?.title ?? 'Cần tư vấn' : ''],
      ['Loại container', value('container')],
      ['Nơi lấy hàng', value('origin')], ['Nơi nhận hàng', value('destination')],
      ['Mô tả hàng', value('cargo')], ['Số kiện', value('packages')], ['Trọng lượng (kg)', value('weight')],
      ['Thể tích (m³)', value('volume')], ['Ngày hàng sẵn sàng', value('ready')],
      ['Chi tiết đính kèm', intent === 'Product Sourcing' ? equipmentPlan ?? '' : ''],
      ['Kế hoạch kính cường lực',intent === 'Product Sourcing' ? filmPlan?.brief ?? '' : ''],
      ['Số lượng theo mã',value('quantity')], ['Người liên hệ', value('contact')], ['Email', value('email')], ['Điện thoại', value('phone')], ['Ghi chú', value('notes')],
    ];
    setSummary(details.filter(([,value])=>value));
  }
  return <main id="main-content" className="country-editorial gulf-page candidate-freight" lang="vi"><div className="gulf-wrap">
    <nav className="gulf-breadcrumb" aria-label="Đường dẫn"><a href={route.home}>Trang chủ</a><span aria-hidden="true">/</span><span aria-current="page">Yêu cầu báo giá</span></nav>
    <section className="gulf-section vi-freight-quote"><h1>{freight ? quoteTitle : 'Yêu cầu báo giá mua hàng hoặc dịch vụ tại Trung Quốc'}</h1><p>Nhập thông tin để kiểm tra nội dung yêu cầu. Biểu mẫu này là bản xem trước trên thiết bị của bạn.</p>
      <fieldset className="vi-intent"><legend>Bạn cần hỗ trợ gì?</legend>{intents.map(([id,label])=><button key={id} type="button" aria-pressed={intent===id} onClick={()=>{setIntent(id);setSummary([])}}>{label}</button>)}</fieldset>
      {equipmentPlan && intent === 'Product Sourcing' && <details className="vi-freight-summary" open>
        <summary>Chi tiết đã chọn từ trang trước</summary>
        <pre className="whitespace-pre-wrap break-words">{equipmentPlan}</pre>
      </details>}
      {filmPlan && intent === 'Product Sourcing' && <details className="vi-freight-summary">
        <summary>Kế hoạch kính cường lực đã đính kèm</summary>
        <pre className="whitespace-pre-wrap break-words">{filmPlan.brief}</pre>
      </details>}
      <form className="vi-freight-form"  onSubmit={prepare}>
        {freight&&<><label>Phương thức vận chuyển<select name="mode" defaultValue={initialMode?.id || ''}><option value="">Cần tư vấn</option>{modes.map(mode=><option key={mode.id} value={mode.id}>{mode.title}</option>)}</select></label>
        <label>Phạm vi giao hàng<select name="scope" defaultValue={initialScope}><option value="">Cần tư vấn</option>{scopes.map(scope=><option key={scope.id} value={scope.id}>{scope.title}</option>)}</select></label></>}
        <label>{freight ? 'Nơi lấy hàng tại Trung Quốc' : 'Nơi đặt hàng hoặc nơi kiểm hàng (nếu có)'}<input name="origin" maxLength={200} defaultValue={params.get('originText') ?? ''} placeholder="Ví dụ: Quảng Châu" /></label>
        <label>Cảng, sân bay hoặc địa chỉ nhận<input name="destination" required maxLength={240} defaultValue={params.get('destinationText') || (initialScope==='door' ? '' : initialMode?.destination) || ''} placeholder="Ví dụ: kho tại TP. Hồ Chí Minh" /></label>
        <label className="vi-freight-wide">Mô tả hàng hóa<textarea name="cargo" required maxLength={1500} defaultValue={params.get('productScope') ?? (filmPlan ? 'Kính cường lực điện thoại' : params.get('industry') ?? '')} rows={3} placeholder="Tên hàng, cách đóng gói và lưu ý vận chuyển" /></label>
        {freight?<><label>Loại container<select name="container" defaultValue={params.get('container') ?? ''}><option value="">Chưa xác định hoặc gửi hàng lẻ</option>{['20GP','40GP','40HQ'].map(size=><option key={size}>{size}</option>)}</select></label><label>Số kiện<input name="packages" type="number" min="1" step="1" inputMode="numeric" /></label>
        <label>Trọng lượng cả bì (kg)<input name="weight" type="number" min="0.01" step="any" inputMode="decimal" /></label>
        <label>Thể tích (m³)<input name="volume" type="number" min="0.001" step="any" inputMode="decimal" /></label></>:<label>Số lượng theo mã<input name="quantity" maxLength={160} /></label>}
        <label>Ngày hàng sẵn sàng<input name="ready" type="date" /></label>
        <label>Người liên hệ<input name="contact" autoComplete="name" required maxLength={120} /></label>
        <label>Email liên hệ<input ref={emailRef} name="email" type="email" autoComplete="email" maxLength={254} aria-describedby={contactError ? 'vi-contact-error' : 'vi-contact-help'} aria-invalid={contactError || undefined} onChange={()=>setContactError(false)} /></label>
        <label>Điện thoại<input name="phone" type="tel" autoComplete="tel" maxLength={40} aria-describedby={contactError ? 'vi-contact-error' : 'vi-contact-help'} onChange={()=>setContactError(false)} /></label>
        <p className="vi-freight-wide" id="vi-contact-help">Vui lòng nhập email hoặc số điện thoại.</p>
        {contactError && <p className="vi-freight-wide vi-freight-error" id="vi-contact-error" role="alert">Cần ít nhất một cách liên hệ để chuẩn bị yêu cầu báo giá.</p>}
        <label className="vi-freight-wide">Ghi chú<textarea name="notes" rows={3} maxLength={1500} defaultValue={params.get('notes') ?? ''} placeholder="Ví dụ: hàng có pin, giờ nhận tại kho, chứng từ cần kiểm tra" /></label>
        <div className="vi-freight-wide"><button className="gulf-cta" type="submit">Xem trước yêu cầu <ArrowRight size={18} /></button></div>
      </form>
      {summary.length > 0 && <section className="vi-freight-summary" aria-labelledby="vi-summary"><h2 id="vi-summary" ref={summaryHeading} tabIndex={-1}>Nội dung yêu cầu báo giá</h2><p role="status">Đã tạo bản xem trước. Yêu cầu chưa được gửi.</p><dl>{summary.map(([label,value])=><Fragment key={label}><dt>{label}</dt><dd>{value}</dd></Fragment>)}</dl></section>}
    </section>
  </div></main>;
}

function VietnameseOutdoor({onPrivacy}:{onPrivacy:()=>void}) {
  const location = useLocation();
  const navigate = useNavigate();
  return <OutdoorContent locale="vi" category={outdoorCategoryFromSearch(location.search)} onPrivacy={onPrivacy}
    onCategoryChange={(category:string,hash:string)=>navigate({pathname:location.pathname,search:outdoorCategorySearch(location.search,category),hash})}/>;
}

export default function VietnameseFreightPreview() {
  const location=useLocation();
  const path = vietnameseRouteFor(location.pathname) ?? route.home;
  const [privacy,setPrivacy] = useState(false);
  const freightMarket = marketForPath(path);
  const coastal = coastalForPath(path);
  const port = portForPath(path);
  const land = landForPath(path);
  const routeCountry = routeCountryForPath(path);
  const gulf = gulfForPath(path);
  const latin = latinForPath(path);
  const newMarket = newMarketForPath(path);
  const usedGoods = usedGoodsForPath(path);
  const centralRegion = centralRegionForPath(path);
  const editorial = editorialForPath(path);
  const food = foodForPath(path);
  const merchandising = merchandisingForPath(path);
  const cooling = coolingForPath(path);
  const audio = audioForPath(path);
  const kitchenPackage = kitchenPackageForPath(path);
  const buyer = buyerForPath(path);
  const cooking = cookingForPath(path);
  const models = modelCatalogues[path];
  const freightDestinations = path === route.sea ? [
    ...vietnameseFreightMarketRoutes.map(href => [href,marketForPath(href)?.market.name ?? ''] as const),
    ...vietnameseCoastalMarketRoutes.map(href => [href,coastalForPath(href)?.copy.name ?? ''] as const),
    ...vietnamesePortMarketRoutes.map(href => [href,portForPath(href)?.copy.name ?? ''] as const),
    ...vietnameseRouteCountryRoutes.map(href => [href,routeCountryForPath(href)?.copy.name ?? ''] as const),
    ...vietnameseGulfRoutes.map(href => [href,gulfForPath(href)?.copy.name ?? ''] as const),
    ...vietnameseLatinRoutes.map(href => [href,latinForPath(href)?.copy.name ?? ''] as const),
    ...vietnameseNewMarketRoutes.map(href => [href,newMarketForPath(href)?.copy.name ?? ''] as const),
    [route.thailand,vietnameseThailand.name] as const,
    ...vietnameseEditorialRoutes.map(href => [href,editorialForPath(href)?.copy.country ?? ''] as const),
    ...vietnameseCentralRegionRoutes.map(href => [href,centralRegionForPath(href)?.copy.name ?? ''] as const),
    ...vietnameseUsedGoodsRoutes.map(href => [href,usedGoodsForPath(href)?.copy.name ?? ''] as const),
  ].filter(([,name]) => name).sort((a,b) => a[1].localeCompare(b[1],'vi')) : undefined;
  const guide = vietnameseFilmGuideRoutes.includes(path) ? filmGuideText('vi', filmGuideKind(path)) : null;
  const category = vietnameseKitchenCategory(path);
  return <div className="ddnz-home vi-freight" lang="vi">
    <VietnameseMeta path={path} /><VietnameseSiteHeader path={path} />
    {path === route.home ? <LanguageProvider initialLanguage="en" syncBrowser={false}>
      <VietnameseHomepageScope.Provider value>
        <HomepageMain><HomepageSections /></HomepageMain>
      </VietnameseHomepageScope.Provider>
    </LanguageProvider> : path === route.quote ? (isVietnameseReleaseEnabled() ? <VietnameseFullInquiry /> : <QuotePage />) : path === route.country ? <VietnameseCountryPage />
      : path === route.thailand ? <ThaiFreightPage locale="vi" breadcrumbs={
        <ViCatalogueBreadcrumbs items={vietnameseFreightTrail('thailand',vietnameseThailand.name).map(item=>[item.name,item.path])} className="gulf-breadcrumb" path={path}/>
      } />
      : freightMarket ? <LocalizedCountryFreightContent key={path} locale="vi" {...freightMarket} />
      : coastal ? <CoastalMarketContent key={path} country={coastal.country} locale="vi" />
      : port ? <PortMarketContent key={path} country={port.country} locale="vi" />
      : routeCountry ? <ThaiRouteCountryContent key={path} country={routeCountry.country} locale="vi" />
      : gulf ? <ThaiGulfCountryContent key={path} country={gulf.country} locale="vi" />
      : latin ? <ThaiLatinCountryContent key={path} country={latin.country} locale="vi" />
      : newMarket ? <NewMarketContent key={path} country={newMarket.country} locale="vi" />
      : usedGoods ? <UsedGoodsContent key={path} country={usedGoods.country} locale="vi" />
      : editorial ? <MarketLocalizedContent key={path} locale="vi" country={editorial.country} />
      : centralRegion ? <ThaiRegionContent key={path} locale="vi" region={centralRegion.region} />
      : land ? <ThaiCentralAsiaCountryContent key={path} country={land.country} locale="vi" />
      : path === vietnameseCentralAsiaRoute ? <CentralAsiaOverviewContent locale="vi" />
      : path === route.filmHome || path === route.filmCompare ? <LocalizedScreenProtectorContent key={path} locale="vi" page={path===route.filmCompare?'compare':'home'} />
      : vietnameseMobilePages[path] ? <MobileContent key={path} pageId={vietnameseMobilePages[path]} locale="vi" onPrivacy={()=>setPrivacy(true)} />
      : path === route.outdoor ? <VietnameseOutdoor onPrivacy={()=>setPrivacy(true)} />
      : path === route.powerGuide ? <PowerGuideContent locale="vi" />
      : path === route.kitchen ? <LocalizedKitchenContent locale="vi" activeAnchor={location.hash} />
      : category ? <LocalizedCategoryContent key={path} locale="vi" category={category} breadcrumbs={
        <ViCatalogueBreadcrumbs items={coolingCrumbs(path,categoryMeta(category,'vi').title.replace(/ \| DDNZ$/,''))} className="kitchen-breadcrumb wrap" path={path}/>
      } />
      : path === route.refrigeration ? <RefrigerationContent locale="vi" breadcrumbs={
        <ViCatalogueBreadcrumbs items={coolingCrumbs(path,'Thiết bị làm lạnh thương mại')} className="text-sm" path={path}/>
      } />
      : path === route.scooters ? <LocalizedScootersPage language="vi" breadcrumbs={
        <ViCatalogueBreadcrumbs items={coolingCrumbs(path,'Xe scooter điện')} className="thai-wrap pt-5" path={path}/>
      } />
      : path === route.scooterParts ? <ScooterPartsPage vietnameseBreadcrumbs={
        <ViCatalogueBreadcrumbs items={scooterPartsCrumbs} className="sp-breadcrumb" path={path}/>
      } />
      : cooking ? <VietnameseCooking key={path} path={path} cooking={cooking} />
      : buyer ? <BuyerGuideContent key={path} guide={buyer.guide} locale="vi" modelQuery={location.search} onPrivacy={()=>setPrivacy(true)} breadcrumbs={
        <ViCatalogueBreadcrumbs items={buyerCrumbs(path,buyer)} className="buyer-breadcrumbs" path={path}/>
      } />
      : path === route.audio ? <AudioContent locale="vi" breadcrumbs={
        <ViCatalogueBreadcrumbs items={coolingCrumbs(path,'Loa và thiết bị âm thanh')} className="flex flex-wrap gap-3 text-sm" path={path}/>
      } />
      : path === route.coffee ? <CoffeeContent locale="vi" breadcrumbs={
        <ViCatalogueBreadcrumbs items={coolingCrumbs(path,'Máy pha cà phê công nghiệp')} className="thai-wrap py-4 text-sm" path={path}/>
      } />
      : models ? <models.Content key={path} language="vi" breadcrumbs={
        <ViCatalogueBreadcrumbs items={coolingCrumbs(path,models.label)} className="thai-wrap py-4 text-sm" path={path}/>
      } />
      : kitchenPackage ? <LocalizedPackageContent key={path} locale="vi" slug={kitchenPackage.slug} breadcrumbs={
        <ViCatalogueBreadcrumbs items={kitchenPackageCrumbs(path,kitchenPackage.label)} className="mb-6 flex flex-wrap gap-3 text-sm" path={path}/>
      } />
      : audio ? <AudioCategoryContent key={path} locale="vi" index={audio.index} breadcrumbs={
        <ViCatalogueBreadcrumbs items={audioCrumbs(path,audio.label)} className="flex flex-wrap gap-3 text-sm" path={path}/>
      } />
      : cooling ? <LocalizedCoolingContent key={path} locale="vi" kind={cooling.kind} breadcrumbs={
        <ViCatalogueBreadcrumbs items={coolingCrumbs(path,cooling.label)} className="ods-breadcrumb" path={path}/>
      } />
      : merchandising ? <MerchandisingContent key={path} path={merchandising.key} locale="vi" breadcrumbs={
        <ViCatalogueBreadcrumbs items={merchandisingCrumbs(path,vietnameseMerchandising[merchandising.page.label])} className="text-sm" path={path}/>
      } />
      : food ? <LocalizedFoodContent key={path} page={food} locale="vi" breadcrumbs={
        <ViCatalogueBreadcrumbs items={foodCrumbs(path, food.title)} className="fp-breadcrumb" path={path}/>
      } />
      : guide ? <FilmGuideContent key={path} kind={filmGuideKind(path)} locale="vi" breadcrumbs={
        <ViCatalogueBreadcrumbs items={guideCrumbs(path, guide.title)} className="gulf-breadcrumb" path={path}/>
      } /> : path === route.filmCalculator ? <LocalizedCalculator locale="vi" breadcrumbs={
        <nav className="gulf-breadcrumb" aria-label="Đường dẫn"><a href={route.home}>Trang chủ</a>
          <span aria-hidden="true"> / </span><span aria-current="page">Tính chi phí kính cường lực</span>
        </nav>
      } /> : sitePages[path] ? <VietnameseSitePage path={path} /> : <VietnameseCorePages path={path} freightDestinations={freightDestinations} />}
    <VietnameseSiteFooter path={path} />
    {privacy && <LanguageProvider initialLanguage="en" syncBrowser={false}><LegalModal type="privacy" locale="vi" onClose={()=>setPrivacy(false)}/></LanguageProvider>}
  </div>;
}
