import { buildQuoteHref } from '../../lib/quoteLinks';
import { aboutEvidence, aboutProfilePath, companyProfileLabels } from './aboutProfileContent';
import { profileCopy } from './aboutProfilesCopy';
import { RegistrationImage, registeredCompanies } from './RegistrationDocuments';
import { type RegistrationLocale } from './registrationCopy';

const [, heavenBornRegistration] = registeredCompanies;
const servicePaths = ['/services/sea-freight/','/services/air-freight/','/shipping-from-china-to-europe/','/services/ddp-shipping-from-china/'];
const routePaths = ['/shipping-from-china-to-thailand/','/shipping-from-china-to-europe/','/shipping-from-china-to-middle-east/','/shipping-from-china-to-west-africa/'];
const thaiCase = '/th/blog/yantian-laem-chabang-bangkok-fcl-new-year-delivery/';

export default function HeavenBornProfile({ locale }: { locale: RegistrationLocale }) {
  const copy = profileCopy(locale).hb;
  const labels = companyProfileLabels(locale);
  const numberLocale = locale === 'zh' ? 'zh-CN' : locale;
  const format = new Intl.NumberFormat(numberLocale);
  const capital = locale === 'zh' ? `人民币 ${heavenBornRegistration.capital / 10_000} 万元`
    : new Intl.NumberFormat(numberLocale, { style:'currency', currency: 'CNY', currencyDisplay:'code', maximumFractionDigits:0 }).format(heavenBornRegistration.capital);
  const { loading, loadingBody } = aboutEvidence(locale);
  const quote = buildQuoteHref({ intent:'Freight Export', language:locale, source:'about_company' });

  return <section id="heaven-born" className="about-hb-profile" aria-labelledby="heaven-born-title"><div className="about-inner">
    <div className="about-hb-intro">
      <div><h2 id="heaven-born-title">{copy.title}</h2><p className="about-hb-lead">{copy.intro}</p><p className="about-hb-lead">{copy.scope}</p>
        <div className="about-hb-verification">
          <dl><div><dt>{labels.capital}</dt><dd><bdi>{capital}</bdi></dd></div></dl>
          <a className="about-text-link" href="#heaven-born-registration">{copy.registrationLink} <span aria-hidden="true">↓</span></a>
        </div>
        <a className="about-button" href={quote}>{copy.quote} <span className="about-arrow" aria-hidden="true">→</span></a>
      </div>
      <figure>
        <img src="/media/evidence/2026-08-14/mobile-accessories-container-loading-04-redacted.webp"
          width="960" height="1708" alt={loading} loading="lazy" decoding="async"/>
        <figcaption><strong>{loading}</strong><span>{loadingBody}</span></figcaption>
      </figure>
    </div>
    <div className="about-hb-registration" id="heaven-born-registration">
      <div><h3>{copy.registrationTitle}</h3>
        <p lang="zh-CN" dir="ltr" className="w-fit">{heavenBornRegistration.name}</p>
        <p>{labels.code} <code><bdi>{heavenBornRegistration.code}</bdi></code></p>
        <p className="about-hb-registry-source">{labels.source} {copy.registrationNote}</p>
        <a className="about-text-link" href="https://www.gsxt.gov.cn/" target="_blank" rel="noopener noreferrer">{labels.verify} <span aria-hidden="true">↗</span></a>
      </div>
      <figure><RegistrationImage locale={locale} company={heavenBornRegistration} sizes="(max-width: 700px) calc(100vw - 70px), 560px"/></figure>
    </div>
    <div className="about-hb-group">
      <h3>{copy.servicesTitle}</h3>
      <ul className="about-hb-services">{copy.services.map(([title, description], index) => <li key={title}>
        <h4><a className="about-text-link" href={aboutProfilePath(locale, servicePaths[index])}>{title} <span className="about-arrow" aria-hidden="true">→</span></a></h4><p>{description}</p>
      </li>)}</ul>
    </div>
    <div className="about-hb-group">
      <h3>{copy.stepsTitle}</h3>
      <ol className="about-order-grid about-hb-steps">{copy.steps.map(([title, description], index) => <li key={title}>
        <span aria-hidden="true">{format.format(index + 1)}</span><div><h4>{title}</h4><p>{description}</p></div>
      </li>)}</ol>
    </div>
    <div className="about-hb-route">
      <div><h3>{copy.routesTitle}</h3><ul aria-label={copy.routesTitle}>{copy.routes.map((name,index)=><li key={name}>
        <a className="about-text-link" href={aboutProfilePath(locale, routePaths[index])}>{name} <span className="about-arrow" aria-hidden="true">→</span></a>
      </li>)}</ul></div>
      <div><h3>{copy.caseTitle}</h3><p>{copy.caseText}</p><a className="about-text-link" href={thaiCase} hrefLang="th">{copy.caseLink} <span className="about-arrow" aria-hidden="true">→</span></a></div>
    </div>
  </div></section>;
}
