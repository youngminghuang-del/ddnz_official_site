import {calculate,examples} from '../src/features/landed-cost/calc.mjs'
import assert from 'node:assert/strict'
let n=0
function check(k,v,expect){
 const r=calculate(k,{...examples[k],...v})
 for(const [a,x] of Object.entries(expect)){assert.equal(r[a],x,k+' '+a+': '+JSON.stringify(r));n++}
}
for(const [weight,shipping] of [[.1,2900],[9.99,2900],[10,2900],[10.1,2929],[20,5800]])check('tr',{weight},{shipping,total:6000+shipping})
for(const [volume,shipping] of [[.9,890],[1,890],[1.01,898.9],[2,1780]])check('th',{volume},{shipping,total:18000+shipping})
check('th',{byBox:true},{base:2,shipping:1780})
check('th',{byBox:true,boxes:2},{base:.4,shipping:890})
check('tr',{sensitive:true},{total:undefined,shipping:undefined,bill:undefined})
for(const weight of [0,-1,'','NaN','1e2','5kg'])check('tr',{weight},{total:undefined,shipping:undefined})
check('tr',{qty:1.5},{total:undefined})
check('au',{},{rate:5,duty:200,gst:480,total:5480})
check('au',{preference:true},{rate:0,duty:0,gst:460,total:5260})
check('au',{kind:'multi'},{rate:0,duty:0,gst:460,total:5260})
check('sg',{},{rate:0,duty:0,gst:585,total:7235})
check('sg',{kind:'other'},{total:undefined,gst:undefined})
check('au',{unit:100},{total:undefined})
check('sg',{unit:4,freight:0,insurance:0},{total:undefined})
check('sg',{local:''},{total:undefined,gst:585})
import {normal} from '../src/features/landed-cost/numbers.mjs'
for(const s of ['١٢٫٥','１２.５','12,5','۱۲٫۵','๑๒.๕'])check('tr',{weight:normal(s)},{shipping:3625})
check('th',{volume:normal('1,20')},{shipping:1068})
check('th',{volume:normal('1,234.5')},{shipping:undefined})
check('tr',{qty:normal('1,000')},{total:undefined})
check('th',{byBox:true,boxes:normal('1.000')},{shipping:undefined})
console.log(n+' checks passed')
