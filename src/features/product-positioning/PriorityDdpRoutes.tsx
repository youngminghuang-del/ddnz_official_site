import { ArrowRight } from 'lucide-react';
import { lanes, ddpCopy, type DdpLocale } from './priorityDdpCopy';
import './priority-ddp.css';

const photos = {
  australia: 'foshan-wood-furniture-shipping-sydney-documents/delivery-truck-tail-lift-at-ground-level.webp',
  'new-zealand': 'foshan-furniture-auckland-container-unpacking/warehouse-forklift-container-devanning.jpg',
  thailand: 'guangzhou-shaxi-kitchenware-thailand-lcl-duty-paid/warehouse-carton-check-and-measurement.webp',
};

function destination(locale: DdpLocale, country: typeof lanes[number]) {
  const prefix = locale === 'en' ? '' : locale === 'zh' ? '/zh-cn' : '/' + locale;
  return prefix + '/shipping-from-china-to-' + country + '/';
}

export function DdpMenu({ locale, close }: { locale: DdpLocale; close?: () => void }) {
  const copy = ddpCopy[locale];
  return <div className="ddp-menu" role="group" aria-label={copy.menu}>
    <strong>{copy.menu}</strong>
    {lanes.map(country => <a key={country} data-native-navigation onClick={close} href={destination(locale, country)}>
      {copy.destinations[country][0]}<ArrowRight size={14} aria-hidden="true" />
    </a>)}
  </div>;
}

export function PriorityDdpRoutes({ locale }: { locale: DdpLocale }) {
  const copy = ddpCopy[locale];
  return <section id="home-ddp-routes" className="ddp-routes" aria-labelledby="ddp-title">
    <div className="ddp-head">
      <div>
        <p className="ddp-origin">{copy.eyebrow}</p>
        <h2 id="ddp-title">{copy.heading}</h2>
      </div>
      <p className="ddp-intro">{copy.intro}</p>
    </div>
    <div className="ddp-lanes">
      {lanes.map(country => {
        const [name, cities, note, action] = copy.destinations[country];
        return <a key={country} data-native-navigation className="ddp-lane" href={destination(locale, country)}>
          <img src={'/images/posts/' + photos[country]} loading="lazy" decoding="async" alt="" />
          <div className="ddp-body">
            <h3>{name}</h3>
            <p className="ddp-cities">{cities}</p>
            <p className="ddp-note">{note}</p>
            <span className="ddp-action">{action}<ArrowRight size={17} aria-hidden="true" /></span>
          </div>
        </a>;
      })}
    </div>
  </section>;
}
