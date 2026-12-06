import ProductGallery from './ProductGallery';
import {vietnameseHomeLink} from '../vietnamese-preview/homeLocale';
import {quoteLinkProps} from '../../lib/quoteLinkPolicy.mjs';
import React,{useEffect,useState} from 'react';
import catalog from '../commercial-kitchen/data/products.mjs';
import {cleanList} from '../commercial-kitchen/data/model.mjs';
import {seriesModels,seriesCopy,seriesSpecs,seriesQuote} from './models.mjs';
export function cleanSeriesSelection(raw:unknown,family:string):Record<string,number>{
 const allowed=new Set(seriesModels.filter(m=>m.family===family).map(m=>m.id));
 return Object.fromEntries(Object.entries(raw&&typeof raw==='object'?raw:{}).filter(([id])=>allowed.has(id)).flatMap(([id,v])=>{const n=Number(v);return Number.isFinite(n)&&n>=1?[[id,Math.min(99,Math.floor(n))]]:[]}));
}
export function SeriesEntry({family,locale='en'}:{family:'coffee'|'speaker';locale?:string}){const c=seriesCopy(locale);return <a className="series-entry-link" href={family==='coffee'?'#coffee-machine-catalogue':'#bluetooth-model-catalogue'}>{family==='coffee'?c.linkCoffee:c.linkSpeaker} ↗</a>;}
type CatalogueGroup = {id:string; title:string; modelIds:readonly string[]};

export default function ProductSeries({family,locale='en',onAdd,onCompare,standalone=false,segment,canonicalPath,emitSchema=true,catalogueGroups,offerSpeakerSamples=false}:{family:'coffee'|'speaker';locale?:string;onAdd?:(id:string)=>void;onCompare?:(id:string)=>void;standalone?:boolean;segment?:'portable'|'party';canonicalPath?:string;emitSchema?:boolean;catalogueGroups?:readonly CatalogueGroup[];offerSpeakerSamples?:boolean}){
 const lang=locale==='zh-cn'?'zh':locale,c=seriesCopy(lang),allModels=seriesModels.filter(m=>m.family===family),models=allModels.filter(m=>!segment||(m.segment||'party')===segment),id=family==='coffee'?'coffee-machine-catalogue':'bluetooth-model-catalogue';
 const [selected,setSelected]=useState<Record<string,number>>({}),[notes,setNotes]=useState(''),[notice,setNotice]=useState(''),[comparison,setComparison]=useState<string[]>([]);
 useEffect(()=>{try{setSelected(standalone?cleanList(JSON.parse(localStorage.getItem('ddnz-kitchen-list-v1')||'{}'),catalog):cleanSeriesSelection(JSON.parse(localStorage.getItem('ddnz-model-series-'+family)||'{}'),family));}catch{}},[family,standalone]);
 function quantity(key:string,value:number){setSelected(prev=>{const next=standalone?cleanList({...prev,[key]:value},catalog):cleanSeriesSelection({...prev,[key]:value},family);try{localStorage.setItem(standalone?'ddnz-kitchen-list-v1':'ddnz-model-series-'+family,JSON.stringify(next));}catch{}return next;});}
 const chosen=allModels.filter(m=>selected[m.id]);
 const sample = lang === 'th'
   ? { label: 'ขอตัวอย่าง', note: 'ขอตัวอย่าง โปรดยืนยันความพร้อม ค่าตัวอย่าง และระยะเวลาเตรียม' }
   : lang === 'vi' ? { label: 'Hỏi mua mẫu', note: 'Yêu cầu mẫu. Xác nhận có mẫu, phí và thời gian chuẩn bị.' } : { label: 'Request sample', note: 'Sample request. Please confirm availability, sample cost and lead time.' };
 const quoteFor=(selection:Record<string,number>,note?:string)=>{const href=seriesQuote(lang,family,selection,note);return lang==='vi'?quoteLinkProps(href):{href};};
 const prefix=lang==='en'?'':`/${lang==='zh'?'zh-cn':lang}`;
 const schema={'@context':'https://schema.org','@type':'ItemList',name:family==='coffee'?c.coffeeTitle:c.speakerTitle,numberOfItems:models.length,itemListElement:models.map((m,i)=>({'@type':'ListItem',position:i+1,name:`${m.model} ${c.names[m.index]}`,image:'https://www.ddnzglobal.com'+m.image,url:`https://www.ddnzglobal.com${prefix}${canonicalPath||(family==='coffee'?'/sourcing/commercial-kitchen-equipment-from-china/':'/sourcing/audio-speakers-from-china/')}#series-model-${m.id}`}))};
 const otherModels = catalogueGroups ? models.filter(model => !catalogueGroups.some(group => group.modelIds.includes(model.id))) : [];
 function renderCards(entries:typeof models, ModelHeading:'h3'|'h4') {
   return <div className="product-series-grid">{entries.map(m=>{const specs=seriesSpecs(m,lang);return <article className="product-series-card" id={'series-model-'+m.id} key={m.id}>
 <ProductGallery model={m} locale={lang} name={c.names[m.index]}/>
 <div className="product-series-copy"><p className="product-series-code"><bdi>{m.model}</bdi></p><ModelHeading>{c.names[m.index]}</ModelHeading><p>{c.uses[m.index]}</p><dl>{specs.slice(0,3).map(s=><div key={s.key}><dt>{s.label}</dt><dd><bdi>{s.value}</bdi></dd></div>)}</dl>
 <details><summary>{c.details}</summary><dl>{specs.slice(3).map(s=><div key={s.key}><dt>{s.label}</dt><dd><bdi>{s.value}</bdi></dd></div>)}</dl><p>{c.notes[m.index]}</p><small>{c.caption}</small></details>
 <div className="product-series-actions">{onAdd&&<button type="button" onClick={()=>{onAdd(m.id);setNotice(`${m.model} · ${c.add}`);}}>{c.add} +</button>}{onCompare&&<button className="series-secondary" type="button" onClick={()=>onCompare(m.id)}>{c.compare}</button>}<a {...quoteFor({[m.id]:1})}>{c.quote} ↗</a>
 {offerSpeakerSamples&&<a aria-label={lang === 'th' || lang === 'vi' ? `${sample.label} · ${m.model}` : `Request sample for ${m.model}`} {...quoteLinkProps(seriesQuote(lang,family,{[m.id]:1},sample.note))}>{sample.label} ↗</a>}</div>
 {standalone&&<button className="series-secondary" type="button" aria-pressed={comparison.includes(m.id)} onClick={()=>setComparison(prev=>prev.includes(m.id)?prev.filter(v=>v!==m.id):[...prev.slice(-2),m.id])}>{c.compare} · {m.model}</button>}
 {((family==='speaker')||standalone)&&<label className="product-series-quantity">{c.quantity}<input aria-label={`${m.model} ${c.quantity}`} type="number" min="0" max="99" step="1" value={selected[m.id]||0} onChange={e=>quantity(m.id,Number(e.target.value))}/></label>}
 </div></article>;})}</div>;
 }
 return <section className="product-series" id={id} lang={lang==='zh'?'zh-CN':lang} dir={lang==='ar'?'rtl':'ltr'} aria-labelledby={id+'-title'}>
 {emitSchema&&<script id={id+'-schema'} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>}
 <header>{!catalogueGroups&&<p className="product-series-kicker">DDNZ · {family==='coffee'?'COFFEE':'BLUETOOTH AUDIO'}</p>}<h2 id={id+'-title'}>{catalogueGroups?c.details:family==='coffee'?c.coffeeTitle:c.speakerTitle}</h2>{!catalogueGroups&&<p>{family==='coffee'?c.coffeeIntro:c.speakerIntro}</p>}{family==='coffee'&&!standalone&&<a href={`${prefix}/sourcing/commercial-kitchen-equipment-from-china/?model=CK-129#commercial-kitchen-equipment`}>{c.existing} ↗</a>}</header>
 {catalogueGroups ? <>
   {catalogueGroups.map(group => (
     <section className="product-series-group" id={group.id} key={group.id} aria-labelledby={group.id+'-title'}>
       <h3 id={group.id+'-title'}>{group.title}</h3>
       {renderCards(models.filter(model => group.modelIds.includes(model.id)), 'h4')}
     </section>
   ))}
   {otherModels.length > 0 && renderCards(otherModels, 'h3')}
 </> : renderCards(models, 'h3')}
 {standalone&&comparison.length>0&&<div className="series-comparison"><h3>{c.compare}</h3><div className="series-table-scroll"><table><thead><tr><th>{c.details}</th>{models.filter(m=>comparison.includes(m.id)).map(m=><th key={m.id}>{m.model}</th>)}</tr></thead><tbody>{['power','voltage','pressure','water','boilers','size'].map(key=><tr key={key}><th>{c.fields[key]}</th>{models.filter(m=>comparison.includes(m.id)).map(m=><td key={m.id}>{seriesSpecs(m,lang).find(s=>s.key===key)?.value||c.confirm}</td>)}</tr>)}</tbody></table></div></div>}
 {(family==='speaker'||standalone)?<div id={family+'-model-request'} className="product-series-request"><h3>{c.selected}</h3>{chosen.length?<ul>{chosen.map(m=><li key={m.id}><bdi>{m.model} × {selected[m.id]}</bdi></li>)}</ul>:<p>{c.empty}</p>}<label>{c.destination}<textarea rows={3} maxLength={700} value={notes} onChange={e=>setNotes(e.target.value)}/></label>{chosen.length>0&&<a className="series-request-button" {...quoteFor(selected,notes)}>{c.request} ↗</a>}<small>{c.save}</small>{standalone&&<p><a {...(lang==='vi'?vietnameseHomeLink('/sourcing/commercial-kitchen-equipment-from-china/#commercial-kitchen-list'):{href:`${prefix}/sourcing/commercial-kitchen-equipment-from-china/#commercial-kitchen-list`})}>{c.mixedList} ↗</a></p>}</div>:<p className="product-series-unified"><a href="#commercial-kitchen-list">{c.selected} · {c.add} ↗</a></p>}<p className="product-series-terms">{c.terms}</p>{notice&&<p role="status">{notice}</p>}
 </section>;
}
