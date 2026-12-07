import { journeyCopy } from '../product-purchase/journey-copy.mjs';
import IcePurchaseStart, { iceModelQuoteProps } from './components/IcePurchaseStart.jsx';
import {ThaiBreadcrumbs} from '../thai-preview/pageIdentity';
import {thaiInternalLink,thaiRoutes} from '../thai-preview/routes.mjs';
import {thaiOverviewCopy} from '../overview/locales/th';
import {quoteLinkProps} from '../../lib/quoteLinkPolicy.mjs';
import {localizedProductPath} from '../../lib/productLocalization.mjs';
import IceSelectionGuide from './components/IceSelectionGuide';
import griddleCopy from './locales/planning/griddle-thickness.json';
import FryerTypeNavigation from './components/FryerTypeNavigation';
import fryerTypeCopy from './locales/planning/fryer-types.json';
import { SharedKitchenListBar, sharedKitchenListHref, useSharedKitchenList } from './components/SharedKitchenList';
import { purchaseFlow } from './locales/purchase-flow.mjs';
import configurationCopy from './locales/planning/configuration.json';
import EquipmentBuyingSupport from '../equipment-buying-support/EquipmentBuyingSupport';
import IceUseSeries from './components/IceUseSeries';
import SdIceSeries from './components/SdIceSeries';
import {IceModelDetails,IceModelPhoto} from './components/IceModelDetails';
import {kitchenCopy, localSpecValue} from './data/localization.mjs';
import CookingVisuals from './components/CookingVisuals';
import cookingCopy from './locales/planning/cooking-selection.json';
import CookingModelSelection from './components/CookingModelSelection';
import {additionalCookingModels} from './data/additionalCookingModels.mjs';
import {ConfigurationFields, configurationBrief, emptyConfiguration, IceSpecificationComparison} from './components/EquipmentConfiguration';
import ice_zh from './locales/planning/zh-ice.json';
import ice_fr from './locales/planning/fr-ice.json';
import ice_es from './locales/planning/es-ice.json';
import ice_pt from './locales/planning/pt-ice.json';
import ice_ru from './locales/planning/ru-ice.json';
import ice_tr from './locales/planning/tr-ice.json';
import ice_ar from './locales/planning/ar-ice.json';
import {vietnameseHomeLink} from '../vietnamese-preview/homeLocale';
import React,{useState,type ReactNode} from 'react';
import GulfIceEntry from './components/GulfIceEntry';
import ice_th from './locales/planning/th-ice.json';
import ice_vi from './locales/planning/vi-ice.json';
const iceCopy={vi:ice_vi,th:ice_th,zh:ice_zh,fr:ice_fr,es:ice_es,pt:ice_pt,ru:ice_ru,tr:ice_tr,ar:ice_ar};
import {categoryCopyFor,type CategoryContentLocale} from './categoryLocalization';
import {kitchenCategories,categoryProducts,kitchenModelHref} from './data/categories.mjs';
import {foodCopyFor,foodPrefix} from '../food-processing/localization';
import {overviewCopy} from '../overview/copy';
export default function LocalizedCategoryContent({category,locale,breadcrumbs}:{category:any;locale:CategoryContentLocale;breadcrumbs?:ReactNode}){
 const vi=locale==='vi';
 const c=categoryCopyFor(locale),u=foodCopyFor(locale).ui,o=vi?{ui:{services:'Nguồn hàng và xuất khẩu',formIntro:'Ghi số lượng, nơi nhận và yêu cầu tại điểm lắp cho cấu hình đã chọn.',notes:'Ghi chú',compare:'Xem cả danh mục thiết bị bếp'}}:locale==='th'?thaiOverviewCopy:overviewCopy[locale],i=kitchenCategories.indexOf(category),prefix=foodPrefix(locale),products=categoryProducts(category),hero=products.find(p=>p.id===category.heroId)!;
 const isFryer = category.id === 'electric-fryers';
 const isGriddle = category.id === 'electric-griddles';
 const sharedList=useSharedKitchenList(locale);
 const sharedCopy=vi?{add:'Thêm vào danh sách thiết bị',list:'Danh sách thiết bị'}:kitchenCopy(locale).ui;
 const flow=purchaseFlow[locale];
 const [selection,setSelection]=useState<Record<string,number>>({});const [destination,setDestination]=useState('');const [notes,setNotes]=useState('');
 const [configuration,setConfiguration]=useState(emptyConfiguration);
 const allProducts=[...products,...(additionalCookingModels[category.id]||[])];
 const chosen=allProducts.filter(p=>selection[p.id]>0);const amount=(id:string,n:number)=>setSelection(s=>({...s,[id]:Math.max(0,Math.min(999,Math.floor(n)||0))}));
 const brief=[c.titles[i],...chosen.map(p=>`${p.model} × ${selection[p.id]} · ${p.metric} · ${p.dimensions}${p.power?` · ${p.power}`:''}${p.thickness?` · ${cookingCopy[locale].thickness}: ${p.thickness} · ${cookingCopy[locale].controls}: ${p.controls}`:''}`),`${u.destination}: ${destination}`,notes,configurationBrief(locale,configuration),c.ui.priceNote].join('\n');
 const quote=`${prefix}/get-a-quote/?`+new URLSearchParams({leadGoal:'Product Sourcing',source:'kitchen_category',industry:locale==='th'||vi||i===0?'Commercial Kitchen Equipment':c.titles[i],overviewBrief:brief,...(i===0?{subcategory:'Ice Machines',...(chosen.length===1?{model:chosen[0].id}:{})}:{}),...(vi?{destinationText:destination}:{dest:destination})});
 const chineseBuyingTip = [
   '每日额定产冰量与储冰量是两个指标。选型时同时核对测试条件、现场环境温度和进水温度。',
   '按每批装载量和出餐节奏核对油缸容量、炸篮和台面空间。油缸容量不能直接换算成每小时出餐量。',
   '按同时使用的烹饪区核对板面、台面深度和操作空间。板面面积不能直接换算成每小时出餐量。',
 ][i];
 const keys:Record<string,string>={'Daily output':c.ui.output,...(vi?{'Ice mold cells':'Số ô khuôn đá','Water supply':'Nước cấp'}:{}),'Tank volume':c.ui.volume,'Tanks':c.ui.tanks,'Rated power':u.power,'Cooking plate':c.ui.plate,'Surface':c.ui.surface};
 const ModelHeading = isFryer ? 'h4' : 'h3';
 const renderCatalogueActions = (p: typeof hero) => <><div className="category-price">{p.quote?<><span>{c.ui.price}</span><strong dir="ltr">CNY {p.quote.price.toFixed(2)}</strong><span>{u.unit} · {c.ui.reference}: {p.quote.minUnits}</span></>:<strong>{c.ui.request}</strong>}</div><div className="shared-kitchen-model-actions"><button type="button" className="button primary" aria-label={`${sharedCopy.add} · ${p.model}`} onClick={()=>sharedList.add(p.id)}>{sharedCopy.add}</button><button type="button" className="text-link" onClick={()=>{amount(p.id,(selection[p.id]||0)+1);document.getElementById('category-rfq')?.scrollIntoView();}}>{i===0 && locale==='zh' ? '填写数量和安装条件' : c.ui.request}</button>{i===0 && <a className="text-link" {...iceModelQuoteProps(p, locale)}>{journeyCopy(locale,'kitchen')('quoteModel','Quote model','询价')} <bdi>{p.model}</bdi> ↗</a>}</div></>;
 const renderModel = (p: typeof hero) => <article className="category-model" id={`model-${p.id}`} key={p.id}>{i===0?<IceModelPhoto src={p.image} alt={`${p.model} · ${c.titles[i]}`} model={p.model} locale={locale}/>:(<div className="category-model-photo"><img src={p.image} alt={`${p.model} · ${c.titles[i]}`} width="1200" height="900" loading="lazy"/></div>)}<div className="category-model-copy"><ModelHeading><bdi>{p.model}</bdi></ModelHeading><strong className="category-model-metric" dir="ltr">{p.metric}</strong><dl>{category.comparisonKeys.filter((k:string)=>p.specs[k]).map((k:string)=><div key={k}><dt>{keys[k] || (vi ? k : kitchenCopy(locale).specLabels[k])}</dt><dd>{p.specs[k]==='Flat'?c.ui.flat:<bdi>{vi ? p.specs[k].replace(/ to /g,'–').replace('Tap or bottled water','Nước máy hoặc nước bình').replace('Tap water','Nước máy') : localSpecValue(p.specs[k],locale)}</bdi>}</dd></div>)}<div><dt>{u.size}</dt><dd><bdi>{p.dimensions}</bdi></dd></div></dl>{i===0&&<IceModelDetails id={p.id} locale={locale}/>}{renderCatalogueActions(p)}</div></article>;
 return <main id="main-content" className="ddnz-kitchen kitchen-category kitchen-brand category-brand" lang={locale==='zh'?'zh-CN':locale} dir={locale==='ar'?'rtl':'ltr'}>
 {breadcrumbs ?? (locale==='th'?<ThaiBreadcrumbs route={localizedProductPath(category.path,locale)} className="kitchen-breadcrumb wrap" />:<nav className="kitchen-breadcrumb wrap" aria-label={u.products}><a href={`${prefix}/products/`}>{u.products}</a></nav>)}
 <section className="category-hero wrap"><div><p className="eyebrow">{o.ui.services}</p><h1>{c.titles[i]}</h1><p className="hero-description">{c.intros[i]}</p><div className="actions"><a className="button primary" href="#category-models">{u.compare}</a><a className="text-link" href={i===0?"#ice-installation-check":"#category-buying"}>{u.scope}</a></div>{i===0&&<GulfIceEntry locale={locale}/>}</div><figure className="category-hero-photo"><img src={hero.image} alt={`${hero.model} · ${c.titles[i]}`} width="1200" height="900"/><figcaption><strong dir="ltr">{category.statistic}</strong><span>{i===0?c.ui.output:i===1?c.ui.volume:c.ui.plate}</span></figcaption></figure></section>
 <nav className="category-navigation wrap" aria-label={u.related}>{kitchenCategories.map((cat,index)=><a key={cat.id} {...(vi?vietnameseHomeLink(cat.path):{href:prefix+cat.path})} aria-current={index===i?'page':undefined}>{c.titles[index]}</a>)}</nav>
 <SharedKitchenListBar locale={locale} count={sharedList.count} status={sharedList.status}/>
 {i===0 && <IcePurchaseStart locale={locale} />}
 <section id="category-models" className="section wrap">
 {i===0 ? <IceSelectionGuide products={products} locale={locale}/> : <h2>{isFryer ? fryerTypeCopy[locale].title : isGriddle ? griddleCopy[locale][0] : u.compare}</h2>}
 {isFryer ? <>
   <FryerTypeNavigation category={category} locale={locale}/>
   <CookingModelSelection category={category} locale={locale} onAdd={id=>amount(id,(selection[id]||0)+1)} featuredCards={{
     single: products.filter(p => p.specs.Tanks === '1').map(renderModel),
     twin: products.filter(p => p.specs.Tanks === '2').map(renderModel),
   }}/>
 </> : isGriddle ? <CookingModelSelection category={category} locale={locale}
   onAdd={id=>amount(id,(selection[id]||0)+1)} griddleCatalogue={products} catalogueActions={renderCatalogueActions}/>
 : <div id={i===0?'hzb-series':undefined} className="category-model-grid">{products.map(renderModel)}</div>}
 <p className="fine category-price-note">{c.ui.priceNote}</p>
 {i===0&&<><SdIceSeries locale={locale} inCatalogue/><IceUseSeries locale={locale} inCatalogue/></>}
 </section>
 <CookingVisuals category={category} locale={locale} showGallery={!isGriddle}/>
 <section id="category-buying" className="section wrap category-buying"><h2>{u.scope}</h2>{locale==='zh'&&<p>{chineseBuyingTip}</p>}<div className="category-buying-grid">{c.notes[i].map((text,j)=><article key={j}><span className="category-step">0{j+1}</span>{i===0&&<h3>{iceCopy[locale].headings[j]}</h3>}<p>{text}</p></article>)}</div></section>
 {i===0&&<>
   <details className="wrap ice-installation-details"><summary>{configurationCopy[locale].compare}</summary><IceSpecificationComparison locale={locale}/></details>
   <nav className="section wrap ice-quote-path-grid" aria-label={flow.nav}>
     <a className="ice-site-request" href={sharedKitchenListHref(locale)}><img src="/media/process/brief-spec-discussion-poster.webp" alt="" width="96" height="72" loading="lazy"/><div><strong>{sharedCopy.list}</strong></div><span aria-hidden="true">{locale==='ar'?'↖':'↗'}</span></a>
     <a className="ice-site-request" href="#category-rfq"><img src="/commercial-kitchen-media/ddnz-products/ice-49-ddnz-v1-600.webp" alt="" width="96" height="72" loading="lazy"/><div><strong>{flow.site}</strong></div><span aria-hidden="true">↓</span></a>
   </nav>
 </>}
 {i===0&&<EquipmentBuyingSupport locale={locale} family="ice"/>}
 <section id="category-rfq" className="section wrap"><h2>{u.list}</h2><p>{i===0?iceCopy[locale].brief:o.ui.formIntro}</p>{chosen.length?chosen.map(p=><div className="my-4 flex flex-wrap items-center gap-5" key={p.id}><strong><bdi>{p.model}</bdi></strong><label>{u.quantity}<input className="mx-3 rounded border border-slate-400 p-3" aria-label={`${p.model} ${u.quantity}`} type="number" min="1" max="999" value={selection[p.id]} onChange={e=>amount(p.id,Number(e.target.value))}/></label><button className="text-link" type="button" onClick={()=>amount(p.id,0)}>{u.remove} {p.model}</button></div>):<p>{u.empty}</p>}<div className="my-6 grid gap-5 md:grid-cols-2"><label>{u.destination}<input className="mt-2 block w-full rounded border border-slate-400 p-3" value={destination} onChange={e=>setDestination(e.target.value)} maxLength={160}/></label><label>{o.ui.notes}<textarea className="mt-2 block w-full rounded border border-slate-400 p-3" value={notes} onChange={e=>setNotes(e.target.value)} maxLength={1500}/></label></div><ConfigurationFields locale={locale} value={configuration} onChange={setConfiguration}/>
{(chosen.length>0 || (i===0 && Boolean(destination.trim() || notes.trim() || configuration.electrical.trim() || configuration.documents.trim() || configuration.standard!=='0')))&&<a className="button primary" {...quoteLinkProps(quote)}>{u.continue}</a>}<p className="fine">{u.review}</p></section>
 <section className="section wrap"><h2>{u.related}</h2><div className="category-reading"><a {...(vi?vietnameseHomeLink(kitchenModelHref(hero.id)):{href:locale==='th'?thaiRoutes.kitchen+'?model='+encodeURIComponent(hero.id)+'#commercial-kitchen-equipment':i===0?`${prefix}/sourcing/commercial-kitchen-equipment-from-china/`:kitchenModelHref(hero.id), hrefLang:locale==='th'?'th':i===0?locale:'en'})}>{o.ui.compare}{i!==0&&locale!=='th'&&` · ${c.ui.english}`}</a>{category.reading.map((article:any)=><a key={article.slug} href={`/blog/${article.slug}/`} hrefLang="en">{c.ui.reading} · {c.ui.english}</a>)}<a href={`${prefix}/sourcing-services/`}>{o.ui.services}</a></div></section>
 </main>;
}
