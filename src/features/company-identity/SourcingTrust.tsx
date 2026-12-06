import { useLanguage } from '../../contexts/LanguageContext';
import { navigationPath } from '../../lib/productLanguageRouting';
import { thaiInternalLink } from '../thai-preview/routes.mjs';
import { aboutCopy } from './aboutCopy';
const thaiTrust = {
 trust:'เลือกทีมจัดซื้อจากจีนอย่างไร', trustIntro:'ถามให้ชัดว่าใครจะคัดโรงงาน ตรวจสินค้า และส่งต่องานขนส่งสำหรับออเดอร์ของคุณ',
 checks:[
  ['เทียบใบเสนอราคาที่ใช้เงื่อนไขเดียวกัน','ดูชื่อผู้ขาย ความตรงตามสเปก รายการที่รวม และเงื่อนไขการซื้อพร้อมกัน'],
  ['ตรวจตามรุ่นและออเดอร์จริง','ตกลงตัวอย่างหรือสเปก ขอบเขตการตรวจ และเก็บผล ภาพถ่าย กับข้อที่ต้องแก้ก่อนอนุมัติ'],
  ['ส่งต่องานขนส่งโดยมีข้อมูลครบ','เทียบจำนวนกล่อง เอกสารการแพ็ก และขอบเขตขนส่ง DDNZ ประสานการจัดซื้อ ส่วน HB ดูแลขนส่งระหว่างประเทศ'],
 ],
 process:'ดูขั้นตอนการทำงาน', nav:'รู้จัก DDNZ',
};
export default function SourcingTrust({onAbout = false, locale}: {onAbout?: boolean; locale?: 'th'}) {
 const {language}=useLanguage(); const c=locale==='th'?thaiTrust:aboutCopy[language];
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
