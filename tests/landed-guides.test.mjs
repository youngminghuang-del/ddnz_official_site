import test from 'node:test'
import assert from 'node:assert/strict'
import {languages,labels,toolPath,prefix} from '../src/features/landed-cost/links.mjs'
import {lanes} from '../src/features/landed-cost/calc.mjs'
import {destinations,guidePath,marketFor,marketPath,guideLabels,ddpLabels} from '../src/features/landed-cost/guideLinks.mjs'

test('every import market has a unique freight guide in its own locale',()=>{
 const imports=Object.keys(lanes).filter(k=>!lanes[k].price)
 assert.deepEqual(Object.keys(destinations).sort(),imports.sort())
 assert.equal(new Set(Object.values(destinations)).size,imports.length)
 for(const l of [...Object.keys(languages),'zh']){
  const lang=l==='zh-cn'?'zh':l
  assert.ok(guideLabels[lang]&&labels[lang]&&ddpLabels[lang].length===2)
  for(const k of imports){
   const country=destinations[k]
   assert.equal(marketFor(country),k)
   assert.equal(marketPath(l,country),toolPath(l)+'#'+k)
   assert.equal(guidePath(l,k),prefix(l)+'/shipping-from-china-to-'+country+'/')
  }
  for(const k of ['tr','th'])assert.equal(guidePath(l,k),guidePath(l,k+'-tax'))
  assert.equal(marketPath(l,'middle-east'),undefined)
  assert.equal(guidePath(l,'__proto__'),undefined)
 }
})
