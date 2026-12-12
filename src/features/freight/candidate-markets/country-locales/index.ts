import { vietnameseFreightMarketCopy } from '../../../vietnamese-preview/freightMarkets';
import type { Language } from '../../../../i18n/translations';
import { beirutSchedule, syriaPhotoSource, syriaSources } from '../syriaCopy';
import { egyptLocales } from './egypt';
import { egyptPlanningLocale } from '../egyptPlanningLocales';
import { guatemalaLocales } from './guatemala';
import { newZealandLocales } from './newZealand';
import { syriaLocales } from './syria';
import { ugandaLocales } from './uganda';
import type { CountryFreightLocales } from './types';

const photo = {
 consolidation: {src:'/images/freight/route-photo-stories/ar-consolidation-760.webp'},
 scan: {src:'/images/operations/warehouse-barcode-scan-candid-v1.webp'},
 load: {src:'/images/operations/container-loading-forklift-wide-v1.webp'},
 receiving: {src:'/images/operations/warehouse-receiving-count-candid-v1.webp'},
 crate: {src:'/images/operations/equipment-crate-blocking-anonymized.webp'},
 uganda: {src:'/images/freight/uganda/container-unloading.webp'},
 auckland: {
  src:'/images/freight/new-zealand/auckland-fergusson-wharf.webp',
  credit: {url:'https://commons.wikimedia.org/wiki/File:Ports_of_Auckland_Fergusson_Wharf.jpg', label:'Ingolfson · Wikimedia Commons'},
 },
 latakia: {
  src:'/images/freight/syria/latakia-harbour.webp',
  credit: {url:syriaPhotoSource, label:'فادي شاهين · Wikimedia Commons'},
 },
};

type Reference = readonly [label: string, href: string, language?: string];
type CountryLocaleConfig = {
 iso: string;
 copy: CountryFreightLocales;
 routes: readonly {id: string; places: readonly number[]; source?: 'air_freight'}[];
 photos: readonly (keyof typeof photo)[];
 sources: readonly Reference[];
};

const countryLocales: Readonly<Record<string, CountryLocaleConfig>> = {
 egypt: {
  iso:'EG', copy:egyptLocales,
  routes:[{id:'alexandria', places:[0,1]}, {id:'cairo', places:[2]}],
  photos:['consolidation','scan','load'],
  sources:[
   ['Nafeza · ACI', 'https://www.nafeza.gov.eg/en/faq/What%20is%20the%20Freight%20forwarder%20role%20in%20ACI%20process%20%3F/153','en'],
   ['DDNZ · LCL / ACID','/ar/blog/china-egypt-lcl-cost-acid/','ar'],
  ],
 },
 guatemala: {
  iso:'GT', copy:guatemalaLocales,
  routes:[{id:'puerto-quetzal', places:[0]}, {id:'guatemala-city', places:[1]}],
  photos:['scan','receiving','load'],
  sources:[
   ['SAT · RECAUCA','https://portal.sat.gob.gt/portal/descarga/1895/legislacion-aduanera/18352/recauca-iv-resolucion-224-2008-comieco-xlix.pdf','es'],
   ['APM Terminals · Puerto Quetzal','https://akamai.apmterminals.com/es/puerto-quetzal/about/our-terminal','es'],
  ],
 },
 uganda: {
  iso:'UG', copy:ugandaLocales,
  routes:[{id:'kampala-depot', places:[1]}, {id:'kampala-door', places:[1]}, {id:'entebbe', places:[2], source:'air_freight'}],
  photos:['scan','load','uganda'],
  sources:[
   ['NCTTCA · Northern Corridor','https://www.ttcanc.org/corridor-infrastructure/road-network/','en'],
   ['URA · Groupage','https://ura.go.ug/storage/2026/11/Groupage-Cargo-booklet.pdf','en'],
   ['UCAA · EBB','https://caa.go.ug/entebbe-international-airport/','en'],
  ],
 },
 'new-zealand': {
  iso:'NZ', copy:newZealandLocales,
  routes:[{id:'auckland', places:[0]}, {id:'tauranga', places:[1]}, {id:'lyttelton', places:[2]}],
  photos:['auckland','crate','receiving'],
  sources:[
   ['MPI · 1','https://www.mpi.govt.nz/import/border-clearance/containers-and-cargo-border-clearance/steps-to-importing-containers-and-cargo','en'],
   ['MPI · ISPM 15','https://www.mpi.govt.nz/import/forest-products/importing-wood-packaging-and-ispm-15-material/steps-to-importing-wood-packaging','en'],
   ['Port of Tauranga · MetroPort','https://www.port-tauranga.co.nz/about-port-of-tauranga/our-business/our-business-our-national-network/metroport-auckland/','en'],
   ['LPC · Lyttelton','https://www.lpc.co.nz/customer-portal/container-terminal/','en'],
  ],
 },
 syria: {
  iso:'SY', copy:syriaLocales,
  routes:[{id:'latakia', places:[0]}, {id:'tartus', places:[1]}, {id:'damascus', places:[2]}],
  photos:['latakia','load','scan'],
  sources:[['CMA CGM · SYLTK',syriaSources[0],'en'], ['DP World · Tartus',syriaSources[1],'en']],
 },
};

export function localizedCountryMarket(country: string, locale: Language | 'vi') {
 const market = countryLocales[country];
 const copy = locale === 'vi' ? vietnameseFreightMarketCopy[country] : market?.copy[locale];
 if (!copy) return undefined;
 if (!market) return undefined;
 const language = locale === 'zh' ? 'zh-CN' : locale;
 const name = new Intl.DisplayNames(language, {type:'region'}).of(market.iso) ?? market.iso;
 const planning = country === 'egypt' ? egyptPlanningLocale(locale) : undefined;
 return {
  copy: planning ? {...copy, ...planning.hero} : copy,
  search: planning?.search,
  name,
  routes:market.routes,
  photos:market.photos,
  sources:market.sources,
 };
}

export const localizedFreightPhotos = photo;
export const syriaTransitReference: Reference = ['CMA CGM · PALMYRA', beirutSchedule, 'en'];

export const localizedRegionName = {
 'middle-east': {en:'Middle East freight',zh:'中东货运',ru:'Перевозки на Ближний Восток',fr:'Fret vers le Moyen-Orient',es:'Transporte a Oriente Medio',ar:'الشحن إلى الشرق الأوسط',pt:'Frete para o Oriente Médio',tr:'Orta Doğu taşımacılığı'},
 'central-america': {en:'Central America',zh:'中美洲',ru:'Центральная Америка',fr:'Amérique centrale',es:'América Central',ar:'أمريكا الوسطى',pt:'América Central',tr:'Orta Amerika'},
} satisfies Record<string, Record<Language,string>>;
