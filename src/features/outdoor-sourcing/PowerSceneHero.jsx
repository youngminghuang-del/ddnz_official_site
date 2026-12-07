import { journeyCopy } from '../product-purchase/journey-copy.mjs';
import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Plus, Check } from 'lucide-react';
import { copy } from './catalog.mjs';
import { guideUI } from './guide-copy.mjs';
import { devices, loadPreset, powerModels } from './power-guide.mjs';
import { powerScenes, powerScene, sceneCopy } from './power-scenes.mjs';
import { numberInput } from './buying.mjs';

const media = '/outdoor-sourcing-media/';
const exampleTitles = {
  en: { camp: 'Camping lights and charging', work: 'Mobile office', stall: 'Event stall' },
  zh: { camp: '露营照明与充电', work: '移动办公', stall: '活动摊位' },
};
export const powerExampleTitle = (id, locale) => journeyCopy(locale, 'power')(`scene_${id}`, exampleTitles.en[id], exampleTitles.zh[id]);

export default function PowerSceneHero({ locale, sceneId, model, rows, onScenario, onModel, onEditRow, onAction=()=>{}, catalogue, onApplyExample, appliedExample }) {
  const c = value => copy(value, locale), t = key => c(sceneCopy[key]), g = key => c(guideUI[key]);
  const [spot, setSpot] = useState('power');
  const scene = powerScene(sceneId), active = scene.hotspots.find(p => p.id === spot) || scene.hotspots[0];
  const example = onApplyExample ? loadPreset(scene.id) : null;
  const device = devices.find(d => d.id === active.id), row = (example?.rows ?? rows).find(r => r.id === active.id);
  const f = n => Number(n).toLocaleString(locale, { maximumFractionDigits: 1 });
  const name = id => id === 'power' ? t('power') : c(devices.find(d => d.id === id).name);
  const zh = locale === 'zh';
  const j = journeyCopy(locale, 'power');
  const title = id => example ? powerExampleTitle(id, locale) : c(powerScene(id).label);
  const exampleDevices = example?.rows.filter(item => item.on).map(item => name(item.id));
  return <section className={'opg-scene-hero'+(example?' opg-scene-examples':'')}>
    {!example && <div className="opg-scene-heading"><div><p className="ods-eyebrow">DDNZ / {g('eyebrow')}</p><h1>{t('heading')}</h1></div><div><p>{t('intro')}</p><a className="ods-button" href="#appliance-plan">{g('plan')} <ArrowDown size={18}/></a></div></div>}
    <div className="opg-scene-tabs" role="group" aria-label={t('start')}>{powerScenes.map((s, i) => <button type="button" key={s.id} aria-pressed={scene.id === s.id} onClick={() => { setSpot('power'); onScenario(s.id); }} data-power-scene={s.id}><img src={media + s.image.replace('.webp', '-thumb.webp')} alt="" aria-hidden="true" width="78" height="52" loading="lazy"/><span>{!example && <small>0{i + 1}</small>}{title(s.id)}</span>{!example && <ArrowUpRight size={18} aria-hidden="true"/>}</button>)}</div>
    <div className="opg-scene-grid">
      <div className="opg-scene-canvas">
        <img className="opg-scene-photo" src={media + scene.image} srcSet={`${media + scene.image.replace('.webp', '-768.webp')} 768w, ${media + scene.image} 1536w`} sizes="(max-width: 900px) 100vw, 850px" alt={example && zh ? `${title(scene.id)}供电场景示意` : c(scene.alt)} width="1536" height="1024" loading={example?'lazy':undefined} fetchPriority={example?'low':'high'}/>
        <div className="opg-scene-shade" aria-hidden="true"/><div className="opg-scene-title"><span>{t('setup')}</span><h2>{example ? title(scene.id) : c(scene.title)}</h2></div>
        {scene.hotspots.map((point, i) => <button type="button" key={point.id} className="opg-scene-hotspot" style={{ left: `${point.x}%`, top: `${point.y}%` }} aria-label={name(point.id)} aria-pressed={active.id === point.id} aria-controls="power-scene-detail" onClick={() => { setSpot(point.id); onAction('hotspot_open',{deviceId:point.id}); }} data-power-hotspot={point.id}><span>{i + 1}</span></button>)}
        <span className="opg-scene-hint">{t('hint')}</span>
      </div>
      {example ? <div className="opg-scene-detail opg-example-detail">
        <div id="power-scene-detail" aria-live="polite">
          <h3>{active.id === 'power' ? title(scene.id) : c(device.name)}</h3>
          <p>{exampleDevices.join(zh ? '、' : ' + ')} · {example.hours} {zh ? '小时' : 'h'}</p>
          {row && <strong className="opg-hotspot-load"><bdi>{f(numberInput(row.watts))} W × {row.count}</bdi></strong>}
        </div>
        <button className="opg-example-apply" type="button" onClick={() => onApplyExample(scene.id)}>
          <Plus size={16} aria-hidden="true" /> {j('applyExample', 'Apply this example', '将这个示例填入估算')}
        </button>
        <p className="opg-example-status" role="status">{appliedExample === scene.id
          ? j('exampleApplied', 'Example devices and hours are in your estimate. You can edit them.', '已填入示例设备和时长，可继续编辑。')
          : j('exampleReplaces', 'Applying the example replaces the current devices and hours.', '应用示例会替换当前设备和时长。')}</p>
        {appliedExample === scene.id && <a className="opg-buying-link" href="#power-device-list">{j('editAppliances', 'Edit the appliance list', '查看并编辑设备')} <ArrowDown size={16} aria-hidden="true" /></a>}
      </div> : <div className="opg-scene-sidebar">
        <div id="power-scene-detail" className="opg-scene-detail" aria-live="polite"><p className="ods-eyebrow">{active.id === 'power' ? t('power') : t('inspect')}</p><h3>{active.id === 'power' ? t('powerTitle') : c(device.name)}</h3><p>{active.id === 'power' ? t('powerNote') : t('deviceNote')}</p>{row ? <><strong className="opg-hotspot-load"><bdi>{numberInput(row.watts) === null ? '—' : f(numberInput(row.watts))} W × {row.count || '—'}</bdi></strong><button type="button" className={'opg-hotspot-add' + (row.on ? ' is-added' : '')} aria-pressed={row.on} onClick={() => onEditRow(row.id, 'on', !row.on)}>{row.on ? <Check size={18}/> : <Plus size={18}/>} {t(row.on ? 'remove' : 'add')}</button></> : null}<a href="#appliance-plan" className="ods-text-link">{t('edit')} <ArrowDown size={16}/></a></div>
        <div className="opg-scene-reference"><label className="ods-field"><span>{t('reference')}</span><select id="power-guide-model" value={model.id} onChange={e => onModel(e.target.value)}>{powerModels.map(p => <option key={p.id} value={p.id}>{p.model}</option>)}</select></label><div className="opg-scene-product"><img src={media + model.image} alt={model.model} width="200" height="160"/><div><strong><bdi>{f(model.wh)} <small>Wh</small></bdi></strong><strong><bdi>{f(model.watts)} <small>W</small></bdi></strong></div></div><a className="ods-text-link" href={catalogue + '#product-' + model.id}>{g('catalogue')} <ArrowUpRight size={16}/></a></div>
      </div>}
    </div>
  </section>;
}
