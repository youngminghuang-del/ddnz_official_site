import power from './power-journey-locales.json' with { type: 'json' };
import kitchen from './kitchen-journey-locales.json' with { type: 'json' };
import { localeCode } from '../site-localization/locale.mjs';

export const purchaseJourneyLocales = ['en', 'zh', 'es', 'ar', 'ru', 'fr', 'pt', 'tr', 'th', 'vi'];

export function journeyCopy(locale, domain) {
  const language = localeCode(locale);
  const dictionary = (domain === 'power' ? power : kitchen)[language];
  return (key, en, zh) => language === 'zh' ? zh : dictionary?.[key] ?? en;
}
