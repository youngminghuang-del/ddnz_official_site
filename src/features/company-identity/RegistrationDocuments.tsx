import { ChevronDown, FileText, ZoomIn } from 'lucide-react';
import { COMPANY } from '../../config/companyIdentity';
import RegistrationTranslation, { type RegistrationField } from './RegistrationTranslation';
import { registrationCopy, type RegistrationLocale } from './registrationCopy';

export const registeredCompanies = [
  { id: 'ddnz', logo: '/images/brand/ddnz-global-mark-v2.png', brand: 'DDNZ Global', name: COMPANY.zh, englishName: COMPANY.en, approvalDate: '2026-08-11', code: '91440111679736793B', date: '2008-09-16', capital: 500000 },
  { id: 'hb', logo: '/images/brand/heaven-born-wing-logo-v1.png', brand: 'HB · Heaven Born', name: COMPANY.freightZh, englishName: COMPANY.freightEn, approvalDate: '2026-07-17', code: '91440111778389280U', date: '2005-09-13', capital: 5000000 },
] as const;

type RegisteredCompany = typeof registeredCompanies[number];

function registrationFields(company: RegisteredCompany, locale: RegistrationLocale): RegistrationField[] {
  const copy = registrationCopy[locale];
  const number = new Intl.NumberFormat(locale, { numberingSystem: 'latn' });
  const date = new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : locale, {
    dateStyle: 'long', calendar: 'gregory', numberingSystem: 'latn', timeZone: 'UTC',
  });
  const dateText = (iso: string) => date.format(new Date(iso + 'T00:00:00Z'));
  const values = [
    { value: company.code },
    { value: locale === 'en' ? company.englishName : company.name, valueLanguage: locale === 'en' ? 'en' : 'zh-CN' },
    { value: copy.blank },
    { value: copy.masked },
    { value: copy.companyType },
    { value: dateText(company.date) },
    { value: 'CNY ' + number.format(company.capital) },
    { value: dateText(company.approvalDate) },
    { value: copy.authority },
    { value: copy.status },
  ];
  return values.map((field, i) => ({
    label: registrationCopy.zh.labels[i], translation: copy.labels[i], ...field,
  }));
}

export function RegistrationImage({ company, sizes, locale }: { company: RegisteredCompany; sizes: string; locale: RegistrationLocale }) {
  const asset = '/images/company/' + company.id + '-registry-20260929';
  return (
    <>
      <a className="registration-image" href={asset + '.webp'} target="_blank" rel="noopener noreferrer">
        <img src={asset + '-480.webp'} srcSet={asset + '-480.webp 480w, ' + asset + '-800.webp 800w'}
          sizes={sizes} width={1550} height={515} loading="lazy" decoding="async"
          alt={registrationCopy[locale].image + ' · ' + company.brand} />
        <span className="registration-image__zoom" aria-hidden="true"><ZoomIn size={18} /></span>
      </a>
      <RegistrationTranslation brand={company.brand} asset={asset} fields={registrationFields(company,locale)} locale={locale}
        englishFields={locale === 'zh' ? registrationFields(company,'en') : undefined} />
    </>
  );
}

export function HomeRegistrationDocuments({ locale, folded = false }: { locale: RegistrationLocale; folded?: boolean }) {
  const copy = registrationCopy[locale];
  const records = <>
    <div className="home-registration__grid">
      {registeredCompanies.map(company => (
        <figure key={company.id}>
          <figcaption>
            <strong><bdi>{company.brand}</bdi></strong>
            <span lang="zh-CN" dir="ltr">{company.name}</span>
          </figcaption>
          <RegistrationImage company={company} locale={locale}
            sizes="(max-width: 640px) calc(100vw - 72px), (max-width: 1200px) 44vw, 545px" />
        </figure>
      ))}
    </div>
    <p>{copy.source}</p>
  </>;
  if (folded) return <details className="company-identity__records">
    <summary><FileText size={20} aria-hidden="true" /><span>{copy.heading}</span>
      <ChevronDown className="company-identity__chevron" size={22} aria-hidden="true" /></summary>
    <div className="company-identity__records-body home-registration">{records}</div>
  </details>;
  return <div className="home-registration"><h3>{copy.heading}</h3>{records}</div>;
}
