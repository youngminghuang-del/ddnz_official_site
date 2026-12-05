import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import os from 'node:os';
import { freightFooterPattern, freightHeaderPattern, freightPageStylesheetPattern, freightStaticRoutes } from './lib/freight-static-routes.mjs';

const root = process.cwd();
const dist = path.join(root, 'dist');
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const routes = freightStaticRoutes(sitemap);
const assets = fs.readdirSync(path.join(dist, 'assets'));
const countryStyles = assets.filter(file => /^(freight|gulf-stories|market-stories)-.*\.css$/.test(file));
const legacyStyles = assets.filter(file => /^GulfFreightPage-.*\.css$/.test(file));
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'));
const shellStyles = ['SourcingHomepageNav', 'Footer'].flatMap(name => {
  const styles = Object.values(manifest).find(chunk => chunk.name === name)?.css;
  if (!styles?.length) throw new Error(`Missing freight shell styles for ${name}`);
  return styles.map(file => `/${file}`);
});
const stylesheet = (html, href) => html.includes(`href="${href}"`)
  ? html : html.replace('</head>', `<link rel="stylesheet" href="${href}"></head>`);
const staticRoot = /(<div id="root"[^>]*>)([\s\S]*)(<\/div>\s*<\/body>)/;
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'ddnz-country-ssr-'));
try {
  const bundle = path.join(temporary, 'renderer.cjs');
  await build({ entryPoints: [path.join(root, 'scripts/render-country-pages.tsx')], outfile: bundle, bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', loader: { '.css': 'empty' }, define: { 'import.meta.env': JSON.stringify({ DEV: false, PROD: true, MODE: 'production', BASE_URL: '/' }) }, logLevel: 'warning' });
  const { renderCountryPage, renderFreightShell } = createRequire(import.meta.url)(bundle);
  const outputs = [];
  let rendered = 0;
  let wrapped = 0;
  for (const route of routes) {
    const file = path.join(dist, route, 'index.html');
    let html = fs.readFileSync(file, 'utf8');
    if (!staticRoot.test(html)) throw new Error(`Missing freight root: ${route}`);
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
