import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SourcingHomepageNav from '../../components/SourcingHomepageNav';
import Footer from '../../components/Footer';
import SEO from '../../components/SEO';
import PurchaseHero from '../product-purchase/PurchaseHero.jsx';
import PowerHeroGallery from './PowerHeroGallery.jsx';
import { CatalogueCard } from '../electric-mobility/ElectricScootersPage';
import catalogue from './catalogue.json';
import { powerPurchaseMeta, powerRating, powerSpec } from './purchase-data.mjs';
import PowerWholesaleQuote from './PowerWholesaleQuote';
import LocalizedPowerPage, { powerAlternates, powerLanguages } from './LocalizedPowerPage';
import './portable-power-catalogue.css';

export const portablePowerPath = '/sourcing/portable-power-stations-from-china';
const heroModel = catalogue.find(model => model.code === 'PP-H01')!;
const heroImage = heroModel.gallery[0].web;

export default function PortablePowerPage() {
  const { pathname } = useLocation();
  const locale = pathname.split('/')[1];
  if (['ru', 'fr', 'es', 'ar', 'pt', 'tr'].includes(locale)) {
    return <LocalizedPowerPage language={locale as 'ru' | 'fr' | 'es' | 'ar' | 'pt' | 'tr'} />;
  }
  return <PowerCatalogue zh={pathname.startsWith('/zh-cn/')} />;
}

function PowerCatalogue({ zh }: { zh: boolean }) {
  const { hash } = useLocation();
  const [category, setCategory] = useState('all');
  const [selectedModel, setSelectedModel] = useState('');
  const prefix = zh ? '/zh-cn' : '';
  const guide = `${prefix}/portable-power/selection-guide/`;
  const meta = powerPurchaseMeta[zh ? 'zh' : 'en'];
  const t = (en: string, cn: string) => zh ? cn : en;
  const filters = [
    ['all', t('All models', '全部型号')], ['compact', t('Compact', '紧凑型')],
    ['backup', t('1,000 Wh and above', '1,000 Wh 及以上')], ['fast', t('1200 W output', '1200 W 额定输出')],
  ];
  const shown = catalogue.filter(model => category === 'all' || (category === 'backup' ? powerRating(model).wh >= 1000 : model.category === category));

  useEffect(() => {
    if (!catalogue.some(model => `#${model.code.toLowerCase()}` === hash)) return;
    if (!document.getElementById(hash.slice(1))) setCategory('all');
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return <>
    <SEO {...meta} canonicalPath={`${prefix}${portablePowerPath}/`} contentLanguage={zh ? 'zh' : 'en'} image={heroImage} alternateUrls={powerAlternates} />
    <SourcingHomepageNav supportedLanguages={powerLanguages} quotePath="#bulk-quote" />
    <main id="main-content" className="mobility-page power-catalogue-page" lang={zh ? 'zh-CN' : 'en'}>
      <div className="purchase-start purchase-start-power power-purchase-overview">
        <PurchaseHero title={t('Portable power stations for wholesale and OEM', '中国便携电源批发与 OEM 询价')}
          description={t('Source portable power stations from China. Compare rated output, stored energy and outlet configurations, then request a bulk price by model and destination.', '从中国采购便携电源。比较额定输出、储电容量和插座配置，再按型号、数量和目的市场询批量价。')}
          image={heroImage} caption="PP-H01 · 1200 W / 1120 Wh" media={<PowerHeroGallery model={heroModel} zh={zh} />}>
          <div className="purchase-actions">
            <a className="purchase-action primary" href="#power-models">{t('Choose a model for a bulk quote', '选型号并询批量价')} <span aria-hidden="true">↓</span></a>
            <a className="purchase-action" href={`${guide}#appliance-plan`}>{t('Size by appliance load', '按设备负载估算')} <span aria-hidden="true">→</span></a>
          </div>
        </PurchaseHero>
        <nav className="purchase-scenarios" aria-label={t('Power buying scenarios', '便携电源采购场景')}>
          <a href={`${guide}#fridge-power`}><strong>{t('Refrigerator power', '给冰箱供电')}</strong><small>{t('Estimate running watts and compressor operating time', '估算运行功率和压缩机实际运行时长')}</small><span aria-hidden="true">→</span></a>
          <a href="#power-models" onClick={() => setCategory('backup')}><strong>{t('Home backup for selected devices', '家用设备短时备电')}</strong><small>{t('Compare portable models with more stored energy', '比较便携式大容量机型')}</small><span aria-hidden="true">↓</span></a>
        </nav>
        <section id="power-models" className="purchase-models" aria-labelledby="power-models-title">
          <h2 className="purchase-model-heading" id="power-models-title">{t('Compare portable power models', '比较便携电源型号')}</h2>
          <p>{t('W measures the running load a unit can supply. Wh measures stored energy. Outlets and voltage vary by exact configuration.', '用 W 核对持续负载，用 Wh 比较储电量。具体电压和插座按实际配置确认。')}</p>
          <div className="mobility-filters" aria-label={t('Filter portable power stations', '筛选便携电源型号')}>
            {filters.map(([id, label]) => <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)}>{label}</button>)}
          </div>
          <div className="purchase-model-grid">
            {shown.map(model => {
              const { watts, wh } = powerRating(model);
              const photo = model.gallery[0];
              return <article key={model.id}>
                <div className="power-comparison-image">
                  <img src={photo.thumb} alt={`${model.code} · ${zh ? photo.title : photo.enTitle}`} width="180" height="180" loading="lazy" decoding="async" />
                  {/illustration/i.test(photo.enTitle) && <span>{t('Illustration', '外观示意')}</span>}
                </div>
                <h3>{model.code} · {zh ? model.label : model.enLabel}</h3>
                <div className="purchase-model-ratings"><bdi>{watts} W</bdi><bdi>{wh} Wh</bdi></div>
                <p>{powerSpec(model, 'AC waveform', zh)}</p>
                <p>{powerSpec(model, 'AC voltage & frequency', zh)}</p>
                <div className="purchase-model-actions">
                  <a href={`#${model.code.toLowerCase()}`}>{t('Specs & photos', '规格与图片')} <span aria-hidden="true">↓</span></a>
                  <a href="#bulk-quote" data-power-model={model.code} onClick={() => setSelectedModel(model.code)}>{t(`Quote ${model.code}`, `询价 ${model.code}`)} <span aria-hidden="true">→</span></a>
                </div>
              </article>;
            })}
          </div>
        </section>
        <div className="purchase-power-quote"><PowerWholesaleQuote zh={zh} selectedModel={selectedModel} onSelect={setSelectedModel} /></div>
      </div>
      <section className="mobility-catalogue power-specifications" aria-labelledby="power-catalogue-heading">
        <h2 id="power-catalogue-heading">{t('Detailed specifications and photos', '详细规格与图片')}</h2>
        <p>{t('Check charging inputs, included cables, packed dimensions and weight for your chosen configuration.', '按选定配置核对充电输入、随箱线缆、包装尺寸和重量。')}</p>
        <div className="mobility-grid">{shown.map(model => <div key={model.id} className="power-product">
          <CatalogueCard product={model} zh={zh} source="portable_power_catalogue" onQuote={() => setSelectedModel(model.code)} />
          <p className="power-model-note">{zh ? model.note : model.enNote}</p>
        </div>)}</div>
      </section>
      <section className="power-guide-strip">
        <h2>{t('Size the load before ordering', '下单前先核对用电负载')}</h2>
        <p>{t('List running watts, startup demand and target operating time. For backup across household circuits, compare the requirements for fixed home storage.', '列出运行功率、启动功率和目标使用时间。若是家庭固定回路备电，可另看家用储能的安装和配置要求。')}</p>
        <a href={guide}>{t('Open the portable power sizing guide', '打开便携电源选型指南')} →</a>
        <a href={`${prefix}/sourcing/home-energy-storage-from-china/`}>{t('Explore home storage batteries', '查看家庭储能电池')} →</a>
      </section>
      <section className="mobility-order">
        <h2>{t('From sample configuration to bulk supply', '从样品配置到批量供货')}</h2>
        <div className="mobility-order-grid">{[
          [t('Loads & market', '负载与市场'), t('Specify appliance loads, rated AC output, startup demand, waveform, voltage and outlets.', '提供电器负载，核对 AC 额定输出、启动功率、波形、电压和插座。')],
          [t('Charging & branding', '充电与品牌定制'), t('Confirm charging inputs and included cables. Discuss labels, packaging, MOQ and samples by model.', '确认充电方式和随箱线缆，逐型号核对标签、包装、起订量和样品。')],
          [t('Test & delivery', '测试与交付'), t('Agree sample tests, packed dimensions and the documents required for the destination. Confirm the lead time and delivery scope in the quotation.', '约定样品测试、外包装尺寸和目的市场所需资料，报价中明确交期及交付范围。')],
        ].map(([heading, description]) => <article key={heading}><h3>{heading}</h3><p>{description}</p></article>)}</div>
        <a className="mobility-primary" href="#bulk-quote">{t('Send models, quantities and power requirements', '提交型号、数量与用电需求')} ↗</a>
      </section>
    </main>
    <Footer quotePath="#bulk-quote" />
  </>;
}
