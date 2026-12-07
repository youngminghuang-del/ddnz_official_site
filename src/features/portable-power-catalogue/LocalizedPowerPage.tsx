import PurchaseHero from '../product-purchase/PurchaseHero.jsx';
import { journeyCopy } from '../product-purchase/journey-copy.mjs';
import PowerHeroGallery from './PowerHeroGallery.jsx';
import PowerWholesaleQuote from './PowerWholesaleQuote';
import { powerRating } from './purchase-data.mjs';
import {useState,type ReactNode} from 'react';
import vi from './vi.json';
import SourcingHomepageNav from '../../components/SourcingHomepageNav';
import Footer from '../../components/Footer';
import SEO from '../../components/SEO';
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
const heroModel = catalogue.find(model => model.code === 'PP-H01')!;
const fields=['Rated AC output','Stored energy','Battery chemistry','AC waveform','AC voltage & frequency','USB outputs','Mains / USB-C charging','Solar / DC input','Unit dimensions','Net weight','AC input','Listed weight'];
const values=['Pure sine wave','USB-C PD 100 W; USB-A QC 3.0 and 2 × 5 V/2.4 A','USB-C PD input up to 100 W; confirm mains adapter','11–28 V; up to 50 W','Approx. 5 kg','Modified sine wave','Confirm voltage and frequency for the destination','AC up to 50 W; combined AC + DC up to 90 W','11–28 V; up to 40 W','230 V / 50 Hz (European configuration)','AC input up to 500 W','12–55 V; up to 400 W','1200 W (2400 W peak)','Specify voltage, frequency and outlets for the market','USB-C: 100 W + 30 W + 30 W; USB-A: 22.5 W and 2 × 5 V/2.4 A','800 W AC input; 100 W bidirectional USB-C PD','11–50 V; XT60; MPPT up to 300 W','Confirm for sample configuration','USB-A and USB-C; confirm port ratings','Mains charging; confirm input rating','Solar input; confirm voltage and power limits','Confirm voltage, frequency and outlet configuration','Approx. 85 kg'];
const images=['Front ports','Body and vented side','Outdoor application','Handle and side ports','Body and port details','Desktop application','Body and front ports','Multiple views and ventilation','LCD display illustration','Front outputs and handle','Side charging inputs','Carry-handle body and front','Side socket and twin fans','Front output layout illustration','Side charging and ventilation illustration','Rear lighting panel illustration','Desktop application illustration','Wheeled body illustration','Front output panel illustration','Side inputs and ventilation illustration','Camping application illustration'];
export default function LocalizedPowerPage({language,breadcrumbs}:{language:keyof typeof copies | 'th' | 'vi';breadcrumbs?:ReactNode}){
 const thai=language==='th';
 const c=language==='vi'?vi:thai?thaiCopy:copies[language],ui=language==='vi'?vietnameseCommon:common[language],[category,setCategory]=useState('all');
 const [selectedModel,setSelectedModel]=useState('');
 const t=journeyCopy(language,'power');
 const translated=catalogue.map((p,i)=>({...p,rating:powerRating(p),enTitle:c.names[i],enLabel:c.labels[i],enNote:c.notes[i],enSpecs:p.enSpecs.map(([k,v])=>[c.fields[fields.indexOf(k)],values.includes(v)?c.values[values.indexOf(v)]:v]),gallery:p.gallery.map(g=>({...g,enTitle:c.images[images.indexOf(g.enTitle)]}))}));
 const guide=language==='vi'?vietnameseHomeLink('/portable-power/selection-guide/'):thai?thaiInternalLink('/portable-power/selection-guide/'):{href:`/${language}/portable-power/selection-guide/`};
 return <>{language!=='th' && language!=='vi' && <><SEO title={c.title} description={c.summary} canonicalPath={`/${language}/sourcing/portable-power-stations-from-china/`} contentLanguage={language} image="/images/portable-power-catalogue/h1-main.webp" alternateUrls={powerAlternates}/><SourcingHomepageNav supportedLanguages={powerLanguages} quotePath="#bulk-quote"/></>}<main id="main-content" className="mobility-page power-catalogue-page" lang={language} dir={language==='ar'?'rtl':'ltr'}>{breadcrumbs ?? (thai && <ThaiBreadcrumbs route={thaiRoutes.portablePower} className="thai-wrap py-4 text-sm" />)}
 <div className="purchase-start purchase-start-power power-purchase-overview">
  <PurchaseHero title={c.heading} description={c.summary} image="/images/portable-power-catalogue/h1-main.webp" caption="PP-H01 · 1200 W / 1120 Wh" media={<PowerHeroGallery model={heroModel} locale={language}/>}>
   <div className="purchase-actions"><a className="purchase-action primary" href="#power-models">{t('compareBulk','Compare models for bulk purchase','比较型号并询批量价')} ↓</a><a className="purchase-action" href={`${guide.href}#appliance-plan`}>{t('byLoad','Size by appliance','按设备估算')} →</a></div>
  </PurchaseHero>
  <nav className="purchase-scenarios" aria-label={t('outdoorChoices','Choose a sourcing path','选择采购路径')}>
   <a href={`${guide.href}#fridge-power`}><strong>{t('fridgeOnly','Refrigerator power','给冰箱供电')}</strong><small>{t('fridgeIntro','Use measured running watts and actual compressor run time.','填写运行功率和压缩机实际运转时长。')}</small><span aria-hidden="true">→</span></a>
   <a href="#power-models" onClick={()=>setCategory('capacity')}><strong>{t('homeBackup','Home backup for selected devices','家用设备短时备电')}</strong><small>{t('chooseCapacity','Compare portable models with more stored energy','比较便携式大容量机型')}</small><span aria-hidden="true">↓</span></a>
  </nav>
  <section id="power-models" className="purchase-models" aria-labelledby="power-models-title">
   <h2 id="power-models-title" className="purchase-model-heading">{c.catalogueHeading}</h2><p>{c.intro}</p>
   <div className="mobility-filters" aria-label={c.filter}>{['all','compact','capacity','fast'].map((id,i)=><button key={id} type="button" aria-pressed={category===id} onClick={()=>setCategory(id)}>{c.categories[i]}</button>)}</div>
   <div className="purchase-model-grid">{translated.filter(p=>category==='all'||(category==='capacity'?p.rating.wh>=1000:p.category===category)).map(model=>{
    const {watts,wh}=model.rating, photo=model.gallery[0];
    return <article key={model.id}><div className="power-comparison-image"><img src={photo.thumb} alt={`${model.code} · ${photo.enTitle}`} width="180" height="180" loading="lazy" decoding="async"/>{['PP-H02','PP-W01'].includes(model.code)&&<span>{t('illustration','Illustration','外观示意')}</span>}</div>
    <h3><bdi>{model.code}</bdi> · {model.enLabel}</h3><div className="purchase-model-ratings"><bdi>{watts} W</bdi><bdi>{wh} Wh</bdi></div>
    {model.enSpecs.filter(([key])=>c.fields.slice(3,5).includes(key)).map(([key,value])=><p key={key}>{value}</p>)}
    <div className="purchase-model-actions"><a href={`#${model.code.toLowerCase()}`}>{t('specPhotos','Specs & photos','规格与图片')} ↓</a><a href="#bulk-quote" data-power-model={model.code} onClick={()=>setSelectedModel(model.code)}>{t('quoteModel','Quote model','询价')} <bdi>{model.code}</bdi> →</a></div></article>;
   })}</div>
  </section>
  <div className="purchase-power-quote"><PowerWholesaleQuote locale={language} selectedModel={selectedModel} onSelect={setSelectedModel} modelTitle={translated.find(model=>model.code===selectedModel)?.enTitle}/></div>
 </div>
 <section className="mobility-catalogue power-specifications" aria-labelledby="power-catalogue-heading"><h2 id="power-catalogue-heading">{t('specPhotos','Specs & photos','规格与图片')}</h2><div className="mobility-grid">{translated.map(p=><div key={p.id} className="power-product"><CatalogueCard product={p} zh={false} language={language} ui={thai?[...ui.ui,'ภาพประกอบชิ้นส่วน']:ui.ui} source="portable_power_catalogue" onQuote={()=>setSelectedModel(p.code)}/><p className="power-model-note">{p.enNote}</p></div>)}</div></section>
 <section className="power-guide-strip"><h2>{c.guideHeading}</h2><p>{c.guideBody}</p><a {...guide}>{c.application} →</a><a {...(language==='vi'?vietnameseHomeLink('/sourcing/home-energy-storage-from-china/'):{href:`/${language}/sourcing/home-energy-storage-from-china/`})}>{c.storage} →</a></section>
 <section className="mobility-order"><p className="mobility-eyebrow">{c.orderEyebrow}</p><h2>{c.orderHeading}</h2><div className="mobility-order-grid">{c.order.map(([h,b],i)=><article key={h}><span>0{i+1}</span><h3>{h}</h3><p>{b}</p></article>)}</div><a className="mobility-primary" href="#bulk-quote">{c.send} ↗</a></section></main>{language!=='th' && language!=='vi' && <Footer description={c.heading} quotePath="#bulk-quote"/>}</>;
}
