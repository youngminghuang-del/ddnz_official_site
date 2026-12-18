import {toolPath, languages as costLanguages} from '../src/features/landed-cost/links.mjs';
import { usLaneRoute } from '../src/features/freight/us-lanes/routes.mjs';
import { isVietnameseReleaseEnabled, vietnameseImplementedRoutes } from '../src/features/vietnamese-preview/routes.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { thaiRoutes } from '../src/features/thai-preview/routes.mjs';
import { buyerQuestions } from '../src/features/search-intent/buyer-questions.mjs';
const root=path.resolve(process.argv[2] || 'dist');
const routes=[...fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
let count=0;
for(const route of routes){
 const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
 if(!html.includes('data-core-prerender="true"'))continue;
 count++;
 assert.equal((html.match(/<h1\b/g)||[]).length,1,`${route}: one H1`);
 assert(!/opacity:0(?=[;" ])/.test(html),`${route}: hidden initial body`);
 assert(!html.includes('ddnz-review-switch'),`${route}: internal review controls visible`);
 for(const q of buyerQuestions[route.replace(/^\/+|\/+$/g,'')]||[]){
  assert(html.includes(q.q.replaceAll('&','&amp;')),`${route}: missing buyer question ${q.q}`);
 }
 for(const match of html.matchAll(/href="([^"?#]+)[^"]*"/g)){
  const href=match[1];
  if(!href.startsWith('/')||href.startsWith('//')||path.extname(href))continue;
  assert(fs.existsSync(path.join(root,href,'index.html')),`${route}: broken internal link ${href}`);
 }
 if(/^\/(?:zh-cn\/|ru\/|fr\/|es\/|ar\/|pt\/|tr\/)?$/.test(route)) {
  assert(html.includes('id="insights"') && html.includes('/blog/'), `${route}: homepage latest articles missing from initial HTML`);
  assert(html.includes('office/entrance-1600.webp') && html.includes('home-company-photo'), `${route}: sourcing-to-freight visual missing`);
 }
 if(route.endsWith('/insights/'))assert(html.includes('/blog/'),`${route}: article discovery missing`);
}
const vietnameseRoutes = routes.filter(route => route.startsWith('/vi/'));
for(const locale of Object.keys(costLanguages)){
 const route = toolPath(locale)
 assert(routes.includes(route), 'Missing calculator '+route)
 const html = fs.readFileSync(path.join(root,route,'index.html'),'utf8')
 for (const marker of ['id="copy-data"', 'id="routes"', 'id="transfer"', '/assets/landed-page-', 'id="sum"']) assert(html.includes(marker), route+' missing '+marker)
}
const vietnameseChicago = '/vi/shipping-from-china-to-chicago/';
const existingVietnameseRoutes = vietnameseRoutes.filter(route => route !== toolPath('vi') && route !== vietnameseChicago && !usLaneRoute(route));
assert.deepEqual(new Set(existingVietnameseRoutes), isVietnameseReleaseEnabled() ? vietnameseImplementedRoutes : new Set(), 'Expected exactly the Vietnamese release registry');
assert(vietnameseRoutes.includes(vietnameseChicago), 'Vietnamese Chicago page missing from the sitemap');
for (const route of vietnameseRoutes) {
 const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
 const bodyMarker = route === toolPath('vi') ? 'id="copy-data"' : route === vietnameseChicago ? 'data-country-cargo-planning="chicago"' : usLaneRoute(route) ? 'data-us-lane=' : 'data-core-prerender="true"';
 assert(html.includes(bodyMarker), `${route}: initial Vietnamese body missing`);
 assert(!/<meta[^>]+name="robots"[^>]+"[^"]*noindex/i.test(html.split('</head>')[0]), `${route}: production should be indexable`);
}
const thaiCount = routes.filter(route => Object.values(thaiRoutes).includes(route)).length;
assert.equal(count, 139 + thaiCount + existingVietnameseRoutes.length, 'Expected the core pages, service details and enabled locale pages');
const homeRoutes = ['/', '/zh-cn/', '/ru/', '/fr/', '/es/', '/ar/', '/pt/', '/tr/'];
if (routes.includes(thaiRoutes.home)) homeRoutes.push(thaiRoutes.home);
if (vietnameseRoutes.length) homeRoutes.push('/vi/');
for (const route of ['/ja/', '/ko/']) if (routes.includes(route)) homeRoutes.push(route);

for (const route of homeRoutes) {
 const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
 const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
 assert(main, `${route}: missing homepage main content`);
 const factory = main.match(/<section\b[^>]*id="preview-accountability"[\s\S]*?<\/section>/g);
 assert.equal(factory?.length, 1, `${route}: expected one factory section`);
 const positions = ['product-categories', 'preview-accountability', 'sourcing-brief', 'preview-process']
  .map(id => main.indexOf(`id="${id}"`));
 assert(positions.every((position, index) => position > (positions[index - 1] ?? -1)),
  `${route}: homepage leads from products to factory evidence, enquiry and the quote-to-shipment process`);
 assert.deepEqual(Array.from(factory[0].matchAll(/data-photo-id="([^"]+)"/g), match => match[1]), ['02', '06'],
  `${route}: factory section has a workshop and a refrigeration production line`);
 assert(factory[0].includes('/media/home-factory-gallery/06-card.webp'), `${route}: missing the production video frame`);
 assert(!factory[0].includes('/media/home-factory-gallery/12-'), `${route}: removed ice weighing illustration still referenced`);
 assert(factory[0].includes('href="#sourcing-brief"'), `${route}: missing factory enquiry link`);
 for (const product of ['commercial-kitchen-equipment', 'commercial-ice-machines']) {
  const productPath = `${route}sourcing/${product}-from-china/`;
  assert(factory[0].includes(`href="${productPath}"`), `${route}: missing localized factory link ${productPath}`);
 }
}

if (vietnameseRoutes.length) {
 const html = fs.readFileSync(path.join(root, 'vi', 'index.html'), 'utf8');
 const form = html.match(/<form id="sourcing-brief"[^>]*>[\s\S]*?<\/form>/)?.[0];
 assert(form, 'Vietnamese homepage publishes the enquiry form');
 assert.match(html, /href="#sourcing-brief"[^>]*class="ddnz-button ddnz-button-primary"/,
   'Vietnamese hero can open the enquiry section before JavaScript loads');
 assert.match(form, /<button type="submit" disabled=""/,
   'Vietnamese enquiry must not submit before the client starts');
}

for(const route of ['','/zh-cn','/ar','/es','/fr','/ru','/pt','/tr'].map(p=>p+'/sourcing/electric-scooter-spare-parts-from-china/')){
 const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
 assert.equal((html.match(/class="sp-card"/g)||[]).length,17,`${route}: pictured parts catalogue`);
 assert.equal((html.match(/class="sp-additional-row"/g)||[]).length,11,`${route}: additional parts retained as compact enquiry rows`);
 assert(html.includes('schema-jsonld-static-page')&&html.includes('CollectionPage'),`${route}: parts collection schema`);
}
for (const locale of ['', 'zh-cn/', 'ru/', 'fr/', 'es/', 'ar/', 'pt/', 'tr/']) {
 const route = `${locale}get-a-quote`;
 const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
 assert(html.includes('data-core-prerender="true"'), `${route}: enquiry content must be pre-rendered`);
 assert(html.includes('<main>') && html.includes('id="get-a-quote"'), `${route}: missing enquiry body`);
}
const sourcingDetails = [
 ['supplier-search', 'supplier_search_service'],
 ['inspection-quality-control', 'quality_control_service'],
 ['consolidation-export', 'consolidation_export_service'],
];
for (const locale of ['', 'zh-cn/', 'ru/', 'fr/', 'es/', 'ar/', 'pt/', 'tr/']) {
 for (const [kind, source] of sourcingDetails) {
  const route = `${locale}sourcing-services/${kind}`;
  const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
  assert(html.includes('data-core-prerender="true"') && html.includes('sd-service-request'), `${route}: initial request guidance required`);
  assert(html.includes('id="service-scope"') && html.includes('service-process-list'), `${route}: initial service scope and process required`);
  assert(html.includes('data-quote-context=') && html.includes(source), `${route}: service quote context required`);
  if (kind === 'inspection-quality-control') {
   assert(html.includes('id="inspection-evidence"') && html.includes('href="/sourcing-services/#retail-case"'), `${route}: evidence and case discovery must be visible`);
  }
 }
}
console.log(`Verified ${count} core pages: visible HTML, unique H1, buyer answers, article discovery and internal links.`);
