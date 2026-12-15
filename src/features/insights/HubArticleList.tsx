import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { discoveryTopics, type DiscoveryTopic } from './articleTopics';
import { articleLanguages, listingCopy } from './listingCopy';
import type { ListingArticle, SiteArticleLocale } from './listingData';

const pageSize = 12;
type Filters = { query: string; language: string; topic: DiscoveryTopic | ''; page: number };
const defaults: Filters = { query: '', language: '', topic: '', page: 1 };

function readFilters(): Filters {
  if (typeof window === 'undefined') return defaults;
  const params = new URLSearchParams(window.location.search);
  const topic = discoveryTopics.find(key => key === params.get('topic')) ?? '';
  const page = Number(params.get('page'));
  return {
    query: params.get('q') || '',
    language: params.get('lang') || '',
    topic,
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
  };
}

function storeFilters({ query, language, topic, page }: Filters) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries({ q: query.trim(), lang: language, topic, page: page > 1 ? String(page) : '' })) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  window.history.replaceState(window.history.state, '', url);
}

function browseOrder(articles: ListingArticle[], language: string) {
  // Start each topic with an article in the visitor's language where available.
  const overview: ListingArticle[] = [];
  for (const topic of discoveryTopics) {
    const group = articles.filter(item => item.topic === topic);
    const article = group.find(item => item.language === language) ?? group.find(item => item.language === 'en') ?? group[0];
    if (article) overview.push(article);
  }
  return [...overview, ...articles.filter(article => !overview.includes(article))];
}

const fieldClass = 'min-h-11 min-w-0 rounded-md border border-[#c8cdd5] bg-white px-3 text-base text-[#172b45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b2d79]';
const paginationButton = 'inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-md border border-[#d5dbe3] bg-white px-2 text-sm font-semibold text-[#273a53] hover:border-[#5b2d79] hover:text-[#5b2d79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b2d79] disabled:cursor-default disabled:opacity-45';

export default function HubArticleList({ locale, articles, interactive }: {
  locale: SiteArticleLocale;
  articles: ListingArticle[];
  interactive: boolean;
}) {
  const copy = listingCopy(locale);
  const uiLocale = locale === 'zh' ? 'zh-CN' : locale;
  const number = useMemo(() => new Intl.NumberFormat(uiLocale), [uiLocale]);
  const date = useMemo(() => new Intl.DateTimeFormat(uiLocale, { dateStyle: 'medium', timeZone: 'UTC' }), [uiLocale]);
  const languageOptions = useMemo(() => [...new Set(articles.map(post => post.language))], [articles]);
  const topicOptions = useMemo(() => discoveryTopics.filter(topic => articles.some(post => post.topic === topic)), [articles]);
  const ordered = useMemo(() => browseOrder(articles, locale === 'zh' ? 'zh-cn' : locale), [articles, locale]);
  const [filters, setFilters] = useState(readFilters);
  const resultsStart = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const sync = () => setFilters(readFilters());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const language = languageOptions.includes(filters.language) ? filters.language : '';
  const topic = filters.topic && topicOptions.includes(filters.topic) ? filters.topic : '';
  const needle = filters.query.trim().toLocaleLowerCase(uiLocale);
  const filtered = Boolean(language || topic || needle);
  const matches = filtered ? articles.filter(post =>
    (!language || post.language === language) &&
    (!topic || post.topic === topic) &&
    (!needle || (post.title + ' ' + post.summary).toLocaleLowerCase(uiLocale).includes(needle)),
  ) : ordered;
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  const page = Math.min(filters.page, pageCount);
  const start = (page - 1) * pageSize;
  const items = matches.slice(start, start + pageSize);
  const pageNumbers = Array.from({ length: pageCount }, (_, index) => index + 1)
    .filter(n => pageCount <= 7 || n === 1 || n === pageCount || Math.abs(n - page) <= 1);

  function update(next: Filters) {
    setFilters(next);
    storeFilters(next);
  }

  function changePage(next: number) {
    if (page === next) return;
    update({ ...filters, language, topic, page: next });
    resultsStart.current?.focus({ preventScroll: true });
    resultsStart.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function languageName(code: string) {
    return articleLanguages[code as keyof typeof articleLanguages] || code;
  }

  return <section data-insights-list aria-label={copy.results} className="min-w-0 text-[#172b45]">
    <fieldset disabled={!interactive} className="mb-4 min-w-0 border-0 p-0">
      <div className="mb-3 flex flex-wrap items-start gap-1.5 sm:gap-2" role="group" aria-label={copy.all}>
        {(['', ...topicOptions] as const).map(key => <button
          key={key}
          type="button"
          aria-pressed={topic === key}
          onClick={() => update({ ...filters, language, topic: key, page: 1 })}
          className={'min-h-11 rounded-md border px-2.5 text-start text-[13px] font-semibold leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b2d79] motion-reduce:transition-none sm:px-3 sm:text-sm ' +
            (topic === key ? 'border-[#47265e] bg-[#47265e] text-white' : 'border-[#d5dbe3] bg-white text-[#30425a] hover:border-[#5b2d79] hover:text-[#5b2d79]')}
        >{key ? copy.topics[key] : copy.all}</button>)}
      </div>
      <div className="grid min-w-0 grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-2 sm:max-w-xl sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="relative min-w-0">
          <Search size={16} aria-hidden="true" className="pointer-events-none absolute start-3 top-3.5 text-[#596879]" />
          <input aria-label={copy.search} type="search" placeholder={copy.search} value={filters.query}
            onChange={event => update({ query: event.target.value, language, topic, page: 1 })}
            className={fieldClass + ' w-full ps-9'} />
        </div>
        <select aria-label={copy.allLanguages} value={language} className={fieldClass + ' w-full'}
          onChange={event => update({ ...filters, language: event.target.value, topic, page: 1 })}>
          <option value="">{copy.allLanguages}</option>
          {languageOptions.map(code => <option key={code} value={code} lang={code}>{languageName(code)}</option>)}
        </select>
      </div>
    </fieldset>

    <div className="mb-3 flex min-h-8 flex-wrap items-center justify-between gap-2">
      <p ref={resultsStart} tabIndex={-1} aria-live="polite" className="m-0 scroll-mt-28 text-sm font-medium text-[#4a5970]">
        {copy.results} <bdi>{number.format(matches.length ? start + 1 : 0)}–{number.format(start + items.length)} / {number.format(matches.length)}</bdi>
      </p>
      {filtered && <button type="button" onClick={() => update(defaults)}
        className="min-h-11 text-sm font-semibold text-[#5b2d79] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
        {copy.reset}
      </button>}
    </div>

    {items.length > 0 ? <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 min-[650px]:grid-cols-3 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-6">
      {items.map((post, index) => {
        const day = post.date?.slice(0, 10);
        const formattedDate = day && Number.isFinite(Date.parse(day)) ? date.format(new Date(day)) : '';
        return <li key={post.id} className="m-0 min-w-0">
          <a href={post.href} hrefLang={post.language} data-native-navigation data-insights-card
            className="group block h-full min-w-0 overflow-hidden rounded-md border border-[#d8dce3] bg-white text-[#172b45] no-underline transition-colors hover:border-[#70488c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b2d79] motion-reduce:transition-none">
            <div className="aspect-[16/9] overflow-hidden bg-[#e9e9e6]">
              {post.image && <img src={post.image} srcSet={post.srcset}
                sizes="(min-width: 1280px) 290px, (min-width: 1024px) 25vw, (min-width: 650px) 33vw, 50vw"
                alt="" width={960} height={540} loading={index < 2 ? 'eager' : 'lazy'} fetchPriority="low" decoding="async"
                referrerPolicy="no-referrer" className="block h-full w-full object-cover" />}
            </div>
            <div className="px-2.5 pb-2.5 pt-2 sm:px-3.5 sm:pb-3.5 sm:pt-3">
              <p className="m-0 text-xs font-semibold leading-tight text-[#5b2d79]">{copy.topics[post.topic]}</p>
              <h2 dir="auto" lang={post.language}
                className="mb-2 mt-1 line-clamp-3 min-h-[3.85em] text-[14px] font-bold leading-[1.3] [overflow-wrap:anywhere] group-hover:underline group-hover:underline-offset-2 sm:text-base">
                {post.title}
              </h2>
              <p className="m-0 flex flex-wrap items-baseline gap-x-1.5 text-xs leading-tight text-[#4a5970]">
                <bdi lang={post.language}>{languageName(post.language)}</bdi>
                {formattedDate && <time dateTime={day}>{formattedDate}</time>}
              </p>
            </div>
          </a>
        </li>;
      })}
    </ul> : <p className="rounded-md border border-[#d8dce3] bg-white px-4 py-8 text-center text-sm font-medium text-[#4a5970]">
      {copy.empty}
    </p>}

    {pageCount > 1 && <nav aria-label={copy.page} className="mt-6 flex flex-wrap items-center justify-center gap-1.5 border-t border-[#d8dce3] pt-4 sm:gap-2">
      <button type="button" aria-label={copy.previous} disabled={!interactive || page === 1} onClick={() => changePage(page - 1)} className={paginationButton}>
        <ChevronLeft size={18} aria-hidden="true" className="rtl:rotate-180" /><span className="hidden sm:inline">{copy.previous}</span>
      </button>
      <select aria-label={copy.page} value={page} disabled={!interactive}
        onChange={event => changePage(Number(event.target.value))}
        className={fieldClass + ' w-auto sm:hidden'}>
        {Array.from({ length: pageCount }, (_, index) => index + 1).map(n =>
          <option value={n} key={n}>{number.format(n)} / {number.format(pageCount)}</option>)}
      </select>
      <div className="hidden items-center gap-1.5 sm:flex">
        {pageNumbers.map((n, index) => <Fragment key={n}>
          {index > 0 && n - pageNumbers[index - 1] > 1 && <span aria-hidden="true" className="px-1 text-[#4a5970]">…</span>}
          <button type="button" aria-label={copy.page + ' ' + number.format(n)} aria-current={page === n ? 'page' : undefined}
            disabled={!interactive} onClick={() => changePage(n)}
            className={page === n ? 'inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[#47265e] bg-[#47265e] px-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b2d79]' : paginationButton}>
            {number.format(n)}
          </button>
        </Fragment>)}
      </div>
      <button type="button" aria-label={copy.next} disabled={!interactive || page === pageCount} onClick={() => changePage(page + 1)} className={paginationButton}>
        <span className="hidden sm:inline">{copy.next}</span><ChevronRight size={18} aria-hidden="true" className="rtl:rotate-180" />
      </button>
    </nav>}
  </section>;
}
