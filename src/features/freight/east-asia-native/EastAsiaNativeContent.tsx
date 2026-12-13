import { eastAsiaHomePath } from '../../east-asia-site/homeLocale';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowRight, ClipboardList, Globe2, PackageCheck, Ship, Truck } from 'lucide-react';
import DdnzBrand from '../../../components/DdnzBrand';
import { CountryGatewayMap } from '../../../components/FreightRouteMap';
import { navigateQuoteContext } from '../../../lib/quoteLinkPolicy.mjs';
import { countryGatewayLabels } from '../countryGatewayData';
import CountryFreightFrame from '../candidate-markets/CountryFreightFrame';
import CountryFreightHero from '../candidate-markets/CountryFreightHero';
import { MarketRateOverview, type MarketRateRow } from '../candidate-markets/MarketGuides';
import { customerFreightEndpoint, customerFreightPeriodActive, validateCustomerFreight } from '../rates/public-feed.mjs';
import { eastAsiaAlternates, eastAsiaLanguageNames, eastAsiaNativePath, eastAsiaTrail, nativeEastAsia, type EastAsiaCountry } from './copy';

function LanguageLinks({ country }: { country: EastAsiaCountry }) {
  const locale = nativeEastAsia[country].locale;
  return eastAsiaAlternates(country).map(({ hrefLang, href }) =>
    <a key={hrefLang} href={new URL(href).pathname} lang={hrefLang} hrefLang={hrefLang} data-native-navigation
      aria-current={hrefLang === locale ? 'page' : undefined}>{eastAsiaLanguageNames[hrefLang]}</a>);
}

function WarehouseQuote({ country }: { country: EastAsiaCountry }) {
  const c = nativeEastAsia[country];
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const proceed = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const details = new FormData(event.currentTarget);
    const postcode = String(details.get('postcode') ?? '').trim();
    const origin = String(details.get('origin') ?? '').trim();
    const cargo = String(details.get('cargo') ?? '').trim();
    const shipmentType = String(details.get('shipmentType') ?? '');
    const params = new URLSearchParams({
      leadGoal: 'Freight Export', source: 'international_country', freightRoute: '1',
      deliveryScope: 'warehouse', entryPage: eastAsiaNativePath(country), originText: origin,
      warehousePostcode: postcode, productScope: cargo, freightPreference: 'Sea',
      destinationText: c.destination + ' ' + postcode, notes: c.quoteNote + '\n' + c.cargo + '：' + cargo,
    });
    if (shipmentType) params.set('shipmentType', shipmentType);
    window.location.assign(navigateQuoteContext('/' + c.locale + '/get-a-quote/?' + params));
  };

  return <section className="gulf-section native-east-asia-quote" id="warehouse-quote" aria-labelledby="native-quote-heading">
    <div><h2 id="native-quote-heading">{c.quote}</h2><p>{c.quoteIntro}</p></div>
    <form onSubmit={proceed} data-native-east-asia-quote>
      <fieldset disabled={!ready}>
        <label>{c.postcode}<input name="postcode" inputMode="numeric" autoComplete="postal-code" required
          pattern={c.pattern} maxLength={c.locale === 'ja' ? 8 : 5} placeholder={c.example} title={c.postalHint} /></label>
        <label>{c.origin}<input name="origin" placeholder={c.originHint} maxLength={100} required /></label>
        <label>{c.mode}<select name="shipmentType">
          {['', 'FCL', 'LCL'].map((mode, i) => <option key={mode} value={mode}>{c.modes[i]}</option>)}
        </select></label>
        <label>{c.cargo}<textarea name="cargo" rows={3} placeholder={c.cargoHint} maxLength={900} required /></label>
        <div className="native-quote-next">
          <button className="gulf-cta" type="submit">{c.next}<ArrowRight size={17} aria-hidden="true" /></button>
          <p>{c.nextNote}</p>
        </div>
      </fieldset>
      <noscript><a href={'/'+c.locale+'/get-a-quote/'}>{c.next}</a></noscript>
    </form>
  </section>;
}

export default function EastAsiaNativeContent({ country, initialRates }: {
  country: EastAsiaCountry; initialRates: MarketRateRow[];
}) {
  const c = nativeEastAsia[country];
  const [rates, setRates] = useState(initialRates);
  useEffect(() => {
    if (initialRates.length || !customerFreightPeriodActive()) return;
    let active = true;
    fetch(customerFreightEndpoint, { cache: 'no-store' }).then(response => {
      if (!response.ok) throw new Error('Freight reference unavailable');
      return response.json();
    }).then(payload => {
      if (active) setRates(validateCustomerFreight(payload).rows.filter(row => row.country === country && row.port === c.portCode));
    }).catch(() => {});
    return () => { active = false; };
  }, [country, c.portCode, initialRates]);
  const map = countryGatewayLabels(country, 'en');
  const trail = eastAsiaTrail(country);
  const transitAnchors = ['cost-transit', 'arrival', 'import-rules'];

  return <div className="ddnz-home native-east-asia" lang={c.locale}>
    <a href="#main-content" className="ddnz-skip-link">{c.skip}</a>
    <header className="native-east-asia-header">
      <div className="native-east-asia-header-inner">
        <a href={eastAsiaHomePath(c.locale,'/')} hrefLang={c.locale} aria-label={c.home} data-native-navigation><DdnzBrand /></a>
        <div className="native-east-asia-header-actions">
          <a href="#warehouse-quote" className="native-header-quote">{c.quote}</a>
          <details><summary><Globe2 size={16} aria-hidden="true" />{eastAsiaLanguageNames[c.locale]}</summary>
            <nav aria-label={c.language}><LanguageLinks country={country} /></nav>
          </details>
        </div>
      </div>
    </header>
    <CountryFreightFrame country={country} language={c.locale}>
      <nav className="gulf-breadcrumb" aria-label={c.breadcrumb} data-freight-breadcrumb>
        {trail.slice(0, -1).map(({ name, path }) => <span key={path}>
          <a href={path} hrefLang={c.locale} data-native-navigation>{name}</a><span aria-hidden="true"> / </span>
        </span>)}
        <span aria-current="page">{c.heading}</span>
      </nav>
      <CountryFreightHero map={<CountryGatewayMap country={country} locale="en" destination={c.country}
        labels={{ title: c.portMap, note: c.mapNote, ports: map.ports.map(port => ({...port, name: c.port})) }} />}>
        <p className="gulf-eyebrow"><Ship size={17} aria-hidden="true" /> {c.port} · {c.portCode}</p>
        <h1>{c.heading}</h1>
        <p className="gulf-lede">{c.intro}</p>
        <div className="gulf-actions">
          <a className="gulf-cta" href="#warehouse-quote">{c.quote}<ArrowRight size={17} aria-hidden="true" /></a>
          <a className="gulf-secondary" href="#cost-transit">{c.navigation[0]} <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </CountryFreightHero>
      <nav className="gulf-chapters" aria-label={c.heading}>
        {c.navigation.map((label, i) => <a key={label} href={'#' + transitAnchors[i]}>{label}</a>)}
        <a href="#warehouse-quote">{c.quote}</a>
      </nav>
      <MarketRateOverview country={country} locale={c.locale} rows={rates} presentation={{
        copy: c.rate, port: c.port, originLabel: c.originTable,
        originName: origin => c.origins[origin as keyof typeof c.origins] ?? origin,
      }} />
      <section className="gulf-section" id="quote-factors" aria-labelledby="native-quote-factors-heading">
        <h2 id="native-quote-factors-heading">{c.quoteFactorsHeading}</h2>
        <div className="candidate-mode-grid">
          {c.quoteFactors.map(([title,body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>
      <section className="gulf-section" id="arrival" aria-labelledby="native-arrival-heading">
        <h2 id="native-arrival-heading">{c.deliveryHeading}</h2>
        <div className="candidate-mode-grid">
          {c.delivery.map(([title, body], index) => {
            const Icon = [Ship, PackageCheck, Truck][index];
            return <article key={title}><Icon size={23} aria-hidden="true" /><h3>{title}</h3><p>{body}</p></article>;
          })}
        </div>
      </section>
      <section className="gulf-section" id="import-rules" aria-labelledby="native-customs-heading">
        <h2 id="native-customs-heading">{c.customsHeading}</h2>
        <div className="candidate-mode-grid">
          {c.customs.map(([title, body]) => <article key={title}><ClipboardList size={23} aria-hidden="true" />
            <h3>{title}</h3><p>{body}</p></article>)}
        </div>
        <p><a href={c.authority[1]}>{c.authority[0]} ↗</a></p>
      </section>
      <WarehouseQuote country={country} />
      <section className="gulf-section candidate-final" aria-labelledby="native-related-heading">
        <h2 id="native-related-heading">{c.relatedHeading}</h2>
        <div className="candidate-related">
          {c.related.map(([name, href]) => <a key={href} href={eastAsiaHomePath(c.locale,href)} hrefLang={c.locale} data-native-navigation>{name} ↗</a>)}
        </div>
      </section>
    </CountryFreightFrame>
    <footer className="native-east-asia-footer">
      <p>{c.provider}</p>
      <nav aria-label={c.language} data-crawlable-languages="true"><LanguageLinks country={country} /></nav>
    </footer>
  </div>;
}
