import { thaiServiceRequest } from './thaiCopy';
import { englishSupplierSearch, type SourcingServiceKind, type SourcingServiceLocale } from './copy';

export const serviceRequestCopy: Record<SourcingServiceKind, Record<SourcingServiceLocale, string>> = {
  'supplier-search': {
    th: thaiServiceRequest['supplier-search'],
    zh: '询价时请提供产品参考图或型号、关键规格、预计数量和目标市场。',
    en: englishSupplierSearch.brief,
    es: 'Para cotizar, envíe una referencia o modelo del producto, las especificaciones clave, la cantidad estimada y el mercado de destino.',
    fr: 'Pour un devis, indiquez une référence ou un modèle, les spécifications clés, la quantité prévue et le marché cible.',
    ru: 'Для расчёта пришлите фото или модель товара, ключевые характеристики, примерное количество и целевой рынок.',
    ar: 'لطلب عرض سعر، أرسل صورة مرجعية أو طراز المنتج، والمواصفات الأساسية، والكمية المقدّرة، والسوق المستهدف.',
    pt: 'Para cotar, envie uma referência ou modelo do produto, as especificações principais, a quantidade estimada e o mercado de destino.',
    tr: 'Teklif için ürün örneğini veya modelini, temel teknik özellikleri, tahmini sipariş adedini ve hedef pazarı paylaşın.',
  },
  'inspection-quality-control': {
    th: thaiServiceRequest['inspection-quality-control'],
    zh: '询价时请提供产品型号与数量、工厂所在地、预计备货日期和重点检查项。',
    en: 'For a quote, share the product model and quantity, factory location, expected ready date and the checks that matter most.',
    es: 'Para solicitar una cotización, indique el modelo y la cantidad, la ubicación de la fábrica, la fecha prevista en que estará lista la mercancía y los controles prioritarios.',
    fr: 'Pour un devis, indiquez le modèle et la quantité, le lieu de l’usine, la date prévue de disponibilité et les contrôles prioritaires.',
    ru: 'Для расчёта укажите модель и количество, местонахождение фабрики, дату готовности и приоритетные пункты проверки.',
    ar: 'لطلب عرض سعر، أرسل طراز المنتج وكميته وموقع المصنع وتاريخ الجاهزية المتوقع وأهم بنود الفحص.',
    pt: 'Para cotar, informe o modelo e a quantidade, a localização da fábrica, a data prevista de disponibilidade e os pontos de inspeção prioritários.',
    tr: 'Teklif için ürün modeli ve adedini, fabrika konumunu, tahmini hazır olma tarihini ve öncelikli kontrol noktalarını paylaşın.',
  },
  'consolidation-export': {
    th: thaiServiceRequest['consolidation-export'],
    zh: '询价时请提供各供应商所在地、备货日期、箱数、尺寸和重量，并注明目的地。',
    en: 'For a quote, share each supplier’s location, ready date, carton count, dimensions and weight, plus the shipment destination.',
    es: 'Para cotizar, indique la ubicación y fecha de disponibilidad de cada proveedor, el número de cajas, las dimensiones, el peso y el destino.',
    fr: 'Pour un devis, précisez le lieu et la date de disponibilité de chaque fournisseur, le nombre de colis, les dimensions, le poids et la destination.',
    ru: 'Для расчёта укажите местонахождение и дату готовности каждого поставщика, число мест, габариты, вес и пункт назначения.',
    ar: 'لطلب عرض سعر، أرسل موقع كل مورد وتاريخ جاهزية بضاعته وعدد الطرود وأبعادها ووزنها، مع ذكر الوجهة.',
    pt: 'Para cotar, informe a localização e a data de disponibilidade de cada fornecedor, o número de volumes, as dimensões, o peso e o destino.',
    tr: 'Teklif için her tedarikçinin konumunu ve hazır olma tarihini, koli adedini, ölçüleri, ağırlığı ve varış yerini paylaşın.',
  },
};
