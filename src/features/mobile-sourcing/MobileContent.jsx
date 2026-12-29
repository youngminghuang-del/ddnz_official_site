import { ArticleTip } from '../ArticleTip';
import {ThaiBreadcrumbs} from '../thai-preview/pageIdentity';
import CaseFactoryScope from './CaseFactoryScope.jsx';
import { caseFactoryFor } from './case-factory-copy.mjs';
import { flushSync } from 'react-dom';
import BearFeature from './BearFeature.jsx';
import OFoldFeature from './OFoldFeature.jsx';
import CatalogueHeroMedia from '../../components/catalogue-hero/CatalogueHeroMedia';
import SpanishRestock from './SpanishRestock.jsx';
import FactorySourcing from './new-accessories/FactorySourcing.jsx';
import {newAccessories} from './new-accessories/products.mjs';
import AccessoryShowcase from './new-accessories/AccessoryShowcase.jsx';
import { accessoryCopy } from './new-accessories/copy.mjs';
import Privacy28Feature from './Privacy28Feature.jsx';
import { renderLocalizedEntry } from '../buyer-entry/localized.mjs';
import { renderCaseEntry } from '../buyer-entry/content.mjs';
import ShenzhenSourcing from './ShenzhenSourcing.jsx';
import StartupBuyingContent from '../search-intent/StartupBuyingContent';
import { powerProducts } from './power-products.mjs';
import { hubProductIds, defaultGroupSize } from './hub-selection.mjs';
import { productById, filmProducts, rowKey, minimumNote, mixedCopy } from './mixed-products.mjs';
import { readMixedDraft, saveMixedDraft, newRowId } from './mixed-storage.mjs';
import React, { useEffect, useRef, useState, useId } from 'react';
import { mobileProducts, copyFor, referencePrice, formatMoney, formatNumber } from './catalog.mjs';
import SupplierComparison from './SupplierComparison.jsx';
import OrderChecks from './OrderChecks.jsx';
import { inspectionCopy, inspectionOptions } from './inspection-content.mjs';
import { pages, ui, editorial } from './locales.mjs';
import { mobilePages, mobileArticleSlugs } from './routes.mjs';
import {mobileProductPath} from './navigation.mjs';
import { emptyDraft, parseQuantity, buyingScenario, buildMobilePayload, validateMobileDraft } from './buying.mjs';
import { submitInquiry, isProductionHost, currentHostname } from '../commercial-kitchen/data/inquiry.mjs';

const tr=(locale)=>(key)=>copyFor(ui[key],locale);
const link=(id,locale)=>mobileProductPath(mobilePages.find(p=>p.id===(id==='power'?'hub':id)).path,locale);
const money=(n,l,c='CNY')=><bdi>{formatMoney(n,l,c)}</bdi>;
function Field({label,value,onChange,error,hint,type='text',multiline=false,inputMode,id,required=false,disabled=false}){
 const own=useId(),uid=id||own;
 return <label className={'ms-field'+(multiline?' ms-wide':'')} htmlFor={uid}><span>{label}{required?' *':''}</span>
 {multiline?<textarea id={uid} value={value} onChange={e=>onChange(e.target.value)} rows={3} maxLength={1500} aria-invalid={!!error} aria-describedby={uid+'-help'} dir="auto" required={required}/>:
 <input id={uid} type={type} inputMode={inputMode} value={value} onChange={e=>onChange(e.target.value)} maxLength={type==='email'?254:300} aria-invalid={!!error} aria-describedby={uid+'-help'} dir={type==='email'?'ltr':'auto'} required={required} disabled={disabled}/>}
 <small id={uid+'-help'} className={error?'ms-error':''}>{error||hint||''}</small></label>;
}
export function MobileCategoryLinks({locale='en',current}){
 const c=tr(locale);
 return <nav className="ms-category-nav" aria-label={c('hub')}>
 {['hub','cases','straps','compare'].map(id=><a href={link(id,locale)} key={id} aria-current={current===id?'page':undefined}>{c(id)}</a>)}
 <a href={mobileProductPath('/screen-protectors',locale)}>{c('film')}</a></nav>;
}
const displayProductImage = p => ({'clear-trendcomm':'/mobile-sourcing-media/edited-20260915/clear-trendcomm.png','chain-trendcomm':'/mobile-sourcing-media/edited-20260915/chain-trendcomm.png','mesh-longan':'/mobile-sourcing-media/edited-20260915/mesh-longan.png','film-og28':'/mobile-sourcing-media/edited-20260915/og28-privacy.png'}[p.id] || p.image);

function ProductCard({p,locale,selected,onSelect}){
 const c=tr(locale);
 return <article className="ms-product" id={'style-'+p.id} data-style-id={p.id}>
  <div className="ms-product-visual"><img src={displayProductImage(p)} width="1000" height="1000" alt={copyFor(p.name,locale)} loading="lazy" decoding="async"/></div>
  <div className="ms-product-body"><div className="ms-product-meta"><span>{p.code}</span><span>{c(p.type==='sample'?'style':p.assembly||'listing')}</span></div>
  <h3>{copyFor(p.name,locale)}</h3><p>{copyFor(p.detail,locale)}</p>{p.specs&&<dl className="ms-product-specs">{p.specs.map((spec,i)=><div key={i}><dt>{copyFor(spec.label,locale)}</dt><dd>{copyFor(spec.value,locale)}</dd></div>)}</dl>}
  {p.tiers?<div className="ms-tier-block"><p>{c('reference')}</p><dl>{p.tiers.map(([min,price],i)=><div key={min}><dt>{formatNumber(min,locale)}{i<p.tiers.length-1?`–${formatNumber(p.tiers[i+1][0]-1,locale)}`:'+'}</dt><dd>{money(price,locale)}</dd></div>)}</dl>
   {p.orderNote&&<p className="ms-order-terms">{copyFor(p.orderNote,locale)}</p>}<p>{copyFor(p.pack,locale)}</p>{p.sample&&<p>{c('sample')}: {money(p.sample,locale)}</p>}</div>:<p className="ms-on-request">{c('onRequest')}</p>}
  <details><summary>{c('checks')}</summary><p>{copyFor(p.check,locale)}</p></details>
  <div className="ms-product-actions"><button type="button" className={selected?'ms-added':'ms-button'} onClick={()=>onSelect(p.id)} aria-pressed={selected}>{c(selected?'selected':'select')}<span aria-hidden="true">{selected?'✓':'+'}</span></button>
  <div>{p.sourceRecord&&<small className="ms-source-date">{copyFor({en:'Reference checked',es:'Referencia revisada',ar:'تاريخ مراجعة المرجع'},locale)} · {p.sourceRecord.checkedAt}</small>}{p.original&&<a href={p.original} target="_blank" rel="noopener noreferrer">{c('original')} ↗</a>}</div></div></div>
 </article>;
}

function CompactProductCard({p,locale,selected,onSelect,hidden=false}){
 const c=tr(locale),text=(en,es,ar)=>copyFor({en,es,ar},locale);
 const row={id:p.id,quantity:String(p.addQty||p.minOrderQty||p.minQty||p.tiers?.[0][0]||100)};
 const minimum=p.convertedReference?`${formatNumber(p.addQty,locale)} · ${copyFor(accessoryCopy.orderNote,locale)}`:p.group==='film'?minimumNote(row,[row],locale):p.orderNote?copyFor(p.orderNote,locale):p.tiers?`${formatNumber(p.addQty||p.tiers[0][0],locale)} ${text('pieces; model / colour split to confirm','piezas; reparto por modelo / color por confirmar','قطعة؛ توزيع الطرازات والألوان للتأكيد')}`:text('Price & minimum on request','Precio y mínimo a consultar','السعر والحد الأدنى عند الطلب');
 return <article hidden={hidden} className="ms-product ms-compact-product" id={'style-'+p.id} data-style-id={p.id}>
 <div className="ms-product-visual"><img src={displayProductImage(p)} alt={copyFor(p.name,locale)} width="1000" height="1000" loading="lazy"/></div>
 <div className="ms-product-body"><div className="ms-product-meta"><span>{p.code}</span><span>{p.group==='film'?c('film'):c(p.type==='sample'?'style':p.assembly||'listing')}</span></div><h3>{copyFor(p.name,locale)}</h3>
 {p.specs?.length?<dl className="ms-product-specs">{p.specs.slice(0,2).map((v,i)=><div key={i}><dt>{copyFor(v.label,locale)}</dt><dd>{copyFor(v.value,locale)}</dd></div>)}</dl>:p.detail&&<p className="ms-card-description">{copyFor(p.detail,locale)}</p>}
 {p.priceRange&&<p className="ms-card-price">{p.priceRange.map(v=>formatMoney(v,locale,p.currency)).join(' – ')}</p>}
 {p.tiers&&<p className="ms-card-price">{money(p.tiers[0][1],locale)} <small>{text('per piece ·','por pieza ·','للقطعة ·')} {formatNumber(p.tiers[0][0],locale)}+</small></p>}
 <p className="ms-card-minimum"><strong>MOQ · </strong>{minimum}</p>
 <details className="ms-card-details"><summary>{text('View details','Ver detalles','عرض التفاصيل')}</summary>
 {p.detail&&<p>{copyFor(p.detail,locale)}</p>}
 {p.tiers&&<div className="ms-tier-block"><p>{c('reference')}</p><dl>{p.tiers.map(([min,price])=><div key={min}><dt>{formatNumber(min,locale)}+</dt><dd>{money(price,locale)}</dd></div>)}</dl></div>}
 {p.convertedReference&&<p>{copyFor(accessoryCopy.note,locale).replace('{date}',p.sourceRecord.checkedAt)}</p>}{p.pack&&<p>{copyFor(p.pack,locale)}</p>}{p.sample&&<p>{c('sample')}: {money(p.sample,locale)}</p>}{p.check&&<p>{copyFor(p.check,locale)}</p>}
 {p.group==='film'&&<p>{copyFor(mixedCopy.reference,locale)}</p>}
 {p.sourceRecord&&<small className="ms-source-date">{copyFor({en:'Reference checked',es:'Referencia revisada',ar:'تاريخ مراجعة المرجع'},locale)} · {p.sourceRecord.checkedAt}</small>}
 {p.group==='film'&&p.url&&<a href={['th','vi'].includes(locale)?mobileProductPath('/screen-protectors/compare',locale):p.url} target="_blank" rel="noopener noreferrer">{p.group==='film'?text('Specifications & packing','Especificaciones y embalaje','المواصفات والتغليف'):c('source')} ↗</a>}
 {p.original&&<a href={p.original} target="_blank" rel="noopener noreferrer">{c('original')} ↗</a>}</details>
 <div className="ms-product-actions"><button type="button" className={selected?'ms-added':'ms-button'} onClick={()=>onSelect(p.id)} aria-pressed={selected}>{c(selected?'selected':'select')}<span aria-hidden="true">{selected?'✓':'+'}</span></button></div></div></article>;
}
function ProductSelection({products,locale,draft,onSelect}){
 const [expanded,setExpanded]=useState(false),id=useId();
 return <><div className="ms-product-grid" id={id}>{products.map((p,index)=><CompactProductCard hidden={!expanded&&index>=defaultGroupSize} key={p.id} p={p} locale={locale} selected={draft.rows.some(r=>r.id===p.id)} onSelect={onSelect}/>)}</div>{products.length>defaultGroupSize&&<button type="button" className="ms-show-more" aria-expanded={expanded} aria-controls={id} onClick={()=>setExpanded(v=>!v)}>{locale==='vi'?(expanded?'Thu gọn':'Xem cả '+formatNumber(products.length,locale)+' mẫu'):locale==='th'&&!expanded?`ดูทั้ง ${formatNumber(products.length,locale)} แบบ`:copyFor(expanded?{en:'Show fewer',es:'Mostrar menos',ar:'عرض أقل'}:{en:`View all ${products.length} styles`,es:`Ver los ${products.length} diseños`,ar:`عرض جميع التصاميم (${products.length})`},locale)} <span aria-hidden="true">{expanded?'−':'+'}</span></button>}</>;
}

function QuoteTable({products,locale,qty,onQuantity}){
 const c=tr(locale),q=parseQuantity(qty);
 return <section className="ms-section" id="price-comparison"><div className="ms-section-head"><div><p className="ms-eyebrow">CNY / {formatNumber(products.length,locale)}</p><h2>{c('comparison')}</h2><p>{c('compareIntro')}</p></div><Field id="ms-comparison-qty" label={c('quantity')} value={qty} onChange={onQuantity} inputMode="numeric" error={q===null?c('invalid'):undefined}/></div>
  <div className="ms-table-scroll" tabIndex="0" role="region" aria-label={c('comparison')}><table><thead><tr><th scope="col">{c('product')}</th><th scope="col">{c('min')}</th><th scope="col">{c('unit')}</th><th scope="col">{c('total')}</th></tr></thead><tbody>{products.map(p=>{const price=referencePrice(p,q);return <tr key={p.id}><th scope="row"><a href={link(p.group,locale)+'#style-'+p.id}>{copyFor(p.name,locale)}</a></th><td>{formatNumber(p.tiers[0][0],locale)}</td><td>{price===null?c('below'):money(price,locale)}</td><td>{price===null?'—':money(price*q,locale)}</td></tr>})}</tbody></table></div><p className="ms-small">{c('note')}</p><p className="ms-small">{c('quoteNote')} <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html" target="_blank" rel="noopener noreferrer">{c('fxSource')} ↗</a></p></section>;
}
function Calculator({locale,input,onChange,onAction}){
 const c=tr(locale),result=buyingScenario(input),products=mobileProducts.filter(p=>p.tiers);
 const change=(k,v)=>{onChange({...input,[k]:v,...(k==='currency'?{rate:v==='CNY'?'1':'',freight:'',tax:'',pack:'',other:'',sale:''}:{})});};
 return <section className="ms-calculator ms-section" id="buying-cost"><div><p className="ms-eyebrow">{c('compare')}</p><h2>{c('calculator')}</h2><p>{c('calcIntro')}</p><p className="ms-small">{c('calcHint')}</p></div><div>
 <div className="ms-calc-inputs" onBlur={()=>onAction('calculate')}>
 <label className="ms-field ms-wide"><span>{c('product')}</span><select value={input.id} onChange={e=>change('id',e.target.value)}>{products.map(p=><option key={p.id} value={p.id}>{p.code} · {copyFor(p.name,locale)}</option>)}</select></label>
 <Field id="ms-calc-quantity" label={c('quantity')} value={input.quantity} onChange={v=>change('quantity',v)} inputMode="numeric"/>
 <label className="ms-field"><span>{c('currency')}</span><select value={input.currency} onChange={e=>change('currency',e.target.value)}>{['CNY','USD','AED','SGD','MXN'].map(x=><option key={x}>{x}</option>)}</select></label>
 {input.currency!=='CNY'&&<Field id="ms-calc-rate" label={c('rate')} value={input.rate} onChange={v=>change('rate',v)} inputMode="decimal"/>}
 {['freight','tax','pack','other','sale'].map(k=><Field id={'ms-calc-'+k} key={k} label={c(k)+` (${input.currency})`} value={input[k]} onChange={v=>change(k,v)} inputMode="decimal"/>)}
 </div><div className="ms-calc-result" aria-live="polite">
 {result.status==='complete'?<><dl><div><dt>{c('landed')}</dt><dd>{money(result.unitCost,locale,input.currency)}</dd></div><div><dt>{c('cash')}</dt><dd>{money(result.batchCost,locale,input.currency)}</dd></div><div><dt>{c('gross')}</dt><dd className={result.grossProfit<0?'ms-negative':''}>{money(result.grossProfit,locale,input.currency)}</dd></div><div><dt>{c('margin')}</dt><dd className={result.grossMargin<0?'ms-negative':''} data-testid="mobile-margin">{formatNumber(result.grossMargin,locale,1)}%</dd></div></dl><p>{c('marginNote')}</p></>:<p>{c(result.status==='below'?'below':'incomplete')}</p>}
 </div></div></section>;
}
function CaseInspectionExample(){
 return <aside id="phone-case-rework" aria-labelledby="case-rework-title">
  <p className="ms-eyebrow">Pre-shipment inspection · Türkiye</p>
  <h2 id="case-rework-title">Why we held a batch of phone cases</h2>
  <p>Our final check found defects in part of a mixed-model order. We stopped packing and set the affected cases aside. Once the buyer approved the remake, the factory replaced that batch in two days.</p>
  <div><a href="/sourcing-services/inspection-quality-control/#service-case">Read the inspection case ↗</a>
   <a href="#phone-case-enquiry-form">Go to enquiry ↓</a></div>
 </aside>;
}
function Brief({draft,setDraft,locale,onPrivacy,onAction,pageId}){
 const showCase=pageId==='cases'&&locale==='en';
 const c=tr(locale),id=useId(),[errors,setErrors]=useState({}),[status,setStatus]=useState('idle'),[production,setProduction]=useState(true),sending=useRef(false);
 useEffect(()=>setProduction(isProductionHost(currentHostname())),[]);
 useEffect(()=>{setStatus(s=>s==='submitting'?s:'idle')},[draft.rows.length,draft.inspectionChecks.join(',')]);
 const payload=buildMobilePayload(draft,locale);
 const change=(key,value)=>{setDraft(d=>({...d,contact:{...d.contact,[key]:value}}));setErrors(e=>({...e,[key]:undefined}));if(status!=='submitting')setStatus('idle');};
 const rowChange=(row,key,value)=>{setDraft(d=>({...d,rows:d.rows.map(r=>rowKey(r)===rowKey(row)?{...r,[key]:value}:r)}));setErrors(e=>({...e,[rowKey(row)+'-'+key]:undefined}));setStatus('idle');};
 const err=key=>errors[key]?c(errors[key]):undefined;
 async function submit(e){e.preventDefault();if(sending.current)return;const next=validateMobileDraft(draft);setErrors(next);if(Object.keys(next).length){document.getElementById(id+'-'+Object.keys(next)[0])?.focus();return;}
  sending.current=true;setStatus('submitting');try{const r=await submitInquiry(payload);setStatus(r.mode==='preview'?'preview':'success');if(r.mode==='production')onAction('submit_success');}catch{setStatus('error');if(production)onAction('submit_error');}finally{sending.current=false;}}
 return <section className="ms-section ms-brief" id="buying-brief"><span id="rfq"/>{showCase && <CaseInspectionExample/>}<div className="ms-section-head"><div><p className="ms-eyebrow">DDNZ / {formatNumber(draft.rows.length,locale)} {c('selected')}</p><h2>{copyFor(mixedCopy.title,locale)}</h2><p>{c('briefIntro')}</p><p>{copyFor(mixedCopy.scope,locale)}</p></div></div>
 <form id={showCase?'phone-case-enquiry-form':undefined} noValidate onSubmit={submit}><fieldset disabled={status==='submitting'}>
 <div className="ms-brief-rows" id={id+'-rows'} tabIndex="-1">{draft.rows.length===0&&draft.inspectionChecks.length>0?<p>{copyFor(inspectionCopy.inspectionOnly,locale)}</p>:draft.rows.length===0?<p>{c('empty')} <a href={pageId==='compare'?link('cases',locale)+'#collection':'#collection'}>{c('range')} ↑</a></p>:draft.rows.map(row=>{const p=productById(row.id);return <div className="ms-brief-row" key={rowKey(row)} data-brief-style={row.id}><div className="ms-brief-style"><img src={displayProductImage(p)} alt={copyFor(p.name,locale)} width="90" height="90" loading="lazy"/><strong>{p.code} · {copyFor(p.name,locale)}</strong><button type="button" className="ms-text-button" onClick={()=>{setDraft(d=>({...d,rows:d.rows.filter(r=>rowKey(r)!==rowKey(row))}));onAction('remove_style');setStatus('idle');}} aria-label={c('remove')+' '+copyFor(p.name,locale)}>{c('remove')}</button></div>
 <Field id={id+'-'+rowKey(row)+'-quantity'} label={c('quantity')} value={row.quantity} onChange={v=>rowChange(row,'quantity',v)} inputMode="numeric" error={err(rowKey(row)+'-quantity')} required/>
 <Field id={id+'-'+rowKey(row)+'-model'} label={p.group==='power'?copyFor({en:'Plug / output / cable length',es:'Enchufe / potencia / longitud',ar:'القابس / القدرة / طول الكابل'},locale):c('model')} value={row.model} onChange={v=>rowChange(row,'model',v)} error={err(rowKey(row)+'-model')} required={['cases','film','power'].includes(p.group)}/>
 <Field id={id+'-'+rowKey(row)+'-colours'} label={c('colours')} value={row.colours} onChange={v=>rowChange(row,'colours',v)} error={err(rowKey(row)+'-colours')} required={p.group!=='film'}/>
 <p className="ms-wide ms-small">{minimumNote(row,draft.rows,locale)}</p><button type="button" className="ms-text-button" disabled={draft.rows.length>=100} onClick={()=>setDraft(d=>({...d,rows:[...d.rows,{...row,rowId:newRowId(),model:'',colours:''}]}))}>{copyFor(mixedCopy.addModel,locale)}</button></div>})}</div>{errors.rows&&<p className="ms-error" role="alert">{c('needStyle')}</p>}
 <div className="ms-contact-fields">{['name','email','company','destination'].map(key=><Field id={id+'-'+key} key={key} label={c(key)} value={draft.contact[key]} onChange={v=>change(key,v)} error={err(key)} required={key!=='company'} type={key==='email'?'email':'text'} hint={key==='destination'?c('destinationHint'):undefined}/>)}
 <label className="ms-field"><span>{c('channel')}</span><select value={draft.contact.channel} onChange={e=>change('channel',e.target.value)}>{ui.channels.map((x,i)=><option value={String(i)} key={i}>{copyFor(x,locale)}</option>)}</select></label>
 <Field id={id+'-packaging'} label={c('packaging')} value={draft.contact.packaging} onChange={v=>change('packaging',v)} hint={c('packHint')} multiline/>
 <fieldset className="ms-inspection-options ms-wide"><legend>{copyFor(inspectionCopy.checksLabel,locale)}</legend>{inspectionOptions.map(option=><label key={option.id}><input type="checkbox" checked={draft.inspectionChecks.includes(option.id)} onChange={e=>setDraft(d=>({...d,inspectionChecks:e.target.checked?[...d.inspectionChecks,option.id]:d.inspectionChecks.filter(x=>x!==option.id)}))}/><span>{copyFor(option.label,locale)}</span></label>)}</fieldset>
 <Field id={id+'-notes'} label={c('notes')} value={draft.contact.notes} onChange={v=>change('notes',v)} error={err('notes')} hint={copyFor(inspectionCopy.inspectionHint,locale)} multiline/>
 </div></fieldset>
 <details className="ms-review" onToggle={e=>{if(e.currentTarget.open)onAction('review_brief')}}><summary>{c('review')}</summary><pre dir="auto">{payload.message}</pre></details>
 <p className="ms-small">{c('privacyText')} <button type="button" className="ms-text-button" onClick={onPrivacy}>{c('privacy')}</button></p>
 <button className="ms-button" type="submit" disabled={status==='submitting'}>{c(status==='submitting'?'sending':production?'send':'simulate')}<span aria-hidden="true">→</span></button><p className="ms-small">{c(production?'scope':'previewScope')}</p>
 {['success','preview','error'].includes(status)&&<p className={status==='error'?'ms-error':'ms-status'} role={status==='error'?'alert':'status'}>{c(status)}</p>}
 </form></section>;
}
export default function MobileContent({pageId='cases',locale='en',onPrivacy=()=>{},onAction=(_action)=>{}}){
 const factoryCopy=caseFactoryFor(locale);
 const c=tr(locale),page=pageId==='cases'?{...pages.cases,eyebrow:{[locale==='zh-cn'?'zh':locale]:factoryCopy.eyebrow},heading:{[locale==='zh-cn'?'zh':locale]:factoryCopy.heading},intro:{[locale==='zh-cn'?'zh':locale]:factoryCopy.intro}}:pages[pageId],[draft,setDraft]=useState(emptyDraft),[loaded,setLoaded]=useState(false),[filter,setFilter]=useState('all'),[storageFailed,setStorageFailed]=useState(false);
 useEffect(()=>{try{setDraft(readMixedDraft(sessionStorage));}catch{setStorageFailed(true);}setLoaded(true);},[]);
 useEffect(()=>{if(loaded)try{saveMixedDraft(sessionStorage,draft);setStorageFailed(false);}catch{setStorageFailed(true);}},[draft,loaded]);
 useEffect(()=>setFilter('all'),[pageId]);
 const all=mobileProducts.filter(p=>pageId==='hub'||(pageId==='compare'?p.group==='cases':p.group===pageId));
 const visible=all.filter(p=>p.group!=='power').filter(p=>pageId!=='hub'||hubProductIds.includes(p.id)).filter(p=>filter==='all'||(filter==='sample'?p.type==='sample':filter==='listing'?p.type==='listing':p.assembly===filter)).sort((a,b)=>pageId==='hub'?hubProductIds.indexOf(a.id)-hubProductIds.indexOf(b.id):0);
 const quoted=all.filter(p=>p.tiers&&(pageId!=='hub'||hubProductIds.includes(p.id)||p.group==='power'));
 const requestInspection=id=>setDraft(d=>({...d,inspectionChecks:[...new Set([...d.inspectionChecks,id])]}));
 const add=id=>{if(draft.rows.some(r=>r.id===id)){document.getElementById('buying-brief')?.scrollIntoView({behavior:'smooth'});return;}if(draft.rows.length>=100)return;const p=productById(id);setDraft(d=>({...d,rows:[...d.rows,{id,quantity:String(p.addQty||p.tiers?.[0][0]||100),model:p.group==='power'?p.sourceRecord.model:'',colours:''}]}));onAction('add_style');};
 return <main id={['th','vi'].includes(locale)?'main-content':undefined} className={'ms-page ms-'+pageId} lang={locale} dir={locale==='ar'?'rtl':'ltr'}>
 {locale==='th' ? <ThaiBreadcrumbs route={link(pageId,locale)} className="ms-breadcrumbs"/> : <nav className="ms-breadcrumbs" aria-label={c('home')}><a href={locale==='en'?'/':`/${locale==='zh'?'zh-cn':locale}/`}>{c('home')}</a><span>/</span><a href={mobileProductPath('/products',locale)}>{c('products')}</a>{pageId!=='hub'&&<><span>/</span><a href={link('hub',locale)}>{c('hub')}</a></>}<span>/</span><span aria-current="page">{c(pageId)}</span></nav>}
 <section className={'ms-hero'+(['hub','cases','straps'].includes(pageId)?' catalogue-hero':'')}><div><p className="ms-eyebrow">{pageId==='hub'&&locale==='en'?'DDNZ / FACTORY MANUFACTURING & EXPORT':copyFor(page.eyebrow,locale)}</p><h1>{pageId==='straps' && locale==='en'?'Wholesale Phone Lanyards, Straps & Charms from China':copyFor(pageId==='hub'?accessoryCopy.heroHeading:page.heading,locale)}</h1><p className="ms-lead">{copyFor(pageId==='hub'?accessoryCopy.heroIntro:page.intro,locale)}</p><div className="ms-actions"><a className="ms-button" href={pageId==='cases' && locale==='en'?'#case-materials':pageId==='hub'?'#buying-brief':pageId==='compare'?'#price-comparison':'#collection'}>{pageId==='hub'?(locale==='en'?'Request a factory quote':copyFor({en:'Build my sourcing request',es:'Solicitar cotización de fábrica',ar:'إعداد طلب التوريد'},locale)):(pageId==='cases'||pageId==='straps') && locale==='en'?(pageId==='cases'?'Styles & MOQ':'Browse styles and MOQ'):c(pageId==='compare'?'comparison':'range')}<span aria-hidden="true">↓</span></a><a href={pageId==='hub'?'#categories':'#buying-brief'} className="ms-secondary">{pageId==='hub'?copyFor(accessoryCopy.browse,locale):pageId==='cases'?(locale==='en'?'Get a quote':factoryCopy.quote):c('brief')} ↗</a></div>
 {pageId === 'hub' && locale === 'en' && <p className="ms-lead">
   For a mixed order, list the accessory categories, compatible device models, quantities per item and packaging requirements.
 </p>}
 {pageId === 'hub' && locale === 'fr' && <p className="ms-lead">
   Pour une commande assortie, indiquez les catégories d’accessoires, les modèles compatibles, les quantités par référence et vos besoins d’emballage.
 </p>}
 </div>{['hub','cases','straps'].includes(pageId)?<CatalogueHeroMedia onNavigate={()=>setFilter('all')} src={page.image} alt={c(pageId)} language={locale} items={(pageId==='hub'?[['/mobile-sourcing-media/case-colorways-ddnz-v1.webp',c('cases'),'#case-selection'],['/mobile-sourcing-media/patch-clean-v2.webp',c('straps'),'#strap-selection'],['/images/product-showcase/mobile/privacy28-product.jpg',c('film'),'#film-selection']]:pageId==='straps'?['rope-bintu','beads-zimi','patch-trendcomm'].map(id=>all.find(p=>p.id===id)).map(p=>[p.id==='rope-bintu'?page.image:displayProductImage(p),p.code+' · '+copyFor(p.name,locale),'#style-'+p.id]):all.filter(p=>p.group==='cases').slice(0,3).map(p=>[displayProductImage(p),copyFor(p.name,locale),'#collection'])).map(([src,label,href])=>({src,label,href}))}/>:<figure><img src={page.image} alt={c(pageId==='compare'?'cases':pageId)} width="1200" height="1200" fetchPriority="high"/><figcaption>{c(pageId==='straps'?'set':pageId==='hub'?'cases':pageId==='compare'?'checks':'style')}</figcaption></figure>}</section>
 {pageId!=='hub'&&<MobileCategoryLinks locale={locale} current={pageId}/>}
 {pageId==='hub'&&<nav id="categories" className="ms-range-nav" aria-label={copyFor(accessoryCopy.browse,locale)}><span className="ms-range-nav-label">{copyFor(accessoryCopy.browse,locale)}</span>{[['case-selection',ui.cases],['strap-selection',ui.straps],['film-selection',ui.film],['audio-selection',accessoryCopy.audio],['power-selection',accessoryCopy.gear]].map(([target,label])=><a href={'#'+target} key={target}>{copyFor(label,locale)} ↓</a>)}</nav>}

 {pageId === 'hub' && locale === 'es' && (
   <section className="ms-section" id="pedido-mixto">
     <div className="ms-section-head">
       <div>
         <h2>Fabricación propia, pedidos mixtos y exportación</h2>
         <p>Consulte nuestra línea de fundas de fabricación propia. Cotizamos por modelo, acabado y cantidad, y confirmamos las opciones de personalización y empaque para su pedido.</p>
         <p>Puede complementar el pedido con protectores de pantalla, correas, cables, cargadores, baterías externas y accesorios de audio. La cotización distingue las referencias de fabricación propia de las complementarias e indica el alcance de la entrega de exportación.</p>
       </div>
     </div>
     <figure className="m-0">
       <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
         {[
           ['/images/product-showcase/mobile/phone-case-colorway-proof-v1.webp', 'Fundas y muestras de color'],
           ['/images/product-showcase/mobile/privacy28-product.jpg', 'Protectores de pantalla'],
           ['/images/product-showcase/mobile/power-bank-final-sample-v1.webp', 'Baterías externas'],
         ].map(([src, label]) => (
           <div key={src} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
             <img className="block aspect-[4/3] w-full bg-slate-50 object-contain" src={src} alt={label} loading="lazy" decoding="async"/>
             <p className="px-3 py-2 text-sm font-semibold">{label}</p>
           </div>
         ))}
       </div>
       <figcaption className="mt-2 text-sm">Fotos de muestras para preparar un surtido de accesorios.</figcaption>
     </figure>
     <h3 className="mt-6">Qué indicar para cotizar un pedido mixto</h3>
     <ul className="mt-2 list-disc space-y-1 pl-5">
       <li>Categorías, referencias, colores y modelos de teléfono compatibles.</li>
       <li>Cantidad por referencia y variante.</li>
       <li>Marca, etiquetas y tipo de empaque.</li>
       <li>País y ciudad de destino.</li>
     </ul>
     <a className="ms-button mt-4" href="#buying-brief">Cotizar mi pedido mixto <span aria-hidden="true">↓</span></a>
   </section>
 )}
 {pageId==='hub'&&<BearFeature locale={locale} onSelect={add}/>}
 {pageId==='hub'&&<OFoldFeature locale={locale} selected={draft.rows.some(r=>r.id==='privacy-o-fold')} onSelect={add}/>}
 {pageId==='hub'&&<Privacy28Feature locale={locale} selected={draft.rows.some(r=>r.id==='privacy28-hd')} onSelect={add}/>}
 {pageId==='hub'&&<ShenzhenSourcing locale={locale}/>}
 {pageId==='hub'&&<AccessoryShowcase locale={locale} draft={draft} onSelect={add}/>}
 {pageId==='hub'&&locale!=='es'&&<FactorySourcing locale={locale}/>}
 {pageId==='cases'&&<div onClick={event=>{
   if(!['en','vi'].includes(locale)||filter==='all'||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const anchor=event.target.closest('a[href^="#style-"]');
   const showAll=locale==='en' && event.target.closest('a[href="#collection"]');
   if(showAll || (anchor && !document.getElementById(anchor.hash.slice(1)))) flushSync(()=>setFilter('all'));
 }} dangerouslySetInnerHTML={{__html:locale==='en'?renderCaseEntry():renderLocalizedEntry('cases',locale)}}/>}
 {pageId==='cases'&&<CaseFactoryScope locale={locale}/>}
 {pageId === 'cases' && locale === 'pt' && (
   <section className="ms-section" id="capas-estilos-atacado">
     <h2>Capas de celular no atacado: compare estilos e acabamentos</h2>
     <p>Veja duas amostras antes de definir o mix. Confirme o material, o encaixe e o acabamento por referência na cotação de fábrica.</p>
     <div className="my-4 grid gap-4 sm:grid-cols-2">
       {[
         ['/images/product-showcase/mobile/phone-case-colorway-proof-v1.webp', 'Capas coloridas', 'Compare o acabamento e as cores da amostra.'],
         ['/mobile-sourcing-media/textured-clean-v2.webp', 'Capa com traseira texturizada', 'Confira a textura e peça a composição do material.'],
       ].map(([src, title, detail]) => (
         <figure key={src} className="min-w-0 rounded-xl border border-slate-200 p-4">
           <img src={src} alt={title} className="aspect-video w-full object-contain" loading="lazy"/>
           <figcaption className="mt-3"><strong>{title}</strong><p>{detail}</p></figcaption>
         </figure>
       ))}
     </div>
     <p>Para cotar, informe o modelo exato do aparelho, estilo, cor, quantidade por variante, embalagem e destino.</p>
     <a className="ms-button mt-4" href="#buying-brief">Preparar cotação de fábrica ↓</a>
   </section>
 )}
 {pageId==='cases'&&locale==='es'&&<SpanishRestock onApply={note=>setDraft(d=>({...d,contact:{...d.contact,notes:d.contact.notes.includes(note)?d.contact.notes:[d.contact.notes,note].filter(Boolean).join('\n')}}))}/>}
 {pageId==='compare'&&<section className="ms-section ms-editorial"><h2>{c('checks')}</h2><div>{editorial.compare.map(([title,body],i)=><article key={i}><span className="ms-step">0{i+1}</span><h3>{copyFor(title,locale)}</h3><p>{copyFor(body,locale)}</p></article>)}</div><a className="ms-secondary" href={link('cases',locale)}>{c('cases')} ↗</a></section>}
 {pageId!=='compare'&&<section className="ms-section" id="collection"><span id="assortment"/><div className="ms-section-head"><div><p className="ms-eyebrow">{c('products')}</p><h2>{pageId==='hub'?copyFor(accessoryCopy.catalogTitle,locale):c('range')}</h2>{pageId==='hub'&&<p>{copyFor(accessoryCopy.rangeIntro,locale)}</p>}</div><a href="#buying-brief" className="ms-brief-count" aria-live="polite">{c('brief')} · {formatNumber(draft.rows.length,locale)} ↓</a></div>
 {pageId!=='hub'&&<div className="ms-filters" role="group" aria-label={c('filters')}>{(pageId==='straps'?['all','set','strap','chain','charm','component']:['all','sample','listing']).map(key=><button type="button" key={key} aria-pressed={filter===key} onClick={()=>setFilter(key)}>{c(key==='sample'?'samples':key==='listing'?'priced':key)}</button>)}</div>}
 {pageId==='hub'?['cases','straps'].map(group=><section key={group} id={group==='cases'?'case-selection':'strap-selection'} className="ms-selection-group"><div className="ms-section-head"><h3>{c(group)}</h3><div className="ms-actions"><a className="ms-secondary" href={link(group,locale)}>{copyFor(accessoryCopy.categoryDetails,locale)} ↗</a>{group==='cases'&&<a className="ms-secondary" href={link('compare',locale)}>{c('compare')} ↗</a>}</div></div><ProductSelection products={[...visible.filter(p=>p.group===group),...(group==='straps'?newAccessories.filter(p=>p.group==='style'):[])]} locale={locale} draft={draft} onSelect={add}/></section>):<div className="ms-product-grid">{visible.map(p=><ProductCard key={p.id} p={p} locale={locale} selected={draft.rows.some(r=>r.id===p.id)} onSelect={add}/>)}</div>}
 {(pageId==='cases'||pageId==='hub')&&<p className="ms-fit-note">{c('fitNote')} <a href="https://www.apple.com/iphone/" target="_blank" rel="noopener noreferrer">{c('apple')} ↗</a></p>}
 </section>}
 {pageId==='hub'&&<section className="ms-section" id="film-selection"><div className="ms-section-head"><h2>{c('film')}</h2><a className="ms-secondary" href={mobileProductPath('/screen-protectors',locale)}>{copyFor(accessoryCopy.categoryDetails,locale)} ↗</a></div><p>{copyFor(mixedCopy.reference,locale)}</p><ProductSelection products={filmProducts} locale={locale} draft={draft} onSelect={add}/></section>}
 {pageId==='hub'&&<section className="ms-section" id="audio-selection"><h2>{copyFor(accessoryCopy.audio,locale)}</h2><ProductSelection products={newAccessories.filter(p=>p.group==='audio')} locale={locale} draft={draft} onSelect={add}/></section>}
 {pageId==='hub'&&<section className="ms-section" id="power-selection"><h2>{copyFor(accessoryCopy.gear,locale)}</h2><p>{copyFor({en:'Choose the cable length or charger plug and output. These items join the same order as your cases, straps and screen protectors.',es:'Elija longitud del cable o enchufe y potencia del cargador. Se añaden al mismo pedido que fundas, correas y protectores.',ar:'اختر طول الكابل أو قابس الشاحن وقدرته. تضاف هذه المنتجات إلى طلب الأغطية والأحزمة والواقيات نفسه.'},locale)}</p><ProductSelection products={[...powerProducts,...newAccessories.filter(p=>p.group==='gear')]} locale={locale} draft={draft} onSelect={add}/></section>}
 {storageFailed&&<p role="alert">{copyFor(mixedCopy.storage,locale)}</p>}
 <Brief pageId={pageId} draft={draft} setDraft={setDraft} locale={locale} onPrivacy={onPrivacy} onAction={onAction}/>
 <QuoteTable products={quoted} locale={locale} qty={draft.comparisonQty} onQuantity={v=>{setDraft(d=>({...d,comparisonQty:v}));onAction('compare_quantity');}}/>
 {(pageId==='compare'||(pageId==='hub'&&locale!=='es'))&&<SupplierComparison locale={locale} pageId={pageId} onRequest={requestInspection}/>}
 {pageId!=='compare'&&<section className="ms-section ms-editorial" id="control"><h2>{c('checks')}</h2><div>{editorial[pageId].map(([title,body],i)=><article key={i}><span className="ms-step">0{i+1}</span><h3>{copyFor(title,locale)}</h3><p>{copyFor(body,locale)}</p></article>)}</div>{pageId==='cases'&&<a className="ms-secondary" href={link('compare',locale)}>{c('compare')} ↗</a>}</section>}
 {pageId!=='straps'&&<OrderChecks locale={locale} onAction={onAction} onRequest={requestInspection}/>}
 {pageId === 'cases' && (locale === 'es' || locale === 'tr') && (
   <div className="ms-section"><ArticleTip topic={locale === 'es' ? 'casesEs' : 'casesTr'} /></div>
 )}
 <Calculator locale={locale} input={draft.calculator} onChange={v=>setDraft(d=>({...d,calculator:v}))} onAction={onAction}/>

 <section className="ms-section ms-related"><h2>{c('related')}</h2><MobileCategoryLinks locale={locale}/><div>{mobileArticleSlugs.map((slug,i)=><a href={'/blog/'+slug+'/'} key={slug}><small>{c('englishArticle')}</small>{copyFor({en:['Mixed-SKU cases: MOQ, packing and reorders','Magnetic phone cases: dealer verification','Ring stands: four-sample comparison'][i]},['th','vi'].includes(locale)?locale:'en')} ↗</a>)}</div></section>
 {['hub','cases','straps'].includes(pageId) && <StartupBuyingContent kind={pageId} locale={locale} />}
 </main>;
}
