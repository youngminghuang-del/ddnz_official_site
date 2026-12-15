import { buildQuoteHref } from '../../lib/quoteLinks';
import { aboutCopy } from './aboutCopy';
import { profileCopy } from './aboutProfilesCopy';
import CompanyIdentity from './CompanyIdentity';
import { aboutEvidence, aboutProfilePath, companyProfileLabels } from './aboutProfileContent';
import HeavenBornProfile from './HeavenBornProfile';
import { strengthCopy } from './CompanyStrength';
import OfficeGallery from './OfficeGallery';
import { thaiAboutCopy, thaiCompanyStrength } from './thaiCompanyCopy';
import type { RegistrationLocale } from './registrationCopy';

const routes = {
  products: '/products/',
  examples: ['/sourcing/commercial-kitchen-equipment-from-china/', '/sourcing/food-processing-machinery-from-china/', '/phone-cases/'],
  process: '/how-we-work/',
  export: '/sourcing-services/consolidation-export/',
  inspection: '/sourcing-services/inspection-quality-control/',
  sea: '/services/sea-freight/',
} as const;

const nativeHistory = {
  vi: ['Quá trình phát triển','Hiện nay','Đội ngũ bắt đầu làm vận tải hàng hóa.','HB đăng ký tại Quảng Châu.','DDNZ đăng ký tại Quảng Châu.','DDNZ và HB phối hợp cung ứng, sản xuất, chuẩn bị xuất khẩu và vận chuyển quốc tế.'],
  ja: ['貿易と輸送の歩み','現在','チームが貨物輸送に携わり始めました。','HBを広州で登記しました。','DDNZを広州で登記しました。','DDNZとHBは製品供給、輸出準備、国際輸送の引渡しを連携しています。'],
  ko: ['무역과 운송의 발자취','현재','팀이 화물 운송 업무를 시작했습니다.','HB가 광저우에서 등록되었습니다.','DDNZ가 광저우에서 등록되었습니다.','DDNZ와 HB가 제품 공급, 수출 준비, 국제운송 인계를 조율합니다.'],
} as const;

function detailLink(locale: RegistrationLocale, path: string) {
  return { href: aboutProfilePath(locale, path), hrefLang: locale === 'zh' ? 'zh-CN' : locale };
}

function quoteLabel(locale: RegistrationLocale) {
  if (locale === 'th') return thaiAboutCopy.contact;
  if (locale === 'vi') return 'Nhận báo giá bán sỉ';
  if (locale === 'ja') return '卸売見積もりを依頼';
  if (locale === 'ko') return '도매 견적 받기';
  return aboutCopy[locale].contact;
}

function ProductQuote({ locale }: { locale: RegistrationLocale }) {
  const href = buildQuoteHref({ intent: 'Product Sourcing', language: locale, source: 'about_company' });
  return <a className="about-button" href={href}>{quoteLabel(locale)} <span className="about-arrow" aria-hidden="true">→</span></a>;
}

export function AboutProfileHero({ locale }: { locale: RegistrationLocale }) {
  const [heading, intro, records] = profileCopy(locale).hero;
  const photoLabel = locale === 'vi' ? 'Đội ngũ tại văn phòng Quảng Châu'
    : locale === 'ja' ? '広州オフィスで働くチーム'
    : locale === 'ko' ? '광저우 사무실의 업무 현장'
    : (locale === 'th' ? thaiCompanyStrength : strengthCopy[locale])[5];
  return <section className="about-hero">
    <div className="about-inner about-hero-grid">
      <div>
        <p className="about-eyebrow">{locale === 'zh' ? '关于我们 · 广州' : companyProfileLabels(locale).eyebrow}</p>
        <h1>{heading}</h1><p className="about-lead">{intro}</p>
        <div className="about-intro-actions"><ProductQuote locale={locale}/><a className="about-text-link" href="#about-company-records">{records}</a></div>
      </div>
      <figure><img src="/images/company/office/workspace-1600.webp" width="1290" height="1690" alt={photoLabel} fetchPriority="high"/>
        <figcaption><strong>{photoLabel}</strong></figcaption>
      </figure>
    </div>
  </section>;
}

function ManufacturingProfile({ locale }: { locale: RegistrationLocale }) {
  const copy = profileCopy(locale).manufacturing;
  return <section id="ddnz-manufacturing" aria-labelledby="ddnz-manufacturing-title"><div className="about-inner">
    <h2 id="ddnz-manufacturing-title">{copy.title}</h2><p className="about-lead">{copy.intro}</p>
    <ul className="about-buyer-grid about-manufacturing-grid">
      {copy.examples.map(([title, text, label], index) => <li key={title}>
        <h3>{title}</h3><p>{text}</p>
        <a className="about-text-link" {...detailLink(locale,routes.examples[index])}>{label} <span className="about-arrow" aria-hidden="true">→</span></a>
      </li>)}
    </ul>
    <p className="about-manufacturing-note">{copy.note}</p>
    <a className="about-text-link" {...detailLink(locale,routes.products)}>{copy.catalog} <span className="about-arrow" aria-hidden="true">→</span></a>
  </div></section>;
}

function OrderProcess({ locale }: { locale: RegistrationLocale }) {
  const copy = profileCopy(locale).order;
  return <section id="order-process" className="about-order-section" aria-labelledby="order-process-title"><div className="about-inner">
    <h2 id="order-process-title">{copy.title}</h2>
    <ol className="about-order-grid">{copy.steps.map(([title, text], index) => <li key={title}>
      <span aria-hidden="true">{new Intl.NumberFormat(locale === 'zh' ? 'zh-CN' : locale).format(index + 1)}</span><div><h3>{title}</h3><p>{text}</p></div>
    </li>)}</ol>
    <a className="about-text-link" {...detailLink(locale,routes.process)}>{copy.link} <span className="about-arrow" aria-hidden="true">→</span></a>
  </div></section>;
}

function FactoryEvidence({ locale }: { locale: RegistrationLocale }) {
  const [title, photoLink, caseLabel] = profileCopy(locale).evidence;
  const { caseTitle, caseBody, caseLink, photos } = aboutEvidence(locale);
  const images = [
    { src:'/media/home-factory-gallery/02-card.webp', width:820, height:547 },
    { src:'/media/home-factory-gallery/06-card.webp', width:520, height:924 },
  ];
  return <section id="factory-and-case" aria-labelledby="factory-and-case-title"><div className="about-inner">
    <h2 id="factory-and-case-title">{title}</h2>
    <div className="about-production-pair">
      {photos.map(([photoTitle, caption], index) => <figure key={photoTitle}>
        <img {...images[index]} alt={photoTitle} loading="lazy" decoding="async"/>
        <figcaption><strong>{photoTitle}</strong><span>{caption}</span></figcaption>
      </figure>)}
    </div>
    <p className="about-production-link"><a className="about-text-link" {...detailLink(locale,'/#preview-accountability')}>{photoLink} <span className="about-arrow" aria-hidden="true">→</span></a></p>
    <article className="about-case-note">
      <p className="about-eyebrow">{caseLabel}</p><h3>{caseTitle}</h3><p>{caseBody}</p>
      <a className="about-text-link" {...detailLink(locale,routes.export)}>{caseLink} <span className="about-arrow" aria-hidden="true">→</span></a>
    </article>
  </div></section>;
}

function CompanyHistory({ locale }: { locale: RegistrationLocale }) {
  const history = locale === 'vi' || locale === 'ja' || locale === 'ko' ? nativeHistory[locale] : (() => {
    const strength = locale === 'th' ? thaiCompanyStrength : strengthCopy[locale];
    const { years } = locale === 'th' ? thaiAboutCopy : aboutCopy[locale];
    return [strength[1], strength[2], strength[3], years[1], years[2], strength[4]] as const;
  })();
  return <section className="about-history"><div className="about-inner"><h2>{history[0]}</h2>
    <ol>{['1997','2005','2008',history[1]].map((year,index)=><li key={year}><strong>{year}</strong><p>{history[index+2]}</p></li>)}</ol>
  </div></section>;
}

function BuyerQuestions({ locale }: { locale: RegistrationLocale }) {
  const copy = profileCopy(locale).questions;
  return <section id="buyer-questions" className="about-buyer-questions" aria-labelledby="buyer-questions-title"><div className="about-inner">
    <h2 id="buyer-questions-title">{copy.title}</h2>
    {copy.items.map(([title, text]) => <details key={title}><summary>{title}</summary><p>{text}</p></details>)}
    <div className="about-related"><a {...detailLink(locale,routes.inspection)}>{copy.inspection}</a><a {...detailLink(locale,routes.sea)}>{copy.freight}</a></div>
  </div></section>;
}

export default function AboutProfiles({ locale }: { locale: RegistrationLocale }) {
  const [, , , final, quoteHint] = profileCopy(locale).hero;
  return <>
    <ManufacturingProfile locale={locale}/><OrderProcess locale={locale}/><FactoryEvidence locale={locale}/>
    <CompanyHistory locale={locale}/>
    <div id="about-company-records"><CompanyIdentity locale={locale}/></div>
    <HeavenBornProfile locale={locale}/><OfficeGallery locale={locale}/><BuyerQuestions locale={locale}/>
    <section className="about-contact"><div className="about-inner"><div><h2>{final}</h2><p className="about-quote-hint">{quoteHint}</p></div><ProductQuote locale={locale}/></div></section>
  </>;
}
