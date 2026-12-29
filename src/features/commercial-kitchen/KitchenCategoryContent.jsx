import { ArticleTip } from '../ArticleTip';
import IcePurchaseStart, { iceModelQuoteProps } from './components/IcePurchaseStart.jsx';
import IceSelectionGuide from './components/IceSelectionGuide';
import griddleCopy from './locales/planning/griddle-thickness.json';
import FryerTypeNavigation from './components/FryerTypeNavigation';
import fryerTypeCopy from './locales/planning/fryer-types.json';
import { SharedKitchenListBar, useSharedKitchenList } from './components/SharedKitchenList';
import IceUseSeries from './components/IceUseSeries';
import SdIceSeries from './components/SdIceSeries';
import {IceModelDetails,IceModelPhoto} from './components/IceModelDetails';
import IceBuyingChecklist, {IceQuotePaths} from './components/IceBuyingChecklist.jsx';
import CookingVisuals from './components/CookingVisuals';
import CookingModelSelection from './components/CookingModelSelection';
import EquipmentConfiguration, {IceSpecificationComparison} from './components/EquipmentConfiguration';
import React from 'react';
import { categoryProducts, kitchenCategories, kitchenModelHref } from './data/categories.mjs';
import { KITCHEN_PATH } from './data/discovery.mjs';

const currency = value => new Intl.NumberFormat('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);

export default function KitchenCategoryContent({ category, homeHref = '/', onTrack = (_action) => {} }) {
  const isIce = category.id === 'ice-machines';
  const isFryer = category.id === 'electric-fryers';
  const isGriddle = category.id === 'electric-griddles';
  const products = categoryProducts(category);
  const sharedList = useSharedKitchenList();
  const hero = products.find(p => p.id === category.heroId);
  const ModelHeading = isFryer ? 'h4' : 'h3';
  const renderCatalogueActions = p => <><div className="category-price">{p.quote ? <><span>Indicative supply price</span><strong>CNY {currency(p.quote.price)} <small>/ unit</small></strong><span>Reference quantity: {p.quote.minUnits} {p.quote.minUnits === 1 ? 'unit' : 'units'}</span></> : <><span>Wholesale pricing</span><strong>Request a quote</strong><span>For your quantity and destination</span></>}</div>
          <div className="shared-kitchen-model-actions">
            <button type="button" className="button primary" aria-label={`Add ${p.model} to equipment list`}
              onClick={()=>sharedList.add(p.id)} data-category-action="select_model">Add to equipment list</button>
            <a className="text-link" href={kitchenModelHref(p.id)} data-category-action="select_model">Open {p.model} in catalogue ↗</a>
            {isIce && <a className="text-link" {...iceModelQuoteProps(p)} data-category-action="start_brief">Quote {p.model} ↗</a>}
          </div></>;
  const renderModel = p => <article id={`model-${p.id}`} className="category-model" key={p.id}>
        {category.id==='ice-machines'?<IceModelPhoto src={p.image} alt={`${p.model} ${p.name}`} model={p.model}/>:(<div className="category-model-photo"><img src={p.image} srcSet={`${p.imageSmall} 600w, ${p.image} 1200w`} sizes="(max-width: 760px) calc(100vw - 36px), (min-width: 1200px) 40vw, 46vw" alt={`${p.model} ${p.name}`} width="1200" height="900" loading="lazy"/></div>)}
        <div className="category-model-copy"><p className="model">{p.model}</p><ModelHeading>{p.name}</ModelHeading><strong className="category-model-metric">{p.metric}</strong><dl>{category.comparisonKeys.filter(key => p.specs[key]).map(key => <div key={key}><dt>{key}</dt><dd>{p.specs[key]}</dd></div>)}<div><dt>Overall dimensions</dt><dd>{p.dimensions}</dd></div></dl>
          <IceModelDetails id={p.id}/>{renderCatalogueActions(p)}          {p.imageNote && <p className="fine">{p.imageNote}</p>}
          {p.quote?.configurationNote && <p className="fine">{p.quote.configurationNote}</p>}
        </div>
      </article>;
  return <main id="main-content" className="ddnz-kitchen kitchen-category kitchen-brand category-brand" lang="en" dir="ltr" onClick={event => {
    const action = event.target.closest?.('[data-category-action]')?.dataset.categoryAction;
    if (action) onTrack(action);
  }}>
    <a className="skip" href="#category-models">Skip to models</a>
    <nav className="kitchen-breadcrumb wrap" aria-label="Breadcrumb"><ol><li><a href={homeHref}>Home</a></li><li><a href="/products/">Products</a></li><li><a href={KITCHEN_PATH}>Commercial kitchen</a></li><li aria-current="page">{category.label}</li></ol></nav>
    <section className="category-hero wrap">
      <div><p className="eyebrow">CHINA SOURCING · FOR IMPORTERS &amp; DISTRIBUTORS</p><h1>{category.heading}<br/><em>{category.emphasis}</em></h1><p className="hero-description">{category.intro}</p><div className="actions"><a className="button primary" href="#category-models" data-category-action="compare_models">Compare the models <span aria-hidden="true">↓</span></a><a className="text-link" href={isIce ? "#ice-installation-check" : "#category-buying"}>What to check before buying <span aria-hidden="true">→</span></a></div><p className="category-market-note">{category.id === 'ice-machines' ? <a href={`${KITCHEN_PATH}#commercial-kitchen-gulf`}>Buying for Saudi Arabia or the Gulf? Plan the site and shipment →</a> : 'Sourcing for the UAE, Singapore, Mexico and other destinations.'}</p></div>
      <figure className="category-hero-photo"><img src={hero.image} srcSet={`${hero.imageSmall} 600w, ${hero.image} 1200w`} sizes="(max-width: 760px) calc(100vw - 36px), 46vw" alt={`${hero.model} ${hero.name}`} width="1200" height="900" fetchPriority="high"/><figcaption><strong>{category.statistic}</strong><span>{category.statisticLabel}</span></figcaption></figure>
    </section>
    <nav className="category-navigation wrap" aria-label="Commercial kitchen categories">{kitchenCategories.map(item => <a key={item.id} href={item.path} aria-current={item.id === category.id ? 'page' : undefined}>{item.label}</a>)}<a href="/refrigeration-equipment/">Refrigeration</a><a href={KITCHEN_PATH}>All equipment <span aria-hidden="true">↗</span></a></nav>
    <SharedKitchenListBar count={sharedList.count} status={sharedList.status}/>
    {isIce && <IcePurchaseStart />}
    <section id="category-models" className="section wrap">{!isIce&&<div className="section-heading"><div><p className="eyebrow">COMPARE THE RANGE</p><h2>{isFryer ? fryerTypeCopy.en.title : isGriddle ? griddleCopy.en[0] : category.comparisonTitle}</h2></div>{!isFryer&&<p>{category.comparisonCopy}</p>}</div>}
      {isIce&&<IceSelectionGuide products={products}/>}
      {isFryer ? <>
        <FryerTypeNavigation category={category} />
        <CookingModelSelection category={category} featuredCards={{
          single: products.filter(p => p.specs.Tanks === '1').map(renderModel),
          twin: products.filter(p => p.specs.Tanks === '2').map(renderModel),
        }} />
      </> : isGriddle ? <CookingModelSelection category={category} griddleCatalogue={products} catalogueActions={renderCatalogueActions}/>
      : <div id={isIce ? 'hzb-series' : undefined} className="category-model-grid">{products.map(renderModel)}</div>}
      <p className="fine category-price-note">Product images are retouched. Prices are indicative for the stated reference quantities. Freight and taxes are extra. Final price, availability and electrical configuration are confirmed with your quotation.{category.id === 'ice-machines' && ' Ice output figures are rated values; test conditions and bin capacity will be confirmed.'}</p>
      {isIce && <><SdIceSeries inCatalogue/><IceUseSeries inCatalogue/></>}
    </section>
    {isIce ? <>
      <IceBuyingChecklist reading={category.reading[0]}>
        <details className="ice-installation-details">
          <summary>Compare HZB installation specifications</summary>
          <IceSpecificationComparison/>
        </details>
      </IceBuyingChecklist>
      <section className="wrap mb-10" aria-labelledby="ice-supply-title">
        <h2 id="ice-supply-title">Ice machine supply and export</h2>
        <p className="mt-3 max-w-3xl leading-relaxed">DDNZ Global combines manufacturing and export supply. For each ice machine on your shortlist, we confirm the manufacturer, available configuration and supply terms. Share your destination, quantities, peak ice demand and site requirements so we can quote the machine, storage bin where applicable and export packing.</p>
        <ArticleTip topic="ice" />
      </section>
      <IceQuotePaths count={sharedList.count}/>
      <EquipmentConfiguration/>
      <aside id="equipment-buying-support" className="wrap category-reading" aria-label="Order support">
        <a href="/how-we-work/">See how we inspect, pack and ship equipment ↗</a>
      </aside>
    </> : <>
      <CookingVisuals category={category} showGallery={!isGriddle}/>
    <section id="category-buying" className="section wrap category-buying"><p className="eyebrow">BEFORE YOU BUY</p><h2>{category.buyingTitle}</h2><div className="category-buying-grid">{category.buying.map((item, i) => <article key={item.title}><span className="category-step">0{i + 1}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div></section>
    <section className="category-brief-band"><div className="wrap category-brief-layout"><div><p className="eyebrow">BUILD A COMPARABLE QUOTE</p><h2>Bring the right details<br/>to your next order.</h2><p>Choose a model above to open the shared equipment planner. Set the quantity and destination, add your target price or selling price, and review your sourcing brief.</p><a className="button primary" href={kitchenModelHref(hero.id)} data-category-action="start_brief">Start with {hero.model} <span aria-hidden="true">→</span></a><p className="fine">Voltage, frequency, phase and plug follow the selected model and destination during quotation.</p></div><div><h3>Include in your request</h3><ul>{category.quoteChecks.map(item => <li key={item}>{item}</li>)}</ul><a className="text-link" href={`${KITCHEN_PATH}#commercial-kitchen-benchmarks`} data-category-action="price_context">Compare local prices and plan your margin <span aria-hidden="true">→</span></a></div></div></section>
    </>}
    <section className="section wrap faq"><div><p className="eyebrow">BUYING QUESTIONS</p><h2>Before you decide.</h2></div><div>{category.faqs.map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></section>
    {category.id!=='ice-machines'&&<section className="wrap category-reading"><p className="eyebrow">CONTINUE YOUR RESEARCH</p><div>{category.reading.filter((_,index)=>category.id!=='ice-machines'||index>0).map(item => <a key={item.slug} href={`/blog/${item.slug}/`} data-category-action="read_guide"><h3>{item.title} <span aria-hidden="true">↗</span></h3><p>{item.copy}</p></a>)}<a href={KITCHEN_PATH} data-category-action="browse_range"><h3>Build a wider equipment range <span aria-hidden="true">↗</span></h3><p>Combine cooking, cold storage and beverage equipment in one sourcing list.</p></a></div></section>}
  </main>;
}
