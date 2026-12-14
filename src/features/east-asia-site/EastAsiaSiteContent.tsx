import HomepageMain from '../../pages/HomepageMain';
import HomepageSections from '../../pages/HomepageSections';
import SourcingHomepageNav from '../../components/SourcingHomepageNav';
import { EastAsiaHomepageScope } from './homeLocale';
import { eastAsiaSiteBase } from './routes.mjs';
import { useState } from 'react';
import { ArrowRight, ChevronDown, Globe2, Menu } from 'lucide-react';
import { CountryGatewayMap } from '../../components/FreightRouteMap';
import { countryGatewayLabels } from '../freight/countryGatewayData';
import DdnzBrand from '../../components/DdnzBrand';
import { FreightExecutorRibbon, SiteHeaderFrame } from '../../components/SiteHeaderFrame';
import { SiteFooterFrame } from '../../components/Footer';
import { eastAsiaSiteTrail } from './schema';
import { articleRoutePath } from '../../lib/notionArticleRouting';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { eastAsiaLanguageNames } from '../freight/east-asia-native/copy';
import articles from '../../data/notionBlogData.json';
import { eastAsiaSiteAlternates, eastAsiaSitePath } from './routes.mjs';
import { sitePages, type SiteLocale } from './content';
import NativeInquiry from './NativeInquiry';
import FilmTools from './FilmTools';
import { HomeRegistrationDocuments } from '../company-identity/RegistrationDocuments';
import { siteLabels } from './labels';

const primary = ['/','/products/','/sourcing-services/','/services/sea-freight/','/insights/'];
const articleTopics = {
  Sourcing:['中国仕入れ','중국 소싱'],
  'Project Logistics':['国際物流','국제물류'],
  Market:['市場情報','시장 동향'],
  'Supply Chain Strategy':['サプライチェーン','공급망 전략'],
  Railway:['鉄道輸送','철도운송'],
  Compliance:['通関・規制','통관·규정'],
} as const;
const serviceGroups = [
  ['/about/','/how-we-work/','/products/','/insights/'],
  ['/sourcing-services/supplier-search/','/sourcing-services/inspection-quality-control/','/sourcing-services/consolidation-export/'],
  ['/services/sea-freight/','/services/lcl-shipping-from-china/','/services/air-freight/','/services/warehouse-services/',
    '/services/ddp-shipping-from-china/','/services/amazon-fba/','/services/dangerous-goods-shipping-from-china/'],
];

function localLink(locale: SiteLocale, base: string) {
  if (sitePages[base]) return { href: eastAsiaSitePath(locale, base), text: sitePages[base][locale].label, lang: locale };
  throw new Error('Missing localized link target: '+base);
}

function SiteLanguageOptions({base, locale}: {base: string; locale: SiteLocale}) {
  return (eastAsiaSiteAlternates(base) || []).map(({hrefLang,href}) => (
    <a key={hrefLang} href={new URL(href).pathname} hrefLang={hrefLang} lang={hrefLang}
      aria-current={hrefLang === locale ? 'page' : undefined} data-native-navigation>{eastAsiaLanguageNames[hrefLang] || hrefLang}</a>
  ));
}

function PublishedArticles({locale}: {locale:SiteLocale}) {
  const labels = siteLabels[locale];
  const interactive = typeof window !== 'undefined';
  const [query,setQuery] = useState('');
  const [language,setLanguage] = useState('');
  const [topic,setTopic] = useState('');
  const [limit,setLimit] = useState(8);
  const available = articles.filter(post => post.status.trim().toLowerCase() === 'published');
  const languages = [...new Set(available.map(post => post.language.toLowerCase()))];
  const topics = [...new Set(available.map(post=>post.category))];
  const matches = available.filter(post => (!language || post.language.toLowerCase() === language) && (!topic || post.category === topic) &&
    (!query.trim() || (post.title+' '+(post.summary || '')).toLowerCase().includes(query.trim().toLowerCase())));
  return <section data-insights-list className="gulf-section east-site-articles">
    <p>{labels.articleNote}</p>
    <fieldset disabled={!interactive} className="east-site-filters">
      <label>{labels.articleSearch}<input type="search" value={query} onChange={event=>{setQuery(event.target.value);setLimit(8);}}/></label>
      <label>{labels.sourceLanguage}<select value={language} onChange={event=>{setLanguage(event.target.value);setLimit(8);}}>
        <option value="">{labels.all}</option>{languages.map(item=><option key={item} value={item}>{eastAsiaLanguageNames[item] || new Intl.DisplayNames([locale],{type:'language'}).of(item) || item}</option>)}
      </select></label>
      <label>{locale==='ja'?'テーマ':'주제'}<select value={topic} onChange={event=>{setTopic(event.target.value);setLimit(8);}}>
        <option value="">{locale==='ja'?'すべてのテーマ':'모든 주제'}</option>
        {topics.map(item=><option key={item} value={item}>{articleTopics[item as keyof typeof articleTopics]?.[locale==='ja'?0:1] || item}</option>)}
      </select></label>
    </fieldset>
    {matches.length ? <ul className="east-site-article-list">{matches.slice(0,limit).map(post => {
      const lang = post.language.toLowerCase();
      return <li key={post.id}><a href={articleRoutePath(post)}
        hrefLang={lang} lang={lang} data-native-navigation>{post.title}</a>
        <small>{eastAsiaLanguageNames[lang] || lang} · {labels.articleOpen}</small></li>;
    })}</ul> : <p role="status">{labels.empty}</p>}
    {matches.length>limit && <button className="gulf-secondary" disabled={!interactive} onClick={()=>setLimit(limit+8)} type="button">{labels.loadMore}</button>}
  </section>;
}

export default function EastAsiaSiteContent({base,locale}: {base:string;locale:SiteLocale}) {
  if (base==='/') return <EastAsiaHomepage locale={locale}/>;
  const card = sitePages[base];
  const text = card[locale];
  const c = siteLabels[locale];
  const quotePath = eastAsiaSitePath(locale,'/get-a-quote/');
  const params = new URLSearchParams();
  if (card.goal) params.set('leadGoal',card.goal);
  if (card.goal==='Product Sourcing' && (base.startsWith('/sourcing/') || card.catalogReference)) params.set('productScope',text.label);
  if (base==='/services/lcl-shipping-from-china/' || base==='/services/ddp-shipping-from-china/') params.set('shipmentType','LCL');
  if (base==='/services/sea-freight/') params.set('shipmentType','FCL');
  if (base==='/services/air-freight/') params.set('freightPreference','Air');
  if (base==='/services/warehouse-services/') params.set('freightPreference','Warehouse');
  if (base==='/services/ddp-shipping-from-china/') params.set('deliveryTerms','DDP');
  if (base==='/services/amazon-fba/') params.set('deliveryScope','warehouse');
  if (card.freight) {
    params.set('destinationText',card.freight.destination[locale]);
    params.set('freightPreference',card.freight.service);
    params.set('deliveryScope','warehouse');
  }
  params.set('entryPage',eastAsiaSitePath(locale,base));
  const trail = eastAsiaSiteTrail(base,locale);
  const geo = card.geo;
  const countryMap = geo && countryGatewayLabels(geo.country,'en');
  if (geo && countryMap) {
    if (countryMap.ports.length !== geo.ports[locale].length) throw new Error('Mismatched localized port names for ' + geo.country);
    params.set('destinationText',geo.label[locale]);
  }
  const linkNav = (paths: readonly string[]) => localizedNavigation(paths,base,locale);
  const request = quoteLinkProps(quotePath+'?'+params);
  return <div className="ddnz-home east-site" lang={locale}>
    <a className="ddnz-skip-link" href="#main-content">{c.skip}</a>
    <SiteHeaderFrame language={locale}>
      <div className="east-site-header">
        <a href={eastAsiaSitePath(locale,'/')} aria-label={'DDNZ Global · '+c.home}><DdnzBrand/></a>
        <nav className="east-site-main-nav" aria-label={c.navigation}>{linkNav(primary)}</nav>
        <div className="east-site-header-actions">
          <details name="east-site-navigation"><summary><Globe2 size={16} aria-hidden="true"/>{eastAsiaLanguageNames[locale]}</summary>
            <nav aria-label={c.language}><SiteLanguageOptions base={base} locale={locale}/></nav></details>
          <details name="east-site-navigation" className="east-site-mobile-menu"><summary aria-label={c.navigation}><Menu size={21} aria-hidden="true"/></summary>
            <nav aria-label={c.navigation}>{linkNav([...primary,'/about/','/how-we-work/','/get-a-quote/'])}</nav></details>
        </div>
      </div>
      {(base.startsWith('/services/') || geo || card.freight) && <FreightExecutorRibbon label={c.ribbon}/>}
    </SiteHeaderFrame>
    <main id="main-content" className="gulf-page country-editorial east-site-body">
      <div className="gulf-wrap">
        {trail.length>0 && <nav className="gulf-breadcrumb" aria-label={c.breadcrumbs} data-east-site-breadcrumb>
          {trail.slice(0,-1).map(({name,path}) => <span key={path}><a href={path}>{name}</a><span aria-hidden="true"> / </span></span>)}
          <span aria-current="page">{text.label}</span>
        </nav>}
        <header className={base==='/get-a-quote/'?'east-site-quote-heading':'gulf-hero east-site-hero'}>
          <div className="gulf-hero-copy">
            <h1>{text.heading}</h1><p className="gulf-lede">{text.intro}</p>
            {base!=='/get-a-quote/' && <div className="gulf-actions"><a className="gulf-cta" {...request}>{c.quote}<ArrowRight size={18} aria-hidden="true"/></a></div>}
          </div>
          {geo && countryMap ? <CountryGatewayMap country={geo.country} locale="en" destination={geo.label[locale]}
            labels={{ title: locale==='ja'?'主な引渡し地点':'주요 인계 지점',
              note: locale==='ja'?'地図は位置の目安です。実際の港・ターミナル・倉庫は貨物ごとに確認します。':'지도는 위치 참고용입니다. 실제 항만·터미널·창고는 운송 건별로 확인합니다.',
              ports: countryMap.ports.map((port,i)=>({...port,name:geo.ports[locale][i]})) }} />
            : base!=='/get-a-quote/' && <figure className="east-site-hero-figure"><img src={card.image} alt={card.alt[locale]} fetchPriority="high" decoding="async"/>
            {card.credit && <figcaption><a href={card.credit.href}>{card.credit.label}</a> · <a href={card.credit.licenseHref}>{card.credit.license}</a></figcaption>}
          </figure>}
        </header>
        {base==='/get-a-quote/' && <NativeInquiry locale={locale}/>}
        {base.startsWith('/screen-protectors/') && <FilmTools base={base} locale={locale}/>}
        {card.catalogReference && <p className="east-site-catalogue-link"><a href={base} hrefLang="en" data-native-navigation>
          {c.originalCatalogue} ↗</a></p>}
        {text.detail.length>0 && <section className="gulf-section east-site-details" aria-label={text.label}>
          {text.detail.map(([title,body]) => <article key={title}><h2>{title}</h2><p>{body}</p></article>)}
        </section>}
        {['/products/','/services/sea-freight/'].includes(base) && <details className="east-site-directory">
          <summary>{locale==='ja' ? (base==='/products/' ? 'すべての取扱品目' : 'すべての国・地域と航路') : (base==='/products/' ? '전체 취급 품목' : '모든 국가·지역 및 노선')}</summary>
          <nav>{linkNav(Object.keys(sitePages).filter(path=>base==='/products/'
            ? /^(?:\/sourcing\/|\/screen-protectors\/|\/phone-cases\/|\/phone-straps-charms\/|\/refrigeration-equipment\/)/.test(path)
            : /^(?:\/shipping-from-china-to-|\/air-freight-from-china-to-)/.test(path)))}</nav>
        </details>}
        {base==='/about/' && <HomeRegistrationDocuments locale={locale} folded/>}
        {base==='/insights/' && <PublishedArticles locale={locale}/>}
        <section className="gulf-section" aria-labelledby="east-site-related">
          <h2 id="east-site-related">{c.related}</h2>
          <div className="east-site-cards">
            {card.related.map(path => {
              const item = sitePages[path];
              const link = localLink(locale,path);
              return <a key={path} href={link.href} hrefLang={link.lang} data-native-navigation className="east-site-card">
                {item && <img src={item.image} alt={item.alt[locale]} loading="lazy" decoding="async"/>}
                <span>{link.text}<ArrowRight size={19} aria-hidden="true"/></span>
              </a>;
            })}
          </div>
        </section>
      </div>
    </main>
    <EastAsiaSiteFooter base={base} locale={locale} />
  </div>;
}


function localizedNavigation(paths:readonly string[],base:string,locale:SiteLocale) {
  return paths.map(path => {
    const link = localLink(locale,path);
    return <a key={path} href={link.href} hrefLang={link.lang} data-native-navigation
      aria-current={path===base?'page':undefined}>{link.text}</a>;
  });
}

function EastAsiaSiteFooter({base,locale}:{base:string;locale:SiteLocale}) {
  const c = siteLabels[locale];
  const quotePath = eastAsiaSitePath(locale,'/get-a-quote/');
  return (
    <SiteFooterFrame language={locale}>
      <div className="ddnz-footer__inner">
        <div className="ddnz-footer__top">
          <section className="ddnz-footer__brand"><a href={eastAsiaSitePath(locale,'/')} aria-label={c.home}><DdnzBrand/></a>
            <p>{c.intro}</p><a className="ddnz-footer__cta" href={quotePath}>{c.quote}<ArrowRight size={17} aria-hidden="true"/></a></section>
          <section className="ddnz-footer__contact"><h2>{c.footer}</h2>
            <div className="ddnz-footer__direct"><a href="mailto:partnership@ddnzglobal.com">partnership@ddnzglobal.com</a>
              <a href="tel:+862036546132">+86 20 3654 6132</a></div></section>
        </div>
        <div className="ddnz-footer__navigation">
          {serviceGroups.map((group,i)=><details key={group[0]} className="ddnz-footer__group">
            <summary>{sitePages[primary[i+1]][locale].label}<ChevronDown size={17} aria-hidden="true"/></summary>
            <nav aria-label={sitePages[primary[i+1]][locale].label}>{localizedNavigation(group,base,locale)}</nav>
          </details>)}
        </div>
        <nav className="east-site-footer-languages" aria-label={c.language} data-crawlable-languages="true">
          <SiteLanguageOptions base={base} locale={locale}/></nav>
      </div>
    </SiteFooterFrame>
  );
}

function EastAsiaHomepage({locale}:{locale:SiteLocale}) {
  const labelFor = (path:string) => {
    const base = eastAsiaSiteBase(path.split(/[?#]/)[0]);
    return base ? sitePages[base]?.[locale].label : undefined;
  };
  return <EastAsiaHomepageScope.Provider value={{locale,labelFor}}>
    <div className="ddnz-home min-h-screen overflow-x-hidden bg-[#fffefb] font-sans text-slate-900" lang={locale}>
      <a className="ddnz-skip-link" href="#main-content">{siteLabels[locale].skip}</a>
      <SourcingHomepageNav pageAlternates={eastAsiaSiteAlternates('/')} />
      <HomepageMain><HomepageSections /></HomepageMain>
      <EastAsiaSiteFooter base="/" locale={locale}/>
    </div>
  </EastAsiaHomepageScope.Provider>;
}
