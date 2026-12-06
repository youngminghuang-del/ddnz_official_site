import {vietnameseNewMarketHandover,vietnameseNewMarkets,vietnameseNewMarketUi} from '../../vietnamese-preview/locales/new-markets';
import {thaiMarketHandover,thaiMarketUi,thaiNewMarketCopy} from './thaiCopy';
import {turkishGermanySpainHandover} from './turkishGermanySpainHandover';
import {portugueseCameroonSenegalHandover} from './portugueseCameroonSenegalHandover';
import {arabicBeninSenegalHandover} from './arabicBeninSenegalHandover';
import {russianBeninSenegalHandover} from './russianBeninSenegalHandover';
import {chineseCameroonCostaRicaHandover} from './chineseCameroonCostaRicaHandover';
import {englishGermanySpainHandover} from './englishGermanySpainHandover';
import {frenchGermanySpainHandover} from './frenchGermanySpainHandover';
import {frenchBeninSenegalHandover} from './frenchBeninSenegalHandover';
import {englishBeninSenegalHandover} from './englishBeninSenegalHandover';
import {spanishGermanySpainHandover} from './spanishGermanySpainHandover';
import {spanishBeninSenegalHandover} from './spanishBeninSenegalHandover';
import {arabicColombiaPanamaHandover} from './arabicColombiaPanamaHandover';
import {turkishColombiaPanamaHandover} from './turkishColombiaPanamaHandover';
import {russianColombiaPanamaHandover} from './russianColombiaPanamaHandover';
import {portuguesePanamaSpainHandover} from './portuguesePanamaSpainHandover';
import {portugueseBeninColombiaHandover} from './portugueseBeninColombiaHandover';
import {chineseBeninSenegalHandover} from './chineseBeninSenegalHandover';
import {chineseGermanySpainHandover} from './chineseGermanySpainHandover';
import {englishColombiaPanamaHandover} from './englishColombiaPanamaHandover';
import {arabicWestAfricaHandover} from './arabicWestAfricaHandover';
import {turkishWestAfricaHandover} from './turkishWestAfricaHandover';
import {frenchColombiaPanamaHandover} from './frenchColombiaPanamaHandover';
import {spanishColombiaPanamaHandover} from './spanishColombiaPanamaHandover';
import copy from './copy.json';
import markets from './markets.json';
import {destinationForm} from '../destinationGrammar';
import {chineseWestAfricaHandover, type HandoverCopy} from './chineseWestAfricaHandover';
import {chineseMarketHandover} from './chineseMarketHandover';
import {englishWestAfricaHandover} from './englishWestAfricaHandover';
import {spanishWestAfricaHandover} from './spanishWestAfricaHandover';
import {frenchWestAfricaHandover} from './frenchWestAfricaHandover';
import {portugueseWestAfricaHandover} from './portugueseWestAfricaHandover';
import {russianWestAfricaHandover} from './russianWestAfricaHandover';
export const newMarketLocales=['en','zh','es','ar','fr','ru','pt','tr'] as const;
export type NewMarketLocale=typeof newMarketLocales[number] | 'th';
export type NewMarketContentLocale=NewMarketLocale | 'vi';
export type NewMarket=keyof typeof markets;
export const newMarkets=Object.keys(markets) as NewMarket[];
export const isNewMarket=(country:string):country is NewMarket=>Object.hasOwn(markets,country);
export const marketInfo=(country:NewMarket)=>markets[country];
export const marketCopy=(locale:NewMarketContentLocale)=>locale==='vi'?vietnameseNewMarketUi:locale==='th'?thaiMarketUi:copy[locale];
export const marketPrefix=(locale:NewMarketContentLocale)=>locale==='en'?'':locale==='zh'?'/zh-cn':`/${locale}`;
const marketHandover: Partial<Record<NewMarketLocale, {
  copy: Partial<Record<string, HandoverCopy>>;
  photoIntro: string;
}>> = {
  en: {copy: {...englishWestAfricaHandover, ...englishColombiaPanamaHandover, ...englishBeninSenegalHandover, ...englishGermanySpainHandover}, photoIntro: 'Reference photos from other shipments illustrate preparation and handoff.'},
  zh: {copy: {...chineseWestAfricaHandover, ...chineseBeninSenegalHandover, ...chineseGermanySpainHandover, ...chineseCameroonCostaRicaHandover, ...chineseMarketHandover}, photoIntro: '以下是其他货运作业的参考照片，用于说明交接环节。'},
  es: {copy: {...spanishWestAfricaHandover, ...spanishColombiaPanamaHandover, ...spanishBeninSenegalHandover, ...spanishGermanySpainHandover}, photoIntro: 'Fotos de referencia de otras operaciones para ilustrar la preparación y la entrega de la carga.'},
  fr: {copy: {...frenchWestAfricaHandover, ...frenchColombiaPanamaHandover, ...frenchBeninSenegalHandover, ...frenchGermanySpainHandover}, photoIntro: 'Ces photos d’autres opérations illustrent la préparation et la remise du fret.'},
  pt: {copy: {...portugueseWestAfricaHandover, ...portuguesePanamaSpainHandover, ...portugueseBeninColombiaHandover, ...portugueseCameroonSenegalHandover}, photoIntro: 'Fotos de referência de outras operações para ilustrar a preparação e a entrega da carga.'},
  ru: {copy: {...russianBeninSenegalHandover, ...russianWestAfricaHandover, ...russianColombiaPanamaHandover}, photoIntro: 'На фотографиях других перевозок показаны подготовка и передача груза.'},
  ar: {copy: {...arabicBeninSenegalHandover, ...arabicWestAfricaHandover, ...arabicColombiaPanamaHandover}, photoIntro: 'صور مرجعية من عمليات شحن أخرى توضّح تجهيز الطرود وتسليمها.'},
  tr: {copy: {...turkishWestAfricaHandover, ...turkishColombiaPanamaHandover, ...turkishGermanySpainHandover}, photoIntro: 'Başka sevkiyatlara ait referans fotoğraflar, yükün hazırlanmasını ve teslimini gösterir.'},
};

export function getMarketHandover(country: NewMarket, locale: NewMarketContentLocale) {
  if (locale==='th' || locale==='vi') {
    const reference=marketHandover.zh?.copy[country] ?? marketHandover.en?.copy[country];
    if (!reference) return undefined;
    return locale==='vi' ? {...vietnameseNewMarketHandover(country,reference),photoIntro:'Ảnh từ các lô khác minh họa việc chuẩn bị và bàn giao.'}
      : {...thaiMarketHandover(country,reference),photoIntro:'ภาพจากงานขนส่งอื่นใช้ประกอบการวางแผนจุดรับและส่งมอบ'};
  }
  const localized = marketHandover[locale];
  const authored = localized?.copy[country];
  if (localized && authored) return {...authored, photoIntro: localized.photoIntro};
}

export function newMarketMetadata(country:NewMarket,locale:NewMarketContentLocale){
 if (locale==='vi') {const c=vietnameseNewMarkets[country];return {name:c.name,title:c.title,description:c.intro,path:`/vi/shipping-from-china-to-${country}/`};}
 if (locale==='th') {const th=thaiNewMarketCopy[country];return {name:th.name,title:th.title,description:th.intro,path:`/th/shipping-from-china-to-${country}/`};}const c=copy[locale],m=markets[country],name=new Intl.DisplayNames([locale==='zh'?'zh-CN':locale],{type:'region'}).of(m.iso)!;const authored=getMarketHandover(country,locale);return {name,title:authored?.title??c.title.replace('{name}',destinationForm(m.iso,locale,name)),description:authored?.description??`${c.description} ${m.notes[locale]}`,path:`${marketPrefix(locale)}/shipping-from-china-to-${country}/`};}
export const newMarketAlternates=(country:NewMarket)=>newMarketLocales.map(locale=>({hrefLang:locale==='zh'?'zh-CN':locale,href:`https://www.ddnzglobal.com${marketPrefix(locale)}/shipping-from-china-to-${country}/`}));
