import {vietnameseHomeLink} from '../vietnamese-preview/homeLocale';
import { ThaiBreadcrumbs } from '../thai-preview/pageIdentity';
import { thaiRoutes } from '../thai-preview/routes.mjs';
import KitchenRetailReferences from './components/KitchenRetailReferences';
import { ChineseKitchenSupport, chineseDealerPriceHref, chineseProjectPlanningHref } from './components/ChineseKitchenSupport';
import ChineseCookingDirectory from './ChineseCookingDirectory';
import { chineseCookingModelLinks } from './data/inductionPage.mjs';
import { localizedProductPath } from '../../lib/productLocalization.mjs';
import { coffeeEquipmentPath } from './data/catalogueNavigation.mjs';
import { kitchenPilotPaths, kitchenPurchasePaths } from './data/purchase-paths.mjs';
import { purchaseFlow } from './locales/purchase-flow.mjs';
import ProgressiveSection,{experienceCopy,revealDisclosureTarget} from '../product-experience/ProgressiveSection';
import CoffeeDirectory from '../coffee/CoffeeDirectory';
import ProductSeries,{SeriesEntry} from '../product-series/ProductSeries';
import KitchenManufacturing from './KitchenManufacturing';
import EquipmentBuyingSupport from '../equipment-buying-support/EquipmentBuyingSupport';
import InductionCatalogue, {InductionEntry} from './components/InductionCatalogue';
import CatalogueHeroMedia, { kitchenHeroLabels } from '../../components/catalogue-hero/CatalogueHeroMedia';
import GulfKitchenPlanning, { GulfKitchenEntry } from './components/GulfKitchenPlanning.jsx';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  KITCHEN_LIST_STORAGE_KEY, addKitchenSelection, buildLocalizedKitchenInquiry, cleanKitchenSelection,
  filterKitchenProducts, getLocalizedKitchenAssortments, getLocalizedKitchenProducts,
  kitchenCopy, kitchenReferenceStatus, localMoney, localNumber, parseKitchenQuantity, toggleKitchenComparison,
  validateLocalizedKitchenInquiry,
} from './data/localization.mjs';
import { buildDraftLinks, createInquirySubmitter, currentHostname, isProductionHost } from './data/inquiry.mjs';
import { directKitchenInquirySourceFields } from '../inquiry/InquirySourceFields';
import LocalizedKitchenMargin from './components/LocalizedKitchenMargin.jsx';
import { quantityBand } from './data/model.mjs';
import { IsolatedText } from './components/LocalizedKitchenText.jsx';

// No Router, context or stylesheet dependency: this tree also supplies the static HTML body.
// Optional initial state is useful for isolated rendering; the browser restores the shared list after hydration.
export default function LocalizedKitchenContent({ locale, activeAnchor = '', initialList = {}, initialCompared = [], initialForm = {}, onAction = (_action, _detail = undefined) => {} }) {
  const t = kitchenCopy(locale), u = t.ui;
  const vi=locale==='vi';
  const chinese = locale === 'zh' || locale === 'zh-cn';
  const flow = purchaseFlow[locale === 'zh-cn' ? 'zh' : locale];
  const purchaseLabels = [flow.individual, flow.dealer, flow.project];
  const products = useMemo(() => getLocalizedKitchenProducts(locale), [locale]);
  const assortments = useMemo(() => getLocalizedKitchenAssortments(locale), [locale]);
  const [visibleModels, setVisibleModels] = useState(8);
  const [category, setCategory] = useState(''), [search, setSearch] = useState('');
  const [list, setList] = useState(() => cleanKitchenSelection(initialList));
  const [compared, setCompared] = useState(() => [...new Set(initialCompared)].filter(id => products.some(product => product.id === id)).slice(0, 3));
  const [quantityDrafts, setQuantityDrafts] = useState({}), [quantityErrors, setQuantityErrors] = useState({});
  const [form, setForm] = useState({ country: '', otherCountry: '', type: 'importer', port: '', company: '', contact: '', notes: '', ...initialForm });
  const [contact, setContact] = useState({ name: '', email: '' }), [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(''), [storageWarning, setStorageWarning] = useState(false), [restored, setRestored] = useState(false);
  // Published SSR starts with visitor-facing submission copy; the actual transport always checks its hostname.
  const [production, setProduction] = useState(true), [pending, setPending] = useState(false);
  const [submission, setSubmission] = useState({ status: 'idle', fingerprint: '', message: '' });
  const submitter = useRef(null);
  if (!submitter.current) submitter.current = createInquirySubmitter();
  const actualForm = { ...form, country: form.country === 'other' ? form.otherCountry : form.country };
  const payload = useMemo(() => buildLocalizedKitchenInquiry(locale, { list, form: actualForm, ...contact }), [locale, list, form, contact]);
  const fingerprint = JSON.stringify(payload);
  const status = submission.fingerprint === fingerprint ? submission.status : 'idle';
  const links = buildDraftLinks(payload);
  const selected = products.filter(product => list[product.id]);
  const comparedProducts = products.filter(product => compared.includes(product.id));
  const count = Object.values(list).reduce((sum, units) => sum + units, 0);
  const matchingProducts = filterKitchenProducts(products, { category, search });
  const filtered = chinese ? matchingProducts.filter(product => !chineseCookingModelLinks.has(product.id)) : matchingProducts;
  const movedMatches = chinese && search.trim() ? matchingProducts.filter(product => chineseCookingModelLinks.has(product.id)) : [];
  const invalidQuantities = Object.values(quantityErrors).some(Boolean);
  const draftsAvailable = selected.length > 0 && !invalidQuantities && actualForm.country.trim().length > 0;

  useEffect(() => {
    setProduction(isProductionHost(currentHostname()));
    try {
      const saved = window.localStorage.getItem(KITCHEN_LIST_STORAGE_KEY);
      if (saved !== null) setList(cleanKitchenSelection(JSON.parse(saved)));
    } catch { setStorageWarning(true); }
    setRestored(true);
    const id = new URLSearchParams(window.location.search).get('model');
    const product = products.find(item => item.id === id);
    if (product) { setSearch(product.model); onAction('model_entry'); }
  }, []);
  useEffect(() => {
    if (!restored) return;
    try { window.localStorage.setItem(KITCHEN_LIST_STORAGE_KEY, JSON.stringify(list)); }
    catch { setStorageWarning(true); }
  }, [list, restored]);

  function add(selection, message = u.added, action = 'add_to_list') {
    setList(previous => addKitchenSelection(previous, selection));
    for (const id of Object.keys(selection)) {
      setQuantityDrafts(previous => { const next = { ...previous }; delete next[id]; return next; });
      setQuantityErrors(previous => { const next = { ...previous }; delete next[id]; return next; });
    }
    setErrors(previous => ({ ...previous, list: undefined }));
    setNotice(message);
    onAction(action);
  }
  function remove(id) {
    setList(previous => { const next = { ...previous }; delete next[id]; return next; });
    setQuantityDrafts(previous => { const next = { ...previous }; delete next[id]; return next; });
    setQuantityErrors(previous => { const next = { ...previous }; delete next[id]; return next; });
  }
  function updateQuantity(id, value) {
    setQuantityDrafts(previous => ({ ...previous, [id]: value }));
    const units = parseKitchenQuantity(value);
    setQuantityErrors(previous => ({ ...previous, [id]: units === null }));
    if (units !== null) setList(previous => ({ ...previous, [id]: units }));
    setSubmission({ status: 'idle', fingerprint: '', message: '' });
  }
  function toggleCompare(id) {
    const next = toggleKitchenComparison(compared, id);
    setCompared(next.ids);
    if (next.limited) setNotice(u.compareLimit);
    else onAction('compare_models');
  }
  function updateForm(field, value) {
    setForm(previous => ({ ...previous, [field]: value }));
    if (field === 'country' || field === 'otherCountry') setErrors(previous => ({ ...previous, country: undefined }));
  }
  function updateContact(field, value) {
    setContact(previous => ({ ...previous, [field]: value }));
    setErrors(previous => ({ ...previous, [field]: undefined }));
  }
  async function sendInquiry(event) {
    event.preventDefault();
    if (submitter.current.pending || status === 'success' || status === 'preview') return;
    const nextErrors = validateLocalizedKitchenInquiry(locale, { ...contact, list, form: actualForm });
    if (invalidQuantities) nextErrors.list = u.quantityError;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const first = invalidQuantities ? `quantity-${Object.keys(quantityErrors).find(id => quantityErrors[id])}` : nextErrors.list ? 'commercial-kitchen-equipment' : nextErrors.country ? (form.country === 'other' ? 'kitchen-other-country' : 'kitchen-country') : nextErrors.name ? 'kitchen-name' : 'kitchen-email';
      document.getElementById(first)?.focus();
      return;
    }
    setPending(true);
    try {
      const result = await submitter.current.submit(payload, {
        hostname: currentHostname(),
        sourceFields: directKitchenInquirySourceFields('commercial_kitchen_product'),
      });
      if (result.mode === 'blocked') return;
      setSubmission({ fingerprint, status: result.mode === 'preview' ? 'preview' : 'success', message: result.mode === 'preview' ? u.previewSuccess : u.success });
      if (result.mode === 'production') onAction('submit_success', { mode: 'production', productCount: selected.length, unitCount: count });
    } catch {
      setSubmission({ fingerprint, status: 'error', message: u.sendError });
      if (isProductionHost(currentHostname())) onAction('submit_error', { mode: 'production', productCount: selected.length, unitCount: count });
    } finally { setPending(false); }
  }
  const fieldError = (field, id) => errors[field] ? <small className="localized-error" id={id} role="alert">{errors[field]}</small> : null;
  const catalogCards = filtered.map((product, index) => <article className={'product localized-product' +
    (chinese && !search && !category && index >= visibleModels ? ' kitchen-model-paged' : '')} id={`${product.handbookGroup?'catalog':'model'}-${product.id}`} key={product.id} data-product-id={product.id}>
          <img className="localized-product-photo" src={product.image} srcSet={product.imageSmall ? `${product.imageSmall} 600w, ${product.image} 1200w` : undefined} sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 25vw" width="1200" height="900" alt={`${product.name} — ${product.displayModel}`} loading="lazy"/>
          <div className="localized-card-body"><p className="eyebrow">{product.categoryLabel}</p><h3>{product.name}</h3><p className="localized-model">{u.model}: <IsolatedText>{product.displayModel}</IsolatedText></p><p className="localized-metric"><IsolatedText>{product.metric}</IsolatedText></p><p className="fine"><IsolatedText>{product.detail}</IsolatedText></p>
            <KitchenPrice product={product} locale={locale}/>
            <details className="localized-specs"><summary>{u.details}</summary><dl><dt>{u.model}</dt><dd><IsolatedText>{product.displayModel}</IsolatedText>{product.model.includes('variant') && <small>{u.variant}</small>}</dd><dt>{u.dimensions}</dt><dd><IsolatedText>{product.dimensions}</IsolatedText></dd>{product.localizedSpecs.map(spec => <React.Fragment key={spec.key}><dt>{spec.label}</dt><dd><IsolatedText>{spec.value}</IsolatedText></dd></React.Fragment>)}</dl><p className="fine"><IsolatedText>{product.note}</IsolatedText></p><p className="fine"><IsolatedText>{product.imageNote}</IsolatedText></p></details>
            <div className="localized-card-actions"><label className="localized-compare-check"><input type="checkbox" checked={compared.includes(product.id)} onChange={() => toggleCompare(product.id)} aria-label={`${u.compare}: ${product.displayModel}`}/>{u.compare}</label><button className="button outline" type="button" onClick={() => add({ [product.id]: 1 })} aria-label={`${u.add}: ${product.displayModel}`}>{u.add}</button></div>
            {chinese && product.quote && <a className="text-link" href={chineseDealerPriceHref(product.id, list[product.id])}>用此型号估算毛利 ↗</a>}
          </div>
        </article>);
  const comparison = <section className={`section wrap localized-comparison ${comparedProducts.length?'':'comparison-empty'}`} id="commercial-kitchen-compare" aria-labelledby="localized-compare-title"><h2 id="localized-compare-title">{u.compareTitle}</h2><p>{u.compareHelp}</p>
        {!comparedProducts.length ? <p className="localized-empty">{u.compareEmpty}</p> : <><div className="localized-table-scroll" role="region" aria-label={u.compareTitle} tabIndex={0}><table className="compare-table"><caption>{u.compareTitle}</caption><thead><tr><th scope="col">{u.model}</th>{comparedProducts.map(product => <th scope="col" key={product.id}><IsolatedText>{product.displayModel}</IsolatedText><p>{product.name}</p><button className="text-link" type="button" onClick={() => toggleCompare(product.id)} aria-label={`${u.removeCompare}: ${product.displayModel}`}>{u.removeCompare}</button></th>)}</tr></thead><tbody>
          <tr><th scope="row">{u.metric}</th>{comparedProducts.map(product => <td key={product.id}><IsolatedText>{product.metric}</IsolatedText></td>)}</tr>
          <tr><th scope="row">{u.dimensions}</th>{comparedProducts.map(product => <td key={product.id}><IsolatedText>{product.dimensions}</IsolatedText></td>)}</tr>
          <tr><th scope="row">{u.details}</th>{comparedProducts.map(product => <td key={product.id}><dl>{product.localizedSpecs.map(spec => <React.Fragment key={spec.key}><dt>{spec.label}</dt><dd><IsolatedText>{spec.value}</IsolatedText></dd></React.Fragment>)}</dl></td>)}</tr>
          <tr><th scope="row">{u.price}</th>{comparedProducts.map(product => <td key={product.id}><KitchenPrice product={product} locale={locale}/><button type="button" className="button outline" onClick={() => add({ [product.id]: 1 })}>{u.add}</button></td>)}</tr>
        </tbody></table></div><button className="text-link" type="button" onClick={() => setCompared([])}>{u.clearCompare}</button></>}
        <p className="fine">{u.electricity}</p>
      </section>;
  const inquirySection = <section className="section wrap" id="commercial-kitchen-list" aria-labelledby="localized-list-title"><h2 id="localized-list-title">{u.listTitle}</h2><p>{u.listHelp}</p>{chinese && <p className="fine">询价时请写明目的地和现场电源，并确认安装空间、包装和交期。</p>}<p>{u.modelCount}: <bdi dir="ltr">{localNumber(selected.length, locale)}</bdi> · {u.unitCount}: <bdi dir="ltr">{localNumber(count, locale)}</bdi></p>
        {storageWarning && <p className="fine" role="status">{u.storageUnavailable}</p>}
        {!selected.length ? <div className="localized-empty"><p>{u.emptyList}</p><a className="button outline" href="#commercial-kitchen-equipment">{u.explore}</a></div> : <><p className="fine" id="kitchen-quantity-help"><IsolatedText>{u.quantityHelp}</IsolatedText></p><div className="localized-selected-list">{selected.map(product => <article className="localized-selected-row" key={product.id} data-selected-id={product.id}><img src={product.imageSmall || product.image} alt={product.name} width="120" height="90" loading="lazy"/><div><h3><IsolatedText>{product.displayModel}</IsolatedText></h3><p>{product.name}</p><p className="fine">{product.quote ? kitchenReferenceStatus(product, list[product.id]) === 'below' ? u.belowTier : u.atTier : u.pendingHelp}</p></div><label htmlFor={`quantity-${product.id}`}>{u.quantity}<input id={`quantity-${product.id}`} inputMode="numeric" dir="ltr" value={quantityDrafts[product.id] ?? localNumber(list[product.id], locale, { useGrouping: false })} onChange={event => updateQuantity(product.id, event.target.value)} aria-label={`${u.quantity}: ${product.displayModel}`} aria-invalid={Boolean(quantityErrors[product.id])} aria-describedby={`kitchen-quantity-help${quantityErrors[product.id] ? ` quantity-error-${product.id}` : ''}`}/>{quantityErrors[product.id] && <small id={`quantity-error-${product.id}`} className="localized-error" role="alert">{u.quantityError}</small>}</label><button type="button" className="text-link" aria-label={`${u.remove}: ${product.displayModel}`} onClick={() => remove(product.id)}>{u.remove}</button></article>)}</div><button className="text-link" type="button" onClick={() => { setList({}); setQuantityDrafts({}); setQuantityErrors({}); }}>{u.clearList}</button></>}
        {fieldError('list', 'kitchen-list-error')}
        {(!chinese || selected.length > 0) && <form className="localized-inquiry" onSubmit={sendInquiry} noValidate aria-label={u.review}>
          <div className="localized-two-columns"><label htmlFor="kitchen-country">{u.country}<select id="kitchen-country" value={form.country} onChange={event => updateForm('country', event.target.value)} required aria-invalid={Boolean(errors.country)} aria-describedby={errors.country ? 'kitchen-country-error' : undefined}><option value="">{u.chooseCountry}</option>{Object.entries(t.countries).map(([key, label]) => <option key={key} value={key}>{label}</option>)}<option value="other">{u.otherCountry}</option></select>{fieldError('country', 'kitchen-country-error')}</label>
            {form.country === 'other' && <label htmlFor="kitchen-other-country">{u.destinationDetail}<input id="kitchen-other-country" value={form.otherCountry} maxLength={80} dir="auto" onChange={event => updateForm('otherCountry', event.target.value)} required aria-invalid={Boolean(errors.country)} aria-describedby={errors.country ? 'kitchen-country-error' : undefined}/></label>}
            <label>{u.port}<input value={form.port} maxLength={100} dir="auto" onChange={event => updateForm('port', event.target.value)}/></label><label>{u.buyerType}<select value={form.type} onChange={event => updateForm('type', event.target.value)}>{Object.entries(t.buyerTypes).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label><label>{u.company}<input value={form.company} maxLength={140} autoComplete="organization" dir="auto" onChange={event => updateForm('company', event.target.value)}/></label><label>{u.contact}<input value={form.contact} maxLength={160} dir="auto" onChange={event => updateForm('contact', event.target.value)}/></label>
          </div><label>{u.notes}<textarea value={form.notes} rows={4} maxLength={420} dir="auto" onChange={event => updateForm('notes', event.target.value)} aria-describedby="kitchen-notes-help"/></label><p className="fine" id="kitchen-notes-help">{u.notesHelp}</p>
          <div className="localized-two-columns"><label htmlFor="kitchen-name">{u.name}<input id="kitchen-name" value={contact.name} maxLength={100} autoComplete="name" dir="auto" required onChange={event => updateContact('name', event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'kitchen-name-error' : undefined}/>{fieldError('name', 'kitchen-name-error')}</label><label htmlFor="kitchen-email">{u.email}<input id="kitchen-email" type="email" value={contact.email} maxLength={254} autoComplete="email" dir="ltr" required onChange={event => updateContact('email', event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'kitchen-email-error' : undefined}/>{fieldError('email', 'kitchen-email-error')}</label></div>
          <details className="localized-request-review" open={chinese ? undefined : true}><summary>{u.review}</summary><p>{u.reviewHelp}</p>{invalidQuantities ? <p className="localized-error" role="alert">{u.quantityError}</p> : <pre><IsolatedText>{payload.message}</IsolatedText></pre>}</details>
          <details className="localized-privacy"><summary>{u.privacyTitle}</summary><p>{u.privacy}</p></details>
          <button className="button primary" type="submit" disabled={pending || status === 'success' || status === 'preview'}>{pending ? u.sending : status === 'success' ? u.sent : status === 'preview' ? u.simulated : production ? u.send : u.simulate}<Arrow locale={locale}/></button><p className="fine">{production ? u.productionHelp : u.previewHelp}</p>
          {status !== 'idle' && <p className={`localized-status is-${status}`} role={status === 'error' ? 'alert' : 'status'}>{submission.message}</p>}
          {draftsAvailable && <div className="localized-drafts"><p>{u.draftHelp}</p><a className="button outline" href={links.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => { if (production) onAction('whatsapp_draft', { mode: 'production', productCount: selected.length, unitCount: count }); }}>{u.whatsapp}<span aria-hidden="true">↗</span></a><a className="text-link" href={links.email} onClick={() => { if (production) onAction('email_draft', { mode: 'production', productCount: selected.length, unitCount: count }); }}>{u.emailDraft}<Arrow locale={locale}/></a></div>}
        </form>}
      </section>;
  return <section className="ddnz-kitchen kitchen-brand localized-kitchen" lang={locale} dir={t.dir} aria-label={u.pageLabel} onClick={event => {
    const href = event.target.closest?.('a')?.getAttribute('href');
    if (href === '#commercial-kitchen-list') onAction('start_brief');
    if (href?.endsWith('#commercial-kitchen-margin')) onAction('plan_margin');
  }}>
    <a className="skip" href="#commercial-kitchen-equipment">{u.skip}</a>
    <nav className="kitchen-subnav" aria-label={u.sections}>
      <a href="#commercial-kitchen-equipment">{u.equipment}</a>{(!chinese || comparedProducts.length >= 2) && <a href="#commercial-kitchen-compare">{u.compare}</a>}
      <SeriesEntry family="coffee" locale={locale}/>{chinese ? <a href="#kitchen-induction-range">热厨设备</a> : <><InductionEntry locale={locale}/><InductionEntry locale={locale} group="multi"/><InductionEntry locale={locale} group="steam"/><InductionEntry locale={locale} group="noodle"/><InductionEntry locale={locale} group="round"/><InductionEntry locale={locale} group="large"/></>}<a href="#commercial-kitchen-assortments">{u.assortments}</a>{chinese ? <a href={chineseDealerPriceHref()}>{t.margin.nav}</a> : <><a href="#commercial-kitchen-benchmarks">{u.prices}</a><a href="#commercial-kitchen-margin">{t.margin.nav}</a></>}
      <a href="#commercial-kitchen-guide">{u.guide}</a><a className="kitchen-subnav-list" href="#commercial-kitchen-list">{u.list} <bdi dir="ltr">{localNumber(count, locale)}</bdi></a>
    </nav>
    <main id={locale==='th'||vi?'main-content':'commercial-kitchen-top'}>
      {(locale==='th'||vi) && <span id="commercial-kitchen-top" />}
      {locale==='th' ? <ThaiBreadcrumbs route={thaiRoutes.kitchen} className="kitchen-breadcrumb wrap" /> :
      <nav className="kitchen-breadcrumb wrap" aria-label={u.breadcrumb}><ol><li><a href={`/${locale === 'zh' ? 'zh-cn' : locale}/`}>{u.home}</a></li><li aria-current="page">{u.pageLabel}</li></ol></nav>}
      <section className="hero wrap catalogue-hero">
        <div className="hero-copy"><p className="eyebrow">{u.audience}</p><h1>{u.heading}<br/><em>{u.emphasis}</em></h1><p className="hero-description"><IsolatedText>{[u.intro, flow.intro].filter(Boolean).join(' ')}</IsolatedText></p>
          <nav className="kitchen-purchase-paths kitchen-purchase-illustrated" aria-label={flow.nav}>
            {(chinese ? kitchenPilotPaths : kitchenPurchasePaths).map((item, index) => {
              const inPage = item.href.startsWith('#');
              return <a key={item.href} {...(inPage ? {href:item.href} : vi ? vietnameseHomeLink(item.href) : {href:localizedProductPath(item.href, locale)})}>
                <img src={item.image} alt="" width="64" height="48" decoding="async"/>
                <div><strong>{chinese ? item.zhLabel : purchaseLabels[index]}</strong>{chinese && <span>{item.zhDescription}</span>}</div>
                <span aria-hidden="true">{inPage ? '↓' : locale === 'ar' ? '↖' : '↗'}</span>
              </a>;
            })}
          </nav>{locale==='th' && <a className="text-link" href={thaiRoutes.induction}>ดูแค็ตตาล็อกเตาแม่เหล็กไฟฟ้าเชิงพาณิชย์ ↗</a>}<div className="markets">{Object.values(t.countries).map(country => <span key={country}>{country}</span>)}</div><GulfKitchenEntry locale={locale} href={chinese ? chineseProjectPlanningHref : undefined}/></div>
        <CatalogueHeroMedia src="/commercial-kitchen-media/kitchen-hero.webp" alt={u.heroAlt} scene language={locale} items={['ice-49-studio-v2.png','ZH-8A.webp','juice-1200.webp'].map((image,i)=>({src:'/commercial-kitchen-media/'+image,label:kitchenHeroLabels[locale==='zh-cn'?'zh':locale][i],href:'#commercial-kitchen-equipment'}))}/>
 </section>
      <section className="section wrap" id="commercial-kitchen-equipment" tabIndex={-1} aria-labelledby="localized-catalog-title">
        <div className="section-heading"><div><p className="eyebrow">{u.equipment}</p><h2 id="localized-catalog-title">{u.catalogTitle}</h2></div><p>{u.catalogHelp}</p></div>
        {chinese && <p className="mb-4">
          <a className="text-link inline-flex min-h-11 items-center" href={localizedProductPath(coffeeEquipmentPath, locale)}>比较商用咖啡机型号 <Arrow locale={locale}/></a>
        </p>}
        <div className="catalog-tools"><label className="localized-search">{u.search}<input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder={u.searchPlaceholder}/></label><div className="filters" aria-label={u.equipment}><button type="button" className={!category ? 'active' : ''} aria-pressed={!category} onClick={() => setCategory('')}>{u.all}</button>{Object.entries(t.categories).map(([key, label]) => <button type="button" key={key} className={category === key ? 'active' : ''} aria-pressed={category === key} onClick={() => setCategory(key)}>{label}</button>)}</div></div>
        <p className="catalog-meta" role="status">{u.results}: <bdi dir="ltr">{localNumber(filtered.length, locale)}</bdi></p>
        {chinese ? <>
          <div className="product-grid">{catalogCards}</div>
          {!search && !category && visibleModels < catalogCards.length && <button className="button outline kitchen-load-more" type="button"
            onClick={() => setVisibleModels(n => n + 8)}>加载更多型号（已显示 {visibleModels} / {catalogCards.length}）</button>}
        </> : <>
        <div className="product-grid">{catalogCards.slice(0,8)}</div>
        {catalogCards.length>8&&<details className="catalog-rest" open={Boolean(search||category)||undefined}><summary>{experienceCopy(locale).all} · {filtered.length}</summary><div className="product-grid">{catalogCards.slice(8)}</div></details>}
        </>}
        {movedMatches.length > 0 && <ul className="category-entry-links" aria-label="匹配的热厨设备">
          {movedMatches.map(product => <li key={product.id}><a href={chineseCookingModelLinks.get(product.id)}>{product.displayModel} · {product.name} ↗</a></li>)}
        </ul>}
        {!filtered.length && !movedMatches.length && <div className="localized-empty"><p>{u.noResults}</p><button type="button" className="button outline" onClick={() => { setSearch(''); setCategory(''); }}>{u.reset}</button></div>}
        <p className="localized-notice" role="status" aria-live="polite"><IsolatedText>{notice}</IsolatedText></p>
      </section>
      {chinese
        ? (comparedProducts.length >= 2 ? comparison : <span id="commercial-kitchen-compare"/>)
        : <ProgressiveSection title={u.compareTitle} locale={locale} openWhen={comparedProducts.length>0}>{comparison}</ProgressiveSection>}
      {chinese ? <><ChineseCookingDirectory/><CoffeeDirectory locale={locale} categoryCard activeAnchor={activeAnchor}/></> : <><InductionCatalogue locale={locale} onAdd={id=>add({[id]:1})} onCompare={toggleCompare} isCompared={id=>compared.includes(id)}/><InductionCatalogue locale={locale} group="multi" onAdd={id=>add({[id]:1})} onCompare={toggleCompare} isCompared={id=>compared.includes(id)}/><InductionCatalogue locale={locale} group="steam" onAdd={id=>add({[id]:1})} onCompare={toggleCompare} isCompared={id=>compared.includes(id)}/><InductionCatalogue locale={locale} group="noodle" onAdd={id=>add({[id]:1})} onCompare={toggleCompare} isCompared={id=>compared.includes(id)}/><InductionCatalogue locale={locale} group="round" onAdd={id=>add({[id]:1})} onCompare={toggleCompare} isCompared={id=>compared.includes(id)}/><InductionCatalogue locale={locale} group="large" onAdd={id=>add({[id]:1})} onCompare={toggleCompare} isCompared={id=>compared.includes(id)}/></>}
      <section className="section wrap" id="commercial-kitchen-assortments" aria-labelledby="localized-assortment-title">
        <h2 id="localized-assortment-title">{u.assortmentTitle}</h2>
        <p>{u.assortmentHelp}</p>
        <div className="localized-two-columns">
          {assortments.map(assortment => <article className={chinese ? 'localized-panel zh-assortment-card' : 'localized-panel'} key={assortment.name}>
            <h3>{assortment.name}</h3>
            <p>{assortment.description}</p>
            <ul className={chinese ? 'zh-assortment-models' : undefined}>
              {assortment.items.map(item => {
                const product = products.find(product => product.id === item.productId);
                return <li key={item.productId}>
                  {chinese && <img src={product.imageSmall || product.image} alt={product.name}
                    width="64" height="48" loading="lazy" decoding="async"/>}
                  {chinese
                    ? <span className="zh-assortment-model">
                      <strong><IsolatedText>{product.displayModel}</IsolatedText></strong>
                      <span>× <bdi dir="ltr">{localNumber(item.defaultQty, locale)}</bdi> {u.units}</span>
                    </span>
                    : <><IsolatedText>{product.displayModel}</IsolatedText> × <bdi dir="ltr">{localNumber(item.defaultQty, locale)}</bdi> {u.units}</>}
                </li>;
              })}
            </ul>
            <button type="button" className="button primary" onClick={() => add(assortment.selection, u.assortmentAdded, 'add_assortment')}>{u.addAssortment}</button>
          </article>)}
        </div>
      </section>
      <KitchenManufacturing locale={chinese ? 'zh' : locale}/>
      {chinese && inquirySection}
      {chinese ? <ChineseKitchenSupport/> : <>
      <ProgressiveSection title={u.guideTitle} locale={locale}><GulfKitchenPlanning locale={locale}/></ProgressiveSection>
      <ProgressiveSection title={u.marketTitle} locale={locale}>
        <KitchenRetailReferences locale={locale}/>
      <LocalizedKitchenMargin locale={locale} onAction={onAction} onUseQuantity={(id, units) => {
        setList(previous => ({ ...previous, [id]: units }));
        setQuantityDrafts(previous => { const next = { ...previous }; delete next[id]; return next; });
        setQuantityErrors(previous => { const next = { ...previous }; delete next[id]; return next; });
        setErrors(previous => ({ ...previous, list: undefined }));
        setNotice(t.margin.used);
        onAction('add_to_list');
        requestAnimationFrame(()=>revealDisclosureTarget('commercial-kitchen-list')?.scrollIntoView({ behavior: 'auto' }));
      }}/>
      </ProgressiveSection>
      <CoffeeDirectory locale={locale}/>
      <ProgressiveSection title={u.guideTitle} locale={locale}><section className="section wrap" id="commercial-kitchen-guide" aria-labelledby="localized-guide-title"><h2 id="localized-guide-title">{u.guideTitle}</h2><div className="localized-two-columns">{t.guides.map(item => <article className="localized-panel" key={item.title}><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div><p className="localized-price-explanation">{u.electricity}</p></section></ProgressiveSection>
      </>}
      {!chinese && <ProgressiveSection title={u.listTitle} locale={locale} openWhen={selected.length>0}>{inquirySection}</ProgressiveSection>}
      {!chinese && <ProgressiveSection title={experienceCopy(locale).more} locale={locale}><EquipmentBuyingSupport locale={locale}/></ProgressiveSection>}
      <section className="section wrap localized-faq" id="commercial-kitchen-faq" aria-labelledby="localized-faq-title"><h2 id="localized-faq-title">{u.faq}</h2>{t.faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
    </main>
  </section>;
}

export { LocalizedKitchenContent, IsolatedText };

function Arrow({ locale }) { return <span aria-hidden="true">{locale === 'ar' ? '←' : '→'}</span>; }

function KitchenPrice({ product, locale }) {
  const u = kitchenCopy(locale).ui;
  if (!product.quote) return <div className="quote-pending">{u.quotePending}<small>{u.pendingHelp}</small></div>;
  if (product.quote.tiers) return <div className="supply-price compact" data-reference-cny={product.quote.price} data-reference-units={product.quote.minUnits}>
    <span>{u.price} · {u.perUnit}</span><dl className="supply-price-tiers">{product.quote.tiers.map((tier,index)=><div key={tier.minUnits}><dt><bdi dir="ltr">{quantityBand(product.quote.tiers,index)}</bdi> {u.units}</dt><dd><bdi dir="ltr">{localMoney(tier.price,product.quote.currency,locale)}</bdi></dd></div>)}</dl>
    <small>{u.referenceTier}: <bdi dir="ltr">{localNumber(product.quote.minUnits,locale)}</bdi> {u.units}</small><small>{u.quoteOnly}</small>
  </div>;
  return <div className="supply-price compact" data-reference-cny={product.quote.price} data-reference-units={product.quote.minUnits}><span>{u.price}</span><strong><bdi dir="ltr">{localMoney(product.quote.price, product.quote.currency, locale)}</bdi></strong><small>{u.perUnit} · {u.referenceTier}: <bdi dir="ltr">{localNumber(product.quote.minUnits, locale)}</bdi> {u.units}</small><small><IsolatedText>{u.quoteOnly}</IsolatedText></small>{product.configurationNote && <small className="price-configuration"><IsolatedText>{product.configurationNote}</IsolatedText></small>}</div>;
}
