import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { build } from 'esbuild';
import { createRequire } from 'node:module';
const root=process.cwd(), dist=path.join(root,'dist');
const inspectionRoute = /^\/(?:(?:zh-cn|ru|fr|es|ar|pt|tr)\/)?sourcing-services\/inspection-quality-control\/$/;
const routes=[...fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
 .filter(p=>inspectionRoute.test(p)||/\/sourcing\/electric-scooter-spare-parts-from-china\/$/.test(p)||/^\/(?:(?:zh-cn|ru|fr|es|ar|pt|tr)\/)?sourcing\/(?:electric-utility-vehicles|electric-tricycles|electric-scooters|electric-bicycles|home-energy-storage|portable-power-stations)-from-china\/$/.test(p)||/^\/(?:(?:zh-cn|ru|fr|es|ar|pt|tr)\/)?(?:(?:about|insights|how-we-work|products|sourcing-services|get-a-quote)\/)?$/.test(p)||['/sourcing/electric-scooter-spare-parts-from-china/','/zh-cn/sourcing/electric-scooter-spare-parts-from-china/','/screen-protectors/compare/','/products/','/sourcing-services/','/sourcing/mobile-accessories-from-china/','/fr/sourcing/mobile-accessories-from-china/'].includes(p));
const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'ddnz-core-ssr-'));
try {
 const bundle=path.join(temporary,'renderer.cjs');
 await build({entryPoints:[path.join(root,'scripts/render-country-pages.tsx')],outfile:bundle,bundle:true,platform:'node',format:'cjs',jsx:'automatic',loader:{'.css':'empty'},define:{'import.meta.env':JSON.stringify({DEV:false,PROD:true,MODE:'production',BASE_URL:'/'})},logLevel:'warning'});
 const {renderCorePage}=createRequire(import.meta.url)(bundle);
 const outputs=[];
 for(const route of routes){
  const file=path.join(dist,route,'index.html'), html=fs.readFileSync(file,'utf8');
  const body=renderCorePage(route).replace(/opacity:0(?=[;" ])/g,'opacity:1');
  if((body.match(/<h1\b/g)||[]).length!==1)throw new Error(`Core H1 count: ${route}`);
  const rootPattern=/<div id="root"(?: data-core-prerender="true")?>[\s\S]*<\/div>(?=\s*<\/body>)/;
  if(!rootPattern.test(html))throw new Error(`Core root not found: ${route}`);
  let output=html.replace(rootPattern,`<div id="root" data-core-prerender="true">${body}</div>`);
  if (route === '/products/') {
   const manifest=JSON.parse(fs.readFileSync(path.join(dist,'.vite/manifest.json'),'utf8'));
   const navigation=Object.values(manifest).find(chunk=>chunk.name==='SourcingHomepageNav'||chunk.css?.some(file=>fs.readFileSync(path.join(dist,file),'utf8').includes('.ddnz-brand{--brand-width:')));
   if (!navigation?.css?.length) throw new Error('Missing navigation CSS in Vite manifest');
   const styles=navigation.css.map(file=>fs.readFileSync(path.join(dist,file),'utf8')).join('\n');
   output=output.replace('</head>',()=>`<style data-prerender-navigation>${styles}</style></head>`);
  }
  if (route === '/screen-protectors/compare/') {
   const manifest=JSON.parse(fs.readFileSync(path.join(dist,'.vite/manifest.json'),'utf8'));
   const comparison=manifest['src/features/screen-protectors/ScreenProtectorPage.tsx'];
   const navigation=Object.values(manifest).find(chunk=>chunk.name==='SourcingHomepageNav'||chunk.css?.some(file=>fs.readFileSync(path.join(dist,file),'utf8').includes('.ddnz-brand{--brand-width:')));
   if (!comparison?.css?.length || !navigation?.css?.length) throw new Error('Missing comparison or navigation styles');
   const styles=[...new Set([...comparison.css,...navigation.css])].map(file=>fs.readFileSync(path.join(dist,file),'utf8')).join('\n');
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
  if (inspectionRoute.test(route)) {
   const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'));
   const sheets = new Set();
   const visited = new Set();
   function collectStyles(key) {
    if (visited.has(key)) return;
    visited.add(key);
    const chunk = manifest[key];
    if (!chunk) throw new Error(`Inspection style entry not found: ${key}`);
    for (const incoming of chunk.imports ?? []) collectStyles(incoming);
    for (const file of chunk.css ?? []) sheets.add(file);
   }
   collectStyles('src/pages/SourcingServicePage.tsx');
   if (![...sheets].some(sheet => sheet.includes('SourcingServicePage-'))) throw new Error('Inspection page styles are missing');
   for (const css of sheets) {
    if (!output.includes('/' + css)) output = output.replace('</head>', `<link rel="stylesheet" href="/${css}"></head>`);
   }
  }
  outputs.push([file,output]);
 }
 for(const [file,html]of outputs)fs.writeFileSync(file,html);
 console.log(`Core pre-render: ${outputs.length} existing pages with buyer questions, process details and article discovery.`);
} finally {fs.rmSync(temporary,{recursive:true,force:true});}
