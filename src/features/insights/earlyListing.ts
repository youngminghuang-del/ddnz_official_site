import type { ListingConfig } from './listingData';

export interface EarlyListing {
  path: string;
  locale: ListingConfig['locale'];
  panel: HTMLElement;
  focused?: HTMLElement;
  dispose: () => void;
}

declare global {
  interface Window {
    ddnzEarlyInsightsListing?: EarlyListing;
  }
}

export function getEarlyListing() {
  if (typeof window === 'undefined') return;
  const listing = window.ddnzEarlyInsightsListing;
  if (listing?.path === window.location.pathname) return listing;
}
