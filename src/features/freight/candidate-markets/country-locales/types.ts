import type { Language } from '../../../../i18n/translations';

export type LocalizedPair = readonly [heading: string, detail: string];

export type CountryFreightLocale = {
 title: string;
 intro: string;
 places: readonly string[];
 routes: readonly LocalizedPair[];
 costs: readonly LocalizedPair[];
 documents: readonly LocalizedPair[];
 questions?: readonly LocalizedPair[];
 transit?: readonly [heading: string, sea: string, road: string];
};

export type CountryFreightLocales = Partial<Record<Language, CountryFreightLocale>>;
