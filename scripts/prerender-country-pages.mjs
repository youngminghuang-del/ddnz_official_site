import { eastAsiaSiteRoute } from '../src/features/east-asia-site/routes.mjs';
import { customerFreightEndpoint, customerFreightPeriodActive, validateCustomerFreight } from '../src/features/freight/rates/public-feed.mjs';
import { usLaneRoute } from '../src/features/freight/us-lanes/routes.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import os from 'node:os';
import { freightShellStyles } from './lib/site-shell-styles.mjs';
import { freightFooterPattern, freightHeaderPattern, freightPageStylesheetPattern, freightStaticRoutes } from './lib/freight-static-routes.mjs';

const root = process.cwd();
const dist = path.join(root, 'dist');
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const chicagoRoutes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname)
  .filter(route => route.endsWith('/shipping-from-china-to-chicago/'));
const usLaneRoutes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname)
  .filter(route => usLaneRoute(route));
const nativeRoutes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname)
  .filter(route => /^\/(ja|ko)\//.test(route));
const nativeRateRows = nativeRoutes.length && customerFreightPeriodActive()
  ? validateCustomerFreight(JSON.parse(fs.readFileSync(path.join(dist, customerFreightEndpoint), 'utf8'))).rows : [];
const routes = [...new Set([...freightStaticRoutes(sitemap), ...chicagoRoutes, ...usLaneRoutes, ...nativeRoutes])];
const assets = fs.readdirSync(path.join(dist, 'assets'));
const countryStyles = assets.filter(file => /^(freight|gulf-stories|market-stories)-.*\.css$/.test(file));
const legacyStyles = assets.filter(file => /^GulfFreightPage-.*\.css$/.test(file));
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'));
const shellStyles = freightShellStyles(manifest, dist).map(file => `/${file}`);
const stylesheet = (html, href) => html.includes(`href="${href}"`)
  ? html : html.replace('</head>', `<link rel="stylesheet" href="${href}"></head>`);
const staticRoot = /(<div id="root"[^>]*>)([\s\S]*)(<\/div>\s*<\/body>)/;
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'ddnz-country-ssr-'));
try {
  const bundle = path.join(temporary, 'renderer.cjs');
  await build({ entryPoints: [path.join(root, 'scripts/render-country-pages.tsx')], outfile: bundle, bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', loader: { '.css': 'empty' }, define: { 'import.meta.env': JSON.stringify({ DEV: false, PROD: true, MODE: 'production', BASE_URL: '/', VITE_DDNZ_THAI_RELEASE: process.env.VITE_DDNZ_THAI_RELEASE, VITE_DDNZ_VIETNAMESE_RELEASE: process.env.VITE_DDNZ_VIETNAMESE_RELEASE }) }, logLevel: 'warning' });
  const { renderCountryPage, renderFreightShell } = createRequire(import.meta.url)(bundle);
  const chicagoChunk = 'src/features/freight/candidate-markets/ChicagoWarehousePreview.tsx';
  const visited = new Set();
  const chunkStyles = key => {
    if (visited.has(key)) return [];
    visited.add(key);
    const chunk = manifest[key];
    if (!chunk) throw new Error('Missing freight route chunk: ' + key);
    return [...(chunk.css ?? []), ...(chunk.imports ?? []).flatMap(chunkStyles)];
  };
  const chicagoStyles = chicagoRoutes.length ? [...new Set(chunkStyles(chicagoChunk))] : [];
  const usLaneStyles = usLaneRoutes.length
    ? [...new Set(chunkStyles('src/features/freight/us-lanes/UsLanePage.tsx'))] : [];
  visited.clear();
  const nativeStyles = nativeRoutes.length ? chunkStyles('src/features/freight/east-asia-native/EastAsiaNativePage.tsx') : [];
  visited.clear();
  const nativeSiteStyles = nativeRoutes.some(eastAsiaSiteRoute) ? chunkStyles('src/features/east-asia-site/EastAsiaSitePage.tsx') : [];
  const outputs = [];
  let rendered = 0;
  let wrapped = 0;
  for (const route of routes) {
    const file = path.join(dist, route, 'index.html');
    let html = fs.readFileSync(file, 'utf8');
    if (!staticRoot.test(html)) throw new Error(`Missing freight root: ${route}`);
    if (eastAsiaSiteRoute(route)) {
      const body = renderCountryPage(route);
      if ((body.match(/<h1\b/g) || []).length !== 1 || !body.includes('data-crawlable-languages')) {
        throw new Error('Incomplete localized site page: ' + route);
      }
      html = html.replace(staticRoot, (_full, _opening, _body, closing) =>
        '<div id="root" data-country-prerender="true">' + body + closing);
      for (const href of [...shellStyles,...nativeSiteStyles.map(file=>'/'+file)]) html = stylesheet(html,href);
      outputs.push([file,html]);
      continue;
    }
    if (nativeRoutes.includes(route)) {
      const country = route.split('/').at(-2).slice('shipping-from-china-to-'.length);
      const port = country === 'japan' ? 'TOKYO' : 'BUSAN';
      const rates = nativeRateRows.filter(row => row.country === country && row.port === port)
        .map(({ country, origin, days, prices }) => ({ country, origin, days, prices }));
      const body = renderCountryPage(route, rates);
      if ((body.match(/<h1\b/g) || []).length !== 1 || !body.includes('data-native-east-asia-quote') ||
          !html.includes('"@type":"BreadcrumbList"') || !html.includes('"@type":"Service"')) {
        throw new Error('Incomplete native East Asia freight page: ' + route);
      }
      html = html.replace(staticRoot, (_full, _opening, _body, closing) =>
        '<div id="root" data-country-prerender="true">' + body + closing);
      html = html.replace('</head>', () => '<script type="application/json" id="east-asia-native-rates">' +
        JSON.stringify(rates).replace(/</g, '\\u003c') + '</script></head>');
      for (const href of [...shellStyles, ...nativeStyles.map(file => '/' + file)]) html = stylesheet(html, href);
      outputs.push([file, html]);
      continue;
    }
    if (chicagoRoutes.includes(route)) {
      const body = renderCountryPage(route).replace(/opacity:0(?=[;" ])/g, 'opacity:1');
      if ((body.match(/<h1\b/g) || []).length !== 1 || !body.includes('data-country-cargo-planning="chicago"') ||
          !body.includes('id="us-warehouse-quote"') || !body.includes('data-chicago-rail-quote') ||
          !body.includes('"@type":"BreadcrumbList"') || !body.includes('"@type":"Service"')) {
        throw new Error('Incomplete Chicago static page: ' + route);
      }
      html = html.replace(staticRoot, (_full, opening, _body, closing) => opening + body + closing);
      for (const href of [...shellStyles, ...chicagoStyles.map(file => '/' + file)]) html = stylesheet(html, href);
      outputs.push([file, html]);
      continue;
    }
    if (usLaneRoutes.includes(route)) {
      const body = renderCountryPage(route).replace(/opacity:0(?=[;" ])/g, 'opacity:1');
      if ((body.match(/<h1\b/g) || []).length !== 1 || !body.includes('id="us-warehouse-quote"') ||
          !body.includes('data-us-lane-pickup') || !body.includes('"@type":"BreadcrumbList"') || !body.includes('"@type":"Service"')) {
        throw new Error('Incomplete U.S. freight landing page: ' + route);
      }
      html = html.replace(staticRoot, (_full, opening, _body, closing) => opening + body + closing);
      for (const href of [...shellStyles, ...chicagoStyles.map(file => '/' + file), ...usLaneStyles.map(file => '/' + file)]) html = stylesheet(html, href);
      outputs.push([file, html]);
      continue;
    }
    const isCountry = /\/shipping-from-china-to-[^/]+\/$/.test(route);
    const needsBody = isCountry && /<div id="root">\s*<\/div>|data-country-prerender="true"/.test(html);
    if (needsBody) {
      const body = renderCountryPage(route).replace(/opacity:0(?=[;" ])/g, 'opacity:1');
      if ((body.match(/<h1\b/g) || []).length !== 1 || !body.includes('data-country-cargo-planning')) {
        throw new Error(`Missing rendered main/H1: ${route}`);
      }
      html = html.replace(staticRoot, (_full, _opening, _body, closing) =>
        `<div id="root" data-country-prerender="true">${body}${closing}`);
      rendered++;
    }
    const hasHeader = freightHeaderPattern.test(html);
    const hasFooter = freightFooterPattern.test(html);
    if (hasHeader !== hasFooter) throw new Error(`Incomplete existing freight shell: ${route}`);
    if (!hasHeader) {
      html = html.replace(staticRoot, (_full, opening, body, closing) =>
        opening + renderFreightShell(route, body.replace(/<nav data-crawlable-languages="true"[^>]*>[\s\S]*?<\/nav>/, '')) + closing);
      wrapped++;
    }
    for (const href of shellStyles) html = stylesheet(html, href);
    if (isCountry) {
      for (const css of [...countryStyles, ...(needsBody ? legacyStyles : [])]) html = stylesheet(html, `/assets/${css}`);
    }
    const headEnd = html.indexOf('</head>');
    const head = html.slice(0, headEnd);
    const pageStyles = new Set();
    const body = html.slice(headEnd).replace(freightPageStylesheetPattern, link => {
      if (!head.includes(link)) pageStyles.add(link);
      return '';
    });
    outputs.push([file, head + [...pageStyles].join('') + body]);
  }
  for (const [file, output] of outputs) fs.writeFileSync(file, output);
  console.log(`Freight pre-render: ${rendered} legacy country bodies and ${wrapped} new shared shells across ${routes.length} routes.`);
} finally {
  fs.rmSync(temporary, { recursive: true, force: true });
}
