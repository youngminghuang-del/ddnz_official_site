import WorldFreightMap from './WorldFreightMap';
import { geoGraticule, geoMercator, geoNaturalEarth1, geoPath, type GeoProjection } from 'd3-geo';
import { ArrowUpRight, MapPinned, Ship, TrainFront, Truck } from 'lucide-react';
import { feature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry, LineString, Polygon } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { useLanguage } from '../contexts/LanguageContext';
import type { Language } from '../i18n/translations';
import { countryGateways, countryGatewayLabels } from '../features/freight/countryGatewayData';
import singaporeCoastline from '../features/freight/singapore-coastline.json';
import bahrainCoastline from '../features/freight/bahrain-coastline.json';

type MapVariant = 'world' | 'central-asia' | 'uzbekistan';
type FreightRouteMapProps = { variant: MapVariant; locale?: Language };
type Coordinate = [longitude: number, latitude: number];
type MapCopy = { eyebrow: string; title: string; description: string; routeNote: string; routeHref: string; routeLabel: string };
type MapNode = {
  id: string; label: string; code?: string; coordinates: Coordinate; labelDx: number; labelDy: number;
  anchor?: 'start' | 'middle' | 'end'; kind?: 'origin' | 'gateway' | 'destination';
};
type MapRoute = { id: string; coordinates: Coordinate[]; kind: 'sea' | 'land' | 'secondary' | 'rail' | 'rail-mongolia' | 'rail-northeast' };

const mapCopyZh: Record<MapVariant, MapCopy> = {
  world: {
    eyebrow: 'GLOBAL FREIGHT NETWORK', title: '从中国连接四个重点采购市场',
    description: '首页总览只展示主要方向和核心门户，让客户快速理解海运、铁路与跨境汽运的覆盖范围。',
    routeNote: '港口与口岸节点按经纬度投影；路线用于表达网络方向，实际起运港、中转点与靠港顺序按货物确认。',
    routeHref: '/services/sea-freight/', routeLabel: '查看货运服务',
  },
  'central-asia': {
    eyebrow: '中亚运输通道', title: '中亚线路不只是一条线',
    description: '地区页突出霍尔果斯、阿拉山口等关键口岸，并把哈萨克斯坦、乌兹别克斯坦和周边市场放进同一张区域图。',
    routeNote: '城市与口岸按真实经纬度定位；口岸选择仍取决于班列计划、车板、货物属性和目的城市。',
    routeHref: '/shipping-from-china-to-central-asia/', routeLabel: '查看中亚线路',
  },
  uzbekistan: {
    eyebrow: 'CHINA TO UZBEKISTAN', title: '把换装、清关和自提节点画清楚',
    description: '国家页以单票运输逻辑展开，客户可以直接看到中国装车、霍尔果斯口岸、塔什干清关仓与客户自提之间的关系。',
    routeNote: '本示例对应胶州装车、全程汽运、塔什干清关仓通知自提；节点位置按真实经纬度投影。',
    routeHref: '/shipping-from-china-to-uzbekistan/', routeLabel: '查看乌兹别克斯坦页',
  },
};

const mapCopyEn: Record<MapVariant, MapCopy> = {
  world: {
    eyebrow: 'GLOBAL FREIGHT NETWORK', title: 'Four priority markets, connected from China',
    description: 'A clear overview of the main ocean and overland gateways, designed to help buyers understand the coverage before opening a route page.',
    routeNote: 'Ports and gateways use projected coordinates. Route lines communicate network direction; actual origin, transshipment and port rotation depend on the cargo.',
    routeHref: '/services/sea-freight/', routeLabel: 'Explore freight services',
  },
  'central-asia': {
    eyebrow: 'CENTRAL ASIA CORRIDORS', title: 'Central Asia is a network, not one line',
    description: 'Khorgos and Alashankou sit in the same regional view as Kazakhstan, Uzbekistan and the surrounding destination markets.',
    routeNote: 'Cities and border gateways use projected coordinates. The operating route still depends on schedules, rolling stock, cargo and destination city.',
    routeHref: '/shipping-from-china-to-central-asia/', routeLabel: 'Explore Central Asia routes',
  },
  uzbekistan: {
    eyebrow: 'CHINA TO UZBEKISTAN', title: 'See every handoff from loading to pickup',
    description: 'The country view connects origin loading, the Khorgos gateway and the Tashkent customs warehouse in one shipment narrative.',
    routeNote: 'This example covers loading in Jiaozhou, cross-border trucking and customer pickup after customs clearance in Tashkent.',
    routeHref: '/shipping-from-china-to-uzbekistan/', routeLabel: 'Explore the Uzbekistan route',
  },
};

const mapCopyInternational: Record<Exclude<Language, 'en' | 'zh'>, Record<MapVariant, MapCopy>> = {
  ru: {
    world: { eyebrow: 'ГЛОБАЛЬНАЯ ГРУЗОВАЯ СЕТЬ', title: 'Четыре приоритетных рынка с отправлением из Китая', description: 'Обзор основных морских и сухопутных узлов помогает оценить покрытие до перехода на страницу маршрута.', routeNote: 'Порты и переходы нанесены по координатам. Линии показывают направление сети; фактические пункты и ротация зависят от груза.', routeHref: '/services/sea-freight/', routeLabel: 'Изучить грузовые услуги' },
    'central-asia': { eyebrow: 'КОРИДОРЫ ЦЕНТРАЛЬНОЙ АЗИИ', title: 'Центральная Азия — это сеть, а не одна линия', description: 'Хоргос и Алашанькоу показаны вместе с Казахстаном, Узбекистаном и соседними рынками назначения.', routeNote: 'Города и переходы нанесены по координатам. Рабочий маршрут зависит от графика, подвижного состава, груза и города назначения.', routeHref: '/shipping-from-china-to-central-asia/', routeLabel: 'Маршруты по Центральной Азии' },
    uzbekistan: { eyebrow: 'ИЗ КИТАЯ В УЗБЕКИСТАН', title: 'Все этапы от погрузки до самовывоза', description: 'Маршрут связывает погрузку в Китае, переход Хоргос и таможенный склад в Ташкенте.', routeNote: 'Пример охватывает погрузку в Цзяочжоу, автоперевозку и самовывоз после оформления в Ташкенте.', routeHref: '/shipping-from-china-to-uzbekistan/', routeLabel: 'Маршрут в Узбекистан' },
  },
  fr: {
    world: { eyebrow: 'RÉSEAU MONDIAL DE FRET', title: 'Quatre marchés prioritaires reliés depuis la Chine', description: 'Vue claire des principales portes maritimes et terrestres avant d’ouvrir la page d’un itinéraire.', routeNote: 'Ports et passages sont positionnés par coordonnées. Les lignes indiquent la direction du réseau ; l’origine et les escales dépendent du fret.', routeHref: '/services/sea-freight/', routeLabel: 'Découvrir les services de fret' },
    'central-asia': { eyebrow: 'CORRIDORS D’ASIE CENTRALE', title: 'L’Asie centrale est un réseau, pas une seule ligne', description: 'Khorgos et Alashankou apparaissent avec le Kazakhstan, l’Ouzbékistan et les marchés voisins.', routeNote: 'Villes et passages sont géolocalisés. Le trajet dépend des horaires, du matériel roulant, du fret et de la destination.', routeHref: '/shipping-from-china-to-central-asia/', routeLabel: 'Explorer les routes d’Asie centrale' },
    uzbekistan: { eyebrow: 'CHINE VERS OUZBÉKISTAN', title: 'Chaque relais, du chargement au retrait', description: 'La vue relie le chargement en Chine, le passage de Khorgos et l’entrepôt douanier de Tachkent.', routeNote: 'Exemple : chargement à Jiaozhou, transport routier transfrontalier et retrait après dédouanement à Tachkent.', routeHref: '/shipping-from-china-to-uzbekistan/', routeLabel: 'Explorer la route vers l’Ouzbékistan' },
  },
  es: {
    world: { eyebrow: 'RED GLOBAL DE TRANSPORTE', title: 'Cuatro mercados prioritarios conectados desde China', description: 'Una vista clara de las principales puertas marítimas y terrestres antes de abrir cada ruta.', routeNote: 'Puertos y pasos usan coordenadas proyectadas. Las líneas muestran la dirección de la red; el origen y las escalas dependen de la carga.', routeHref: '/services/sea-freight/', routeLabel: 'Ver servicios de transporte' },
    'central-asia': { eyebrow: 'CORREDORES DE ASIA CENTRAL', title: 'Asia Central es una red, no una sola línea', description: 'Khorgos y Alashankou aparecen junto con Kazajistán, Uzbekistán y los mercados vecinos.', routeNote: 'Ciudades y pasos están geolocalizados. La ruta depende de horarios, material rodante, carga y destino.', routeHref: '/shipping-from-china-to-central-asia/', routeLabel: 'Explorar rutas de Asia Central' },
    uzbekistan: { eyebrow: 'CHINA A UZBEKISTÁN', title: 'Cada entrega, desde la carga hasta la recogida', description: 'La vista enlaza la carga en China, el paso de Khorgos y el almacén aduanero de Taskent.', routeNote: 'Ejemplo: carga en Jiaozhou, transporte por carretera y recogida tras el despacho en Taskent.', routeHref: '/shipping-from-china-to-uzbekistan/', routeLabel: 'Explorar la ruta de Uzbekistán' },
  },
  ar: {
    world: { eyebrow: 'شبكة الشحن العالمية', title: 'أربعة أسواق ذات أولوية متصلة من الصين', description: 'نظرة واضحة على أهم البوابات البحرية والبرية قبل فتح صفحة كل مسار.', routeNote: 'تظهر الموانئ والمعابر وفق الإحداثيات. توضح الخطوط اتجاه الشبكة، بينما يعتمد المنشأ والتوقف الفعليان على الشحنة.', routeHref: '/services/sea-freight/', routeLabel: 'استكشف خدمات الشحن' },
    'central-asia': { eyebrow: 'ممرات آسيا الوسطى', title: 'آسيا الوسطى شبكة وليست خطاً واحداً', description: 'تظهر خورغوس وألاشانكو مع كازاخستان وأوزبكستان والأسواق المجاورة في خريطة واحدة.', routeNote: 'المدن والمعابر محددة جغرافياً. يعتمد المسار التشغيلي على الجدول والعربات ونوع البضاعة والوجهة.', routeHref: '/shipping-from-china-to-central-asia/', routeLabel: 'استكشف مسارات آسيا الوسطى' },
    uzbekistan: { eyebrow: 'من الصين إلى أوزبكستان', title: 'كل عملية تسليم من التحميل حتى الاستلام', description: 'تربط الخريطة التحميل في الصين وبوابة خورغوس ومستودع الجمارك في طشقند.', routeNote: 'يشمل المثال التحميل في جياوجو والنقل البري واستلام العميل بعد التخليص في طشقند.', routeHref: '/shipping-from-china-to-uzbekistan/', routeLabel: 'استكشف مسار أوزبكستان' },
  },
  pt: {
    world: { eyebrow: 'REDE GLOBAL DE FRETE', title: 'Quatro mercados prioritários conectados à China', description: 'Uma visão clara dos principais portos e corredores terrestres antes de abrir cada rota.', routeNote: 'Portos e passagens usam coordenadas projetadas. As linhas mostram a direção da rede; origem e escalas dependem da carga.', routeHref: '/services/sea-freight/', routeLabel: 'Explorar serviços de frete' },
    'central-asia': { eyebrow: 'CORREDORES DA ÁSIA CENTRAL', title: 'A Ásia Central é uma rede, não uma única linha', description: 'Khorgos e Alashankou aparecem com Cazaquistão, Uzbequistão e mercados vizinhos.', routeNote: 'Cidades e passagens são geolocalizadas. A rota depende de horários, material ferroviário, carga e destino.', routeHref: '/shipping-from-china-to-central-asia/', routeLabel: 'Explorar rotas da Ásia Central' },
    uzbekistan: { eyebrow: 'CHINA AO UZBEQUISTÃO', title: 'Cada etapa, do carregamento à retirada', description: 'A visão liga o carregamento na China, a passagem de Khorgos e o armazém alfandegário de Tashkent.', routeNote: 'Exemplo: carregamento em Jiaozhou, transporte rodoviário e retirada após o desembaraço em Tashkent.', routeHref: '/shipping-from-china-to-uzbekistan/', routeLabel: 'Explorar a rota do Uzbequistão' },
  },
  tr: {
    world: { eyebrow: 'KÜRESEL YÜK AĞI', title: 'Çin’den dört öncelikli pazara bağlantı', description: 'Rota sayfasını açmadan önce ana deniz ve kara geçitlerini gösteren net bir genel bakış.', routeNote: 'Limanlar ve geçitler koordinatlara göre gösterilir. Çizgiler ağ yönünü anlatır; gerçek çıkış ve uğraklar yüke göre belirlenir.', routeHref: '/services/sea-freight/', routeLabel: 'Yük hizmetlerini inceleyin' },
    'central-asia': { eyebrow: 'ORTA ASYA KORİDORLARI', title: 'Orta Asya tek hat değil, bir ağdır', description: 'Khorgos ve Alashankou; Kazakistan, Özbekistan ve çevre pazarlarla aynı görünümde yer alır.', routeNote: 'Şehirler ve geçitler koordinatlarla konumlandırılır. Operasyon rotası program, vagon, yük ve varış şehrine bağlıdır.', routeHref: '/shipping-from-china-to-central-asia/', routeLabel: 'Orta Asya rotalarını inceleyin' },
    uzbekistan: { eyebrow: 'ÇİN’DEN ÖZBEKİSTAN’A', title: 'Yüklemeden teslim almaya her aktarma', description: 'Görünüm Çin’deki yüklemeyi, Khorgos geçidini ve Taşkent gümrük deposunu birleştirir.', routeNote: 'Örnek; Jiaozhou yüklemesi, sınır ötesi karayolu ve Taşkent’te gümrük sonrası müşteri teslim almasını kapsar.', routeHref: '/shipping-from-china-to-uzbekistan/', routeLabel: 'Özbekistan rotasını inceleyin' },
  },
};

const mapUi: Record<Language, { primary: string; secondary: string; node: string; verified: string }> = {
  en: { primary: 'Primary route', secondary: 'Alternative / onward route', node: 'Geolocated node', verified: 'Geographically verified' },
  zh: { primary: '主路线', secondary: '备选 / 延伸路线', node: '经纬度定位节点', verified: '地理位置已核验' },
  ru: { primary: 'Основной маршрут', secondary: 'Альтернативный / дальнейший маршрут', node: 'Геолокационный узел', verified: 'География проверена' },
  fr: { primary: 'Itinéraire principal', secondary: 'Itinéraire alternatif / prolongé', node: 'Point géolocalisé', verified: 'Géographie vérifiée' },
  es: { primary: 'Ruta principal', secondary: 'Ruta alternativa / posterior', node: 'Nodo geolocalizado', verified: 'Geografía verificada' },
  ar: { primary: 'المسار الرئيسي', secondary: 'مسار بديل / لاحق', node: 'نقطة محددة جغرافياً', verified: 'تم التحقق جغرافياً' },
  pt: { primary: 'Rota principal', secondary: 'Rota alternativa / seguinte', node: 'Nó geolocalizado', verified: 'Geografia verificada' },
  tr: { primary: 'Ana rota', secondary: 'Alternatif / devam rotası', node: 'Konumlandırılmış nokta', verified: 'Coğrafya doğrulandı' },
};

const mapSvgUi: Record<Language, {
  worldTitle: string; worldDesc: string; worldCartouche: string;
  centralTitle: string; centralDesc: string; centralCartouche: string;
  uzTitle: string; uzDesc: string; uzCartouche: string; chinaRoad: string; crossBorder: string;
}> = {
  en: { worldTitle: 'DDNZ priority freight routes from China', worldDesc: 'A projected world map connecting South China with gateways in the Middle East, Central Asia, West Africa and Latin America.', worldCartouche: 'PORT & GATEWAY NETWORK', centralTitle: 'China to Central Asia border gateways and destinations', centralDesc: 'A projected regional map connecting Jiaozhou with Central Asia and Moscow through Khorgos or Alashankou.', centralCartouche: 'CENTRAL ASIA LAND CORRIDORS', uzTitle: 'Cross-border road route from Jiaozhou to Tashkent', uzDesc: 'A projected route map from origin loading in Jiaozhou through Khorgos to customs warehousing in Tashkent.', uzCartouche: 'JIAOZHOU → TASHKENT / ROAD', chinaRoad: 'CHINA ROAD LEG', crossBorder: 'CROSS-BORDER ROAD' },
  zh: { worldTitle: 'DDNZ 中国出口全球重点路线图', worldDesc: '使用真实世界边界和港口经纬度，从中国华南连接中东、中亚、西非和拉丁美洲主要门户。', worldCartouche: '港口与口岸网络', centralTitle: '中国至中亚主要跨境运输口岸与城市', centralDesc: '真实经纬度投影下，从胶州经霍尔果斯或阿拉山口连接中亚与莫斯科的区域路线。', centralCartouche: '中亚陆运走廊', uzTitle: '胶州至塔什干跨境汽运节点图', uzDesc: '真实地理底图上，货物在胶州装车，经霍尔果斯出境并在塔什干清关入仓。', uzCartouche: '胶州 → 塔什干 / 汽运', chinaRoad: '中国境内汽运', crossBorder: '跨境汽运' },
  ru: { worldTitle: 'Приоритетные маршруты DDNZ из Китая', worldDesc: 'Карта связывает Южный Китай с узлами Ближнего Востока, Центральной Азии, Западной Африки и Латинской Америки.', worldCartouche: 'СЕТЬ ПОРТОВ И ПЕРЕХОДОВ', centralTitle: 'Пограничные переходы и пункты назначения Центральной Азии', centralDesc: 'Региональная карта из Цзяочжоу через Хоргос или Алашанькоу в Центральную Азию и Москву.', centralCartouche: 'СУХОПУТНЫЕ КОРИДОРЫ ЦЕНТРАЛЬНОЙ АЗИИ', uzTitle: 'Автомаршрут Цзяочжоу — Ташкент', uzDesc: 'Маршрут через Хоргос к таможенному складу в Ташкенте.', uzCartouche: 'ЦЗЯОЧЖОУ → ТАШКЕНТ / АВТО', chinaRoad: 'УЧАСТОК ПО КИТАЮ', crossBorder: 'МЕЖДУНАРОДНЫЙ АВТОМАРШРУТ' },
  fr: { worldTitle: 'Itinéraires fret prioritaires DDNZ depuis la Chine', worldDesc: 'Carte reliant le sud de la Chine aux portes du Moyen-Orient, d’Asie centrale, d’Afrique de l’Ouest et d’Amérique latine.', worldCartouche: 'RÉSEAU DE PORTS ET PASSAGES', centralTitle: 'Passages et destinations entre Chine et Asie centrale', centralDesc: 'Carte régionale de Jiaozhou vers l’Asie centrale et Moscou via Khorgos ou Alashankou.', centralCartouche: 'CORRIDORS TERRESTRES D’ASIE CENTRALE', uzTitle: 'Route routière de Jiaozhou à Tachkent', uzDesc: 'Itinéraire via Khorgos jusqu’à l’entrepôt douanier de Tachkent.', uzCartouche: 'JIAOZHOU → TACHKENT / ROUTE', chinaRoad: 'TRAJET ROUTIER EN CHINE', crossBorder: 'ROUTE TRANSFRONTALIÈRE' },
  es: { worldTitle: 'Rutas prioritarias de DDNZ desde China', worldDesc: 'Mapa que conecta el sur de China con Oriente Medio, Asia Central, África Occidental y América Latina.', worldCartouche: 'RED DE PUERTOS Y PASOS', centralTitle: 'Pasos fronterizos y destinos de Asia Central', centralDesc: 'Mapa regional desde Jiaozhou hacia Asia Central y Moscú por Khorgos o Alashankou.', centralCartouche: 'CORREDORES TERRESTRES DE ASIA CENTRAL', uzTitle: 'Ruta por carretera de Jiaozhou a Taskent', uzDesc: 'Ruta por Khorgos hasta el almacén aduanero de Taskent.', uzCartouche: 'JIAOZHOU → TASKENT / CARRETERA', chinaRoad: 'TRAMO POR CARRETERA EN CHINA', crossBorder: 'CARRETERA TRANSFRONTERIZA' },
  ar: { worldTitle: 'مسارات DDNZ ذات الأولوية من الصين', worldDesc: 'خريطة تربط جنوب الصين ببوابات الشرق الأوسط وآسيا الوسطى وغرب أفريقيا وأمريكا اللاتينية.', worldCartouche: 'شبكة الموانئ والمعابر', centralTitle: 'معابر ووجهات الصين وآسيا الوسطى', centralDesc: 'خريطة إقليمية من جياوجو إلى آسيا الوسطى وموسكو عبر خورغوس أو ألاشانكو.', centralCartouche: 'الممرات البرية لآسيا الوسطى', uzTitle: 'المسار البري من جياوجو إلى طشقند', uzDesc: 'مسار عبر خورغوس إلى مستودع الجمارك في طشقند.', uzCartouche: 'جياوجو ← طشقند / طريق', chinaRoad: 'الجزء البري داخل الصين', crossBorder: 'الطريق العابر للحدود' },
  pt: { worldTitle: 'Rotas prioritárias da DDNZ a partir da China', worldDesc: 'Mapa ligando o sul da China ao Oriente Médio, Ásia Central, África Ocidental e América Latina.', worldCartouche: 'REDE DE PORTOS E PASSAGENS', centralTitle: 'Passagens e destinos entre China e Ásia Central', centralDesc: 'Mapa regional de Jiaozhou à Ásia Central e Moscou por Khorgos ou Alashankou.', centralCartouche: 'CORREDORES TERRESTRES DA ÁSIA CENTRAL', uzTitle: 'Rota rodoviária de Jiaozhou a Tashkent', uzDesc: 'Rota por Khorgos até o armazém alfandegário de Tashkent.', uzCartouche: 'JIAOZHOU → TASHKENT / RODOVIA', chinaRoad: 'TRECHO RODOVIÁRIO NA CHINA', crossBorder: 'RODOVIA TRANSFRONTEIRIÇA' },
  tr: { worldTitle: 'Çin’den DDNZ öncelikli yük rotaları', worldDesc: 'Güney Çin’i Orta Doğu, Orta Asya, Batı Afrika ve Latin Amerika geçitlerine bağlayan harita.', worldCartouche: 'LİMAN VE GEÇİT AĞI', centralTitle: 'Çin–Orta Asya sınır geçitleri ve varış noktaları', centralDesc: 'Jiaozhou’dan Khorgos veya Alashankou üzerinden Orta Asya ve Moskova’ya uzanan bölgesel harita.', centralCartouche: 'ORTA ASYA KARA KORİDORLARI', uzTitle: 'Jiaozhou’dan Taşkent’e karayolu rotası', uzDesc: 'Khorgos üzerinden Taşkent gümrük deposuna uzanan rota.', uzCartouche: 'JIAOZHOU → TAŞKENT / KARAYOLU', chinaRoad: 'ÇİN İÇİ KARAYOLU', crossBorder: 'SINIR ÖTESİ KARAYOLU' },
};

const mapRegionLabels: Record<Language, string[]> = {
  en: ['CHINA', 'KAZAKHSTAN', 'UZBEKISTAN', 'RUSSIA'], zh: ['中国', '哈萨克斯坦', '乌兹别克斯坦', '俄罗斯'],
  ru: ['КИТАЙ', 'КАЗАХСТАН', 'УЗБЕКИСТАН', 'РОССИЯ'], fr: ['CHINE', 'KAZAKHSTAN', 'OUZBÉKISTAN', 'RUSSIE'],
  es: ['CHINA', 'KAZAJISTÁN', 'UZBEKISTÁN', 'RUSIA'], ar: ['الصين', 'كازاخستان', 'أوزبكستان', 'روسيا'],
  pt: ['CHINA', 'CAZAQUISTÃO', 'UZBEQUISTÃO', 'RÚSSIA'], tr: ['ÇİN', 'KAZAKİSTAN', 'ÖZBEKİSTAN', 'RUSYA'],
};
const mapNodeUi: Record<Language, { southChina: string; origin: string; roadRail: string; rail: string; load: string; border: string; customs: string }> = {
  en: { southChina: 'South China ports', origin: 'CHINA ORIGIN', roadRail: 'ROAD / RAIL GATEWAY', rail: 'RAIL GATEWAY', load: 'LOAD & SECURE', border: 'BORDER GATEWAY', customs: 'CUSTOMS WAREHOUSE / PICKUP' },
  zh: { southChina: '华南港口', origin: '中国起运', roadRail: '公路 / 铁路口岸', rail: '铁路口岸', load: '装车与加固', border: '出境口岸', customs: '清关仓 / 通知自提' },
  ru: { southChina: 'Порты Южного Китая', origin: 'ОТПРАВЛЕНИЕ ИЗ КИТАЯ', roadRail: 'АВТО / ЖД ПЕРЕХОД', rail: 'ЖД ПЕРЕХОД', load: 'ПОГРУЗКА И КРЕПЛЕНИЕ', border: 'ПОГРАНПЕРЕХОД', customs: 'ТАМОЖЕННЫЙ СКЛАД / САМОВЫВОЗ' },
  fr: { southChina: 'Ports du sud de la Chine', origin: 'ORIGINE CHINE', roadRail: 'PASSAGE ROUTE / RAIL', rail: 'PASSAGE FERROVIAIRE', load: 'CHARGER ET ARRIMER', border: 'PASSAGE FRONTALIER', customs: 'ENTREPÔT DOUANIER / RETRAIT' },
  es: { southChina: 'Puertos del sur de China', origin: 'ORIGEN CHINA', roadRail: 'PASO VIAL / FERROVIARIO', rail: 'PASO FERROVIARIO', load: 'CARGA Y SUJECIÓN', border: 'PASO FRONTERIZO', customs: 'ALMACÉN ADUANERO / RECOGIDA' },
  ar: { southChina: 'موانئ جنوب الصين', origin: 'منشأ الصين', roadRail: 'بوابة برية / سكة حديد', rail: 'بوابة السكك الحديدية', load: 'تحميل وتثبيت', border: 'بوابة الحدود', customs: 'مستودع جمركي / استلام' },
  pt: { southChina: 'Portos do sul da China', origin: 'ORIGEM CHINA', roadRail: 'PASSAGEM RODOVIÁRIA / FERROVIÁRIA', rail: 'PASSAGEM FERROVIÁRIA', load: 'CARREGAR E FIXAR', border: 'PASSAGEM DE FRONTEIRA', customs: 'ARMAZÉM ALFANDEGÁRIO / RETIRADA' },
  tr: { southChina: 'Güney Çin limanları', origin: 'ÇİN ÇIKIŞI', roadRail: 'KARAYOLU / DEMİRYOLU GEÇİDİ', rail: 'DEMİRYOLU GEÇİDİ', load: 'YÜKLE VE SABİTLE', border: 'SINIR GEÇİDİ', customs: 'GÜMRÜK DEPOSU / TESLİM ALMA' },
};

const WIDTH = 1200;
const HEIGHT = 580;
const topology = worldAtlas as unknown as Topology;
const countries = feature(topology, topology.objects.countries as GeometryCollection) as unknown as FeatureCollection<Geometry, { name?: string }>;
const centralCountryIds = new Set(['156', '398', '417', '643', '762', '795', '860']);
const worldProjection = geoNaturalEarth1().fitExtent([[30, 40], [WIDTH - 30, HEIGHT - 42]], countries);

function extentFeature(west: number, south: number, east: number, north: number): Feature<Polygon> {
  return { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[
    [west, south], [west, north], [east, north], [east, south], [west, south],
  ]] } };
}

const centralProjection = geoMercator().fitExtent([[44, 48], [WIDTH - 44, HEIGHT - 46]], extentFeature(34, 25, 126, 61));
const uzbekistanProjection = geoMercator().fitExtent([[54, 54], [WIDTH - 54, HEIGHT - 56]], extentFeature(66, 30, 123, 49));

function countryClass(country: Feature<Geometry, { name?: string }>, highlighted: Set<string>) {
  const id = String(country.id).padStart(3, '0');
  if (id === '156') return 'freight-map-country freight-map-country-origin';
  if (highlighted.has(id)) return 'freight-map-country freight-map-country-focus';
  return 'freight-map-country';
}

function routeFeature(route: MapRoute): Feature<LineString> {
  return { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: route.coordinates } };
}

function MapBase({ projection, highlighted, clipId, regional = false }: {
  projection: GeoProjection; highlighted: Set<string>; clipId: string; regional?: boolean;
}) {
  const path = geoPath(projection);
  const graticule = geoGraticule().step(regional ? [10, 5] : [30, 20])();
  return (
    <g clipPath={`url(#${clipId})`} aria-hidden="true">
      <path className="freight-map-graticule" d={path(graticule) ?? undefined} />
      <g className="freight-map-countries">
        {countries.features.map((country) => {
          const d = path(country);
          return d ? <path key={String(country.id)} d={d} className={countryClass(country, highlighted)} /> : null;
        })}
      </g>
    </g>
  );
}

function MapRoutes({ routes, projection }: { routes: MapRoute[]; projection: GeoProjection }) {
  const path = geoPath(projection);
  return <g className="freight-map-routes" aria-hidden="true">{routes.map((route) => (
    <path key={route.id} d={path(routeFeature(route)) ?? undefined} className={`freight-route freight-route-${route.kind}`} />
  ))}</g>;
}

function MapNodes({ nodes, projection }: { nodes: MapNode[]; projection: GeoProjection }) {
  return (
    <g className="freight-map-nodes">
      {nodes.map((node) => {
        const point = projection(node.coordinates);
        if (!point) return null;
        const [x, y] = point;
        const anchor = node.anchor ?? (node.labelDx < 0 ? 'end' : node.labelDx > 0 ? 'start' : 'middle');
        const labelX = x + node.labelDx;
        const labelY = y + node.labelDy;
        return (
          <g key={node.id} className={`freight-map-node freight-map-node-${node.kind ?? 'destination'}`}>
            <line x1={x} y1={y} x2={labelX + (anchor === 'start' ? -5 : anchor === 'end' ? 5 : 0)} y2={labelY + (node.labelDy < 0 ? 6 : -12)} className="freight-node-leader" />
            <g transform={`translate(${x} ${y})`}>
              <circle r={node.kind === 'origin' ? 12 : node.kind === 'gateway' ? 9 : 7} />
              <circle r="2.5" className="freight-node-core" />
            </g>
            <text x={labelX} y={labelY} textAnchor={anchor} className="freight-node-label">
              <tspan>{node.label}</tspan>
              {node.code ? <tspan x={labelX} dy="16" className="freight-node-code">{node.code}</tspan> : null}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function MapChrome({ clipId }: { clipId: string }) {
  return (
    <>
      <defs><clipPath id={clipId}><rect width={WIDTH} height={HEIGHT} rx="24" /></clipPath></defs>
      <rect width={WIDTH} height={HEIGHT} rx="24" className="freight-map-ocean" />
    </>
  );
}

function MapCartouche({ label }: { label: string }) {
  const cartoucheWidth = label.length > 24 ? 330 : 285;
  return (
    <g className="freight-map-cartouche" aria-hidden="true">
      <rect x="30" y="26" width={cartoucheWidth} height="42" rx="21" />
      <MapPinned x="48" y="38" width="18" height="18" />
      <text x="78" y="52">{label}</text>
    </g>
  );
}

const worldNodes: MapNode[] = [
  { id: 'south-china', label: 'South China ports', code: 'CHINA ORIGIN', coordinates: [114.26, 22.57], labelDx: 18, labelDy: -24, kind: 'origin' },
  { id: 'jebel-ali', label: 'Jebel Ali', code: 'AEJEA', coordinates: [55.027, 24.985], labelDx: 15, labelDy: 28 },
  { id: 'khorgos', label: 'Khorgos', code: 'CN / KZ GATEWAY', coordinates: [80.411, 44.213], labelDx: 14, labelDy: -26, kind: 'gateway' },
  { id: 'lagos', label: 'Lagos / Apapa', code: 'NGLOS', coordinates: [3.365, 6.44], labelDx: 14, labelDy: -24 },
  { id: 'tema', label: 'Tema', code: 'GHTEM', coordinates: [0.015, 5.674], labelDx: -14, labelDy: 32 },
  { id: 'callao', label: 'Callao', code: 'PECLL', coordinates: [-77.147, -12.055], labelDx: -14, labelDy: -24 },
  { id: 'santos', label: 'Santos', code: 'BRSSZ', coordinates: [-46.3167, -23.9333], labelDx: 14, labelDy: 32 },
  { id: 'manzanillo', label: 'Manzanillo', code: 'MXZLO', coordinates: [-104.3, 19.05], labelDx: -14, labelDy: -24 },
];

const worldRoutes: MapRoute[] = [
  { id: 'uae', kind: 'sea', coordinates: [[114.26, 22.57], [103.85, 1.3], [79.85, 6.95], [55.027, 24.985]] },
  { id: 'khorgos', kind: 'land', coordinates: [[114.26, 22.57], [103.83, 36.06], [87.62, 43.82], [80.411, 44.213]] },
  { id: 'west-africa', kind: 'sea', coordinates: [[114.26, 22.57], [103.85, 1.3], [79.85, 6.95], [18.42, -34.25], [3.365, 6.44]] },
  { id: 'tema', kind: 'secondary', coordinates: [[114.26, 22.57], [103.85, 1.3], [79.85, 6.95], [18.42, -34.25], [0.015, 5.674]] },
  { id: 'callao', kind: 'sea', coordinates: [[114.26, 22.57], [145, 18], [178, 2], [-135, -7], [-77.147, -12.055]] },
  { id: 'santos', kind: 'sea', coordinates: [[114.26, 22.57], [103.85, 1.3], [79.85, -5], [18.42, -34.25], [-46.3167, -23.9333]] },
  { id: 'manzanillo', kind: 'secondary', coordinates: [[114.26, 22.57], [150, 30], [-155, 26], [-104.3, 19.05]] },
];

type OceanRegion = 'middle-east' | 'west-africa' | 'latin-america' | 'europe';
// Additional representative gateways checked against UNECE UN/LOCODE coordinates:
// SAJED 21°28'N 39°10'E; KWSWK 29°21'N 47°56'E.
const additionalRegionNodes: MapNode[] = [
  { id: 'valencia', label: 'Valencia', code: 'ESVLC', coordinates: [-0.32, 39.44], labelDx: -25, labelDy: 35 },
  { id: 'hamburg', label: 'Hamburg', code: 'DEHAM', coordinates: [9.92, 53.52], labelDx: 24, labelDy: -18 },
  { id: 'ningbo', label: 'Ningbo', code: 'EAST CHINA', coordinates: [121.55, 29.8667], labelDx: 24, labelDy: -15, kind: 'origin' },
  { id: 'qingdao', label: 'Qingdao', code: 'NORTH CHINA', coordinates: [120.3167, 36.05], labelDx: -38, labelDy: -49, kind: 'origin' },
  { id: 'jeddah', label: 'Jeddah', code: 'SAJED', coordinates: [39.1667, 21.4667], labelDx: -24, labelDy: 42 },
  { id: 'shuwaikh', label: 'Shuwaikh', code: 'KWSWK', coordinates: [47.9333, 29.35], labelDx: -25, labelDy: -42 },
  { id: 'abidjan', label: 'Abidjan', code: 'CIABJ', coordinates: [-4.0167, 5.3333], labelDx: -26, labelDy: -48 },
];
// Illustrative sea corridor via the Cape, with separate branches for each gateway.
const europeSeaApproach: Coordinate[] = [[114.26, 22.57], [109, 10], [104, 1.3], [97, 6], [78, 1], [46, -28], [21, -37], [12, -35], [-10, -5], [-20, 25], [-13, 36]];
const additionalRegionRoutes: MapRoute[] = [
  { id: 'valencia', kind: 'sea', coordinates: [...europeSeaApproach, [-5.6, 35.95], [-1.4, 36.3], [0.7, 39], [-0.32, 39.44]] },
  { id: 'hamburg', kind: 'secondary', coordinates: [...europeSeaApproach, [-11, 44], [-6.5, 49], [1, 50.5], [4, 53.1], [8.1, 54.1], [9.92, 53.52]] },
  { id: 'jeddah', kind: 'secondary', coordinates: [[114.26, 22.57], [103.85, 1.3], [79.85, 6.95], [45.3, 12.7], [39.1667, 21.4667]] },
  { id: 'shuwaikh', kind: 'secondary', coordinates: [[114.26, 22.57], [103.85, 1.3], [79.85, 6.95], [56.6, 25.8], [47.9333, 29.35]] },
  { id: 'abidjan', kind: 'secondary', coordinates: [[114.26, 22.57], [103.85, 1.3], [79.85, 6.95], [18.42, -34.25], [-4.0167, 5.3333]] },
];
const regionalNetwork: Record<OceanRegion, { nodes: string[]; routes: string[]; countries: string[]; title: string }> = {
  'middle-east': { nodes: ['south-china', 'ningbo', 'qingdao', 'jebel-ali', 'jeddah', 'shuwaikh'], routes: ['uae', 'jeddah', 'shuwaikh'], countries: ['156', '784', '682', '414'], title: 'China to Middle East sea gateways' },
  'west-africa': { nodes: ['south-china', 'ningbo', 'qingdao', 'lagos', 'tema', 'abidjan'], routes: ['west-africa', 'tema', 'abidjan'], countries: ['156', '566', '288', '384'], title: 'China to West Africa sea gateways' },
  europe: { nodes: ['south-china', 'valencia', 'hamburg'], routes: ['valencia', 'hamburg'], countries: ['156', '724', '276'], title: 'China to Europe sea gateways' },
  'latin-america': { nodes: ['south-china', 'ningbo', 'qingdao', 'callao', 'santos', 'manzanillo'], routes: ['callao', 'santos', 'manzanillo'], countries: ['156', '604', '076', '484'], title: 'China to Latin America sea gateways' },
};
const regionalProjections: Record<OceanRegion, GeoProjection> = {
  'middle-east': geoMercator().fitExtent([[36, 45], [WIDTH - 36, HEIGHT - 45]], extentFeature(28, -12, 128, 48)),
  'west-africa': geoMercator().fitExtent([[36, 45], [WIDTH - 36, HEIGHT - 45]], extentFeature(-21, -40, 128, 48)),
  'latin-america': worldProjection,
  europe: geoMercator().fitExtent([[36, 38], [WIDTH - 36, HEIGHT - 38]], { type: 'MultiPoint', coordinates: [[-24, -41], [135, 59]] }),
};

/** Regional network view: exact port nodes, illustrative corridors, never a sailing schedule. */
export function RegionalFreightMap({ region, locale = 'en', title, description, europeGateway, keyboardScroll = false }: { region: OceanRegion; locale?: Language | 'th' | 'vi'; title?: string; description?: string; europeGateway?: 'valencia' | 'hamburg'; keyboardScroll?: boolean }) {
  const network = regionalNetwork[region];
  const gateway = region === 'europe' ? europeGateway : undefined;
  const nodeIds = gateway ? ['south-china', gateway] : network.nodes;
  const routeIds = gateway ? [gateway] : network.routes;
  const nodes = [...worldNodes, ...additionalRegionNodes].filter(node => nodeIds.includes(node.id)).map(node => node.id === 'south-china'
    ? { ...node, label: 'Shenzhen', code: 'SOUTH CHINA', labelDx: 20, labelDy: 34 }
    : {...node});
  const originCodes: Record<Language|'th'|'vi',string[]> = {vi:['MIỀN NAM TRUNG QUỐC','MIỀN ĐÔNG TRUNG QUỐC','MIỀN BẮC TRUNG QUỐC'],th:['จีนตอนใต้','จีนตะวันออก','จีนตอนเหนือ'],en:['SOUTH CHINA','EAST CHINA','NORTH CHINA'],zh:['华南','华东','华北'],es:['SUR DE CHINA','ESTE DE CHINA','NORTE DE CHINA'],pt:['SUL DA CHINA','LESTE DA CHINA','NORTE DA CHINA'],fr:['SUD DE LA CHINE','EST DE LA CHINE','NORD DE LA CHINE'],ru:['ЮГ КИТАЯ','ВОСТОК КИТАЯ','СЕВЕР КИТАЯ'],ar:['جنوب الصين','شرق الصين','شمال الصين'],tr:['GÜNEY ÇİN','DOĞU ÇİN','KUZEY ÇİN']};
  for (const node of nodes) { const index=['south-china','ningbo','qingdao'].indexOf(node.id); if(index>=0)node.code=originCodes[locale][index]; }
  if (locale === 'th') {
    const names: Record<string, string> = { 'south-china': 'เซินเจิ้น', ningbo: 'หนิงโป', qingdao: 'ชิงเต่า', lagos: 'ลากอส', tema: 'เตมา', abidjan: 'อาบีจาน', valencia: 'บาเลนเซีย', hamburg: 'ฮัมบูร์ก' };
    for (const node of nodes) node.label = names[node.id] ?? node.label;
  }
  if(locale==='vi') {
    const names:Record<string,string> = {'south-china':'Thâm Quyến',ningbo:'Ninh Ba',qingdao:'Thanh Đảo'};
    for(const node of nodes) node.label=names[node.id]??node.label;
  }
  const clipId = `regional-${region}-clip`;
  const projection = regionalProjections[region];
  return <figure className="freight-regional-map" aria-label={title || network.title} tabIndex={keyboardScroll ? 0 : undefined}>
    <svg className="freight-map-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-labelledby={`regional-${region}-title regional-${region}-desc`}>
      <title id={`regional-${region}-title`}>{title || network.title}</title>
      <desc id={`regional-${region}-desc`}>{description || 'Geolocated ports and illustrative sea corridors. The actual vessel itinerary is confirmed for each shipment.'}</desc>
      <MapChrome clipId={clipId} />
      <MapBase projection={projection} highlighted={new Set(network.countries)} clipId={clipId} regional />
      <MapRoutes routes={[...worldRoutes, ...additionalRegionRoutes].filter(route => routeIds.includes(route.id))} projection={projection} />
      <MapNodes nodes={nodes} projection={projection} />
    </svg>
  </figure>;
}

const gatewayWidth = 600;
const gatewayHeight = 320;
const gatewayViewport: [Coordinate, Coordinate] = [[0,0],[gatewayWidth,gatewayHeight]];
// The low-resolution world map omits some small islands.
const islandCoastlines = [singaporeCoastline, bahrainCoastline] as Feature<Geometry>[];
const islandIds = new Set(islandCoastlines.map(island => island.id));
const gatewayAtlas = [...countries.features.filter(country => !islandIds.has(country.id)), ...islandCoastlines];

function portLabels(points: Coordinate[]): Coordinate[] {
  const labels: Coordinate[] = [];
  const angles = [-135, 135, -45, 45, 180, 0, -90, 90];
  for (const [index, point] of points.entries()) {
    const [x,y] = point;
    const nearby = points.some(([px,py], i) => i !== index && Math.hypot(px-x, py-y) < 62);
    const options: Coordinate[] = nearby ? [] : [point];
    for (const radius of [43, 65, 87]) {
      for (const angle of angles) {
        const radians = angle * Math.PI / 180;
        options.push([x + radius * Math.cos(radians), y + radius * Math.sin(radians)]);
      }
    }
    const fits = ([lx,ly]: Coordinate) =>
      lx >= 22 && lx <= gatewayWidth - 22 && ly >= 22 && ly <= gatewayHeight - 22 &&
      labels.every(([px,py]) => Math.hypot(px-lx, py-ly) >= 38) &&
      points.every(([px,py], i) => i === index || Math.hypot(px-lx, py-ly) >= 22);
    labels.push(options.find(fits) ?? point);
  }
  return labels;
}

export function CountryGatewayMap({ country, locale, destination, showDestinationHeading = true, focusBounds, labels: localizedLabels }: {
  country: string; locale: Language | 'th' | 'vi'; destination: string; showDestinationHeading?: boolean; focusBounds?: [number,number,number,number];
  labels?: ReturnType<typeof countryGatewayLabels>;
}) {
  const data = countryGateways[country];
  if (!data) return null;
  const target = gatewayAtlas.find(shape => String(shape.id).padStart(3, '0') === data.id);
  if (!target) return null;

  const { title, note, ports } = localizedLabels ?? countryGatewayLabels(country, locale);
  const bounds = focusBounds ?? data.bounds;
  const projection = geoMercator().fitExtent([[44,38],[gatewayWidth-44,gatewayHeight-38]],
    bounds ? extentFeature(...bounds) : target).clipExtent(gatewayViewport);
  const path = geoPath(projection);
  const points = ports.map(port => projection(port.coordinates)!);
  const labels = portLabels(points);
  const mapId = `gateway-${country}`;
  return <figure className="freight-regional-map country-gateway-map" data-country-gateway-map={country}>
    <svg viewBox={`0 0 ${gatewayWidth} ${gatewayHeight}`} role="img" aria-labelledby={`${mapId}-title ${mapId}-description`}>
      <title id={`${mapId}-title`}>{`${destination} · ${title}`}</title>
      <desc id={`${mapId}-description`}>{ports.map(port => port.name).join(' · ')}. {note}</desc>
      <rect width={gatewayWidth} height={gatewayHeight} className="freight-map-ocean" />
      <g aria-hidden="true">
        {gatewayAtlas.map(shape => {
          const d = path(shape);
          return d ? <path key={String(shape.id)} d={d} className="freight-map-country" /> : null;
        })}
        <path d={path(target) ?? undefined} className="freight-map-country freight-map-country-focus" />
        {points.map(([x,y], index) => {
          const [labelX,labelY] = labels[index];
          return <g key={ports[index].name} className="country-gateway-pin" data-port-pin={index+1}>
            <line x1={x} y1={y} x2={labelX} y2={labelY} />
            <circle cx={x} cy={y} r="3" />
            <circle cx={labelX} cy={labelY} r="17" />
            <text x={labelX} y={labelY} dominantBaseline="central" textAnchor="middle">{index+1}</text>
          </g>;
        })}
      </g>
    </svg>
    <figcaption>
      <p className="country-gateway-heading"><strong>{showDestinationHeading ? destination : title}</strong>{showDestinationHeading && <span>{title}</span>}</p>
      <ol>{ports.map((port, index) => <li key={port.name}>
        <span aria-hidden="true">{index+1}</span><bdi>{port.name}</bdi>
      </li>)}</ol>
      <p className="country-gateway-note">{note}</p>
    </figcaption>
  </figure>;
}

const centralNodes: MapNode[] = [
  { id: 'jiaozhou', label: '胶州 / Jiaozhou', code: '中国集货', coordinates: [120.033, 36.264], labelDx: -16, labelDy: -24, kind: 'origin' },
  { id: 'khorgos', label: '霍尔果斯 / Khorgos', code: '公路与铁路口岸', coordinates: [80.411, 44.213], labelDx: 8, labelDy: -58, anchor: 'middle', kind: 'gateway' },
  { id: 'alashankou', label: '阿拉山口 / Alashankou', code: '铁路口岸', coordinates: [82.57, 45.17], labelDx: 38, labelDy: 34, kind: 'gateway' },
  { id: 'almaty', label: '阿拉木图 / Almaty', coordinates: [76.945, 43.238], labelDx: -28, labelDy: 56 },
  { id: 'tashkent', label: '塔什干 / Tashkent', coordinates: [69.24, 41.299], labelDx: -30, labelDy: 24 },
  { id: 'bishkek', label: '比什凯克 / Bishkek', coordinates: [74.57, 42.875], labelDx: -22, labelDy: -34 },
  { id: 'dushanbe', label: '杜尚别 / Dushanbe', coordinates: [68.787, 38.56], labelDx: 22, labelDy: 54 },
  { id: 'moscow', label: '莫斯科 / Moscow', coordinates: [37.617, 55.756], labelDx: 16, labelDy: 30 },
];

const centralNodesEn: MapNode[] = centralNodes.map((node) => ({
  ...node,
  label: ({
    jiaozhou: 'Jiaozhou', khorgos: 'Khorgos', alashankou: 'Alashankou', almaty: 'Almaty',
    tashkent: 'Tashkent', bishkek: 'Bishkek', dushanbe: 'Dushanbe', moscow: 'Moscow',
  } as Record<string, string>)[node.id] ?? node.label,
  code: ({
    jiaozhou: 'CHINA ORIGIN', khorgos: 'ROAD / RAIL GATEWAY', alashankou: 'RAIL GATEWAY',
  } as Record<string, string>)[node.id],
}));

const centralRoutes: MapRoute[] = [
  { id: 'china-khorgos', kind: 'land', coordinates: [[120.033, 36.264], [103.83, 36.06], [87.62, 43.82], [80.411, 44.213]] },
  { id: 'china-alashankou', kind: 'secondary', coordinates: [[120.033, 36.264], [103.83, 36.06], [87.62, 43.82], [82.57, 45.17]] },
  { id: 'khorgos-almaty', kind: 'land', coordinates: [[80.411, 44.213], [76.945, 43.238]] },
  { id: 'khorgos-tashkent', kind: 'land', coordinates: [[80.411, 44.213], [76.89, 42.32], [69.24, 41.299]] },
  { id: 'almaty-bishkek', kind: 'secondary', coordinates: [[76.945, 43.238], [74.57, 42.875]] },
  { id: 'tashkent-dushanbe', kind: 'secondary', coordinates: [[69.24, 41.299], [68.787, 38.56]] },
  { id: 'khorgos-moscow', kind: 'secondary', coordinates: [[80.411, 44.213], [71.43, 51.17], [37.617, 55.756]] },
];

const railOrigins: MapNode[] = [
  { id: 'tianjin', label: '天津', coordinates: [117.72, 39.02], labelDx: 17, labelDy: -15 },
  { id: 'zhengzhou', label: '郑州', coordinates: [113.79, 34.73], labelDx: 17, labelDy: 30 },
  { id: 'guangzhou', label: '广州增城西', coordinates: [113.69, 23.22], labelDx: -16, labelDy: -16 },
];

const centralOverviewRoutes: MapRoute[] = [
  { id: 'jiaozhou-road-example', kind: 'land', coordinates: [[120.033, 36.264], [104.2, 35.1], [96, 39.3], [87.62, 43.82], [80.411, 44.213], [76.89, 42.32], [69.24, 41.299]] },
  { id: 'tianjin-to-alashankou', kind: 'rail', coordinates: [railOrigins[0].coordinates, [113, 40], [104, 39], [96, 41], [87.62, 43.82], [82.57, 45.17]] },
  { id: 'zhengzhou-to-western-trunk', kind: 'rail', coordinates: [railOrigins[1].coordinates, [108.8, 34.4]] },
  { id: 'guangzhou-to-western-trunk', kind: 'rail', coordinates: [railOrigins[2].coordinates, [111.7, 28.1], [108.8, 34.4]] },
  { id: 'western-trunk-to-khorgos', kind: 'rail', coordinates: [[108.8, 34.4], [103.83, 36.06], [94, 40.5], [87.62, 43.82], [80.411, 44.213]] },
  { id: 'alashankou-regional-connection', kind: 'secondary', coordinates: [[82.57, 45.17], [79.7, 45.35], [76.945, 43.238]] },
  ...centralRoutes.filter(route => route.kind === 'secondary' && route.id !== 'china-alashankou'),
];

const northRailNodes: MapNode[] = [
  { id: 'wuhan', label: '武汉', coordinates: [114.2, 30.65], labelDx: -16, labelDy: 24 },
  { id: 'shenyang', label: '沈阳', coordinates: [123.43, 41.8], labelDx: 14, labelDy: 24 },
  { id: 'erenhot', label: '二连浩特', coordinates: [111.98, 43.65], labelDx: -13, labelDy: 26, kind: 'gateway' },
  { id: 'manzhouli', label: '满洲里', coordinates: [117.43, 49.6], labelDx: 18, labelDy: -14, kind: 'gateway' },
  { id: 'ulaanbaatar', label: '乌兰巴托', coordinates: [106.91, 47.92], labelDx: -15, labelDy: -14 },
  { id: 'moscow', label: '莫斯科', coordinates: [37.617, 55.756], labelDx: -15, labelDy: 28 },
];

const northRailRoutes: MapRoute[] = [
  { id: 'wuhan-mongolia-moscow', kind: 'rail-mongolia', coordinates: [[114.2, 30.65], [113.1, 38.2], [111.98, 43.65], [106.91, 47.92], [104.1, 51.9], [82.9, 54.9], [60.6, 56.8]] },
  { id: 'shenyang-manzhouli-moscow', kind: 'rail-northeast', coordinates: [[123.43, 41.8], [124.1, 46.6], [117.43, 49.6], [113.5, 52.3], [94.8, 56.8], [75, 58.3], [60.6, 56.8]] },
  { id: 'north-rail-shared-direction', kind: 'rail', coordinates: [[60.6, 56.8], [37.617, 55.756]] },
];

const regionLabels: Array<{ label: string; coordinates: Coordinate }> = [
  { label: 'CHINA', coordinates: [101, 31] }, { label: 'KAZAKHSTAN', coordinates: [66, 49] },
  { label: 'UZBEKISTAN', coordinates: [61.5, 38.5] }, { label: 'RUSSIA', coordinates: [53, 57] },
];

export function CentralAsiaMap({ language, showRailOrigins = false, northRail = false }: { language: Language | 'th' | 'vi'; showRailOrigins?: boolean; northRail?: boolean }) {
  const localized = language === 'zh';
  const ui = language === 'vi' ? {centralTitle:'Tuyến xe tải và tàu hỏa từ Trung Quốc đến Trung Á',centralDesc:'Vị trí các cửa khẩu và thành phố để tham khảo. Xác nhận tuyến và ga dỡ theo chuyến.',centralCartouche:'Trung Quốc → Trung Á'} : language === 'th' ? {centralTitle:'เส้นทางขนส่งทางรถบรรทุกและรถไฟจากจีนไปเอเชียกลาง',centralDesc:'ตำแหน่งด่านและเมืองอ้างอิง โปรดยืนยันเส้นทางและสถานีลงสินค้าก่อนจอง',centralCartouche:'จีน → เอเชียกลาง'} : mapSvgUi[language];
  const nodeUi = language === 'vi' ? {origin:'Gom hàng đầu Trung Quốc',roadRail:'Cửa khẩu đường bộ và đường sắt',rail:'Cửa khẩu đường sắt'} : language === 'th' ? {origin:'รวมสินค้าต้นทาง',roadRail:'ด่านถนนและราง',rail:'ด่านรถไฟ'} : mapNodeUi[language];
  const names: Record<string,string> = {jiaozhou:'เจียวโจว',khorgos:'ฮอร์กอส',alashankou:'อาลาซานโข่ว',almaty:'อัลมาตี',tashkent:'ทาชเคนต์',bishkek:'บิชเคก',dushanbe:'ดูชานเบ',moscow:'มอสโก'};
  const localNodes = localized ? centralNodes : language === 'vi' ? centralNodesEn.map(node=>node.id==='jiaozhou'?{...node,label:'Giao Châu'}:node) : language === 'th' ? centralNodesEn.map(node=>({...node,label:names[node.id]})) : centralNodesEn;
  const nodes = localNodes.map(node => node.id === 'jiaozhou' ? { ...node, code: nodeUi.origin } : node.id === 'khorgos' ? { ...node, code: nodeUi.roadRail } : node.id === 'alashankou' ? { ...node, code: nodeUi.rail } : node);
  const overviewNodes = showRailOrigins
    ? [...nodes.map(node => ({
        ...node,
        label: node.label.split(' / ')[0],
        code: node.id === 'jiaozhou' ? '公路案例' : node.code,
        ...(node.id === 'jiaozhou' ? { labelDx: 20, labelDy: 18 } : {}),
      })), ...railOrigins]
    : nodes;
  const labels = language === 'vi' ? ['Trung Quốc','Kazakhstan','Uzbekistan','Nga'] : language === 'th' ? ['จีน','คาซัคสถาน','อุซเบกิสถาน','รัสเซีย'] : mapRegionLabels[language];
  const localizedRegionLabels = regionLabels.map((item, index) => ({ ...item, label: labels[index] }));
  return (
    <svg className="freight-map-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-labelledby="freight-central-title freight-central-desc">
      <title id="freight-central-title">{northRail ? '中国至俄罗斯北向铁路走廊示意' : ui.centralTitle}</title>
      <desc id="freight-central-desc">{northRail ? '武汉经二连浩特和蒙古国至莫斯科，沈阳经满洲里至莫斯科。线条表示运输走廊。' : showRailOrigins ? '天津、郑州、广州增城西等铁路始发站和阿拉山口、霍尔果斯口岸的走廊示意，另标出胶州至塔什干的公路案例。' : ui.centralDesc}</desc>
      <MapChrome clipId="central-map-clip" />
      <MapBase projection={centralProjection} highlighted={centralCountryIds} clipId="central-map-clip" regional />
      <MapCartouche label={northRail ? '北向铁路走廊' : ui.centralCartouche} />
      <g className="freight-region-labels" aria-hidden="true">{localizedRegionLabels.map((item) => {
        const point = centralProjection(item.coordinates);
        return point ? <text key={item.label} x={point[0]} y={point[1]}>{item.label}</text> : null;
      })}</g>
      <MapRoutes routes={northRail ? northRailRoutes : showRailOrigins ? centralOverviewRoutes : centralRoutes} projection={centralProjection} />
      <MapNodes nodes={northRail ? northRailNodes : overviewNodes} projection={centralProjection} />
    </svg>
  );
}

const uzbekistanNodes: MapNode[] = [
  { id: 'jiaozhou', label: '胶州', code: '装车与加固', coordinates: [120.033, 36.264], labelDx: -18, labelDy: -28, kind: 'origin' },
  { id: 'khorgos', label: '霍尔果斯', code: '出境口岸', coordinates: [80.411, 44.213], labelDx: 18, labelDy: -32, kind: 'gateway' },
  { id: 'tashkent', label: '塔什干', code: '清关仓 / 通知自提', coordinates: [69.24, 41.299], labelDx: 18, labelDy: 36 },
];
const uzbekistanNodesEn: MapNode[] = [
  { id: 'jiaozhou', label: 'Jiaozhou', code: 'LOAD & SECURE', coordinates: [120.033, 36.264], labelDx: -18, labelDy: -28, kind: 'origin' },
  { id: 'khorgos', label: 'Khorgos', code: 'BORDER GATEWAY', coordinates: [80.411, 44.213], labelDx: 18, labelDy: -32, kind: 'gateway' },
  { id: 'tashkent', label: 'Tashkent', code: 'CUSTOMS WAREHOUSE / PICKUP', coordinates: [69.24, 41.299], labelDx: 18, labelDy: 36 },
];
const uzbekistanRoutes: MapRoute[] = [
  { id: 'jiaozhou-tashkent', kind: 'land', coordinates: [[120.033, 36.264], [103.83, 36.06], [87.62, 43.82], [80.411, 44.213], [76.89, 42.32], [69.24, 41.299]] },
];

function UzbekistanMap({ language }: { language: Language }) {
  const localized = language === 'zh';
  const ui = mapSvgUi[language];
  const nodeUi = mapNodeUi[language];
  const nodes = (localized ? uzbekistanNodes : uzbekistanNodesEn).map(node => node.id === 'jiaozhou' ? { ...node, code: nodeUi.load } : node.id === 'khorgos' ? { ...node, code: nodeUi.border } : { ...node, code: nodeUi.customs });
  const mileposts: Array<{ label: string; coordinates: Coordinate }> = [
    { label: ui.chinaRoad, coordinates: [101, 37.6] },
    { label: ui.crossBorder, coordinates: [75.5, 40.9] },
  ];
  return (
    <svg className="freight-map-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-labelledby="freight-uz-title freight-uz-desc">
      <title id="freight-uz-title">{ui.uzTitle}</title>
      <desc id="freight-uz-desc">{ui.uzDesc}</desc>
      <MapChrome clipId="uzbekistan-map-clip" />
      <MapBase projection={uzbekistanProjection} highlighted={centralCountryIds} clipId="uzbekistan-map-clip" regional />
      <MapCartouche label={ui.uzCartouche} />
      <MapRoutes routes={uzbekistanRoutes} projection={uzbekistanProjection} />
      <MapNodes nodes={nodes} projection={uzbekistanProjection} />
      <g className="freight-route-mileposts" aria-hidden="true">{mileposts.map((item) => {
        const point = uzbekistanProjection(item.coordinates);
        return point ? <g key={item.label} transform={`translate(${point[0]} ${point[1]})`}><rect x="-62" y="-14" width="124" height="28" rx="14" /><text y="4">{item.label}</text></g> : null;
      })}</g>
    </svg>
  );
}

const modeRowsZh: Record<MapVariant, Array<{ label: string; value: string; icon: typeof Ship }>> = {
  world: [
    { label: '海运门户', value: 'Jebel Ali、Lagos、Tema、Callao、Santos、Manzanillo', icon: Ship },
    { label: '陆路门户', value: 'Khorgos、Alashankou', icon: TrainFront },
  ],
  'central-asia': [
    { label: '主要口岸', value: '霍尔果斯 / 阿拉山口', icon: TrainFront },
    { label: '覆盖方式', value: '铁路、跨境汽运、当地仓自提', icon: Truck },
  ],
  uzbekistan: [
    { label: '运输方式', value: '全程汽运', icon: Truck },
    { label: '交付边界', value: '塔什干清关仓，通知客户自提', icon: Ship },
  ],
};

const modeRowsEn: Record<MapVariant, Array<{ label: string; value: string; icon: typeof Ship }>> = {
  world: [
    { label: 'Ocean gateways', value: 'Jebel Ali, Lagos, Tema, Callao, Santos, Manzanillo', icon: Ship },
    { label: 'Overland gateways', value: 'Khorgos, Alashankou', icon: TrainFront },
  ],
  'central-asia': [
    { label: 'Main gateways', value: 'Khorgos / Alashankou', icon: TrainFront },
    { label: 'Service modes', value: 'Rail, cross-border trucking, local warehouse pickup', icon: Truck },
  ],
  uzbekistan: [
    { label: 'Transport mode', value: 'Cross-border trucking', icon: Truck },
    { label: 'Delivery scope', value: 'Tashkent customs warehouse, customer pickup', icon: Ship },
  ],
};

const modeRowsInternational: Record<Exclude<Language, 'en' | 'zh'>, Record<MapVariant, Array<{ label: string; value: string; icon: typeof Ship }>>> = {
  ru: {
    world: [{ label: 'Морские узлы', value: 'Джебель-Али, Лагос, Тема, Кальяо, Сантус, Мансанильо', icon: Ship }, { label: 'Сухопутные переходы', value: 'Хоргос, Алашанькоу', icon: TrainFront }],
    'central-asia': [{ label: 'Основные переходы', value: 'Хоргос / Алашанькоу', icon: TrainFront }, { label: 'Виды сервиса', value: 'Железная дорога, авто, самовывоз со склада', icon: Truck }],
    uzbekistan: [{ label: 'Вид транспорта', value: 'Международная автоперевозка', icon: Truck }, { label: 'Объем доставки', value: 'Таможенный склад в Ташкенте, самовывоз', icon: Ship }],
  },
  fr: {
    world: [{ label: 'Portes maritimes', value: 'Jebel Ali, Lagos, Tema, Callao, Santos, Manzanillo', icon: Ship }, { label: 'Passages terrestres', value: 'Khorgos, Alashankou', icon: TrainFront }],
    'central-asia': [{ label: 'Passages principaux', value: 'Khorgos / Alashankou', icon: TrainFront }, { label: 'Modes de service', value: 'Rail, route transfrontalière, retrait en entrepôt', icon: Truck }],
    uzbekistan: [{ label: 'Mode de transport', value: 'Transport routier transfrontalier', icon: Truck }, { label: 'Périmètre de livraison', value: 'Entrepôt douanier de Tachkent, retrait client', icon: Ship }],
  },
  es: {
    world: [{ label: 'Puertas marítimas', value: 'Jebel Ali, Lagos, Tema, Callao, Santos, Manzanillo', icon: Ship }, { label: 'Pasos terrestres', value: 'Khorgos, Alashankou', icon: TrainFront }],
    'central-asia': [{ label: 'Pasos principales', value: 'Khorgos / Alashankou', icon: TrainFront }, { label: 'Modos de servicio', value: 'Ferrocarril, carretera y recogida en almacén', icon: Truck }],
    uzbekistan: [{ label: 'Modo de transporte', value: 'Carretera transfronteriza', icon: Truck }, { label: 'Alcance de entrega', value: 'Almacén aduanero de Taskent, recogida del cliente', icon: Ship }],
  },
  ar: {
    world: [{ label: 'البوابات البحرية', value: 'جبل علي، لاغوس، تيما، كاياو، سانتوس، مانزانيلو', icon: Ship }, { label: 'البوابات البرية', value: 'خورغوس، ألاشانكو', icon: TrainFront }],
    'central-asia': [{ label: 'المعابر الرئيسية', value: 'خورغوس / ألاشانكو', icon: TrainFront }, { label: 'أنماط الخدمة', value: 'سكك حديدية، نقل بري، استلام من المستودع', icon: Truck }],
    uzbekistan: [{ label: 'وسيلة النقل', value: 'نقل بري عابر للحدود', icon: Truck }, { label: 'نطاق التسليم', value: 'مستودع جمارك طشقند، استلام العميل', icon: Ship }],
  },
  pt: {
    world: [{ label: 'Portos principais', value: 'Jebel Ali, Lagos, Tema, Callao, Santos, Manzanillo', icon: Ship }, { label: 'Passagens terrestres', value: 'Khorgos, Alashankou', icon: TrainFront }],
    'central-asia': [{ label: 'Passagens principais', value: 'Khorgos / Alashankou', icon: TrainFront }, { label: 'Modos de serviço', value: 'Ferrovia, rodovia e retirada no armazém', icon: Truck }],
    uzbekistan: [{ label: 'Modo de transporte', value: 'Transporte rodoviário transfronteiriço', icon: Truck }, { label: 'Escopo de entrega', value: 'Armazém alfandegário de Tashkent, retirada', icon: Ship }],
  },
  tr: {
    world: [{ label: 'Deniz geçitleri', value: 'Jebel Ali, Lagos, Tema, Callao, Santos, Manzanillo', icon: Ship }, { label: 'Kara geçitleri', value: 'Khorgos, Alashankou', icon: TrainFront }],
    'central-asia': [{ label: 'Ana geçitler', value: 'Khorgos / Alashankou', icon: TrainFront }, { label: 'Hizmet türleri', value: 'Demiryolu, karayolu ve depo teslim alma', icon: Truck }],
    uzbekistan: [{ label: 'Taşıma türü', value: 'Sınır ötesi karayolu', icon: Truck }, { label: 'Teslimat kapsamı', value: 'Taşkent gümrük deposu, müşteri teslim alması', icon: Ship }],
  },
};

export default function FreightRouteMap({ variant, locale }: FreightRouteMapProps) {
  const { language } = useLanguage();
  const activeLanguage = locale || language;
  if (variant === 'world') return <WorldFreightMap language={activeLanguage} />;
  const copy = activeLanguage === 'zh' ? mapCopyZh[variant] : activeLanguage === 'en' ? mapCopyEn[variant] : mapCopyInternational[activeLanguage][variant];
  const modeRows = activeLanguage === 'zh' ? modeRowsZh : activeLanguage === 'en' ? modeRowsEn : modeRowsInternational[activeLanguage];
  const ui = mapUi[activeLanguage];
  const prefix = language === 'en' ? '' : language === 'zh' ? '/zh-cn' : `/${language}`;
  return (
    <section className={`freight-map-panel freight-map-panel-${variant}`} aria-labelledby={`freight-map-${variant}-heading`}>
      <div className="freight-map-copy">
        <p className="freight-map-eyebrow">{copy.eyebrow}</p>
        <h2 id={`freight-map-${variant}-heading`}>{copy.title}</h2>
        <p className="freight-map-description">{copy.description}</p>
        <dl className="freight-map-facts">{modeRows[variant].map(({ label, value, icon: Icon }) => (
          <div key={label}><dt><Icon aria-hidden="true" />{label}</dt><dd>{value}</dd></div>
        ))}</dl>
        <a className="freight-map-link" href={`${prefix}${copy.routeHref}`}>{copy.routeLabel}<ArrowUpRight aria-hidden="true" /></a>
      </div>
      <figure className="freight-map-figure">
        {variant === 'central-asia' ? <CentralAsiaMap language={activeLanguage} /> : <UzbekistanMap language={activeLanguage} />}
        <figcaption>
          <span><i className="freight-legend-line freight-legend-line-primary" />{ui.primary}</span>
          <span><i className="freight-legend-line freight-legend-line-secondary" />{ui.secondary}</span>
          <span><i className="freight-legend-node" />{ui.node}</span>
          <span className="freight-map-verified"><MapPinned aria-hidden="true" />{ui.verified}</span>
        </figcaption>
        <p className="freight-map-note">{copy.routeNote}</p>
      </figure>
    </section>
  );
}

type LatinDoorMapProps = {
  market: 'ecuador' | 'dominican-republic';
  labels: { china: string; country: string; ports: string[]; city: string; caption: string };
};

const latinMapWidth = 620;
const latinMapHeight = 172;
const latinViewport:[[number,number],[number,number]]=[[0,0],[latinMapWidth,latinMapHeight]];
const latinOverview = geoMercator().rotate([-168, 0]).fitExtent([[38,24],[582,148]], {
  type:'MultiPoint', coordinates:[[102, 2],[102,37],[-60,37],[-60,2]],
}).clipExtent(latinViewport);
const latinChina: Coordinate = [114.26,22.57];
const latinMaps = {
  ecuador: {
    id:'218', ports:[[-79.907,-2.270],[-80.247,-2.692]], city:[-78.538,-0.211],
    frame:extentFeature(-82.8,-3.5,-76.1,0.65), crossing:[[145,16],[175,11],[-145,8],[-110,4],[-85,-2]],
    labelOffsets:[[-57,-16],[-54,21],[28,-13]],
  },
  'dominican-republic': {
    id:'214', ports:[[-69.629,18.424]], city:[-69.883,18.469],
    frame:extentFeature(-70.35,18.08,-69.14,18.82), crossing:[[146,20],[175,20],[-142,20],[-106,15],[-84,9],[-79.7,9.15],[-75,15]],
    labelOffsets:[[50,22],[-60,-12]],
  },
} satisfies Record<LatinDoorMapProps['market'],{id:string;ports:Coordinate[];city:Coordinate;frame:Feature<Polygon>;crossing:Coordinate[];labelOffsets:Coordinate[]}>;

export function LatinDoorRouteMap({market,labels}: LatinDoorMapProps) {
  const data=latinMaps[market];
  const local=geoMercator().fitExtent([[30,17],[590,155]],data.frame).clipExtent(latinViewport);
  const overviewNodes=[latinChina,data.ports[0]];
  const localNodes=[...data.ports,data.city];
  const mapId='door-route-'+market;
  const describePoint=(projection:GeoProjection, coordinates:Coordinate, name:string, offset:Coordinate, city=false)=>{
    const [x,y]=projection(coordinates)!;
    const [dx,dy]=offset;
    return <g key={name}>
      <circle className={city?'latin-map-city':'latin-map-port'} cx={x} cy={y} r={city?5:5.5}/>
      <text x={x+dx} y={y+dy} textAnchor="middle" unicodeBidi="plaintext">{name}</text>
    </g>;
  };
  return <figure className="latin-route-map" aria-label={[labels.china,labels.country,...labels.ports,labels.city,labels.caption].join(" · ")}>
    <svg viewBox={`0 0 ${latinMapWidth} ${latinMapHeight}`} aria-hidden="true">
      <defs><clipPath id={mapId}><rect width={latinMapWidth} height={latinMapHeight}/></clipPath></defs>
      <rect width={latinMapWidth} height={latinMapHeight} className="freight-map-ocean"/>
      <MapBase projection={latinOverview} highlighted={new Set([data.id])} clipId={mapId}/>
      <MapRoutes projection={latinOverview} routes={[{id:mapId+'-ocean',kind:'sea',coordinates:[latinChina,...data.crossing,data.ports[0]]}]}/>
      {overviewNodes.map((node,i)=>describePoint(latinOverview,node,i?labels.country:labels.china,i?[-102,-10]:[32,24]))}
    </svg>
    <svg className="latin-route-detail" viewBox={`0 0 ${latinMapWidth} ${latinMapHeight}`} aria-hidden="true">
      <defs><clipPath id={mapId+'-detail'}><rect width={latinMapWidth} height={latinMapHeight}/></clipPath></defs>
      <rect width={latinMapWidth} height={latinMapHeight} className="freight-map-ocean"/>
      <MapBase projection={local} highlighted={new Set([data.id])} clipId={mapId+'-detail'} regional/>
      <MapRoutes projection={local} routes={data.ports.map((port,i)=>({id:mapId+'-land-'+i,kind:'land',coordinates:[port,data.city]}))}/>
      {localNodes.map((node,i)=>describePoint(local,node,i===data.ports.length?labels.city:labels.ports[i],data.labelOffsets[i],i===data.ports.length))}
    </svg>
    <figcaption>{labels.caption}</figcaption>
  </figure>;
}
