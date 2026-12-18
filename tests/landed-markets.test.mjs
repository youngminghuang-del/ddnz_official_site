import assert from 'node:assert/strict'
import {test} from 'node:test'
import {calculate,examples} from '../src/features/landed-cost/calc.mjs'
import {markets} from '../src/features/landed-cost/markets.mjs'
import {links} from '../src/features/landed-cost/assets.mjs'

// Synthetic rates solely for arithmetic checks, never used as browser defaults.
const order={kind:'single',qty:'10',unit:'100',freight:'80',insurance:'20',local:'10'}
const input={...order,tariff:10,extra:20,preference:true,reduced:true,scope:true,icms:18,ipi:5,pis:2,cofins:9,sst:10}
const totals={'tr-tax':1486,eg:1412.2,za:1394.03,br:1731.34,vn:1257.4,'th-tax':1187,id:1313.5,my:1363,ca:1160,om:1301.5,ae:1301.5,sa:1418.75,ph:61755.6}
const check=(name,fn)=>test(name,t=>{
 t.mock.timers.enable({apis:['Date'],now:Date.UTC(2026,11,18)})
 fn(t)
})
for(const key of Object.keys(markets)){
 check(key+' has separate charges and no DDP',()=>{
  const testOrder=key==='ph'?{...input,unit:5000}:input
  const fixed=key==='ca'||key==='za'
  const r=calculate(key,testOrder)
  assert.equal(r.total,totals[key])
  assert.equal(r.cif,key==='ph'?50100:1100)
  assert.equal(r.importCash,Math.round((totals[key]-r.cif-10)*100)/100)
  assert.equal(r.shipping,undefined)
  assert.ok(links[key].every(([,url])=>new URL(url).protocol==='https:'))
  assert.equal(calculate(key,{...input,kind:'other'}).total,undefined)
  for(const value of ['','-1','NaN','1,000','2e3','5%','Infinity']){
   assert.equal(calculate(key,{...input,unit:value}).total,undefined)
   if(!fixed)assert.equal(calculate(key,{...testOrder,tariff:value,preference:false}).total,undefined)
  }
  for(const kind of ['ice','single','multi']){
   const r=calculate(key,{...examples[key],kind})
   if(!fixed)assert.equal(r.total,undefined)
   assert.equal(r.cif>0,true)
  }
 })
}
check('conditional origin and product classification',()=>{
 for(const [k,rates] of [['vn',[0,5,5]],['id',[0,0,0]],['th-tax',[0,0,15]]]){
  for(const [j,kind] of ['ice','single','multi'].entries()){
   assert.equal(calculate(k,{...input,kind}).rate,rates[j])
   assert.equal(calculate(k,{...input,kind,preference:false}).rate,10)
   assert.equal(calculate(k,{...order,kind,preference:'false'}).total,undefined)
  }
 }
 assert.equal(calculate('vn',{...input,reduced:false}).total,1280.5)
 assert.equal(calculate('vn',{...input,unit:'25000000',freight:'20000000',insurance:'0',local:'0',kind:'ice'}).total,291600000)
 assert.equal(calculate('th-tax',{...input,kind:'multi'}).total,1363.55)
 assert.equal(calculate('id',{...input,kind:'ice'}).total,undefined)
 assert.equal(calculate('id',{...input,kind:'ice',pph:2.5}).total,1258.5)
 assert.deepEqual(calculate('id',input).items.map(i=>i.amount),[121,82.5])
})
check('Brazil gross-up and transition guard',()=>{
 const r=calculate('br',input)
 assert.deepEqual(r.items.map(i=>i.amount),[60.5,22,99,309.84])
 assert.equal(calculate('br',{...input,scope:false}).total,undefined)
 for(const id of ['icms','ipi','cofins','pis','tariff','extra'])assert.equal(calculate('br',{...input,[id]:''}).total,undefined)
 assert.equal(calculate('br',{...input,icms:100}).total,undefined)
})
check('ZA excise & VAT use different uplifts, not CIF',()=>{
 assert.deepEqual(calculate('za',order).items.map(i=>i.base),[1150,1203.5])
 assert.equal(calculate('za',{...order,kind:'ice'}).total,1275)
 assert.equal(calculate('za',{...order,freight:980}).importCash,284.03)
})
check('blank fees are distinct from confirmed zero',()=>{
 for(const k of ['tr-tax','eg','my','br']){
  assert.equal(calculate(k,{...input,extra:''}).total,undefined)
  assert.ok(calculate(k,{...input,extra:0,tariff:0}).total>0)
 }
 assert.equal(calculate('my',{...input,sst:''}).total,undefined)
})
check('new rule snapshot expires, both freight lanes remain available',t=>{
 t.mock.timers.setTime(Date.UTC(2027,0,1))
 for(const k of Object.keys(markets))assert.equal(calculate(k,input).issue,'expired')
 assert.equal(calculate('tr',{...examples.tr,weight:2}).shipping,2900)
 assert.equal(calculate('th',{...examples.th,volume:.3}).shipping,890)
})
check('OMR retains baisa, other cash fees accept only minor units',()=>{
 const om={...examples.om,tariff:5,extra:'0.001'}
 const r=calculate('om',om)
 assert.deepEqual([r.duty,r.taxBase,r.items[0].amount,r.total],[74.588,1566.339,78.317,1671.656])
 for(const name of ['freight','insurance','local','extra']){
  assert.equal(calculate('om',{...om,[name]:'0.0001'}).total,undefined)
  assert.equal(calculate('ae',{...input,[name]:'0.001'}).total,undefined)
 }
 for(const k of ['om','ae','ph']){
  assert.equal(calculate(k,{...examples[k],tariff:0}).total,undefined)
  assert.ok(calculate(k,{...examples[k],tariff:0,extra:0}).total>0)
 }
})
check('Saudi fee applies once per declaration before VAT',()=>{
 for(const [value,fee] of [[9000,15],[20000,30],[500000,500]]){
  const r=calculate('sa',{...order,tariff:0,unit:value/10,freight:0,insurance:0})
  assert.equal(r.fee,fee)
  assert.equal(r.taxBase,value+fee)
  assert.equal(r.total,(value+fee)*115/100+10)
 }
})
check('CA federal GST excludes separate international transport, PH formal entry threshold uses FOB',()=>{
 for(const kind of ['ice','single','multi']){
  const r=calculate('ca',{...order,kind,freight:900})
  assert.equal(r.rate,0)
  assert.equal(r.taxBase,1000)
  assert.equal(r.importCash,50)
 }
 assert.equal(calculate('ph',{...input,unit:4999.999}).issue,'limit')
 assert.equal(calculate('ph',{...input,unit:5000}).total,61755.6)
})
