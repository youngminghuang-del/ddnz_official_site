import type { ReactNode } from 'react';
import SourcingHomepageHero from '../components/SourcingHomepageHero';
import { useLanguage } from '../contexts/LanguageContext';
import { HomeFreightSections } from '../features/product-positioning/HomeFreightSections';
import { useVietnameseHomepage } from '../features/vietnamese-preview/homeLocale';
import { useThaiHomepage } from '../features/thai-preview/homeLocale';

export default function HomepageMain({ children }: { children: ReactNode }) {
  const { language } = useLanguage();
  const thai = useThaiHomepage();
  const vietnamese = useVietnameseHomepage();
  return <main id={thai || vietnamese ? 'main-content' : undefined} className={thai ? 'thai-home' : undefined}>
    <SourcingHomepageHero />
    <HomeFreightSections language={language} />
    {children}
  </main>;
}
