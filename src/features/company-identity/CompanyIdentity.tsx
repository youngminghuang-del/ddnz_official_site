import { ExternalLink, ChevronDown, FileText } from 'lucide-react';
import { companyProfileLabels } from './aboutProfileContent';
import { profileCopy } from './aboutProfilesCopy';
import type { RegistrationLocale } from './registrationCopy';
import { registeredCompanies, RegistrationImage } from './RegistrationDocuments';
export default function CompanyIdentity({ locale }: { locale: RegistrationLocale }) {
 const c = companyProfileLabels(locale);
 const profile = profileCopy(locale).company;
 const formatLocale = locale==='th'?'th-TH-u-ca-gregory':locale==='zh'?'zh-CN':locale;
 const dateFormat = new Intl.DateTimeFormat(formatLocale, { year: 'numeric', month: 'long', timeZone: 'UTC' });
 const moneyFormat = new Intl.NumberFormat(formatLocale, { style: 'currency', currency: 'CNY', currencyDisplay: 'code', maximumFractionDigits: 0 });
 return <section className="company-identity" id="company-identity" aria-labelledby="company-identity-title" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
  <div className="company-identity__inner">
   <header className="company-identity__heading"><p className="company-identity__eyebrow">{c.eyebrow}</p><h2 id="company-identity-title">{c.title}</h2><p>{c.intro}</p></header>
   <div className="company-identity__cards">{registeredCompanies.map(company => <article className="company-identity__card" key={company.id}>
    <div className="company-identity__brand"><img src={company.logo} alt="" width="64" height="56" loading="lazy" decoding="async"/><h3>{company.brand}</h3></div>
    {company.id==='ddnz' ? <>
      <p className="company-identity__role">{profile[0]}</p>
      <p className="company-identity__role">{profile[1]}</p>
    </> : <p className="company-identity__role">{c[company.id]}</p>}
    <dl className="company-identity__facts"><div><dt>{c.registered}</dt><dd><time dateTime={company.date}>{dateFormat.format(new Date(`${company.date}T00:00:00Z`))}</time></dd></div><div><dt>{c.capital}</dt><dd>{moneyFormat.format(company.capital)}</dd></div></dl>
    <a className="about-text-link company-identity__about-link" href={company.id==='ddnz'?'#ddnz-manufacturing':'#heaven-born'}>{company.id==='ddnz'?profile[2]:profile[3]} <span className="about-arrow" aria-hidden="true">→</span></a>
   </article>)}</div>
   <p className="company-identity__contract">{c.contract}</p>
   <details className="company-identity__records"><summary><FileText size={20} aria-hidden="true" /><span>{c.records}</span><ChevronDown className="company-identity__chevron" size={22} aria-hidden="true" /></summary>
    <div className="company-identity__records-body"><p className="company-identity__source">{c.source}</p><p>{c.note}</p>
     <div className="company-identity__documents">{registeredCompanies.map(company => <figure key={company.id}>
      <figcaption><h3>{company.brand}</h3><div className="company-identity__legal"><span>{c.name}</span><p lang="zh-CN" dir="ltr">{company.name}</p></div><p>{c.code}</p><code dir="ltr">{company.code}</code></figcaption>
      <RegistrationImage locale={locale} company={company} sizes="(max-width: 700px) calc(100vw - 72px), (max-width: 1344px) calc(100vw - 144px), 1200px" />
     </figure>)}</div><p>{c.instructions}</p><a className="company-identity__verify" href="https://www.gsxt.gov.cn/" target="_blank" rel="noopener noreferrer">{c.verify}<ExternalLink size={16} aria-hidden="true" /></a>
    </div>
   </details>
  </div>
 </section>;
}
