import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { vietnameseRoutes } from './routes.mjs';

export const vietnamDestination = 'Cảng Cát Lái, TP. Hồ Chí Minh';
export function vietnameseQuoteHref(options: {
  mode?: string; scope?: string; destination?: string; origin?: string; notes?: string; container?: string; intent?: string; source?: string; productScope?: string;
} = {}) {
  const params = new URLSearchParams({
    leadGoal: options.intent ?? 'Freight Export',
    source: options.source ?? 'international_country',
  });
  if (options.scope === 'port') params.set('deliveryScope', 'terminal');
  if (options.scope === 'door') params.set('deliveryScope', 'door');
  if (options.mode === 'fcl' || options.mode === 'lcl') params.set('shipmentType', options.mode.toUpperCase());
  if (options.mode === 'air') params.set('freightPreference', 'Air');
  if (options.destination) params.set('destinationText', options.destination);
  if (options.origin) params.set('originText', options.origin);
  if (options.productScope) params.set('productScope', options.productScope);
  if (options.notes) params.set('notes', options.notes);
  if (options.container) params.set('container', options.container);
  return vietnameseRoutes.quote+'?'+params;
}
export const vietnameseQuoteProps = (options?: Parameters<typeof vietnameseQuoteHref>[0]) =>
  quoteLinkProps(vietnameseQuoteHref(options));
