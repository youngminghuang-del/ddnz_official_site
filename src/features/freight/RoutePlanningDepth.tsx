import { southConeChineseBuyer } from './southConeChineseBuyer';
import { CountryGatewayMap } from '../../components/FreightRouteMap';
import { countryGateways, hasInlandPlanningMap } from './countryGatewayData';
import { localizedDestination } from './locales/index.mjs';
import type { Language } from '../../i18n/translations';
import CountryTransitPlanner, {hasCountryTransitPlan,countryTransitUi} from './CountryTransitPlanner';
import LatinArrivalPlanner, {hasLatinArrivalPlan} from './LatinArrivalPlanner';
import MarketPreparationDepth from './MarketPreparationDepth';
import {DoorDeliveryLink} from './DoorDeliveryContent';
import FreightRatePreview from './rates/FreightRatePreview';
import {qualifyRouteCopy} from './qualifiedRouteCopy';
import {remainingRouteCopy} from './remainingRouteCopy';
import RouteDecision, {routeDecision} from './RouteDecision';
import RouteDecisionPhotos from './RouteDecisionPhotos';
import southAsiaCopy from './route-locales/india-pakistan.json';
import westAfricaCopy from './route-locales/ghana-nigeria.json';
import destinationCopy from './route-locales/mexico-uae.json';
import es from './route-locales/es.json';
import pt from './route-locales/pt.json';
import fr from './route-locales/fr.json';
import ru from './route-locales/ru.json';
import ar from './route-locales/ar.json';
import tr from './route-locales/tr.json';

type RouteCountry = 'bangladesh' | 'uzbekistan' | 'peru' | 'brazil';
type RouteCopy = {title:string;intro:string;routes:string[][];arrivalTitle:string;arrival:string;cargo:string;note?:string};
// Public copy stays concise. Source dates and adoption decisions live in docs/freight-depth-20261019.md.
const copy:Record<'en'|'zh',Record<RouteCountry,RouteCopy>> = {
 en:{
 bangladesh:{title:'Sea freight to Chattogram or air freight to Dhaka?',intro:'Choose the arrival point alongside the final delivery address. A sailing time ends at the port; a stock order for Dhaka still needs clearance and onward transport.',routes:[['Ningbo → Chattogram','About 9 days · port to port','PIL’s CCE schedule lists nine days from Ningbo to Chattogram. Compare the available sailing with your cargo-ready date.'],['FCL or LCL → Chattogram','FCL: 15–30 days · LCL: 19–36 days','Use these general South Asia planning ranges to compare regular services; the Ningbo CCE sailing is a faster route-specific option. Confirm the departure port and LCL warehouse cutoff with the quotation.'],['Air freight → Dhaka','Air freight: about 4–9 days','An air-freight planning range for South Asia. Compare flight availability, chargeable weight and the receiving deadline; collection, clearance and delivery are arranged separately.']],arrivalTitle:'From Chattogram to the receiving warehouse',arrival:'For delivery to Dhaka, send the warehouse address, importer contact and unloading arrangements. Quote port handling, clearance and the road leg together, with each responsibility agreed.',cargo:'For phone cases and screen protectors, list carton counts, packed dimensions and gross weight. Keep battery-powered products and machinery on separate packing-list lines.'},
 uzbekistan:{title:'Compare rail and road by departure city',intro:'A fast train from Xi’an and a truck collected in Jiaozhou have different starting points. Compare the complete journey to your receiving point in Tashkent.',routes:[['Xi’an → Khorgos → Tashkent','5–6 days · reported rail journey','The express rail service launched in January 2025 reported a five-to-six-day journey via Kazakhstan, starting from Xi’an. Factory collection and final delivery are separate stages.'],['Jiaozhou → Khorgos → Tashkent','Road freight · existing loading case','The loading record below shows cartons secured for this road journey, with destination warehouse pickup. It is a separate shipment from the rail-service example.'],['Consolidation or a dedicated truck','Dedicated truck: 7–10 days · shared load: 22–30 days','Initial planning ranges from the China-side departure for Tashkent. Confirm the departure city, border crossing and delivery endpoint; supplier collection and waiting for a shared departure affect the full order timeline.']],arrivalTitle:'Station arrival, warehouse pickup or delivery?',arrival:'Send the actual receiving address and tell us whether the importer will collect from a customs warehouse. Include border handling, clearance and any local delivery when agreeing the handover date.',cargo:'For kitchen equipment, food machinery or vehicle parts, provide packed dimensions, gross weight, lifting points and stackability. Identify batteries separately for the proposed route.'},
 peru:{title:'Chancay or Callao: compare the onward journey to Lima',intro:'Choose the port alongside the delivery address and total destination cost. The fastest sea crossing is only one part of receiving a heavy shipment.',routes:[['Shanghai → Chancay','About 23 days · sea crossing','The Shanghai–Chancay direct corridor was reported at about 23 days in 2025. This is a route-specific sailing reference, before clearance and delivery in Peru.'],['FCL or LCL → Callao / Chancay','FCL: 25–50 days · LCL: 30–58 days','General Latin America planning ranges vary by Chinese port and sailing; the Shanghai–Chancay direct corridor is a separate, faster reference. For tiles, compare the weight/measurement basis and destination charges.'],['Air freight → Lima','Air freight: about 4–11 days','Use this Latin America air-freight range for initial planning. Compare the proposed flight and chargeable weight; include release and airport-to-warehouse transport separately.']],arrivalTitle:'From the port to a Lima warehouse or building site',arrival:'Confirm the receiving address, truck access, unloading equipment and delivery appointment before booking. Compare these costs for both ports with the importer.',cargo:'For tiles, specify pallet dimensions, gross weight and whether pallets can be stacked. For commercial kitchen equipment, add lifting points and any packaging that must stay upright.'},
 brazil:{title:'Sea or air freight: plan beyond arrival in Brazil',intro:'Start with the Chinese departure port, Brazilian importer and final receiving city. Compare the shipment all the way to the agreed handover point.',routes:[['China → Santos → São Paulo','Shanghai: about 37 days · Shekou: about 33 days','Port-to-port references from Maersk’s 2025 ASAS2 service plan. Compare the selected sailing, then add clearance, terminal handling and the road leg to the receiving address.'],['Consolidation in China → Santos','LCL: about 30–58 days','A general Latin America planning range for shared-container freight. Bring supplier orders together with one packing list and agree the receiving-warehouse cutoff and destination release arrangements.'],['Air freight → São Paulo','Air freight: about 4–11 days','A general Latin America air-freight planning range. Compare flight availability, chargeable weight and the importer’s release arrangements; agree onward delivery before dispatch.']],arrivalTitle:'Where does the cargo go after Santos?',arrival:'A São Paulo warehouse, a distributor and an installation site may have different receiving arrangements. Send the address, delivery hours and unloading requirements so the quotation includes the right road leg.',cargo:'List phone accessories, powered products and food or kitchen machinery separately. Include models, quantities, packed sizes, gross weights and battery details where applicable.'}
 },
 zh:{
 bangladesh:{title:'到孟加拉，选吉大港海运还是达卡空运？',intro:'把到港地点和最终收货地址一起确定。海上航程到港结束，送到达卡的补货订单还要安排清关和公路配送。',routes:[['宁波 → 吉大港','约9天 · 港到港','PIL的CCE线路表列出宁波至吉大港九天的航程。按货物备齐日期比较可订船期。'],['整柜 / 拼箱 → 吉大港','整柜15–30天 · 拼箱19–36天','常规方案可按南亚参考区间先做比较，宁波CCE直航则是更快的具体路线。报价时明确起运港、拼箱入仓及截仓时间。'],['空运 → 达卡','空运参考约4–9天','按南亚空运参考区间规划样品和急需补货，结合具体航班、计费重量及收货期限比较；提货、清关和配送另行安排。']],arrivalTitle:'从吉大港到收货仓库',arrival:'如果送到达卡，请提供仓库地址、进口方联系人和卸货安排。把港口操作、清关及公路配送一起报价，明确各段负责人。',cargo:'手机壳、钢化膜按批次列出箱数、包装尺寸和毛重。带电产品及机械设备在装箱单中分别列明。'},
 uzbekistan:{title:'铁路与公路，按起运城市比较',intro:'西安始发的铁路快线，与胶州提货的卡车，计时起点不同。应比较货物到塔什干约定收货点的完整安排。',routes:[['西安 → 霍尔果斯 → 塔什干','5–6天 · 铁路运行记录','2025年1月开通的铁路快线，经哈萨克斯坦，从西安始发的报道运行时间为5–6天。工厂提货和末端配送另行安排。'],['胶州 → 霍尔果斯 → 塔什干','公路运输 · 现有装载案例','下方案例记录了这条公路路线的纸箱装载加固，目的地采用仓库自提。这是独立于铁路快线的实际发货案例。'],['集货拼车或整车发运','整车7–10天 · 散拼22–30天','这是国内发运至塔什干方案的初步参考区间。具体起运城市、口岸与交付终点随报价确认；工厂提货和等待拼车班次还会影响整批订单时间。']],arrivalTitle:'到站、仓库自提，还是送到收货地址？',arrival:'请提供实际收货地址，并说明进口方是否在海关仓库自提。约定交接日期时，一起考虑口岸操作、清关和当地配送。',cargo:'餐厨设备、食品机械及车辆配件需提供包装尺寸、毛重、吊装位置和堆叠条件。带电池的货物单独列明，再确认路线。'},
 peru:{title:'钱凯还是卡亚俄，把利马收货地址一起比较',intro:'选择目的港时，也比较后续配送和目的地总费用。对重货而言，海上航程只是交付的一部分。',routes:[['上海 → 钱凯','约23天 · 海上航程','2025年报道的上海—钱凯直航通道，海上航程约23天。这是指定路线的航程参考，不包含秘鲁清关和配送。'],['整柜 / 拼箱 → 卡亚俄或钱凯','整柜25–50天 · 拼箱30–58天','拉美常规海运参考区间随起运港和班次变化，上海—钱凯直航另有更快的航程参考。瓷砖等重货还需比较重量与体积计费规则及目的港费用。'],['空运 → 利马','空运参考约4–11天','按拉美空运参考区间安排样品、备件和急需货物，结合具体航班与计费重量报价；机场放货和后续配送另计。']],arrivalTitle:'从港口送到利马仓库或工地',arrival:'订舱前确认地址、卡车进出条件、卸货设备及预约要求。与进口方一起比较两个港口对应的配送费用。',cargo:'瓷砖需列出托盘尺寸、毛重及能否叠放；商用餐厨设备还需说明吊装位置，以及必须保持直立的包装。'},
 brazil:{title:'到巴西，海运与空运都要看港后交付',intro:'从中国起运港、巴西进口方和最终收货城市出发，比较到约定交接点的完整运输安排。',routes:[['中国 → 桑托斯 → 圣保罗','上海约37天 · 蛇口约33天','以上为马士基2025年公布的ASAS2线路计划中的港到港参考航程。按所选航次比较，再核算清关、码头操作及送到收货地址的公路段。'],['中国集货 → 桑托斯','拼箱参考约30–58天','按拉美拼箱参考区间安排小批次、多供应商订单，先统一装箱资料，约定入仓截仓及到港拆箱放货安排。'],['空运 → 圣保罗','空运参考约4–11天','按拉美空运参考区间比较可订航班、计费重量和进口方放货安排，出运前明确到达机场及后续配送。']],arrivalTitle:'货到桑托斯之后，还要去哪里？',arrival:'圣保罗仓库、经销商和设备安装现场的收货安排各不相同。请提供地址、收货时间和卸货条件，让报价包含合适的公路配送。',cargo:'手机配件、带电产品、食品机械和餐厨设备分别列明型号、数量、包装尺寸及毛重；含电池的产品补充电池资料。'}
 }
};
const localized: Record<string, Record<RouteCountry, RouteCopy>> = { ...copy, es, pt, fr, ru, ar, tr };
const ui: Record<string, string[]> = {
 en: ['ROUTES & TRANSIT TIME','Use these ranges to compare shipment plans; the quotation confirms the departure point, schedule and handover scope.','Route-specific timing','Rail / road','What affects the delivery date in Tashkent?','Route and document preparation'],
 zh: ['路线与运输时间','天数供出运计划比较，具体起运地、班次和交付范围随报价确认。','按具体路线安排','铁路 / 公路','哪些环节会影响到塔什干的交货时间？','订舱前的路线与文件准备'],
 es: ['RUTAS Y TIEMPOS DE TRANSPORTE','Los plazos sirven para comparar opciones; el presupuesto confirma origen, salida y alcance de la entrega.','Según la ruta','Ferrocarril / carretera','¿Qué afecta a la fecha de entrega en Taskent?','Preparación de la ruta y los documentos'],
 pt: ['ROTAS E PRAZOS DE TRANSPORTE','As faixas ajudam a comparar planos; a cotação confirma origem, saída e escopo da entrega.','Conforme a rota','Ferrovia / rodovia','O que afeta a data de entrega em Tashkent?','Preparação da rota e dos documentos'],
 fr: ['ITINÉRAIRES ET DÉLAIS','Ces fourchettes permettent de comparer les options ; le devis confirme départ, calendrier et périmètre de livraison.','Selon l’itinéraire','Rail / route','Quels facteurs influent sur la livraison à Tachkent ?','Préparer l’itinéraire et les documents'],
 ru: ['МАРШРУТЫ И СРОКИ','Диапазоны помогают сравнить варианты; пункт отправления, рейс и объём доставки подтверждаются в предложении.','По выбранному маршруту','Железная дорога / авто','Что влияет на дату доставки в Ташкенте?','Подготовка маршрута и документов'],
 tr: ['GÜZERGÂHLAR VE TAŞIMA SÜRELERİ','Aralıklar planları karşılaştırmak içindir; çıkış noktası, sefer ve teslimat kapsamı teklifte doğrulanır.','Güzergâha göre','Demiryolu / karayolu','Taşkent teslim tarihini neler etkiler?','Güzergâh ve belge hazırlığı'],
 ar: ['المسارات ومدد النقل','تساعد النطاقات على مقارنة الخطط؛ يؤكّد عرض السعر نقطة المغادرة والرحلة ونطاق التسليم.','حسب المسار','سكك حديدية / نقل بري','ما الذي يؤثر في موعد التسليم في طشقند؟','تجهيز المسار والمستندات']
};
export function routePlanningUi(locale: string) { return ui[locale] || ui.en; }
export default function RoutePlanningDepth({country,locale,countryPage=false}:{country:string;locale:string;countryPage?:boolean}) {
 const hasTransit=hasLatinArrivalPlan(country)||hasCountryTransitPlan(country);
 const extra: Record<string, Record<string, RouteCopy>> = destinationCopy;
 const west: Record<string, Record<string, RouteCopy>> = westAfricaCopy;
 const south: Record<string, Record<string, RouteCopy>> = southAsiaCopy;
 const raw = remainingRouteCopy(country,locale) || south[locale]?.[country] || west[locale]?.[country] || extra[locale]?.[country] || localized[locale]?.[country as RouteCountry];
 if (!raw) return <DoorDeliveryLink locale={locale} context={country}/>;
 const c=qualifyRouteCopy(raw,country,locale);
 const labels=routePlanningUi(locale);
 const buyer = countryPage ? southConeChineseBuyer(country, locale) : undefined;
 const decision = buyer ? {
   source: 'international_country' as const,
   title: buyer.compareTitle,
   intro: buyer.compareText,
   options: buyer.options.map(option => ({
     name: option.label, handoff: option.handoff, charges: option.charges,
     destination: option.destination, quoteNote: option.notes,
   })),
   note: buyer.arrivalText,
 } : routeDecision(country, locale);

 const showPreparation = !decision || ('keepPreparation' in decision && decision.keepPreparation);
 const preparationId = decision ? 'freight-route-preparation' : hasTransit ? 'freight-transit-reference' : 'freight-route-options';
 const content = <section lang={locale === 'zh' ? 'zh-CN' : locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} id={preparationId} className="route-depth" aria-labelledby={hasTransit?"freight-transit-heading":"route-depth-heading"} data-route-depth={country}>
  <div className="route-depth-inner"><p className="route-depth-kicker">{labels[0]}</p><h2 id={hasTransit?"freight-transit-heading":"route-depth-heading"}>{c.title}</h2><p className="route-depth-intro">{c.intro}</p>
   <div className="route-depth-grid">{c.routes.map(([route,time,body],i)=><article key={route}><span className="route-depth-number">0{i+1}</span><h3>{route}</h3><p className="route-depth-time">{time}</p><p>{body}</p></article>)}</div>
   <p className="route-depth-note">{c.note || labels[1]}{c.source && <> <a href={c.source} target="_blank" rel="noreferrer" aria-label={c.routes[0][0] + " · " + c.source.split("/")[2]} style={{textDecoration:"underline"}}>{c.source.split("/")[2]} ↗</a></>}</p><div className="route-depth-arrival"><h3>{c.arrivalTitle}</h3><div><p>{c.arrival}</p><p>{c.cargo}</p></div></div>
  </div>
 </section>;
 const inlandMap = countryPage && hasInlandPlanningMap(country, locale);
 const destinationMap = inlandMap || countryGateways[country]?.placement === 'route-planning'
  ? <div id={inlandMap ? 'destination-gateways' : 'destination-ports'} className="route-depth-destination-map"><CountryGatewayMap country={country} locale={locale as Language} destination={localizedDestination(country,locale)}/></div>
  : null;
 return <>{decision ? <RouteDecision decision={decision} country={country} locale={locale} photoCaptions={buyer?.photoCaptions}/> : countryPage && <RouteDecisionPhotos country={country} locale={locale} standalone/>} {hasCountryTransitPlan(country) && <CountryTransitPlanner country={country} locale={locale}/>} {hasLatinArrivalPlan(country) && <LatinArrivalPlanner country={country} locale={locale}/>}{destinationMap}{hasCountryTransitPlan(country)?<><FreightRatePreview context={country} locale={locale}/>{showPreparation && <details className="frp-existing"><summary>{countryTransitUi(locale).preparation}</summary>{content}</details>}</>:<FreightRatePreview context={country} locale={locale}>{!decision && content}</FreightRatePreview>}<MarketPreparationDepth country={country} locale={locale}/><DoorDeliveryLink locale={locale} context={country}/></>;
}
