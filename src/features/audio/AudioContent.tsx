import ThaiAudioBuyingEvidence from './ThaiAudioBuyingEvidence';
import {quoteLinkProps} from '../../lib/quoteLinkPolicy.mjs';
import TurkishBuyingPaths from './TurkishBuyingPaths';
import CatalogueHeroHeading from '../../components/catalogue-hero/CatalogueHeroHeading';
import ProgressiveSection,{experienceCopy} from '../product-experience/ProgressiveSection';
import ScenePlanning from '../product-experience/ScenePlanning';
import ProductSeries,{SeriesEntry} from '../product-series/ProductSeries';
import CatalogueHeroMedia from '../../components/catalogue-hero/CatalogueHeroMedia';
import {audioCategoryPaths} from './categories';
import {AudioCategoryLinks} from './AudioCategoryContent';
import AudioAssortments from './AudioAssortments';
import StartupBuyingContent from '../search-intent/StartupBuyingContent';
import React,{useState,type ReactNode} from 'react';
import {vietnameseAudioOverview} from './viBuying';
import {audioContentCopy,videoHeading,type AudioContentLocale} from './copy';
import {foodPrefix} from '../food-processing/localization';
import {overviewCopy} from '../overview/copy';
import {thaiOverviewCopy} from '../overview/locales/th';
import {ThaiBreadcrumbs} from '../thai-preview/pageIdentity';
import {thaiRoutes} from '../thai-preview/routes.mjs';
const images=['/images/product-showcase/index/audio-speakers-category.webp','/images/product-showcase/audio/vintage-range-hero-v1.webp','/images/product-showcase/audio/mini-black-product-v1.webp'];
const videos=['oem-production-line','function-light-check','form-assembly-line'];
export default function AudioContent({locale,breadcrumbs}:{locale:AudioContentLocale;breadcrumbs?:ReactNode}){
 const vi=locale==='vi',thai=locale==='th',c=audioContentCopy(locale),o=vi?vietnameseAudioOverview:thai?thaiOverviewCopy:overviewCopy[locale],u=o.ui,prefix=foodPrefix(locale),[family,setFamily]=useState(0),[ready,setReady]=useState(false),[form,setForm]=useState({destination:'',scope:'',quantity:'',stage:'',notes:''});
 const fields=[[u.category,c.families[family][0]],[u.destination,form.destination],[u.scopeField,form.scope],[u.units,form.quantity],[u.stage,form.stage],[u.notes,form.notes]].filter(([,v])=>v);
 const url=`${prefix}/get-a-quote/?`+new URLSearchParams({leadGoal:'Product Sourcing',source:'audio_speakers',industry:locale==='th'?'Audio & Speakers':c.families[family][0],overviewBrief:[c.title,...fields.map(([k,v])=>`${k}: ${v}`)].join('\n'),...(locale==='th'?{productScope:form.scope,notes:form.notes}:{}),...(vi?{destinationText:form.destination,productScope:form.scope,notes:form.notes}:{dest:form.destination}),orderVolume:form.quantity,buyingStage:form.stage});
 const oemStage = vi?'Hỏi giá sản xuất OEM hoặc gắn thương hiệu':'ขอราคาผลิต OEM หรือติดแบรนด์';
 const stages = thai || vi ? [...u.stages, oemStage] : u.stages;
 const change=(k:keyof typeof form,v:string)=>{setForm(f=>({...f,[k]:v}));setReady(false);};
 return <main id="main-content" lang={locale==='zh'?'zh-CN':locale} dir={locale==='ar'?'rtl':'ltr'} className="audio-page ddnz-page text-slate-900"><div className="audio-page-frame mx-auto max-w-7xl space-y-16 px-6 py-12">{breadcrumbs ?? (thai && <ThaiBreadcrumbs route={thaiRoutes.audio} className="text-sm" />)}<header className="catalogue-hero grid items-center gap-10 lg:grid-cols-2"><div><a className="text-purple-800 underline" href={`${prefix}/products/`}>{u.categories}</a><CatalogueHeroHeading text={c.title} language={locale}/><p className="mt-6 text-lg leading-8">{c.intro}</p><a className="mt-7 inline-block ddnz-control ddnz-action px-5 py-3 font-bold text-white" href="#speaker-model-request">{u.quote}</a>{(thai||vi) && <a className="mt-4 ms-4 inline-block text-purple-800 underline" href="#audio-rfq" onClick={()=>change('stage',oemStage)}>{vi?'Hỏi giá OEM':'ขอราคาผลิต OEM'}</a>}{locale==='ru' && <p className="mt-4"><a className="underline" href={`${prefix}${audioCategoryPaths[2]}/`}>Смотреть портативные колонки ↓</a></p>}</div><CatalogueHeroMedia src={images[0]} alt={c.families[0][0]} language={locale} items={images.map((src,i)=>({src,label:c.families[i][0],href:"#audio-range"}))}/></header>
 {locale==='tr'&&<TurkishBuyingPaths/>}
 <SeriesEntry family="speaker" locale={locale}/>
 {locale === 'es' && (
   <section id="seleccion-altavoces" className="scroll-mt-28">
     <h2 className="text-3xl font-bold">Altavoces Bluetooth portátiles de China</h2>
     <p className="mt-3">Elija el formato de altavoz según el uso y el espacio. Si compra bocinas portátiles al por mayor, indique también cantidades y mercado de destino. DDNZ confirma las dimensiones, la alimentación y la configuración del modelo al preparar la cotización de fábrica.</p>
     <div className="mt-5 grid gap-4 sm:grid-cols-2">
       {[
         ['mini-black-product-v1.webp', 'Altavoz compacto', 'Indica el tamaño máximo, cómo se transportará y qué conexión de carga necesita.'],
         ['bts07-shower-reference.webp', 'BTS07 · Altavoz portátil', 'Indique dónde se usará y solicite la ficha del modelo para confirmar la batería, la carga y la protección.'],
       ].map(([image, title, description]) => (
         <article className="min-w-0 rounded-xl border p-4" key={image}>
           <img className="aspect-video w-full object-contain" loading="lazy" src={`/images/product-showcase/audio/${image}`} alt={title}/>
           <h3 className="mt-3 font-bold">{title}</h3>
           <p className="mt-2">{description}</p>
         </article>
       ))}
     </div>
     <p className="mt-4">Para una cotización al por mayor, indica el formato, las medidas, la alimentación, las unidades, el empaque y el destino.</p>
     <a className="mt-3 inline-block font-bold text-purple-800 underline" href="#audio-rfq">Solicitar cotización de altavoces portátiles ↓</a>
   </section>
 )}
 <div id="audio-range">
  {(thai||vi) && <section aria-labelledby="thai-audio-families">
    <h2 id="thai-audio-families" className="text-2xl font-bold">{vi?'Chọn loa theo nhóm khách hàng':'เลือกลำโพงให้ตรงกับกลุ่มลูกค้า'}</h2>
    <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={vi?'Nhóm loa':'กลุ่มลำโพง'}>
      {c.families.map(([name],index)=><button type="button" key={name} aria-pressed={family===index}
        className="ddnz-control min-h-11 border ddnz-line px-4 py-2 aria-pressed:bg-purple-100"
        onClick={()=>{setFamily(index);setReady(false);}}>{name}</button>)}
    </div>
    <figure className="mt-5 grid items-center gap-5 rounded-xl border ddnz-line bg-white p-5 sm:grid-cols-2">
      <img src={images[family]} alt={c.families[family][0]} width="600" height="450" loading="lazy" className="aspect-video w-full object-contain" />
      <figcaption className="leading-7">{c.families[family][1]}</figcaption>
    </figure>
  </section>}
  <AudioCategoryLinks locale={locale}/>
 </div>
 <ProductSeries family="speaker" locale={locale} emitSchema={!thai&&!vi} offerSpeakerSamples={thai||vi}/>
 <ProgressiveSection title={experienceCopy(locale).speakerScene} locale={locale}><ScenePlanning family="speaker" locale={locale}/></ProgressiveSection>
 <ProgressiveSection title={experienceCopy(locale).planning} locale={locale}><AudioAssortments locale={locale}/></ProgressiveSection>
 <ProgressiveSection title={u.compare} locale={locale}>
 <section id="comparison"><h2 className="text-3xl font-bold">{u.compare}</h2><ol className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{c.checks.map((text,i)=><li className="ddnz-control bg-white p-6 leading-7" key={text}><span className="mb-3 block font-bold text-purple-700">0{i+1}</span>{text}</li>)}</ol></section>
 <section id="sample-control"><h2 className="text-3xl font-bold">{u.approval}</h2><ol className="mt-7 grid gap-5 md:grid-cols-2">{c.steps.map((text,i)=><li className="ddnz-control border ddnz-line p-6 leading-7" key={text}><span className="font-bold">0{i+1} · </span>{text}</li>)}</ol></section>
 <section id="factory-evidence"><h2 className="text-3xl font-bold">{videoHeading[locale]}</h2><div className="mt-7 grid gap-6 md:grid-cols-3">{videos.map((video,i)=><figure className="ddnz-control bg-white p-4" key={video}><video controls muted playsInline preload="none" poster={`/images/product-showcase/audio/${video}-poster-v1.webp`} aria-label={c.evidence[i]} className="aspect-video w-full bg-slate-900"><source src={`/images/product-showcase/audio/${video}-v1.mp4`} type="video/mp4"/></video><figcaption className="mt-4 leading-7">{c.evidence[i]}</figcaption></figure>)}</div><p className="mt-6 leading-8">{c.evidence[3]}</p></section>
 {(thai||vi) && <ThaiAudioBuyingEvidence locale={vi?'vi':'th'} />}
 <section><h2 className="text-3xl font-bold">{u.faq}</h2><div className="mt-7 grid gap-6 md:grid-cols-2">{o.faqs.map(([q,a])=><article className="ddnz-control bg-white p-6" key={q}><h3 className="text-xl font-bold">{q}</h3><p className="mt-4 leading-7">{a}</p></article>)}</div></section>
 </ProgressiveSection>
 <ProgressiveSection title={experienceCopy(locale).otherRequest} locale={locale}>
 <section id="audio-rfq" className="scroll-mt-32 ddnz-radius-card ddnz-surface-soft p-7"><h2 className="text-3xl font-bold">{u.quote}</h2><p className="mt-4">{u.formIntro}</p>{!ready?<form className="mt-7 grid gap-5 md:grid-cols-2" onSubmit={e=>{e.preventDefault();setReady(true);}}><label>{u.category}<select className="mt-2 block w-full rounded-lg border p-3" name="family" value={family} onChange={e=>setFamily(Number(e.target.value))}>{c.families.map(([name],i)=><option key={name} value={i}>{name}</option>)}</select></label><label>{u.destination} *<input name="destination" className="mt-2 block w-full rounded-lg border p-3" value={form.destination} onChange={e=>change('destination',e.target.value)} required maxLength={160}/></label><label>{u.scopeField} *<textarea name="scope" className="mt-2 block w-full rounded-lg border p-3" value={form.scope} onChange={e=>change('scope',e.target.value)} required maxLength={1500}/></label><label>{u.units}<input name="quantity" className="mt-2 block w-full rounded-lg border p-3" value={form.quantity} onChange={e=>change('quantity',e.target.value)} maxLength={200}/></label><label>{u.stage} *<select name="stage" className="mt-2 block w-full rounded-lg border p-3" required value={form.stage} onChange={e=>change('stage',e.target.value)}><option value="">{u.select}</option>{stages.map(text=><option key={text}>{text}</option>)}</select></label><label>{u.notes}<input name="notes" className="mt-2 block w-full rounded-lg border p-3" value={form.notes} onChange={e=>change('notes',e.target.value)} maxLength={1500}/></label><button type="submit" className="ddnz-control ddnz-action px-5 py-3 font-bold text-white">{u.prepare}</button></form>:<div className="mt-7 space-y-5" role="status"><h3 className="text-xl font-bold">{u.ready}</h3><dl>{fields.map(([k,v])=><div className="my-4" key={k}><dt className="font-bold">{k}</dt><dd className="whitespace-pre-wrap break-words">{v}</dd></div>)}</dl><a className="inline-block ddnz-control ddnz-action px-5 py-3 font-bold text-white" {...(thai||vi?quoteLinkProps(url):{href:url})}>{u.continue}</a><button type="button" className="ms-5 text-purple-800 underline" onClick={()=>setReady(false)}>{u.edit}</button></div>}</section>
 </ProgressiveSection>
 <ProgressiveSection title={experienceCopy(locale).more} locale={locale}><StartupBuyingContent kind="audio" locale={locale}/></ProgressiveSection>
 <p className="leading-7">{u.freight}</p><a className="text-purple-800 underline" href={`${prefix}/sourcing-services/`}>{u.services}</a></div></main>;
}
