import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';
import selectors from 'postcss-selector-parser';

// Only reject selectors when a mandatory class is missing. Leave functional
// pseudos (:not, :is, :has...), nested rules and cascade layers intact.
const required = new Map();
function alternatives(selector) {
  if (!required.has(selector)) {
    const ast = selectors().astSync(selector);
    required.set(selector, ast.nodes.map(part =>
      part.nodes.filter(node => node.type === 'class').map(node => node.value)));
  }
  return required.get(selector);
}

export function initialStyles(css, classes) {
  const root = postcss.parse(css);
  root.walkRules(rule => {
    if (!alternatives(rule.selector).some(group => group.every(cls => classes.has(cls)))) {
      rule.remove();
    }
  });
  // Off-route motion definitions belong in the full stylesheets. Keep
  // animations referenced by surviving declarations, including variables.
  const values = [];
  root.walkDecls(decl => values.push(decl.value));
  const used = values.join(' ');
  root.walkAtRules('keyframes', rule => {
    if (!used.includes(rule.params)) rule.remove();
  });
  root.walkAtRules(rule => {
    if (rule.nodes?.length === 0 && ['media', 'supports', 'container'].includes(rule.name)) rule.remove();
  });
  const text = root.toString();
  if (/<\/style/i.test(text) || /url\(\s*["']?(?!["']|\/|data:|https?:|#)/i.test(text)) {
    throw new Error('Cannot inline a stylesheet containing relative URLs or closing style tags');
  }
  return text;
}

export function prepareHomeStyles(html, dist) {
  if (!html.includes('<header data-early-home=') || html.includes('data-home-css')) return html;
  const classes = new Set(['early-home-lock']);
  for (const [, value] of html.matchAll(/\sclass="([^"]+)"/g)) {
    for (const cls of value.split(/\s+/)) classes.add(cls);
  }
  if (!classes.has('ddnz-ribbon-home-hero')) throw new Error('Missing homepage hero');
  const start = '<script type="module" data-home-start>';
  if (!html.includes(start)) throw new Error('Missing homepage module bootstrap');
  // Let the inline responsive styles request just the matching background
  // as the hero enters the DOM. Reserve the early image hint for the logo.
  html = html.replace(start, `${start}
    for (const link of document.querySelectorAll('link[data-home-rest]')) {
      link.rel = 'stylesheet';
    }`);
  // Keep the original hashed links in cascade order for Vite and any
  // dynamically mounted components. With JS disabled the SSR subset still
  // renders the whole page, including initially hidden menus.
  const result = html.replace(/<link rel="stylesheet"(?: crossorigin)? href="(\/assets\/[\w.-]+\.css)"\s*\/?>/g, (tag, href) => {
    const css = initialStyles(fs.readFileSync(path.join(dist, href), 'utf8'), classes);
    const deferred = tag.replace('rel="stylesheet"', 'data-home-rest');
    return (css ? '<style data-home-css>' + css + '</style>' : '') + deferred;
  });
  if (!result.includes('<style data-home-css>') || /<link rel="stylesheet"[^>]*href="\/assets\//.test(result)) {
    throw new Error('Unexpected homepage stylesheet markup');
  }
  return result;
}
