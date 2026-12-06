import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LanguageProvider } from '../../contexts/LanguageContext';
import GetAQuote from '../../components/GetAQuote';
import TradeSupportInquiry from '../../components/TradeSupportInquiry';
import { clearQuoteContext, quoteParamsForLocation, saveQuoteContext } from '../../lib/quoteLinkPolicy.mjs';
import { inquiryIntent } from './intent.mjs';
import IntentChoice, { intentCopy } from './IntentChoice';

function readContext(search: string, pathname: string) {
  const context = quoteParamsForLocation(search, pathname);
  const destination = context.get('destinationText') || context.get('dest');
  if (destination) context.set('dest', destination);

  const intent = inquiryIntent(context);
  if (intent === 'Freight Export' || intent === 'Freight Only') {
    if (destination || context.has('shipmentType') || context.has('originText')) context.set('freightRoute', '1');
    if (context.get('source') === 'lcl_shipping') context.set('shipmentType', 'LCL');
    if (context.get('deliveryScope') === 'door') context.set('deliveryAssessment', '1');
    if (!context.has('notes') && context.has('productScope')) context.set('notes', context.get('productScope')!);
  }
  return context;
}

export default function VietnameseFullInquiry() {
  const { key, pathname, search } = useLocation();
  const navigate = useNavigate();
  const context = useMemo(() => readContext(search, pathname), [key, pathname, search]);
  const intent = inquiryIntent(context);
  const isTrade = intent === 'Product Sourcing' || intent === 'Supplier Inspection & Consolidation';
  const preference = context.get('freightPreference');
  const preset = preference === 'Air' || preference === 'Sea' || preference === 'Land' || preference === 'Warehouse' ? preference : undefined;

  function choose(leadGoal: string) {
    saveQuoteContext(pathname, { ...Object.fromEntries(context), leadGoal, source: context.get('source') || 'quote_page' });
    navigate(pathname, { replace: true });
  }

  function reset() {
    clearQuoteContext(pathname);
    navigate(pathname, { replace: true });
  }

  return <LanguageProvider initialLanguage="en" syncBrowser={false}>
    <main id="main-content">
      {intent ? <>
        <div className="gulf-container pt-4">
          <button type="button" onClick={reset} className="min-h-11 text-sm font-semibold text-purple-800 underline">{intentCopy.vi[8]}</button>
        </div>
        {isTrade ? <TradeSupportInquiry key={key} locale="vi" context={context} />
          : <GetAQuote key={key} locale="vi" context={context} presetService={preset} />}
      </> : <IntentChoice locale="vi" onChoose={choose} />}
    </main>
  </LanguageProvider>;
}
