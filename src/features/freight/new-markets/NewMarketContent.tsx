import {Fragment} from 'react';
import {vietnameseRoutes} from '../../vietnamese-preview/routes.mjs';
import {vietnameseHomeLink} from '../../vietnamese-preview/homeLocale';
import {VietnamesePublishedRateTable} from '../../vietnamese-preview/VietnameseFreightRates';
import {ThaiBreadcrumbs} from '../../thai-preview/pageIdentity';
import {thaiInternalLink} from '../../thai-preview/routes.mjs';
import {ThaiMarketRatePreview} from '../../thai-preview/ThaiFreightRates';
import transitNotes from './transitNotes.json';
import procurementLinks from './procurementLinks.json';
import {newMarketMetadata,getMarketHandover,marketCopy,marketInfo,marketPrefix,type NewMarket,type NewMarketContentLocale} from './model';
import marketRegions from '../marketRegions.json';
import senegalScopes from './senegalScopes.json';
import CountryTransitPlanner from '../CountryTransitPlanner';
import FreightRatePreview from '../rates/FreightRatePreview';
import { CountryGatewayMap } from '../../../components/FreightRouteMap';
import FreightBreadcrumbs from '../FreightBreadcrumbs';
import {quoteLinkProps} from '../../../lib/quoteLinkPolicy.mjs';
import {FreightPhotoStory} from '../FreightPhotoStory';
const documentExamplesLink: Record<NewMarketContentLocale, string> = {
  vi:'Xem mẫu chứng từ đường biển',
  en: 'Compare sample shipping documents',
  zh: '对照海运单证示意',
  es: 'Comparar ejemplos de documentos de transporte',
  ru: 'Сверить примеры морских документов',
  fr: 'Comparer les exemples de documents maritimes',
  ar: 'قارن أمثلة وثائق الشحن البحري',
  pt: 'Comparar exemplos de documentos marítimos',
  th: 'ดูตัวอย่างเอกสารขนส่งทางเรือ',
  tr: 'Örnek deniz taşımacılığı belgelerini karşılaştırın',
};

export function vietnameseNewMarketTrail(country:NewMarket) {
 const meta=newMarketMetadata(country,'vi');
 return [
  {name:'Trang chủ',path:vietnameseRoutes.home},
  {name:'Vận tải biển',path:vietnameseRoutes.sea},
  {name:meta.name,path:meta.path},
 ];
}

export default function NewMarketContent({country,locale}:{country:NewMarket;locale:NewMarketContentLocale}){
 const thai=locale==='th', vi=locale==='vi';
 const authoredLocale=thai||vi?'en':locale;
 const c=marketCopy(locale),m=marketInfo(country),meta=newMarketMetadata(country,locale),prefix=marketPrefix(locale),region=m.region==='latin-america'?c.latin:m.region==='west-africa'?c.west:m.region==='central-africa'?c.central:marketRegions[m.region as keyof typeof marketRegions][authoredLocale].name;
 const regionLabel=vi?({europe:'Châu Âu','central-america':'Trung Mỹ'}[m.region] ?? region):thai?({europe:'ยุโรป','central-america':'อเมริกากลาง'}[m.region] ?? region):region;
 const localizedPath=(path:string)=>vi?vietnameseHomeLink(path):thai?thaiInternalLink(path):{href:prefix+path};
 const procurementCopy=vi?['Mua hàng từ Trung Quốc','Thiết bị bếp','Phụ kiện điện thoại','Máy chế biến thực phẩm']:thai?['จัดซื้อสินค้าจากจีน','อุปกรณ์ครัว','อุปกรณ์มือถือ','เครื่องจักรแปรรูปอาหาร']:procurementLinks[locale];
 const handover=getMarketHandover(country,locale);
 const [quoteLabel, arrivalLabel] = country === 'spain' && locale === 'es'
   ? ['Pedir presupuesto', 'Recogida y entrega en destino']
   : [c.quote, c.arrival];
 const quoteFor=(destinationText:string,notes:string)=>quoteLinkProps(`${prefix}/get-a-quote/?${new URLSearchParams({leadGoal:'Freight Export',source:'international_country',destinationText,notes})}`);
 const quote=quoteFor(`${meta.name} · ${m.port}`,handover?.quoteNotes??`${c.boundary}\n${m.notes[authoredLocale]}`);
 const isEurope = country === 'spain' || country === 'germany';
 const procurement = <><h2>{procurementCopy[0]}</h2><div className="new-market-product-links">{['commercial-kitchen-equipment','mobile-accessories','food-processing-machinery'].map((slug,i)=><a key={slug} {...localizedPath(`/sourcing/${slug}-from-china/`)}>{procurementCopy[i+1]} ↗</a>)}</div></>;
 return (
   <main id="main-content" className={`country-editorial gulf-page market-country-freight ${isEurope ? 'europe-country-freight' : ''}`} data-country-cargo-planning={country} lang={locale === 'zh' ? 'zh-CN' : locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <div className="gulf-wrap">
     {vi?<nav className="gulf-breadcrumb" aria-label="Đường dẫn">
       {vietnameseNewMarketTrail(country).map(({name,path},i)=><Fragment key={path}>{i>0&&<span aria-hidden="true"> / </span>}
         {i===2 ? <span aria-current="page">{name}</span> : <a href={path}>{name}</a>}
       </Fragment>)}
     </nav>:thai?<ThaiBreadcrumbs route={meta.path} className="gulf-breadcrumb" />:<FreightBreadcrumbs path={meta.path} locale={locale} className="gulf-breadcrumb" />}
     <header className="gulf-hero">
      <div className="gulf-hero-copy">
       <p className="gulf-eyebrow">{regionLabel} · <bdi dir="ltr">{m.port}</bdi></p>
       <h1>{meta.title}</h1>
       <p className="gulf-lede">{handover?.subtitle ?? meta.description}</p>
       <div className="gulf-actions">
        <a className="gulf-cta" {...quote}>{quoteLabel} ↗</a>
        <a className="gulf-secondary" href={`#${country}-arrival`}>{arrivalLabel} ↓</a>
       </div>
      </div>
      <div className="europe-country-visual market-country-visual">
       <CountryGatewayMap country={country} locale={locale} destination={meta.name} />
      </div>
     </header>
     <nav className="gulf-chapters" aria-label={c.heading}>
      <a href={`#${country}-transit`}>{c.compare}</a>
      <a href={`#${country}-preparation`}>{c.brief}</a>
      <a href={`#${country}-arrival`}>{arrivalLabel}</a>
      <a href={`#${country}-quote`}>{quoteLabel}</a>
     </nav>
     <div id={`${country}-transit`}>
      <CountryTransitPlanner country={country} locale={locale} />
      {country in transitNotes && <p className="new-market-compare">{vi ? (country==='benin'?'Tham khảo 5–10 ngày làm việc đến sân bay. Tách thông quan và giao cuối.':'Khoảng LCL 60–90 ngày từ ví dụ gom qua Rotterdam. Kiểm nơi sang tải và mốc tính thời gian trước khi đặt.') : thai ? (country==='benin'?'ตัวอย่าง 5–10 วันทำการถึงสนามบิน แยกพิธีการและส่งปลายทาง':'ช่วง LCL 60–90 วันอ้างอิงตัวอย่างรวมสินค้าผ่านรอตเทอร์ดาม โปรดตรวจท่าเปลี่ยนถ่ายและช่วงเวลาที่นับก่อนจอง') : transitNotes[country as keyof typeof transitNotes][authoredLocale]}</p>}
      <p className="new-market-compare"><strong>{handover?.compareTitle ?? c.compare}</strong> {handover?.compareText ?? c.compareText}</p>
      {country === 'senegal' && <p className="new-market-compare">{vi?'Cảng Dakar và sân bay DSS có quy trình nhận riêng. Chốt nơi đến, phí giải phóng và giao tận nơi theo từng phương án.':thai?'ท่าดาการ์และสนามบิน DSS ใช้แผนรับต่างกัน ให้ตรวจท่าหรือสนามบินจริงและแยกปล่อยสินค้าจากส่งถึงที่':senegalScopes[authoredLocale]}</p>}
      {vi?<VietnamesePublishedRateTable market={{country,name:meta.name,port:m.port}}/>:thai?<ThaiMarketRatePreview country={country} name={meta.name}/>:<FreightRatePreview context={country} locale={locale} />}
     </div>
     <section id={`${country}-preparation`} className="gulf-section">
      <h2>{handover?.preparationTitle ?? c.brief}</h2>
      <p>{handover?.preparationIntro ?? c.heading}</p>
      <ul className="mp-checks">{(handover?.checks ?? [c.goods, c.packing, c.ready, c.receiver]).map(item => <li key={item}>{item}</li>)}</ul>
      <p><a href={`${prefix}/sourcing-services/consolidation-export/`}>{c.exportLink} ↗</a></p>
     </section>
     <section id={`${country}-arrival`} className="gulf-section gulf-split">
      <div><h2>{handover?.arrivalTitle ?? c.arrival}</h2><p>{handover?.arrivalText ?? c.arrivalText}</p></div>
      <div className="gulf-reading">
       <h3>{c.sources}</h3>
       <p><a href={m.source} target="_blank" rel="noreferrer"><bdi dir="ltr">{m.gateway}</bdi> ↗</a></p>
       <p><a {...localizedPath(`/shipping-from-china-to-${m.region}/`)}>{regionLabel} ↗</a></p>
       {isEurope && <p><a {...localizedPath('/shipping-from-china-to-europe/#europe-documents')}>{documentExamplesLink[locale]}</a></p>}
      </div>
     </section>
     {handover && <section className="gulf-section" aria-labelledby="west-africa-photo-heading">
      <h2 id="west-africa-photo-heading">{handover.photosTitle}</h2>
      <p>{handover.photoIntro}</p>
      <FreightPhotoStory entries={handover.photos} copy={{
        credit:'',
        adjustment:'',
        photos:Object.fromEntries(handover.photos.map(photo => [photo.file, photo])),
      }} />
     </section>}
     <section className="gulf-section gulf-scope"><p>{c.roles}</p><p>{c.boundary}</p></section>
     <section id={`${country}-quote`} className="gulf-quote-intro">
      <h2>{handover?.quoteTitle ?? c.quote}</h2>
      {handover ? <div className="gulf-split" data-market-quote-options>
       {handover.options.map(option => <article key={option.label}>
        <p>{option.detail}</p>
        <a className="gulf-cta" {...quoteFor(option.destination,option.notes)}>{option.label} ↗</a>
       </article>)}
      </div> : <a className="gulf-cta" {...quote}>{c.quote} ↗</a>}
     </section>
     {['spain', 'germany', 'panama', 'costa-rica'].includes(country) && <section className="gulf-section">{procurement}</section>}
    </div>
   </main>
  );
}
