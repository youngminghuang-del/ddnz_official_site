import { ClipboardCheck, FileCheck, Handshake, PackageOpen, Truck, Warehouse } from 'lucide-react';
import { FreightSectionMark } from './FreightSectionVisual';
import DdpQuoteGuideZh from './DdpQuoteGuideZh';
import type { Language } from '../../i18n/translations';
import { lclDdpCopy } from './lclDdpCopy';
import { LclDdpHero, LclDdpQuote, LclDdpScreening } from './LclDdpScope';
import { FreightServicePhotos } from './FreightServicePhotos';
import LocalizedDoorDeliveryContent from './LocalizedDoorDeliveryContent';
import {freightLocalizations,freightLocales,localePrefix,localizedDestination} from './locales/index.mjs';
import DoorDeliveryEnglishContent from './DoorDeliveryEnglishContent';
import {countryNamesEn} from './rates/copy.mjs';
import {countryNames,regionCountries} from './rates/model.mjs';
import {thaiInternalLink,thaiRoutes} from '../thai-preview/routes.mjs';
import {quoteLinkProps} from '../../lib/quoteLinkPolicy.mjs';
import {vietnameseRoutes} from '../vietnamese-preview/routes.mjs';
export const ddpPath='services/ddp-shipping-from-china';
const landLabels:Record<string,string>={russia:'俄罗斯',kazakhstan:'哈萨克斯坦',kyrgyzstan:'吉尔吉斯斯坦',uzbekistan:'乌兹别克斯坦',tajikistan:'塔吉克斯坦',turkmenistan:'土库曼斯坦','central-asia':'中亚'};
const deliveryLabels:Record<string,string>={...countryNames,...landLabels,'middle-east':'中东','west-africa':'西非','latin-america':'拉美','services/sea-freight':'整柜海运','services/lcl-shipping-from-china':'海运拼箱','services/air-freight':'空运','services/amazon-fba':'FBA入仓','services/warehouse-services':'仓储集货'};
export function doorQuote(context='含税清关到门方案评估',locale='zh'){
 const en=locale==='en';
 if(freightLocalizations[locale]){const d=freightLocalizations[locale].door;const destination=localizedDestination(context,locale);const source=landLabels[context]?'land_door_delivery':context==='services/air-freight'?'air_freight':context==='services/warehouse-services'?'warehouse_services':'international_country';return quoteLinkProps(`${localePrefix(locale)}/get-a-quote/?${new URLSearchParams({leadGoal:'Freight Export',source,destinationText:destination,deliveryAssessment:'1',notes:d.h1+'\n'+d.prepText+'\n'+d.rolesText})}`);}
 const destination=en?countryNamesEn[context]||'':countryNames[context]||landLabels[context]|| (regionCountries[context]?deliveryLabels[context]:'');
 const label=en?countryNamesEn[context]||context.replace('services/','').replaceAll('-',' '):deliveryLabels[context]||context;
 const source=landLabels[context]?'land_door_delivery':context==='services/air-freight'?'air_freight':context==='services/warehouse-services'?'warehouse_services':'international_country';
 return quoteLinkProps(`${en?'':'/zh-cn'}/get-a-quote/?${new URLSearchParams({leadGoal:'Freight Export',source,destinationText:destination,deliveryAssessment:'1',notes:en?`${label}. Please assess DDP, DAP or another door-delivery arrangement for this shipment. Confirm the country, city, postcode, address, goods, HS code if known, value/currency, packing, gross weight/volume, special cargo, shipping date, trade terms, importer and clearance/tax/delivery/unloading scope.`:`${label}。请分别核对DDP、DAP或其他交付方案的可承接范围。需要确认：目的国家/城市/邮编及地址、品名及用途、HS编码、货值与币种、件数/毛重/体积、是否含电池或受限品、预计出运日期、贸易条款、进口主体及资质、清关/税费/派送/卸货范围。`})}`);
}
export function DoorDeliveryLink({locale,context='国际运输',destination}:{locale:string;context?:string;destination?:string}){
 if(locale==='vi'){
  const params=new URLSearchParams({leadGoal:'Freight Export', source:landLabels[context]?'land_door_delivery':'international_country', deliveryAssessment:'1',freightRoute:'1',deliveryScope:'door'});
  if(destination) params.set('destinationText',destination);
  return <aside className="ddp-support" data-door-delivery-support><div><p className="freight-kicker">Phạm vi giao đến địa chỉ</p><h2>Cần xác nhận gì trước khi giao tới kho?</h2><p>Gửi tên hàng và địa chỉ để xem riêng thủ tục nhập khẩu, thuế, phí cảng hoặc cửa khẩu, phí xe và công dỡ. Heaven Born xử lý theo phạm vi đã thống nhất.</p></div><div className="freight-links"><a href={vietnameseRoutes.ddp}>So sánh DDP và DAP ↗</a><a {...quoteLinkProps(vietnameseRoutes.quote+'?'+params)}>Gửi thông tin để đánh giá giao tận nơi ↗</a></div></aside>;
 }
 if(locale==='th'){
  const related=thaiInternalLink('/services/ddp-shipping-from-china/');
  const source=context==='services/air-freight'?'air_freight':context==='services/warehouse-services'?'warehouse_services':'international_country';
  const request=thaiRoutes.quote+'?'+new URLSearchParams({leadGoal:'Freight Export',source,deliveryAssessment:'1',freightRoute:'1',deliveryScope:'door'});
  return <aside className="ddp-support" data-door-delivery-support><div><p className="freight-kicker">ขอบเขตการส่งถึงที่</p><h2>หลังสินค้าถึงท่า ต้องจัดการอะไรบ้าง?</h2><p>แจ้งสินค้าและที่อยู่เพื่อประเมินพิธีการนำเข้า อากร ภาษี ค่าท่าหรือค่าด่าน ค่าส่งถึงที่ และการลงสินค้าแยกตามรายการ Heaven Born รับผิดชอบตามขอบเขตที่ตกลง</p></div><div className="freight-links"><a {...related}>เปรียบเทียบ DDP และ DAP{related.hrefLang==='en'?' (ภาษาอังกฤษ)':''} ↗</a><a {...quoteLinkProps(request)}>ส่งข้อมูลเพื่อประเมินส่งถึงที่ ↗</a></div></aside>;
 }
 if(!freightLocales.includes(locale))return null;
 if(freightLocalizations[locale]){const d=freightLocalizations[locale].door;return <aside className="ddp-support" dir={locale==='ar'?'rtl':'ltr'} data-door-delivery-support><div><p className="freight-kicker">{d.kicker}</p><h2>{d.supportHeading}</h2><p>{d.supportText}</p></div><div className="freight-links"><a href={localePrefix(locale)+'/services/ddp-shipping-from-china/'}>{d.supportCompare} ↗</a><a {...doorQuote(context,locale)}>{d.cta} ↗</a></div></aside>;}
 if(locale==='en')return <aside className="ddp-support" data-door-delivery-support><div><p className="freight-kicker">Delivery scope / door-delivery assessment</p><h2>What happens between arrival and your delivery address?</h2><p>Main transport charges do not establish a duty-paid delivered price. Ask HB to confirm import clearance, duties, taxes, port or border charges, delivery and unloading against the cargo and address. Heaven Born (HB) executes freight within the agreed scope.</p></div><div className="freight-links"><a href="/services/ddp-shipping-from-china/">Compare DDP, DAP and delivery scope ↗</a><a {...doorQuote(context,'en')}>Send cargo and delivery requirements ↗</a></div></aside>;
 return <aside className="ddp-support" data-door-delivery-support><div><p className="freight-kicker">交付范围 / 到门方案</p><h2>从中国发货，到收货地址还差哪些环节？</h2><p>主运输费用不等于含税到门总价。结合货物与地址，向 HB 确认进口清关、税费、目的港或口岸费用、派送及卸货责任。货运由华正邦泰（Heaven Born，HB）按约定范围执行。</p></div><div className="freight-links"><a href="/zh-cn/services/ddp-shipping-from-china/">比较 DDP、DAP 与到门范围 ↗</a><a {...doorQuote(context)}>提交货物与交付要求 ↗</a></div></aside>;
}
export function doorDeliveryMetadata(locale: string) {
 const copy = Object.hasOwn(lclDdpCopy, locale) ? lclDdpCopy[locale as Language] : lclDdpCopy.zh;
 return { title: copy.title, desc: copy.description };
}
export default function DoorDeliveryContent({language='zh'}:{language?:Language}){
 if(freightLocalizations[language])return <LocalizedDoorDeliveryContent locale={language}/>;
 if(language==='en')return <DoorDeliveryEnglishContent/>;
 return <main id="main-content" className="freight-editorial freight-next ddp-page freight-visual-zh" lang="zh-CN">
 <LclDdpHero locale="zh" compareLabel="先比较交付方式" breadcrumb={<nav className="gulf-breadcrumb" aria-label="面包屑"><a href="/zh-cn/">首页</a> / <a href="/zh-cn/services/sea-freight/">国际货运服务</a> / 含税清关到门</nav>} />
 <DdpQuoteGuideZh />
 <section className="freight-wrap freight-section freight-service-primary-section" aria-labelledby="ddp-photo-heading">
   <h2 id="ddp-photo-heading"><FreightSectionMark icon={PackageOpen} />交接时核对清点、称量与末端卸货</h2>
   <p className="freight-intro">下列是不同作业的参考图。收货前用实际件数、包装状态和卸货条件核对交付责任。</p>
   <FreightServicePhotos service="door" locale="zh" />
 </section>
 <LclDdpScreening locale="zh" />
 <section id="delivery-scope" className="freight-wrap freight-section"><p className="freight-kicker">01 / 交付方式</p><h2><FreightSectionMark icon={FileCheck} />到门，不一定包含进口税费。</h2><p className="freight-intro">贸易条款约定买卖双方责任；HB 的运输执行范围另以确认的服务方案和报价为准。</p><div className="ddp-options">
 <article><h3>DDP · 完税后交货</h3><p>卖方承担约定目的地交付前的运输、进口清关及适用税费责任。交付通常为到达的运输工具上、可供买方卸货；卸货安排需另行约定。</p><p><strong>先核对：</strong>卖方能否在目的国办理进口、谁担任进口主体、税费与税票范围，以及具体交付地点。</p></article>
 <article><h3>DAP · 目的地交货</h3><p>卖方将货物运至约定目的地，在到达运输工具上待卸货。进口清关和进口税费通常由买方负责。</p><p><strong>适合讨论：</strong>收货人具备当地进口能力，希望安排运输至指定地址的情形。</p></article>
 <article><h3>其他到门运输安排</h3><p>可以将运输、清关代理及派送分项委托，但“送到门”本身不等于 DDP，也不自动包含关税、进口 VAT/GST 或查验费用。</p><p><strong>先核对：</strong>每一项费用的承担方、支付方式、执行方和报价排除项。</p></article></div>
 <p className="ddp-rule">条款参考：<a href="https://academy.iccwbo.org/incoterms/article/incoterms-2020-dap-or-ddp/" target="_blank" rel="noreferrer">ICC Academy · DAP 与 DDP</a>。具体采用的 Incoterms® 版本、约定地点和合同条款应写入交易文件。</p></section>
 <section className="freight-wrap freight-section freight-service-primary-section freight-intent-brief">
  <h2><FreightSectionMark icon={ClipboardCheck} />从集货到签收，订舱前约定三个交接点</h2>
  <dl className="freight-intent-rows">
    <div><dt><FreightSectionMark icon={Warehouse} />交集货仓</dt><dd>按供应商拆分装箱单，统一箱号。交仓时核对件数、外包装和实际外尺寸，货没有齐时明确等待还是分批。</dd></div>
    <div><dt><FreightSectionMark icon={FileCheck} />进口放货</dt><dd>写清进口方和需提供的资料，以及需要留存的税费凭证。货物可放行后，再按当地提货和车辆条件安排配送。</dd></div>
    <div><dt><FreightSectionMark icon={Truck} />预约送达</dt><dd>确认收货窗口、车辆进场和卸货责任。签收前核对箱号和可见外包装状态，记录短少或破损。</dd></div>
  </dl>
 </section>
 <section className="freight-evidence"><div className="freight-wrap freight-section"><h2><FreightSectionMark icon={Handshake} />DDNZ 衔接制造与出口，HB 执行国际货运。</h2><p>DDNZ 负责制造、出口及采购业务衔接；国际运输由 HB 执行。货运执行方：广州华正邦泰国际货运代理有限公司（Heaven Born，HB）。具体清关、税费与派送能力，需按目的国和货物逐票确认。</p><div className="freight-links"><a href="/zh-cn/services/sea-freight/">整柜海运</a><a href="/zh-cn/services/lcl-shipping-from-china/">海运拼箱</a><a href="/zh-cn/services/air-freight/">空运</a><a href="/zh-cn/services/amazon-fba/">FBA入仓</a></div><div className="freight-links"><LclDdpQuote locale="zh" /></div></div></section>
 </main>;
}
