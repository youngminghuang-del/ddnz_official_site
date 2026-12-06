import zh from './locales/zh.json';import es from './locales/es.json';import ar from './locales/ar.json';import ru from './locales/ru.json';import fr from './locales/fr.json';import pt from './locales/pt.json';import tr from './locales/tr.json';
import th from './locales/th.json';
import vi from './locales/vi.json';
import {foodPrefix,foodLanguages} from '../food-processing/localization';
export const audioCopy={zh,es,ar,ru,fr,pt,tr,th};export type AudioLocale=keyof typeof audioCopy;
export type AudioContentLocale=AudioLocale | 'vi';
export const audioContentCopy=(locale:AudioContentLocale)=>locale==='vi'?vi:audioCopy[locale];
export const audioPath='/sourcing/audio-speakers-from-china';
export const audioAlternates=()=>foodLanguages.map(hrefLang=>({hrefLang,href:`https://www.ddnzglobal.com${foodPrefix(hrefLang)}${audioPath}/`}));
export const audioMeta=(locale:AudioContentLocale)=>({title:`${audioContentCopy(locale).title} | DDNZ`,description:audioContentCopy(locale).intro});
export const videoHeading={en:'Production and function references',zh:'生产与功能记录',es:'Registros de producción y funciones',ar:'سجلات الإنتاج والوظائف',ru:'Записи производства и функций',fr:'Documents de production et de fonctions',pt:'Registros de produção e funções',tr:'Üretim ve işlev kayıtları',th:'ภาพการผลิตและการตรวจฟังก์ชัน',vi:'Hình ảnh sản xuất và kiểm chức năng'};
export const audioSchema=(locale:AudioLocale)=>({'@context':'https://schema.org','@type':'CollectionPage',url:`https://www.ddnzglobal.com${foodPrefix(locale)}${audioPath}/`,name:audioCopy[locale].title,description:audioCopy[locale].intro,inLanguage:locale==='zh'?'zh-CN':locale});

export const englishAudioMeta = {
 title: 'Wholesale & OEM Speakers from China | DDNZ',
 description: 'Compare rechargeable party and karaoke speakers from China. Request a sample by model or get an OEM quote for your specifications, branding and packaging.',
};
