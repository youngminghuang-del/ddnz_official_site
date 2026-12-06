import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { useSubmit } from '@formspree/react';
import { DDNZ_INQUIRY_FORM } from '../../config/inquiryForm';
import IntentChoice, { intentCopy } from '../inquiry/IntentChoice';
import { inquiryIntent } from '../inquiry/intent.mjs';
import { ARTICLE_SITE_URL } from '../../lib/notionArticleRouting';
import { includesThaiRelease } from './availability';
import { ArrowRight, Check } from 'lucide-react';
import HomepageMain from '../../pages/HomepageMain';
import HomepageSections from '../../pages/HomepageSections';
import { ThaiHomepageScope, thaiDestinations, thaiIndustries } from './homeLocale';
import { thaiFreightOptions, thaiFreightScenarios } from './copy';
import { thaiRoutes } from './routes.mjs';
import SourcingServicePage from '../../pages/SourcingServicePage';
import InsightsHub from '../../pages/InsightsHub';
import LocalizedOverviewContent from '../overview/LocalizedOverviewContent';
import { ThaiBreadcrumbs, ThaiPageSchema, thaiPageIdentity } from './pageIdentity';
import { ThaiSiteFooter, ThaiSiteHeader } from './ThaiSiteChrome';
import ThaiFreightPage from './ThaiFreightPage';
import { thaiFreightReference } from './ThaiFreightRates';
import './thai-preview.css';

const path = (name: string) => name.replace(/\/?$/, '/');

function ThaiInquiry({ search, liveInquiry }: { search: string; liveInquiry: boolean }) {
  const params = new URLSearchParams(search);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const hasContext = Boolean(inquiryIntent(params) || params.get('scenario') || params.get('shipmentType'));
  if (!hasContext && !selectedGoal) {
    return <IntentChoice locale="th" onChoose={setSelectedGoal} />;
  }

  if (selectedGoal) params.set('leadGoal', selectedGoal);
  return <>
    {!hasContext && <div className="thai-wrap pt-4">
      <button type="button" onClick={() => setSelectedGoal(null)} className="min-h-11 text-sm font-semibold text-purple-800 underline">
        {intentCopy.th[8]}
      </button>
    </div>}
    <ThaiQuote search={params.toString()} liveInquiry={liveInquiry} />
  </>;
}
function ThaiQuote({ search, liveInquiry }: { search: string; liveInquiry: boolean }) {
  const params = new URLSearchParams(search);
  const scenario = params.get('scenario');
  const deliveryOption = thaiFreightOptions.find(item => item.id === scenario);
  const option = deliveryOption ?? thaiFreightScenarios.find(item => item.id === scenario);
  const rate = thaiFreightReference(params);
  const goal = params.get('leadGoal');
  const source = params.get('source') || '';
  const method = source === 'air_freight'
    ? { service: 'Air', label: 'ขนส่งทางอากาศ' }
    : source === 'lcl_shipping' || params.get('shipmentType') === 'LCL'
      ? { service: 'Sea', shipmentType: 'LCL', label: 'ขนส่งทางเรือแบบไม่เต็มตู้ (LCL)' }
      : null;
  const industry = params.get('industry') || '';
  const market = params.get('dest') || '';
  const buyingBrief = params.get('overviewBrief')?.slice(0, 8000) || '';
  const marketName = thaiDestinations[market] ?? market;
  const industryName = thaiIndustries[industry] ?? industry;
  const [kind, setKind] = useState(goal === 'Supplier Inspection & Consolidation'
    ? 'inspection' : goal === 'Product Sourcing' || scenario === 'products' || scenario === 'oem' ? 'products' : 'freight');
  const [error, setError] = useState<{ field: string; message: string } | null>(null);
  const [received, setReceived] = useState(false);
  const [ready, setReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deliveryError, setDeliveryError] = useState(false);
  const sending = useRef(false);
  const submitInquiry = useSubmit(DDNZ_INQUIRY_FORM);
  useEffect(() => setReady(true), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || sending.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const filled = (name: string) => String(fields.get(name) || '').trim();
    const issue = ([
      ['Destination', !filled('Destination'), 'กรุณาระบุปลายทาง'],
      ['message', !filled('message'), 'กรุณากรอกรายละเอียดสินค้า'],
      ['name', !filled('name'), 'กรุณากรอกชื่อผู้ติดต่อ'],
      ['email', !filled('email') && !filled('phone'), 'กรุณากรอกอีเมลหรือหมายเลขโทรศัพท์อย่างน้อยหนึ่งช่อง'],
      ['email', form.querySelector<HTMLInputElement>('[name="email"]')?.validity.typeMismatch, 'กรุณากรอกอีเมลให้ถูกต้อง'],
    ] as const).find(([, invalid]) => invalid);
    if (issue) {
      const [field, , message] = issue;
      setError({ field, message });
      form.querySelector<HTMLElement>(`[name="${field}"]`)?.focus();
      return;
    }
    setError(null);
    if (!liveInquiry) {
      setReceived(true);
      return;
    }
    fields.set('Lead_Goal', filled('leadGoal'));
    fields.delete('leadGoal');
    fields.set('Lead_Source', /^[a-z0-9_]{1,80}$/.test(source) ? source : 'thai_quote');
    if (industryName && Object.hasOwn(thaiIndustries, industry)) fields.set('Product_Category', industry);
    fields.set('Language', 'th');
    if (kind !== 'freight') fields.set('Product_or_Order_Details', filled('message'));
    if (kind === 'freight' && rate?.container) {
      fields.set('Shipment_Type', 'FCL');
      fields.set('Container_Size', rate.container);
    }
    if (kind === 'freight' && rate?.row) fields.set('Freight_Rate_Reference', rate.row);
    if (kind === 'freight' && option) fields.set('Quote_Scenario', option.id);
    if (kind === 'products' && scenario === 'oem') fields.set('Quote_Scenario', 'oem');
    sending.current = true;
    setSubmitting(true);
    setDeliveryError(false);
    try {
      const result = await submitInquiry(fields);
      if (result.kind === 'success') setReceived(true);
      else setDeliveryError(true);
    } catch {
      setDeliveryError(true);
    } finally {
      sending.current = false;
      setSubmitting(false);
    }
  }

  const fieldError = (field: string) => error?.field === field
    ? { 'aria-invalid': true, 'aria-describedby': 'thai-quote-error' }
    : {};

  return <div className="thai-section thai-wrap thai-quote">
    <header>
      <h1>ขอใบเสนอราคา</h1>
      <p>แจ้งข้อมูลสินค้าและปลายทาง เพื่อให้ทีมประเมินรุ่นสินค้า การขนส่ง หรือจุดส่งมอบ</p>
    </header>
    {received ? <section className="thai-confirmation" role="status" aria-live="polite">
      <Check aria-hidden="true" />
      <h2>{liveInquiry ? 'ส่งคำขอใบเสนอราคาแล้ว' : 'กรอกข้อมูลครบแล้ว'}</h2>
      <p>{liveInquiry ? 'ทีมงานจะติดต่อกลับทางอีเมลหรือหมายเลขโทรศัพท์ที่คุณแจ้งไว้' : 'นี่เป็นการทดสอบแบบฟอร์ม ข้อมูลยังไม่ได้ส่งให้ทีมงาน'}</p>
      <button className="thai-button" onClick={() => setReceived(false)}>{liveInquiry ? 'ส่งคำขอใหม่' : 'ทดลองกรอกอีกครั้ง'}</button>
    </section> : <form className="thai-form" method="post" onSubmit={submit} noValidate aria-busy={submitting}>
      <fieldset><legend>ต้องการขอราคาเรื่องใด</legend><div className="thai-choice">
        <label><input type="radio" name="leadGoal" value="Freight Export" checked={kind === 'freight'} onChange={() => setKind('freight')} /> ขนส่งจากจีน</label>
        <label><input type="radio" name="leadGoal" value="Product Sourcing" checked={kind === 'products'} onChange={() => setKind('products')} /> สั่งผลิตหรือซื้อราคาส่ง</label>
        <label><input type="radio" name="leadGoal" value="Supplier Inspection & Consolidation" checked={kind === 'inspection'} onChange={() => setKind('inspection')} /> ตรวจสินค้าและรวมสินค้า</label>
      </div></fieldset>
      {industryName && Object.hasOwn(thaiIndustries, industry) && <p className="thai-prefill">หมวดสินค้าที่เลือก <strong>{industryName}</strong></p>}
      {kind === 'products' && scenario === 'oem' && <p className="thai-prefill">รายการที่เลือก <strong>สั่งผลิตสินค้า OEM จากจีน</strong></p>}
      {kind === 'freight' && rate && <p className="thai-prefill" data-scenario="fcl-reference">
        เส้นทางที่เลือก <strong>{[rate.origin, rate.destination].filter(Boolean).join(' → ')}</strong>
        {rate.container && <> · <bdi>{rate.container}</bdi></>}
        {rate.row && <> · <bdi>{rate.row}</bdi></>}
      </p>}
      {kind === 'freight' && method && !option && !rate && <>
        <p className="thai-prefill">วิธีขนส่งที่เลือก <strong>{method.label}</strong></p>
        <input type="hidden" name="Selected_Service" value={method.service} />
        {method.shipmentType && <input type="hidden" name="Shipment_Type" value={method.shipmentType} />}
      </>}
      {kind === 'freight' && option && <>
        <p className="thai-prefill" data-scenario={option.id}>จุดส่งมอบที่เลือก <strong>{option.place}</strong></p>
        <input type="hidden" name="Destination_Context" value={option.destination} />
        <input type="hidden" name="Shipment_Type" value={option.type} />
        <input type="hidden" name="Delivery_Scope" value={option.scope} />
      </>}
      <div className="thai-fields">
        {kind === 'freight' && <label>เมืองรับสินค้าในจีน<input name="Origin" placeholder="เช่น กว่างโจว" defaultValue={rate?.origin} /></label>}
        <label>เมืองและรหัสไปรษณีย์ปลายทาง<input key={kind} name="Destination" {...fieldError('Destination')} defaultValue={kind === 'freight' ? (rate?.destination || deliveryOption?.city || marketName || 'ประเทศไทย') : marketName || 'ประเทศไทย'} required /></label>
      </div>
      <label>{kind === 'freight' ? 'รายละเอียดสินค้า จำนวน ขนาดและน้ำหนัก' : kind === 'inspection' ? 'รายละเอียดสินค้า โรงงาน และงานที่ต้องการให้ตรวจ' : scenario === 'oem' ? 'ประเภทสินค้า สเปกและจำนวนสั่งผลิต' : 'ชื่อสินค้า รุ่นและจำนวนที่ต้องการ'}<textarea name="message" {...fieldError('message')} rows={4} defaultValue={kind === 'products' ? buyingBrief : undefined} required /></label>
      <label>ชื่อผู้ติดต่อ<input name="name" {...fieldError('name')} autoComplete="name" required /></label>
      <div className="thai-fields">
        <label>อีเมล<input name="email" type="email" autoComplete="email" {...fieldError('email')} /></label>
        <label>โทรศัพท์ / WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      {error && <p className="thai-error" id="thai-quote-error" role="alert">{error.message}</p>}
      {deliveryError && <p className="thai-error" role="alert">ส่งคำขอไม่สำเร็จ กรุณาลองอีกครั้ง</p>}
      <p className="thai-form-note">กรอกอีเมลหรือโทรศัพท์อย่างน้อยหนึ่งช่อง</p>
      <button className="thai-button" type="submit" disabled={!ready || submitting}>
        {submitting ? 'กำลังส่ง…' : liveInquiry ? 'ส่งคำขอใบเสนอราคา' : 'ทดลองส่งแบบฟอร์ม'}
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    </form>}
  </div>;
}

export default function ThaiPreview({
  pathname,
  search,
  liveInquiry = includesThaiRelease && typeof window !== 'undefined' && window.location.origin === ARTICLE_SITE_URL,
}: { pathname?: string; search?: string; liveInquiry?: boolean } = {}) {
  const location = useLocation();
  const query = search ?? location.search;
  const page = path(pathname ?? location.pathname);
  const { kind: serviceKind, meta: searchCopy } = thaiPageIdentity(page);
  const isFreight = page === thaiRoutes.freight;
  const isQuote = page === thaiRoutes.quote;

  useEffect(() => {
    document.documentElement.lang = 'th';
    document.documentElement.dir = 'ltr';
    document.title = searchCopy.title;
    const description = document.head.querySelector<HTMLMetaElement>('meta[name="description"]') || document.createElement('meta');
    description.name = 'description';
    description.content = searchCopy.description;
    if (!description.isConnected) document.head.append(description);
  }, [searchCopy]);

  return <div className="ddnz-home thai-site" lang="th">
    <a className="ddnz-skip-link" href="#main-content">ข้ามไปยังเนื้อหาหลัก</a>
    <ThaiPageSchema route={page} />
    <ThaiSiteHeader page={page} />
    {serviceKind ? <SourcingServicePage kind={serviceKind} locale="th" /> : page === thaiRoutes.sourcing || page === thaiRoutes.products
      ? <LocalizedOverviewContent kind={page === thaiRoutes.products ? 'products' : 'sourcing-services'} locale="th" />
      : page === thaiRoutes.insights ? <InsightsHub locale="th" /> : isFreight ? <ThaiFreightPage /> : isQuote
      ? <main id="main-content" className="thai-preview"><ThaiBreadcrumbs route={thaiRoutes.quote} className="thai-wrap pt-5 text-sm" /><ThaiInquiry key={query} search={query} liveInquiry={liveInquiry} /></main>
      : <ThaiHomepageScope.Provider value>
          <HomepageMain><HomepageSections /></HomepageMain>
        </ThaiHomepageScope.Provider>}
    <ThaiSiteFooter page={page} />
  </div>;
}
