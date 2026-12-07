import { journeyCopy } from '../product-purchase/journey-copy.mjs';
import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function PowerGuideStart({ locale, fridgeId, quoteHref, onFridge, showingResult }) {
  const t = journeyCopy(locale, 'power');
  return <section className="opg-buying-start" aria-labelledby="power-guide-title">
    <div className="opg-buying-start-copy">
      <h1 id="power-guide-title">{t('sizingTitle', 'Portable power station sizing for wholesale buyers', '便携电源批发选型指南')}</h1>
      <p>{t('sizingIntro',
        'Sourcing portable power stations from China? Estimate capacity from your appliances and run time, then compare models for a wholesale quote.',
        '从中国批量采购便携电源。按设备功率和使用时长估算所需容量，再比较可询价型号。',
      )}</p>
      <div className="opg-buying-actions">
        <a className="opg-buying-primary" href="#power-device-list">{t('byLoad', 'Size by appliance', '按设备估算')}<ArrowDown size={18} aria-hidden="true" /></a>
        <a className="opg-buying-secondary" href={`#${fridgeId}`} onClick={onFridge}>{t('fridgeOnly', 'Power a fridge only', '只给冰箱供电')}</a>
      </div>
      <a className="opg-buying-link" href={quoteHref}>{t('knownQuote', 'Know the model? Get a wholesale quote', '已知型号，查看批量报价')}<ArrowUpRight size={17} aria-hidden="true" /></a>
    </div>
    <div className="opg-buying-factors">
      <h2>{t('sizingFactors', 'What to check when sizing', '选型时看什么')}</h2>
      <dl>
        <div><dt>W</dt><dd><strong>{t('ratedOutput', 'Rated AC output', '额定交流输出')}</strong><span>{t('runsTogether', 'Can your appliances run together?', '设备能否同时运行')}</span></dd></div>
        <div><dt>Wh</dt><dd><strong>{t('ratedCapacity', 'Rated capacity', '额定容量')}</strong><span>{t('howLong', 'How long can they run?', '设备预计能运行多久')}</span></dd></div>
      </dl>
      <p>{t('confirmRatings', 'Check startup power, voltage and ports before ordering.', '下单前核对启动功率、电压和接口。')}</p>
      {showingResult && <a className="opg-buying-link" href="#power-plan-result">{t('viewEstimate', 'View your estimate', '查看你的估算结果')}<ArrowDown size={15} aria-hidden="true" /></a>}
    </div>
  </section>;
}
