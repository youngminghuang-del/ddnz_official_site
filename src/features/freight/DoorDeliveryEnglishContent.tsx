import { DdpTerms, DdpQuoteGuide, DdpBuyerQuestions } from './DdpBuyerGuide';
import { FreightServicePhotos } from './FreightServicePhotos';
import { LclDdpHero, LclDdpQuote, LclDdpScreening } from './LclDdpScope';
export default function DoorDeliveryEnglishContent(){return <main id="main-content" className="freight-editorial freight-next ddp-page" lang="en">
<LclDdpHero locale="en" breadcrumb={<nav className="gulf-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/services/sea-freight/">International freight</a> / Duty-paid door delivery</nav>} />
<DdpTerms locale="en" />
<DdpQuoteGuide locale="en" />
<section className="freight-wrap freight-section freight-service-primary-section">
  <h2>Check each handover before booking</h2>
  <FreightServicePhotos service="door" locale="en" />
  <p className="ddp-rule">Country-page FCL rates cover ocean freight and the listed additional charges. Ask for a shipment-specific quote for LCL DDP.</p>
</section>
<LclDdpScreening locale="en" />
<DdpBuyerQuestions locale="en" />
<section className="freight-evidence"><div className="freight-wrap freight-section"><h2>DDNZ coordinates manufacturing and export. HB executes freight.</h2><p>DDNZ handles manufacturing, export and sourcing handover. Heaven Born (HB) executes international freight within the agreed scope. Clearance, tax handling and final-delivery feasibility require confirmation for the destination and cargo; this page does not establish coverage for every country or goods category.</p><div className="freight-links"><a href="/services/sea-freight/">FCL sea freight</a><a href="/services/lcl-shipping-from-china/">LCL consolidation</a><a href="/services/air-freight/">Air freight</a><a href="/services/amazon-fba/">Amazon FBA</a></div><div className="freight-links"><LclDdpQuote locale="en" /></div></div></section>
</main>;}
