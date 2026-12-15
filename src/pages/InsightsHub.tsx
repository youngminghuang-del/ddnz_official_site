import { positioning } from '../features/search-intent/positioning.mjs';
import BuyerDecisionContent from '../features/search-intent/BuyerDecisionContent';
import { useEffect, type ReactNode } from "react";
import notionBlogPosts from "../data/notionBlogData.json";
import SourcingHomepageNav from "../components/SourcingHomepageNav";
import Footer from "../components/Footer";
import { useLanguage } from "../contexts/LanguageContext";
import SEO from "../components/SEO";
import { trackEvent } from "../lib/analytics";
import { listingArticles } from '../features/insights/listingData';
import { getEarlyListing } from '../features/insights/earlyListing';
import ListingSlot from '../features/insights/ListingSlot';

const articles = listingArticles(notionBlogPosts);

export default function InsightsHub({ thaiHeader }: { thaiHeader?: { breadcrumbs: ReactNode; description: string } } = {}) {
  const { language: siteLanguage } = useLanguage();
  const language = thaiHeader ? 'th' : siteLanguage;
  const thai = Boolean(thaiHeader);
  const Content = thai ? 'main' : 'div';
  const Results = thai ? 'section' : 'main';
  const seoMetrics: Record<string, { title: string; desc: string; keywords: string }> = {
    en: {
      title: 'Global Supply Chain Insights & Cargo News | DDNZ',
      desc: 'Stay informed with our curated global shipping guides, cross-border trade guidelines, and international supply chain trends.',
      keywords: 'global supply chain, shipping news china, cross-border e-commerce ddp, ocean freight guides, air cargo metrics'
    },
    zh: {
      title: '中国采购、验货与出口洞察 | DDNZ Global',
      desc: 'DDNZ Global 为国际进口商提供中国采购、供应商核验、质量控制、集货出口与国际货运的实用指南。',
      keywords: '中国采购资讯, 供应商核验, 中国验货, 集货出口, 国际供应链, DDNZ Global'
    },
    ru: {
      title: 'Аналитика закупок и экспорта из Китая | DDNZ Global',
      desc: 'Практические материалы DDNZ Global о поставщиках, инспекциях, консолидации, экспорте и международной логистике из Китая.',
      keywords: 'новости логистики из китая, вэд китай рф, таможенная очистка грузов, ставки фрахта, карго шэньчжэнь'
    },
    fr: {
      title: 'Conseils sourcing et export depuis la Chine | DDNZ Global',
      desc: 'Guides pratiques DDNZ Global sur les fournisseurs, l’inspection, la consolidation, l’export et le fret international depuis la Chine.',
      keywords: 'actus transit chine europe, réglementation amazon fba, douane importations france, tarifs expédition maritime'
    },
    es: {
      title: 'Guías de compras y exportación desde China | DDNZ Global',
      desc: 'Guías prácticas de DDNZ Global sobre proveedores, inspección, consolidación, exportación y transporte internacional desde China.',
      keywords: 'logística china, noticias de transporte, flete marítimo china, carga aérea, comercio internacional'
    },
    ar: {
      title: 'أدلة التوريد والتصدير من الصين | DDNZ Global',
      desc: 'أدلة عملية من DDNZ Global حول الموردين والفحص والتجميع والتصدير والشحن الدولي من الصين.',
      keywords: 'الشحن من الصين، الشحن البحري، الشحن الجوي، الخدمات اللوجستية، التجارة الدولية'
    },
    pt: {
      title: 'Guias de sourcing e exportação da China | DDNZ Global',
      desc: 'Guias práticos sobre fornecedores, inspeção, consolidação, exportação e transporte internacional a partir da China.',
      keywords: 'sourcing na China, inspeção de fornecedores, consolidação, exportação da China, logística internacional'
    },
    tr: {
      title: 'Çin’den tedarik ve ihracat rehberleri | DDNZ Global',
      desc: 'Çin’de tedarikçi, denetim, konsolidasyon, ihracat ve uluslararası taşımacılık için uygulamalı rehberler.',
      keywords: 'Çin tedarik, tedarikçi denetimi, konsolidasyon, Çin ihracat, uluslararası lojistik'
    },
  };

  const currentSEO = { ...(seoMetrics[siteLanguage] || seoMetrics.en), title: positioning[siteLanguage].insightsTitle, desc: positioning[siteLanguage].insightsDescription };

  useEffect(() => {
    trackEvent('insights_hub_view', {
      event_category: 'Engagement',
      event_label: 'Insights Hub View',
    });

    if (!getEarlyListing()) window.scrollTo(0, 0);
  }, []);


  return (
    <div className="ddnz-home flex min-h-screen flex-col justify-between bg-[#fbfaf7] font-sans text-slate-900">
      {!thai && <SEO title={currentSEO.title} description={currentSEO.desc} keywords={currentSEO.keywords} />}
      <Content id={thai ? 'main-content' : undefined}>
        {!thai && <SourcingHomepageNav />}

        {/* Page Header */}
        <section className="border-b border-[#e3ddd5] bg-[#f4f1eb] px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
          <div className="mx-auto max-w-[1216px] border-s-2 border-[#a34b28] ps-3 sm:ps-4">
            {thaiHeader?.breadcrumbs}
            <h1 className="m-0 max-w-5xl text-pretty text-[clamp(1.5rem,3.3vw,2.65rem)] font-extrabold leading-[1.15] text-[var(--ddnz-ink)]">
              {thai ? 'คู่มือจัดซื้อ ตรวจสินค้า และขนส่งจากจีน' : positioning[siteLanguage].insightsHeading}
            </h1>
            <p className="mb-0 mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {thaiHeader?.description ?? positioning[siteLanguage].insightsDescription}
            </p>
          </div>
        </section>

        <Results className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
          <ListingSlot config={{ locale: language, articles }} />
          <BuyerDecisionContent page="insights" locale={language} />
        </Results>
      </Content>

      {!thai && <Footer />}
    </div>
  );
}
