import type { FreightPhoto } from './FreightPhotoStory';

import { englishCountryFreight } from './englishCountryFreight';
import { frenchCountryFreight } from './frenchCountryFreight';
import { russianCountryFreight } from './russianCountryFreight';
import { spanishCountryFreight } from './spanishCountryFreight';
import { portugueseCountryFreight } from './portugueseCountryFreight';
import { turkishCountryFreight } from './turkishCountryFreight';

export type CountryFreightCopy = {
  headline: string;
  subheadline: string;
  description?: string;
  photoStory?: {
    title: string;
    entries: (FreightPhoto & {alt: string; caption: string; detail: string})[];
  };
  arrival: string;
  arrivalText?: string;
  preparation: string;
  checks: readonly (readonly [string, string])[];
  equipment: string;
  equipmentBody: string;
  faqTitle: string;
  faqs: readonly (readonly [string, string])[];
  next: string;
  brief: string;
};

const countryCopyByLocale: Partial<Record<string, Partial<Record<string, CountryFreightCopy>>>> = {
  en: englishCountryFreight,
  es: spanishCountryFreight,
  fr: frenchCountryFreight,
  pt: portugueseCountryFreight,
  ru: russianCountryFreight,
  tr: turkishCountryFreight,
};

export function getCountryFreightCopy(country: string, locale: string) {
  return countryCopyByLocale[locale]?.[country];
}
