import React from 'react';
import {quoteLinkProps} from '../../lib/quoteLinkPolicy.mjs';
import copy from './style-gallery.json';
const images=['glass-chiller','glass-produce','glass-freezer','open-display','upright-single','upright-double','counter-two','counter-three','upright-single'];
export default function RefrigerationStyleGallery({locale='en'}) {
 const t=copy[locale]||copy.en,prefix=locale==='en'?'':locale==='zh'?'/zh-cn':'/'+locale;
 const quoteProps=(i)=>{
  const href=`${prefix}/get-a-quote/?`+new URLSearchParams({leadGoal:'Product Sourcing',source:'refrigeration_equipment_product',industry:locale==='vi'?'Commercial Kitchen Equipment':t[4+i],overviewBrief:`${t[4+i]}\n${t[13+i]}`});
  return locale==='vi'?quoteLinkProps(href):{href};
 };
 return <section id="refrigeration-styles" className="mx-auto max-w-7xl px-6 py-12" dir={locale==='ar'?'rtl':'ltr'}><h2 className="text-3xl font-bold">{t[0]}</h2><p className="mt-5 max-w-4xl leading-8">{t[1]}</p><div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{images.map((image,i)=><article key={i} className="overflow-hidden rounded-2xl border border-purple-100 bg-white"><img src={`/images/refrigeration-reference/${image}.webp`} alt={t[4+i]} width="467" height="467" loading="lazy" className="aspect-square w-full object-contain p-6"/><div className="p-6"><h3 className="text-xl font-bold">{t[4+i]}</h3>{[0,2].includes(i)&&<p className="mt-2 text-xs text-slate-600">{t[22]}</p>}<p className="mt-3 leading-7">{t[13+i]}</p><a className="mt-5 inline-block rounded-lg ddnz-action px-4 py-3 font-bold text-white" {...quoteProps(i)}>{t[2]} →</a></div></article>)}</div><p className="mt-5 text-sm"><a className="text-purple-800 underline" href="https://alnassermfr.com.sa/product-category/%d9%85%d8%b9%d8%af%d8%a7%d8%aa-%d8%a7%d9%84%d8%aa%d8%a8%d8%b1%d9%8a%d8%af/page/2/" target="_blank" rel="noreferrer">{t[3]}</a></p></section>;
}
