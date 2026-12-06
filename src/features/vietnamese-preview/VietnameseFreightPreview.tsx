import { Fragment, useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { quoteParamsForLocation } from '../../lib/quoteLinkPolicy.mjs';
import VietnameseCountryPage, { vietnamCountryFaq } from './VietnameseCountryPage';
import VietnameseCorePages, { vietnameseLabels, vietnamesePageCopy } from './VietnameseCorePages';
import { vietnameseRoutes as route, vietnameseRouteFor } from './routes.mjs';
import '../freight/freight.css';
import '../freight/gulf-stories.css';
import '../freight/candidate-markets/candidate.css';
import './preview.css';
import { freightDescription, freightTitle, modes, quotePath, scopes } from './copy';

const quoteTitle = 'Yêu cầu báo giá vận chuyển Trung Quốc – Việt Nam';
const site = 'https://www.ddnzglobal.com';

function PreviewMeta({ path }: { path: string }) {
  const country = path === route.country;
  const quote = path === route.quote;
  const title = country ? freightTitle : quote ? quoteTitle : vietnamesePageCopy[path].title;
  const description = country ? freightDescription : quote ? 'Chuẩn bị yêu cầu mua hàng, kiểm hàng hoặc vận chuyển từ Trung Quốc bằng tiếng Việt.' : vietnamesePageCopy[path].description;
  useEffect(() => {
    document.documentElement.lang = 'vi';
    document.documentElement.dir = 'ltr';
    document.title = title + ' | DDNZ Global';
    const entries = { robots: 'noindex, nofollow', description };
    for (const [name, value] of Object.entries(entries)) {
      let element = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.name = name;
        document.head.append(element);
      }
      element.content = value;
    }
    document.querySelectorAll('link[rel=canonical], link[hreflang]').forEach(element => element.remove());
  }, [title, description]);
  const parent = country || [route.lcl,route.air,route.ddp].some(item=>item===path) ? route.sea
    : [route.supplier,route.inspection,route.consolidation].some(item=>item===path) ? route.sourcing : '';
  const crumbs = [['Trang chủ', route.home], ...(parent ? [[vietnameseLabels[parent],parent]] : []),
    ...(path===route.home ? [] : [[vietnameseLabels[path],path]])];
  const schema = {
    '@context':'https://schema.org', '@graph':[
      { '@type':quote ? 'ContactPage' : country ? 'Service' : 'WebPage', name:title, description,
        url:site+path, inLanguage:'vi', ...(country && { areaServed:'Vietnam', provider:{'@type':'Organization',name:'Heaven Born'} }) },
      { '@type':'BreadcrumbList', itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item:site+item})) },
      ...(country ? [{'@type':'FAQPage',mainEntity:vietnamCountryFaq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}] : []),
    ],
  };
  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
}

function PreviewHeader({ path }: { path: string }) {
  const original=path.slice(3) || '/';
  return <>
    <a href="#main-content" className="ddnz-skip-link">Chuyển đến nội dung chính</a>
    <header className="vi-freight-top">
      <div className="gulf-wrap vi-freight-top-inner">
        <a href={route.home} aria-label="DDNZ Global · Trang chủ tiếng Việt">
          <img src="/images/brand/ddnz-global-lockup-v3.png" alt="DDNZ Global" width="216" height="60" />
        </a>
        <nav aria-label="Ngôn ngữ">
          <a href={'/zh-cn'+original} lang="zh-CN" hrefLang="zh-CN">中文</a>
          <a href={original} lang="en" hrefLang="en">EN</a>
          <a href={'/th'+original} lang="th" hrefLang="th">ไทย</a>
          <a href={path} lang="vi" hrefLang="vi" aria-current="page">Tiếng Việt</a>
        </nav>
      </div>
      <nav aria-label="Điều hướng chính" className="vi-site-nav gulf-wrap">{[route.products,route.sourcing,route.country,route.insights,route.quote].map(item=><a key={item} href={item} aria-current={item===path?'page':undefined}>{vietnameseLabels[item]}</a>)}</nav>
    </header>
    <div className="vi-freight-role">
      <img src="/images/brand/heaven-born-wing-logo-v1.png" alt="HB" width="41" height="30" />
      <span>DDNZ · Chuẩn bị hàng xuất khẩu tại Trung Quốc &nbsp;|&nbsp; Heaven Born · Vận chuyển quốc tế</span>
    </div>
  </>;
}

function QuotePage() {
  const params = quoteParamsForLocation(location.search, quotePath);
  const initialMode = modes.find(mode=>mode.id===(params.get('shipmentType')?.toLowerCase() || (params.get('freightPreference')==='Air' ? 'air' : '')));
  const initialScope = params.get('deliveryScope')==='door' ? 'door' : params.get('deliveryScope')==='terminal' ? 'port' : '';
  const intents = [
    ['Freight Export','Vận chuyển hàng'],
    ['Product Sourcing','Mua hàng sỉ hoặc đặt sản xuất'],
    ['Supplier Inspection & Consolidation','Kiểm hàng hoặc gom đơn'],
  ];
  const [intent, setIntent] = useState(params.get('leadGoal') || 'Freight Export');
  const freight = intent === 'Freight Export';
  const [summary, setSummary] = useState<Array<[string,string]>>([]);
  const [contactError, setContactError] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const summaryHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (summary.length) summaryHeading.current?.focus(); }, [summary]);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    if (!value('email') && !value('phone')) {
      setContactError(true);
      setSummary([]);
      emailRef.current?.focus();
      return;
    }
    setContactError(false);
    const details: Array<[string,string]> = [
      ['Nhu cầu', intents.find(([id])=>id===intent)?.[1] ?? 'Vận chuyển hàng'],
      ['Phương thức', freight ? modes.find(mode=>mode.id===value('mode'))?.title ?? 'Cần tư vấn' : ''],
      ['Phạm vi', freight ? scopes.find(scope=>scope.id===value('scope'))?.title ?? 'Cần tư vấn' : ''],
      ['Loại container', value('container')],
      ['Nơi lấy hàng', value('origin')], ['Nơi nhận hàng', value('destination')],
      ['Mô tả hàng', value('cargo')], ['Số kiện', value('packages')], ['Trọng lượng (kg)', value('weight')],
      ['Thể tích (m³)', value('volume')], ['Ngày hàng sẵn sàng', value('ready')],
      ['Số lượng theo mã',value('quantity')], ['Người liên hệ', value('contact')], ['Email', value('email')], ['Điện thoại', value('phone')], ['Ghi chú', value('notes')],
    ];
    setSummary(details.filter(([,value])=>value));
  }
  return <main id="main-content" className="country-editorial gulf-page candidate-freight" lang="vi"><div className="gulf-wrap">
    <nav className="gulf-breadcrumb" aria-label="Đường dẫn"><a href={route.home}>Trang chủ</a><span aria-hidden="true">/</span><span aria-current="page">Yêu cầu báo giá</span></nav>
    <section className="gulf-section vi-freight-quote"><h1>{freight ? quoteTitle : 'Yêu cầu báo giá mua hàng hoặc dịch vụ tại Trung Quốc'}</h1><p>Nhập thông tin để kiểm tra nội dung yêu cầu. Biểu mẫu này là bản xem trước trên thiết bị của bạn.</p>
      <fieldset className="vi-intent"><legend>Bạn cần hỗ trợ gì?</legend>{intents.map(([id,label])=><button key={id} type="button" aria-pressed={intent===id} onClick={()=>{setIntent(id);setSummary([])}}>{label}</button>)}</fieldset>
      <form className="vi-freight-form" onSubmit={prepare}>
        {freight&&<><label>Phương thức vận chuyển<select name="mode" defaultValue={initialMode?.id || ''}><option value="">Cần tư vấn</option>{modes.map(mode=><option key={mode.id} value={mode.id}>{mode.title}</option>)}</select></label>
        <label>Phạm vi giao hàng<select name="scope" defaultValue={initialScope}><option value="">Cần tư vấn</option>{scopes.map(scope=><option key={scope.id} value={scope.id}>{scope.title}</option>)}</select></label></>}
        <label>{freight ? 'Nơi lấy hàng tại Trung Quốc' : 'Nơi đặt hàng hoặc nơi kiểm hàng (nếu có)'}<input name="origin" maxLength={200} defaultValue={params.get('originText') ?? ''} placeholder="Ví dụ: Quảng Châu" /></label>
        <label>Cảng, sân bay hoặc địa chỉ nhận<input name="destination" required maxLength={240} defaultValue={params.get('destinationText') || (initialScope==='door' ? '' : initialMode?.destination) || ''} placeholder="Ví dụ: kho tại TP. Hồ Chí Minh" /></label>
        <label className="vi-freight-wide">Mô tả hàng hóa<textarea name="cargo" required maxLength={1500} rows={3} placeholder="Tên hàng, cách đóng gói và lưu ý vận chuyển" /></label>
        {freight?<><label>Loại container<select name="container" defaultValue={params.get('container') ?? ''}><option value="">Chưa xác định hoặc gửi hàng lẻ</option>{['20GP','40GP','40HQ'].map(size=><option key={size}>{size}</option>)}</select></label><label>Số kiện<input name="packages" type="number" min="1" step="1" inputMode="numeric" /></label>
        <label>Trọng lượng cả bì (kg)<input name="weight" type="number" min="0.01" step="any" inputMode="decimal" /></label>
        <label>Thể tích (m³)<input name="volume" type="number" min="0.001" step="any" inputMode="decimal" /></label></>:<label>Số lượng theo mã<input name="quantity" maxLength={160} /></label>}
        <label>Ngày hàng sẵn sàng<input name="ready" type="date" /></label>
        <label>Người liên hệ<input name="contact" autoComplete="name" required maxLength={120} /></label>
        <label>Email liên hệ<input ref={emailRef} name="email" type="email" autoComplete="email" maxLength={254} aria-describedby={contactError ? 'vi-contact-error' : 'vi-contact-help'} aria-invalid={contactError || undefined} onChange={()=>setContactError(false)} /></label>
        <label>Điện thoại<input name="phone" type="tel" autoComplete="tel" maxLength={40} aria-describedby={contactError ? 'vi-contact-error' : 'vi-contact-help'} onChange={()=>setContactError(false)} /></label>
        <p className="vi-freight-wide" id="vi-contact-help">Vui lòng nhập email hoặc số điện thoại.</p>
        {contactError && <p className="vi-freight-wide vi-freight-error" id="vi-contact-error" role="alert">Cần ít nhất một cách liên hệ để chuẩn bị yêu cầu báo giá.</p>}
        <label className="vi-freight-wide">Ghi chú<textarea name="notes" rows={3} maxLength={1500} defaultValue={params.get('notes') ?? ''} placeholder="Ví dụ: hàng có pin, giờ nhận tại kho, chứng từ cần kiểm tra" /></label>
        <div className="vi-freight-wide"><button className="gulf-cta" type="submit">Xem trước yêu cầu <ArrowRight size={18} /></button></div>
      </form>
      {summary.length > 0 && <section className="vi-freight-summary" aria-labelledby="vi-summary"><h2 id="vi-summary" ref={summaryHeading} tabIndex={-1}>Nội dung yêu cầu báo giá</h2><p role="status">Đã tạo bản xem trước. Yêu cầu chưa được gửi.</p><dl>{summary.map(([label,value])=><Fragment key={label}><dt>{label}</dt><dd>{value}</dd></Fragment>)}</dl></section>}
    </section>
  </div></main>;
}

export default function VietnameseFreightPreview() {
  const path = vietnameseRouteFor(location.pathname) ?? route.home;
  return <div className="ddnz-home vi-freight" lang="vi">
    <PreviewMeta path={path} /><PreviewHeader path={path} />
    {path===route.quote ? <QuotePage /> : path===route.country ? <VietnameseCountryPage /> : <VietnameseCorePages path={path} />}
    <footer className="vi-freight-footer"><nav className="gulf-wrap" aria-label="Liên kết cuối trang">
      {[route.about,route.workflow,route.consolidation,route.country,route.quote].map(link=><a key={link} href={link}>{vietnameseLabels[link]}</a>)}
      <small>DDNZ Global · Bản xem trước tiếng Việt</small>
    </nav></footer>
  </div>;
}
