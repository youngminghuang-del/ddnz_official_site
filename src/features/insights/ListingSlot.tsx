import { useLayoutEffect, useRef } from 'react';
import ListingPanel from './ListingPanel';
import type { ListingConfig } from './listingData';
import { getEarlyListing } from './earlyListing';

export default function ListingSlot({ config }: { config: ListingConfig }) {
  const host = useRef<HTMLDivElement>(null);
  const early = getEarlyListing();
  const listing = early?.locale === config.locale ? early : undefined;
  const server = typeof window === 'undefined';

  useLayoutEffect(() => {
    if (!listing || !host.current) return;
    // Move the live list as a unit so the visitor keeps their filters, page, and focus.
    host.current.append(listing.panel);
    listing.focused?.focus({ preventScroll: true });
    listing.focused = undefined;
    return () => queueMicrotask(() => {
      if (listing.panel.isConnected) return;
      listing.dispose();
      if (window.ddnzEarlyInsightsListing === listing) delete window.ddnzEarlyInsightsListing;
    });
  }, [listing]);

  return <div key={listing ? 'early' : 'app'} className="contents" ref={host}>
    {!listing && <div className="contents" data-insights-interaction={server ? 'static' : 'ready'}>
      <ListingPanel config={config} interactive={!server} />
    </div>}
    {server && <script type="application/json" data-insights-data dangerouslySetInnerHTML={{
      __html: JSON.stringify(config).replace(/</g, '\\u003c'),
    }} />}
  </div>;
}
