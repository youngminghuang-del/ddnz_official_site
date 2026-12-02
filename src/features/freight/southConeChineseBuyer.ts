import buyerCopy from './southConeChineseBuyer.json';

export function southConeChineseBuyer(country: string, locale: string) {
  if (locale !== 'zh') return;
  if (country === 'argentina' || country === 'chile') return buyerCopy[country];
}
