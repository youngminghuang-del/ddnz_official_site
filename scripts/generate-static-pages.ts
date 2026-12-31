import {buildLandedCost, languages as costLanguages} from './build-landed-cost.mjs';
import { eastAsiaHomeHead } from '../src/features/east-asia-site/homeCopy';
import { getUsLane, usLaneAlternates, usLaneForPath, usLanePaths } from '../src/features/freight/us-lanes/usLanes';
import { usLaneLocales, usLocalePath } from '../src/features/freight/us-lanes/routes.mjs';
import { eastAsiaSiteBases, eastAsiaSitePath, eastAsiaSiteAlternates, eastAsiaSiteRoute } from '../src/features/east-asia-site/routes.mjs';
import { sitePages as eastAsiaSitePages, type SiteLocale } from '../src/features/east-asia-site/content';
import { searchDescription } from '../src/features/east-asia-site/contentTypes';
import { eastAsiaSiteSchema } from '../src/features/east-asia-site/schema';
import { eastAsiaCountries, eastAsiaBase, eastAsiaNativePath, eastAsiaCountry, eastAsiaNativeAlternate, nativeEastAsia, eastAsiaSchema } from '../src/features/freight/east-asia-native/copy';
import { chicagoAlternates, chicagoCopy, chicagoLocalPath, chicagoLocales, chicagoSlug, siteOrigin as chicagoOrigin } from '../src/features/freight/candidate-markets/chicagoCopy';
const chicagoRelPath = chicagoSlug.slice(1, -1);
import seoTitleOverrides from '../src/data/seoTitleOverrides.json';
import { powerPurchaseMeta } from '../src/features/portable-power-catalogue/purchase-data.mjs';
import {isVietnameseReleaseEnabled, vietnameseImplementedRoutes, vietnameseRouteFor} from '../src/features/vietnamese-preview/routes.mjs';
import { thaiPreviewBasePath, thaiPreviewDestination, thaiRoutes } from '../src/features/thai-preview/routes.mjs';
import { thaiPageIdentity } from '../src/features/thai-preview/pageIdentity';
import { navigationStyles } from './lib/site-shell-styles.mjs';
import { southConeChineseBuyer } from '../src/features/freight/southConeChineseBuyer';
import KitchenPurchaseStart from '../src/features/commercial-kitchen/KitchenPurchaseStart.jsx';
import { kitchenPurchaseOverview } from '../src/features/commercial-kitchen/data/purchaseOverview.mjs';
import {partsMetadata} from '../src/features/electric-mobility/parts-i18n';
import {customerFreightEndpoint,customerFreightPeriodActive,validateCustomerFreight} from '../src/features/freight/rates/public-feed.mjs';
import CandidateContent from '../src/features/freight/candidate-markets/CandidateContent';
import {candidateSlugs,isCandidate,candidateInfo,candidateLocale,candidateLocales,candidateLocalesFor} from '../src/features/freight/candidate-markets/model';
import registeredBlogSchemas from '../src/data/blogReleaseSchemas.json';
import lclClaimsSchema from '../src/data/lcl-claims-schema.json';
import usbCableSchema from '../src/data/usb-cable-schema.json';
import suezNovemberSchema from '../src/data/suez-november-schema.json';
import {partsSchema} from '../src/features/electric-mobility/parts-schema';
import polandPhoneCaseGpsrSchema from '../src/data/poland-phone-case-gpsr-schema.json';
import euPhoneCaseTrialSchema from '../src/data/eu-phone-case-trial-schema.json';
import { addGulfRefrigerationSelection } from '../src/lib/gulfRefrigerationSelection';
import SpanishInspectionScope from '../src/features/sourcing-services/SpanishInspectionScope';
import { addEgyptFreightArticleLink } from '../src/lib/egyptFreightArticleLink';
import { addSpanishCaseQuote } from '../src/lib/spanishCaseQuote';
import { addLatinAmericaFreightTiming } from '../src/lib/latinAmericaFreightTiming';
import { addAlibabaBuyingGuidance, alibabaArticleDescription, alibabaArticleSlug } from '../src/lib/alibabaArticleBuying';
import { addPrivacyBuyingLinks, positionPrivacyPost, privacyArticleSeo, privacyArticleSlug } from '../src/lib/privacyArticleSeo';
import gulfBarBlenderSchema from '../src/data/gulf-bar-blender-schema.json';
import latamLclQuoteSchema from '../src/data/latam-lcl-quote-schema.json';
import NewMarketContent from '../src/features/freight/new-markets/NewMarketContent';
import {newMarkets,isNewMarket,newMarketMetadata,marketInfo,type NewMarketLocale} from '../src/features/freight/new-markets/model';
import EcuadorContent from '../src/features/freight/EcuadorContent';
import {isLatinDoorMarket,latinDoorInfo,latinDoorMarkets,type LatinDoorMarket} from '../src/features/freight/latinDoorMarket';
import egyptScooterPartsSchema from '../src/data/egypt-scooter-parts-schema.json';
import magneticCaseWholesaleSchema from '../src/data/magnetic-case-wholesale-schema.json';
import {ddpPath,doorDeliveryMetadata} from '../src/features/freight/DoorDeliveryContent';
import { freightServiceSchema } from '../src/features/freight/freightServiceSchema';
import commercialIceMachineSchema from '../src/data/commercial-ice-machine-schema.json';
import { inquiryPageSchema } from '../src/features/inquiry/schema.mjs';
import { portugueseInquiryMetadata } from '../src/features/inquiry/copy.mjs';
import {schemaCanonicalUrl} from '../src/lib/schemaGraph.mjs';
import { legacyIndexRedirects } from '../src/lib/retiredRoutes.mjs';
import commercialDishwasherSchema from '../src/data/commercial-dishwasher-schema.json';
import commercialMixerSchema from '../src/data/commercial-mixer-schema.json';
import kitchenSparePartsSchema from '../src/data/kitchen-spare-parts-schema.json';
import ProgressiveSection from '../src/features/product-experience/ProgressiveSection';
import CoffeeContent from '../src/features/coffee/CoffeeContent';
import {coffeePath,coffeeMeta} from '../src/features/coffee/data.mjs';
import ProductSeries from '../src/features/product-series/ProductSeries';
import EquipmentBuyingSupport from '../src/features/equipment-buying-support/EquipmentBuyingSupport';
import istanbulKitchenSchema from '../src/data/istanbul-kitchen-schema.json';
import {freightPageInfo,freightPageSchema} from '../src/features/freight/freightPageSchema';
import FreightRelatedLinks from '../src/features/freight/FreightRelatedLinks';
import RoutePlanningDepth from '../src/features/freight/RoutePlanningDepth';
import InductionCookingContent, { type InductionLocale } from '../src/features/commercial-kitchen/InductionCookingContent';
import ChineseCookingContent from '../src/features/commercial-kitchen/ChineseCookingContent';
import { hotCookingPath } from '../src/features/commercial-kitchen/routes.mjs';
import { inductionPage, getInductionPage, inductionPageSchema, zhHotCookingPage, chineseCookingSchema } from '../src/features/commercial-kitchen/data/inductionPage.mjs';
import CookingSelectionContent from '../src/features/commercial-kitchen/CookingSelectionContent';
import { cookingSelectionGroup, getCookingSelectionPage, cookingSelectionSchema } from '../src/features/commercial-kitchen/data/cookingSelectionPages.mjs';
import { steamCabinetPath, noodleCookerPath, soupBunCookerPath } from '../src/features/commercial-kitchen/routes.mjs';
const cookingSelectionRelPaths = [steamCabinetPath, noodleCookerPath, soupBunCookerPath].map(path => path.slice(1));
const inductionRelPath = inductionPage.path.slice(1, -1);
const hotCookingRelPath = hotCookingPath.slice(1);
import RefrigerationModelCatalogue from '../src/features/refrigeration/RefrigerationModelCatalogue';
import egyptScooterSchema from '../src/data/egypt-scooter-schema.json';
import type { BlogPost } from '../src/types/content';
import { normalizeQuoteHtml } from '../src/lib/quoteLinkPolicy.mjs';
import ArticleReadingContent from '../src/features/article-reading/ArticleReadingContent';
import { articleUi, readingLocale, buildPrimaryCta, normalizeNotionLinks } from '../src/features/article-reading/model';
import egyptLclSchema from '../src/data/egypt-lcl-schema.json';
import solarCableSchema from '../src/data/solar-cable-schema.json';
import indonesiaKitchenCostSchema from '../src/data/indonesia-kitchen-cost-schema.json';
import utilityVehicleCopies from '../src/features/electric-utility-vehicles/locales.json';
import tricycleCopies from '../src/features/electric-tricycles/locales.json';
import cairoMobileWholesaleSchema from '../src/data/cairo-mobile-wholesale-schema.json';
import scooterCatalogueLocales from '../src/features/electric-mobility/locales.json';
import powerCatalogueLocales from '../src/features/portable-power-catalogue/locales.json';
import bicycleCatalogueLocales from '../src/features/electric-bicycles/locales.json';
import storageCatalogueLocales from '../src/features/home-storage/locales.json';
import homeStorageMarketSchema from '../src/data/home-storage-market-schema.json';
import BrazilCountryContent, {brazilCountryMetadata} from '../src/features/freight/BrazilCountryContent';
import UsedGoodsContent, {usedGoodsMetadata, type UsedGoodsCountry} from '../src/features/freight/UsedGoodsContent';
import {MarketFreightContent, marketMetadata} from '../src/features/freight/MarketFreightContent';
import gulfStories from '../src/features/freight/gulfStories.json';
import SmallKitchenPlanningContent, {smallKitchenMeta,smallKitchenPath} from '../src/features/commercial-kitchen/SmallKitchenPlanningContent';
import CafePlanningContent, {cafeMeta,cafePath} from '../src/features/commercial-kitchen/CafePlanningContent';
import { aboutMeta, aboutLanguages } from '../src/features/company-identity/aboutCopy';
import { renderRefrigerationEntry, renderKitchenEntry } from '../src/features/buyer-entry/kitchen.mjs';
import AudioSpeakersContent from '../src/pages/product-showcase/AudioSpeakersContent';
import {englishAudioMeta} from '../src/features/audio/copy';
import AudioCategoryContent,{AudioCategoryLinks} from '../src/features/audio/AudioCategoryContent';
import {categoryIndex,audioCategoryPaths,audioCategoryMeta,audioCategorySchema,type CategoryLanguage} from '../src/features/audio/categories';
import AudioAssortments from '../src/features/audio/AudioAssortments';
import StartupBuyingContent from '../src/features/search-intent/StartupBuyingContent';
import { entryKeywords } from '../src/features/search-intent/entry-keywords.mjs';
import LocalizedCalculator,{calculatorMeta,calculatorSchema} from '../src/features/screen-protectors/LocalizedCalculator.jsx';
import FilmGuideContent from '../src/features/film-guide/FilmGuideContent';
import {filmGuideMeta,filmGuidePath,filmGuideKind,filmGuideSchema,type FilmGuideLocale} from '../src/features/film-guide/copy';
import {BakeryFrontCounter, MerchandisingContent, merchandisingMetadata, RefrigerationMerchandising, type MerchandisingLocale} from '../src/features/refrigeration/MerchandisingContent';
import KitchenManufacturing from '../src/features/commercial-kitchen/KitchenManufacturing';
import {merchandisingPages} from '../src/features/refrigeration/merchandisingModels.mjs';
import RefrigerationContent from '../src/features/refrigeration/RefrigerationContent';
import {refrigerationMeta,refrigerationPath,refrigerationSchema,type RefrigerationLocale} from '../src/features/refrigeration/copy';
import AudioContent from '../src/features/audio/AudioContent';
import {audioMeta,audioPath,audioSchema,type AudioLocale} from '../src/features/audio/copy';
import LocalizedPackageContent from '../src/features/commercial-kitchen/LocalizedPackageContent';
import { restaurantPackagePaths, packageMeta, packageSchema, type PackageLocale } from '../src/features/commercial-kitchen/packageLocalization';
import LocalizedCategoryContent from '../src/features/commercial-kitchen/LocalizedCategoryContent';
import { categoryMeta, translatedCategorySchema, type CategoryLocale } from '../src/features/commercial-kitchen/categoryLocalization';
import LocalizedFoodContent from '../src/features/food-processing/LocalizedFoodContent';
import { localizedFoodPage, localizedFoodMeta, localizedFoodSchema, foodLanguages, type FoodLocale } from '../src/features/food-processing/localization';
import { overviewMeta, overviewLanguages } from '../src/features/overview/copy';
import InternationalCountryContent, { internationalCountryMeta } from '../src/features/freight/InternationalCountryContent';
import { modernFreightServiceMetadata } from '../src/features/freight/ModernFreightServiceContent';
import BrazilPortugueseContent, { brazilPortugueseMeta } from '../src/features/freight/BrazilPortugueseContent';
import { positioning } from '../src/features/search-intent/positioning.mjs';
import { russianConsolidationBreadcrumbs, englishSupplierSearch, serviceCopy, russianInspectionBreadcrumbs, russianInspectionBrief } from '../src/features/sourcing-services/copy';
import { allScenarios } from '../src/features/commercial-kitchen/data/restaurant-scenarios.mjs';
import FoodProcessingContent from '../src/features/food-processing/FoodProcessingContent.jsx';
import { foodProcessingRoutes, foodPage, foodPageMeta, foodPageSchema } from '../src/features/food-processing/pages.mjs';
import { kitchenStructuredData } from '../src/features/commercial-kitchen/data/discovery.mjs';
import kitchenProducts from '../src/features/commercial-kitchen/data/products.mjs';
import kitchenLaunch from '../src/features/commercial-kitchen/data/launch.mjs';
import { renderKitchenStaticContent } from './kitchen-static-content.mjs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import KitchenCategoryContent from '../src/features/commercial-kitchen/KitchenCategoryContent.jsx';
import { kitchenCategories, kitchenCategorySchema, categoryProducts } from '../src/features/commercial-kitchen/data/categories.mjs';
import { mobileArticleDiscovery } from '../src/data/mobileArticleDiscovery.mjs';
import { kitchenArticleDiscovery } from '../src/data/kitchenArticleDiscovery.mjs';
import BuyerGuideContent from '../src/features/buyer-guides/BuyerGuideContent.jsx';
import BuyerGuideLinks from '../src/features/buyer-guides/BuyerGuideLinks.jsx';
import { buyerGuides, buyerGuideForPath, buyerMeta, buyerSchema, buyerLocales } from '../src/features/buyer-guides/data.mjs';
import { hasProductTranslation, localizedProductPath, productContentLanguages } from '../src/lib/productLocalization.mjs';
import LocalizedKitchenContent from '../src/features/commercial-kitchen/LocalizedKitchenContent.jsx';
import { getLocalizedKitchenMetadata } from '../src/features/commercial-kitchen/data/localization.mjs';
import LocalizedScreenProtectorContent from '../src/features/screen-protectors/LocalizedScreenProtectorContent.jsx';
import { localizedScreenProtectorMetadata } from '../src/features/screen-protectors/localized-seo.mjs';
import MobileContent from '../src/features/mobile-sourcing/MobileContent.jsx';
import { mobilePages, mobilePageForPath } from '../src/features/mobile-sourcing/routes.mjs';
import { mobileMetadata } from '../src/features/mobile-sourcing/seo.mjs';
import OutdoorContent from '../src/features/outdoor-sourcing/OutdoorContent.jsx';
import PortableFridgeContent from '../src/features/outdoor-sourcing/PortableFridgeContent.jsx';
import PortableAcContent from '../src/features/outdoor-sourcing/PortableAcContent.jsx';
import LocalizedCoolingContent from '../src/features/outdoor-sourcing/LocalizedCoolingContent.jsx';
import PowerGuideContent from '../src/features/outdoor-sourcing/PowerGuideContent.jsx';
import { outdoorMetadata, powerGuideMetadata, fridgeMetadata, acMetadata } from '../src/features/outdoor-sourcing/seo.mjs';
import RegionContent, { regionPageMetadata } from '../src/features/freight/RegionContent';
import CentralAsiaOverviewContent, { centralAsiaMetadata } from '../src/features/freight/CentralAsiaOverviewContent';
import SeaFreightContent, { seaFreightMetadata } from '../src/features/freight/SeaFreightContent';
import NewFreightEvidence from '../src/features/freight/NewFreightEvidence';
import UaeContent, { uaeMetadata } from '../src/features/freight/UaeContent';
import NigeriaContent, { nigeriaMetadata } from '../src/features/freight/NigeriaContent';
import MexicoContent, { mexicoMetadata } from '../src/features/freight/MexicoContent';
import { lclCover } from '../src/features/freight/lclCover';
import LclContent, { lclMetadata } from '../src/features/freight/LclContent';
import LclInternationalContent, { internationalLclMetadata } from '../src/features/freight/LclInternationalContent';
import type { LclExtraLocale } from '../src/features/freight/lclInternationalCopy';
import SeaInternationalContent, { internationalSeaMetadata } from '../src/features/freight/SeaInternationalContent';
import DgInternationalContent, { internationalDgMetadata } from '../src/features/freight/DgInternationalContent';
import { DangerousGoodsOriginalContent } from '../src/features/freight/DangerousGoodsOriginalContent';
import GhanaContent, { ghanaMetadata } from '../src/features/freight/GhanaContent';
import { regions, type RegionId } from '../src/features/freight/regions';
import fs from 'fs';
import path from 'path';
import { getLocalizedHomeFaqs, type HomeFaqLanguage } from '../src/data/homeFaqData';
import {
  articleAbsoluteUrl,
  canonicalSitePath,
  canonicalSiteUrl,
  findArticleByRoute,
  getArticleHreflangSet,
  localizedSiteUrl,
  normalizeArticleLocale,
  type ArticleHreflangSet,
} from '../src/lib/notionArticleRouting';
import { translations } from '../src/i18n/translations';

// Define the static page configurations mapping language routes to SEO meta headers
interface SEOItem {
  title: string;
  desc: string;
  keywords: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  headline?: string;
  governed?: boolean;
}

const seoDataMatrix: Record<string, Record<string, SEOItem>> = {
  'services/dangerous-goods-shipping-from-china': {
    en: { title: 'Dangerous goods shipping & container securing | DDNZ Global', desc: 'Dangerous goods shipment review and real container loading records, with lashing, bracing and packaging information for freight inquiries.', keywords: 'dangerous goods shipping, container securing, China freight' },
    'zh-cn': { title: '危险品运输与装柜加固 | DDNZ Global', desc: '了解危险品出运资料核对、包装与装柜加固，查看真实绑扎、支撑和填充作业照片，提交专项运输需求。', keywords: '危险品运输,危险品装柜,绑扎加固' },
    es: { title: 'Mercancías peligrosas y sujeción de carga | DDNZ Global', desc: 'Revisión de información de carga peligrosa y registros reales de amarre, refuerzo y relleno para preparar tu consulta de transporte.', keywords: 'mercancías peligrosas, sujeción de carga, transporte desde China' },
  },
  // 1. Home ("")
  '': {
    en: {
      title: 'DDNZ Global | China Sourcing, Quality Control & Export Delivery',
      desc: 'Source commercial kitchen equipment, audio, mobile accessories and outdoor products from China with supplier verification, QC, consolidation and export delivery.',
      keywords: 'China sourcing agent, China procurement company, supplier inspection China, cargo consolidation China, commercial kitchen equipment sourcing, speaker sourcing China, mobile accessories sourcing, outdoor products sourcing China',
      image: '/images/operations/supplier-visit-speaker-redacted-v2.webp',
    },
    'zh-cn': {
      title: 'DDNZ Global 大递诺展 | 中国采购、验货、集货与出口交付',
      desc: '为中东、非洲和中南美进口商提供商用餐厨设备、音响、手机配件和户外用品的一站式中国采购、验货、集货与出口服务。',
      keywords: '中国采购代理, 广州采购公司, 供应商验货, 集货出口, 商用餐厨设备采购, 音响采购, 手机配件采购, 户外用品采购',
      image: '/images/operations/supplier-visit-speaker-redacted-v2.webp',
    },
    ru: {
      title: 'DDNZ Global | Закупки, контроль качества и экспорт из Китая',
      desc: 'Поиск поставщиков, инспекция, консолидация и экспорт кухонного оборудования, аудио, мобильных аксессуаров и товаров для активного отдыха из Китая.',
      keywords: 'закупки в Китае, поиск поставщиков Китай, инспекция товара, консолидация грузов, товары для активного отдыха из Китая',
      image: '/images/operations/supplier-visit-speaker-redacted-v2.webp',
    },
    fr: {
      title: 'DDNZ Global | Achats, contrôle qualité et export depuis la Chine',
      desc: 'Sourcing, inspection, consolidation et export d’équipements de cuisine, audio, accessoires mobiles et produits de plein air depuis la Chine.',
      keywords: 'agent sourcing Chine, inspection fournisseur Chine, consolidation marchandises Chine, sourcing produits de plein air Chine',
      image: '/images/operations/supplier-visit-speaker-redacted-v2.webp',
    },
    es: {
      title: 'DDNZ Global | Compras, control de calidad y exportación desde China',
      desc: 'Búsqueda, inspección, consolidación y exportación desde China de cocina comercial, audio, accesorios móviles y productos para actividades al aire libre.',
      keywords: 'agente de compras China, inspección de proveedores, consolidación de carga China, productos para actividades al aire libre China',
      image: '/images/operations/supplier-visit-speaker-redacted-v2.webp',
    },
    ar: {
      title: 'DDNZ Global | التوريد وفحص الجودة والتصدير من الصين',
      desc: 'توريد وفحص وتجميع وتصدير معدات المطابخ والصوت وملحقات الهاتف ومستلزمات الأنشطة الخارجية من الصين.',
      keywords: 'وكيل توريد الصين, فحص الموردين, تجميع البضائع من الصين, توريد مستلزمات الأنشطة الخارجية',
      image: '/images/operations/supplier-visit-speaker-redacted-v2.webp',
    },
    pt: {
      title: 'DDNZ Global | Sourcing, inspeção e exportação da China',
      desc: 'Encontre produtos comerciais na China com verificação de fornecedores, controle de qualidade, consolidação e entrega para exportação.',
      keywords: 'sourcing na China, agente de compras China, inspeção de fornecedores, consolidação de cargas China',
      image: '/images/operations/supplier-visit-speaker-redacted-v2.webp',
    },
    tr: {
      title: 'DDNZ Global | Çin’den tedarik, denetim ve ihracat',
      desc: 'Çin’den ticari ürünleri tedarikçi doğrulama, kalite kontrol, konsolidasyon ve ihracat teslimiyle yönetin.',
      keywords: 'Çin tedarik, Çin satın alma acentesi, tedarikçi denetimi, Çin yük konsolidasyonu',
      image: '/images/operations/supplier-visit-speaker-redacted-v2.webp',
    },
  },
  'how-we-work': {
    en: {
      title: 'How China Sourcing Works | DDNZ Global',
      desc: 'Follow six accountable checkpoints from buyer brief and supplier comparison to specification approval, QC evidence, consolidation and export handoff.',
      keywords: 'China sourcing process, supplier comparison China, quality control workflow, cargo consolidation China, export handoff',
      image: '/media/process/brief-spec-discussion-poster.webp',
    },
    'zh-cn': {
      title: '中国采购服务流程 | DDNZ Global 大递诺展',
      desc: '了解从采购需求、供应商比价、样品规格确认到验货证据、集货与出口交接的六个责任节点。',
      keywords: '中国采购流程, 供应商比价, 样品确认, 验货证据, 集货出口',
      image: '/media/process/brief-spec-discussion-poster.webp',
    },
    ru: {
      title: 'Как работает закупка в Китае | DDNZ Global',
      desc: 'Шесть контрольных этапов: бриф, сравнение поставщиков, образцы, производство, инспекция, консолидация и экспортная передача.',
      keywords: 'процесс закупки в Китае, проверка поставщика, контроль качества, консолидация груза',
      image: '/media/process/brief-spec-discussion-poster.webp',
    },
    fr: {
      title: 'Processus de sourcing en Chine | DDNZ Global',
      desc: 'Six points de contrôle : brief, comparaison fournisseurs, échantillons, production, preuves QC, consolidation et transmission export.',
      keywords: 'processus sourcing Chine, comparaison fournisseurs, contrôle qualité, consolidation export',
      image: '/media/process/brief-spec-discussion-poster.webp',
    },
    es: {
      title: 'Cómo funciona la compra en China | DDNZ Global',
      desc: 'Seis puntos de control: solicitud, comparación de proveedores, muestras, producción, evidencia de calidad, consolidación y entrega a exportación.',
      keywords: 'proceso de compras China, comparación proveedores, control de calidad, consolidación exportación',
      image: '/media/process/brief-spec-discussion-poster.webp',
    },
    ar: {
      title: 'كيف تعمل عملية التوريد من الصين | DDNZ Global',
      desc: 'ست نقاط مسؤولية من موجز الشراء ومقارنة الموردين إلى اعتماد المواصفات وأدلة الجودة والتجميع وتسليم التصدير.',
      keywords: 'عملية التوريد من الصين, مقارنة الموردين, فحص الجودة, تجميع الشحنات, تسليم التصدير',
      image: '/media/process/brief-spec-discussion-poster.webp',
    },
    pt: {
      title: 'Como funciona o sourcing na China | DDNZ Global',
      desc: 'Seis pontos de controle, do briefing e comparação de fornecedores à aprovação, evidências de QC, consolidação e entrega para exportação.',
      keywords: 'processo de sourcing na China, comparação de fornecedores, controle de qualidade, consolidação de cargas',
      image: '/media/process/brief-spec-discussion-poster.webp',
    },
    tr: {
      title: 'Çin tedarik süreci nasıl işler | DDNZ Global',
      desc: 'Satın alma özetinden tedarikçi karşılaştırmasına, onaya, QC kanıtına, konsolidasyona ve ihracat teslimine altı kontrol noktası.',
      keywords: 'Çin tedarik süreci, tedarikçi karşılaştırma, kalite kontrol, yük konsolidasyonu',
      image: '/media/process/brief-spec-discussion-poster.webp',
    },
  },
  // 2. Insights ("insights")
  'insights': {
    en: {
      title: 'China Sourcing & Export Insights | DDNZ Global',
      desc: 'Practical DDNZ Global guides on China sourcing, supplier verification, quality control, consolidation, export and international freight.',
      keywords: 'global supply chain, shipping news china, cross-border e-commerce ddp, ocean freight guides, air cargo metrics'
    },
    'zh-cn': {
      title: '中国采购、验货与出口洞察 | DDNZ Global',
      desc: 'DDNZ Global 为国际进口商提供中国采购、供应商核验、质量控制、集货出口与国际货运的实用指南。',
      keywords: '中国采购资讯, 供应商核验, 中国验货, 集货出口, 国际供应链, DDNZ Global'
    },
    ru: {
      title: 'Аналитика закупок и экспорта из Китая | DDNZ Global',
      desc: 'Практические материалы DDNZ Global о поставщиках, инспекциях, консолидации, экспорте и международной логистике из Китая.',
      keywords: 'новости логистики из китая, вэд китай рф, таможенная очистка грузов, ставки фрахта, карго шэньчжэнь'
    },
    fr: {
      title: 'Conseils sourcing et export depuis la Chine | DDNZ Global',
      desc: "Guides pratiques DDNZ Global sur les fournisseurs, l’inspection, la consolidation, l’export et le fret international depuis la Chine.",
      keywords: 'actus transit chine europe, réglementation amazon fba, douane importations france, tarifs expédition maritime'
    },
    es: {
      title: 'Guías de compras y exportación desde China | DDNZ Global',
      desc: 'Guías prácticas de DDNZ Global sobre proveedores, inspección, consolidación, exportación y transporte internacional desde China.',
      keywords: 'logística china, flete marítimo, carga aérea, comercio internacional, cadena de suministro'
    },
    ar: {
      title: 'أدلة التوريد والتصدير من الصين | DDNZ Global',
      desc: 'أدلة عملية من DDNZ Global حول الموردين والفحص والتجميع والتصدير والشحن الدولي من الصين.',
      keywords: 'الشحن من الصين، الشحن البحري، الشحن الجوي، التجارة الدولية، سلسلة التوريد'
    },
    pt: {
      title: 'Guias de sourcing e exportação da China | DDNZ Global',
      desc: 'Guias práticos sobre fornecedores, inspeção, consolidação, exportação e transporte internacional a partir da China.',
      keywords: 'sourcing na China, inspeção de fornecedores, consolidação, exportação da China, logística internacional'
    },
    tr: {
      title: 'Çin’den tedarik ve ihracat rehberleri | DDNZ Global',
      desc: 'Çin’de tedarikçi, denetim, konsolidasyon, ihracat ve uluslararası taşımacılık için uygulamalı rehberler.',
      keywords: 'Çin tedarik, tedarikçi denetimi, konsolidasyon, Çin ihracat, uluslararası lojistik'
    },
  },
  // 3. Services - Sea Freight ("services/sea-freight")
  'services/sea-freight': {
    en: {
      title: 'China Sea Freight | Cheap LCL Container Shipping Agent',
      desc: 'Optimize your cargo with cheap sea freight from china, LCL consolidation container china. Top-rated door to door ocean freight shipping agent.',
      keywords: 'cheap sea freight from china, LCL consolidation container china, door to door ocean freight shipping agent'
    },
    'zh-cn': {
      title: '中国海运货代公司 | 便宜海运集装箱拼箱门到门',
      desc: '华正邦泰提供低成本海运拼箱、多港口集装箱货运与一站式海运双清包税门到门服务。',
      keywords: 'cheap sea freight from china, LCL consolidation container china, door to door ocean freight shipping agent'
    },
    ru: {
      title: 'Морские перевозки из Китая | Надежная LCL доставка',
      desc: 'Морской фрахт. Мы осуществляем cheap sea freight from china, LCL consolidation container china, door to door ocean freight shipping agent под ключ.',
      keywords: 'cheap sea freight from china, LCL consolidation container china, door to door ocean freight shipping agent'
    },
    fr: {
      title: 'Fret maritime de Chine | Transitaire LCL Consolidation',
      desc: 'Logistique de cheap sea freight from china, LCL consolidation container china. Courtage de door to door ocean freight shipping agent certifié.',
      keywords: 'cheap sea freight from china, LCL consolidation container china, door to door ocean freight shipping agent'
    },
    es: {
      title: 'Flete marítimo desde China | DDNZ Global',
      desc: 'Servicios FCL y LCL desde China con consolidación, despacho de exportación y opciones coordinadas de entrega puerta a puerta.',
      keywords: 'flete marítimo china, envío FCL LCL, agente de carga china, consolidación de contenedores'
    },
    ar: {
      title: 'الشحن البحري من الصين | DDNZ Global',
      desc: 'خدمات FCL وLCL من الصين مع التجميع وإجراءات التصدير وخيارات منسقة للتسليم من الباب إلى الباب.',
      keywords: 'الشحن البحري من الصين، شحن FCL LCL، وكيل شحن الصين، تجميع الحاويات'
    }
  },
  // 4. Services - Air Freight ("services/air-freight")
  'services/air-freight': {
    en: {
      title: 'Air Freight China | Express Air Shipping Agent Shenzhen',
      desc: 'Need time-critical air cargo from China? Get the best express air freight rates from an international air shipping agent in Shenzhen.',
      keywords: 'time-critical air cargo china, international air shipping agent shenzhen, express air freight rate to US'
    },
    'zh-cn': {
      title: '深圳精密空运货代 | 跨境高时效航空货运报价',
      desc: '提供高时效航空货运服务。华正邦泰与 DDNZ 供应链为您提供专业深圳/广州空运出口、空海联运及跨境快线双清包税到门服务。',
      keywords: 'time-critical air cargo china, international air shipping agent shenzhen, express air freight rate to US'
    },
    ru: {
      title: 'Авиаперевозки из Китая | Экспресс отправка Шэньчжэнь',
      desc: 'Авиадоставка под ключ: time-critical air cargo china, надежный international air shipping agent shenzhen и выгодный express air freight rate to US.',
      keywords: 'time-critical air cargo china, international air shipping agent shenzhen, express air freight rate to US'
    },
    fr: {
      title: 'Fret Aérien Chine | Agence de Transit Express Shenzhen',
      desc: 'Expéditions de time-critical air cargo china. Tarifs express via international air shipping agent shenzhen et bon express air freight rate to US.',
      keywords: 'time-critical air cargo china, international air shipping agent shenzhen, express air freight rate to US'
    },
    es: {
      title: 'Carga aérea desde China | DDNZ Global',
      desc: 'Carga aérea urgente y económica desde China con recogida, revisión de exportación, planificación de ruta y seguimiento coordinado.',
      keywords: 'carga aérea china, flete aéreo urgente, agente de carga china, transporte aéreo internacional'
    },
    ar: {
      title: 'الشحن الجوي من الصين | DDNZ Global',
      desc: 'شحن جوي سريع واقتصادي من الصين مع الاستلام ومراجعة التصدير وتخطيط المسار والمتابعة المنسقة.',
      keywords: 'الشحن الجوي من الصين، شحن جوي سريع، وكيل شحن الصين، الشحن الدولي'
    }
  },
  // 5. Services - Amazon FBA ("services/amazon-fba")
  'services/amazon-fba': {
    en: {
      title: 'Amazon FBA Prep China | Professional FNSKU Labeling',
      desc: 'Professional FBA prep services and FNSKU labeling company in China. Secure, direct delivery to Amazon warehouses with all customs cleared.',
      keywords: 'professional FBA prep services china, FNSKU labeling company china, direct delivery to amazon warehouse'
    },
    'zh-cn': {
      title: '出口亚马逊FBA仓配 | 双清包税贴标拼箱DDP',
      desc: '提供专业亚马逊 FBA 贴标、质检与仓配服务。自营广州集拼仓直配全球 FBA 仓库，双清包税一站式极速入仓。',
      keywords: 'professional FBA prep services china, FNSKU labeling company china, direct delivery to amazon warehouse'
    },
    ru: {
      title: 'Доставка на склады Amazon FBA из КНР | Prep услуги',
      desc: 'Надежный professional FBA prep services china и FNSKU labeling company china. Прямая direct delivery to amazon warehouse с таможенной очисткой.',
      keywords: 'professional FBA prep services china, FNSKU labeling company china, direct delivery to amazon warehouse'
    },
    fr: {
      title: 'Logistique Amazon FBA Chine | Service d\'Étiquetage',
      desc: "Prestations professional FBA prep services china & FNSKU labeling company china. Service direct delivery to amazon warehouse de porte à porte.",
      keywords: 'professional FBA prep services china, FNSKU labeling company china, direct delivery to amazon warehouse'
    },
    es: {
      title: 'Logística Amazon FBA desde China | DDNZ Global',
      desc: 'Preparación FBA, etiquetado FNSKU, consolidación y entrega coordinada desde China a centros logísticos de Amazon.',
      keywords: 'amazon fba china, preparación fba, etiquetado fnsku, envío a amazon'
    },
    ar: {
      title: 'لوجستيات Amazon FBA من الصين | DDNZ Global',
      desc: 'تجهيز FBA ووسم FNSKU وتجميع البضائع والتسليم المنسق من الصين إلى مراكز Amazon.',
      keywords: 'Amazon FBA الصين، تجهيز FBA، وسم FNSKU، الشحن إلى Amazon'
    }
  },
  // 6. Services - Warehouse ("services/warehouse-services")
  'services/warehouse-services': {
    en: {
      title: 'Secure Warehouse Storage China | Cheap Cross Docking',
      desc: 'Secure warehouse storage and cheap cross docking in China. Expert e-commerce order fulfillment in our self-operated Guangzhou warehouse.',
      keywords: 'secure warehouse storage china, e-commerce order fulfillment warehouse, cheap cross docking service'
    },
    'zh-cn': {
      title: '广州自营出口储运集运仓 | 廉价跨境仓储一件代发',
      desc: '拥有18年自营广州集运大仓，提供安全跨境仓储、廉价跨港分拨、一件代发及专业包装打托加固等一站式综合仓储物流支持。',
      keywords: 'secure warehouse storage china, e-commerce order fulfillment warehouse, cheap cross docking service'
    },
    ru: {
      title: 'Услуги склада и консолидации в Гуанчжоу | Кросс-докинг',
      desc: 'Собственный склад в Гуанчжоу: secure warehouse storage china, e-commerce order fulfillment warehouse и надежный cheap cross docking service услуг.',
      keywords: 'secure warehouse storage china, e-commerce order fulfillment warehouse, cheap cross docking service'
    },
    fr: {
      title: 'Stockage de marchandises en Chine | Transit Express',
      desc: 'Espace secure warehouse storage china & e-commerce order fulfillment warehouse. Opération de cheap cross docking service rapide à Guangzhou.',
      keywords: 'secure warehouse storage china, e-commerce order fulfillment warehouse, cheap cross docking service'
    },
    es: {
      title: 'Almacén y consolidación en China | DDNZ Global',
      desc: 'Almacenamiento, recepción, inspección, consolidación y preparación de exportación coordinados en Guangzhou.',
      keywords: 'almacén china, consolidación de carga, logística guangzhou, preparación de exportación'
    },
    ar: {
      title: 'التخزين والتجميع في الصين | DDNZ Global',
      desc: 'التخزين والاستلام والفحص وتجميع البضائع وتجهيز التصدير بتنسيق من فريق غوانغتشو.',
      keywords: 'مستودع الصين، تجميع الشحنات، لوجستيات غوانغتشو، تجهيز التصدير'
    }
  },
  // 7. Middle East ("shipping-from-china-to-middle-east")
  'shipping-from-china-to-middle-east': {
    en: {
      title: 'Freight from China to the Middle East | DDNZ Global',
      desc: 'Secure door-to-door (DDP) cargo shipping from China to Middle East hubs. Navigating port congestion & SABER customs compliance since 1999.',
      keywords: 'middle east shipping, saudi arabia freight, uae shipping, kuwait cargo DDP'
    },
    'zh-cn': {
      title: '中国至中东海运空运与双清到门 | 华正邦泰国际货运',
      desc: '专为中小贸易商打造的中国至中东货代方案。还原中东海空双清全时效，提供 SABER 合规审单与广州自营集拼仓一票到门托底。',
      keywords: '中东双清专线, 沙特海运DDP, 阿联酋空运专线, 中东包税货代, SABER合规'
    },
    ru: {
      title: 'Доставка грузов из Китая на Ближний Восток | DDNZ Global',
      desc: 'Надежные грузоперевозки из Китая в Саудовскую Аравию, ОАЭ и Кувейт. Оптимизация маршрутов и полное таможенное оформление с сертификатами SABER.',
      keywords: 'доставка на ближний восток, саудовская аравия карго, доставка оаэ, saber сертификат'
    },
    fr: {
      title: 'Fret de Chine vers le Moyen-Orient | DDNZ Global',
      desc: "Expéditions sécurisées de Chine vers l'Arabie Saoudite, les EAU et le Koweït. Solutions logistiques optimisées face aux blocages portuaires.",
      keywords: 'fret moyen orient, transport arabie saoudite, logistique emirats, certification saber'
    },
    es: {
      title: 'Flete de China a Oriente Medio | DDNZ Global',
      desc: 'Planificación marítima y aérea de China a Arabia Saudita, EAU, Kuwait, Catar, Omán y Baréin con revisión documental previa al embarque.',
      keywords: 'flete oriente medio, transporte arabia saudita, logística emiratos, revisión SABER'
    },
    ar: {
      title: 'الشحن من الصين إلى الشرق الأوسط | DDNZ Global',
      desc: 'تخطيط الشحن البحري والجوي من الصين إلى السعودية والإمارات والكويت وقطر وعُمان والبحرين مع مراجعة المستندات قبل الشحن.',
      keywords: 'الشحن إلى الشرق الأوسط، الشحن إلى السعودية، لوجستيات الإمارات، مراجعة SABER'
    }
  },
  // 8. Central Asia ("shipping-from-china-to-central-asia")
  'shipping-from-china-to-central-asia': {
    en: {
      title: 'China Freight to Russia and Central Asia | DDNZ',
      desc: 'Rail, road, multimodal and air freight planning from China to Russia, Kazakhstan, Uzbekistan, Kyrgyzstan, Tajikistan and Turkmenistan.',
      keywords: 'central asia freight, shipping to russia, shipping to kazakhstan, rail freight to tashkent, china central asia trucking'
    },
    'zh-cn': {
      title: '中国至俄罗斯与中亚五国铁路、卡航及多式联运 | 华正邦泰',
      desc: '规划中国至俄罗斯、哈萨克斯坦、乌兹别克斯坦、吉尔吉斯斯坦、塔吉克斯坦和土库曼斯坦的铁路、公路、多式联运与空运。',
      keywords: '俄罗斯货运, 中亚五国货运, 哈萨克斯坦卡航, 乌兹别克斯坦铁路, 中亚多式联运'
    },
    ru: {
      title: 'Доставка из Китая в Россию и Центральную Азию | DDNZ',
      desc: 'Планирование железнодорожных, автомобильных, мультимодальных и авиационных перевозок из Китая в Россию и пять стран Центральной Азии.',
      keywords: 'доставка из китая в россию, грузоперевозки центральная азия, карго казахстан, логистика узбекистан, сборные грузы'
    },
    fr: {
      title: "Logistique Chine vers l'Asie Centrale | Kazakhstan & Ouzbékistan | DDNZ",
      desc: "Service de transport routier et ferroviaire direct depuis la Chine vers le Kazakhstan et l'Ouzbékistan. Gestion douanière et conformité EAC.",
      keywords: 'fret asie centrale, transport kazakhstan, rail ouzbekistan, douane eaeu'
    },
    es: {
      title: 'Transporte de China a Asia Central | DDNZ Global',
      desc: 'Planificación ferroviaria, por carretera y multimodal de China a Kazajistán y Uzbekistán con revisión documental para los corredores de Asia Central.',
      keywords: 'flete asia central, transporte kazajistán, ferrocarril uzbekistán, aduana eaeu'
    },
    ar: {
      title: 'الشحن من الصين إلى آسيا الوسطى | DDNZ Global',
      desc: 'تخطيط النقل بالسكك الحديدية والطرق والوسائط المتعددة من الصين إلى كازاخستان وأوزبكستان مع مراجعة مستندات الممرات.',
      keywords: 'الشحن إلى آسيا الوسطى، النقل إلى كازاخستان، قطار أوزبكستان، جمارك EAEU'
    }
  },
  // 9. West Africa ("shipping-from-china-to-west-africa")
  'shipping-from-china-to-west-africa': {
    en: {
      title: 'West Africa Freight Specialist | Compliant Logistics Solutions | DDNZ',
      desc: 'Your trusted gateway to West African shipping (Nigeria, Ghana, etc.). Direct container consolidation and professional pre-clearance.',
      keywords: 'west africa freight, shipping to nigeria, ghana cargo, lagos ocean cargo'
    },
    'zh-cn': {
      title: '中国到西非(尼日利亚/加纳)海运整柜拼箱双清DDP | 西非老庄 | 华正邦泰 DDNZ Global',
      desc: '二十余年专注中国至西非（尼日利亚、加纳等国）专业海空专线。提供自营拼箱、SONCAP核验备案、免费中国集拼仓、拒绝对港二次收加。',
      keywords: '西非双清专线, 尼日利亚海运DDP, 加纳空运专线, 西非老货代, 广州集拼仓'
    },
    ru: {
      title: 'Доставка из Китая в Западную Африку (Нигерия, Гана) | DDNZ',
      desc: 'Профессиональная доставка грузов из Китая в Нигерию и Гану. Собственные склады консолидации, оформление сертификатов SONCAP и надежный морской фрахт.',
      keywords: 'доставка в африку, карго нигерия, доставка гана, сертификация soncap'
    },
    fr: {
      title: "Transitaire en Chine | Groupage Maritime & FCL vers l'Afrique de l'Ouest — DDNZ",
      desc: "Besoin d'un transitaire en Chine fiable ? DDNZ Global propose des services de groupage maritime, inspection de conteneur и dédouanement fret maritime.",
      keywords: "transitaire chine, groupage maritime afrique de l'ouest, inspection conteneur, dedouanement fret maritime"
    },
    es: {
      title: 'Flete de China a África Occidental | DDNZ Global',
      desc: 'Planificación marítima y aérea de China a Nigeria, Ghana y África Occidental con consolidación y revisión de documentos antes del embarque.',
      keywords: 'flete áfrica occidental, envío nigeria, carga ghana, transporte desde china'
    },
    ar: {
      title: 'الشحن من الصين إلى غرب أفريقيا | DDNZ Global',
      desc: 'تخطيط الشحن البحري والجوي من الصين إلى نيجيريا وغانا وغرب أفريقيا مع التجميع ومراجعة المستندات قبل الشحن.',
      keywords: 'الشحن إلى غرب أفريقيا، الشحن إلى نيجيريا، شحن غانا، النقل من الصين'
    }
  },
  // 10. Latin America ("shipping-from-china-to-latin-america")
  'shipping-from-china-to-latin-america': {
    en: {
      title: 'Latin America Freight Specialist | Compliant Logistics Solutions | DDNZ',
      desc: 'Your trusted gateway to Latin American shipping (Mexico, Brazil, Argentina). 100% guaranteed DDP, free consolidation and strict pre-audits.',
      keywords: 'latin america freight, mexico shipping DDP, brazil customs CNPJ, argentina escrow logistics'
    },
    'zh-cn': {
      title: '中国到拉美(墨西哥/巴西/阿根廷)海运整柜拼箱双清DDP | 拉美庄家 | 华正邦泰 DDNZ Global',
      desc: '专注中国至拉丁美洲（墨西哥、巴西、阿根廷）货运专线。提供自营拼箱、NOM/CNPJ核验、外汇保障，拒绝对港二次加价。',
      keywords: '拉美专线货代, 墨西哥海运DDP, 巴西包税DDP, 阿根廷外汇托收, 拉美老庄'
    },
    ru: {
      title: 'Доставка из Китая в Латинскую Америку (Мексика, Бразилия, Аргентина) | DDNZ',
      desc: 'Логистика под ключ в страны Латинской Америки. Помощь с NOM в Мексике, CNPJ в Бразилии, а также финансовое сопровождение для Аргентины.',
      keywords: 'доставка в латинскую америку, карго мексика, доставка бразилия, таможня латам'
    },
    fr: {
      title: "Fret de Chine vers l'Amérique Latine (Mexique, Brésil) | DDNZ",
      desc: "Solutions logistiques complètes et conformes vers le Mexique, le Brésil et l'Argentine. Dédouanement certifié et audits d'usines.",
      keywords: 'fret amerique latine, douane mexique, CNPJ bresil, logistique argentine'
    },
    es: {
      title: 'Flete de China a Latinoamérica | DDNZ Global',
      desc: 'Planificación marítima y aérea de China a México, Brasil, Argentina, Perú y Chile con consolidación y revisión documental previa al embarque.',
      keywords: 'flete latinoamérica, envío méxico, carga brasil, logística argentina, transporte desde china'
    },
    ar: {
      title: 'الشحن من الصين إلى أمريكا اللاتينية | DDNZ Global',
      desc: 'تخطيط الشحن البحري والجوي من الصين إلى المكسيك والبرازيل والأرجنتين وبيرو وتشيلي مع التجميع ومراجعة المستندات.',
      keywords: 'الشحن إلى أمريكا اللاتينية، الشحن إلى المكسيك، شحن البرازيل، النقل من الصين'
    }
  },
  // 11. Quote ("get-a-quote")
  'get-a-quote': {
    en: {
      title: 'Request China Sourcing, Inspection or Freight Support | DDNZ',
      desc: 'Send your product, supplier, destination or cargo details for a scoped review of sourcing, inspection, consolidation or international freight from China.',
      keywords: 'China sourcing request, supplier inspection quote, cargo consolidation China, freight quote China'
    },
    'zh-cn': {
      title: '提交中国采购、验货、集货或货运需求 | DDNZ Global',
      desc: '提交产品、供应商、目的地或货物资料，获取中国采购、供应商核验、质量检查、集货出口或国际货运的范围评估。',
      keywords: '中国采购询盘, 中国验货报价, 集货出口, 中国国际货运报价'
    },
    ru: {
      title: 'Запрос на закупку, инспекцию или доставку из Китая | DDNZ',
      desc: 'Отправьте данные о товаре, поставщике, направлении или грузе для оценки закупки, инспекции, консолидации или международной перевозки из Китая.',
      keywords: 'запрос на закупку Китай, инспекция товара, консолидация груза, расчет доставки из Китая'
    },
    fr: {
      title: 'Demande sourcing, inspection ou fret depuis la Chine | DDNZ',
      desc: 'Transmettez le produit, le fournisseur, la destination ou le fret pour cadrer le sourcing, l’inspection, la consolidation ou le transport international.',
      keywords: 'demande sourcing Chine, devis inspection Chine, consolidation marchandises, devis fret Chine'
    },
    es: {
      title: 'Solicite una cotización de compras y transporte desde China | DDNZ',
      desc: 'Envíe los datos del producto, proveedor, destino o carga para recibir una revisión de compras, inspección, consolidación o transporte desde China.',
      keywords: 'cotización compras China, solicitud inspección China, cotización flete China, consolidación de carga'
    },
    ar: {
      title: 'اطلب عرض توريد أو شحن من الصين | DDNZ Global',
      desc: 'أرسل بيانات المنتج أو المورد أو الوجهة أو الشحنة لمراجعة التوريد أو الفحص أو التجميع أو الشحن من الصين.',
      keywords: 'عرض توريد من الصين, طلب فحص الصين, عرض شحن الصين, تجميع الشحنات'
    },
    pt: {
      title: portugueseInquiryMetadata.title,
      desc: portugueseInquiryMetadata.description,
      keywords: 'cotação de produtos da China, busca de fornecedores, inspeção na China, cotação de frete da China'
    },
    tr: {
      title: 'Çin tedarik, denetim veya navlun desteği talep edin | DDNZ',
      desc: 'Tedarik, denetim, konsolidasyon veya Çin’den uluslararası taşımayı kapsamlandırmak için ürün, tedarikçi, varış ya da yük bilgilerini gönderin.',
      keywords: 'Çin tedarik talebi, ürün denetimi teklifi, Çin konsolidasyon, Çin navlun teklifi'
    },
  },
  'sourcing/commercial-kitchen-equipment-from-china': {
    en: {
      title: kitchenLaunch.meta.title,
      desc: kitchenLaunch.meta.description,
      keywords: 'commercial kitchen equipment from China, restaurant equipment sourcing China, commercial refrigerator supplier China, kitchen equipment inspection',
      image: '/commercial-kitchen-media/kitchen-hero.webp'
    }
  },
  'sourcing/restaurant-kitchen-packages-from-china': {
    en: {
      title: 'Restaurant Kitchen Packages from China | Layout + Equipment | DDNZ',
      desc: 'Plan a quick-service, cafe or casual-dining kitchen with DDNZ layout design, coordinated China equipment sourcing, QC and export handoff.',
      keywords: 'restaurant kitchen package China, commercial kitchen layout, restaurant equipment package, cafe equipment sourcing China',
      image: '/images/product-showcase/kitchen/kitchen-operating-sanitized.webp'
    }
  },
  'sourcing/audio-speakers-from-china': {
    en: {
      title: englishAudioMeta.title,
      desc: englishAudioMeta.description,
      keywords: 'speaker sourcing China, portable speaker supplier China, party speaker wholesale China, audio equipment inspection, private label speakers China',
      image: '/images/product-showcase/audio/vintage-range-hero-v1.webp'
    }
  },
  'sourcing/mobile-accessories-from-china': {
    en: {
      title: 'Mobile Accessories Sourcing from China | DDNZ',
      desc: 'Source chargers, cables, power banks, earbuds, cases and mobile accessories from China with SKU comparison, sample checks, packaging control and consolidation.',
      keywords: 'mobile accessories sourcing China, phone accessories wholesale China, charger cable supplier China, power bank sourcing, private label phone accessories',
      image: '/images/product-showcase/mobile/family-phone-cases-v1.webp'
    }
  },
  'sourcing/outdoor-products-from-china': {
    en: {
      title: 'Outdoor Products Sourcing from China | DDNZ',
      desc: 'Source grills, coolers, portable refrigerators and outdoor kitchens from China with supplier checks, inspection and export coordination.',
      keywords: 'outdoor products sourcing China, BBQ grill supplier China, insulated cooler manufacturer China, portable refrigerator sourcing, outdoor kitchen China',
      image: '/images/product-showcase/outdoor/range-atlas-hero-v1.webp'
    }
  },
  'products': {
    en: {
      title: entryKeywords.en.productsMetaTitle,
      desc: 'Explore commercial kitchen, refrigeration, food processing machinery and equipment packages, audio, mobile accessories and outdoor product sourcing.',
      keywords: 'China product sourcing, commercial kitchen sourcing, speaker sourcing China, mobile accessories sourcing, outdoor products sourcing',
      image: '/images/product-showcase/index/audio-speakers-category.webp'
    }
  },
  'sourcing-services': {
    en: {
      title: entryKeywords.en.servicesMetaTitle,
      desc: entryKeywords.en.servicesDescription,
      keywords: 'China sourcing services, sourcing agent China, mixed SKU sourcing, supplier verification, production follow up China',
      image: '/images/product-showcase/kitchen/kitchen-factory-inspection-sanitized.webp'
    }
  },
  'refrigeration-equipment': {
    en: {
      title: 'Commercial Refrigeration Equipment Sourcing | DDNZ',
      desc: 'Source commercial refrigerators, prep counters, display cabinets and ice makers from China with climate, model, performance and pack-out controls.',
      keywords: 'commercial refrigeration equipment China, refrigerator sourcing China, ice maker supplier China, refrigeration quality control',
      image: '/images/product-showcase/refrigeration/upright-dg860l4-sanitized.webp'
    }
  },
  'sourcing-services/supplier-search': {
    en: { title: englishSupplierSearch.metaTitle, desc: englishSupplierSearch.description, keywords: 'China supplier search, sourcing agent China, supplier comparison, supplier shortlist', image: '/images/operations/pexels-warehouse-workers-aisle-ddnz-vest-v1.webp' },
    'zh-cn': { title: '中国供应商搜索与比价 | DDNZ Global', desc: '根据统一采购需求搜索中国供应商、规范报价口径，并记录证据缺口与后续核验建议。', keywords: '中国供应商搜索, 中国采购代理, 供应商比价, 工厂筛选', image: '/images/operations/pexels-warehouse-workers-aisle-ddnz-vest-v1.webp' },
    ru: { title: 'Поиск и сравнение поставщиков в Китае | DDNZ', desc: 'Сформируйте сопоставимый шорт-лист поставщиков из Китая по единому закупочному заданию.', keywords: 'поиск поставщиков Китай, агент по закупкам, сравнение поставщиков', image: '/images/operations/pexels-warehouse-workers-aisle-ddnz-vest-v1.webp' },
    fr: { title: 'Recherche et comparaison fournisseurs en Chine | DDNZ', desc: 'Créez une présélection comparable de fournisseurs chinois à partir d’un brief d’achat commun.', keywords: 'recherche fournisseur Chine, agent sourcing Chine, comparaison fournisseurs', image: '/images/operations/pexels-warehouse-workers-aisle-ddnz-vest-v1.webp' },
    es: { title: 'Búsqueda y comparación de proveedores en China | DDNZ', desc: 'Cree una lista comparable de proveedores chinos a partir de un único brief de compra.', keywords: 'buscar proveedores China, agente compras China, comparar proveedores', image: '/images/operations/pexels-warehouse-workers-aisle-ddnz-vest-v1.webp' },
    ar: { title: 'البحث عن الموردين ومقارنتهم في الصين | DDNZ', desc: 'أنشئ قائمة قابلة للمقارنة من الموردين في الصين انطلاقاً من موجز شراء واحد.', keywords: 'البحث عن موردين الصين, وكيل توريد الصين, مقارنة الموردين', image: '/images/operations/pexels-warehouse-workers-aisle-ddnz-vest-v1.webp' },
    pt: { title: 'Busca e comparação de fornecedores na China | DDNZ', desc: 'Crie uma lista comparável de fornecedores chineses a partir de um único briefing de compra.', keywords: 'buscar fornecedores China, agente de sourcing China, comparar fornecedores', image: '/images/operations/pexels-warehouse-workers-aisle-ddnz-vest-v1.webp' },
    tr: { title: 'Çin’de tedarikçi arama ve karşılaştırma | DDNZ', desc: 'Tek bir satın alma özetiyle karşılaştırılabilir bir Çin tedarikçi kısa listesi oluşturun.', keywords: 'Çin tedarikçi arama, Çin satın alma acentesi, tedarikçi karşılaştırma', image: '/images/operations/pexels-warehouse-workers-aisle-ddnz-vest-v1.webp' },
  },
  'sourcing-services/inspection-quality-control': {
    en: { title: 'China Inspection & Quality Control | DDNZ Global', desc: 'Coordinate China product inspection against an agreed model, checklist and quantity, with traceable photo, function, label and packing evidence.', keywords: 'product inspection China, quality control China, pre shipment inspection, supplier QC', image: '/images/operations/warehouse-quality-inspection-candid-v1.webp' },
    'zh-cn': { title: '中国验货与质量控制 | DDNZ Global', desc: '依据约定型号、数量和验货清单协调中国现场检查，提供可追溯的照片、功能、标签与包装证据。', keywords: '中国验货, 中国质量控制, 出货前验货, 供应商质检', image: '/images/operations/warehouse-quality-inspection-candid-v1.webp' },
    ru: { title: 'Инспекция и контроль качества в Китае | DDNZ', desc: 'Организуйте инспекцию товара в Китае по согласованной модели, количеству и чек-листу.', keywords: 'инспекция товара Китай, контроль качества, предотгрузочная инспекция', image: '/images/operations/warehouse-quality-inspection-candid-v1.webp' },
    fr: { title: 'Inspection et contrôle qualité en Chine | DDNZ', desc: 'Coordonnez l’inspection en Chine selon le modèle, la quantité et la checklist convenus.', keywords: 'inspection produit Chine, contrôle qualité Chine, inspection avant expédition', image: '/images/operations/warehouse-quality-inspection-candid-v1.webp' },
    es: { title: 'Inspección y control de calidad en China | DDNZ', desc: 'Inspección de calidad en China durante la producción o antes del embarque. Acuerde el muestreo, las pruebas y el informe con fotos por lote.', keywords: 'inspección producto China, control calidad China, inspección preembarque', image: '/images/operations/warehouse-quality-inspection-candid-v1.webp' },
    ar: { title: 'الفحص ومراقبة الجودة في الصين | DDNZ', desc: 'نسق فحص المنتجات في الصين وفق النموذج والكمية وقائمة الفحص المتفق عليها.', keywords: 'فحص المنتجات الصين, مراقبة الجودة الصين, فحص ما قبل الشحن', image: '/images/operations/warehouse-quality-inspection-candid-v1.webp' },
    pt: { title: 'Inspeção e controle de qualidade na China | DDNZ', desc: 'Coordene a inspeção na China conforme o modelo, a quantidade e a lista de verificação acordados.', keywords: 'inspeção de produto China, controle de qualidade China, inspeção pré-embarque', image: '/images/operations/warehouse-quality-inspection-candid-v1.webp' },
    tr: { title: 'Çin’de denetim ve kalite kontrol | DDNZ', desc: 'Ürün denetimini kararlaştırılan model, adet ve kontrol listesine göre Çin’de koordine edin.', keywords: 'Çin ürün denetimi, Çin kalite kontrol, sevkiyat öncesi denetim', image: '/images/operations/warehouse-quality-inspection-candid-v1.webp' },
  },
  'sourcing-services/consolidation-export': {
    en: { title: 'China Order Consolidation & Export | DDNZ Global', desc: 'Coordinate supplier readiness, receiving, carton and document reconciliation, consolidation and a controlled international freight handoff from China.', keywords: 'order consolidation China, cargo consolidation China, export coordination China, multi supplier shipping', image: '/images/operations/container-loading-forklift-wide-v1.webp' },
    'zh-cn': { title: '中国集货与出口交付 | DDNZ Global', desc: '协调供应商完工、收货、箱数与单证核对、多供应商集货及可控的国际货运交接。', keywords: '中国集货, 多供应商集运, 出口交付, 广州集货仓', image: '/images/operations/container-loading-forklift-wide-v1.webp' },
    ru: { title: 'Консолидация заказов и экспорт из Китая | DDNZ', desc: 'Координация готовности поставщиков, приемки, сверки коробок и документов и экспортной передачи.', keywords: 'консолидация заказов Китай, сборные грузы, экспорт из Китая', image: '/images/operations/container-loading-forklift-wide-v1.webp' },
    fr: { title: 'Consolidation de commandes et export Chine | DDNZ', desc: 'Coordonnez disponibilité fournisseurs, réception, rapprochement cartons et documents et transmission export.', keywords: 'consolidation commandes Chine, groupage Chine, coordination export', image: '/images/operations/container-loading-forklift-wide-v1.webp' },
    es: { title: 'Consolidación de pedidos y exportación desde China | DDNZ', desc: 'Coordine preparación de proveedores, recepción, conciliación de cajas y documentos y entrega de exportación.', keywords: 'consolidación pedidos China, carga consolidada China, coordinación exportación', image: '/images/operations/container-loading-forklift-wide-v1.webp' },
    ar: { title: 'تجميع الطلبات والتصدير من الصين | DDNZ', desc: 'نسق جاهزية الموردين والاستلام ومطابقة الطرود والمستندات وتسليم التصدير من الصين.', keywords: 'تجميع الطلبات الصين, تجميع الشحنات, تنسيق التصدير', image: '/images/operations/container-loading-forklift-wide-v1.webp' },
    pt: { title: 'Consolidação de pedidos e exportação da China | DDNZ', desc: 'Coordene prontidão dos fornecedores, recebimento, conferência de caixas e documentos e entrega para exportação.', keywords: 'consolidação de pedidos China, carga consolidada China, coordenação de exportação', image: '/images/operations/container-loading-forklift-wide-v1.webp' },
    tr: { title: 'Çin sipariş konsolidasyonu ve ihracat | DDNZ', desc: 'Tedarikçi hazırlığını, teslim almayı, koli ve belge mutabakatını ve ihracat teslimini koordine edin.', keywords: 'Çin sipariş konsolidasyonu, Çin yük konsolidasyonu, ihracat koordinasyonu', image: '/images/operations/container-loading-forklift-wide-v1.webp' },
  }
};

const restaurantScenarioSeo = [
  ['takeaway-qsr', 'Takeaway and QSR Kitchen Package', '/images/restaurant-kitchen-packages/qsr-isometric-concept-v1.webp'],
  ['cafe-light-meals', 'Cafe and Light Meals Kitchen Package', '/images/restaurant-kitchen-packages/cafe-isometric-concept-v1.webp'],
  ['casual-dining', 'Casual Dining Kitchen Package', '/images/restaurant-kitchen-packages/casual-isometric-concept-v1.webp'],
  ['bakery-pastry', 'Bakery and Pastry Kitchen Package', '/images/product-showcase/kitchen/kitchen-configuration-sanitized.webp'],
  ['pizza-shop', 'Pizza Shop Kitchen Package', '/images/product-showcase/kitchen/kitchen-configuration-sanitized.webp'],
  ['cloud-kitchen', 'Cloud Kitchen Package', '/images/product-showcase/kitchen/kitchen-configuration-sanitized.webp'],
] as const;
for (const [slug, name, image] of restaurantScenarioSeo) {
  seoDataMatrix[`sourcing/restaurant-kitchen-packages-from-china/${slug}`] = {
    en: {
      title: `${name} from China | DDNZ`,
      desc: `${name} planning brief with workflow, equipment groups, utility checkpoints and coordinated China sourcing handoff.`,
      keywords: `${name.toLowerCase()}, restaurant kitchen layout, commercial kitchen equipment China`,
      image,
    },
  };
}

seoDataMatrix[cafePath.slice(1,-1)].en={title:cafeMeta.en.title,desc:cafeMeta.en.description,keywords:'cafe equipment packages China, coffee bar layout, espresso workstation, undercounter refrigeration',image:'/images/cafe-planning/3d-concept.webp'};
seoDataMatrix[smallKitchenPath.slice(1,-1)].en={title:smallKitchenMeta.en.title,desc:smallKitchenMeta.en.description,keywords:'small restaurant kitchen layout, bistro kitchen equipment, restaurant equipment package China',image:'/images/small-kitchen/rendering.webp'};
seoDataMatrix[ddpPath]={'zh-cn':{...doorDeliveryMetadata('zh'),keywords:'中国出口,DDP,含税清关到门,进口清关,派送'},en:{...doorDeliveryMetadata('en'),keywords:'DDP shipping China, duty paid door delivery, DAP'}};
for(const locale of ['es','fr','ru','ar','pt','tr'] as const)seoDataMatrix[ddpPath][locale]={...doorDeliveryMetadata(locale),keywords:''};
seoDataMatrix['services/lcl-shipping-from-china'] = {};
for (const locale of ['ru','fr','ar','pt','tr'] as const) {
  seoDataMatrix['services/lcl-shipping-from-china'][locale] = internationalLclMetadata(locale);
  seoDataMatrix['services/sea-freight'][locale] = internationalSeaMetadata(locale);
  seoDataMatrix['services/dangerous-goods-shipping-from-china'][locale] = internationalDgMetadata(locale);
}
for (const locale of ['zh', 'en', 'es'] as const) {
  seoDataMatrix['services/lcl-shipping-from-china'][locale === 'zh' ? 'zh-cn' : locale] = lclMetadata(locale);
  seoDataMatrix['services/sea-freight'][locale === 'zh' ? 'zh-cn' : locale] = seaFreightMetadata(locale);
}
for (const region of Object.keys(regions) as RegionId[]) {
  seoDataMatrix[`shipping-from-china-to-${region}`] ??= {};
  for (const locale of ['zh', 'en', 'es', 'ru', 'fr', 'ar', 'pt', 'tr'] as const) {
    seoDataMatrix[`shipping-from-china-to-${region}`][locale === 'zh' ? 'zh-cn' : locale] = regionPageMetadata(region, locale);
  }
}
for (const locale of ['zh', 'en', 'es', 'ru', 'fr', 'ar', 'pt', 'tr'] as const) {
  seoDataMatrix['shipping-from-china-to-central-asia'][locale === 'zh' ? 'zh-cn' : locale] = centralAsiaMetadata(locale);
}

const countryNames: Record<string, Record<string, string>> = {
 india: {en:'India', 'zh-cn':'印度', es:'India', fr:'Inde', pt:'Índia', tr:'Hindistan', ru:'Индию', ar:'الهند'},
 bangladesh: {en:'Bangladesh', 'zh-cn':'孟加拉国', es:'Bangladés', fr:'Bangladesh', pt:'Bangladesh', tr:'Bangladeş', ru:'Бангладеш', ar:'بنغلاديش'},
 pakistan: {en:'Pakistan', 'zh-cn':'巴基斯坦', es:'Pakistán', fr:'Pakistan', pt:'Paquistão', tr:'Pakistan', ru:'Пакистан', ar:'باكستان'},
  'saudi-arabia': { en: 'Saudi Arabia', 'zh-cn': '沙特阿拉伯', ru: 'Саудовскую Аравию', fr: "l’Arabie saoudite", es: 'Arabia Saudita', ar: 'السعودية' },
  uae: { en: 'the UAE', 'zh-cn': '阿联酋', ru: 'ОАЭ', fr: 'les Émirats arabes unis', es: 'Emiratos Árabes Unidos', ar: 'الإمارات' },
  kuwait: { en: 'Kuwait', 'zh-cn': '科威特', ru: 'Кувейт', fr: 'le Koweït', es: 'Kuwait', ar: 'الكويت' },
  qatar: { en: 'Qatar', 'zh-cn': '卡塔尔', ru: 'Катар', fr: 'le Qatar', es: 'Catar', ar: 'قطر' },
  oman: { en: 'Oman', 'zh-cn': '阿曼', ru: 'Оман', fr: 'Oman', es: 'Omán', ar: 'عُمان' },
  bahrain: { en: 'Bahrain', 'zh-cn': '巴林', ru: 'Бахрейн', fr: 'Bahreïn', es: 'Baréin', ar: 'البحرين' },
  kazakhstan: { en: 'Kazakhstan', 'zh-cn': '哈萨克斯坦', ru: 'Казахстан', fr: 'le Kazakhstan', es: 'Kazajistán', ar: 'كازاخستان' },
  uzbekistan: { en: 'Uzbekistan', 'zh-cn': '乌兹别克斯坦', ru: 'Узбекистан', fr: "l’Ouzbékistan", es: 'Uzbekistán', ar: 'أوزبكستان' },
  kyrgyzstan: { en: 'Kyrgyzstan', 'zh-cn': '吉尔吉斯斯坦', ru: 'Кыргызстан', fr: 'le Kirghizistan', es: 'Kirguistán', ar: 'قيرغيزستان' },
  tajikistan: { en: 'Tajikistan', 'zh-cn': '塔吉克斯坦', ru: 'Таджикистан', fr: 'le Tadjikistan', es: 'Tayikistán', ar: 'طاجيكستان' },
  turkmenistan: { en: 'Turkmenistan', 'zh-cn': '土库曼斯坦', ru: 'Туркменистан', fr: 'le Turkménistan', es: 'Turkmenistán', ar: 'تركمانستان' },
  russia: { en: 'Russia', 'zh-cn': '俄罗斯', ru: 'Россию', fr: 'la Russie', es: 'Rusia', ar: 'روسيا' },
  nigeria: { en: 'Nigeria', 'zh-cn': '尼日利亚', ru: 'Нигерию', fr: 'le Nigeria', es: 'Nigeria', ar: 'نيجيريا' },
  ghana: { en: 'Ghana', 'zh-cn': '加纳', ru: 'Гану', fr: 'le Ghana', es: 'Ghana', ar: 'غانا' },
  mexico: { en: 'Mexico', 'zh-cn': '墨西哥', ru: 'Мексику', fr: 'le Mexique', es: 'México', ar: 'المكسيك' },
  brazil: { en: 'Brazil', 'zh-cn': '巴西', ru: 'Бразилию', fr: 'le Brésil', es: 'Brasil', ar: 'البرازيل' },
  argentina: { en: 'Argentina', 'zh-cn': '阿根廷', ru: 'Аргентину', fr: "l’Argentine", es: 'Argentina', ar: 'الأرجنتين' },
  peru: { en: 'Peru', 'zh-cn': '秘鲁', ru: 'Перу', fr: 'le Pérou', es: 'Perú', ar: 'بيرو' },
  chile: { en: 'Chile', 'zh-cn': '智利', ru: 'Чили', fr: 'le Chili', es: 'Chile', ar: 'تشيلي' },
};

for(const country of newMarkets){const m=marketInfo(country);countryNames[country]=Object.fromEntries(['en','zh-cn','es','ar','fr','ru','pt','tr'].map(l=>[l,new Intl.DisplayNames([l==='zh-cn'?'zh-CN':l],{type:'region'}).of(m.iso)!]));seoDataMatrix[`shipping-from-china-to-${country}`]=Object.fromEntries(['en','zh-cn','es','ar','fr','ru','pt','tr'].map(l=>{const x=newMarketMetadata(country,(l==='zh-cn'?'zh':l) as NewMarketLocale);return [l,{title:x.title+' | DDNZ',desc:x.description,keywords:''}];}));}
seoDataMatrix['shipping-from-china-to-central-africa']=Object.fromEntries(['en','zh-cn','es','ar','fr','ru','pt','tr'].map(l=>{const m=regionPageMetadata('central-africa',(l==='zh-cn'?'zh':l) as Exclude<NewMarketLocale, 'th'>);return [l,{title:m.title,desc:m.desc,keywords:''}];}));
const countryRouteSlugs = Object.keys(countryNames);
const candidateRateRows = customerFreightPeriodActive()
 ? validateCustomerFreight(JSON.parse(fs.readFileSync(path.join('public',customerFreightEndpoint),'utf8'))).rows
 : [];
const candidateStaticLanguages = candidateLocales.map(locale => locale==='zh'?'zh-cn':locale);
for(const country of candidateSlugs){seoDataMatrix[`shipping-from-china-to-${country}`]=Object.fromEntries(candidateLocalesFor(country).map(locale=>{const p=candidateInfo(country,locale);return [locale==='zh'?'zh-cn':locale,{title:p.title,desc:p.description,keywords:''}];}));}

function buildCountrySeo(countrySlug: string, lang: string): SEOItem {
  const buyer=southConeChineseBuyer(countrySlug,lang==='zh-cn'?'zh':lang);
  if (buyer) return {title:buyer.title+' | DDNZ Global',desc:buyer.description,keywords:''};
 if (['ghana','india','bangladesh','pakistan'].includes(countrySlug)) {const m=usedGoodsMetadata(countrySlug as UsedGoodsCountry,(lang==='zh-cn'?'zh':lang) as Parameters<typeof usedGoodsMetadata>[1]);return {title:m.title,desc:m.description,keywords:''};}
  if (countrySlug === 'nigeria' || countrySlug === 'peru') return marketMetadata(countrySlug,(lang==='zh-cn'?'zh':lang) as Parameters<typeof marketMetadata>[1]);
  if ((countrySlug === 'qatar' || countrySlug === 'oman')) return { title: gulfStories[countrySlug][lang === 'zh-cn' ? 'zh' : lang].title, desc: gulfStories[countrySlug][lang === 'zh-cn' ? 'zh' : lang].desc, keywords: '' };
  if (countrySlug === 'brazil' && ['en','zh-cn'].includes(lang)) {const m=brazilCountryMetadata(lang==='zh-cn'?'zh':'en');return {title:m.title,desc:m.description,keywords:''};}
  if (countrySlug === 'brazil' && lang === 'pt') return brazilPortugueseMeta;
  if (lang === 'pt' || lang === 'tr') return internationalCountryMeta(countrySlug,lang);
  if (countrySlug === 'uae' && ['en','zh-cn','es'].includes(lang)) return uaeMetadata(lang === 'zh-cn' ? 'zh' : lang as 'en' | 'es');
  if (countrySlug === 'nigeria' && ['en','zh-cn','es'].includes(lang)) return nigeriaMetadata(lang === 'zh-cn' ? 'zh' : lang as 'en' | 'es');
  if (countrySlug === 'mexico' && ['en','zh-cn','es'].includes(lang)) return mexicoMetadata(lang === 'zh-cn' ? 'zh' : lang as 'en' | 'es');
  if (countrySlug === 'ghana' && ['en','zh-cn','es'].includes(lang)) return ghanaMetadata(lang === 'zh-cn' ? 'zh' : lang as 'en' | 'es');
  const country = countryNames[countrySlug]?.[lang] || countryNames[countrySlug]?.en || countrySlug;
  const templates: Record<string, SEOItem> = {
    en: {
      title: `Shipping from China to ${country} | DDNZ Global`,
      desc: `Plan sea, air and multimodal freight from China to ${country}, with consolidation, export documentation and destination coordination.`,
      keywords: `shipping from China to ${country}, freight forwarder ${country}, China export logistics, sea freight, air freight`,
    },
    'zh-cn': {
      title: `中国至${country}国际货运 | 华正邦泰`,
      desc: `提供中国至${country}的海运、空运及多式联运方案，并协调集货、出口文件与目的地交接。`,
      keywords: `中国至${country}货运, ${country}海运, ${country}空运, 国际货运代理, 华正邦泰`,
    },
    ru: {
      title: `Доставка из Китая в ${country} | DDNZ Global`,
      desc: `Морские, авиационные и мультимодальные перевозки из Китая в ${country}: консолидация, экспортные документы и координация доставки.`,
      keywords: `доставка из Китая в ${country}, грузоперевозки, морской фрахт, авиаперевозки, Heaven Born`,
    },
    fr: {
      title: `Expédition de Chine vers ${country} | DDNZ Global`,
      desc: `Fret maritime, aérien et multimodal de Chine vers ${country}, avec consolidation, documents export et coordination à destination.`,
      keywords: `expédition Chine ${country}, transitaire Chine, fret maritime, fret aérien, Heaven Born`,
    },
    es: {
      title: `Envíos de China a ${country} | DDNZ Global`,
      desc: `Transporte marítimo, aéreo y multimodal de China a ${country}, con consolidación, documentos de exportación y coordinación en destino.`,
      keywords: `envíos de China a ${country}, transitario China, flete marítimo, carga aérea, Heaven Born`,
    },
    ar: {
      title: `الشحن من الصين إلى ${country} | DDNZ Global`,
      desc: `حلول الشحن البحري والجوي ومتعدد الوسائط من الصين إلى ${country}، مع التجميع ووثائق التصدير والتنسيق في الوجهة.`,
      keywords: `الشحن من الصين إلى ${country}, وكيل شحن الصين, شحن بحري, شحن جوي, Heaven Born`,
    },
  };

  return templates[lang] || templates.en;
}

seoDataMatrix.about = Object.fromEntries(aboutLanguages.map(locale => [locale === 'zh' ? 'zh-cn' : locale, aboutMeta(locale)]));
for (const market of Object.keys(latinDoorMarkets) as LatinDoorMarket[]) {
  seoDataMatrix['shipping-from-china-to-'+market]=Object.fromEntries(candidateLocales.map(locale=>{
    const page=latinDoorInfo(market,locale);
    return [locale==='zh'?'zh-cn':locale,{title:page.title,desc:page.description,keywords:''}];
  }));
}
const distDir = path.resolve(process.cwd(), 'dist');
for (const [locale, copy] of Object.entries(positioning)) {
  const lang = locale === 'zh' ? 'zh-cn' : locale;
  Object.assign(seoDataMatrix[''][lang], { title: copy.homeTitle, desc: copy.homeDescription, keywords: copy.homeTitle+', OEM, ODM' });
  Object.assign(seoDataMatrix.insights[lang], { title: copy.insightsTitle, desc: copy.insightsDescription });
}
const sourceHtmlPath = path.join(distDir, 'index.html');

// Helper to replace or inject tags securely in the HTML string
const thaiRelease = process.env.VITE_DDNZ_THAI_RELEASE === '1';
const vietnameseRelease = isVietnameseReleaseEnabled();
const thaiSourceLanguages = new Map<string, readonly string[]>();

function vietnameseAlternate(relPath: string) {
  const route = vietnameseRelease ? vietnameseRouteFor('/' + relPath) : undefined;
  return route ? {hrefLang:'vi', href:canonicalSiteUrl(route)} : undefined;
}

function thaiAlternate(relPath: string) {
  const thaiPath = thaiRelease ? thaiPreviewDestination('/' + relPath) : undefined;
  return thaiPath ? { hrefLang: 'th', href: canonicalSiteUrl(thaiPath) } : undefined;
}

function injectSeoMeta(
  htmlContent: string,
  lang: string,
  relPath: string,
  seo: SEOItem,
  articleHreflang?: ArticleHreflangSet,
): string {
  const freightInfo=['th','vi','ja','ko'].includes(lang) ? undefined : freightPageInfo('/'+relPath,lang);
  if(freightInfo) seo={...seo,title:freightInfo.title,desc:freightInfo.description};
  let output = htmlContent;

  if (relPath === 'services/lcl-shipping-from-china') {
    // The viewport must be known before the browser selects a candidate.
    // Without responsive preload support, let <picture> choose the file.
    const link = `<link rel="preload" as="image" type="image/webp" imagesrcset="${lclCover.srcSet}" imagesizes="${lclCover.sizes}" fetchpriority="high">`;
    output = output.replace(/<meta name="viewport"[^>]*>/i, tag => tag + '\n  ' + link);
  }

  // 1. Update <html lang="..."> attribute
  const htmlLangMap: Record<string, string> = {
    'en': 'en',
    'th': 'th',
    'vi': 'vi',
    'ja': 'ja',
    'ko': 'ko',
    'zh-cn': 'zh-CN',
    'ru': 'ru',
    'fr': 'fr',
    'es': 'es',
    'ar': 'ar',
    'pt': 'pt',
    'tr': 'tr',
    'id': 'id',
    'pl': 'pl'
  };
  const targetLang = lang === 'pt' && relPath === 'shipping-from-china-to-brazil' ? 'pt-BR' : htmlLangMap[lang] || 'en';
  output = output.replace(/<html lang="[^"]*"/i, `<html lang="${targetLang}"`);
  output = output.replace(/<html([^>]*)\sdir="[^"]*"/i, '<html$1');
  if (lang === 'ar') {
    output = output.replace(/<html([^>]*)>/i, '<html$1 dir="rtl">');
  }

  // 2. Replace or Inject <title> tag
  const titleRegex = /<title>([\s\S]*?)<\/title>/gi;
  if (titleRegex.test(output)) {
    output = output.replace(titleRegex, `<title>${seo.title}</title>`);
  } else {
    output = output.replace(/<\/head>/i, `  <title>${seo.title}</title>\n</head>`);
  }

  // Helper to replace or append specific meta tags in head
  const setMetaTag = (htmlStr: string, name: string, content: string): string => {
    const escapedContent = content.replace(/"/g, '&quot;');
    const metaRegex = new RegExp(`<meta\\s+name="${name}"\\s+content="[^"]*"\\s*\\/?>`, 'i');
    if (metaRegex.test(htmlStr)) {
      return htmlStr.replace(metaRegex, `<meta name="${name}" content="${escapedContent}" />`);
    } else {
      return htmlStr.replace(/<\/head>/i, `  <meta name="${name}" content="${escapedContent}" />\n</head>`);
    }
  };

  // Helper to replace or append specific open graph/twitter tags
  const setOgMetaTag = (htmlStr: string, property: string, content: string): string => {
    const escapedContent = content.replace(/"/g, '&quot;');
    const propertyAttr = property.startsWith('og:') || property.startsWith('article:') ? 'property' : 'name';
    const ogRegex = new RegExp(`<meta\\s+${propertyAttr}="${property}"\\s+content="[^"]*"\\s*\\/?>`, 'i');
    if (ogRegex.test(htmlStr)) {
      return htmlStr.replace(ogRegex, `<meta ${propertyAttr}="${property}" content="${escapedContent}" />`);
    } else {
      return htmlStr.replace(/<\/head>/i, `  <meta ${propertyAttr}="${property}" content="${escapedContent}" />\n</head>`);
    }
  };

  // Keep descriptions concise without cutting a word in half. Search engines
  // can rewrite snippets, but a complete 150-ish character summary is a useful
  // default for both classic results and answer engines.
  const optimizeDesc = (descStr: string, langCode: string) => {
    const cleanDesc = descStr.trim();
    const maxLength = langCode === 'zh' || langCode === 'zh-cn' ? 78 : 155;
    if (langCode === 'th' || cleanDesc.length <= maxLength) return cleanDesc;
    const candidate = cleanDesc.slice(0, maxLength - 1);
    const lastSpace = candidate.lastIndexOf(' ');
    const completeText = lastSpace > maxLength * 0.72 ? candidate.slice(0, lastSpace) : candidate;
    return `${completeText.trim()}…`;
  };

  const optimizedDesc = lang === 'en' && relPath.replace(/\/+$/, '') === "blog/top-10-fast-food-equipment-suppliers-china"
    ? "Compare 10 suppliers in China for a fried chicken or burger shop. See who to ask about breading, frying, holding and prep, with a sample quote request."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/fried-chicken-shop-equipment-cost-china"
    ? "Plan a fried chicken shop in Riyadh. See China equipment prices, compare open and pressure fryers and check your installed cost against a local quote."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/chattogram-port-fcl-storage-charges-january-2027"
    ? "Importing from China to Bangladesh? Check whether 14 free days cover Chattogram port rent, compare sailings and plan delivery before your factory needs the goods."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/pizza-restaurant-equipment-cost-saudi-arabia"
    ? "Compare China equipment prices for a Riyadh pizza shop. Add sea freight and installation, check oven output and size your dough mixer before you buy."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/600x400-bakery-trays-10-tray-combi-oven"
    ? "Compare Gastronorm (GN 1/1) and Euronorm (600 × 400 mm) trays, check oven runners and calculate the cost of replacing 60 pans before ordering from China."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/1200mm-refrigerated-cake-display-case-capacity"
    ? "Test cake board sizes and spacing with a shelf calculator. See what to measure before ordering a refrigerated cake display from China for a Sydney shop."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/melbourne-restaurant-tableware-kitchen-equipment-china"
    ? "Plan tableware quantities and kitchen equipment for a 60-seat Melbourne noodle shop. Check carton sizes, cooking capacity and bench depth before ordering from China."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/ship-sofa-from-china-or-buy-in-australia"
    ? "Compare buying a sofa in Australia with shipping one from Foshan alone or with a dining set. Work out the break-even cost before you pay a deposit."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/china-to-australia-furniture-door-delivery"
    ? "Compare driveway delivery and a full moving service for 11 cubic metres of furniture from Foshan to Melbourne, including uncrating, assembly and disposal."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/how-to-palletize-cartons-for-export"
    ? "See how 24 cartons fit on one pallet. Compare layouts, check IPPC treatment codes and measure the finished load for an export freight quote."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/foshan-furniture-auckland-container-unpacking"
    ? "Shipping furniture from Foshan to Auckland? Check if your warehouse can receive the container and compare devanning, empty return and delivery charges."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/foshan-sofas-perth-40hq-loading-plan"
    ? "See how a Perth buyer can check a 40ft high cube loading plan for 48 cartons of sofas, chaises and ottomans before booking freight from Foshan."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/foshan-wooden-chairs-new-zealand-fumigation"
    ? "Shipping solid wood dining chairs from Foshan to Auckland? Find out when to plan for inspection, what to ask the factory and how to check the timber packing."
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/foshan-wood-furniture-shipping-sydney-documents"
    ? "Ship wooden dining tables and sideboards from Foshan to Sydney. See how to arrange pickup, measure the packed furniture and compare LCL quotes for shop delivery."
    : lang === 'th' && relPath.replace(/\/+$/, '') === "blog/guangzhou-yongfu-branded-auto-parts-thailand-lcl"
    ? "ส่งใบปัดน้ำฝนมีแบรนด์และไส้กรองแอร์จากถนนหย่งฝู กว่างโจว มาไทยแบบ LCL เช็กรูปสินค้า เลขอะไหล่ เอกสารแหล่งซื้อ และข้อมูลขอราคาส่งถึงร้านรวมภาษี"
    : lang === 'th' && relPath.replace(/\/+$/, '') === "blog/dongguan-humen-womenswear-thailand-lcl-named-importer"
    ? "ส่งเสื้อผ้าสตรีจากหูเหมินถึงคลังลาดกระบังแบบ LCL เทียบราคาส่งถึงที่รวมภาษี เช็กชื่อผู้นำเข้า ผู้จ่ายภาษี และเอกสารให้ฝ่ายบัญชี"
    : lang === 'th' && relPath.replace(/\/+$/, '') === "blog/foshan-nanzhuang-tiles-thailand-lcl-unloading"
    ? "ส่งกระเบื้อง 4 พาเลตจากหนานจวง ฝอซาน ถึงไซต์ในกรุงเทพฯ เทียบค่าขนลงเมื่อไซต์จัดรถยกเองกับให้ DDNZ จัดให้"
    : lang === 'th' && relPath.replace(/\/+$/, '') === "blog/dongguan-houjie-shoe-samples-bangkok-exhibition-lcl"
    ? "วางแผนส่งรองเท้าตัวอย่างจากโฮ่วเจีย ตงกวน แบบ LCL ให้ทันเข้าบูธในกรุงเทพฯ เช็กวันปล่อยของ คิวรถ จุดลงสินค้า และคนรับที่บูธ"
    : lang === 'th' && relPath.replace(/\/+$/, '') === "blog/guangzhou-guihuagang-bags-thailand-lcl-split-delivery"
    ? "กระเป๋าจากกุ้ยฮวากั่ง กว่างโจว พร้อมส่งวันเดียวกันและใช้ผู้นำเข้ารายเดียว รวมเป็นชิปเมนต์เดียวเพื่อลดต้นทุน แล้วแยกส่งกรุงเทพฯ และชลบุรีหลังผ่านพิธีการ"
    : lang === 'th' && relPath.replace(/\/+$/, '') === "blog/guangzhou-zhongda-fabric-rolls-thailand-lcl-duty-paid"
    ? "วิธีวัดผ้าม้วนยาวจากตลาดจงต้า กว่างโจว เช็กเงื่อนไขรับเข้าคลัง คิดค่าระวาง และขอราคาส่งถึงโรงงานในไทยรวมภาษี"
    : lang === 'th' && relPath.replace(/\/+$/, '') === "blog/foshan-lecong-dining-furniture-thailand-lcl-packing"
    ? "DDNZ เล่าจากงานส่งโต๊ะเก้าอี้จากเล่อฉง ฝอซาน ถึงร้านอาหารในกรุงเทพฯ เมื่อเดือนพฤศจิกายน พร้อมตัวอย่างเทียบราคาส่งรวมภาษีแบบแพ็กแบนกับแบบประกอบเสร็จ"
    : lang === 'th' && relPath.replace(/\/+$/, '') === "blog/yantian-laem-chabang-bangkok-fcl-new-year-delivery"
    ? "วางแผนส่งราวแขวนเสื้อผ้า 1 ตู้จากเหยียนเถียนผ่านแหลมฉบังไปกรุงเทพฯ เช็กวันตรวจปล่อย คิวลากตู้ เวลารับของที่คลัง และกำหนดคืนตู้เปล่าช่วงปีใหม่ 2569–2570"
    : lang === 'en' && relPath.replace(/\/+$/, '') === "blog/la-long-beach-port-congestion-chicago-rail-december-2026"
    ? "See the December 11 LA and Long Beach rail backlog and track a Yantian container through customs clearance, duty payment and Chicago pickup."
    : lang === 'th' && relPath.replace(/\/+$/, '') === "blog/zhongshan-guzhen-lighting-thailand-lcl-cutoff"
    ? "เมื่อโป๊ะแก้วจากกู่เจิ้นไม่ทันปิดรับสินค้า ดูว่าโคมไหนติดตั้งได้ก่อน และเทียบค่าระวางขั้นต่ำกับราคาส่งถึงโรงแรมในไทยแบบรวมภาษี"
    : lang === 'th' && relPath.replace(/\/+$/, '') === "blog/dongguan-changan-hardware-thailand-lcl-invoice"
    ? "ดูวิธีแยกขายึดเหล็กกับสลักเกลียวใน CI จากฉางอาน ตงกวน และใช้สเปก ราคา PL และที่อยู่ผู้รับขอราคาส่งถึงไทยแบบรวมภาษี"
    : lang === 'th' && relPath.replace(/\/+$/, '') === "blog/guangzhou-shaxi-kitchenware-thailand-lcl-duty-paid"
    ? "ส่งของใช้ร้านอาหาร 18 กล่องจากตลาดซาซี กว่างโจว ถึงกรุงเทพฯ ให้ DDNZ รับของจากสามร้าน ดูราคาส่งถึงที่รวมภาษีก่อนจองและเช็กค่าใช้จ่ายหลังเรือออก"
    : lang === 'ar' && relPath.replace(/\/+$/, '') === "blog/commercial-ice-machine-water-filter-selection"
    ? "تعرّف على طريقة اختيار فلتر ماكينة الثلج في المقهى. راجع ضغط الماء وتدفّقه أثناء تعبئة آلة الإسبريسو، ثم قارن خيارات معالجة العسر."
    : freightInfo?.description || optimizeDesc(seo.desc, lang);

  output = setMetaTag(output, 'title', seo.title);
  output = setMetaTag(output, 'description', optimizedDesc);
  output = setMetaTag(output, 'keywords', seo.keywords);
  output = setMetaTag(output, 'robots', 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1');

  output = setOgMetaTag(output, 'og:type', relPath.startsWith('blog/') ? 'article' : 'website');
  output = setOgMetaTag(output, 'og:title', seo.title);
  output = setOgMetaTag(output, 'og:description', optimizedDesc);
  output = setOgMetaTag(output, 'twitter:title', seo.title);
  output = setOgMetaTag(output, 'twitter:description', optimizedDesc);
  if (seo.image) {
    const absoluteImage = seo.image.startsWith('http')
      ? seo.image
      : `https://www.ddnzglobal.com${seo.image.startsWith('/') ? seo.image : `/${seo.image}`}`;
    output = setOgMetaTag(output, 'og:image', absoluteImage);
    output = setOgMetaTag(output, 'twitter:image', absoluteImage);
  }
  if (seo.datePublished) output = setOgMetaTag(output, 'article:published_time', seo.datePublished);
  if (seo.dateModified) output = setOgMetaTag(output, 'article:modified_time', seo.dateModified);

  // 3. Set Canonical Link
  const thai = thaiAlternate(relPath);
  const vietnamese = vietnameseAlternate(relPath);
  const usLane = usLaneForPath('/' + relPath);
  const eastAsia = eastAsiaNativeAlternate(relPath);
  const eastSiteBase = '/' + (relPath ? relPath + '/' : '');
  const eastSite = eastAsiaSiteAlternates(eastSiteBase);
  const eastSiteNative = eastAsiaSiteRoute('/' + lang + eastSiteBase);
  const canonicalUrl = eastSiteNative ? chicagoOrigin + eastAsiaSitePath(lang, eastSiteBase) : eastAsia && lang === eastAsia.hrefLang ? eastAsia.href : usLane ? chicagoOrigin + usLocalePath(lang === 'zh-cn' ? 'zh' : lang, usLane.path) : relPath === chicagoRelPath ? chicagoOrigin + chicagoLocalPath(lang === 'zh-cn' ? 'zh' : lang as keyof typeof chicagoCopy) : lang === 'vi' && vietnamese ? vietnamese.href : lang === 'th' && thai ? thai.href : localizedSiteUrl(lang, relPath);
  if (lang === 'vi') output = setOgMetaTag(output, 'og:locale', 'vi_VN');
  if (lang === 'th') output = setOgMetaTag(output, 'og:locale', 'th_TH');
  if (lang === 'ja') output = setOgMetaTag(output, 'og:locale', 'ja_JP');
  if (lang === 'ko') output = setOgMetaTag(output, 'og:locale', 'ko_KR');
  output = setOgMetaTag(output, 'og:url', canonicalUrl);
  output = setOgMetaTag(output, 'twitter:url', canonicalUrl);
  const canonRegex = /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i;
  if (canonRegex.test(output)) {
    output = output.replace(canonRegex, `<link rel="canonical" href="${canonicalUrl}" />`);
  } else {
    output = output.replace(/<\/head>/i, `  <link rel="canonical" href="${canonicalUrl}" />\n</head>`);
  }

  // 4. Set exact page-specific hreflang alternates (replacing any existing ones or rewriting them)
  // Service pages have full UI translations. Blog posts only declare their
  // source language until a genuine Translation Group links them together.
  const isEnglishShowcase = relPath === 'products' || relPath === 'sourcing-services' || relPath === 'refrigeration-equipment';
  const ptTrLocalizedPages = new Set([
    'about',
    '',
    'how-we-work',
    'insights',
    'get-a-quote',
    'sourcing-services/supplier-search',
    'sourcing-services/inspection-quality-control',
    'sourcing-services/consolidation-export',
  ]);
  const countrySlug = relPath.replace('shipping-from-china-to-','');
  const alternateLanguages = isCandidate(countrySlug)?candidateLocalesFor(countrySlug).map(locale => locale === 'zh' ? 'zh-cn' : locale):relPath===inductionRelPath?overviewLanguages:relPath===hotCookingRelPath?['zh-cn']:relPath==='sourcing/electric-scooter-spare-parts-from-china'?overviewLanguages:relPath==='shipping-from-china-to-ecuador'?['en','zh-cn','es','ar','fr','ru','pt','tr']:relPath===ddpPath?['en','zh-cn','es','fr','ru','ar','pt','tr']:['sourcing/home-energy-storage-from-china','sourcing/electric-bicycles-from-china','sourcing/electric-tricycles-from-china','sourcing/electric-utility-vehicles-from-china','sourcing/portable-power-stations-from-china','sourcing/electric-scooters-from-china'].includes(relPath)?overviewLanguages:(['products','sourcing-services'].includes(relPath) || foodProcessingRoutes.includes('/'+relPath) || kitchenCategories.some(c=>c.path===`/${relPath}/`) || restaurantPackagePaths.includes('/'+relPath) || '/'+relPath===audioPath || ('/'+relPath===filmGuidePath || relPath.startsWith('screen-protectors/guides/') || relPath==='screen-protectors/videos') || '/'+relPath===refrigerationPath || buyerGuideForPath('/'+relPath)) ? overviewLanguages : relPath.startsWith('shipping-from-china-to-') ? ['en','zh-cn','ru','fr','es','ar','pt','tr'] : ['services/lcl-shipping-from-china','services/dangerous-goods-shipping-from-china','services/sea-freight',...modernizedFreightServicePaths].includes(relPath) ? ['en','zh-cn','ru','fr','es','ar','pt','tr'] : hasProductTranslation(`/${relPath}`, 'en') ? overviewLanguages : relPath.startsWith('blog/') || relPath.startsWith('sourcing/') || isEnglishShowcase
    ? [lang]
    : ptTrLocalizedPages.has(relPath)
      ? ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr']
      : ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar'];
  const publishedLocales = usLane ? usLaneLocales.map(locale => locale === 'zh' ? 'zh-cn' : locale) : (thaiSourceLanguages.get(relPath) ?? alternateLanguages);
  const alternates: Array<{ hrefLang: string; href: string }> = eastSite ?? (usLane ? usLaneAlternates(usLane.path) : relPath === chicagoRelPath ? [...chicagoAlternates] : articleHreflang?.alternates || publishedLocales.map((code) => ({
    hrefLang: code === 'pt' && relPath === 'shipping-from-china-to-brazil' ? 'pt-BR' : normalizeArticleLocale(code),
    href: localizedSiteUrl(code, relPath),
  })));
  if (!eastSite && !usLane && thai) alternates.push(thai);
  if (!eastSite && !usLane && vietnamese) alternates.push(vietnamese);
  if (eastAsia && !eastSite) alternates.push(eastAsia);
  const defaultUrl = articleHreflang?.xDefaultUrl
    || localizedSiteUrl(publishedLocales.includes('en') ? 'en' : (thai || vietnamese) ? publishedLocales[0] : lang, relPath);
  const newHreflangTags = `
    <!-- Language alternates -->
    <link rel="alternate" hreflang="x-default" href="${defaultUrl}" />
${alternates.map((alternate) => `    <link rel="alternate" hreflang="${alternate.hrefLang}" href="${alternate.href}" />`).join('\n')}
  `;

  // First, strip out any existing hreflang alternate links to avoid duplication
  output = output.replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>/gi, '');
  output = output.replace(/<link\s+rel="alternate"\s+hrefLang="[^"]*"\s+href="[^"]*"\s*\/?>/gi, '');

  // Inject the new page-specific ones before </head>
  output = output.replace(/<\/head>/i, `${newHreflangTags}</head>`);

  if (eastSiteNative) {
    const graph = JSON.stringify(eastAsiaSiteSchema(eastSiteBase,lang as SiteLocale));
    return output.replace('</head>', () => '<script id="schema-jsonld-freight" type="application/ld+json">' + graph + '</script></head>');
  }
  if (eastAsia && lang === eastAsia.hrefLang) {
    const graph = JSON.stringify(eastAsiaSchema(eastAsiaCountry(relPath)!));
    return output.replace('</head>', () => '<script id="schema-jsonld-freight" type="application/ld+json">' + graph + '</script></head>');
  }
  if (usLane || relPath === chicagoRelPath || lang === 'vi' || (lang === 'th' && !relPath.startsWith('blog/'))) return output;

  // 5. Add crawlable route-level structured data to the static HTML. React
  // enhances this after hydration, but search engines should not need to run
  // JavaScript to understand the page type, service area, or hierarchy.
  const isSourcingServicePage = relPath === 'how-we-work' || relPath.startsWith('sourcing/') || relPath.startsWith('sourcing-services/') || isEnglishShowcase;
  const isServicePage = relPath.startsWith('services/') || isSourcingServicePage;
  const isShippingPage = relPath.startsWith('shipping-from-china-to-');
  if (isServicePage || isShippingPage) {
    const countrySlug = relPath.replace(/^shipping-from-china-to-/, '');
    const specificCountryName = countryNames[countrySlug]?.en;
    const destinationName = specificCountryName
      || (relPath === 'shipping-from-china-to-middle-east' ? 'Middle East'
        : relPath === 'shipping-from-china-to-central-asia' ? 'Central Asia'
          : relPath === 'shipping-from-china-to-west-africa' ? 'West Africa'
            : relPath === 'shipping-from-china-to-latin-america' ? 'Latin America'
              : 'Global');
    const sectionName = isServicePage ? 'Services' : 'Shipping by Region';
    const middleEastCountries = ['saudi-arabia', 'uae', 'kuwait', 'qatar', 'oman', 'bahrain'];
    const centralAsiaCountries = ['kazakhstan', 'uzbekistan'];
    const westAfricaCountries = ['nigeria', 'ghana'];
    const latinAmericaCountries = ['mexico', 'brazil', 'argentina', 'peru', 'chile'];
    const regionPath = middleEastCountries.includes(countrySlug)
      ? 'shipping-from-china-to-middle-east'
      : centralAsiaCountries.includes(countrySlug)
        ? 'shipping-from-china-to-central-asia'
        : westAfricaCountries.includes(countrySlug)
          ? 'shipping-from-china-to-west-africa'
          : latinAmericaCountries.includes(countrySlug)
            ? 'shipping-from-china-to-latin-america'
            : null;
    const regionName = regionPath?.endsWith('middle-east')
      ? 'Middle East'
      : regionPath?.endsWith('central-asia')
        ? 'Central Asia'
        : regionPath?.endsWith('west-africa')
          ? 'West Africa'
          : regionPath?.endsWith('latin-america')
            ? 'Latin America'
            : sectionName;
    const regionUrl = regionPath
      ? (lang === 'en'
        ? `https://www.ddnzglobal.com/${regionPath}`
        : `https://www.ddnzglobal.com/${lang}/${regionPath}`)
      : canonicalUrl;
    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: lang === 'zh-cn' ? '首页' : 'Home',
        item: 'https://www.ddnzglobal.com/'
      },
      ...(regionPath
        ? [{
            '@type': 'ListItem',
            position: 2,
            name: lang === 'zh-cn' ? '按区域运输' : regionName,
            item: regionUrl
          }]
        : []),
      {
        '@type': 'ListItem',
        position: regionPath ? 3 : 2,
        name: seo.title,
        item: canonicalUrl
      }
    ];
    const sourcingCategoryByPath: Record<string, { industry: string; serviceType: string }> = {
      'sourcing/commercial-kitchen-equipment-from-china': {
        industry: 'Commercial Kitchen Equipment',
        serviceType: 'Commercial kitchen equipment sourcing and export coordination from China',
      },
      'sourcing/restaurant-kitchen-packages-from-china': {
        industry: 'Restaurant Kitchen Packages',
        serviceType: 'Restaurant kitchen layout, equipment package sourcing and export coordination from China',
      },
      'sourcing/audio-speakers-from-china': {
        industry: 'Audio & Speakers',
        serviceType: 'Audio and speaker sourcing and export coordination from China',
      },
      'sourcing/mobile-accessories-from-china': {
        industry: 'Mobile Accessories',
        serviceType: 'Mobile accessories sourcing and export coordination from China',
      },
      'sourcing/outdoor-products-from-china': {
        industry: 'Outdoor Products',
        serviceType: 'Outdoor product sourcing and export coordination from China',
      },
      'refrigeration-equipment': {
        industry: 'Commercial Refrigeration Equipment',
        serviceType: 'Commercial refrigeration equipment sourcing and export coordination from China',
      },
    };
    const sourcingCategory = sourcingCategoryByPath[relPath];
    const sourcingServiceOfferByPath: Record<string, { serviceType: string; intent: string; source: string }> = {
      'how-we-work': { serviceType: 'China sourcing, quality-control and export-handoff workflow', intent: 'Product+Sourcing', source: 'how_we_work' },
      'products': { serviceType: 'China product sourcing category selection and project scoping', intent: 'Product+Sourcing', source: 'products_index' },
      'sourcing-services': { serviceType: 'China supplier sourcing, approval control and export handoff', intent: 'Product+Sourcing', source: 'sourcing_services' },
      'sourcing-services/supplier-search': { serviceType: 'China supplier search and quotation comparison', intent: 'Product+Sourcing', source: 'supplier_search_service' },
      'sourcing-services/inspection-quality-control': { serviceType: 'China product inspection and quality control', intent: 'Supplier+Inspection+%26+Consolidation', source: 'quality_control_service' },
      'sourcing-services/consolidation-export': { serviceType: 'China order consolidation and export coordination', intent: 'Supplier+Inspection+%26+Consolidation', source: 'consolidation_export_service' },
    };
    const sourcingService = sourcingServiceOfferByPath[relPath];
    const hasVisibleBreadcrumb = relPath === 'how-we-work' || relPath.startsWith('sourcing-services/');
    const localizedHomeUrl = lang === 'en'
      ? 'https://www.ddnzglobal.com/'
      : `https://www.ddnzglobal.com/${lang}`;
    const sourcingOfferUrl = sourcingCategory
      ? `https://www.ddnzglobal.com${lang === 'en' ? '' : `/${lang}`}/get-a-quote?leadGoal=Product+Sourcing&industry=${encodeURIComponent(sourcingCategory.industry).replaceAll('%20', '+')}&source=sourcing_landing`
      : sourcingService
        ? `https://www.ddnzglobal.com${lang === 'en' ? '' : `/${lang}`}/get-a-quote?leadGoal=${sourcingService.intent}&source=${sourcingService.source}`
        : `https://www.ddnzglobal.com${lang === 'en' ? '' : `/${lang}`}/get-a-quote?leadGoal=${lang === 'pt' && relPath === 'shipping-from-china-to-brazil' ? 'Freight+Export&dest=Brasil' : isSourcingServicePage ? 'Product+Sourcing' : 'Freight+Only'}&source=structured_data`;
    const sourcingServiceType = sourcingCategory?.serviceType || sourcingService?.serviceType || seo.title;
    // Scenario pages describe a scoped procurement service, not a priced offer.
    // Keep the real, scenario-specific RFQ in the visible page content.
    const isKitchenScenario = relPath.startsWith('sourcing/restaurant-kitchen-packages-from-china/')
      && Object.hasOwn(allScenarios, relPath.split('/').pop()!);
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': canonicalUrl,
          url: canonicalUrl,
          name: seo.title,
          description: optimizedDesc,
          inLanguage: targetLang
        },
        ...(hasVisibleBreadcrumb ? [{
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: lang === 'en' && relPath === 'sourcing-services/supplier-search'
            ? englishSupplierSearch.breadcrumbs.map(({name, path}, index) => ({'@type':'ListItem', position:index + 1, name, item:`https://www.ddnzglobal.com${path}`}))
            : lang === 'ru' && relPath === 'sourcing-services/inspection-quality-control'
            ? russianInspectionBreadcrumbs.map(({name, path}, index) => ({'@type':'ListItem', position:index + 1, name, item:`https://www.ddnzglobal.com${path}`}))
            : lang === 'ru' && relPath === 'sourcing-services/consolidation-export'
            ? russianConsolidationBreadcrumbs.map(({name, path}, index) => ({'@type':'ListItem', position:index + 1, name, item:`https://www.ddnzglobal.com${path}`}))
            : breadcrumbItems.map((item, index) => index === 0
            ? { ...item, item: localizedHomeUrl }
            : item)
        }] : []),
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: seo.title,
          serviceType: isShippingPage
            ? `Freight forwarding from China to ${destinationName}`
            : sourcingServiceType,
          description: optimizedDesc,
          provider: {
            '@type': isSourcingServicePage ? 'Organization' : 'LocalBusiness',
            name: isSourcingServicePage
              ? 'DDNZ Global Trade Co., Ltd.'
              : lang === 'zh-cn'
                ? '华正邦泰国际货运代理有限公司'
                : 'Heaven Born International Freight Co., Ltd',
            url: 'https://www.ddnzglobal.com/'
          },
          areaServed: isShippingPage
            ? { '@type': specificCountryName ? 'Country' : 'Place', name: destinationName }
            : 'Global',
          ...(isKitchenScenario ? { url: canonicalUrl } : { offers: {
            '@type': 'Offer',
            url: sourcingOfferUrl,
            description: isSourcingServicePage
              ? 'Request a market-defined product sourcing, inspection, consolidation and export coordination plan.'
              : 'Request a route-specific freight quotation based on cargo details and current capacity.'
          } })
        }
      ]
    };
    const schemaJson = JSON.stringify(freightPageSchema('/'+relPath,lang) || structuredData).replace(/</g, '\\u003c');
    output = output.replace(
      /<\/head>/i,
      `  <script id="schema-jsonld-static-page" type="application/ld+json">${schemaJson}</script>\n</head>`
    );
  }

  if (relPath === 'insights') {
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': canonicalUrl,
      url: canonicalUrl,
      name: seo.title,
      description: optimizedDesc,
      inLanguage: targetLang,
      keywords: seo.keywords,
      isPartOf: {
        '@type': 'WebSite',
        '@id': 'https://www.ddnzglobal.com/#website',
        url: 'https://www.ddnzglobal.com/',
        name: 'DDNZ Global',
      },
      publisher: {
        '@type': 'Organization',
        '@id': 'https://www.ddnzglobal.com/#organization',
        name: lang === 'zh-cn' ? '大递诺展贸易有限公司' : 'DDNZ Global Trade Co., Ltd.',
        url: 'https://www.ddnzglobal.com/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.ddnzglobal.com/images/brand/ddnz-global-mark-v2.png',
        },
      },
    };
    const schemaJson = JSON.stringify(freightPageSchema('/'+relPath,lang) || structuredData).replace(/</g, '\\u003c');
    output = output.replace(
      /<\/head>/i,
      `  <script id="schema-jsonld-static-page" type="application/ld+json">${schemaJson}</script>\n</head>`
    );
  }

  if (relPath === 'get-a-quote') {
    const schemaJson = JSON.stringify(inquiryPageSchema(lang)).replace(/</g, '\\u003c');
    output = output.replace(
      /<\/head>/i,
      `  <script id="schema-jsonld-static-page" type="application/ld+json">${schemaJson}</script>\n</head>`
    );
  }

  if (!relPath) {
    const faqLanguage = (lang === 'zh-cn' ? 'zh' : lang) as HomeFaqLanguage;
    const homepageSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': 'https://www.ddnzglobal.com/#website',
          url: 'https://www.ddnzglobal.com/',
          name: 'DDNZ Global',
          inLanguage: targetLang,
          publisher: { '@id': 'https://www.ddnzglobal.com/#organization' },
        },
        {
          '@type': 'Organization',
          '@id': 'https://www.ddnzglobal.com/#organization',
          name: lang === 'zh-cn' ? '大递诺展贸易有限公司' : 'DDNZ Global Trade Co., Ltd.',
          alternateName: ['DDNZ Global', '大递诺展'],
          url: 'https://www.ddnzglobal.com/',
          logo: {
            '@type': 'ImageObject',
            url: 'https://www.ddnzglobal.com/images/brand/ddnz-global-mark-v2.png',
          },
          description: optimizedDesc,
          contactPoint: {
            '@type': 'ContactPoint',
            email: 'partnership@ddnzglobal.com',
            contactType: 'customer service',
            areaServed: 'Global',
            availableLanguage: ['English', 'Chinese', 'Russian', 'French', 'Spanish', 'Arabic', 'Portuguese', 'Turkish'],
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          url: canonicalUrl,
          inLanguage: targetLang,
          mainEntity: getLocalizedHomeFaqs(faqLanguage).map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
    output = output.replace(
      /<\/head>/i,
      `  <script id="schema-jsonld-static-home" type="application/ld+json">${JSON.stringify(homepageSchema).replace(/</g, '\\u003c')}</script>\n</head>`,
    );
  }

  if (relPath.startsWith('blog/')) {
    const rawImage = seo.image || 'https://www.ddnzglobal.com/images/brand/ddnz-global-mark-v2.png';
    const absoluteImage = rawImage.startsWith('http')
      ? rawImage
      : `https://www.ddnzglobal.com${rawImage.startsWith('/') ? rawImage : `/${rawImage}`}`;
    const blogSchema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: seo.headline || seo.title.replace(/ \| DDNZ Global$/, ''),
      description: optimizedDesc,
      image: absoluteImage,
      datePublished: seo.datePublished || '',
      dateModified: seo.dateModified || seo.datePublished || '',
      inLanguage: targetLang,
      author: {
        '@type': 'Organization',
        name: seo.governed ? 'DDNZ Global Professional Team' : 'DDNZ Global Editorial Archive',
        url: 'https://www.ddnzglobal.com/'
      },
      publisher: {
        '@type': 'Organization',
        '@id': 'https://www.ddnzglobal.com/#organization',
        name: lang === 'zh-cn' ? '大递诺展贸易有限公司' : 'DDNZ Global Trade Co., Ltd.',
        url: 'https://www.ddnzglobal.com/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.ddnzglobal.com/images/brand/ddnz-global-mark-v2.png'
        }
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl }
    };
    output = output.replace(
      /<\/head>/i,
      `  <script id="schema-jsonld-static-blog" type="application/ld+json">${JSON.stringify((registeredBlogSchemas as Record<string, any>)[canonicalUrl.endsWith('/') ? canonicalUrl : canonicalUrl + '/'] || (canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(lclClaimsSchema).replace(/\/+$/, '') ? lclClaimsSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(usbCableSchema).replace(/\/+$/, '') ? usbCableSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(suezNovemberSchema).replace(/\/+$/, '') ? suezNovemberSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(polandPhoneCaseGpsrSchema).replace(/\/+$/, '') ? polandPhoneCaseGpsrSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(euPhoneCaseTrialSchema).replace(/\/+$/, '') ? euPhoneCaseTrialSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(gulfBarBlenderSchema).replace(/\/+$/, '') ? gulfBarBlenderSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(latamLclQuoteSchema).replace(/\/+$/, '') ? latamLclQuoteSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(egyptScooterPartsSchema).replace(/\/+$/, '') ? egyptScooterPartsSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(magneticCaseWholesaleSchema).replace(/\/+$/, '') ? magneticCaseWholesaleSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(commercialIceMachineSchema).replace(/\/+$/, '') ? commercialIceMachineSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(commercialDishwasherSchema).replace(/\/+$/, '') ? commercialDishwasherSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(commercialMixerSchema).replace(/\/+$/, '') ? commercialMixerSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(kitchenSparePartsSchema).replace(/\/+$/, '') ? kitchenSparePartsSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(istanbulKitchenSchema).replace(/\/+$/, '') ? istanbulKitchenSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(egyptScooterSchema).replace(/\/+$/, '') ? egyptScooterSchema : canonicalUrl.replace(/\/+$/, '') === schemaCanonicalUrl(egyptLclSchema).replace(/\/+$/, '') ? egyptLclSchema : canonicalUrl.replace(/\/+$/, '') === solarCableSchema['@graph'].find(node => node['@type'] === 'WebPage')!.url!.replace(/\/+$/, '') ? solarCableSchema : canonicalUrl.replace(/\/+$/, '') === indonesiaKitchenCostSchema.url.replace(/\/+$/, '') ? { ...blogSchema, ...indonesiaKitchenCostSchema } : canonicalUrl.replace(/\/+$/, '') === cairoMobileWholesaleSchema.url.replace(/\/+$/, '') ? { ...blogSchema, ...cairoMobileWholesaleSchema } : canonicalUrl.replace(/\/+$/, '') === homeStorageMarketSchema.url.replace(/\/+$/, '') ? { ...blogSchema, ...homeStorageMarketSchema } : blogSchema)).replace(/</g, '\\u003c')}</script>\n</head>`
    );
  }

  return output;
}

const escapeStaticText = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

const sourcingStaticContent: Record<string, {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  definition: string;
  products: string[];
  controls: string;
  workflow: string[];
  request: string;
  quoteHref: string;
}> = {
  'products': {
    eyebrow: 'Product Sourcing · Category Overview',
    title: entryKeywords.en.productsTitle,
    intro: 'Buy commercial kitchen equipment, food processing machinery, speakers, mobile accessories and outdoor products from China. Compare models and buying requirements, then send one brief for supplier sourcing, inspection and export coordination.',
    image: '/images/product-showcase/index/audio-speakers-category.webp',
    imageAlt: 'Audio and speaker products presented as one of the DDNZ China sourcing categories',
    definition: 'The current representative categories cover commercial kitchen and refrigeration equipment, audio and speakers, mobile accessories and outdoor products.',
    products: [
      'Commercial kitchen equipment and operations-led kitchen planning.',
      'Commercial refrigeration, display cabinets, prep counters and ice makers.',
      'Portable, party and specialty speakers with exact-model controls.',
      'Mobile accessories across cases, charging, power and cables.',
      'Outdoor coolers, portable cold, power and camp systems.',
    ],
    controls: 'Each category page defines the model, configuration, destination and evidence that must remain comparable before an order is released.',
    workflow: ['Choose a category.', 'Define destination and buying stage.', 'Compare complete configurations.', 'Approve samples and specifications.', 'Inspect, reconcile and hand off for export.'],
    request: 'Send the destination, product list or reference photos, estimated quantities, buying stage and target timing.',
    quoteHref: '/get-a-quote?leadGoal=Product+Sourcing&source=products_index',
  },
  'sourcing-services': {
    eyebrow: 'China Sourcing Services',
    title: entryKeywords.en.servicesTitle,
    intro: entryKeywords.en.servicesIntro,
    image: '/images/product-showcase/kitchen/kitchen-factory-inspection-sanitized.webp',
    imageAlt: 'China-side factory inspection and equipment review supporting a managed sourcing project',
    definition: 'The service is designed for importers and retailers that need more control than an online listing or an unrecorded supplier introduction can provide.',
    products: [
      'Flexible mixed-SKU and smaller retail replenishment orders.',
      'Supplier discovery, qualification and like-for-like quotation comparison.',
      'Sample and specification approval records.',
      'Production follow-up, inspection and exception management.',
      'Pack-out, consolidation and export handoff coordination.',
    ],
    controls: 'Low online prices are not treated as comparable until configuration, quality, quantity, terms and delivery are verified. Approvals remain tied to the order and release evidence is returned to the buyer.',
    workflow: ['Define the buying brief.', 'Compare qualified offers.', 'Approve the exact basis.', 'Follow production milestones.', 'Inspect and release the approved cargo.'],
    request: 'Send the product references, destination, target quantities, buying stage and the points that currently feel uncertain or uncontrolled.',
    quoteHref: '/get-a-quote?leadGoal=Product+Sourcing&source=sourcing_services',
  },
  'refrigeration-equipment': {
    eyebrow: 'Product Sourcing · Commercial Refrigeration',
    title: 'Source commercial refrigeration equipment from China.',
    intro: 'DDNZ compares commercial refrigerators, prep counters, display cabinets and ice makers against the destination climate, service environment and approved configuration.',
    image: '/images/product-showcase/refrigeration/upright-dg860l4-sanitized.webp',
    imageAlt: 'Illustration of an upright commercial refrigerator for sourcing comparison',
    definition: 'A comparable refrigeration quotation should identify the model, dimensions, usable volume, ambient class, refrigerant, voltage, temperature range, component access and packing.',
    products: ['Upright refrigerators and freezers.', 'Prep counters and under-counter refrigeration.', 'Display cabinets and merchandising refrigeration.', 'Ice makers and category-specific accessories.'],
    controls: 'Climate, pull-down or holding performance, electrical standard, refrigerant, labels, accessories and pack-out remain tied to the approved model.',
    workflow: ['Define use and destination climate.', 'Normalize model specifications.', 'Approve configuration and evidence.', 'Inspect function, identity and packing.', 'Release for export handoff.'],
    request: 'Send the destination, product type, required temperature range, dimensions or reference models, quantity and timing.',
    quoteHref: '/get-a-quote?leadGoal=Product+Sourcing&industry=Commercial+Refrigeration&source=refrigeration_equipment_product',
  },
  'sourcing/commercial-kitchen-equipment-from-china': {
    eyebrow: 'Product Sourcing · Commercial Kitchen Equipment',
    title: 'Source commercial kitchen equipment from China with a market-defined control plan.',
    intro:
      'For importers, distributors, restaurant groups, hotel projects and food-service contractors that need more than a supplier list. DDNZ coordinates the buying brief, supplier comparison, inspection evidence, consolidation and export handoff against the destination market.',
    image: '/images/product-showcase/kitchen/kitchen-operating-sanitized.webp',
    imageAlt:
      'Commercial kitchen project with stainless cooking, preparation, washing and refrigeration zones',
    definition:
      'The category covers commercial cooking, refrigeration, food preparation, meat processing, bar and beverage systems, stainless equipment and coordinated kitchen packages.',
    products: [
      'Commercial cooking: griddles, fryers, ranges, ovens, grills and heated holding equipment.',
      'Commercial refrigeration: freezers, chillers, counters, display cabinets and cold-room components.',
      'Food preparation: meat grinders, slicers, mixers and processing machinery.',
      'Bar, beverage and stainless systems, including counters, sinks, tables, shelving and extraction.',
      'Multi-supplier receiving, packing review, consolidation and export coordination from China.',
    ],
    controls:
      'A usable quotation identifies the exact model, materials, capacity, dimensions, utilities and included accessories. Evidence is checked against the manufacturer, model, destination market and validity. Before release, the inspection record should connect the approved specification to the data plate, function checks, finish, accessories, packing method and measured shipping dimensions.',
    workflow: [
      'Define the destination, intended commercial use, product list, quantities, budget and timing.',
      'Normalize supplier quotations before comparing price or lead time.',
      'Verify supplier identity, technical documents and claim-specific evidence.',
      'Inspect the agreed model, quantity, labels, function, accessories and packing.',
      'Consolidate approved goods and prepare the export handoff.',
    ],
    request:
      'Send the destination country, product list or reference models, estimated quantities, target timing and the services required. The first response will identify missing specifications, the evidence that can be checked and the buyer or local-compliance decisions still required.',
    quoteHref:
      '/get-a-quote?leadGoal=Product+Sourcing&industry=Commercial+Kitchen+Equipment&source=sourcing_landing',
  },
  'sourcing/restaurant-kitchen-packages-from-china': {
    eyebrow: 'Restaurant Kitchen Packages · Layout + Equipment',
    title: 'Plan the kitchen. Buy from China.',
    intro:
      'For first-time restaurant founders, growing food-service brands and equipment distributors. DDNZ connects a dimensioned concept layout, coordinated equipment package and China sourcing plan.',
    image: '/images/product-showcase/kitchen/kitchen-operating-sanitized.webp',
    imageAlt: 'Chefs working in a coordinated stainless commercial kitchen',
    definition:
      'Choose a quick-service, cafe and light-meal, or casual-dining scenario. Each package connects operating flow, equipment groups, utilities, supplier comparison, inspection and export handoff.',
    products: [
      'Quick-service and takeaway packages for compact hot lines.',
      'Cafe, beverage and light-meal packages with cold prep and service counters.',
      'Casual-dining packages with receiving, storage, prep, cooking, pass and warewashing zones.',
      'Lean launch, balanced and high-output configuration options.',
      'Public marketplace equipment-basket comparison by market, scope and capture date.',
    ],
    controls:
      'DDNZ keeps the concept plan, equipment schedule, utilities basis, supplier quotes, approved models, inspection records and export release connected. Local professionals complete regulated drawings, permits and installation.',
    workflow: [
      'Define the menu, site and peak demand.',
      'Prepare the concept layout and equipment schedule.',
      'Compare matched China supplier offers.',
      'Approve models, options and connection points.',
      'Inspect, consolidate and release for export.',
    ],
    request:
      'Send your menu or concept, approximate floor area, destination market, target opening date and preferred budget level.',
    quoteHref:
      '/get-a-quote?leadGoal=Product+Sourcing&industry=Commercial+Kitchen+Equipment&projectNeed=Layout+and+equipment+package&source=restaurant_kitchen_packages',
  },
  'sourcing/audio-speakers-from-china': {
    eyebrow: 'Product Sourcing · Audio & Speakers',
    title: 'Source audio and speaker products from China with every sellable configuration defined.',
    intro:
      'For importers, distributors, electronics wholesalers, event suppliers and private-label brands. DDNZ compares complete configurations and coordinates samples, inspection evidence, consolidation and export handoff.',
    image: '/images/product-showcase/audio/vintage-range-hero-v1.webp',
    imageAlt: 'Portable and party speaker range prepared for China sourcing comparison',
    definition:
      'The category covers portable and party speakers, professional and installed audio, microphones, headphones, amplifiers, plus the batteries, adapters, accessories, packaging and branding that determine the real sellable unit.',
    products: [
      'Portable Bluetooth, TWS and battery-powered speakers for retail and promotional channels.',
      'Party speakers with defined drivers, lighting, microphones, battery and trolley configuration.',
      'Professional and installed audio, amplifiers, mixers, microphones and headphones.',
      'Wireless, charging, battery, adapter, cable and accessory configurations.',
      'Private-label artwork, retail packaging, inspection and consolidated export coordination.',
    ],
    controls:
      'Supplier quotations are normalized across cabinet, drivers, functions, battery, microphones, accessories, branding and packing. The exact sample is then tied to function checks, installed battery identity, transport evidence where applicable, approved artwork, labels and final pack-out.',
    workflow: [
      'Define the destination, sales channel, configuration, quantity, target price and timing.',
      'Compare complete sellable units rather than similar product photographs.',
      'Verify supplier identity, model files, battery and wireless evidence.',
      'Inspect functions, included accessories, labels, artwork and packing.',
      'Consolidate approved SKUs and prepare the export handoff.',
    ],
    request:
      'Send the destination, reference models or photos, required functions, battery and microphone configuration, quantity, packaging or branding needs and target timing.',
    quoteHref:
      '/get-a-quote?leadGoal=Product+Sourcing&industry=Audio+%26+Speakers&source=sourcing_landing',
  },
  'sourcing/mobile-accessories-from-china': {
    eyebrow: 'Product Sourcing · Mobile Accessories',
    title: 'Build a mobile-accessories range in China with SKU, compatibility, power and packaging under control.',
    intro:
      'For importers, electronics distributors, retail chains, e-commerce sellers and private-label brands managing fast-changing assortments. DDNZ structures the SKU list, normalizes supplier offers, verifies samples and coordinates consolidation and export.',
    image: '/images/product-showcase/mobile/family-phone-cases-v1.webp',
    imageAlt: 'Mobile accessories assortment including charging, protection and mounting products',
    definition:
      'The category includes chargers, cables, power banks, earbuds, cases, screen protection, mounts, wearables and mixed accessory assortments where compatibility, performance, labeling and retail packaging determine sellability.',
    products: [
      'Wall, car and travel chargers with plug, ports, protocol and rated output defined.',
      'USB-C and other cable formats with connector, length, material and power claims aligned.',
      'Power banks with capacity, cell, ports, charging behavior and transport documents.',
      'Earbuds, wearables, cases, screen protectors, holders and vehicle mounts.',
      'Mixed-SKU barcode, artwork, color/model matrix, inspection and consolidation control.',
    ],
    controls:
      'Each SKU is tied to its device compatibility, connector, protocol, rated data, materials, dimensions, included parts, color and pack. Agreed checks can cover charging, capacity, temperature, fit, pairing or durability, while the final inspection reconciles barcode, artwork, quantity and master-carton marks.',
    workflow: [
      'Define devices, compatibility, SKU matrix, quantity, sales channel and timing.',
      'Normalize supplier offers across specifications, materials and included parts.',
      'Approve samples and verify performance or market-bound evidence.',
      'Inspect SKU, color, artwork, barcode, quantity and pack-out.',
      'Reconcile mixed suppliers and prepare the consolidated export handoff.',
    ],
    request:
      'Send the destination, device or compatibility list, target SKUs, quantities, reference photos, performance claims, packaging or branding needs and target timing.',
    quoteHref:
      '/get-a-quote?leadGoal=Product+Sourcing&industry=Mobile+Accessories&source=sourcing_landing',
  },
  'sourcing/outdoor-products-from-china': {
    eyebrow: 'Product Sourcing · Outdoor Products',
    title: 'Build an outdoor product range in China without narrowing the category too early.',
    intro:
      'For importers, distributors, hospitality projects and outdoor brands sourcing a current or expanding assortment. DDNZ coordinates the buying brief, supplier comparison, market-specific specifications, inspection evidence, consolidation and export handoff.',
    image: '/images/product-showcase/outdoor/range-atlas-hero-v1.webp',
    imageAlt: 'Portable outdoor refrigerator beside a camper in a lakeside setting',
    definition:
      'The top-level category is intentionally extensible: outdoor grills, insulated coolers, outdoor and portable refrigerators, outdoor kitchens, accessories and future outdoor product lines.',
    products: [
      'Outdoor grills in gas, charcoal and portable formats with market-specific fuel and label requirements.',
      'Hard and soft insulated coolers, transport boxes and related accessories.',
      'Vehicle, outdoor and portable refrigerators with defined voltage, power source and climate conditions.',
      'Outdoor kitchen modules, cabinets, counters, sinks, refrigeration and coordinated cooking units.',
      'Covers, stands, batteries, adapters and other model-specific accessories.',
    ],
    controls:
      'The buying brief should define the destination climate, outdoor exposure, transport mode, duty cycle, power or fuel source and intended user. Performance claims need a stated method, such as temperature retention, cooling pull-down, current draw, corrosion or fuel-system checks. Model identity, warnings, manuals, packing and any battery or refrigerant declarations remain tied to the destination market.',
    workflow: [
      'Define the use environment, product list, quantities, budget and timing.',
      'Compare like-for-like models and included accessories.',
      'Verify supplier identity, technical claims and market-bound evidence.',
      'Inspect performance, labels, accessories and packing under an agreed method.',
      'Plan mixed-SKU consolidation and the export handoff.',
    ],
    request:
      'Send the destination country, intended use, product list or reference photos, quantities, target timing and required services. The first response will identify the tests, technical files, packing details and buyer decisions needed before supplier or shipment release.',
    quoteHref:
      '/get-a-quote?leadGoal=Product+Sourcing&industry=Outdoor+Products&source=sourcing_landing',
  },
};

const homeStaticHeadlines: Record<string, string> = {
  en: 'Source, inspect and ship commercial products from China—with one accountable team.',
  'zh-cn': '从中国采购、验货并出口商用产品，由一个团队全程负责。',
  ru: 'Закупайте, проверяйте и отправляйте товары из Китая с одной ответственной командой.',
  fr: 'Achetez, contrôlez et expédiez vos produits de Chine avec une seule équipe responsable.',
  es: 'Compre, inspeccione y envíe productos comerciales desde China con un solo equipo responsable.',
  ar: 'اشترِ وافحص واشحن المنتجات التجارية من الصين مع فريق واحد مسؤول.',
  pt: 'Encontre, inspecione e exporte produtos comerciais da China com uma equipe responsável.',
  tr: 'Çin’den ticari ürünleri tek bir sorumlu ekiple bulun, denetleyin ve gönderin.',
};

const howWeWorkStaticCopy: Record<string, { eyebrow: string; title: string; steps: string[]; cta: string }> = {
  en: {
    eyebrow: 'How DDNZ works',
    title: 'One brief. Six accountable checkpoints from supplier search to export handoff.',
    steps: ['Define the buying brief', 'Search and normalize supplier offers', 'Approve samples and specifications', 'Follow production against the approved basis', 'Collect QC evidence at the agreed scope', 'Reconcile cargo and export handoff'],
    cta: 'Start a sourcing brief',
  },
  'zh-cn': {
    eyebrow: 'DDNZ 如何工作',
    title: '一份采购需求，六个责任节点，从供应商搜索到出口交接。',
    steps: ['定义采购需求', '搜索供应商并统一报价口径', '确认样品与规格', '依据确认口径跟进生产', '按约定范围收集验货证据', '核对货物并完成出口交接'],
    cta: '提交采购需求',
  },
  ru: {
    eyebrow: 'Как работает DDNZ',
    title: 'Один бриф. Шесть ответственных этапов — от поставщика до экспортной передачи.',
    steps: ['Определить закупочный бриф', 'Найти и сопоставить предложения', 'Утвердить образец и спецификацию', 'Проследить производство', 'Собрать доказательства QC', 'Сверить груз и передать в экспорт'],
    cta: 'Начать закупочный бриф',
  },
  fr: {
    eyebrow: 'Comment travaille DDNZ',
    title: 'Un brief. Six points de contrôle, de la recherche fournisseur à la transmission export.',
    steps: ['Définir le brief d’achat', 'Rechercher et normaliser les offres', 'Approuver échantillon et spécifications', 'Suivre la production', 'Collecter les preuves QC', 'Rapprocher et transmettre à l’export'],
    cta: 'Démarrer un brief sourcing',
  },
  es: {
    eyebrow: 'Cómo trabaja DDNZ',
    title: 'Un brief. Seis puntos responsables desde la búsqueda del proveedor hasta la entrega de exportación.',
    steps: ['Definir el brief de compra', 'Buscar y normalizar ofertas', 'Aprobar muestras y especificaciones', 'Seguir la producción', 'Recoger evidencia de calidad', 'Conciliar carga y entrega de exportación'],
    cta: 'Iniciar solicitud de compra',
  },
  ar: {
    eyebrow: 'كيف تعمل DDNZ',
    title: 'موجز واحد وست نقاط مسؤولية من البحث عن المورد إلى تسليم التصدير.',
    steps: ['تحديد موجز الشراء', 'البحث وتوحيد عروض الموردين', 'اعتماد العينة والمواصفات', 'متابعة الإنتاج', 'جمع أدلة مراقبة الجودة', 'مطابقة البضاعة وتسليم التصدير'],
    cta: 'ابدأ موجز التوريد',
  },
  pt: {
    eyebrow: 'Como a DDNZ trabalha',
    title: 'Um briefing. Seis pontos de controle da busca do fornecedor à entrega para exportação.',
    steps: ['Definir o briefing de compra', 'Buscar e normalizar ofertas', 'Aprovar amostra e especificações', 'Acompanhar a produção', 'Coletar evidências de QC', 'Conferir a carga e entregar para exportação'],
    cta: 'Iniciar um briefing de sourcing',
  },
  tr: {
    eyebrow: 'DDNZ nasıl çalışır',
    title: 'Tek özet. Tedarikçi aramasından ihracat teslimine altı sorumluluk noktası.',
    steps: ['Satın alma özetini tanımlayın', 'Teklifleri bulun ve standartlaştırın', 'Numune ve şartnameyi onaylayın', 'Üretimi takip edin', 'QC kanıtlarını toplayın', 'Yükü mutabık kılın ve ihracata teslim edin'],
    cta: 'Tedarik özeti başlat',
  },
};

function injectStaticRouteContent(
  htmlContent: string,
  lang: string,
  relPath: string,
  freightServiceStyles: string,
  post?: Record<string, any>,
) {
  if(lang==='en' && '/'+relPath+'/'===smallKitchenPath) return htmlContent.replace('<div id="root"></div>',`<div id="root">${renderToStaticMarkup(createElement(SmallKitchenPlanningContent,{locale:'en'}))}</div>`);
  if(lang==='en' && '/'+relPath+'/'===cafePath) return htmlContent.replace('<div id="root"></div>',`<div id="root">${renderToStaticMarkup(createElement(CafePlanningContent,{locale:'en'}))}</div>`);
  if('/'+relPath===coffeePath){const locale=lang==='zh-cn'?'zh':lang;return htmlContent.replace('<div id="root"></div>',`<div id="root">${renderToStaticMarkup(createElement(CoffeeContent,{locale}))}</div>`);}
  if(relPath==='sourcing/electric-scooter-spare-parts-from-china') return htmlContent.replace(/<script id="schema-jsonld-static-page"[^>]*>[\s\S]*?<\/script>/g,'').replace('</head>',`<script id="schema-jsonld-static-page" type="application/ld+json">${JSON.stringify(partsSchema((lang==='zh-cn'?'zh':lang) as Language)).replace(/</g,'\\u003c')}</script></head>`);
  const merchandisingPath = ('/' + relPath) as keyof typeof merchandisingPages;
  if (merchandisingPages[merchandisingPath]) {
    const locale = (lang === 'zh-cn' ? 'zh' : lang) as MerchandisingLocale;
    const body = renderToStaticMarkup(createElement(MerchandisingContent, {path: merchandisingPath, locale}));
    return htmlContent.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  }
  let staticBody = '';
  const serviceKind = relPath.startsWith('sourcing-services/') ? relPath.split('/')[1] : '';
  const service = serviceCopy[serviceKind as keyof typeof serviceCopy]?.[(lang === 'zh-cn' ? 'zh' : lang) as Language];
  const scenario = lang === 'en' && relPath.startsWith('sourcing/restaurant-kitchen-packages-from-china/') ? allScenarios[relPath.split('/').pop()!] : null;
  if (lang !== 'en' && restaurantPackagePaths.includes('/'+relPath)) {
    const locale=(lang==='zh-cn'?'zh':lang) as PackageLocale;
    const slug=relPath.split('/').length===3?relPath.split('/').pop():undefined;
    const body=renderToStaticMarkup(createElement(LocalizedPackageContent,{locale,slug}));
    return htmlContent.replace('<div id="root"></div>', `<div id="root">${body}</div>`).replace('</head>',`<script type="application/ld+json">${JSON.stringify(packageSchema('/'+relPath,locale)).replace(/</g,'\\u003c')}</script></head>`);
  }
  if(lang !== 'en' && relPath==='screen-protectors/calculator') return htmlContent.replace('<div id="root"></div>',`<div id="root">${renderToStaticMarkup(createElement(LocalizedCalculator,{locale:lang}))}</div>`).replace('</head>',`<script type="application/ld+json">${JSON.stringify(calculatorSchema(lang)).replace(/</g,'\\u003c')}</script></head>`);
  if (lang !== 'en' && ('/'+relPath===filmGuidePath || relPath.startsWith('screen-protectors/guides/') || relPath==='screen-protectors/videos')) {
    const locale=(lang==='zh-cn'?'zh':lang) as FilmGuideLocale;
    const body=renderToStaticMarkup(createElement(FilmGuideContent,{locale,kind:filmGuideKind(relPath)}));
    return htmlContent.replace('<div id="root"></div>',`<div id="root">${body}</div>`).replace('</head>',`<script type="application/ld+json">${JSON.stringify(filmGuideSchema(locale,filmGuideKind(relPath))).replace(/</g,'\\u003c')}</script></head>`);
  }
  if (lang !== 'en' && '/'+relPath===refrigerationPath) {
    const locale=(lang==='zh-cn'?'zh':lang) as RefrigerationLocale;
    const body=renderToStaticMarkup(createElement(RefrigerationContent,{locale}));
    return htmlContent.replace('<div id="root"></div>',`<div id="root">${body}</div>`).replace('</head>',`<script type="application/ld+json">${JSON.stringify(refrigerationSchema(locale)).replace(/</g,'\\u003c')}</script></head>`);
  }
  if(categoryIndex('/'+relPath)>=0){
    const index=categoryIndex('/'+relPath),locale=(lang==='zh-cn'?'zh':lang) as CategoryLanguage;
    const body=renderToStaticMarkup(createElement(AudioCategoryContent,{index,locale}));
    return htmlContent.replace('<div id="root"></div>',`<div id="root">${body}</div>`).replace('</head>',`<script id="schema-jsonld-static-audio-category" type="application/ld+json">${JSON.stringify(audioCategorySchema(index,locale)).replace(/</g,'\\u003c')}</script></head>`);
  }
  if (lang === 'en' && '/'+relPath===audioPath) {
    const body=renderToStaticMarkup(createElement(AudioSpeakersContent));
    return htmlContent.replace('<div id="root"></div>',`<div id="root">${body}</div>`);
  }
  if (lang !== 'en' && '/'+relPath===audioPath) {
    const locale=(lang==='zh-cn'?'zh':lang) as AudioLocale;
    const body=renderToStaticMarkup(createElement(AudioContent,{locale}));
    const collectionSchema = `<script type="application/ld+json">${JSON.stringify(audioSchema(locale)).replace(/</g,'\\u003c')}</script>`;
    // React replaces the prerendered root, including this copy of the Turkish schema.
    if (locale === 'tr') return htmlContent.replace('<div id="root"></div>', `<div id="root">${body}${collectionSchema}</div>`);
    return htmlContent.replace('<div id="root"></div>', `<div id="root">${body}</div>`).replace('</head>', `${collectionSchema}</head>`);
  }
  if (service || scenario) {
    const esc = escapeStaticText;
    const prefix = lang === 'en' ? '' : `/${lang}`;
    if (service) {
      const russianInspection = lang === 'ru' && serviceKind === 'inspection-quality-control';
      const englishSupplier = lang === 'en' && serviceKind === 'supplier-search';
      const breadcrumbItems = englishSupplier ? englishSupplierSearch.breadcrumbs : russianInspection ? russianInspectionBreadcrumbs : lang === 'ru' && serviceKind === 'consolidation-export' ? russianConsolidationBreadcrumbs : undefined;
      const breadcrumbs = breadcrumbItems ? `<nav aria-label="${englishSupplier ? 'Breadcrumb' : 'Путь к странице'}"><ol>${breadcrumbItems.map(({name, path}, index) => index === breadcrumbItems.length - 1
        ? `<li aria-current="page">${esc(name)}</li>`
        : `<li><a href="${path}">${esc(name)}</a></li>`).join('')}</ol></nav>` : '';
      const spanishInspectionQuote = lang === 'es' && serviceKind === 'inspection-quality-control'
        ? '/es/get-a-quote/?leadGoal=Supplier+Inspection+%26+Consolidation&source=quality_control_service&industry=Other'
        : '';
      const inspectionScope = spanishInspectionQuote
        ? renderToStaticMarkup(createElement(SpanishInspectionScope, { quoteHref: spanishInspectionQuote }))
        : '';
      const brief = englishSupplier ? `<p>${esc(englishSupplierSearch.brief)}</p><a href="${englishSupplierSearch.rangePath}">${esc(englishSupplierSearch.rangeLabel)}</a>` : russianInspection ? `<p>${esc(russianInspectionBrief)}</p>` : '';
      staticBody = `<main class="mx-auto max-w-5xl px-4 py-16" lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">${breadcrumbs}<p>${esc(service.eyebrow)}</p><h1>${esc(service.title)}</h1><p>${esc(service.intro)}</p>${brief}${inspectionScope}<h2>${esc(service.useTitle)}</h2><ul>${service.useCases.map(v=>`<li>${esc(v)}</li>`).join('')}</ul><h2>${esc(service.outputTitle)}</h2><ul>${service.outputs.map(v=>`<li>${esc(v)}</li>`).join('')}</ul><h2>${esc(service.sequenceTitle)}</h2><ol>${service.sequence.map(v=>`<li><h3>${esc(v.title)}</h3><p>${esc(v.body)}</p></li>`).join('')}</ol><h2>${esc(service.boundaryTitle)}</h2><p>${esc(service.boundary)}</p><a href="${esc(spanishInspectionQuote || `${prefix}/get-a-quote/`)}">${esc(service.cta)}</a></main>`;
    } else {
      staticBody = `<main class="mx-auto max-w-5xl px-4 py-16" lang="en"><p>${esc(scenario.status)}</p><h1>${esc(scenario.tab)} kitchen equipment package from China</h1><p>Source a ${esc(scenario.tab.toLowerCase())} kitchen equipment package from China around your menu, floor plan and utility requirements. ${esc(scenario.title)}</p><p>${esc(scenario.summary)}</p><h2>Equipment groups</h2><ul>${scenario.equipment.map(v=>`<li>${esc(v[1])}: ${esc(v[3] || v[2])}</li>`).join('')}</ul><h2>Utility review</h2><ul>${scenario.utilities.map(v=>`<li>${esc(v)}</li>`).join('')}</ul><p>Final loads, connection points, fire, MEP and authority drawings require selected models, a measured site and local professional approval.</p><a href="/sourcing/restaurant-kitchen-packages-from-china/">Compare restaurant kitchen packages from China</a><p><a href="/get-a-quote/?leadGoal=Product+Sourcing">Request a package sourcing quote</a></p></main>`;
    }
    if (scenario && relPath.endsWith('/bakery-pastry')) {
      const frontCounter = renderToStaticMarkup(createElement(BakeryFrontCounter));
      staticBody = staticBody.replace('<p><a href="/get-a-quote/', frontCounter + '<p id="package-rfq"><a href="/get-a-quote/');
    }
    return htmlContent.replace('<div id="root"></div>', `<div id="root">${staticBody}</div>`);
  }
  if (foodProcessingRoutes.includes('/' + relPath)) {
    const locale = (lang === 'zh-cn' ? 'zh' : lang) as FoodLocale;
    const page = lang === 'en' ? foodPage('/' + relPath) : localizedFoodPage('/' + relPath,locale);
    const body = lang === 'en' ? renderToStaticMarkup(createElement(FoodProcessingContent, { page })) : renderToStaticMarkup(createElement(LocalizedFoodContent, {page,locale}));
    const css = fs.readFileSync(path.resolve('src/features/food-processing/food-processing.css'), 'utf8');
    const schema = JSON.stringify(lang === 'en' ? foodPageSchema(page) : localizedFoodSchema(page,locale)).replace(/</g, '\\u003c');
    return htmlContent.replace(/<script id="schema-jsonld-static-page"[^>]*>[\s\S]*?<\/script>/g, '').replace('</head>', `<style>${css}</style><script id="schema-jsonld-static-page" type="application/ld+json">${schema}</script></head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  }
  if (relPath===ddpPath || freightReleasePaths.includes(relPath) || modernizedFreightServicePaths.some(path => path === relPath)) {
    const language = (lang === 'zh-cn' ? 'zh' : lang) as Language;
    const body = renderToStaticMarkup(createElement(FreightReleaseContent, {path: relPath, language}));
    const schema = JSON.stringify(freightServiceSchema(relPath, language, freightReleaseMetadata(relPath, language))).replace(/</g, '\\u003c');
    return htmlContent.replace(/<script id="schema-jsonld-static-page"[^>]*>[\s\S]*?<\/script>/g, '').replace('</head>', freightServiceStyles+'<script id="schema-jsonld-static-page" type="application/ld+json">'+schema+'</script></head>').replace('<div id="root"></div>', '<div id="root" dir="'+(lang === 'ar' ? 'rtl' : 'ltr')+'">'+body+'</div>');
  }
  if (relPath === 'services/dangerous-goods-shipping-from-china' || (relPath === 'services/sea-freight' && ['ru','fr','ar','pt','tr'].includes(lang))) {
    const content = relPath === 'services/sea-freight'
      ? renderToStaticMarkup(createElement(SeaInternationalContent,{locale:lang as LclExtraLocale}))
      : ['en','zh-cn','es'].includes(lang)
        ? renderToStaticMarkup(createElement(DangerousGoodsOriginalContent,{lang:lang === 'zh-cn' ? 'zh' : lang as 'en'|'es'}))
        : renderToStaticMarkup(createElement(DgInternationalContent,{locale:lang as LclExtraLocale}));
    const css = fs.readdirSync(path.resolve('dist/assets')).find(file => /^freight-.*\.css$/.test(file));
    if (css) htmlContent = htmlContent.replace('</head>', `<link rel="stylesheet" href="/assets/${css}"></head>`);
    return htmlContent.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
  }
  if (relPath === 'services/lcl-shipping-from-china' && ['en','zh-cn','ru','fr','es','ar','pt','tr'].includes(lang)) {
    const content = ['en','zh-cn','es'].includes(lang) ? renderToStaticMarkup(createElement(LclContent, { locale: lang === 'zh-cn' ? 'zh' : lang as 'en' | 'es' })) : renderToStaticMarkup(createElement(LclInternationalContent, {locale: lang as LclExtraLocale}));
    const css = fs.readdirSync(path.resolve('dist/assets')).find(file => /^freight-.*\.css$/.test(file));
    if (css) htmlContent = htmlContent.replace('</head>', `<link rel="stylesheet" href="/assets/${css}"></head>`);
    return htmlContent.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
  }
  if (isCandidate(relPath.replace('shipping-from-china-to-',''))) {
    const body=renderToStaticMarkup(createElement(CandidateContent,{country:relPath.replace('shipping-from-china-to-','') as import('../src/features/freight/candidate-markets/model').CandidateCountry,locale:candidateLocale(lang)!,initialRates:candidateRateRows}));
    for(const css of fs.readdirSync(path.resolve('dist/assets')).filter(f=>/^(?:freight|CandidatePage|gulf-stories|candidate)-.*\.css$/.test(f)))if(!htmlContent.includes('/assets/'+css))htmlContent=htmlContent.replace('</head>',`<link rel="stylesheet" href="/assets/${css}"></head>`);
    return htmlContent.replace('<div id="root"></div>','<div id="root">'+body+'</div>');
  }
  if (isNewMarket(relPath.replace('shipping-from-china-to-',''))) {
    const body=renderToStaticMarkup(createElement(NewMarketContent,{country:relPath.replace('shipping-from-china-to-','') as import('../src/features/freight/new-markets/model').NewMarket,locale:(lang==='zh-cn'?'zh':lang) as NewMarketLocale}));
    for(const css of fs.readdirSync(path.resolve('dist/assets')).filter(f=>/^(?:freight|NewMarketFreightPage|market-preparation)-.*\.css$/.test(f)))if(!htmlContent.includes('/assets/'+css))htmlContent=htmlContent.replace('</head>',`<link rel="stylesheet" href="/assets/${css}"></head>`);
    return htmlContent.replace('<div id="root"></div>','<div id="root">'+body+'</div>');
  }
  const latinDoorMarket=relPath.replace('shipping-from-china-to-','');
  if (isLatinDoorMarket(latinDoorMarket)) {
    const body=renderToStaticMarkup(createElement(EcuadorContent,{market:latinDoorMarket,locale:candidateLocale(lang)!,initialRates:candidateRateRows}));
    for(const css of fs.readdirSync(path.resolve('dist/assets')).filter(f=>/^(?:freight|EcuadorFreightPage|market-preparation|gulf-stories|candidate)-.*\.css$/.test(f))) if(!htmlContent.includes('/assets/'+css))htmlContent=htmlContent.replace('</head>',`<link rel="stylesheet" href="/assets/${css}"></head>`);
    return htmlContent.replace('<div id="root"></div>', '<div id="root">'+body+'</div>');
  }
  if (relPath === 'shipping-from-china-to-brazil' && lang === 'pt') {
    return htmlContent.replace('<div id="root"></div>', '<div id="root">'+renderToStaticMarkup(createElement(BrazilPortugueseContent))+'</div>');
  }
  if (relPath.startsWith('shipping-from-china-to-') && !['shipping-from-china-to-ghana','shipping-from-china-to-india','shipping-from-china-to-bangladesh','shipping-from-china-to-pakistan','shipping-from-china-to-qatar','shipping-from-china-to-oman','shipping-from-china-to-nigeria','shipping-from-china-to-peru'].includes(relPath) && countryNames[relPath.replace('shipping-from-china-to-','')] && (lang === 'pt' || lang === 'tr')) {
    return htmlContent.replace('<div id="root"></div>', '<div id="root">'+renderToStaticMarkup(createElement(InternationalCountryContent,{country:relPath.replace('shipping-from-china-to-',''),locale:lang}))+'</div>');
  }
  const freightRegion = relPath.replace('shipping-from-china-to-', '') as RegionId;
  const isFreightRegion = Object.prototype.hasOwnProperty.call(regions, freightRegion) && ['zh-cn', 'en', 'es', 'ru', 'fr', 'ar', 'pt', 'tr'].includes(lang);
  const isCentralAsiaOverview = relPath === 'shipping-from-china-to-central-asia' && ['zh-cn', 'en', 'es', 'ru', 'fr', 'ar', 'pt', 'tr'].includes(lang);
  const buyerGuide = buyerGuideForPath(`/${relPath}`);

  const mobilePage = mobilePageForPath(`/${relPath}`);
  if (isFreightRegion || isCentralAsiaOverview || (relPath === 'services/sea-freight' && ['zh-cn', 'en', 'es'].includes(lang))) {
    const freightLocale = lang === 'zh-cn' ? 'zh' : lang as 'en' | 'es' | 'ru' | 'fr' | 'ar' | 'pt' | 'tr';
    staticBody = isFreightRegion ? renderToStaticMarkup(createElement(RegionContent, { region: freightRegion, locale: freightLocale })) : isCentralAsiaOverview ? renderToStaticMarkup(createElement(CentralAsiaOverviewContent, { locale: freightLocale })) : renderToStaticMarkup(createElement(SeaFreightContent, { locale: freightLocale as 'en' | 'zh' | 'es' }));
    const freightCss = fs.readdirSync(path.resolve('dist/assets')).find(file => /^freight-.*\.css$/.test(file));
    const mapCss = fs.readdirSync(path.resolve('dist/assets')).find(file => /^FreightRouteMap-.*\.css$/.test(file));
    const stylesheetLinks = [freightCss, mapCss].filter(Boolean).map(file => `<link rel="stylesheet" href="/assets/${file}">`).join('');
    if (stylesheetLinks) htmlContent = htmlContent.replace('</head>', `${stylesheetLinks}</head>`);
  } else if (['sourcing/outdoor-products-from-china','portable-power/selection-guide','sourcing/portable-compressor-fridges-from-china','sourcing/portable-air-conditioners-from-china'].includes(relPath)) {
    const ac=relPath==='sourcing/portable-air-conditioners-from-china',guide=relPath==='portable-power/selection-guide',fridge=relPath==='sourcing/portable-compressor-fridges-from-china';
    staticBody = renderToStaticMarkup(createElement((ac||fridge)&&lang!=='en'?LocalizedCoolingContent:ac?PortableAcContent:fridge?PortableFridgeContent:guide?PowerGuideContent:OutdoorContent, {locale: lang,kind:ac?'ac':'fridge'}));
    // Start the route bundle with the document and style the server-rendered
    // content before the client router mounts the interactive page.
    const routeAssets = fs.readdirSync(path.resolve('dist/assets'))
      .filter(name => /^(?:OutdoorPage-[\w-]+\.(?:js|css)|(?:supplements|electric-mobility)-[\w-]+\.css)$/.test(name));
    const routeLinks = routeAssets.map(name => name.endsWith('.css')
      ? `<link rel="stylesheet" crossorigin href="/assets/${name}">`
      : `<link rel="modulepreload" crossorigin href="/assets/${name}">`).join('\n');
    htmlContent = htmlContent.replace('</head>', `${routeLinks}\n</head>`);
    htmlContent = htmlContent.replace(/<script id="schema-jsonld-static-page"[^>]*>[\s\S]*?<\/script>/g, '');
    htmlContent = htmlContent.replace('</head>', `<script id="schema-jsonld-static-page" type="application/ld+json">${JSON.stringify((ac?acMetadata(lang):fridge?fridgeMetadata(lang):guide?powerGuideMetadata(lang):outdoorMetadata(lang)).schema).replace(/</g, '\\u003c')}</script></head>`);
  } else if (mobilePage) {
    staticBody = renderToStaticMarkup(createElement(MobileContent, {pageId: mobilePage.id, locale: lang}));
    htmlContent = htmlContent.replace(/<script id="schema-jsonld-static-page"[^>]*>[\s\S]*?<\/script>/g, '');
    htmlContent = htmlContent.replace('</head>', `<script id="schema-jsonld-static-page" type="application/ld+json">${JSON.stringify(mobileMetadata(mobilePage.id, lang).schema).replace(/</g, '\\u003c')}</script></head>`);
  } else if (buyerGuide) {
    staticBody = renderToStaticMarkup(createElement(BuyerGuideContent, { guide: buyerGuide, locale: lang }));
    htmlContent = htmlContent.replace(/<script id="schema-jsonld-static-page"[^>]*>[\s\S]*?<\/script>/g, '');
    htmlContent = htmlContent.replace('</head>', `<script id="schema-jsonld-static-page" type="application/ld+json">${JSON.stringify(buyerSchema(buyerGuide, lang)).replace(/</g, '\\u003c')}</script></head>`);
  } else if (relPath === '' || relPath === 'insights') {
    const direction = lang === 'ar' ? 'rtl' : 'ltr';
    const translationKey = lang === 'zh-cn' ? 'zh' : lang;
    const localizedCopy = translations[translationKey as keyof typeof translations] || translations.en;
    const heading = relPath === ''
      ? homeStaticHeadlines[lang] || homeStaticHeadlines.en
      : localizedCopy.insights.hubTitle;
    const body = relPath === ''
      ? seoDataMatrix[''][lang]?.desc || seoDataMatrix[''].en.desc
      : localizedCopy.insights.hubSubtitle;
    const fallbackType = relPath === '' ? 'home' : 'insights';
    staticBody = `
      <main class="mx-auto max-w-5xl px-4 py-16 sm:px-6" dir="${direction}" data-static-fallback="${fallbackType}">
        <h1 class="text-4xl font-black leading-tight text-slate-950">${escapeStaticText(heading)}</h1>
        <p class="mt-5 text-lg leading-8 text-slate-700">${escapeStaticText(body)}</p>
      </main>`;
  } else if (relPath.startsWith('blog/') && post) {
    const article = post as BlogPost;
    const locale = readingLocale(lang);
    const ui = articleUi[locale as keyof typeof articleUi] || articleUi.en;
    const prefix = locale === 'en' || locale === 'id' || locale === 'pl' ? '' : `/${locale === 'zh' ? 'zh-cn' : locale}`;
    staticBody = renderToStaticMarkup(createElement(ArticleReadingContent, {
      post: article, language: locale,
      articleHtml: { __html: addEgyptFreightArticleLink(post.slug, addGulfRefrigerationSelection(post.slug, addSpanishCaseQuote(post.slug, addLatinAmericaFreightTiming(post.slug, addAlibabaBuyingGuidance(post.slug, addPrivacyBuyingLinks(post.slug, normalizeQuoteHtml(normalizeNotionLinks(post.content || '')))))))) },
      primaryCta: buildPrimaryCta(article, prefix, ui),
      discovery: kitchenArticleDiscovery[post.slug || ''] || mobileArticleDiscovery[post.slug || ''],
    }));
  } else if (relPath === 'sourcing/commercial-kitchen-equipment-from-china' && lang !== 'en') {
    const meta = getLocalizedKitchenMetadata(lang);
    staticBody = renderToStaticMarkup(createElement(LocalizedKitchenContent, { locale: lang })) + renderToStaticMarkup(createElement(BuyerGuideLinks, { group: 'kitchen', locale: lang }));
    htmlContent = htmlContent.replace(/<script id="schema-jsonld-static-page"[^>]*>[\s\S]*?<\/script>/g, '');
    htmlContent = htmlContent.replace('</head>', `<script id="schema-jsonld-static-page" type="application/ld+json">${JSON.stringify(meta.structuredData).replace(/</g, '\\u003c')}</script></head>`);
  } else if (['screen-protectors', 'screen-protectors/compare'].includes(relPath) && lang !== 'en') {
    const page = relPath.endsWith('/compare') ? 'compare' : 'home';
    const meta = localizedScreenProtectorMetadata(lang, page);
    staticBody = renderToStaticMarkup(createElement(LocalizedScreenProtectorContent, { locale: lang, page })) + renderToStaticMarkup(createElement(BuyerGuideLinks, { group: 'phone', locale: lang }));
    htmlContent = htmlContent.replace(/<script id="schema-jsonld-static-page"[^>]*>[\s\S]*?<\/script>/g, '');
    htmlContent = htmlContent.replace('</head>', `<script id="schema-jsonld-static-page" type="application/ld+json">${JSON.stringify(meta.schema).replace(/</g, '\\u003c')}</script></head>`);
  } else if (relPath === 'sourcing/commercial-kitchen-equipment-from-china' && lang === 'en') {
    staticBody = renderKitchenStaticContent(kitchenProducts, kitchenLaunch,
      renderToStaticMarkup(createElement(KitchenPurchaseStart)));
    staticBody = staticBody.replace('<h2 id="commercial-kitchen-list">',
      heading => renderToStaticMarkup(createElement(KitchenManufacturing)) + heading);
    htmlContent = htmlContent.replace(/<script id="schema-jsonld-static-page"[^>]*>[\s\S]*?<\/script>/, `<script id="schema-jsonld-static-page" type="application/ld+json">${JSON.stringify(kitchenStructuredData(kitchenLaunch)).replace(/</g, '\\u003c')}</script>`);
  } else if (relPath === inductionRelPath || relPath === hotCookingRelPath || cookingSelectionRelPaths.includes(relPath)) {
    const hotCooking = relPath === hotCookingRelPath;
    const selectionGroup = cookingSelectionGroup('/' + relPath);
    const locale = (lang === 'zh-cn' ? 'zh' : lang) as InductionLocale;
    staticBody = hotCooking
      ? renderToStaticMarkup(createElement(ChineseCookingContent, { page: zhHotCookingPage }))
      : selectionGroup ? renderToStaticMarkup(createElement(CookingSelectionContent, { group: selectionGroup, locale }))
        : renderToStaticMarkup(createElement(InductionCookingContent, { locale }));
    const schema = JSON.stringify(hotCooking ? chineseCookingSchema(zhHotCookingPage) : selectionGroup ? cookingSelectionSchema(selectionGroup, locale) : inductionPageSchema(locale)).replace(/</g, '\\u003c');
    htmlContent = htmlContent.replace(/<script id="schema-jsonld-static-page"[^>]*>[\s\S]*?<\/script>/g, '');
    htmlContent = htmlContent.replace('</head>', `<script id="schema-jsonld-static-page" type="application/ld+json">${schema}</script></head>`);
  } else if (kitchenCategories.some(category => category.path === `/${relPath}/`)) {
    const category = kitchenCategories.find(category => category.path === `/${relPath}/`)!;
    const locale=(lang==='zh-cn'?'zh':lang) as CategoryLocale;
    staticBody = lang==='en' ? renderToStaticMarkup(createElement(KitchenCategoryContent, { category })) : renderToStaticMarkup(createElement(LocalizedCategoryContent,{category,locale}));
    const schema = `<script id="schema-jsonld-static-page" type="application/ld+json">${JSON.stringify(lang==='en'?kitchenCategorySchema(category):translatedCategorySchema(category,locale)).replace(/</g, '\\u003c')}</script>`;
    htmlContent = htmlContent.replace(/<script id="schema-jsonld-static-page"[^>]*>[\s\S]*?<\/script>/g, '');
    htmlContent = htmlContent.replace('</head>', `${schema}</head>`);
  } else if (relPath === 'how-we-work') {
    const processCopy = howWeWorkStaticCopy[lang] || howWeWorkStaticCopy.en;
    const processSeo = seoDataMatrix['how-we-work'][lang] || seoDataMatrix['how-we-work'].en;
    const direction = lang === 'ar' ? 'rtl' : 'ltr';
    const quotePrefix = lang === 'en' ? '' : `/${lang}`;
    staticBody = `
      <main class="mx-auto max-w-5xl px-4 py-16 sm:px-6" dir="${direction}" data-static-fallback="how-we-work">
        <p class="text-xs font-black uppercase tracking-wider text-purple-800">${escapeStaticText(processCopy.eyebrow)}</p>
        <h1 class="mt-4 text-4xl font-black leading-tight text-slate-950">${escapeStaticText(processCopy.title)}</h1>
        <p class="mt-5 text-lg leading-8 text-slate-700">${escapeStaticText(processSeo.desc)}</p>
        <figure class="mt-8">
          <img src="/media/process/brief-spec-discussion-poster.webp" alt="${escapeStaticText(processCopy.eyebrow)}" width="720" height="1280" />
        </figure>
        <section class="mt-10">
          <h2 class="text-2xl font-black text-slate-950">${escapeStaticText(processCopy.eyebrow)}</h2>
          <ol class="mt-4 list-decimal space-y-2 pl-6">${processCopy.steps.map((item) => `<li>${escapeStaticText(item)}</li>`).join('')}</ol>
        </section>
        <p class="mt-8"><a href="${canonicalSitePath(`${quotePrefix}/get-a-quote`)}?leadGoal=Product+Sourcing&amp;source=how_we_work">${escapeStaticText(processCopy.cta)}</a></p>
      </main>`;
  } else {
    const sourcing = sourcingStaticContent[relPath];
    if (sourcing && lang === 'en') {
      staticBody = `
        <main class="mx-auto max-w-5xl px-4 py-16 sm:px-6" data-static-fallback="sourcing">
          <p class="text-xs font-black uppercase tracking-wider text-amber-700">${escapeStaticText(sourcing.eyebrow)}</p>
          <h1 class="mt-4 text-4xl font-black leading-tight text-slate-950">${escapeStaticText(sourcing.title)}</h1>
          <p class="mt-5 text-lg leading-8 text-slate-700">${escapeStaticText(sourcing.intro)}</p>
          <figure class="mt-8">
            <img src="${escapeStaticText(sourcing.image)}" alt="${escapeStaticText(sourcing.imageAlt)}" width="1200" height="675" />
          </figure>
          <p class="mt-8 leading-7 text-slate-700">${escapeStaticText(sourcing.definition)}</p>
          <section class="mt-10">
            <h2 class="text-2xl font-black text-slate-950">Product scope</h2>
            <ul class="mt-4 list-disc space-y-2 pl-6">${sourcing.products
              .map((item) => `<li>${escapeStaticText(item)}</li>`)
              .join('')}</ul>
          </section>
          <section class="mt-10">
            <h2 class="text-2xl font-black text-slate-950">Evidence-based control plan</h2>
            <p class="mt-4 leading-7 text-slate-700">${escapeStaticText(sourcing.controls)}</p>
          </section>
          <section class="mt-10">
            <h2 class="text-2xl font-black text-slate-950">Working sequence</h2>
            <ol class="mt-4 list-decimal space-y-2 pl-6">${sourcing.workflow
              .map((item) => `<li>${escapeStaticText(item)}</li>`)
              .join('')}</ol>
          </section>
          <section class="mt-10">
            <h2 class="text-2xl font-black text-slate-950">Start with a scoped request</h2>
            <p class="mt-4 leading-7 text-slate-700">${escapeStaticText(sourcing.request)}</p>
            <p class="mt-6"><a href="${escapeStaticText(canonicalSitePath(sourcing.quoteHref))}">Submit the sourcing brief</a></p>
          </section>
        </main>`;
    }
  }

  if (['shipping-from-china-to-uae','shipping-from-china-to-nigeria','shipping-from-china-to-mexico','shipping-from-china-to-ghana'].includes(relPath) && ['en','zh-cn','es'].includes(lang)) {
    staticBody = renderToStaticMarkup(createElement(relPath.endsWith('-ghana') ? GhanaContent : relPath.endsWith('-mexico') ? MexicoContent : relPath.endsWith('-nigeria') ? NigeriaContent : UaeContent, {locale:lang === 'zh-cn' ? 'zh' : lang as 'en' | 'es'}));
    const css = fs.readdirSync(path.resolve('dist/assets')).find(file => /^freight-.*\.css$/.test(file));
    if (css) htmlContent = htmlContent.replace('</head>', `<link rel="stylesheet" href="/assets/${css}"></head>`);
  }
  if (['ghana','india','bangladesh','pakistan'].some(c=>relPath===`shipping-from-china-to-${c}`)) {
    staticBody=renderToStaticMarkup(createElement(UsedGoodsContent,{country:relPath.replace('shipping-from-china-to-','') as UsedGoodsCountry,locale:(lang==='zh-cn'?'zh':lang) as Parameters<typeof usedGoodsMetadata>[1]}));
    for (const css of fs.readdirSync(path.resolve('dist/assets')).filter(file=>/^(freight|gulf-stories|UsedGoodsPage)-.*\.css$/.test(file))) htmlContent=htmlContent.replace('</head>',`<link rel="stylesheet" href="/assets/${css}"></head>`);
  }
  if (['shipping-from-china-to-nigeria','shipping-from-china-to-peru'].includes(relPath)) {
    staticBody = renderToStaticMarkup(createElement(MarketFreightContent, {country: relPath.endsWith('-peru') ? 'peru' : 'nigeria',locale:(lang==='zh-cn'?'zh':lang) as Parameters<typeof marketMetadata>[1]}));
    for (const css of fs.readdirSync(path.resolve('dist/assets')).filter(file => /^(freight|gulf-stories|market-stories|MarketFreightPage)-.*\.css$/.test(file))) htmlContent = htmlContent.replace('</head>', `<link rel="stylesheet" href="/assets/${css}"></head>`);
  }
  if (['en', 'zh-cn', 'es'].includes(lang) && relPath === 'services/dangerous-goods-shipping-from-china') {
    const specialist = relPath.startsWith('services/');
    const locale = lang === 'zh-cn' ? 'zh' : lang as 'en' | 'es';
    const evidence = renderToStaticMarkup(createElement(NewFreightEvidence, { locale, specialist, uaeOnly: !specialist }));
    const meta = seoDataMatrix[relPath]?.[lang];
    if (staticBody) staticBody = staticBody.replace('</main>', `${evidence}</main>`);
    else staticBody = `<main><h1>${escapeStaticText(meta?.title || (specialist ? 'Dangerous goods shipping' : 'Shipping from China to UAE'))}</h1>${evidence}</main>`;
    const css = fs.readdirSync(path.resolve('dist/assets')).find(file => /^freight-.*\.css$/.test(file));
    if (css) htmlContent = htmlContent.replace('</head>', `<link rel="stylesheet" href="/assets/${css}"></head>`);
  }
  if (relPath === 'shipping-from-china-to-brazil' && ['en','zh-cn'].includes(lang)) {
    staticBody = renderToStaticMarkup(createElement(BrazilCountryContent,{locale:lang==='zh-cn'?'zh':'en'}));
    for (const css of fs.readdirSync(path.resolve('dist/assets')).filter(file=>/^(freight|gulf-stories|market-stories|MarketFreightPage|BrazilCountryPage)-.*\.css$/.test(file))) {
      if (!htmlContent.includes(`/assets/${css}`)) htmlContent=htmlContent.replace('</head>',`<link rel="stylesheet" href="/assets/${css}"></head>`);
    }
  }
  if (relPath === 'shipping-from-china-to-brazil' && lang === 'es') return htmlContent;
  const articleDiscovery = lang === 'en' && relPath.startsWith('blog/') ? kitchenArticleDiscovery[relPath.slice(5)] || mobileArticleDiscovery[relPath.slice(5)] : undefined;
  if (articleDiscovery) {
    const links = `<section><h2>${escapeStaticText(articleDiscovery.heading || 'Compare equipment for your next order')}</h2>${articleDiscovery.links.map(item => `<p><a href="${escapeStaticText(item.href)}">${escapeStaticText(item.label)}</a></p>`).join('')}</section>`;
    staticBody = staticBody.replace('</main>', `${links}</main>`);
  }
  if (lang === 'en' && relPath === 'refrigeration-equipment') {
    staticBody = staticBody.replace('</main>', renderToStaticMarkup(createElement(RefrigerationModelCatalogue)) + renderToStaticMarkup(createElement(RefrigerationMerchandising)) + renderToStaticMarkup(createElement(EquipmentBuyingSupport,{family:'refrigeration'})) + '</main>');
    const production = `<section id="refrigeration-evidence" class="mt-10"><h2>From the production line to the packing floor.</h2><p>Watch a short clip from an ice-maker production line.</p><figure><video controls playsinline preload="none" poster="/images/product-showcase/refrigeration/ice-maker-line-source.webp" aria-label="Ice maker production line video" style="width:100%;max-height:500px;background:#132943"><source src="/media/process/kitchen-production.mp4" type="video/mp4"><a href="/media/process/kitchen-production.mp4">Open the production video</a></video><figcaption>Ice maker production line · 9-second video</figcaption></figure><h3>Choosing a cabinet</h3><p>Confirm the selected model, cooling performance, service access and transport packaging with your quotation.</p></section>`;
    staticBody = staticBody.replace('</main>', production + '</main>');
    staticBody = staticBody.replace('</main>', renderRefrigerationEntry() + '</main>');
  }
  if (lang === 'en' && ['', 'insights', 'products'].includes(relPath)) {
    const guides = `<section lang="en"><h2>Explore before you order</h2><p>Compare products, understand the price and bring a clearer brief to your supplier.</p><h3>Commercial kitchen equipment</h3><p><a href="/sourcing/commercial-kitchen-equipment-from-china/#commercial-kitchen-equipment">Compare equipment</a> · <a href="/sourcing/commercial-kitchen-equipment-from-china/#commercial-kitchen-benchmarks">Plan your margin</a></p><h3>Screen protectors</h3><p><a href="/screen-protectors/compare/">Compare screen protectors</a> · <a href="/screen-protectors/guides/price-differences/">Why prices differ</a></p></section>`;
    staticBody = staticBody.replace('</main>', guides + '</main>');
  }
  if (['es', 'ar'].includes(lang) && ['', 'insights'].includes(relPath)) {
    const copy = buyerLocales[lang];
    const entries = `<section lang="${lang}"><h2>${escapeStaticText(copy.range)}</h2><p><a href="${localizedProductPath('/sourcing/commercial-kitchen-equipment-from-china', lang)}">${escapeStaticText(copy.kitchen)}</a> · <a href="${localizedProductPath('/screen-protectors/compare', lang)}">${escapeStaticText(copy.phone)}</a></p></section>`;
    staticBody = staticBody.replace('</main>', `${entries}</main>`);
  }
  if (lang === 'en' && relPath === 'products') {
    const foodLinks = '<section><h2>Food processing machinery and equipment packages</h2><p><a href="/sourcing/food-processing-machinery-from-china/">Compare food processing machinery and wholesale prices</a></p>' + foodProcessingRoutes.slice(1).map(route => `<p><a href="${route}/">${escapeStaticText(foodPage(route).title)}</a></p>`).join('') + '</section>';
    staticBody = staticBody.replace('</main>', foodLinks + '</main>');
  }
  if (lang === 'en' && '/'+relPath === audioPath) {
    staticBody = staticBody.replace('</main>', renderToStaticMarkup(createElement(AudioCategoryLinks)) + renderToStaticMarkup(createElement(AudioAssortments)) + renderToStaticMarkup(createElement(ProductSeries,{family:'speaker'})) + renderToStaticMarkup(createElement(StartupBuyingContent, {kind:'audio',locale:'en'}))+'</main>');
  }
  if (!staticBody) return htmlContent;
  if (lang === 'en' && relPath === 'sourcing/restaurant-kitchen-packages-from-china') {
    staticBody = staticBody.replace('</main>', renderKitchenEntry() + '</main>');
  }
  return htmlContent.replace('<div id="root"></div>', `<div id="root">${staticBody}</div>`);
}

function run() {
  console.log('🚀 Starting Multilingual SEO static pages compile-time pre-renderer...');

  if (!fs.existsSync(sourceHtmlPath)) {
    console.error(`❌ Source HTML not found at: ${sourceHtmlPath}. Please run "npm run build" first.`);
    process.exit(1);
  }

  // Read base built HTML
  const originalHtml = fs.readFileSync(sourceHtmlPath, 'utf-8');
  const manifest = JSON.parse(fs.readFileSync(path.join(distDir, '.vite/manifest.json'), 'utf-8')) as Record<
    string, { file: string; name?: string; imports?: string[]; css?: string[] }
  >;

  const navigation = navigationStyles(manifest, distDir);
  const serviceStyles = manifest['src/pages/FreightReleasePage.tsx']?.css;
  if (!serviceStyles?.length) throw new Error('Missing initial freight service styles');
  const freightServiceStyles = serviceStyles.map(file => `<link rel="stylesheet" href="/${file}">`).join('');

  const basePaths = [
    ...Object.keys(merchandisingPages).map(path => ({path:path.slice(1),priority:'0.8',changefreq:'monthly',languages:overviewLanguages})),
    {path:'sourcing/electric-utility-vehicles-from-china',priority:'0.8',changefreq:'monthly',languages:overviewLanguages},
    {path:'sourcing/electric-tricycles-from-china',priority:'0.8',changefreq:'monthly',languages:overviewLanguages},
    {path:'sourcing/portable-power-stations-from-china',priority:'0.8',changefreq:'monthly',languages:overviewLanguages},
    {path:'sourcing/electric-bicycles-from-china',priority:'0.8',changefreq:'monthly',languages:overviewLanguages},
    {path:'sourcing/home-energy-storage-from-china',priority:'0.8',changefreq:'monthly',languages:overviewLanguages},
    {path:'sourcing/electric-scooter-spare-parts-from-china',priority:'0.8',changefreq:'monthly',languages:overviewLanguages},
    {path:'sourcing/electric-scooters-from-china',priority:'0.8',changefreq:'monthly',languages:overviewLanguages},
    { path: 'about', priority: '0.7', changefreq: 'monthly', languages: ['en','zh-cn','es','fr','pt','ru','tr','ar'] },
    {path:'screen-protectors/calculator',priority:'0.8',changefreq:'monthly',languages:overviewLanguages.filter(l=>l!=='en')},
    ...['screen-protectors/guides','screen-protectors/guides/price-differences','screen-protectors/guides/curved-glass','screen-protectors/videos'].map(path=>({path,priority:'0.8',changefreq:'monthly',languages:overviewLanguages.filter(l=>l!=='en')})),
    ...foodProcessingRoutes.map(route => ({path:route.slice(1),priority:'0.8',changefreq:'monthly',languages:foodLanguages})),
    ...mobilePages.map(page => ({path:page.path.slice(1),priority:'0.9',changefreq:'monthly',languages:[...overviewLanguages]})),
    ...['screen-protectors','screen-protectors/compare'].map(path => ({ path, priority: '0.8', changefreq: 'monthly', languages: overviewLanguages.filter(l=>l!=='en') })),
    ...buyerGuides.map(guide => ({ path: guide.path.slice(1), priority: '0.8', changefreq: 'monthly', languages: overviewLanguages })),
    ...cookingSelectionRelPaths.map(path => ({ path, priority: '0.8', changefreq: 'monthly', languages: overviewLanguages })),
    { path: inductionRelPath, priority: '0.8', changefreq: 'monthly', languages: overviewLanguages },
    { path: hotCookingRelPath, priority: '0.8', changefreq: 'monthly', languages: ['zh-cn'] },
    ...kitchenCategories.map(category => ({ path: category.path.replace(/^\/|\/$/g, ''), priority: '0.8', changefreq: 'monthly', languages: overviewLanguages })),
    { path: '', priority: '1.0', changefreq: 'weekly', languages: ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr'] },
    { path: 'how-we-work', priority: '0.9', changefreq: 'monthly', languages: ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr'] },
    { path: 'insights', priority: '0.8', changefreq: 'weekly', languages: ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr'] },
    { path: ddpPath, priority: '0.8', changefreq: 'monthly', languages: ['en','zh-cn','es','fr','ru','ar','pt','tr'] },
    { path: 'services/sea-freight', priority: '0.9', changefreq: 'weekly', languages: ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr'] },
    { path: 'services/lcl-shipping-from-china', priority: '0.8', changefreq: 'monthly', languages: ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr'] },
    { path: 'services/dangerous-goods-shipping-from-china', priority: '0.8', changefreq: 'monthly', languages: ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr'] },
    { path: 'services/air-freight', priority: '0.9', changefreq: 'weekly', languages: ['en','zh-cn','ru','fr','es','ar','pt','tr'] },
    { path: 'services/amazon-fba', priority: '0.9', changefreq: 'weekly', languages: ['en','zh-cn','ru','fr','es','ar','pt','tr'] },
    { path: 'services/warehouse-services', priority: '0.9', changefreq: 'weekly', languages: ['en','zh-cn','ru','fr','es','ar','pt','tr'] },
    { path: 'shipping-from-china-to-middle-east', priority: '0.9', changefreq: 'weekly', languages: ['en','zh-cn','ru','fr','es','ar','pt','tr'] },
    { path: 'shipping-from-china-to-central-asia', priority: '0.9', changefreq: 'weekly', languages: ['en','zh-cn','ru','fr','es','ar','pt','tr'] },
    { path: 'shipping-from-china-to-west-africa', priority: '0.9', changefreq: 'weekly', languages: ['en','zh-cn','ru','fr','es','ar','pt','tr'] },
    { path: 'shipping-from-china-to-central-africa', priority: '0.9', changefreq: 'weekly', languages: ['en','zh-cn','ru','fr','es','ar','pt','tr'] },
    { path: 'shipping-from-china-to-latin-america', priority: '0.9', changefreq: 'weekly', languages: ['en','zh-cn','ru','fr','es','ar','pt','tr'] },
    { path: 'shipping-from-china-to-central-america', priority: '0.9', changefreq: 'weekly', languages: ['en','zh-cn','ru','fr','es','ar','pt','tr'] },
    { path: 'shipping-from-china-to-europe', priority: '0.9', changefreq: 'weekly', languages: ['en','zh-cn','ru','fr','es','ar','pt','tr'] },
    { path: 'get-a-quote', priority: '0.8', changefreq: 'monthly', languages: ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr'] },
    { path: 'products', priority: '0.9', changefreq: 'monthly', languages: overviewLanguages },
    { path: 'sourcing-services', priority: '0.9', changefreq: 'monthly', languages: overviewLanguages },
    { path: 'refrigeration-equipment', priority: '0.9', changefreq: 'monthly', languages: overviewLanguages },
    { path: 'sourcing/commercial-kitchen-equipment-from-china', priority: '0.9', changefreq: 'monthly', languages: overviewLanguages },
    { path: 'sourcing/restaurant-kitchen-packages-from-china', priority: '0.9', changefreq: 'monthly', languages: overviewLanguages },
    ...restaurantScenarioSeo.map(([slug]) => ({ path: `sourcing/restaurant-kitchen-packages-from-china/${slug}`, priority: '0.8', changefreq: 'monthly', languages: overviewLanguages })),
    ...audioCategoryPaths.map(path=>({path:path.slice(1),priority:'0.8',changefreq:'monthly',languages:overviewLanguages})),
    { path: coffeePath.slice(1), priority:'0.8', changefreq:'monthly', languages:overviewLanguages },
    { path: 'sourcing/audio-speakers-from-china', priority: '0.9', changefreq: 'monthly', languages: overviewLanguages },
    { path: 'sourcing/portable-air-conditioners-from-china', priority: '0.8', changefreq: 'monthly', languages: ['en','zh-cn','es','ar','ru','fr','pt','tr'] },
    { path: 'sourcing/portable-compressor-fridges-from-china', priority: '0.8', changefreq: 'monthly', languages: ['en','zh-cn','es','ar','ru','fr','pt','tr'] },
    { path: 'portable-power/selection-guide', priority: '0.9', changefreq: 'monthly', languages: [...overviewLanguages] },
    { path: 'sourcing/outdoor-products-from-china', priority: '0.9', changefreq: 'monthly', languages: [...overviewLanguages] },
    { path: 'sourcing-services/supplier-search', priority: '0.9', changefreq: 'monthly', languages: ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr'] },
    { path: 'sourcing-services/inspection-quality-control', priority: '0.9', changefreq: 'monthly', languages: ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr'] },
    { path: 'sourcing-services/consolidation-export', priority: '0.9', changefreq: 'monthly', languages: ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr'] }
  ];
  const countryPaths = countryRouteSlugs.map((country) => ({
    path: `shipping-from-china-to-${country}`,
    languages: ['en','zh-cn','ru','fr','es','ar','pt','tr'],
    priority: '0.9',
    changefreq: 'weekly',
  }));

  // Try to load blog posts
  let blogPosts: any[] = [];
  const notionBlogPath = path.resolve(process.cwd(), 'src/data/notionBlogData.json');
  const fallbackBlogPath = path.resolve(process.cwd(), 'src/data/blogData.json');

  if (fs.existsSync(notionBlogPath)) {
    try {
      blogPosts = JSON.parse(fs.readFileSync(notionBlogPath, 'utf-8'));
    } catch (e) {
      console.warn('⚠️ Failed to parse notionBlogData.json:', e);
    }
  } else if (fs.existsSync(fallbackBlogPath)) {
    try {
      blogPosts = JSON.parse(fs.readFileSync(fallbackBlogPath, 'utf-8'));
    } catch (e) {
      console.warn('⚠️ Failed to parse blogData.json:', e);
    }
  }

  if (!thaiRelease) blogPosts = blogPosts.filter(post => normalizeArticleLocale(post.language) !== 'th');

  basePaths.push(...Object.keys(latinDoorMarkets).map(market=>({path:'shipping-from-china-to-'+market,priority:'0.8',changefreq:'monthly',languages:candidateStaticLanguages})));
  basePaths.push(...candidateSlugs.map(country=>({path:`shipping-from-china-to-${country}`,priority:'0.8',changefreq:'monthly',languages:candidateLocalesFor(country).map(locale => locale === 'zh' ? 'zh-cn' : locale)})));
  basePaths.push({path:chicagoRelPath, priority:'0.8', changefreq:'monthly', languages:chicagoLocales.map(locale=>locale==='zh'?'zh-cn':locale)});
  for (const route of usLanePaths) basePaths.push({ path: route.slice(1, -1), priority: '0.8', changefreq: 'monthly', languages: usLaneLocales.map(locale => locale === 'zh' ? 'zh-cn' : locale) });
  const allPaths: Array<{ path: string; priority: string; changefreq: string; lastmod?: string; languages?: string[] }> = [...basePaths, ...countryPaths];
  blogPosts.forEach((post) => {
    if (post && (post.slug || post.id)) {
      allPaths.push({
        path: `blog/${post.slug || post.id}`,
        priority: '0.7',
        changefreq: 'weekly',
        lastmod: post.date || undefined,
        languages: [normalizeArticleLocale(post.language)]
      });
    }
  });

  const languages = ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar'] as const;
  if (thaiRelease) {
    for (const route of Object.values(thaiRoutes)) {
      const base = thaiPreviewBasePath(route).slice(1);
      const matches = allPaths.filter(entry => entry.path === base);
      if (matches.length !== 1) throw new Error(`Expected a single language group for ${route}`);
      const entry = matches[0];
      // English phone catalogues are finalized by the overlay later in the pipeline.
      const existingLocales = (base === 'screen-protectors' || base.startsWith('screen-protectors/'))
        ? overviewLanguages : entry.languages || languages;
      if (new Set(existingLocales).size < 2) throw new Error(`Thai equivalent requires an existing multilingual group: ${route}`);
      thaiSourceLanguages.set(base, existingLocales);
      entry.languages = [...existingLocales, 'th'];
    }
  }

  if (vietnameseRelease) {
    for (const route of vietnameseImplementedRoutes) {
      const base = route.slice(4).replace(/\/$/, '');
      const matches = allPaths.filter(entry => entry.path === base);
      if (matches.length !== 1) throw new Error(`Expected a single source language group for ${route}`);
      const entry = matches[0];
      const existingLocales = thaiSourceLanguages.get(base) ?? entry.languages ?? languages;
      thaiSourceLanguages.set(base, existingLocales.filter(code => code !== 'th' && code !== 'vi'));
      entry.languages = [...(entry.languages || languages), 'vi'];
    }
  }

  for (const country of eastAsiaCountries) {
    const entry = allPaths.find(({ path }) => path === eastAsiaBase(country).slice(1, -1));
    if (!entry?.languages) throw new Error('Missing translation group for ' + country);
    entry.languages = [...entry.languages, nativeEastAsia[country].locale];
  }

  for (const base of eastAsiaSiteBases) {
    const matches = allPaths.filter(({path}) => path === base.slice(1,-1));
    if (matches.length !== 1) throw new Error('Expected a single language group for ' + base);
    const entry = matches[0];
    entry.languages = [...new Set([...(entry.languages || languages), 'ja', 'ko'])];
  }

  // Now, pre-render EVERY path for EVERY language!
  allPaths.forEach((entry) => {
    (entry.languages || languages).forEach((lang) => {
      if (lang === 'ja' || lang === 'ko') {
        const base = '/' + (entry.path ? entry.path + '/' : '');
        const page = eastAsiaSiteRoute(eastAsiaSitePath(lang,base)) && eastAsiaSitePages[base];
        if (page) {
          const copy = page[lang];
          const target = path.join(distDir, eastAsiaSitePath(lang,base));
          fs.mkdirSync(target,{recursive:true});
          fs.writeFileSync(path.join(target,'index.html'), injectSeoMeta(originalHtml,lang,entry.path,{
            title: base==='/' ? eastAsiaHomeHead[lang].title : copy.heading + ' | DDNZ Global', desc: searchDescription(copy), keywords: '', image: page.image,
          }), 'utf-8');
          return;
        }
        const country = eastAsiaCountry(entry.path);
        if (!country || nativeEastAsia[country].locale !== lang) throw new Error('Missing native content for ' + entry.path);
        const target = path.join(distDir, eastAsiaNativePath(country));
        const copy = nativeEastAsia[country];
        fs.mkdirSync(target, { recursive: true });
        fs.writeFileSync(path.join(target, 'index.html'), injectSeoMeta(originalHtml, lang, entry.path, {
          title: copy.title + ' | DDNZ', desc: copy.description, keywords: '',
        }), 'utf-8');
        return;
      }
      const usLane = getUsLane(lang === 'zh-cn' ? 'zh' : lang as typeof usLaneLocales[number], '/' + entry.path);
      if (usLane) {
        const { lane } = usLane;
        const target = path.join(distDir, usLocalePath(lang === 'zh-cn' ? 'zh' : lang, lane.path));
        fs.mkdirSync(target, { recursive: true });
        const title = lane.title.endsWith('DDNZ') ? lane.title : lane.title + ' | DDNZ';
        fs.writeFileSync(path.join(target, 'index.html'), injectSeoMeta(originalHtml, lang, entry.path, {
          title, desc: lane.description, keywords: '', image: lane.photo.src,
        }), 'utf-8');
        return;
      }
      if (entry.path === chicagoRelPath) {
        const locale = lang === 'zh-cn' ? 'zh' : lang as keyof typeof chicagoCopy;
        const copy = chicagoCopy[locale];
        const target = path.join(distDir, chicagoLocalPath(locale));
        fs.mkdirSync(target, { recursive: true });
        fs.writeFileSync(path.join(target, 'index.html'), injectSeoMeta(originalHtml, lang, entry.path, {
          title: copy.title + ' | DDNZ', desc: copy.description, keywords: copy.geo.scope,
          image: '/images/freight/chicago/corwith-rail-yard.webp',
        }), 'utf-8');
        return;
      }
      if (lang === 'vi') {
        const route = vietnameseRouteFor('/' + entry.path);
        if (!route) throw new Error(`No Vietnamese content for ${entry.path}`);
        const target = path.join(distDir, route);
        fs.mkdirSync(target, {recursive:true});
        // The Vietnamese renderer supplies page text and metadata in the next stage.
        fs.writeFileSync(path.join(target,'index.html'),injectSeoMeta(originalHtml,lang,entry.path,{title:'DDNZ Global',desc:'DDNZ Global',keywords:''}));
        return;
      }
      if (lang === 'th' && !entry.path.startsWith('blog/')) {
        const thai = thaiPreviewDestination('/' + entry.path);
        if (!thai) throw new Error(`No Thai content for ${entry.path}`);
        const { meta: copy } = thaiPageIdentity(thai);
        const target = path.join(distDir, thai);
        fs.mkdirSync(target, { recursive: true });
        fs.writeFileSync(path.join(target, 'index.html'), injectSeoMeta(originalHtml, lang, entry.path, {
          title: copy.title, desc: copy.description, keywords: '',
        }), 'utf-8');
        return;
      }
      // Find or build the SEO metadata
      let seo: SEOItem | undefined = seoDataMatrix[entry.path]?.[lang];
      const merchandisingPath = ('/' + entry.path) as keyof typeof merchandisingPages;
      if (merchandisingPages[merchandisingPath]) {
        const meta = merchandisingMetadata(merchandisingPath, (lang === 'zh-cn' ? 'zh' : lang) as MerchandisingLocale);
        seo = { title:meta.title, desc:meta.description, keywords:'', image:meta.image };
      }
      if (['products','sourcing-services'].includes(entry.path) && lang !== 'en') seo = overviewMeta(entry.path as any, lang);
      if (modernizedFreightServicePaths.includes(entry.path as any)) seo = modernFreightServiceMetadata(entry.path as any, (lang === 'zh-cn' ? 'zh' : lang) as any);
      if(lang !== 'en' && entry.path==='screen-protectors/calculator'){const meta=calculatorMeta(lang);seo={title:meta.title,desc:meta.description,keywords:''};}
      if('/'+entry.path===coffeePath){const meta=coffeeMeta(lang);seo={title:meta.title,desc:meta.description,keywords:'',image:meta.image};}
      const mobilePage = mobilePageForPath(`/${entry.path}`);
      if (mobilePage) {const meta=mobileMetadata(mobilePage.id,lang);seo={title:meta.title,desc:meta.description,keywords:'',image:meta.image};}
      if (lang !== 'en' && kitchenCategories.some(c=>c.path===`/${entry.path}/`)) { const meta=categoryMeta(kitchenCategories.find(c=>c.path===`/${entry.path}/`), (lang==='zh-cn'?'zh':lang) as CategoryLocale); seo={title:meta.title,desc:meta.description,keywords:''}; }
      if (lang !== 'en' && restaurantPackagePaths.includes('/'+entry.path)) { const meta=packageMeta('/'+entry.path,(lang==='zh-cn'?'zh':lang) as PackageLocale); seo={title:meta.title,desc:meta.description,keywords:''}; }
      if(categoryIndex('/'+entry.path)>=0){const meta=audioCategoryMeta(categoryIndex('/'+entry.path),(lang==='zh-cn'?'zh':lang) as CategoryLanguage);seo={title:meta.title,desc:meta.description,keywords:''};}
      if (lang !== 'en' && '/'+entry.path===audioPath) { const meta=audioMeta((lang==='zh-cn'?'zh':lang) as AudioLocale); seo={title:meta.title,desc:meta.description,keywords:''}; }
      if (lang !== 'en' && '/'+entry.path===refrigerationPath) { const meta=refrigerationMeta((lang==='zh-cn'?'zh':lang) as RefrigerationLocale); seo={title:meta.title,desc:meta.description,keywords:''}; }
      if (lang !== 'en' && ('/'+entry.path===filmGuidePath || entry.path.startsWith('screen-protectors/guides/') || entry.path==='screen-protectors/videos')) { const meta=filmGuideMeta((lang==='zh-cn'?'zh':lang) as FilmGuideLocale,filmGuideKind(entry.path)); seo={title:meta.title,desc:meta.description,keywords:''}; }
      if(entry.path==='sourcing/portable-power-stations-from-china') seo={title:lang==='zh-cn'?'中国便携电源批发与OEM定制 | DDNZ Global':'Wholesale Portable Power Stations from China | DDNZ Global',desc:lang==='zh-cn'?'比较300W、500W和1200W便携电源的储电容量、输出波形、接口及充电配置，询问中国批发与OEM出口订单。':'Compare 300W, 500W and 1200W portable power stations from China. Explore capacity, waveform, ports and charging for wholesale and OEM orders.',keywords:'',image:'/images/portable-power-catalogue/h1-main.webp'};
      if(entry.path==='sourcing/portable-power-stations-from-china' && Object.hasOwn(powerCatalogueLocales,lang)){const copy=powerCatalogueLocales[lang as keyof typeof powerCatalogueLocales];seo={title:copy.title,desc:copy.summary,keywords:'',image:'/images/portable-power-catalogue/h1-main.webp'};}
      if(entry.path==='sourcing/portable-power-stations-from-china' && (lang === 'en' || lang === 'zh-cn')) {
        const { title, description } = powerPurchaseMeta[lang === 'en' ? 'en' : 'zh'];
        seo = { ...seo, title, desc: description };
      }
      if(entry.path==='sourcing/electric-utility-vehicles-from-china'){const copy=utilityVehicleCopies[(lang==='zh-cn'?'zh':lang) as keyof typeof utilityVehicleCopies];seo={title:copy.title,desc:copy.summary,keywords:'',image:'/images/electric-utility-vehicles/delivery-main.webp'};}
      if(entry.path==='sourcing/electric-tricycles-from-china'){const copy=tricycleCopies[(lang==='zh-cn'?'zh':lang) as keyof typeof tricycleCopies];seo={title:copy.title,desc:copy.summary,keywords:'',image:'/images/electric-tricycles/wide-main.webp'};}
      if(entry.path==='sourcing/electric-bicycles-from-china') seo={title:lang==='zh-cn'?'中国电动单车批发与OEM定制 | DDNZ Global':'Wholesale Electric Bicycles from China | DDNZ Global',desc:lang==='zh-cn'?'比较折叠、胖胎和26英寸电助力单车，按电池、制动与车架配置询问中国批发与OEM出口订单。':'Compare folding, fat-tyre and trekking electric bicycles from China. Request model-specific wholesale and OEM configurations.',keywords:'',image:'/images/electric-bicycles/b1-hero.webp'};
      if(entry.path==='sourcing/electric-bicycles-from-china' && Object.hasOwn(bicycleCatalogueLocales,lang)){const copy=bicycleCatalogueLocales[lang as keyof typeof bicycleCatalogueLocales];seo={title:copy.title,desc:copy.summary,keywords:'',image:'/images/electric-bicycles/b1-hero.webp'};}
      if(entry.path==='sourcing/home-energy-storage-from-china') seo={title:lang==='zh-cn'?'中国家庭储能电池批发与OEM定制 | DDNZ Global':'Wholesale Home Energy Storage Batteries from China | DDNZ Global',desc:lang==='zh-cn'?'比较壁挂、机柜与高压堆叠式磷酸铁锂储能电池，按电压、容量与逆变器匹配询问批发和OEM配置。':'Compare wall-mounted, rack and high-voltage LiFePO4 home storage batteries from China. Request wholesale and OEM configurations.',keywords:'',image:'/images/home-storage/hv-modules.webp'};
      if(entry.path==='sourcing/home-energy-storage-from-china' && Object.hasOwn(storageCatalogueLocales,lang)){const copy=storageCatalogueLocales[lang as keyof typeof storageCatalogueLocales];seo={title:copy.title,desc:copy.summary,keywords:'',image:'/images/home-storage/hv-modules.webp'};}
      if(entry.path==='sourcing/electric-scooter-spare-parts-from-china') seo=partsMetadata((lang==='zh-cn'?'zh':lang) as Language);
      if(entry.path==='sourcing/electric-scooters-from-china') seo={title:lang==='zh-cn'?'中国电动滑板车批发与OEM定制 | DDNZ Global':'Wholesale Electric Scooters from China | DDNZ Global',desc:lang==='zh-cn'?'比较成人与儿童电动滑板车、折叠结构、电池配置及出口包装，咨询批发与OEM定制。':'Compare adult and children’s electric scooters, battery options and export packaging. Request wholesale and OEM configurations from China.',keywords:'',image:'/images/electric-mobility/p1-hero.webp'};
      if(entry.path==='sourcing/electric-scooters-from-china' && Object.hasOwn(scooterCatalogueLocales,lang)){const copy=scooterCatalogueLocales[lang as keyof typeof scooterCatalogueLocales];seo={title:copy.title,desc:copy.summary,keywords:'',image:'/images/electric-mobility/p1-hero.webp'};}
      if (foodProcessingRoutes.includes('/'+entry.path)) { const locale = (lang === 'zh-cn' ? 'zh' : lang) as FoodLocale; const meta = lang === 'en' ? foodPageMeta(foodPage('/'+entry.path)) : localizedFoodMeta(localizedFoodPage('/'+entry.path,locale),locale); seo = {title:meta.title,desc:meta.description,keywords:'',image:meta.image}; }
      if (['sourcing/outdoor-products-from-china','portable-power/selection-guide','sourcing/portable-compressor-fridges-from-china','sourcing/portable-air-conditioners-from-china'].includes(entry.path)) {const meta=entry.path==='sourcing/portable-air-conditioners-from-china'?acMetadata(lang):entry.path==='sourcing/portable-compressor-fridges-from-china'?fridgeMetadata(lang):entry.path==='portable-power/selection-guide'?powerGuideMetadata(lang):outdoorMetadata(lang);seo={title:meta.title,desc:meta.description,keywords:'',image:meta.image};}
      if (entry.path === 'sourcing/commercial-kitchen-equipment-from-china' && lang === 'en') {
        const { title, description } = kitchenPurchaseOverview.en;
        seo = { ...seo, title, desc: description };
      }
      if (entry.path === 'sourcing/commercial-kitchen-equipment-from-china' && lang !== 'en') {
        const meta = getLocalizedKitchenMetadata(lang);
        seo = { title: meta.title, desc: meta.description, keywords: '', image: meta.image };
      }
      if (['screen-protectors','screen-protectors/compare'].includes(entry.path) && lang !== 'en') {
        const meta = localizedScreenProtectorMetadata(lang, entry.path.endsWith('/compare') ? 'compare' : 'home');
        seo = { title: meta.title, desc: meta.description, keywords: '', image: meta.image };
      }
      const buyerGuide = buyerGuideForPath(`/${entry.path}`);
      if (buyerGuide) {
        const meta = buyerMeta(buyerGuide, lang);
        seo = { title: meta.title, desc: meta.description, keywords: '', image: meta.image };
      }
      if (entry.path === inductionRelPath || entry.path === hotCookingRelPath || cookingSelectionRelPaths.includes(entry.path)) {
        const selectionGroup = cookingSelectionGroup('/' + entry.path);
        const page = entry.path === hotCookingRelPath ? zhHotCookingPage : selectionGroup ? getCookingSelectionPage(selectionGroup, lang) : getInductionPage(lang);
        seo = { title: page.title, desc: page.description, keywords: '', image: page.image };
      }
      const equipmentCategory = kitchenCategories.find(category => category.path === `/${entry.path}/`);
      if (equipmentCategory && lang === 'en') {
        seo = { title: equipmentCategory.title, desc: equipmentCategory.description, keywords: '', image: categoryProducts(equipmentCategory).find(p => p.id === equipmentCategory.heroId)!.image };
      }
      let routePost: Record<string, any> | undefined;
      let articleHreflang: ArticleHreflangSet | undefined;
      const countrySlug = entry.path.replace(/^shipping-from-china-to-/, '');
      if (!seo && countryNames[countrySlug]) {
        seo = buildCountrySeo(countrySlug, lang);
      }

      // If it's a blog post, build it dynamically
      if (entry.path.startsWith('blog/')) {
        const postSlugOrId = entry.path.replace('blog/', '');
        const post = positionPrivacyPost(findArticleByRoute(blogPosts, lang, postSlugOrId));
        if (post) {
          routePost = post;
          articleHreflang = getArticleHreflangSet(post, blogPosts);
          const cat = post.category ? post.category.toLowerCase() : 'global logistics';

          let computedTitle = '';
          if (post.slug === 'Actionable-insights-for-Eastern-Europe') {
            computedTitle = 'China Sourcing Alert: July Rate Hikes & Customs Guide';
          } else if (post.slug === 'high-compliance-new-energy-logistics') {
            computedTitle = 'New Energy & DG Logistics from China | DDNZ Global Insights';
          } else if (post.slug === 'cheap-speakers-china-african-trader-verification') {
            computedTitle = 'Cheap China Speakers: African Trader Verification | DDNZ Global';
          } else {
            const rawTitle = post.title.trim();
            const suffix = " | DDNZ Global";
            const maxTitleLen = 65;
            const titleLead = rawTitle.split(/[:：]/, 1)[0].trim();
            if (post.slug === "foshan-wooden-chairs-new-zealand-fumigation") {
              computedTitle = seoTitleOverrides["/blog/foshan-wooden-chairs-new-zealand-fumigation/"];
            } else if (post.slug === "foshan-sofas-perth-40hq-loading-plan") {
              computedTitle = seoTitleOverrides["/blog/foshan-sofas-perth-40hq-loading-plan/"];
            } else if (post.slug === "foshan-furniture-auckland-container-unpacking") {
              computedTitle = seoTitleOverrides["/blog/foshan-furniture-auckland-container-unpacking/"];
            } else if (post.slug === "how-to-palletize-cartons-for-export") {
              computedTitle = seoTitleOverrides["/blog/how-to-palletize-cartons-for-export/"];
            } else if (post.slug === "china-to-australia-furniture-door-delivery") {
              computedTitle = seoTitleOverrides["/blog/china-to-australia-furniture-door-delivery/"];
            } else if (post.slug === "ship-sofa-from-china-or-buy-in-australia") {
              computedTitle = seoTitleOverrides["/blog/ship-sofa-from-china-or-buy-in-australia/"];
            } else if (post.slug === "melbourne-restaurant-tableware-kitchen-equipment-china") {
              computedTitle = seoTitleOverrides["/blog/melbourne-restaurant-tableware-kitchen-equipment-china/"];
            } else if (post.slug === "1200mm-refrigerated-cake-display-case-capacity") {
              computedTitle = seoTitleOverrides["/blog/1200mm-refrigerated-cake-display-case-capacity/"];
            } else if (post.slug === "600x400-bakery-trays-10-tray-combi-oven") {
              computedTitle = seoTitleOverrides["/blog/600x400-bakery-trays-10-tray-combi-oven/"];
            } else if (post.slug === "pizza-restaurant-equipment-cost-saudi-arabia") {
              computedTitle = seoTitleOverrides["/blog/pizza-restaurant-equipment-cost-saudi-arabia/"];
            } else if (post.slug === "chattogram-port-fcl-storage-charges-january-2027") {
              computedTitle = seoTitleOverrides["/blog/chattogram-port-fcl-storage-charges-january-2027/"];
            } else if (post.slug === "fried-chicken-shop-equipment-cost-china") {
              computedTitle = seoTitleOverrides["/blog/fried-chicken-shop-equipment-cost-china/"];
            } else if (post.slug === "top-10-fast-food-equipment-suppliers-china") {
              computedTitle = seoTitleOverrides["/blog/top-10-fast-food-equipment-suppliers-china/"];
            } else if (post.slug === "foshan-wood-furniture-shipping-sydney-documents") {
              computedTitle = seoTitleOverrides["/blog/foshan-wood-furniture-shipping-sydney-documents/"];
            } else if (post.slug === "dongguan-humen-womenswear-thailand-lcl-named-importer") {
              computedTitle = seoTitleOverrides["/th/blog/dongguan-humen-womenswear-thailand-lcl-named-importer/"];
            } else if (post.slug === "guangzhou-yongfu-branded-auto-parts-thailand-lcl") {
              computedTitle = seoTitleOverrides["/th/blog/guangzhou-yongfu-branded-auto-parts-thailand-lcl/"];
            } else if (post.slug === "foshan-nanzhuang-tiles-thailand-lcl-unloading") {
              computedTitle = seoTitleOverrides["/th/blog/foshan-nanzhuang-tiles-thailand-lcl-unloading/"];
            } else if (post.slug === "dongguan-houjie-shoe-samples-bangkok-exhibition-lcl") {
              computedTitle = seoTitleOverrides["/th/blog/dongguan-houjie-shoe-samples-bangkok-exhibition-lcl/"];
            } else if (post.slug === "guangzhou-guihuagang-bags-thailand-lcl-split-delivery") {
              computedTitle = seoTitleOverrides["/th/blog/guangzhou-guihuagang-bags-thailand-lcl-split-delivery/"];
            } else if (post.slug === "guangzhou-zhongda-fabric-rolls-thailand-lcl-duty-paid") {
              computedTitle = seoTitleOverrides["/th/blog/guangzhou-zhongda-fabric-rolls-thailand-lcl-duty-paid/"];
            } else if (post.slug === "foshan-lecong-dining-furniture-thailand-lcl-packing") {
              computedTitle = seoTitleOverrides["/th/blog/foshan-lecong-dining-furniture-thailand-lcl-packing/"];
            } else if (post.slug === "yantian-laem-chabang-bangkok-fcl-new-year-delivery") {
              computedTitle = seoTitleOverrides["/th/blog/yantian-laem-chabang-bangkok-fcl-new-year-delivery/"];
            } else if (post.slug === "guangzhou-shaxi-kitchenware-thailand-lcl-duty-paid") {
              computedTitle = seoTitleOverrides["/th/blog/guangzhou-shaxi-kitchenware-thailand-lcl-duty-paid/"];
            } else if (post.slug === "dongguan-changan-hardware-thailand-lcl-invoice") {
              computedTitle = seoTitleOverrides["/th/blog/dongguan-changan-hardware-thailand-lcl-invoice/"];
            } else if (post.slug === "zhongshan-guzhen-lighting-thailand-lcl-cutoff") {
              computedTitle = seoTitleOverrides["/th/blog/zhongshan-guzhen-lighting-thailand-lcl-cutoff/"];
            } else if (rawTitle.length + suffix.length <= maxTitleLen) {
              computedTitle = rawTitle + suffix;
            } else if (
              titleLead.length >= 24 &&
              titleLead.length + suffix.length <= maxTitleLen
            ) {
              // Preserve a complete, descriptive lead instead of publishing a
              // search title that ends in an ambiguous mechanical ellipsis.
              computedTitle = titleLead + suffix;
            } else {
              const maxPrefixLen = maxTitleLen - suffix.length - 1;
              const candidate = rawTitle.slice(0, maxPrefixLen);
              const lastSpace = candidate.lastIndexOf(' ');
              const completePrefix = lastSpace > maxPrefixLen * 0.72
                ? candidate.slice(0, lastSpace)
                : candidate;
              computedTitle = completePrefix.trim() + '…' + suffix;
            }
          }

          const rawDesc = post.slug === alibabaArticleSlug
            ? alibabaArticleDescription
            : post.summary || post.title || '';
          const descCandidate = rawDesc.slice(0, 154);
          const descSpace = descCandidate.lastIndexOf(' ');
          const computedDesc = rawDesc.length > 155
            ? `${(descSpace > 112 ? descCandidate.slice(0, descSpace) : descCandidate).trim()}…`
            : rawDesc;

          const discovery = lang === 'en' ? kitchenArticleDiscovery[post.slug] : undefined;
          seo = {
            title: post.slug === privacyArticleSlug ? privacyArticleSeo.title : discovery?.title || computedTitle,
            desc: post.slug === privacyArticleSlug ? privacyArticleSeo.description : discovery?.description || computedDesc,
            keywords: `${post.primaryQuery || cat}, China sourcing, China freight forwarder, DDNZ Global`,
            image: post.thumbnailUrl,
            datePublished: post.date,
            dateModified: post.lastEdited || post.lastVerified || post.date,
            headline: post.title,
            governed: Boolean(post.governed)
          };
        }
      }

      // If not found (fallback on some paths where we don't have direct translation yet),
      // we fall back to 'en'
      if (!seo) {
        seo = seoDataMatrix[entry.path]?.['en'];
      }

      // If still not found, use root default
      if (!seo) {
        seo = seoDataMatrix['']['en'];
      }

      // Determine where the index.html should be saved
      let targetDir: string;
      if (lang === 'en') {
        if (entry.path === '') {
          targetDir = distDir;
        } else {
          targetDir = path.join(distDir, entry.path);
        }
      } else {
        if (entry.path === '') {
          targetDir = path.join(distDir, lang);
        } else {
          targetDir = path.join(distDir, lang, entry.path);
        }
      }

      // Ensure directory exists
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }

      const localizedHtml = injectSeoMeta(originalHtml, lang, entry.path, seo, articleHreflang);
      const crawlableHtml = injectStaticRouteContent(localizedHtml, lang, entry.path, freightServiceStyles, routePost);
      const targetFilePath = path.join(targetDir, 'index.html');
      const mobileHub = entry.path === 'sourcing/mobile-accessories-from-china' && (lang === 'en' || lang === 'fr');
      if (mobileHub) {
        const routeEntry = 'src/features/mobile-sourcing/MobileSourcingPage.tsx';
        const route = manifest[routeEntry];
        if (!route?.file) throw new Error(`Missing route bundle in Vite manifest: ${routeEntry}`);
        const links = [
          `<link rel="modulepreload" crossorigin href="/${route.file}">`,
          ...navigation.map(file => `<link rel="preload" as="style" crossorigin href="/${file}">`),
        ];
        // Match the interactive layout before the route stylesheets arrive.
        const files = new Set([...navigation, ...(route.css || [])]);
        const styles = [...files].map(file => fs.readFileSync(path.join(distDir, file), 'utf-8'));
        links.push(`<style>${styles.join('\n')}</style>`);
        fs.writeFileSync(targetFilePath, crawlableHtml.replace('</head>', `${links.join('\n')}\n</head>`), 'utf-8');
      } else {
        fs.writeFileSync(targetFilePath, crawlableHtml, 'utf-8');
      }
    });
  });

  const staticVariantCount = allPaths.reduce(
    (total, entry) => total + (entry.languages || languages).length,
    0,
  );
  console.log(`✅ Pre-rendered ${staticVariantCount} configured route-language variants!`);

  // --- 3. Generate GitHub Pages fallback 404.html for SPA router redirection support ---
  // To keep canonical and default fallback metadata tidy, we use the root index.html
  const path404 = path.join(distDir, '404.html');
  const fallbackSeo = seoDataMatrix['']['en'];
  const fallbackHtml = injectSeoMeta(originalHtml, 'en', '', fallbackSeo);
  fs.writeFileSync(path404, fallbackHtml, 'utf-8');
  console.log('✅ Generated GitHub Pages route fallback at: dist/404.html');

  // --- 4. Generate Dynamic sitemap.xml and robots.txt ---
  console.log('🌐 Generating dynamic sitemap.xml and robots.txt...');

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n';
  xml += '        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n\n';

  allPaths.forEach((entry) => {
    (entry.languages || languages).forEach((lang) => {
      const postSlugOrId = entry.path.startsWith('blog/') ? entry.path.replace('blog/', '') : '';
      const routePost = postSlugOrId ? findArticleByRoute(blogPosts, lang, postSlugOrId) : undefined;
      const articleHreflang = routePost ? getArticleHreflangSet(routePost, blogPosts) : undefined;
      const thai = thaiAlternate(entry.path);
      const vietnamese = vietnameseAlternate(entry.path);
      const usLane = usLaneForPath('/' + entry.path);
      const eastAsia = eastAsiaNativeAlternate(entry.path);
      const eastSiteBase = '/' + (entry.path ? entry.path + '/' : '');
      const eastSite = eastAsiaSiteAlternates(eastSiteBase);
      const eastSiteNative = eastAsiaSiteRoute('/' + lang + eastSiteBase);
      const loc = eastSiteNative ? chicagoOrigin + eastAsiaSitePath(lang,eastSiteBase) : eastAsia && lang === eastAsia.hrefLang ? eastAsia.href : usLane ? chicagoOrigin + usLocalePath(lang === 'zh-cn' ? 'zh' : lang, usLane.path) : entry.path === chicagoRelPath ? chicagoOrigin + chicagoLocalPath(lang === 'zh-cn' ? 'zh' : lang as keyof typeof chicagoCopy) : routePost ? articleAbsoluteUrl(routePost) : lang === 'vi' && vietnamese ? vietnamese.href : lang === 'th' && thai ? thai.href : localizedSiteUrl(lang, entry.path);
      const alternateLanguages = entry.path===inductionRelPath?overviewLanguages:entry.path===hotCookingRelPath?['zh-cn']:entry.path==='sourcing/electric-scooter-spare-parts-from-china'?overviewLanguages:entry.path===ddpPath?['en','zh-cn','es','fr','ru','ar','pt','tr']:['sourcing/home-energy-storage-from-china','sourcing/electric-bicycles-from-china','sourcing/electric-tricycles-from-china','sourcing/electric-utility-vehicles-from-china','sourcing/portable-power-stations-from-china','sourcing/electric-scooters-from-china'].includes(entry.path)?overviewLanguages:(['products','sourcing-services'].includes(entry.path) || foodProcessingRoutes.includes('/'+entry.path) || kitchenCategories.some(c=>c.path===`/${entry.path}/`) || restaurantPackagePaths.includes('/'+entry.path) || '/'+entry.path===audioPath || ('/'+entry.path===filmGuidePath || entry.path.startsWith('screen-protectors/guides/') || entry.path==='screen-protectors/videos') || '/'+entry.path===refrigerationPath || buyerGuideForPath('/'+entry.path)) ? overviewLanguages : hasProductTranslation(`/${entry.path}`, 'en') ? overviewLanguages : entry.path.startsWith('blog/') ? [lang] : (entry.languages || languages);
      const publishedLocales = thaiSourceLanguages.get(entry.path) ?? alternateLanguages;
      const alternates: Array<{ hrefLang: string; href: string }> = eastSite ?? (usLane ? usLaneAlternates(usLane.path) : entry.path === chicagoRelPath ? [...chicagoAlternates] : articleHreflang?.alternates || publishedLocales.filter(code => code !== 'th' && code !== eastAsia?.hrefLang).map((code) => ({
        hrefLang: code === 'pt' && entry.path === 'shipping-from-china-to-brazil' ? 'pt-BR' : normalizeArticleLocale(code),
        href: localizedSiteUrl(code, entry.path),
      })));

      if (!eastSite && !usLane && thai) alternates.push(thai);
      if (!eastSite && !usLane && vietnamese) alternates.push(vietnamese);
      if (eastAsia && !eastSite) alternates.push(eastAsia);

      // Determine priority: localized subpages can have slightly lower priority or same
      const priorityVal = lang === 'en' ? entry.priority : (parseFloat(entry.priority) - 0.1).toFixed(1);

      xml += '  <url>\n';
      xml += `    <loc>${loc}</loc>\n`;
      const defaultUrl = articleHreflang?.xDefaultUrl
        || localizedSiteUrl(publishedLocales.includes('en') ? 'en' : (thai || vietnamese) ? publishedLocales[0] : lang, entry.path);
      xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${defaultUrl}" />\n`;
      alternates.forEach((alternate) => {
        xml += `    <xhtml:link rel="alternate" hreflang="${alternate.hrefLang}" href="${alternate.href}" />\n`;
      });
      if (entry.lastmod) xml += `    <lastmod>${entry.lastmod}</lastmod>\n`;
      xml += `    <changefreq>${entry.changefreq}</changefreq>\n`;
      xml += `    <priority>${priorityVal}</priority>\n`;
      xml += '  </url>\n';
    });
  });

  
  xml += buildLandedCost(distDir);
  xml += '\n</urlset>\n';

  // Write to both public/ and dist/
  const publicDir = path.resolve(process.cwd(), 'public');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf-8');
  const urlCount = Object.keys(costLanguages).length + allPaths.reduce((total, entry) => total + (entry.languages || languages).length, 0);
  console.log(`✅ Dynamically generated sitemap.xml (with ${urlCount} URLs) at public/sitemap.xml and dist/sitemap.xml`);

  // Generate optimized robots.txt
  const robotsTxt = `# Search and answer-engine crawlers are intentionally allowed.
User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: *
Allow: /

# Sitemap Location
Sitemap: https://www.ddnzglobal.com/sitemap.xml
`;
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  console.log('✅ Generated optimized robots.txt at public/robots.txt and dist/robots.txt');

  // GitHub Pages serves the SPA fallback with a 404 status for unknown paths.
  // Serve static fallbacks when an alias reaches GitHub Pages without an edge redirect.
  // The offline PR preview can omit articles supplied by the live CMS sync.
  const legacyAliases = Object.entries(legacyIndexRedirects)
    .filter(([, to]) => process.env.npm_lifecycle_event !== 'build:preview'
      || xml.includes(`<loc>https://www.ddnzglobal.com${to}</loc>`));
  const staticAliasRedirects = [
    { from: '/commercial-kitchen', to: '/sourcing/commercial-kitchen-equipment-from-china' },
    { from: '/audio-speakers', to: '/sourcing/audio-speakers-from-china' },
    { from: '/mobile-accessories', to: '/sourcing/mobile-accessories-from-china' },
    { from: '/outdoor-products', to: '/sourcing/outdoor-products-from-china' },
    ...legacyAliases.map(([from, to]) => ({ from, to })),
  ];
  staticAliasRedirects.forEach((redirect) => {
    const sourceDir = path.join(distDir, redirect.from.replace(/^\/+/, ''));
    const sourceFile = path.join(sourceDir, 'index.html');
    if (Object.hasOwn(legacyIndexRedirects, redirect.from) && fs.existsSync(sourceFile)) {
      throw new Error(`Legacy redirect would overwrite a generated page: ${redirect.from}`);
    }
    fs.mkdirSync(sourceDir, { recursive: true });
    const targetUrl = `https://www.ddnzglobal.com${canonicalSitePath(redirect.to)}`;
    const redirectHtml = `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${targetUrl}"><meta http-equiv="refresh" content="0;url=${canonicalSitePath(redirect.to)}"><script>location.replace(${JSON.stringify(canonicalSitePath(redirect.to))}+location.search+location.hash)</script><title>Page moved</title></head><body><p>This page has moved to <a href="${targetUrl}">${targetUrl}</a>.</p></body></html>`;
    fs.writeFileSync(sourceFile, redirectHtml, 'utf-8');
  });
  console.log(`✅ Generated ${staticAliasRedirects.length} static alias redirect page(s).`);

  const redirectDataPath = path.resolve(process.cwd(), 'src/data/notionRedirects.json');
  if (fs.existsSync(redirectDataPath)) {
    const redirects = JSON.parse(fs.readFileSync(redirectDataPath, 'utf-8')) as Array<{ from: string; to: string }>;
    redirects.forEach((redirect) => {
      const sourceDir = path.join(distDir, redirect.from.replace(/^\/+/, ''));
      fs.mkdirSync(sourceDir, { recursive: true });
      const targetUrl = `https://www.ddnzglobal.com${redirect.to}`;
      const redirectHtml = `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${targetUrl}"><meta http-equiv="refresh" content="0;url=${targetUrl}"><script>location.replace(${JSON.stringify(targetUrl)})</script><title>Article moved</title></head><body><p>This article has moved to <a href="${targetUrl}">${targetUrl}</a>.</p></body></html>`;
      fs.writeFileSync(path.join(sourceDir, 'index.html'), redirectHtml, 'utf-8');
    });
    console.log(`✅ Generated ${redirects.length} canonical article redirect page(s).`);
  }

  console.log('🎉 Multilingual SEO static generation complete!');
}

run();
import FreightReleaseContent, { freightReleaseMetadata, freightReleasePaths, modernizedFreightServicePaths } from '../src/features/freight/FreightReleaseContent';
import type { Language } from '../src/i18n/translations';

