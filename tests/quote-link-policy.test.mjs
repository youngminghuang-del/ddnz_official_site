import test from 'node:test';
import assert from 'node:assert/strict';
import { transformSync } from '@babel/core';
import plugin from '../scripts/quote-link-babel-plugin.mjs';
import { quoteLinkProps,normalizeQuoteHtml,sanitizeQuoteContext,saveQuoteContext,readQuoteContext,quoteParamsForLocation,clearQuoteContext,navigateQuoteContext } from '../src/lib/quoteLinkPolicy.mjs';
const store=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
test('freight origins survive local handoff without entering the quote URL',()=>{
 for(const origin of ['深圳·盐田','上海','宁波','南沙']){
  const link=quoteLinkProps('/zh-cn/get-a-quote/?'+new URLSearchParams({leadGoal:'Freight Export',originText:origin,destinationText:'巴西 · Paranaguá'}));
  assert.equal(link.href,'/zh-cn/get-a-quote/');
  saveQuoteContext(link.href,JSON.parse(link['data-quote-context']));
  assert.equal(quoteParamsForLocation('',link.href).get('originText'),origin);
 }
 clearQuoteContext('/zh-cn/get-a-quote/');
});
globalThis.window={location:{origin:'https://www.ddnzglobal.com'},sessionStorage:store(),localStorage:store()};
test('nine languages emit plain links and retain multilingual briefs outside href',()=>{
 for(const locale of ['', 'zh-cn/','ar/','fr/','ru/','es/','pt/','tr/','th/']){
  const p=quoteLinkProps(`/${locale}get-a-quote/?overviewBrief=${encodeURIComponent('需求 طلب русский & quote "')}&leadGoal=Product+Sourcing&source=products_index`);
  assert.equal(p.href,`/${locale}get-a-quote/`);assert.match(JSON.parse(p['data-quote-context']).overviewBrief,/需求 طلب русский/);
 }
});
test('Thai FCL rate fields reach the quote form without entering the URL', () => {
 const details = {scenario:'fcl-reference', origin:'YANTIAN', port:'LAEM CHABANG SSP', container:'40HQ', reference:'FCL26Q4-0123'};
 const link = quoteLinkProps('/th/get-a-quote/?' + new URLSearchParams(details));
 assert.equal(link.href, '/th/get-a-quote/');
 saveQuoteContext(link.href, JSON.parse(link['data-quote-context']));
 const context = quoteParamsForLocation('', link.href);
 for (const [name, value] of Object.entries(details)) assert.equal(context.get(name), value);
 clearQuoteContext(link.href);

 const invalid = sanitizeQuoteContext({origin:'<img>', port:'unknown port', container:'8ft', reference:'other'});
 for (const field of ['origin','port','container','reference']) assert.equal(invalid[field], undefined);
});
test('external links, hashes, downloads and non-quote parameters are unchanged',()=>{
 for(const s of ['https://other.test/get-a-quote/?notes=x','#form','mailto:sales@example.com','/manual.pdf?download=1','/sourcing/mobile/?model=CK-129'])assert.deepEqual(quoteLinkProps(s),{href:s});
});
test('unknown enum identifiers are rejected; free destination text stays in local brief',()=>{
 const d=sanitizeQuoteContext({dest:'my project city',model:'invented',phoneLocale:'xx',cargo:'General cargo',overviewBrief:'exact scope',industry:'Exact product',subcategory:'free product description'});
 assert.equal(d.dest,undefined);assert.equal(d.destinationText,'my project city');assert.equal(d.model,undefined);assert.equal(d.phoneLocale,undefined);assert.equal(d.cargo,'General cargo');assert.equal(d.overviewBrief,'exact scope');assert.equal(d.productScope,'free product description');
});
test('HTML processing is escaped and idempotent without modifying title, body text or script strings',()=>{
 const input='<title>Unchanged | DDNZ Global</title><main><h1>Unchanged</h1><a class="cta" href="/fr/get-a-quote/?source=article&amp;notes=%22%3E%3Cscript%3E">Quote</a></main><script>const example=\'<a href="/get-a-quote/?notes=x">\';</script>';
 const out=normalizeQuoteHtml(input);assert.match(out,/href="\/fr\/get-a-quote\/"/);assert.match(out,/data-quote-context=".*&quot;/);assert.ok(out.includes('<title>Unchanged | DDNZ Global</title>'));assert.ok(out.includes(input.slice(input.indexOf('<script>'))));assert.equal(normalizeQuoteHtml(out),out);
});
test('handoffs survive same-tab and new-tab storage contexts; old query URLs preserve behavior',()=>{
 saveQuoteContext('/ar/get-a-quote/',{source:'products_index',overviewBrief:'Arabic request',leadGoal:'Product Sourcing'});
 assert.equal(quoteParamsForLocation('', '/ar/get-a-quote/').get('overviewBrief'),'Arabic request');
 window.sessionStorage=store();assert.equal(readQuoteContext('/ar/get-a-quote/').overviewBrief,'Arabic request');
 assert.equal(quoteParamsForLocation('?overviewBrief=legacy&dest=Free+Legacy+Place','/ar/get-a-quote/').get('dest'),'Free Legacy Place');
 assert.equal(readQuoteContext('/fr/get-a-quote/'),null);clearQuoteContext('/ar/get-a-quote/');assert.equal(readQuoteContext('/ar/get-a-quote/'),null);
});
test('expired and malformed storage never blocks the form',()=>{
 saveQuoteContext('/get-a-quote/',{notes:'expired'},1000);assert.equal(readQuoteContext('/get-a-quote/',601001),null);
 window.localStorage.setItem('ddnz_quote_context_v2:/get-a-quote/','invalid');assert.doesNotThrow(()=>readQuoteContext('/get-a-quote/'));
});
test('compiler applies policy to anchors and router links before React creates DOM',()=>{
 const output=transformSync('const c=<><a href={href}>A</a><Link to={target}>B</Link><motion.a href="/get-a-quote/?notes=x">C</motion.a></>',{plugins:[plugin],parserOpts:{plugins:['jsx']},configFile:false,babelrc:false}).code;
 assert.match(output,/import.*quoteLinkProps/);assert.equal((output.match(/\.\.\._quoteLinkProps/g)||[]).length,3);
});
test('React Router path objects retain hashes while removing quote queries',()=>{
 const result=quoteLinkProps({pathname:'/fr/get-a-quote/',search:'?leadGoal=Product+Sourcing&overviewBrief=Scope',hash:'#brief'},'to');
 assert.deepEqual(result.to,{pathname:'/fr/get-a-quote/',search:'',hash:'#brief'});
 assert.equal(JSON.parse(result['data-quote-context']).leadGoal,'Product Sourcing');
});
test('canonical site links and legacy aliases retain query and fragment', () => {
 const source = '/ru/shipping-from-china-to-peru?mode=lcl&origin=shanghai#routes';
 const target = '/ru/shipping-from-china-to-peru/?mode=lcl&origin=shanghai#routes';
 assert.deepEqual(quoteLinkProps(source), { href: target });
 assert.equal(normalizeQuoteHtml(`<a href="${source.replace('&', '&amp;')}">Peru</a>`), `<a href="${target.replace('&', '&amp;')}">Peru</a>`);
 assert.deepEqual(quoteLinkProps({ pathname: '/es', search: '?ref=nav', hash: '#contact' }, 'to'), {
  to: { pathname: '/es/', search: '?ref=nav', hash: '#contact' },
 });
 assert.deepEqual(quoteLinkProps('/es/blog?ref=archive#posts'), { href: '/es/insights/?ref=archive#posts' });
 for (const href of ['../es', '/shipping-from-china-to-unknown', 'https://example.com/es']) {
  assert.deepEqual(quoteLinkProps(href), { href });
 }
});
test('same-tab handoff works when both browser storage APIs are blocked',()=>{
 const previous=window;
 const blocked={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')},removeItem(){throw Error('blocked')}};
 try {
  globalThis.window={location:previous.location,sessionStorage:blocked,localStorage:blocked};
  saveQuoteContext('/get-a-quote/',{leadGoal:'Product Sourcing',overviewBrief:'Memory fallback'});
  assert.equal(quoteParamsForLocation('','/get-a-quote/').get('overviewBrief'),'Memory fallback');
  clearQuoteContext('/get-a-quote/');assert.equal(readQuoteContext('/get-a-quote/'),null);
 } finally {globalThis.window=previous;}
});

test('programmatic product enquiries retain category, model and entry path without URL parameters', () => {
 const previous = window.location;
 window.location = { ...previous, pathname: '/sourcing/portable-power-stations-from-china/' };
 try {
  const details = {
   industry: 'Portable Power Stations', source: 'portable_power_bulk_guide',
   model: 'PP-H02', overviewBrief: '1200 W · 64 units', destinationText: 'Mexico',
  };
  const target = navigateQuoteContext('/get-a-quote/?' + new URLSearchParams(details));
  assert.equal(target, '/get-a-quote/');
  const context = quoteParamsForLocation('', target);
  for (const [key, value] of Object.entries(details)) assert.equal(context.get(key), value);
  assert.equal(context.get('entryPage'), window.location.pathname);
  clearQuoteContext(target);
 } finally { window.location = previous; }
});
