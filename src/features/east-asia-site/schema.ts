import { ddnzOrganization, hbOrganization } from './organizationSchema';
import { getLocalizedHomeFaqs } from '../../data/homeFaqData';
import { canonicalSiteUrl } from '../../lib/notionArticleRouting';
import { eastAsiaSitePath } from './routes.mjs';
import { sitePages, type SiteLocale } from './content';
import { searchDescription } from './contentTypes';
import { siteLabels } from './labels';

function pageIsFreightRoute(base: string) {
  return base.startsWith('/shipping-from-china-to-') || base.startsWith('/air-freight-from-china-to-');
}

export function eastAsiaSiteTrail(base: string, locale: SiteLocale) {
  if (base === '/') return [];
  const parent = base.startsWith('/sourcing-services/') && base !== '/sourcing-services/' ? '/sourcing-services/'
    : base.startsWith('/sourcing/') || base === '/screen-protectors/' ? '/products/'
    : base.startsWith('/screen-protectors/') ? '/screen-protectors/'
    : pageIsFreightRoute(base) ? '/services/sea-freight/' : '';
  return [{ name: siteLabels[locale].home, path: eastAsiaSitePath(locale, '/') },
    ...(parent ? [{name:sitePages[parent][locale].label,path:eastAsiaSitePath(locale,parent)}] : []),
    {name:sitePages[base][locale].label,path:eastAsiaSitePath(locale,base)}];
}

export function eastAsiaSiteSchema(base: string, locale: SiteLocale) {
  const page = sitePages[base];
  const content = page[locale];
  const url = canonicalSiteUrl(eastAsiaSitePath(locale, base));
  const trail = eastAsiaSiteTrail(base, locale);
  const provider = page.goal==='Freight Export' ? hbOrganization : ddnzOrganization;
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': base === '/about/' ? 'AboutPage' : base === '/get-a-quote/' ? 'ContactPage'
      : base === '/insights/' || base === '/products/' ? 'CollectionPage' : 'WebPage', '@id': url, url,
      name: content.heading, description: searchDescription(content), inLanguage: locale,
      publisher:{'@id':ddnzOrganization['@id']},
      ...(base === '/about/' ? {about:[{'@id':ddnzOrganization['@id']},{'@id':hbOrganization['@id']}]} : {}),
      ...(trail.length ? {breadcrumb:{'@id': url+'#breadcrumb'}} : {}),
      ...(page.goal ? {mainEntity:{'@id':url+'#service'}} : {}) },
    ...(base === '/' ? [{
      '@type':'FAQPage', '@id':url+'#faq', url, inLanguage:locale,
      mainEntity:getLocalizedHomeFaqs(locale).map(({question,answer})=>({
        '@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer},
      })),
    }] : []),
    ...(page.goal ? [{
      '@type': 'Service', '@id':url+'#service', url, name:content.heading, description:searchDescription(content),
      provider:{'@id':provider['@id']}, serviceType:content.label,
      ...(page.geo ? {areaServed:{'@type':'Country',name:page.geo.label[locale]}} : {}),
    }] : []),
    ...(trail.length ? [{
      '@type':'BreadcrumbList','@id':url+'#breadcrumb',
      itemListElement:trail.map(({name,path},i) => ({'@type':'ListItem',position:i+1,name,item:canonicalSiteUrl(path)})),
    }] : []),
    ddnzOrganization,
    ...(base === '/' || base === '/about/' || page.goal==='Freight Export' ? [hbOrganization] : []),
  ] };
}

