import { DoorJump, DoorDelivery } from '../DoorQuote';
import { AucklandFurniture } from './OceaniaFreight';
import { newZealand } from './oceaniaCopy';
import MarketCalculatorLinks from '../../landed-cost/MarketCalculatorLinks';
import CountryBuyerGuide, { countryBuyerGuide } from './CountryBuyerGuide';
import { Fragment, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { vietnameseHomePath } from '../../vietnamese-preview/homeLocale';
import { CountryGatewayMap } from '../../../components/FreightRouteMap';
import { candidateLanguage, candidatePrefix, candidateTrail, sharedCopy, type CandidateCountry, type CandidateLocale } from './model';
import { localizedCountryMarket, localizedFreightPhotos, syriaTransitReference } from './country-locales';
import { localizedFreightLabels } from './country-locales/labels';
import type { LocalizedPair } from './country-locales/types';
import { SeaDeliveryOptions, SeaEvidenceGallery } from './SeaDeliverySections';
import EgyptPlanningSections from './EgyptPlanningSections';
import { egyptPlanningLocale } from './egyptPlanningLocales';

function FreightDetails({items}: {items: readonly LocalizedPair[]}) {
 return items.map(([heading, detail]) => <article key={heading}><h3>{heading}</h3><p>{detail}</p></article>);
}

function FreightReferences({links}: {links: readonly (readonly [string, string, string?])[]}) {
 return (
  <div className="candidate-related">
   {links.map(([label, url, language]) => (
    <a key={url} href={url} hrefLang={language}><bdi>{label}</bdi> <span aria-hidden="true">↗</span></a>
   ))}
  </div>
 );
}

const vietnameseLabels = {
  quote: 'Yêu cầu báo giá', cost: 'Cước và thời gian theo chặng',
  photos: 'Hình ảnh cảng và bàn giao', faq: 'Câu hỏi thường gặp',
  unloadVideo: 'Xem video dỡ hàng tại Uganda',
  photoText: {
    consolidation: 'Gom và đối chiếu kiện từ các nhà cung cấp tại Trung Quốc.',
    scan: 'Kiểm mã kiện và packing list tại kho đầu Trung Quốc.',
    load: 'Ảnh tham chiếu khi đưa hàng vào container ở đầu đi.',
    receiving: 'Kiểm đếm khi nhập kho. Đây là ảnh tham chiếu thao tác.',
    crate: 'Gỗ chèn bảo vệ thiết bị tại đầu đi. Xác nhận vật liệu đóng kiện theo lô.',
    uganda: 'Cảnh nhận hàng tại Uganda từ video mở container và dỡ kiện.',
    auckland: 'Cầu cảng Fergusson tại Auckland, New Zealand. Ảnh năm 2007.',
    latakia: 'Cảng Latakia, Syria. Ảnh năm 2008, dùng nhận diện địa điểm.',
  },
};

const vietnameseCommon = {
  breadcrumb: 'Đường dẫn', documents: 'Chứng từ và chuẩn bị trước khi gửi',
  onPage: 'Nội dung tuyến vận chuyển', routeHeading: 'Chọn nơi nhận hàng và phạm vi báo giá',
  shipmentHeading: 'Gửi thông tin lô hàng để đối chiếu tuyến',
  shipmentBody: 'Nêu thành phố lấy hàng, ngày hàng sẵn sàng, mã hoặc tên hàng, số kiện, kích thước, trọng lượng và điểm nhận.',
  providerBody: 'DDNZ phối hợp chuẩn bị và bàn giao xuất khẩu. Heaven Born xác nhận phạm vi và điều kiện vận chuyển theo từng lô.',
};

export function vietnameseFreightTrail(country: CandidateCountry, name: string) {
  const original = candidateTrail(country, 'en');
  const labels: Record<string, string> = {
    '/services/sea-freight/': 'Vận tải biển',
    '/shipping-from-china-to-central-america/': 'Vận chuyển đến Trung Mỹ',
    '/shipping-from-china-to-europe/': 'Vận chuyển đến châu Âu',
    '/shipping-from-china-to-middle-east/': 'Vận chuyển đến Trung Đông',
  };
  return [
    { name: 'Trang chủ', path: '/vi/' },
    ...original.slice(1, -1).map(item=>({ name: labels[item.path] ?? item.name, path: vietnameseHomePath(item.path) })),
    { name, path: vietnameseHomePath('/shipping-from-china-to-' + country + '/') },
  ];
}

export default function LocalizedCountryFreightContent({country, locale, market}: {
 country: CandidateCountry;
 locale: CandidateLocale | 'vi';
 market: NonNullable<ReturnType<typeof localizedCountryMarket>>;
}) {
 const {copy, name, routes, photos, sources} = market;
 const vi = locale === 'vi';
 const labels = vi ? vietnameseLabels : localizedFreightLabels[locale];
 const common = vi ? vietnameseCommon : sharedCopy[locale];
 const prefix = vi ? '/vi' : candidatePrefix(locale);
 const trail = vi ? vietnameseFreightTrail(country, name) : candidateTrail(country, locale);
 const [active,setActive] = useState('quotation');
 const egyptPlanning = country === 'egypt' ? egyptPlanningLocale(locale) : undefined;
 const references = egyptPlanning
  ? sources.map(([label, href, language]) => [language === 'ar' ? egyptPlanning.articleLabel : label, href, language] as const)
  : sources;
 const buyerGuide = countryBuyerGuide(country, locale);
 const chapters = [
  ['quotation', labels.quote],
  ['cost-transit', egyptPlanning?.costsNav ?? labels.cost],
  ...(egyptPlanning ? [['delivery-time', egyptPlanning.transit.nav]] : []),
  ['preparation', common.documents],
  ['route-photos', labels.photos],
 ];
 const options = copy.routes.map(([title, detail], index) => {
  const {id, places, source} = routes[index];
  return {
   id, title, detail, source,
   destination: [name, ...places.map(i => copy.places[i])].join(' · '),
   notes: [title, detail].join('\n'),
   action: egyptPlanning ? (id === 'cairo' ? egyptPlanning.warehouseCta : egyptPlanning.pickupCta) : labels.quote,
   ...(egyptPlanning && (locale === 'zh' || vi) && {
    shipmentType: 'LCL' as const,
    deliveryScope: id === 'cairo' ? 'warehouse' as const : 'terminal' as const,
   }),
  };
 });

 return (
  <main id="main-content" className="country-editorial gulf-page candidate-freight" lang={vi ? 'vi' : candidateLanguage(locale)} dir={locale === 'ar' ? 'rtl' : 'ltr'} data-country-cargo-planning={country}>
   <div className="gulf-wrap">
    <nav className="gulf-breadcrumb" aria-label={common.breadcrumb} data-freight-breadcrumb>
     {trail.map(({name: label, path}, index) => (
      <Fragment key={path}>
       {index > 0 && <span aria-hidden="true"> / </span>}
       {index === trail.length - 1 ? <span aria-current="page">{label}</span> : <a href={path}>{label}</a>}
      </Fragment>
     ))}
    </nav>
    <header className="gulf-hero">
     <div className="gulf-hero-copy">
      <h1>{copy.title}</h1>
      <p className="gulf-lede">{copy.intro}</p>
      <div className="gulf-actions">
       <a className="gulf-cta" href="#quotation">{labels.quote} <ArrowDown size={17} aria-hidden="true"/></a>
       {country === 'new-zealand' && <DoorJump locale={locale}/>}
       {egyptPlanning && <div className="flex flex-wrap gap-x-6 gap-y-1">
        <a className="gulf-secondary" href="#cost-transit">{egyptPlanning.costsNav} <span aria-hidden="true">↓</span></a>
        <a className="gulf-secondary" href="#delivery-time">{egyptPlanning.transit.nav} <span aria-hidden="true">↓</span></a>
       </div>}
      </div>
     </div>
     <div className="candidate-hero-map"><CountryGatewayMap country={country} locale={locale} destination={name}/></div>
    </header>
    <nav className={vi ? 'gulf-chapters vi-numbered-chapters' : 'gulf-chapters'} aria-label={common.onPage}>
     {!egyptPlanning && buyerGuide && <a href="#quote-planning">{buyerGuide.nav}</a>}
     {chapters.map(([id, label], index) => <a key={id} href={'#' + id}
      aria-current={vi && active === id ? 'location' : undefined} onClick={vi ? () => setActive(id) : undefined}>
      {vi && <span aria-hidden="true">0{index + 1} · </span>}{label}</a>)}
     {country === 'new-zealand' && <a href="#auckland-furniture">{newZealand[locale].nav}</a>}
     {egyptPlanning && buyerGuide && <a href="#quote-planning">{buyerGuide.nav}</a>}
    </nav>
    <MarketCalculatorLinks country={country} locale={locale} />
    {country === 'new-zealand' && <DoorDelivery locale={locale} country="new-zealand"/>}
    <section id="quotation" className="gulf-section">
     <h2>{common.routeHeading}</h2>
     <SeaDeliveryOptions options={options} prefix={prefix}/>
    </section>
    {!egyptPlanning && buyerGuide && <CountryBuyerGuide country={country} locale={locale} prefix={prefix}/>}
    {egyptPlanning ? <EgyptPlanningSections copy={egyptPlanning}/> : <section id="cost-transit" className="gulf-section">
     <h2>{labels.cost}</h2>
     <div className="candidate-mode-grid"><FreightDetails items={copy.costs}/></div>
     {copy.transit && <div id="beirut-transshipment" className="scroll-mt-40 mt-8">
      <h3>{copy.transit[0]}</h3>
      <div className="candidate-mode-grid mt-4"><p>{copy.transit[1]}</p><p>{copy.transit[2]}</p></div>
      <FreightReferences links={[syriaTransitReference]}/>
     </div>}
    </section>}
    {egyptPlanning && buyerGuide && <CountryBuyerGuide country={country} locale={locale} prefix={prefix}/>}
    {country === 'new-zealand' && <AucklandFurniture locale={locale}/>}
    <section id="preparation" className="gulf-section">
     <h2>{common.documents}</h2>
     <div className="candidate-handover"><FreightDetails items={copy.documents}/></div>
     <FreightReferences links={references}/>
    </section>
    <section id="route-photos" className="gulf-section">
     <h2>{labels.photos}</h2>
     <SeaEvidenceGallery photos={photos.map(key => {
       const photo = localizedFreightPhotos[key];
       const credit = vi && key === 'auckland'
         ? {url:'https://commons.wikimedia.org/wiki/File:Ports_of_Auckland_Fergusson_Wharf.jpg', label:'Ingolfson · Phạm vi công cộng'}
         : vi && key === 'latakia'
         ? {url:'https://commons.wikimedia.org/wiki/File:Latakia_harbour.jpg', label:'فادي شاهين · Phạm vi công cộng · Thu nhỏ, chuyển sang WebP'}
         : 'credit' in photo ? photo.credit : undefined;
       return {...photo, credit, alt:labels.photoText[key], caption:labels.photoText[key]};
      })}/>
     {country === 'uganda' && <a className="gulf-secondary mt-6" href={prefix + '/services/sea-freight/#destination-records'}>{labels.unloadVideo} <span aria-hidden="true">↗</span></a>}
    </section>
    {copy.questions && <section className="gulf-section candidate-market-guide">
     <h2>{labels.faq}</h2>
     {copy.questions.map(([heading, detail]) => (
      <details key={heading} className="candidate-scenario-details"><summary>{heading}</summary><p>{detail}</p></details>
     ))}
    </section>}
    <section className="gulf-section candidate-final">
     <h2>{common.shipmentHeading}</h2>
     <p>{common.shipmentBody}</p>
     <p data-freight-provider>{common.providerBody}</p>
     <a className="gulf-cta" href="#quotation">{labels.quote} <ArrowDown size={17} aria-hidden="true"/></a>
    </section>
   </div>
  </main>
 );
}
