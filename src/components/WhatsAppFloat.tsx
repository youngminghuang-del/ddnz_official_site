import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { trackEvent } from '../lib/utils';
import { buildAttributedWhatsAppUrl, readAttribution } from '../lib/attribution';
import { whatsappContact, type WhatsAppLocale } from '../i18n/whatsappContact';

const pulseKey = 'ddnz:whatsapp-contact-pulse';
let pulsePlayed = false;

function claimContactPulse() {
  if (pulsePlayed) return false;
  pulsePlayed = true;
  try {
    if (window.sessionStorage.getItem(pulseKey)) return false;
    window.sessionStorage.setItem(pulseKey, '1');
  } catch {
    // If storage is restricted, keep one pulse for the current page lifecycle.
  }
  return true;
}

export default function WhatsAppFloat({ language }: { language: WhatsAppLocale }) {
  const { pathname } = useLocation();
  const floating = useRef<HTMLDivElement>(null);
  const halo = useRef<HTMLSpanElement>(null);
  const [bannerMeasured, setBannerMeasured] = useState(false);
  const [contentBlocked, setContentBlocked] = useState(false);
  const excluded = /^\/(?:content-ops|design-preview)(?:\/|$)/.test(pathname);
  const copy = whatsappContact[language];

  useEffect(() => {
    if (excluded) return;
    const desktop = window.matchMedia('(min-width: 960px) and (hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    const lclService = /^\/(?:[a-z]{2}(?:-cn)?\/)?services\/lcl-shipping-from-china\/?$/.test(pathname);
    const protectedContent = '.qatar-gallery-thumbnails, .oman-gallery-thumbnails, .market-gallery-controls, .market-gallery video, .market-gallery figcaption a';
    let frame = 0;
    let animation: Animation | undefined;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const element = floating.current;
        if (!element) return;

        let bottom = window.innerWidth < 768 ? 20 : 32;
        let measured = false;
        document.querySelectorAll('[data-cookie-banner], .opg-mobile-shortcuts, .ddnz-kitchen .floating-list, .ddnz-kitchen .toast').forEach(fixedControl => {
          const rect = fixedControl.getBoundingClientRect();
          if (getComputedStyle(fixedControl).position === 'fixed' && rect.width && rect.height && rect.top < window.innerHeight) {
            bottom = Math.max(bottom, window.innerHeight - rect.top + 16);
            measured ||= fixedControl.hasAttribute('data-cookie-banner');
          }
        });
        const rootStyle = document.documentElement.style;
        const clearance = `${bottom}px`;
        if (rootStyle.getPropertyValue('--contact-clearance') !== clearance) rootStyle.setProperty('--contact-clearance', clearance);

        const bounds = element.getBoundingClientRect();
        const compact = window.innerWidth < 768 || coarsePointer.matches;
        const protectedSelector = lclService ? '.lcl-service .gulf-chapters a, .lcl-service .gulf-actions a, .lcl-service summary, .lcl-service .freight-section a, .lcl-service .lcl-service-costs dd, .lcl-service [data-door-delivery-support] a, .lcl-service [data-whatsapp-clear]' : compact ? `${protectedContent}, [data-whatsapp-clear]` : protectedContent;
        const overlaps = (lclService || window.innerWidth <= 820 || compact) && [...document.querySelectorAll(protectedSelector)].some(control => {
          const rect = control.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && rect.left < bounds.right + 8 && rect.right > bounds.left - 8
            && rect.top < bounds.bottom + 8 && rect.bottom > bounds.top - 8;
        });
        const outsideViewport = compact && bounds.top < 8;
        setContentBlocked(overlaps || outsideViewport);
        setBannerMeasured(measured);

        if (reducedMotion.matches) animation?.cancel();
        if (desktop.matches && !reducedMotion.matches && !overlaps && document.visibilityState === 'visible'
          && bounds.width > 0 && bounds.height > 0 && bounds.top >= 0 && bounds.bottom <= window.innerHeight
          && getComputedStyle(element).visibility === 'visible' && halo.current?.animate && claimContactPulse()) {
          animation = halo.current.animate([
            { opacity: 0.65, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(1.36)' },
          ], { duration: 560, easing: 'ease-out' });
        }
      });
    };

    const observer = new MutationObserver(update);
    observer.observe(document.getElementById('root') || document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'hidden', 'open', 'data-banner-measured', 'data-content-blocked'],
    });
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, { passive: true });
    document.addEventListener('visibilitychange', update);
    desktop.addEventListener('change', update);
    reducedMotion.addEventListener('change', update);
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      animation?.cancel();
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update);
      document.removeEventListener('visibilitychange', update);
      desktop.removeEventListener('change', update);
      reducedMotion.removeEventListener('change', update);
      document.documentElement.style.removeProperty('--contact-clearance');
    };
  }, [pathname, excluded]);

  if (excluded) return null;

  const handleClick = () => {
    const attribution = readAttribution();
    trackEvent('whatsapp_click', { cta_location: 'floating_button', utm_source: attribution.utm_source, utm_campaign: attribution.utm_campaign, utm_content: attribution.utm_content });
    window.open(buildAttributedWhatsAppUrl(copy.message, attribution), '_blank', 'noopener,noreferrer');
  };

  return <div ref={floating} data-floating-control data-whatsapp-float data-banner-measured={bannerMeasured || undefined}
    data-content-blocked={contentBlocked || undefined} className="ddnz-whatsapp-float" lang={language === 'zh' ? 'zh-CN' : language}
    dir={language === 'ar' ? 'rtl' : 'ltr'}>
    <button type="button" data-analytics-tracked="true" onClick={handleClick} aria-label={copy.label} title={copy.label}>
      <span className="ddnz-whatsapp-float__portrait" aria-hidden="true" />
      <span className="ddnz-whatsapp-float__copy" aria-hidden="true">
        <strong>{copy.team}</strong>
        <small dir="ltr">WhatsApp</small>
      </span>
      <span className="ddnz-whatsapp-float__icon" aria-hidden="true">
        <span className="ddnz-whatsapp-float__halo" ref={halo} />
        <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
          <path d="M26.8 15.5a11.3 11.3 0 0 1-16.7 9.9L4.5 27l1.6-5.4a11.3 11.3 0 1 1 20.7-6.1Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M11 9.5c-.5 0-1 .3-1.4.9-.5.7-.8 1.6-.5 2.8.8 3.8 4 7.1 7.8 8.2 1.2.4 2.3.2 3.1-.5.7-.6 1-1.4.9-1.8-.1-.3-2.7-1.5-3-1.4-.3.1-.9 1.1-1.2 1.2-.3.1-1.3-.4-2.4-1.3-1.2-1-1.9-2.2-1.9-2.5 0-.3.9-1 1-1.4.1-.3-1-3.6-1.4-3.9-.2-.2-.6-.3-1-.3Z" fill="currentColor"/>
        </svg>
      </span>
    </button>
  </div>;
}
