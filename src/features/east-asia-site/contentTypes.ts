export type SiteLocale = 'ja' | 'ko';
export type Detail = readonly [heading: string, body: string];
export type PageCopy = {
  label: string;
  heading: string;
  intro: string;
  detail: readonly Detail[];
};
export type SitePage = {
  image: string;
  alt: Record<SiteLocale, string>;
  ja: PageCopy;
  ko: PageCopy;
  related: readonly string[];
  catalogReference?: boolean;
  freight?: { destination: Record<SiteLocale,string>; service: string };
  credit?: { label:string; href:string; license:string; licenseHref:string };
  geo?: { country: string; label: Record<SiteLocale,string>; ports: Record<SiteLocale,readonly string[]> };
  goal?: 'Product Sourcing' | 'Supplier Inspection & Consolidation' | 'Freight Export';
};

export function copy(label: string, heading: string, intro: string, ...detail: Detail[]): PageCopy {
  return { label, heading, intro, detail };
}
export function entry(image: string, altJa: string, altKo: string, ja: PageCopy, ko: PageCopy, related: string[], goal?: SitePage['goal']): SitePage {
  return { image: image.startsWith('/') ? image : '/images/' + image, alt: {ja:altJa, ko:altKo}, ja, ko, related, goal };
}

export function searchDescription(text: PageCopy) {
  if (text.intro.length >= 48 || !text.detail[0]) return text.intro;
  const firstSentence = text.detail[0][1].match(/^.*?[。.!?](?=\s|$)/u)?.[0];
  return firstSentence ? text.intro + ' ' + firstSentence : text.intro + ' ' + text.detail[0][1];
}
