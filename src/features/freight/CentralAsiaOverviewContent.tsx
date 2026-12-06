import { vietnameseCentralAsia } from '../vietnamese-preview/centralAsia';
import { vietnameseRoutes } from '../vietnamese-preview/routes.mjs';
import { vietnameseHomeLink } from '../vietnamese-preview/homeLocale';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { ThaiBreadcrumbs } from '../thai-preview/pageIdentity';
import { thaiInternalLink, thaiRegionRoutes } from '../thai-preview/routes.mjs';
import { thaiCentralAsia } from './thaiCentralAsia';
import { CentralAsiaInspectionCard } from './CentralAsiaCasePhotos';
import { centralAsiaHeadline, centralAsiaIntro } from './centralAsiaOverviewIntro';
import CentralAsiaRouteOptions from './CentralAsiaRouteOptions';
import {DoorDeliveryLink} from './DoorDeliveryContent';
import { supplementalCorridorFaqs } from './eurasiaCorridors';
import EurasiaRegionalGuide from './EurasiaRegionalGuide';
import FreightBreadcrumbs from './FreightBreadcrumbs';
import FreightRelatedLinks from './FreightRelatedLinks';
import { useState } from 'react';
import type { Language } from '../../i18n/translations';
import { CentralAsiaMap } from '../../components/FreightRouteMap';
import { freightPrefix } from './regions';
import OriginDestinationOpportunities from './OriginDestinationOpportunities';

const destinations = [
  { slug: 'kazakhstan', iso: 'KZ' }, { slug: 'uzbekistan', iso: 'UZ' }, { slug: 'kyrgyzstan', iso: 'KG' },
  { slug: 'tajikistan', iso: 'TJ' }, { slug: 'turkmenistan', iso: 'TM' }, { slug: 'russia', iso: 'RU' },
] as const;
type Copy = {
  home: string; freight: string; title: string; select: string; country: string; cargo: string; mode: string;
  prompt: string; cargoOptions: string[]; modeOptions: string[]; open: string; quote: string; routes: string; map: string;
  mapNote: string; gateway: string; gatewayBody: string; papers: string; papersBody: string; consignee: string; consigneeBody: string;
  proof: string; proofHeading: string; wheel: string; wheelBody: string; road: string; roadBody: string; scope: string;
};
const content: Record<Language, Copy> = {
  en: { home: 'Home', freight: 'Freight services', title: 'China to Central Asia: choose the shipment, not a default country.', select: 'BUILD YOUR ROUTE', country: 'Destination country', cargo: 'Cargo type', mode: 'Transport mode', prompt: 'Select a country', cargoOptions: ['General cargo', 'Heavy industrial parts', 'Consolidated multi-supplier cargo'], modeOptions: ['Compare road and rail', 'Cross-border road', 'Rail freight'], open: 'Open country route', quote: 'Request a route-specific quote', routes: 'COUNTRY ROUTES', map: 'Border gateways and destination cities', mapNote: 'The map locates gateways and cities; drawn corridors are illustrative. Border choice and timetable are confirmed against the actual cargo and service.', gateway: 'Border handling', gatewayBody: 'Rail gauge change and transfer capacity can affect the border dwell time. Ask which gateway and whether a fallback is available.', papers: 'Documents before dispatch', papersBody: 'Align product description, invoice, packing list and any required certification before the cargo reaches the border.', consignee: 'Importer and collection', consigneeBody: 'Confirm the local importer, customs party and whether handover ends at station, warehouse pickup or door.', proof: 'CHINA-SIDE FIELD RECORDS', proofHeading: 'Two real loads, two different planning questions.', wheel: 'Wheel hubs: heavy pallets', wheelBody: 'About 54 hubs per pallet, about 1,900 kg gross and 2.02 m³. Requested scope: destination clearance and notice for warehouse pickup in Kazakhstan or Uzbekistan.', road: 'Jiaozhou to Tashkent: road loading', roadBody: 'Cartons were checked, stacked with timber blocking and secured for a Khorgos–Tashkent road journey. These photos show origin loading, not destination arrival.', scope: 'The pictured records stop at China-side loading. Destination customs release and pickup require shipment-specific evidence.' },
  zh: { home: '首页', freight: '货运服务', title: '中国至中亚：先选具体货物和国家，而不是默认哈萨克斯坦。', select: '组合你的路线', country: '目的国家', cargo: '货物类型', mode: '运输方式', prompt: '先选目的国', cargoOptions: ['普货', '重型工业零部件', '多供应商集货'], modeOptions: ['比较汽运与铁路', '跨境汽运', '铁路运输'], open: '查看国家路线', quote: '获取具体路线报价', routes: '国家线路', map: '口岸与目的城市', mapNote: '地图标注口岸与城市；连线仅作走廊示意。最终口岸和班期按具体货物与服务确认。', gateway: '口岸处理', gatewayBody: '铁路轨距换装与车板能力会影响口岸停留。询价时要问清具体口岸与备选方案。', papers: '发车前的单证', papersBody: '品名、发票、箱单和所需认证在货到口岸前核对一致。', consignee: '进口主体与提货', consigneeBody: '确认当地进口主体、清关责任，以及交付终点是车站、仓库自提还是到门。', proof: '中国端现场记录', proofHeading: '两票真实货物，两种不同的规划重点。', wheel: '轮毂：重货托盘', wheelBody: '一托约54件，毛重约1,900kg、体积约2.02m³。需求为哈萨克斯坦或乌兹别克斯坦清关后通知仓库自提。', road: '胶州至塔什干：汽运装车', roadBody: '纸箱装车前核对，木方分层阻挡并加固，经霍尔果斯发往塔什干。照片仅证明中国端装载。', scope: '照片证据止于中国端装车。目的地清关和自提需要具体运单的交接记录。' },
  ru: { home: 'Главная', freight: 'Грузовые услуги', title: 'Китай — Центральная Азия: выберите груз и страну, а не маршрут по умолчанию.', select: 'СОБРАТЬ МАРШРУТ', country: 'Страна назначения', cargo: 'Тип груза', mode: 'Вид транспорта', prompt: 'Выберите страну', cargoOptions: ['Обычный груз', 'Тяжёлые промышленные детали', 'Сборный груз поставщиков'], modeOptions: ['Сравнить авто и ЖД', 'Международное авто', 'Железная дорога'], open: 'Открыть маршрут', quote: 'Запросить расчёт', routes: 'МАРШРУТЫ ПО СТРАНАМ', map: 'Переходы и города назначения', mapNote: 'Карта показывает географию; линии — схема возможных коридоров. Переход и график уточняются по грузу.', gateway: 'Пограничная обработка', gatewayBody: 'Перегрузка из-за разной колеи и наличие платформ влияют на ожидание. Уточняйте переход и резервный вариант.', papers: 'Документы до отправки', papersBody: 'Согласуйте описание груза, счёт, упаковочный лист и сертификаты до прибытия к границе.', consignee: 'Импортёр и выдача', consigneeBody: 'Уточните местного импортёра и заканчивается ли услуга на станции, складе или у двери.', proof: 'ЗАПИСИ ПОГРУЗКИ В КИТАЕ', proofHeading: 'Два груза — два разных вопроса планирования.', wheel: 'Ступицы: тяжёлые паллеты', wheelBody: 'Около 54 штук, 1 900 кг брутто и 2,02 м³ на паллету. Запрос: оформление и выдача со склада в Казахстане или Узбекистане.', road: 'Цзяочжоу — Ташкент: автопогрузка', roadBody: 'Коробки проверены и закреплены брусом для перевозки через Хоргос. Фото подтверждают только погрузку в Китае.', scope: 'Фото не подтверждают оформление или выдачу в пункте назначения. Нужны записи по конкретной отправке.' },
  fr: { home: 'Accueil', freight: 'Services de fret', title: 'Chine–Asie centrale : choisissez le fret et le pays, pas une route par défaut.', select: 'CONSTRUIRE L’ITINÉRAIRE', country: 'Pays de destination', cargo: 'Type de fret', mode: 'Mode de transport', prompt: 'Choisir un pays', cargoOptions: ['Fret général', 'Pièces industrielles lourdes', 'Groupage multi-fournisseurs'], modeOptions: ['Comparer route et rail', 'Route transfrontalière', 'Fret ferroviaire'], open: 'Voir la route pays', quote: 'Demander un devis', routes: 'ROUTES PAR PAYS', map: 'Passages et villes de destination', mapNote: 'La carte situe les points ; les lignes illustrent des corridors possibles. Passage et horaire sont confirmés selon le fret.', gateway: 'Traitement frontalier', gatewayBody: 'Le changement d’écartement et la disponibilité des wagons influent sur l’attente. Vérifier le passage et une option de secours.', papers: 'Documents avant départ', papersBody: 'Aligner désignation, facture, colisage et certifications avant l’arrivée à la frontière.', consignee: 'Importateur et retrait', consigneeBody: 'Confirmer l’importateur local et si la prestation se termine en gare, en entrepôt ou à domicile.', proof: 'DOSSIERS À L’ORIGINE CHINE', proofHeading: 'Deux chargements, deux points de planification.', wheel: 'Moyeux : palettes lourdes', wheelBody: 'Environ 54 unités, 1 900 kg brut et 2,02 m³ par palette. Demande : dédouanement et retrait en entrepôt au Kazakhstan ou en Ouzbékistan.', road: 'Jiaozhou–Tachkent : chargement routier', roadBody: 'Cartons contrôlés, calés par bois et arrimés pour la route via Khorgos. Les photos ne prouvent que le chargement en Chine.', scope: 'Ces photos ne prouvent ni dédouanement ni retrait à destination ; demander les pièces de l’envoi.' },
  es: { home: 'Inicio', freight: 'Servicios de carga', title: 'China–Asia Central: elige la carga y el país, no una ruta predeterminada.', select: 'CONFIGURAR RUTA', country: 'País de destino', cargo: 'Tipo de carga', mode: 'Modo de transporte', prompt: 'Elegir país', cargoOptions: ['Carga general', 'Piezas industriales pesadas', 'Consolidación de proveedores'], modeOptions: ['Comparar carretera y tren', 'Carretera transfronteriza', 'Ferrocarril'], open: 'Ver ruta del país', quote: 'Solicitar cotización', routes: 'RUTAS POR PAÍS', map: 'Pasos fronterizos y ciudades', mapNote: 'El mapa ubica nodos; las líneas son corredores ilustrativos. Paso y calendario se confirman por carga.', gateway: 'Operación fronteriza', gatewayBody: 'El cambio de ancho de vía y la disponibilidad de vagones afectan la espera. Pregunta por el paso y la alternativa.', papers: 'Documentos antes de salir', papersBody: 'Acordar descripción, factura, lista de empaque y certificaciones antes de llegar a la frontera.', consignee: 'Importador y retiro', consigneeBody: 'Confirmar el importador local y si termina en estación, almacén o domicilio.', proof: 'REGISTROS EN ORIGEN CHINA', proofHeading: 'Dos cargas, dos preguntas distintas.', wheel: 'Bujes: paletas pesadas', wheelBody: 'Unas 54 piezas, 1.900 kg brutos y 2,02 m³ por paleta. Solicitud: despacho y aviso de retiro en Kazajistán o Uzbekistán.', road: 'Jiaozhou–Taskent: carga vial', roadBody: 'Cajas revisadas, bloqueadas con madera y sujetas para el viaje vía Khorgos. Las fotos solo demuestran la carga en China.', scope: 'Las fotos no prueban despacho ni retiro en destino. Solicita registros del envío concreto.' },
  ar: { home: 'الرئيسية', freight: 'خدمات الشحن', title: 'الصين إلى آسيا الوسطى: اختر البضاعة والبلد، لا مساراً افتراضياً.', select: 'كوّن مسارك', country: 'بلد الوجهة', cargo: 'نوع البضاعة', mode: 'وسيلة النقل', prompt: 'اختر البلد', cargoOptions: ['بضاعة عامة', 'قطع صناعية ثقيلة', 'تجميع موردين'], modeOptions: ['قارن البر والسكك', 'نقل بري عابر للحدود', 'شحن بالسكك'], open: 'افتح مسار البلد', quote: 'اطلب عرض سعر', routes: 'مسارات الدول', map: 'المعابر ومدن الوجهة', mapNote: 'الخريطة تحدد المواقع؛ الخطوط تمثل ممرات توضيحية. يؤكد المعبر والجدول حسب الشحنة.', gateway: 'إجراءات المعبر', gatewayBody: 'تؤثر عملية تغيير عربات القطار وتوافرها في مدة الانتظار. اسأل عن المعبر والبديل.', papers: 'المستندات قبل الشحن', papersBody: 'طابق وصف البضاعة والفاتورة وقائمة التعبئة والشهادات قبل وصولها للحدود.', consignee: 'المستورد والاستلام', consigneeBody: 'حدد المستورد المحلي وما إذا كان التسليم في المحطة أو المستودع أو العنوان.', proof: 'سجلات منشأ الصين', proofHeading: 'شحنتان وسؤالان مختلفان في التخطيط.', wheel: 'محاور العجلات: منصات ثقيلة', wheelBody: 'نحو 54 قطعة و1,900 كغ و2.02 م³ للمنصة. المطلوب التخليص والإخطار للاستلام في كازاخستان أو أوزبكستان.', road: 'جياوجو إلى طشقند: تحميل بري', roadBody: 'فُحصت الصناديق وثُبتت بأخشاب وأحزمة لمسار خورغوس. الصور تثبت التحميل في الصين فقط.', scope: 'الصور لا تثبت التخليص أو الاستلام في الوجهة. اطلب سجلات الشحنة المحددة.' },
  pt: { home: 'Início', freight: 'Serviços de frete', title: 'China–Ásia Central: escolha carga e país, não uma rota padrão.', select: 'MONTE SUA ROTA', country: 'País de destino', cargo: 'Tipo de carga', mode: 'Modo de transporte', prompt: 'Escolha um país', cargoOptions: ['Carga geral', 'Peças industriais pesadas', 'Consolidação de fornecedores'], modeOptions: ['Comparar rodovia e ferrovia', 'Rodovia internacional', 'Ferrovia'], open: 'Ver rota do país', quote: 'Solicitar cotação', routes: 'ROTAS POR PAÍS', map: 'Passagens e cidades', mapNote: 'Os pontos são geolocalizados; linhas indicam corredores possíveis. Passagem e horário dependem da carga.', gateway: 'Operação na fronteira', gatewayBody: 'A troca de bitola e a capacidade ferroviária afetam a espera. Verifique a passagem e a alternativa.', papers: 'Documentos antes da partida', papersBody: 'Alinhe descrição, fatura, embalagem e certificados antes da fronteira.', consignee: 'Importador e retirada', consigneeBody: 'Confirme importador local e término no terminal, armazém ou endereço.', proof: 'REGISTROS NA CHINA', proofHeading: 'Duas cargas, duas decisões.', wheel: 'Cubos de roda: paletes pesados', wheelBody: 'Cerca de 54 unidades, 1.900 kg brutos e 2,02 m³ por palete. Escopo solicitado: desembaraço e retirada em armazém.', road: 'Jiaozhou–Tashkent: carregamento rodoviário', roadBody: 'Caixas conferidas, calçadas e amarradas para a rota via Khorgos. Fotos provam apenas o carregamento na China.', scope: 'Fotos não provam desembaraço ou retirada no destino. Peça registros da remessa.' },
  tr: { home: 'Ana sayfa', freight: 'Yük hizmetleri', title: 'Çin–Orta Asya: varsayılan rota değil, yükü ve ülkeyi seçin.', select: 'ROTANIZI OLUŞTURUN', country: 'Varış ülkesi', cargo: 'Yük türü', mode: 'Taşıma türü', prompt: 'Ülke seçin', cargoOptions: ['Genel yük', 'Ağır sanayi parçaları', 'Tedarikçi konsolidasyonu'], modeOptions: ['Kara ve demiryolunu karşılaştır', 'Sınır ötesi karayolu', 'Demiryolu'], open: 'Ülke rotasını açın', quote: 'Teklif isteyin', routes: 'ÜLKE ROTALARI', map: 'Sınır geçitleri ve şehirler', mapNote: 'Konumlar koordinatlıdır; çizgiler olası koridorları gösterir. Geçit ve program yüke göre teyit edilir.', gateway: 'Sınır işlemleri', gatewayBody: 'Hat genişliği değişimi ve vagon kapasitesi beklemeyi etkiler. Geçidi ve alternatifi sorun.', papers: 'Sevk öncesi belgeler', papersBody: 'Ürün tanımı, fatura, koli listesi ve sertifikaları sınırdan önce eşleştirin.', consignee: 'İthalatçı ve teslim alma', consigneeBody: 'Yerel ithalatçıyı ve hizmetin istasyon, depo veya kapıda bitip bitmediğini doğrulayın.', proof: 'ÇİN ÇIKIŞ KAYITLARI', proofHeading: 'İki gerçek yük, iki planlama sorusu.', wheel: 'Tekerlek göbekleri: ağır palet', wheelBody: 'Palet başına yaklaşık 54 parça, 1.900 kg brüt ve 2,02 m³. İstenen kapsam: gümrük ve depodan alma bildirimi.', road: 'Jiaozhou–Taşkent: karayolu yüklemesi', roadBody: 'Kutular kontrol edilip ahşap ve kayışlarla Khorgos güzergâhı için sabitlendi. Fotoğraflar yalnızca Çin yüklemesini kanıtlar.', scope: 'Fotoğraflar varış gümrüğünü veya teslimi kanıtlamaz. Sevkiyata özel kayıtları isteyin.' },
};

const overviewLabels: Record<Language, { region: string; preparation: string }> = {
  en: { region: 'Central Asia & Russia', preparation: 'PRE-DISPATCH' },
  zh: { region: '中亚五国及俄罗斯', preparation: '发车前确认' },
  ru: { region: 'Центральная Азия и Россия', preparation: 'ДО ОТПРАВКИ' },
  fr: { region: 'Asie centrale et Russie', preparation: 'AVANT LE DÉPART' },
  es: { region: 'Asia Central y Rusia', preparation: 'ANTES DE SALIR' },
  ar: { region: 'آسيا الوسطى وروسيا', preparation: 'قبل الإرسال' },
  pt: { region: 'Ásia Central e Rússia', preparation: 'ANTES DO ENVIO' },
  tr: { region: 'Orta Asya ve Rusya', preparation: 'SEVK ÖNCESİ' },
};

export function centralAsiaMetadata(locale: Language) {
  return { title: `${centralAsiaHeadline[locale]} | DDNZ Global`, desc: centralAsiaIntro[locale], keywords: '' };
}

export default function CentralAsiaOverviewContent({ locale }: { locale: Language | 'th' | 'vi' }) {
  const thai = locale === 'th';
  const vi = locale === 'vi';
  const c = vi ? vietnameseCentralAsia.copy : thai ? thaiCentralAsia.copy : content[locale];
  const overview = vi ? {region:vietnameseCentralAsia.name,preparation:'Trước khi xuất phát'} : thai ? {region:thaiCentralAsia.name,preparation:'ตรวจเอกสารและเงื่อนไขก่อนส่ง'} : overviewLabels[locale];
  const prefix = vi ? '/vi' : thai ? '/th' : freightPrefix(locale);
  const countryLink = (slug: string) => vi ? vietnameseHomeLink(`/shipping-from-china-to-${slug}/`) : thai ? thaiInternalLink(`/shipping-from-china-to-${slug}/`) : {href:`${prefix}/shipping-from-china-to-${slug}/`};
  const englishGuideLabel = '';
  const [country, setCountry] = useState('');
  const [cargo, setCargo] = useState('0');
  const [mode, setMode] = useState('0');
  const names = new Intl.DisplayNames([locale === 'zh' ? 'zh-CN' : locale], { type: 'region' });
  const destination = country ? names.of(destinations.find(item => item.slug === country)?.iso || '') || country : overview.region;
  const brief = `${c.country}: ${destination}\n${c.cargo}: ${c.cargoOptions[Number(cargo)]}\n${c.mode}: ${c.modeOptions[Number(mode)]}`;
  const [northRail, setNorthRail] = useState(false);
  const quote = `${prefix}/get-a-quote/?leadGoal=Freight+Export&source=central_asia_route_builder&dest=${encodeURIComponent(destination)}&notes=${encodeURIComponent(brief)}`;
  const quoteProps = vi ? quoteLinkProps(vietnameseRoutes.quote + '?' + new URLSearchParams({leadGoal:'Freight Export',source:'central_asia_route_builder',destinationText:destination,notes:brief}))
    : thai ? quoteLinkProps(quote) : {href:quote};
  return <main id="main-content" className="country-editorial freight-region-unified freight-editorial freight-next freight-central-overview">
    <header className="freight-region-intro"><div className="freight-wrap">
      {vi ? <nav className="freight-region-breadcrumb" aria-label="Đường dẫn"><a href={vietnameseRoutes.home}>Trang chủ</a><span aria-hidden="true"> / </span>
        <a href={vietnameseRoutes.sea}>Vận tải biển</a><span aria-hidden="true"> / </span><span aria-current="page">Trung Á</span></nav> : thai ? <ThaiBreadcrumbs route={thaiRegionRoutes['central-asia']} className="freight-region-breadcrumb"/> : <FreightBreadcrumbs path="/shipping-from-china-to-central-asia/" locale={locale} className="freight-region-breadcrumb"/>}
      <p className="freight-kicker">{overview.region}</p><h1>{vi ? vietnameseCentralAsia.title : thai ? thaiCentralAsia.title : centralAsiaHeadline[locale]}</h1><p className="freight-intro">{vi ? vietnameseCentralAsia.description : thai ? thaiCentralAsia.description : centralAsiaIntro[locale]}</p>
    </div></header>{locale !== 'zh' && <DoorDeliveryLink locale={locale} context="central-asia" destination={vi ? overview.region : undefined}/>}
    <section className="freight-wrap freight-section" aria-labelledby="route-builder-heading"><p className="freight-kicker">{c.select}</p><h2 id="route-builder-heading" className="mt-4">{c.select}</h2>
      <div className="freight-central-selector">
        <label>{c.country}<select value={country} onChange={event => setCountry(event.target.value)}><option value="">{c.prompt}</option>{destinations.map(item => <option key={item.slug} value={item.slug}>{names.of(item.iso)}</option>)}</select></label>
        <label>{c.cargo}<select value={cargo} onChange={event => setCargo(event.target.value)}>{c.cargoOptions.map((value, index) => <option key={value} value={index}>{value}</option>)}</select></label>
        <label>{c.mode}<select value={mode} onChange={event => setMode(event.target.value)}>{c.modeOptions.map((value, index) => <option key={value} value={index}>{value}</option>)}</select></label>
      </div><div className="freight-region-actions">{country && <a className="freight-cta" {...countryLink(country)}>{c.open}{englishGuideLabel && ` · ${englishGuideLabel}`} ↗</a>}<a {...quoteProps}>{c.quote} ↗</a>{locale === 'zh' && <a href="#central-asia-route-map">查看口岸与目的城市 ↓</a>}</div>
    </section>
    <section id="central-asia-route-map" className="freight-region-map-section scroll-mt-32" aria-labelledby="central-map-heading"><div className="freight-wrap">
      <div className="freight-region-section-head"><p className="freight-kicker">01 / {c.map}</p><h2 id="central-map-heading">{c.map}</h2><p>{locale === 'zh' ? '切换查看中亚和北向铁路。图中连线为走廊示意。先按货源地和目的站选始发站，再确认出境口岸、换装和接续运输。' : c.mapNote}</p></div>
      {locale === 'zh' && <div className="freight-central-map-switch" role="group" aria-label="选择走廊">
        <button type="button" aria-pressed={!northRail} aria-controls="central-asia-corridor-map" onClick={() => setNorthRail(false)}>中亚走廊</button>
        <button type="button" aria-pressed={northRail} aria-controls="central-asia-corridor-map" onClick={() => setNorthRail(true)}>北向铁路</button>
      </div>}
      {locale === 'zh' && (northRail ? <ul className="freight-central-map-legend" aria-label="图例">
        <li><span className="mongolia" aria-hidden="true" />武汉经二连浩特、蒙古国至莫斯科</li>
        <li><span className="northeast" aria-hidden="true" />沈阳经满洲里至莫斯科</li>
        <li><span aria-hidden="true" />共同向西方向</li>
      </ul> : <ul className="freight-central-map-legend" aria-label="图例">
        <li><span className="rail" aria-hidden="true" />铁路走廊</li>
        <li><span className="road" aria-hidden="true" />胶州至塔什干公路案例</li>
        <li><span className="connection" aria-hidden="true" />区域接续方向</li>
      </ul>)}
      {locale === 'zh' && <p className="freight-map-mobile-hint">左右滑动查看完整地图</p>}
      <figure id={locale === 'zh' ? 'central-asia-corridor-map' : undefined} className="freight-regional-map" tabIndex={locale === 'zh' ? 0 : undefined} aria-label={locale === 'zh' ? c.map : undefined}><CentralAsiaMap language={locale} showRailOrigins={locale === 'zh'} northRail={northRail} /></figure>
      {locale === 'zh' && <details className="freight-central-map-sources">
        <summary>查看始发站与线路来源</summary>
        <ul>
          <li><a href="https://www.tj.gov.cn/sy/tjxw/202604/t20260417_7283182.html">天津集装箱中心站 → 阿拉山口</a></li>
          <li><a href="https://www.zhengzhou.gov.cn/yshj01/10118608.jhtml">郑州国际陆港 → 霍尔果斯 → 土库曼斯坦阿加拉站</a></li>
          <li><a href="https://www.zc.gov.cn/gzzcjt/gkmlpt/content/10/10347/post_10347462.html">广州增城西站 → 霍尔果斯 → 哈萨克斯坦</a></li>
          <li><a href="https://cbip.xa.gov.cn/xwzx/zyxw/1874719561268363266.html">西安国际港站 → 塔什干</a></li>
          <li><a href="https://www.wuhan.gov.cn/sy/whyw/202611/t20261120_2882972.shtml">武汉吴家山站 → 二连浩特 → 莫斯科</a></li>
          <li><a href="https://swt.ln.gov.cn/swt/ztzl/lnszcqzhfwpt/chfw/gjwltdfw/zoybl%28wyblfw/zoblsyzyxlzyjyssx/index.shtml">沈阳 → 满洲里 → 莫斯科别雷拉斯特站</a></li>
        </ul>
      </details>}
      <OriginDestinationOpportunities context="central-asia" locale={locale} />
    </div></section>
    {locale === 'zh' && <DoorDeliveryLink locale={locale} context="central-asia"/>}
    <section className="freight-wrap freight-section"><p className="freight-kicker">02 / {c.routes}</p><div className="freight-central-country-grid">{destinations.map(item => <a key={item.slug} {...countryLink(item.slug)}><span className={locale === 'zh' ? 'freight-central-country-code' : undefined}>{locale === 'zh' && <img src={`/images/flags/central-asia/${item.iso.toLowerCase()}.svg`} alt="" width="32" height="24" loading="lazy" />}{item.iso}{englishGuideLabel && ` · ${englishGuideLabel}`}</span><h3>{names.of(item.iso)}</h3><span aria-hidden="true">↗</span></a>)}</div></section>
    <section id={locale === 'zh' || locale === 'en' || thai || vi ? 'central-asia-shipping-checklist' : undefined} className="freight-central-risk scroll-mt-32">
      <div className="freight-wrap freight-section">
        <p className="freight-kicker">03 / {overview.preparation}</p>
        {thai && <h2 className="mb-6 mt-4">เอกสารและคำถามก่อนส่งไปเอเชียกลาง</h2>}
        {vi && <h2 className="mb-6 mt-4">Chứng từ và câu hỏi trước khi gửi đến Trung Á</h2>}
        {locale === 'en' && <h2 className="mb-6 mt-4">Central Asia shipment checklist and FAQs</h2>}
        {locale === 'zh' && <h2 className="mb-6 mt-4">中亚出运前核对与常见问题</h2>}
        <div className="freight-steps">{[[c.gateway, c.gatewayBody], [c.papers, c.papersBody], [c.consignee, c.consigneeBody]].map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
        {thai && <div className="mt-6 max-w-3xl">{thaiCentralAsia.faqs.map(([q,a]) => <details key={q} className="border-t border-slate-300 py-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 leading-7">{a}</p></details>)}
          <a className="inline-flex min-h-11 items-center font-bold underline" href="#central-asia-road-rail">เทียบรถบรรทุก รถไฟ และการต่อรถช่วงสุดท้าย</a><p className="mt-2 leading-7">หากส่งตัวอย่างหรืออะไหล่ด่วน ให้ตรวจเที่ยวบิน จุดรับออกจากสนามบิน และเงื่อนไขสำหรับแบตเตอรี่ ของเหลว หรือผงก่อนจอง</p>
        </div>}
        {vi && <div className="mt-6 max-w-3xl">
          {vietnameseCentralAsia.faqs.map(([question,answer]) => <details key={question} className="border-t border-slate-300 py-4"><summary className="cursor-pointer font-bold">{question}</summary><p className="mt-3 leading-7">{answer}</p></details>)}
          <a className="inline-flex min-h-11 items-center font-bold underline" href="#central-asia-road-rail">So sánh xe tải, tàu hỏa và chặng nối</a>
          <p className="mt-2 leading-7">Với mẫu hoặc linh kiện gấp, kiểm chuyến bay, điểm lấy tại sân bay và điều kiện nhận pin, chất lỏng hoặc bột trước khi đặt.</p>
        </div>}
        {(locale === 'zh' || locale === 'en') && <div className="mt-6 max-w-3xl">
          {supplementalCorridorFaqs(locale).map(({ q, a }) => (
            <details key={q} className="border-t border-slate-300 py-4">
              <summary className="cursor-pointer font-bold">{q}</summary>
              <p className="mt-3 leading-7">{a}</p>
            </details>
          ))}
          <a className="inline-flex min-h-11 items-center font-bold underline" href={locale === 'en' ? '#central-asia-road-rail' : '#freight-route-options'}>{locale === 'zh' ? '比较公路、铁路及铁公联运' : 'Compare road, rail and rail-to-road freight'}</a>
          <p className="mt-2 leading-7">{locale === 'zh' ? '紧急样品和备件也可询空运。先确认航班接货条件、机场提货安排，以及电池、液体和粉末是否可收。' : 'For urgent samples or spare parts, ask about air freight. Confirm airline acceptance and airport collection, especially for batteries, liquids and powders.'}</p>
        </div>}
      </div>
    </section>
    <section className="freight-wrap freight-section"><p className="freight-kicker">04 / {c.proof}</p><h2 className="mt-4">{c.proofHeading}</h2>
      <div id={locale === 'zh' ? undefined : 'route-photos'} className={locale === 'zh' ? 'freight-central-cases' : 'freight-central-cases freight-central-cases--three'}><article><img src="/images/operations/central-asia-wheel-hub-case-pallet.webp" alt={c.wheel} loading="lazy" /><div><h3>{c.wheel}</h3><p>{c.wheelBody}</p></div></article><article><img src={locale === 'zh' ? '/images/operations/central-asia-uzbekistan-road-loading-detail.webp' : '/images/operations/central-asia-uzbekistan-road-loading-overview.webp'} alt={locale === 'zh' ? '胶州至塔什干货运的车厢纸箱状态与装载顺序' : c.road} loading="lazy" /><div><h3>{c.road}</h3><p>{c.roadBody}</p></div></article>{locale !== 'zh' && <CentralAsiaInspectionCard locale={locale}/>}</div>
      <p className="freight-region-evidence-note">{c.scope}</p><a className="freight-cta mt-8" {...quoteProps}>{c.quote} ↗</a>
    </section>
  <CentralAsiaRouteOptions locale={locale}/><EurasiaRegionalGuide locale={locale}/><FreightRelatedLinks region="central-asia" locale={locale}/></main>;
}
