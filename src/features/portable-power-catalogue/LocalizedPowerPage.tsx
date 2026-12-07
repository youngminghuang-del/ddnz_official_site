import CatalogueHeroHeading from '../../components/catalogue-hero/CatalogueHeroHeading';
import CatalogueHeroMedia, { heroRanges } from '../../components/catalogue-hero/CatalogueHeroMedia';
import {useState,type ReactNode} from 'react';
import {quoteLinkProps} from '../../lib/quoteLinkPolicy.mjs';
import vi from './vi.json';
import SourcingHomepageNav from '../../components/SourcingHomepageNav';
import Footer from '../../components/Footer';
import SEO from '../../components/SEO';
import {buildQuoteHref} from '../../lib/quoteLinks';
import {CatalogueCard} from '../electric-mobility/CatalogueCard';
import {ThaiBreadcrumbs} from '../thai-preview/pageIdentity';
import {thaiInternalLink, thaiRoutes} from '../thai-preview/routes.mjs';
import thaiCopy from './th.json';
import vietnameseCommon from '../home-storage/vi.json';
import {vietnameseHomeLink} from '../vietnamese-preview/homeLocale';
import catalogue from './catalogue.json';
import copies from './locales.json';
import common from '../home-storage/locales.json';
import type {Language} from '../../i18n/translations';
export const powerLanguages:Language[]=['en','zh','ru','fr','es','ar','pt','tr'];
export const powerAlternates=powerLanguages.map(l=>({hrefLang:l==='zh'?'zh-cn':l,href:`https://www.ddnzglobal.com${l==='en'?'':l==='zh'?'/zh-cn':'/'+l}/sourcing/portable-power-stations-from-china/`}));
const fields=['Rated AC output','Stored energy','Battery chemistry','AC waveform','AC voltage & frequency','USB outputs','Mains / USB-C charging','Solar / DC input','Unit dimensions','Net weight','AC input','Listed weight'];
const values=['Pure sine wave','USB-C PD 100 W; USB-A QC 3.0 and 2 × 5 V/2.4 A','USB-C PD input up to 100 W; confirm mains adapter','11–28 V; up to 50 W','Approx. 5 kg','Modified sine wave','Confirm voltage and frequency for the destination','AC up to 50 W; combined AC + DC up to 90 W','11–28 V; up to 40 W','230 V / 50 Hz (European configuration)','AC input up to 500 W','12–55 V; up to 400 W','1200 W (2400 W peak)','Specify voltage, frequency and outlets for the market','USB-C: 100 W + 30 W + 30 W; USB-A: 22.5 W and 2 × 5 V/2.4 A','800 W AC input; 100 W bidirectional USB-C PD','11–50 V; XT60; MPPT up to 300 W','Confirm for sample configuration','USB-A and USB-C; confirm port ratings','Mains charging; confirm input rating','Solar input; confirm voltage and power limits','Confirm voltage, frequency and outlet configuration','Approx. 85 kg'];
const images=['Front ports','Body and vented side','Outdoor application','Handle and side ports','Body and port details','Desktop application','Body and front ports','Multiple views and ventilation','LCD display illustration','Front outputs and handle','Side charging inputs','Carry-handle body and front','Side socket and twin fans','Front output layout illustration','Side charging and ventilation illustration','Rear lighting panel illustration','Desktop application illustration','Wheeled body illustration','Front output panel illustration','Side inputs and ventilation illustration','Camping application illustration'];
export default function LocalizedPowerPage({language,breadcrumbs}:{language:keyof typeof copies | 'th' | 'vi';breadcrumbs?:ReactNode}){
 const thai=language==='th';
 const c=language==='vi'?vi:thai?thaiCopy:copies[language],ui=language==='vi'?vietnameseCommon:common[language],[category,setCategory]=useState('all');
 const quote=buildQuoteHref({intent:'Product Sourcing',language,industry:'Portable Power Stations',source:'portable_power_hero',subcategory:c.heading});
 const translated=catalogue.map((p,i)=>({...p,enTitle:c.names[i],enLabel:c.labels[i],enNote:c.notes[i],enSpecs:p.enSpecs.map(([k,v])=>[c.fields[fields.indexOf(k)],values.includes(v)?c.values[values.indexOf(v)]:v]),gallery:p.gallery.map(g=>({...g,enTitle:c.images[images.indexOf(g.enTitle)]}))}));
 const guide=language==='vi'?vietnameseHomeLink('/portable-power/selection-guide/'):thai?thaiInternalLink('/portable-power/selection-guide/'):{href:`/${language}/portable-power/selection-guide/`};
 return <>{language!=='th' && language!=='vi' && <><SEO title={c.title} description={c.summary} canonicalPath={`/${language}/sourcing/portable-power-stations-from-china/`} contentLanguage={language} image="/images/portable-power-catalogue/h1-main.webp" alternateUrls={powerAlternates}/><SourcingHomepageNav supportedLanguages={powerLanguages}/></>}<main id="main-content" className="mobility-page power-catalogue-page" lang={language} dir={language==='ar'?'rtl':'ltr'}>{breadcrumbs ?? (thai && <ThaiBreadcrumbs route={thaiRoutes.portablePower} className="thai-wrap py-4 text-sm" />)}
 <section className="mobility-hero catalogue-hero"><div><p className="mobility-eyebrow">DDNZ GLOBAL · {ui.manufacturing}</p><CatalogueHeroHeading text={c.heading} language={language}/><p>{c.summary}</p><div className="power-hero-actions"><a className="mobility-primary" {...(language==='vi'?quoteLinkProps(quote):{href:quote})}>{c.quote} ↗</a><a {...guide}>{c.guide} →</a></div></div><CatalogueHeroMedia onNavigate={()=>setCategory('all')} {...heroRanges.power} alt={heroRanges.power.label} language={language}/></section>
 <section className="mobility-catalogue" aria-labelledby="power-catalogue-heading"><p className="mobility-eyebrow">{c.eyebrow}</p><h2 id="power-catalogue-heading">{c.catalogueHeading}</h2><p>{c.intro}</p><div className="mobility-filters" aria-label={c.filter}>{['all','compact','capacity','fast'].map((id,i)=><button key={id} aria-pressed={category===id} onClick={()=>setCategory(id)}>{c.categories[i]}</button>)}</div><div className="mobility-grid">{translated.filter(p=>category==='all'||p.category===category).map(p=><div key={p.id} className="power-product"><CatalogueCard product={p} zh={false} language={language} ui={thai?[...ui.ui,'ภาพประกอบชิ้นส่วน']:ui.ui} source="portable_power_catalogue"/><p className="power-model-note">{p.enNote}</p></div>)}</div></section>
 <section className="power-guide-strip"><h2>{c.guideHeading}</h2><p>{c.guideBody}</p><a {...guide}>{c.application} →</a><a {...(language==='vi'?vietnameseHomeLink('/sourcing/home-energy-storage-from-china/'):{href:`/${language}/sourcing/home-energy-storage-from-china/`})}>{c.storage} →</a></section>
 <section className="mobility-order"><p className="mobility-eyebrow">{c.orderEyebrow}</p><h2>{c.orderHeading}</h2><div className="mobility-order-grid">{c.order.map(([h,b],i)=><article key={h}><span>0{i+1}</span><h3>{h}</h3><p>{b}</p></article>)}</div><a className="mobility-primary" {...(language==='vi'?quoteLinkProps(quote):{href:quote})}>{c.send} ↗</a></section></main>{language!=='th' && language!=='vi' && <Footer description={c.heading}/>}</>;
}
