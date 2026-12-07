import { journeyCopy } from '../product-purchase/journey-copy.mjs';
import { vietnameseHomePath } from '../vietnamese-preview/homeLocale';
import { localizedProductPath } from '../../lib/productLocalization.mjs';
import React from 'react';
import PurchaseHero from '../product-purchase/PurchaseHero.jsx';
import { kitchenPurchaseOverview } from './data/purchaseOverview.mjs';

const image = '/commercial-kitchen-media/kitchen-hero.webp';
const single = [
  { model: 'CK-129', image: '/images/product-series/ck-129-product-v2.webp', path: '/sourcing/commercial-coffee-machines-from-china/', key: 'coffee' },
  { model: 'HZB-50/AB', image: '/commercial-kitchen-media/ice-49-studio-v2.png', path: '/sourcing/commercial-ice-machines-from-china/', key: 'ice' },
];

export default function KitchenPurchaseStart({ locale = 'en' }) {
  const t = journeyCopy(locale, 'kitchen');
  const { en, zh } = kitchenPurchaseOverview;
  const group = (name, keys) => keys.map((key,index)=>t(key,en[name][index],zh[name][index]));
  const copy = {
    heading:t('kitchenTitle',en.heading,zh.heading),intro:t('kitchenIntro',en.intro,zh.intro),
    image:t('kitchenImage',en.image,zh.image),pathsLabel:t('kitchenPaths',en.pathsLabel,zh.pathsLabel),
    area:en.area.map(([title,note,path],index)=>[
      t(['projectTask','dealerTask','singleTask'][index],title,zh.area[index][0]),
      t(['projectTaskNote','dealerTaskNote','singleTaskNote'][index],note,zh.area[index][1]),path,
    ]),
    project:group('project',['projectHeading','projectNote','projectPrep','projectAction']),
    dealer:group('dealer',['dealerHeading','dealerNote','dealerPrep','dealerAction']),
    individual:group('individual',['singleHeading','singleNote','coffeeCompare','iceCompare','allModels']),
    coffee:group('coffee',['coffeeModel','coffeeSpec','coffeeCheck']),
    ice:group('ice',['iceModel','iceSpec','iceCheck']),
  };
  const link = path => path.startsWith('#') ? path : locale==='vi' ? vietnameseHomePath(path) : localizedProductPath(path,locale);
  const briefs = [
    [copy.project, `${link(copy.area[0][2])}#buyer-brief`],
    [copy.dealer, `${link(copy.area[1][2])}#dealer-starter-plans`],
  ];
  return <div className="purchase-start purchase-start-kitchen wrap">
    <PurchaseHero title={copy.heading} description={copy.intro} image={image} caption={copy.image}>
      <nav className="purchase-tasks" aria-label={copy.pathsLabel}>
        {copy.area.map(([title, description, path]) => <a key={path} href={link(path)} data-discovery-link="kitchen-journey">
          <span><strong>{title}</strong><small>{description}</small></span><span aria-hidden="true">{path.startsWith('#') ? '↓' : '→'}</span>
        </a>)}
      </nav>
    </PurchaseHero>
    <div className="purchase-briefs">
      {briefs.map(([[title, useCase, preparation, action], href]) => <section key={href}>
        <h2>{title}</h2><p>{useCase}</p><p>{preparation}</p>
        <a className="purchase-text-link" href={href} data-discovery-link="kitchen-journey">{action} <span aria-hidden="true">→</span></a>
      </section>)}
    </div>
    <section className="purchase-single" id="single-equipment" aria-labelledby="purchase-single-heading">
      <h2 id="purchase-single-heading">{copy.individual[0]}</h2><p>{copy.individual[1]}</p>
      <div className="purchase-single-grid">
        {single.map((item, index) => <article key={item.model}>
          <img src={item.image} width="146" height="112" loading="lazy" alt={`${item.model} ${copy[item.key][0]}`} />
          <div><h3>{copy[item.key][0]}</h3><p><bdi>{item.model}</bdi> · {copy[item.key][1]}</p><p>{copy[item.key][2]}</p>
            <a className="purchase-text-link" href={link(item.path)} data-discovery-link="kitchen-category">{copy.individual[index + 2]} <span aria-hidden="true">→</span></a>
          </div>
        </article>)}
      </div>
      <a className="purchase-text-link" href="#commercial-kitchen-equipment">{copy.individual[4]} <span aria-hidden="true">↓</span></a>
    </section>
  </div>;
}
