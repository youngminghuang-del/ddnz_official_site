import fs from 'node:fs';
import { transformSync } from 'esbuild';

const source = fs.readFileSync(new URL('./home-navigation.js', import.meta.url), 'utf8');
const script = transformSync(source, { minify: true, target: 'es2020' }).code;
const css = `
  header[data-early-home] [hidden] {display:none!important}
  header[data-early-home] button[aria-expanded=true] .lucide-chevron-down {transform:rotate(180deg)}
  header[data-early-home] [aria-controls=mobile-navigation][aria-expanded=true] svg {display:none}
  header[data-early-home] [aria-controls=mobile-navigation][aria-expanded=true]:after {content:"×";font:28px/1 sans-serif}
  body.early-home-lock {overflow:hidden}
`;
export function prepareHomeShell(html, route, preload) {
  if (!/^\/(?:(?:zh-cn|es|ar|ru|fr|pt|tr|th|vi|ja|ko)\/)?$/.test(route)) return html;
  if (html.includes('data-early-home=')) return html;
  if (!html.includes('<header') || !html.includes(preload)) throw Error('Missing home header: ' + route);
  if (!['/th/', '/vi/'].includes(route) && !html.includes('id="mobile-navigation"')) {
    throw Error('Missing initial mobile navigation: ' + route);
  }
  // Keep the parser and critical styles ahead of the application graph.
  // Inline modules run after parsing. Reuse Vite's hashed entry and hints,
  // including the locale-specific hints, without adding a fixed timeout.
  const entryTag = /<script type="module" crossorigin src="(\/assets\/index-[\w-]+\.js)"><\/script>/;
  const entry = html.match(entryTag)?.[1];
  if (!entry) throw Error('Missing homepage application entry: ' + route);
  const hints = [];
  html = html.replace(/<link rel="modulepreload" crossorigin href="(\/assets\/[\w.-]+\.js)"\s*\/?>/g,
    (_, href) => { hints.push(href); return ''; });
  const start = `<script type="module" data-home-start>
    for (const href of ${JSON.stringify(hints)}) {
      const hint = document.createElement('link');
      hint.rel = 'modulepreload';
      hint.crossOrigin = '';
      hint.href = href;
      document.head.append(hint);
    }
    void import(${JSON.stringify(entry)}).catch(error => {
      console.warn('The site bundle could not start. Static homepage navigation is still available.', error);
    });
  </script>`;
  html = html.replace(entryTag, () => start);
  // Start the small logo before the module graph. The tiny event handler has
  // no dependencies and runs before stylesheets can block script execution.
  return html.replace('<header ', '<header data-early-home="true" ')
    .replace(preload, '')
    .replace(/<meta name="viewport"[^>]*>/, tag => tag + preload +
      '<style data-home-navigation>' + css + '</style><script data-home-navigation>' + script + '</script>');
}
