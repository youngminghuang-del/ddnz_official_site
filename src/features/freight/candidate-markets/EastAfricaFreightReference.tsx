import { vietnameseEastAfrica, vietnameseEastAfricaRates } from './africa-vi';
import { thaiEastAfrica,thaiEastAfricaRateLabels } from './africa-th';
import {Clock3, Ship} from 'lucide-react';
import copy from './eastAfricaCopy.json';
import guide from './marketGuideCopy.json';
import type {CandidateLocale, EastAfricaCountry} from './model';

const references = {
 kenya: {days:22, date:'2026-11-19', portCode:'kemba', medians:[4593,6822,6819]},
 tanzania: {days:30, date:'2026-11-13', portCode:'tzdar', medians:[4603,6800,6715]},
} as const;
const labels = {
 zh:['南沙 · 承运人航线参考','2026 年第四季度历史参考 · 整柜运价中位数','逐条有效期以实际报价为准。'],
 en:['Nansha · carrier rotation reference','Q4 2026 historical benchmark · median freight per container','Confirm validity against the actual quotation.'],
 es:['Nansha · referencia de ruta de la naviera','Referencia histórica del cuarto trimestre de 2026 · flete mediano por contenedor','Confirme la vigencia en la cotización.'],
 fr:['Nansha · rotation indicative de la compagnie','Référence historique du 4ᵉ trimestre 2026 · fret médian par conteneur','Vérifiez la validité dans le devis.'],
 ru:['Наньша · ориентир по маршруту перевозчика','Исторический ориентир за IV квартал 2026 года · медианный фрахт за контейнер','Срок действия уточняйте в котировке.'],
 ar:['نانشا · مرجع مسار الناقل','مرجع تاريخي للربع الرابع من 2026 · وسيط أجرة الشحن لكل حاوية','تحقّق من مدة الصلاحية في عرض السعر.'],
 pt:['Nansha · rota de referência do armador','Referência histórica do 4º trimestre de 2026 · frete mediano por contêiner','Confirme a validade na cotação.'],
 tr:['Nansha · taşıyıcının rota referansı','2026 4. çeyrek geçmiş verisi · konteyner başına medyan navlun','Geçerlilik süresini teklifte doğrulayın.'],
} as const;
const carrierSchedule = 'https://www.cma-cgm.com/ebusiness/schedules/line-services/flyer/kilima';

export function EastAfricaFreightReference({country, locale}: {country:EastAfricaCountry; locale:CandidateLocale | 'th' | 'vi'}) {
 const c = (locale==='vi'?vietnameseEastAfricaRates.guide:locale==='th'?thaiEastAfricaRateLabels.guide:guide[locale]);
 const {port} = (locale==='vi'?vietnameseEastAfrica[country]:locale==='th'?thaiEastAfrica[country]:copy[country][locale]);
 const r = references[country];
 const [transit, median, expiry] = (locale==='vi'?vietnameseEastAfricaRates.labels:locale==='th'?thaiEastAfricaRateLabels.labels:labels[locale]);
 const money = new Intl.NumberFormat(locale === 'zh' ? 'zh-CN' : locale);
 return <section id="cost-transit" className="gulf-section candidate-market-guide" aria-labelledby="cost-transit-title">
  <h2 id="cost-transit-title">{c.costTitle.replace('{port}',port)}</h2>
  <div className="candidate-rate-summary">
   <div className="candidate-rate-transit" data-east-africa-sample="carrier">
    <p><Clock3 size={20} aria-hidden="true"/>{transit}</p>
    <strong><bdi>{r.days}</bdi> <small>{c.days}</small></strong>
    <a href={carrierSchedule}><bdi>CMA CGM · KILIMA</bdi> ↗</a>
   </div>
   <table data-east-africa-sample="market">
    <caption><Ship size={20} aria-hidden="true"/>{median}</caption>
    <tbody>{['20GP','40GP','40HQ'].map((container,i) =>
     <tr key={container}><th scope="row"><bdi>{container}</bdi></th><td><bdi>USD {money.format(r.medians[i])}</bdi></td></tr>
    )}</tbody>
   </table>
  </div>
  <p className="candidate-market-sample">{c.reference} · <a href={`https://www.jhz56.com/en/ports/${r.portCode}.html`}>JHZ ↗</a> · <bdi><time dateTime={r.date}>{r.date}</time></bdi></p>
  <p>{c.scope} {expiry}</p>
  <p>{c.other}</p>
 </section>;
}
