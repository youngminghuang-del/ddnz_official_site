import type { LucideIcon } from 'lucide-react';
import { FreightSectionMark } from './FreightSectionVisual';
import type { ReactNode } from 'react';
import type { Language } from '../../i18n/translations';
import { freightLocalizations, localePrefix } from './locales/index.mjs';

type Chapter = { href: string; label: string; icon?: LucideIcon };

export function FreightServiceBreadcrumb({ locale, current, parent }: {
  locale: Language;
  current: string;
  parent?: Chapter;
}) {
  const home = freightLocalizations[locale]?.door.home ?? (locale === 'zh' ? '首页' : 'Home');

  return (
    <nav className="gulf-breadcrumb" aria-label={current}>
      <a href={localePrefix(locale) + '/'}>{home}</a>
      {parent && <><span aria-hidden="true">/</span><a href={parent.href}>{parent.label}</a></>}
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}

export function FreightServiceIntro({ locale, breadcrumb, eyebrow, title, subtitle, actions, detail, chapters }: {
  locale: Language | 'th' | 'vi' | 'ja' | 'ko';
  breadcrumb: ReactNode;
  eyebrow: ReactNode;
  title: string;
  subtitle: string;
  actions: ReactNode;
  detail: ReactNode;
  chapters: readonly Chapter[];
}) {
  return (
    <div className="gulf-page market-country-freight freight-service-front" lang={locale === 'zh' ? 'zh-CN' : locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <div className="gulf-wrap">
        {breadcrumb}
        <header className="gulf-hero">
          <div className="gulf-hero-copy">
            <p className="gulf-eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="gulf-lede">{subtitle}</p>
            <div className="gulf-actions">{actions}</div>
          </div>
          <div className="europe-country-visual market-country-visual freight-service-detail">{detail}</div>
        </header>
        <nav className="gulf-chapters" aria-label={title}>
          {chapters.map(({ href, label, icon }) => <a key={href} href={href}>{icon && <FreightSectionMark icon={icon} />}{label}</a>)}
        </nav>
      </div>
    </div>
  );
}
