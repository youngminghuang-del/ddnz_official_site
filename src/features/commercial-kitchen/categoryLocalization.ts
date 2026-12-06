import {iceUseModels} from './data/iceUseModels.mjs';
import {additionalCookingModels} from './data/additionalCookingModels.mjs';
import vi from './locales/categories/vi.json';
import th from './locales/categories/th.json';
import zh from './locales/categories/zh.json';
import es from './locales/categories/es.json';
import ar from './locales/categories/ar.json';
import ru from './locales/categories/ru.json';
import fr from './locales/categories/fr.json';
import pt from './locales/categories/pt.json';
import tr from './locales/categories/tr.json';
import {kitchenCategories,categoryProducts} from './data/categories.mjs';
import {foodPrefix,foodLanguages} from '../food-processing/localization';
export const categoryCopy={zh,es,ar,ru,fr,pt,tr,th};
export type CategoryLocale=keyof typeof categoryCopy;
export type CategoryContentLocale=CategoryLocale|'vi';
export const categoryCopyFor=(locale:CategoryContentLocale)=>locale==='vi'?vi:categoryCopy[locale];
export const categoryAlternates=(path:string)=>foodLanguages.map(hrefLang=>({hrefLang,href:`https://www.ddnzglobal.com${foodPrefix(hrefLang)}${path}`}));
export function categoryMeta(category:any,locale:CategoryContentLocale){const i=kitchenCategories.indexOf(category),c=categoryCopyFor(locale);return {title:`${c.titles[i]} | DDNZ`,description:c.intros[i]};}
export function translatedCategorySchema(category:any,locale:CategoryContentLocale){const m=categoryMeta(category,locale),url=`https://www.ddnzglobal.com${foodPrefix(locale)}${category.path}`;return {'@context':'https://schema.org','@type':'CollectionPage',url,name:m.title,description:m.description,inLanguage:locale==='zh'?'zh-CN':locale,mainEntity:{'@type':'ItemList',itemListElement:[...categoryProducts(category),...(additionalCookingModels[category.id]||[]),...(category.id==='ice-machines'?iceUseModels:[])].map((p:any,i:number)=>({'@type':'ListItem',position:i+1,name:p.model,url:`${url}#model-${p.id}`}))}};}
