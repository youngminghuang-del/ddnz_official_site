import {bangkokSeaDDP} from './thailandTariff.mjs'
import {markets,marketSamples,estimate,round} from './markets.mjs'
export {round}
export const lanes = {
 ...markets,
 tr:{price:290,min:10, unit:'kg', currency:'CNY'},
 th:bangkokSeaDDP,
 au:{currency:'AUD', gst:10},
 sg:{currency:'SGD', gst:9}
}
export const products = {
 ice:['ice','841869',5],
 single:['single','851821',0],
 multi:['multi','851822',0]
}
export const examples={
 ...marketSamples,
 tr:{qty:'1000',unit:'6',weight:'20'},
 th:{qty:'10',unit:'1800',volume:'2',boxes:'10',length:'80',width:'50',height:'50'},
 au:{kind:'ice',qty:'10',unit:'400',freight:'550',insurance:'50',local:'200'},
 sg:{kind:'single',qty:'100',unit:'60',freight:'480',insurance:'20',local:'150'}
}
export function calculate(key,v){
 const lane=lanes[key], errors={}
 function num(name,integer=false,zero=false,max=1000000,precision=4){
  const s=String(v[name]??'').trim(),n=Number(s)
  if(!s||!/^\d*\.?\d+$/.test(s)||n>max||n<0||(!zero&&n===0)|| (integer&&!/^\d+$/.test(s))||(s.split('.')[1]?.length||0)>precision){
   errors[name]=integer?'quantityNote':'invalid'
   return null
  }
  return n
 }
 const extended=Object.hasOwn(markets,key),cap=extended?1e12:1e7
 const q=num('qty',true),price=num('unit',false,false,cap)
 let goods=q&&price?round(q*price,lane.digits):null
 if(extended&&goods!=null&&(goods>1e12||!goods)){errors.unit='invalid';goods=null}
 const r={errors,goods,q,key}
 if(lane.price){
   if(key==='tr'&&v.sensitive){
     r.issue='sensitiveHelp'
     return r
   }
   let base
   if(key==='th'&&v.byBox){
    const n=num('boxes',true),dims=['length','width','height'].map(x=>num(x,false,false,3000,2))
    base=n&&dims.every(Boolean)?Number((n*dims.reduce((a,b)=>a*b)/1e6).toFixed(12)):null
   }else base=num(key==='tr'?'weight':'volume',false,false,1000000,6)
   if(base && (base>1000000))r.issue='invalid'
   if(base&&!r.issue){
     r.base=base
     r.bill=Math.max(lane.min,base)
     r.shipping=round(r.bill*lane.price)
   }
   if(goods!=null&&r.shipping!=null)r.total=round(goods+r.shipping)
 }else{
   const au=key==='au',p=Object.hasOwn(products,v.kind)?products[v.kind]:null
   const f=num('freight',false,true,cap,lane.digits??2),i=num('insurance',false,true,cap,lane.digits??2)
   const local=num('local',false,true,cap,lane.digits??2)
   if(!p)r.issue='manual'
   else if(extended){
     r.code=p[1]
     estimate(r,v,num,f,i,local)
   }else{
     r.code=p[1]
     r.rate=au&&!v.preference?p[2]:0
     if(au&&goods!=null&&goods<=1000)r.issue='limit'
     if(!au&&goods!=null&&f!=null&&i!=null&&round(goods+f+i)<=400)r.issue='limit'
   }
   if(!extended&&!r.issue&&goods!=null&&f!=null&&i!=null){
     r.customs=au?goods:round(goods+f+i)
     r.duty=round(r.customs*r.rate/100)
     r.taxBase=round(goods+f+i+r.duty)
     r.gst=round(r.taxBase*lane.gst/100)
     if(local!=null)r.total=round(r.taxBase+r.gst+local)
   }
 }
 if(r.total!=null)r.each=r.total/q
 return r
}
