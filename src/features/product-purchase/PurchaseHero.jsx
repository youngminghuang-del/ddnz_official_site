import React from 'react';

export default function PurchaseHero({ title, description, image, caption, children, media = null }) {
  return <header className="purchase-hero">
    <div className="purchase-hero-copy">
      <h1>{title}</h1>
      <p className="purchase-hero-description">{description}</p>
      {children}
    </div>
    {media ?? <figure className="purchase-hero-media">
      <img src={image} alt={caption} width="780" height="570" fetchPriority="high" />
      <figcaption>{caption}</figcaption>
    </figure>}
  </header>;
}
