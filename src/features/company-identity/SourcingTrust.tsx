import { useLanguage } from '../../contexts/LanguageContext';
import { navigationPath } from '../../lib/productLanguageRouting';
import { thaiInternalLink } from '../thai-preview/routes.mjs';
import { thaiAboutCopy } from './thaiCompanyCopy';
import { aboutCopy } from './aboutCopy';
export default function SourcingTrust({onAbout = false, locale}: {onAbout?: boolean; locale?: 'th'}) {
 const {language}=useLanguage(); const c=locale==='th'?thaiAboutCopy:aboutCopy[language];
 const link=(path:string)=>locale==='th'?thaiInternalLink(path):{href:navigationPath(path,language),hrefLang:undefined};
 const companyLink=link(onAbout?'/how-we-work/':'/about/');
 const paths=['/sourcing-services/supplier-search/','/sourcing-services/inspection-quality-control/','/sourcing-services/consolidation-export/'];
 return <section className="about-trust" dir={language==='ar'?'rtl':'ltr'} aria-labelledby="sourcing-trust-title">
  <div className="about-inner"><h2 id="sourcing-trust-title">{c.trust}</h2><p className="about-lead">{c.trustIntro}</p>
   <ol className="about-checks">{c.checks.map(([title,body],i)=><li key={title}><span aria-hidden="true">0{i+1}</span><div><h3><a {...link(paths[i])}>{title}</a></h3><p>{body}</p></div></li>)}</ol>
   <a className="about-text-link" {...companyLink}>{onAbout?c.process:c.nav}{companyLink.hrefLang==='en'?' (ภาษาอังกฤษ)':''} <span aria-hidden="true">→</span></a>
  </div>
 </section>;
}
