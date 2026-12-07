import { journeyCopy } from '../product-purchase/journey-copy.mjs';
import React from 'react';

const frontPhoto = '/images/portable-power-catalogue/h1-main.webp';

export default function FridgePowerIllustration({ locale }) {
  const t = journeyCopy(locale, 'power');
  return <div className="fridge-estimate-visual">
    <figure className="fridge-example-plate" aria-labelledby="fridge-example-title">
      <figcaption id="fridge-example-title">{t('readingExamples', 'Example fridge readings', '冰箱铭牌与实测读数示例')}</figcaption>
      <dl>
        <div><dt>{t('runningWatts', 'Measured running load', '实测运行功率')}</dt><dd><strong>60 W</strong><span>{t('enterWatts', 'Enter this type of reading in W', '这一类读数填入 W')}</span></dd></div>
        <div><dt>{t('dailyEnergy', 'Energy use per day', '每日耗电量')}</dt><dd><strong>0.30 kWh / 24 h</strong><span>{t('dailyCheck', 'Use to cross-check daily energy', '用于核对一天的耗电量')}</span></dd></div>
      </dl>
      <p>{t('useActual', 'Use the readings for your own fridge. Check compressor startup demand separately.', '估算时使用自己冰箱的读数。压缩机启动功率单独核对。')}</p>
    </figure>
    <details className="fridge-port-details">
      <summary>{t('acDc', 'See the AC and DC outputs', '看图辨认 AC 与 DC 输出')}</summary>
      <figure>
        <div className="fridge-port-photo">
          <img src={frontPhoto} alt={t('outletsAlt', 'PP-H01 front panel with AC sockets at lower left and DC outputs at lower right', 'PP-H01 正面面板，左下方为 AC 插座，右下方为 DC 输出区')} width="1254" height="1254" loading="lazy" decoding="async" />
          <span className="fridge-port-tag fridge-port-ac" aria-hidden="true">AC</span><span className="fridge-port-tag fridge-port-dc" aria-hidden="true">DC</span>
        </div>
        <figcaption>{t('outletsNote', 'PP-H01 front panel example. Match the fridge voltage and connector to the chosen output.', 'PP-H01 正面接口示例。按照冰箱铭牌核对输出电压与接口。')}</figcaption>
      </figure>
    </details>
  </div>;
}
