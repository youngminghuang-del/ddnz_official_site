import { ExternalLink, ChevronDown, FileText } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { thaiInternalLink } from '../thai-preview/routes.mjs';
import { thaiAboutCopy, thaiCompanyCopy } from './thaiCompanyCopy';
import { companyCopy } from './copy';
import { aboutCopy } from './aboutCopy';
import { navigationPath } from '../../lib/productLanguageRouting';
import { registeredCompanies, RegistrationImage } from './RegistrationDocuments';
export default function CompanyIdentity({compact=false, locale}: {compact?:boolean; locale?: 'th'}) {
 const { language } = useLanguage();
 const c = locale==='th'?thaiCompanyCopy:companyCopy[language];
 const formatLocale = locale==='th'?'th-TH-u-ca-gregory':language==='zh'?'zh-CN':language;
 const dateFormat = new Intl.DateTimeFormat(formatLocale, { year: 'numeric', month: 'long', timeZone: 'UTC' });
 const moneyFormat = new Intl.NumberFormat(formatLocale, { style: 'currency', currency: 'CNY', currencyDisplay: 'code', maximumFractionDigits: 0 });
 return <section className="company-identity" id="company-identity" aria-labelledby="company-identity-title" dir={language === 'ar' ? 'rtl' : 'ltr'}>
  <div className="company-identity__inner">
   <header className="company-identity__heading"><p className="company-identity__eyebrow">{c.eyebrow}</p><h2 id="company-identity-title">{c.title}</h2><p>{c.intro}</p></header>
   <div className="company-identity__cards">{registeredCompanies.map(company => <article className="company-identity__card" key={company.id}>
    <div className="company-identity__brand"><img src={company.logo} alt="" width="64" height="56" loading="lazy" decoding="async"/><h3>{company.brand}</h3></div><p className="company-identity__role">{c[company.id]}</p>
    <dl className="company-identity__facts"><div><dt>{c.registered}</dt><dd><time dateTime={company.date}>{dateFormat.format(new Date(`${company.date}T00:00:00Z`))}</time></dd></div><div><dt>{c.capital}</dt><dd>{moneyFormat.format(company.capital)}</dd></div></dl>
    
   </article>)}</div>
   <p className="company-identity__contract">{c.contract}</p>
   {compact ? <a className="about-text-link company-identity__about-link" href={locale==='th'?thaiInternalLink('/about/').href:navigationPath('/about/',language)}>{locale==='th'?thaiAboutCopy.nav:aboutCopy[language].nav} <span aria-hidden="true">→</span></a> : <details className="company-identity__records"><summary><FileText size={20} aria-hidden="true" /><span>{c.records}</span><ChevronDown className="company-identity__chevron" size={22} aria-hidden="true" /></summary>
    <div className="company-identity__records-body"><p className="company-identity__source">{c.source}</p><p>{c.note}</p>
     <div className="company-identity__documents">{registeredCompanies.map(company => <figure key={company.id}>
      <figcaption><h3>{company.brand}</h3><div className="company-identity__legal"><span>{c.name}</span><p lang="zh-CN" dir="ltr">{company.name}</p></div><p>{c.code}</p><code dir="ltr">{company.code}</code></figcaption>
      <RegistrationImage locale={locale ?? language} company={company} sizes="(max-width: 700px) calc(100vw - 72px), (max-width: 1344px) calc(100vw - 144px), 1200px" />
     </figure>)}</div><p>{c.instructions}</p><a className="company-identity__verify" href="https://www.gsxt.gov.cn/" target="_blank" rel="noopener noreferrer">{c.verify}<ExternalLink size={16} aria-hidden="true" /></a>
    </div>
   </details>}
  </div>
 </section>;
}
