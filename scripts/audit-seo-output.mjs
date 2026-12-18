import { toolPath, languages as costLanguages } from '../src/features/landed-cost/links.mjs';
import { eastAsiaSiteBases, eastAsiaSitePath } from '../src/features/east-asia-site/routes.mjs';
import { lanePaths, usLaneRoute, usLocalePath } from '../src/features/freight/us-lanes/routes.mjs';
import { isVietnameseReleaseEnabled, vietnameseImplementedRoutes } from '../src/features/vietnamese-preview/routes.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { localizableProductPaths, productContentLanguages, localizedProductPath, productAlternates } from '../src/lib/productLocalization.mjs';
import { thaiRoutes } from '../src/features/thai-preview/routes.mjs';
import { legacyIndexRedirects } from '../src/lib/retiredRoutes.mjs';

const projectRoot = process.cwd();
const distDir = path.join(projectRoot, 'dist');
const sitemapPath = path.join(distDir, 'sitemap.xml');
const localePrefixes = ['zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr', 'id', 'pl', 'th', 'vi', 'ja', 'ko'];
const expectedLanguage = { 'zh-cn': 'zh-CN', ru: 'ru', fr: 'fr', es: 'es', ar: 'ar', pt: 'pt', tr: 'tr', id: 'id', pl: 'pl', th: 'th', vi: 'vi', ja: 'ja', ko: 'ko' };
const expectedLocalizedFaqQuestion = {
  pt: 'Como encontrar e verificar um fornecedor confiável na China antes de pagar o sinal?',
  tr: 'Kapora ödemeden önce güvenilir bir Çin tedarikçisini nasıl bulup doğrularım?',
};
const expectedStaticRedirects = new Map([
  ['commercial-kitchen', '/sourcing/commercial-kitchen-equipment-from-china/'],
  ['audio-speakers', '/sourcing/audio-speakers-from-china/'],
  ['mobile-accessories', '/sourcing/mobile-accessories-from-china/'],
  ['outdoor-products', '/sourcing/outdoor-products-from-china/'],
  ...Object.entries(legacyIndexRedirects).map(([from, to]) => [from.slice(1, -1), to]),
]);
const localizedProductRoutes = localizableProductPaths.flatMap(route => productContentLanguages.map(locale => localizedProductPath(route, locale)));
const requiredStaticH1Paths = new Set(['/fr/', '/ru/insights/', ...localizedProductRoutes, ...Object.values(thaiRoutes), ...vietnameseImplementedRoutes]);
const englishOnlyScreenProtectorPaths = new Set();

const failures = [];
const notices = [];

const read = (filePath) => fs.readFileSync(filePath, 'utf8');
const matchAll = (source, pattern) => [...source.matchAll(pattern)].map((match) => match[1]);
const isFinalIndexableUrl = (absoluteUrl) => {
  const url = new URL(absoluteUrl);
  return url.origin === 'https://www.ddnzglobal.com'
    && !url.search
    && !url.hash
    && (url.pathname === '/' || url.pathname.endsWith('/'));
};

if (!fs.existsSync(sitemapPath)) {
  throw new Error('dist/sitemap.xml is missing. Run the production build first.');
}

const sitemap = read(sitemapPath);
const urls = matchAll(sitemap, /<loc>([^<]+)<\/loc>/g);
const sitemapAlternates = matchAll(sitemap, /<xhtml:link\s+[^>]*href="([^"]+)"\s*\/>/g);
const thaiRelease = process.env.VITE_DDNZ_THAI_RELEASE === '1';
const thaiAlternates = new Map();
const vietnameseAlternates = new Map();
const alternateEntries = new Map();
const eastAsiaAlternates = new Map();
for (const [, entry] of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
  if (!loc) continue;
  const cluster = Object.fromEntries([...entry.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
    .map(([, language, href]) => [language, href]));
  alternateEntries.set(loc, cluster);
}

function verifyLanguageGroups(routes, language, enabled, result) {
  for (const route of routes) {
    const url = 'https://www.ddnzglobal.com' + route;
    const cluster = alternateEntries.get(url);
    if (!enabled) {
      if (cluster) failures.push(`${route}: ${language} route present in the default sitemap`);
      continue;
    }
    if (!cluster || cluster[language] !== url || !cluster['x-default'] || new Set(Object.values(cluster)).size < 3) {
      failures.push(`${route}: missing the ${language} group with two existing source languages`);
      continue;
    }
    for (const href of new Set(Object.values(cluster))) {
      const equivalent = alternateEntries.get(href);
      if (!equivalent || Object.keys(equivalent).length !== Object.keys(cluster).length ||
          Object.entries(cluster).some(([code, target]) => equivalent[code] !== target)) {
        failures.push(`${href}: hreflang set differs from the ${language} group in the sitemap`);
      }
      result.set(href, cluster);
    }
  }
}

verifyLanguageGroups(Object.values(thaiRoutes), 'th', thaiRelease, thaiAlternates);
verifyLanguageGroups(vietnameseImplementedRoutes, 'vi', isVietnameseReleaseEnabled(), vietnameseAlternates);
// Chicago uses the shared ten-language freight renderer, rather than the dedicated locale shells.
verifyLanguageGroups(['/th/shipping-from-china-to-chicago/'], 'th', true, thaiAlternates);
verifyLanguageGroups(['/vi/shipping-from-china-to-chicago/'], 'vi', true, vietnameseAlternates);
verifyLanguageGroups(Object.values(lanePaths).map(path => usLocalePath('th', path)), 'th', true, thaiAlternates);
verifyLanguageGroups(Object.values(lanePaths).map(path => usLocalePath('vi', path)), 'vi', true, vietnameseAlternates);
for (const l of Object.keys(costLanguages)) {
  requiredStaticH1Paths.add(toolPath(l));
  const group = alternateEntries.get('https://www.ddnzglobal.com'+toolPath(l));
  if (group?.[l] !== 'https://www.ddnzglobal.com'+toolPath(l) || Object.keys(group).length !== 13)
    failures.push('Missing landed-cost alternate for '+l);
}
verifyLanguageGroups([toolPath('th')], 'th', true, thaiAlternates);
verifyLanguageGroups([toolPath('vi')], 'vi', true, vietnameseAlternates);
const nativeEastAsiaPaths = ['/ja/shipping-from-china-to-japan/', '/ko/shipping-from-china-to-south-korea/'];
verifyLanguageGroups(nativeEastAsiaPaths.slice(0, 1), 'ja', true, eastAsiaAlternates);
verifyLanguageGroups(nativeEastAsiaPaths.slice(1), 'ko', true, eastAsiaAlternates);
for (const locale of ['ja', 'ko']) {
  const routes = eastAsiaSiteBases.map(base => eastAsiaSitePath(locale,base));
  for (const route of routes) requiredStaticH1Paths.add(route);
  verifyLanguageGroups(routes,locale,true,eastAsiaAlternates);
}
for (const pathname of nativeEastAsiaPaths) requiredStaticH1Paths.add(pathname);
for (const url of urls) {
  const pathname = new URL(url).pathname;
  if (pathname.endsWith('/shipping-from-china-to-chicago/') || usLaneRoute(pathname)) requiredStaticH1Paths.add(pathname);
}


for (const [loc, cluster] of alternateEntries) {
  if (!loc || !new URL(loc).pathname.startsWith('/th/blog/')) continue;
  if (!thaiRelease) {
    failures.push(`${loc}: Thai article present in the default sitemap`);
    continue;
  }
  if (cluster.th !== loc || !cluster['x-default']) {
    failures.push(`${loc}: Thai article missing its self or x-default alternate`);
  }
  for (const href of Object.values(cluster)) {
    if (!urls.includes(href) || !new URL(href).pathname.includes('/blog/')) {
      failures.push(`${loc}: Thai article alternate is not a published article: ${href}`);
    } else {
      thaiAlternates.set(href, cluster);
    }
  }
}

const duplicateUrls = urls.filter((url, index) => urls.indexOf(url) !== index);

if (duplicateUrls.length) failures.push(`Duplicate sitemap URLs: ${[...new Set(duplicateUrls)].join(', ')}`);
urls.filter((url) => !isFinalIndexableUrl(url)).forEach((url) => failures.push(`Sitemap URL is not a final trailing-slash URL: ${url}`));
sitemapAlternates.filter((url) => !isFinalIndexableUrl(url)).forEach((url) => failures.push(`Sitemap hreflang is not a final trailing-slash URL: ${url}`));

for (const absoluteUrl of urls) {
  const url = new URL(absoluteUrl);
  const relative = url.pathname.replace(/^\/+|\/+$/g, '');
  const htmlPath = relative ? path.join(distDir, relative, 'index.html') : path.join(distDir, 'index.html');
  if (!fs.existsSync(htmlPath)) {
    failures.push(`Sitemap target missing: ${url.pathname}`);
    continue;
  }

  const html = read(htmlPath);
  const canonicals = matchAll(html, /<link\s+rel="canonical"\s+href="([^"]+)"\s*\/?>(?:\s*)/gi);
  if (canonicals.length !== 1) failures.push(`${url.pathname}: expected 1 canonical, found ${canonicals.length}`);
  if (canonicals[0] && canonicals[0] !== absoluteUrl) {
    failures.push(`${url.pathname}: canonical ${canonicals[0]} does not match sitemap ${absoluteUrl}`);
  }
  if (canonicals[0] && !isFinalIndexableUrl(canonicals[0])) {
    failures.push(`${url.pathname}: canonical is not a final trailing-slash URL`);
  }

  const languageSegments = relative.split('/');
  const locale = localePrefixes.includes(languageSegments[0]) ? languageSegments[0] : 'en';
  const expectedLang = url.pathname === '/pt/shipping-from-china-to-brazil/' ? 'pt-BR' : locale === 'en' ? 'en' : expectedLanguage[locale];
  const htmlLang = html.match(/<html\s+[^>]*lang="([^"]+)"/i)?.[1];
  if (htmlLang !== expectedLang) failures.push(`${url.pathname}: html lang is ${htmlLang || 'missing'}, expected ${expectedLang}`);
  const htmlDir = html.match(/<html\s+[^>]*dir="([^"]+)"/i)?.[1];
  if (locale === 'ar' && htmlDir !== 'rtl') failures.push(`${url.pathname}: Arabic page is missing dir="rtl"`);
  if (locale !== 'ar' && htmlDir === 'rtl') failures.push(`${url.pathname}: non-Arabic page incorrectly uses dir="rtl"`);

  const alternates = [...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"\s*\/?>(?:\s*)/gi)]
    .map((match) => ({ language: match[1], href: match[2] }));
  const thaiCluster = thaiAlternates.get(absoluteUrl);
  const vietnameseCluster = vietnameseAlternates.get(absoluteUrl);
  const cluster = eastAsiaAlternates.get(absoluteUrl) || vietnameseCluster || thaiCluster;
  if (cluster) {
    if (alternates.length !== Object.keys(cluster).length) failures.push(`${url.pathname}: HTML and sitemap alternate counts differ`);
    for (const [language, href] of Object.entries(cluster)) {
      if (!alternates.some(item => item.language === language && item.href === href)) {
        failures.push(`${url.pathname}: missing reciprocal ${language} alternate ${href}`);
      }
    }
  }
  for (const [language, registered] of [['th', thaiCluster], ['vi', vietnameseCluster]]) {
    if (!registered && alternates.some(item => item.language === language)) {
      failures.push(`${url.pathname}: ${language} alternate has no equivalent published page`);
    }
  }
  const duplicateLanguages = alternates
    .map((alternate) => alternate.language)
    .filter((language, index, all) => all.indexOf(language) !== index);
  if (duplicateLanguages.length) failures.push(`${url.pathname}: duplicate hreflang ${[...new Set(duplicateLanguages)].join(', ')}`);
  if (englishOnlyScreenProtectorPaths.has(url.pathname) && alternates.length) {
    failures.push(`${url.pathname}: English-only page must not advertise untranslated alternates`);
  }
  if (!englishOnlyScreenProtectorPaths.has(url.pathname) && !alternates.some((alternate) => alternate.language === 'x-default')) {
    failures.push(`${url.pathname}: missing x-default alternate`);
  }
  if (!englishOnlyScreenProtectorPaths.has(url.pathname) && !alternates.some((alternate) => alternate.href === absoluteUrl)) {
    failures.push(`${url.pathname}: hreflang cluster is missing the self-referencing URL`);
  }
  alternates
    .filter((alternate) => !isFinalIndexableUrl(alternate.href))
    .forEach((alternate) => failures.push(`${url.pathname}: hreflang ${alternate.language} is not a final trailing-slash URL`));

  if (localizedProductRoutes.includes(url.pathname)) {
    const expected = productAlternates(url.pathname);
    const nativeCount = ['ja','ko'].filter(language => eastAsiaAlternates.get(absoluteUrl)?.[language]).length;
    if (alternates.length !== expected.length + 1 + Number(Boolean(thaiCluster)) + Number(Boolean(vietnameseCluster)) + nativeCount) {
      failures.push(`${url.pathname}: expected the original language cluster plus the registered releases and x-default`);
    }
    for (const alternate of expected) {
      if (!urls.includes(alternate.href)) failures.push(`${url.pathname}: translated alternate missing from sitemap: ${alternate.href}`);
      if (!alternates.some(item => item.language === alternate.hrefLang && item.href === alternate.href)) failures.push(`${url.pathname}: missing or incorrect ${alternate.hrefLang} alternate`);
    }
    if (!alternates.some(item => item.language === 'x-default' && item.href === expected[0].href)) failures.push(`${url.pathname}: x-default must use matching English page`);
  }

  if (requiredStaticH1Paths.has(url.pathname) || englishOnlyScreenProtectorPaths.has(url.pathname)) {
    const h1Count = (html.match(/<h1\b/gi) || []).length;
    if (h1Count !== 1) failures.push(`${url.pathname}: expected exactly 1 static H1, found ${h1Count}`);
  }

  const descriptions = matchAll(html, /<meta\s+name="description"\s+content="([^"]*)"\s*\/?>(?:\s*)/gi);
  const minimumDescriptionLength = locale === 'zh-cn' ? 20 : 40;
  if (descriptions.length !== 1 || descriptions[0].trim().length < minimumDescriptionLength) {
    failures.push(`${url.pathname}: missing or thin meta description`);
  }

  const jsonLdBlocks = matchAll(html, /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi);
  for (const [index, jsonLd] of jsonLdBlocks.entries()) {
    try {
      JSON.parse(jsonLd);
    } catch (error) {
      failures.push(`${url.pathname}: invalid JSON-LD block ${index + 1}: ${error.message}`);
    }
  }
  if (!jsonLdBlocks.length) notices.push(`${url.pathname}: no static JSON-LD block`);

  if ((locale === 'pt' || locale === 'tr') && languageSegments.length === 1) {
    const homepageSchemaSource = html.match(
      /<script[^>]+id="schema-jsonld-static-home"[^>]*>([\s\S]*?)<\/script>/i,
    )?.[1];
    if (!homepageSchemaSource) {
      failures.push(`${url.pathname}: localized homepage schema is missing`);
    } else {
      const homepageSchema = JSON.parse(homepageSchemaSource);
      const faqSchema = homepageSchema['@graph']?.find((entry) => entry['@type'] === 'FAQPage');
      if (faqSchema?.inLanguage !== locale) {
        failures.push(`${url.pathname}: FAQ schema language is ${faqSchema?.inLanguage || 'missing'}, expected ${locale}`);
      }
      if (faqSchema?.mainEntity?.length !== 11) {
        failures.push(`${url.pathname}: FAQ schema should contain 11 visible questions`);
      }
      if (faqSchema?.mainEntity?.[0]?.name !== expectedLocalizedFaqQuestion[locale]) {
        failures.push(`${url.pathname}: FAQ schema does not use the visible ${locale} copy`);
      }
    }
  }
}

let redirectPagesChecked = 0;
for (const [sourcePath, targetPath] of expectedStaticRedirects) {
  const htmlPath = path.join(distDir, sourcePath, 'index.html');
  const targetUrl = `https://www.ddnzglobal.com${targetPath}`;
  const targetInSitemap = urls.includes(targetUrl);
  const offlineCmsTarget = process.env.npm_lifecycle_event === 'build:preview'
    && Object.hasOwn(legacyIndexRedirects, `/${sourcePath}/`) && !targetInSitemap;
  if (offlineCmsTarget && !fs.existsSync(htmlPath)) continue;
  redirectPagesChecked++;
  if (!fs.existsSync(htmlPath)) {
    failures.push(`Static alias redirect missing: /${sourcePath}`);
    continue;
  }

  const html = read(htmlPath);
  if (urls.includes(`https://www.ddnzglobal.com/${sourcePath}/`)) failures.push(`Redirect source appears in sitemap: /${sourcePath}/`);
  if (!targetInSitemap) failures.push(`Redirect target is absent from sitemap: ${targetPath}`);
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
  const robots = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1];
  const refresh = html.match(/<meta\s+http-equiv="refresh"\s+content="([^"]+)"/i)?.[1];
  if (canonical !== targetUrl) failures.push(`/${sourcePath}: redirect canonical is ${canonical || 'missing'}`);
  if (robots !== 'noindex,follow') failures.push(`/${sourcePath}: redirect robots is ${robots || 'missing'}`);
  if (refresh !== `0;url=${targetPath}`) failures.push(`/${sourcePath}: redirect refresh target is ${refresh || 'missing'}`);
  if (!html.includes(`location.replace(${JSON.stringify(targetPath)}+location.search+location.hash)`)) {
    failures.push(`/${sourcePath}: same-origin JavaScript redirect must preserve query and fragment`);
  }
}

const summary = {
  sitemapUrls: urls.length,
  htmlPagesChecked: urls.length,
  redirectPagesChecked,
  failures: failures.length,
  notices: notices.length,
};

console.log(JSON.stringify(summary, null, 2));
if (notices.length) console.log(`Notices:\n- ${notices.join('\n- ')}`);
if (failures.length) {
  console.error(`Failures:\n- ${failures.join('\n- ')}`);
  process.exitCode = 1;
}
