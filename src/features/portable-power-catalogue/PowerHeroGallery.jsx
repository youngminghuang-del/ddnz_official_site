import React, { useState } from 'react';
import { powerRating } from './purchase-data.mjs';

export default function PowerHeroGallery({ model, zh }) {
  const [view, setView] = useState(0);
  const [front, side] = model.gallery;
  const t = (en, cn) => zh ? cn : en;
  const views = [
    { image: front, label: t('Front', '正面'), description: t('Front outputs and handle', '正面输出接口与提手'), mode: 'front' },
    { image: side, label: t('Side', '侧面'), description: t('Side charging inputs', '侧面充电输入口'), mode: 'side' },
    { image: front, label: t('Outputs', '输出近景'), description: t('Detail of the front output panel', '正面输出接口细节'), mode: 'outputs' },
  ];
  const active = views[view];
  const { watts, wh } = powerRating(model);
  return <figure className="power-hero-gallery" aria-label={t(`${model.code} product views`, `${model.code} 产品视角`)}>
    <div className="power-hero-stage" data-view={active.mode}>
      <img src={active.image.web} alt={`${model.code} · ${active.description}`} width="1254" height="1254" fetchPriority={view === 0 ? 'high' : 'auto'} />
    </div>
    <div className="power-hero-views" role="group" aria-label={t('Choose a product view', '选择产品视角')}>
      {views.map((item, index) => <button key={item.mode} type="button" data-view={item.mode} aria-pressed={index === view} onClick={() => setView(index)}>
        <img src={item.image.thumb} width="180" height="180" alt="" />
        <span>{item.label}</span>
      </button>)}
    </div>
    <figcaption className="power-hero-identity">
      <div><strong>{model.code}</strong><span aria-live="polite">{active.description}</span></div>
      <dl className="power-hero-ratings">
        <div><dt>{t('Rated AC output', '交流额定输出')}</dt><dd><bdi>{watts} W</bdi></dd></div>
        <div><dt>{t('Stored energy', '额定容量')}</dt><dd><bdi>{wh} Wh</bdi></dd></div>
      </dl>
    </figcaption>
  </figure>;
}
