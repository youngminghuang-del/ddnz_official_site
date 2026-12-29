import {brandAsset} from '../src/components/brandAsset.mjs'
import {destinations,guideLabels,guidePath,countryLabel} from '../src/features/landed-cost/guideLinks.mjs'
import {navigation} from './landed-navigation.mjs'
import fs from 'node:fs'
import path from 'node:path'
import {buildSync} from 'esbuild'
import {languages, labels, prefix, toolPath} from '../src/features/landed-cost/links.mjs'
export {languages}
const root='https://www.ddnzglobal.com'
const dir='src/features/landed-cost'
const lang=l=>l==='zh-cn'?'zh-CN':l
const absolute=l=>root+toolPath(l)
const entries=Object.keys(languages)
const alternates=[...entries,'x-default'].map(l=>'rel="alternate" hreflang="'+l+'" href="'+absolute(l==='x-default'?'en':l)+'"')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const json=o=>JSON.stringify(o).replaceAll('<','\\u003c')
const load=l=>JSON.parse(fs.readFileSync(dir+'/locales/'+l+'.json','utf8'))
export function buildLandedCost(dist){
 const result=buildSync({bundle:true,entryPoints:[dir+'/page.mjs',dir+'/style.css'],format:'esm',target:'es2020',outdir:path.join(dist,'assets'),entryNames:'landed-[name]-[hash]',minify:true,metafile:true})
 const asset=ext=>'/assets/'+path.basename(Object.keys(result.metafile.outputs).find(f=>f.endsWith(ext)))
 let xml=''
 const keys=Object.keys(load('en')).sort().join()
 for(const l of entries){
  const t=load(l), url=absolute(l), title=labels[l==='zh-cn'?'zh':l], base=prefix(l), rtl=l==='ar'
  if(Object.keys(t).sort().join()!==keys||Object.values(t).some(s=>!s.trim()))throw Error('Incomplete landed cost copy: '+l)
  const seo=esc(t.lead+' '+t.notice)
  const links=entries.map(x=>'<a lang="'+lang(x)+'" dir="auto" hreflang="'+x+'" data-language href="'+toolPath(x)+'"'+(l===x?' aria-current="page"':'')+'>'+languages[x]+'</a>').join('')
  const regions=new Intl.DisplayNames([l],{type:'region'})
  const guideTitle=guideLabels[l==='zh-cn'?'zh':l]
  const routes=Object.keys(destinations).map(k=>[countryLabel(regions,l,k.slice(0,2).toUpperCase()),guidePath(l,k)])
   .sort(([a],[b])=>a.localeCompare(b,l))
   .map(([name,path])=>'<a href="'+path+'">'+esc(name)+'</a>').join('')
  const crumb={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[t.home,title].map((name,i)=>({'@type':'ListItem',position:i+1,name,item:i?url:root+base+'/'}))}
  const html=`<!doctype html>
<html lang="${lang(l)}" dir="${rtl?'rtl':'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | DDNZ Global</title><meta name="description" content="${seo}">
<link rel="canonical" href="${url}">${alternates.map(a=>'<link '+a+'>').join('\n')}
<meta property="og:title" content="${title}"><meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:description" content="${seo}">
<link rel="stylesheet" href="${asset('.css')}"><script type="application/ld+json">${json(crumb)}</script>
<script id="copy-data" type="application/json">${json({l,base,t})}</script><script type="module" src="${asset('.js')}"></script></head>
<body><header><div class="wrap"><a href="${base}/" aria-label="DDNZ Global" class="ddnz-brand" dir="ltr"><picture><source type="image/webp" srcset="${brandAsset.webp}"><img class="ddnz-brand__lockup" src="${brandAsset.png}" alt="DDNZ Global" width="${brandAsset.width}" height="${brandAsset.height}"></picture></a>
${navigation(l,t,links)}</div></header>
<main class="wrap"><div class="trail"><a href="${base}/">${t.home}</a> / <span>${title}</span></div>
<h1>${title}</h1><p class="lead">${t.lead}</p>
<div id="modes" class="pair" role="group" aria-label="${title}"></div>
<div class="columns"><section id="order" class="card" aria-label="${t.order}">
<div class="top"><h2 id="title">${t.route}</h2><button class="link" id="reset">${t.clear}</button></div>
<div id="routes" class="pair" role="group" aria-labelledby="title"></div>
<button id="jump"><span></span><b>${t.detail} ↓</b></button><div id="fields"></div></section>
<div class="right"><section id="result" class="card" aria-label="${t.detail}" tabindex="-1">
<div class="hero"><div id="art" aria-hidden="true"></div><div id="way"></div><p id="label"></p><strong id="sum" aria-live="polite"></strong><div id="each"></div></div>
<div class="detail"><h2>${t.detail} <small id="currency"></small></h2>
<div id="lines"></div><div id="notice"></div><button id="ask">${t.ask} ${rtl?'←':'→'}</button><a id="current-guide" hidden></a></div></section>
<details id="rules" class="card"><summary>${t.sources}</summary><div id="sources"></div></details></div></div>
<details class="card" id="guides"><summary>${guideTitle}</summary><div>${routes}</div></details>
<footer><a href="${base}/services/ddp-shipping-from-china/">Heaven Born · ${t.ddp}</a> · <a href="${base}/get-a-quote/">${t.quote}</a><div data-crawlable-languages="true">${links}</div></footer></main>
<dialog id="draft" aria-labelledby="draft-title"><div class="top"><h2 id="draft-title">${t.draft}</h2><button id="close" aria-label="${t.close}">✕</button></div>
<label>${t.postal}<input id="postal" dir="auto" maxlength="100"></label><textarea id="message" rows="10" maxlength="1350" aria-label="${t.draft}"></textarea>
<div id="th-contact" hidden><button id="whatsapp" type="button">${t.waAsk} ${rtl?'↖':'↗'}</button><p id="wa-hint"></p></div>
<button id="transfer">${t.continueForm}</button><button id="copy">${t.copy}</button><span role="status" id="status"></span></dialog></body></html>`
  const folder=path.join(dist,toolPath(l))
  fs.mkdirSync(folder,{recursive:true})
  fs.writeFileSync(path.join(folder,'index.html'),html)
  xml+='  <url>\n    <loc>'+url+'</loc>\n'+alternates.map(a=>'    <xhtml:link '+a+' />').join('\n')+'\n  </url>\n'
 }
 return xml
}
