import { useForm } from '@formspree/react';
import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { DDNZ_INQUIRY_FORM } from '../../config/inquiryForm';
import { quoteParamsForLocation, clearQuoteContext } from '../../lib/quoteLinkPolicy.mjs';
import { inquiryIntent } from '../inquiry/intent.mjs';
import { siteLabels } from './labels';
import type { SiteLocale } from './content';

declare const __LOCAL_CANDIDATE__: boolean;

const goals = ['Product Sourcing', 'Supplier Inspection & Consolidation', 'Freight Export'] as const;
const modes = ['', 'Sea', 'Air', 'Land', 'Warehouse'] as const;
const scopes = ['', 'terminal', 'warehouse', 'door'] as const;
const prod = new Set(['www.ddnzglobal.com','ddnzglobal.com']);

export default function NativeInquiry({locale}: {locale: SiteLocale}) {
  const c = siteLabels[locale];
  const {pathname,search} = useLocation();
  const [incoming] = useState(() => quoteParamsForLocation(search, pathname));
  const [goal, setGoal] = useState(() => inquiryIntent(incoming) || goals[0]);
  const [mode, setMode] = useState(() => incoming.get('freightPreference') ||
    (incoming.get('source') === 'air_freight' ? 'Air' : ''));
  const [contactError, setContactError] = useState(false);
  const [localResult, setLocalResult] = useState(false);
  const [local, setLocal] = useState(true);
  const [ready, setReady] = useState(false);
  const [state, send] = useForm(DDNZ_INQUIRY_FORM);
  const freight = goal === 'Freight Export' || goal === 'Freight Only';
  useEffect(() => {
    setReady(true);
    setLocal(!prod.has(window.location.hostname) || (typeof __LOCAL_CANDIDATE__ !== 'undefined' && __LOCAL_CANDIDATE__));
  }, []);
  useEffect(() => {
    if (state.succeeded) clearQuoteContext(pathname);
  }, [state.succeeded, pathname]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const email = String(fields.get('email') || '').trim();
    const phone = String(fields.get('phone') || '').trim();
    if (!email && !phone) {
      setContactError(true);
      document.getElementById('native-work-email')?.focus();
      return;
    }
    setContactError(false);
    if (local) {
      setLocalResult(true);
      return;
    }
    const message = [fields.get('Product'), fields.get('Cargo_Details'), incoming.get('notes'),
      fields.get('Warehouse_Postcode') ? c.postcode + ' ' + fields.get('Warehouse_Postcode') : '',
      fields.get('Requested_Date') ? c.requestDate + ' ' + fields.get('Requested_Date') : '',
      fields.get('message')].filter(Boolean).join('\n');
    fields.set('message', message);
    await send(fields);
  }

  if (state.succeeded) return <p role="status" className="east-site-status">{c.success}</p>;

  return <form className="east-site-form" onSubmit={handleSubmit} data-native-local-inquiry={locale}>
    <fieldset disabled={!ready}>
      <label className="east-site-form-wide">{c.quote}
        <select name="Lead_Goal" value={goal} onChange={event => {setGoal(event.target.value); setLocalResult(false);}}>
          {goals.map((item,i) => <option value={item} key={item}>{c.goals[i]}</option>)}
          {goal === 'Freight Only' && <option value={goal}>{c.goals[2]}</option>}
        </select>
      </label>
      {(freight || goal === goals[1]) && <label>{c.origin}<input name="Origin" maxLength={120} defaultValue={incoming.get('originText') || ''} required={freight}/></label>}
      <label>{c.destination}<input name="Destination" maxLength={160} required
        defaultValue={incoming.get('destinationText') || incoming.get('dest') || ''}/></label>
      {freight && <>
        <label>{c.postcode}<input name="Warehouse_Postcode" autoComplete="postal-code" maxLength={16}
          defaultValue={incoming.get('warehousePostcode') || ''}/></label>
        <label>{c.mode}<select name="Selected_Service" value={mode} onChange={event => setMode(event.target.value)}>
          {modes.map((value,i) => <option key={value} value={value}>{c.modes[i]}</option>)}
        </select></label>
        <label>{c.marine}<select name="Shipment_Type" defaultValue={incoming.get('shipmentType') || ''}>
          <option value="">{c.shipmentUnknown}</option><option value="FCL">FCL</option><option value="LCL">LCL</option>
        </select></label>
        <label>{c.scope}<select name="Delivery_Scope" defaultValue={incoming.get('deliveryScope') || ''}>
          {scopes.map((scope,i) => <option key={scope} value={scope}>{c.scopes[i]}</option>)}
        </select></label>
      </>}
      <label className="east-site-form-wide">{freight ? c.cargo : c.product}
        <textarea key={freight ? 'cargo' : 'product'} rows={3} required maxLength={1700}
          name={freight ? 'Cargo_Details' : 'Product'} placeholder={freight ? c.cargoPlaceholder : c.productPlaceholder}
          defaultValue={incoming.get('productScope') || incoming.get('overviewBrief') || ''}/></label>
      {freight && <>
        <label>kg<input name="Weight_KG" type="number" min="0.01" step="any" inputMode="decimal"/></label>
        <label>m³<input name="Volume_CBM" type="number" min="0.001" step="any" inputMode="decimal"/></label>
        <p className="east-site-form-wide">{c.measures}</p>
      </>}
      <label>{c.requestDate}<input name="Requested_Date" type="date"/></label>
      <label>{c.owner}<input name="name" required maxLength={100}/></label>
      <label>{c.email}<input name="email" id="native-work-email" type="email" aria-describedby="native-contact-help" maxLength={180}/></label>
      <label>{c.phone}<input name="phone" type="tel" aria-describedby="native-contact-help" maxLength={50}/></label>
      <p id="native-contact-help" className="east-site-form-wide">{c.contactHelp}</p>
      {contactError && <p role="alert" className="east-site-form-wide east-site-error">{c.contactError}</p>}
      {freight && /^\/(?:ja|ko)\/shipping-from-china-to-(?:australia|new-zealand|thailand|turkey)\/$/.test(incoming.get('entryPage') ?? '') && incoming.get('notes') &&
        <p className="east-site-form-wide" data-quote-notes-review>{incoming.get('notes')}</p>}
      <label className="east-site-form-wide">{c.notes}<textarea name="message" rows={2} maxLength={2000}/></label>
      <input type="hidden" name="Lead_Source" value={incoming.get('source') || 'quote_page'}/>
      <input type="hidden" name="Entry_Page" value={incoming.get('entryPage') || pathname}/>
      <input type="hidden" name="Language" value={locale}/>
      {incoming.has('industry') && <input type="hidden" name="Industry" value={incoming.get('industry')!}/>}
      {incoming.has('deliveryTerms') && <input type="hidden" name="Delivery_Terms" value={incoming.get('deliveryTerms')!}/>}
      <div className="east-site-form-wide">
        <button className="gulf-cta" type="submit" disabled={state.submitting}>{local ? c.review : c.submit}</button>
        {localResult && <p role="status" className="east-site-status">{c.localResult}</p>}
        {state.errors && <p role="alert" className="east-site-error">{c.error}</p>}
      </div>
    </fieldset>
  </form>;
}
