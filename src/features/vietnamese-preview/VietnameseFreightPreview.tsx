import { Fragment, useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, FileText, Plane, Ship, Truck } from 'lucide-react';
import CountryFreightHero from '../freight/candidate-markets/CountryFreightHero';
import '../freight/freight.css';
import '../freight/gulf-stories.css';
import '../freight/candidate-markets/candidate.css';
import './preview.css';
import { chapters, documents, freightDescription, freightPath, freightTitle, modes, photos, quotePath, scopes } from './copy';

const quoteTitle = 'Yêu cầu báo giá vận chuyển Trung Quốc – Việt Nam';
const site = 'https://www.ddnzglobal.com';

function quoteHref(mode = '', scope = '') {
  const query = new URLSearchParams();
  if (mode) query.set('mode', mode);
  if (scope) query.set('scope', scope);
  return query.size ? `${quotePath}?${query}` : quotePath;
}

function PreviewMeta({ quote }: { quote: boolean }) {
  useEffect(() => {
    document.documentElement.lang = 'vi';
    document.documentElement.dir = 'ltr';
    document.title = `${quote ? quoteTitle : freightTitle} | DDNZ Global`;
    const entries = { robots: 'noindex, nofollow', description: freightDescription };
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
  }, [quote]);
  const crumbs = [
    [freightTitle, freightPath],
    ...(quote ? [['Yêu cầu báo giá', quotePath]] : []),
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': quote ? 'ContactPage' : 'Service',
        name: quote ? quoteTitle : freightTitle,
        inLanguage: 'vi',
        url: site + (quote ? quotePath : freightPath),
        description: freightDescription,
        ...(!quote && { areaServed: 'Vietnam', provider: { '@type': 'Organization', name: 'Heaven Born' } }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [['DDNZ Global', '/'], ...crumbs].map(([name, path], index) => ({
          '@type': 'ListItem', position: index + 1, name, item: site + path,
        })),
      },
    ],
  };
  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
}

function PreviewHeader({ quote }: { quote: boolean }) {
  return <>
    <a href="#main-content" className="ddnz-skip-link">Chuyển đến nội dung chính</a>
    <header className="vi-freight-top">
      <div className="gulf-wrap vi-freight-top-inner">
        <a href={freightPath} aria-label="DDNZ Global · Tuyến Việt Nam">
          <img src="/images/brand/ddnz-global-lockup-v3.png" alt="DDNZ Global" width="216" height="60" />
        </a>
        <nav aria-label="Ngôn ngữ">
          <a href="/zh-cn/shipping-from-china-to-vietnam/" lang="zh-CN">中文</a>
          <a href="/shipping-from-china-to-vietnam/" lang="en">EN</a>
          <a href={quote ? quotePath : freightPath} lang="vi" aria-current="page">Tiếng Việt</a>
        </nav>
      </div>
    </header>
    <div className="vi-freight-role">
      <img src="/images/brand/heaven-born-wing-logo-v1.png" alt="HB" width="41" height="30" />
      <span>DDNZ · Chuẩn bị hàng xuất khẩu tại Trung Quốc &nbsp;|&nbsp; Heaven Born · Vận chuyển quốc tế</span>
    </div>
  </>;
}

function Breadcrumb({ quote }: { quote: boolean }) {
  return <nav className="gulf-breadcrumb" aria-label="Đường dẫn">
    <a href="/">DDNZ Global</a><span aria-hidden="true"> / </span>
    {quote ? <><a href={freightPath}>{freightTitle}</a><span aria-hidden="true"> / </span><span aria-current="page">Yêu cầu báo giá</span></>
      : <span aria-current="page">{freightTitle}</span>}
  </nav>;
}

function FreightPage() {
  return <main id="main-content" className="country-editorial gulf-page candidate-freight" lang="vi">
    <div className="gulf-wrap">
      <Breadcrumb quote={false} />
      <CountryFreightHero map={
        <figure className="vi-freight-visual">
          <img src="/media/sourcing-overview/fcl-loading-960.webp" alt="Xếp hàng xuất khẩu vào container tại Trung Quốc" width="960" height="640" fetchPriority="high" />
          <figcaption><Ship size={19} aria-hidden="true" /><span>Trung Quốc → Cảng Cát Lái, TP. Hồ Chí Minh</span></figcaption>
        </figure>
      }>
        <p className="gulf-eyebrow">Cảng Cát Lái · Tân Sơn Nhất</p>
        <h1>{freightTitle}</h1>
        <p className="gulf-lede">So sánh cước hàng nguyên container (FCL), hàng lẻ đường biển (LCL) và hàng không. Gửi thông tin lô hàng để báo giá đến cảng Cát Lái, sân bay Tân Sơn Nhất hoặc địa chỉ kho tại Việt Nam.</p>
        <p className="candidate-hero-detail">Đã có nhà cung cấp tại Trung Quốc? DDNZ có thể phối hợp nhận và gom hàng. Heaven Born thực hiện vận chuyển quốc tế theo phạm vi đã thống nhất.</p>
        <div className="gulf-actions"><a className="gulf-cta" href={quoteHref()}>Yêu cầu báo giá <ArrowRight size={18} /></a><a className="gulf-secondary" href="#routes">So sánh phương thức ↓</a></div>
      </CountryFreightHero>
      <nav className="gulf-chapters" aria-label="Nội dung trên trang">{chapters.map(([key,label])=><a key={key} href={`#${key}`}>{label}</a>)}</nav>
      <section id="routes" className="gulf-section"><h2>Chọn phương thức theo lô hàng</h2>
        <div className="candidate-mode-grid">{modes.map((mode,index)=>{
          const Icon = index === 2 ? Plane : Ship;
          return <article key={mode.id}><Icon size={24} aria-hidden="true" /><h3>{mode.title}</h3><p>{mode.text}</p>
            <a className="vi-freight-link" href={quoteHref(mode.id, 'port')}>Kiểm tra cước {index === 2 ? 'hàng không' : mode.id.toUpperCase()} <ArrowRight size={16} /></a>
          </article>;
        })}</div>
        <div className="candidate-route-note"><Ship size={25} aria-hidden="true" /><div><h3>Tàu đi thẳng đến Cát Lái hay nối chuyến qua Vũng Tàu?</h3>
          <p>So sánh với cùng cảng xếp, loại container và ngày hàng sẵn sàng. Yêu cầu xác nhận cảng dỡ thực tế, thời gian chờ nối chuyến và phần xe nhận hàng sau khi thông quan.</p></div></div>
      </section>
      <section id="arrival" className="gulf-section"><h2>Nhận hàng sau khi thông quan</h2>
        <div className="vi-freight-arrival">
          <article><Ship size={23} aria-hidden="true" /><h3>Nhận tại cảng Cát Lái</h3><p>Xác nhận terminal hoặc kho hàng lẻ, người có quyền nhận hàng và lịch xe. Với FCL, hỏi trước địa điểm trả container rỗng và chi phí có thể phát sinh.</p><a className="vi-freight-link" href={quoteHref('fcl','port')}>Báo giá đến cảng <ArrowRight size={16} /></a></article>
          <article><Truck size={23} aria-hidden="true" /><h3>Giao đến kho hoặc nhà máy</h3><p>Cung cấp địa chỉ đầy đủ, giờ nhận hàng và điều kiện xe vào kho. Yêu cầu tách phí lấy hàng tại cảng, cước xe, chờ, dỡ hàng và trả container.</p><a className="vi-freight-link" href={quoteHref('', 'door')}>Báo giá giao đến kho <ArrowRight size={16} /></a></article>
        </div>
      </section>
      <section id="documents" className="gulf-section"><h2>Hồ sơ nhập khẩu chính ngạch cần đối chiếu</h2>
        <p>Thống nhất doanh nghiệp nhập khẩu hoặc đại lý hải quan được ủy quyền. Nhờ bên khai kiểm tra mã HS, trị giá, xuất xứ và thuế nhập khẩu theo hàng thực tế trước khi chốt phạm vi báo giá.</p>
        <div className="candidate-document-flow">{documents.map(([name, detail])=><article key={name}><FileText size={23} aria-hidden="true" /><h3>{name}</h3><p>{detail}</p></article>)}</div>
      </section>
      <section id="origin-work" className="gulf-section"><h2>Gom hàng và kiểm trước khi xuất</h2><p>Gửi danh sách nhà cung cấp, mã kiện và ngày hàng sẵn sàng. Sau khi gom, đối chiếu số kiện, nhãn, trọng lượng và thể tích trước khi đặt chỗ.</p>
        <div className="vi-freight-photos">{photos.map(([file, text])=><figure key={file}><img src={`/media/sourcing-overview/${file}`} alt={text} width="640" height="440" loading="lazy" /><figcaption>{text}</figcaption></figure>)}</div>
      </section>
      <section id="cost" className="gulf-section vi-freight-cost"><h2>Thông tin để nhận báo giá vận chuyển</h2>
        <p>Chuẩn bị nơi lấy hàng, cảng hoặc địa chỉ nhận, mô tả hàng, số kiện, kg, m³ và ngày sẵn sàng. Báo giá sẽ xác nhận riêng cước quốc tế, phí tại đầu đi và đầu đến, thuế và phần giao nội địa theo từng lô.</p>
        <a className="gulf-cta" href={quoteHref()}>Chuẩn bị yêu cầu báo giá <ArrowRight size={18} /></a>
      </section>
    </div>
  </main>;
}

function QuotePage() {
  const params = new URLSearchParams(location.search);
  const initialMode = modes.find(mode=>mode.id===params.get('mode'));
  const initialScope = scopes.find(scope=>scope.id===params.get('scope'))?.id || '';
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
      ['Phương thức', modes.find(mode=>mode.id===value('mode'))?.title ?? 'Cần tư vấn'],
      ['Phạm vi', scopes.find(scope=>scope.id===value('scope'))?.title ?? 'Cần tư vấn'],
      ['Nơi lấy hàng', value('origin')], ['Nơi nhận hàng', value('destination')],
      ['Mô tả hàng', value('cargo')], ['Số kiện', value('packages')], ['Trọng lượng (kg)', value('weight')],
      ['Thể tích (m³)', value('volume')], ['Ngày hàng sẵn sàng', value('ready')],
      ['Người liên hệ', value('contact')], ['Email', value('email')], ['Điện thoại', value('phone')], ['Ghi chú', value('notes')],
    ];
    setSummary(details.filter(([,value])=>value));
  }
  return <main id="main-content" className="country-editorial gulf-page candidate-freight" lang="vi"><div className="gulf-wrap">
    <Breadcrumb quote />
    <section className="gulf-section vi-freight-quote"><h1>{quoteTitle}</h1><p>Nhập thông tin để kiểm tra nội dung yêu cầu. Biểu mẫu này là bản xem trước trên thiết bị của bạn.</p>
      <form className="vi-freight-form" onSubmit={prepare}>
        <label>Phương thức vận chuyển<select name="mode" defaultValue={initialMode?.id || ''}><option value="">Cần tư vấn</option>{modes.map(mode=><option key={mode.id} value={mode.id}>{mode.title}</option>)}</select></label>
        <label>Phạm vi giao hàng<select name="scope" defaultValue={initialScope}><option value="">Cần tư vấn</option>{scopes.map(scope=><option key={scope.id} value={scope.id}>{scope.title}</option>)}</select></label>
        <label>Nơi lấy hàng tại Trung Quốc<input name="origin" required maxLength={200} placeholder="Ví dụ: Quảng Châu" /></label>
        <label>Cảng, sân bay hoặc địa chỉ nhận<input name="destination" required maxLength={240} defaultValue={initialScope==='door'?'':initialMode?.destination} placeholder="Ví dụ: kho tại TP. Hồ Chí Minh" /></label>
        <label className="vi-freight-wide">Mô tả hàng hóa<textarea name="cargo" required maxLength={1500} rows={3} placeholder="Tên hàng, cách đóng gói và lưu ý vận chuyển" /></label>
        <label>Số kiện<input name="packages" type="number" min="1" step="1" inputMode="numeric" /></label>
        <label>Trọng lượng cả bì (kg)<input name="weight" type="number" min="0.01" step="any" inputMode="decimal" /></label>
        <label>Thể tích (m³)<input name="volume" type="number" min="0.001" step="any" inputMode="decimal" /></label>
        <label>Ngày hàng sẵn sàng<input name="ready" type="date" /></label>
        <label>Người liên hệ<input name="contact" autoComplete="name" required maxLength={120} /></label>
        <label>Email liên hệ<input ref={emailRef} name="email" type="email" autoComplete="email" maxLength={254} aria-describedby={contactError ? 'vi-contact-error' : 'vi-contact-help'} aria-invalid={contactError || undefined} onChange={()=>setContactError(false)} /></label>
        <label>Điện thoại<input name="phone" type="tel" autoComplete="tel" maxLength={40} aria-describedby={contactError ? 'vi-contact-error' : 'vi-contact-help'} onChange={()=>setContactError(false)} /></label>
        <p className="vi-freight-wide" id="vi-contact-help">Vui lòng nhập email hoặc số điện thoại.</p>
        {contactError && <p className="vi-freight-wide vi-freight-error" id="vi-contact-error" role="alert">Cần ít nhất một cách liên hệ để chuẩn bị yêu cầu báo giá.</p>}
        <label className="vi-freight-wide">Ghi chú<textarea name="notes" rows={3} maxLength={1500} placeholder="Ví dụ: hàng có pin, giờ nhận tại kho, chứng từ cần kiểm tra" /></label>
        <div className="vi-freight-wide"><button className="gulf-cta" type="submit">Xem trước yêu cầu <ArrowRight size={18} /></button></div>
      </form>
      {summary.length > 0 && <section className="vi-freight-summary" aria-labelledby="vi-summary"><h2 id="vi-summary" ref={summaryHeading} tabIndex={-1}>Nội dung yêu cầu báo giá</h2><p role="status">Đã tạo bản xem trước. Yêu cầu chưa được gửi.</p><dl>{summary.map(([label,value])=><Fragment key={label}><dt>{label}</dt><dd>{value}</dd></Fragment>)}</dl></section>}
    </section>
  </div></main>;
}

export default function VietnameseFreightPreview() {
  const quote = location.pathname.replace(/\/?$/, '/') === quotePath;
  return <div className="ddnz-home vi-freight" lang="vi">
    <PreviewMeta quote={quote} /><PreviewHeader quote={quote} />
    {quote ? <QuotePage /> : <FreightPage />}
    <footer className="vi-freight-footer"><div className="gulf-wrap"><a href={freightPath}>{freightTitle}</a><a href={quotePath}>Yêu cầu báo giá</a><small>DDNZ Global · Bản xem trước tiếng Việt</small></div></footer>
  </div>;
}
