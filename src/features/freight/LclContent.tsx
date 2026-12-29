import {words, type FreightLocale} from './regions';
import LclService from './LclService';

export function lclMetadata(locale: FreightLocale) {
  return {
    keywords: 'LCL shipping China, sea freight consolidation, 拼箱, 拼箱费用',
    title: words('中国 LCL 拼箱与集运｜费用、包装与交付 | DDNZ Global', 'LCL Shipping from China | Costs, Packing & Delivery | DDNZ Global', 'Carga marítima LCL desde China | Costos y entrega | DDNZ Global')[locale],
    desc: words('已有货物需要海运拼箱？核对件重尺、包装、截仓时间、目的地费用和提货安排，比较完整出运方案。', 'Plan LCL shipping for ready cargo. Review dimensions, packing, receiving cutoffs, destination charges and collection before booking.', 'Compare el flete marítimo LCL desde China, los gastos de consolidación y la entrega en destino. Calcule el volumen de sus cajas y solicite una cotización.')[locale],
  };
}

export default function LclContent({locale, materialPreview}: {locale: FreightLocale; materialPreview?: React.ReactNode}) {
  return <LclService locale={locale}>{materialPreview}</LclService>;
}
