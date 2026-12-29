import LclService from '../freight/LclService';
import { DoorJump, DoorDelivery } from '../freight/DoorQuote';
import { ThailandShippingPrices } from '../freight/candidate-markets/ThailandShippingPrices';
import { ThailandCases, TurkeyComparison, turkeyPlanning } from '../freight/candidate-markets/FreightCaseLinks';
import { SydneyRates, NewZealandRoutes } from './OceaniaRoutes';
import { AucklandFurniture, AustraliaQuotes, MelbourneArrival, AustraliaEnquiry } from '../freight/candidate-markets/OceaniaFreight';
import MarketCalculatorLinks from '../landed-cost/MarketCalculatorLinks';
import HomepageMain from '../../pages/HomepageMain';
import HomepageSections from '../../pages/HomepageSections';
import SourcingHomepageNav from '../../components/SourcingHomepageNav';
import { EastAsiaHomepageScope } from './homeLocale';
import { eastAsiaSiteBase } from './routes.mjs';
import { ArrowRight, ChevronDown, Globe2, Menu } from 'lucide-react';
import { CountryGatewayMap } from '../../components/FreightRouteMap';
import { countryGatewayLabels } from '../freight/countryGatewayData';
import DdnzBrand from '../../components/DdnzBrand';
import { FreightExecutorRibbon, SiteHeaderFrame } from '../../components/SiteHeaderFrame';
import { SiteFooterFrame } from '../../components/Footer';
import { eastAsiaSiteTrail } from './schema';
import { listingArticles } from '../insights/listingData';
import ListingSlot from '../insights/ListingSlot';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { eastAsiaLanguageNames } from '../freight/east-asia-native/copy';
import articles from '../../data/notionBlogData.json';
import { eastAsiaSiteAlternates, eastAsiaSitePath } from './routes.mjs';
import { sitePages, type SiteLocale } from './content';
import NativeInquiry from './NativeInquiry';
import FilmTools from './FilmTools';
import AboutProfiles, { AboutProfileHero } from '../company-identity/AboutProfiles';
import { ddpQuote, NativeDdpBuyerGuide } from '../freight/DdpBuyerGuide';
import { siteLabels } from './labels';

import {toolPath,nav as costNav} from '../landed-cost/links.mjs';
const primary = ['/','/products/','/sourcing-services/','/services/sea-freight/','/insights/'];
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

const publishedArticleListings = listingArticles(articles);

export default function EastAsiaSiteContent({base,locale}: {base:string;locale:SiteLocale}) {
  if (base==='/') return <EastAsiaHomepage locale={locale}/>;
  const card = sitePages[base];
  const isInsights = base === '/insights/';
  const isAbout = base === '/about/';
  const isDdp = base === '/services/ddp-shipping-from-china/';
  const text = card[locale];
  const c = siteLabels[locale];
  const quotePath = eastAsiaSitePath(locale,'/get-a-quote/');
  const params = new URLSearchParams();
  if (card.goal) params.set('leadGoal',card.goal);
  if (card.goal==='Product Sourcing' && (base.startsWith('/sourcing/') || card.catalogReference)) params.set('productScope',text.label);
  if (base==='/services/lcl-shipping-from-china/') params.set('shipmentType','LCL');
  if (base==='/services/sea-freight/') params.set('shipmentType','FCL');
  if (base==='/services/air-freight/') params.set('freightPreference','Air');
  if (base==='/services/warehouse-services/') params.set('freightPreference','Warehouse');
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
  const ddpInquiry = isDdp ? ddpQuote(locale) : undefined;
  const request = ddpInquiry?.props ?? quoteLinkProps(quotePath+'?'+params);
  return <div className="ddnz-home east-site" lang={locale}>
    <a className="ddnz-skip-link" href="#main-content">{c.skip}</a>
    <SiteHeaderFrame language={locale}>
      <div className="east-site-header">
        <a href={eastAsiaSitePath(locale,'/')} aria-label={'DDNZ Global · '+c.home}><DdnzBrand/></a>
        <nav className="east-site-main-nav" aria-label={c.navigation}>{linkNav(primary)}<a href={toolPath(locale)} data-native-navigation>{costNav[locale]}</a></nav>
        <div className="east-site-header-actions">
          <details name="east-site-navigation"><summary><Globe2 size={16} aria-hidden="true"/>{eastAsiaLanguageNames[locale]}</summary>
            <nav aria-label={c.language}><SiteLanguageOptions base={base} locale={locale}/></nav></details>
          <details name="east-site-navigation" className="east-site-mobile-menu"><summary aria-label={c.navigation}><Menu size={21} aria-hidden="true"/></summary>
            <nav aria-label={c.navigation}>{linkNav([...primary,'/about/','/how-we-work/','/get-a-quote/'])}<a href={toolPath(locale)} data-native-navigation>{costNav[locale]}</a></nav></details>
        </div>
      </div>
      {(base.startsWith('/services/') || geo || card.freight) && <FreightExecutorRibbon label={c.ribbon}/>}
    </SiteHeaderFrame>
    {base === '/services/lcl-shipping-from-china/' ? <LclService locale={locale} /> :
    <main id="main-content" className={isAbout ? 'about-page about-product-led about-detailed' : 'gulf-page country-editorial east-site-body'}>
      <div className={isAbout ? undefined : 'gulf-wrap'}>
        {trail.length>0 && <nav className={isAbout ? 'gulf-breadcrumb about-inner about-native-trail' : 'gulf-breadcrumb'} aria-label={c.breadcrumbs} data-east-site-breadcrumb>
          {trail.slice(0,-1).map(({name,path}) => <span key={path}><a href={path}>{name}</a><span aria-hidden="true"> / </span></span>)}
          <span aria-current="page">{text.label}</span>
        </nav>}
        {isAbout ? <AboutProfileHero locale={locale}/> : <header className={base === '/get-a-quote/' ? 'east-site-quote-heading' : isInsights
          ? 'mb-4 border-s-2 border-[#a34b28] ps-3 sm:mb-5 sm:ps-4' : 'gulf-hero east-site-hero'}>
          <div className="gulf-hero-copy">
            <h1>{locale === 'ja' && (geo?.country==='australia' || geo?.country==='new-zealand')
              ? text.heading.replace('｜', ' ') : text.heading}</h1><p className="gulf-lede">{text.intro}</p>
            {base!=='/get-a-quote/' && !isInsights && <div className="gulf-actions">
              {(geo?.country==='australia' || geo?.country==='new-zealand') && <DoorJump locale={locale}/>}
              {geo?.country==='thailand' && <a className="gulf-secondary" href="#thailand-shipping-prices">{locale==='ja'?'海上・陸送の料金を比較':'해상·육상 요금 비교'} ↓</a>}
              {geo?.country==='turkey' && <a className="gulf-secondary" href="#turkey-comparison">{turkeyPlanning('turkey',locale)?.nav} ↓</a>}
              <a className="gulf-cta" {...request}>{ddpInquiry?.label ?? c.quote}<ArrowRight size={18} aria-hidden="true"/></a></div>}
          </div>
          {geo && countryMap ? <CountryGatewayMap country={geo.country} locale="en" destination={geo.label[locale]}
            labels={{ title: locale==='ja'?'主な引渡し地点':'주요 인계 지점',
              note: locale==='ja'?'地図は位置の目安です。実際の港・ターミナル・倉庫は貨物ごとに確認します。':'지도는 위치 참고용입니다. 실제 항만·터미널·창고는 운송 건별로 확인합니다.',
              ports: countryMap.ports.map((port,i)=>({...port,name:geo.ports[locale][i]})) }} />
            : base!=='/get-a-quote/' && !isInsights && <figure className="east-site-hero-figure"><img src={card.image} alt={card.alt[locale]} fetchPriority="high" decoding="async"/>
            {card.credit && <figcaption><a href={card.credit.href}>{card.credit.label}</a> · <a href={card.credit.licenseHref}>{card.credit.license}</a></figcaption>}
          </figure>}
        </header>}
        <MarketCalculatorLinks country={base.match(/^\/shipping-from-china-to-([a-z-]+)\/$/)?.[1] ?? ''} locale={locale} />
        {geo?.country==='thailand' && <><ThailandShippingPrices locale={locale}/><ThailandCases locale={locale}/></>}
        {geo?.country==='turkey' && <TurkeyComparison copy={turkeyPlanning('turkey',locale)!} prefix={'/'+locale}/>}
        {geo?.country==='australia' && <div data-country-cargo-planning="australia">
          <AustraliaQuotes locale={locale}/>
          <SydneyRates locale={locale}/>
          <div className="gulf-actions"><AustraliaEnquiry locale={locale} topic="customs"/></div>
          <MelbourneArrival locale={locale}/>
        </div>}
        {geo?.country==='new-zealand' && <><DoorDelivery locale={locale} country="new-zealand"/><NewZealandRoutes locale={locale}/><AucklandFurniture locale={locale}/></>}
        {base==='/get-a-quote/' && <NativeInquiry locale={locale}/>}
        {base.startsWith('/screen-protectors/') && <FilmTools base={base} locale={locale}/>}
        {card.catalogReference && <p className="east-site-catalogue-link"><a href={base} hrefLang="en" data-native-navigation>
          {c.originalCatalogue} ↗</a></p>}
        {isDdp && <NativeDdpBuyerGuide locale={locale} />}
        {!isAbout && text.detail.length>0 && <section className="gulf-section east-site-details" aria-label={text.label}>
          {text.detail.map(([title,body]) => <article key={title}><h2>{title}</h2><p>{body}</p></article>)}
        </section>}
        {['/products/','/services/sea-freight/'].includes(base) && <details className="east-site-directory">
          <summary>{locale==='ja' ? (base==='/products/' ? 'すべての取扱品目' : 'すべての国・地域と航路') : (base==='/products/' ? '전체 취급 품목' : '모든 국가·지역 및 노선')}</summary>
          <nav>{linkNav(Object.keys(sitePages).filter(path=>base==='/products/'
            ? /^(?:\/sourcing\/|\/screen-protectors\/|\/phone-cases\/|\/phone-straps-charms\/|\/refrigeration-equipment\/)/.test(path)
            : /^(?:\/shipping-from-china-to-|\/air-freight-from-china-to-)/.test(path)))}</nav>
        </details>}
        {isAbout && <AboutProfiles locale={locale}/>}
        {isInsights && <ListingSlot config={{ locale, articles: publishedArticleListings }} />}
        <section className={isAbout ? "gulf-wrap gulf-section" : "gulf-section"} aria-labelledby="east-site-related">
          <h2 id="east-site-related">{c.related}</h2>
          <div className="east-site-cards">
            {card.related.map(path => {
              const item = sitePages[path];
              const link = localLink(locale,path);
              return <a key={path} href={path === "/services/ddp-shipping-from-china/" ? link.href + "#delivery-scope" : link.href} hrefLang={link.lang} data-native-navigation className="east-site-card">
                {item && <img src={item.image} alt={item.alt[locale]} loading="lazy" decoding="async"/>}
                <span>{link.text}<ArrowRight size={19} aria-hidden="true"/></span>
              </a>;
            })}
          </div>
        </section>
      </div>
    </main>}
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
