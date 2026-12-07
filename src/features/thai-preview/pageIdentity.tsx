import {filmGuideKind,filmGuideMeta,filmGuideText} from '../film-guide/copy';
import {mobileMetadata} from '../mobile-sourcing/seo.mjs';
import {mobilePageForPath} from '../mobile-sourcing/routes.mjs';
import {copyFor as mobileCopyFor} from '../mobile-sourcing/catalog.mjs';
import {ui as mobileUI} from '../mobile-sourcing/locales.mjs';
import {phoneCopy, PHONE_PRODUCT_IDS} from '../screen-protectors/localization.mjs';
import {outdoorMetadata,powerGuideMetadata} from '../outdoor-sourcing/seo.mjs';
import powerCatalogue from '../portable-power-catalogue/catalogue.json';
import powerCopy from '../portable-power-catalogue/th.json';
import {acProducts} from '../outdoor-sourcing/ac-catalog.mjs';
import {fridgeProducts} from '../outdoor-sourcing/fridge-catalog.mjs';
import coolingCopy from '../outdoor-sourcing/locales/th.json';
import { buyerGuideForPath, buyerLocales, buyerMeta, buyerGroupPath } from '../buyer-guides/data.mjs';
import { thaiNewMarketCopy } from '../freight/new-markets/thaiCopy';
import { getInductionPage, inductionPageSchema } from '../commercial-kitchen/data/inductionPage.mjs';
import { cookingSelectionGroup, getCookingSelectionPage, cookingSelectionSchema } from '../commercial-kitchen/data/cookingSelectionPages.mjs';
import { categoryMeta as kitchenCategoryMeta, translatedCategorySchema } from '../commercial-kitchen/categoryLocalization';
import { kitchenCategories } from '../commercial-kitchen/data/categories.mjs';
import { merchandisingMetadata } from '../refrigeration/MerchandisingContent';
import { merchandisingPages } from '../refrigeration/merchandisingModels.mjs';
import { refrigerationMeta, refrigerationCopy } from '../refrigeration/copy';
import refrigerationMerchandisingCopy from '../refrigeration/merchandising-copy.json';
import { coffeeMeta, coffeeCopy } from '../coffee/data.mjs';
import { getLocalizedKitchenMetadata } from '../commercial-kitchen/data/localization.mjs';
import { packageMeta, packageCopy } from '../commercial-kitchen/packageLocalization';
import { audioMeta } from '../audio/copy';
import { audioCategoryMeta, audioCategorySchema, categoryCopy, categoryIndex } from '../audio/categories';
import { seriesCopy, seriesListItems, seriesModels } from '../product-series/models.mjs';
import bicycleCatalogue from '../electric-bicycles/catalogue.json';
import bicycleCopy from '../electric-bicycles/locales.json';
import storageCatalogue from '../home-storage/catalogue.json';
import storageCopy from '../home-storage/locales.json';
import { ARTICLE_SITE_URL } from '../../lib/notionArticleRouting';
import { foodLocales, localizedFoodPage, localizedFoodMeta, localizedFoodSchema } from '../food-processing/localization';
import { thaiOverviewCopy } from '../overview/locales/th';
import { coastalThaiCopy } from '../freight/candidate-markets/coastalMarketCopy';
import { portMarketThaiCopy } from '../freight/candidate-markets/portMarketThaiCopy';
import { egyptCopy } from '../freight/candidate-markets/egyptCopy';
import { guatemalaThaiCopy } from '../freight/candidate-markets/guatemalaCopy';
import { ugandaCopy } from '../freight/candidate-markets/ugandaCopy';
import { syriaCopy } from '../freight/candidate-markets/syriaCopy';
import { newZealandCopy } from '../freight/candidate-markets/newZealandCopy';
import { thaiWorkflow } from '../sourcing-services/thaiWorkflow';
import { thaiAboutCopy } from '../company-identity/thaiCompanyCopy';
import { thaiDdpHeroCopy } from '../freight/locales/ddp-th';
import { seaServiceFrontCopy } from '../freight/seaServiceFrontCopy';
import { lclInternationalCopy } from '../freight/lclInternationalCopy';
import { dgInternationalCopy } from '../freight/dgInternationalCopy';
import { thaiModernFreightCopy } from '../freight/locales/modern-th';
import { thaiServiceMetadata } from '../sourcing-services/thaiCopy';
import { thaiSearchCopy } from './copy';
import { thaiCalculatorMeta } from '../screen-protectors/locales/calculator-th.mjs';
import tricycles from '../electric-tricycles/catalogue.json';
import utilityVehicles from '../electric-utility-vehicles/catalogue.json';
import { tricycleThai,utilityThai } from '../electric-mobility/utility-th';
import scooterCatalogue from '../electric-mobility/catalogue.json';
import sparePartsCatalogue from '../electric-mobility/parts-catalogue.json';
import { partName, partsMetadata } from '../electric-mobility/parts-i18n';
import { scooterThai } from '../electric-mobility/scooters-th';
import { thaiRouteCountries } from '../freight/candidate-markets/thaiRouteCountries';
import { thaiRegionHandover } from '../freight/thaiRegionHandover';
import { gulfCountriesThai } from '../freight/gulfCountriesThai';
import { latinCountriesThai } from '../freight/latinCountriesThai';
import { thaiMarketStories } from '../freight/market-locales/th';
import { usedGoodsThaiDestinations } from '../freight/usedGoodsThai';
import { thaiCentralAsiaCountries } from '../freight/thaiCentralAsiaCountries';
import { thaiOtherRegions } from '../freight/thaiOtherRegions';
import { thaiWestAfrica } from '../freight/thaiWestAfrica';
import { thaiCentralAsia } from '../freight/thaiCentralAsia';
import { thaiEuropeRegion } from '../freight/thaiEuropeRegion';
import { thaiFoodRoot, thaiKitchenPackageRoot, thaiPortMarketRoutes, thaiGulfRoutes, thaiLatinRoutes, thaiEditorialMarketRoutes, thaiUsedGoodsRoutes, thaiLandCountryRoutes, thaiRouteCountryRoutes, thaiRegionRoutes, thaiPreviewBasePath, thaiPreviewDestination, thaiRoutes, thaiServiceKind } from './routes.mjs';

const labels = {
  home: 'หน้าแรก',
  sourcing: 'บริการจัดซื้อจากจีน',
  freight: 'ขนส่งจากจีนมาไทย',
  quote: 'ขอใบเสนอราคา',
  products: 'สินค้าและ OEM',
  insights: 'บทความและคู่มือ',
};

export const thaiSourcingMeta = {
  title: 'บริการจัดซื้อจากจีน หาโรงงาน ตรวจสินค้า และรวมสินค้า | DDNZ',
  description: 'บริการจัดซื้อสินค้าจากจีน เปรียบเทียบราคาโรงงาน สั่งผลิต OEM ตรวจสินค้าก่อนส่ง และรวมสินค้าจากหลายโรงงานเพื่อส่งออก',
};

export const thaiInsightsMeta = {
  title: 'คู่มือสั่งสินค้าจากจีน ตรวจสินค้า และวางแผนขนส่ง | DDNZ',
  description: 'ค้นหาบทความเรื่องหาโรงงานจีน เทียบราคา ตรวจสินค้าก่อนส่ง รวมสินค้า และวางแผนขนส่ง เลือกอ่านตามหัวข้อและภาษาต้นฉบับ',
};

const specialize = {
  [thaiRoutes.ddp]: { crumb: 'ส่งถึงที่แบบ DDP', title: thaiDdpHeroCopy.title, description: thaiDdpHeroCopy.description },
  [thaiRoutes.sea]: { crumb: 'ขนส่งทางเรือเต็มตู้', title: seaServiceFrontCopy.th.searchTitle, description: seaServiceFrontCopy.th.description },
  [thaiRoutes.lcl]: { crumb: 'ขนส่งทางเรือไม่เต็มตู้', title: lclInternationalCopy.th.title, description: lclInternationalCopy.th.intro },
  [thaiRoutes.dangerous]: { crumb: 'ขนส่งสินค้าอันตราย', title: dgInternationalCopy.th.title, description: dgInternationalCopy.th.intro },
};

const regionalFreight = Object.fromEntries(Object.entries({...thaiRegionHandover,...thaiOtherRegions,'west-africa':thaiWestAfrica,europe:thaiEuropeRegion,'central-asia':thaiCentralAsia}).map(([slug, copy]) => [
  thaiRegionRoutes[slug],
  { crumb: copy.name, title: copy.title + ' | DDNZ Global', description: copy.description },
]));

const countries = {
  ...Object.fromEntries(Object.entries(thaiRouteCountries).map(([slug,copy])=>[
    thaiRouteCountryRoutes[slug], {name:copy.name,title:copy.title,searchTitle:copy.title+' | DDNZ Global',description:copy.intro},
  ])),
  ...Object.fromEntries(Object.entries(thaiCentralAsiaCountries).map(([slug,copy])=>[
    thaiLandCountryRoutes[slug], {name:copy.name,title:copy.title,searchTitle:copy.title+' | DDNZ Global',description:copy.intro},
  ])),
  ...Object.fromEntries(Object.entries(usedGoodsThaiDestinations).map(([slug,copy])=>[
    thaiUsedGoodsRoutes[slug], {name:copy.name,title:copy.title,searchTitle:copy.title+' | DDNZ Global',description:copy.intro},
  ])),
  ...Object.fromEntries(Object.entries(thaiEditorialMarketRoutes).map(([slug,route])=>{
    const c=thaiMarketStories[slug as keyof typeof thaiEditorialMarketRoutes];
    return [route,{name:c.country,title:c.heading,searchTitle:c.title,description:c.desc}];
  })),
  ...Object.fromEntries(Object.entries(latinCountriesThai).map(([slug,copy])=>[
    thaiLatinRoutes[slug], {name:copy.name,title:copy.title,searchTitle:copy.title+' | DDNZ Global',description:copy.intro},
  ])),
  ...Object.fromEntries(Object.entries(gulfCountriesThai).map(([slug,copy])=>[
    thaiGulfRoutes[slug], {name:copy.name,title:copy.title,searchTitle:copy.title+' | DDNZ Global',description:copy.intro},
  ])),
  [thaiRoutes.egypt]: egyptCopy.th,
  [thaiRoutes.guatemala]: guatemalaThaiCopy,
  [thaiRoutes.newZealand]: newZealandCopy.th,
  [thaiRoutes.greece]: coastalThaiCopy.greece,
  [thaiRoutes.sriLanka]: coastalThaiCopy['sri-lanka'],
  [thaiRoutes.uganda]: ugandaCopy.th,
  [thaiRoutes.syria]: syriaCopy.th,
  ...Object.fromEntries(Object.entries(thaiNewMarketCopy).map(([slug, copy]) => [
    thaiRoutes[slug],
    {name: copy.name, title: copy.title, searchTitle: copy.title + ' | DDNZ Global', description: copy.intro},
  ])),
  ...Object.fromEntries(Object.entries(portMarketThaiCopy).map(([country, copy]) => [
    thaiPortMarketRoutes[country],
    {name: copy.name, title: copy.title, searchTitle: copy.title + ' | DDNZ Global', description: copy.intro},
  ])),
};

const thaiPartsMeta = partsMetadata('th');
const equipmentPages = {
  [thaiRoutes.tricycles]: {copy:tricycleThai,models:tricycles.map((model,i)=>[model.code,tricycleThai.names[i]])},
  [thaiRoutes.utilityVehicles]: {copy:utilityThai,models:utilityVehicles.map((model,i)=>[model.code,utilityThai.names[i]])},
  [thaiRoutes.scooters]: {copy:scooterThai,models:scooterCatalogue.map((model,i)=>[model.code,scooterThai.names[i]])},
  [thaiRoutes.scooterParts]: {
    copy:{heading:'อะไหล่สกู๊ตเตอร์ไฟฟ้า',title:thaiPartsMeta.title,summary:thaiPartsMeta.desc},
    models:sparePartsCatalogue.map(part=>[part.slug,part.id+' · '+partName(part,'th')]),
  },
  [thaiRoutes.portablePower]: {
    copy: powerCopy,
    models: powerCatalogue.map((model, index) => [model.code, powerCopy.names[index]]),
  },
  [thaiRoutes.bicycles]: {
    copy: bicycleCopy.th,
    models: bicycleCatalogue.map((model, index) => [model.code, bicycleCopy.th.names[index]]),
  },
  [thaiRoutes.homeStorage]: {
    copy: storageCopy.th,
    models: storageCatalogue.map((model, index) => [model.code, storageCopy.th.products[index][0]]),
  },
};

const coolingPages = {
  [thaiRoutes.portableAc]: {
    kind: 'ac', crumb: coolingCopy.ac,
    title: coolingCopy.acTitle + ' | DDNZ',
    description: 'เทียบแอร์พกพาสำหรับเต็นท์และรถบ้าน SOG-1, SOG-2, IOG-1+ เลือกไฟ 110/220 V และโหมดเย็นหรือเย็น–ร้อน เริ่ม 20 เครื่องต่อสเปก',
    models: acProducts,
  },
  [thaiRoutes.portableFridge]: {
    kind: 'fridge', crumb: coolingCopy.fridge,
    title: coolingCopy.fridgeTitle + ' | DDNZ',
    description: 'เปรียบเทียบตู้เย็นรถยนต์ 12/24 V แบบคอมเพรสเซอร์ 15–100 ลิตร รุ่นสองช่อง รุ่นอะลูมิเนียม และราคา UOG-30 ตามจำนวนสั่ง',
    models: fridgeProducts,
  },
};

export function thaiPageIdentity(route: string) {
  const kind = thaiServiceKind(route) as keyof typeof thaiServiceMetadata | undefined;
  const service = kind ? thaiServiceMetadata[kind] : undefined;
  const content = {
    [thaiRoutes.home]: { crumb: labels.home, meta: thaiSearchCopy.home },
    [thaiRoutes.quote]: { crumb: labels.quote, meta: thaiSearchCopy.quote },
    [thaiRoutes.freight]: { crumb: labels.freight, meta: thaiSearchCopy.freight },
    [thaiRoutes.sourcing]: { crumb: labels.sourcing, meta: thaiSourcingMeta },
    [thaiRoutes.products]: { crumb: labels.products, meta: { title: thaiOverviewCopy.productsMetaTitle, description: thaiOverviewCopy.productsIntro } },
    [thaiRoutes.insights]: { crumb: labels.insights, meta: thaiInsightsMeta },
    [thaiRoutes.about]: { crumb: thaiAboutCopy.nav, meta: thaiAboutCopy },
    [thaiRoutes.workflow]: { crumb: thaiWorkflow.eyebrow, meta: { title: thaiWorkflow.seoTitle, description: thaiWorkflow.seoDescription } },
  }[route];
  const relative = route.slice(4, -1);
  const freightService = Object.hasOwn(thaiModernFreightCopy, relative) ? relative as keyof typeof thaiModernFreightCopy : undefined;
  const special = specialize[route];
  const freightCopy = freightService ? thaiModernFreightCopy[freightService] : undefined;
  const country = countries[route];
  const region = regionalFreight[route];
  const equipment = equipmentPages[route];
  const cooling = coolingPages[route];
  const food = route.startsWith(thaiFoodRoot) ? localizedFoodPage(thaiPreviewBasePath(route), 'th') : null;
  const audioIndex = categoryIndex(route);
  const audio = route === thaiRoutes.audio
    ? { crumb: categoryCopy.th.ui[0], ...audioMeta('th') }
    : audioIndex >= 0 ? { crumb: categoryCopy.th.names[audioIndex], ...audioCategoryMeta(audioIndex, 'th') } : undefined;
  const packageRoute = route.startsWith(thaiKitchenPackageRoot) ? thaiPreviewBasePath(route) : null;
  const packageSearch = packageRoute ? packageMeta(packageRoute, 'th') : null;
  const packageSlug = packageRoute && route !== thaiKitchenPackageRoot ? packageRoute.split('/').at(-1) : undefined;
  const kitchen = route === thaiRoutes.kitchen ? getLocalizedKitchenMetadata('th') : undefined;
  const coffee = route === thaiRoutes.coffee ? coffeeMeta('th') : undefined;
  const materialPath = thaiPreviewBasePath(route);
  const mobileId = mobilePageForPath(materialPath)?.id;
  const mobile = mobileId ? mobileMetadata(mobileId,'th') : undefined;
  const filmGuide = [thaiRoutes.filmGuide,thaiRoutes.filmPriceGuide,thaiRoutes.filmCurvedGuide,thaiRoutes.filmVideos].includes(route)
    ? filmGuideKind(route) : undefined;
  const filmCalculator = route === thaiRoutes.filmCalculator;
  const guide = filmGuide ? filmGuideMeta('th',filmGuide) : filmCalculator ? thaiCalculatorMeta : undefined;
  const film = route === thaiRoutes.film ? 'home' : route === thaiRoutes.filmCompare ? 'compare' : undefined;
  const screen = film ? phoneCopy('th').seo[film] : undefined;
  const outdoor = route === thaiRoutes.outdoor ? outdoorMetadata('th') : undefined;
  const powerGuide = route === thaiRoutes.powerGuide ? powerGuideMetadata('th') : undefined;
  const product = mobile || screen || guide || outdoor || powerGuide;
  const productCrumb = mobileId ? mobileCopyFor(mobileUI[mobileId],'th')
    : film ? phoneCopy('th')[film === 'home' ? 'section' : 'compare']
    : filmGuide ? filmGuideText('th',filmGuide).title : filmCalculator ? 'คำนวณต้นทุนฟิล์มกันรอย' : outdoor ? 'อุปกรณ์แคมป์ปิ้ง' : powerGuide ? 'คู่มือเลือกพาวเวอร์สเตชัน' : undefined;
  const merchPage = Object.hasOwn(merchandisingPages,materialPath) ? merchandisingPages[materialPath] : undefined;
  const refrigeration = route === thaiRoutes.refrigeration ? refrigerationMeta('th') : merchPage ? merchandisingMetadata(materialPath,'th') : undefined;
  const kitchenCategory = kitchenCategories.find(category => category.path === materialPath + '/');
  const categorySearch = kitchenCategory ? kitchenCategoryMeta(kitchenCategory, 'th') : undefined;
  const cookingGroup = cookingSelectionGroup(materialPath);
  const cooking = route === thaiRoutes.induction ? getInductionPage('th') : cookingGroup ? getCookingSelectionPage(cookingGroup,'th') : undefined;
  const buyer = buyerGuideForPath(route);
  const buyerCopy = buyer && buyerLocales.th.guides[buyer.id];
  const buyerParent = buyer && thaiPreviewDestination(buyerGroupPath(buyer.group));
  const crumb = productCrumb ?? service?.breadcrumb ?? freightCopy?.title ?? special?.crumb ?? region?.crumb ?? country?.title ?? food?.title ?? equipment?.copy.heading ?? cooling?.crumb ?? audio?.crumb ?? buyerCopy?.card ?? cooking?.title.split(' | ')[0] ?? categorySearch?.title.split(' | ')[0] ?? packageSearch?.title.split(' | ')[0] ?? (refrigeration ? (merchPage ? refrigerationMerchandisingCopy.th[merchPage.label] : refrigerationCopy.th.title) : kitchen ? 'อุปกรณ์ครัวเชิงพาณิชย์' : coffee ? coffeeCopy('th').nav : content.crumb);
  const meta = product ?? service ?? (freightCopy ? { title: freightCopy.title + ' | DDNZ Global', description: freightCopy.intro } : special ?? region ?? (country ? { title: country.searchTitle, description: country.description } : food ? localizedFoodMeta(food, 'th') : equipment ? { title: equipment.copy.title, description: equipment.copy.summary } : cooling ?? audio ?? (buyer ? buyerMeta(buyer, 'th') : packageSearch ?? kitchen ?? coffee ?? refrigeration ?? categorySearch ?? cooking ?? content.meta)));
  const items = route === thaiRoutes.home ? [] : [
    { name: labels.home, path: thaiRoutes.home },
    ...(kind ? [{ name: labels.sourcing, path: thaiRoutes.sourcing }] : []),
    ...(product || food || equipment || cooling || audio || packageRoute || kitchen || coffee || refrigeration || kitchenCategory || cooking ? [{ name: labels.products, path: thaiRoutes.products }] : []),
    ...(route===thaiRoutes.scooterParts ? [{name:scooterThai.heading,path:thaiRoutes.scooters}] : []),
    ...(food && food.kind !== 'hub' ? [{ name: foodLocales.th.ui.catalogueTitle, path: thaiFoodRoot }] : []),
    ...(mobileId && mobileId !== 'hub' || film === 'home' ? [{name:mobileCopyFor(mobileUI.hub,'th'),path:thaiRoutes.mobile}] : []),
    ...(film === 'compare' || filmGuide || filmCalculator ? [{name:phoneCopy('th').section,path:thaiRoutes.film}] : []),
    ...(filmGuide && filmGuide !== 'index' ? [{name:'คู่มือสั่งฟิล์มกันรอยขายส่งจากจีน',path:thaiRoutes.filmGuide}] : []),
    ...(powerGuide ? [{name:'อุปกรณ์แคมป์ปิ้ง',path:thaiRoutes.outdoor}] : []),
    ...(merchPage ? [{name:refrigerationMerchandisingCopy.th.refrigeration,path:thaiRoutes.refrigeration}] : []),
    ...(coffee || kitchenCategory || cooking ? [{ name:'อุปกรณ์ครัวเชิงพาณิชย์', path:thaiRoutes.kitchen }] : []),
    ...(packageSlug ? [{ name:packageCopy.th.ui.title, path:thaiKitchenPackageRoot }] : []),
    ...(buyer ? [{ name: buyerParent ? buyerLocales.th[buyer.group] : labels.products, path: buyerParent || thaiRoutes.products }] : []),
    ...(audioIndex >= 0 ? [{ name: categoryCopy.th.ui[0], path: thaiRoutes.audio }] : []),
    ...(route === thaiRoutes.ddp || route === thaiRoutes.freight || country || region ? [{ name: 'ขนส่งทางเรือ', path: thaiRoutes.sea }] : []),
    { name: crumb, path: route },
  ];
  return { meta, crumb, items, kind, mobileId, mobile, film, filmGuide, outdoor, powerGuide, freightService, food, equipment, cooling, audio, audioIndex, buyer, packageRoute, packageSlug, kitchen, coffee, merchPage, kitchenCategory, cooking, cookingGroup };
}

export function ThaiBreadcrumbs({ route, className }: {
  route: string; className?: string;
}) {
  const { items } = thaiPageIdentity(route);
  if (items.length === 0) return null;
  return <nav aria-label="เส้นทางหน้าเว็บ" className={className} data-thai-breadcrumb>
    <ol className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      {items.map(({ name, path }, index) => <li className="flex items-baseline gap-2" key={path}>
        {index > 0 && <span aria-hidden="true">/</span>}
        {path === route ? <span aria-current="page">{name}</span> : <a className="underline underline-offset-2" href={path}>{name}</a>}
      </li>)}
    </ol>
  </nav>;
}

export function ThaiPageSchema({ route }: { route: string }) {
  const { meta, crumb, items, kind, mobile, film, outdoor, freightService, food, equipment, cooling, audio, audioIndex, packageRoute, kitchen, coffee, merchPage, kitchenCategory, cooking, cookingGroup } = thaiPageIdentity(route);
  const url = ARTICLE_SITE_URL + route;
  const country = route === thaiRoutes.freight ? 'ประเทศไทย' : countries[route]?.name;
  const region = regionalFreight[route];
  const isFreightService = Boolean(country || region || freightService || specialize[route]);
  const isService = Boolean(kind || isFreightService);
  const page = {
    '@type': route === thaiRoutes.quote ? 'ContactPage' : route === thaiRoutes.insights || mobile || film || outdoor || food || equipment || cooling || audio || packageRoute || kitchen || coffee || merchPage || kitchenCategory || cooking || route===thaiRoutes.refrigeration ? 'CollectionPage' : route === thaiRoutes.about ? 'AboutPage' : 'WebPage',
    '@id': url + '#webpage',
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: 'th',
    isPartOf: { '@id': ARTICLE_SITE_URL + '/#website' },
    ...(items.length ? { breadcrumb: { '@id': url + '#breadcrumb' } } : {}),
    ...(isService ? { mainEntity: { '@id': url + '#service' } } : {}),
    ...(route === thaiRoutes.about ? { about: { '@id': ARTICLE_SITE_URL + '/#organization' } } : {}),
  };
  const graph: object[] = [page];
  if (items.length) graph.push({
    '@type': 'BreadcrumbList',
    '@id': url + '#breadcrumb',
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: ARTICLE_SITE_URL + path,
    })),
  });
  const productList = (mobile ?? outdoor)?.schema['@graph'].find(item=>item['@type']==='ItemList');
  if (productList) graph.push({...productList,'@id':url+'#models'});
  if (film) graph.push({
    '@type':'ItemList','@id':url+'#models',
    itemListElement:PHONE_PRODUCT_IDS.map((id,index)=>({
      '@type':'ListItem',position:index+1,name:phoneCopy('th').names[id],url:url+'#phone-product-'+id,
    })),
  });
  if (food) {
    const models = localizedFoodSchema(food, 'th')['@graph'].find(item => item['@type'] === 'ItemList');
    if (models) graph.push({ ...models, '@id': url + '#models' });
  }
  if (audio) {
    const catalogue = audioIndex < 0 ? {
      '@type': 'ItemList',
      name: seriesCopy('th').speakerTitle,
      itemListElement: seriesListItems(seriesModels.filter(model => model.family === 'speaker'), 'th', thaiPreviewBasePath(route) + '/'),
    } : audioCategorySchema(audioIndex, 'th')['@graph'].find(item => item['@type'] === 'ItemList');
    if (catalogue) graph.push({ ...catalogue, '@id': url + '#models' });
  }
  if (cooking) {
    const pageSchema = cookingGroup ? cookingSelectionSchema(cookingGroup,'th')['@graph'][0] : inductionPageSchema('th')['@graph'][0];
    const models = 'mainEntity' in pageSchema && pageSchema.mainEntity;
    if (models) graph.push({...models,'@id':url+'#models'});
  }
  if (kitchenCategory) {
    const models = translatedCategorySchema(kitchenCategory,'th').mainEntity;
    if (models) graph.push({...models,'@id':url+'#models'});
  }
  if (merchPage) graph.push({
    '@type':'ItemList',
    '@id':url + '#models',
    itemListElement:merchPage.groups.flatMap(group=>group.models).map((model,index)=>({
      '@type':'ListItem', position:index+1, name:model.code,
      url:url+'#'+model.code.toLowerCase(),
    })),
  });
  if (coffee) graph.push({
    '@type':'ItemList',
    '@id':url + '#models',
    name:seriesCopy('th').coffeeTitle,
    itemListElement:seriesListItems(seriesModels.filter(model => model.family === 'coffee'), 'th', thaiPreviewBasePath(route) + '/'),
  });
  if (kitchen) {
    const [catalogue, faq] = kitchen.structuredData['@graph'];
    if (catalogue.mainEntity) graph.push({ ...catalogue.mainEntity, '@id': url + '#models' });
    if (faq) graph.push(faq);
  }
  if (cooling) graph.push({
    '@type': 'ItemList',
    '@id': url + '#models',
    name: cooling.crumb,
    itemListElement: cooling.models.map((model, index) => ({
      '@type': 'ListItem', position: index + 1, name: model.model,
      url: url + '#' + cooling.kind + '-' + model.id,
    })),
  });
  if (equipment) graph.push({
    '@type': 'ItemList',
    '@id': url + '#models',
    name: equipment.copy.heading,
    itemListElement: equipment.models.map(([code, name], index) => ({
      '@type': 'ListItem', position: index + 1, name: code + ' ' + name, url: url + '#' + code.toLowerCase(),
    })),
  });
  if (isService) graph.push({
    '@type': 'Service',
    '@id': url + '#service',
    url,
    name: crumb,
    serviceType: crumb,
    description: meta.description,
    provider: isFreightService
      ? { '@type': 'Organization', name: 'Heaven Born International Freight' }
      : { '@id': ARTICLE_SITE_URL + '/#organization' },
    ...(country ? { areaServed: { '@type': 'Country', name: country } } : region ? { areaServed: { '@type': 'Place', name: region.crumb } } : {}),
  });
  if (route === thaiRoutes.home) graph.push(
    { '@type': 'Organization', '@id': ARTICLE_SITE_URL + '/#organization', name: 'DDNZ Global', url: ARTICLE_SITE_URL + '/' },
    { '@type': 'WebSite', '@id': ARTICLE_SITE_URL + '/#website', name: 'DDNZ Global', url: ARTICLE_SITE_URL + '/', publisher: { '@id': ARTICLE_SITE_URL + '/#organization' } },
  );
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script id="schema-jsonld-thai" type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
