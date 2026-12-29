// Run with node scripts/build-brand-assets.mjs when the approved board changes.
// Export the exact CSS viewport. Do not scale, recolor or redraw the lettering.
import sharp from 'sharp';
import { brandAsset } from '../src/components/brandAsset.mjs';

const board = sharp('public/images/brand/ddnz-approved-combination.png');
const logo = board.extract({ left: 665, top: 678, width: brandAsset.width, height: brandAsset.height });
await Promise.all([
  logo.clone().webp({ lossless: true, effort: 6 }).toFile('public' + brandAsset.webp),
  logo.clone().png({ compressionLevel: 9, adaptiveFiltering: true }).toFile('public' + brandAsset.png),
]);
