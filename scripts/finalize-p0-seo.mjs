import { prepareHomeStyles } from './lib/home-styles.mjs';
import { prepareHomeShell } from './lib/home-shell.mjs';
import { brandAsset } from '../src/components/brandAsset.mjs';
import { resolveSeoTitle } from '../src/lib/seoTitle.mjs';
import { applyContentLastmod } from './lib/content-lastmod.mjs';
import contentUpdates from '../src/data/contentUpdates.json' with { type: 'json' };
import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd(),dist=path.join(root,'dist');
const routes=[...fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
const available=new Set(routes),locales=['','zh-cn','es','ar','ru','fr','pt','tr'],names=['English','中文','Español','العربية','Русский','Français','Português','Türkçe'];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let titles=0,navs=0;
for(const route of routes){
 const file=path.join(dist,route,'index.html');let html=fs.readFileSync(file,'utf8');
 // Preload only when this document already contains the logo. Client-only
 // navigation requests it at mount, avoiding a second transfer without cache.
 // Non-WebP clients skip the hint and use the lossless PNG inside <picture>.
 const preload = `<link rel="preload" as="image" type="image/webp" href="${brandAsset.webp}">`;
 if (html.includes('class="ddnz-brand__lockup"') && !html.includes(preload)) html=html.replace('</head>', preload+'\n</head>');
 html=prepareHomeShell(html,route,preload);
 if (html.includes('<header data-early-home=')) html=prepareHomeStyles(html, dist);
 const rawTitle=html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]||'';
 const decoded=rawTitle.replace(/&(?:amp|quot|apos|lt|gt|#39);/g,m=>({'&amp;':'&','&quot;':'\"','&apos;':"'",'&#39;':"'",'&lt;':'<','&gt;':'>'}[m]));
 // Freight metadata is generated with the same reviewed data as its JSON-LD.
 const title=/^\/(?:th|vi)\//.test(route) || /\/shipping-from-china-to-[^/]+\/$/.test(route)?decoded:resolveSeoTitle(route,decoded);
 if(title){html=html.replace(/<title>[\s\S]*?<\/title>/i,`<title>${esc(title)}</title>`).replace(/(<meta\s+(?:property|name)="(?:og:title|twitter:title)"\s+content=")[^"]*("[^>]*>)/g,(_,a,b)=>a+esc(title)+b);titles++;}
 if(!html.includes('data-crawlable-languages="true"')){
  const suffix=route.replace(/^\/(zh-cn|es|ar|ru|fr|pt|tr|id)(?=\/)/,'');
  const declaredAlternates = /hreflang="(?:th|vi)"/.test(html)
   ? [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
      .filter(([, lang]) => lang !== 'x-default')
   : [];
  const additionalLanguageNames = { th: 'ไทย', vi: 'Tiếng Việt', id: 'Bahasa Indonesia', pl: 'Polski' };
  const links = declaredAlternates.length ? declaredAlternates.map(([, lang, href]) => {
   const target = new URL(href).pathname;
   const name = additionalLanguageNames[lang] || names[locales.indexOf(lang === 'en' ? '' : lang.toLowerCase())] || lang;
   if (!available.has(target)) throw new Error(`Language destination missing ${target}`);
   return `<a href="${esc(target)}" lang="${lang}" hreflang="${lang}" style="text-decoration:underline">${esc(name)}</a>`;
  }).join('') : locales.map((lang,i)=>{const desired=(lang?'/'+lang:'')+suffix;const target=available.has(desired)?desired:(lang?'/'+lang:'')+'/insights/';if(!available.has(target))throw new Error(`Language destination missing ${target}`);return `<a href="${target}" lang="${lang||'en'}" style="text-decoration:underline">${names[i]}</a>`;}).join('');
  const nav=`<nav data-crawlable-languages="true" aria-label="Languages" style="display:flex;flex-wrap:wrap;justify-content:center;gap:20px;padding:24px">${links}</nav>`;
  // Keep SSR navigation inside the React root so mounting the real footer replaces it.
  html=/<div id="root"/.test(html) && /<\/div>\s*<\/body>/.test(html) ? html.replace(/<\/div>(\s*<\/body>)/,`${nav}</div>$1`) : html.replace('</body>',nav+'</body>');navs++;
 }
 fs.writeFileSync(file,html);
}
console.log(`P0: ${titles} curated title overrides; ${navs} static language navigations added; ${routes.length} routes checked.`);
const sitemapFile = path.join(dist, 'sitemap.xml');
const sitemap = applyContentLastmod(fs.readFileSync(sitemapFile, 'utf8'), contentUpdates.pages);
fs.writeFileSync(sitemapFile, sitemap);
fs.writeFileSync(path.join(root, 'public/sitemap.xml'), sitemap);
console.log(`Recorded verified content dates for ${Object.keys(contentUpdates.pages).length} routes.`);
