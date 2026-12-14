import { useState } from 'react';
import type { EastAsiaListing, VietnameseListing } from './listingData';

export function EastAsiaArticleList({ config, interactive }: { config: EastAsiaListing; interactive: boolean }) {
  const { articles, labels, languageLabels, topics: topicLabels } = config;
  const [query,setQuery] = useState('');
  const [language,setLanguage] = useState('');
  const [topic,setTopic] = useState('');
  const [limit,setLimit] = useState(8);
  const languages = [...new Set(articles.map(post => post.language))];
  const topics = [...new Set(articles.map(post=>post.category))];
  const matches = articles.filter(post => (!language || post.language === language) && (!topic || post.category === topic) &&
    (!query.trim() || (post.title+' '+(post.summary || '')).toLowerCase().includes(query.trim().toLowerCase())));
  return <section data-insights-list className="gulf-section east-site-articles">
    <p>{labels.note}</p>
    <fieldset disabled={!interactive} className="east-site-filters">
      <label>{labels.search}<input type="search" value={query} onChange={event=>{setQuery(event.target.value);setLimit(8);}}/></label>
      <label>{labels.sourceLanguage}<select value={language} onChange={event=>{setLanguage(event.target.value);setLimit(8);}}>
        <option value="">{labels.all}</option>{languages.map(item=><option key={item} value={item}>{languageLabels[item] || item}</option>)}
      </select></label>
      <label>{labels.topic}<select value={topic} onChange={event=>{setTopic(event.target.value);setLimit(8);}}>
        <option value="">{labels.allTopics}</option>
        {topics.map(item=><option key={item} value={item}>{topicLabels[item] || item}</option>)}
      </select></label>
    </fieldset>
    {matches.length ? <ul className="east-site-article-list">{matches.slice(0,limit).map(post => {
      const lang = post.language;
      return <li key={post.id}><a href={post.href}
        hrefLang={lang} lang={lang} data-native-navigation>{post.title}</a>
        <small>{languageLabels[lang] || lang} · {labels.open}</small></li>;
    })}</ul> : <p role="status">{labels.empty}</p>}
    {matches.length>limit && <button className="gulf-secondary" disabled={!interactive} onClick={()=>setLimit(limit+8)} type="button">{labels.more}</button>}
  </section>;
}

export function VietnameseArticleList({ config, interactive }: { config: VietnameseListing; interactive: boolean }) {
  const { articles: publishedArticles, languageLabels } = config;
  const linkClass = 'inline-flex min-h-11 items-center gap-2 font-semibold text-purple-900 underline underline-offset-4';
  const [language, setLanguage] = useState('all');
  const [query, setQuery] = useState('');
  const indexedLanguages = [...new Set(publishedArticles.map(article => article.language))];
  const term = query.trim().toLocaleLowerCase('vi');
  const articles = publishedArticles.filter(article =>
    (language === 'all' || article.language === language)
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
        const locale = article.language;
        return <li key={article.id}><a className={linkClass} href={article.href} lang={locale} hrefLang={locale} dir="auto">{article.title}</a></li>;
      })}
    </ul>
  </section>;
}
