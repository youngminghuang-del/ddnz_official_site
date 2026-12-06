import fs from 'node:fs';
import path from 'node:path';

export function navigationStyles(manifest, dist) {
  const chunks = Object.values(manifest);
  const navigation = chunks.find(chunk => chunk.name === 'SourcingHomepageNav')?.css ?? [];
  // Vite may place the shared brand stylesheet in a dependency chunk.
  const candidates = new Set([...navigation, ...chunks.flatMap(chunk => chunk.css ?? [])]);
  const brand = [...candidates].find(file =>
    fs.readFileSync(path.join(dist, file), 'utf8').includes('.ddnz-brand{--brand-width:'));
  if (!brand) throw new Error('Missing site navigation brand stylesheet');
  return [...new Set([...navigation, brand])];
}

export function freightShellStyles(manifest, dist) {
  const footer = Object.values(manifest).find(chunk => chunk.name === 'Footer')?.css;
  if (!footer?.length) throw new Error('Missing freight footer stylesheet');
  return [...new Set([...navigationStyles(manifest, dist), ...footer])];
}
