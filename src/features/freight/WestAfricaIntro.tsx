import { Container, PackageOpen, ArrowUpRight } from 'lucide-react';
import FreightBreadcrumbs from './FreightBreadcrumbs';
import { regions } from './regions';

const ports: Record<string, [string, string]> = {
  nigeria: ['Lagos', 'Compare LCL warehouse pickup, FCL terminal collection and delivery to your address.'],
  'ivory-coast': ['Abidjan', 'Check the terminal, local charges and documents needed for release.'],
  togo: ['Lomé', 'Confirm whether you’ll collect in Lomé or move the cargo across a border.'],
  benin: ['Cotonou', 'Agree who will provide import documents and arrange pickup.'],
  senegal: ['Dakar', 'Compare port collection with trucking to your warehouse.'],
  ghana: ['Tema', 'Check destination handling and the cost of delivery to your city.'],
};

export default function WestAfricaIntro({quote}: {quote: string}) {
  return <>
    <header className="freight-region-intro wa-intro">
      <div className="freight-wrap">
        <FreightBreadcrumbs path="/shipping-from-china-to-west-africa/" locale="en" className="freight-region-breadcrumb"/>
        <div className="wa-layout">
          <div>
            <h1>Sea freight from China to West Africa</h1>
            <p className="freight-intro">Compare warehouse pickup, port collection and delivery to your door for shipments from China.</p>
          </div>
          <div className="freight-region-actions">
            <a className="freight-cta" href="#country-routes">Find a port ↓</a>
            <a href={quote}>Get a freight quote ↗</a>
          </div>
          <div className="wa-modes">
            <a href="/services/lcl-shipping-from-china/">
              <PackageOpen aria-hidden="true" />
              <div><h2>LCL · Shared container</h2>
                <p>Shipping a few cartons or pallets? Check warehouse fees and when your goods will be ready for pickup.</p></div>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="/services/sea-freight/">
              <Container aria-hidden="true" />
              <div><h2>FCL · Full container</h2>
                <p>Using a full container? Check terminal charges, trucking and the deadline for returning the empty container.</p></div>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </header>
    <section className="freight-wrap wa-ports" id="country-routes" aria-labelledby="wa-ports-title">
      <h2 id="wa-ports-title">Choose your destination port</h2>
      <div className="wa-links">
        {regions['west-africa'].countries.map(country => {
          const [port, note] = ports[country.slug];
          return <a key={country.slug} href={`/shipping-from-china-to-${country.slug}/`}>
            <h3>{port} <span>· {country.name.en}</span></h3>
            <p>{note}</p><ArrowUpRight aria-hidden="true"/>
          </a>;
        })}
      </div>
      <div className="wa-timing">
        <div><h3>When can you collect?</h3>
          <p>Ask for the sailing date, any transshipment and the estimated release date. For LCL, allow time for the warehouse to unpack the container after arrival.</p></div>
        <div><h3>What will the quote cover?</h3>
          <p>Send the pickup city in China, ready date, carton count, volume, gross weight and delivery city. Ask for pickup, ocean freight and local charges separately.</p>
          <a href={quote}>Request a quote for this shipment ↗</a></div>
      </div>
    </section>
  </>;
}
