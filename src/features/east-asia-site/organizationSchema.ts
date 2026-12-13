import { COMPANY } from '../../config/companyIdentity';
import { canonicalSiteUrl } from '../../lib/notionArticleRouting';

const origin = canonicalSiteUrl('/');

export const ddnzOrganization = {
  '@type': 'Organization', '@id': origin+'#organization', name:'DDNZ Global',
  legalName:COMPANY.zh, alternateName:COMPANY.en, url:origin,
  logo:origin+'images/brand/ddnz-global-mark-v2.png',
} as const;

export const hbOrganization = {
  '@type': 'Organization', '@id': origin+'#heaven-born', name:'Heaven Born',
  legalName:COMPANY.freightZh, alternateName:COMPANY.freightEn, url:origin,
  logo:origin+'images/brand/heaven-born-wing-logo-v1.png',
} as const;
