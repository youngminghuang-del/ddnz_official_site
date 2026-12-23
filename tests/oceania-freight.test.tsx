import test from 'node:test';
import assert from 'node:assert/strict';
import {renderToStaticMarkup} from 'react-dom/server';
import {AustraliaQuotes, AustraliaEnquiry, MelbourneArrival, AucklandFurniture} from '../src/features/freight/candidate-markets/OceaniaFreight';
import {candidateInfo, candidateQuoteDestination} from '../src/features/freight/candidate-markets/model';
import {countryGatewayLabels} from '../src/features/freight/countryGatewayData';

for (const locale of ['zh','en'] as const) {
  test(`Australian enquiries separate Sydney, Melbourne and Perth in ${locale}`, () => {
    const name = candidateInfo('australia',locale).name;
    assert.equal(candidateQuoteDestination('australia',locale,name),name);
    const html = renderToStaticMarkup(<>
      <AustraliaQuotes locale={locale}/>
      <AustraliaEnquiry locale={locale} topic="port"/>
      <AustraliaEnquiry locale={locale} topic="customs"/>
      <MelbourneArrival locale={locale}/>
    </>);
    const entries = contexts(html);
    assert.equal(entries.size,7);
    const perth = entries.get('perth-warehouse');
    assert.equal(perth.deliveryScope, 'warehouse');
    assert.match(perth.destinationText, /珀斯.*弗里曼特尔港|Perth.*Fremantle/);
    assert.doesNotMatch(perth.notes, /悉尼|墨尔本|Sydney|Melbourne/);
    assert.match(candidateInfo('australia',locale).title, /珀斯|Perth/);
    for(const id of ['melbourne-consolidation','melbourne-local','melbourne-storage']) {
      const destination = entries.get(id).destinationText;
      assert.match(destination,/墨尔本|Melbourne/);
      assert.doesNotMatch(destination,/Sydney|悉尼/);
    }
    assert.equal(entries.get('sydney-port').deliveryScope,'terminal');
    assert.equal(entries.get('sydney-port').shipmentType,'FCL');
    assert.equal(entries.get('sydney-warehouse').deliveryScope,'door');
    assert.equal(entries.get('australia-clearance').destinationText,name);
    assert.equal(countryGatewayLabels('australia',locale).ports.length,3);
  });
  test(`Auckland furniture options carry buyer intent without inventing buyer dimensions in ${locale}`, () => {
    const html = renderToStaticMarkup(<AucklandFurniture locale={locale}/>);
    const entries = contexts(html);
    assert.equal(entries.size,2);
    assert.match(html,/2\.88/);
    for(const type of ['LCL','FCL']) {
      const ctx = entries.get('auckland-'+type.toLowerCase());
      assert.equal(ctx.shipmentType,type);
      assert.equal(ctx.deliveryScope,'warehouse');
      assert.match(ctx.destinationText,/奥克兰|Auckland/);
      assert.doesNotMatch(ctx.notes,/2\.88/);
    }
  });
}
function contexts(html: string) {
  return new Map([...html.matchAll(/data-sea-delivery-quote="([^"]+)"[^>]+data-quote-context="([^"]+)"/g)]
    .map(([,id,raw]) => [id, JSON.parse(raw.replaceAll('&quot;','"').replaceAll('&amp;','&'))] as const));
}

for (const locale of ['es','fr','pt','tr','ru','ar','ja','ko','th','vi'] as const) {
  test('Localised destinations and shipment scopes in ' + locale, () => {
    const au = renderToStaticMarkup(<><AustraliaQuotes locale={locale}/><MelbourneArrival locale={locale}/></>);
    const nz = renderToStaticMarkup(<AucklandFurniture locale={locale}/>);
    assert.ok(au.includes('/'+locale+'/shipping-from-china-to-new-zealand/'));
    assert.ok(nz.includes('/'+locale+'/shipping-from-china-to-australia/'));
    const quotes = contexts(au + nz);
    assert.equal(quotes.size, 7);
    for (const quote of quotes.values()) {
      assert.ok(quote.notes && quote.destinationText);
      assert.doesNotMatch(quote.notes, /2[.,]88/);
    }
    assert.equal(quotes.get('perth-warehouse').deliveryScope,'warehouse');
    assert.notEqual(quotes.get('perth-warehouse').destinationText,quotes.get('sydney-warehouse').destinationText);
    assert.equal(quotes.get('melbourne-storage').destinationText,quotes.get('melbourne-local').destinationText);
    assert.equal(quotes.get('auckland-lcl').shipmentType, 'LCL');
    assert.equal(quotes.get('auckland-fcl').shipmentType, 'FCL');
  });
}
