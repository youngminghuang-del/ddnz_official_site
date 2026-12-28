import {guideLabels,guidePath,countryLabel} from './guideLinks.mjs'
import {markets,localCodes,productFields,tariffFor,vatRate,expired} from './markets.mjs'
import {lanes,products,examples,calculate} from './calc.mjs'
import {normal} from './numbers.mjs'
import {icon,links} from './assets.mjs'
import {saveQuoteContext,clearQuoteContext} from '../../lib/quoteLinkPolicy.mjs'
const $=id=>document.getElementById(id)
const {t,l,base}=JSON.parse($('copy-data').textContent)
const names=new Intl.DisplayNames([l],{type:'region'})
const country=k=>countryLabel(names,l,k.split('-')[0].toUpperCase())
const route=k=>country(k)+(lanes[k].price?' · '+(k==='tr'?t.air:t.sea+' · '+t.bangkokGeneral):'')
const fmt=(n,options={})=>n.toLocaleString(l,options)
const num=n=>fmt(n,{maximumFractionDigits:12})
const measurement=(value,unit)=>l==='ar'?'\u2066'+num(value)+' '+unit+'\u2069':num(value)+' '+unit
const pct=n=>fmt(n/100,{style:'percent',maximumFractionDigits:4})
const decimal=new Intl.NumberFormat(l).formatToParts(1.1).find(p=>p.type==='decimal').value
const values=Object.fromEntries(Object.entries(examples).map(([k,v])=>[k,{...v,sample:true}]))
const storeKey='ddnz.landed.v1'
const taxKeys=['au','sg',...Object.keys(markets)]
const remembered=['tr','au']
let key=Object.hasOwn(lanes,location.hash.slice(1))?location.hash.slice(1):'tr'
const lane=()=>lanes[key]
const ddp=()=>Boolean(lane().price)
const money=(n,d=lane().digits??2)=>n==null?t.unknown:fmt(n,{style:'currency',currency:lane().currency,currencyDisplay:l==='zh-cn'?'symbol':'code',minimumFractionDigits:lane().digits??2,maximumFractionDigits:d})
const range=()=>lane().minFOB?'FOB ≥ '+lane().currency+' '+num(lane().minFOB):key==='au'?'FOB > AUD '+num(1000):'CIF > SGD '+num(400)
const productName=v=>v.product??(key==='tr'?t.pCase:t.ice)
const quote=base+'/get-a-quote/'
const checked=x=>x?' checked':''
const toggle=(id,label,v)=>'<label class="toggle"><input type="checkbox" id="'+id+'"'+checked(v[id])+'>'+label+'</label>'
const input=(id,label=t[id],unit='',type='decimal')=>'<div class="field"><label for="'+id+'">'+label+'</label><div class="input"><input autocomplete="off" id="'+id+'" inputmode="'+type+'" maxlength="'+(type==='text'?70:24)+'" aria-describedby="err-'+id+'" dir="'+(type==='text'?'auto':'ltr')+'"><span dir="ltr">'+unit+'</span></div><small id="err-'+id+'"></small></div>'
const pair=(...items)=>'<div class="pair">'+items.join('')+'</div>'
const tip=text=>'<p class="tip">'+text+'</p>'
const rate=k=>'<bdi>'+num(lanes[k].price)+' CNY / '+lanes[k].unit+'</bdi>'
const min=k=>t.min+' <bdi>'+num(lanes[k].min)+' '+lanes[k].unit+'</bdi>'
// No prices, customer data or draft text in query strings. Transfer only in this tab.
function persist(){
 try{sessionStorage.setItem(storeKey,JSON.stringify({values,remembered,until:Date.now()+600000},(k,v)=>k==='postal'?undefined:v))}catch{}
}
try{
 const data=JSON.parse(sessionStorage.getItem(storeKey))
 if(data?.until>Date.now()){
  for(const k of Object.keys(lanes)){
   const v=data.values[k]
   if(v&&typeof v==='object'&&!Array.isArray(v))values[k]=v
  }
  if(['tr','th'].includes(data.remembered[0])&&taxKeys.includes(data.remembered[1])) remembered.splice(0,2,...data.remembered)
 }else sessionStorage.removeItem(storeKey)
}catch{}
function go(k){
 remembered[Number(!ddp())]=key
 key=k
 history.replaceState(null,'','#'+key)
 draw()
}
const ext=()=>Object.hasOwn(markets,key)
const rateNames={tariff:t.duty,ipi:'IPI',pis:'PIS',cofins:'COFINS',icms:'ICMS · SP',pph:'PPh 22',sst:'SST'}
const rateInput=id=>input(id,rateNames[id],'%')
const extraLabel=()=>t.extra+(lane().extra?' · '+lane().extra:'')
function rules(v){
 const a=lane(),extra=a.extra!==undefined?' + '+t.extra:''
 if(key==='ca')return 'MFN · '+t.duty+' '+pct(0)+'<br>GST = (FOB + '+t.duty+') × '+pct(5)
 if(key==='sa')return t.saFee+' = CIF × '+pct(0.15)+' ('+num(15)+'–'+num(500)+' SAR)<br>VAT = (CIF + '+t.duty+' + '+t.saFee+') × '+pct(15)
 if(key==='za'){
  const speaker=['single','multi'].includes(v.kind)
  return 'FOB ≈ '+t.customs+' · '+t.duty+' '+pct(0)+
   (speaker?'<br>'+t.excise+' = FOB × '+pct(115)+' × '+pct(9):'')+
   '<br>VAT = (FOB × '+pct(110)+(speaker?' + '+t.excise:'')+') × '+pct(15)
 }
 if(key==='br')return t.brScope+'<br>II = CIF × II%<br>IPI = (CIF + II) × IPI%<br>PIS + COFINS = CIF × (PIS% + COFINS%)<br>ICMS = (CIF + II + IPI + PIS + COFINS'+extra+') × ICMS% / (1 − ICMS%)'
 const base='(CIF + '+t.duty+extra+')'
 return a.tax+' = '+base+' × '+(key==='my'?'SST%':key==='id'?pct(12)+' × 11/12':pct(vatRate(key,v)))+
  (key==='id'?'<br>PPh 22 = '+base+' × PPh 22 (%) · '+t.idScope:'')+
  (a.agreement&&v.preference?'<br>'+a.agreement+' · '+t.preferTax:'')
}
function taxFields(v){
 const a=lane(),preset=tariffFor(key,v.kind)
 let s='<div class="tax-panel"><h2>'+t.importTax+'<small>2026 · '+a.currency+'</small></h2>'
 if(expired())return s+tip(t.expired)+'</div>'
 if(a.note)s+=tip(t[a.note])
 if(a.minFOB)s+=tip(t.limit+' · <bdi>'+range()+'</bdi>')
 if(key==='sa')s+=tip(t.saFee+' · CIF × '+pct(0.15)+' · <bdi>'+num(15)+'–'+num(500)+' SAR</bdi>')
 else if(a.extra===undefined)s+=tip(t.noExtra)
 if(key==='za'||key==='ca')return s+tip('<bdi dir="ltr">'+rules(v)+'</bdi>')+'</div>'
 s+=tip(t.verify)
 if(a.agreement)s+=toggle('preference',a.agreement+' · '+pct(preset)+' · '+t.preferTax,v)
 if(key==='br')s+=toggle('scope',t.brScope,v)
 if(!a.agreement||!v.preference){
  s+=key==='br'?pair(...['tariff','ipi','pis','cofins','icms'].map(rateInput)):rateInput('tariff')
 }
 if(a.extra!==undefined)s+=input('extra',extraLabel(),a.currency)
 if(key==='vn')s+=toggle('reduced',t.reduced,v)
 if(key==='my')s+=rateInput('sst')
 if(key==='id'){
  s+=tip(t.idScope)
  if(v.kind==='ice')s+=rateInput('pph')
 }
 if(!['br','my'].includes(key))s+=tip(a.tax+' · '+pct(vatRate(key,v))+(key==='id'?' ('+pct(12)+' × 11/12)'+(v.kind==='ice'?'':' · PPh 22 · '+pct(7.5)):''))
 return s+'</div>'
}
function draw(){
 const a=lane(),v=values[key],d=ddp(),cur=a.currency
 $('modes').innerHTML=[t.ddp,t.tax].map((s,i)=>'<button data-mode="'+i+'" aria-pressed="'+(i===Number(!d))+'">'+icon(i?'tax':'box')+s+'</button>').join('')
 $('title').textContent=d?t.route:t.market
 $('routes').innerHTML=d?['tr','th'].map(k=>'<button data-country="'+k+'" aria-pressed="'+(key===k)+'"><span aria-hidden="true" class="flag '+k+'"></span><span><b>'+route(k)+'</b><small>'+rate(k)+' '+min(k)+'</small></span></button>').join(''):
  '<select id="market" aria-labelledby="title">'+taxKeys.map(k=>'<option value="'+k+'"'+(k===key?' selected':'')+'>'+country(k)+' · '+lanes[k].currency+'</option>').join('')+'</select>'
 if(!d)$('market').onchange=e=>{go(e.target.value);$('market').focus({preventScroll:true})}
 let fields=''
 if(key==='tr'){
  fields=toggle('sensitive',t.sensitive,v)
  if(!v.sensitive)fields+=input('weight',t.weight,'kg')+tip(t.weightHelp)
 }else if(key==='th'){
  fields=toggle('byBox',t.byBox,v)
  fields+=v.byBox?pair(input('boxes',t.boxes,'','numeric'),...['length','width','height'].map(x=>input(x,t[x],'cm'))):input('volume',t.volume,'m³')
 }else{
  fields='<label for="kind">'+t.kind+'</label><select id="kind">'+[...Object.keys(products),'other'].map(id=>'<option value="'+id+'">'+t[id]+'</option>').join('')+'</select>'
  fields+=Object.hasOwn(products,v.kind)?tip(t.hs+' · <bdi>'+(localCodes(key,v.kind)||products[v.kind][1])+'</bdi>'):input('product',t.product,'','text')
  if(ext()&&Object.hasOwn(products,v.kind))fields+=taxFields(v)
  if(key==='au'&&v.kind==='ice')fields+=toggle('preference',t.prefer,v)
 }
 fields+='<div class="heading"><h2>'+t.order+'</h2><span id="tag"></span></div>'
 if(d)fields+=input('product',t.product,'','text')
 fields+=pair(input('qty',t.qty,'','numeric'),input('unit',d?t.price:'FOB · '+t.price,cur))
 if(!d)fields+=pair(input('freight',t.freight,cur),input('insurance',t.insurance,cur))+input('local',t.local,cur)+tip(t.assume)+(ext()?'':tip(t.limit+' · <bdi>'+range()+'</bdi>'))
 $('fields').innerHTML=fields
 $('fields').querySelectorAll('input:not([type=checkbox]),select').forEach(el=>{
  if(el.id==='product')el.value=d?productName(v):(v.product||'')
  else el.value=String(v[el.id]??'').replace('.',decimal)
 })
 $('sources').innerHTML='<p>'+new Date(2026,11,key==='th'?23:18).toLocaleDateString(l)+'</p>'+(d?'<p>'+t.ddpHelp+'</p><p>'+rate(key)+' · '+min(key)+'</p>':'<p>'+(ext()?'<bdi dir="ltr">'+rules(v)+'</bdi>':key==='au'?t.auRules:t.sgRules)+'</p>'+links[key].map(([name,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+' ↗</a>').join(''))
 const guide=$('current-guide')
 guide.href=guidePath(l,key)
 guide.textContent=guideLabels[l==='zh-cn'?'zh':l]+' · '+country(key)+(l==='ar'?' ←':' →')
 guide.hidden=false
 guide.onclick=persist
 document.querySelectorAll('[data-language]').forEach(el=>{el.hash=key;el.onclick=persist})
 update()
}
function update(){
 const a=lane(),v=values[key],d=ddp(),r=calculate(key,v)
 $('reset').textContent=v.sample||v.modified?t.clear:t.example
 $('tag').textContent=v.sample?t.example:v.modified?t.sampleEdit:''
 $('fields').querySelectorAll('.field input').forEach(el=>{
  const error=r.errors[el.id]
  $('err-'+el.id).textContent=error&&el.value?(t[error]||t.invalid):''
  el.setAttribute('aria-invalid',String(!!error&&!!el.value))
 })
 $('way').innerHTML=icon(d?(key==='th'?'sea':'air'):'tax')+'<span>'+country('cn')+'</span>'+(l==='ar'?'←':'→')+'<bdi>'+route(key)+'</bdi>'
 $('currency').textContent=a.currency
 $('label').textContent=(v.sample?t.example+' · ':v.modified?t.sampleEdit+' · ':'')+(d?t.subtotal:t.total)
 const pending=ext()&&r.total==null&&r.cif!=null&&!r.issue
 $('sum').textContent=r.total!=null?money(r.total):r.issue==='expired'?t.expired:pending||r.issue==='brScope'?t.pending:r.issue?t.manual:t.unknown
 $('each').textContent=r.total==null?'':t.each+' · '+money(r.each,4)
 const line=(s,n)=>'<div class="row"><span>'+s+'</span><b><bdi>'+money(n)+'</bdi></b></div>'
 let details=line(t.goods,r.goods)
 if(d&&r.bill!=null){
   details+=line(t.ddp,r.shipping)+'<div class="math"><bdi>'+num(r.base)+' '+a.unit+'</bdi> · '+min(key)+'<br><bdi>'+num(r.bill)+' '+a.unit+' × '+money(a.price)+' = '+money(r.shipping)+'</bdi></div>'
 }
 if(ext()){
  details+=line(t.freight,valid('freight'))+line(t.insurance,valid('insurance'))
  if(r.cif!=null)details+=line('CIF',r.cif)
  if(key==='ca')details+=line(t.customs+' · FOB',r.customs)
  details+=line(t.duty+(key==='br'?' · II':'')+(r.rate!=null?' · '+pct(r.rate):''),r.duty)
  if(key==='sa')details+=line(t.saFee,r.fee)
  if(a.extra!==undefined)details+=line(extraLabel(),r.extra)
  for(const x of r.items||[]){
   details+=line((x.name==='Ad valorem'?t.excise:x.name)+' · '+pct(x.rate),x.amount)
   details+='<div class="math"><bdi dir="ltr">'+money(x.base)+' × '+pct(x.rate)+'</bdi></div>'
  }
  details+='<div class="tax-line">'+line(t.importTax,r.importCash)+'</div>'+line(t.local,valid('local'))
 }else if(!d){
  details+=line(t.freight,valid('freight'))+line(t.insurance,valid('insurance'))+line(t.duty+(r.duty!=null?' · '+pct(r.rate):''),r.duty)+line('GST · '+pct(a.gst),r.gst)+line(t.local,valid('local'))
  if(r.taxBase!=null)details+='<div class="math">'+t.taxBase+' · <bdi>'+money(r.taxBase)+' × '+pct(a.gst)+' = '+money(r.gst)+'</bdi></div>'
 }
 function valid(id){return r.errors[id]?null:Number(v[id])}
 $('lines').innerHTML=details
 $('ask').textContent=(key==='th'?t.reviewRequest:t.ask)+(l==='ar'?' ←':' →')
 $('notice').textContent=(r.issue==='limit'?t.limit+' · '+range():t[r.issue])||(pending&&Object.keys(r.errors).some(id=>productFields.includes(id))?t.verify:Object.keys(r.errors).length?t.invalid:d?t.notice:t.review)
 $('jump').firstElementChild.dataset.label=$('label').textContent
 $('jump').firstElementChild.textContent=$('sum').textContent
}
for(const id of ['routes','modes'])$(id).onclick=e=>{
 const b=e.target.closest('button')
 if(b){go(b.dataset.country||remembered[+b.dataset.mode]);$(id).querySelector('[aria-pressed=true]').focus({preventScroll:true})}
}
$('fields').oninput=e=>{
 const el=e.target,v=values[key]
 v[el.id]=el.type==='checkbox'?el.checked:el.id==='kind'||el.id==='product'?el.value:normal(el.value)
 if(v.sample)v.modified=true
 v.sample=false
 if(el.id==='kind')for(const id of productFields)delete v[id]
 if(el.type==='checkbox'||el.id==='kind'){draw();$(el.id).focus({preventScroll:true})}
 else update()
}
$('reset').onclick=()=>{
 values[key]=values[key].sample||values[key].modified?{kind:'other',product:'',sample:false}:{...examples[key],sample:true}
 draw()
 persist()
}
$('jump').onclick=()=>{$('result').scrollIntoView({block:'start'});$('result').focus({preventScroll:true})}
$('ask').onclick=()=>{
 const v=values[key],r=calculate(key,v),a=lane()
 const lines=[(v.sample?t.example+' · ':v.modified?t.sampleEdit+' · ':'')+t.draft+' · '+country('cn')+(l==='ar'?' ← ':' → ')+route(key)+(ddp()?' DDP':'')]
 lines.push(t.product+' · '+(ddp()?productName(v):Object.hasOwn(products,v.kind)?t[v.kind]:v.product||t.unknown))
 if(r.q)lines.push(t.qty+' · '+num(r.q))
 if(v.sensitive)lines.push(t.sensitiveHelp)
 if(r.base)lines.push((key==='th'?t.volume:t.weight)+' · '+measurement(r.base,a.unit)+' / '+t.min+' '+measurement(a.min,a.unit)+' / '+t.ddp+' · '+money(r.shipping))
 if(key==='th'&&r.bill!=null)lines.push(t.billed+' · '+measurement(r.bill,a.unit)+' × '+money(a.price))
 if(v.byBox&&r.base){
   const sizes=[v.boxes,v.length,v.width,v.height].map(x=>num(+x)).join(' × ')+' cm'
   lines.push(t.boxes+' · '+(l==='ar'?'\u2066'+sizes+'\u2069':sizes))
 }
 if(key==='th')lines.push(t.bangkokNote)
 if(r.code)lines.push(t.hs+' · '+(localCodes(key,v.kind)||r.code))
 if(ext())lines.push(t.importTax+' · '+a.currency+(a.agreement&&v.preference?' · '+a.agreement:'')+(r.total==null?' · '+t.pending:''))
 lines.push(t.check)
 $('message').value=lines.join('\n')
 $('postal').value=v.postal||''
 $('status').textContent=''
 $('th-contact').hidden=key!=='th'
 $('wa-hint').textContent=v.sample||v.modified?t.waHint:t.bangkokNote
 $('draft').showModal()
}
$('postal').oninput=()=>{values[key].postal=$('postal').value}
$('close').onclick=()=>$('draft').close()
const msg=()=>[$('message').value.trim(),$('postal').value.trim()?t.postal+' · '+$('postal').value.trim():''].filter(Boolean).join('\n')
// Build the external URL only after the buyer has reviewed the editable draft.
$('whatsapp').onclick=()=>{
 if(key!=='th')return
 if(!$('message').value.trim()) { $('message').focus();return }
 window.open('https://wa.me/85261077362?text='+encodeURIComponent(msg()),'_blank','noopener,noreferrer')
}
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(msg());$('status').textContent=t.copied}
 catch{$('message').select();$('status').textContent=t.storageError}
}
$('transfer').onclick=()=>{
 const context={entryPage:location.pathname,leadGoal:'Freight Export',source:key==='tr'?'air_freight':'international_country',destinationText:[country(key),$('postal').value.trim()].filter(Boolean).join(' '),
 ...(['ja','ko'].includes(l)?{productScope:msg()}:{notes:msg()}),
 ...(ddp()?{freightRoute:'1',deliveryAssessment:'1',freightPreference:key==='tr'?'Air':'Sea',deliveryTerms:'DDP',deliveryScope:'door'}:{})}
 if(!saveQuoteContext(quote,context)){$('status').textContent=t.storageError;return}
 persist()
 location.assign(quote)
}
document.querySelectorAll('a[href="'+quote+'"]').forEach(el=>el.onclick=()=>clearQuoteContext(quote))
window.addEventListener('hashchange',()=>{const next=location.hash.slice(1);if(Object.hasOwn(lanes,next))go(next)})
draw()

$('guides').addEventListener('click',event=>{
 if(event.target.closest('a'))persist()
})
const header=document.querySelector('header')
function dismissMenus(event){
 for(const el of header.querySelectorAll('details[open]')){
  if(!el.contains(event.target))el.open=false
 }
}
document.addEventListener('click',dismissMenus)
document.addEventListener('focusin',dismissMenus)
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape')return
 const menu=header.querySelector('details[open] details[open]')||header.querySelector('details[open]')
 if(menu){
  menu.open=false
  menu.querySelector('summary').focus()
 }
})
