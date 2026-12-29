import { eastAsiaSiteNativeLinks } from '../east-asia-site/routes.mjs';
import { eastAsiaLanguageNames, eastAsiaNativeAlternate } from '../freight/east-asia-native/copy';
import { isVietnameseAvailable, vietnameseRouteFor } from '../vietnamese-preview/routes.mjs';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Globe2, Menu, X } from 'lucide-react';
import FreightDestinationDirectory, { LocalizedFreightDestinationMenu, localizedFreightDirectoryLabels } from '../../components/FreightDestinationDirectory';
import DdnzBrand from '../../components/DdnzBrand';
import { SiteFooterContacts, SiteFooterFrame } from '../../components/Footer';
import { FreightExecutorRibbon, SiteHeaderFrame } from '../../components/SiteHeaderFrame';
import { COMPANY } from '../../config/companyIdentity';
import { navigationPath, siteLanguageNames, supportedNavigationLanguages } from '../../lib/productLanguageRouting';
import { canonicalSitePath, type ArticleHreflangSet } from '../../lib/notionArticleRouting';
import { thaiPreviewBasePath, thaiRoutes, thaiServiceRoutes } from './routes.mjs';

const freightRole = 'DDNZ · ผลิตและส่งออก | HB · ให้บริการขนส่ง';
const quoteLabel = 'ขอใบเสนอราคา';
const sourcingLinks = [
  { href: thaiServiceRoutes['supplier-search'], label: 'หาโรงงานในจีน' },
  { href: thaiServiceRoutes['inspection-quality-control'], label: 'ตรวจคุณภาพสินค้าก่อนส่ง' },
  { href: thaiServiceRoutes['consolidation-export'], label: 'รวมสินค้าและส่งออก' },
];
import {toolPath,nav} from '../landed-cost/links.mjs';
const siteLinks = [
  { href: thaiRoutes.home, label: 'หน้าแรก' },
  { href: thaiRoutes.products, label: 'สินค้าและ OEM' },
  { href: thaiRoutes.sourcing, label: 'บริการจัดซื้อ' },
  { href: thaiRoutes.home + '#home-freight', label: 'บริการขนส่ง' },
  { href: thaiRoutes.freight, label: 'ขนส่งจากจีนมาไทย' },
  { href: toolPath('th'), label: nav.th },
  { href: thaiRoutes.insights, label: 'คู่มือ' },
];

type ThaiChromeProps = { page: string; articleAlternates?: Array<ArticleHreflangSet['alternates'][number] | {hrefLang:'vi';href:string}> };

function ThaiLanguageLinks({ page, inMenu = false, articleAlternates }: ThaiChromeProps & { inMenu?: boolean }) {
  const base = thaiPreviewBasePath(page);
  const nativeEastAsia = eastAsiaNativeAlternate(page);
  const eastAsiaLinks = eastAsiaSiteNativeLinks(page);
  if (nativeEastAsia && !eastAsiaLinks.some(link => link.hrefLang === nativeEastAsia.hrefLang)) eastAsiaLinks.push(nativeEastAsia);
  const vietnameseHref = isVietnameseAvailable() ? vietnameseRouteFor(base) : undefined;
  const linkClass = inMenu
    ? 'flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-[var(--ddnz-purple-soft)] focus-visible:outline-2 focus-visible:outline-[var(--ddnz-purple)] aria-[current=page]:bg-[var(--ddnz-purple-soft)]'
    : 'underline underline-offset-4';
  if (articleAlternates) return <>{[...articleAlternates, ...eastAsiaSiteNativeLinks(page)].map(({ hrefLang, href }) => {
    const lang = hrefLang === 'zh-cn' ? 'zh' : hrefLang;
    const name = lang === 'th' ? 'ไทย' : lang === 'vi' ? 'Tiếng Việt' : lang === 'id' ? 'Bahasa Indonesia' : lang === 'pl' ? 'Polski' : eastAsiaLanguageNames[lang] || siteLanguageNames[lang as keyof typeof siteLanguageNames];
    const path = new URL(href).pathname;
    return <a key={hrefLang} href={path} hrefLang={hrefLang} lang={hrefLang} className={linkClass}
      aria-current={path === page ? 'page' : undefined} data-native-navigation>{name}</a>;
  })}</>;
  return <>
    {supportedNavigationLanguages(base).map(language => {
      const lang = language === 'zh' ? 'zh-CN' : language;
      return <a key={language} className={linkClass} href={canonicalSitePath(navigationPath(base, language))} lang={lang} hrefLang={lang} data-native-navigation>{siteLanguageNames[language]}</a>;
    })}
    <a className={linkClass} href={page} aria-current="page" lang="th" hrefLang="th" data-native-navigation>ไทย</a>
    {vietnameseHref && <a className={linkClass} href={vietnameseHref} lang="vi" hrefLang="vi" data-native-navigation>Tiếng Việt</a>}
    {eastAsiaLinks.map(nativeEastAsia => <a key={nativeEastAsia.hrefLang} className={linkClass} href={new URL(nativeEastAsia.href).pathname} hrefLang={nativeEastAsia.hrefLang} lang={nativeEastAsia.hrefLang} data-native-navigation>{eastAsiaLanguageNames[nativeEastAsia.hrefLang]}</a>)}
  </>;
}

export function ThaiSiteHeader({ page, articleAlternates }: ThaiChromeProps) {
  const home = page === thaiRoutes.home;
  // The static homepage can be used before the locale bundle arrives. Preserve
  // both open disclosures when createRoot replaces the pre-rendered header.
  const [early] = useState(() => {
    const menu = home && typeof document !== 'undefined'
      ? document.querySelector('details[data-thai-home-menu][open]') : null;
    return { site: !!menu, freight: !!menu?.querySelector('[data-localized-freight-menu][open]') };
  });
  const [openMenu, setOpenMenu] = useState<'language' | 'site' | null>(early.site ? 'site' : null);
  const summary = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const languageButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const freight = page.startsWith('/th/shipping-from-china-to-') || page.startsWith('/th/services/');
  const languagesOpen = openMenu === 'language';
  const siteOpen = openMenu === 'site';

  useEffect(() => {
    if (early.freight) {
      const freightMenu = headerRef.current?.querySelector<HTMLDetailsElement>('#thai-mobile-navigation [data-localized-freight-menu]');
      if (freightMenu) freightMenu.open = true;
    }
  }, [early]);

  useEffect(() => {
    if (!openMenu) return;
    function outside(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpenMenu(null);
      (openMenu === 'site' ? summary.current ?? menuButton.current : languageButton.current)?.focus();
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [openMenu]);

  const quoteClass = 'min-h-12 items-center justify-center rounded-lg bg-[var(--ddnz-action)] px-4 text-sm font-bold text-white hover:bg-[var(--ddnz-coral-strong)]';
  const mobileNav = (
    <nav id="thai-mobile-navigation" aria-label="เมนูหลัก" hidden={!home && !siteOpen}
      className="absolute inset-x-0 top-full max-h-[calc(100dvh-120px)] overflow-y-auto border-t border-slate-200 bg-white px-5 pb-4 pt-2 shadow-xl xl:hidden">
      <div className="mx-auto grid max-w-2xl gap-1">
        {siteLinks.map(({ href, label }) => <a key={href} href={href} onClick={home ? () => setOpenMenu(null) : undefined} aria-current={page === href ? 'page' : undefined}
          className="rounded-lg px-3 py-3 font-semibold hover:bg-[var(--ddnz-purple-soft)] aria-[current=page]:bg-[var(--ddnz-purple-soft)]">{label}</a>)}
        <LocalizedFreightDestinationMenu prerender={home && typeof document === 'undefined'} language="th" />
        <a href={thaiRoutes.quote} className={`inline-flex ${quoteClass}`}>{quoteLabel}</a>
      </div>
    </nav>
  );
  return (
    <SiteHeaderFrame language="th" headerRef={headerRef} mobileOpen={siteOpen}>
      <div className="mx-auto flex h-[82px] max-w-[1536px] items-center justify-between gap-2 px-4 sm:px-8 lg:px-7 2xl:px-12">
        <a href={thaiRoutes.home} className="group flex shrink-0 items-center rounded-md py-1 pr-1 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)] focus-visible:ring-offset-4" aria-label="DDNZ Global — หน้าแรก">
          <DdnzBrand />
        </a>
        <nav aria-label="เมนูหลัก" className="hidden items-center gap-1 xl:flex 2xl:gap-3">
          {siteLinks.map(({ href, label }) => <a key={href} href={href} aria-current={page === href ? 'page' : undefined}
            className="rounded-lg px-2 py-2 text-sm font-semibold text-[var(--ddnz-ink)] hover:text-[var(--ddnz-purple-strong)] aria-[current=page]:bg-[var(--ddnz-purple-soft)]">{label}</a>)}
          <LocalizedFreightDestinationMenu prerender={home && typeof document === 'undefined'} language="th" desktop />
        </nav>
        <div className="flex shrink-0 items-center gap-1 xl:gap-3">
          <div className="relative">
            <button ref={languageButton} type="button" aria-label="เลือกภาษา" aria-expanded={languagesOpen} aria-controls="thai-language-menu"
              onClick={() => setOpenMenu(languagesOpen ? null : 'language')}
              className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-slate-200 px-2 text-sm font-semibold text-[var(--ddnz-purple-strong)] focus-visible:outline-2 focus-visible:outline-[var(--ddnz-purple)]">
              <Globe2 size={17} aria-hidden="true" />ไทย<ChevronDown size={14} className="hidden xl:block" aria-hidden="true" />
            </button>
            <nav id="thai-language-menu" aria-label="ภาษา" hidden={!languagesOpen}
              className="absolute end-0 top-full z-50 mt-3 grid max-h-[calc(100dvh-100px)] w-64 max-w-[calc(100vw-2rem)] grid-cols-2 gap-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              <ThaiLanguageLinks page={page} inMenu articleAlternates={articleAlternates} />
            </nav>
          </div>
          {home ? (
            <details data-thai-home-menu className="group/th-menu xl:hidden" open={siteOpen}>
              <summary ref={summary} aria-label="เมนูหลัก" aria-controls="thai-mobile-navigation"
                className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-lg text-[var(--ddnz-ink)] hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[var(--ddnz-purple)] [&::-webkit-details-marker]:hidden"
                onClick={event => {
                  event.preventDefault();
                  setOpenMenu(siteOpen ? null : 'site');
                }}>
                <Menu aria-hidden="true" className="group-open/th-menu:hidden" />
                <X aria-hidden="true" className="hidden group-open/th-menu:block" />
              </summary>
              {mobileNav}
            </details>
          ) : (
            <button ref={menuButton} type="button" aria-label={siteOpen ? 'ปิดเมนู' : 'เปิดเมนู'} aria-expanded={siteOpen} aria-controls="thai-mobile-navigation"
              onClick={() => setOpenMenu(siteOpen ? null : 'site')}
              className="grid h-11 w-11 place-items-center rounded-lg text-[var(--ddnz-ink)] hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[var(--ddnz-purple)] xl:hidden">
              {siteOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          )}
          <a href={thaiRoutes.quote} className={`hidden xl:inline-flex ${quoteClass}`}>{quoteLabel}</a>
        </div>
      </div>
      {freight && <FreightExecutorRibbon label={freightRole} />}
      {!home && mobileNav}
    </SiteHeaderFrame>
  );
}

export function ThaiSiteFooter({ page, articleAlternates }: ThaiChromeProps) {
  return (
    <SiteFooterFrame language="th">
      <div className="ddnz-footer__inner">
        <div className="ddnz-footer__top">
          <section className="ddnz-footer__brand">
            <a href={thaiRoutes.home} aria-label="DDNZ Global — หน้าแรก" className="ddnz-footer__logo"><DdnzBrand /></a>
            <p>ผลิตตามสเปกและขายส่งจากจีนสำหรับผู้นำเข้าและผู้จัดจำหน่าย</p>
            <a href={thaiRoutes.quote} className="ddnz-footer__cta">{quoteLabel}<ArrowRight size={17} aria-hidden="true" /></a>
          </section>
          <section className="ddnz-footer__contact" aria-labelledby="thai-contact">
            <p className="ddnz-footer__eyebrow">ช่องทางติดต่ออย่างเป็นทางการ</p>
            <h2 id="thai-contact">ติดต่อทีมงานในจีน</h2>
            <SiteFooterContacts language="th" phone="+86 20 3654 6132" socialLabel="โซเชียลมีเดียของ DDNZ" />
          </section>
        </div>
        <div className="ddnz-footer__navigation">
          <details className="ddnz-footer__group">
            <summary>สั่งผลิตและซื้อส่ง<ChevronDown size={17} aria-hidden="true" /></summary>
            <nav aria-label="สั่งผลิตและซื้อส่ง"><ul>
              <li><a href={thaiRoutes.products}>กลุ่มสินค้าหลักจากโรงงานจีน</a></li>
              <li><a href={thaiRoutes.insights}>บทความและคู่มือจัดซื้อ</a></li>
              <li><a href={thaiRoutes.about}>เกี่ยวกับ DDNZ</a></li>
              <li><a href={thaiRoutes.workflow}>ขั้นตอนตั้งแต่ผลิตจนถึงส่งออก</a></li>
            </ul></nav>
          </details>
          <details className="ddnz-footer__group">
            <summary>บริการจัดซื้อจากจีน<ChevronDown size={17} aria-hidden="true" /></summary>
            <nav aria-label="บริการจัดซื้อจากจีน"><ul>
              <li><a href={thaiRoutes.sourcing}>ดูบริการจัดซื้อทั้งหมด</a></li>
              {sourcingLinks.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul></nav>
          </details>
          <details className="ddnz-footer__group">
            <summary>ขนส่งจากจีนมาไทย<ChevronDown size={17} aria-hidden="true" /></summary>
            <nav aria-label="ขนส่งจากจีนมาไทย"><ul>
              <li><a href={thaiRoutes.freight}>เส้นทางขนส่งมายังประเทศไทย</a></li>
              <li><a href={thaiRoutes.air}>ขนส่งทางอากาศจากจีน</a></li>
              <li><a href={thaiRoutes.fba}>ขนส่งเข้าโกดัง Amazon FBA</a></li>
              <li><a href={thaiRoutes.warehouse}>คลังสินค้าและรวมสินค้าในจีน</a></li>
              <li><a href={thaiRoutes.freight + '#arrival'}>เปรียบเทียบจุดส่งมอบ</a></li>
            </ul></nav>
          </details>
          <details className="ddnz-footer__group">
            <summary>{localizedFreightDirectoryLabels.th}<ChevronDown size={17} aria-hidden="true" /></summary>
            <nav aria-label={localizedFreightDirectoryLabels.th}><FreightDestinationDirectory language="th" /></nav>
          </details>
        </div>
        <div className="ddnz-footer__bottom">
          <div><p>{freightRole}</p><p>© 2026 {COMPANY.en}</p></div>
        </div>
      </div>
      <nav data-crawlable-languages="true" aria-label="ภาษา" className="flex flex-wrap justify-center gap-x-5 gap-y-3 px-6 py-5 text-sm">
        <ThaiLanguageLinks page={page} articleAlternates={articleAlternates} />
      </nav>
    </SiteFooterFrame>
  );
}
