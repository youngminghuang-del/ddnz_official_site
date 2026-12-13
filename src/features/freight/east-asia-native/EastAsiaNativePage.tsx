import { useLocation } from 'react-router-dom';
import SEO from '../../../components/SEO';
import { customerFreightPeriodActive } from '../rates/public-feed.mjs';
import type { MarketRateRow } from '../candidate-markets/MarketGuides';
import EastAsiaNativeContent from './EastAsiaNativeContent';
import { eastAsiaAlternates, eastAsiaNativePath, eastAsiaNativeRoute, nativeEastAsia } from './copy';
import '../freight.css';
import '../gulf-stories.css';
import '../country-editorial.css';
import '../candidate-markets/candidate.css';
import './east-asia-native.css';

export default function EastAsiaNativePage() {
  const { pathname } = useLocation();
  const country = eastAsiaNativeRoute(pathname);
  if (!country) return null;
  const c = nativeEastAsia[country];
  const rates = customerFreightPeriodActive() ? document.getElementById('east-asia-native-rates')?.textContent : null;
  const initialRates: MarketRateRow[] = rates ? JSON.parse(rates) : [];

  return <>
    <SEO title={c.title + ' | DDNZ'} description={c.description} contentLanguage={c.locale}
      canonicalPath={eastAsiaNativePath(country)} alternateUrls={eastAsiaAlternates(country)} />
    <EastAsiaNativeContent key={country} country={country} initialRates={initialRates} />
  </>;
}
