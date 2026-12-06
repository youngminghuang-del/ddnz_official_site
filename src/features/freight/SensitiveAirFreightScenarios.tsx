import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { localePrefix } from './locales/index.mjs';
import { sensitiveAirMarketCopy } from './sensitiveAirScenarios';

const labels: Record<string, readonly [heading: string, review: string, quote: string, guide: string]> = {
  vi: ['Hàng không cho lô cần kiểm tra trước', 'Khai đúng loại hàng và phụ kiện. Xác nhận điều kiện tiếp nhận, phân loại, đóng gói và hồ sơ với hãng vận chuyển trước khi đặt.', 'Yêu cầu đánh giá vận tải hàng không', 'Xem hướng dẫn vận chuyển hàng nguy hiểm'],
  th: ['ส่งทางอากาศสำหรับสินค้าที่ต้องตรวจล่วงหน้า', 'ระบุสินค้าและอุปกรณ์ให้ครบตอนขอราคา ให้ผู้ขนส่งตรวจการรับสินค้า การจัดประเภท บรรจุภัณฑ์ และเอกสารตามเที่ยวที่ใช้ก่อนจอง', 'ขอประเมินขนส่งทางอากาศ', 'ดูเงื่อนไขขนส่งสินค้าอันตราย'],
  en: ['Air freight for cargo that needs pre-checking', 'Declare the goods accurately at inquiry. Confirm acceptance and applicable classification, packing and document requirements for the shipment, carrier and itinerary before booking.', 'Request an air freight review', 'Read the dangerous goods shipping guide'],
  zh: ['空运敏感货，先核对航司收货条件', '询价时如实申报品名及配置。订舱前按具体货物、承运人和行程确认是否可接收，以及适用的分类、包装和资料。', '提交空运审核询价', '查看危险品运输说明'],
  ar: ['شحن جوي لبضائع تحتاج إلى مراجعة مسبقة', 'صرّح عن البضاعة بدقة عند طلب السعر. يُؤكَّد القبول والتصنيف والتعبئة والمستندات المطلوبة للشحنة المحددة مع الناقل وبحسب المسار قبل الحجز.', 'اطلب مراجعة للشحن الجوي', 'اطّلع على دليل شحن البضائع الخطرة'],
  es: ['Carga aérea que requiere revisión previa', 'Declare la mercancía con precisión al cotizar. Antes de reservar, se confirman la aceptación, la clasificación, el embalaje y la documentación para el envío, el transportista y el itinerario concretos.', 'Solicitar una revisión de flete aéreo', 'Consultar la guía sobre mercancías peligrosas'],
  pt: ['Carga aérea que exige avaliação prévia', 'Declare a mercadoria com precisão ao cotar. Antes da reserva, confirme a aceitação, a classificação, a embalagem e os documentos aplicáveis ao embarque, à transportadora e ao trajeto.', 'Pedir avaliação de frete aéreo', 'Consultar o guia de produtos perigosos'],
  fr: ['Fret aérien soumis à vérification préalable', 'Déclarez précisément la marchandise dès la demande de devis. L’acceptation, le classement, l’emballage et les documents applicables se confirment avant réservation selon l’envoi, le transporteur et l’itinéraire.', 'Demander une étude de fret aérien', 'Consulter le guide des marchandises dangereuses'],
};

export default function SensitiveAirFreightScenarios({ market, locale }: { market: string; locale: string }) {
  const copy = sensitiveAirMarketCopy(market, locale);
  if (!copy) return null;

  const [heading, review, quote, guide] = labels[locale];
  const prefix = locale==='vi' ? '/vi' : locale==='th' ? '/th' : localePrefix(locale);
  return <section id="sensitive-air-freight" className="route-depth" aria-labelledby="sensitive-air-freight-title" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <div className="route-depth-inner">
      <h2 id="sensitive-air-freight-title">{heading}</h2>
      <p className="route-depth-intro">{copy.intro}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {copy.scenarios.map(([title, detail]) => {
          const request = quote + ' · ' + title;
          const params = new URLSearchParams({
            leadGoal: 'Freight Export',
            source: 'air_freight',
            destinationText: copy.destination,
            notes: request + '\n' + detail,
          });
          return <article key={title} className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-slate-700">{detail}</p>
            <a className="mt-4 inline-block font-semibold text-[#523669] underline underline-offset-4" aria-label={request} {...quoteLinkProps(prefix + '/get-a-quote/?' + params)}>{quote} ↗</a>
          </article>;
        })}
      </div>
      <p className="route-depth-note">{review}</p>
      <a className="mt-2 inline-block font-semibold text-[#523669] underline underline-offset-4" href={prefix + '/services/dangerous-goods-shipping-from-china/'}>{guide} ↗</a>
    </div>
  </section>;
}
