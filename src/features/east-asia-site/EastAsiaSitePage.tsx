import { eastAsiaHomeHead } from './homeCopy';
import { useLocation } from 'react-router-dom';
import { searchDescription } from './contentTypes';
import SEO from '../../components/SEO';
import EastAsiaSiteContent from './EastAsiaSiteContent';
import { sitePages, type SiteLocale } from './content';
import { eastAsiaSiteAlternates, eastAsiaSitePath, eastAsiaSiteRoute } from './routes.mjs';
import '../freight/freight.css';
import '../freight/gulf-stories.css';
import '../freight/country-editorial.css';
import '../freight/candidate-markets/candidate.css';
import './east-asia-site.css';

export default function EastAsiaSitePage() {
  const {pathname} = useLocation();
  const route = eastAsiaSiteRoute(pathname);
  if (!route) return null;
  const {base} = route;
  const locale = route.locale as SiteLocale;
  const page = sitePages[base];
  return <>
    <SEO title={base==='/' ? eastAsiaHomeHead[locale].title : page[locale].heading+' | DDNZ Global'} description={searchDescription(page[locale])} contentLanguage={locale}
      canonicalPath={eastAsiaSitePath(locale,base)} image={page.image} alternateUrls={eastAsiaSiteAlternates(base)}/>
    <EastAsiaSiteContent key={pathname} base={base} locale={locale}/>
  </>;
}
