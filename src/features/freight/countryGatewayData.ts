import australiaPorts from './candidate-markets/australiaPorts.json';
import type { Language } from '../../i18n/translations';
import { localizedPacificPort } from './locales/index.mjs';

import { localizedCountryMarket } from './candidate-markets/country-locales';
import { localizedFreightLabels } from './candidate-markets/country-locales/labels';
import { egyptCopy } from './candidate-markets/egyptCopy';
import southAfricaCopy from './candidate-markets/southAfricaCopy.json';
import eastAfricaCopy from './candidate-markets/eastAfricaCopy.json';
import sharedCopy from './candidate-markets/sharedCopy.json';
import { portMarketThaiCopy } from './candidate-markets/portMarketThaiCopy';
import {isPortMarketCountry, portMarketCopy} from './candidate-markets/portMarkets';
import {vietnamesePortMarkets} from '../vietnamese-preview/portMarkets';

type Port = readonly [name: string, chinese: string, longitude: number, latitude: number, lookup?: string];
type Bounds = [west: number, south: number, east: number, north: number];
type GatewayMap = { id: string; bounds?: Bounds; placement?: 'route-planning'; ports: readonly Port[] };

const kazakhstanLandmarks = [
 { coordinates: [80.411, 44.213], labels: ['Khorgos', '霍尔果斯', 'Хоргос'] },
 { coordinates: [82.57, 45.17], labels: ['Alashankou / Dostyk', '阿拉山口 / 多斯特克', 'Алашанькоу / Достык'] },
 { coordinates: [76.945, 43.238], labels: ['Almaty', '阿拉木图', 'Алматы'] },
 { coordinates: [71.43, 51.13], labels: ['Astana', '阿斯塔纳', 'Астана'] },
] as const;

const inlandCities = {
 moscow: {en:'Moscow', zh:'莫斯科', es:'Moscú', fr:'Moscou', ru:'Москва', ar:'موسكو', pt:'Moscou', tr:'Moskova'},
 yekaterinburg: {en:'Yekaterinburg', zh:'叶卡捷琳堡', es:'Ekaterimburgo', fr:'Iekaterinbourg', ru:'Екатеринбург', ar:'يكاترينبورغ', pt:'Ecaterimburgo', tr:'Yekaterinburg'},
 bishkek: {en:'Bishkek', zh:'比什凯克', es:'Biskek', fr:'Bichkek', ru:'Бишкек', ar:'بيشكيك', pt:'Bisqueque', tr:'Bişkek'},
 osh: {en:'Osh', zh:'奥什', es:'Osh', fr:'Och', ru:'Ош', ar:'أوش', pt:'Osh', tr:'Oş'},
 dushanbe: {en:'Dushanbe', zh:'杜尚别', es:'Dusambé', fr:'Douchanbé', ru:'Душанбе', ar:'دوشنبه', pt:'Dushanbe', tr:'Duşanbe'},
 khujand: {en:'Khujand', zh:'苦盏', es:'Juyand', fr:'Khodjent', ru:'Худжанд', ar:'خجند', pt:'Khujand', tr:'Hocent'},
 ashgabat: {en:'Ashgabat', zh:'阿什哈巴德', es:'Asjabad', fr:'Achgabat', ru:'Ашхабад', ar:'عشق آباد', pt:'Asgabate', tr:'Aşkabat'},
 turkmenabat: {en:'Türkmenabat', zh:'土库曼纳巴德', es:'Türkmenabat', fr:'Türkmenabat', ru:'Туркменабат', ar:'تركمان آباد', pt:'Türkmenabat', tr:'Türkmenabat'},
 tashkent: {en:'Tashkent', zh:'塔什干', es:'Taskent', fr:'Tachkent', ru:'Ташкент', ar:'طشقند', pt:'Tashkent', tr:'Taşkent'},
 khorgos: {en:'Khorgos', zh:'霍尔果斯', es:'Khorgos', fr:'Khorgos', ru:'Хоргос', ar:'خورغوس', pt:'Khorgos', tr:'Horgos'},
 dostyk: {en:'Alashankou / Dostyk', zh:'阿拉山口 / 多斯特克', es:'Alashankou / Dostyk', fr:'Alashankou / Dostyk', ru:'Алашанькоу / Достык', ar:'ألاشانكو / دوستيك', pt:'Alashankou / Dostyk', tr:'Alaşankou / Dostık'},
 almaty: {en:'Almaty', zh:'阿拉木图', es:'Almatý', fr:'Almaty', ru:'Алматы', ar:'ألماتي', pt:'Almaty', tr:'Almatı'},
 astana: {en:'Astana', zh:'阿斯塔纳', es:'Astaná', fr:'Astana', ru:'Астана', ar:'أستانا', pt:'Astana', tr:'Astana'},
} satisfies Record<string, Record<Language, string>>;

const inlandMapText: Record<Language, [string, string, string]> = {
 en:['Delivery cities', 'Border crossings and delivery cities', 'Approximate locations for planning. Confirm the actual crossing, transfer point and delivery address for each shipment.'],
 zh:['目的地交付城市', '边境口岸与交付城市', '点位仅供地理参考。实际通关口岸、交接点和收货地址按票确认。'],
 es:['Ciudades de entrega', 'Pasos fronterizos y ciudades de entrega', 'Ubicaciones aproximadas. Confirme el paso fronterizo, el punto de transferencia y la dirección de entrega de cada envío.'],
 fr:['Villes de livraison', 'Postes-frontières et villes de livraison', 'Emplacements approximatifs. Confirmez le poste-frontière, le point de transfert et l’adresse de livraison de chaque envoi.'],
 ru:['Города доставки', 'Погранпереходы и города доставки', 'Расположение ориентировочное. Для каждой отправки уточните погранпереход, пункт передачи груза и адрес доставки.'],
 ar:['مدن التسليم', 'المعابر الحدودية ومدن التسليم', 'المواقع تقريبية للتخطيط. أكّد المعبر الحدودي ونقطة المناولة وعنوان التسليم لكل شحنة.'],
 pt:['Cidades de entrega', 'Passagens de fronteira e cidades de entrega', 'Localizações aproximadas. Confirme a passagem de fronteira, o ponto de transferência e o endereço de entrega de cada envio.'],
 tr:['Teslimat şehirleri', 'Sınır kapıları ve teslimat şehirleri', 'Konumlar yaklaşık olarak gösterilir. Her gönderi için sınır kapısını, aktarma noktasını ve teslimat adresini teyit edin.'],
};

type InlandPoint = readonly [name: keyof typeof inlandCities, longitude: number, latitude: number];

// Destination references are city points from GeoNames and existing Kazakhstan crossing coordinates.
const inlandGateways: Record<string, { id: string; bounds?: Bounds; points: readonly InlandPoint[] }> = {
 russia: {id:'643', bounds:[27,47,67,63], points:[['moscow',37.618,55.752],['yekaterinburg',60.615,56.857]]},
 turkmenistan: {id:'795', points:[['ashgabat',58.383,37.950],['turkmenabat',63.579,39.073]]},
 kyrgyzstan: {id:'417', points:[['bishkek',74.590,42.870],['osh',72.799,40.528]]},
 tajikistan: {id:'762', points:[['dushanbe',68.779,38.536],['khujand',69.622,40.283]]},
 uzbekistan: {id:'860', points:[['tashkent',69.216,41.265]]},
 kazakhstan: {id:'398', points:kazakhstanLandmarks.map(({coordinates: [longitude, latitude]}, index) =>
  [(['khorgos', 'dostyk', 'almaty', 'astana'] as const)[index], longitude, latitude])},
};

export function hasInlandPlanningMap(country: string, locale: string) {
 // These language variants already have a dedicated destination or corridor map.
 return Object.hasOwn(inlandGateways, country)
  && !(country === 'kazakhstan' && locale === 'ru')
  && (country !== 'uzbekistan' || locale === 'pt' || locale === 'tr');
}

// Page gateways only. Terminal positions use the SMDG Terminal Code List,
// and named port areas use UN/LOCODE or the port authority's published layout.
export const countryGateways: Record<string, GatewayMap> = {
 ...Object.fromEntries(Object.entries(inlandGateways).map(([country, {id, bounds, points}]) => [
  country, {id, bounds, ports:points.map(([name, longitude, latitude]) =>
   [inlandCities[name].en, inlandCities[name].zh, longitude, latitude] as const)},
 ])),
 'new-zealand': {id:'554', bounds:[165.4,-47.6,179.9,-33.7], ports:[
  ['Auckland','奥克兰',174.779,-36.842],
  ['Tauranga','陶朗加',176.179,-37.646],
  ['Lyttelton','利特尔顿',172.718,-43.608],
 ]},
 'sri-lanka': {id:'144', bounds:[79.2,5.7,82.1,9.9], ports:[
  ['Colombo port','科伦坡港',79.845,6.951],
  ['Kandy (inland delivery)','康提（内陆交付）',80.633,7.291],
 ]},
 greece: {id:'300', bounds:[19.4,34.6,28.7,42], ports:[
  ['Piraeus container port','比雷埃夫斯集装箱港',23.588,37.952],
  ['Thessaloniki container port','塞萨洛尼基集装箱港',22.905,40.642],
 ]},
 syria: {id:'760', bounds:[34.9,32.45,40.3,36.95], ports:[
  ['Latakia port','拉塔基亚港',35.77,35.52],
  ['Tartus port','塔尔图斯港',35.874,34.913],
  ['Damascus (inland delivery)','大马士革（内陆交付）',36.291,33.514],
 ]},
 guatemala: {id:'320', bounds:[-92.4,13.35,-87.85,18.0], ports:[
  ['Puerto Quetzal','克察尔港',-90.79,13.92],
  ['Ciudad de Guatemala (entrega terrestre)','危地马拉城（陆运交付）',-90.51,14.63],
 ]},
 uganda: {id:'800', ports:[
  ['Malaba border crossing','马拉巴口岸',34.273,0.635],
  ['Kampala','坎帕拉',32.582,0.347],
  ['Entebbe International Airport (EBB)','恩德培国际机场（EBB）',32.443,0.042],
 ]},
 thailand: {id:'764', ports:[
  ['Laem Chabang','林查班',100.882,13.075,'LAEM CHABANG'],
  ['Siam Commercial Seaport','Siam Commercial Seaport（SSP）',100.877222,13.13],
  ['KLN Seaport','KLN Seaport（Kerry）',100.876667,13.138333],
 ]},
 indonesia: {id:'360', bounds:[95,-10,121,7], ports:[
  ['Jakarta · JICT (UTC1)','雅加达 · JICT（UTC1）',106.893056,-6.097778],
  ['Jakarta · NPCT1','雅加达 · NPCT1',106.92,-6.094167],
 ]},
 philippines: {id:'608', ports:[
  ['Manila North','马尼拉北港',120.955,14.607,'MANILA NORTH'],
  ['Manila South','马尼拉南港',120.966944,14.586389,'MANILA SOUTH'],
 ]},
 vietnam: {id:'704', ports:[['Ho Chi Minh City · Cat Lai','胡志明市 · 卡莱',106.791,10.759,'HOCHIMINH CAT LAI']]},
 malaysia: {id:'458', bounds:[98,0,106,7.7], ports:[
  ['Port Klang · Westports','巴生港 · 西港',101.295,2.935,'PORT KELANG WEST'],
  ['Port Klang · Northport','巴生港 · 北港',101.357222,3.037222,'PORT KELANG NORTH'],
 ]},
 egypt: {id:'818', bounds:[28.7,28.8,33.2,32.1], ports:[
  ['Alexandria','亚历山大港',29.87,31.19],
  ['El Dekheila','代盖赫莱港',29.81,31.14],
  ['Cairo','开罗',31.24,30.04],
 ]},
 'south-africa': {id:'710', ports:[
  ['Durban','德班',31.03,-29.88],
  ['Johannesburg','约翰内斯堡',28.05,-26.20],
 ]},
 kenya: {id:'404', ports:[
  ['Mombasa','蒙巴萨',39.64,-4.06],
  ['Nairobi','内罗毕',36.82,-1.29],
 ]},
 tanzania: {id:'834', ports:[
  ['Dar es Salaam','达累斯萨拉姆',39.29,-6.83],
  ['Dodoma','多多马',35.75,-6.17],
 ]},
 singapore: {id:'702', bounds:[103.56,1.16,104.11,1.49], ports:[['Singapore','新加坡',103.776667,1.283333,'SINGAPORE']]},
 japan: {id:'392', ports:[['Tokyo','东京',139.78,35.62,'TOKYO']]},
 'south-korea': {id:'410', ports:[['Busan','釜山',129.03,35.10,'BUSAN']]},
 'united-states': {id:'840', bounds:[-127,23.5,-64,50.5], ports:[
  ['Los Angeles','洛杉矶港',-118.263,33.73,'LOS ANGELES'],
  ['Long Beach','长滩港',-118.20,33.755,'LONG BEACH'],
  ['New York / New Jersey','纽约／新泽西港',-74.145,40.675,'NEW YORK / NEW JERSEY'],
  ['Savannah','萨凡纳港',-81.143,32.111,'SAVANNAH'],
  ['Houston','休斯敦港',-95.01,29.606,'HOUSTON'],
  ['Chicago','芝加哥',-87.63,41.88,'CHICAGO'],
 ]},
 canada: {id:'124', bounds:[-132,45,-114,53], ports:[['Vancouver','温哥华',-123.10,49.29,'VANCOUVER,CA']]},
 australia: {id:'036', ports:[
  ['Sydney · Port Botany','悉尼 · 博塔尼港',151.218,-33.974],
  ['Port of Melbourne','墨尔本港',144.914,-37.814],
  ['Perth via Fremantle','珀斯 · 弗里曼特尔港',115.7414,-32.0544],
 ]},
 italy: {id:'380', bounds:[6.4,40.7,14.7,46.6], ports:[
  ['Genoa','热那亚',8.95,44.4167],
  ['La Spezia','拉斯佩齐亚',9.8333,44.1],
 ]},
 morocco: {id:'504', bounds:[-10,30.5,-2.4,36.3], ports:[
  ['Tanger Med','丹吉尔地中海港',-5.50,35.89],
  ['Casablanca','卡萨布兰卡',-7.6167,33.6],
 ]},
 belgium: {id:'056', bounds:[2.35,49.35,6.5,52.0], ports:[
  ['Antwerp','安特卫普',4.4,51.22],
  ['Zeebrugge','泽布吕赫',3.2,51.33],
 ]},
 poland: {id:'616', bounds:[13.5,48.7,24.8,55.5], ports:[
  ['Gdańsk','格但斯克',18.65,54.42],
  ['Gdynia','格丁尼亚',18.55,54.5],
 ]},
 sweden: {id:'752', bounds:[10.75,54.8,18.6,60.05], ports:[
  ['Gothenburg','哥德堡',11.967,57.7],
  ['Helsingborg','赫尔辛堡',12.7,56.033],
 ]},
 turkey: {id:'792', bounds:[25.3,38.5,33,42.45], ports:[
  ['Ambarlı','安巴尔勒',28.7,40.9667],
  ['İzmit','伊兹米特',29.95,40.7833],
 ]},
 netherlands: {id:'528', ports:[['Rotterdam','鹿特丹',4.14,51.95]]},
 'united-kingdom': {id:'826', ports:[['Southampton','南安普敦',-1.44,50.91]]},
 portugal: {id:'620', bounds:[-10,36.7,-6,42.5], ports:[
  ['Sines','锡尼什',-8.875,37.95],
  ['Leixões','雷克索斯',-8.712,41.183],
 ]},
 france: {id:'250', bounds:[-5.4,41.2,9.8,51.5], ports:[['Le Havre','勒阿弗尔',0.16,49.48]]},
 spain: {id:'724', bounds:[-10,35.4,4.5,44.2], ports:[
  ['Valencia','瓦伦西亚',-0.32,39.44],
  ['Barcelona','巴塞罗那',2.148333,41.309722],
 ]},
 germany: {id:'276', ports:[['Hamburg','汉堡',9.92,53.52]]},
 colombia: {id:'170', ports:[['Cartagena · SPRC','卡塔赫纳 · SPRC',-75.534167,10.405833],['Cartagena · Contecar','卡塔赫纳 · Contecar',-75.51,10.376389]]},
 panama: {id:'591', ports:[['Balboa','巴尔博亚',-79.567,8.957],['Cristóbal','克里斯托瓦尔',-79.90,9.35]]},
 'costa-rica': {id:'188', ports:[['Caldera','卡尔德拉',-84.72,9.91],['Moín','莫因',-83.10,10.02]]},
 'ivory-coast': {id:'384', ports:[['Abidjan','阿比让',-4.0167,5.3333]]},
 senegal: {id:'686', ports:[['Dakar','达喀尔',-17.43,14.67]]},
 togo: {id:'768', ports:[['Lomé','洛美',1.28,6.14]]},
 benin: {id:'204', ports:[['Cotonou','科托努',2.44,6.35]]},
 cameroon: {id:'120', ports:[['Douala','杜阿拉',9.69,4.04]]},
 nigeria: {id:'566', ports:[['Apapa','阿帕帕',3.365,6.44],['Tin Can Island','廷坎岛',3.34,6.44]]},
 'saudi-arabia': {id:'682', placement:'route-planning', ports:[
  ['Jeddah','吉达',39.1667,21.4667],
  ['Dammam','达曼',50.208,26.498],
 ]},
 uae: {id:'784', placement:'route-planning', ports:[
  ['Jebel Ali','杰贝阿里',55.027,24.985],
  ['Khalifa Port','哈利法港',54.649444,24.8075],
 ]},
 kuwait: {id:'414', placement:'route-planning', ports:[
  ['Shuwaikh','舒韦赫',47.9333,29.35],
  ['Shuaiba','舒艾巴',48.154639,29.045833],
 ]},
 bahrain: {id:'048', bounds:[50.33,25.91,50.8,26.34], placement:'route-planning', ports:[
  ['Khalifa Bin Salman Port','哈利法·本·萨勒曼港',50.713333,26.185],
 ]},
 mexico: {id:'484', placement:'route-planning', ports:[
  ['Manzanillo','曼萨尼约',-104.3025,19.084722],
  ['Lázaro Cárdenas','拉萨罗卡德纳斯',-102.172778,17.974444],
 ]},
 brazil: {id:'076', bounds:[-56,-31,-30,-5], placement:'route-planning', ports:[
  ['Santos','桑托斯',-46.3167,-23.9333],
  ['Paranaguá','巴拉那瓜',-48.51,-25.50],
  ['Itajaí','伊塔雅伊',-48.66,-26.90],
  ['Navegantes','纳维根特斯',-48.662778,-26.896389],
  ['Suape','苏阿佩',-34.9675,-8.393056],
  ['Rio de Janeiro','里约热内卢',-43.207,-22.878],
 ]},
 argentina: {id:'032', bounds:[-65,-39,-53,-28], placement:'route-planning', ports:[
  ['Buenos Aires','布宜诺斯艾利斯',-58.36,-34.58],
 ]},
 chile: {id:'152', bounds:[-75,-38,-67,-28], placement:'route-planning', ports:[
  ['San Antonio','圣安东尼奥',-71.616667,-33.591667],
  ['Valparaíso','瓦尔帕莱索',-71.625833,-33.036944],
 ]},
 peru: {id:'604', ports:[['Callao','卡亚俄',-77.147,-12.055],['Chancay','钱凯',-77.27,-11.57]]},
};

const mapText: Record<Language, [string, string]> = {
 en:['Destination ports','Port locations are approximate. Confirm the terminal and charges for each shipment.'],
 zh:['目的地港口','港口位置为地理参考，实际卸货码头和费用按票确认。'],
 es:['Puertos de destino','Ubicaciones aproximadas. Confirme la terminal y los gastos de cada envío.'],
 fr:['Ports de destination','Positions approximatives. Confirmez le terminal et les frais pour chaque envoi.'],
 ru:['Порты назначения','Расположение портов ориентировочное. Уточните терминал и расходы для каждой отправки.'],
 ar:['موانئ الوجهة','مواقع الموانئ تقريبية. أكّد محطة التفريغ والتكاليف لكل شحنة.'],
 pt:['Portos de destino','Localização aproximada. Confirme o terminal e os custos de cada embarque.'],
 tr:['Varış limanları','Liman konumları yaklaşıktır. Terminali ve ücretleri her sevkiyat için doğrulayın.'],
};

const usMapText: Record<Language, [string, string]> = {
 en:['Ports and inland delivery','Chicago marks an inland delivery example. Confirm the actual discharge terminal or rail ramp when quoting.'],
 zh:['海港与内陆交付点','芝加哥是内陆交付示例。询价时确认实际卸货码头或铁路站。'],
 es:['Puertos y entrega interior','Chicago es un ejemplo interior. Confirme la terminal de descarga o de tren al cotizar.'],
 fr:['Ports et livraison intérieure','Chicago est un exemple intérieur. Confirmez le terminal maritime ou ferroviaire au devis.'],
 ru:['Порты и внутренняя доставка','Чикаго — пример внутреннего пункта. Уточните терминал выгрузки или станцию при запросе цены.'],
 ar:['الموانئ والتسليم الداخلي','شيكاغو مثال داخلي. أكد محطة التفريغ أو محطة القطار عند طلب السعر.'],
 pt:['Portos e entrega no interior','Chicago é um exemplo de entrega interna. Confirme o terminal marítimo ou ferroviário na cotação.'],
 tr:['Limanlar ve iç bölge teslimi','Chicago bir iç bölge örneğidir. Teklifte boşaltma ya da demiryolu terminalini doğrulayın.'],
};

const thaiGatewayNames: Record<string, readonly string[]> = {
 kyrgyzstan: ['บิชเคก', 'ออช'],
 tajikistan: ['ดูชานเบ', 'คูจันด์'],
 thailand: ['ท่าเรือแหลมฉบัง', 'ท่าเรือสยามคอมเมอร์เชียล (SSP)', 'ท่าเรือ KLN (Kerry)'],
 egypt: egyptCopy.th.places,
 guatemala: ['ท่าเรือเกตซัล', 'กัวเตมาลาซิตี (ส่งทางบก)'],
 'new-zealand': ['ออกแลนด์', 'ทอรังกา', 'ลิตเทลตัน'],
 greece: ['ท่าเรือไพรีอัส', 'ท่าเรือเทสซาโลนีกี'],
 'sri-lanka': ['ท่าเรือโคลัมโบ', 'แคนดี (ส่งต่อทางบก)'],
 uganda: ['ด่านมาลาบา', 'กัมปาลา', 'สนามบินนานาชาติเอนเทบเบ (EBB)'],
 syria: ['ท่าเรือลาตาเกีย', 'ท่าเรือทาร์ทูส', 'ดามัสกัส (ส่งต่อทางบก)'],
};

export function countryGatewayLabels(country: string, language: Language | 'th' | 'vi') {
 if (language === 'vi' && country === 'vietnam') {
  return {
   title: 'Cảng và đầu mối nhận hàng',
   note: 'Vị trí trên bản đồ dùng để tham khảo. Xác nhận bến dỡ hàng và điểm nhận theo từng chuyến.',
   ports: countryGateways.vietnam.ports.map(([name, , longitude, latitude]) => ({
    name: /CAT LAI/i.test(name) ? 'Cảng Cát Lái' : /VUNG TAU/i.test(name) ? 'Vũng Tàu' : name,
    coordinates: [longitude, latitude] as [number, number],
   })),
  };
 }
 if (country === 'australia' && language !== 'en' && language !== 'zh') {
  const [title, note] = language === 'vi'
   ? ['Cảng và điểm giao hàng','Vị trí gần đúng. Xác nhận bến và địa chỉ giao theo từng lô.']
   : language === 'th' ? ['ท่าเรือและจุดรับสินค้า','ตำแหน่งโดยประมาณ โปรดยืนยันท่าเรือและที่อยู่จัดส่งก่อนจอง']
   : mapText[language];
  return {title, note, ports:countryGateways.australia.ports.map(([, , x, y], i) => ({
   name: australiaPorts[language][i], coordinates: [x,y] as [number,number],
  }))};
 }
 const thaiNames = isPortMarketCountry(country) ? portMarketThaiCopy[country].ports
  : Object.hasOwn(thaiGatewayNames,country) ? thaiGatewayNames[country] : undefined;
 if (language === 'th' && thaiNames) {
  const inland = Object.hasOwn(inlandGateways, country);
  return {
   title: inland ? 'เมืองปลายทาง' : country === 'uganda' ? 'ด่าน เมืองปลายทาง และสนามบิน' : 'ท่าเรือและจุดรับสินค้า',
   note: inland
    ? 'ตำแหน่งโดยประมาณ โปรดยืนยันด่าน จุดเปลี่ยนรถ และที่อยู่รับสินค้าก่อนจอง'
    : 'ตำแหน่งโดยประมาณสำหรับวางแผน โปรดยืนยันท่าเทียบเรือและที่อยู่ส่งมอบตามการจองจริง',
   ports: countryGateways[country].ports.map(([name, , longitude, latitude], index) => ({
    name: thaiNames[index] ?? name, coordinates: [longitude, latitude] as [number, number],
   })),
  };
 }
 if (language === 'vi') {
  const names: Record<string, readonly string[]> = {
   canada: ['Cảng Vancouver'],
   egypt: ['Cảng Alexandria', 'Cảng El Dekheila', 'Cairo'],
   guatemala: ['Cảng Puerto Quetzal', 'Thành phố Guatemala (giao đường bộ)'],
   greece: ['Cảng Piraeus', 'Cảng Thessaloniki'],
   france: ['Cảng Le Havre'],
   indonesia: ['Jakarta · JICT (UTC1)', 'Jakarta · NPCT1'],
   japan: ['Cảng Tokyo'],
   malaysia: ['Port Klang · Westports', 'Port Klang · Northport'],
   netherlands: ['Cảng Rotterdam'],
   'new-zealand': ['Cảng Auckland', 'Cảng Tauranga', 'Cảng Lyttelton'],
   portugal: ['Cảng Sines', 'Cảng Leixões', 'Lisbon'],
   philippines: ['Manila North', 'Manila South'],
   singapore: ['Cảng Singapore'],
   'south-korea': ['Cảng Busan'],
   'sri-lanka': ['Cảng Colombo', 'Kandy (giao đường bộ)'],
   syria: ['Cảng Latakia', 'Cảng Tartus', 'Damascus (giao đường bộ)'],
   uganda: ['Cửa khẩu Malaba', 'Kampala', 'Sân bay quốc tế Entebbe (EBB)'],
   'united-kingdom': ['Cảng Southampton'],
  };
  if (Object.hasOwn(inlandGateways,country)) {
   return {
    title: country === 'kazakhstan' ? 'Cửa khẩu và thành phố giao hàng' : 'Thành phố giao hàng',
    note: 'Vị trí gần đúng để tham khảo. Xác nhận cửa khẩu, nơi sang hàng và địa chỉ nhận theo từng lô.',
    ports: inlandGateways[country].points.map(([name,longitude,latitude]) => ({name:inlandCities[name].en,coordinates:[longitude,latitude] as [number,number]})),
   };
  }
  return {
   title: country === 'uganda' ? 'Cửa khẩu, thành phố nhận và sân bay' : 'Cảng và điểm giao hàng',
   note: 'Vị trí gần đúng để tham khảo. Xác nhận bến và nơi bàn giao theo từng lô.',
   ports: countryGateways[country].ports.map(([name, , longitude, latitude], index) => ({
    name: (isPortMarketCountry(country) ? vietnamesePortMarkets[country].ports[index] : names[country]?.[index]) ?? name, coordinates: [longitude, latitude] as [number, number],
   })),
  };
 }
 const locale = language === 'th' ? 'en' : language;
 if (country === 'kazakhstan' && locale === 'ru') {
  return {
   title: 'Погранпереходы и города доставки',
   note: 'Переход и место выдачи уточняются для каждой отправки.',
   ports: kazakhstanLandmarks.map(({ coordinates: [longitude, latitude], labels: [, , ru] }) => ({
    name: ru, coordinates: [longitude, latitude] as [number, number],
   })),
  };
 }
 const inland = inlandGateways[country];
 if (inland) {
  const [cityTitle, borderTitle, note] = inlandMapText[locale];
  return {
   title: country === 'kazakhstan' ? borderTitle : cityTitle,
   note,
   ports: inland.points.map(([name, longitude, latitude]) => ({
    name: inlandCities[name][locale], coordinates: [longitude, latitude] as [number, number],
   })),
  };
 }
 const localized = localizedCountryMarket(country, locale);
 if (localized) {
  const {mapTitle, mapNote} = localizedFreightLabels[locale];
  return {
   title: mapTitle,
   note: mapNote,
   ports: countryGateways[country].ports.map(([, , longitude, latitude], i) => ({
    name: localized.copy.places[i],
    coordinates: [longitude, latitude] as [number, number],
   })),
  };
 }
 if (country === 'egypt') {
  const c = egyptCopy[locale === 'ar' ? 'ar' : 'en'];
  return {
   title: c.mapTitle,
   note: c.mapNote,
   ports: countryGateways[country].ports.map(([name, , longitude, latitude], i) => ({
    name: c.places[i] ?? name,
    coordinates: [longitude, latitude] as [number, number],
   })),
  };
 }
 if (country === 'south-africa') {
  const c = southAfricaCopy[locale];
  return {
   title: c.mapTitle,
   note: c.mapNote,
   ports: countryGateways[country].ports.map(([, , longitude, latitude], i) => ({
    name: i === 0 ? c.durban : c.johannesburg,
    coordinates: [longitude, latitude] as [number, number],
   })),
  };
 }
 if (country === 'kenya' || country === 'tanzania') {
  const c = eastAfricaCopy[country][locale];
  return {
   title: sharedCopy[locale].arrivalLink,
   note: c.summary,
   ports: countryGateways[country].ports.map(([, , longitude, latitude], i) => ({
    name: i === 0 ? c.port : c.inland,
    coordinates: [longitude, latitude] as [number, number],
   })),
  };
 }
 const ugandaMapText = locale === 'zh'
  ? ['口岸、交付城市与机场', '点位供地理参考。实际过境口岸、交接货站和收货地址按票确认。']
  : ['Border, delivery city and airport', 'Locations are for planning. Confirm the crossing, handover depot and delivery address for the shipment.'];
 const portAndInlandText = locale === 'zh'
  ? ['港口与内陆交付点', '点位供地理参考。实际卸货港和交付地址按票核对。']
  : ['Ports and inland delivery', 'Locations are approximate. Confirm the actual discharge port and delivery address for each shipment.'];
 const [title, note] = country === 'syria' || country === 'sri-lanka' ? portAndInlandText
  : country === 'guatemala' && locale === 'es'
  ? ['Puerto y ciudad de entrega', 'Ubicaciones de referencia. Confirme la terminal y la dirección de entrega al cotizar.']
  : country === 'uganda' ? ugandaMapText : (country === 'united-states' ? usMapText : mapText)[locale];
 const ports = countryGateways[country].ports.map(([name, chinese, longitude, latitude, lookup], i) => ({
  name: isPortMarketCountry(country)
   ? portMarketCopy[country][locale].ports[i]
   : (lookup && localizedPacificPort(lookup, locale)) || (locale === 'zh' ? chinese : name),
  coordinates: [longitude, latitude] as [number, number],
 }));
 return {title, note, ports};
}
