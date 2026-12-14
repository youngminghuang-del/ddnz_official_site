import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';
import { navigationStyles } from './lib/site-shell-styles.mjs';

const dist = path.resolve('dist');
const manifest = JSON.parse(await readFile(path.join(dist, '.vite/manifest.json'), 'utf8'));
const navigation = navigationStyles(manifest, dist);
const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([, url]) => new URL(url).pathname)
  .filter(route => /^(?:\/(?:zh-cn|ru|fr|es|ar|pt|tr|th|vi|ja|ko))?\/insights\/$/.test(route));

const { metafile } = await build({
  entryPoints: { 'insights-controls': 'src/features/insights/bootstrap.tsx' },
  outdir: path.join(dist, 'assets'),
  entryNames: '[name]-[hash]',
  format: 'esm',
  jsx: 'automatic',
  bundle: true,
  minify: true,
  metafile: true,
  define: { 'process.env.NODE_ENV': '"production"' },
});
const [script] = Object.keys(metafile.outputs);
const controlsUrl = '/' + path.relative(dist, script).split(path.sep).join('/');

for (const route of routes) {
  const file = path.join(dist, route, 'index.html');
  const html = await readFile(file, 'utf8');
  const appScript = /<script type="module" crossorigin src="(\/assets\/index-[^"]+\.js)"><\/script>/;
  const entry = html.match(appScript)?.[1];
  if (!entry || !html.includes('data-insights-interaction="static"') || !html.includes('data-insights-data="true"')) {
    throw new Error(`Missing Insights controls or application entry on ${route}`);
  }
  // Start the route's interaction before requesting the full site. The timeout also
  // lets the normal route take over if the small script stalls on a degraded network.
  const styles = navigation.filter(file => !html.includes(`href="/${file}"`))
    .map(file => `<link rel="stylesheet" href="/${file}">`).join('\n');
  const startup = `${styles}<link rel="modulepreload" href="${controlsUrl}" crossorigin><script type="module">
const launch = () => import(${JSON.stringify(entry)});
const fallback = setTimeout(launch, 5000);
import(${JSON.stringify(controlsUrl)})
  .then(({startInsightsControls}) => startInsightsControls())
  .catch(error => console.error('Insights controls could not be started.', error))
  .finally(() => { clearTimeout(fallback); void launch(); });
</script>`;
  const output = html
    .replace(/<link\b[^>]*rel="modulepreload"[^>]*>\s*/g, '')
    .replace(appScript, () => startup);
  await writeFile(file, output);
}

console.log(`Insights controls prepared for ${routes.length} prerendered pages.`);
