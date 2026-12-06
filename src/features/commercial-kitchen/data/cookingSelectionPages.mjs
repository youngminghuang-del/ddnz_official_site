import { vietnameseCookingSelections, vietnameseInductionUse } from '../locales/planning/induction-vi.mjs';
import { vietnameseRouteFor } from '../../vietnamese-preview/routes.mjs';
import roundCopy from '../locales/planning/round-cookers.json' with { type: 'json' };
import noodleCopy from '../locales/planning/noodle-cookers.json' with { type: 'json' };
import steamCopy from '../locales/planning/steam-cabinets.json' with { type: 'json' };
import navigationCopy from '../locales/planning/induction-use.json' with { type: 'json' };
import { localizedProductPath } from '../../../lib/productLocalization.mjs';
import { noodleCookerPath, soupBunCookerPath, steamCabinetPath } from '../routes.mjs';
import { KITCHEN_PATH } from './discovery.mjs';
import { noodleModels, roundCookerModels, steamModels } from './inductionModels.mjs';

export const cookingSelections = {
  steam: { path: steamCabinetPath, models: steamModels, copy: steamCopy, id: 'steam-cabinet' },
  noodle: { path: noodleCookerPath, models: noodleModels, copy: noodleCopy, id: 'noodle-cooker' },
  round: { path: soupBunCookerPath, models: roundCookerModels, copy: roundCopy, id: 'soup-bun-cooker' },
};

/** @param {string} path @returns {keyof typeof cookingSelections | undefined} */
export function cookingSelectionGroup(path) {
  if (path === steamCabinetPath) return 'steam';
  if (path === noodleCookerPath) return 'noodle';
  if (path === soupBunCookerPath) return 'round';
}

export function cookingSelectionText(group,locale){return locale==='vi'?vietnameseCookingSelections[group]:cookingSelections[group].copy[locale];}

export function cookingSelectionBreadcrumb(group, locale) {
  const { path } = cookingSelections[group];
  const [home, products, kitchen] = (locale==='vi'?vietnameseInductionUse:navigationCopy[locale]).labels;
  const localPath = value => locale==='vi' ? (vietnameseRouteFor(value) ?? localizedProductPath(value,'en')) : localizedProductPath(value,locale);
  return [
    [home, locale === 'en' ? '/' : `/${locale === 'zh' ? 'zh-cn' : locale}/`],
    [products, localPath('/products/')],
    [kitchen, localPath(KITCHEN_PATH)],
    [cookingSelectionText(group,locale).label, localPath(path)],
  ];
}

export function getCookingSelectionPage(group, language = 'en') {
  const { path, models } = cookingSelections[group];
  const locale = language === 'zh-cn' ? 'zh' : language;
  const text = cookingSelectionText(group,locale);
  return {
    path: locale==='vi'?vietnameseRouteFor(path):localizedProductPath(path, locale),
    title: text.heading + ' | DDNZ',
    description: text.intro,
    image: models[1].image,
  };
}

export const cookingSelectionPages = Object.entries(cookingSelections).flatMap(([group, { copy }]) =>
  Object.keys(copy).filter(locale => locale !== 'th').map(locale => getCookingSelectionPage(group, locale)));

export function cookingSelectionSchema(group, locale) {
  const { models } = cookingSelections[group];
  const page = getCookingSelectionPage(group, locale);
  const origin = 'https://www.ddnzglobal.com';
  const url = origin + page.path;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage', '@id': url, url, inLanguage: locale === 'zh' ? 'zh-CN' : locale,
        name: page.title, description: page.description,
        mainEntity: { '@type': 'ItemList', itemListElement: models.map((model, index) => ({
          '@type': 'ListItem', position: index + 1, name: model.model, url: url + '#model-' + model.id,
        })) },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: cookingSelectionBreadcrumb(group, locale).map(([name, path], index) => ({
          '@type': 'ListItem', position: index + 1, name, item: origin + path,
        })),
      },
    ],
  };
}
