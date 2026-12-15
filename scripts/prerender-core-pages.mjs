import {isVietnameseReleaseEnabled,vietnameseImplementedRoutes} from '../src/features/vietnamese-preview/routes.mjs';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { thaiRoutes } from '../src/features/thai-preview/routes.mjs';
import { hoistFreightPageStyles } from './lib/freight-static-routes.mjs';
import { navigationStyles } from './lib/site-shell-styles.mjs';
const root=process.cwd(), dist=path.join(root,'dist');
const manifest=JSON.parse(fs.readFileSync(path.join(dist,'.vite/manifest.json'),'utf8'));
const navigation=navigationStyles(manifest,dist);
const serviceDetailRoute = /^\/(?:(?:zh-cn|ru|fr|es|ar|pt|tr)\/)?sourcing-services\/(supplier-search|inspection-quality-control|consolidation-export)\/$/;
const routes=[...fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
 .filter(p=>!/^\/(?:ja|ko)\//.test(p))
 .filter(p=>serviceDetailRoute.test(p)||/\/sourcing\/electric-scooter-spare-parts-from-china\/$/.test(p)||/^\/(?:(?:zh-cn|ru|fr|es|ar|pt|tr)\/)?sourcing\/(?:electric-utility-vehicles|electric-tricycles|electric-scooters|electric-bicycles|home-energy-storage|portable-power-stations)-from-china\/$/.test(p)||/^\/(?:(?:zh-cn|ru|fr|es|ar|pt|tr)\/)?(?:(?:about|insights|how-we-work|products|sourcing-services|get-a-quote)\/)?$/.test(p)||['/sourcing/electric-scooter-spare-parts-from-china/','/zh-cn/sourcing/electric-scooter-spare-parts-from-china/','/screen-protectors/compare/','/products/','/sourcing-services/','/sourcing/mobile-accessories-from-china/','/fr/sourcing/mobile-accessories-from-china/'].includes(p));
const thaiRelease = process.env.VITE_DDNZ_THAI_RELEASE === '1';
const thaiPaths = new Set(thaiRelease ? Object.values(thaiRoutes) : []);
const vietnameseRelease = isVietnameseReleaseEnabled();
const vietnamesePaths = vietnameseRelease ? vietnameseImplementedRoutes : new Set();
const vietnameseEntry = 'src/features/vietnamese-preview/VietnameseFreightPreview.tsx';
const thaiEntry = 'src/features/thai-preview/ThaiPreview.tsx';
function entryStyles(entries) {
 const styles = new Set();
 const visited = new Set();
 function visit(key) {
  if (visited.has(key)) return;
  visited.add(key);
  const chunk = manifest[key];
  if (!chunk) throw new Error(`Missing homepage dependency: ${key}`);
  for (const dependency of chunk.imports || []) visit(dependency);
  for (const file of chunk.css || []) styles.add(file);
 }
 for (const entry of entries) visit(entry);
 return styles;
}
const homeStyles = entryStyles(['src/pages/Home.tsx', 'src/pages/HomepageSections.tsx']);
const serviceDetailStyles = entryStyles(['src/pages/SourcingServicePage.tsx']);
if (![...serviceDetailStyles].some(file => file.includes('SourcingServicePage-'))) {
 throw new Error('Service detail styles are missing');
}
const thaiStyles = thaiRelease ? entryStyles([thaiEntry]) : new Set();
const vietnameseStyles = vietnameseRelease ? entryStyles([vietnameseEntry, 'src/pages/Home.tsx', 'src/pages/HomepageSections.tsx']) : new Set();
for (const route of new Set([...thaiPaths,...vietnamesePaths])) if (!routes.includes(route)) routes.push(route);
const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'ddnz-core-ssr-'));
try {
 const bundle=path.join(temporary,'renderer.cjs');
 await build({entryPoints:[path.join(root,'scripts/render-country-pages.tsx')],outfile:bundle,bundle:true,platform:'node',format:'cjs',jsx:'automatic',loader:{'.css':'empty'},define:{'import.meta.env':JSON.stringify({DEV:false,PROD:true,MODE:'production',BASE_URL:'/',VITE_DDNZ_THAI_RELEASE:process.env.VITE_DDNZ_THAI_RELEASE,VITE_DDNZ_VIETNAMESE_RELEASE:process.env.VITE_DDNZ_VIETNAMESE_RELEASE})},logLevel:'warning'});
 const {renderCorePage,renderThaiPage,renderVietnamesePage}=createRequire(import.meta.url)(bundle);
 const outputs=[];
 for(const route of routes){
  const file=path.join(dist,route,'index.html'), html=fs.readFileSync(file,'utf8');
  const thai = thaiPaths.has(route);
  const vietnamese = vietnamesePaths.has(route) ? renderVietnamesePage(route) : null;
  const body=(vietnamese ? vietnamese.body : thai ? renderThaiPage(route) : renderCorePage(route)).replace(/opacity:0(?=[;" ])/g,'opacity:1');
  if((body.match(/<h1\b/g)||[]).length!==1)throw new Error(`Core H1 count: ${route}`);
  const rootPattern=/<div id="root"(?: data-core-prerender="true")?>[\s\S]*<\/div>(?=\s*<\/body>)/;
  if(!rootPattern.test(html))throw new Error(`Core root not found: ${route}`);
  let output=html.replace(rootPattern,()=>`<div id="root" data-core-prerender="true">${body}</div>`);
  const homepage = /^\/(?:(?:zh-cn|ru|fr|es|ar|pt|tr)\/)?$/.test(route);
  if (vietnamese) {
   const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
   const title = escape(vietnamese.title);
   const description = escape(vietnamese.description);
   output=output.replace(/<title>[^<]*<\/title>/i, () => `<title>${title}</title>`);
   output=output.replace(/(<meta (?:name|property)="(?:description|(?:og|twitter):(?:title|description))" content=")[^"]*(")/g,
     (all,begin,end)=>begin+(begin.includes(':title')?title:description)+end);
  }
  if (thai || vietnamese || homepage) {
   const resources = [...(vietnamese ? vietnameseStyles : thai ? thaiStyles : homeStyles)]
    .filter(file => !output.includes(`href="/${file}"`))
    .map(file => `<link rel="stylesheet" href="/${file}">`);
   if (thai || vietnamese) resources.push(`<link rel="modulepreload" crossorigin href="/${manifest[vietnamese ? vietnameseEntry : thaiEntry].file}">`);
   output=output.replace('</head>', () => resources.join('\n') + '</head>');
  }
  if (route === '/products/') {
   const styles=navigation.map(file=>fs.readFileSync(path.join(dist,file),'utf8')).join('\n');
   output=output.replace('</head>',()=>`<style data-prerender-navigation>${styles}</style></head>`);
  }
  if (route === '/screen-protectors/compare/') {
   const comparison=manifest['src/features/screen-protectors/ScreenProtectorPage.tsx'];
   if (!comparison?.css?.length) throw new Error('Missing comparison or navigation styles');
   const styles=[...new Set([...comparison.css,...navigation])].map(file=>fs.readFileSync(path.join(dist,file),'utf8')).join('\n');
   output=output.replace('</head>',()=>`<style>${styles}</style></head>`);
  }
  // Core routes use their existing page CSS; bundle filenames vary by build.
  const cssPrefixes=route==='/products/'?['ProductsIndex-','food-processing-','ShowcaseContactFooter-']:route==='/sourcing-services/'?['SourcingServices-','ServiceMotion-','ShowcaseContactFooter-']:/^\/(?:(?:zh-cn|ru|fr|es|ar|pt|tr)\/)?$/.test(route)?['Footer-','Home-']:['Footer-'];
  if(/sourcing\/(?:electric-utility-vehicles|electric-tricycles|electric-scooters|electric-bicycles|home-energy-storage|portable-power-stations)-from-china/.test(route))cssPrefixes.push('PortablePowerPage-','ElectricScootersPage-','ElectricBicyclesPage-','HomeStoragePage-','electric-mobility-','supplements-');
  if(route.includes('electric-scooter-spare-parts')||route.includes('electric-scooters-from-china'))cssPrefixes.push('ScooterPartsPage-','scooter-parts-');
  if (/^\/(?:(?:zh-cn|ru|fr|es|ar|pt|tr)\/)?sourcing-services\/$/.test(route)) cssPrefixes.push('SourcingLocations-');
  for(const css of fs.readdirSync(path.join(dist,'assets')).filter(f=>f.endsWith('.css')&&cssPrefixes.some(prefix=>f.startsWith(prefix)))){
   if(!output.includes(`/assets/${css}`))output=output.replace('</head>',`<link rel="stylesheet" href="/assets/${css}"></head>`);
  }
  if (serviceDetailRoute.test(route)) {
   for (const css of serviceDetailStyles) {
    if (!output.includes('/' + css)) output = output.replace('</head>', `<link rel="stylesheet" href="/${css}"></head>`);
   }
  }
  outputs.push([file, route.endsWith('/services/ddp-shipping-from-china/') ? hoistFreightPageStyles(output) : output]);
 }
 for(const [file,html]of outputs)fs.writeFileSync(file,html);
 console.log(`Core pre-render: ${outputs.length} existing pages with buyer questions, process details and article discovery.`);
} finally {fs.rmSync(temporary,{recursive:true,force:true});}
