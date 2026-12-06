import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import DdnzBrand from '../../components/DdnzBrand';
import { SiteFooterContacts, SiteFooterFrame } from '../../components/Footer';
import { SiteHeaderFrame } from '../../components/SiteHeaderFrame';
import { ARTICLE_SITE_URL, articleRoutePath, normalizeArticleLocale } from '../../lib/notionArticleRouting';
import { navigationPath, siteLanguageNames, supportedNavigationLanguages } from '../../lib/productLanguageRouting';
import { thaiPreviewDestination } from '../thai-preview/routes.mjs';
import articleData from '../../data/notionBlogData.json';
import { freightPath, quotePath } from './copy';
import {
  aboutPath, categories, consolidationPath, homePath, insightsPath,
  inspectionPath, productsPath, sitePages, sourcingPath, supplierPath,
  workflowPath, type ContentSection,
} from './sitePages';
import './sitePreview.css';

const siteLinks = [
  ['Trang chủ', homePath],
  ['Sản phẩm và OEM', productsPath],
  ['Tìm nguồn hàng', sourcingPath],
  ['Vận chuyển về Việt Nam', freightPath],
  ['Bài viết và hướng dẫn', insightsPath],
] as const;

const actionClass = 'ddnz-control ddnz-action inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 font-bold text-white';
const linkClass = 'inline-flex min-h-11 items-center gap-2 font-semibold text-purple-900 underline underline-offset-4';
const languageLabels = { ...siteLanguageNames, 'zh-cn': '中文', id: 'Bahasa Indonesia', pl: 'Polski', th: 'ไทย' };
const publishedArticles = articleData.filter(article => article.status.trim().toLowerCase() === 'published');

function LanguageLinks({ path }: { path: string }) {
  const base = path.slice(3) || '/';
  const thai = import.meta.env.VITE_DDNZ_THAI_RELEASE === '1' ? thaiPreviewDestination(base) : undefined;
  return <>
    {supportedNavigationLanguages(base).map(language => {
      const locale = language === 'zh' ? 'zh-CN' : language;
      return <a className={linkClass} key={locale} href={navigationPath(base, language)} hrefLang={locale} lang={locale}>{siteLanguageNames[language]}</a>;
    })}
    {thai && <a className={linkClass} href={thai} hrefLang="th" lang="th">ไทย</a>}
    <a className={linkClass} href={path} hrefLang="vi" lang="vi" aria-current="page">Tiếng Việt</a>
  </>;
}

export function VietnameseSiteHeader({ path }: { path: string }) {
  return <>
    <a className="ddnz-skip-link" href="#main-content">Chuyển đến nội dung chính</a>
    <SiteHeaderFrame language="vi">
      <div className="vi-site-nav mx-auto flex min-h-[72px] max-w-[1536px] items-center justify-between gap-2 px-4 sm:px-8">
        <a href={homePath} aria-label="DDNZ Global · Trang chủ"><DdnzBrand /></a>
        <nav className="hidden flex-wrap gap-x-5 xl:flex" aria-label="Điều hướng chính">
          {siteLinks.map(([label, href]) => <a className={linkClass} href={href} key={href} aria-current={href === path ? 'page' : undefined}>{label}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <details className="vi-site-menu">
            <summary>Tiếng Việt <ChevronDown size={15} aria-hidden="true" /></summary>
            <nav aria-label="Ngôn ngữ của trang" className="vi-site-panel"><LanguageLinks path={path} /></nav>
          </details>
          <details className="vi-site-menu xl:hidden">
            <summary>Mục lục <ChevronDown size={15} aria-hidden="true" /></summary>
            <nav className="vi-site-panel" aria-label="Điều hướng trên điện thoại">
              {siteLinks.map(([label, href]) => <a className={linkClass} href={href} key={href} aria-current={href === path ? 'page' : undefined}>{label}</a>)}
              <a className={linkClass} href={quotePath}>Yêu cầu báo giá</a>
            </nav>
          </details>
          <a className={actionClass + ' hidden xl:inline-flex'} href={quotePath}>Yêu cầu báo giá</a>
        </div>
      </div>
    </SiteHeaderFrame>
  </>;
}

export function VietnameseSiteFooter({ path }: { path: string }) {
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
          <SiteFooterContacts phone="+86 20 3654 6132" socialLabel="Mạng xã hội chính thức của DDNZ" />
        </section>
      </div>
      <div className="ddnz-footer__navigation">
        {([
          ['Mua hàng và đặt sản xuất', [['Sản phẩm và OEM', productsPath], ['Về DDNZ', aboutPath], ['Quy trình làm việc', workflowPath], ['Bài viết và hướng dẫn', insightsPath]]],
          ['Dịch vụ tại Trung Quốc', [['Tìm nguồn hàng', sourcingPath], ['Tìm nhà máy', supplierPath], ['Kiểm hàng', inspectionPath], ['Gom hàng và xuất khẩu', consolidationPath]]],
          ['Vận chuyển', [['Trung Quốc – Việt Nam', freightPath], ['So sánh điểm nhận hàng', freightPath + '#arrival']]],
        ] as const).map(([title, links]) => <details className="ddnz-footer__group" key={title}>
          <summary>{title}<ChevronDown size={17} aria-hidden="true" /></summary>
          <nav aria-label={title}><ul>{links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
        </details>)}
      </div>
      <div className="ddnz-footer__bottom"><p>DDNZ · Sản xuất và xuất khẩu tại Trung Quốc. Heaven Born · Vận chuyển quốc tế.</p></div>
    </div>
    <nav className="vi-site-footer-languages flex flex-wrap justify-center gap-x-5 px-4 py-2 text-sm" aria-label="Ngôn ngữ của trang">
      <LanguageLinks path={path} />
    </nav>
  </SiteFooterFrame>;
}

function ArticleIndex() {
  const [language, setLanguage] = useState('all');
  const [query, setQuery] = useState('');
  const indexedLanguages = [...new Set(publishedArticles.map(article => normalizeArticleLocale(article.language)))];
  const term = query.trim().toLocaleLowerCase('vi');
  const articles = publishedArticles.filter(article =>
    (language === 'all' || normalizeArticleLocale(article.language) === language)
    && (article.title + ' ' + article.summary).toLocaleLowerCase('vi').includes(term)
  );
  return <section aria-labelledby="vi-article-index" className="vi-site-section">
    <h2 id="vi-article-index">Bài viết theo ngôn ngữ gốc</h2>
    <div className="mb-6 flex flex-wrap gap-5">
      <label>Tìm bài viết<input className="vi-site-input" type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
      <label>Ngôn ngữ<select className="vi-site-input" value={language} onChange={event => setLanguage(event.target.value)}>
        <option value="all">Tất cả ngôn ngữ</option>
        {indexedLanguages.map(locale => <option key={locale} value={locale}>{languageLabels[locale]}</option>)}
      </select></label>
    </div>
    <p aria-live="polite">{articles.length === 0 ? 'Không tìm thấy bài viết.' : `${articles.length.toLocaleString('vi-VN')} bài viết`}</p>
    <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
      {articles.map(article => {
        const locale = normalizeArticleLocale(article.language);
        return <li key={article.id}><a className={linkClass} href={articleRoutePath(article)} lang={locale} hrefLang={locale} dir="auto">{article.title}</a></li>;
      })}
    </ul>
  </section>;
}

export function vietnameseSiteQuoteHref(source: string, leadGoal: string, productScope?: string) {
  const query = new URLSearchParams({ source, leadGoal });
  if (productScope) query.set('productScope', productScope);
  return quotePath + '?' + query;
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
            {category.links.map(([label, href]) => <a className={linkClass} key={href} href={href} hrefLang="en">{label} (tiếng Anh)</a>)}
          </div>
          <a className={actionClass} href={vietnameseSiteQuoteHref('products_index', 'Product Sourcing', category.title)}>Hỏi giá nhóm hàng này <ArrowRight size={18} aria-hidden="true" /></a>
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
  useEffect(() => {
    document.documentElement.lang = 'vi';
    document.documentElement.dir = 'ltr';
    document.title = `${page.title} | DDNZ Global`;
    for (const [name, value] of Object.entries({ robots: 'noindex, nofollow', description: page.description })) {
      const element = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`) ?? document.createElement('meta');
      element.name = name;
      element.content = value;
      if (!element.isConnected) document.head.append(element);
    }
    document.querySelectorAll('link[rel="canonical"], link[hreflang]').forEach(element => element.remove());
  }, [page]);

  const crumbs = path === homePath ? [] : [
    { name: 'Trang chủ', path: homePath },
    ...(page.parent ? [{ name: sitePages[page.parent].crumb, path: page.parent }] : []),
    { name: page.crumb, path },
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': page.kind, url: ARTICLE_SITE_URL + path, name: page.title, description: page.description, inLanguage: 'vi' },
      ...(crumbs.length ? [{
        '@type': 'BreadcrumbList', itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem', position: index + 1, name: crumb.name, item: ARTICLE_SITE_URL + crumb.path,
        })),
      }] : []),
    ],
  };
  const quoteHref = page.quote && vietnameseSiteQuoteHref(page.quote.source, page.quote.leadGoal);

  return <>
    <script type="application/ld+json">{JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
    <VietnameseSiteHeader path={path} />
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
              {quoteHref && <a className={actionClass} href={quoteHref}>{page.quote?.label || 'Yêu cầu báo giá'} <ArrowRight size={18} aria-hidden="true" /></a>}
            </div>
            {page.photo && <ContentPhoto photo={page.photo} eager />}
          </div>
        </div>
      </header>
      <div className="vi-site-wrap">
        {path === productsPath && <ProductCategories />}
        {page.sections.map(section => <PageSection section={section} key={section.title} />)}
        {path === insightsPath && <ArticleIndex />}
      </div>
    </main>
    <VietnameseSiteFooter path={path} />
  </>;
}
