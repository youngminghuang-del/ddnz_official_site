import { freightRoles } from '../features/freight/freightRoles';
import DdnzBrand from './DdnzBrand';
import serviceNavigationLabels from '../config/serviceNavigationLabels.json';
import utilityVehicleCopies from '../features/electric-utility-vehicles/locales.json';
import tricycleCopies from '../features/electric-tricycles/locales.json';
import {supplyPositioning,roleExtras} from '../features/product-positioning/ProductSupply';
import {splitNavigationPath} from '../lib/productLanguageRouting';
import CrawlableLanguageLinks from './CrawlableLanguageLinks';
import { useId, useState, type ReactNode } from 'react';
import { ArrowRight, ChevronDown, Clock3, QrCode, Instagram, Linkedin, Mail, MapPin, MessageCircle, Music2, Phone, Share2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import LegalModal, { LegalType } from './LegalModal';
import { useLanguage } from '../contexts/LanguageContext';
import { trackEvent } from '../lib/utils';
import { buildQuoteHref } from '../lib/quoteLinks';
import { canonicalSitePath } from '../lib/notionArticleRouting';
import { navigationPath } from '../lib/productLanguageRouting';
import { PUBLIC_SOCIAL_CHANNELS, SOCIAL_CHANNELS } from '../config/socialChannels';
import ContactQrCodes from './contact-qr/ContactQrCodes';
import { contactQrCopy } from './contact-qr/locales';
import { mobileCategoryNavigation } from '../config/mobileCategoryNavigation';
import { outdoorCategoryNavigation, outdoorOverviewNavigation } from '../config/outdoorCategoryNavigation';
import { screenProtectorNavigation } from '../config/screenProtectorNavigation';
import { aboutCopy } from '../features/company-identity/aboutCopy';
import { COMPANY, companyName } from '../config/companyIdentity';
import { siteFooterCopy } from './site-footer/locales';
import { siteNavigation } from '../config/siteNavigation';
import { freightServiceLinks, freightServiceNavigationLabels } from '../config/freightNavigation';
import { foodNavigationLabels } from '../config/foodCategoryNavigation';
import FreightDestinationDirectory from './FreightDestinationDirectory';
import './site-footer/site-footer.css';

type FooterProps = { quotePath?: string; footerId?: string; pageKey?: string; description?: string; tagline?: string; pageLinks?: {href: string; label: string}[]; note?: string };
const socialIcons = { linkedin: Linkedin, facebook: Share2, instagram: Instagram, tiktok: Music2, whatsapp: MessageCircle };


export function SiteFooterFrame({ language, direction = 'ltr', id, children }: {
  language: string; direction?: 'ltr' | 'rtl'; id?: string; children: ReactNode;
}) {
  return <footer lang={language} id={id} className="showcase-contact-footer ddnz-footer" dir={direction} data-site-footer="unified">{children}</footer>;
}

export function SiteFooterContacts({ phone, socialLabel, onContactClick }: {
  phone: string; socialLabel: string; onContactClick?: (method: string) => void;
}) {
  return <>
            <div className="ddnz-footer__direct">
              <a href="mailto:partnership@ddnzglobal.com" data-analytics-tracked="true" onClick={() => onContactClick?.('email')}><Mail size={19} aria-hidden="true"/><span data-contact-email="partnership@ddnzglobal.com">partnership@ddnzglobal.com</span></a>
              <a href="tel:+862036546132" data-analytics-tracked="true" onClick={() => onContactClick?.('phone')}><Phone size={19} aria-hidden="true"/><bdi>{phone}</bdi></a>
              <a href={SOCIAL_CHANNELS.whatsapp.publicUrl} target="_blank" rel="noopener noreferrer" data-analytics-tracked="true" onClick={() => onContactClick?.('whatsapp')}><MessageCircle size={19} aria-hidden="true"/><span>WhatsApp <bdi>{SOCIAL_CHANNELS.whatsapp.handle}</bdi></span></a>
            </div>
            <nav className="ddnz-footer__socials" aria-label={socialLabel}>
              {PUBLIC_SOCIAL_CHANNELS.filter(c => c.platform !== 'whatsapp').map(channel => { const Icon = socialIcons[channel.platform]; return (
                <a key={channel.platform} href={channel.publicUrl} target="_blank" rel="noopener noreferrer" aria-label={channel.label + ': ' + channel.handle} data-analytics-tracked="true" onClick={() => onContactClick?.(channel.platform)}><Icon size={17} aria-hidden="true"/>{channel.label}</a>
              ); })}
            </nav>
  </>;
}

export default function Footer({ quotePath, footerId, pageKey = 'site', description, tagline, pageLinks = [], note }: FooterProps = {}) {
  const [legalType, setLegalType] = useState<LegalType>(null);
  const { t, language } = useLanguage();
  const {pathname}=useLocation();
  const productSurface=['/','/about'].includes(splitNavigationPath(pathname).pathname)||/\/sourcing\/(?:electric-utility-vehicles|electric-tricycles|electric-scooters|electric-bicycles|home-energy-storage|portable-power-stations)-from-china/.test(pathname);
  const supply=supplyPositioning[language];
  const copy=productSurface?{...siteFooterCopy[language],brandLine:supply.eyebrow,brandDescriptor:roleExtras[language]?roleExtras[language]!.scopeBody.split('.')[0]+'.':language==='zh'?'制造并出口中国产品，为进口商、批发商与经销商提供OEM/ODM定制与批量供货。':'Manufacturing and export from China. OEM/ODM products for importers, wholesalers and distributors.',primaryCta:supply.primary}:siteFooterCopy[language];
  const id = useId();
  const localizedPath = (path: string) => navigationPath(path, language);
  const quoteHref = quotePath ? localizedPath(quotePath) : buildQuoteHref({ intent: 'Product Sourcing', language, source: 'footer_primary' });
  const handleContactClick = (method: string) => trackEvent(method + '_click', { cta_location: 'footer', showcase_page: pageKey });
  const productLinks = [
    { label: supply.catalogue, to: localizedPath('/products/') },
    { label: foodNavigationLabels[language], to: localizedPath('/sourcing/food-processing-machinery-from-china/') },
    {label:utilityVehicleCopies[language].nav,to:localizedPath('/sourcing/electric-utility-vehicles-from-china')},
    {label:tricycleCopies[language].nav,to:localizedPath('/sourcing/electric-tricycles-from-china')},
    ...[{index:2,path:'/sourcing/portable-power-stations-from-china',en:'Portable power stations',zh:'便携电源'},{index:4,path:'/sourcing/electric-bicycles-from-china',en:'Electric bicycles',zh:'电动单车'},{index:3,path:'/sourcing/home-energy-storage-from-china',en:'Home storage batteries',zh:'家庭储能电池'},{index:5,path:'/sourcing/electric-scooters-from-china',en:'Electric scooters',zh:'电动滑板车'}].map(item=>({label:roleExtras[language]?.products[item.index][0]||(language==='zh'?item.zh:item.en),to:localizedPath(item.path)})),
    { label: copy.kitchen, to: localizedPath('/sourcing/commercial-kitchen-equipment-from-china') },
    { label: copy.audio, to: localizedPath('/sourcing/audio-speakers-from-china') },
    { label: copy.mobile, to: localizedPath('/sourcing/mobile-accessories-from-china') },
    ...mobileCategoryNavigation(language).slice(0,2).map(item => ({...item,to:localizedPath(item.to)})),
    screenProtectorNavigation(language),
    ...[outdoorOverviewNavigation(language), outdoorCategoryNavigation(language)[3]].map(item => ({ ...item, to: localizedPath(item.to) })),
  ];
  const footerFreightServices = freightServiceLinks(language).filter(item => item.inFooter);
  const freightQuoteHref = buildQuoteHref({ intent: 'Freight Export', language, source: 'footer_primary' });
  const freightNavigationLabels = freightServiceNavigationLabels[language];
  const serviceCopy = serviceNavigationLabels[language];
  const serviceLinks = [
    { label: serviceCopy.overview, to: localizedPath(siteNavigation.sourcingServices[0]) },
    { label: serviceCopy.quality, to: localizedPath(siteNavigation.sourcingServices[2]) },
    { label: serviceCopy.consolidation, to: localizedPath(siteNavigation.sourcingServices[3]) },
    { label: serviceCopy.supplier, to: localizedPath(siteNavigation.sourcingServices[1]) },
    { label: serviceCopy.process, to: localizedPath(siteNavigation.process) },
  ];
  const navigationGroups = [
    { key: 'products', title: copy.categories, links: productLinks },
    { key: 'services', title: serviceCopy.heading, links: serviceLinks },
  ];
  const contextualLinks = language === 'en' ? pageLinks.filter(link => link.href !== '/screen-protectors') : [];
  return (
    <SiteFooterFrame language={language === 'zh' ? 'zh-CN' : language} id={footerId} direction={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="ddnz-footer__inner">
        <div className="ddnz-footer__top">
          <section className="ddnz-footer__brand">
            <Link to={localizedPath('/')} aria-label={COMPANY.brand + ' — ' + copy.home} className="ddnz-footer__logo">
              <DdnzBrand />
            </Link>
            {language === 'zh' && <p className="ddnz-footer__company">{COMPANY.zh}</p>}
            <p>{copy.brandDescriptor}</p>
            {language === 'en' && tagline && <span className="ddnz-footer__tagline">{copy.brandLine}</span>}
            <Link to={quoteHref} className="ddnz-footer__cta" onClick={() => trackEvent('cta_click', { cta_location: 'footer', cta_type: 'sourcing_brief' })}>
              {copy.primaryCta}<ArrowRight size={17} aria-hidden="true" />
            </Link>
          </section>
          <section className="ddnz-footer__contact" aria-labelledby={id + '-contact'}>
            <p className="ddnz-footer__eyebrow">{copy.official}</p>
            <h2 id={id + '-contact'}>{copy.talk}</h2>
            <SiteFooterContacts phone={language === 'zh' ? '020 3654 6132' : '+86 20 3654 6132'}
              socialLabel={copy.socialLabel} onContactClick={handleContactClick} />
            <details className="ddnz-footer__qr">
              <summary><QrCode size={17} aria-hidden="true" />{contactQrCopy[language].heading}<ChevronDown size={16} aria-hidden="true" /></summary>
              <ContactQrCodes tone="light" location={'footer_' + pageKey} />
            </details>
          </section>
        </div>
        <div className="ddnz-footer__navigation">
          {navigationGroups.map(group => (
            <details className="ddnz-footer__group" key={group.key}>
              <summary id={id + '-' + group.key}>{group.title}<ChevronDown size={17} aria-hidden="true" /></summary>
              <nav aria-labelledby={id + '-' + group.key}>
                <ul>{group.links.map(link => <li key={link.to}><Link to={canonicalSitePath(link.to)}>{link.label}</Link></li>)}</ul>
              </nav>
            </details>
          ))}
          <details className="ddnz-footer__group ddnz-footer__destinations">
            <summary id={id + '-destinations'}>{copy.markets}<ChevronDown size={17} aria-hidden="true" /></summary>
            <nav aria-labelledby={id + '-destinations'}>
              {language === 'pt' && <Link className="inline-flex min-h-11 items-center px-3 font-semibold" to={localizedPath('/shipping-from-china-to-brazil/')}>Frete da China para o Brasil</Link>}
              <FreightDestinationDirectory language={language} />
            </nav>
          </details>
          <details className="ddnz-footer__group ddnz-footer__operations">
            <summary id={id + '-freight-services'}>{freightNavigationLabels.heading}<ChevronDown size={17} aria-hidden="true" /></summary>
            <nav aria-labelledby={id + '-freight-services'}>
              <ul>
                {footerFreightServices.map(({ to, label }) => <li key={to}><Link to={to}>{label}</Link></li>)}
                <li><Link to={freightQuoteHref}>{freightNavigationLabels.quote}</Link></li>
              </ul>
            </nav>
            <p>{language === 'zh' ? COMPANY.freightZh : COMPANY.freightEn}</p><p>{copy.hbLabel}</p>
            <address><MapPin size={15} aria-hidden="true"/><span>{t('footer.hq')} · {t('footer.hk')}</span></address>
            <p><Clock3 size={15} aria-hidden="true"/>{copy.hours}</p>
          </details>
        </div>
        {contextualLinks.length > 0 && <nav aria-label={copy.onPage} className="ddnz-footer__page-links">{contextualLinks.map(link => <a href={link.href.startsWith('/') ? canonicalSitePath(link.href) : link.href} key={link.href}>{link.label}</a>)}</nav>}
        <div className="ddnz-footer__bottom">
          <div><p>{/\/(?:shipping-from-china-to-|services\/|get-a-quote)/.test(pathname) ? freightRoles[language].badge : copy.legalNote}</p><p>© 2026 {companyName(language)} · {copy.rights}</p>{language === 'en' && note && <p>{note}</p>}</div>
          <div className="ddnz-footer__legal">
            <a href={localizedPath('/about/')}>{aboutCopy[language].nav}</a>
            <Link to={localizedPath('/insights')}>{copy.insights}</Link>
            <button type="button" onClick={() => setLegalType('privacy')}>{t('footer.privacy')}</button>
            <button type="button" onClick={() => setLegalType('terms')}>{t('footer.terms')}</button>
            <button type="button" onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}>{copy.cookie}</button>
          </div>
        </div>
      </div>
      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    <CrawlableLanguageLinks />
    </SiteFooterFrame>
  );
}
