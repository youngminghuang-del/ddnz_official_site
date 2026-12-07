import { journeyCopy } from '../product-purchase/journey-copy.mjs';
import React from 'react';
import CafeStationPlan from './CafeStationPlan.jsx';

const projectReference = {
  en: {
    title: 'Start with a menu or an equipment list',
    intro: 'Share the operating conditions you know. If the layout is pending, note the usable area, access and available utilities and send the plan later.',
    label: 'Use as a reference in my enquiry',
    cases: [
      ['Coffee bar and cold prep', 'Start with the coffee machine, ice maker and undercounter refrigeration. Include your busiest drinks period, counter depth and where water and drains can run.'],
      ['Takeaway cooking line', 'Group hot cooking, chilled prep, washing and service. State the menu, peak orders, gas or electrical supply and any limitations on ventilation.'],
    ],
  },
  zh: {
    title: '从菜单或设备清单开始',
    intro: '平面图未定也可以先询价。把可用面积、设备进场通道和已有水电条件写入需求，图纸可后补。',
    label: '带入询价作参考',
    cases: [
      ['咖啡吧台与冷藏备餐', '先列咖啡机、制冰机和台下冷藏设备。注明高峰出杯需求、台面深度，以及供水和排水可以接到哪里。'],
      ['外卖厨房与热厨线', '按热厨、冷藏备餐、清洗和出餐分区。提供菜单、高峰订单量、气源或供电方式，以及排烟限制。'],
    ],
  },
};

export default function KitchenProjectBriefStart({ locale, onUse }) {
  const t = journeyCopy(locale, 'kitchen');
  const c = {
    title: t('projectStart',projectReference.en.title,projectReference.zh.title),
    intro: t('projectConditions',projectReference.en.intro,projectReference.zh.intro),
    label: t('useReference',projectReference.en.label,projectReference.zh.label),
    cases: projectReference.en.cases.map(([title,description],index)=>[
      t(index===0?'cafeCase':'takeawayCase',title,projectReference.zh.cases[index][0]),
      t(index===0?'cafeBrief':'takeawayBrief',description,projectReference.zh.cases[index][1]),
    ]),
  };
  return <section id="project-brief-start" className="buyer-reading buyer-page-depth" aria-labelledby="project-brief-start-title">
    <h2 id="project-brief-start-title">{c.title}</h2><p>{c.intro}</p>
    <div className="buyer-page-depth-grid">
      {c.cases.map(([title, description], index) => <article key={title}>
        <h3>{title}</h3><p>{description}</p>
        {index === 0 && <a href="#cafe-station-plan" className="buyer-secondary cafe-plan-jump">{t('seeCounter','See the counter layout','查看吧台分区')} <span aria-hidden="true">↓</span></a>}
        <a href="#buyer-brief" className="buyer-secondary" onClick={() => onUse(`${title}\n${description}`)}>{c.label} <span aria-hidden="true">↓</span></a>
      </article>)}
    </div>
    <CafeStationPlan locale={locale} />
  </section>;
}
