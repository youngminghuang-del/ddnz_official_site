import { thaiDdpHeroCopy } from './locales/ddp-th';
import type { Language } from '../../i18n/translations';

type LclDdpCopy = {
  title: string;
  h1: string;
  subtitle: string;
  description: string;
  availabilityHeading: string;
  availabilityIntro: string;
  destinations: readonly string[];
  otherDestinations: string;
  screeningHeading: string;
  screeningIntro: string;
  checklist: readonly string[];
  quoteLabel: string;
  quoteNotes: string;
};

export const lclDdpCopy: Record<Language | 'th', LclDdpCopy> = {
  th: thaiDdpHeroCopy,
  zh: {
    title: '中国出口海运拼箱 DDP 报价｜双清包税到门 | DDNZ Global',
    h1: '中国出口海运拼箱 DDP 双清包税到门',
    subtitle: '小批量货从中国送到指定地址？发来品名、包装和收货邮编，把出口申报、进口清关、适用税费和派送逐项核价。敏感货先审核，再确认报价范围。',
    description: '询中国出口海运拼箱 DDP 双清包税到门费用。按货物及收货邮编核对清关、税费、派送与卸货，敏感货和其他目的地逐票评估。',
    availabilityHeading: '可询价目的地',
    availabilityIntro: 'HB 可受理发往以下目的地的海运拼箱 DDP 询价。是否可按 DDP 出运，须结合实际货物、收货地址和进口安排确认。',
    destinations: ['土耳其', '北美', '中东', '澳大利亚', '东南亚'],
    otherDestinations: '其他目的地也可提交国家、城市和邮编，由 HB 按票评估。',
    screeningHeading: '敏感货订舱前先评估',
    screeningIntro: '如货物含有需单独审核的成分或有特殊装运要求，请按型号注明。HB 会根据货物资料、路线和当地进口条件核对能否承运及可报价范围。',
    checklist: [
      '提供品名、型号、用途和货值，已知时附上 HS 编码。需要单独审核的产品请列明成分或规格，并附可提供的资料。',
      '提供每件外包装的尺寸和毛重、总件数、总体积，以及中国提货地址和预计备货日期。',
      '提供目的国家、城市、邮编和完整地址，说明进口方安排、到货预约和卸货条件。',
      '请在报价中逐项确认主运输、清关、适用税费、送达地点、卸货及排除项。',
    ],
    quoteLabel: '按邮编询 DDP 到门报价',
    quoteNotes: '请按目的国、邮编和货物资料核价中国出口海运拼箱 DDP。请分列中国端、拼箱海运、进口清关及适用税费、派送和卸货的包含项、排除项和另计条件。敏感货请先审核。',
  },
  en: {
    title: 'LCL DDP Shipping from China | DDNZ Global',
    h1: 'LCL DDP Shipping from China to Your Door',
    subtitle: 'Request a quote for duty-paid door delivery of a shipment that shares container space. HB reviews your cargo, delivery address and import arrangements, including any sensitive cargo that needs separate checks.',
    description: 'LCL DDP quotes from China to Türkiye, North America, the Middle East, Australia or Southeast Asia. Sensitive cargo and other routes reviewed per shipment.',
    availabilityHeading: 'Priority destinations for LCL DDP assessment',
    availabilityIntro: 'HB takes LCL DDP enquiries for the destinations below. Eligibility for DDP depends on your goods, the exact delivery address and the import arrangements.',
    destinations: ['Türkiye', 'North America', 'Middle East', 'Australia', 'Southeast Asia'],
    otherDestinations: 'For other destinations, send the country, city and postcode for shipment-specific review.',
    screeningHeading: 'Have sensitive cargo reviewed before booking',
    screeningIntro: 'Flag any product that needs separate checks or special handling. HB reviews the specifications, route and local import arrangements before confirming cargo acceptance and what it can quote.',
    checklist: [
      'Provide the product names, models, intended use, cargo value and HS codes if known. For sensitive items, include relevant specifications or supporting documents if available.',
      'Provide the outer dimensions and gross weight per package, total package count and volume, the collection point in China and the expected cargo-ready date.',
      'Provide the destination country, city, postcode and full address. Confirm who would handle import arrangements, and tell us about delivery appointments and unloading.',
      'Ask for a breakdown of main carriage, clearance, applicable duties and taxes, final delivery, unloading and exclusions.',
    ],
    quoteLabel: 'Submit cargo details for LCL DDP review',
    quoteNotes: 'Please review this LCL DDP shipment from China. Confirm cargo acceptance, destination and postcode, importer arrangements, clearance and applicable taxes, final delivery, unloading and exclusions. I will identify items that need separate checks.',
  },
  es: {
    title: 'Flete marítimo LCL DDP desde China | DDNZ Global',
    h1: 'Flete marítimo LCL DDP desde China hasta su puerta',
    subtitle: '¿Necesita enviar una carga que comparte espacio en contenedor? Solicite a HB una cotización puerta a puerta. HB revisa la mercancía, la dirección y la importación, incluidos los productos que requieren una revisión especial.',
    description: 'Cotice flete LCL DDP desde China a Turquía, Norteamérica, Oriente Medio, Australia o el Sudeste Asiático. La carga sensible se evalúa por envío.',
    availabilityHeading: 'Destinos prioritarios para evaluar flete LCL DDP',
    availabilityIntro: 'HB recibe solicitudes de cotización LCL DDP para los destinos indicados abajo. La viabilidad del DDP depende de la mercancía, la dirección final y el acuerdo de importación.',
    destinations: ['Turquía', 'Norteamérica', 'Oriente Medio', 'Australia', 'Sudeste Asiático'],
    otherDestinations: 'Para otros destinos, envíe el país, la ciudad y el código postal para evaluar su envío.',
    screeningHeading: 'Solicite una revisión de la carga sensible antes de reservar',
    screeningIntro: 'Identifique los productos que requieren una revisión especial o condiciones de manipulación distintas. HB verifica sus características, el itinerario y los acuerdos de importación antes de confirmar si puede aceptar la carga y qué puede cotizar.',
    checklist: [
      'Indique el nombre, modelo, uso y valor de la mercancía, además del código SA si lo conoce. Adjunte las fichas o documentos que tenga para los productos que requieran revisión.',
      'Envíe las dimensiones exteriores y el peso bruto de cada bulto, el total de bultos y su volumen, el punto de recogida en China y la fecha en que estará lista la carga.',
      'Indique el país, ciudad, código postal y dirección de destino. Aclare quién se encargará de la importación y cómo se coordinan la cita y la descarga.',
      'Pida que se desglosen el transporte principal, el despacho, los aranceles e impuestos aplicables, la entrega final, la descarga y las exclusiones.',
    ],
    quoteLabel: 'Enviar datos de la carga para evaluar LCL DDP',
    quoteNotes: 'Solicito evaluar un envío LCL DDP desde China. Confirmen la mercancía, el destino y el código postal, el responsable de la importación, el despacho, los impuestos aplicables, la entrega y la descarga. Indicaré qué productos requieren revisión aparte.',
  },
  fr: {
    title: 'Fret maritime LCL en DDP depuis la Chine | DDNZ Global',
    h1: 'Fret maritime LCL en DDP de Chine jusqu’à votre adresse',
    subtitle: 'Votre lot peut partager un conteneur ? Demandez un devis de livraison à l’adresse convenue. HB étudie la marchandise, l’adresse et les modalités d’importation, y compris les produits à examiner séparément.',
    description: 'Demandez un devis LCL en DDP depuis la Chine vers la Turquie, l’Amérique du Nord, le Moyen-Orient, l’Australie ou l’Asie du Sud-Est. Étude par envoi.',
    availabilityHeading: 'Destinations prioritaires pour étudier un envoi LCL en DDP',
    availabilityIntro: 'HB reçoit les demandes de devis LCL en DDP pour les destinations ci-dessous. La faisabilité du DDP dépend des marchandises, de l’adresse de réception et des modalités d’importation.',
    destinations: ['Turquie', 'Amérique du Nord', 'Moyen-Orient', 'Australie', 'Asie du Sud-Est'],
    otherDestinations: 'Pour toute autre destination, transmettez le pays, la ville et le code postal pour une étude de votre lot.',
    screeningHeading: 'Faites examiner les marchandises sensibles avant de réserver',
    screeningIntro: 'Identifiez les produits qui exigent des vérifications ou des conditions de manutention particulières. HB examine les caractéristiques du lot, l’itinéraire et les modalités d’importation avant de confirmer son acceptation et le périmètre du devis.',
    checklist: [
      'Indiquez les produits, modèles, usages et valeurs, ainsi que les codes SH si vous les connaissez. Pour les produits à vérifier, joignez les fiches ou documents dont vous disposez.',
      'Fournissez les dimensions emballées et le poids brut par colis, le nombre et le volume total des colis, le lieu d’enlèvement en Chine et la date de mise à disposition.',
      'Précisez le pays, la ville, le code postal et l’adresse complète. Indiquez qui s’occupe de l’importation, les conditions de prise de rendez-vous et les moyens de déchargement.',
      'Faites détailler le transport principal, le dédouanement, les droits et taxes applicables, la livraison finale, le déchargement et les exclusions.',
    ],
    quoteLabel: 'Transmettre mon lot pour une étude LCL en DDP',
    quoteNotes: 'Merci d’étudier cet envoi LCL en DDP depuis la Chine. Confirmez l’acceptation des produits, la destination et le code postal, les modalités d’importation, le dédouanement et les taxes applicables, la livraison et le déchargement. Je signalerai les produits à examiner séparément.',
  },
  ru: {
    title: 'Сборные морские грузы из Китая на условиях DDP | DDNZ Global',
    h1: 'Сборные морские грузы из Китая с доставкой до адреса по DDP',
    subtitle: 'Нужно отправить партию в сборном контейнере? Запросите расчёт до адреса получателя. HB проверит товар, место доставки и порядок импорта, включая грузы, требующие отдельной проверки.',
    description: 'Запросите расчёт сборной доставки из Китая по DDP в Турцию, Северную Америку, на Ближний Восток, в Австралию или Юго-Восточную Азию. Проверка по партии.',
    availabilityHeading: 'Приоритетные направления для оценки сборной доставки по DDP',
    availabilityIntro: 'HB принимает запросы на расчёт сборных перевозок на условиях DDP по перечисленным направлениям. Возможность доставки по DDP зависит от груза, точного адреса и организации импорта.',
    destinations: ['Турция', 'Северная Америка', 'Ближний Восток', 'Австралия', 'Юго-Восточная Азия'],
    otherDestinations: 'Для другого направления укажите страну, город и индекс. HB рассмотрит вашу партию отдельно.',
    screeningHeading: 'Перед бронированием проверьте грузы с особыми условиями',
    screeningIntro: 'Укажите товары, для которых нужна отдельная проверка или особая обработка. HB изучит характеристики груза, маршрут и порядок импорта, прежде чем подтвердить приём груза и состав предложения.',
    checklist: [
      'Укажите наименование, модель, назначение и стоимость товара, а также код ТН ВЭД, если он известен. По грузам с особыми условиями приложите имеющиеся спецификации или документы.',
      'Передайте размеры каждого места в упаковке, вес брутто, общее число мест и объём, адрес забора в Китае и дату готовности.',
      'Укажите страну, город, индекс и полный адрес. Сообщите, кто будет заниматься импортом, нужна ли запись на доставку и как организована выгрузка.',
      'Попросите отдельно показать в расчёте основную перевозку, оформление, применимые пошлины и налоги, доставку до адреса, выгрузку и исключения.',
    ],
    quoteLabel: 'Передать сведения о грузе для оценки DDP',
    quoteNotes: 'Прошу оценить сборную морскую доставку из Китая по DDP. Уточните приём груза, страну и индекс, порядок импорта, оформление и применимые налоги, доставку и выгрузку. Отдельно укажу товары, которые нужно проверить.',
  },
  ar: {
    title: 'شحن بحري جزئي LCL بنظام DDP من الصين | DDNZ Global',
    h1: 'شحن بحري جزئي LCL من الصين إلى عنوانك بنظام DDP',
    subtitle: 'هل تريد شحن بضاعة تشارك حاوية مع شحنات أخرى؟ اطلب تقديرًا للتسليم إلى عنوانك. تراجع HB البضاعة وعنوان التسليم وترتيبات الاستيراد، بما فيها البضائع التي تحتاج إلى فحص خاص.',
    description: 'اطلب عرض شحن بحري جزئي LCL بنظام DDP من الصين إلى تركيا أو أمريكا الشمالية أو الشرق الأوسط أو أستراليا أو جنوب شرق آسيا. التقييم لكل شحنة.',
    availabilityHeading: 'وجهات نعطيها الأولوية في تقييم الشحن الجزئي بنظام DDP',
    availabilityIntro: 'تستقبل HB طلبات تسعير الشحن البحري الجزئي بنظام DDP إلى الوجهات أدناه. تعتمد إمكانية الشحن بنظام DDP على تفاصيل البضاعة وعنوان التسليم وترتيبات الاستيراد.',
    destinations: ['تركيا', 'أمريكا الشمالية', 'الشرق الأوسط', 'أستراليا', 'جنوب شرق آسيا'],
    otherDestinations: 'للوجهات الأخرى، أرسل اسم البلد والمدينة والرمز البريدي لتقييم شحنتك.',
    screeningHeading: 'اطلب تقييم البضائع الحساسة قبل الحجز',
    screeningIntro: 'حدّد المنتجات التي تحتاج إلى مراجعة منفصلة أو مناولة خاصة. تراجع HB المواصفات والمسار وترتيبات الاستيراد قبل تأكيد قبول البضاعة وتحديد نطاق العرض.',
    checklist: [
      'اذكر اسم المنتج وطرازه واستخدامه وقيمته ورمز النظام المنسق إن كان معروفًا. أرفق المواصفات أو المستندات المتاحة للمنتجات التي تحتاج إلى مراجعة خاصة.',
      'أرسل الأبعاد الخارجية والوزن الإجمالي لكل طرد وإجمالي العدد والحجم، إلى جانب موقع الاستلام في الصين وتاريخ جاهزية البضاعة.',
      'حدّد البلد والمدينة والرمز البريدي والعنوان الكامل. اذكر الجهة التي ستتولى الاستيراد، وأي موعد مطلوب للتسليم، وطريقة التفريغ.',
      'اطلب تفصيل النقل الرئيسي والتخليص والرسوم والضرائب المطبقة والتسليم النهائي والتفريغ والبنود المستثناة.',
    ],
    quoteLabel: 'أرسل تفاصيل الشحنة لتقييم LCL بنظام DDP',
    quoteNotes: 'أرغب في تقييم شحنة بحرية جزئية LCL من الصين بنظام DDP. يرجى تأكيد قبول البضاعة والوجهة والرمز البريدي وترتيبات الاستيراد والتخليص والضرائب المطبقة والتسليم والتفريغ. سأحدد المنتجات التي تحتاج إلى مراجعة منفصلة.',
  },
  pt: {
    title: 'Frete marítimo LCL DDP da China | DDNZ Global',
    h1: 'Frete marítimo LCL DDP da China até seu endereço',
    subtitle: 'Vai enviar mercadorias em um contêiner compartilhado? Solicite uma cotação até o endereço de entrega. A HB avalia os produtos, o destino e a importação, inclusive cargas que exigem análise separada.',
    description: 'Solicite frete LCL DDP da China para Turquia, América do Norte, Oriente Médio, Austrália ou Sudeste Asiático. A carga é avaliada por embarque.',
    availabilityHeading: 'Destinos prioritários para avaliar frete LCL DDP',
    availabilityIntro: 'A HB recebe pedidos de cotação de frete LCL DDP para os destinos abaixo. A viabilidade do DDP depende da mercadoria, do endereço final e das condições de importação.',
    destinations: ['Turquia', 'América do Norte', 'Oriente Médio', 'Austrália', 'Sudeste Asiático'],
    otherDestinations: 'Para outros destinos, envie país, cidade e código postal para a HB avaliar o embarque.',
    screeningHeading: 'Peça avaliação de cargas sensíveis antes de reservar',
    screeningIntro: 'Identifique os produtos que exigem análise separada ou condições especiais de manuseio. A HB verifica as especificações, o trajeto e as condições de importação antes de confirmar a aceitação e o que pode cotar.',
    checklist: [
      'Informe produto, modelo, uso, valor e código SH, se conhecido. Para itens que exigem análise separada, envie as especificações ou documentos disponíveis.',
      'Envie dimensões externas e peso bruto por volume, número de volumes, cubagem, endereço de coleta na China e data de disponibilidade.',
      'Informe país, cidade, código postal e endereço completo. Indique quem cuidará da importação e descreva as condições de agendamento e descarga.',
      'Peça um detalhamento de transporte principal, desembaraço, tributos aplicáveis, entrega final, descarga e exclusões.',
    ],
    quoteLabel: 'Enviar dados da carga para avaliação LCL DDP',
    quoteNotes: 'Solicito avaliação deste embarque marítimo LCL DDP da China. Confirmem a mercadoria, o destino e o código postal, a responsabilidade pela importação, o desembaraço, os tributos aplicáveis, a entrega e a descarga. Vou indicar os itens que exigem análise separada.',
  },
  tr: {
    title: 'Çin’den Kapıya DDP Parsiyel Deniz Taşımacılığı | DDNZ Global',
    h1: 'Çin’den Kapıya DDP Parsiyel Deniz Taşımacılığı (LCL)',
    subtitle: 'Yükünüz başka gönderilerle aynı konteyneri mi paylaşacak? Adrese teslim için teklif isteyin. HB, özel inceleme gereken yükler de dahil olmak üzere ürünleri, teslimat adresini ve ithalat düzenini değerlendirir.',
    description: 'Çin’den Türkiye, Kuzey Amerika, Orta Doğu, Avustralya veya Güneydoğu Asya için DDP parsiyel deniz taşıması isteyin. Her yük ayrı değerlendirilir.',
    availabilityHeading: 'DDP parsiyel yük değerlendirmesinde öncelikli bölgeler',
    availabilityIntro: 'HB, aşağıdaki varış yerleri için DDP parsiyel deniz taşımacılığı teklif taleplerini alır. DDP seçeneği, yük ve teslimat adresi ile ithalat koşulları doğrulandıktan sonra netleşir.',
    destinations: ['Türkiye', 'Kuzey Amerika', 'Orta Doğu', 'Avustralya', 'Güneydoğu Asya'],
    otherDestinations: 'Diğer varış yerleri için ülke, şehir ve posta kodunu gönderin. HB gönderinizi ayrı olarak değerlendirsin.',
    screeningHeading: 'Özel inceleme gereken yükleri rezervasyondan önce bildirin',
    screeningIntro: 'Ayrı değerlendirme veya özel elleçleme gerektiren ürünleri belirtin. HB yükün kabulünü ve teklif kapsamını kesinleştirmeden önce teknik özellikleri, güzergâhı ve ithalat koşullarını inceler.',
    checklist: [
      'Ürün adını, modeli, kullanım amacını, değerini ve biliniyorsa GTİP kodunu yazın. Ayrı değerlendirme gereken ürünler için elinizdeki teknik belgeleri ekleyin.',
      'Her kolinin dış ölçülerini ve brüt ağırlığını, toplam koli adedini ve hacmi, Çin’deki alım adresini ve yükün hazır olacağı tarihi bildirin.',
      'Ülke, şehir, posta kodu ve açık adresi yazın. İthalat işlemlerini kimin üstleneceğini ve adreste randevu ya da boşaltma şartlarını belirtin.',
      'Ana taşıma, gümrük işlemleri, geçerli vergi ve harçlar, son teslimat, boşaltma ve kapsam dışı kalemleri ayrı ayrı isteyin.',
    ],
    quoteLabel: 'LCL DDP değerlendirmesi için yük bilgilerini gönderin',
    quoteNotes: 'Çin’den DDP parsiyel deniz taşıması için değerlendirme rica ediyorum. Yük kabulünü, varış ülkesini ve posta kodunu, ithalat düzenini, gümrük işlemlerini, geçerli vergileri, son teslimatı ve boşaltmayı teyit edin. Ayrı inceleme gereken ürünleri belirteceğim.',
  },
};
