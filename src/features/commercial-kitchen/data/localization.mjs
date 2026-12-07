import { kitchenPurchaseOverview } from './purchaseOverview.mjs';
import {seriesCopy,seriesSpecs} from '../../product-series/models.mjs';
import {handbookCopy} from './handbookProducts.mjs';
import vi from '../locales/vi.mjs';
import th from '../locales/th.json' with {type:'json'};
import zh from '../locales/zh.json' with {type:'json'};
import ru from '../locales/ru.json' with {type:'json'};
import fr from '../locales/fr.json' with {type:'json'};
import pt from '../locales/pt.json' with {type:'json'};
import tr from '../locales/tr.json' with {type:'json'};
import catalog from './products.mjs';
import launch from './launch.mjs';
import benchmarks from './benchmarks.mjs';
import { categoryProducts, kitchenCategories } from './categories.mjs';
import { chineseCookingModelLinks } from './inductionPage.mjs';
import { buildInquiryPayload, validateInquiryContact } from './inquiry.mjs';
import { calculateMargin, referenceTier } from './model.mjs';
import { localizedProductPath, productAlternates } from '../../../lib/productLocalization.mjs';
import es from '../locales/es.mjs';
import ar from '../locales/ar.mjs';

export const LOCALIZED_KITCHEN_PATH = '/sourcing/commercial-kitchen-equipment-from-china/';
export const KITCHEN_LIST_STORAGE_KEY = 'ddnz-kitchen-list-v1';
export const kitchenLocales = Object.freeze({ es, ar, zh, ru, fr, pt, tr, th });
export function kitchenCopy(locale) {
  locale = locale === 'zh-cn' ? 'zh' : locale;
  if (locale!=='vi' && !Object.hasOwn(kitchenLocales, locale)) throw new RangeError(`Unsupported kitchen locale: ${locale}`);
  const t=locale==='vi'?vi:kitchenLocales[locale],count=text=>text?.replace(/\b(?:26|40|44)\b/g,String(catalog.length));
  return {...t,meta:{...t.meta,description:count(t.meta.description)},ui:{...t.ui,intro:count(t.ui.intro)}};
}
// Pin numbering systems: browser and Node ICU defaults for plain "ar" can differ.
export const localNumber = (value, locale, options = {}) => new Intl.NumberFormat(kitchenCopy(locale).numberLocale, { numberingSystem: locale === 'ar' ? 'arab' : 'latn', ...options }).format(value);
export const localMoney = (value, currency, locale) => `${currency} ${localNumber(value, locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Translate human-readable values while retaining the catalogue's numerical basis.
export function localSpecValue(value, locale) {
  const t = kitchenCopy(locale);
  const translated = t.values[value] || String(value).replace(/ to /g, ({ar:' إلى ',zh:' 至 ','zh-cn':' 至 ',es:' a ',ru:'–',fr:' à ',pt:' a ',tr:'–'})[locale] || '–');
  return translated.replace(/\d+(?:,\d{3})*(?:\.\d+)?/g, number => localNumber(Number(number.replaceAll(',', '')), locale))
    .replace(/(\d|[٠-٩])mm\b/g, '$1 mm');
}

const tk600Copy = {
  vi:['Máy ép chậm thương mại','Chốt tần số điện, phích cắm và kiểu kiện theo nơi nhận.','Điện áp','Khối lượng tịnh','Số lưỡi'],
  th:['เครื่องสกัดน้ำผลไม้แบบสกัดเย็น','ตรวจความถี่ไฟ ปลั๊ก และกล่องตามประเทศส่งมอบ','แรงดันไฟ','น้ำหนักสุทธิ','จำนวนใบมีด'],
  zh:['商用冷压榨汁机','确认目的地所需频率、插头及包装。','电压','净重','刀片数量'],
  es:['Extractor comercial de zumo en frío','Confirme la frecuencia, el enchufe y el embalaje para el destino.','Tensión','Peso neto','Número de cuchillas'],
  fr:['Extracteur de jus professionnel à froid','Confirmez la fréquence, la prise et l’emballage pour la destination.','Tension','Poids net','Nombre de lames'],
  pt:['Extrator comercial de sumo a frio','Confirme a frequência, a ficha e a embalagem para o destino.','Tensão','Peso líquido','Número de lâminas'],
  ru:['Коммерческая соковыжималка холодного отжима','Уточните частоту, тип вилки и упаковку для страны назначения.','Напряжение','Масса нетто','Количество лезвий'],
  ar:['عصارة تجارية بالكبس البارد','أكّد التردد ونوع القابس والتعبئة المناسبة للوجهة.','الجهد','الوزن الصافي','عدد الشفرات'],
  tr:['Ticari soğuk sıkım meyve sıkacağı','Varış ülkesi için frekansı, fiş tipini ve ambalajı doğrulayın.','Gerilim','Net ağırlık','Bıçak sayısı'],
};
const brandedProducts = new Map(kitchenCategories.flatMap(categoryProducts).map(product => [product.id, product]));
export function getLocalizedKitchenProducts(locale) {
  const t = kitchenCopy(locale);
  const ordered = [...launch.featuredProductIds.map(id => catalog.find(product => product.id === id)), ...catalog.filter(product => !launch.featuredProductIds.includes(product.id))];
  return ordered.map(product => {
    const photo = brandedProducts.get(product.id);
    if(product.coffeeSeries){const c=seriesCopy(locale);return {...product,name:c.names[product.index],categoryLabel:t.categories[product.category],displayModel:product.model,metric:localSpecValue(product.metric,locale),detail:c.uses[product.index],dimensions:localSpecValue(product.dimensions,locale),note:c.notes[product.index],configurationNote:c.notes[product.index],imageNote:c.caption,localizedSpecs:seriesSpecs(product,locale).map(s=>({...s,key:seriesSpecs(product).find(v=>v.key===s.key).label}))};}
    if(product.handbookGroup){
      const c=handbookCopy(product,locale);
      return {...product,name:c.name,categoryLabel:t.categories[product.category],displayModel:product.model,
        metric:localSpecValue(product.metric,locale),detail:localSpecValue(product.detail,locale),dimensions:localSpecValue(product.dimensions,locale),
        note:c.note,configurationNote:c.note,imageNote:c.caption,
        localizedSpecs:Object.keys(c.fields).filter(key=>product[key]).map(key=>({key:handbookCopy(product).fields[key],label:c.fields[key],value:localSpecValue(product[key],locale)}))};
    }
    const juicer = product.model === 'TK-600' ? tk600Copy[locale === 'zh-cn' ? 'zh' : locale] : null;
    const juicerLabels = juicer ? {Voltage:juicer[2],'Net weight':juicer[3],'Blade count':juicer[4]} : {};
    return {
      ...product,
      name: juicer?.[0] || t.names[product.name], categoryLabel: t.categories[product.category],
      displayModel: t.values[product.model] ? localSpecValue(product.model, locale) : product.model,
      metric: localSpecValue(product.metric, locale), detail: juicer ? t.specLabels[product.detail] : localSpecValue(product.detail, locale),
      dimensions: localSpecValue(product.dimensions, locale), note: juicer?.[1] || t.notes[product.note.trim()],
      configurationNote: product.quote?.configurationNote ? t.notes[product.quote.configurationNote] : '',
      image: photo?.image || product.image, imageSmall: photo?.imageSmall,
      imageNote: juicer ? '' : product.imageNote ? t.notes[product.note.trim()] : t.ui.catalogPhoto,
      localizedSpecs: Object.entries(product.specs).map(([key, value]) => ({ key, label: juicerLabels[key] || t.specLabels[key], value: localSpecValue(value, locale) })),
    };
  });
}

const normalizeDigits = value => String(value ?? '').replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, digit => String(digit.charCodeAt(0) - 0x6f0));
export function parseKitchenQuantity(value) {
  const text = normalizeDigits(value).trim();
  if (!/^\d{1,4}$/.test(text)) return null;
  const number = Number(text);
  return number >= 1 && number <= 9999 ? number : null;
}

// No grouping separators: "1.000" must not silently become either 1 or 1000.
export function parseKitchenMoney(value, locale) {
  kitchenCopy(locale);
  let text = normalizeDigits(value).trim().replace('٫', '.');
  if (['es','ru','fr','pt','tr','vi'].includes(locale)) text = text.replace(',', '.');
  if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(text)) return null;
  const amount = Number(text);
  return amount <= 999999999 ? amount : null;
}
export function calculateLocalizedKitchenMargin(locale, { productId, units, selling, landed } = {}) {
  const t = kitchenCopy(locale), product = catalog.find(item => item.id === productId && item.quote?.status === 'indicative');
  const count = parseKitchenQuantity(units), sale = parseKitchenMoney(selling, locale), extras = parseKitchenMoney(landed, locale);
  const errors = {};
  if (!product) errors.productId = t.margin.model;
  if (count === null) errors.units = t.ui.quantityError;
  else if (product && count < product.quote.minUnits) errors.units = t.margin.below;
  if (sale === null || sale <= 0) errors.selling = t.margin.sellingError;
  if (extras === null) errors.landed = t.margin.landedError;
  if (Object.keys(errors).length) return { result: null, errors };
  return { result: calculateMargin({ purchase: referenceTier(product.quote,count).price, selling: sale, landed: extras, units: count }), errors };
}
export function cleanKitchenSelection(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  return Object.fromEntries(catalog.flatMap(product => {
    const units = Object.hasOwn(raw, product.id) ? parseKitchenQuantity(raw[product.id]) : null;
    return units === null ? [] : [[product.id, units]];
  }));
}
export function addKitchenSelection(list, items) {
  const next = cleanKitchenSelection(list);
  for (const [id, units] of Object.entries(cleanKitchenSelection(items))) next[id] = Math.min(9999, (next[id] || 0) + units);
  return next;
}
export function toggleKitchenComparison(current, id) {
  const valid = [...new Set(current)].filter(candidate => catalog.some(product => product.id === candidate)).slice(0, 3);
  if (!catalog.some(product => product.id === id)) return { ids: valid, limited: false };
  if (valid.includes(id)) return { ids: valid.filter(candidate => candidate !== id), limited: false };
  return valid.length === 3 ? { ids: valid, limited: true } : { ids: [...valid, id], limited: false };
}
const searchText = value => normalizeDigits(value).normalize('NFD').replace(/\p{M}/gu, '').replace(/[أإآ]/g, 'ا').replace(/ـ/g, '').toLocaleLowerCase().trim();
export function filterKitchenProducts(products, { category = '', search = '' } = {}) {
  const query = searchText(search);
  return products.filter(product => (!category || product.category === category) && searchText([
    product.id, product.model, product.displayModel, product.name, product.categoryLabel, product.metric, product.detail, product.dimensions,
    ...product.localizedSpecs.flatMap(spec => [spec.label, spec.value]),
  ].join(' ')).includes(query));
}

export function getLocalizedKitchenMetadata(locale) {
  const t = kitchenCopy(locale);
  const meta = ['zh','zh-cn'].includes(locale) ? kitchenPurchaseOverview.zh : t.meta;
  const canonicalPath = locale==='vi'?'/vi'+LOCALIZED_KITCHEN_PATH:localizedProductPath(LOCALIZED_KITCHEN_PATH, locale);
  const canonicalUrl = `https://www.ddnzglobal.com${canonicalPath}`;
  const products = getLocalizedKitchenProducts(locale).filter(product =>
    (locale !== 'zh' && locale !== 'zh-cn') || !chineseCookingModelLinks.has(product.id));
  return {
    ...t.meta, title: meta.title, description: meta.description, contentLanguage: locale, canonicalPath, canonicalUrl,
    alternateUrls: productAlternates(LOCALIZED_KITCHEN_PATH), image: '/commercial-kitchen-media/kitchen-hero.webp',
    structuredData: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', '@id': canonicalUrl, url: canonicalUrl, name: meta.title, description: meta.description, inLanguage: locale,
        mainEntity: { '@type': 'ItemList', numberOfItems: products.length, itemListElement: products.map((product, index) => ({ '@type': 'ListItem', position: index + 1, name: `${product.displayModel} ${product.name}`, url: `${canonicalUrl}#${['th','vi'].includes(locale) && product.handbookGroup ? 'catalog' : 'model'}-${product.id}` })) } },
      { '@type': 'FAQPage', '@id': `${canonicalUrl}#commercial-kitchen-faq`, inLanguage: locale, mainEntity: t.faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
    ] },
  };
}

export function getLocalizedKitchenBenchmarks(locale) {
  const t = kitchenCopy(locale);
  return benchmarks.map(reference => ({ ...reference, ...t.benchmarks[reference.id], countryLabel: t.countries[reference.country] }));
}
export function getLocalizedKitchenAssortments(locale) {
  const t = kitchenCopy(locale);
  return launch.assortments.map((assortment, index) => ({ ...assortment, ...t.assortments[index], selection: Object.fromEntries(assortment.items.map(item => [item.productId, item.defaultQty])) }));
}

export function kitchenReferenceStatus(product, units) {
  if (product.quote?.status !== 'indicative') return 'pending';
  return parseKitchenQuantity(units) < product.quote.minUnits ? 'below' : 'reference';
}

export function validateLocalizedKitchenInquiry(locale, { name = '', email = '', list = {}, form = {} } = {}) {
  const t = kitchenCopy(locale).ui;
  const sharedErrors = validateInquiryContact({ name, email });
  const errors = {};
  if (sharedErrors.name) errors.name = t.nameError;
  if (sharedErrors.email) errors.email = t.emailError;
  if (!Object.keys(cleanKitchenSelection(list)).length) errors.list = t.listError;
  if (!String(form.country || '').trim()) errors.country = t.countryError;
  return errors;
}

// The existing payload builder owns sanitation, quantity tiers and message facts.
// Translate its fixed labels; keep user-authored requirements and model codes intact.
export function buildLocalizedKitchenInquiry(locale, { list = {}, form = {}, name = '', email = '' } = {}) {
  const t = kitchenCopy(locale);
  const selected = cleanKitchenSelection(list);
  const localizedForm = { ...form, country: t.countries[form.country] || form.country, type: t.buyerTypes[form.type] || t.buyerTypes.importer, buyingTargets: {} };
  const payload = buildInquiryPayload({ products: catalog, list: selected, form: localizedForm, name, email });
  const products = getLocalizedKitchenProducts(locale);
  const translateLine = line => {
    if (!line) return '';
    const config=line.match(/^  Configuration for (.+?): /);
    if(config){const product=products.find(item=>item.model===config[1]);return `  ${product.localizedSpecs.map(spec=>`${spec.label}: ${spec.value}`).join(' · ')}. ${product.configurationNote}`;}
    if (line === 'DDNZ commercial kitchen enquiry') return t.inquiry.heading;
    if (line === 'Requested models:') return `${t.inquiry.requested}:`;
    if (line.startsWith('Please confirm configuration,')) return t.inquiry.final;
    if (line === '- No valid models selected; please describe the equipment needed.') return t.ui.emptyList;
    for (const [prefix, label] of [['Destination: ', t.inquiry.destination], ['Buyer type: ', t.inquiry.buyer], ['Company: ', t.inquiry.company], ['Preferred contact: ', t.inquiry.contact], ['Buyer notes: ', t.inquiry.notes]]) {
      if (line.startsWith(prefix)) return `${label}: ${line.slice(prefix.length).replace(/^To confirm(?= \(|$)/, t.inquiry.toConfirm)}`;
    }
    const counts = line.match(/^Products: (\d+) models? \/ (\d+) units?$/);
    if (counts) return `${t.inquiry.products}: ${localNumber(Number(counts[1]), locale)} / ${localNumber(Number(counts[2]), locale)}`;
    const model = line.match(/^- (.+) × (\d+)$/);
    if (model) return `- ${products.find(product => product.model === model[1])?.displayModel || model[1]} × ${localNumber(Number(model[2]), locale)}`;
    const reference = line.match(/^  Indicative reference: (\w+) ([\d,.]+) \/ unit \(based on (\d+) units?; subject to quotation\)\.$/);
    if (reference) return `  ${t.inquiry.reference}: ${localMoney(Number(reference[2].replaceAll(',', '')), reference[1], locale)} ${t.ui.perUnit} (${t.inquiry.tier}: ${localNumber(Number(reference[3]), locale)} ${t.ui.units}). ${t.ui.quoteOnly}`;
    const below = line.match(/^  Quantity is below the (\d+)-unit indicative reference; please quote this quantity\.$/);
    if (below) return `  ${t.inquiry.below} (${t.inquiry.tier}: ${localNumber(Number(below[1]), locale)} ${t.ui.units}).`;
    throw new Error('The shared kitchen inquiry message has an untranslated line.');
  };
  return { ...payload, subject: `${t.inquiry.subject} — ${localNumber(Object.keys(selected).length, locale)} / ${localNumber(Object.values(selected).reduce((sum, units) => sum + units, 0), locale)}`, message: `${payload.message.split('\n').map(translateLine).join('\n')}\n\n${t.ui.electricity}\n${t.ui.priceCosts}` };
}
