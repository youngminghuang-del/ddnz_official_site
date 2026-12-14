import { HomeRegistrationDocuments } from '../company-identity/RegistrationDocuments';
import { eastAsiaSiteNativeLinks } from '../east-asia-site/routes.mjs';
import { eastAsiaLanguageNames, eastAsiaNativeAlternate } from '../freight/east-asia-native/copy';
import { useState } from 'react';
import { ArrowRight, ChevronDown, Menu } from 'lucide-react';
import FreightDestinationDirectory, { LocalizedFreightDestinationMenu, localizedFreightDirectoryLabels } from '../../components/FreightDestinationDirectory';
import DdnzBrand from '../../components/DdnzBrand';
import { SiteFooterContacts, SiteFooterFrame } from '../../components/Footer';
import { FreightExecutorRibbon, SiteHeaderFrame } from '../../components/SiteHeaderFrame';
import { articleRoutePath, normalizeArticleLocale } from '../../lib/notionArticleRouting';
import { navigationPath, siteLanguageNames, supportedNavigationLanguages } from '../../lib/productLanguageRouting';
import { thaiPreviewDestination } from '../thai-preview/routes.mjs';
import articleData from '../../data/notionBlogData.json';
import { vietnameseRouteFor, vietnameseRoutes } from './routes.mjs';
import { vietnameseQuoteProps } from './quoteContext';
import {
  aboutPath, airPath, categories, fbaPath, seaPath, specialCargoPath, warehousePath, consolidationPath, homePath, insightsPath,
  inspectionPath, productsPath, sitePages, sourcingPath, supplierPath,
  workflowPath, type ContentSection,
} from './sitePages';
import './sitePreview.css';

const { country: freightPath, quote: quotePath } = vietnameseRoutes;

const siteLinks = [
  ['Trang chủ', homePath],
  ['Sản phẩm và OEM', productsPath],
  ['Tìm nguồn hàng', sourcingPath],
  ['Vận chuyển về Việt Nam', freightPath],
  ['Bài viết và hướng dẫn', insightsPath],
] as const;

const actionClass = 'ddnz-control ddnz-action inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 font-bold text-white';
const linkClass = 'inline-flex min-h-11 items-center gap-2 font-semibold text-purple-900 underline underline-offset-4';
export function vietnameseSiteBreadcrumbs(path: string) {
  if (path === homePath || !sitePages[path]) return [];
  const page = sitePages[path];
  const parent = page.parent;
  return [
    { name: 'Trang chủ', path: homePath },
    ...(parent ? [{ name: sitePages[parent]?.crumb ?? 'Vận tải biển', path: parent }] : []),
    { name: page.crumb, path },
  ];
}

const languageLabels = { ...siteLanguageNames, 'zh-cn': '中文', id: 'Bahasa Indonesia', pl: 'Polski', th: 'ไทย' };
const publishedArticles = articleData.filter(article => article.status.trim().toLowerCase() === 'published');

type SitePathProps = { path: string; alternates?: {hrefLang:string;href:string}[] };

function LanguageLinks({ path, alternates }: SitePathProps) {
  if (alternates) return <>{[...alternates, ...eastAsiaSiteNativeLinks(path)].map(({hrefLang, href}) => {
    const target = new URL(href).pathname;
    const labels: Record<string,string> = { ...languageLabels, ...eastAsiaLanguageNames, vi:'Tiếng Việt' };
    return <a className={linkClass} key={hrefLang} href={target} hrefLang={hrefLang} lang={hrefLang}
      aria-current={target === path ? 'page' : undefined} data-native-navigation>{labels[hrefLang]}</a>;
  })}</>;
  const base = path.slice(3) || '/';
  const nativeEastAsia = eastAsiaNativeAlternate(path);
  const eastAsiaLinks = eastAsiaSiteNativeLinks(path);
  if (nativeEastAsia && !eastAsiaLinks.some(link => link.hrefLang === nativeEastAsia.hrefLang)) eastAsiaLinks.push(nativeEastAsia);
  const thai = import.meta.env.VITE_DDNZ_THAI_RELEASE === '1' ? thaiPreviewDestination(base) : undefined;
  return <>
    {supportedNavigationLanguages(base).map(language => {
      const locale = language === 'zh' ? 'zh-CN' : language;
      return <a className={linkClass} key={locale} href={navigationPath(base, language)} hrefLang={locale} lang={locale}>{siteLanguageNames[language]}</a>;
    })}
    {thai && <a className={linkClass} href={thai} hrefLang="th" lang="th">ไทย</a>}
    <a className={linkClass} href={path} hrefLang="vi" lang="vi" aria-current="page">Tiếng Việt</a>
    {eastAsiaLinks.map(nativeEastAsia => <a key={nativeEastAsia.hrefLang} className={linkClass} href={new URL(nativeEastAsia.href).pathname} hrefLang={nativeEastAsia.hrefLang} lang={nativeEastAsia.hrefLang} data-native-navigation>{eastAsiaLanguageNames[nativeEastAsia.hrefLang]}</a>)}
  </>;
}

export function VietnameseSiteHeader({ path, alternates }: SitePathProps) {
  return <>
    <a className="ddnz-skip-link" href="#main-content">Chuyển đến nội dung chính</a>
    <SiteHeaderFrame language="vi">
      <div className="vi-site-header mx-auto flex min-h-[72px] max-w-[1536px] items-center justify-between gap-2 px-4 sm:px-8">
        <a href={homePath} aria-label="DDNZ Global · Trang chủ"><DdnzBrand /></a>
        <nav className="hidden items-center gap-x-3 min-[1360px]:flex" aria-label="Điều hướng chính">
          {siteLinks.map(([label, href]) => href === freightPath
            ? <LocalizedFreightDestinationMenu key={href} language="vi" desktop featuredLink={{ href, label }} />
            : <a className={linkClass + ' whitespace-nowrap'} href={href} key={href} aria-current={href === path ? 'page' : undefined}>{label}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <details className="vi-site-menu" name="vi-site-header-menu">
            <summary>Tiếng Việt <ChevronDown size={15} aria-hidden="true" /></summary>
            <nav aria-label="Ngôn ngữ của trang" className="vi-site-panel"><LanguageLinks path={path} alternates={alternates} /></nav>
          </details>
          <details className="vi-site-menu vi-site-navigation min-[1360px]:hidden" name="vi-site-header-menu">
            <summary aria-label="Menu chính"><span>Mục lục</span><Menu size={18} aria-hidden="true" /></summary>
            <nav className="vi-site-panel" aria-label="Điều hướng trên điện thoại">
              {siteLinks.map(([label, href]) => <a className={linkClass} href={href} key={href} aria-current={href === path ? 'page' : undefined}>{label}</a>)}
              <LocalizedFreightDestinationMenu language="vi" />
              <a className={linkClass} href={quotePath}>Yêu cầu báo giá</a>
            </nav>
          </details>
          <a className={actionClass + ' vi-site-header-quote'} href={quotePath}>Yêu cầu báo giá</a>
        </div>
      </div>
      {(path.startsWith('/vi/services/') || path.startsWith('/vi/shipping-from-china-to-')) &&
        <FreightExecutorRibbon label="DDNZ · Chuẩn bị xuất khẩu tại Trung Quốc | Heaven Born · Vận chuyển quốc tế" />}
    </SiteHeaderFrame>
  </>;
}

export function VietnameseSiteFooter({ path, alternates }: SitePathProps) {
  return <SiteFooterFrame language="vi">
    <div className="ddnz-footer__inner">
      <div className="ddnz-footer__top">
        <section className="ddnz-footer__brand">
          <a href={homePath} className="ddnz-footer__logo" aria-label="DDNZ Global · Trang chủ"><DdnzBrand /></a>
          <p>Đặt sản xuất và mua sỉ từ Trung Quốc cho nhà nhập khẩu, cửa hàng và nhà phân phối.</p>
          <a className="ddnz-footer__cta" href={quotePath}>Yêu cầu báo giá <ArrowRight size={17} aria-hidden="true" /></a>
        </section>
        <section className="ddnz-footer__contact" aria-labelledby="vi-contact">
          <h2 id="vi-contact">Liên hệ DDNZ tại Trung Quốc</h2>
          <SiteFooterContacts language="vi" phone="+86 20 3654 6132" socialLabel="Mạng xã hội chính thức của DDNZ" />
        </section>
      </div>
      <div className="ddnz-footer__navigation">
        {([
          ['Mua hàng và đặt sản xuất', [['Sản phẩm và OEM', productsPath], ['Về DDNZ', aboutPath], ['Quy trình làm việc', workflowPath], ['Bài viết và hướng dẫn', insightsPath]]],
          ['Dịch vụ tại Trung Quốc', [['Tìm nguồn hàng', sourcingPath], ['Tìm nhà máy', supplierPath], ['Kiểm hàng', inspectionPath], ['Gom hàng và xuất khẩu', consolidationPath]]],
          ['Vận chuyển', [['Trung Quốc – Việt Nam', freightPath], ['Vận tải biển', seaPath], ['Vận tải hàng không', airPath], ['Kho và gom hàng', warehousePath], ['Giao tới kho Amazon FBA', fbaPath], ['Hàng nguy hiểm và hàng có pin', specialCargoPath], ['So sánh điểm nhận hàng', freightPath + '#arrival']]],
        ] as const).map(([title, links]) => <details className="ddnz-footer__group" key={title}>
          <summary>{title}<ChevronDown size={17} aria-hidden="true" /></summary>
          <nav aria-label={title}><ul>{links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
        </details>)}
        <details className="ddnz-footer__group">
          <summary>{localizedFreightDirectoryLabels.vi}<ChevronDown size={17} aria-hidden="true" /></summary>
          <nav aria-label={localizedFreightDirectoryLabels.vi}><FreightDestinationDirectory language="vi" /></nav>
        </details>
      </div>
      <div className="ddnz-footer__bottom"><p>DDNZ · Sản xuất và xuất khẩu tại Trung Quốc. Heaven Born · Vận chuyển quốc tế.</p></div>
    </div>
    <nav className="vi-site-footer-languages flex flex-wrap justify-center gap-x-5 px-4 py-2 text-sm" aria-label="Ngôn ngữ của trang">
      <LanguageLinks path={path} alternates={alternates} />
    </nav>
  </SiteFooterFrame>;
}

function ArticleIndex() {
  const interactive = typeof window !== 'undefined';
  const [language, setLanguage] = useState('all');
  const [query, setQuery] = useState('');
  const indexedLanguages = [...new Set(publishedArticles.map(article => normalizeArticleLocale(article.language)))];
  const term = query.trim().toLocaleLowerCase('vi');
  const articles = publishedArticles.filter(article =>
    (language === 'all' || normalizeArticleLocale(article.language) === language)
    && (article.title + ' ' + article.summary).toLocaleLowerCase('vi').includes(term)
  );
  return <section data-insights-list aria-labelledby="vi-article-index" className="vi-site-section">
    <h2 id="vi-article-index">Bài viết theo ngôn ngữ gốc</h2>
    <fieldset disabled={!interactive} className="mb-6 flex flex-wrap gap-5">
      <label>Tìm bài viết<input className="vi-site-input" type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
      <label>Ngôn ngữ<select className="vi-site-input" value={language} onChange={event => setLanguage(event.target.value)}>
        <option value="all">Tất cả ngôn ngữ</option>
        {indexedLanguages.map(locale => <option key={locale} value={locale}>{languageLabels[locale]}</option>)}
      </select></label>
    </fieldset>
    <p aria-live="polite">{articles.length === 0 ? 'Không tìm thấy bài viết.' : `${articles.length.toLocaleString('vi-VN')} bài viết`}</p>
    <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
      {articles.map(article => {
        const locale = normalizeArticleLocale(article.language);
        return <li key={article.id}><a className={linkClass} href={articleRoutePath(article)} lang={locale} hrefLang={locale} dir="auto">{article.title}</a></li>;
      })}
    </ul>
  </section>;
}

function ProductCategories() {
  return <section aria-labelledby="vi-category-heading" className="vi-site-section">
    <h2 id="vi-category-heading">Nhóm hàng từ nhà máy Trung Quốc</h2>
    <div className="grid gap-6 md:grid-cols-2">
      {categories.map(category => <article className="vi-site-card overflow-hidden" key={category.id}>
        <img className="aspect-[3/2] w-full object-contain" src={category.image} alt={category.title} width="1200" height="800" loading="lazy" />
        <div className="space-y-3 p-5 sm:p-7">
          <h3>{category.title}</h3><p>{category.scope}</p><p>{category.details}</p>
          <div className="flex flex-wrap gap-x-5">
            {category.id === 'mobile-accessories' &&
              <a className={linkClass} href={vietnameseRoutes.filmCalculator}>Tính chi phí kính cường lực</a>}
            {category.links.map(([label, href]) => {
              const localized = vietnameseRouteFor(href);
              return <a className={linkClass} key={href} href={localized ?? href} hrefLang={localized ? 'vi' : 'en'}>{label}{localized ? '' : ' (tiếng Anh)'}</a>;
            })}
          </div>
          <a className={actionClass} {...vietnameseQuoteProps({ source: 'products_index', intent: 'Product Sourcing', productScope: category.title })}>Hỏi giá nhóm hàng này <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </article>)}
    </div>
  </section>;
}

function ContentPhoto({ photo, eager }: { photo: NonNullable<ContentSection['photo']>; eager?: boolean }) {
  return <figure className="vi-site-photo">
    <img src={photo[0]} alt={photo[1]} width="960" height="640" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
    <figcaption>{photo[1]}</figcaption>
  </figure>;
}

function PageSection({ section }: { section: ContentSection }) {
  return <section className="vi-site-section">
    <div className={section.photo ? 'vi-site-pair' : undefined}>
      <div>
        <h2>{section.title}</h2>
        {section.text && <p className="max-w-4xl">{section.text}</p>}
        {section.points && <ul className="mt-5 grid gap-3">
          {section.points.map(([title, detail]) => <li className="vi-site-card p-5" key={title}><h3>{title}</h3><p>{detail}</p></li>)}
        </ul>}
        {section.links && <ul className="mt-3 flex flex-wrap gap-x-5">
          {section.links.map(([label, href]) => <li key={href}><a className={linkClass} href={href}>{label}<ArrowRight size={16} aria-hidden="true" /></a></li>)}
        </ul>}
      </div>
      {section.photo && <ContentPhoto photo={section.photo} />}
    </div>
  </section>;
}

export default function VietnameseSitePage({ path }: { path: string }) {
  const page = sitePages[path];
  if (!page) return null;
  const crumbs = vietnameseSiteBreadcrumbs(path);
  const quote = page.quote && vietnameseQuoteProps({ source: page.quote.source, intent: page.quote.leadGoal });

  return (
    <main id="main-content" lang="vi" className="vi-site ddnz-home ddnz-page">
      <header className="ddnz-ribbon-surface border-b border-slate-200">
        <div className="vi-site-wrap">
          {crumbs.length > 0 && <nav aria-label="Đường dẫn" className="pb-4 text-sm">
            <ol className="flex flex-wrap items-baseline gap-x-3">
              {crumbs.map((crumb, index) => <li key={crumb.path} className="flex items-baseline gap-3">
                {index > 0 && <span aria-hidden="true">/</span>}
                {crumb.path === path ? <span aria-current="page">{crumb.name}</span> : <a className={linkClass} href={crumb.path}>{crumb.name}</a>}
              </li>)}
            </ol>
          </nav>}
          <div className={page.photo ? 'vi-site-pair' : undefined}>
            <div>
              <h1>{page.title}</h1>
              <p className="my-6 max-w-4xl text-lg leading-8">{page.description}</p>
              {quote && <a className={actionClass} {...quote}>{page.quote?.label || 'Yêu cầu báo giá'} <ArrowRight size={18} aria-hidden="true" /></a>}
            </div>
            {page.photo && <ContentPhoto photo={page.photo} eager />}
          </div>
        </div>
      </header>
      <div className="vi-site-wrap">
        {path === productsPath && <ProductCategories />}
        {page.sections.map(section => <PageSection section={section} key={section.title} />)}
        {path === aboutPath && <HomeRegistrationDocuments locale="vi" folded />}
        {path === insightsPath && <ArticleIndex />}
      </div>
    </main>
  );
}
