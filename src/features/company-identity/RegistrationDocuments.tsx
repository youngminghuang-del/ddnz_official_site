import { ZoomIn } from 'lucide-react';
import { COMPANY } from '../../config/companyIdentity';
import { useLanguage } from '../../contexts/LanguageContext';
import { useVietnameseHomepage } from '../vietnamese-preview/homeLocale';
import { useThaiHomepage } from '../thai-preview/homeLocale';
import { companyCopy } from './copy';
import RegistrationTranslation, { type RegistrationField } from './RegistrationTranslation';

export const registeredCompanies = [
  { id: 'ddnz', logo: '/images/brand/ddnz-global-mark-v2.png', brand: 'DDNZ Global', name: COMPANY.zh, englishName: COMPANY.en, approval: '11 Aug 2026', approvalDate: '2026-08-11', code: '91440111679736793B', date: '2008-09-16', capital: 500000 },
  { id: 'hb', logo: '/images/brand/heaven-born-wing-logo-v1.png', brand: 'HB · Heaven Born', name: COMPANY.freightZh, englishName: COMPANY.freightEn, approval: '17 Jul 2026', approvalDate: '2026-07-17', code: '91440111778389280U', date: '2005-09-13', capital: 5000000 },
] as const;

type RegisteredCompany = typeof registeredCompanies[number];

const englishDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const englishNumber = new Intl.NumberFormat('en-US');

const vietnameseDate = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'long', timeZone: 'UTC' });
const vietnameseNumber = new Intl.NumberFormat('vi-VN');

function registrationFields(company: RegisteredCompany, vietnamese = false): RegistrationField[] {
  if (vietnamese) return [
    { label: '统一社会信用代码', translation: 'Mã tín dụng xã hội thống nhất', value: company.code },
    { label: '企业名称', translation: 'Tên doanh nghiệp', value: company.name },
    { label: '注册号', translation: 'Số đăng ký', value: 'Để trống trong bản trích lục' },
    { label: '法定代表人', translation: 'Người đại diện theo pháp luật', value: 'Tên đã được che' },
    { label: '类型', translation: 'Loại hình', value: 'Công ty trách nhiệm hữu hạn do cá nhân góp vốn hoặc kiểm soát' },
    { label: '成立日期', translation: 'Ngày thành lập', value: vietnameseDate.format(new Date(company.date)) },
    { label: '注册资本', translation: 'Vốn đăng ký', value: `CNY ${vietnameseNumber.format(company.capital)}` },
    { label: '核准日期', translation: 'Ngày phê duyệt', value: vietnameseDate.format(new Date(company.approvalDate + 'T00:00:00Z')) },
    { label: '登记机关', translation: 'Cơ quan đăng ký', value: 'Cơ quan Quản lý thị trường quận Bạch Vân, Quảng Châu' },
    { label: '登记状态', translation: 'Tình trạng đăng ký', value: 'Đang hoạt động theo bản trích lục' },
  ];
  return [
    { label: '统一社会信用代码', translation: 'Unified Social Credit Code', value: company.code },
    { label: '企业名称', translation: 'Company name', value: company.englishName },
    { label: '注册号', translation: 'Registration number', value: 'Blank in this extract' },
    { label: '法定代表人', translation: 'Legal representative', value: 'Name masked' },
    { label: '类型', translation: 'Company type', value: 'Limited liability company (invested in or controlled by individuals)' },
    { label: '成立日期', translation: 'Date of incorporation', value: englishDate.format(new Date(company.date)) },
    { label: '注册资本', translation: 'Registered capital', value: `CNY ${englishNumber.format(company.capital)}` },
    { label: '核准日期', translation: 'Approval date', value: company.approval },
    { label: '登记机关', translation: 'Registration authority', value: 'Baiyun District Administration for Market Regulation, Guangzhou' },
    { label: '登记状态', translation: 'Registration status', value: 'Active (as shown in the extract)' },
  ];
}

export function RegistrationImage({ company, sizes, locale }: { company: RegisteredCompany; sizes: string; locale?: 'th' }) {
  const { language } = useLanguage();
  const thaiHome = useThaiHomepage();
  const vietnamese = useVietnameseHomepage();
  const label = vietnamese ? 'Ảnh hồ sơ đăng ký doanh nghiệp' : locale==='th'||thaiHome ? 'ภาพเอกสารทะเบียนบริษัท' : companyCopy[language].image;
  const asset = `/images/company/${company.id}-registry-20260929`;
  return (
    <>
    <a className="registration-image" href={`${asset}.webp`} target="_blank" rel="noopener noreferrer">
      <img
        src={`${asset}-480.webp`}
        srcSet={`${asset}-480.webp 480w, ${asset}-800.webp 800w`}
        sizes={sizes}
        width={1550}
        height={515}
        loading="lazy"
        decoding="async"
        alt={`${label} · ${company.brand}`}
      />
      <span className="registration-image__zoom" aria-hidden="true"><ZoomIn size={18} /></span>
    </a>
    <RegistrationTranslation brand={company.brand} asset={asset} fields={registrationFields(company, vietnamese)} locale={vietnamese ? 'vi' : undefined} />
    </>
  );
}

export function HomeRegistrationDocuments() {
  const { language } = useLanguage();
  const thai = useThaiHomepage();
  const vietnamese = useVietnameseHomepage();
  const copy = vietnamese ? {records: 'Hồ sơ đăng ký doanh nghiệp', source: 'Thông tin theo hồ sơ đăng ký tại Trung Quốc vào ngày ghi trên tài liệu.'} : thai ? {records: 'ข้อมูลทะเบียนบริษัท', source: 'อ้างอิงข้อมูลทะเบียนบริษัทในจีนตามวันที่ระบุในเอกสาร'} : companyCopy[language];
  return (
    <div className="home-registration">
      <h3>{copy.records}</h3>
      <div className="home-registration__grid">
        {registeredCompanies.map(company => (
          <figure key={company.id}>
            <figcaption>
              <strong>{company.brand}</strong>
              <span lang="zh-CN" dir="ltr">{company.name}</span>
            </figcaption>
            <RegistrationImage company={company} sizes="(max-width: 640px) calc(100vw - 72px), (max-width: 1200px) 44vw, 545px" />
          </figure>
        ))}
      </div>
      <p>{copy.source}</p>
    </div>
  );
}
