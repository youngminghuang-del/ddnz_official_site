import test from 'node:test';
import assert from 'node:assert/strict';
import {renderToStaticMarkup} from 'react-dom/server';
import {ThailandShippingPrices} from '../src/features/freight/candidate-markets/ThailandShippingPrices';
import {thailandPrices, thailandPriceCopy} from '../src/features/freight/candidate-markets/thailandPriceCopy';
import {TurkeyComparison,turkeyPlanning} from '../src/features/freight/candidate-markets/FreightCaseLinks';
import {calculate, examples} from '../src/features/landed-cost/calc.mjs';

test('Bangkok standard sea rate matches the calculator, with a one cubic metre minimum',()=>{
  const sea=thailandPrices.find(x=>x.id==='sea-ddp')!;
  assert.deepEqual(sea.prices,[790,990]);
  for(const volume of [0.3,1,1.2,2])
    assert.equal(calculate('th',{...examples.th,volume}).shipping,Math.max(volume,1)*sea.prices[0]);
});
for(const l of ['zh','en','th','es','fr','pt','ru','ar','tr','vi','ja','ko'] as const) test('Correct truck tariff and minimum in '+l,()=>{
  const services=thailandPriceCopy[l].services;
  const heavy=thailandPrices.find(x=>x.id==='road-heavy')!;
  const bulky=thailandPrices.find(x=>x.id==='road-bulky')!;
  assert.deepEqual(heavy.prices,[19,25]);
  assert.equal(heavy.unit,'weight');
  assert.deepEqual(bulky.prices,[1350,1550]);
  assert.equal(bulky.unit,'volume');
  assert.match(services['road-heavy'].timing,/30/);
  assert.doesNotMatch(services['road-bulky'].timing,/30/);
  const html=renderToStaticMarkup(<ThailandShippingPrices locale={l}/>);
  assert.equal((html.match(/data-thailand-shipping-price=/g)||[]).length,5);
  assert.equal((html.match(/land_door_delivery/g)||[]).length,2);
});
for(const l of ['zh','en','th','es','fr','pt','ru','ar','tr','vi','ja','ko'] as const) test('Kocaeli and Istanbul are separate enquiries in '+l,()=>{
  const copy=turkeyPlanning('turkey',l)!;
  assert.match(copy.plant,/Kocaeli|科贾埃利|Коджаэли|كوجالي|โคจาเอลี|コジャエリ|코자엘리/);
  assert.match(copy.city,/Istanbul|İstanbul|Estambul|Istambul|伊斯坦布尔|Стамбул|إسطنبول|อิสตันบูล|イスタンブール|이스탄불/);
  const html=renderToStaticMarkup(<TurkeyComparison prefix={l==='en'?'':'/'+(l==='zh'?'zh-cn':l)} copy={copy}/>);
  assert.equal((html.match(/data-tr-quote=/g)||[]).length,2);
  assert.ok(html.includes('china-turkiye-12-cbm-lcl-vs-20gp'));
});
