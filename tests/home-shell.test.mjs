import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareHomeShell } from '../scripts/lib/home-shell.mjs';

const logo = '<link rel="preload" as="image" href="/logo.webp">';
const startup = '<script type="module" crossorigin src="/assets/index-ab_C2.js"></script>';
const page = `<head><meta name="viewport" content="width=device-width">${startup}
  <link rel="modulepreload" crossorigin href="/assets/vendor-react-123.js">
  <link rel="stylesheet" href="/assets/index.css">${logo}</head>
  <body><header class="ddnz-home"><nav id="mobile-navigation" hidden></nav></header></body>`;

test('home navigation is ready before blocking CSS with the correct Vite entry for every language', () => {
  for (const lang of ['', 'zh-cn/', 'es/', 'th/', 'vi/', 'ja/', 'ko/', 'ar/', 'pt/', 'fr/', 'ru/', 'tr/']) {
    const route = '/' + lang;
    const html = prepareHomeShell(page, route, logo);
    assert(html.includes('<header data-early-home='));
    assert(html.indexOf(logo) < html.indexOf('<script data-home-navigation>'));
    assert(html.indexOf('<script data-home-navigation>') < html.indexOf('rel="stylesheet"'));
    assert(html.includes('import("/assets/index-ab_C2.js")'));
    assert(html.includes('/assets/vendor-react-123.js'));
    assert(html.includes('.catch(error =>'));
    assert(!html.includes('src="/assets/index-ab_C2.js"'));
    assert.equal(html.split(logo).length, 2);
    assert.equal(prepareHomeShell(html, route, logo), html);
  }
});
test('other pages and the independent Insights startup stay intact', () => {
  for (const route of ['/zh-cn/insights/', '/es/services/lcl-shipping-from-china/', '/products/', '/vi/about/', '/ar/tools/landed-cost-calculator/']) {
    assert.equal(prepareHomeShell(page, route, logo), page);
  }
});
test('a missing menu or application entry stops the homepage build', () => {
  assert.throws(() => prepareHomeShell(page.replace(startup, ''), '/', logo), /entry/);
  assert.throws(() => prepareHomeShell(page.replace('mobile-navigation', ''), '/es/', logo), /navigation/);
});
