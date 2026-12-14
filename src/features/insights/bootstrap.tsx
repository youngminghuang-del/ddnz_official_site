import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import ListingPanel from './ListingPanel';
import type { ListingConfig } from './listingData';
import type { EarlyListing } from './earlyListing';

export function startInsightsControls() {
  const panel = document.querySelector<HTMLElement>('[data-insights-interaction="static"]');
  const serialized = document.querySelector<HTMLScriptElement>('script[data-insights-data]')?.textContent;
  if (!panel || !serialized) return;
  const config = JSON.parse(serialized) as ListingConfig;
  const root = createRoot(panel);
  flushSync(() => root.render(<ListingPanel config={config} interactive />));
  panel.dataset.insightsInteraction = 'ready';
  const listing: EarlyListing = {
    path: window.location.pathname,
    locale: config.locale,
    panel,
    dispose: () => root.unmount(),
  };
  window.ddnzEarlyInsightsListing = listing;
}
