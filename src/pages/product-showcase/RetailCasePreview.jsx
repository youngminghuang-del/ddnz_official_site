import ServicePhotoStrip from '../../features/sourcing-services/ServicePhotoStrip';
import { servicePhotoPlacement } from '../../features/sourcing-services/servicePhotoSelection';
import { thaiInternalLink, thaiRoutes } from '../../features/thai-preview/routes.mjs';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { FieldReveal } from '../ServiceMotion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { retailCaseCopy } from './retailCaseCopy';
import './retail-case-preview.css';

export default function RetailCasePreview({ locale = 'en' } = {}) {
  const thai = locale === 'th';
  const c = retailCaseCopy[locale];
  const review = thai ? null : new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search).get('review');
  const baseline = review === 'baseline';
  const products = '/sourcing/mobile-accessories-from-china/';
  const productLink = thai ? thaiInternalLink(products) : { href: products };
  const quote = quoteLinkProps((thai ? thaiRoutes.quote : '/get-a-quote/') + '?' + new URLSearchParams({
    leadGoal: 'Product Sourcing',
    industry: 'Mobile Accessories',
    productScope: 'Mobile Accessories',
    buyerType: 'Established / multi-store retailer',
    sourcingPath: 'retail',
    source: 'sourcing_services_turkiye_case',
  }));

  return <>
    {review && <aside className="ddnz-review-switch" aria-label="候选对照" lang="zh-CN">
      <strong>{baseline ? '官网基线对照' : '独立候选 · 新增零售案例'}</strong>
      <span>保留现站组件与询价路径 · 未上线</span>
      <a href={baseline ? '?review=candidate#retail-case' : '?review=baseline#paths'}>{baseline ? '查看新增案例' : '对照原版'}</a>
    </aside>}
    {!baseline && <FieldReveal locale={thai ? 'th' : undefined} />}
    {!baseline && <section className="ss-section rc-section" id="retail-case" aria-labelledby="rc-title">
      <div className="ss-split-heading">
        <div><p className="ss-kicker">{c.kicker}</p><h2 id="rc-title">{c.title[0]}<br />{c.title[1]}</h2></div>
        <p>{c.intro}</p>
      </div>
      <div className="rc-facts" aria-label={c.overview}>{c.facts.map(([title, note]) =>
        <div key={title}><strong>{title}</strong><span>{note}</span></div>
      )}</div>
      <div className="rc-media">
        <ServicePhotoStrip ids={servicePhotoPlacement.enCase[0]} slot="en-case-1" locale={thai ? 'th' : undefined} />
        <ServicePhotoStrip ids={servicePhotoPlacement.enCase[1]} slot="en-case-2" locale={thai ? 'th' : undefined} />
      </div>
      <p className="rc-media-note">{c.mediaNote}</p>
      <div className="rc-layout">
        <article className="rc-story">
          <p className="ss-kicker">{c.workflow}</p><h3>{c.workflowTitle}</h3><p>{c.workflowIntro}</p>
          <ol>{c.steps.map(([title, note]) => <li key={title}><b>{title}</b><span>{note}</span></li>)}</ol>
          <p className="rc-handover"><b>{c.handover[0]}</b> {c.handover[1]}</p>
        </article>
        <aside className="rc-outcome">
          <p className="ss-kicker">{c.outcome}</p><h3>{c.outcomeTitle[0]}<br />{c.outcomeTitle[1]}</h3><p>{c.outcomeIntro}</p>
          <ul>{c.benefits.map(benefit => <li key={benefit}><CheckCircle2 size={18} aria-hidden="true" /><span>{benefit}</span></li>)}</ul>
          <p>{c.ongoing}</p>
        </aside>
      </div>
      <article className="rc-story" style={{marginTop:24}}>
        <p className="ss-kicker">{c.rework}</p><h3>{c.reworkTitle}</h3>
        {c.reworkSteps.map(note => <p key={note}>{note}</p>)}
        <p><b>{c.sorting[0]}</b> {c.sorting[1]}</p>
      </article>
      <div className="rc-next">
        <div><strong>{c.nextHeading}</strong><p>{c.nextText}</p></div>
        <a className="ss-primary" {...productLink}>{c.products}{thai && productLink.hrefLang === 'en' ? ' (ภาษาอังกฤษ)' : ''} <ArrowRight size={16} /></a>
        <a className="ss-text-button" {...quote}>{c.quote} <ArrowRight size={16} /></a>
      </div>
    </section>}
  </>;
}
