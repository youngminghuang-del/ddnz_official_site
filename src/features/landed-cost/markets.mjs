// 2026 commercial-import scenarios only. See sources in assets.mjs.
// An absent tariff is never the same as a confirmed zero tariff.
export const markets={
 'tr-tax':{currency:'TRY',tax:'KDV',vat:20,extra:'İGV / ÖTV / TRT',unit:14000},
 eg:{currency:'EGP',tax:'VAT',vat:14,extra:'',unit:18000},
 za:{currency:'ZAR',tax:'VAT',vat:15,unit:6000},
 br:{currency:'BRL',tax:'ICMS',extra:'IOF / AFRMM',unit:1800},
 vn:{currency:'VND',tax:'VAT',vat:10,agreement:'ACFTA',rates:[0,5,5],unit:9000000},
 'th-tax':{currency:'THB',tax:'VAT',vat:7,agreement:'RCEP',rates:[0,0,15],unit:12000},
 id:{currency:'IDR',tax:'PPN',vat:11,agreement:'ACFTA',rates:[0,0,0],unit:6000000},
 my:{currency:'MYR',tax:'SST',extra:'',unit:1500}
}
export const productFields=['preference','reduced','tariff','extra','ipi','pis','cofins','icms','pph','sst','scope']
export const marketSamples=Object.fromEntries(Object.entries(markets).map(([k,{unit}])=>[k,{
 kind:'ice',qty:'10',unit:String(unit),freight:String(unit),insurance:String(unit/20),local:String(unit/5)
}]))
export function tariffFor(k,kind){
 const n=['ice','single','multi'].indexOf(kind)
 if(n<0)return
 if(k==='za')return 0
 return markets[k]?.rates?.[n]
}
export const localCodes=(k,kind)=>{
 if(k==='za')return kind==='ice'?'8418.69.90':kind==='single'?'8518.21':'8518.22'
 if(markets[k]?.agreement)return kind==='ice'?'8418.69.50 / 90':kind==='single'?'8518.21.10 / 90':'8518.22.10 / 90'
}
export const vatRate=(k,v)=>k==='vn'&&v.reduced===true?8:markets[k].vat
export const round=n=>Math.round((n+Math.abs(n)*Number.EPSILON)*100)/100
export const expired=()=>new Date().getUTCFullYear()>2026
export function estimate(r,v,num,f,i,local){
 const {key:k,goods}=r,a=markets[k],za=k==='za'
 const percent=(name,max=100)=>num(name,false,true,max,4)
 const known=tariffFor(k,v.kind)
 r.rate=za||a.agreement&&v.preference===true?known:percent('tariff',300)
 const extra=a.extra!==undefined?num('extra',false,true,1e12,2):0
 if(a.extra!==undefined)r.extra=extra
 const vat=k==='my'?percent('sst'):vatRate(k,v)
 const pph=k==='id'?(v.kind==='ice'?percent('pph'):7.5):null
 const br=k==='br'
 const ipi=br?percent('ipi'):null,pis=br?percent('pis'):null,cofins=br?percent('cofins'):null,icms=br?percent('icms',99):null
 if(goods!=null&&f!=null&&i!=null)r.cif=round(goods+f+i)
 r.items=[]
 if(expired()){r.issue='expired';return}
 if(br&&v.scope!==true)r.issue='brScope'
 if(r.cif==null||r.rate==null||r.issue)return
 r.customs=za?goods:r.cif
 r.duty=round(r.customs*r.rate/100)
 if(extra==null)return
 const item=(name,base,rate)=>{
  const amount=round(base*rate/100)
  r.items.push({name,base,rate,amount})
  return amount
 }
 const landed=round(r.cif+r.duty+extra)
 let cash
 if(br){
  // Standard ad valorem regime, São Paulo, transition-year waiver confirmed.
  if([ipi,pis,cofins,icms].includes(null))return
  const federal=item('IPI',round(r.cif+r.duty),ipi)+item('PIS',r.cif,pis)+item('COFINS',r.cif,cofins)
  const net=round(landed+federal)
  r.taxBase=net/(1-icms/100)
  cash=net+item('ICMS',r.taxBase,icms)
 }else{
  if(vat==null)return
  const excise=za&&v.kind!=='ice'?item('Ad valorem',Math.round(goods*115/100+r.duty),9):0
  r.taxBase=za?round(goods*1.1+r.duty+excise):landed
  cash=landed+excise+item(a.tax,r.taxBase,vat)
  if(k==='id'){
   if(pph==null)return
   cash+=item('PPh 22',r.taxBase,pph)
  }
 }
 r.importCash=round(cash-r.cif)
 if(local!=null&&Number.isSafeInteger(Math.round((cash+local)*100)))r.total=round(cash+local)
 else if(local!=null)r.issue='invalid'
}
