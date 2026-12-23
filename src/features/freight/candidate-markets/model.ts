import { thaiShipping } from './thailandBuyerLocales';
import { localizedCountryMarket, localizedRegionName } from './country-locales';
import { COMPANY } from '../../../config/companyIdentity';
import { getCoastalMarketCopy, coastalMarketSlugs, isCoastalMarket } from './coastalMarketCopy';
import { syriaCopy } from './syriaCopy';
import { guatemalaCopy } from './guatemalaCopy';
import { ugandaCopy } from './ugandaCopy';
import { newZealandCopy } from './newZealandCopy';
import { thailandDeliveryCopy } from './thailandDeliveryCopy';
import { egyptCopy } from './egyptCopy';
import { freightDestinationLanguages, navigationPrefixes, supportedNavigationLanguages } from '../../../lib/productLanguageRouting';
import type { Language } from '../../../i18n/translations';
import { localizedPacificPort } from '../locales/index.mjs';
import countryCopy from './countryCopy.json';
import sharedCopy from './sharedCopy.json';
import pacificCopy from './pacificCopy.json';
import eastAsiaCopy from './eastAsiaCopy.json';

import southeastAsiaCopy from './southeastAsiaCopy.json';

import additionalSoutheastAsiaCopy from './additionalSoutheastAsiaCopy.json';

import southAfricaTradeCopy from './southAfricaTradeCopy.json';
import southAfricaCopy from './southAfricaCopy.json';
import eastAfricaAirCopy from './eastAfricaAirCopy.json';
import { eastAfricaBuyerZh } from './eastAfricaBuyerZh';
import eastAfricaCopy from './eastAfricaCopy.json';
import scenarioCopy from './quoteScenarioCopy.json';

export const eastAfricaSlugs = ['kenya', 'tanzania'] as const;
export type EastAfricaCountry = typeof eastAfricaSlugs[number];
export const isEastAfrica = (slug: string): slug is EastAfricaCountry => eastAfricaSlugs.includes(slug as EastAfricaCountry);
import {isPortMarketCountry, portMarketCopy, portMarketSlugs} from './portMarkets';
import usCopy from './usCopy.json';

const seaMarketCopy = {...pacificCopy, ...eastAsiaCopy, ...southeastAsiaCopy, ...additionalSoutheastAsiaCopy, 'united-states': usCopy};

export { sharedCopy };
export type CandidateLocale = Language;
export const candidateLocales = freightDestinationLanguages;
export const europeCandidateSlugs = ['netherlands', 'united-kingdom', 'france'] as const;
export const pacificCountrySlugs = ['canada', 'australia'] as const;
export const eastAsiaCountrySlugs = ['japan', 'south-korea'] as const;
export const southeastAsiaCountrySlugs = ['vietnam', 'malaysia', 'singapore', 'thailand', 'indonesia', 'philippines'] as const;
export const pacificCandidateSlugs = [...pacificCountrySlugs, ...eastAsiaCountrySlugs, ...southeastAsiaCountrySlugs] as const;
const seaCandidateSlugs = [...pacificCandidateSlugs, ...eastAfricaSlugs, 'south-africa', 'united-states'] as const;
const standardCandidateSlugs = [...europeCandidateSlugs, ...seaCandidateSlugs] as const;
export const candidateSlugs = [...standardCandidateSlugs, ...portMarketSlugs, 'egypt', 'guatemala', 'uganda', 'new-zealand', 'syria', ...coastalMarketSlugs] as const;
export type StandardCandidateCountry = typeof standardCandidateSlugs[number];
type SeaCandidate = typeof seaCandidateSlugs[number];
export const isSeaCandidate = (slug: string): slug is SeaCandidate => seaCandidateSlugs.includes(slug as SeaCandidate);
const seaLabels = {en:'Sea freight',zh:'海运服务',es:'Flete marítimo',fr:'Fret maritime',ru:'Морские перевозки',ar:'الشحن البحري',pt:'Frete marítimo',tr:'Deniz taşımacılığı'};
export const candidateSeaLabel = (locale: CandidateLocale) => seaLabels[locale];
export function seaCountryCopy(country: SeaCandidate, locale: CandidateLocale) {
 if (country === 'south-africa') {
  const c = southAfricaCopy[locale];
  return {
   ...c,
   intro: southAfricaTradeCopy[locale].intro,
   routeText: c.summary,
   release: c.checkTitle,
   releaseBody: c.checkBody,
   inlandText: c.door,
   documentText: c.importText,
   steps: [c.importText, c.taxBody, c.checkBody],
  };
 }
 if (country === 'thailand' && (locale === 'en' || locale === 'zh')) {
  const {title, intro, summary, routeText} = thailandDeliveryCopy[locale];
  return {...seaMarketCopy.thailand[locale], title, intro, summary, routeText};
 }
 if (country === 'thailand' && locale !== 'zh' && locale !== 'en') {
  const {title,intro,min,timing}=thaiShipping[locale];
  return {...seaMarketCopy.thailand[locale],title,intro,summary:min+' '+timing};
 }
 if (!isEastAfrica(country)) return seaMarketCopy[country][locale];
 const c = eastAfricaCopy[country][locale];
 const shared = sharedCopy[locale];
 const guidance = scenarioCopy[locale];
 const [entry, , conformity] = seaMarketBadges[country];
 const authored = locale === 'zh' ? eastAfricaBuyerZh[country] : null;
 return {
  ...c,
  ...(authored ?? {}),
  intro: authored?.description ?? eastAfricaAirCopy[locale][country].intro,
  routeText: authored ? undefined : c.summary,
  gatewayHeading: authored?.gatewayHeading ?? `${c.port} → ${c.inland}`,
  gatewayText: authored ? undefined : c.summary,
  importHeading: entry,
  taxTitle: guidance.clearance,
  taxBody: guidance.doorTaxes,
  checkTitle: conformity,
  inlandText: authored?.inlandText ?? c.door,
  documentText: c.importText,
  steps: [c.importText, c.checkBody, shared.releaseBody],
 };
}
export type CandidateCountry = typeof candidateSlugs[number];
export const isCandidate = (slug: string): slug is CandidateCountry => candidateSlugs.includes(slug as CandidateCountry);
// Country routes use the same language availability as site navigation.
export const candidateLocalesFor = (country: CandidateCountry): CandidateLocale[] => supportedNavigationLanguages(candidatePath(country, 'en'));
export const candidatePrefix = (locale: CandidateLocale) => navigationPrefixes[locale];
export const candidateLanguage = (locale: CandidateLocale) => locale === 'zh' ? 'zh-CN' : locale;
export function candidateLocale(language: string): CandidateLocale | undefined {
 const normalized = language.toLowerCase().replace(/^zh-cn$/, 'zh');
 return candidateLocales.find(locale => locale === normalized);
}
export const candidatePath = (slug: CandidateCountry, locale: CandidateLocale) => `${candidatePrefix(locale)}/shipping-from-china-to-${slug}/`;
export const candidateData = {
 syria: {iso:'SY'},
 'sri-lanka': {iso:'LK'},
 greece: {iso:'GR'},
 portugal: {iso:'PT'},
 guatemala: {iso:'GT'},
 'new-zealand': {iso:'NZ'},
 uganda: {iso:'UG'},
 egypt: {iso:'EG'},
 netherlands: { iso: 'NL', gateway: 'Rotterdam', airport: 'AMS' },
 'united-kingdom': { iso: 'GB', gateway: 'Southampton', airport: 'LHR' },
 france: { iso: 'FR', gateway: 'Le Havre', airport: 'CDG' },
 canada: { iso:'CA', gateway:'Vancouver', airport:'YVR' },
 australia: { iso:'AU', gateway:'Sydney', airport:'SYD' },
 japan: { iso:'JP', gateway:'Tokyo', airport:'NRT / HND' },
 'south-korea': { iso:'KR', gateway:'Busan', airport:'ICN' },
 vietnam: {iso:'VN',gateway:'Ho Chi Minh City · Cat Lai',airport:'SGN'},
 malaysia: {iso:'MY',gateway:'Port Klang',airport:'KUL'},
 singapore: {iso:'SG',gateway:'Singapore',airport:'SIN'},
 thailand: {iso:'TH',gateway:'Laem Chabang',airport:'BKK'},
 indonesia: {iso:'ID',gateway:'Jakarta · Tanjung Priok',airport:'CGK'},
 philippines: {iso:'PH',gateway:'Manila',airport:'MNL'},
 'south-africa': {iso:'ZA', gateway:'Durban', airport:'JNB'},
 kenya: {iso:'KE', gateway:'Mombasa', airport:'NBO'},
 tanzania: {iso:'TZ', gateway:'Dar es Salaam', airport:'DAR'},
 italy: {iso:'IT'},
 morocco: {iso:'MA'},
 belgium: {iso:'BE'},
 poland: {iso:'PL'},
 sweden: {iso:'SE'},
 turkey: {iso:'TR'},
 'united-states': {iso:'US',gateway:'Los Angeles',airport:'LAX'},
} as const;

export function candidateCopy(country: StandardCandidateCountry, locale: CandidateLocale) {
 return { ...sharedCopy[locale], ...(isSeaCandidate(country) ? seaCountryCopy(country,locale) : countryCopy[country][locale]) };
}
const southeastQuotePorts = { vietnam: 'HOCHIMINH CAT LAI', malaysia: 'PORT KELANG', singapore: 'SINGAPORE', thailand: 'LAEM CHABANG', indonesia: 'JAKARTA', philippines: 'MANILA' } as const;
export function candidateQuoteDestination(country: StandardCandidateCountry, locale: CandidateLocale, name: string, scope: 'port' | 'door' = 'port') {
 if (country === 'united-states' || country === 'australia') return name;
 if (country === 'south-africa') {
  const c = southAfricaCopy[locale];
  return `${name} · ${scope === 'door' ? c.johannesburg : c.durban}`;
 }
 if (isEastAfrica(country)) {
  const c = eastAfricaCopy[country][locale];
  return `${name} · ${scope === 'door' ? c.inland : c.port}`;
 }
 const quotePort = southeastQuotePorts[country as keyof typeof southeastQuotePorts];
 const gateway = quotePort ? localizedPacificPort(quotePort,locale) : candidateData[country].gateway;
 return gateway && gateway !== name ? `${name} · ${gateway}` : name;
}

export const seaMarketBadges = {
 canada: ['CARM / RM','GST / RPP','Vancouver','CARM · BN9 / RM'],
 australia: ['BICON','ABF / GST','ISPM 15','BICON · ISPM 15'],
 japan: ['NACCS','HS','AFR','NACCS · AFR'],
 'south-korea': ['UNI-PASS','HS / FTA','Busan','UNI-PASS · HS'],
 vietnam: ['VNACCS','HS','Cat Lai','VNACCS · CAT LAI'],
 malaysia: ['K1','HS','Westports / Northport','K1 · PORT KLANG'],
 singapore: ['TradeNet','GST','FTZ','TradeNet · GST'],
 thailand: ['e-Customs','HS / VAT','Laem Chabang','e-Customs · HS'],
 indonesia: ['PIB','PDRI','INSW','PIB · INSW'],
 philippines: ['BOC / E2M','CMTA','PNTR','BOC · E2M'],
 'south-africa': ['SARS','HS / VAT','DURBAN','SARS · DURBAN'],
 'united-states': ['CBP / ACE','HTS / Bond','Terminal / ZIP','ISF 10+2 · ACE'],
 kenya: ['KRA','HS / VAT','KEBS PVoC','KRA · KEBS'],
 tanzania: ['TANCIS','HS / VAT','TBS PVoC','TANCIS · TBS'],
} as const;
const eastAfricaSearch = {
 kenya: {
  en: ['China to Kenya Freight | Mombasa & Nairobi Quotes', 'Compare China to Kenya freight quotes for Mombasa pickup, Nairobi inland depot or warehouse delivery, and urgent air cargo to NBO.'],
  zh: [eastAfricaBuyerZh.kenya.title, eastAfricaBuyerZh.kenya.description],
 },
 tanzania: {
  en: ['China to Tanzania Freight | Dar es Salaam & Inland Quotes', 'Check China to Tanzania freight to Dar es Salaam. Compare port release charges, inland delivery to Dodoma or your address, and urgent air cargo to DAR.'],
  zh: [eastAfricaBuyerZh.tanzania.title, eastAfricaBuyerZh.tanzania.description],
 },
} as const;

const origin = 'https://www.ddnzglobal.com';

export function candidateInfo(slug: CandidateCountry, locale: CandidateLocale) {
 const localized = localizedCountryMarket(slug, locale);
 if (localized) return {slug, locale, prefix:candidatePrefix(locale), name:localized.name, url:origin+candidatePath(slug, locale), title:(localized.search?.title ?? localized.copy.title)+' | DDNZ', description:localized.search?.description ?? localized.copy.intro, language:candidateLanguage(locale)};
 if (slug === 'egypt') {
  const c = egyptCopy[locale === 'ar' ? 'ar' : 'en'];
  return {slug, locale, prefix:candidatePrefix(locale), name:c.name, url:origin+candidatePath(slug, locale), title:c.searchTitle+' | DDNZ', description:c.description, language:candidateLanguage(locale)};
 }
 if (slug === 'new-zealand') {
  const {name, searchTitle, description} = newZealandCopy[locale === 'zh' ? 'zh' : 'en'];
  return {slug, locale, prefix:candidatePrefix(locale), name, url:origin+candidatePath(slug,locale), title:searchTitle+' | DDNZ', description, language:candidateLanguage(locale)};
 }
 if (isCoastalMarket(slug)) {
  const {name, searchTitle, description} = getCoastalMarketCopy(slug, locale);
  return {slug, locale, prefix:candidatePrefix(locale), name, url:origin+candidatePath(slug,locale), title:searchTitle+' | DDNZ', description, language:candidateLanguage(locale)};
 }
 if (slug === 'syria') {
  const {name, searchTitle, description} = syriaCopy[locale === 'zh' ? 'zh' : 'en'];
  return {slug, locale, prefix:candidatePrefix(locale), name, url:origin+candidatePath(slug,locale), title:searchTitle+' | DDNZ', description, language:candidateLanguage(locale)};
 }
 if (slug === 'guatemala' || slug === 'uganda') {
  const {name, searchTitle, description} = slug === 'guatemala' ? guatemalaCopy : ugandaCopy[locale === 'zh' ? 'zh' : 'en'];
  return {slug, locale, prefix:candidatePrefix(locale), name, url:origin+candidatePath(slug,locale), title:searchTitle+' | DDNZ', description, language:candidateLanguage(locale)};
 }
 const {name,title,intro} = isPortMarketCountry(slug) ? portMarketCopy[slug][locale] : candidateCopy(slug, locale);
 const search = slug === 'united-states' ? [usCopy[locale].searchTitle, usCopy[locale].searchDescription]
  : slug === 'thailand' && (locale === 'en' || locale === 'zh') ? [thailandDeliveryCopy[locale].searchTitle, thailandDeliveryCopy[locale].description]
  : slug === 'thailand' && locale !== 'en' && locale !== 'zh' ? [title,thaiShipping[locale].min+' '+thaiShipping[locale].search]
  : isEastAfrica(slug) && (locale === 'en' || locale === 'zh') ? eastAfricaSearch[slug][locale]
  : [title, intro];
 return {slug, locale, prefix:candidatePrefix(locale), name, url:origin+candidatePath(slug,locale), title:search[0]+' | DDNZ', description:search[1], language:candidateLanguage(locale)};
}

export function candidateTrail(slug: CandidateCountry, locale: CandidateLocale) {
 const p = candidateInfo(slug,locale);
 const c = sharedCopy[locale];
 if (slug === 'syria') return [
  {name:c.home,path:p.prefix+'/'},
  {name:localizedRegionName['middle-east'][locale],path:p.prefix+'/shipping-from-china-to-middle-east/'},
  {name:p.name,path:candidatePath(slug,locale)},
 ];
 if (slug === 'guatemala') return [
  {name:c.home,path:p.prefix+'/'},
  {name:localizedRegionName['central-america'][locale],path:p.prefix+'/shipping-from-china-to-central-america/'},
  {name:p.name,path:candidatePath(slug,locale)},
 ];
 return [{name:c.home,path:p.prefix+'/'},(isSeaCandidate(slug) || slug === 'sri-lanka' || slug === 'new-zealand' || slug === 'uganda' || slug === 'egypt' || slug === 'morocco' || slug === 'turkey' ? {name:candidateSeaLabel(locale),path:p.prefix+'/services/sea-freight/'} : {name:c.europe,path:p.prefix+'/shipping-from-china-to-europe/'}),{name:p.name,path:candidatePath(slug,locale)}];
}

export function candidateSchema(slug: CandidateCountry, locale: CandidateLocale) {
 const p = candidateInfo(slug,locale);
 const localized = localizedCountryMarket(slug, locale);
 const c = localized ? {title:localized.copy.title, serviceType:slug === 'uganda' ? sharedCopy[locale].serviceType : candidateSeaLabel(locale)}
  : slug === 'egypt' ? {...egyptCopy[locale === 'ar' ? 'ar' : 'en'], serviceType:candidateSeaLabel(locale)}
  : slug === 'guatemala' ? {...guatemalaCopy, serviceType:candidateSeaLabel(locale)}
  : isCoastalMarket(slug) ? getCoastalMarketCopy(slug, locale)
  : slug === 'syria' ? syriaCopy[locale === 'zh' ? 'zh' : 'en']
  : slug === 'uganda' ? ugandaCopy[locale === 'zh' ? 'zh' : 'en']
  : slug === 'new-zealand' ? newZealandCopy[locale === 'zh' ? 'zh' : 'en']
  : isPortMarketCountry(slug) ? {...portMarketCopy[slug][locale], serviceType:sharedCopy[locale].serviceType}
  : candidateCopy(slug, locale);
 return {'@context':'https://schema.org','@graph':[
  {'@type':'WebPage','@id':p.url,url:p.url,name:p.title,description:p.description,inLanguage:p.language,breadcrumb:{'@id':p.url+'#breadcrumb'},mainEntity:{'@id':p.url+'#service'}},
  {'@type':'Service','@id':p.url+'#service',url:p.url,name:c.title,description:p.description,serviceType:c.serviceType,areaServed:{'@type':'Country',name:p.name,identifier:candidateData[slug].iso},provider:{'@type':'Organization','@id':origin+'/#heaven-born',name:locale==='zh'?COMPANY.freightZh:COMPANY.freightEn},mainEntityOfPage:{'@id':p.url}},
  {'@type':'BreadcrumbList','@id':p.url+'#breadcrumb',itemListElement:candidateTrail(slug,locale).map((b,i)=>({'@type':'ListItem',position:i+1,name:b.name,item:origin+b.path}))},
 ]};
}
