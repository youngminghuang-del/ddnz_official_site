import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import GetAQuote from '../../components/GetAQuote';
import TradeSupportInquiry from '../../components/TradeSupportInquiry';
import { clearQuoteContext, quoteParamsForLocation, saveQuoteContext } from '../../lib/quoteLinkPolicy.mjs';
import { thaiFreightOptions, thaiFreightScenarios } from '../thai-preview/copy';
import { thaiFreightReference } from '../thai-preview/ThaiFreightRates';
import { inquiryIntent } from './intent.mjs';
import IntentChoice, { intentCopy } from './IntentChoice';

function thaiQuoteContext(search: string, pathname: string) {
  const context = quoteParamsForLocation(search, pathname);
  const scenario = context.get('scenario');
  const delivery = thaiFreightOptions.find(option => option.id === scenario);
  const option = delivery ?? thaiFreightScenarios.find(option => option.id === scenario);
  const rate = thaiFreightReference(context);
  const source = context.get('source');
  if (scenario === 'oem' || scenario === 'products') {
    context.set('leadGoal', context.get('leadGoal') || 'Product Sourcing');
  } else if (option || rate || context.has('shipmentType') || source === 'air_freight' || source === 'lcl_shipping') {
    context.set('leadGoal', context.get('leadGoal') || 'Freight Export');
    context.set('freightRoute', '1');
    if (option || rate) {
      context.set('source', source || 'thailand_freight');
      context.set('dest', rate?.destination || delivery?.city || 'ประเทศไทย');
    }
    if (option?.type) context.set('shipmentType', option.type);
    if (option?.scope || rate) context.set('deliveryScope', option?.scope || 'terminal');
    if (source === 'lcl_shipping') context.set('shipmentType', 'LCL');
    if (option?.scope === 'door' || scenario === 'clearance') context.set('deliveryAssessment', '1');
    if (rate) {
      if (rate.origin) context.set('originText', rate.origin);
      if (rate.container) context.set('container', rate.container);
      if (rate.row) context.set('reference', rate.row);
      else context.delete('reference');
      context.set('shipmentType', 'FCL');
    }
  }
  return context;
}

export default function ThaiFullInquiry() {
  const { key, pathname, search } = useLocation();
  const navigate = useNavigate();
  const context = useMemo(() => thaiQuoteContext(search, pathname), [key, pathname, search]);
  const intent = inquiryIntent(context);
  const isTrade = intent === 'Product Sourcing' || intent === 'Supplier Inspection & Consolidation';
  function choose(next: string) {
    saveQuoteContext(pathname, { ...Object.fromEntries(context), leadGoal: next, source: context.get('source') || 'quote_page' });
    navigate(pathname, { replace: true });
  }
  function reset() {
    clearQuoteContext(pathname);
    navigate(pathname, { replace: true });
  }

  if (!intent) return <IntentChoice locale="th" onChoose={choose} />;
  return <>
    <div className="thai-wrap pt-4">
      <button type="button" onClick={reset} className="min-h-11 text-sm font-semibold text-purple-800 underline">{intentCopy.th[8]}</button>
    </div>
    {isTrade
      ? <TradeSupportInquiry key={key} locale="th" context={context} />
      : <GetAQuote key={key} locale="th" context={context} />}
  </>;
}
