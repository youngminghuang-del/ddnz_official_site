import { ArrowRight, ChevronDown } from 'lucide-react';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { ddpCopy, lanes, type DdpLocale } from '../product-positioning/priorityDdpCopy';
import { localePrefix } from './locales/index.mjs';
import buyer from './locales/ddp-buyer.json';
import copy from './locales/door.json';

type Props = { locale: DdpLocale };

export function DoorRoutes({ locale }: Props) {
  const c = ddpCopy[locale];
  return <nav className="freight-wrap door-routes" aria-label={c.menu}>
    {lanes.map(country => {
      const [name, cities, note] = c.destinations[country];
      return <a data-whatsapp-clear key={country} data-native-navigation href={localePrefix(locale) + '/shipping-from-china-to-' + country + '/'}>
        <strong>{name} <ArrowRight size={18} aria-hidden="true"/></strong>
        <span>{cities}</span>
        <p>{note}</p>
      </a>;
    })}
  </nav>;
}

export function DoorJump({ locale }: Props) {
  return <a className="gulf-secondary" href="#door-quote">{copy[locale].label} ↓</a>;
}

function request(locale: DdpLocale, destinationText: string, notes: string, ddp: boolean) {
  const params = new URLSearchParams({
    leadGoal: 'Freight Export', source: ddp ? 'international_country' : 'thailand_freight',
    destinationText, freightRoute: '1', deliveryScope: 'door',
    ...(ddp && { deliveryTerms: 'DDP', deliveryAssessment: '1', freightPreference: 'Sea' }),
    ...(['ja','ko'].includes(locale) ? { productScope: notes } : { notes }),
  });
  return quoteLinkProps(localePrefix(locale) + '/get-a-quote/?' + params);
}

export function DoorDelivery({ locale, country }: Props & { country: 'australia' | 'new-zealand' }) {
  const t = copy[locale];
  const au = country === 'australia';
  const slug = au ? 'china-to-australia-furniture-door-delivery' : 'foshan-furniture-auckland-container-unpacking';
  const photo = au ? 'timber-crates-at-garage-entrance.webp' : 'warehouse-forklift-container-devanning.jpg';
  const [name, cities] = ddpCopy[locale].destinations[country];
  return <section id="door-quote" className="door-quote" aria-labelledby="door-title">
    <div>
      <div className="door-label">{t.label} · {cities}</div>
      <h2 id="door-title">{au ? t.auTitle : t.nzTitle}</h2>
      <p>{au ? t.au : t.nz}</p>
      <p>{t.scope}</p>
      <div data-whatsapp-clear className="door-actions">
        <a data-native-navigation className="gulf-cta" {...request(locale, name, t.ask + ' · ' + name, true)}>{t.ask} <span aria-hidden="true">{locale === 'ar' ? '↖' : '↗'}</span></a>
        <a data-native-navigation href={localePrefix(locale) + '/services/ddp-shipping-from-china/#ddp-quote-guide'}>{buyer[locale].quote[0]} <span aria-hidden="true">{locale === 'ar' ? '↖' : '↗'}</span></a>
      </div>
    </div>
    <details className="door-story" data-whatsapp-clear>
      <summary>
        <img loading="lazy" decoding="async" alt="" src={'/images/posts/' + slug + '/' + photo}/>
        <span>{au ? t.auGuide : t.nzGuide}</span>
        <ChevronDown aria-hidden="true" size={19}/>
      </summary>
      <ol>
        {(au ? t.auSteps : t.nzSteps).map(step => <li key={step}>{step}</li>)}
      </ol>
      <a data-native-navigation href={'/blog/' + slug + '/'} hrefLang="en">
        {t.readArticle} <span aria-hidden="true">{locale === 'ar' ? '↖' : '↗'}</span>
      </a>
    </details>
  </section>;
}

export function ThaiFactories({ locale }: Props) {
  const t = copy[locale];
  const [name] = ddpCopy[locale].destinations.thailand;
  return <div className="door-factory">
    <div><h3>{t.factory}</h3><p>{t.outside}</p></div>
    <div data-whatsapp-clear className="door-actions">
      {[t.chon, t.rayong].map(city => <a data-native-navigation key={city} {...request(locale, city + ' · ' + name, t.factory + ' · ' + city, false)}>{city} <span aria-hidden="true">{locale === 'ar' ? '↖' : '↗'}</span></a>)}
      <a data-native-navigation href={localePrefix(locale) + '/services/ddp-shipping-from-china/#ddp-quote-guide'}>{buyer[locale].quote[0]} <span aria-hidden="true">{locale === 'ar' ? '↖' : '↗'}</span></a>
    </div>
  </div>;
}
