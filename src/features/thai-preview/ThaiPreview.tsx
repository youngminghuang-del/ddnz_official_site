import FilmGuideContent from '../film-guide/FilmGuideContent';
import MobileContent from '../mobile-sourcing/MobileContent.jsx';
import LocalizedCalculator from '../screen-protectors/LocalizedCalculator.jsx';
import LocalizedScreenProtectorContent from '../screen-protectors/LocalizedScreenProtectorContent.jsx';
import PowerGuideContent from '../outdoor-sourcing/PowerGuideContent.jsx';
import OutdoorContent from '../outdoor-sourcing/OutdoorContent.jsx';
import {outdoorCategoryFromSearch, outdoorCategorySearch} from '../outdoor-sourcing/navigation.mjs';
import LocalizedPowerPage from '../portable-power-catalogue/LocalizedPowerPage';
import LocalizedCoolingContent from '../outdoor-sourcing/LocalizedCoolingContent.jsx';
import InductionCookingContent from '../commercial-kitchen/InductionCookingContent';
import CookingSelectionContent from '../commercial-kitchen/CookingSelectionContent';
import { useSharedKitchenList } from '../commercial-kitchen/components/SharedKitchenList';
import LocalizedCategoryContent from '../commercial-kitchen/LocalizedCategoryContent';
import RefrigerationContent from '../refrigeration/RefrigerationContent';
import { MerchandisingContent } from '../refrigeration/MerchandisingContent';
import { thaiPreviewBasePath } from './routes.mjs';
import { isNewMarket } from '../freight/new-markets/model';
import NewMarketContent from '../freight/new-markets/NewMarketContent';
import CoffeeContent from '../coffee/CoffeeContent';
import LocalizedKitchenContent from '../commercial-kitchen/LocalizedKitchenContent.jsx';
import LocalizedPackageContent from '../commercial-kitchen/LocalizedPackageContent';
import BuyerGuideContent from '../buyer-guides/BuyerGuideContent.jsx';
import LegalModal from '../../components/LegalModal';
import { useEffect, useState } from 'react';
import ThaiFullInquiry from '../inquiry/ThaiFullInquiry';
import { useLocation, useNavigate } from 'react-router-dom';
import HomepageMain from '../../pages/HomepageMain';
import HomepageSections from '../../pages/HomepageSections';
import { ThaiHomepageScope } from './homeLocale';
import { isPortMarketCountry } from '../freight/candidate-markets/portMarkets';
import { PortMarketContent } from '../freight/candidate-markets/PortMarketContent';
import ThaiCentralAsiaCountryContent from '../freight/ThaiCentralAsiaCountryContent';
import ThaiGulfCountryContent from '../freight/ThaiGulfCountryContent';
import ThaiLatinCountryContent from '../freight/ThaiLatinCountryContent';
import MarketLocalizedContent from '../freight/MarketLocalizedContent';
import UsedGoodsContent from '../freight/UsedGoodsContent';
import { thaiGulfRoutes,thaiLatinRoutes,thaiUsedGoodsRoutes,thaiLandCountryRoutes,thaiRouteCountryRoutes, thaiRegionRoutes, thaiRoutes } from './routes.mjs';
import CentralAsiaOverviewContent from '../freight/CentralAsiaOverviewContent';
import ThaiRouteCountryContent from '../freight/candidate-markets/ThaiRouteCountryContent';
import ThaiRegionContent from '../freight/ThaiRegionContent';
import AudioContent from '../audio/AudioContent';
import AudioCategoryContent from '../audio/AudioCategoryContent';
import { ElectricTricyclesContent } from '../electric-tricycles/ElectricTricyclesPage';
import { ElectricUtilityVehiclesContent } from '../electric-utility-vehicles/ElectricUtilityVehiclesPage';
import LocalizedScootersPage from '../electric-mobility/LocalizedScootersPage';
import ScooterPartsPage from '../electric-mobility/ScooterPartsPage';
import LocalizedBicyclesPage from '../electric-bicycles/LocalizedBicyclesPage';
import LocalizedStoragePage from '../home-storage/LocalizedStoragePage';
import LocalizedFoodContent from '../food-processing/LocalizedFoodContent';
import SourcingServicePage from '../../pages/SourcingServicePage';
import EgyptFreightContent from '../freight/candidate-markets/EgyptFreightContent';
import GuatemalaFreightContent from '../freight/candidate-markets/GuatemalaFreightContent';
import CoastalMarketContent from '../freight/candidate-markets/CoastalMarketContent';
import UgandaFreightContent from '../freight/candidate-markets/UgandaFreightContent';
import SyriaFreightContent from '../freight/candidate-markets/SyriaFreightContent';
import NewZealandFreightContent from '../freight/candidate-markets/NewZealandFreightContent';
import LocalizedDoorDeliveryContent from '../freight/LocalizedDoorDeliveryContent';
import SeaInternationalContent from '../freight/SeaInternationalContent';
import LclInternationalContent from '../freight/LclInternationalContent';
import DgInternationalContent from '../freight/DgInternationalContent';
import ModernFreightServiceContent from '../freight/ModernFreightServiceContent';
import HowWeWork from '../../pages/HowWeWork';
import About from '../../pages/About';
import InsightsHub from '../../pages/InsightsHub';
import LocalizedOverviewContent from '../overview/LocalizedOverviewContent';
import { ThaiBreadcrumbs, ThaiPageSchema, thaiInsightsMeta, thaiPageIdentity } from './pageIdentity';
import { ThaiSiteFooter, ThaiSiteHeader } from './ThaiSiteChrome';
import ThaiFreightPage from './ThaiFreightPage';
import '../food-processing/food-processing.css';
import '../electric-mobility/electric-mobility.css';
import '../electric-bicycles/electric-bicycles.css';
import '../home-storage/home-storage.css';
import '../../pages/product-showcase/sourcing-services.css';
import '../buyer-guides/buyer-guides.css';
import '../commercial-kitchen/styles/kitchen.css';
import '../commercial-kitchen/styles/localized-kitchen.css';
import '../freight/market-preparation.css';
import '../freight/gulf-stories.css';
import '../freight/market-stories.css';
import '../freight/used-goods.css';
import '../freight/used-goods-port-map.css';
import '../refrigeration/catalogue.css';
import '../commercial-kitchen/styles/induction-catalogue.css';
import '../commercial-kitchen/styles/category.css';
import '../commercial-kitchen/components/shared-kitchen-list.css';
import '../outdoor-sourcing/outdoor.css';
import '../outdoor-sourcing/power-guide.css';
import '../catalogue-additions/supplements.css';
import '../mobile-sourcing/mobile-sourcing.css';
import '../mobile-sourcing/bear-glass.css';
import '../mobile-sourcing/privacy-o-fold.css';
import '../screen-protectors/phone-localized.css';
import '../screen-protectors/screen-protectors.css';
import '../outdoor-sourcing/ac.css';
import '../outdoor-sourcing/fridge.css';
import '../outdoor-sourcing/cooling-localized.css';
import '../portable-power-catalogue/portable-power-catalogue.css';
import './thai-preview.css';

function ThaiCooking({group}:{group?:'steam'|'noodle'|'round'}) {
  const {add,count,status}=useSharedKitchenList('th');
  return group ? <CookingSelectionContent group={group} locale="th" onAdd={add} count={count} status={status} />
    : <InductionCookingContent locale="th" onAdd={add} count={count} status={status} />;
}

const path = (name: string) => name.replace(/\/?$/, '/');

export default function ThaiPreview({ pathname }: { pathname?: string } = {}) {
  const location = useLocation();
  const navigate = useNavigate();
  const page = path(pathname ?? location.pathname);
  const { kind: serviceKind, freightService, meta: searchCopy, food, audioIndex, buyer, packageRoute, packageSlug, merchPage, kitchenCategory, cookingGroup, cooling, mobileId, film, filmGuide, outdoor } = thaiPageIdentity(page);
  const destination = page.match(/^\/th\/shipping-from-china-to-([^/]+)\/$/)?.[1] ?? '';
  const isFreight = page === thaiRoutes.freight;
  const [privacy, setPrivacy] = useState(false);
  const isQuote = page === thaiRoutes.quote;

  useEffect(() => {
    document.documentElement.lang = 'th';
    document.documentElement.dir = 'ltr';
    document.title = searchCopy.title;
    const description = document.head.querySelector<HTMLMetaElement>('meta[name="description"]') || document.createElement('meta');
    description.name = 'description';
    description.content = searchCopy.description;
    if (!description.isConnected) document.head.append(description);
  }, [searchCopy]);

  return <div className="ddnz-home thai-site" lang="th">
    <a className="ddnz-skip-link" href="#main-content">ข้ามไปยังเนื้อหาหลัก</a>
    <ThaiPageSchema route={page} />
    <ThaiSiteHeader page={page} />
    {page === thaiRoutes.audio ? <AudioContent locale="th" />
      : page === thaiRoutes.portablePower ? <LocalizedPowerPage language="th" />
      : mobileId ? <MobileContent key={page} pageId={mobileId} locale="th" onPrivacy={()=>setPrivacy(true)} />
      : filmGuide ? <FilmGuideContent key={page} locale="th" kind={filmGuide} />
      : page === thaiRoutes.filmCalculator ? <LocalizedCalculator locale="th" breadcrumbs={<ThaiBreadcrumbs route={page} />} />
      : film ? <LocalizedScreenProtectorContent key={page} page={film} locale="th" />
      : page === thaiRoutes.powerGuide ? <PowerGuideContent locale="th" />
      : outdoor ? <OutdoorContent locale="th" category={outdoorCategoryFromSearch(location.search)} onCategoryChange={(category:string,hash:string)=>navigate({pathname:page,search:outdoorCategorySearch(location.search,category),hash})} onPrivacy={()=>setPrivacy(true)} />
      : cooling ? <LocalizedCoolingContent locale="th" kind={cooling.kind} />
      : audioIndex >= 0 ? <AudioCategoryContent index={audioIndex} locale="th" />
      : page === thaiRoutes.refrigeration ? <RefrigerationContent locale="th" />
      : page === thaiRoutes.induction || cookingGroup ? <ThaiCooking key={page} group={cookingGroup} />
      : kitchenCategory ? <LocalizedCategoryContent key={page} category={kitchenCategory} locale="th" />
      : merchPage ? <MerchandisingContent path={thaiPreviewBasePath(page)} locale="th" />
      : page === thaiRoutes.coffee ? <CoffeeContent locale="th" />
      : page === thaiRoutes.kitchen ? <LocalizedKitchenContent locale="th" activeAnchor={location.hash} />
      : packageRoute ? <LocalizedPackageContent key={packageRoute} locale="th" slug={packageSlug} />
      : buyer ? <BuyerGuideContent key={buyer.id} guide={buyer} modelQuery={location.search} locale="th" onPrivacy={() => setPrivacy(true)} />
      : serviceKind ? <SourcingServicePage kind={serviceKind} locale="th" /> : food ? <LocalizedFoodContent page={food} locale="th" /> : freightService ? <ModernFreightServiceContent path={freightService} language="th" />
      : page === thaiRoutes.sea ? <SeaInternationalContent locale="th" />
      : page === thaiRoutes.lcl ? <LclInternationalContent locale="th" />
      : page === thaiRoutes.dangerous ? <DgInternationalContent locale="th" />
      : destination === 'central-asia' ? <CentralAsiaOverviewContent locale="th" />
      : Object.hasOwn(thaiRegionRoutes, destination) ? <ThaiRegionContent region={destination as Exclude<keyof typeof thaiRegionRoutes,'central-asia'>} />
      : (destination==='nigeria' || destination==='peru') ? <MarketLocalizedContent country={destination} locale="th" />
      : Object.hasOwn(thaiGulfRoutes, destination) ? <ThaiGulfCountryContent country={destination as keyof typeof thaiGulfRoutes} />
      : Object.hasOwn(thaiLatinRoutes, destination) ? <ThaiLatinCountryContent country={destination as keyof typeof thaiLatinRoutes} />
      : Object.hasOwn(thaiUsedGoodsRoutes, destination) ? <UsedGoodsContent country={destination as keyof typeof thaiUsedGoodsRoutes} locale="th" />
      : Object.hasOwn(thaiLandCountryRoutes, destination) ? <ThaiCentralAsiaCountryContent country={destination as keyof typeof thaiLandCountryRoutes} />
      : Object.hasOwn(thaiRouteCountryRoutes, destination) ? <ThaiRouteCountryContent country={destination as keyof typeof thaiRouteCountryRoutes} />
      : isNewMarket(destination) ? <NewMarketContent country={destination} locale="th" />
      : isPortMarketCountry(destination) ? <PortMarketContent country={destination} locale="th" />
      : page === thaiRoutes.tricycles ? <ElectricTricyclesContent language="th" breadcrumbs={<ThaiBreadcrumbs route={page} className="thai-wrap pt-5" />} />
      : page === thaiRoutes.utilityVehicles ? <ElectricUtilityVehiclesContent language="th" breadcrumbs={<ThaiBreadcrumbs route={page} className="thai-wrap pt-5" />} />
      : page === thaiRoutes.scooters ? <LocalizedScootersPage language="th" thaiBreadcrumbs={<ThaiBreadcrumbs route={page} className="thai-wrap pt-5" />} />
      : page === thaiRoutes.scooterParts ? <ScooterPartsPage thaiBreadcrumbs={<ThaiBreadcrumbs route={page} className="sp-breadcrumb" />} />
      : page === thaiRoutes.bicycles ? <LocalizedBicyclesPage language="th" />
      : page === thaiRoutes.homeStorage ? <LocalizedStoragePage language="th" />
      : destination === 'greece' || destination === 'sri-lanka' ? <CoastalMarketContent country={destination} locale="th" />
      : page === thaiRoutes.uganda ? <UgandaFreightContent locale="th" />
      : page === thaiRoutes.egypt ? <EgyptFreightContent locale="th" />
      : page === thaiRoutes.guatemala ? <GuatemalaFreightContent locale="th" />
      : page === thaiRoutes.syria ? <SyriaFreightContent locale="th" />
      : page === thaiRoutes.newZealand ? <NewZealandFreightContent locale="th" />
      : page === thaiRoutes.ddp ? <LocalizedDoorDeliveryContent locale="th" />
      : page === thaiRoutes.sourcing || page === thaiRoutes.products
      ? <LocalizedOverviewContent kind={page === thaiRoutes.products ? 'products' : 'sourcing-services'} locale="th" />
      : page === thaiRoutes.workflow ? <HowWeWork locale="th" /> : page === thaiRoutes.about ? <About locale="th" /> : page === thaiRoutes.insights ? <InsightsHub thaiHeader={{
        breadcrumbs: <ThaiBreadcrumbs route={page} className="text-sm" />,
        description: thaiInsightsMeta.description,
      }} /> : isFreight ? <ThaiFreightPage /> : isQuote
      ? <main id="main-content" className="thai-preview"><ThaiBreadcrumbs route={thaiRoutes.quote} className="thai-wrap pt-5 text-sm" /><ThaiFullInquiry /></main>
      : <ThaiHomepageScope.Provider value>
          <HomepageMain><HomepageSections /></HomepageMain>
        </ThaiHomepageScope.Provider>}
    <ThaiSiteFooter page={page} />
    {privacy && <LegalModal locale="th" type="privacy" onClose={() => setPrivacy(false)} />}
  </div>;
}
