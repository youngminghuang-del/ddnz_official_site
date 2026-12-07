export const powerPurchaseMeta = {
  en: {
    title: 'Wholesale Portable Power Stations & OEM from China | DDNZ Global',
    description: 'Compare portable power stations from China by rated watts, watt-hours, waveform and regional outlets. Size for refrigerators or selected backup loads and request a wholesale quote by model.',
  },
  zh: {
    title: '中国便携电源批发与 OEM 询价 | DDNZ Global',
    description: '从中国采购便携电源。比较额定输出、储电容量、波形和插座配置，按冰箱供电或家用备电需求估算，再按型号和数量询批量价。',
  },
};

export function powerSpec(model, key, zh = false) {
  const index = model.enSpecs.findIndex(([label]) => label === key);
  return index < 0 ? '' : (zh ? model.specs : model.enSpecs)[index][1];
}

export function powerRating(model) {
  return {
    watts: Number.parseFloat(powerSpec(model, 'Rated AC output')),
    wh: Number.parseFloat(powerSpec(model, 'Stored energy')),
  };
}

export function meetsPowerEstimate(model, load) {
  const { watts, wh } = powerRating(model);
  return watts >= load.watts && wh >= load.ratedWh;
}
