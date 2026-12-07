import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { buildQuoteHref } from '../../lib/quoteLinks';
import { navigateQuoteContext } from '../../lib/quoteLinkPolicy.mjs';
import { readPowerDraft } from '../outdoor-sourcing/power-draft.mjs';
import { analysePlan, fridgePowerGuideId, powerModel } from '../outdoor-sourcing/power-guide.mjs';
import catalogue from './catalogue.json';

type LoadPlan = { watts: number; targetHours: number; ratedWh: number; starting: boolean; fridge: boolean };

function modelSpecs(model: typeof catalogue[number]) {
  const lookup = (label: string) => model.enSpecs.find(([name]) => name === label)?.[1] ?? '';
  return {
    watts: Number.parseFloat(lookup('Rated AC output')),
    wh: Number.parseFloat(lookup('Stored energy')),
  };
}

export default function PowerWholesaleQuote({ zh, selectedModel, onSelect }: {
  zh: boolean;
  selectedModel: string;
  onSelect: (model: string) => void;
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const fromGuide = location.hash === '#bulk-quote-from-guide';
  const [load, setLoad] = useState<LoadPlan | null>(null);
  const [quantity, setQuantity] = useState('');
  const [destination, setDestination] = useState('');
  const [configuration, setConfiguration] = useState('');
  const t = (en: string, cn: string) => zh ? cn : en;
  const model = catalogue.find(item => item.code === selectedModel);
  const rating = model ? modelSpecs(model) : null;
  const belowTarget = !!(load && rating && (rating.watts < load.watts || rating.wh < load.ratedWh));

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
            ratedWh: Math.ceil(result.energy * reference.wh / result.usable), starting: result.starting,
            fridge: draft.plan.rows.some((row: { id: string; on: boolean }) => row.id==='fridge' && row.on),
          });
        }
      }
    } catch { /* The catalogue can be quoted without a stored load plan. */ }
  }, [fromGuide]);

  const sendBrief = () => {
    const url = new URL(buildQuoteHref({
      intent: 'Product Sourcing', language: zh ? 'zh' : 'en', industry: 'Portable Power Stations',
      source: load ? 'portable_power_bulk_guide' : 'portable_power_bulk_catalogue',
      model: model?.code,
      subcategory: 'Portable power stations',
    }), window.location.origin);
    const brief = [
      t('Portable power station wholesale enquiry', '便携电源批量采购询价'),
      model ? `${model.code} · ${zh ? model.title : model.enTitle}` : t('Recommend a catalogue model', '请推荐目录型号'),
      quantity && t(`Requested quantity: ${quantity} units`, `拟采购数量：${quantity} 台`),
      load && t(`Continuous load: ${load.watts} W · Target: ${load.targetHours} h · Estimated rated capacity needed: ${load.ratedWh} Wh`,
        `持续负载：${load.watts} W · 目标使用时间：${load.targetHours} 小时 · 估算额定容量需求：${load.ratedWh} Wh`),
      load?.fridge && t('Application: refrigerator power', '使用场景：冰箱供电'),
      load?.starting && t('Confirm the appliance startup load and test with a sample.', '请核对设备启动功率，并以样机测试。'),
      belowTarget && t('Chosen model is below the estimated load or capacity target. Suggest a suitable alternative.', '所选型号低于估算负载或容量需求，请推荐合适的替代型号。'),
      configuration.trim() && t(`Configuration: ${configuration.trim()}`, `配置要求：${configuration.trim()}`),
    ].filter(Boolean).join('\n');
    url.searchParams.set('overviewBrief', brief);
    if (destination.trim()) url.searchParams.set('destinationText', destination.trim());
    navigate(navigateQuoteContext(url.pathname + url.search));
  };

  return <section className="power-wholesale-panel" id="bulk-quote" aria-labelledby="bulk-quote-heading">
    <span id="bulk-quote-from-guide" />
    <div>
      <h2 id="bulk-quote-heading">{t('Build a portable power wholesale quote', '整理便携电源批量报价')}</h2>
      <p>{t('Choose a catalogue model or share your load plan. We confirm the outlet configuration, sample and MOQ, unit price, lead time and export packing for your order.',
        '选好目录型号，或提供负载方案。我们会按订单核对插座制式、样品与起订量、单价、交期和出口包装。')}</p>
      {load ? <div className="power-load-summary" aria-live="polite">
        <strong>{t('Load plan from the selection guide', '已带入选型方案')}</strong>
        <p>{t(`${load.watts} W running load · ${load.targetHours} h target · approx. ${load.ratedWh} Wh rated capacity needed`,
          `${load.watts} W 持续负载 · ${load.targetHours} 小时 · 估算需 ${load.ratedWh} Wh 额定容量`)}</p>
        {load.starting && <p>{t('Confirm appliance startup demand with a sample.', '启动功率另按实际电器和样机核对。')}</p>}
        <button type="button" onClick={() => setLoad(null)}>{t('Remove this load plan', '移除这份选型方案')}</button>
      </div> : <a href={`${zh ? '/zh-cn' : ''}/portable-power/selection-guide/#appliance-plan`}>{t('Estimate load and runtime first', '先估算负载和使用时间')} →</a>}
      {!load && <p className="mt-3">
        <a href={`${zh ? '/zh-cn' : ''}/portable-power/selection-guide/#${fridgePowerGuideId}`}>
          {t('Sizing for a fridge?', '给冰箱供电怎么选？')} →
        </a>
      </p>}
    </div>
    <form onSubmit={event => { event.preventDefault(); sendBrief(); }} data-candidate-validated="true">
      <label>{t('Catalogue model', '目录型号')}
        <select value={selectedModel} onChange={event => onSelect(event.target.value)}>
          <option value="">{t('Help me choose a model', '请推荐合适的型号')}</option>
          {catalogue.map(item => {
            const { watts, wh } = modelSpecs(item);
            return <option key={item.code} value={item.code}>{item.code} · {watts} W / {wh} Wh</option>;
          })}
        </select>
      </label>
      {belowTarget && <p className="power-quote-check" role="status">{t('This model is below the estimated target. You can ask for a better match.', '此型号低于估算需求，可询问更合适的型号。')}</p>}
      <div className="power-wholesale-fields">
        <label>{t('Estimated order quantity', '预计采购数量')}<input type="number" min="1" max="999999" step="1" inputMode="numeric" value={quantity} onChange={event => setQuantity(event.target.value)} /></label>
        <label>{t('Destination market', '目的市场')}<input value={destination} maxLength={100} onChange={event => setDestination(event.target.value)} /></label>
      </div>
      <label>{t('Voltage, plug type or OEM requirements', '电压、插头或 OEM 要求')}<input value={configuration} maxLength={300} onChange={event => setConfiguration(event.target.value)} /></label>
      <button type="submit" className="mobility-primary">{t('Continue to wholesale enquiry', '继续填写批量询价')} <ArrowUpRight size={17} aria-hidden="true" /></button>
    </form>
  </section>;
}
