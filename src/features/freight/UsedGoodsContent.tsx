import { Fragment } from 'react';
import { vietnameseUsedGoods,vietnameseUsedGoodsDestinations } from '../vietnamese-preview/locales/used-goods';
import { vietnameseRoutes } from '../vietnamese-preview/routes.mjs';
import { vietnameseQuoteProps } from '../vietnamese-preview/quoteContext';
import { ThaiBreadcrumbs } from '../thai-preview/pageIdentity';
import { thaiUsedGoodsRoutes } from '../thai-preview/routes.mjs';
import { usedGoodsThai, usedGoodsThaiDestinations } from './usedGoodsThai';
import FreightRelatedLinks from './FreightRelatedLinks';
import RoutePlanningDepth from './RoutePlanningDepth';
import {useId, useState} from 'react';
import {FreightChapters} from './GulfChapters';
import {gulfLanguageNames,gulfLanguagePrefix,gulfLanguageTag,type GulfLocale} from './gulfLocale';
import existingCopy from './usedGoodsCopy.json';
import UsedGoodsPortMap from './UsedGoodsPortMap';
import {buildQuoteHref} from '../../lib/quoteLinks';
import {quoteLinkProps} from '../../lib/quoteLinkPolicy.mjs';
import {FreightPhotoStory} from './FreightPhotoStory';
import {indiaEnglishFreight, usedGoodsBuyerCopy} from './usedGoodsBuyerCopy';

type UsedGoodsLocale = GulfLocale | 'th' | 'vi';
const copy = {...existingCopy,th:usedGoodsThai,vi:vietnameseUsedGoods};

export type UsedGoodsCountry='ghana'|'india'|'bangladesh'|'pakistan';
export type LocalizedUsedGoodsMarket = {
 name: string;
 port: string;
 title: string;
 intro: string;
 compliance: string;
 options: [string, string];
 arrival: string;
 planning: {
  chapters: [string, string, string, string];
  focus: string;
  paragraphs: [string, string, string, string, string];
  faq: [string, string][];
 };
};
export const usedGoodsCountries:UsedGoodsCountry[]=['ghana','india','bangladesh','pakistan'];
const names={ghana:'Ghana',india:'India',bangladesh:'Bangladesh',pakistan:'Pakistan'};
const root='/media/used-goods-20261015/';
const media={
 ghana:{video:'sorting',hero:'loading-1.jpg',heroLabel:'loading',photos:[{file:'loading-5.jpg',label:'loading'},{file:'sorting-clear.jpg',label:'sorting'}],label:'sorting'},
 india:{video:'packing',hero:'packing-clear.jpg',heroLabel:'packingVideo',photos:[{file:'loading-4.jpg',label:'loading'},{file:'packing-clear.jpg',label:'packingVideo'}],label:'packingVideo'},
 bangladesh:{video:'cargo',hero:'warehouse-clear.jpg',heroLabel:'cargoVideo',photos:[{file:'warehouse-clear.jpg',label:'cargoVideo'},{file:'cargo-clear.jpg',label:'cargoVideo'}],label:'cargoVideo'},
 pakistan:{video:'handling',hero:'loading-2.jpg',heroLabel:'loading',photos:[{file:'loading-2.jpg',label:'loading'},{file:'handling-clear.jpg',label:'handling'}],label:'handling'}
} as const;
const localizedPhotos = {
 ghana: [...media.ghana.photos, {file:'handling-clear.jpg',label:'handling'}],
 india: [media.india.photos[0], {file:'sorting-clear.jpg',label:'sorting'}, {file:'cargo-clear.jpg',label:'cargoVideo'}],
 bangladesh: [media.bangladesh.photos[1], {file:'packing-clear.jpg',label:'packingVideo'}, {file:'handling-clear.jpg',label:'handling'}],
 pakistan: [media.pakistan.photos[1], {file:'packing-clear.jpg',label:'packingVideo'}, {file:'loading-4.jpg',label:'loading'}],
} as const;

export type UsedGoodsResource={name:string;href:string;logo?:string};
export const usedGoodsResources:Record<UsedGoodsCountry,UsedGoodsResource[]>={
 ghana:[{name:'Ghana Standards Authority',href:'https://gsa.gov.gh/import-inspection/',logo:root+'official/gsa.png'},{name:'Ghana Revenue Authority',href:'https://gra.gov.gh/customs/'}],
 india:[{name:'Indian Customs',href:'https://gujaratcustoms.gov.in/',logo:root+'official/india-customs.png'},{name:'Directorate General of Foreign Trade',href:'https://www.dgft.gov.in/CP/'}],
 bangladesh:[{name:'National Board of Revenue',href:'https://nbr.gov.bd/',logo:root+'official/bangladesh-nbr.jpeg'},{name:'CCIE',href:'https://cumilla.ccie.gov.bd/pages/notices'}],
 pakistan:[{name:'Federal Board of Revenue',href:'https://www.fbr.gov.pk/',logo:root+'official/pakistan-fbr.png'},{name:'Ministry of Commerce',href:'https://www.commerce.gov.pk/policies/'},{name:'Trade Information Portal of Pakistan',href:'https://tipp.gov.pk/'}],
};
const importNotes:Record<UsedGoodsLocale,string[]>={
 vi:usedGoodsCountries.map(country=>vietnameseUsedGoodsDestinations[country].compliance),
 th:usedGoodsCountries.map(country=>usedGoodsThaiDestinations[country].compliance),
 en:['Exclude prohibited used items and confirm GSA inspection and importer requirements before loading.','Confirm the applicable DGFT classification and import authorisation before booking worn clothing.','Confirm the current CCIE notice, eligible importer, permitted product categories and shipment window before loading.','Confirm PCT classification, current import policy and customs valuation with the importer before booking.'],
 zh:['排除禁止进口的二手品类，并在装载前确认GSA查验及进口方要求。','二手服装订舱前，确认适用的DGFT商品归类及进口授权。','装载前确认当前CCIE通知、合资格进口方、允许的产品类别及出运时间窗口。','订舱前与进口方确认PCT商品归类、当前进口政策及海关估价要求。'],
 es:['Excluya artículos usados prohibidos y confirme los requisitos de inspección de GSA y los requisitos del importador antes de cargar.','Confirme la clasificación aplicable según la DGFT y la autorización de importación antes de reservar el transporte de ropa usada.','Antes de cargar, consulte el aviso CCIE vigente y confirme la habilitación del importador, las categorías permitidas y el periodo autorizado de embarque.','Confirme con el importador la clasificación PCT, la política de importación vigente y los requisitos de valoración aduanera antes de reservar.'],
 fr:['Excluez les articles usagés interdits et confirmez les exigences de contrôle GSA et de l’importateur avant chargement.','Confirmez le classement applicable selon la DGFT et l’autorisation d’importation avant de réserver le transport de vêtements usagés.','Avant le chargement, consultez l’avis CCIE en vigueur et confirmez l’admissibilité de l’importateur, les catégories autorisées et la période d’expédition permise.','Confirmez avec l’importateur le classement PCT, la politique d’importation en vigueur et les exigences d’évaluation en douane avant réservation.'],
 pt:['Exclua artigos usados proibidos e confirme os requisitos de inspeção da GSA e os requisitos do importador antes de carregar.','Confirme a classificação aplicável segundo a DGFT e a autorização de importação antes de reservar o transporte de roupas usadas.','Antes do carregamento, consulte o aviso CCIE vigente e confirme a habilitação do importador, as categorias permitidas e o período autorizado para embarque.','Confirme com o importador a classificação PCT, a política de importação vigente e os requisitos de valoração aduaneira antes da reserva.'],
 tr:['İthalatı yasak ikinci el ürünleri yükten çıkarın; yükleme öncesinde GSA denetim şartlarını ve ithalatçıya ilişkin gereklilikleri doğrulayın.','Kullanılmış giysiler için taşıma rezervasyonu yapmadan önce geçerli DGFT sınıflandırmasını ve ithalat iznini doğrulayın.','Yüklemeden önce güncel CCIE duyurusunu, ithalatçının uygunluğunu, izin verilen ürün kategorilerini ve sevkiyat süresini doğrulayın.','Taşıma rezervasyonundan önce ithalatçıyla PCT sınıflandırmasını, güncel ithalat politikasını ve gümrük kıymetinin belirlenmesine ilişkin gereklilikleri doğrulayın.'],
 ru:['Исключите товары, запрещённые к ввозу в подержанном состоянии, и до загрузки уточните требования GSA к проверке груза и требования к импортёру.','До бронирования перевозки бывшей в употреблении одежды уточните применимую классификацию DGFT и необходимое разрешение на импорт.','До загрузки проверьте действующее уведомление CCIE, право импортёра на ввоз, разрешённые категории товаров и сроки отгрузки.','До бронирования перевозки согласуйте с импортёром классификацию PCT и уточните действующие правила импорта и требования к определению таможенной стоимости.'],
 ar:['استبعد السلع التي يُحظر استيرادها مستعملة، وتحقق من متطلبات فحص GSA والمتطلبات الخاصة بالمستورد قبل التحميل.','تحقق من تصنيف DGFT وترخيص الاستيراد المطبقين قبل حجز شحنة الملابس المستعملة.','تحقق من إشعار CCIE الساري وأهلية المستورد وفئات المنتجات المسموح بها والمهلة المحددة للشحن قبل التحميل.','تحقق مع المستورد من تصنيف PCT وسياسة الاستيراد السارية ومتطلبات تحديد القيمة الجمركية قبل حجز الشحنة.'],
};
const destinationForms:Partial<Record<UsedGoodsLocale,string[]>>={
 fr:['le Ghana','l’Inde','le Bangladesh','le Pakistan'],
 pt:['Gana','a Índia','Bangladesh','o Paquistão'],
 es:['Ghana','la India','Bangladés','Pakistán'],
 ru:['Гану','Индию','Бангладеш','Пакистан'],
};
function destinationName(country:UsedGoodsCountry,locale:UsedGoodsLocale){const i=usedGoodsCountries.indexOf(country);return destinationForms[locale]?.[i]??copy[locale].countries[i];}
export function usedGoodsMetadata(country:UsedGoodsCountry,locale:UsedGoodsLocale='en'){
 if (country==='india' && locale==='en') return {...indiaEnglishFreight,title:indiaEnglishFreight.title+' | DDNZ'};
 if(locale==='vi'){const c=vietnameseUsedGoodsDestinations[country];return {title:c.title+' | DDNZ Global',description:c.intro,heading:c.title};}
 if(locale==='th'){const c=usedGoodsThaiDestinations[country];return {title:c.title+' | DDNZ Global',description:c.intro,heading:c.title};}
 const d=copy[locale], authored=usedGoodsBuyerCopy(country,locale);
 const heading=authored?.title ?? d.heading.replace('{country}',destinationName(country,locale));
 return {title:`${heading} | DDNZ Global`,description:authored?.description ?? d.intro,heading};
}
function GoodsGallery({country,locale}:{country:UsedGoodsCountry;locale:UsedGoodsLocale}){
 const d=copy[locale],m=media[country],id=useId(),[index,setIndex]=useState(0);
 const files=m.photos,photo=files[index];
 const src=root+photo.file;
 return <div className="used-gallery market-gallery"><figure id={id}><img src={src} alt={`${d.ui[photo.label]} · ${index+1}`} loading="lazy"/><figcaption><b>{d.ui[photo.label]}</b><p>{d.ui.photoNote}</p><a href={src} target="_blank" rel="noreferrer">{d.ui.full} ↗</a></figcaption></figure>
 <div className="used-gallery-controls market-gallery-controls" role="group" aria-label={d.ui.choose}>{files.map((item,i)=><button key={item.file} type="button" aria-controls={id} aria-pressed={index===i} onClick={()=>setIndex(i)}><img src={root+item.file.replace('.jpg','-thumb.jpg')} alt="" loading="lazy"/><span>{d.ui[item.label]} {i+1}</span></button>)}</div></div>;
}
export function vietnameseUsedGoodsTrail(country:UsedGoodsCountry) {
 return [
  {name:'Trang chủ',path:vietnameseRoutes.home},
  {name:'Vận tải biển',path:vietnameseRoutes.sea},
  {name:vietnameseUsedGoodsDestinations[country].name,path:'/vi/shipping-from-china-to-'+country+'/'},
 ];
}
export default function UsedGoodsContent({country,locale='en',resources=usedGoodsResources[country]}:{country:UsedGoodsCountry;locale?:UsedGoodsLocale;resources?:UsedGoodsResource[]}){
 const d=copy[locale],u=d.ui,i=usedGoodsCountries.indexOf(country),m=media[country],meta=usedGoodsMetadata(country,locale);
 const indiaEn=country==='india' && locale==='en';
 const thai=locale==='th',vi=locale==='vi',localized=thai||vi;
 const profile=vi ? vietnameseUsedGoodsDestinations[country] : usedGoodsThaiDestinations[country];
 const prefix=vi ? '/vi' : thai ? '/th' : gulfLanguagePrefix(locale);
 const headlineQuote=vi ? vietnameseQuoteProps({source:'country_cargo_planning',destination:profile.name}) : null;
 const quote=buildQuoteHref({language:locale,intent:'Freight Export',source:'country_cargo_planning',destination:thai?profile.name:names[country]});
 const stages=[u.sorting,u.packingVideo,u.cargoVideo,u.loading];
 const authored=usedGoodsBuyerCopy(country,locale);
 const planning=localized ? profile.planning : authored;
 const chapters=planning?.chapters ?? d.chapters;
 const paras=planning?.paragraphs ?? d.paras;
 const faq=planning?.faq ?? d.questions.map((q,n)=>[q,d.answers[n]]);
 const showOriginCase=!localized || country==='ghana';
 const quotePath=prefix+'/get-a-quote/';
 const caseStats=<>
  <dl className="used-stats">{[[u.gross,'80 kg'],[u.container,'45HC'],[u.total,'28 MT'],[u.bales,'352']].map(([label,value])=><div key={label}><dt>{label}</dt><dd><bdi>{value}</bdi></dd></div>)}</dl>
  <p className="used-note">{d.notes[0]} {d.notes[1]}</p>
 </>;
 return <main id="main-content" className="freight-editorial used-goods country-editorial" lang={localized?locale:gulfLanguageTag(locale)} dir={locale==='ar'?'rtl':'ltr'} data-country-cargo-planning="true">
 <div className="used-wrap">{vi ? <nav className="gulf-breadcrumb" aria-label="Đường dẫn">
  {vietnameseUsedGoodsTrail(country).map(({name,path},n)=><Fragment key={path}>{n>0&&<span aria-hidden="true"> / </span>}
    {n===2?<span aria-current="page">{name}</span>:<a href={path}>{name}</a>}
  </Fragment>)}
 </nav> : thai && <ThaiBreadcrumbs route={thaiUsedGoodsRoutes[country]} className="gulf-breadcrumb" />}<header className="used-hero"><div className="used-hero-copy"><p className="used-kicker">{u.china} → <bdi>{d.countries[i]}</bdi></p><h1>{meta.heading}</h1><p>{indiaEn ? indiaEnglishFreight.intro : localized ? profile.intro : authored?.subtitle ?? d.intro}</p>{indiaEn ? <a className="used-cta" href="#freight-transit-reference">Compare FCL and LCL quotes ↓</a> : <a className="used-cta" {...(headlineQuote ?? {href:quote})}>{u.request} ↗</a>}</div><figure className="used-hero-image"><img src={root+m.hero} alt={u[m.heroLabel]} fetchPriority="high"/><figcaption><span>{u.record}</span><strong>{u[m.heroLabel]}</strong></figcaption></figure></header>
 {localized ? <section className="used-section"><h2>{vi?'So chi phí nhận ở cảng và giao tận nơi':'เทียบค่าถึงท่ากับส่งถึงที่'}</h2><p>{profile.arrival}</p>
   <div className="freight-region-actions">{profile.options.map((label,n)=><a key={label} className="used-cta" {...quoteLinkProps(quotePath+'?'+new URLSearchParams({leadGoal:'Freight Export',source:'country_cargo_planning',destinationText:n===0?profile.name+' · '+profile.port:profile.name,notes:profile.arrival,deliveryScope:n===0?'terminal':'door',freightRoute:'1'}))}>{label} ↗</a>)}</div>
 </section> : <RoutePlanningDepth country={country} locale={locale}/>}
 <FreightChapters items={chapters.map((label,n)=>({label,id:`used-section-${n+1}`}))} ariaLabel={u.chapters} reading={`${u.reading} · `}/>
 {!localized && <ol className="used-journey" aria-label={u.prepare}>{stages.map((s,n)=><li key={s}><bdi>0{n+1}</bdi><span>{s}</span></li>)}</ol>}
 <section id="used-section-1" className="used-section used-preparation" tabIndex={-1} aria-labelledby="used-heading-1"><div className="used-preparation-copy">{!localized && <span className="used-kicker">01 / {u.record}</span>}<h2 id="used-heading-1">{chapters[0]}</h2><p className="used-lead">{planning?.focus ?? d.focus[i]}</p><p>{paras[0]}</p>{!localized && <h3>{u.categories}</h3>}<p>{paras[1]}</p></div>
 <figure className="used-video market-gallery"><video controls playsInline preload="none" poster={`${root}${m.video}-poster.jpg`} aria-label={u[m.label]}><source src={`${root}${m.video}.mp4`} type="video/mp4"/><track kind="captions" src={localized?`/media/${locale}/used-goods-${m.video}.vtt`:`${root}${m.video}.${locale}.vtt`} srcLang={localized?locale:gulfLanguageTag(locale)} label={vi?'Tiếng Việt':thai?'ไทย':gulfLanguageNames[locale]} default/></video><figcaption><strong>{u[m.label]}</strong><p>{u.silent} {u.photoNote}</p></figcaption></figure>
 </section>
 <section id="used-section-2" className="used-section" tabIndex={-1} aria-labelledby="used-heading-2">
 {!localized && <span className="used-kicker">02 / {u.packing}</span>}
 <h2 id="used-heading-2">{chapters[1]}</h2>
 <p>{paras[2]}</p>
 {showOriginCase ? localized ? <div id="used-goods-origin-example" className="used-origin-record">
  <h3>{vi ? 'Số liệu của một lô hàng tại đầu Trung Quốc' : 'ข้อมูลการบรรทุกหนึ่งล็อตที่ต้นทางจีน'}</h3>
  {caseStats}
 </div> : caseStats : <p><a className="underline underline-offset-4" href={prefix+'/shipping-from-china-to-ghana/#used-goods-origin-example'}>
  {vi ? 'Xem ví dụ ép kiện và xếp hàng tại Trung Quốc' : 'ดูตัวอย่างอัดก้อนและบรรทุกที่ต้นทางจีน'} ↗
 </a></p>}
 {localized ? <div className="used-planning-photos" aria-label={u.record}>
  {localizedPhotos[country].map(photo=><figure key={photo.file}>
   <img src={root+photo.file} alt={u[photo.label]} loading="lazy" decoding="async" />
   <figcaption>{u[photo.label]} · {u.record}</figcaption>
  </figure>)}
 </div> : <GoodsGallery country={country} locale={locale}/>}
 {authored && <div aria-labelledby="used-scenario-photos-heading">
  <h3 id="used-scenario-photos-heading">{authored.photosTitle}</h3><p>{authored.photoNote}</p>
  <FreightPhotoStory entries={authored.photos} copy={{credit:'',adjustment:'',photos:Object.fromEntries(authored.photos.map(photo=>[photo.file,photo]))}}/>
 </div>}</section>
 <section id="used-section-3" className="used-section" tabIndex={-1} aria-labelledby="used-heading-3"><span className="used-kicker">03 / {u.destination}</span><h2 id="used-heading-3">{chapters[2]}</h2><div className="used-import-note"><h3>{u.docs}</h3><p>{importNotes[locale][i]}</p></div><p>{paras[3]}</p>
 <div className="used-official" data-customs-resources><h3>{u.official}</h3><div className="used-resource-grid">{resources.map(r=><article key={r.href}>{r.logo&&<img src={r.logo} alt={r.name} loading="lazy"/>}<h4><bdi>{r.name}</bdi></h4><a href={r.href} target="_blank" rel="noreferrer">{u.guidance} ↗</a></article>)}</div><p className="used-note">{d.notes[2]}</p></div>
 <UsedGoodsPortMap country={country} locale={locale}/></section>
 <section id="used-section-4" className="used-section" tabIndex={-1} aria-labelledby="used-heading-4"><span className="used-kicker">04 / {u.prepare}</span><h2 id="used-heading-4">{chapters[3]}</h2><p>{paras[4]}</p><h3>{u.faq}</h3><div className="used-faq">{faq.map(([q,answer])=><details key={q}><summary>{q}</summary><p>{answer}</p></details>)}</div>{authored ? <div className="gulf-split" data-market-quote-options>
  {authored.options.map(option=><a key={option.label} className="used-cta" {...quoteLinkProps(`${quotePath}?${new URLSearchParams({leadGoal:'Freight Export',source:'country_cargo_planning',destinationText:option.destination,notes:option.notes})}`)}>{option.label} ↗</a>)}
 </div> : <a className="used-cta" {...(headlineQuote ?? {href:quote})}>{u.request} ↗</a>}</section>
 <nav className="used-related" aria-label={u.related}><h2>{u.related}</h2><div>{usedGoodsCountries.filter(c=>c!==country).map(c=><a key={c} href={`${prefix}/shipping-from-china-to-${c}/`}>{d.heading.replace('{country}',destinationName(c,locale))} →</a>)}</div></nav>
 </div><FreightRelatedLinks country={country} locale={locale}/></main>;
}
