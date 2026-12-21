import { westAfricaSeaMeta } from './regions';
import { eastAsiaSiteRoute } from '../east-asia-site/routes.mjs';
import type { SiteLocale } from '../east-asia-site/content';
import { eastAsiaSiteSchema } from '../east-asia-site/schema';
import { eastAsiaNativeRoute, eastAsiaSchema } from './east-asia-native/copy';
import { southConeChineseBuyer } from './southConeChineseBuyer';
import { indiaEnglishFreight, usedGoodsBuyerCopy } from './usedGoodsBuyerCopy';
import { CENTRAL_ASIA_DATA } from './centralAsiaCountryData';
import marketStories from './marketStories.json';
import { authoredRegionHandover } from './authoredRegionHandover';
import {isCandidate,candidateInfo,candidateLocale,candidateSchema,candidateTrail,type CandidateLocale} from './candidate-markets/model';
import { centralAsiaHeadline, centralAsiaIntro } from './centralAsiaOverviewIntro';
import { COMPANY } from '../../config/companyIdentity';
import { resolveEurasiaIntro } from './eurasiaPageIntro';
import { getCountryFreightCopy } from './countryFreightCopy';
import centralAfricaCopy from './centralAfricaCopy.json';
import marketRegions from './marketRegions.json';
import {isNewMarket,newMarketMetadata,type NewMarketLocale} from './new-markets/model';
import {isLatinDoorMarket,latinDoorInfo,latinDoorMarkets,latinDoorTrail} from './latinDoorMarket';
import scenarioCopy from './candidate-markets/quoteScenarioCopy.json';
import breadcrumbData from './freightBreadcrumbs.json';
import {destinationForm} from './destinationGrammar';
const origin='https://www.ddnzglobal.com';
export const freightCountries:Record<string,string>={togo:'TG',benin:'BJ',cameroon:'CM','saudi-arabia':'SA',uae:'AE',kuwait:'KW',qatar:'QA',oman:'OM',bahrain:'BH',kazakhstan:'KZ',uzbekistan:'UZ',kyrgyzstan:'KG',tajikistan:'TJ',turkmenistan:'TM',russia:'RU',nigeria:'NG',ghana:'GH',india:'IN',pakistan:'PK',bangladesh:'BD',mexico:'MX',brazil:'BR',argentina:'AR',peru:'PE',chile:'CL',colombia:'CO','ivory-coast':'CI',panama:'PA','costa-rica':'CR',spain:'ES',germany:'DE',senegal:'SN'};
export const freightRegions:Record<string,string[]>={'middle-east':['saudi-arabia','uae','kuwait','qatar','oman','bahrain'],'central-asia':['kazakhstan','uzbekistan','kyrgyzstan','tajikistan','turkmenistan','russia'],'west-africa':['nigeria','ghana','ivory-coast','senegal','togo','benin'],'latin-america':['mexico','brazil','argentina','peru','chile','colombia'],'central-america':['panama','costa-rica'],europe:['spain','germany'],'central-africa':['cameroon']};
const labels:Record<string,string[]>={en:['Shipping from China to {name}','Compare routes from China to {name}, with cargo preparation, importer coordination and the final handover point agreed for each shipment.','Middle East','Central Asia and Russia','West Africa','Latin America'],zh:['中国到{name}货运','规划中国到{name}的货运，按具体货物确认运输路线、进口方衔接及最终交付地点。','中东','中亚及俄罗斯','西非','拉丁美洲'],es:['Envíos de China a {name}','Compare rutas de China a {name}, con preparación de carga, coordinación con el importador y punto final de entrega acordados para cada envío.','Oriente Medio','Asia Central y Rusia','África Occidental','América Latina'],pt:['Transporte da China para {name}','Compare rotas da China para {name}, com preparação da carga, coordenação com o importador e ponto final de entrega definidos para cada envio.','Oriente Médio','Ásia Central e Rússia','África Ocidental','América Latina'],fr:['Transport de Chine vers {name}','Comparez les routes de Chine vers {name}, avec préparation du fret, coordination avec l’importateur et point de remise final définis pour chaque expédition.','Moyen-Orient','Asie centrale et Russie','Afrique de l’Ouest','Amérique latine'],ru:['Доставка грузов из Китая {name}','Сравните маршруты из Китая {name}. Подготовка груза, взаимодействие с импортёром и конечный пункт передачи согласуются для каждой отправки.','Ближний Восток','Центральная Азия и Россия','Западная Африка','Латинская Америка'],ar:['الشحن من الصين إلى {name}','قارن مسارات الشحن من الصين إلى {name} مع تجهيز البضاعة والتنسيق مع المستورد وتحديد نقطة التسليم النهائية لكل شحنة.','الشرق الأوسط','آسيا الوسطى وروسيا','غرب أفريقيا','أمريكا اللاتينية'],tr:['Çin’den {name} yük taşımacılığı','Çin’den {name} taşıma seçeneklerini karşılaştırın; yük hazırlığı, ithalatçı koordinasyonu ve son teslim noktası her sevkiyat için belirlenir.','Orta Doğu','Orta Asya ve Rusya','Batı Afrika','Latin Amerika']};
export function freightPageInfo(path:string,language?:string){
 const parts=path.split('?')[0].split('#')[0].split('/').filter(Boolean);const last=parts.at(-1)||'';
 // Japanese and Korean use their own page copy and schema registry.
 if (['ja','ko'].includes(language || parts[0])) return null;
 if(!last.startsWith('shipping-from-china-to-'))return null;
 const slug=last.slice('shipping-from-china-to-'.length);if(isCandidate(slug)){const locale=candidateLocale(language||(parts.length>1?parts[0]:'en'));return locale?candidateInfo(slug,locale):null;}if(isLatinDoorMarket(slug)){
  const locale=candidateLocale(language||(parts.length>1?parts[0]:'en'));
  return locale?{...latinDoorInfo(slug,locale),url:`${origin}${latinDoorInfo(slug,locale).prefix}/${last}/`}:null;
 }
 if(isNewMarket(slug)){const locale=(language||(parts.length>1?parts[0]:'en')).replace('zh-cn','zh') as NewMarketLocale;const m=newMarketMetadata(slug,locale),prefix=locale==='en'?'':locale==='zh'?'/zh-cn':`/${locale}`;return {slug,locale,prefix,name:m.name,url:origin+m.path,title:m.title+' | DDNZ',description:m.description,language:locale==='zh'?'zh-CN':locale};}
 if(!freightCountries[slug]&&!freightRegions[slug])return null;
 const locale=(language|| (parts.length>1?parts[0]:'en')).replace('zh-cn','zh');const c=labels[locale]||labels.en;
 const prefix=locale==='en'?'':locale==='zh'?'/zh-cn':`/${locale}`;
 const authoredRegion=authoredRegionHandover(slug,locale);
 if (authoredRegion && (slug==='central-africa'||slug==='central-america')) {
  const regionLocale=locale==='en'?'en':locale==='zh'?'zh':'es';
  const regionName=slug==='central-africa'?centralAfricaCopy[regionLocale].name:marketRegions[slug][regionLocale].name;
  return {slug,locale,prefix,name:regionName,url:`${origin}${prefix}/${last}/`,title:authoredRegion.title+' | DDNZ Global',description:authoredRegion.description,language:locale==='zh'?'zh-CN':locale};
 }
 if(slug==='central-africa'){const x=centralAfricaCopy[locale as keyof typeof centralAfricaCopy];return {slug,locale,prefix,name:x.name,url:`${origin}${prefix}/${last}/`,title:x.title+' | DDNZ Global',description:x.intro,language:locale==='zh'?'zh-CN':locale};}
 if(slug==='central-america'||slug==='europe'){const x=marketRegions[slug][locale as keyof typeof marketRegions.europe];return {slug,locale,prefix,name:x.name,url:`${origin}${prefix}/${last}/`,title:x.title+' | DDNZ Global',description:x.intro,language:locale==='zh'?'zh-CN':locale};}
 const name=freightCountries[slug]?new Intl.DisplayNames([locale==='zh'?'zh-CN':locale],{type:'region'}).of(freightCountries[slug])!:c[2+Object.keys(freightRegions).indexOf(slug)];
 if (locale === 'en' && slug === 'west-africa') {
  return {slug,locale,prefix,name,url:`${origin}/${last}/`,...westAfricaSeaMeta,language:locale};
 }
 if (locale==='en' && (slug==='india' || slug==='nigeria')) {
  const title = slug==='india' ? indiaEnglishFreight.title+' | DDNZ' : marketStories.nigeria.title;
  const description = slug==='india' ? indiaEnglishFreight.description : marketStories.nigeria.desc;
  return {slug,locale,prefix,name,url:`${origin}${prefix}/${last}/`,title,description,language:locale};
 }
 if (slug==='kazakhstan' && locale==='ru') {
  const {seoTitle:title,seoDesc:description}=CENTRAL_ASIA_DATA.kazakhstan.ru;
  return {slug,locale,prefix,name,url:`${origin}${prefix}/${last}/`,title,description,language:locale};
 }
 const authoredBuyer=usedGoodsBuyerCopy(slug,locale) ?? southConeChineseBuyer(slug,locale);
 if (authoredBuyer) return {slug,locale,prefix,name,url:`${origin}${prefix}/${last}/`,title:authoredBuyer.title+' | DDNZ Global',description:authoredBuyer.description,language:locale==='zh'?'zh-CN':locale};
 const chineseRouteIntro = locale === 'zh' && (slug === 'russia' || slug === 'turkmenistan')
  ? resolveEurasiaIntro(slug, locale)
  : null;
 if (chineseRouteIntro) {
  return {slug,locale,prefix,name,url:`${origin}${prefix}/${last}/`,title:chineseRouteIntro.headline+' | DDNZ',description:chineseRouteIntro.subheadline,language:'zh-CN'};
 }
 const isRussiaRu = slug === 'russia' && locale === 'ru';
 const destination=destinationForm(freightCountries[slug]||slug,locale,name);
 const localized = getCountryFreightCopy(slug, locale);
 if (localized) {
  return {slug,locale,prefix,name,url:`${origin}${prefix}/${last}/`,title:localized.headline+' | DDNZ',description:localized.description??localized.subheadline,language:locale};
 }
 const description = isRussiaRu
   ? 'Сравните способы доставки из Китая в Россию и ориентировочные сроки. Укажите груз и адрес, чтобы уточнить стоимость и условия DDP или DAP.'
   : locale === 'ru' && (slug === 'tajikistan' || slug === 'turkmenistan')
    ? resolveEurasiaIntro(slug, locale)!.subheadline
    : c[1].replace('{name}',destination);
 return {slug,locale,prefix,name,url:`${origin}${prefix}/${last}/`,title:isRussiaRu?'Грузоперевозки из Китая в Россию: маршруты и сроки | DDNZ':c[0].replace('{name}',destination)+' | DDNZ',description,language:locale==='zh'?'zh-CN':locale==='pt'&&slug==='brazil'?'pt-BR':locale};
}
export function breadcrumbLabel(locale: string) {
 return ({en:'Breadcrumb',zh:'面包屑导航',es:'Ruta de navegación',pt:'Navegação estrutural',fr:'Fil d’Ariane',ru:'Навигационная цепочка',ar:'مسار التنقل',tr:'İçerik yolu'} as Record<string,string>)[locale] || 'Breadcrumb';
}
export function freightBreadcrumbs(path: string, language?: string): {name:string;path:string}[] {
 const p=freightPageInfo(path,language);
 if(p && isCandidate(p.slug))return candidateTrail(p.slug,p.locale as CandidateLocale);
 if(p && isLatinDoorMarket(p.slug))return latinDoorTrail(p.slug,p.locale as CandidateLocale);
 return p ? (breadcrumbData as Record<string,{name:string;path:string}[]>)[p.url.replace(origin,'')] || [] : [];
}
export function freightPageSchema(path:string,language?:string){
 const site = eastAsiaSiteRoute(path);
 if (site) return eastAsiaSiteSchema(site.base,site.locale as SiteLocale);
 const nativeCountry = eastAsiaNativeRoute(path);
 if (nativeCountry) return eastAsiaSchema(nativeCountry);
 const p=freightPageInfo(path,language);if(!p)return null;
 if(isCandidate(p.slug))return candidateSchema(p.slug,p.locale as CandidateLocale);
 const trail=freightBreadcrumbs(path,language);
 const hero = resolveEurasiaIntro(p.slug, p.locale, p.title.replace(' | DDNZ',''));
 const centralAsiaLocale = p.locale as keyof typeof centralAsiaIntro;
 const isCentralAsia = p.slug === 'central-asia';
 const page={...(trail.length ? {breadcrumb:{'@id':p.url+'#breadcrumb'}} : {}),'@type':freightRegions[p.slug]?'CollectionPage':'WebPage','@id':p.url,url:p.url,name:isCentralAsia ? centralAsiaHeadline[centralAsiaLocale] : p.slug === 'europe' ? marketRegions.europe[p.locale as keyof typeof marketRegions.europe].title : p.title,description:isCentralAsia ? centralAsiaIntro[centralAsiaLocale] : p.description,inLanguage:p.language,mainEntity:{'@id':p.url+(freightRegions[p.slug]?'#destinations':'#service')}};
 const entity=freightRegions[p.slug]?{'@type':'ItemList','@id':p.url+'#destinations',itemListElement:freightRegions[p.slug].map((slug,i)=>({'@type':'ListItem',position:i+1,name:new Intl.DisplayNames([p.locale==='zh'?'zh-CN':p.locale],{type:'region'}).of(freightCountries[slug]),url:`${origin}${p.prefix}/shipping-from-china-to-${slug}/`}))}:{'@type':'Service','@id':p.url+'#service',url:p.url,name:hero?.headline ?? (p.locale==='en' ? (p.slug==='india' ? indiaEnglishFreight.heading : p.slug==='nigeria' ? marketStories.nigeria.heading : undefined) : undefined) ?? usedGoodsBuyerCopy(p.slug,p.locale)?.title ?? southConeChineseBuyer(p.slug,p.locale)?.title ?? p.title.replace(' | DDNZ',''),description:hero?.subheadline ?? p.description,serviceType:isLatinDoorMarket(p.slug)?scenarioCopy[p.locale as CandidateLocale][p.slug==='ecuador'?'door':'port']:({en:'Freight route planning and shipment coordination',zh:'货运线路规划与运输协调',es:'Planificación de rutas y coordinación de envíos',pt:'Planejamento de rotas e coordenação de remessas',fr:'Planification des itinéraires et coordination du fret',ru:'Планирование маршрутов и координация перевозок',ar:'تخطيط مسارات الشحن وتنسيق النقل',tr:'Yük güzergâhı planlama ve sevkiyat koordinasyonu'} as Record<string,string>)[p.locale],areaServed:{'@type':'Country',name:p.name,identifier:isLatinDoorMarket(p.slug)?latinDoorMarkets[p.slug].iso:freightCountries[p.slug]},provider:{'@type':'Organization','@id':origin+'/#heaven-born',name:p.locale==='zh'?COMPANY.freightZh:COMPANY.freightEn},mainEntityOfPage:{'@id':p.url}};
 return {'@context':'https://schema.org','@graph':[page,entity,...(trail.length ? [{'@type':'BreadcrumbList','@id':p.url+'#breadcrumb',itemListElement:trail.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:origin+item.path}))}] : [])]};
}
