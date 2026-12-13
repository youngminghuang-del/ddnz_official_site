import EastAsiaSiteContent from '../src/features/east-asia-site/EastAsiaSiteContent';
import { eastAsiaSiteRoute } from '../src/features/east-asia-site/routes.mjs';
import type { SiteLocale } from '../src/features/east-asia-site/content';
import EastAsiaNativeContent from '../src/features/freight/east-asia-native/EastAsiaNativeContent';
import { eastAsiaNativeRoute } from '../src/features/freight/east-asia-native/copy';
import type { MarketRateRow } from '../src/features/freight/candidate-markets/MarketGuides';
import UsLanePage from '../src/features/freight/us-lanes/UsLanePage';
import { usLaneRoute } from '../src/features/freight/us-lanes/routes.mjs';
import type { Language } from '../src/i18n/translations';
import ChicagoWarehousePage from '../src/features/freight/candidate-markets/ChicagoWarehousePreview';
import { chicagoLocaleFor } from '../src/features/freight/candidate-markets/chicagoCopy';
import VietnamesePage, {vietnamesePageMetadata} from '../src/features/vietnamese-preview/VietnameseFreightPreview';
import ThaiPreview from '../src/features/thai-preview/ThaiPreview';
import EcuadorFreightPage from '../src/features/freight/EcuadorFreightPage';
import ElectricUtilityVehiclesPage from '../src/features/electric-utility-vehicles/ElectricUtilityVehiclesPage';
import ElectricTricyclesPage from '../src/features/electric-tricycles/ElectricTricyclesPage';
import HomepageMain from '../src/pages/HomepageMain';
import HomepageSections from '../src/pages/HomepageSections';
import PortablePowerPage from '../src/features/portable-power-catalogue/PortablePowerPage';
import ElectricBicyclesPage from '../src/features/electric-bicycles/ElectricBicyclesPage';
import HomeStoragePage from '../src/features/home-storage/HomeStoragePage';
import ScooterPartsPage from '../src/features/electric-mobility/ScooterPartsPage';
import ElectricScootersPage from '../src/features/electric-mobility/ElectricScootersPage';
import Footer from '../src/components/Footer';
import BrazilCountryPage from '../src/features/freight/BrazilCountryPage';
import GulfFreightPage from '../src/features/freight/GulfFreightPage';
import About from '../src/pages/About';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from '../src/contexts/LanguageContext';
import MiddleEast from '../src/pages/shipping-from-china-to-middle-east';
import CentralAsia from '../src/pages/shipping-from-china-to-central-asia';
import WestAfrica from '../src/pages/shipping-from-china-to-west-africa';
import LatinAmerica from '../src/pages/shipping-from-china-to-latin-america';
export function renderCountryPage(route: string, initialRates: MarketRateRow[] = []) {
  const nativeSite = eastAsiaSiteRoute(route);
  if (nativeSite) return renderToStaticMarkup(<MemoryRouter initialEntries={[route]}><LanguageProvider initialLanguage="en" syncBrowser={false}><EastAsiaSiteContent base={nativeSite.base} locale={nativeSite.locale as SiteLocale}/></LanguageProvider></MemoryRouter>);
  const nativeCountry = eastAsiaNativeRoute(route);
  if (nativeCountry) return renderToStaticMarkup(<EastAsiaNativeContent country={nativeCountry} initialRates={initialRates} />);
  const lane = usLaneRoute(route);
  if (lane) {
    const language = lane.locale === 'th' || lane.locale === 'vi' ? 'en' : lane.locale as Language;
    return renderToStaticMarkup(
      <HelmetProvider><MemoryRouter initialEntries={[route]}><LanguageProvider initialLanguage={language}><UsLanePage /></LanguageProvider></MemoryRouter></HelmetProvider>
    );
  }
  const chicagoLocale = chicagoLocaleFor(route);
  if (chicagoLocale) {
    const language = chicagoLocale === 'th' || chicagoLocale === 'vi' ? 'en' : chicagoLocale;
    return renderToStaticMarkup(<HelmetProvider><MemoryRouter initialEntries={[route]}><LanguageProvider initialLanguage={language}><ChicagoWarehousePage /></LanguageProvider></MemoryRouter></HelmetProvider>);
  }
  const parts = route.split('/').filter(Boolean);
  const country = parts.at(-1)!.replace('shipping-from-china-to-', '');
  if (!['ecuador','dominican-republic','saudi-arabia','uae','kuwait','qatar','oman','bahrain','kazakhstan','uzbekistan','kyrgyzstan','tajikistan','turkmenistan','russia','nigeria','ghana','mexico','brazil','argentina','peru','chile'].includes(country)) throw new Error(`Unsupported country: ${country}`);
  const language = parts.length === 1 ? 'en' : parts[0] === 'zh-cn' ? 'zh' : parts[0];
  const Component = ['ecuador','dominican-republic'].includes(country)?EcuadorFreightPage:country==='brazil' && ['en','zh'].includes(language) ? BrazilCountryPage : ['qatar','oman'].includes(country) ? GulfFreightPage : ['saudi-arabia','uae','kuwait','qatar','oman','bahrain'].includes(country) ? MiddleEast
    : ['kazakhstan','uzbekistan','kyrgyzstan','tajikistan','turkmenistan','russia'].includes(country) ? CentralAsia
    : ['nigeria','ghana'].includes(country) ? WestAfrica : LatinAmerica;
  return renderToStaticMarkup(<HelmetProvider><MemoryRouter initialEntries={[route]}><LanguageProvider initialLanguage={language as any}><Component /></LanguageProvider></MemoryRouter></HelmetProvider>);
}

import CompanyIdentity from '../src/features/company-identity/CompanyIdentity';
import SourcingHomepageNav from '../src/components/SourcingHomepageNav';
import HowWeWork from '../src/pages/HowWeWork';
import GetAQuotePage from '../src/pages/get-a-quote';
import InsightsHub from '../src/pages/InsightsHub';
import LocalizedOverviewPage from '../src/pages/LocalizedOverviewPage';
import MobileSourcingPage from '../src/features/mobile-sourcing/MobileSourcingPage';
import ScreenProtectorPage from '../src/features/screen-protectors/ScreenProtectorPage';
import ProductsIndex from '../src/pages/product-showcase/ProductsIndex';
import SourcingServices from '../src/pages/product-showcase/SourcingServices';
import SourcingServicePage, { type SourcingServiceKind } from '../src/pages/SourcingServicePage';
import { getLocalizedHomeFaqs } from '../src/data/homeFaqData';
import { splitNavigationPath } from '../src/lib/productLanguageRouting';

export function renderFreightShell(route: string, body: string) {
  const language = splitNavigationPath(route).locale ?? 'en';
  const slot = '<div data-freight-content-slot=""></div>';
  const shell = renderToStaticMarkup(
    <MemoryRouter initialEntries={[route]}>
      <LanguageProvider initialLanguage={language}>
        <div className="ddnz-home min-h-screen" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <SourcingHomepageNav showFreightExecutor />
          <div data-freight-content-slot="" />
          <Footer />
        </div>
      </LanguageProvider>
    </MemoryRouter>,
  );
  if (!shell.includes(slot)) throw new Error(`Missing freight content slot: ${route}`);
  return shell.replace(slot, () => body);
}


export function renderVietnamesePage(route: string) {
  return {
    ...vietnamesePageMetadata(route),
    body: renderToStaticMarkup(<MemoryRouter initialEntries={[route]}><VietnamesePage /></MemoryRouter>),
  };
}

export function renderThaiPage(route: string) {
  return renderToStaticMarkup(<MemoryRouter initialEntries={[route]}><LanguageProvider initialLanguage="en"><ThaiPreview pathname={route} /></LanguageProvider></MemoryRouter>);
}

export function renderCorePage(route: string) {
  const match=route.match(/^\/(zh-cn|ru|fr|es|ar|pt|tr)(?=\/|$)/);
  const language=(match?.[1]==='zh-cn'?'zh':match?.[1] || 'en') as any;
  const relative=(match?route.slice(match[0].length):route).replace(/^\/+|\/+$/g,'');
  const home=<div className="ddnz-home min-h-screen overflow-x-hidden bg-[#fffefb] font-sans text-slate-900"><SourcingHomepageNav/><HomepageMain><HomepageSections/></HomepageMain><Footer/></div>;
  const detail = relative.match(/^sourcing-services\/(supplier-search|inspection-quality-control|consolidation-export)$/);
  const content=detail ? <SourcingServicePage kind={detail[1] as SourcingServiceKind}/> : relative==='sourcing/electric-scooter-spare-parts-from-china'?<ScooterPartsPage/>:relative==='screen-protectors/compare'?<ScreenProtectorPage prerenderComparison/>:relative==='sourcing/mobile-accessories-from-china'?<MobileSourcingPage/>:relative==='sourcing/electric-utility-vehicles-from-china'?<ElectricUtilityVehiclesPage/>:relative==='sourcing/electric-tricycles-from-china'?<ElectricTricyclesPage/>:relative==='sourcing/portable-power-stations-from-china'?<PortablePowerPage/>:relative==='sourcing/electric-bicycles-from-china'?<ElectricBicyclesPage/>:relative==='sourcing/home-energy-storage-from-china'?<HomeStoragePage/>:relative==='sourcing/electric-scooters-from-china'?<ElectricScootersPage/>:relative===''?home:relative==='about'?<About/>:relative==='get-a-quote'?<GetAQuotePage/>:relative==='insights'?<InsightsHub/>:relative==='how-we-work'?<HowWeWork/>:relative==='products'?(language==='en'?<ProductsIndex/>:<LocalizedOverviewPage kind="products"/>):relative==='sourcing-services'?(language==='en'?<SourcingServices/>:<LocalizedOverviewPage kind="sourcing-services"/>):null;
  if(!content)throw new Error(`Unsupported core page ${route}`);
  return renderToStaticMarkup(<HelmetProvider><MemoryRouter initialEntries={[route]}><LanguageProvider initialLanguage={language}>{content}</LanguageProvider></MemoryRouter></HelmetProvider>);
}
