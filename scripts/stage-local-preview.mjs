import { cp, mkdir, mkdtemp, readFile, stat, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditDeploymentFiles } from './audit-deployment-files.mjs';
import { thaiRoutes } from '../src/features/thai-preview/routes.mjs';

// Documents can be cloud-synced on macOS. Keep the reviewed preview outside
// that folder so delayed conflict copies cannot enter a running preview.
const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const source = await auditDeploymentFiles({ projectRoot });
if (!source.ok) throw new Error('Preview staging refused: run the build and resolve its deployment inventory failures first.');

const previewRoot = await mkdtemp(path.join(os.tmpdir(), 'ddnz-preview-'));
const distDir = path.join(previewRoot, 'dist');
await cp(path.join(projectRoot, 'dist'), distDir, { recursive: true, errorOnExist: true, force: false });

// The local preview may use checked-in article exports whose card variants
// were generated on another checkout. Rebuild only missing variants from the
// staged originals without editing the article data or the source media.
async function restoreMissingCardVariants() {
  const dataFile = path.join(projectRoot, 'src', 'data', 'notionBlogData.json');
  const posts = JSON.parse(await readFile(dataFile, 'utf8'));
  const exists = file => stat(file).then(entry => entry.isFile(), () => false);
  const cardPattern = /^(\/images\/posts\/_cards\/[a-z0-9-]+-(480|960)\.webp) (480|960)w$/;
  for (const post of posts) {
    if (!post.listingThumbnailSrcSet || !post.thumbnailUrl) continue;
    const uri = new URL(post.thumbnailUrl, 'https://www.ddnzglobal.com');
    if (!['www.ddnzglobal.com', 'ddnzglobal.com'].includes(uri.hostname) || !uri.pathname.startsWith('/images/posts/')) continue;
    const original = path.resolve(distDir, '.' + decodeURIComponent(uri.pathname));
    if (!original.startsWith(distDir + path.sep) || !await exists(original)) continue;
    for (const item of post.listingThumbnailSrcSet.split(',')) {
      const match = cardPattern.exec(item.trim());
      if (!match || match[2] !== match[3]) continue;
      const output = path.join(distDir, match[1]);
      if (await exists(output)) continue;
      const width = Number(match[2]);
      await mkdir(path.dirname(output), { recursive: true });
      await sharp(original).rotate()
        .resize({ width, height: Math.round(width * 9 / 16), fit: 'cover', position: 'attention', withoutEnlargement: true })
        .webp({ quality: width === 480 ? 72 : 76, effort: 4 })
        .toFile(output);
    }
  }
}
await restoreMissingCardVariants();
const staged = await auditDeploymentFiles({ projectRoot, distDir });
if (!staged.ok) throw new Error(`Preview staging failed its inventory audit: ${JSON.stringify(staged.issues)}`);
const withThai = process.env.VITE_DDNZ_THAI_PREVIEW === '1' && process.env.VITE_DDNZ_THAI_RELEASE !== '1';
if (withThai) {
  const vite = JSON.parse(await readFile(path.join(distDir, '.vite/manifest.json'), 'utf8'));
  const entry = vite['index.html'];
  if (!entry?.file || !Object.values(vite).some(chunk => chunk.name === 'ThaiPreview')) {
    throw new Error('Thai preview staging requires the opt-in Thai build.');
  }

  const sitemap = await readFile(path.join(distDir, 'sitemap.xml'), 'utf8');
  for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const file = path.join(distDir, new URL(url).pathname, 'index.html');
    const html = await readFile(file, 'utf8');
    await writeFile(file, html.replace(/<html(?=[\s>])/i, '<html data-thai-preview="true"'));
  }

  const styles = (entry.css || []).map(file => `<link rel="stylesheet" href="/${file}">`).join('');
  const shell = `<!doctype html>
<html lang="th" data-thai-preview="true">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>DDNZ Global</title>
${styles}
<script type="module" src="/${entry.file}"></script>
</head>
<body><div id="root"></div></body>
</html>
`;
  for (const route of Object.values(thaiRoutes)) {
    const dir = path.join(distDir, route);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), shell, { flag: 'wx' });
  }
}

const manifest = {
  mode: 'local-preview-only',
  createdAt: new Date().toISOString(),
  projectRoot,
  distDir,
  ...(withThai ? { thaiPreviewRoutes: Object.values(thaiRoutes) } : {}),
  ...staged.summary,
};
await writeFile(path.join(previewRoot, 'preview-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(JSON.stringify(manifest, null, 2));
