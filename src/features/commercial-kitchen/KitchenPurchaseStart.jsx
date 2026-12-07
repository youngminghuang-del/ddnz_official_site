import React from 'react';
import PurchaseHero from '../product-purchase/PurchaseHero.jsx';
import { kitchenPurchaseOverview } from './data/purchaseOverview.mjs';

const image = '/commercial-kitchen-media/kitchen-hero.webp';
const single = [
  { model: 'CK-129', image: '/images/product-series/ck-129-product-v2.webp', path: '/sourcing/commercial-coffee-machines-from-china/', key: 'coffee' },
  { model: 'HZB-50/AB', image: '/commercial-kitchen-media/ice-49-studio-v2.png', path: '/sourcing/commercial-ice-machines-from-china/', key: 'ice' },
];

export default function KitchenPurchaseStart({ locale = 'en' }) {
  const zh = locale === 'zh' || locale === 'zh-cn';
  const copy = kitchenPurchaseOverview[zh ? 'zh' : 'en'];
  const link = path => path.startsWith('#') || !zh ? path : `/zh-cn${path}`;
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
