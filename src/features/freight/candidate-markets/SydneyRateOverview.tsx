import { useEffect, useState, type ComponentProps } from 'react';
import { MarketRateOverview, type MarketRateRow } from './MarketGuides';
import { customerFreightEndpoint, customerFreightPeriodActive, validateCustomerFreight } from '../rates/public-feed.mjs';

// Sydney only. The other Australian ports require a separate quote.
export function SydneyRateOverview({locale, presentation}: {
  locale: 'th' | 'vi' | 'ja' | 'ko';
  presentation: NonNullable<ComponentProps<typeof MarketRateOverview>['presentation']>;
}) {
  const [rows,setRows] = useState<MarketRateRow[]>([]);
  useEffect(() => {
    if (!customerFreightPeriodActive()) return;
    const controller = new AbortController();
    fetch(customerFreightEndpoint, {signal:controller.signal, cache:'no-store'})
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => setRows(validateCustomerFreight(data).rows.filter(r => r.country === 'australia' && r.port === 'SYDNEY')))
      .catch(() => {}); // Keep the enquiry link available if rates are unavailable.
    return () => controller.abort();
  }, []);
  return <MarketRateOverview country="australia" locale={locale} rows={rows} presentation={presentation}/>;
}
