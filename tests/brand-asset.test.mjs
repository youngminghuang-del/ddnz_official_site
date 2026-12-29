import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stat } from 'node:fs/promises';
import sharp from 'sharp';
import { brandAsset } from '../src/components/brandAsset.mjs';

test('Lossless WebP and PNG contain the approved horizontal logo at source resolution', async () => {
  const original = await sharp('public/images/brand/ddnz-approved-combination.png')
    .extract({ left: 665, top: 678, width: 815, height: 166 }).raw().toBuffer();
  for (const src of [brandAsset.webp, brandAsset.png]) {
    const file = 'public' + src;
    const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
    assert.equal(info.width, brandAsset.width);
    assert.equal(info.height, brandAsset.height);
    assert.ok(data.equals(original), src + ' changed artwork pixels');
    assert.ok((await stat(file)).size < 150_000, src + ' exceeds logo size budget');
  }
});
