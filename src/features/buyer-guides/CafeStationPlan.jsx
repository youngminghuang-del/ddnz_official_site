import { journeyCopy } from '../product-purchase/journey-copy.mjs';
import React from 'react';

const layout = '/images/cafe-planning/equipment-layout.webp';
const layoutSmall = '/images/cafe-planning/equipment-layout-640.webp';

export default function CafeStationPlan({ locale }) {
  const t = journeyCopy(locale, 'kitchen');
  const stations = [
    ['coffee', t('zoneCoffee', 'Coffee service', '出杯'), t('zoneCoffeeNote', 'Peak drinks and counter depth.', '高峰出杯量和台面深度。')],
    ['ice', t('zoneIce', 'Ice', '制冰'), t('zoneIceNote', 'Peak ice use and bin capacity.', '高峰用冰量和储冰容量。')],
    ['cold', t('zoneCold', 'Cold storage', '冷藏'), t('zoneColdNote', 'Working stock and door clearance.', '周转库存和柜门开启空间。')],
    ['water', t('zoneWater', 'Water and drain', '给排水'), t('zoneWaterNote', 'Inlet, drain and service access.', '进水点、排水点和检修空间。')],
  ];
  const station = (name) => {
    const index = stations.findIndex(([key]) => key === name);
    const [key, label] = stations[index];
    return <a className={`cafe-plan-station cafe-plan-${key}`} href={`#cafe-station-${key}`}>
      <span>{index + 1}</span><strong>{label}</strong>
    </a>;
  };
  return <section id="cafe-station-plan" className="cafe-station-plan" aria-labelledby="cafe-station-plan-title">
    <h3 id="cafe-station-plan-title">{t('cafeTitle', 'Four zones of a café counter', '咖啡吧台的四个配套区')}</h3>
    <p>{t('cafeConfirm', 'Layout reference. Confirm dimensions and utility locations on site.', '配置参考。尺寸和水电点位以现场复尺为准。')}</p>
    <div className="cafe-plan-content">
      <div className="cafe-plan-map" aria-label={t('cafeZones', 'Café work zones', '咖啡吧台分区')}>
        <div className="cafe-plan-back">{station('ice')}{station('cold')}{station('water')}</div>
        <div className="cafe-plan-aisle">{t('cafeAisle', 'Working aisle', '操作通道')}</div>
        {station('coffee')}
      </div>
      <ol className="cafe-plan-legend">{stations.map(([key, label, note], index) => <li key={key} id={`cafe-station-${key}`}>
        <span aria-hidden="true">{index + 1}</span><div><strong>{label}</strong><p>{note}</p></div>
      </li>)}</ol>
    </div>
    <details className="cafe-plan-full">
      <summary>{t('cafeExpand', 'See the original layout and dimensions', '展开原布局图和尺寸')}</summary>
      <a href={layout} target="_blank" rel="noreferrer" title={t('cafeOpen', 'Open full-size drawing', '打开全尺寸布局图')}>
        <img src={layoutSmall} srcSet={`${layoutSmall} 640w, ${layout} 1290w`} sizes="(max-width: 700px) 90vw, 640px" width="640" height="724"
          alt={t('cafeAlt', 'Original café counter drawing with equipment and indicative dimensions', '咖啡吧台原布局图，含设备和参考尺寸')} loading="lazy" decoding="async" />
      </a>
    </details>
  </section>;
}
