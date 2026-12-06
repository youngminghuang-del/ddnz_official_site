import type {CandidateLocale} from './model';
import { thaiUsEvidence } from './us-th';
import { vietnameseUsEvidence } from './us-vi';
import evidence from './usEvidenceCopy.json';

const photos = {
 customs: {file:'cbp-import-container-scan.webp', width:1120, height:747},
 terminal: {file:'los-angeles-terminal-handling.webp', width:1120, height:611},
 rail: {file:'long-beach-intermodal-transfer.webp', width:1120, height:620},
} as const;

export function UsFreightPhoto({locale, kind}: {locale: CandidateLocale | 'th' | 'vi'; kind: keyof typeof photos}) {
 const photo = photos[kind];
 const [alt, caption] = (locale==='vi'?vietnameseUsEvidence:locale==='th'?thaiUsEvidence:evidence[locale]).photos[kind];
 return <figure className="candidate-us-freight-photo" data-us-freight-photo={kind}>
  <img src={`/images/freight/united-states/${photo.file}`} alt={alt} width={photo.width} height={photo.height} loading="lazy" decoding="async"/>
  <figcaption>{caption}</figcaption>
 </figure>;
}

export function UsFreightPhotoCreditsLink({locale}: {locale: CandidateLocale | 'th' | 'vi'}) {
 return <a className="candidate-us-photo-credit-link" data-native-navigation="" href="/media-credits/us-freight/">{(locale==='vi'?vietnameseUsEvidence:locale==='th'?thaiUsEvidence:evidence[locale]).photoCredits}</a>;
}
