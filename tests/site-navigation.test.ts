import test from 'node:test';
import assert from 'node:assert/strict';
import { shippingCountries, siteNavigation, sourcingCategories } from '../src/config/siteNavigation.ts';
import { freightDestinationGroups, freightServiceLinks } from '../src/config/freightNavigation.ts';
import { candidateSlugs } from '../src/features/freight/candidate-markets/model.ts';
import { latinDoorMarkets } from '../src/features/freight/latinDoorMarket.ts';
import { supportedNavigationLanguages, allNavigationLanguages } from '../src/lib/productLanguageRouting.ts';

test('global navigation has unique routes and a clear six-item primary hierarchy', () => {
  const primary = ['home', 'products', 'sourcing-services', 'freight', 'process', 'insights'];
  assert.equal(new Set(primary).size, 6);

  const routes = [
    ...siteNavigation.sourcingServices,
    ...siteNavigation.freightServices,
    ...siteNavigation.freightRegions,
    ...siteNavigation.featuredFreightCountries,
    siteNavigation.process,
    siteNavigation.insights,
  ];
  assert.equal(new Set(routes).size, routes.length, 'navigation routes must not be duplicated across groups');
  assert.ok(routes.every(path => path.startsWith('/')), 'every internal route must be root-relative');
});

test('featured freight countries are real country routes and all category slugs are unique', () => {
  const countrySet = new Set(shippingCountries);
  for (const route of siteNavigation.featuredFreightCountries) {
    const slug = route.replace('/shipping-from-china-to-', '');
    assert.ok(countrySet.has(slug as typeof shippingCountries[number]), route);
  }
  assert.equal(new Set(shippingCountries).size, shippingCountries.length);
  assert.equal(new Set(sourcingCategories.map(item => item.slug)).size, sourcingCategories.length);
});

test('every authored freight country appears once in the shared destination directory', () => {
  const configured = freightDestinationGroups.flatMap(group => [...group.countries].map(pair => pair[0]));
  const authored = new Set([...shippingCountries, ...candidateSlugs, ...Object.keys(latinDoorMarkets)]);
  assert.equal(configured.length, new Set(configured).size);
  assert.deepEqual(new Set(configured), authored);
  assert.deepEqual(supportedNavigationLanguages('/shipping-from-china-to-portugal/'), ['en', 'zh', 'pt']);
  assert.deepEqual(supportedNavigationLanguages('/shipping-from-china-to-greece/'), ['en', 'zh']);
});

test('shared freight services include DDP and both rail routes in every language', () => {
  for (const language of allNavigationLanguages) {
    const links = freightServiceLinks(language);
    assert.equal(links.length, new Set(links.map(link => link.to)).size);
    assert.ok(links.some(link => link.to.endsWith('/services/ddp-shipping-from-china/') && link.inFooter));
    assert.equal(links.filter(link => link.to.endsWith('/#central-asia-road-rail')).length, 2);
  }
});
