import { ArrowUpRight } from 'lucide-react';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';

export type SeaDeliveryOption = {
  id: string;
  source?: 'air_freight' | 'portugal_freight';
  shipmentType?: 'FCL' | 'LCL';
  deliveryScope?: 'terminal' | 'warehouse' | 'door';
  title: string;
  detail: string;
  destination: string;
  notes: string;
  action: string;
};

export type SeaEvidencePhoto = {
  src: string;
  alt: string;
  caption: string;
  credit?: {url: string; label: string; license?: {url: string; label: string}};
};

export function SeaDeliveryOptions({ options, prefix, quoteHref }: {
  options: readonly SeaDeliveryOption[];
  prefix: string;
  quoteHref?: (id: string) => string;
}) {
  return (
    <div className="candidate-mode-grid">
      {options.map(({id, title, detail, destination, notes, action, shipmentType, deliveryScope, source = 'international_country'}) => {
        const context = new URLSearchParams({
          leadGoal: 'Freight Export',
          source,
          destinationText: destination,
          ...((shipmentType || deliveryScope) && { freightRoute: '1' }),
          ...(shipmentType && { shipmentType }),
          ...(deliveryScope && { deliveryScope }),
          notes,
        });
        return (
          <article key={id}>
            <h3>{title}</h3>
            <p>{detail}</p>
            <a className="candidate-scenario-cta" data-sea-delivery-quote={id} {...(quoteHref ? { href: quoteHref(id) } : quoteLinkProps(prefix + '/get-a-quote/?' + context))}>
              {action} <ArrowUpRight size={17} aria-hidden="true"/>
            </a>
          </article>
        );
      })}
    </div>
  );
}

export function SeaEvidenceGallery({ photos }: {photos: readonly SeaEvidencePhoto[]}) {
  return (
    <div className="mt-6 grid gap-6 sm:grid-cols-3">
      {photos.map(({src, alt, caption, credit}) => (
        <figure className="m-0" key={src}>
          <img className="aspect-[4/3] w-full rounded-xl object-cover" src={src} alt={alt} loading="lazy" decoding="async"/>
          <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">
            {caption}{credit && <> <a className="underline underline-offset-4" href={credit.url}>{credit.label}</a>
              {credit.license && <> · <a className="underline underline-offset-4" href={credit.license.url}>{credit.license.label}</a></>}
            </>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
