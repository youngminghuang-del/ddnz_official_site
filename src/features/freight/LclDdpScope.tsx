import { DdpCoverageMapZh } from './DdpCoverageMapZh';
import { ClipboardCheck, FileCheck, MapPin, ReceiptText, ScanLine } from 'lucide-react';
import { FreightSectionMark } from './FreightSectionVisual';
import { FreightServiceIntro } from './FreightServiceIntro';
import type { ReactNode } from 'react';
import type { Language } from '../../i18n/translations';
import { lclDdpCopy } from './lclDdpCopy';

import { ddpGuideHeadings, LclDdpQuote } from './DdpBuyerGuide';

export { LclDdpQuote } from './DdpBuyerGuide';

export function LclDdpHero({ locale, breadcrumb }: {
  locale: Language | 'th';
  breadcrumb: ReactNode;
}) {
  const copy = lclDdpCopy[locale];
  const headings = ddpGuideHeadings(locale);

  return (
    <FreightServiceIntro
      locale={locale}
      breadcrumb={breadcrumb}
      eyebrow={<bdi dir="ltr">LCL / DDP</bdi>}
      title={copy.h1}
      subtitle={copy.subtitle}
      actions={<>
        <LclDdpQuote locale={locale} className="gulf-cta" />
        <a className="gulf-secondary" href="#ddp-quote-guide">{headings.quote} <span aria-hidden="true">↓</span></a>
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
        { href: '#delivery-scope', label: headings.compare, icon: FileCheck },
        { href: '#ddp-quote-guide', label: headings.quote, icon: ReceiptText },
        { href: '#lcl-ddp-coverage', label: copy.availabilityHeading, icon: MapPin },
        { href: '#ddp-cargo-review', label: copy.screeningHeading, icon: ClipboardCheck },
        { href: '#ddp-questions', label: headings.questions },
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
