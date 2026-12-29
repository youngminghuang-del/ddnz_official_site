import { cookingSelectionPages } from "./features/commercial-kitchen/data/cookingSelectionPages.mjs";
import { inductionPages, zhHotCookingPage } from './features/commercial-kitchen/data/inductionPage.mjs';
import {candidateLocales,candidateLocalesFor,candidatePath,candidateSlugs,isCandidate} from './features/freight/candidate-markets/model';
import {isLatinDoorMarket,latinDoorMarkets,latinDoorPath,type LatinDoorMarket} from './features/freight/latinDoorMarket';
import {isNewMarket} from './features/freight/new-markets/model';
import './features/freight/market-preparation.css';
import {coffeePath} from './features/coffee/data.mjs';
import './features/freight/country-editorial.css';
import WhatsAppFloat from './components/WhatsAppFloat';
import { whatsAppLocale } from './i18n/whatsappContact';
import RouteRecovery, { RouteLoadingFallback } from './components/RouteRecovery';
import {audioCategoryPaths} from './features/audio/category-routes.mjs';
import { BrowserRouter as Router, Navigate, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ComponentType } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { includesThaiPreview, isThaiPreviewEnabled } from './features/thai-preview/availability';
import { thaiRoutes } from './features/thai-preview/routes.mjs';
import { isVietnameseAvailable, isVietnameseReleaseEnabled, vietnameseRouteFor } from './features/vietnamese-preview/routes.mjs';
import { eastAsiaCountries, eastAsiaNativePath, eastAsiaNativeRoute } from './features/freight/east-asia-native/copy';
import { eastAsiaSiteBases, eastAsiaSitePath, eastAsiaSiteRoute } from './features/east-asia-site/routes.mjs';
const EastAsiaSitePage = preparablePage(() => import('./features/east-asia-site/EastAsiaSitePage'));
const EastAsiaNativePage = preparablePage(() => import('./features/freight/east-asia-native/EastAsiaNativePage'));
const CandidateFreightPage = preparablePage(() => import('./features/freight/candidate-markets/CandidatePage'));
import { chicagoLocaleFor, chicagoLocales, chicagoLocalPath } from './features/freight/candidate-markets/chicagoCopy';
import { lanePaths, usLaneLocales, usLaneRoute, usLocalePath } from './features/freight/us-lanes/routes.mjs';
const UsLanePage = preparablePage(() => import('./features/freight/us-lanes/UsLanePage'));
const ChicagoWarehousePage = preparablePage(() => import('./features/freight/candidate-markets/ChicagoWarehousePreview'));
const Home = preparablePage(() => import('./pages/Home'));
const NewMarketFreightPage = preparablePage(() => import('./features/freight/new-markets/NewMarketFreightPage'));
const EcuadorFreightPage = preparablePage(() => import('./features/freight/EcuadorFreightPage'));

import InternalPageNavigation from './components/InternalPageNavigation';
import CookieConsent from './components/CookieConsent';
const FreightReleasePage = preparablePage(() => import('./pages/FreightReleasePage'));
import {merchandisingPaths} from './features/refrigeration/merchandisingRoutes.mjs';
import { kitchenCategoryPaths, kitchenPackagePath, kitchenPackageScenarioPaths } from './features/commercial-kitchen/routes.mjs';
import { buyerGuidePaths, overviewContentLanguages, productContentLanguages, localizedProductPath, isLocalizedProductPath, productRouteParts } from './lib/productLocalization.mjs';
import './features/buyer-guides/buyer-guides.css';
import './components/freight-route-map.css';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { captureAnalyticsPageContext, initializeAnalyticsConsent, trackEvent, trackPageView } from './lib/analytics';
import { isQuoteEntry } from './lib/quoteEntry';
import { readAttribution, rememberAttribution } from './lib/attribution';
import { englishProductPaths, englishProductRedirect, isEnglishProductPath, navigationPrefixes, navigationState, resolveNavigationLanguage, routeHashId, routeScrollAction, scrollPositionKey, splitNavigationPath } from './lib/productLanguageRouting';
import { modernizedFreightServicePaths } from './features/freight/modernServiceRoutes';
import { getEarlyListing } from './features/insights/earlyListing';

const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const InsightsHub = preparablePage(() => import('./pages/InsightsHub'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const FreightRegionPage = preparablePage(() => import('./pages/FreightRegionPage'));
const CentralAsiaOverviewPage = preparablePage(() => import('./pages/CentralAsiaOverviewPage'));
const UaeFreightPage = preparablePage(() => import('./pages/UaeFreightPage'));
const NigeriaFreightPage = preparablePage(() => import('./pages/NigeriaFreightPage'));
const MexicoFreightPage = preparablePage(() => import('./pages/MexicoFreightPage'));
const GhanaFreightPage = preparablePage(() => import('./pages/GhanaFreightPage'));
const ShippingMiddleEast = preparablePage(() => import('./pages/shipping-from-china-to-middle-east'));
const ShippingCentralAsia = preparablePage(() => import('./pages/shipping-from-china-to-central-asia'));
const ShippingWestAfrica = preparablePage(() => import('./pages/shipping-from-china-to-west-africa'));
const ShippingLatinAmerica = preparablePage(() => import('./pages/shipping-from-china-to-latin-america'));
const GetAQuotePage = lazy(() => import('./pages/get-a-quote'));
const loadScreenProtectorPage = () => import('./features/screen-protectors/ScreenProtectorPage');
let ScreenProtectorPage: ComponentType = lazy(loadScreenProtectorPage);
const SourcingServicePage = lazy(() => import('./pages/SourcingServicePage'));
const About = lazy(() => import('./pages/About'));
const HowWeWork = lazy(() => import('./pages/HowWeWork'));
const ContentOpsDashboard = lazy(() => import('./pages/ContentOpsDashboard'));
const HomeV2Preview = lazy(() => import('./pages/HomeV2Preview'));
const FreightMapPreview = lazy(() => import('./pages/FreightMapPreview'));
import { foodProcessingRoutes } from './features/food-processing/pages.mjs';
const FoodProcessingPage = lazy(() => import('./features/food-processing/FoodProcessingPage'));
const PortablePowerPage = lazy(() => import('./features/portable-power-catalogue/PortablePowerPage'));
const ElectricUtilityVehiclesPage = lazy(() => import('./features/electric-utility-vehicles/ElectricUtilityVehiclesPage'));
const ElectricTricyclesPage = lazy(() => import('./features/electric-tricycles/ElectricTricyclesPage'));
const ElectricBicyclesPage = lazy(() => import('./features/electric-bicycles/ElectricBicyclesPage'));
const HomeStoragePage = lazy(() => import('./features/home-storage/HomeStoragePage'));
const ScooterPartsPage = lazy(() => import('./features/electric-mobility/ScooterPartsPage'));
const ElectricScootersPage = lazy(() => import('./features/electric-mobility/ElectricScootersPage'));
const LocalizedOverviewPage = lazy(() => import('./pages/LocalizedOverviewPage'));
const loadProductsIndex = () => import('./pages/product-showcase/ProductsIndex');
let ProductsIndex: ComponentType = lazy(loadProductsIndex);
const SourcingServices = lazy(() => import('./pages/product-showcase/SourcingServices'));
const CommercialKitchen = lazy(() => import('./features/commercial-kitchen/KitchenPage'));
const LocalizedPackagePage = lazy(() => import('./features/commercial-kitchen/LocalizedPackagePage'));
const MerchandisingPage = lazy(() => import('./features/refrigeration/MerchandisingPage'));
const RestaurantKitchenPackages = lazy(() => import('./pages/product-showcase/RestaurantKitchenPackages'));
const RestaurantKitchenScenario = lazy(() => import('./pages/product-showcase/RestaurantKitchenScenario'));
const LocalizedCategoryPage = lazy(() => import('./features/commercial-kitchen/LocalizedCategoryPage'));
const InductionCookingPage = lazy(() => import('./features/commercial-kitchen/InductionCookingPage'));
const KitchenCategoryPage = lazy(() => import('./features/commercial-kitchen/KitchenCategoryPage'));
const LocalizedCalculatorPage = lazy(() => import('./features/screen-protectors/LocalizedCalculatorPage'));
const LocalizedKitchenPage = lazy(() => import('./features/commercial-kitchen/LocalizedKitchenPage'));
const LocalizedScreenProtectorPage = lazy(() => import('./features/screen-protectors/LocalizedScreenProtectorPage'));
const BuyerGuidePage = lazy(() => import('./features/buyer-guides/BuyerGuidePage'));
const RefrigerationEquipment = lazy(() => import('./pages/product-showcase/RefrigerationEquipment').then((module) => ({ default: module.RefrigerationEquipment })));
const loadMobileAccessories = () => import('./features/mobile-sourcing/MobileSourcingPage');
let MobileAccessories: ComponentType = lazy(loadMobileAccessories);
import { mobilePaths } from './features/mobile-sourcing/routes.mjs';
import { shippingCountries as SHIPPING_COUNTRIES, sourcingCategories as SOURCING_CATEGORIES, siteNavigation } from './config/siteNavigation';
const LocalizedFilmGuidePage = lazy(() => import('./features/film-guide/FilmGuidePage'));
const LocalizedRefrigerationPage = lazy(() => import('./features/refrigeration/RefrigerationPage'));
const CoffeePage = lazy(() => import('./features/coffee/CoffeePage'));
const AudioCategoryPage = lazy(() => import('./features/audio/AudioCategoryPage'));
const LocalizedAudioPage = lazy(() => import('./features/audio/AudioPage'));
const AudioSpeakers = lazy(() => import('./pages/product-showcase/AudioSpeakers'));
const OutdoorProducts = lazy(() => import('./features/outdoor-sourcing/OutdoorPage'));

const InternationalCountryPage = preparablePage(() => import('./pages/InternationalCountryPage'));
const BrazilCountryPage = preparablePage(() => import('./features/freight/BrazilCountryPage'));
const BrazilPortuguesePage = preparablePage(() => import('./pages/BrazilPortuguesePage'));

const UsedGoodsPage = preparablePage(() => import('./features/freight/UsedGoodsPage'));
const MarketFreightPage = preparablePage(() => import('./features/freight/MarketFreightPage'));
const GulfFreightPage = preparablePage(() => import('./features/freight/GulfFreightPage'));

function preparablePage(load: () => Promise<{ default: ComponentType }>) {
  const LazyPage = lazy(load);
  let loadedPage: ComponentType | undefined;
  function Page() {
    const Component = loadedPage ?? LazyPage;
    return <Component />;
  }
  return Object.assign(Page, {
    prepare: async () => {
      loadedPage = (await load()).default;
    },
  });
}

function countryShippingPage(pathname: string) {
  const { locale, pathname: basePath } = splitNavigationPath(pathname.toLowerCase());
  const country = basePath.replace('/shipping-from-china-to-', '');

  if (isNewMarket(country)) return NewMarketFreightPage;
  if (locale === 'pt' || locale === 'tr') {
    if (['ghana', 'india', 'bangladesh', 'pakistan'].includes(country)) return UsedGoodsPage;
    if (['nigeria', 'peru'].includes(country)) return MarketFreightPage;
    if (['qatar', 'oman'].includes(country)) return GulfFreightPage;
    return locale === 'pt' && country === 'brazil' ? BrazilPortuguesePage : InternationalCountryPage;
  }
  if (country==='brazil' && /^\/(?:zh-cn\/)?shipping-from-china-to-brazil\/?$/.test(pathname)) return BrazilCountryPage;
  if (['ghana','india','bangladesh','pakistan'].includes(country)) return UsedGoodsPage;
  if (/^\/(?:(?:zh-cn|es|fr|pt|tr|ru|ar)\/)?shipping-from-china-to-(nigeria|peru)\/?$/.test(pathname)) return MarketFreightPage;
  if (['qatar', 'oman'].includes(country)) return GulfFreightPage;
  if (country === 'uae' && !/^\/(ar|fr|ru|pt|tr)\//.test(pathname)) return UaeFreightPage;
  if (country === 'nigeria' && !/^\/(ar|fr|ru|pt|tr)\//.test(pathname)) return NigeriaFreightPage;
  if (country === 'mexico' && !/^\/(ar|fr|ru|pt|tr)\//.test(pathname)) return MexicoFreightPage;
  if (country === 'ghana' && !/^\/(ar|fr|ru|pt|tr)\//.test(pathname)) return GhanaFreightPage;
  if (['saudi-arabia', 'uae', 'kuwait', 'qatar', 'oman', 'bahrain'].includes(country)) {
    return ShippingMiddleEast;
  }
  if (['russia', 'kazakhstan', 'uzbekistan', 'kyrgyzstan', 'tajikistan', 'turkmenistan'].includes(country)) {
    return ShippingCentralAsia;
  }
  if (['nigeria', 'ghana'].includes(country)) {
    return ShippingWestAfrica;
  }
  if (['mexico', 'brazil', 'argentina', 'peru', 'chile'].includes(country)) {
    return ShippingLatinAmerica;
  }

}

function CountryShippingRoute() {
  const { pathname } = useLocation();
  const Page = countryShippingPage(pathname);
  return Page ? <Page /> : <Navigate to="/" replace />;
}

function freightEntryPage(pathname: string) {
  const { locale = 'en', pathname: basePath } = splitNavigationPath(pathname.toLowerCase());
  if (basePath === '/services/ddp-shipping-from-china' || siteNavigation.freightServices.some(path => path === basePath)) {
    return FreightReleasePage;
  }
  if (basePath === '/shipping-from-china-to-central-asia') return CentralAsiaOverviewPage;
  if (siteNavigation.freightRegions.some(path => path === basePath)) return FreightRegionPage;
  const country = basePath.match(/^\/shipping-from-china-to-([^/]+)$/)?.[1];
  if (!country) return;
  if (isCandidate(country) && candidateLocalesFor(country).includes(locale)) return CandidateFreightPage;
  if (isLatinDoorMarket(country)) return EcuadorFreightPage;
  if (SHIPPING_COUNTRIES.some(slug => slug === country)) return countryShippingPage(pathname);
}

function EnglishSourcingCategoryRedirect({ slug }: { slug: string }) {
  const location = useLocation();
  if (slug === 'outdoor-products-from-china' && isLocalizedProductPath(location.pathname)) return <OutdoorProducts />;
  if (slug === 'mobile-accessories-from-china' && isLocalizedProductPath(location.pathname)) return <MobileAccessories />;
  if (slug === 'commercial-kitchen-equipment-from-china' && isLocalizedProductPath(location.pathname)) return <LocalizedKitchenPage locale={productRouteParts(location.pathname).locale as 'zh' | 'es' | 'ar' | 'ru' | 'fr' | 'pt' | 'tr'} />;
  return <EnglishShowcaseRedirect path={`/sourcing/${slug}`} />;
}

function EnglishShowcaseRedirect({ path }: { path: string }) {
  const location = useLocation();
  const { language } = useLanguage();
  const redirect = englishProductRedirect(`${location.pathname}${location.search}${location.hash}`, language, location.state);
  return <Navigate to={redirect?.to || `${path}${location.search}${location.hash}`} state={redirect?.state} replace />;
}

function EnglishLocaleFallback({ prefix }: { prefix: '/pt' | '/tr' }) {
  const location = useLocation();
  const englishPath = location.pathname.replace(new RegExp(`^${prefix}(?=/|$)`), '') || '/';
  return <Navigate to={`${englishPath}${location.search}${location.hash}`} replace />;
}


function LanguageRouteSync() {
  const { language, setLanguage } = useLanguage();
  const location = useLocation();

  useLayoutEffect(() => {
    const target = resolveNavigationLanguage(location.pathname, language, location.state);
    if (language !== target) setLanguage(target);
  }, [location.pathname, location.state, language, setLanguage]);

  // Remember each product history entry independently, including native-link arrivals.
  useEffect(() => {
    if (!isEnglishProductPath(location.pathname) || location.state?.navigationLanguage) return;
    const target = resolveNavigationLanguage(location.pathname, language, location.state);
    window.history.replaceState({ ...window.history.state, usr: navigationState(location.state, target) }, '');
  }, [location.pathname, location.state, language]);

  return null;
}

function SiteWhatsAppFloat() {
  const { language } = useLanguage();
  const { pathname } = useLocation();
  return <WhatsAppFloat language={whatsAppLocale(pathname, language)} />;
}

function HashScrollHandler() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map<string, { x: number; y: number }>());
  const previousPath = useRef<string | undefined>(undefined);

  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = previous; };
  }, []);

  useLayoutEffect(() => {
    const positionKey = scrollPositionKey(location);
    const saved = positions.current.get(positionKey);
    const action = routeScrollAction({ pathname: location.pathname, previousPathname: previousPath.current,
      hash: location.hash, navigationType, hasSavedPosition: !!saved });
    const keepListingPosition = previousPath.current === undefined && getEarlyListing() && !location.hash;
    previousPath.current = location.pathname;
    let frame = 0;
    let timer = 0;
    let observer: MutationObserver | undefined;
    let active = true;
    const stop = () => {
      active = false;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      observer?.disconnect();
    };
    const apply = () => {
      if (!active || document.querySelector('[data-route-loading]')) return;
      if (action === 'restore' && saved) {
        window.scrollTo({ left: saved.x, top: saved.y, behavior: 'instant' });
        if (Math.abs(window.scrollY - saved.y) < 2) stop();
      } else if (action === 'hash') {
        const target = document.getElementById(routeHashId(location.hash) || '');
        if (target) {
          // Match native fragment navigation for content inside a closed disclosure.
          for (let details = target.parentElement?.closest('details'); details; details = details.parentElement?.closest('details')) {
            if (!details.querySelector(':scope > summary')?.contains(target)) details.open = true;
          }
          target.scrollIntoView({ block: 'start', behavior: 'instant' });
          stop();
        }
      } else if (action === 'top' && !keepListingPosition) {
        window.scrollTo({ left: 0, top: 0, behavior: 'instant' });
        stop();
      }
    };
    if (action === 'top' || action === 'hash' || action === 'restore') {
      // Wait until lazy content and page-level controllers have committed.
      frame = window.requestAnimationFrame(() => { frame = window.requestAnimationFrame(apply); });
      observer = new MutationObserver(() => {
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(apply);
      });
      observer.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
      const expire = () => {
        // A slow lazy route has no anchor yet. Keep observing until its body
        // commits; user interaction and route cleanup can still cancel it.
        if (document.querySelector('[data-route-loading]')) {
          timer = window.setTimeout(expire, 5000);
          return;
        }
        apply();
        stop();
      };
      timer = window.setTimeout(expire, 5000);
    }
    const remember = () => {
      // Native anchors can scroll before React processes hashchange. Do not write
      // the new anchor's viewport into the entry we just left.
      if (`${window.location.pathname}${window.location.search}${window.location.hash}` !==
        `${location.pathname}${location.search}${location.hash}`) return;
      positions.current.set(positionKey, { x: window.scrollX, y: window.scrollY });
      if (positions.current.size > 100) positions.current.delete(positions.current.keys().next().value!);
    };
    // Capture before the next page's controller changes the viewport; never sample on cleanup.
    const onScroll = () => { if (!active || action === 'preserve' || action === 'phone') remember(); };
    const onUserScroll = () => { stop(); remember(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onUserScroll, { passive: true });
    window.addEventListener('touchstart', onUserScroll, { passive: true });
    if (!saved) positions.current.set(positionKey, { x: 0, y: 0 });
    return () => {
      stop();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onUserScroll);
      window.removeEventListener('touchstart', onUserScroll);
    };
  }, [location.key, location.hash, location.pathname, location.search, navigationType]);

  return null;
}

function AnalyticsRouteTracker() {
  const location = useLocation();
  const isInitialRoute = useRef(true);

  useEffect(() => {
    initializeAnalyticsConsent();
  }, []);

  useEffect(() => {
    const sendGooglePageView = isInitialRoute.current;
    isInitialRoute.current = false;
    const timer = window.setTimeout(() => {
      trackPageView({ sendGooglePageView });
    }, 0);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search]);

  return null;
}

function AttributionSessionSync() {
  const location = useLocation();

  useEffect(() => {
    rememberAttribution(location.search);
  }, [location.search]);

  return null;
}

function RoutedCookieConsent() {
  const location = useLocation();
  if (location.pathname === '/content-ops') return null;
  return <CookieConsent />;
}

const skipLinkCopy = {
  en: 'Skip to main content',
  zh: '跳到主要内容',
  ru: 'Перейти к основному содержанию',
  fr: 'Aller au contenu principal',
  es: 'Saltar al contenido principal',
  ar: 'انتقل إلى المحتوى الرئيسي',
  pt: 'Ir para o conteúdo principal',
  tr: 'Ana içeriğe geç',
} as const;

function SkipToMainContent() {
  const { language } = useLanguage();
  const location = useLocation();
  const [targetId, setTargetId] = useState('main-content');

  useEffect(() => {
    let timer = 0;
    let observer: MutationObserver | null = null;

    const assignTarget = () => {
      const main = document.querySelector<HTMLElement>('main');
      if (!main) return false;
      const nextTargetId = main.id || 'main-content';
      if (!main.id) main.id = nextTargetId;
      if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
      setTargetId((current) => current === nextTargetId ? current : nextTargetId);
      return true;
    };

    timer = window.requestAnimationFrame(() => {
      assignTarget();
      observer = new MutationObserver(assignTarget);
      observer.observe(document.getElementById('root') || document.body, {
        attributes: true,
        attributeFilter: ['id', 'tabindex'],
        childList: true,
        subtree: true,
      });
    });

    return () => {
      window.cancelAnimationFrame(timer);
      observer?.disconnect();
    };
  }, [location.pathname]);

  const focusMainContent = () => {
    window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (!target) return;
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    });
  };

  if (eastAsiaNativeRoute(location.pathname) || eastAsiaSiteRoute(location.pathname)) return null;

  return (
    <a className="ddnz-skip-link" href={`#${targetId}`} onClick={focusMainContent}>
      {skipLinkCopy[language] || skipLinkCopy.en}
    </a>
  );
}

function GlobalConversionTracker() {
  useEffect(() => {
    const clickContexts = new WeakMap<MouseEvent, {
      href: string;
      analytics: ReturnType<typeof captureAnalyticsPageContext>;
    }>();
    const captureClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a, button')) {
        clickContexts.set(event, {
          href: window.location.href,
          analytics: captureAnalyticsPageContext(),
        });
      }
    };
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const clickable = target.closest<HTMLAnchorElement | HTMLButtonElement>('a, button');
      if (!clickable || clickable.dataset.analyticsTracked === 'true') return;

      const href = clickable instanceof HTMLAnchorElement
        ? clickable.getAttribute('href') || ''
        : '';
      const ctaLocation = clickable.closest('section')?.id || 'global_navigation';
      const source = clickContexts.get(event);
      const sourceContext = source?.analytics;
      const sourceUrl = source?.href ?? window.location.href;

      if (href.includes('wa.me') || href.includes('api.whatsapp.com')) {
        const attribution = readAttribution();
        trackEvent('whatsapp_click', {
          cta_location: ctaLocation,
          utm_source: attribution.utm_source,
          utm_campaign: attribution.utm_campaign,
          utm_content: attribution.utm_content,
        }, sourceContext);
      } else if (href.startsWith('tel:')) {
        trackEvent('phone_click', { cta_location: ctaLocation }, sourceContext);
      } else if (href.startsWith('mailto:')) {
        trackEvent('email_click', { cta_location: ctaLocation }, sourceContext);
      } else if (isQuoteEntry(href, sourceUrl)) {
        trackEvent('quote_click', { cta_location: ctaLocation }, sourceContext);
      }
    };

    // Capture only context. Dispatch after component handlers so their dedup
    // markers still take precedence over this global fallback.
    document.addEventListener('click', captureClick, true);
    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('click', captureClick, true);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return null;
}

// Keep the generated HTML in place until the initial route can render synchronously.
export function preparePrerenderedRoute(pathname: string) {
  const route = pathname.replace(/\/+$/, '');
  // Do not replace the rendered home with a loading screen while its chunk is in flight.
  if (/^(?:\/(?:zh-cn|es|ar|ru|fr|pt|tr))?$/.test(route)) return Home.prepare();
  if (eastAsiaSiteRoute(route)) return EastAsiaSitePage.prepare();
  if (eastAsiaNativeRoute(route)) return EastAsiaNativePage.prepare();
  if (chicagoLocaleFor(route)) return ChicagoWarehousePage.prepare();
  if (usLaneRoute(route)) return UsLanePage.prepare();
  if (VietnamesePage && /^\/vi(?:\/|$)/.test(route) && vietnameseRouteFor(route)) return VietnamesePage.prepare();
  if (ThaiPreview && thaiPreviewPaths.has(route + '/')) return ThaiPreview.prepare();
  if (splitNavigationPath(route).pathname === '/insights') return InsightsHub.prepare();
  if (route === '/screen-protectors/compare') {
    return loadScreenProtectorPage().then(module => { ScreenProtectorPage = module.default; });
  }
  if (route === '/products') {
    return loadProductsIndex().then(module => { ProductsIndex = module.default; });
  }
  if (route === '/sourcing/mobile-accessories-from-china' ||
      route === '/fr/sourcing/mobile-accessories-from-china') {
    return loadMobileAccessories().then(module => { MobileAccessories = module.default; });
  }
  return freightEntryPage(route)?.prepare();
}

const ThaiPreview = includesThaiPreview ? preparablePage(() => import('./features/thai-preview/ThaiPreview')) : null;
const thaiPreviewPaths = new Set(Object.values(thaiRoutes));
const VietnamesePage = isVietnameseReleaseEnabled() || import.meta.env.VITE_DDNZ_VIETNAMESE_PREVIEW === '1'
  ? preparablePage(() => import('./features/vietnamese-preview/VietnameseFreightPreview'))
  : null;

export default function App() {
  const initialPath = typeof window === 'undefined' ? '' : window.location.pathname;
  const initialUsLane = usLaneRoute(initialPath);
  const initialNativeCountry = eastAsiaNativeRoute(initialPath) || eastAsiaSiteRoute(initialPath);
  const initialFreightLocale = initialUsLane?.locale ?? chicagoLocaleFor(initialPath);
  if (initialFreightLocale === 'th' || initialFreightLocale === 'vi') {
    return <HelmetProvider><LanguageProvider initialLanguage="en" syncBrowser={false}>
      <Router><Suspense fallback={<p lang={initialFreightLocale}>{initialFreightLocale === 'th' ? 'กำลังโหลด…' : 'Đang tải…'}</p>}>
        {initialUsLane ? <UsLanePage /> : <ChicagoWarehousePage />}
      </Suspense><WhatsAppFloat language={initialFreightLocale} /></Router>
    </LanguageProvider></HelmetProvider>;
  }
  if (VietnamesePage && typeof window !== 'undefined' && isVietnameseAvailable()
    && /^\/vi(?:\/|$)/.test(window.location.pathname)
    && vietnameseRouteFor(window.location.pathname)) {
    return <Suspense fallback={<p lang="vi">Đang tải…</p>}><Router><VietnamesePage /><WhatsAppFloat language="vi" /></Router></Suspense>;
  }
  if (ThaiPreview && typeof window !== 'undefined' && isThaiPreviewEnabled() && thaiPreviewPaths.has(window.location.pathname.replace(/\/?$/, '/'))) {
    return <Suspense fallback={<p lang="th">กำลังโหลด…</p>}><Router><LanguageProvider initialLanguage="en" syncBrowser={false}><ThaiPreview /><WhatsAppFloat language="th" /></LanguageProvider></Router></Suspense>;
  }
  return (
    <HelmetProvider>
      <LanguageProvider initialLanguage={initialNativeCountry ? 'en' : undefined} syncBrowser={!initialNativeCountry}>
        <Router>
          <InternalPageNavigation />
          <SkipToMainContent />
          <LanguageRouteSync />
          <HashScrollHandler />
          <AttributionSessionSync />
          <AnalyticsRouteTracker />
          <GlobalConversionTracker />
          <SiteWhatsAppFloat />
          <RouteRecovery>
          <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            {usLaneLocales.flatMap(locale => Object.values(lanePaths).map(lane => {
              const path = usLocalePath(locale, lane);
              return <Route key={path} path={path} element={<UsLanePage />} />;
            }))}
            {chicagoLocales.map(locale =>
              <Route key={locale} path={chicagoLocalPath(locale)} element={<ChicagoWarehousePage />} />)}
            {eastAsiaSiteBases.flatMap(base => ["ja","ko"].filter(locale => eastAsiaSiteRoute(eastAsiaSitePath(locale,base))).map(locale => <Route key={locale+base} path={eastAsiaSitePath(locale,base)} element={<EastAsiaSitePage/>}/>))}
            {eastAsiaCountries.map(country => <Route key={country} path={eastAsiaNativePath(country)} element={<EastAsiaNativePage />} />)}
            {candidateSlugs.flatMap(country => candidateLocalesFor(country).map(locale => {
              const path = candidatePath(country,locale);
              return <Route key={path} path={path} element={<CandidateFreightPage />} />;
            }))}
            {['','/zh-cn','/es','/fr','/ru','/ar','/pt','/tr'].map(prefix=><Route key={prefix+'ddp'} path={prefix+'/services/ddp-shipping-from-china'} element={<FreightReleasePage/>}/>)}
            {['', '/zh-cn', '/ru', '/fr', '/es', '/ar', '/pt', '/tr'].flatMap(prefix => ['sea-freight', 'lcl-shipping-from-china', 'dangerous-goods-shipping-from-china'].map(slug => <Route key={prefix + slug} path={prefix + '/services/' + slug} element={<FreightReleasePage/>}/>))}
            {['', '/zh-cn', '/ru', '/fr', '/es', '/ar', '/pt', '/tr'].flatMap(prefix => modernizedFreightServicePaths.map(path => <Route key={prefix + path} path={`${prefix}/${path}`} element={<FreightReleasePage/>}/>))}
            {(Object.keys(latinDoorMarkets) as LatinDoorMarket[]).flatMap(market => candidateLocales.map(locale => {
              const path=latinDoorPath(market,locale);
              return <Route key={path} path={path} element={<EcuadorFreightPage />} />;
            }))}
            {/* English Default / Fallback Hub */}
            <Route path="/" element={<Home />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/insights" element={<InsightsHub />} />
            <Route path="/how-we-work" element={<HowWeWork />} />
            <Route path="/about" element={<About />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/shipping-from-china-to-middle-east" element={<FreightRegionPage />} />
            <Route path="/shipping-from-china-to-central-asia" element={<CentralAsiaOverviewPage />} />
            <Route path="/shipping-from-china-to-west-africa" element={<FreightRegionPage />} />
<Route path="/shipping-from-china-to-central-africa" element={<FreightRegionPage />} /><Route path="/shipping-from-china-to-central-america" element={<FreightRegionPage />} /><Route path="/shipping-from-china-to-europe" element={<FreightRegionPage />} />
            <Route path="/shipping-from-china-to-latin-america" element={<FreightRegionPage />} />
            {SHIPPING_COUNTRIES.map((country) => (
              <Route key={`en-${country}`} path={`/shipping-from-china-to-${country}`} element={<CountryShippingRoute />} />
            ))}
            <Route path="/get-a-quote" element={<GetAQuotePage />} />
            {buyerGuidePaths.flatMap(path => overviewContentLanguages.map(locale => <Route key={`buyer-${locale}-${path}`} path={localizedProductPath(path, locale)} element={<BuyerGuidePage />} />))}
            {['/screen-protectors', '/screen-protectors/compare', '/screen-protectors/guides', '/screen-protectors/guides/price-differences', '/screen-protectors/guides/curved-glass', '/screen-protectors/videos', '/screen-protectors/calculator', '/screen-protectors/brief'].map(path => (
              <Route key={path} path={path} element={<ScreenProtectorPage />} />
            ))}
            <Route path="/products" element={<ProductsIndex />} />
            {['','/zh-cn','/ru','/fr','/es','/ar','/pt','/tr'].map(prefix=><Route key={prefix+'portable-power'} path={prefix+'/sourcing/portable-power-stations-from-china'} element={<PortablePowerPage/>}/>)}
            {['','/zh-cn','/ru','/fr','/es','/ar','/pt','/tr'].map(prefix=><Route key={prefix+'electric-utility-vehicles'} path={prefix+'/sourcing/electric-utility-vehicles-from-china'} element={<ElectricUtilityVehiclesPage/>}/>)}
            {['','/zh-cn','/ru','/fr','/es','/ar','/pt','/tr'].map(prefix=><Route key={prefix+'electric-tricycles'} path={prefix+'/sourcing/electric-tricycles-from-china'} element={<ElectricTricyclesPage/>}/>)}
            {['','/zh-cn','/ru','/fr','/es','/ar','/pt','/tr'].map(prefix=><Route key={prefix+'electric-bicycles'} path={prefix+'/sourcing/electric-bicycles-from-china'} element={<ElectricBicyclesPage/>}/>)}
            {['','/zh-cn','/ru','/fr','/es','/ar','/pt','/tr'].map(prefix=><Route key={prefix+'home-storage'} path={prefix+'/sourcing/home-energy-storage-from-china'} element={<HomeStoragePage/>}/>)}
            {['','/zh-cn','/ar','/es','/fr','/ru','/pt','/tr'].map(prefix=><Route key={prefix+'scooter-parts'} path={prefix+'/sourcing/electric-scooter-spare-parts-from-china'} element={<ScooterPartsPage/>}/>)}
            {['','/zh-cn','/ru','/fr','/es','/ar','/pt','/tr'].map(prefix=><Route key={prefix+'electric-scooters'} path={prefix+'/sourcing/electric-scooters-from-china'} element={<ElectricScootersPage/>}/>)}
            {merchandisingPaths.flatMap(path => Object.values(navigationPrefixes).map(prefix => <Route key={prefix+path} path={prefix+path} element={<MerchandisingPage />} />))}
            {foodProcessingRoutes.flatMap(path => Object.values(navigationPrefixes).map(prefix => <Route key={prefix+path} path={prefix+path} element={<FoodProcessingPage />} />))}
            <Route path="/sourcing-services" element={<SourcingServices />} />
            <Route path="/refrigeration-equipment" element={<RefrigerationEquipment />} />
            <Route path="/sourcing/commercial-kitchen-equipment-from-china" element={<CommercialKitchen />} />
            {Object.values(navigationPrefixes).filter(Boolean).flatMap(prefix=>[kitchenPackagePath,...kitchenPackageScenarioPaths].map(path=><Route key={prefix+path} path={prefix+path} element={<LocalizedPackagePage/>}/>))}
            <Route path={kitchenPackagePath} element={<RestaurantKitchenPackages />} />
            <Route path={`${kitchenPackagePath}/:scenarioSlug`} element={<RestaurantKitchenScenario />} />
            {[...inductionPages, ...cookingSelectionPages, zhHotCookingPage].map(page => <Route key={page.path} path={page.path} element={<InductionCookingPage/>}/>)}
            {kitchenCategoryPaths.flatMap(path => Object.values(navigationPrefixes).map(prefix=><Route key={prefix+path} path={prefix+path} element={prefix?<LocalizedCategoryPage/>:<KitchenCategoryPage/>}/>))}
            {Object.values(navigationPrefixes).filter(Boolean).map(prefix=><Route key={prefix+'audio'} path={prefix+'/sourcing/audio-speakers-from-china'} element={<LocalizedAudioPage/>}/>)}
            {Object.values(navigationPrefixes).map(prefix=><Route key={prefix+'coffee'} path={prefix+coffeePath} element={<CoffeePage/>}/>)}
            {audioCategoryPaths.flatMap(path=>Object.values(navigationPrefixes).map(prefix=><Route key={prefix+path} path={prefix+path} element={<AudioCategoryPage/>}/>))}
            <Route path="/sourcing/audio-speakers-from-china" element={<AudioSpeakers />} />
            {mobilePaths.flatMap(path => productContentLanguages.map(locale => <Route key={`mobile-${locale}-${path}`} path={localizedProductPath(path, locale)} element={<MobileAccessories />} />))}
            {productContentLanguages.map(lang=><Route key={'ac-'+lang} path={localizedProductPath('/sourcing/portable-air-conditioners-from-china',lang)} element={<OutdoorProducts ac />} />)}
            {productContentLanguages.map(lang=><Route key={'fridge-'+lang} path={localizedProductPath('/sourcing/portable-compressor-fridges-from-china',lang)} element={<OutdoorProducts fridge />} />)}
            <Route path="/sourcing/outdoor-products-from-china" element={<OutdoorProducts />} />
            {productContentLanguages.map(locale => <Route key={`power-guide-${locale}`} path={localizedProductPath("/portable-power/selection-guide", locale)} element={<OutdoorProducts guide />} />)}
            <Route path="/commercial-kitchen" element={<EnglishShowcaseRedirect path="/sourcing/commercial-kitchen-equipment-from-china" />} />
            <Route path="/audio-speakers" element={<EnglishShowcaseRedirect path="/sourcing/audio-speakers-from-china" />} />
            <Route path="/mobile-accessories" element={<EnglishShowcaseRedirect path="/sourcing/mobile-accessories-from-china" />} />
            <Route path="/outdoor-products" element={<EnglishShowcaseRedirect path="/sourcing/outdoor-products-from-china" />} />
            {import.meta.env.DEV ? (
              <>
                <Route path="/content-ops" element={<ContentOpsDashboard />} />
                <Route path="/design-preview/home-v2" element={<HomeV2Preview />} />
              </>
            ) : null}
            <Route path="/design-preview/freight-maps" element={<FreightMapPreview />} />
            <Route path="/sourcing-services/supplier-search" element={<SourcingServicePage kind="supplier-search" />} />
            <Route path="/sourcing-services/inspection-quality-control" element={<SourcingServicePage kind="inspection-quality-control" />} />
            <Route path="/sourcing-services/consolidation-export" element={<SourcingServicePage kind="consolidation-export" />} />

            {/* Compatibility only: localized product aliases retain intent, then use the English URL. */}
            {Object.values(navigationPrefixes).filter(Boolean).flatMap(prefix => [
              ...englishProductPaths.filter(path => path.startsWith('/screen-protectors') && !buyerGuidePaths.includes(path)),
              ...(!['/es','/ar'].includes(prefix) ? mobilePaths.filter(path => !path.startsWith('/sourcing/')) : []),
              '/commercial-kitchen', '/audio-speakers', '/mobile-accessories', '/outdoor-products',
            ].map(path => (
              <Route key={`${prefix}${path}`} path={`${prefix}${path}`} element={path === '/screen-protectors/calculator' ? <LocalizedCalculatorPage/> : ['/screen-protectors/guides','/screen-protectors/guides/price-differences','/screen-protectors/guides/curved-glass','/screen-protectors/videos'].includes(path) ? <LocalizedFilmGuidePage/> : isLocalizedProductPath(`${prefix}${path}`) && path.startsWith('/screen-protectors') ? <LocalizedScreenProtectorPage /> : <EnglishShowcaseRedirect path={path} />} />
            )))}

            {/* Chinese Bundle Router */}
            <Route path="/zh-cn" element={<Home />} />
            <Route path="/zh-cn/blog/:slug" element={<BlogDetail />} />
            <Route path="/zh-cn/insights" element={<InsightsHub />} />
            <Route path="/zh-cn/how-we-work" element={<HowWeWork />} />
            <Route path="/zh-cn/about" element={<About />} />
            <Route path="/zh-cn/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/zh-cn/shipping-from-china-to-middle-east" element={<FreightRegionPage />} />
            <Route path="/zh-cn/shipping-from-china-to-central-asia" element={<CentralAsiaOverviewPage />} />
            <Route path="/zh-cn/shipping-from-china-to-west-africa" element={<FreightRegionPage />} />
<Route path="/zh-cn/shipping-from-china-to-central-africa" element={<FreightRegionPage />} /><Route path="/zh-cn/shipping-from-china-to-central-america" element={<FreightRegionPage />} /><Route path="/zh-cn/shipping-from-china-to-europe" element={<FreightRegionPage />} />
            <Route path="/zh-cn/shipping-from-china-to-latin-america" element={<FreightRegionPage />} />
            {SHIPPING_COUNTRIES.map((country) => (
              <Route key={`zh-${country}`} path={`/zh-cn/shipping-from-china-to-${country}`} element={<CountryShippingRoute />} />
            ))}
            <Route path="/zh-cn/get-a-quote" element={<GetAQuotePage />} />
            <Route path="/zh-cn/products" element={<LocalizedOverviewPage kind="products" />} />
            <Route path="/zh-cn/sourcing-services" element={<LocalizedOverviewPage kind="sourcing-services" />} />
            <Route path="/zh-cn/refrigeration-equipment" element={<LocalizedRefrigerationPage />} />
            {SOURCING_CATEGORIES.map(({ slug, kind }) => (
              <Route key={`zh-${kind}`} path={`/zh-cn/sourcing/${slug}`} element={<EnglishSourcingCategoryRedirect slug={slug} />} />
            ))}
            <Route path="/zh-cn/sourcing-services/supplier-search" element={<SourcingServicePage kind="supplier-search" />} />
            <Route path="/zh-cn/sourcing-services/inspection-quality-control" element={<SourcingServicePage kind="inspection-quality-control" />} />
            <Route path="/zh-cn/sourcing-services/consolidation-export" element={<SourcingServicePage kind="consolidation-export" />} />

            {/* Russian Bundle Router */}
            <Route path="/ru" element={<Home />} />
            <Route path="/ru/blog/:slug" element={<BlogDetail />} />
            <Route path="/ru/insights" element={<InsightsHub />} />
            <Route path="/ru/how-we-work" element={<HowWeWork />} />
            <Route path="/ru/about" element={<About />} />
            <Route path="/ru/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/ru/shipping-from-china-to-middle-east" element={<FreightRegionPage />} />
            <Route path="/ru/shipping-from-china-to-central-asia" element={<CentralAsiaOverviewPage />} />
            <Route path="/ru/shipping-from-china-to-west-africa" element={<FreightRegionPage />} />
<Route path="/ru/shipping-from-china-to-central-africa" element={<FreightRegionPage />} /><Route path="/ru/shipping-from-china-to-central-america" element={<FreightRegionPage />} /><Route path="/ru/shipping-from-china-to-europe" element={<FreightRegionPage />} />
            <Route path="/ru/shipping-from-china-to-latin-america" element={<FreightRegionPage />} />
            {SHIPPING_COUNTRIES.map((country) => (
              <Route key={`ru-${country}`} path={`/ru/shipping-from-china-to-${country}`} element={<CountryShippingRoute />} />
            ))}
            <Route path="/ru/get-a-quote" element={<GetAQuotePage />} />
            <Route path="/ru/products" element={<LocalizedOverviewPage kind="products" />} />
            <Route path="/ru/sourcing-services" element={<LocalizedOverviewPage kind="sourcing-services" />} />
            <Route path="/ru/refrigeration-equipment" element={<LocalizedRefrigerationPage />} />
            {SOURCING_CATEGORIES.map(({ slug, kind }) => (
              <Route key={`ru-${kind}`} path={`/ru/sourcing/${slug}`} element={<EnglishSourcingCategoryRedirect slug={slug} />} />
            ))}
            <Route path="/ru/sourcing-services/supplier-search" element={<SourcingServicePage kind="supplier-search" />} />
            <Route path="/ru/sourcing-services/inspection-quality-control" element={<SourcingServicePage kind="inspection-quality-control" />} />
            <Route path="/ru/sourcing-services/consolidation-export" element={<SourcingServicePage kind="consolidation-export" />} />

            {/* French Bundle Router */}
            <Route path="/fr" element={<Home />} />
            <Route path="/fr/blog/:slug" element={<BlogDetail />} />
            <Route path="/fr/insights" element={<InsightsHub />} />
            <Route path="/fr/how-we-work" element={<HowWeWork />} />
            <Route path="/fr/about" element={<About />} />
            <Route path="/fr/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/fr/shipping-from-china-to-middle-east" element={<FreightRegionPage />} />
            <Route path="/fr/shipping-from-china-to-central-asia" element={<CentralAsiaOverviewPage />} />
            <Route path="/fr/shipping-from-china-to-west-africa" element={<FreightRegionPage />} />
<Route path="/fr/shipping-from-china-to-central-africa" element={<FreightRegionPage />} /><Route path="/fr/shipping-from-china-to-central-america" element={<FreightRegionPage />} /><Route path="/fr/shipping-from-china-to-europe" element={<FreightRegionPage />} />
            <Route path="/fr/shipping-from-china-to-latin-america" element={<FreightRegionPage />} />
            {SHIPPING_COUNTRIES.map((country) => (
              <Route key={`fr-${country}`} path={`/fr/shipping-from-china-to-${country}`} element={<CountryShippingRoute />} />
            ))}
            <Route path="/fr/get-a-quote" element={<GetAQuotePage />} />
            <Route path="/fr/products" element={<LocalizedOverviewPage kind="products" />} />
            <Route path="/fr/sourcing-services" element={<LocalizedOverviewPage kind="sourcing-services" />} />
            <Route path="/fr/refrigeration-equipment" element={<LocalizedRefrigerationPage />} />
            {SOURCING_CATEGORIES.map(({ slug, kind }) => (
              <Route key={`fr-${kind}`} path={`/fr/sourcing/${slug}`} element={<EnglishSourcingCategoryRedirect slug={slug} />} />
            ))}
            <Route path="/fr/sourcing-services/supplier-search" element={<SourcingServicePage kind="supplier-search" />} />
            <Route path="/fr/sourcing-services/inspection-quality-control" element={<SourcingServicePage kind="inspection-quality-control" />} />
            <Route path="/fr/sourcing-services/consolidation-export" element={<SourcingServicePage kind="consolidation-export" />} />

            {/* Spanish routes */}
            <Route path="/es" element={<Home />} />
            <Route path="/es/blog/:slug" element={<BlogDetail />} />
            <Route path="/es/insights" element={<InsightsHub />} />
            <Route path="/es/how-we-work" element={<HowWeWork />} />
            <Route path="/es/about" element={<About />} />
            <Route path="/es/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/es/shipping-from-china-to-middle-east" element={<FreightRegionPage />} />
            <Route path="/es/shipping-from-china-to-central-asia" element={<CentralAsiaOverviewPage />} />








<Route path="/es/shipping-from-china-to-west-africa" element={<FreightRegionPage />} />
<Route path="/es/shipping-from-china-to-central-africa" element={<FreightRegionPage />} /><Route path="/es/shipping-from-china-to-central-america" element={<FreightRegionPage />} /><Route path="/es/shipping-from-china-to-europe" element={<FreightRegionPage />} />
            <Route path="/es/shipping-from-china-to-latin-america" element={<FreightRegionPage />} />
            {SHIPPING_COUNTRIES.map((country) => (
              <Route key={`es-${country}`} path={`/es/shipping-from-china-to-${country}`} element={<CountryShippingRoute />} />
            ))}
            <Route path="/es/get-a-quote" element={<GetAQuotePage />} />
            <Route path="/es/products" element={<LocalizedOverviewPage kind="products" />} />
            <Route path="/es/sourcing-services" element={<LocalizedOverviewPage kind="sourcing-services" />} />
            <Route path="/es/refrigeration-equipment" element={<LocalizedRefrigerationPage />} />
            {SOURCING_CATEGORIES.map(({ slug, kind }) => (
              <Route key={`es-${kind}`} path={`/es/sourcing/${slug}`} element={<EnglishSourcingCategoryRedirect slug={slug} />} />
            ))}
            <Route path="/es/sourcing-services/supplier-search" element={<SourcingServicePage kind="supplier-search" />} />
            <Route path="/es/sourcing-services/inspection-quality-control" element={<SourcingServicePage kind="inspection-quality-control" />} />
            <Route path="/es/sourcing-services/consolidation-export" element={<SourcingServicePage kind="consolidation-export" />} />

            {/* Arabic routes */}
            <Route path="/ar" element={<Home />} />
            <Route path="/ar/blog/:slug" element={<BlogDetail />} />
            <Route path="/ar/insights" element={<InsightsHub />} />
            <Route path="/ar/how-we-work" element={<HowWeWork />} />
            <Route path="/ar/about" element={<About />} />
            <Route path="/ar/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/ar/shipping-from-china-to-middle-east" element={<FreightRegionPage />} />
            <Route path="/ar/shipping-from-china-to-central-asia" element={<CentralAsiaOverviewPage />} />
            <Route path="/ar/shipping-from-china-to-west-africa" element={<FreightRegionPage />} />
<Route path="/ar/shipping-from-china-to-central-africa" element={<FreightRegionPage />} /><Route path="/ar/shipping-from-china-to-central-america" element={<FreightRegionPage />} /><Route path="/ar/shipping-from-china-to-europe" element={<FreightRegionPage />} />
            <Route path="/ar/shipping-from-china-to-latin-america" element={<FreightRegionPage />} />
            {SHIPPING_COUNTRIES.map((country) => (
              <Route key={`ar-${country}`} path={`/ar/shipping-from-china-to-${country}`} element={<CountryShippingRoute />} />
            ))}
            <Route path="/ar/get-a-quote" element={<GetAQuotePage />} />
            <Route path="/ar/products" element={<LocalizedOverviewPage kind="products" />} />
            <Route path="/ar/sourcing-services" element={<LocalizedOverviewPage kind="sourcing-services" />} />
            <Route path="/ar/refrigeration-equipment" element={<LocalizedRefrigerationPage />} />
            {SOURCING_CATEGORIES.map(({ slug, kind }) => (
              <Route key={`ar-${kind}`} path={`/ar/sourcing/${slug}`} element={<EnglishSourcingCategoryRedirect slug={slug} />} />
            ))}
            <Route path="/ar/sourcing-services/supplier-search" element={<SourcingServicePage kind="supplier-search" />} />
            <Route path="/ar/sourcing-services/inspection-quality-control" element={<SourcingServicePage kind="inspection-quality-control" />} />
            <Route path="/ar/sourcing-services/consolidation-export" element={<SourcingServicePage kind="consolidation-export" />} />

            {/* Portuguese routes */}
            <Route path="/pt" element={<Home />} />
            <Route path="/pt/blog/:slug" element={<BlogDetail />} />
            <Route path="/pt/insights" element={<InsightsHub />} />
            <Route path="/pt/how-we-work" element={<HowWeWork />} />
            <Route path="/pt/about" element={<About />} />
            <Route path="/pt/services/:serviceId" element={<EnglishLocaleFallback prefix="/pt" />} />
            <Route path="/pt/shipping-from-china-to-middle-east" element={<FreightRegionPage />} />
            <Route path="/pt/shipping-from-china-to-central-asia" element={<CentralAsiaOverviewPage />} />
            <Route path="/pt/shipping-from-china-to-west-africa" element={<FreightRegionPage />} />
<Route path="/pt/shipping-from-china-to-central-africa" element={<FreightRegionPage />} /><Route path="/pt/shipping-from-china-to-central-america" element={<FreightRegionPage />} /><Route path="/pt/shipping-from-china-to-europe" element={<FreightRegionPage />} />
            <Route path="/pt/shipping-from-china-to-latin-america" element={<FreightRegionPage />} />
            {SHIPPING_COUNTRIES.map((country) => (
              <Route key={`pt-${country}`} path={`/pt/shipping-from-china-to-${country}`} element={<CountryShippingRoute />} />
            ))}
            <Route path="/pt/get-a-quote" element={<GetAQuotePage />} />
            <Route path="/pt/products" element={<LocalizedOverviewPage kind="products" />} />
            <Route path="/pt/sourcing-services" element={<LocalizedOverviewPage kind="sourcing-services" />} />
            <Route path="/pt/refrigeration-equipment" element={<LocalizedRefrigerationPage />} />
            {SOURCING_CATEGORIES.map(({ slug, kind }) => (
              <Route key={`pt-${kind}`} path={`/pt/sourcing/${slug}`} element={<EnglishSourcingCategoryRedirect slug={slug} />} />
            ))}
            <Route path="/pt/sourcing-services/supplier-search" element={<SourcingServicePage kind="supplier-search" />} />
            <Route path="/pt/sourcing-services/inspection-quality-control" element={<SourcingServicePage kind="inspection-quality-control" />} />
            <Route path="/pt/sourcing-services/consolidation-export" element={<SourcingServicePage kind="consolidation-export" />} />

            {/* Turkish routes */}
            <Route path="/tr" element={<Home />} />
            <Route path="/id/blog/:slug" element={<BlogDetail />} />
            <Route path="/pl/blog/:slug" element={<BlogDetail />} />
            {isThaiPreviewEnabled() && <Route path="/th/blog/:slug" element={<BlogDetail />} />}
            <Route path="/tr/blog/:slug" element={<BlogDetail />} />
            <Route path="/tr/insights" element={<InsightsHub />} />
            <Route path="/tr/how-we-work" element={<HowWeWork />} />
            <Route path="/tr/about" element={<About />} />
            <Route path="/tr/services/:serviceId" element={<EnglishLocaleFallback prefix="/tr" />} />
            <Route path="/tr/shipping-from-china-to-middle-east" element={<FreightRegionPage />} />
            <Route path="/tr/shipping-from-china-to-central-asia" element={<CentralAsiaOverviewPage />} />
            <Route path="/tr/shipping-from-china-to-west-africa" element={<FreightRegionPage />} />
<Route path="/tr/shipping-from-china-to-central-africa" element={<FreightRegionPage />} /><Route path="/tr/shipping-from-china-to-central-america" element={<FreightRegionPage />} /><Route path="/tr/shipping-from-china-to-europe" element={<FreightRegionPage />} />
            <Route path="/tr/shipping-from-china-to-latin-america" element={<FreightRegionPage />} />
            {SHIPPING_COUNTRIES.map((country) => (
              <Route key={`tr-${country}`} path={`/tr/shipping-from-china-to-${country}`} element={<CountryShippingRoute />} />
            ))}
            <Route path="/tr/get-a-quote" element={<GetAQuotePage />} />
            <Route path="/tr/products" element={<LocalizedOverviewPage kind="products" />} />
            <Route path="/tr/sourcing-services" element={<LocalizedOverviewPage kind="sourcing-services" />} />
            <Route path="/tr/refrigeration-equipment" element={<LocalizedRefrigerationPage />} />
            {SOURCING_CATEGORIES.map(({ slug, kind }) => (
              <Route key={`tr-${kind}`} path={`/tr/sourcing/${slug}`} element={<EnglishSourcingCategoryRedirect slug={slug} />} />
            ))}
            <Route path="/tr/sourcing-services/supplier-search" element={<SourcingServicePage kind="supplier-search" />} />
            <Route path="/tr/sourcing-services/inspection-quality-control" element={<SourcingServicePage kind="inspection-quality-control" />} />
            <Route path="/tr/sourcing-services/consolidation-export" element={<SourcingServicePage kind="consolidation-export" />} />
          </Routes>
          </Suspense>
          </RouteRecovery>
          <Suspense fallback={null}>
            <RoutedCookieConsent />
          </Suspense>
        </Router>
      </LanguageProvider>
    </HelmetProvider>
  );
}
