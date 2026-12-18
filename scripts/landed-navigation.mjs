import {nav,prefix,toolPath,languages} from '../src/features/landed-cost/links.mjs'

// Render both breakpoints from the same route list. Native disclosures also
// work before the calculator bundle arrives, including on touch devices.
export function navigation(l,t,links){
 const base=prefix(l)
 const link=(path,key)=>'<a href="'+base+'/'+path+'">'+t[key]+'</a>'
 const action='<a class="quote" href="'+base+'/get-a-quote/">'+t.quote+'</a>'
 const products=link('products/','catalog')+[
  ['commercial-kitchen-equipment','kitchen'],['commercial-ice-machines','ice'],
  ['food-processing-machinery','food'],['outdoor-products','outdoor'],
  ['mobile-accessories','mobile'],['audio-speakers','audio'],['electric-bicycles','bikes']
 ].map(([slug,key])=>link('sourcing/'+slug+'-from-china/',key)).join('')
 const sourcing=link('sourcing-services/','overview')+link('sourcing-services/supplier-search/','supplier')+
  link('sourcing-services/inspection-quality-control/','quality')+link('sourcing-services/consolidation-export/','consolidation')
 const freight=link('services/sea-freight/','sea')+link('services/air-freight/','air')+
  link('services/lcl-shipping-from-china/','lcl')+link('services/warehouse-services/','warehouse')+
  link('services/ddp-shipping-from-china/','ddp')
 function menu(mobile){
  const group=(key,body)=>'<details name="'+(mobile?'sections':'header')+'"><summary>'+t[key]+'</summary><div>'+body+'</div></details>'
  return '<nav aria-label="'+t.menu+'">'+link('','home')+group('catalog',products)+group('sourcing',sourcing)+group('shipping',freight)+
   link('how-we-work/','process')+'<a href="'+toolPath(l)+'" aria-current="page">'+nav[l==='zh-cn'?'zh':l]+'</a>'+
   link('insights/','insights')+link('about/','about')+(mobile?action:'')+'</nav>'
 }
 return menu(false)+'<details class="languages" name="header"><summary aria-label="'+t.language+'">◎ '+languages[l]+' ▾</summary><div>'+links+'</div></details>'+action+
  '<details class="site-menu" name="header"><summary aria-label="'+t.menu+'"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></summary>'+menu(true)+'</details>'
}
