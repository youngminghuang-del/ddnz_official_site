import { useRef, type FormEvent } from 'react';
import { ArrowDown, ArrowUpRight, Clock3, MapPin, Ship, Truck } from 'lucide-react';
import { isUsDeliveryZip, navigateQuoteContext } from '../../../lib/quoteLinkPolicy.mjs';

export function UsWarehouseQuote() {
  const input = useRef<HTMLInputElement>(null);

  function startQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const zip = input.current?.value ?? '';
    const context = new URLSearchParams({
      leadGoal: 'Freight Export',
      source: 'international_country',
      freightRoute: '1',
      deliveryScope: 'warehouse',
      destinationText: 'United States',
      notes: 'Please quote ocean freight and U.S. warehouse delivery separately. Identify the discharge port, rail or truck leg, and any terminal, chassis, waiting or unloading charges billed separately.',
    });
    if (isUsDeliveryZip(zip)) context.set('usDeliveryZip', zip);
    window.location.assign(navigateQuoteContext('/get-a-quote/?' + context));
  }

  return <>
    <form id="us-warehouse-quote" className="candidate-us-warehouse-quote" action="/get-a-quote/" onSubmit={startQuote}>
      <label htmlFor="us-warehouse-zip"><MapPin size={19} aria-hidden="true"/> U.S. warehouse ZIP code</label>
      <div className="candidate-us-quote-fields">
        <input id="us-warehouse-zip" ref={input} inputMode="numeric" autoComplete="shipping postal-code"
          pattern="[0-9]{5}" maxLength={5} placeholder="e.g. 60638" aria-describedby="us-warehouse-help"/>
        <button className="gulf-cta" type="submit">Get a warehouse quote <ArrowUpRight size={17} aria-hidden="true"/></button>
      </div>
      <p id="us-warehouse-help">Enter the 5-digit ZIP if known. Add your origin and cargo details in the next step.</p>
    </form>
    <nav className="candidate-us-intent-links" aria-label="U.S. ocean freight planning">
      <a href="#cost-transit">See ocean rates <ArrowDown size={15} aria-hidden="true"/></a>
      <a href="#us-transit-time">Compare transit times <ArrowDown size={15} aria-hidden="true"/></a>
    </nav>
  </>;
}

export function UsFreightTransit() {
  return <section id="us-transit-time" className="gulf-section candidate-market-guide" aria-labelledby="us-transit-title">
    <h2 id="us-transit-title">How long does sea freight from China to the USA take?</h2>
    <p>Work backwards from your warehouse receiving date. Ask your forwarder to give you a separate estimate for each stage.</p>
    <div className="candidate-mode-grid candidate-us-transit-grid">
      <article>
        <Ship size={23} aria-hidden="true"/>
        <h3>Port-to-port sailing</h3>
        <p>Match the loading port, cargo-ready date and vessel service to the quoted sailing. Ask whether it calls at your U.S. port directly or includes a transfer.</p>
      </article>
      <article>
        <Clock3 size={23} aria-hidden="true"/>
        <h3>Arrival to cargo release</h3>
        <p>Vessel arrival and cargo availability are separate dates. For FCL, confirm when the terminal can release the container. For LCL, allow for unloading at the freight station before collection.</p>
      </article>
      <article>
        <Truck size={23} aria-hidden="true"/>
        <h3>Rail or truck to your warehouse</h3>
        <p>Use the same ZIP and receiving window to compare the final leg. For an inland destination, ask whether the quoted date is arrival at the rail ramp or delivery to your warehouse.</p>
      </article>
    </div>
    <p className="candidate-us-transit-next"><a href="#quote-planning">See how to compare warehouse delivery quotes <ArrowDown size={16} aria-hidden="true"/></a></p>
  </section>;
}
