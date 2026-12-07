import { journeyCopy } from '../../product-purchase/journey-copy.mjs';
import React from 'react';
import { buildQuoteHref } from '../../../lib/quoteLinks';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';

export function iceModelQuoteProps(product, locale = 'en') {
  const href = buildQuoteHref({ intent: 'Product Sourcing', language: locale, source: 'ice_model_catalogue',
    industry: 'Commercial Kitchen Equipment', subcategory: 'Ice Machines', model: product.id });
  const url = new URL(href, 'https://www.ddnzglobal.com');
  const request = journeyCopy(locale,'kitchen')('iceQuote','Commercial ice machine model quote','商用制冰机型号询价');
  url.searchParams.set('overviewBrief', `${request}\n${product.model} · ${product.metric} · ${product.dimensions}`);
  return quoteLinkProps(url.pathname + url.search);
}

export default function IcePurchaseStart({ locale = 'en' }) {
  const t = journeyCopy(locale, 'kitchen');
  return <section className="section wrap buyer-page-depth" id="ice-purchase-start" aria-labelledby="ice-purchase-start-title">
    <h2 id="ice-purchase-start-title">{t('iceStart', 'Choose an ice machine for your busiest service', '按用冰高峰选商用制冰机')}</h2>
    <div className="buyer-page-depth-grid">
      <article><h3>{t('iceStorage', 'Start with peak use and storage', '先看高峰用量和储冰')}</h3>
        <p>{t('iceStorageIntro', 'List ice used during the busiest service. Compare the usable bin and refill time separately from rated kg/day. Water and room temperatures affect production.', '先估算高峰时段用冰量。将实际可用储冰量、补冰时间和额定日产冰量分开核对，现场室温和进水温度会影响产冰。')}</p>
        <a href="#category-models">{t('iceCompare', 'Compare ice types and capacities', '比较冰型和产冰量')} <span aria-hidden="true">↓</span></a>
      </article>
      <article><h3>{t('iceInstall', 'Check the installation point', '再确认安装点位')}</h3>
        <p>{t('iceInstallIntro', 'Measure the footprint and service clearance. Confirm water, drain, voltage and whether you need a separate storage bin before requesting a price.', '量好安装尺寸与检修空间，确认水源、排水、电压，并注明是否需要独立储冰箱。')}</p>
        <a href={locale === 'en' ? '#equipment-configuration' : '#category-rfq'}>{t('iceSiteQuote', 'Quote for your installation', '按安装条件询价')} <span aria-hidden="true">↓</span></a>
      </article>
    </div>
  </section>;
}
