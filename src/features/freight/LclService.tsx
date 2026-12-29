import type { ReactNode } from 'react';
import { Boxes, Camera, ReceiptText, TriangleAlert } from 'lucide-react';
import { ArticleTip } from '../ArticleTip';
import { DoorDeliveryLink } from './DoorDeliveryContent';
import { FreightServiceIntro } from './FreightServiceIntro';
import { lclServiceCopy, type LclLocale } from './lclServiceCopy';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { lclCover } from './lclCover';

const cover = lclCover.original;
const records = [['loading-in-progress',1547],['crates-and-pallets',1328],['bags-and-cartons',2145]] as const;
const warnings = [['wrong-example-mixed-stack',1901],['wrong-example-carton-stack',1615]] as const;

function Questions({items}: {items: string[][]}) {
  return <div className="freight-questions">{items.map(([q,a]) =>
    <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>;
}

export default function LclService({locale,children}: {locale: LclLocale; children?: ReactNode}) {
  const c = lclServiceCopy(locale);
  const lang = locale === 'zh' ? 'zh-CN' : locale;
  const east = locale === 'ja' || locale === 'ko';
  const prefix = locale === 'en' ? '' : '/' + lang.toLowerCase();
  const arrow = locale === 'ar' ? '←' : '→';
  const quote = quoteLinkProps(prefix + '/get-a-quote/?' + new URLSearchParams({
    leadGoal: east || locale === 'vi' ? 'Freight Export' : 'Freight Only',
    source: 'lcl_shipping', freightRoute: '1', shipmentType: 'LCL', freightPreference: 'Sea',
  }));
  const action = <a className="gulf-cta" {...quote}>{c.quote} {locale === 'ar' ? '↖' : '↗'}</a>;
  const photo = ([file,height]:readonly [string,number], [title,caption]:string[], warning=false) => {
    const src = '/media/lcl-20260920/' + file + '.webp';
    return <figure key={file} data-whatsapp-clear>
      <a className="lcl-detail-image" href={src} target="_blank" rel="noreferrer" aria-label={c.open + ' · ' + title}>
        {warning && <span className="lcl-error-badge">{c.errorLabel}</span>}
        <img src={src} width={1200} height={height} alt={title} loading="lazy" decoding="async" />
        <span className="lcl-image-open">{c.open} ↗</span>
      </a>
      <figcaption><h3>{title}</h3><p>{caption}</p></figcaption>
    </figure>;
  };
  return <main id="main-content" className="freight-editorial freight-next freight-service-modern lcl-service" lang={lang} dir={locale==='ar'?'rtl':'ltr'}>
    <FreightServiceIntro locale={locale}
      breadcrumb={<nav className="gulf-breadcrumb" aria-label={c.crumb} data-east-site-breadcrumb={east || undefined}>
        <a href={prefix+'/'}>{c.home}</a><span aria-hidden="true">/</span>
        <a href={prefix+'/services/sea-freight/'}>{c.sea}</a><span aria-hidden="true">/</span>
        <span aria-current="page">{c.crumb}</span>
      </nav>}
      eyebrow={<>Heaven Born · {c.sea}</>}
      title={c.title}
      subtitle={c.intro}
      actions={<>{action}<a className="gulf-secondary" href="#lcl-costs">{c.compare ?? c.costNav} ↓</a></>}
      detail={<figure data-whatsapp-clear>
        <a href={cover} target="_blank" rel="noreferrer" aria-label={c.open + ' · ' + c.cover}>
          <picture>
            <source type="image/webp" srcSet={lclCover.srcSet} sizes={lclCover.sizes} />
            <img src={cover} width={1290} height={1490} alt={c.cover} fetchPriority="high" />
          </picture>
        </a>
        <figcaption>{c.cover} · <a href={cover} target="_blank" rel="noreferrer">{c.open} ↗</a></figcaption>
      </figure>}
      chapters={[
        {href:'#lcl-fit',label:c.fitNav,icon:Boxes},
        {href:'#lcl-costs',label:c.costNav,icon:ReceiptText},
        {href:'#lcl-field-record',label:c.photoNav,icon:Camera},
        {href:'#lcl-loading-mistakes',label:c.errorNav,icon:TriangleAlert},
      ]}
    />
    <section id="lcl-fit" className="freight-wrap freight-section freight-service-primary-section">
      <h2>{c.fitTitle}</h2>
      <Questions items={c.fit} />
      {c.split && <a href="/es/blog/china-lcl-varios-proveedores-cierre-almacen-dividir-envio/">{c.split} →</a>}
    </section>
    <section id="lcl-costs" className="freight-wrap freight-section">
      <div id="consolidation-cost-comparison">
        <h2 id="lcl-quote-scope">{c.costsTitle}</h2>
        <p className="freight-intro">{c.costsIntro}</p>
        <aside className="lcl-volume" aria-labelledby="lcl-example" data-whatsapp-clear>
          <div><h3 id="lcl-example">{c.volume}</h3><p>{c.dimensions}</p>
            <strong><bdi>{new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : lang).format(1.2)} {locale==='ar'?'م³':'m³'}</bdi></strong>
          </div>
          <p>{c.note}</p>
        </aside>
        <dl className="lcl-service-costs">{c.stages.map(([title,body]) =>
          <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl>
        {locale==='es' && <ArticleTip topic="lcl" />}
        {c.pallet && <div className="lcl-references"><a href="/tr/blog/china-ambarli-lcl-pallet-volume/">{c.pallet} →</a></div>}
      </div>
      <h2>{c.questionsTitle}</h2>
      <Questions items={c.questions}/>
      {c.unload && <a href="/blog/lcl-door-to-door-warehouse-unloading/">{c.unload} →</a>}
      <div className="lcl-references"><a href="#lcl-brief">{c.briefJump} {arrow}</a></div>
    </section>
    <section id="lcl-field-record" className="freight-wrap freight-section lcl-loading-details">
      <h2>{c.photosTitle}</h2>
      <div className="lcl-detail-grid" id="lcl-packaging-details">{records.map((item,i)=>photo(item,c.photos[i]))}</div>
      {c.packing && <a href="/th/blog/foshan-lecong-dining-furniture-thailand-lcl-packing/">{c.packing} →</a>}
    </section>
    <section id="lcl-loading-mistakes" className="lcl-errors">
      <div className="freight-wrap freight-section lcl-loading-details">
        <h2>{c.errorsTitle}</h2>
        <div className="lcl-error-grid">{warnings.map((item,i)=>photo(item,c.errors[i],true))}</div>
        {c.claim && <a href="/es/blog/carga-lcl-china-faltantes-danos-reclamacion/">{c.claim} →</a>}
      </div>
    </section>
    {children}
    <section className="freight-wrap freight-section">
      <h2>{c.sourcingTitle}</h2>
      <p className="freight-intro">{c.sourcingBody}</p>
      <div className="lcl-references">
        <a href={prefix+'/sourcing-services/consolidation-export/'}>{c.sourcingLink} {arrow}</a>
        {c.route && <a href="/vi/shipping-from-china-to-vietnam/">{c.route} →</a>}
        {c.warehouse && <a href={prefix+'/services/warehouse-services/'}>{c.warehouse} →</a>}
      </div>
    </section>
    <section id="lcl-brief" className="freight-destination-band">
      <div className="freight-wrap freight-section">
        <h2>{c.briefTitle}</h2>
        <p className="freight-intro">{c.brief}</p>
        {action}
      </div>
    </section>
    {c.delivery
      ? <div className="freight-wrap freight-section lcl-references"><a href={prefix+'/services/ddp-shipping-from-china/#delivery-scope'}>{c.delivery} →</a></div>
      : <DoorDeliveryLink locale={locale} context="services/lcl-shipping-from-china"/>}
  </main>;
}
