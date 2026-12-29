import './features/freight/door-quote.css';
import './features/product-purchase/purchase-overview.css';
import './features/freight/central-asia-route-options.css';
import './features/product-series/series.css';
import './features/equipment-buying-support/support.css';
import './features/commercial-kitchen/styles/induction-catalogue.css';
import './features/refrigeration/catalogue.css';
import './features/article-reading/article-reading.css';
import './features/article-reading/worksheet.css';
import './features/mobile-sourcing/bear-glass.css';
import './features/product-positioning/product-supply.css';
import './features/company-identity/about.css';
import './features/company-identity/company-identity.css';
import { installQuoteLinkHandoff } from './lib/quoteLinkPolicy.mjs';
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App, { preparePrerenderedRoute } from './App.tsx';
import { getEarlyListing } from './features/insights/earlyListing';
import './index.css';
import './styles/ddnz-ribbon-backgrounds.css';
import './styles/ddnz-refinement.css';

installQuoteLinkHandoff();

const root = document.getElementById('root')!;
// The generated homepage owns the active navigation until the visitor closes it.
type HomeWindow = Window & { ddnzHomeReady?: (render: () => void) => void };
const render = () => {
  const listing = getEarlyListing();
  const focus = document.activeElement;
  if (listing && focus instanceof HTMLElement && listing.panel.contains(focus)) listing.focused = focus;
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
};
const mount = () => {
  const ready = (window as HomeWindow).ddnzHomeReady;
  if (ready) ready(render);
  else render();
};
const preparation = root.querySelector('main') && preparePrerenderedRoute(location.pathname);
if (preparation) {
  void preparation.then(mount, error => {
    // Keep the generated article links usable if the Insights controls cannot load.
    if (root.querySelector('[data-early-home]')) {
      console.error('Home bundle unavailable. Keeping the static navigation.', error);
      return;
    }
    if (root.querySelector('[data-insights-list]')) {
      console.error('Insights controls could not be initialized.', error);
      return;
    }
    mount();
  });
} else {
  mount();
}

import './components/catalogue-hero/catalogue-hero.css';

import './features/mobile-sourcing/privacy-o-fold.css';
import './styles/ddnz-visual-system.css';
