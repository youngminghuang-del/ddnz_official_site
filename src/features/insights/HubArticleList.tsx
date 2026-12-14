import { useRef, useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { ArticleLocale } from '../../lib/notionArticleRouting';
import type { SiteArticleLocale, ListingArticle } from './listingData';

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
const topicKey = (post: ListingArticle) => (post.category || '').trim().replace(/\s+/g, ' ').toLowerCase();

export default function HubArticleList({ locale: language, articles: posts, interactive }: {
  locale: SiteArticleLocale;
  articles: ListingArticle[];
  interactive: boolean;
}) {
  const thai = language === 'th';
  const availableLanguages = [...new Set(posts.map(post => post.language as ArticleLocale))]
    .sort((a, b) => articleLanguages[a].localeCompare(articleLanguages[b]));
  const availableTopics = new Map(posts.filter(topicKey).map(post => [topicKey(post), post.category.trim()]));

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
    (selectedLanguage === 'all' || post.language as ArticleLocale === selectedLanguage) &&
    (!selectedCategory || topicKey(post) === selectedCategory) &&
    (post.title + ' ' + (post.summary || '')).toLocaleLowerCase(uiLocale).includes(needle)
  );
  const pageCount = Math.max(1, Math.ceil(filteredPosts.length / 6));
  const items = filteredPosts.slice((page - 1) * 6, page * 6);
  const featured = items.filter(post => post.image).slice(0, 3);
  const remaining = items.filter(post => !featured.includes(post));
  const controls = ({
    th: ['ค้นหาบทความ','ก่อนหน้า','ถัดไป','บทความเพิ่มเติม','ทุกหัวข้อ'],
    zh: ['搜索文章','上一页','下一页','更多文章','全部主题'], en: ['Search articles','Previous','Next','More articles','All topics'],
    es: ['Buscar artículos','Anterior','Siguiente','Más artículos','Todos los temas'], ar: ['ابحث في المقالات','السابق','التالي','مقالات أخرى','جميع المواضيع'],
    fr: ['Rechercher un article','Précédent','Suivant','Autres articles','Tous les thèmes'], ru: ['Поиск статей','Назад','Далее','Другие статьи','Все темы'],
    pt: ['Pesquisar artigos','Anterior','Seguinte','Mais artigos','Todos os temas'], tr: ['Makale ara','Önceki','Sonraki','Diğer makaleler','Tüm konular'],
  })[language] || ['Search articles','Previous','Next','More articles','All topics'];
  const metadata = (post: ListingArticle) => {
    const locale = post.language as ArticleLocale;
    const date = post.date?.slice(0, 10);
    const day = date ? new Date(date) : null;
    const topic = localizedTopic(topicKey(post));
    return <span className="block text-xs font-medium opacity-90">
      {topic && <>{topic} · </>}<bdi lang={locale}>{articleLanguages[locale]}</bdi>
      {day && Number.isFinite(day.getTime()) && <> · <time dateTime={date}>{dateFormat.format(day)}</time></>}
    </span>;
  };
  const feature = (post: ListingArticle, lead = false) => (
    <a key={post.id} href={post.href} data-native-navigation={thai || undefined} hrefLang={thai ? post.language as ArticleLocale : undefined} className={'group flex min-w-0 flex-col overflow-hidden rounded-xl bg-[#302039] text-white hover:bg-[#442953] focus-visible:outline focus-visible:outline-2' + (lead ? ' sm:grid sm:grid-cols-[1fr_1fr]' : '')}>
      <div className={lead ? 'relative h-44 sm:h-auto sm:min-h-56' : 'relative h-24 sm:h-32'}>
        <img src={post.image} srcSet={post.srcset} sizes={lead ? '(min-width: 640px) 50vw, 100vw' : '(min-width: 640px) 30vw, 50vw'} alt="" width={960} height={540} loading={lead ? 'eager' : 'lazy'} decoding="async" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className={lead ? 'self-center p-5 sm:p-6 lg:p-8' : 'p-3 sm:p-4'}>
        {metadata(post)}
        <h2 dir="auto" lang={post.language as ArticleLocale} className={lead ? 'mt-2 text-xl font-bold sm:text-2xl' : 'mt-1 text-sm font-bold sm:text-base'}>{post.title}</h2>
        {lead && post.summary && <p dir="auto" lang={post.language as ArticleLocale} className="mt-3 hidden line-clamp-2 text-sm text-white/90 sm:block">{post.summary}</p>}
        <ArrowRight aria-hidden="true" className="mt-3 h-5 w-5 rtl:rotate-180" />
      </div>
    </a>
  );

  return <>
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
              <a href={post.href} data-native-navigation={thai || undefined} hrefLang={thai ? post.language : undefined} className="flex items-center justify-between gap-4 px-2 py-3 hover:bg-purple-50 focus-visible:outline focus-visible:outline-2">
                <div className="min-w-0">{metadata(post)}<p dir="auto" lang={post.language} className="font-semibold">{post.title}</p></div>
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 rtl:rotate-180" />
              </a>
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
  </>;
}
