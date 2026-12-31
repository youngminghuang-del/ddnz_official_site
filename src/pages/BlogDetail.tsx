import seoTitleOverrides from '../data/seoTitleOverrides.json';
import { addGulfRefrigerationSelection } from '../lib/gulfRefrigerationSelection';
import { addEgyptFreightArticleLink } from '../lib/egyptFreightArticleLink';
import { addSpanishCaseQuote } from '../lib/spanishCaseQuote';
import { addLatinAmericaFreightTiming } from '../lib/latinAmericaFreightTiming';
import { addAlibabaBuyingGuidance, alibabaArticleDescription, alibabaArticleSlug } from '../lib/alibabaArticleBuying';
import { addPrivacyBuyingLinks, positionPrivacyPost, privacyArticleSeo, privacyArticleSlug } from '../lib/privacyArticleSeo';
import { bindPrivacyWorksheet } from '../lib/privacyWorksheet.mjs';
import { normalizeQuoteHtml } from '../lib/quoteLinkPolicy.mjs';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ArticleReadingContent from '../features/article-reading/ArticleReadingContent';
import { articleUi, normalizeNotionLinks, buildPrimaryCta } from '../features/article-reading/model';
import notionBlogPosts from '../data/notionBlogData.json';
import { mobileArticleDiscovery } from '../data/mobileArticleDiscovery.mjs';
import { kitchenArticleDiscovery } from '../data/kitchenArticleDiscovery.mjs';
import SourcingHomepageNav from '../components/SourcingHomepageNav';
import Footer from '../components/Footer';
import { ThaiSiteFooter, ThaiSiteHeader } from '../features/thai-preview/ThaiSiteChrome';
import { useLanguage } from '../contexts/LanguageContext';
import SchemaMarkup from '../components/SchemaMarkup';
import SEO from '../components/SEO';
import { trackEvent } from '../lib/analytics';
import {
  articleLocalePrefix,
  articleRoutePath,
  canonicalSitePath,
  findArticleByRoute,
  getArticleHreflangSet,
} from '../lib/notionArticleRouting';
import type { BlogPost } from '../types/content';

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const progressSent = useRef(new Set<number>());
  const { language: navigationLanguage } = useLanguage();
  const location = useLocation();
  const language = location.pathname.startsWith('/th/blog/') ? 'th' : location.pathname.startsWith('/pl/blog/') ? 'pl' : location.pathname.startsWith('/id/blog/') ? 'id' : navigationLanguage;
  useEffect(() => {
    if (language === 'pl' || language === 'th') document.documentElement.lang = language;
  }, [language]);
  // Indonesian is authored for articles; the rest of the site retains its existing navigation.
  const prefix = language === 'id' || language === 'pl' ? '' : articleLocalePrefix(language);
  const ui = articleUi[language];

  useEffect(() => {
    if (!slug) return;
    setIsLoading(true);
    const found = positionPrivacyPost(findArticleByRoute(notionBlogPosts as BlogPost[], language, slug));
    setPost(found || null);
    setIsLoading(false);
    progressSent.current.clear();
    window.scrollTo(0, 0);

    if (found) {
      trackEvent('blog_view', {
        page_title: found.title,
        page_id: found.id,
        page_slug: found.slug || found.id,
        lead_goal: found.leadGoal,
        product_category: found.productCategory,
      });
    }
  }, [language, slug]);

  useEffect(() => {
    if (!post) return;

    const onScroll = () => {
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (documentHeight <= 0) return;
      const progress = Math.min(100, Math.round((window.scrollY / documentHeight) * 100));
      [25, 50, 75, 100].forEach((threshold) => {
        if (progress >= threshold && !progressSent.current.has(threshold)) {
          progressSent.current.add(threshold);
          trackEvent('article_read_progress', {
            article_slug: post.slug || post.id,
            progress_percent: threshold,
            lead_goal: post.leadGoal,
            product_category: post.productCategory,
          });
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [post]);

  // Keep the HTML prop stable across hash-navigation/context renders so native
  // form nodes, input values and their listeners are not replaced.
  const articleHtml = useMemo(() => ({
    __html: addEgyptFreightArticleLink(post?.slug, addGulfRefrigerationSelection(post?.slug, addSpanishCaseQuote(post?.slug, addLatinAmericaFreightTiming(post?.slug, addAlibabaBuyingGuidance(post?.slug, addPrivacyBuyingLinks(post?.slug, normalizeQuoteHtml(normalizeNotionLinks(post?.content || '')))))))),
  }), [post?.content, post?.slug]);

  useEffect(() => {
    if (!isLoading && post?.slug === 'top-10-privacy-screen-protector-manufacturers-china') return bindPrivacyWorksheet();
  }, [post, isLoading]);

  const primaryCta = useMemo(() => (post ? buildPrimaryCta(post, prefix, ui) : null), [post, prefix, ui]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center font-sans">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#0b4f8a] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 font-medium">{ui.loading}</p>
        </div>
      </div>
    );
  }

  if (!post || !primaryCta) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 font-sans">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">{ui.missing}</h1>
        <Link to={canonicalSitePath(prefix || '/')} className="text-[#0b4f8a] font-bold flex items-center hover:underline">
          <ArrowLeft className="mr-2 h-4 w-4 rtl:ml-2 rtl:mr-0 rtl:rotate-180" /> {ui.back}
        </Link>
      </div>
    );
  }

  const suffix = ' | DDNZ Global';
  const rawTitle = post.title.trim();
  const maxTitleLen = 65;
  const titleLead = rawTitle.split(/[:：]/, 1)[0].trim();
  const maxPrefix = maxTitleLen - suffix.length - 1;
  const prefixCandidate = rawTitle.slice(0, maxPrefix);
  const prefixSpace = prefixCandidate.lastIndexOf(' ');
  const completePrefix = prefixSpace > maxPrefix * 0.72
    ? prefixCandidate.slice(0, prefixSpace)
    : prefixCandidate;
  const articleDiscovery = kitchenArticleDiscovery[post.slug || ''] || mobileArticleDiscovery[post.slug || ''];
  const privacySeo = post.slug === privacyArticleSlug ? privacyArticleSeo : undefined;
  const seoTitle = post.slug === "top-10-fast-food-equipment-suppliers-china" ? seoTitleOverrides["/blog/top-10-fast-food-equipment-suppliers-china/"] : post.slug === "fried-chicken-shop-equipment-cost-china" ? seoTitleOverrides["/blog/fried-chicken-shop-equipment-cost-china/"] : post.slug === "chattogram-port-fcl-storage-charges-january-2027" ? seoTitleOverrides["/blog/chattogram-port-fcl-storage-charges-january-2027/"] : post.slug === "pizza-restaurant-equipment-cost-saudi-arabia" ? seoTitleOverrides["/blog/pizza-restaurant-equipment-cost-saudi-arabia/"] : post.slug === "600x400-bakery-trays-10-tray-combi-oven" ? seoTitleOverrides["/blog/600x400-bakery-trays-10-tray-combi-oven/"] : post.slug === "1200mm-refrigerated-cake-display-case-capacity" ? seoTitleOverrides["/blog/1200mm-refrigerated-cake-display-case-capacity/"] : post.slug === "melbourne-restaurant-tableware-kitchen-equipment-china" ? seoTitleOverrides["/blog/melbourne-restaurant-tableware-kitchen-equipment-china/"] : post.slug === "ship-sofa-from-china-or-buy-in-australia" ? seoTitleOverrides["/blog/ship-sofa-from-china-or-buy-in-australia/"] : post.slug === "china-to-australia-furniture-door-delivery" ? seoTitleOverrides["/blog/china-to-australia-furniture-door-delivery/"] : post.slug === "how-to-palletize-cartons-for-export" ? seoTitleOverrides["/blog/how-to-palletize-cartons-for-export/"] : post.slug === "foshan-furniture-auckland-container-unpacking" ? seoTitleOverrides["/blog/foshan-furniture-auckland-container-unpacking/"] : post.slug === "foshan-sofas-perth-40hq-loading-plan" ? seoTitleOverrides["/blog/foshan-sofas-perth-40hq-loading-plan/"] : post.slug === "foshan-wooden-chairs-new-zealand-fumigation" ? seoTitleOverrides["/blog/foshan-wooden-chairs-new-zealand-fumigation/"] : post.slug === "foshan-wood-furniture-shipping-sydney-documents" ? seoTitleOverrides["/blog/foshan-wood-furniture-shipping-sydney-documents/"] : post.slug === "guangzhou-yongfu-branded-auto-parts-thailand-lcl" ? seoTitleOverrides["/th/blog/guangzhou-yongfu-branded-auto-parts-thailand-lcl/"] : post.slug === "dongguan-humen-womenswear-thailand-lcl-named-importer" ? seoTitleOverrides["/th/blog/dongguan-humen-womenswear-thailand-lcl-named-importer/"] : post.slug === "foshan-nanzhuang-tiles-thailand-lcl-unloading" ? seoTitleOverrides["/th/blog/foshan-nanzhuang-tiles-thailand-lcl-unloading/"] : post.slug === "dongguan-houjie-shoe-samples-bangkok-exhibition-lcl" ? seoTitleOverrides["/th/blog/dongguan-houjie-shoe-samples-bangkok-exhibition-lcl/"] : post.slug === "guangzhou-guihuagang-bags-thailand-lcl-split-delivery" ? seoTitleOverrides["/th/blog/guangzhou-guihuagang-bags-thailand-lcl-split-delivery/"] : post.slug === "guangzhou-zhongda-fabric-rolls-thailand-lcl-duty-paid" ? seoTitleOverrides["/th/blog/guangzhou-zhongda-fabric-rolls-thailand-lcl-duty-paid/"] : post.slug === "foshan-lecong-dining-furniture-thailand-lcl-packing" ? seoTitleOverrides["/th/blog/foshan-lecong-dining-furniture-thailand-lcl-packing/"] : post.slug === "yantian-laem-chabang-bangkok-fcl-new-year-delivery" ? seoTitleOverrides["/th/blog/yantian-laem-chabang-bangkok-fcl-new-year-delivery/"] : post.slug === "zhongshan-guzhen-lighting-thailand-lcl-cutoff" ? seoTitleOverrides["/th/blog/zhongshan-guzhen-lighting-thailand-lcl-cutoff/"] : post.slug === "dongguan-changan-hardware-thailand-lcl-invoice" ? seoTitleOverrides["/th/blog/dongguan-changan-hardware-thailand-lcl-invoice/"] : post.slug === "guangzhou-shaxi-kitchenware-thailand-lcl-duty-paid" ? seoTitleOverrides["/th/blog/guangzhou-shaxi-kitchenware-thailand-lcl-duty-paid/"] : privacySeo?.title || articleDiscovery?.title || (post.slug === 'cheap-speakers-china-african-trader-verification'
    ? 'Cheap China Speakers: African Trader Verification | DDNZ Global'
    : rawTitle.length + suffix.length <= maxTitleLen
      ? `${rawTitle}${suffix}`
      : titleLead.length >= 24 && titleLead.length + suffix.length <= maxTitleLen
        ? `${titleLead}${suffix}`
        : `${completePrefix.trim()}…${suffix}`);
  const articleDescription = post.slug === alibabaArticleSlug ? alibabaArticleDescription : post.summary;
  const rawDesc = articleDescription || post.title;
  const descCandidate = rawDesc.slice(0, 154);
  const descSpace = descCandidate.lastIndexOf(' ');
  const seoDesc = post.slug === "top-10-fast-food-equipment-suppliers-china" ? "Compare 10 suppliers in China for a fried chicken or burger shop. See who to ask about breading, frying, holding and prep, with a sample quote request." : post.slug === "fried-chicken-shop-equipment-cost-china" ? "Plan a fried chicken shop in Riyadh. See China equipment prices, compare open and pressure fryers and check your installed cost against a local quote." : post.slug === "chattogram-port-fcl-storage-charges-january-2027" ? "Importing from China to Bangladesh? Check whether 14 free days cover Chattogram port rent, compare sailings and plan delivery before your factory needs the goods." : post.slug === "pizza-restaurant-equipment-cost-saudi-arabia" ? "Compare China equipment prices for a Riyadh pizza shop. Add sea freight and installation, check oven output and size your dough mixer before you buy." : post.slug === "600x400-bakery-trays-10-tray-combi-oven" ? "Compare Gastronorm (GN 1/1) and Euronorm (600 × 400 mm) trays, check oven runners and calculate the cost of replacing 60 pans before ordering from China." : post.slug === "1200mm-refrigerated-cake-display-case-capacity" ? "Test cake board sizes and spacing with a shelf calculator. See what to measure before ordering a refrigerated cake display from China for a Sydney shop." : post.slug === "melbourne-restaurant-tableware-kitchen-equipment-china" ? "Plan tableware quantities and kitchen equipment for a 60-seat Melbourne noodle shop. Check carton sizes, cooking capacity and bench depth before ordering from China." : post.slug === "ship-sofa-from-china-or-buy-in-australia" ? "Compare buying a sofa in Australia with shipping one from Foshan alone or with a dining set. Work out the break-even cost before you pay a deposit." : post.slug === "china-to-australia-furniture-door-delivery" ? "Compare driveway delivery and a full moving service for 11 cubic metres of furniture from Foshan to Melbourne, including uncrating, assembly and disposal." : post.slug === "how-to-palletize-cartons-for-export" ? "See how 24 cartons fit on one pallet. Compare layouts, check IPPC treatment codes and measure the finished load for an export freight quote." : post.slug === "foshan-furniture-auckland-container-unpacking" ? "Shipping furniture from Foshan to Auckland? Check if your warehouse can receive the container and compare devanning, empty return and delivery charges." : post.slug === "foshan-sofas-perth-40hq-loading-plan" ? "See how a Perth buyer can check a 40ft high cube loading plan for 48 cartons of sofas, chaises and ottomans before booking freight from Foshan." : post.slug === "foshan-wooden-chairs-new-zealand-fumigation" ? "Shipping solid wood dining chairs from Foshan to Auckland? Find out when to plan for inspection, what to ask the factory and how to check the timber packing." : post.slug === "foshan-wood-furniture-shipping-sydney-documents" ? "Ship wooden dining tables and sideboards from Foshan to Sydney. See how to arrange pickup, measure the packed furniture and compare LCL quotes for shop delivery." : post.slug === "guangzhou-yongfu-branded-auto-parts-thailand-lcl" ? "ส่งใบปัดน้ำฝนมีแบรนด์และไส้กรองแอร์จากถนนหย่งฝู กว่างโจว มาไทยแบบ LCL เช็กรูปสินค้า เลขอะไหล่ เอกสารแหล่งซื้อ และข้อมูลขอราคาส่งถึงร้านรวมภาษี" : post.slug === "dongguan-humen-womenswear-thailand-lcl-named-importer" ? "ส่งเสื้อผ้าสตรีจากหูเหมินถึงคลังลาดกระบังแบบ LCL เทียบราคาส่งถึงที่รวมภาษี เช็กชื่อผู้นำเข้า ผู้จ่ายภาษี และเอกสารให้ฝ่ายบัญชี" : post.slug === "foshan-nanzhuang-tiles-thailand-lcl-unloading" ? "ส่งกระเบื้อง 4 พาเลตจากหนานจวง ฝอซาน ถึงไซต์ในกรุงเทพฯ เทียบค่าขนลงเมื่อไซต์จัดรถยกเองกับให้ DDNZ จัดให้" : post.slug === "dongguan-houjie-shoe-samples-bangkok-exhibition-lcl" ? "วางแผนส่งรองเท้าตัวอย่างจากโฮ่วเจีย ตงกวน แบบ LCL ให้ทันเข้าบูธในกรุงเทพฯ เช็กวันปล่อยของ คิวรถ จุดลงสินค้า และคนรับที่บูธ" : post.slug === "guangzhou-guihuagang-bags-thailand-lcl-split-delivery" ? "กระเป๋าจากกุ้ยฮวากั่ง กว่างโจว พร้อมส่งวันเดียวกันและใช้ผู้นำเข้ารายเดียว รวมเป็นชิปเมนต์เดียวเพื่อลดต้นทุน แล้วแยกส่งกรุงเทพฯ และชลบุรีหลังผ่านพิธีการ" : post.slug === "guangzhou-zhongda-fabric-rolls-thailand-lcl-duty-paid" ? "วิธีวัดผ้าม้วนยาวจากตลาดจงต้า กว่างโจว เช็กเงื่อนไขรับเข้าคลัง คิดค่าระวาง และขอราคาส่งถึงโรงงานในไทยรวมภาษี" : post.slug === "foshan-lecong-dining-furniture-thailand-lcl-packing" ? "DDNZ เล่าจากงานส่งโต๊ะเก้าอี้จากเล่อฉง ฝอซาน ถึงร้านอาหารในกรุงเทพฯ เมื่อเดือนพฤศจิกายน พร้อมตัวอย่างเทียบราคาส่งรวมภาษีแบบแพ็กแบนกับแบบประกอบเสร็จ" : post.slug === "yantian-laem-chabang-bangkok-fcl-new-year-delivery" ? "วางแผนส่งราวแขวนเสื้อผ้า 1 ตู้จากเหยียนเถียนผ่านแหลมฉบังไปกรุงเทพฯ เช็กวันตรวจปล่อย คิวลากตู้ เวลารับของที่คลัง และกำหนดคืนตู้เปล่าช่วงปีใหม่ 2569–2570" : post.slug === "la-long-beach-port-congestion-chicago-rail-december-2026" ? "See the December 11 LA and Long Beach rail backlog and track a Yantian container through customs clearance, duty payment and Chicago pickup." : post.slug === "zhongshan-guzhen-lighting-thailand-lcl-cutoff" ? "เมื่อโป๊ะแก้วจากกู่เจิ้นไม่ทันปิดรับสินค้า ดูว่าโคมไหนติดตั้งได้ก่อน และเทียบค่าระวางขั้นต่ำกับราคาส่งถึงโรงแรมในไทยแบบรวมภาษี" : post.slug === "dongguan-changan-hardware-thailand-lcl-invoice" ? "ดูวิธีแยกขายึดเหล็กกับสลักเกลียวใน CI จากฉางอาน ตงกวน และใช้สเปก ราคา PL และที่อยู่ผู้รับขอราคาส่งถึงไทยแบบรวมภาษี" : post.slug === "guangzhou-shaxi-kitchenware-thailand-lcl-duty-paid" ? "ส่งของใช้ร้านอาหาร 18 กล่องจากตลาดซาซี กว่างโจว ถึงกรุงเทพฯ ให้ DDNZ รับของจากสามร้าน ดูราคาส่งถึงที่รวมภาษีก่อนจองและเช็กค่าใช้จ่ายหลังเรือออก" : post.slug === "commercial-ice-machine-water-filter-selection" ? "تعرّف على طريقة اختيار فلتر ماكينة الثلج في المقهى. راجع ضغط الماء وتدفّقه أثناء تعبئة آلة الإسبريسو، ثم قارن خيارات معالجة العسر." : privacySeo?.description || articleDiscovery?.description || (rawDesc.length > 155
    ? `${(descSpace > 112 ? descCandidate.slice(0, descSpace) : descCandidate).trim()}…`
    : rawDesc);
  const postPath = articleRoutePath(post);
  const articleHreflang = getArticleHreflangSet(post, notionBlogPosts as BlogPost[]);
  const verifiedDate = post.lastVerified || post.lastEdited?.slice(0, 10) || post.date;

  return (
    <div className="ddnz-home article-reading-page min-h-screen font-sans">
      <SEO
        title={seoTitle}
        description={seoDesc}
        keywords={`${post.primaryQuery || post.category}, China sourcing, China freight forwarder, DDNZ Global`}
        contentLanguage={language}
        canonicalPath={postPath}
        alternateUrls={articleHreflang.alternates}
        image={post.thumbnailUrl}
        type="article"
        publishedTime={post.date}
        modifiedTime={post.lastEdited || verifiedDate}
      />
      <SchemaMarkup
        type="BlogPosting"
        data={{
          headline: post.title,
          inLanguage: language,
          description: articleDescription,
          image: post.thumbnailUrl,
          datePublished: post.date,
          dateModified: post.lastEdited || verifiedDate,
          url: `https://www.ddnzglobal.com${postPath}`,
          governed: Boolean(post.governed),
        }}
      />
      {language === 'th' ? <ThaiSiteHeader page={postPath} articleAlternates={articleHreflang.alternates} />
        : <SourcingHomepageNav articleAlternates={articleHreflang.alternates} />}

      <ArticleReadingContent
        post={post}
        language={language}
        articleHtml={articleHtml}
        primaryCta={primaryCta}
        discovery={articleDiscovery}
        onDiscovery={(href) => trackEvent('article_equipment_click', { article_slug: post.slug, link_path: href })}
        onCta={(action) => trackEvent('article_cta_click', {
          article_slug: post.slug || post.id,
          cta_type: action || post.primaryCTA || 'Freight Quote',
          lead_goal: post.leadGoal,
          product_category: post.productCategory,
        })}
      />

      {language === 'th' ? <ThaiSiteFooter page={postPath} articleAlternates={articleHreflang.alternates} /> : <Footer />}


    </div>
  );
}
