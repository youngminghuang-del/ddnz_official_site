import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useSubmit } from '@formspree/react';
import { DDNZ_INQUIRY_FORM } from '../../config/inquiryForm';
import { ARTICLE_SITE_URL } from '../../lib/notionArticleRouting';
import { includesThaiRelease } from './availability';
import { ArrowRight, ArrowUpRight, Check, Factory, PackageCheck, Ship } from 'lucide-react';
import HomeFactoryGallery from '../product-positioning/HomeFactoryGallery';
import { thaiFactoryCopy, thaiFreightOptions, thaiFreightScenarios, thaiSearchCopy } from './copy';
import { thaiRoutes } from './routes.mjs';
import { ThaiSiteFooter, ThaiSiteHeader } from './ThaiSiteChrome';
import ThaiFreightPage from './ThaiFreightPage';
import { thaiFreightReference } from './ThaiFreightRates';
import './thai-preview.css';

const path = (name: string) => name.replace(/\/?$/, '/');
const quoteLink = (scenario = '') => scenario ? thaiRoutes.quote + '?scenario=' + encodeURIComponent(scenario) : thaiRoutes.quote;

function Action({ href, children }: { href: string; children: ReactNode }) {
  return <a className="thai-button" href={href}>{children}<ArrowRight size={17} aria-hidden="true" /></a>;
}

function ThaiHome() {
  return <>
    <header className="thai-hero">
      <div className="thai-wrap thai-hero-grid">
        <div className="thai-hero-text">
          <p className="thai-brand-line">กว่างโจว ประเทศจีน</p>
          <h1>{thaiSearchCopy.home.heading}</h1>
          <p>DDNZ Global ผลิตตามสเปกและขายส่งให้ผู้นำเข้าและผู้จัดจำหน่ายในไทย ตั้งแต่ยืนยันตัวอย่างและตรวจคุณภาพ ไปจนถึงส่งออกจากจีน</p>
          <div className="thai-actions"><Action href={quoteLink('products')}>ขอราคา OEM หรือราคาส่ง</Action><a href={thaiRoutes.freight}>ขนส่งสินค้าจากจีนมาไทย <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        </div>
        <figure className="thai-hero-image">
          <img src="/media/home-factory-gallery/02-detail.webp" alt="ทีมงานเดินตรวจอุปกรณ์ในโรงงานผลิตอุปกรณ์ครัวร้านอาหาร" decoding="async" fetchPriority="high" />
          <figcaption>ทีมงานตรวจดูตู้และอุปกรณ์ในพื้นที่ผลิต</figcaption>
        </figure>
      </div>
    </header>
    <section className="thai-section thai-wrap thai-categories" aria-labelledby="thai-buy">
      <h2 id="thai-buy">บริการสำหรับผู้นำเข้าและผู้จัดจำหน่าย</h2>
      <div className="thai-card-grid thai-home-options">
        <article>
          <Factory aria-hidden="true" />
          <h3>สั่งผลิตสินค้า OEM จากจีน</h3>
          <p>หากต้องการทำแบรนด์ของตัวเอง แจ้งสเปก ปริมาณ และแบบบรรจุภัณฑ์ เพื่อขอตัวอย่างและเช็กจำนวนสั่งขั้นต่ำ</p>
          <a href={quoteLink('oem')}>สอบถามการผลิต OEM <ArrowUpRight size={15} aria-hidden="true" /></a>
        </article>
        <article>
          <PackageCheck aria-hidden="true" />
          <h3>ขายส่งอุปกรณ์ครัวร้านอาหาร</h3>
          <p>ขอราคาเครื่องทำน้ำแข็ง ตู้แช่ และอุปกรณ์ครัวสแตนเลสจากจีนสำหรับร้านอาหาร โรงแรม หรือการจัดจำหน่าย</p>
          <a href={quoteLink('products')}>ขอราคาส่งอุปกรณ์ครัว <ArrowUpRight size={15} aria-hidden="true" /></a>
        </article>
        <article>
          <Ship aria-hidden="true" />
          <h3>ขนส่งสินค้าจากจีนมาไทย</h3>
          <p>หากมีซัพพลายเออร์แล้ว Heaven Born ประเมินค่าขนส่งทางเรือแบบเต็มตู้หรือไม่เต็มตู้ และการส่งถึงคลังตามรายละเอียดสินค้า</p>
          <a href={thaiRoutes.freight}>ดูเส้นทางและขอราคาขนส่ง <ArrowUpRight size={15} aria-hidden="true" /></a>
        </article>
      </div>
    </section>
    <HomeFactoryGallery language="th" localizedCopy={thaiFactoryCopy} />
    <section id="preview-process" className="thai-section thai-wrap" aria-labelledby="thai-process">
      <h2 id="thai-process">จากขอราคาถึงส่งสินค้า</h2>
      <ol className="thai-steps">
        <li><strong>ยืนยันสเปกและตัวอย่าง</strong><p>ระบุรุ่น จำนวน และข้อกำหนดด้านบรรจุภัณฑ์</p></li>
        <li><strong>ติดตามการผลิตและตรวจสินค้า</strong><p>ตรวจสินค้าและข้อมูลบรรจุก่อนส่งออก</p></li>
        <li><strong>ประสานการส่งออก</strong><p>ตกลงจุดส่งมอบและตรวจเอกสารสำหรับผู้รับปลายทาง</p></li>
      </ol>
      <Action href={quoteLink('products')}>แจ้งความต้องการของคุณ</Action>
    </section>
  </>;
}

function ThaiQuote({ search, liveInquiry }: { search: string; liveInquiry: boolean }) {
  const params = new URLSearchParams(search);
  const scenario = params.get('scenario');
  const deliveryOption = thaiFreightOptions.find(item => item.id === scenario);
  const option = deliveryOption ?? thaiFreightScenarios.find(item => item.id === scenario);
  const rate = thaiFreightReference(params);
  const [kind, setKind] = useState(scenario === 'products' || scenario === 'oem' ? 'products' : 'freight');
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
    fields.set('Lead_Source', 'thai_quote');
    fields.set('Language', 'th');
    if (kind === 'products') fields.set('Product_or_Order_Details', filled('message'));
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
      </div></fieldset>
      {kind === 'products' && scenario === 'oem' && <p className="thai-prefill">รายการที่เลือก <strong>สั่งผลิตสินค้า OEM จากจีน</strong></p>}
      {kind === 'freight' && rate && <p className="thai-prefill" data-scenario="fcl-reference">
        เส้นทางที่เลือก <strong>{[rate.origin, rate.destination].filter(Boolean).join(' → ')}</strong>
        {rate.container && <> · <bdi>{rate.container}</bdi></>}
        {rate.row && <> · <bdi>{rate.row}</bdi></>}
      </p>}
      {kind === 'freight' && option && <>
        <p className="thai-prefill" data-scenario={option.id}>จุดส่งมอบที่เลือก <strong>{option.place}</strong></p>
        <input type="hidden" name="Destination_Context" value={option.destination} />
        <input type="hidden" name="Shipment_Type" value={option.type} />
        <input type="hidden" name="Delivery_Scope" value={option.scope} />
      </>}
      <div className="thai-fields">
        {kind === 'freight' && <label>เมืองรับสินค้าในจีน<input name="Origin" placeholder="เช่น กว่างโจว" defaultValue={rate?.origin} /></label>}
        <label>เมืองและรหัสไปรษณีย์ปลายทาง<input key={kind} name="Destination" {...fieldError('Destination')} defaultValue={kind === 'freight' ? (rate?.destination || deliveryOption?.city || 'ประเทศไทย') : 'ประเทศไทย'} required /></label>
      </div>
      <label>{kind === 'freight' ? 'รายละเอียดสินค้า จำนวน ขนาดและน้ำหนัก' : scenario === 'oem' ? 'ประเภทสินค้า สเปกและจำนวนสั่งผลิต' : 'ชื่อสินค้า รุ่นและจำนวนที่ต้องการ'}<textarea name="message" {...fieldError('message')} rows={4} required /></label>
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
  pathname = window.location.pathname,
  search = typeof window === 'undefined' ? '' : window.location.search,
  liveInquiry = includesThaiRelease && typeof window !== 'undefined' && window.location.origin === ARTICLE_SITE_URL,
}: { pathname?: string; search?: string; liveInquiry?: boolean } = {}) {
  const page = path(pathname);
  const isFreight = page === thaiRoutes.freight;
  const isQuote = page === thaiRoutes.quote;
  const searchCopy = isQuote ? thaiSearchCopy.quote : isFreight ? thaiSearchCopy.freight : thaiSearchCopy.home;

  useEffect(() => {
    document.documentElement.lang = 'th';
    document.title = searchCopy.title;
    const description = document.head.querySelector<HTMLMetaElement>('meta[name="description"]') || document.createElement('meta');
    description.name = 'description';
    description.content = searchCopy.description;
    if (!description.isConnected) document.head.append(description);
  }, [searchCopy]);

  return <div className="ddnz-home thai-site" lang="th">
    <a className="ddnz-skip-link" href="#main-content">ข้ามไปยังเนื้อหาหลัก</a>
    <ThaiSiteHeader page={page} />
    {isFreight ? <ThaiFreightPage /> : <main id="main-content" className="thai-preview">{isQuote ? <ThaiQuote search={search} liveInquiry={liveInquiry} /> : <ThaiHome />}</main>}
    <ThaiSiteFooter page={page} />
  </div>;
}
