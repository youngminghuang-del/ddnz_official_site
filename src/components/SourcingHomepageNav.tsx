import { DdpMenu } from '../features/product-positioning/PriorityDdpRoutes';
import { useEastAsiaHomepage, eastAsiaHomePath } from '../features/east-asia-site/homeLocale';
import { eastAsiaHomeNav } from '../features/east-asia-site/homeNavCopy';
import { eastAsiaSupply } from '../features/east-asia-site/homeCopy';
import { eastAsiaFreightHome } from '../features/east-asia-site/homeFreightCopy';
import { eastAsiaSiteNativeLinks } from '../features/east-asia-site/routes.mjs';
import { eastAsiaLanguageNames, eastAsiaNativeAlternate } from '../features/freight/east-asia-native/copy';
import { FreightExecutorRibbon, SiteHeaderFrame } from './SiteHeaderFrame';
import { freightRoles } from '../features/freight/freightRoles';
import DdnzBrand from './DdnzBrand';
import serviceNavigationLabels from '../config/serviceNavigationLabels.json';
import ProductDirectoryMenu from './ProductDirectoryMenu';
import { aboutCopy } from '../features/company-identity/aboutCopy';
import { foodCategoryNavigation, foodNavigationLabels } from '../config/foodCategoryNavigation';
import { audioCategoryNavigation } from '../config/audioCategoryNavigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Globe2, Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { Language } from '../i18n/translations';
import {toolPath,nav as toolNav,labels as toolLabels} from '../features/landed-cost/links.mjs';
import { freightServiceLinks, freightServiceNavigationLabels } from '../config/freightNavigation';
import FreightDestinationDirectory from './FreightDestinationDirectory';
import { buildQuoteHref } from '../lib/quoteLinks';
import ProductLanguageNotice from './ProductLanguageNotice';
import { allNavigationLanguages, isEnglishProductPath, navigationPath, navigationPrefixes, navigationState, siteLanguageNames, splitNavigationPath, supportedNavigationLanguages } from '../lib/productLanguageRouting';
import { appendAttribution } from '../lib/attribution';
import { trackEvent } from '../lib/utils';
import {
  articleLanguageSwitchPath,
  normalizeArticleLocale,
  type ArticleHreflangSet,
  findArticleByRoute,
} from '../lib/notionArticleRouting';
import type { BlogPost } from '../types/content';
import { mobileCategoryNavigation } from '../config/mobileCategoryNavigation';
import { screenProtectorNavigation } from '../config/screenProtectorNavigation';
import { kitchenCategoryNavigation } from '../config/kitchenCategoryNavigation';
import { outdoorCategoryNavigation } from '../config/outdoorCategoryNavigation';
import { outdoorNavigationCurrent } from '../features/outdoor-sourcing/navigation.mjs';
import { siteNavigation } from '../config/siteNavigation';
import { isThaiPreviewEnabled } from '../features/thai-preview/availability';
import { thaiPreviewDestination } from '../features/thai-preview/routes.mjs';
import { isVietnameseAvailable, vietnameseRouteFor } from '../features/vietnamese-preview/routes.mjs';

const languageLabels: Record<Language, string> = {
  en: 'EN',
  zh: '中文',
  ru: 'RU',
  fr: 'FR',
  es: 'ES',
  ar: 'العربية',
  pt: 'PT',
  tr: 'TR',
};

const languagePrompts: Record<Language, string> = { en: 'Choose language', zh: '选择语言', ru: 'Выбрать язык', fr: 'Choisir la langue', es: 'Elegir idioma', ar: 'اختر اللغة', pt: 'Escolher idioma', tr: 'Dil seçin' };

const navLabels: Record<Language, {
  home: string;
  products: string;
  services: string;
  markets: string;
  process: string;
  insights: string;
  start: string;
  kitchen: string;
  refrigeration: string;
  audio: string;
  mobile: string;
  outdoor: string;
  sourcing: string;
  qc: string;
  consolidation: string;
  middleEast: string;
  africa: string;
  latinAmerica: string;
  openMenu: string;
  closeMenu: string;
}> = {
  en: { home: 'Home', products: 'Products', services: 'Sourcing Services', markets: 'Freight', process: 'Process', insights: 'Insights', start: 'Start a sourcing brief', kitchen: 'Commercial kitchen', refrigeration: 'Refrigeration equipment', audio: 'Audio & speakers', mobile: 'Mobile accessories', outdoor: 'Outdoor products', sourcing: 'Supplier search & comparison', qc: 'Inspection & quality control', consolidation: 'Consolidation & export', middleEast: 'Middle East', africa: 'West Africa', latinAmerica: 'Latin America', openMenu: 'Open menu', closeMenu: 'Close menu' },
  zh: { home: '首页', products: '产品品类', services: '采购服务', markets: '国际货运', process: '服务流程', insights: '行业洞察', start: '提交采购需求', kitchen: '商用餐厨设备', refrigeration: '商用制冷设备', audio: '音响设备', mobile: '手机配件', outdoor: '户外用品', sourcing: '供应商搜索与比价', qc: '验货与质量控制', consolidation: '集货与出口交付', middleEast: '中东', africa: '西非', latinAmerica: '中南美', openMenu: '打开菜单', closeMenu: '关闭菜单' },
  ru: { home: 'Главная', products: 'Товары', services: 'Закупки', markets: 'Направления доставки', process: 'Процесс', insights: 'Материалы', start: 'Оставить заявку', kitchen: 'Проф. кухни', refrigeration: 'Холодильное оборудование', audio: 'Аудио и колонки', mobile: 'Мобильные аксессуары', outdoor: 'Товары для отдыха', sourcing: 'Поиск и сравнение поставщиков', qc: 'Инспекция и контроль качества', consolidation: 'Консолидация и экспорт', middleEast: 'Ближний Восток', africa: 'Западная Африка', latinAmerica: 'Латинская Америка', openMenu: 'Открыть меню', closeMenu: 'Закрыть меню' },
  fr: { home: 'Accueil', products: 'Produits', services: 'Services achats', markets: 'Destinations de fret', process: 'Processus', insights: 'Ressources', start: 'Démarrer un brief', kitchen: 'Cuisine professionnelle', refrigeration: 'Équipement frigorifique', audio: 'Audio et enceintes', mobile: 'Accessoires mobiles', outdoor: 'Produits de plein air', sourcing: 'Recherche et comparaison', qc: 'Inspection et contrôle qualité', consolidation: 'Consolidation et export', middleEast: 'Moyen-Orient', africa: 'Afrique de l’Ouest', latinAmerica: 'Amérique latine', openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu' },
  es: { home: 'Inicio', products: 'Productos', services: 'Servicios de compra', markets: 'Transporte', process: 'Proceso', insights: 'Actualidad', start: 'Iniciar solicitud', kitchen: 'Cocina comercial', refrigeration: 'Equipos de refrigeración', audio: 'Audio y altavoces', mobile: 'Accesorios móviles', outdoor: 'Actividades al aire libre', sourcing: 'Búsqueda y comparación', qc: 'Inspección y control de calidad', consolidation: 'Consolidación y exportación', middleEast: 'Oriente Medio', africa: 'África Occidental', latinAmerica: 'América Latina', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú' },
  ar: { home: 'الرئيسية', products: 'المنتجات', services: 'خدمات التوريد', markets: 'وجهات الشحن', process: 'العملية', insights: 'المعرفة', start: 'ابدأ طلب التوريد', kitchen: 'معدات المطابخ', refrigeration: 'معدات التبريد', audio: 'الصوت ومكبرات الصوت', mobile: 'ملحقات الهاتف', outdoor: 'مستلزمات خارجية', sourcing: 'البحث عن الموردين والمقارنة', qc: 'الفحص ومراقبة الجودة', consolidation: 'التجميع والتصدير', middleEast: 'الشرق الأوسط', africa: 'غرب أفريقيا', latinAmerica: 'أمريكا اللاتينية', openMenu: 'فتح القائمة', closeMenu: 'إغلاق القائمة' },
  pt: { home: 'Início', products: 'Produtos', services: 'Serviços de sourcing', markets: 'Destinos de carga', process: 'Processo', insights: 'Conteúdos', start: 'Iniciar solicitação', kitchen: 'Cozinha profissional', refrigeration: 'Equipamentos de refrigeração', audio: 'Áudio e caixas de som', mobile: 'Acessórios para celular', outdoor: 'Produtos outdoor', sourcing: 'Busca e comparação de fornecedores', qc: 'Inspeção e controle de qualidade', consolidation: 'Consolidação e exportação', middleEast: 'Oriente Médio', africa: 'África Ocidental', latinAmerica: 'América Latina', openMenu: 'Abrir menu', closeMenu: 'Fechar menu' },
  tr: { home: 'Ana sayfa', products: 'Ürünler', services: 'Tedarik hizmetleri', markets: 'Yük varış noktaları', process: 'Süreç', insights: 'İçerikler', start: 'Tedarik talebi oluştur', kitchen: 'Endüstriyel mutfak', refrigeration: 'Soğutma ekipmanları', audio: 'Ses ve hoparlör', mobile: 'Mobil aksesuarlar', outdoor: 'Outdoor ürünler', sourcing: 'Tedarikçi arama ve karşılaştırma', qc: 'Denetim ve kalite kontrol', consolidation: 'Konsolidasyon ve ihracat', middleEast: 'Orta Doğu', africa: 'Batı Afrika', latinAmerica: 'Latin Amerika', openMenu: 'Menüyü aç', closeMenu: 'Menüyü kapat' },
};

const productOverviewLabels: Record<Language, string> = {
  en: 'View all products',
  zh: '查看全部产品',
  ru: 'Все товары',
  fr: 'Voir tous les produits',
  es: 'Ver todos los productos',
  ar: 'عرض جميع المنتجات',
  pt: 'Ver todos os produtos',
  tr: 'Tüm ürünleri görüntüle',
};

const freightMenuLabels: Record<Language, { services: string; regions: string; routes: string }> = {
  en: { services: 'Freight services', regions: 'Destination regions', routes: 'Popular country routes' },
  zh: { services: '货运服务', regions: '目的地区域', routes: '热门国家线路' },
  ru: { services: 'Грузоперевозки', regions: 'Регионы доставки', routes: 'Популярные маршруты' },
  fr: { services: 'Services de fret', regions: 'Régions desservies', routes: 'Liaisons pays populaires' },
  es: { services: 'Servicios de transporte', regions: 'Regiones de destino', routes: 'Rutas por país' },
  ar: { services: 'خدمات الشحن', regions: 'مناطق الوجهة', routes: 'مسارات الدول الشائعة' },
  pt: { services: 'Serviços de transporte', regions: 'Regiões de destino', routes: 'Rotas por país' },
  tr: { services: 'Taşımacılık hizmetleri', regions: 'Varış bölgeleri', routes: 'Popüler ülke rotaları' },
};

const freightCountryLabels: Record<Language, string[]> = {
  en: ['United Arab Emirates', 'Saudi Arabia', 'Kazakhstan', 'Uzbekistan', 'Nigeria', 'Ghana', 'India', 'Bangladesh', 'Pakistan', 'Mexico', 'Peru'],
  zh: ['阿联酋', '沙特阿拉伯', '哈萨克斯坦', '乌兹别克斯坦', '尼日利亚', '加纳', '印度', '孟加拉国', '巴基斯坦', '墨西哥', '秘鲁'],
  ru: ['ОАЭ', 'Саудовская Аравия', 'Казахстан', 'Узбекистан', 'Нигерия', 'Гана', 'Индия', 'Бангладеш', 'Пакистан', 'Мексика', 'Перу'],
  fr: ['Émirats arabes unis', 'Arabie saoudite', 'Kazakhstan', 'Ouzbékistan', 'Nigéria', 'Ghana', 'Inde', 'Bangladesh', 'Pakistan', 'Mexique', 'Pérou'],
  es: ['Emiratos Árabes Unidos', 'Arabia Saudita', 'Kazajistán', 'Uzbekistán', 'Nigeria', 'Ghana', 'India', 'Bangladés', 'Pakistán', 'México', 'Perú'],
  ar: ['الإمارات العربية المتحدة', 'السعودية', 'كازاخستان', 'أوزبكستان', 'نيجيريا', 'غانا', 'الهند', 'بنغلاديش', 'باكستان', 'المكسيك', 'بيرو'],
  pt: ['Emirados Árabes Unidos', 'Arábia Saudita', 'Cazaquistão', 'Uzbequistão', 'Nigéria', 'Gana', 'Índia', 'Bangladesh', 'Paquistão', 'México', 'Peru'],
  tr: ['Birleşik Arap Emirlikleri', 'Suudi Arabistan', 'Kazakistan', 'Özbekistan', 'Nijerya', 'Gana', 'Hindistan', 'Bangladeş', 'Pakistan', 'Meksika', 'Peru'],
};


const freightExecutorLabels: Record<Language, { desktop: string; mobile: string }> = {
  en: {
    desktop: "Freight by Heaven Born",
    mobile: "Freight by Heaven Born",
  },
  zh: {
    desktop: "货运由华正邦泰执行",
    mobile: "货运由华正邦泰执行",
  },
  ru: {
    desktop: "Перевозки Heaven Born",
    mobile: "Перевозки Heaven Born",
  },
  fr: {
    desktop: "Fret par Heaven Born",
    mobile: "Fret par Heaven Born",
  },
  es: {
    desktop: "Transporte por Heaven Born",
    mobile: "Transporte por Heaven Born",
  },
  ar: {
    desktop: "الشحن عبر Heaven Born",
    mobile: "الشحن عبر Heaven Born",
  },
  pt: {
    desktop: "Transporte pela Heaven Born",
    mobile: "Transporte pela Heaven Born",
  },
  tr: {
    desktop: "Heaven Born ile taşımacılık",
    mobile: "Heaven Born ile taşımacılık",
  },
};

type DesktopDropdownId = 'products' | 'services' | 'markets' | 'language';
type MobileSectionId = 'products' | 'services' | 'markets';

function Dropdown({
  id,
  label,
  children,
  open,
  active = false,
  align = 'left',
  panelClassName = '',
  prerender = false,
  onToggle,
}: {
  id: DesktopDropdownId;
  prerender?: boolean;
  label: React.ReactNode;
  children: React.ReactNode;
  open: boolean;
  active?: boolean;
  align?: 'left' | 'right';
  panelClassName?: string;
  onToggle: (id: DesktopDropdownId) => void;
}) {
  const panelId = `desktop-${id}-menu`;

  return (
    <div className="relative" onBlur={(event) => {
      const next = event.relatedTarget;
      if (id === 'language' && !next) return;
      if (open && !event.currentTarget.contains(next as Node | null)) onToggle(id);
    }}>
      <button
        type="button"
        data-dropdown-trigger={id}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onToggle(id)}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
          event.preventDefault();
          if (!open) onToggle(id);
          const last = event.key === 'ArrowUp';
          window.requestAnimationFrame(() => {
            const items = Array.from(document.getElementById(panelId)?.querySelectorAll<HTMLElement>('a, button, summary') || []).filter(item=>item.getClientRects().length>0);
            items[last ? items.length - 1 : 0]?.focus();
          });
        }}
        className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-2 text-sm font-semibold outline-none transition-colors hover:text-[var(--ddnz-purple-strong)] focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)] ${active ? 'bg-[var(--ddnz-purple-soft)] text-[var(--ddnz-purple-strong)]' : 'text-[var(--ddnz-ink)]'}`}
      >
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {(open || prerender || id === 'language' || id === 'products') ? (
        <div
          hidden={!open}
          id={panelId}
          data-desktop-dropdown-panel={id}
          className={id === 'markets' ? 'fixed left-1/2 top-[82px] z-50 min-w-64 -translate-x-1/2 pt-3' : `absolute top-full z-50 min-w-64 pt-3 ${align === 'right' ? 'right-0 rtl:left-0 rtl:right-auto' : 'left-0 rtl:left-auto rtl:right-0'}`}
        >
          <div className={`max-h-[calc(100dvh-var(--ddnz-header-height,83px)-24px)] overflow-y-auto overscroll-contain rounded-xl border border-slate-200 bg-white p-2 shadow-[0_18px_45px_rgba(15,23,42,0.14)] ${panelClassName}`}>
            {children}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function DropdownLink({ to, children, onNavigate }: { to: string; children: React.ReactNode; onNavigate: () => void }) {
  const targetLanguage = splitNavigationPath(to).locale || 'en';
  return (
    <Link onClick={onNavigate} hrefLang={isEnglishProductPath(to) ? 'en' : targetLanguage} className="block min-h-11 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-[var(--ddnz-purple-soft)] hover:text-[var(--ddnz-purple-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)]" to={to}>
      {children}
    </Link>
  );
}

export default function SourcingHomepageNav({
  showFreightExecutor = false,
  quotePath,
  supportedLanguages,
  articleAlternates,
  pageAlternates,
}: {
  showFreightExecutor?: boolean;
  quotePath?: string;
  supportedLanguages?: Language[];
  articleAlternates?: ArticleHreflangSet['alternates'];
  pageAlternates?: {hrefLang:string; href:string}[];
}) {
  const { language, setLanguage } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileLanguageOpen, setMobileLanguageOpen] = useState(false);
  const mobileLanguageRef = useRef<HTMLDivElement>(null);
  const mobileLanguageTriggerRef = useRef<HTMLButtonElement>(null);
  const [mobileSection, setMobileSection] = useState<MobileSectionId | null>(null);
  const [openDropdown, setOpenDropdown] = useState<DesktopDropdownId | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const collapsedHeaderRef = useRef<HTMLDivElement>(null);
  const eastAsia = useEastAsiaHomepage();
  const native = eastAsia?.locale;
  const nativeNav = native ? eastAsiaHomeNav[native] : undefined;
  const serviceLabels = serviceNavigationLabels[language];
  const labels = {...navLabels[language], services: serviceLabels.heading, ...nativeNav};
  const toolLocale = native || language;
  const freightServices = freightServiceLinks(language).map(service => native ? {
    to:eastAsiaHomePath(native,service.to), label:eastAsia?.labelFor(service.to) ?? service.label,
  } : service);
  const freightQuoteHref = buildQuoteHref({ intent: 'Freight Export', language:native ?? language, source: 'homepage_navigation' });
  const freightQuoteText = native ? eastAsiaFreightHome[native].quote : freightServiceNavigationLabels[language].quote;
  const compactDesktop = ['en', 'zh', 'ar'].includes(language);
  const desktopVisibility = compactDesktop ? 'xl:flex' : 'min-[1440px]:flex';
  const mobileVisibility = compactDesktop ? 'xl:hidden' : 'min-[1440px]:hidden';
  const filmNav = screenProtectorNavigation(language);
  const freightExecutor = freightExecutorLabels[language];
  const prefix = navigationPrefixes[language];
  const localizedPath = (path: string) => native ? eastAsiaHomePath(native,path) : navigationPath(path, language);
  const englishProduct = isEnglishProductPath(location.pathname);
  const processPath = localizedPath('/how-we-work');
  const quoteHref = appendAttribution(quotePath ? localizedPath(quotePath) : `${localizedPath('/get-a-quote')}?leadGoal=${showFreightExecutor ? 'Freight%20Export' : 'Product%20Sourcing'}&source=homepage_navigation`);
  const freightQuoteLabels: Record<Language, string> = { zh: '提交货运需求', en: 'Request freight quote', es: 'Consultar transporte', fr: 'Demander un devis fret', ru: 'Запросить перевозку', ar: 'اطلب عرض شحن', pt: 'Solicitar frete', tr: 'Navlun teklifi alın' };
  const productSurface=['/','/about'].includes(splitNavigationPath(location.pathname).pathname)||(!showFreightExecutor&&splitNavigationPath(location.pathname).pathname==='/get-a-quote') || /\/sourcing\/(?:electric-utility-vehicles|electric-tricycles|electric-scooters|electric-bicycles|home-energy-storage|portable-power-stations)-from-china/.test(location.pathname);
  const wholesaleLabels:Record<Language,string>={en:'Get a wholesale quote',zh:'获取批发报价',fr:'Demander un devis de gros',es:'Cotizar al por mayor',pt:'Solicitar cotação por atacado',ru:'Запросить оптовую цену',tr:'Toptan fiyat teklifi alın',ar:'اطلب عرض سعر بالجملة'};
  const quoteLabel = native ? (showFreightExecutor ? freightQuoteText : eastAsiaSupply[native].primary) : showFreightExecutor ? freightQuoteLabels[language] : productSurface ? wholesaleLabels[language] : labels.start;
  const languageOptions = supportedLanguages || (native || englishProduct ? allNavigationLanguages : supportedNavigationLanguages(location.pathname));
  const freightMenu = nativeNav?.freightMenu ?? freightMenuLabels[language];
  const isProductsPage = /\/products\/?$/.test(location.pathname) || location.pathname.includes('/sourcing/') || location.pathname.includes('/refrigeration-equipment') || /^\/(phone-cases|phone-straps-charms|portable-power)/.test(splitNavigationPath(location.pathname).pathname) || splitNavigationPath(location.pathname).pathname.startsWith('/screen-protectors');
  const isServicesPage = /\/sourcing-services\/?$/.test(location.pathname) || location.pathname.includes('/sourcing-services/');
  const isMarketsPage = location.pathname.includes('/shipping-from-china-to-') || location.pathname.includes('/services/');
  const isInsightsPage = /\/insights\/?$/.test(location.pathname);
  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
  const isHomeRoute = normalizedPath === (native ? '/' + native : prefix || '/');
  const isProcessPage = /\/how-we-work\/?$/.test(location.pathname);
  const isHomePage = isHomeRoute;
  // Keep the server menus and the interactive ones on the same localized link lists.
  const prerender = isHomePage && typeof document === 'undefined';
  const articleTranslation = (locale: string) => {
    const href = pageAlternates?.find(link => link.hrefLang === (locale === 'zh' ? 'zh-cn' : locale))?.href
      ?? articleAlternates?.find(link => link.hrefLang === normalizeArticleLocale(locale))?.href;
    return href ? new URL(href).pathname : undefined;
  };
  const thaiHref = isThaiPreviewEnabled()
    ? articleTranslation('th') ?? thaiPreviewDestination(splitNavigationPath(location.pathname).pathname)
    : undefined;

  const explicitVietnameseHref = pageAlternates?.find(link => link.hrefLang === 'vi')?.href;
  const vietnameseHref = explicitVietnameseHref ? new URL(explicitVietnameseHref).pathname
    : !articleAlternates && isVietnameseAvailable() ? vietnameseRouteFor(location.pathname) : undefined;

  const nativeEastAsia = eastAsiaNativeAlternate(location.pathname);
  const eastAsiaLinks = eastAsiaSiteNativeLinks(location.pathname);
  if (nativeEastAsia && !eastAsiaLinks.some(link => link.hrefLang === nativeEastAsia.hrefLang)) eastAsiaLinks.push(nativeEastAsia);

  const closeDesktopDropdown = () => setOpenDropdown(null);
  const recordServiceOverviewClick = (menu: 'desktop' | 'mobile') => {
    if (isHomePage) trackEvent('service_overview_nav_click', { cta_location: 'homepage_navigation', nav_menu: menu });
  };

  const toggleDesktopDropdown = (id: DesktopDropdownId) => {
    setOpenDropdown((current) => current === id ? null : id);
  };

  useLayoutEffect(() => {
    const collapsed = collapsedHeaderRef.current;
    if (!collapsed) return;
    const root = document.documentElement;
    const previous = root.style.getPropertyValue('--ddnz-header-height');
    const measure = () => {
      const border = headerRef.current ? parseFloat(getComputedStyle(headerRef.current).borderBottomWidth) || 0 : 0;
      root.style.setProperty('--ddnz-header-height', `${Math.ceil(collapsed.getBoundingClientRect().height + border)}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(collapsed);
    return () => {
      observer.disconnect();
      if (previous) root.style.setProperty('--ddnz-header-height', previous);
      else root.style.removeProperty('--ddnz-header-height');
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia(`(min-width: ${compactDesktop ? 1280 : 1440}px)`);
    const onResize = () => { setMobileLanguageOpen(false); setMobileOpen(false); setMobileSection(null); closeDesktopDropdown(); };
    desktop.addEventListener('change', onResize);
    return () => desktop.removeEventListener('change', onResize);
  }, [compactDesktop]);

  useEffect(() => {
    closeDesktopDropdown();
    setMobileLanguageOpen(false);
    setMobileOpen(false);
    setMobileSection(null);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!openDropdown) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeDesktopDropdown();
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const activeTrigger = headerRef.current?.querySelector<HTMLButtonElement>(`[data-dropdown-trigger="${openDropdown}"]`);
      closeDesktopDropdown();
      activeTrigger?.focus();
    };

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [openDropdown]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Tab') {
        const items = Array.from(headerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') || [])
          .filter(item => item.getClientRects().length > 0);
        const first = items[0];
        const last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
        return;
      }
      if (event.key !== 'Escape') return;
      setMobileOpen(false);
      setMobileSection(null);
      mobileTriggerRef.current?.focus();
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileLanguageOpen) return;
    mobileLanguageRef.current?.querySelector<HTMLAnchorElement>('a[aria-current="page"], a')?.focus();
    const onPointer = (event: PointerEvent) => {
      if (!mobileLanguageRef.current?.contains(event.target as Node)) setMobileLanguageOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMobileLanguageOpen(false);
      mobileLanguageTriggerRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [mobileLanguageOpen]);

  const languageHref = (nextLanguage: Language) => {
    const suffix = splitNavigationPath(location.pathname).pathname.replace(/^\/id(?=\/blog\/)/, "");
    return (articleTranslation(nextLanguage) ?? navigationPath(/^\/blog\//.test(suffix) ? '/insights' : suffix, nextLanguage)) + location.search + (/^\/blog\//.test(suffix) ? '' : location.hash);
  };

  const switchLanguage = async (nextLanguage: Language) => {
    const suffix = splitNavigationPath(location.pathname).pathname.replace(/^\/id(?=\/blog\/)/, "");
    let destination = navigationPath(suffix, nextLanguage);

    const blogMatch = suffix.match(/^\/blog\/([^/]+)\/?$/);
    const matchingArticle = articleTranslation(nextLanguage);
    if (matchingArticle) destination = matchingArticle;
    else if (blogMatch) {
      destination = navigationPath('/insights', nextLanguage);
      try {
        const { default: notionBlogPosts } = await import('../data/notionBlogData.json');
        const currentArticle = findArticleByRoute(
          notionBlogPosts as BlogPost[],
          location.pathname.startsWith("/id/blog/") ? "id" : language,
          decodeURIComponent(blogMatch[1]),
        );
        if (currentArticle) {
          destination = articleLanguageSwitchPath(currentArticle, notionBlogPosts as BlogPost[], nextLanguage);
        }
      } catch {
        // The selected language's Insights hub remains available if the article chunk fails.
      }
    }

    setMobileLanguageOpen(false);
    setLanguage(nextLanguage);
    setMobileOpen(false);
    setMobileSection(null);
    closeDesktopDropdown();
    navigate(`${destination}${location.search}${blogMatch ? '' : location.hash}`, {
      replace: englishProduct,
      state: navigationState(location.state, nextLanguage),
    });
  };

  const closeMobile = () => {
    setMobileLanguageOpen(false);
    setMobileOpen(false);
    setMobileSection(null);
  };
  const toggleMobileSection = (section: MobileSectionId) => {
    setMobileSection((current) => current === section ? null : section);
  };

  const productMenu = (onNavigate: () => void, variant: 'desktop' | 'mobile') => <ProductDirectoryMenu language={language} onNavigate={onNavigate} variant={variant}/>;

  return (
    <>
    <SiteHeaderFrame language={native ?? (language === 'zh' ? 'zh-CN' : language)} direction={language === 'ar' ? 'rtl' : 'ltr'} mobileOpen={mobileOpen} headerRef={headerRef}>
      <div ref={collapsedHeaderRef}>
      <div className="mx-auto flex h-[82px] max-w-[1536px] items-center justify-between gap-2 px-4 sm:px-8 lg:px-7 2xl:gap-6 2xl:px-12">
        <Link
          to={localizedPath('/')}
          dir="ltr"
          onClick={() => {
            closeDesktopDropdown();
            closeMobile();
          }}
          className="group flex shrink-0 items-center gap-2.5 rounded-md py-1 pr-1 text-[var(--ddnz-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)] focus-visible:ring-offset-4 rtl:pl-1 rtl:pr-0 sm:gap-3"
          aria-label={`DDNZ Global — ${labels.home}`}
        >
          <DdnzBrand />
        </Link>

        <nav className={`hidden items-center gap-0.5 ${desktopVisibility} 2xl:gap-2`} aria-label={nativeNav ? labels.products+' · '+labels.services : 'Primary navigation'}>
          <Link
            onClick={closeDesktopDropdown}
            aria-current={isHomePage ? 'page' : undefined}
            className={`whitespace-nowrap rounded-lg px-2 py-2 text-sm font-semibold transition-colors hover:text-[var(--ddnz-purple-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)] ${isHomePage ? 'bg-[var(--ddnz-purple-soft)] text-[var(--ddnz-purple-strong)]' : 'text-[var(--ddnz-ink)]'}`}
            to={localizedPath('/')}
          >
            {labels.home}
          </Link>
          <Dropdown id="products" label={native ? labels.products : language==='zh'?'产品目录':language==='en'?'Products':labels.products} open={openDropdown === 'products'} active={isProductsPage} onToggle={toggleDesktopDropdown}>
            {productMenu(closeDesktopDropdown, 'desktop')}
          </Dropdown>
          <Dropdown prerender={prerender} id="services" label={labels.services} open={openDropdown === 'services'} active={isServicesPage} onToggle={toggleDesktopDropdown}>
            <DropdownLink onNavigate={() => { recordServiceOverviewClick('desktop'); closeDesktopDropdown(); }} to={localizedPath('/sourcing-services')}>{nativeNav?.overview ?? serviceLabels.overview}</DropdownLink>
            <DropdownLink onNavigate={closeDesktopDropdown} to={localizedPath('/sourcing-services/inspection-quality-control')}>{labels.qc}</DropdownLink>
            <DropdownLink onNavigate={closeDesktopDropdown} to={localizedPath('/sourcing-services/consolidation-export')}>{labels.consolidation}</DropdownLink>
            <DropdownLink onNavigate={closeDesktopDropdown} to={localizedPath('/sourcing-services/supplier-search')}>{labels.sourcing}</DropdownLink>
          </Dropdown>
          <Dropdown prerender={prerender} id="markets" label={labels.markets} open={openDropdown === 'markets'} active={isMarketsPage} align="right" panelClassName="w-[min(780px,calc(100vw-2rem))]" onToggle={toggleDesktopDropdown}>
            <DdpMenu locale={toolLocale} close={closeDesktopDropdown} />
            <div className="grid grid-cols-3 gap-3">
              <div>
                <p className="px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">{freightMenu.services}</p>
                {freightServices.map(({ to, label }) => (
                  <DropdownLink key={to} onNavigate={closeDesktopDropdown} to={to}>{label}</DropdownLink>
                ))}
                <a href={toolPath(toolLocale)} data-native-navigation className="block rounded-lg px-3 py-2 text-sm font-semibold text-purple-900 hover:bg-purple-50">{toolLabels[toolLocale]}</a>
                <DropdownLink onNavigate={closeDesktopDropdown} to={freightQuoteHref}>{freightQuoteText}</DropdownLink>
              </div>
              <div className="border-l border-slate-200 pl-2 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-2">
                <p className="px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">{freightMenu.regions}</p>
                <FreightDestinationDirectory prerender={prerender} language={language} onNavigate={closeDesktopDropdown} />
              </div>
              <div className="border-l border-slate-200 pl-2 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-2">
                <p className="px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">{freightMenu.routes}</p>
                {siteNavigation.featuredFreightCountries.map((path, index) => <DropdownLink key={path} onNavigate={closeDesktopDropdown} to={localizedPath(path)}>{eastAsia?.labelFor(path) ?? freightCountryLabels[language][index]}</DropdownLink>)}
              </div>
            </div>
          </Dropdown>
          <Link
            onClick={closeDesktopDropdown}
            aria-current={isProcessPage ? 'page' : undefined}
            className={`whitespace-nowrap rounded-lg px-2 py-2 text-sm font-semibold hover:text-[var(--ddnz-purple-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)] ${isProcessPage ? 'bg-[var(--ddnz-purple-soft)] text-[var(--ddnz-purple-strong)]' : 'text-[var(--ddnz-ink)]'}`}
            to={processPath}
          >
            {labels.process}
          </Link>
          <a href={toolPath(toolLocale)} data-native-navigation title={toolLabels[toolLocale]} className={`${native ? "hidden min-[1440px]:inline-flex" : compactDesktop ? "inline-flex" : language === "pt" ? "hidden" : "hidden min-[1650px]:inline-flex"} whitespace-nowrap rounded-lg px-2 py-2 text-sm font-semibold hover:text-purple-900`}>{toolNav[toolLocale]}</a>
          <a
            onClick={closeDesktopDropdown}
            data-native-navigation
            aria-current={isInsightsPage ? 'page' : undefined}
            className={`whitespace-nowrap rounded-lg px-2 py-2 text-sm font-semibold hover:text-[var(--ddnz-purple-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)] ${isInsightsPage ? 'bg-[var(--ddnz-purple-soft)] text-[var(--ddnz-purple-strong)]' : 'text-[var(--ddnz-ink)]'}`}
            href={localizedPath('/insights')}
          >
            {labels.insights}
          </a>
          <Link onClick={closeDesktopDropdown} to={localizedPath('/about/')} aria-current={/\/about\/?$/.test(location.pathname) ? 'page' : undefined} className="whitespace-nowrap rounded-lg px-2 py-2 text-sm font-semibold text-[var(--ddnz-ink)] hover:text-[var(--ddnz-purple-strong)]">{nativeNav?.about ?? aboutCopy[language].nav}</Link>
        </nav>

        <div className={`hidden shrink-0 items-center gap-2 ${desktopVisibility} 2xl:gap-4`}>
          <Dropdown
            id="language"
            align="right"
            open={openDropdown === 'language'}
            onToggle={toggleDesktopDropdown}
            label={(
              <>
              <Globe2 className="h-5 w-5" aria-hidden="true" />
              {nativeNav?.language ?? languageLabels[language]}
              </>
            )}
          >
            {languageOptions.map((item) => (
              <a key={item} href={languageHref(item)} data-native-navigation={pageAlternates ? '' : undefined} onClick={(event) => { if (!pageAlternates && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) { event.preventDefault(); void switchLanguage(item); } }} lang={item === 'zh' ? 'zh-CN' : item} aria-current={!native && item === language ? 'page' : undefined} className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-[var(--ddnz-purple-soft)] hover:text-[var(--ddnz-purple-strong)] rtl:text-right">
                {siteLanguageNames[item]}
              </a>
            ))}
            {thaiHref && <a href={thaiHref} lang="th" hrefLang="th" data-native-navigation className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-[var(--ddnz-purple-soft)]">ไทย</a>}
            {vietnameseHref && <a href={vietnameseHref} lang="vi" hrefLang="vi" data-native-navigation className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-[var(--ddnz-purple-soft)]">Tiếng Việt</a>}
            {eastAsiaLinks.map(nativeEastAsia => <a key={nativeEastAsia.hrefLang} href={new URL(nativeEastAsia.href).pathname} lang={nativeEastAsia.hrefLang} hrefLang={nativeEastAsia.hrefLang} aria-current={native===nativeEastAsia.hrefLang?'page':undefined} data-native-navigation className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-[var(--ddnz-purple-soft)]">{eastAsiaLanguageNames[nativeEastAsia.hrefLang]}</a>)}
          </Dropdown>
          <Link
            to={quoteHref}
            data-analytics-tracked="true"
            onClick={() => {
              closeDesktopDropdown();
              trackEvent('quote_click', { cta_location: 'homepage_navigation', lead_goal: 'product_sourcing' });
            }}
            className="inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[var(--ddnz-action)] px-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--ddnz-coral-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)] focus-visible:ring-offset-2 2xl:px-5"
          >
            {quoteLabel}
          </Link>
        </div>

        <div className={`flex shrink-0 items-center gap-1 ${mobileVisibility}`}>
          <div ref={mobileLanguageRef} className="relative" onBlur={(event) => {
            // Safari can blur the focused link with no next target before a tap fires click.
            // Outside taps already close the menu in the pointerdown handler.
            const next = event.relatedTarget;
            if (next instanceof Node && !event.currentTarget.contains(next)) setMobileLanguageOpen(false);
          }}>
            <button ref={mobileLanguageTriggerRef} type="button" aria-label={nativeNav?.languagePrompt ?? languagePrompts[language]} aria-controls="mobile-language-menu" aria-expanded={mobileLanguageOpen}
              className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-slate-200 px-2 text-sm font-semibold text-[var(--ddnz-purple-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)]"
              onClick={() => { closeDesktopDropdown(); setMobileOpen(false); setMobileLanguageOpen(value => !value); }}
              onKeyDown={event => { if (event.key === 'ArrowDown') { event.preventDefault(); setMobileOpen(false); setMobileLanguageOpen(true); } }}>
              <Globe2 className="h-4 w-4 shrink-0" aria-hidden="true" /><span>{nativeNav?.language ?? languageLabels[language]}</span>
            </button>
            {(mobileLanguageOpen || prerender) && <div hidden={!mobileLanguageOpen} id="mobile-language-menu" className="absolute end-0 top-full z-50 mt-3 grid max-h-[calc(100dvh-100px)] w-64 max-w-[calc(100vw-2rem)] grid-cols-2 gap-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl" aria-label={nativeNav?.languagePrompt ?? languagePrompts[language]}>
              {languageOptions.map(item => <a key={item} href={languageHref(item)} data-native-navigation={pageAlternates ? '' : undefined} lang={item === 'zh' ? 'zh-CN' : item} dir={item === 'ar' ? 'rtl' : 'ltr'} aria-current={!native && item === language ? 'page' : undefined}
                onClick={event => { if (!pageAlternates && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) { event.preventDefault(); void switchLanguage(item); } }}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-[var(--ddnz-purple-soft)] aria-[current=page]:bg-[var(--ddnz-purple-soft)] aria-[current=page]:text-[var(--ddnz-purple-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)]">{siteLanguageNames[item]}</a>)}
              {thaiHref && <a href={thaiHref} lang="th" hrefLang="th" data-native-navigation className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-[var(--ddnz-purple-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)]">ไทย</a>}
              {vietnameseHref && <a href={vietnameseHref} lang="vi" hrefLang="vi" data-native-navigation className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-[var(--ddnz-purple-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)]">Tiếng Việt</a>}
              {eastAsiaLinks.map(nativeEastAsia => <a key={nativeEastAsia.hrefLang} href={new URL(nativeEastAsia.href).pathname} lang={nativeEastAsia.hrefLang} hrefLang={nativeEastAsia.hrefLang} aria-current={native===nativeEastAsia.hrefLang?'page':undefined} data-native-navigation className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-[var(--ddnz-purple-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)]">{eastAsiaLanguageNames[nativeEastAsia.hrefLang]}</a>)}
            </div>}
          </div>
        <button ref={mobileTriggerRef} type="button" className={`grid h-11 w-11 place-items-center rounded-lg text-[var(--ddnz-ink)] hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)] ${mobileVisibility}`} aria-label={mobileOpen ? labels.closeMenu : labels.openMenu} data-close-label={prerender ? labels.closeMenu : undefined} aria-controls="mobile-navigation" aria-expanded={mobileOpen} onClick={() => { setMobileLanguageOpen(false); closeDesktopDropdown(); setMobileOpen((value) => !value); }}>
          {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
        </div>
      </div>

      {showFreightExecutor && <FreightExecutorRibbon label={freightRoles[language].badge} />}

      </div>
      {(mobileOpen || prerender) ? (
        <nav hidden={!mobileOpen} id="mobile-navigation" className={`absolute inset-x-0 top-full max-h-[calc(100dvh-var(--ddnz-header-height,83px))] overscroll-contain overflow-y-auto border-t border-slate-200 bg-white px-5 pb-4 pt-2 shadow-xl ${mobileVisibility}`} aria-label={nativeNav ? labels.openMenu : 'Mobile navigation'}>
          <div className="mx-auto grid max-w-2xl gap-0.5">
            <Link onClick={closeMobile} aria-current={isHomePage ? 'page' : undefined} className={`rounded-lg px-3 py-3 font-semibold ${isHomePage ? 'bg-[var(--ddnz-purple-soft)] text-[var(--ddnz-purple-strong)]' : 'text-[var(--ddnz-ink)] hover:bg-[var(--ddnz-purple-soft)]'}`} to={localizedPath('/')}>{labels.home}</Link>
            <div>
              <button type="button" aria-expanded={mobileSection === 'products'} aria-controls="mobile-products-menu" onClick={() => toggleMobileSection('products')} className={`flex min-h-12 w-full items-center justify-between rounded-lg px-3 py-3 text-left font-semibold rtl:text-right ${isProductsPage ? 'bg-[var(--ddnz-purple-soft)] text-[var(--ddnz-purple-strong)]' : 'text-[var(--ddnz-ink)] hover:bg-[var(--ddnz-purple-soft)]'}`}>
                {native ? labels.products : language==='zh'?'产品目录':language==='en'?'Products':labels.products}<ChevronDown className={`h-4 w-4 transition-transform ${mobileSection === 'products' ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {(mobileSection === 'products' || prerender) ? (
              <div hidden={mobileSection !== 'products'} id="mobile-products-menu" className="mb-1 ml-3 grid border-l-2 border-[var(--ddnz-purple)] pl-2 rtl:ml-0 rtl:mr-3 rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-2">
                {productMenu(closeMobile, 'mobile')}
              </div>
              ) : null}
            </div>
            <div>
              <button type="button" aria-expanded={mobileSection === 'services'} aria-controls="mobile-services-menu" onClick={() => toggleMobileSection('services')} className={`flex min-h-12 w-full items-center justify-between rounded-lg px-3 py-3 text-left font-semibold rtl:text-right ${isServicesPage ? 'bg-[var(--ddnz-purple-soft)] text-[var(--ddnz-purple-strong)]' : 'text-[var(--ddnz-ink)] hover:bg-[var(--ddnz-purple-soft)]'}`}>
                {labels.services}<ChevronDown className={`h-4 w-4 transition-transform ${mobileSection === 'services' ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {(mobileSection === 'services' || prerender) ? (
              <div hidden={mobileSection !== 'services'} id="mobile-services-menu" className="mb-1 ml-3 grid border-l-2 border-[var(--ddnz-purple)] pl-2 rtl:ml-0 rtl:mr-3 rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-2">
                <Link onClick={() => { recordServiceOverviewClick('mobile'); closeMobile(); }} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[var(--ddnz-purple-soft)]" to={localizedPath('/sourcing-services')}>{nativeNav?.overview ?? serviceLabels.overview}</Link>
                <Link onClick={closeMobile} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[var(--ddnz-purple-soft)]" to={localizedPath('/sourcing-services/inspection-quality-control')}>{labels.qc}</Link>
                <Link onClick={closeMobile} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[var(--ddnz-purple-soft)]" to={localizedPath('/sourcing-services/consolidation-export')}>{labels.consolidation}</Link>
                <Link onClick={closeMobile} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[var(--ddnz-purple-soft)]" to={localizedPath('/sourcing-services/supplier-search')}>{labels.sourcing}</Link>
              </div>
              ) : null}
            </div>
            <div>
              <button type="button" aria-expanded={mobileSection === 'markets'} aria-controls="mobile-markets-menu" onClick={() => toggleMobileSection('markets')} className={`flex min-h-12 w-full items-center justify-between rounded-lg px-3 py-3 text-left font-semibold rtl:text-right ${isMarketsPage ? 'bg-[var(--ddnz-purple-soft)] text-[var(--ddnz-purple-strong)]' : 'text-[var(--ddnz-ink)] hover:bg-[var(--ddnz-purple-soft)]'}`}>
                {labels.markets}<ChevronDown className={`h-4 w-4 transition-transform ${mobileSection === 'markets' ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {(mobileSection === 'markets' || prerender) ? (
              <div hidden={mobileSection !== 'markets'} id="mobile-markets-menu" className="mb-1 ml-3 grid border-l-2 border-[var(--ddnz-purple)] pl-2 rtl:ml-0 rtl:mr-3 rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-2">
                <DdpMenu locale={toolLocale} close={closeMobile} />
                <p className="px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">{freightMenu.services}</p>
                {freightServices.map(({ to, label }) => (
                  <DropdownLink key={to} onNavigate={closeMobile} to={to}>{label}</DropdownLink>
                ))}
                <DropdownLink onNavigate={closeMobile} to={freightQuoteHref}>{freightQuoteText}</DropdownLink>
                <p className="mt-2 border-t px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">{freightMenu.regions}</p>
                <FreightDestinationDirectory prerender={prerender} language={language} onNavigate={closeMobile} />
                <p className="mt-2 border-t px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">{freightMenu.routes}</p>
                {siteNavigation.featuredFreightCountries.map((path, index) => <Link key={path} onClick={closeMobile} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[var(--ddnz-purple-soft)]" to={localizedPath(path)}>{eastAsia?.labelFor(path) ?? freightCountryLabels[language][index]}</Link>)}
              </div>
              ) : null}
            </div>
            <Link onClick={closeMobile} aria-current={isProcessPage ? 'page' : undefined} className={`rounded-lg px-3 py-3 font-semibold ${isProcessPage ? 'bg-[var(--ddnz-purple-soft)] text-[var(--ddnz-purple-strong)]' : 'text-[var(--ddnz-ink)] hover:bg-[var(--ddnz-purple-soft)]'}`} to={processPath}>{labels.process}</Link>
            <Link onClick={closeMobile} className="rounded-lg px-3 py-3 font-semibold text-[var(--ddnz-ink)]" to={localizedPath('/about/')}>{nativeNav?.about ?? aboutCopy[language].nav}</Link>
            <a href={toolPath(toolLocale)} data-native-navigation className="block rounded-lg px-3 py-3 font-semibold text-purple-900">{toolLabels[toolLocale]}</a>
            <a onClick={closeMobile} data-native-navigation aria-current={isInsightsPage ? 'page' : undefined} className={`rounded-lg px-3 py-3 font-semibold ${isInsightsPage ? 'bg-[var(--ddnz-purple-soft)] text-[var(--ddnz-purple-strong)]' : 'text-[var(--ddnz-ink)] hover:bg-[var(--ddnz-purple-soft)]'}`} href={localizedPath('/insights')}>{labels.insights}</a>
            <Link onClick={closeMobile} className="mt-2 inline-flex min-h-12 items-center justify-center rounded-lg bg-[var(--ddnz-action)] px-5 font-bold text-white" to={quoteHref}>{quoteLabel}</Link>
          </div>
        </nav>
      ) : null}
    </SiteHeaderFrame>
    {englishProduct && <ProductLanguageNotice />}
    </>
  );
}
