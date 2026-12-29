import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { lclCover } from '../src/features/freight/lclCover';
import LclService from '../src/features/freight/LclService';
import { lclServiceCopy } from '../src/features/freight/lclServiceCopy';

for (const locale of ['en','zh','ru','fr','es','ar','pt','tr','th','vi','ja','ko'] as const) {
  test('LCL service and freight inquiry in ' + locale, () => {
    const p = locale === 'en' ? '' : locale === 'zh' ? '/zh-cn' : '/' + locale;
    const c = lclServiceCopy(locale);
    const html = renderToStaticMarkup(<LclService locale={locale} />);
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert.ok(html.includes('class="gulf-hero"'));
    assert.equal(html.includes('dir="rtl"'), locale === 'ar');
    assert.equal(c.fit.length, 3);
    assert.equal(c.stages.length, 3);
    assert.equal(c.photos.length, 3);
    assert.equal(c.errors.length, 2);
    assert.ok(c.questions.length >= 2);
    for (const items of [c.fit,c.stages,c.photos,c.errors,c.questions]) {
      for (const pair of items) assert.ok(pair.length === 2 && pair.every(v => v.trim().length));
    }
    const images = Array.from(html.matchAll(/<img[^>]*src="([^"]+)"/g), m => m[1]);
    assert.equal(images.length, 6);
    assert.equal(images[0], lclCover.original);
    assert.ok(html.includes(`<source type="image/webp" srcSet="${lclCover.srcSet}" sizes="${lclCover.sizes}"`));
    assert.ok(html.includes(`<a href="${lclCover.original}" target="_blank"`));
    assert.ok(!html.includes(`rel="preload" as="image" href="${lclCover.original}"`));
    assert.equal(new Set(images).size, 6);
    for (const image of images) assert.ok(html.includes('href="' + image + '"'));
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes('id="' + id + '"'));
    const links = Array.from(html.matchAll(/<a [^>]+>/g), m => m[0]);
    const quotes = links.filter(link => link.includes('lcl_shipping'));
    assert.equal(quotes.length, 2);
    for (const link of quotes) {
      assert.ok(link.includes('href="' + p + '/get-a-quote/"'));
      const data = JSON.parse(link.match(/data-quote-context="([^"]+)"/)![1].replaceAll('&quot;', '"'));
      assert.equal(data.freightRoute, '1');
      assert.equal(data.shipmentType, 'LCL');
      assert.equal(data.freightPreference, 'Sea');
      assert.equal(data.deliveryScope, undefined);
    }
    assert.ok(html.includes(p+'/services/ddp-shipping-from-china/#delivery-scope'));
    assert.ok(html.includes(p+'/sourcing-services/consolidation-export/'));
    assert.equal(html.includes('id="related-reading"'), locale === 'es');
  });
}
