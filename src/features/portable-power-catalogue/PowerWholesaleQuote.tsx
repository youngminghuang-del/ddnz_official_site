import { journeyCopy } from '../product-purchase/journey-copy.mjs';
import { outdoorProductPath } from '../outdoor-sourcing/navigation.mjs';
import type { Language } from '../../i18n/translations';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { buildQuoteHref } from '../../lib/quoteLinks';
import { navigateQuoteContext } from '../../lib/quoteLinkPolicy.mjs';
import { readPowerDraft } from '../outdoor-sourcing/power-draft.mjs';
import { analysePlan, fridgePowerGuideId, powerModel } from '../outdoor-sourcing/power-guide.mjs';
import catalogue from './catalogue.json';
import { meetsPowerEstimate, powerRating } from './purchase-data.mjs';

type LoadPlan = { watts: number; targetHours: number; ratedWh: number; usablePercent: number; starting: boolean; fridge: boolean };

export default function PowerWholesaleQuote({ zh, locale = zh ? 'zh' : 'en', selectedModel, onSelect, modelTitle }: {
  zh?: boolean;
  locale?: Language | 'th' | 'vi';
  selectedModel: string;
  onSelect: (model: string) => void;
  modelTitle?: string;
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const fromGuide = location.hash === '#bulk-quote-from-guide';
  const [load, setLoad] = useState<LoadPlan | null>(null);
  const [quantity, setQuantity] = useState('');
  const [destination, setDestination] = useState('');
  const [configuration, setConfiguration] = useState('');
  const t = journeyCopy(locale, 'power');
  const guide = outdoorProductPath('/portable-power/selection-guide', locale);
  const model = catalogue.find(item => item.code === selectedModel);
  const belowTarget = !!(load && model && !meetsPowerEstimate(model, load));
  const available = load ? catalogue.filter(item => meetsPowerEstimate(item, load)) : catalogue;
  const other = load ? catalogue.filter(item => !meetsPowerEstimate(item, load)) : [];
  const options = (models: typeof catalogue) => models.map(item => {
    const { watts, wh } = powerRating(item);
    return <option key={item.code} value={item.code}>{item.code} · {watts} W / {wh} Wh</option>;
  });

  useEffect(() => {
    if (!fromGuide) return;
    try {
      const draft = readPowerDraft(window.sessionStorage);
      if (draft) {
        const reference = powerModel(draft.modelId);
        const result = analysePlan(reference, draft.plan.rows, draft.plan.hours, draft.eff);
        if (result.status === 'complete') {
          setLoad({
            watts: result.watts, targetHours: result.targetHours,
            ratedWh: Math.ceil(result.energy / (Number(draft.eff) / 100)), usablePercent: Number(draft.eff), starting: result.starting,
            fridge: draft.plan.rows.some((row: { id: string; on: boolean }) => row.id==='fridge' && row.on),
          });
        }
      }
    } catch { /* The catalogue can be quoted without a stored load plan. */ }
  }, [fromGuide]);

  const details = (key: string, en: string, cn: string, value: string | number) => `${t(key, en, cn)} · ${value}`;
  const sendBrief = () => {
    const url = new URL(buildQuoteHref({
      intent: 'Product Sourcing', language: locale, industry: 'Portable Power Stations',
      source: load ? 'portable_power_bulk_guide' : 'portable_power_bulk_catalogue',
      model: model?.code,
      subcategory: 'Portable power stations',
    }), window.location.origin);
    const brief = [
      t('quoteTitle', 'Portable power station wholesale enquiry', '便携电源批量采购询价'),
      model ? `${model.code} · ${modelTitle || (locale === 'zh' ? model.title : model.enTitle)}` : t('recommendModel', 'Recommend a catalogue model', '请推荐目录型号'),
      quantity && details('quantity', 'Requested quantity', '拟采购数量', quantity),
      load && [details('runningWatts', 'Continuous load', '持续负载', `${load.watts} W`), details('guide_duration', 'Target duration', '目标使用时间', `${load.targetHours} h`), details('requiredCapacity', 'Estimated rated capacity needed', '估算额定容量需求', `${load.ratedWh} Wh`)].join(' · '),
      load && `${details('usablePercent', 'Usable-energy assumption', '估算可用电量比例', `${load.usablePercent}%`)}. ${t('confirmRatings', 'Check startup power, voltage and ports before ordering.', '下单前核对启动功率、电压和接口。')}`,
      load?.fridge && t('fridgeOnly', 'Application: refrigerator power', '使用场景：冰箱供电'),
      load?.starting && t('startupSample', 'Confirm the appliance startup load and test with a sample.', '请核对设备启动功率，并以样机测试。'),
      belowTarget && t('modelBelow', 'Chosen model is below the estimated load or capacity target. Suggest a suitable alternative.', '所选型号低于估算负载或容量需求，请推荐合适的替代型号。'),
      configuration.trim() && details('configuration','Configuration','配置要求',configuration.trim()),
    ].filter(Boolean).join('\n');
    url.searchParams.set('overviewBrief', brief);
    if (destination.trim()) url.searchParams.set('destinationText', destination.trim());
    navigate(navigateQuoteContext(url.pathname + url.search));
  };

  return <section className="power-wholesale-panel" id="bulk-quote" aria-labelledby="bulk-quote-heading">
    <span id="bulk-quote-from-guide" />
    <div>
      <h2 id="bulk-quote-heading">{t('quotePanel', 'Build a portable power wholesale quote', '整理便携电源批量报价')}</h2>
      <p>{t('quoteExplanation', 'Choose a catalogue model or share your load plan. We confirm the outlet configuration, sample and MOQ, unit price, lead time and export packing for your order.',
        '选好目录型号，或提供负载方案。我们会按订单核对插座制式、样品与起订量、单价、交期和出口包装。')}</p>
      {load ? <div className="power-load-summary" aria-live="polite">
        <strong>{t('loadFromGuide', 'Load plan from the selection guide', '已带入选型方案')}</strong>
        <p>{[details('runningWatts','Running load','持续负载',`${load.watts} W`), details('guide_duration','Target duration','目标时长',`${load.targetHours} h`), details('requiredCapacity','Estimated rated capacity needed','估算额定容量需求',`${load.ratedWh} Wh`)].join(' · ')}</p>
        <p>{`${details('usablePercent','Usable-energy assumption','估算可用电量比例',`${load.usablePercent}%`)}. ${t('confirmRatings','Check startup power, voltage and ports before ordering.','下单前核对启动功率、电压和接口。')}`}</p>
        {!available.length && <p role="status">{t('noMatch', 'No catalogue model meets both estimated ratings. Ask us to recommend a configuration.', '暂无目录型号同时达到两项估算值。可以提交需求，请推荐配置。')}</p>}
        {load.starting && <p>{t('startupSample', 'Confirm appliance startup demand with a sample.', '启动功率另按实际电器和样机核对。')}</p>}
        <button type="button" onClick={() => setLoad(null)}>{t('removePlan', 'Remove this load plan', '移除这份选型方案')}</button>
      </div> : <a href={`${guide}#appliance-plan`}>{t('estimateFirst', 'Estimate load and runtime first', '先估算负载和使用时间')} →</a>}
      {!load && <p className="mt-3">
        <a href={`${guide}#${fridgePowerGuideId}`}>
          {t('fridgeOnly', 'Sizing for a fridge?', '给冰箱供电怎么选？')} →
        </a>
      </p>}
    </div>
    <form onSubmit={event => { event.preventDefault(); sendBrief(); }} data-candidate-validated="true">
      <label>{t('catalogueModel', 'Catalogue model', '目录型号')}
        <select value={selectedModel} onChange={event => onSelect(event.target.value)}>
          <option value="">{t('recommendModel', 'Help me choose a model', '请推荐合适的型号')}</option>
          {load ? <>
            {available.length > 0 && <optgroup label={t('meetsEstimate', 'Meets estimated W and Wh', '达到 W 与 Wh 估算值')}>{options(available)}</optgroup>}
            {other.length > 0 && <optgroup label={t('belowEstimate', 'Below the estimate', '低于估算值')}>{options(other)}</optgroup>}
          </> : options(available)}
        </select>
      </label>
      {belowTarget && <p className="power-quote-check" role="status">{t('modelBelow', 'This model is below the estimated target. You can ask for a better match.', '此型号低于估算需求，可询问更合适的型号。')}</p>}
      <div className="power-wholesale-fields">
        <label>{t('quantity', 'Estimated order quantity', '预计采购数量')}<input type="number" min="1" max="999999" step="1" inputMode="numeric" value={quantity} onChange={event => setQuantity(event.target.value)} /></label>
        <label>{t('market', 'Destination market', '目的市场')}<input value={destination} maxLength={100} onChange={event => setDestination(event.target.value)} /></label>
      </div>
      <label>{t('configuration', 'Voltage, plug type or OEM requirements', '电压、插头或 OEM 要求')}<input value={configuration} maxLength={300} onChange={event => setConfiguration(event.target.value)} /></label>
      <button type="submit" className="mobility-primary">{t('continueQuote', 'Continue to wholesale enquiry', '继续填写批量询价')} <ArrowUpRight size={17} aria-hidden="true" /></button>
    </form>
  </section>;
}
