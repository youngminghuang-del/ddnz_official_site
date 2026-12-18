import assert from 'node:assert/strict'
import {test} from 'node:test'
import {calculate,examples} from '../src/features/landed-cost/calc.mjs'
import {markets} from '../src/features/landed-cost/markets.mjs'
import {links} from '../src/features/landed-cost/assets.mjs'

// Synthetic rates solely for arithmetic checks, never used as browser defaults.
const order={kind:'single',qty:'10',unit:'100',freight:'80',insurance:'20',local:'10'}
const input={...order,tariff:10,extra:20,preference:true,reduced:true,scope:true,icms:18,ipi:5,pis:2,cofins:9,sst:10}
const totals={'tr-tax':1486,eg:1412.2,za:1394.03,br:1731.34,vn:1257.4,'th-tax':1187,id:1313.5,my:1363}
const check=(name,fn)=>test(name,t=>{
 t.mock.timers.enable({apis:['Date'],now:Date.UTC(2026,11,18)})
 fn(t)
})
for(const key of Object.keys(markets)){
 check(key+' has separate charges and no DDP',()=>{
  const r=calculate(key,input)
  assert.equal(r.total,totals[key])
  assert.equal(r.cif,1100)
  assert.equal(r.importCash,Math.round((totals[key]-1110)*100)/100)
  assert.equal(r.shipping,undefined)
  assert.ok(links[key].every(([,url])=>new URL(url).protocol==='https:'))
  assert.equal(calculate(key,{...input,kind:'other'}).total,undefined)
  for(const value of ['','-1','NaN','1,000','2e3','5%','Infinity']){
   assert.equal(calculate(key,{...input,unit:value}).total,undefined)
   if(key!=='za')assert.equal(calculate(key,{...input,tariff:value,preference:false}).total,undefined)
  }
  for(const kind of ['ice','single','multi']){
   const r=calculate(key,{...examples[key],kind})
   if(key!=='za')assert.equal(r.total,undefined)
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
