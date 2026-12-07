import { journeyCopy } from '../product-purchase/journey-copy.mjs';
import type { ReactNode } from 'react';
import { vietnameseHomeLink } from '../vietnamese-preview/homeLocale';
import { vietnameseCoffeeSelection } from './vi.mjs';
import CatalogueHeroHeading from '../../components/catalogue-hero/CatalogueHeroHeading';
import CatalogueHeroMedia from '../../components/catalogue-hero/CatalogueHeroMedia';
import ScenePlanning from '../product-experience/ScenePlanning';
import ProgressiveSection, { experienceCopy } from '../product-experience/ProgressiveSection';
import ProductSeries from '../product-series/ProductSeries';
import { seriesModels, seriesCopy } from '../product-series/models.mjs';
import { coffeeCopy, coffeePath, coffeePrefix, coffeeSchema } from './data.mjs';
import { ThaiBreadcrumbs } from '../thai-preview/pageIdentity';
import { thaiRoutes } from '../thai-preview/routes.mjs';
import { thaiCoffeeSelection } from './th.mjs';
import selectionCopy from './selection-copy.json';

const coffeeModels = seriesModels.filter(model => model.family === 'coffee');
const machineTypes = [
  { key: 'single', image: 'fr-e139.webp', modelIds: coffeeModels.filter(model => model.groups === '1').map(model => model.id) },
  { key: 'double', image: 'ky-168-product-v2.webp', modelIds: coffeeModels.filter(model => model.groups === '2').map(model => model.id) },
  { key: 'automatic', image: 'f11-big-plus.webp', modelIds: ['coffee-f11-big-plus'] },
] as const;

const coffeeBuying = {
  en: {
    quick: 'Jump to a known model',
    before: 'What to include for a model quote',
    prepare: 'Share the destination, order quantity and power available at the counter. Confirm the water feed or tank, drainage and clearance for service. Add the grinder and water filter if they belong in the same order.',
    modelDifferences: [
      'For one service point, compare a plumbed machine with a tank configuration. Confirm how the machine will be refilled and cleaned.',
      'For a staffed counter, compare two brewing groups, steam-boiler capacity and the electrical circuit available at the site.',
      'For self-service, check the drink menu, cleaning workflow and access to the water and grounds containers.',
    ],
  },
  zh: {
    quick: '已有型号，直接看配置',
    before: '按型号询价要提供什么',
    prepare: '先给目的市场、拟采购台数和吧台可用电源。核对直连水源或水箱、排水和检修空间。如需磨豆机、净水设备同单报价，也一起注明。',
    modelDifferences: [
      '单个出杯点先比较直连水源和水箱款，核对日常补水与清洁是否方便。',
      '有人操作的忙碌吧台，重点核对双冲煮头、蒸汽锅炉容量和现场供电回路。',
      '自助场景先核对可出饮品、日常清洁流程及水箱和咖啡渣盒的操作空间。',
    ],
  },
};
const quickCoffeeModels = ['coffee-fr-e139', 'CK-129', 'coffee-ky168', 'coffee-f11-big-plus'];

export default function CoffeeContent({ locale = 'en', breadcrumbs }: { locale?: string; breadcrumbs?: ReactNode }) {
  const lang = locale === 'zh-cn' ? 'zh' : locale;
  const copy = coffeeCopy(lang);
  const t = journeyCopy(lang, 'kitchen');
  const buying = {
    quick: t('coffeeKnown',coffeeBuying.en.quick,coffeeBuying.zh.quick),
    before: t('coffeeBefore',coffeeBuying.en.before,coffeeBuying.zh.before),
    prepare: t('coffeePrepare',coffeeBuying.en.prepare,coffeeBuying.zh.prepare),
  };
  const selection = lang === 'vi' ? vietnameseCoffeeSelection : lang === 'th' ? thaiCoffeeSelection : selectionCopy[lang as keyof typeof selectionCopy] ?? selectionCopy.en;
  const groups = machineTypes.map(({ key, image, modelIds }, index) => ({
    id: `coffee-type-${key}`,
    title: selection[key][0],
    description: t(`coffee_${key}`,coffeeBuying.en.modelDifferences[index],coffeeBuying.zh.modelDifferences[index]),
    image,
    modelIds,
  }));

  return (
    <main id="main-content" className="coffee-page" lang={lang === 'zh' ? 'zh-CN' : lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {breadcrumbs ?? (lang === "th" ? <ThaiBreadcrumbs route={thaiRoutes.coffee} className="thai-wrap py-4 text-sm" /> : <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(coffeeSchema(lang)).replace(/</g, '\\u003c') }} />)}
      <section className="coffee-hero catalogue-hero">
        <div>
          <CatalogueHeroHeading text={copy.title} language={lang} />
          <p>{copy.intro}</p>
          <a className="coffee-cta" href="#coffee-types">{selection.action} ↓</a>
          <a className="coffee-selected-link coffee-known-model" href="#coffee-known-models">{buying.quick} ↓</a>
        </div>
        <CatalogueHeroMedia src="/images/product-series/ky-168-product-v2.webp" alt="KY-168" language={lang} label="KY-168" />
      </section>

      {copy.supply && (
        <section className="coffee-plan" aria-labelledby="coffee-supply-title">
          <h2 id="coffee-supply-title">{copy.supply.title}</h2>
          <p>{copy.supply.text}</p>
        </section>
      )}

      <section className="coffee-types" id="coffee-types" aria-labelledby="coffee-types-title">
        <h2 id="coffee-types-title">{selection.title}</h2>
        <ul className="coffee-type-grid">
          {groups.map(group => (
            <li key={group.id}>
              <a href={`#${group.id}`} className="coffee-type-link">
                <img src={`/images/product-series/${group.image}`} width="100" height="78" alt="" loading="lazy" decoding="async" />
                <span>
                  <strong>{group.title} <span aria-hidden="true">↓</span></strong>
                  <span>{group.description}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a className="coffee-selected-link" href="#coffee-model-request">{seriesCopy(lang).selected} ↓</a>
      </section>

      <section className="coffee-plan buyer-page-depth" id="coffee-known-models" aria-labelledby="coffee-known-title">
        <h2 id="coffee-known-title">{buying.quick}</h2>
        <nav className="coffee-model-shortcuts" aria-label={buying.quick}>
          {quickCoffeeModels.map(id => <a key={id} href={`#series-model-${id}`}>{coffeeModels.find(model => model.id === id)?.model} <span aria-hidden="true">↓</span></a>)}
        </nav>
        <h3>{buying.before}</h3><p>{buying.prepare}</p>
      </section>

      <ProductSeries family="coffee" locale={lang} emitSchema={lang!=='th'&&lang!=='vi'} standalone canonicalPath={coffeePath + '/'} catalogueGroups={groups} />

      <section className="coffee-plan">
        <h2>{copy.plan}</h2>
        <div>
          {copy.topics.map((topic, index) => (
            <article key={topic}>
              <h3>{topic}</h3>
              <p>{copy.texts[index]}</p>
              {index === 2 && copy.quoteChecks && (
                <ul className="mt-3 list-disc space-y-2 ps-5">
                  {copy.quoteChecks.map(check => <li key={check}>{check}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>
      <ProgressiveSection title={experienceCopy(lang).coffeeScene} locale={lang}><ScenePlanning family="coffee" locale={lang} /></ProgressiveSection>
      <section className="coffee-plan">
        <h2>{copy.question}</h2>
        <p>{copy.answer}</p>
        <a {...(lang==='vi'?vietnameseHomeLink('/sourcing/commercial-kitchen-equipment-from-china/#commercial-kitchen-list'):{href:`${coffeePrefix(lang)}/sourcing/commercial-kitchen-equipment-from-china/#commercial-kitchen-list`})}>{copy.cta} · {copy.nav} ↗</a>
      </section>
    </main>
  );
}
