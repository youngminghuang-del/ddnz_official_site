import arabic from './southAsiaBuyerArabic.json';
import portuguese from './southAsiaBuyerPortuguese.json';
import french from './southAsiaBuyerFrench.json';
import spanish from './southAsiaBuyerSpanish.json';
import southAsiaChinese from './southAsiaBuyerChinese.json';
import russian from './southAsiaBuyerRussian.json';
import chinese from './ghanaBangladeshBuyerChinese.json';
import type { FreightPhoto } from './FreightPhotoStory';

export const indiaEnglishFreight = {
  title: 'Shipping from China to India | FCL, LCL & Transit Times',
  heading: 'Shipping from China to India',
  description: 'Compare FCL and LCL sea freight via Nhava Sheva or Mundra. Check port-to-port transit, destination charges and what to send for a freight quote.',
  intro: 'Compare full-container and shared-container shipping via Nhava Sheva or Mundra. Check sailing time separately from port release and inland delivery, then request a quote to your port, depot or warehouse.',
};

type BuyerCopy = {
  title: string;
  subtitle: string;
  description: string;
  chapters: string[];
  focus: string;
  paragraphs: string[];
  faq: string[][];
  options: { label: string; destination: string; notes: string }[];
  photosTitle: string;
  photoNote: string;
  photos: (FreightPhoto & { alt: string; caption: string; detail: string })[];
};

export function usedGoodsBuyerCopy(country: string, locale: string): BuyerCopy | undefined {
  if (locale === 'zh' && (country === 'ghana' || country === 'bangladesh')) return chinese[country];
  if (locale === 'ru' && (country === 'india' || country === 'pakistan')) return russian[country];
  if (locale === 'zh' && (country === 'india' || country === 'pakistan')) return southAsiaChinese[country];
  if (locale === 'es' && (country === 'india' || country === 'pakistan')) return spanish[country];
  if (locale === 'fr' && (country === 'india' || country === 'pakistan')) return french[country];
  if (locale === 'pt' && (country === 'india' || country === 'pakistan')) return portuguese[country];
  if (locale === 'ar' && (country === 'india' || country === 'pakistan')) return arabic[country];
}
