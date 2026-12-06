import { DdpCoverageMapZh } from './DdpCoverageMapZh';
import { ClipboardCheck, FileCheck, MapPin, ReceiptText, ScanLine } from 'lucide-react';
import { FreightSectionMark } from './FreightSectionVisual';
import { FreightServiceIntro } from './FreightServiceIntro';
import type { ReactNode } from 'react';
import type { Language } from '../../i18n/translations';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { localePrefix } from './locales/index.mjs';
import { lclDdpCopy } from './lclDdpCopy';

export function LclDdpQuote({ locale, className = 'freight-cta' }: { locale: Language | 'th'; className?: string }) {
  const copy = lclDdpCopy[locale];
  const query = new URLSearchParams({
    leadGoal: 'Freight Export',
    source: 'international_country',
    deliveryAssessment: '1',
    ...((locale === 'zh' || locale === 'en' || locale === 'th') && {
      freightRoute: '1', shipmentType: 'LCL', deliveryScope: 'door', deliveryTerms: 'DDP',
    }),
    notes: copy.quoteNotes,
  });

  return (
    <a className={className} {...quoteLinkProps(`${localePrefix(locale)}/get-a-quote/?${query}`)}>
      {copy.quoteLabel} ↗
    </a>
  );
}

export function LclDdpHero({ locale, breadcrumb, compareLabel }: {
  locale: Language | 'th';
  breadcrumb: ReactNode;
  compareLabel: string;
}) {
  const copy = lclDdpCopy[locale];

  return (
    <FreightServiceIntro
      locale={locale}
      breadcrumb={breadcrumb}
      eyebrow={<bdi dir="ltr">LCL / DDP</bdi>}
      title={copy.h1}
      subtitle={copy.subtitle}
      actions={<>
        <LclDdpQuote locale={locale} className="gulf-cta" />
        <a className="gulf-secondary" href={locale === 'zh' ? '#ddp-quote-guide' : '#ddp-cargo-review'}>{locale === 'zh' ? '看报价包含哪些费用' : copy.screeningHeading} <span aria-hidden="true">↓</span></a>
      </>}
      detail={
        <section className={locale === 'zh' ? 'ddp-coverage-panel ddp-coverage-map-panel' : 'ddp-coverage-panel'} id="lcl-ddp-coverage" aria-labelledby="lcl-ddp-coverage-heading">
          <h2 id="lcl-ddp-coverage-heading">{locale === "zh" && <FreightSectionMark icon={MapPin} />}{copy.availabilityHeading}</h2>
          {locale === 'zh' ? <>
            <link rel="stylesheet" href="/media/freight-20260918/freight-hero-visual.css" precedence="freight-intent" />
            <DdpCoverageMapZh />
          </> : <ul>{copy.destinations.map(destination => <li key={destination}>{destination}</li>)}</ul>}
          <p>{copy.availabilityIntro}</p>
          <p>{copy.otherDestinations}</p>
        </section>
      }
      chapters={[
        ...(locale === 'zh' ? [{ href: '#ddp-quote-guide', label: '到门费用怎么核价', icon: ReceiptText }] : []),
        { href: '#lcl-ddp-coverage', label: copy.availabilityHeading, icon: locale === "zh" ? MapPin : undefined },
        { href: '#ddp-cargo-review', label: copy.screeningHeading, icon: locale === "zh" ? ClipboardCheck : undefined },
        { href: '#delivery-scope', label: compareLabel, icon: locale === "zh" ? FileCheck : undefined },
      ]}
    />
  );
}

export function LclDdpScreening({ locale }: { locale: Language | 'th' }) {
  const copy = lclDdpCopy[locale];

  return (
    <section id="ddp-cargo-review" className="freight-wrap freight-section freight-service-primary-section ddp-cargo-review">
      <div>
        <h2>{locale === "zh" && <FreightSectionMark icon={ScanLine} />}{copy.screeningHeading}</h2>
        <p className="freight-intro">{copy.screeningIntro}</p>
      </div>
      <ul>
        {copy.checklist.map(item => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}
