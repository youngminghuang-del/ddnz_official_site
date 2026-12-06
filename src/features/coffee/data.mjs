import { vietnameseCoffeeCopy } from './vi.mjs';
import { thaiCoffeeCopy } from './th.mjs';
import copy from './copy.json' with {type:'json'};
export const coffeePath='/sourcing/commercial-coffee-machines-from-china';
export const coffeeCopy=(locale='en')=>locale==='vi' ? vietnameseCoffeeCopy : locale==='th' ? thaiCoffeeCopy : copy[locale==='zh-cn'?'zh':locale]||copy.en;
export const coffeePrefix=(locale='en')=>locale==='en'?'':`/${locale==='zh'||locale==='zh-cn'?'zh-cn':locale}`;
export function coffeeMeta(locale = 'en') {
  const page = coffeeCopy(locale);
  return {
    title: (page.seoTitle ?? page.title) + ' | DDNZ',
    description: page.seoDescription ?? page.intro,
    image: '/images/product-series/ky-168-product-v2.webp',
  };
}
export const coffeeAlternates=()=>Object.keys(copy).map(hrefLang=>({hrefLang:hrefLang==='zh'?'zh-cn':hrefLang,href:`https://www.ddnzglobal.com${coffeePrefix(hrefLang)}${coffeePath}/`}));
export function coffeeSchema(locale = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: coffeeCopy(locale).title,
    description: coffeeMeta(locale).description,
    url: `https://www.ddnzglobal.com${coffeePrefix(locale)}${coffeePath}/`,
    inLanguage: locale === 'zh' ? 'zh-CN' : locale,
  };
}
