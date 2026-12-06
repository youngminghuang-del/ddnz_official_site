import CatalogueHeroMedia, { heroRanges } from '../../components/catalogue-hero/CatalogueHeroMedia';
import {useState,type ReactNode} from 'react';
import { tricycleThai } from '../electric-mobility/utility-th';
import {useLocation} from 'react-router-dom';
import SourcingHomepageNav from '../../components/SourcingHomepageNav';
import Footer from '../../components/Footer';
import SEO from '../../components/SEO';
import {vietnameseHomeLink} from '../vietnamese-preview/homeLocale';
import {quoteLinkProps} from '../../lib/quoteLinkPolicy.mjs';
import vi from './vi.json';
import vietnameseCommon from '../home-storage/vi.json';
import {buildQuoteHref} from '../../lib/quoteLinks';
import {navigationPath} from '../../lib/productLanguageRouting';
import {CatalogueCard} from '../electric-mobility/ElectricScootersPage';
import common from '../home-storage/locales.json';
import copies from './locales.json';
import catalogue from './catalogue.json';
import type {Language} from '../../i18n/translations';
import '../electric-mobility/electric-mobility.css';
export const tricyclePath='/sourcing/electric-tricycles-from-china';
export const tricycleLanguages:Language[]=['en','zh','ru','fr','es','ar','pt','tr'];
export const tricycleAlternates=tricycleLanguages.map(l=>({hrefLang:l==='zh'?'zh-cn':l,href:`https://www.ddnzglobal.com${navigationPath(tricyclePath,l)}`}));
export function ElectricTricyclesContent({language,breadcrumbs}:{language:Language | 'th' | 'vi';breadcrumbs?:ReactNode}){
 const c=language==='vi'?vi:language==='th'?tricycleThai:copies[language],[category,setCategory]=useState('all');
 const shared=language==='vi'?vietnameseCommon:common[language];
 const ui=shared?.ui;
 const quote=buildQuoteHref({intent:'Product Sourcing',language,industry:'Other',source:'electric_tricycle_hero',subcategory:c.heading});
 const products=catalogue.map((p,i)=>({id:p.id,code:p.code,category:p.category,title:c.names[i],enTitle:c.names[i],label:c.labels[i],enLabel:c.labels[i],specs:p.values.map((v,n)=>[c.fields[n],v.startsWith('@')?c.values[Number(v.slice(1))]:v]),enSpecs:p.values.map((v,n)=>[c.fields[n],v.startsWith('@')?c.values[Number(v.slice(1))]:v]),gallery:p.gallery.map(([asset,index])=>({web:`/images/electric-tricycles/${asset}.webp`,thumb:`/images/electric-tricycles/${asset}-thumb.webp`,title:c.images[Number(index)],enTitle:c.images[Number(index)],kind:'产品图片'}))}));
 return <main id="main-content" className="mobility-page" lang={language==='zh'?'zh-CN':language} dir={language==='ar'?'rtl':'ltr'}>{breadcrumbs}<section className="mobility-hero catalogue-hero"><div><p className="mobility-eyebrow">DDNZ GLOBAL · {language==='zh'?'中国制造与出口':language==='en'?'MANUFACTURING & EXPORT':shared.manufacturing}</p><h1>{c.heading}</h1><p>{c.summary}</p>{language==='en' && <p><a href="#tricycle-catalogue-heading" onClick={()=>setCategory('cargo')}>Browse open-bed cargo tricycles ↓</a></p>}<a className="mobility-primary" {...(language==='vi'?quoteLinkProps(quote):{href:quote})}>{c.quote} ↗</a></div><CatalogueHeroMedia onNavigate={()=>setCategory('all')} {...heroRanges.tricycle} alt={heroRanges.tricycle.label} language={language}/></section><section className="mobility-catalogue" aria-labelledby="tricycle-catalogue-heading"><p className="mobility-eyebrow">{c.eyebrow}</p><h2 id="tricycle-catalogue-heading">{c.catalogue}</h2><p>{c.intro}</p><div className="mobility-filters" aria-label={c.catalogue}>{['all','pedal','cargo','box','compact'].map((id,i)=><button key={id} aria-pressed={category===id} onClick={()=>setCategory(id)}>{c.categories[i]}</button>)}</div><div className="mobility-grid">{products.filter(p=>category==='all'||p.category===category).map(p=><CatalogueCard key={p.id} product={p} zh={language==='zh'} language={language} ui={ui} note={c.notes[catalogue.findIndex(x=>x.id===p.id)]} source="electric_tricycle_catalogue"/>)}</div></section><section className="mobility-order"><h2>{c.orderTitle}</h2><div className="mobility-order-grid">{c.order.map(([h,b],i)=><article key={h}><span>0{i+1}</span><h3>{h}</h3><p>{b}</p></article>)}</div><a className="mobility-primary" {...(language==='vi'?quoteLinkProps(quote):{href:quote})}>{c.quote} ↗</a><p className="mt-6"><a {...(language==='vi'?vietnameseHomeLink('/sourcing/electric-bicycles-from-china/'):{href:language==='th'?'/th/sourcing/electric-bicycles-from-china/':navigationPath('/sourcing/electric-bicycles-from-china',language)})}>{c.back} ↗</a></p>{language==='th' && <p className="mt-4"><a href="/th/sourcing/electric-utility-vehicles-from-china/">เปรียบเทียบรถสี่ล้อไฟฟ้าสำหรับงานส่งของ ↗</a></p>}{language==='vi' && <p className="mt-4"><a {...vietnameseHomeLink('/sourcing/electric-utility-vehicles-from-china/')}>So sánh xe điện bốn bánh giao hàng ↗</a></p>}</section></main>;
}
export default function ElectricTricyclesPage(){const {pathname}=useLocation();const raw=pathname.split('/')[1];const language:Language=raw==='zh-cn'?'zh':tricycleLanguages.includes(raw as Language)?raw as Language:'en';const c=copies[language];return <><SEO title={c.title} description={c.summary} contentLanguage={language} canonicalPath={navigationPath(tricyclePath,language)} alternateUrls={tricycleAlternates} image="/images/electric-tricycles/wide-main.webp"/><SourcingHomepageNav supportedLanguages={tricycleLanguages}/><ElectricTricyclesContent language={language}/><Footer description={c.heading}/></>;}
