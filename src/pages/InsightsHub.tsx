import { positioning } from '../features/search-intent/positioning.mjs';
import BuyerDecisionContent from '../features/search-intent/BuyerDecisionContent';
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import notionBlogPosts from "../data/notionBlogData.json";
import SourcingHomepageNav from "../components/SourcingHomepageNav";
import Footer from "../components/Footer";
import { useLanguage } from "../contexts/LanguageContext";
import SEO from "../components/SEO";
import type { BlogPost } from "../types/content";
import { trackEvent } from "../lib/analytics";
import { articleRoutePath, normalizeArticleLocale, type ArticleLocale } from "../lib/notionArticleRouting";
import { DdnzEyebrow } from "../components/DdnzUi";

const articleLanguages: Record<ArticleLocale, string> = {
  th: 'ไทย',
  en: 'English', es: 'Español', ar: 'العربية', fr: 'Français', 'zh-cn': '中文',
  ru: 'Русский', pt: 'Português', tr: 'Türkçe', pl: 'Polski', id: 'Bahasa Indonesia',
};

const topicLabels = {
  th: ['จัดซื้อ', 'ขนส่งสำหรับโครงการ', 'ตลาด', 'การวางแผนซัพพลายเชน', 'ข้อกำหนดการนำเข้าและส่งออก', 'ขนส่ง', 'ขนส่งทางรถไฟ'],
  en: ['Sourcing', 'Project logistics', 'Markets', 'Supply chain strategy', 'Compliance', 'Logistics', 'Rail freight'],
  zh: ['采购', '项目物流', '市场', '供应链策略', '合规', '物流', '铁路运输'],
  es: ['Abastecimiento', 'Logística de proyectos', 'Mercados', 'Estrategia de cadena de suministro', 'Cumplimiento', 'Logística', 'Transporte ferroviario'],
  ar: ['التوريد', 'لوجستيات المشاريع', 'الأسواق', 'استراتيجية سلسلة التوريد', 'الامتثال', 'الخدمات اللوجستية', 'الشحن بالسكك الحديدية'],
  fr: ['Achats', 'Logistique de projets', 'Marchés', 'Stratégie de chaîne logistique', 'Conformité', 'Logistique', 'Fret ferroviaire'],
  ru: ['Закупки', 'Проектная логистика', 'Рынки', 'Стратегия цепочки поставок', 'Соответствие требованиям', 'Логистика', 'Железнодорожные перевозки'],
  pt: ['Compras', 'Logística de projetos', 'Mercados', 'Estratégia da cadeia de suprimentos', 'Conformidade', 'Logística', 'Transporte ferroviário'],
  tr: ['Tedarik', 'Proje lojistiği', 'Pazarlar', 'Tedarik zinciri stratejisi', 'Uyum', 'Lojistik', 'Demiryolu taşımacılığı'],
};
const indexedTopics = ['sourcing', 'project logistics', 'market', 'supply chain strategy', 'compliance', 'logistics', 'railway'];
const topicKey = (post: BlogPost) => (post.category || '').trim().replace(/\s+/g, ' ').toLowerCase();
const posts = notionBlogPosts as BlogPost[];
const availableLanguages = [...new Set(posts.map(post => normalizeArticleLocale(post.language)))]
  .sort((a, b) => articleLanguages[a].localeCompare(articleLanguages[b]));
const availableTopics = new Map(posts.filter(topicKey).map(post => [topicKey(post), post.category.trim()]));

export default function InsightsHub({ thaiHeader }: { thaiHeader?: { breadcrumbs: ReactNode; description: string } } = {}) {
  const { language: siteLanguage, t } = useLanguage();
  const language = thaiHeader ? 'th' : siteLanguage;
  const thai = Boolean(thaiHeader);
  const interactive = typeof window !== 'undefined';
  const Content = thai ? 'main' : 'div';
  const Results = thai ? 'section' : 'main';
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");
  const [page, setPage] = useState(1);
  const resultsStart = useRef<HTMLParagraphElement>(null);
  const changePage = (next: number) => {
    setPage(next);
    resultsStart.current?.focus({ preventScroll: true });
    resultsStart.current?.scrollIntoView({ block: "start" });
  };
  const [query, setQuery] = useState("");

  const seoMetrics: Record<string, { title: string; desc: string; keywords: string }> = {
    en: {
      title: 'Global Supply Chain Insights & Cargo News | DDNZ',
      desc: 'Stay informed with our curated global shipping guides, cross-border trade guidelines, and international supply chain trends.',
      keywords: 'global supply chain, shipping news china, cross-border e-commerce ddp, ocean freight guides, air cargo metrics'
    },
    zh: {
      title: '中国采购、验货与出口洞察 | DDNZ Global',
      desc: 'DDNZ Global 为国际进口商提供中国采购、供应商核验、质量控制、集货出口与国际货运的实用指南。',
      keywords: '中国采购资讯, 供应商核验, 中国验货, 集货出口, 国际供应链, DDNZ Global'
    },
    ru: {
      title: 'Аналитика закупок и экспорта из Китая | DDNZ Global',
      desc: 'Практические материалы DDNZ Global о поставщиках, инспекциях, консолидации, экспорте и международной логистике из Китая.',
      keywords: 'новости логистики из китая, вэд китай рф, таможенная очистка грузов, ставки фрахта, карго шэньчжэнь'
    },
    fr: {
      title: 'Conseils sourcing et export depuis la Chine | DDNZ Global',
      desc: 'Guides pratiques DDNZ Global sur les fournisseurs, l’inspection, la consolidation, l’export et le fret international depuis la Chine.',
      keywords: 'actus transit chine europe, réglementation amazon fba, douane importations france, tarifs expédition maritime'
    },
    es: {
      title: 'Guías de compras y exportación desde China | DDNZ Global',
      desc: 'Guías prácticas de DDNZ Global sobre proveedores, inspección, consolidación, exportación y transporte internacional desde China.',
      keywords: 'logística china, noticias de transporte, flete marítimo china, carga aérea, comercio internacional'
    },
    ar: {
      title: 'أدلة التوريد والتصدير من الصين | DDNZ Global',
      desc: 'أدلة عملية من DDNZ Global حول الموردين والفحص والتجميع والتصدير والشحن الدولي من الصين.',
      keywords: 'الشحن من الصين، الشحن البحري، الشحن الجوي، الخدمات اللوجستية، التجارة الدولية'
    },
    pt: {
      title: 'Guias de sourcing e exportação da China | DDNZ Global',
      desc: 'Guias práticos sobre fornecedores, inspeção, consolidação, exportação e transporte internacional a partir da China.',
      keywords: 'sourcing na China, inspeção de fornecedores, consolidação, exportação da China, logística internacional'
    },
    tr: {
      title: 'Çin’den tedarik ve ihracat rehberleri | DDNZ Global',
      desc: 'Çin’de tedarikçi, denetim, konsolidasyon, ihracat ve uluslararası taşımacılık için uygulamalı rehberler.',
      keywords: 'Çin tedarik, tedarikçi denetimi, konsolidasyon, Çin ihracat, uluslararası lojistik'
    },
  };

  const currentSEO = { ...(seoMetrics[siteLanguage] || seoMetrics.en), title: positioning[siteLanguage].insightsTitle, desc: positioning[siteLanguage].insightsDescription };

  useEffect(() => {
    trackEvent('insights_hub_view', {
      event_category: 'Engagement',
      event_label: 'Insights Hub View',
    });

    window.scrollTo(0, 0);
  }, []);

  const allLanguages = ({
    th: 'ทุกภาษา',
    zh: '全部语言', fr: 'Toutes les langues', ru: 'Все языки', es: 'Todos los idiomas',
    ar: 'جميع اللغات', pt: 'Todos os idiomas', tr: 'Tüm diller', en: 'All languages',
  })[language];
  const clearFilters = ({
    th: 'ล้างตัวกรอง',
    zh: '清除筛选', fr: 'Effacer les filtres', ru: 'Сбросить фильтры', es: 'Borrar filtros',
    ar: 'مسح عوامل التصفية', pt: 'Limpar filtros', tr: 'Filtreleri temizle', en: 'Clear filters',
  })[language];
  const noResults = ({
    th: 'ไม่พบบทความที่ตรงกับตัวกรอง',
    zh: '没有符合当前筛选条件的文章。', fr: 'Aucun article ne correspond aux filtres.',
    ru: 'Нет статей, соответствующих фильтрам.', es: 'Ningún artículo coincide con los filtros.',
    ar: 'لا توجد مقالات تطابق عوامل التصفية.', pt: 'Nenhum artigo corresponde aos filtros.',
    tr: 'Filtrelere uyan makale bulunamadı.', en: 'No articles match these filters.',
  })[language];
  const uiLocale = language === 'zh' ? 'zh-CN' : language;
  const localizedTopic = (key: string) => topicLabels[language][indexedTopics.indexOf(key)] || availableTopics.get(key);
  const categories = [...availableTopics.keys()].sort((a, b) => (
    (localizedTopic(a) || a).localeCompare(localizedTopic(b) || b, uiLocale)
  ));
  const dateFormat = new Intl.DateTimeFormat(uiLocale, { dateStyle: 'medium', timeZone: 'UTC' });
  const needle = query.trim().toLocaleLowerCase(uiLocale);
  const filteredPosts = posts.filter(post =>
    (selectedLanguage === 'all' || normalizeArticleLocale(post.language) === selectedLanguage) &&
    (!selectedCategory || topicKey(post) === selectedCategory) &&
    (post.title + ' ' + (post.summary || '')).toLocaleLowerCase(uiLocale).includes(needle)
  );
  const pageCount = Math.max(1, Math.ceil(filteredPosts.length / 6));
  const items = filteredPosts.slice((page - 1) * 6, page * 6);
  const featured = items.filter(post => post.listingThumbnailUrl || post.thumbnailUrl).slice(0, 3);
  const remaining = items.filter(post => !featured.includes(post));
  const controls = ({
    th: ['ค้นหาบทความ','ก่อนหน้า','ถัดไป','บทความเพิ่มเติม','ทุกหัวข้อ'],
    zh: ['搜索文章','上一页','下一页','更多文章','全部主题'], en: ['Search articles','Previous','Next','More articles','All topics'],
    es: ['Buscar artículos','Anterior','Siguiente','Más artículos','Todos los temas'], ar: ['ابحث في المقالات','السابق','التالي','مقالات أخرى','جميع المواضيع'],
    fr: ['Rechercher un article','Précédent','Suivant','Autres articles','Tous les thèmes'], ru: ['Поиск статей','Назад','Далее','Другие статьи','Все темы'],
    pt: ['Pesquisar artigos','Anterior','Seguinte','Mais artigos','Todos os temas'], tr: ['Makale ara','Önceki','Sonraki','Diğer makaleler','Tüm konular'],
  })[language] || ['Search articles','Previous','Next','More articles','All topics'];
  const metadata = (post: BlogPost) => {
    const locale = normalizeArticleLocale(post.language);
    const date = post.date?.slice(0, 10);
    const day = date ? new Date(date) : null;
    const topic = localizedTopic(topicKey(post));
    return <span className="block text-xs font-medium opacity-90">
      {topic && <>{topic} · </>}<bdi lang={locale}>{articleLanguages[locale]}</bdi>
      {day && Number.isFinite(day.getTime()) && <> · <time dateTime={date}>{dateFormat.format(day)}</time></>}
    </span>;
  };
  const feature = (post: BlogPost, lead = false) => (
    <Link key={post.id} to={articleRoutePath(post)} reloadDocument={thai} hrefLang={thai ? normalizeArticleLocale(post.language) : undefined} className={'group flex min-w-0 flex-col overflow-hidden rounded-xl bg-[#302039] text-white hover:bg-[#442953] focus-visible:outline focus-visible:outline-2' + (lead ? ' sm:grid sm:grid-cols-[1fr_1fr]' : '')}>
      <div className={lead ? 'relative h-44 sm:h-auto sm:min-h-56' : 'relative h-24 sm:h-32'}>
        <img src={post.listingThumbnailUrl || post.thumbnailUrl} srcSet={post.listingThumbnailSrcSet} sizes={lead ? '(min-width: 640px) 50vw, 100vw' : '(min-width: 640px) 30vw, 50vw'} alt="" width={960} height={540} loading={lead ? 'eager' : 'lazy'} decoding="async" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className={lead ? 'self-center p-5 sm:p-6 lg:p-8' : 'p-3 sm:p-4'}>
        {metadata(post)}
        <h2 dir="auto" lang={normalizeArticleLocale(post.language)} className={lead ? 'mt-2 text-xl font-bold sm:text-2xl' : 'mt-1 text-sm font-bold sm:text-base'}>{post.title}</h2>
        {lead && post.summary && <p dir="auto" lang={normalizeArticleLocale(post.language)} className="mt-3 hidden line-clamp-2 text-sm text-white/90 sm:block">{post.summary}</p>}
        <ArrowRight aria-hidden="true" className="mt-3 h-5 w-5 rtl:rotate-180" />
      </div>
    </Link>
  );

  return (
    <div className="ddnz-home flex min-h-screen flex-col justify-between bg-[#fbfaf7] font-sans text-slate-900">
      {!thai && <SEO title={currentSEO.title} description={currentSEO.desc} keywords={currentSEO.keywords} />}
      <Content id={thai ? 'main-content' : undefined}>
        {!thai && <SourcingHomepageNav />}

        {/* Page Header */}
        <section className="ddnz-ribbon-surface relative overflow-hidden border-b border-slate-200 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="relative z-10 mx-auto max-w-7xl">
            {thaiHeader ? thaiHeader.breadcrumbs : <DdnzEyebrow>{t('insights.hubLabel')}</DdnzEyebrow>}
            <h1 className="mt-5 text-[clamp(2rem,4vw,3.5rem)] font-black leading-[1.03] tracking-[-0.05em] text-[var(--ddnz-ink)]">
              {thai ? 'คู่มือจัดซื้อ ตรวจสินค้า และขนส่งจากจีน' : positioning[siteLanguage].insightsHeading}
            </h1>
            <p className="mt-4 max-w-3xl text-base font-medium leading-relaxed text-slate-600 md:text-lg">
              {thaiHeader?.description ?? positioning[siteLanguage].insightsDescription}
            </p>
          </div>
        </section>

        {/* Filters and Blog list */}
        <Results data-insights-list className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <fieldset disabled={!interactive} className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-[2fr_1fr_1fr]">
            <input aria-label={controls[0]} type="search" value={query} placeholder={controls[0]} onChange={event => { setQuery(event.target.value); setPage(1); }} className="col-span-2 min-h-11 min-w-0 rounded-lg border border-slate-300 bg-white px-3 text-base sm:col-span-1" />
            <select aria-label={allLanguages} value={selectedLanguage} onChange={event => { setSelectedLanguage(event.target.value); setPage(1); }} className="min-h-11 min-w-0 rounded-lg border border-slate-300 bg-white px-2 text-base">
              <option value="all">{allLanguages}</option>
              {availableLanguages.map(lang => <option key={lang} value={lang} lang={lang}>{articleLanguages[lang]}</option>)}
            </select>
            <select aria-label={controls[4]} value={selectedCategory} onChange={event => { setSelectedCategory(event.target.value); setPage(1); }} className="min-h-11 min-w-0 rounded-lg border border-slate-300 bg-white px-2 text-base">
              <option value="">{controls[4]}</option>
              {categories.map(cat => <option key={cat} value={cat}>{localizedTopic(cat)}</option>)}
            </select>
          </fieldset>
          <p ref={resultsStart} tabIndex={-1} aria-live="polite" className="mb-3 scroll-mt-32 text-sm text-slate-600">{filteredPosts.length ? (page - 1) * 6 + 1 : 0}–{(page - 1) * 6 + items.length} / {filteredPosts.length}</p>
          {featured.length > 0 && <div className="grid gap-4">
            {feature(featured[0], true)}
            {featured.length > 1 && <div className="grid grid-cols-2 gap-3">{featured.slice(1).map(post => feature(post))}</div>}
          </div>}
          {remaining.length > 0 && <section className="mt-5">
            <h2 className="mb-2 text-lg font-bold">{controls[3]}</h2>
            <ul className="divide-y divide-slate-200 border-y border-slate-200">{remaining.map(post => <li key={post.id}>
              <Link to={articleRoutePath(post)} reloadDocument={thai} hrefLang={thai ? normalizeArticleLocale(post.language) : undefined} className="flex items-center justify-between gap-4 px-2 py-3 hover:bg-purple-50 focus-visible:outline focus-visible:outline-2">
                <div className="min-w-0">{metadata(post)}<p dir="auto" lang={normalizeArticleLocale(post.language)} className="font-semibold">{post.title}</p></div>
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 rtl:rotate-180" />
              </Link>
            </li>)}</ul>
          </section>}
          {items.length === 0 && <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <BookOpen aria-hidden="true" className="mx-auto mb-2 h-8 w-8 text-purple-400" />
            <p className="font-semibold">{noResults}</p>
            {(selectedLanguage !== 'all' || selectedCategory || needle) && <button type="button" onClick={() => {
              setQuery(''); setSelectedLanguage('all'); setSelectedCategory(''); setPage(1);
            }} className="mt-2 min-h-11 font-semibold text-purple-800 underline underline-offset-4">{clearFilters}</button>}
          </div>}
          {pageCount > 1 && <div className="my-5 flex items-center justify-center gap-4">
            <button type="button" disabled={!interactive || page <= 1} onClick={() => changePage(page - 1)} className="min-h-11 rounded-lg border px-3 disabled:opacity-40">{controls[1]}</button>
            <bdi>{page} / {pageCount}</bdi>
            <button type="button" disabled={!interactive || page >= pageCount} onClick={() => changePage(page + 1)} className="min-h-11 rounded-lg border px-3 disabled:opacity-40">{controls[2]}</button>
          </div>}
        <BuyerDecisionContent page="insights" locale={language} />
      </Results>
      </Content>

      {!thai && <Footer />}
    </div>
  );
}
