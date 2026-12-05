import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Check, Factory, PackageCheck, Ship } from 'lucide-react';
import HomeFactoryGallery from '../product-positioning/HomeFactoryGallery';
import { thaiFactoryCopy, thaiFreightImage, thaiFreightOptions, thaiSearchCopy } from './copy';
import { thaiRoutes } from './routes.mjs';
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

function ThaiFreight() {
  return <>
    <header className="thai-hero thai-freight-hero">
      <div className="thai-wrap thai-hero-grid">
        <div className="thai-hero-text">
          <h1>{thaiSearchCopy.freight.heading}</h1>
          <p>ขอราคาขนส่งแบบเต็มตู้ (FCL) หรือไม่เต็มตู้ (LCL) เลือกรับที่ท่าเรือแหลมฉบัง ส่งถึงคลังในกรุงเทพฯ หรือขอประเมินการส่งเครื่องจักรไปชลบุรีและระยอง</p>
          <Action href="#thai-freight-options">ขอราคาตามจุดรับสินค้า</Action>
        </div>
        <figure className="thai-hero-image"><img src={thaiFreightImage} alt="ลังและพาเลตเตรียมส่งจากจีน" decoding="async" fetchPriority="high" /><figcaption>ตัวอย่างการเตรียมลังและพาเลตที่ต้นทางในจีน</figcaption></figure>
      </div>
    </header>
    <section id="thai-freight-options" className="thai-section thai-wrap">
      <h2>ขอราคาตามจุดส่งมอบ</h2>
      <div className="thai-card-grid thai-freight-options">
        {thaiFreightOptions.map(option => <article key={option.id}>
          <h3>{option.place}</h3><p>{option.detail}</p><a href={quoteLink(option.id)}>ขอราคาสำหรับจุดนี้ <ArrowUpRight size={15} /></a>
        </article>)}
      </div>
      <p className="thai-route-note">DDNZ ประสานงานรับสินค้าและส่งออกในจีน ส่วน Heaven Born ประเมินเส้นทาง ขอบเขตบริการ และค่าใช้จ่ายตามรายละเอียดของแต่ละเที่ยว</p>
    </section>
    <section className="thai-section thai-wrap thai-freight-check">
      <h2>ข้อมูลที่ควรเตรียม</h2>
      <ul><li>เมืองรับสินค้าในจีน วันที่สินค้าพร้อม และจำนวนผู้ขาย</li><li>จำนวนชิ้น ขนาด น้ำหนัก และประเภทสินค้า</li><li>จุดส่งมอบในไทย รหัสไปรษณีย์ และข้อจำกัดในการลงสินค้า หากต้องการส่งถึงที่</li></ul>
      <Action href={quoteLink()}>แจ้งข้อมูลเพื่อขอราคา</Action>
    </section>
  </>;
}

function ThaiQuote() {
  const scenario = new URLSearchParams(window.location.search).get('scenario');
  const option = thaiFreightOptions.find(item => item.id === scenario);
  const [kind, setKind] = useState(scenario === 'products' || scenario === 'oem' ? 'products' : 'freight');
  const [error, setError] = useState<{ field: string; message: string } | null>(null);
  const [received, setReceived] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
    setReceived(true);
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
      <Check aria-hidden="true" /><h2>กรอกข้อมูลครบแล้ว</h2><p>นี่เป็นการทดสอบแบบฟอร์ม ข้อมูลยังไม่ได้ส่งให้ทีมงาน</p><button className="thai-button" onClick={() => setReceived(false)}>ทดลองกรอกอีกครั้ง</button>
    </section> : <form className="thai-form" onSubmit={submit} noValidate>
      <fieldset><legend>ต้องการขอราคาเรื่องใด</legend><div className="thai-choice">
        <label><input type="radio" name="leadGoal" value="Freight Export" checked={kind === 'freight'} onChange={() => setKind('freight')} /> ขนส่งจากจีน</label>
        <label><input type="radio" name="leadGoal" value="Product Sourcing" checked={kind === 'products'} onChange={() => setKind('products')} /> ซื้อส่งหรือสั่งผลิต</label>
      </div></fieldset>
      {kind === 'products' && scenario === 'oem' && <p className="thai-prefill">รายการที่เลือก <strong>สั่งผลิตสินค้า OEM จากจีน</strong></p>}
      {kind === 'freight' && option && <>
        <p className="thai-prefill" data-scenario={option.id}>จุดส่งมอบที่เลือก <strong>{option.place}</strong></p>
        <input type="hidden" name="Destination_Context" value={option.destination} />
        <input type="hidden" name="Shipment_Type" value={option.type} />
        <input type="hidden" name="Delivery_Scope" value={option.scope} />
      </>}
      <div className="thai-fields">
        {kind === 'freight' && <label>เมืองรับสินค้าในจีน<input name="Origin" placeholder="เช่น กว่างโจว" /></label>}
        <label>เมืองและรหัสไปรษณีย์ปลายทาง<input key={kind} name="Destination" {...fieldError('Destination')} defaultValue={kind === 'freight' ? (option?.place || 'ประเทศไทย') : 'ประเทศไทย'} required /></label>
      </div>
      <label>{kind === 'freight' ? 'รายละเอียดสินค้า จำนวน ขนาดและน้ำหนัก' : scenario === 'oem' ? 'ประเภทสินค้า สเปกและจำนวนสั่งผลิต' : 'ชื่อสินค้า รุ่นและจำนวนที่ต้องการ'}<textarea name="message" {...fieldError('message')} rows={4} required /></label>
      <label>ชื่อผู้ติดต่อ<input name="name" {...fieldError('name')} autoComplete="name" required /></label>
      <div className="thai-fields">
        <label>อีเมล<input name="email" type="email" autoComplete="email" {...fieldError('email')} /></label>
        <label>โทรศัพท์ / WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      {error && <p className="thai-error" id="thai-quote-error" role="alert">{error.message}</p>}
      <p className="thai-form-note">กรอกอีเมลหรือโทรศัพท์อย่างน้อยหนึ่งช่อง</p>
      <button className="thai-button" type="submit">ทดลองส่งแบบฟอร์ม <ArrowRight size={17} aria-hidden="true" /></button>
    </form>}
  </div>;
}

export default function ThaiPreview() {
  const page = path(window.location.pathname);
  const isFreight = page === thaiRoutes.freight;
  const isQuote = page === thaiRoutes.quote;
  const chinesePath = isQuote ? '/zh-cn/get-a-quote/' : isFreight ? '/zh-cn/shipping-from-china-to-thailand/' : '/zh-cn/';
  const searchCopy = isQuote ? thaiSearchCopy.quote : isFreight ? thaiSearchCopy.freight : thaiSearchCopy.home;

  useEffect(() => {
    document.documentElement.lang = 'th';
    document.title = searchCopy.title;
    const description = document.head.querySelector<HTMLMetaElement>('meta[name="description"]') || document.createElement('meta');
    description.name = 'description';
    description.content = searchCopy.description;
    if (!description.isConnected) document.head.append(description);
  }, [searchCopy]);

  return <div className="thai-preview" lang="th">
    <a className="thai-skip" href="#thai-main">ข้ามไปยังเนื้อหาหลัก</a>
    <header className="thai-header"><div className="thai-wrap">
      <a href={thaiRoutes.home} className="thai-logo" aria-label="DDNZ Global · หน้าแรก"><img src="/images/brand/ddnz-global-mark-v1.png" alt="" width="34" height="30" /><strong>DDNZ Global</strong></a>
      <nav aria-label="เมนูหลัก">
        <a href={thaiRoutes.freight} aria-current={isFreight ? 'page' : undefined}>ขนส่งมาไทย</a>
        <a href={thaiRoutes.quote} aria-current={isQuote ? 'page' : undefined}>ขอราคา</a>
        <a href={chinesePath} hrefLang="zh-CN" lang="zh-CN">中文</a>
      </nav>
    </div></header>
    <main id="thai-main">{isFreight ? <ThaiFreight /> : isQuote ? <ThaiQuote /> : <ThaiHome />}</main>
    <footer className="thai-footer"><div className="thai-wrap"><strong>DDNZ Global</strong><span>กว่างโจว ประเทศจีน</span><a href={thaiRoutes.home}>กลับหน้าแรก</a></div></footer>
  </div>;
}
