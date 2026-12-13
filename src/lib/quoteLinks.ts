import type { Language } from '../i18n/translations';
import { appendAttribution, readAttribution, type Attribution } from './attribution';
import { vietnameseRoutes } from '../features/vietnamese-preview/routes.mjs';
import { thaiRoutes } from '../features/thai-preview/routes.mjs';
import { canonicalSitePath } from './notionArticleRouting';

export type QuoteIntent = 'Product Sourcing' | 'Supplier Inspection & Consolidation' | 'Freight Export';

const PREFIX_BY_LANGUAGE: Record<Language, string> = {
  en: '',
  zh: '/zh-cn',
  ru: '/ru',
  fr: '/fr',
  es: '/es',
  ar: '/ar',
  pt: '/pt',
  tr: '/tr',
};

type QuoteLinkOptions = {
  intent: QuoteIntent;
  language?: Language | 'th' | 'vi' | 'ja' | 'ko';
  source: string;
  industry?: string;
  destination?: string;
  article?: string;
  subcategory?: string;
  model?: string;
  attribution?: Attribution;
};

export function buildQuoteHref({
  intent,
  language = 'en',
  source,
  industry,
  destination,
  article,
  subcategory,
  model,
  attribution = readAttribution(),
}: QuoteLinkOptions) {
  const params = new URLSearchParams({ leadGoal: intent, source });
  if (industry) params.set('industry', industry);
  if (destination) params.set(language === 'ja' || language === 'ko' ? 'destinationText' : 'dest', destination);
  if (article) params.set('article', article);
  if (subcategory) params.set('subcategory', subcategory);
  if (model) params.set('model', model);
  const quotePath = language === 'th' ? thaiRoutes.quote : language === 'vi' ? vietnameseRoutes.quote : language === 'ja' || language === 'ko' ? '/' + language + '/get-a-quote/' : canonicalSitePath(`${PREFIX_BY_LANGUAGE[language]}/get-a-quote`);
  return appendAttribution(`${quotePath}?${params.toString()}`, attribution);
}
