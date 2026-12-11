import type { ReactNode } from 'react';
import HomeFactoryGallery from '../features/product-positioning/HomeFactoryGallery';
import SourcingHomepageHero from '../components/SourcingHomepageHero';
import { useLanguage } from '../contexts/LanguageContext';
import { HomeFreightSections } from '../features/product-positioning/HomeFreightSections';
import { useVietnameseHomepage } from '../features/vietnamese-preview/homeLocale';
import { useThaiHomepage } from '../features/thai-preview/homeLocale';

export default function HomepageMain({ children }: { children: ReactNode }) {
  const { language } = useLanguage();
  const thai = useThaiHomepage();
  const vietnamese = useVietnameseHomepage();
  const factoryLanguage = vietnamese ? 'vi' : thai ? 'th' : language;
  return <main id={thai || vietnamese ? 'main-content' : undefined} className={thai ? 'thai-home' : undefined}>
    <SourcingHomepageHero afterProducts={<HomeFactoryGallery language={factoryLanguage} />} />
    <HomeFreightSections language={language} />
    {children}
  </main>;
}
