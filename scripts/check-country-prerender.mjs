import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { freightFooterPattern, freightHeaderPattern, freightPageStylesheetPattern, freightStaticRoutes } from './lib/freight-static-routes.mjs';
import { QUOTE_ENUMS } from '../src/lib/quoteLinkEnums.mjs';
const root=path.resolve(process.argv[2] || 'dist');
const routes=freightStaticRoutes(fs.readFileSync(path.join(root,'sitemap.xml'),'utf8'));
const manifest=JSON.parse(fs.readFileSync(path.join(root,'.vite/manifest.json'),'utf8'));
const shellStyles=['SourcingHomepageNav','Footer'].flatMap(name=>{
 const css=Object.values(manifest).find(chunk=>chunk.name===name)?.css;
 assert(css?.length,`Missing freight shell styles for ${name}`);
 return css;
});
const chineseQuoteStyles = {
 '/zh-cn/services/sea-freight/': ['freight-hero-visual.css','freight-intent-guide.css','freight-destinations.css'],
 '/zh-cn/services/ddp-shipping-from-china/': ['freight-hero-visual.css','freight-intent-guide.css'],
};
let rendered=0;
for(const route of routes){
 const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
 const language=(route.match(/^\/(zh-cn|ru|fr|es|ar|pt|tr)\//)?.[1] ?? 'en').replace('zh-cn','zh-CN');
 const header=[...html.matchAll(new RegExp(freightHeaderPattern,'g'))];
 const footer=[...html.matchAll(new RegExp(freightFooterPattern,'g'))];
 const main=html.search(/<main\b/);
 assert.equal(header.length,1,`${route}: one shared static header required`);
 assert.equal(footer.length,1,`${route}: one shared static footer required`);
 assert(header[0].index < main && main < footer[0].index,`${route}: header, main and footer order`);
 for(const [tag] of [...header,...footer]){
  assert(tag.includes(`lang="${language}"`),`${route}: wrong shell language`);
  assert(tag.includes(`dir="${language==='ar'?'rtl':'ltr'}"`),`${route}: wrong shell direction`);
 }
 assert.equal((html.match(/<h1\b/g)||[]).length,1,`${route}: one H1 required`);
 const serviceStyles=route.includes('/services/') ? manifest['src/pages/FreightReleasePage.tsx'].css : [];
 const headEnd=html.indexOf('</head>');
 const head=html.slice(0,headEnd);
 for(const css of [...shellStyles,...serviceStyles]){
  assert(head.includes(`href="/${css}"`),`${route}: missing initial shell stylesheet ${css}`);
 }
 assert.equal([...html.slice(headEnd).matchAll(freightPageStylesheetPattern)].length,0,`${route}: stylesheet inside the React root`);
 const pageStyles=[...head.matchAll(freightPageStylesheetPattern)].map(([,href])=>href);
 for(const css of chineseQuoteStyles[route] ?? []){
  assert.equal(pageStyles.filter(href=>href.endsWith(`/${css}`)).length,1,`${route}: missing or repeated page stylesheet ${css}`);
 }
 for(const href of pageStyles){
  assert(fs.existsSync(path.join(root,href)),`${route}: missing stylesheet asset ${href}`);
 }
 assert.equal((html.match(/data-crawlable-languages="true"/g)||[]).length,1,`${route}: one language navigation required`);
 if(!html.includes('data-country-prerender="true"'))continue;
 rendered++;
 assert(html.includes('data-country-cargo-planning'),`${route}: cargo planning missing`);
 const gulfStory = html.includes('data-country-cargo-planning="gulf-story"');
 const scoped=[...html.matchAll(/<a\b[^>]*data-quote-context="([^"]+)"[^>]*>/g)].some(([tag,encoded])=>{
  const context=JSON.parse(encoded.replaceAll('&quot;','"').replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>'));
  return /href="\/(?:zh-cn\/|ru\/|fr\/|es\/|ar\/|pt\/|tr\/)?get-a-quote\/"/.test(tag) && context.source==='country_cargo_planning' && context.leadGoal==='Freight Export' && QUOTE_ENUMS.dest.includes(context.dest);
 });
 if(gulfStory) {
  assert(/data-destination="(?:Qatar|Oman)"/.test(html), `${route}: story destination missing`);
  assert(html.includes('href="#gulf-quote"') && html.includes('id="gulf-quote"') && html.includes('id="get-a-quote"'), `${route}: embedded freight quote missing`);
  assert(html.includes('<video') && html.includes('kind="captions"'), `${route}: accessible media missing`);
 } else assert(scoped,`${route}: query-free scoped freight CTA or enum destination missing`);
 assert(!/opacity:0(?=[;" ])/.test(html),`${route}: hidden animation initial state`);
 if(!gulfStory) assert(html.includes('/sourcing/food-processing-machinery-from-china/'),`${route}: equipment link missing`);
 if(!gulfStory) assert(html.includes('/sourcing-services/consolidation-export/'),`${route}: service link missing`);
 for(const match of html.matchAll(/href="([^"?#]+)[^\"]*"/g)){
  const href=match[1];
  if(!href.startsWith('/')||href.startsWith('//')||path.extname(href))continue;
  assert(fs.existsSync(path.join(root,href,'index.html')),`${route}: broken local page link ${href}`);
 }
}
assert(rendered>0,'No legacy country pages were pre-rendered');
console.log(`Verified ${rendered} pre-rendered country versions and ${routes.length} freight routes: localized static shell, H1, cargo scope, quote context and links.`);
