import StandingGrinderCatalogue,{StandingGrinderRequest} from './StandingGrinderCatalogue';
import {grinderEligible,cleanGrinderSelection,standingGrinderTotals,combinedFoodInquiry,grinderCopy,standingGrinders,grinderImageFor} from './standingGrinders';
import CatalogueHeroMedia from '../../components/catalogue-hero/CatalogueHeroMedia';
import { FoodModelFacts, FoodModelPhoto } from './FoodModelDetails';
import { renderLocalizedEntry } from '../buyer-entry/localized.mjs';
import React, { useState, type ReactNode } from 'react';
import { machines, packages, machineById, money, selectionTotals, packageSelection, foodProcessingPath } from './catalog.mjs';
import { categoryPages, categoryPath, packagePath } from './pages.mjs';
import { foodCopyFor, foodPrefix, localizedFoodInquiry, type FoodContentLocale } from './localization';
import { ThaiBreadcrumbs } from '../thai-preview/pageIdentity';
import { thaiOverviewCopy } from '../overview/locales/th';
import viFoodOverview from './locales/vi.json';
import { overviewCopy } from '../overview/copy';
import { serviceCopy } from '../sourcing-services/copy';

const viServices = {
 'supplier-search': ['Tìm nhà máy', 'Đối chiếu cấu hình máy, năng lực sản xuất và điều kiện làm mẫu.'],
 'inspection-quality-control': ['Kiểm hàng trước khi xuất', 'Chốt tiêu chí kiểm, nguồn điện, phụ kiện và thông số trước khi giao.'],
 'consolidation-export': ['Gom hàng và xuất khẩu', 'Đối chiếu mã kiện, trọng lượng và bao bì trước khi bàn giao.'],
};

const meatHeroModels = [
 ['dq-t', 'Cortar'],
 ['jr-gg22', 'Picar'],
 ['dj-h18', 'Mezclar'],
 ['cx-l', 'Formar albóndigas'],
];

export default function LocalizedFoodContent({page,locale,breadcrumbs}:{page:any;locale:FoodContentLocale;breadcrumbs?:ReactNode}) {
 const isSpanishBakery = locale === 'es' && page.category?.slug === 'dough-and-bakery-machinery';
 const isSpanishMeat = locale === 'es' && page.category?.slug === 'meat-processing-machinery';
 const hero=[machineById.h20,machineById['jr-gg22'],machineById['dq-ps300-copper']];
 const c=foodCopyFor(locale),u=c.ui,o=locale==='vi'?viFoodOverview:locale==='th'?thaiOverviewCopy:overviewCopy[locale],prefix=foodPrefix(locale);
 const [selection,setSelection]=useState<Record<string,number>>(()=>page.bundle?packageSelection(page.bundle):{});
 const [grinders,setGrinders]=useState<Record<string,number>>({});
 const gc=grinderCopy[locale],grinderCount=Object.values(cleanGrinderSelection(grinders)).reduce((a,b)=>a+b,0);
 const setGrinder=(id:string,q:number)=>setGrinders(current=>{const next={...current};if(q)next[id]=q;else delete next[id];return cleanGrinderSelection(next);});
 const [family,setFamily]=useState('all');
 const [destination,setDestination]=useState('');
 const [requirement,setRequirement]=useState('');
 const [notice,setNotice]=useState('');
 const totals=selectionTotals(selection);
 const extraTotals=standingGrinderTotals(grinders),costTotals={equipment:totals.equipment+extraTotals.equipment,packing:totals.packing+extraTotals.packing,units:totals.units+extraTotals.units};
 const families=['dough','bakery','meat','vegetables','grain','poultry'];
 const quantity=(id:string,value:number)=>{const q=Math.max(0,Math.min(99,Math.floor(value)||0));setSelection(current=>{const next={...current};if(q)next[id]=q;else delete next[id];return next;});};
 const localLink=(path:string)=>`${prefix}${path}/`;
 const bundleCard=(bundle:any)=>{
  const i=packages.indexOf(bundle),t=selectionTotals(packageSelection(bundle));
  return <a className="fp-package-link" key={bundle.id} href={localLink(packagePath(bundle))}>
   <h3>{o.packageNames[i]}</h3><p>{o.packageDescriptions[i]}</p>
   {isSpanishMeat&&<ul className="fp-meat-bundle-models" aria-label="Modelos del conjunto">
    {bundle.items.map((id:string)=>{
     const model=machineById[id];
     return <li key={id}><img src={'/food-processing-media/'+model.image+'.webp'} alt={c.names[machines.indexOf(model)]} width="627" height="627" loading="lazy" decoding="async"/><span>{model.model}</span></li>;
    })}
   </ul>}
   <strong dir="ltr">{money(t.equipment)}</strong><span>{u.equipment}</span><p>{u.packing}: <bdi>{money(t.packing)}</bdi></p>
   {isSpanishMeat&&<span className="fp-meat-bundle-cta">Ver el conjunto <span aria-hidden="true">↗</span></span>}
  </a>;
 };
 return <main id="main-content" className="fp-page" lang={locale==='zh'?'zh-CN':locale} dir={locale==='ar'?'rtl':'ltr'}><div className="fp-wrap">
 {breadcrumbs ?? (locale==='th'?<ThaiBreadcrumbs route={localLink(page.path)} className="fp-breadcrumb" />:<nav className="fp-breadcrumb" aria-label={u.products}><a href={`${prefix}/products/`}>{u.products}</a><span>/</span><a href={localLink(foodProcessingPath)}>{u.catalogueTitle}</a></nav>)}
 <section className={'fp-hero'+(page.kind==='hub'?' catalogue-hero':'')}><div><p className="fp-overline">{u.source}</p><h1>{page.title}</h1><p className="fp-lead">{page.intro}</p><div className="fp-actions"><a className="fp-primary" href="#equipment">{u.compare}</a><a className="fp-secondary" href="#your-list">{u.list}</a></div></div>{page.kind==='hub'?<CatalogueHeroMedia onNavigate={()=>setFamily('all')} src={'/food-processing-media/'+hero[0].image+'.webp'} alt={hero[0].model} label={hero[0].model} language={locale} items={hero.map(m=>({src:'/food-processing-media/'+m.image+'.webp',label:m.model,href:'#machine-'+m.id}))}/>:isSpanishBakery ? (
   <div className="grid min-w-0 grid-cols-2 gap-3" aria-label="Equipos para preparar masa">
     {[
       ['hw-j15-copper', 'Amasadora'],
       ['yh-gt300', 'Laminadora de masa'],
       ['h20', 'Amasadora espiral'],
     ].map(([id, label], index) => {
       const model = machineById[id];
       return (
         <a key={id} href={`#seleccion-${id}`} className={`min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white text-inherit no-underline hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 ${index === 0 ? 'col-span-2' : ''}`}>
           <img src={`/food-processing-media/${model.image}.webp`} alt={`${label} ${model.model}`} width="627" height="627" className={`block w-full bg-slate-50 object-contain ${index === 0 ? 'h-44 sm:h-52' : 'h-28 sm:h-32'}`}/>
           <span className="flex items-center justify-between gap-2 px-3 py-2">
             <span className="min-w-0 text-sm leading-snug"><strong className="block">{model.model}</strong>{label}</span>
             <span aria-hidden="true">↓</span>
           </span>
         </a>
       );
     })}
   </div>
 ):isSpanishMeat ? (
   <div className="fp-meat-hero-media">
     <div className="fp-meat-hero-grid" aria-label="Equipos por operación">
       {meatHeroModels.map(([id, operation]) => {
         const model = machineById[id];
         return <a key={id} href={'#machine-'+id} className="fp-meat-hero-card">
           <img src={'/food-processing-media/'+model.image+'.webp'} alt={c.names[machines.indexOf(model)]} width="627" height="627" decoding="async"/>
           <span><strong>{operation}</strong><small>{model.model}</small><span aria-hidden="true">↓</span></span>
         </a>;
       })}
     </div>
     <p className="fp-meat-image-note">{u.imageNote}</p>
   </div>
 ):<div className="fp-hero-media"><div className="fp-machine-stage">{page.machines.slice(0,3).map((m:any)=><img key={m.id} src={`/food-processing-media/${m.image}.webp`} alt={`${c.names[machines.indexOf(m)]} ${m.model}`} width="500" height="500"/>)}</div><p>{u.imageNote}</p></div>}</section>
 {page.category?.slug==='vegetable-processing-machinery'&&<div dangerouslySetInnerHTML={{__html:renderLocalizedEntry('vegetables',locale)}}/>}
 <p className="fp-price-note">{o.priceNote}</p>
 {page.kind==='hub'&&<section className="fp-section"><h2>{u.catalogueTitle}</h2><div className="fp-family-grid">{categoryPages.map((category,i)=><a key={category.slug} href={localLink(categoryPath(category))}><h3>{c.categories[i][0]}</h3><p>{c.categories[i][1]}</p></a>)}</div></section>}
 {page.bundle&&<section className="fp-section fp-workflow"><h2>{u.scope}</h2><p>{c.scopes[page.bundleIndex]}</p><p>{u.selectionNote}</p></section>}
 {page.bundles.length>0&&<section id="packages" className="fp-section"><h2>{u.packages}</h2><div className={'fp-package-grid'+(isSpanishMeat?' fp-meat-bundle-grid':'')}>{page.bundles.map(bundleCard)}</div></section>}
 {grinderEligible(page)&&<p className="fp-standing-entry"><a href="#standing-grinders">{gc.nav} ↓</a></p>}
 {isSpanishBakery && (
   <section className="fp-section" id="cotizacion-panaderia">
     <h2>Amasadoras y equipos de panadería de China</h2>
     <p className="mt-3">Elige el equipo según el trabajo que necesitas hacer con la masa. DDNZ fabrica y exporta maquinaria alimentaria desde China. Al cotizar, confirmamos las especificaciones, la configuración y el fabricante de cada modelo.</p>
     <div className="mt-5 grid gap-4 sm:grid-cols-3">
       {[
         ['hw-j15-copper', 'Amasar', 'Para preparar masa por tandas. Indica la receta y el peso de masa por lote.'],
         ['yh-gt300', 'Laminar', 'Para extender la masa en láminas. Indica el ancho y el espesor que necesitas.'],
         ['h20', 'Mezclar con espiral', 'Para mezclar y amasar en cuba. Indica los kilos de harina por lote y la hidratación.'],
       ].map(([id, label, description]) => {
         const model = machineById[id];
         return (
           <article key={id} id={`seleccion-${id}`} className="min-w-0 scroll-mt-28 rounded-xl border border-slate-200 p-4">
             <FoodModelPhoto src={`/food-processing-media/${model.image}.webp`} alt={`${label} · ${model.model}`} locale={locale}/>
             <h3 className="mt-3">{label} · {model.model}</h3>
             <p>{description}</p>
             <a className="fp-secondary mt-3" href="#your-list" onClick={() => setSelection(current => current[id] ? current : {...current, [id]: 1})}>
               Cotizar {model.model} de fábrica
             </a>
           </article>
         );
       })}
     </div>
     <p className="mt-4">Para cotizar, indica el tipo de masa, el tamaño de cada lote, la producción prevista, la alimentación eléctrica disponible y la ciudad y el país de destino.</p>
   </section>
 )}
 {isSpanishMeat && (
   <section className="fp-section" aria-labelledby="comparar-molinos-compactos">
     <h2 id="comparar-molinos-compactos">Compara dos molinos compactos para carne</h2>
     <p className="mt-3">Si solo necesitas moler carne, empieza por estos dos modelos. Para cortar, mezclar o formar albóndigas, revisa los equipos de cada operación en el catálogo.</p>
     <div className="mt-5 grid gap-4 sm:grid-cols-2">
       {standingGrinders.filter(model => model.series === 'gl').map(model => (
         <article key={model.id} className="rounded-xl border border-slate-200 bg-white p-4">
           <div className="fp-meat-compare-model">
             <img src={grinderImageFor(model)} alt="Vista de referencia de la serie JR-GL" width="1536" height="1024" fetchPriority="low" decoding="async"/>
             <div><h3>{model.model}</h3>
               <p className="mt-2"><strong>{model.output}</strong> de capacidad de referencia · {model.power}</p>
             </div>
           </div>
           <div className="fp-actions">
             <a className="fp-secondary" href={'#machine-' + model.id}>Ver ficha del {model.model}</a>
             <a className="fp-primary" href="#your-list" onClick={() => {
               setGrinders(current => current[model.id] ? current : { ...current, [model.id]: 1 });
             }}>Añadir {model.model} a mi cotización</a>
           </div>
         </article>
       ))}
     </div>
     <p className="fp-meat-image-note">Ambas tarjetas muestran la foto de referencia de la serie JR-GL.</p>
     <p className="mt-4">Indica el tipo y la temperatura de la carne, los kilos por hora que necesitas, el diámetro de la placa y la alimentación eléctrica del local. Confirma las placas incluidas, la limpieza y la producción real para tu aplicación antes de pedir.</p>
   </section>
 )}
 <section id="equipment" className="fp-section"><div className="fp-section-heading"><h2>{u.compare}</h2><a href="#your-list">{u.list} ({totals.units})</a></div>
 <div className="fp-filters" aria-label={u.catalogueTitle}><button type="button" aria-pressed={family==='all'} onClick={()=>setFamily('all')}>{u.all}</button>{families.filter(f=>page.machines.some((m:any)=>m.family===f)).map(f=><button key={f} type="button" aria-pressed={family===f} onClick={()=>setFamily(f)}>{c.families[families.indexOf(f)]}</button>)}</div>
 <div className="fp-equipment-grid">{page.machines.filter((m:any)=>family==='all'||m.family===family).map((m:any)=>{const i=machines.indexOf(m);return <article className="fp-machine" id={`machine-${m.id}`} key={m.id}><FoodModelPhoto src={`/food-processing-media/${m.image}.webp`} alt={`${m.model} · ${c.names[i]}`} locale={locale}/><div className="fp-machine-copy"><p className="fp-overline"><bdi>{m.model}</bdi></p><h3>{c.names[i]}</h3><p className="fp-variant">{c.variants[i]}</p><div className="fp-machine-price"><strong dir="ltr">{money(m.price)}</strong><span>{u.unit}</span></div><p className="fp-packing">{c.packingTypes[m.packingType as keyof typeof c.packingTypes]}: <bdi>{money(m.packing)}</bdi></p><details><summary>{u.specs}</summary><dl><dt>{u.power}</dt><dd dir="ltr">{m.power}</dd><dt>{u.size}</dt><dd dir="ltr">{m.dimensions}</dd><dt>{u.weight}</dt><dd dir="ltr">{m.weight} kg</dd></dl><FoodModelFacts id={m.id} locale={locale}/><p>{c.notes[i]}</p><p>{u.confirm}</p></details><button type="button" className="fp-add" disabled={selection[m.id]>=99} onClick={()=>{quantity(m.id,(selection[m.id]||0)+1);setNotice(`${m.model}: ${u.added}`);}}>{u.add}{selection[m.id]?` (${selection[m.id]})`:''}</button></div></article>;})}</div><p role="status" aria-live="polite">{notice}</p></section>
 {grinderEligible(page)&&<StandingGrinderCatalogue path={page.path} locale={locale} selection={grinders} onChange={setGrinder}/>}
 <section id="your-list" className="fp-section fp-list"><div><h2>{u.list}</h2><StandingGrinderRequest locale={locale} selection={grinders} onChange={setGrinder}/>{totals.units>0?<><div className="fp-list-items">{Object.entries(selection).map(([id,q])=>{const m=machineById[id],i=machines.indexOf(m);return <div className="fp-list-item" key={id}><div><strong><bdi>{m.model}</bdi> · {c.names[i]}</strong><small>{c.variants[i]}</small><small>{u.unit}: <bdi>{money(m.price)}</bdi> · {u.packing}: <bdi>{money(m.packing)}</bdi></small></div><div className="fp-quantity"><button type="button" aria-label={`${u.decrease} ${m.model}`} onClick={()=>quantity(id,q-1)}>−</button><input type="number" min="1" max="99" step="1" aria-label={`${m.model} ${u.quantity}`} value={q} onChange={e=>quantity(id,Number(e.target.value))}/><button type="button" disabled={q>=99} aria-label={`${u.increase} ${m.model}`} onClick={()=>quantity(id,q+1)}>+</button></div><strong dir="ltr">{money(m.price*q)}</strong><button type="button" className="fp-remove" aria-label={`${u.remove} ${m.model}`} onClick={()=>quantity(id,0)}>×</button></div>;})}</div><button type="button" className="fp-text-button" onClick={()=>{setSelection({});setGrinders({});setNotice(u.cleared);}}>{u.clear}</button></>:grinderCount?null:<p className="fp-empty">{u.empty}</p>}</div>
 <aside className="fp-summary"><h3>{grinderCount&&!costTotals.units?gc.pending:u.total}</h3>{grinderCount>0&&<p>{gc.costScope}</p>}{(costTotals.units>0||!grinderCount)&&<dl><dt>{u.equipment} ({costTotals.units})</dt><dd dir="ltr">{money(costTotals.equipment)}</dd><dt>{u.packing}</dt><dd dir="ltr">{money(costTotals.packing)}</dd><dt className="fp-total">{extraTotals.pendingUnits?gc.pricedSubtotal:u.total}</dt><dd className="fp-total" dir="ltr">{money(costTotals.equipment+costTotals.packing)}</dd></dl>}<p>{u.exclude}</p><label htmlFor="fp-destination">{u.destination}</label><input id="fp-destination" value={destination} onChange={e=>setDestination(e.target.value)} maxLength={160}/><label htmlFor="fp-requirements">{u.requirements}</label><textarea id="fp-requirements" value={requirement} onChange={e=>setRequirement(e.target.value)} maxLength={1500}/>{(totals.units>0||grinderCount>0)?<a className="fp-primary" href={combinedFoodInquiry(selection,grinders,destination,requirement,locale)}>{u.continue}</a>:<a className="fp-secondary" href="#equipment">{u.compare}</a>}<small>{u.review}</small></aside></section>
 <section className="fp-section"><h2>{u.related}</h2><div className="fp-related"><a href={localLink(foodProcessingPath)}>{u.catalogueTitle}</a>{categoryPages.filter(category=>page.machines.some((m:any)=>category.families.includes(m.family))).map(category=><a key={category.slug} href={localLink(categoryPath(category))}>{c.categories[categoryPages.indexOf(category)][0]}</a>)}</div></section>
 <section className="fp-section fp-services"><h2>{u.services}</h2><div className="fp-service-grid">{(['supplier-search','inspection-quality-control','consolidation-export'] as const).map(id=><a key={id} href={`${prefix}/sourcing-services/${id}/`}><h3>{locale==='vi'?viServices[id][0]:serviceCopy[id][locale].eyebrow}</h3><p>{locale==='vi'?viServices[id][1]:serviceCopy[id][locale].intro}</p></a>)}</div></section>
 </div></main>;
}
