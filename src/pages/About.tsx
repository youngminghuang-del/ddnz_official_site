import { thaiAboutCopy } from '../features/company-identity/thaiCompanyCopy';
import { ThaiBreadcrumbs } from '../features/thai-preview/pageIdentity';
import { thaiRoutes } from '../features/thai-preview/routes.mjs';
import SourcingHomepageNav from '../components/SourcingHomepageNav';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { useLanguage } from '../contexts/LanguageContext';
import { aboutCopy, aboutMeta } from '../features/company-identity/aboutCopy';
import AboutProfiles, { AboutProfileHero } from '../features/company-identity/AboutProfiles';
import { aboutProfilePath } from '../features/company-identity/aboutProfileContent';
import type { RegistrationLocale } from '../features/company-identity/registrationCopy';

const aboutLocales: readonly RegistrationLocale[] = ['en','zh','es','fr','pt','ru','tr','ar','th','vi','ja','ko'];

export default function About({ locale }: { locale?: 'th' } = {}) {
  const { language } = useLanguage();
  const displayLocale = locale ?? language;
  const about = locale === 'th' ? thaiAboutCopy : aboutCopy[language];
  const meta = aboutMeta(language);
  const path = aboutProfilePath(displayLocale, '/about/');
  const url = `https://www.ddnzglobal.com${path}`;
  return <div className="about-page about-product-led about-detailed" dir={displayLocale === 'ar' ? 'rtl' : 'ltr'}>
    {locale !== 'th' && <>
      <SEO title={meta.title} description={meta.desc} image={meta.image} contentLanguage={language} canonicalPath={path}
        alternateUrls={aboutLocales.map(lang => ({
          hrefLang: lang === 'zh' ? 'zh-CN' : lang, href: `https://www.ddnzglobal.com${aboutProfilePath(lang, '/about/')}`,
        }))}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
        '@context':'https://schema.org','@type':'AboutPage','@id':`${url}#page`,url,name:about.title,description:about.description,
        inLanguage:language==='zh'?'zh-CN':language,about:{'@type':'Organization',name:'DDNZ Global',url:'https://www.ddnzglobal.com/'},
      })}}/>
      <SourcingHomepageNav/>
    </>}
    <main id="main-content">
      {locale==='th' && <ThaiBreadcrumbs route={thaiRoutes.about} className="about-inner about-native-trail text-sm"/>}
      <AboutProfileHero locale={displayLocale}/>
      <AboutProfiles locale={displayLocale}/>
    </main>
    {locale!=='th' && <Footer/>}
  </div>;
}
