import type { Language } from '../i18n/translations';
import { freightNavCopy } from '../features/freight/freightNavCopy';
import { siteNavigation } from './siteNavigation';
import { navigationPath } from '../lib/productLanguageRouting';
import { canonicalSitePath } from '../lib/notionArticleRouting';

export const freightDestinationGroups = [
  { id: 'middle-east', countries: [
    ['uae', 'AE'], ['saudi-arabia', 'SA'], ['kuwait', 'KW'], ['qatar', 'QA'],
    ['oman', 'OM'], ['bahrain', 'BH'], ['syria', 'SY'],
  ] },
  { id: 'central-asia', countries: [
    ['russia', 'RU'], ['kazakhstan', 'KZ'], ['uzbekistan', 'UZ'],
    ['kyrgyzstan', 'KG'], ['tajikistan', 'TJ'], ['turkmenistan', 'TM'],
  ] },
  { id: 'europe', countries: [
    ['spain', 'ES'], ['germany', 'DE'], ['france', 'FR'], ['italy', 'IT'],
    ['portugal', 'PT'], ['united-kingdom', 'GB'], ['netherlands', 'NL'], ['belgium', 'BE'],
    ['poland', 'PL'], ['sweden', 'SE'], ['greece', 'GR'], ['turkey', 'TR'],
  ] },
  { id: 'east-southeast-asia', countries: [
    ['thailand', 'TH'], ['vietnam', 'VN'], ['indonesia', 'ID'], ['malaysia', 'MY'],
    ['singapore', 'SG'], ['philippines', 'PH'], ['japan', 'JP'], ['south-korea', 'KR'],
  ] },
  { id: 'south-asia', countries: [
    ['india', 'IN'], ['bangladesh', 'BD'], ['pakistan', 'PK'], ['sri-lanka', 'LK'],
  ] },
  { id: 'north-america', countries: [['united-states', 'US'], ['canada', 'CA']] },
  { id: 'latin-america', countries: [
    ['mexico', 'MX'], ['brazil', 'BR'], ['argentina', 'AR'], ['peru', 'PE'],
    ['chile', 'CL'], ['colombia', 'CO'], ['ecuador', 'EC'], ['dominican-republic', 'DO'],
  ] },
  { id: 'central-america', countries: [
    ['panama', 'PA'], ['costa-rica', 'CR'], ['guatemala', 'GT'],
  ] },
  { id: 'west-africa', countries: [
    ['nigeria', 'NG'], ['ghana', 'GH'], ['ivory-coast', 'CI'],
    ['senegal', 'SN'], ['togo', 'TG'], ['benin', 'BJ'],
  ] },
  { id: 'central-africa', countries: [['cameroon', 'CM']] },
  { id: 'north-africa', countries: [['egypt', 'EG'], ['morocco', 'MA']] },
  { id: 'east-southern-africa', countries: [
    ['kenya', 'KE'], ['tanzania', 'TZ'], ['uganda', 'UG'], ['south-africa', 'ZA'],
  ] },
  { id: 'oceania', countries: [['australia', 'AU'], ['new-zealand', 'NZ']] },
] as const;

type RegionId = typeof freightDestinationGroups[number]['id'];
export type FreightDirectoryLanguage = Language | 'th' | 'vi';

const regionLabels = {
  'middle-east': { en: 'Middle East', zh: '中东', ru: 'Ближний Восток', fr: 'Moyen-Orient', es: 'Oriente Medio', ar: 'الشرق الأوسط', pt: 'Oriente Médio', tr: 'Orta Doğu', th: 'ตะวันออกกลาง', vi: 'Trung Đông' },
  'east-southeast-asia': { en: 'East & Southeast Asia', zh: '东亚与东南亚', ru: 'Восточная и Юго-Восточная Азия', fr: 'Asie de l’Est et du Sud-Est', es: 'Asia Oriental y Sudeste Asiático', ar: 'شرق آسيا وجنوب شرقها', pt: 'Leste e Sudeste Asiático', tr: 'Doğu ve Güneydoğu Asya', th: 'เอเชียตะวันออกและเอเชียตะวันออกเฉียงใต้', vi: 'Đông Á và Đông Nam Á' },
  'north-america': { en: 'North America', zh: '北美', ru: 'Северная Америка', fr: 'Amérique du Nord', es: 'Norteamérica', ar: 'أمريكا الشمالية', pt: 'América do Norte', tr: 'Kuzey Amerika', th: 'อเมริกาเหนือ', vi: 'Bắc Mỹ' },
  'east-southern-africa': { en: 'East & Southern Africa', zh: '东非与南部非洲', ru: 'Восточная и Южная Африка', fr: 'Afrique de l’Est et australe', es: 'África Oriental y Austral', ar: 'شرق أفريقيا والجنوب الأفريقي', pt: 'África Oriental e Austral', tr: 'Doğu ve Güney Afrika', th: 'แอฟริกาตะวันออกและตอนใต้', vi: 'Đông và Nam châu Phi' },
  europe: { en: 'Europe', zh: '欧洲', ru: 'Европа', fr: 'Europe', es: 'Europa', ar: 'أوروبا', pt: 'Europa', tr: 'Avrupa', th: 'ยุโรป', vi: 'Châu Âu' },
  'south-asia': { en: 'South Asia', zh: '南亚', ru: 'Южная Азия', fr: 'Asie du Sud', es: 'Asia meridional', ar: 'جنوب آسيا', pt: 'Sul da Ásia', tr: 'Güney Asya', th: 'เอเชียใต้', vi: 'Nam Á' },
  'latin-america': { en: 'Latin America', zh: '拉丁美洲', ru: 'Латинская Америка', fr: 'Amérique latine', es: 'Latinoamérica', ar: 'أمريكا اللاتينية', pt: 'América Latina', tr: 'Latin Amerika', th: 'ลาตินอเมริกา', vi: 'Mỹ Latinh' },
  'central-america': { en: 'Central America', zh: '中美洲', ru: 'Центральная Америка', fr: 'Amérique centrale', es: 'Centroamérica', ar: 'أمريكا الوسطى', pt: 'América Central', tr: 'Orta Amerika', th: 'อเมริกากลาง', vi: 'Trung Mỹ' },
  'west-africa': { en: 'West Africa', zh: '西非', ru: 'Западная Африка', fr: 'Afrique de l’Ouest', es: 'África occidental', ar: 'غرب أفريقيا', pt: 'África Ocidental', tr: 'Batı Afrika', th: 'แอฟริกาตะวันตก', vi: 'Tây Phi' },
  'central-africa': { en: 'Central Africa', zh: '中部非洲', ru: 'Центральная Африка', fr: 'Afrique centrale', es: 'África central', ar: 'وسط أفريقيا', pt: 'África Central', tr: 'Orta Afrika', th: 'แอฟริกากลาง', vi: 'Trung Phi' },
  'north-africa': { en: 'North Africa', zh: '北非', ru: 'Северная Африка', fr: 'Afrique du Nord', es: 'Norte de África', ar: 'شمال أفريقيا', pt: 'Norte de África', tr: 'Kuzey Afrika', th: 'แอฟริกาเหนือ', vi: 'Bắc Phi' },
  oceania: { en: 'Oceania', zh: '大洋洲', ru: 'Океания', fr: 'Océanie', es: 'Oceanía', ar: 'أوقيانوسيا', pt: 'Oceania', tr: 'Okyanusya', th: 'โอเชียเนีย', vi: 'Châu Đại Dương' },
} satisfies Record<Exclude<RegionId, 'central-asia'>, Record<FreightDirectoryLanguage, string>>;

export function freightRegionName(id: RegionId, language: FreightDirectoryLanguage) {
  if (id !== 'central-asia') return regionLabels[id][language];
  if (language === 'th') return 'รัสเซียและเอเชียกลาง';
  if (language === 'vi') return 'Nga và Trung Á';
  return freightNavCopy[language].central;
}

export const regionOverviewLabels: Record<FreightDirectoryLanguage, string> = {
  en: 'View region overview', zh: '查看区域总览', ru: 'Обзор региона', fr: 'Voir la région',
  es: 'Ver resumen regional', ar: 'عرض نظرة عامة على المنطقة', pt: 'Visão geral da região', tr: 'Bölgeye genel bakış',
  th: 'ดูภาพรวมภูมิภาค', vi: 'Xem tổng quan khu vực',
};

const additionalFreightLabels: Record<Language, {heading: string; ddp: string; europeRail: string; centralRail: string; quote: string}> = {
  en: { heading:'Freight services', ddp:'LCL DDP door delivery', europeRail:'China–Europe rail', centralRail:'China–Central Asia rail', quote:'Request a freight quote' },
  zh: { heading:'货运服务', ddp:'海运拼箱 DDP 到门', europeRail:'中欧铁路', centralRail:'中亚铁路', quote:'获取货运报价' },
  ru: { heading:'Грузовые перевозки', ddp:'Сборный груз морем DDP до двери', europeRail:'Железная дорога Китай — Европа', centralRail:'Железная дорога Китай — Центральная Азия', quote:'Запросить стоимость перевозки' },
  fr: { heading:'Services de fret', ddp:'Groupage maritime DDP à domicile', europeRail:'Fret ferroviaire Chine–Europe', centralRail:'Fret ferroviaire Chine–Asie centrale', quote:'Demander un devis de fret' },
  es: { heading:'Servicios de transporte', ddp:'Marítimo LCL DDP a domicilio', europeRail:'Tren China–Europa', centralRail:'Tren China–Asia Central', quote:'Solicitar una cotización de transporte' },
  ar: { heading:'خدمات الشحن', ddp:'شحن بحري جزئي DDP إلى الباب', europeRail:'الشحن بالقطار من الصين إلى أوروبا', centralRail:'الشحن بالقطار من الصين إلى آسيا الوسطى', quote:'اطلب عرض سعر للشحن' },
  pt: { heading:'Serviços de transporte', ddp:'Frete marítimo LCL DDP porta a porta', europeRail:'Transporte ferroviário China–Europa', centralRail:'Transporte ferroviário China–Ásia Central', quote:'Solicitar cotação de transporte' },
  tr: { heading:'Taşımacılık hizmetleri', ddp:'Parsiyel denizyolu DDP kapıya teslim', europeRail:'Çin–Avrupa demiryolu', centralRail:'Çin–Orta Asya demiryolu', quote:'Navlun teklifi alın' },
};

export const freightServiceNavigationLabels = additionalFreightLabels;

export function freightServiceLinks(language: Language) {
  const base = freightNavCopy[language];
  const more = additionalFreightLabels[language];
  const [sea, lcl, air, dg, fba, warehouse] = siteNavigation.freightServices;
  return [
    { to:sea, label:base.sea, inFooter:true },
    { to:lcl, label:base.lcl, inFooter:false },
    { to:air, label:base.air, inFooter:true },
    { to:'/services/ddp-shipping-from-china/', label:more.ddp, inFooter:true },
    { to:'/shipping-from-china-to-europe/#central-asia-road-rail', label:more.europeRail, inFooter:false },
    { to:'/shipping-from-china-to-central-asia/#central-asia-road-rail', label:more.centralRail, inFooter:false },
    { to:dg, label:base.dg, inFooter:false },
    { to:fba, label:base.fba, inFooter:false },
    { to:warehouse, label:base.warehouse, inFooter:false },
  ].map(link => ({ ...link, to: canonicalSitePath(navigationPath(link.to, language)) }));
}
