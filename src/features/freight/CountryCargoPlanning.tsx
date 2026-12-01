import type { CountryFreightCopy } from './countryFreightCopy';
import { buildQuoteHref } from '../../lib/quoteLinks';
import { useLanguage } from '../../contexts/LanguageContext';
import { localizedProductPath } from '../../lib/productLocalization.mjs';

const cities: Record<string,string> = {
 'saudi-arabia':'Riyadh / Jeddah',uae:'Dubai / Abu Dhabi',kuwait:'Kuwait City',qatar:'Doha',oman:'Muscat',bahrain:'Manama',
 kazakhstan:'Almaty / Astana',uzbekistan:'Tashkent / Samarkand',kyrgyzstan:'Bishkek / Osh',tajikistan:'Dushanbe',turkmenistan:'Ashgabat',russia:'Moscow / Novosibirsk',
 nigeria:'Lagos / Abuja',ghana:'Accra / Kumasi',mexico:'Mexico City / Guadalajara',brazil:'São Paulo / Santos',argentina:'Buenos Aires',peru:'Lima / Callao',chile:'Santiago / San Antonio',
};
const copy = {
 en: {title:'Equipment, supplier orders and the final delivery address', equipment:(c:string)=>`Shipping food processing machinery from China to ${c}`, equipmentBody:'List each model, quantity, packed dimensions and gross weight. Confirm lifting points, crate protection, included motors and accessories; identify any batteries, liquids or restricted components before a freight review.', rail:'Rail or road freight from China: compare the complete route', sea:'FCL or LCL shipping from China: compare the complete scope', modeBody:'Compare pickup, consolidation, loading, destination handling and final delivery on the same cargo list. Availability and routing require confirmation for the commodity, date and receiving address; a mode name alone is not a delivery commitment.', address:'Port or terminal arrival is different from delivery to your address.', addressBody:'Examples of receiving locations to specify in your request:', addressNote:'Provide the actual address, unloading access and importer details. These examples do not establish a guaranteed route or local delivery coverage.', product:'Compare food processing machinery from China', kitchen:'Compare commercial kitchen equipment', service:'Multi-supplier consolidation and export support', quote:'Request a cargo-specific shipping plan'},
 zh:{title:'设备、多供应商订单与最终收货地址',equipment:(c:string)=>`食品加工机械从中国运输至${c}`,equipmentBody:'逐项提供型号、数量、包装尺寸和毛重。确认吊装位置、木箱防护、电机与随附配件；在货运审核前说明电池、液体或其他受限部件。',rail:'中国始发铁路或公路运输：比较完整路线',sea:'中国始发整柜或拼箱运输：比较完整服务范围',modeBody:'用同一份货物清单比较提货、集货、装载、目的地操作和最终交付。货类、出运时间及收货地址决定可接范围与路线，运输方式名称本身不构成交付承诺。',address:'到港、到站与送至收货地址是不同的服务范围。',addressBody:'询价时可明确的收货城市示例：',addressNote:'请提供实际地址、卸货条件及进口方资料。城市示例不代表已保证的班次或当地派送覆盖。',product:'比较中国食品加工机械',kitchen:'比较商用厨房设备',service:'多供应商集货与出口协同',quote:'按具体货物询运输方案'},
 es:{title:'Equipos, pedidos de proveedores y dirección final',equipment:(c:string)=>`Envío de maquinaria alimentaria desde China a ${c}`,equipmentBody:'Indique modelo, cantidad, dimensiones embaladas y peso bruto. Confirme puntos de elevación, protección, motores y accesorios; declare baterías, líquidos o componentes restringidos antes de revisar el transporte.',rail:'Transporte ferroviario o por carretera desde China: compare la ruta completa',sea:'Envíos FCL o LCL desde China: compare el alcance completo',modeBody:'Compare recogida, consolidación, carga, operaciones en destino y entrega con la misma lista. Disponibilidad y ruta dependen de mercancía, fecha y dirección; nombrar un modo no garantiza la entrega.',address:'Llegar al puerto o terminal no equivale a entregar en su dirección.',addressBody:'Ejemplos de destinos que puede indicar en su solicitud:',addressNote:'Facilite dirección real, acceso para descarga e importador. Los ejemplos no garantizan rutas ni cobertura local.',product:'Compare maquinaria alimentaria de China',kitchen:'Compare equipos de cocina comercial',service:'Consolidación de proveedores y apoyo a la exportación',quote:'Solicite un plan según su carga'},
 fr:{title:'Équipements, commandes fournisseurs et adresse finale',equipment:(c:string)=>`Transport de machines alimentaires depuis la Chine : ${c}`,equipmentBody:'Indiquez modèle, quantité, dimensions emballées et poids brut. Confirmez levage, protection, moteurs et accessoires ; signalez batteries, liquides et composants soumis à restrictions avant étude du fret.',rail:'Rail ou route depuis la Chine : comparer le trajet complet',sea:'Fret FCL ou LCL depuis la Chine : comparer tout le périmètre',modeBody:'Comparez enlèvement, consolidation, chargement, opérations à destination et livraison sur la même liste. Disponibilité et itinéraire dépendent du produit, de la date et de l’adresse ; le mode seul ne garantit pas la livraison.',address:'Une arrivée au port ou terminal ne vaut pas livraison à votre adresse.',addressBody:'Exemples de lieux de réception à préciser :',addressNote:'Indiquez adresse réelle, accès au déchargement et importateur. Ces exemples ne garantissent ni itinéraire ni couverture locale.',product:'Comparer les machines alimentaires de Chine',kitchen:'Comparer les équipements de cuisine professionnelle',service:'Consolidation fournisseurs et coordination export',quote:'Demander un plan adapté au fret'},
 ru:{title:'Оборудование, заказы поставщиков и адрес доставки',equipment:(c:string)=>`Доставка пищевого оборудования из Китая — ${c}`,equipmentBody:'Укажите модель, количество, размеры упаковки и вес брутто. Согласуйте точки подъема, защиту ящиков, двигатели и комплектующие; сообщите о батареях, жидкостях и ограниченных компонентах до проверки груза.',rail:'Железнодорожная или автомобильная доставка из Китая: сравните весь маршрут',sea:'Перевозка FCL или LCL из Китая: сравните полный состав услуги',modeBody:'Сравнивайте забор, консолидацию, погрузку, обработку в пункте назначения и доставку по единому списку груза. Доступность и маршрут подтверждаются по товару, дате и адресу; название транспорта не гарантирует доставку.',address:'Прибытие в порт или на терминал отличается от доставки по адресу.',addressBody:'Примеры городов получения для заявки:',addressNote:'Укажите точный адрес, условия разгрузки и импортера. Примеры не гарантируют маршрут или местную доставку.',product:'Сравнить пищевое оборудование из Китая',kitchen:'Сравнить оборудование для профессиональной кухни',service:'Консолидация заказов и экспортная координация',quote:'Запросить план по вашему грузу'},
 ar:{title:'المعدات وطلبات الموردين وعنوان التسليم النهائي',equipment:(c:string)=>`شحن آلات تجهيز الأغذية من الصين إلى ${c}`,equipmentBody:'حدد الطراز والكمية وأبعاد التغليف والوزن الإجمالي. أكد نقاط الرفع وحماية الصناديق والمحركات والملحقات، واذكر البطاريات والسوائل والمكونات المقيدة قبل مراجعة الشحن.',rail:'الشحن بالسكك أو الطرق من الصين: قارن المسار الكامل',sea:'شحن الحاويات الكاملة أو المشتركة من الصين: قارن النطاق الكامل',modeBody:'قارن الاستلام والتجميع والتحميل والمناولة في الوجهة والتسليم وفق قائمة بضائع واحدة. يتطلب المسار والتوفر تأكيد نوع البضاعة والتاريخ والعنوان؛ اسم الوسيلة وحده ليس التزاماً بالتسليم.',address:'الوصول إلى الميناء أو المحطة يختلف عن التسليم إلى عنوانك.',addressBody:'أمثلة لمواقع الاستلام التي يمكن تحديدها في الطلب:',addressNote:'قدم العنوان الفعلي وشروط التفريغ وبيانات المستورد. لا تضمن الأمثلة مساراً أو تغطية توصيل محلية.',product:'قارن آلات تجهيز الأغذية من الصين',kitchen:'قارن معدات المطابخ التجارية',service:'تجميع طلبات الموردين وتنسيق التصدير',quote:'اطلب خطة شحن حسب بضاعتك'},
};
const equipmentHandoffs: Record<string, Record<string, string>> = {
  zh: {
    russia: '给莫斯科仓库补货时，请按供应商汇总成箱件数和到货截止日。设备和备件同票出运时分开列型号、用途和包装尺寸；若有电池或液体，发运前一并申报并核实能否承运。',
    turkmenistan: '设备整箱送仓前，请标出最重一件的包装尺寸、毛重、重心和吊点。由买家自提时拿这些数据确认能否现场装车；由承运方送仓时，则让库方确认进门高度和能否吊卸。',
  },
  fr: {
    kyrgyzstan: 'Si les machines et les pièces partent vers deux villes, affectez chaque caisse à Bichkek ou à Och. Indiquez par quai le poids de la caisse la plus lourde et le moyen de levage disponible. Déclarez les batteries ou liquides avant enlèvement.',
    tajikistan: 'Pour une machine acheminée par rail puis camion, envoyez le plan de caisse, le poids brut et les points de levage avant le choix de la gare de transfert. Confirmez que la même caisse peut être reprise par le camion et déchargée au quai final. Signalez tout composant soumis à restriction.',
    chile: 'Pour une machine livrée à Santiago, vérifiez si le conteneur doit être vidé à l’entrepôt ou dans un dépôt avant le dernier trajet. Transmettez le gabarit de la caisse, les points de levage et le temps de déchargement prévu pour chiffrer le retour du vide.',
    argentina: 'Pour un échantillon avant réassort, identifiez séparément la caisse d’essai et les accessoires destinés au stock. Indiquez le poids et la valeur de chaque envoi, le destinataire qui signera et l’adresse de remise. Déclarez les composants soumis à restriction avant le devis.',
  },
  ru: {
    chile: 'Если станок доставляют в Сантьяго в контейнере, укажите габариты ящика, точки подъёма и допустимое время разгрузки. Уточните, примет ли склад контейнер целиком или лучше организовать перегрузку до последнего рейса.',
    argentina: 'Если испытательный образец идёт раньше основной партии, укажите отдельно его упаковку, стоимость и получателя. Запчасти к товарной партии внесите в её упаковочный лист и заранее сообщите об ограниченных компонентах.',
  },
  ar: {
    chile: 'لشحن آلة إلى سانتياغو، أرسل أبعاد الصندوق ونقاط الرفع والزمن المتوقع للتفريغ. أكّد مع المستودع هل يمكنه استقبال الحاوية كاملة أم يلزم نقل الصندوق إلى شاحنة أصغر قبل التسليم.',
    argentina: 'إذا خرجت عينة الاختبار قبل دفعة المخزون، سجّل تغليفها وقيمتها ومستلمها بصورة مستقلة. أدرج الملحقات الخاصة بالدفعة التجارية في قائمة تعبئتها، وأبلغ الناقل مسبقاً بأي مكوّنات مقيّدة.',
    kyrgyzstan: 'إذا توزّعت الآلات وقطع الغيار بين بيشكيك وأوش، ضع علامة المدينة على كل صندوق. أخبر كل مستودع بوزن أثقل صندوق وقدرة الرفع المطلوبة، وصرّح عن البطاريات أو السوائل قبل الاستلام من المصنع.',
    tajikistan: 'عند نقل الآلة من القطار إلى شاحنة، قدّم مخطط الصندوق والوزن الإجمالي ونقاط الرفع قبل اختيار محطة التحويل. تحقّق من إمكانية مناولة الصندوق نفسه عند التحويل وعند مستودع الوجهة.',
    turkmenistan: 'إذا كنت ستستلم آلة في عشق آباد بمركبتك، أرسل وزن الصندوق وأبعاده ونقاط الرفع للتحقق من ملاءمة المركبة. إذا كان العرض حتى المستودع، أكّد ارتفاع المدخل ومساحة المناورة والمعدة المتاحة للتفريغ.',
  },
  es: {
    kyrgyzstan: 'Si las máquinas y los repuestos van a ciudades distintas, marque cada caja para Biskek u Osh. Indique el peso de la pieza más pesada y los medios de izaje en cada punto de recepción. Declare baterías o líquidos antes del retiro.',
    tajikistan: 'Si la máquina pasa del tren a un camión, comparta el plano de embalaje, el peso bruto y los puntos de izaje antes de elegir la estación de transferencia. Confirme que se pueda recoger la misma caja y descargarla en la bodega final. Avise de componentes sujetos a restricciones.',
  },
};

export default function CountryCargoPlanning({country, countryName, copyOverride}:{country:string;countryName:string;copyOverride?:Pick<CountryFreightCopy, 'equipment' | 'equipmentBody'>}) {
 const {language}=useLanguage(); const lang=language in copy ? language as keyof typeof copy : 'en'; const c=copy[lang];
 const rail=['kazakhstan','uzbekistan','kyrgyzstan','tajikistan','turkmenistan','russia'].includes(country);
 const prefix=language==='en'?'':`/${language==='zh'?'zh-cn':language}`;
 return <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="country-cargo-planning" data-country-cargo-planning>
  <h2 id="country-cargo-planning" className="text-2xl font-bold text-slate-900">{copyOverride?.equipment ?? c.title}</h2>
  <div className="mt-5 max-w-4xl">
   <p className="leading-7">{copyOverride?.equipmentBody ?? equipmentHandoffs[lang]?.[country] ?? c.equipmentBody}</p>
   <nav className="mt-4 flex flex-wrap gap-x-6 gap-y-2" aria-label={c.title}>
    <a className="inline-flex min-h-11 items-center underline" href="/sourcing/food-processing-machinery-from-china/" hrefLang="en">{c.product}</a>
    <a className="inline-flex min-h-11 items-center underline" href={localizedProductPath('/sourcing/commercial-kitchen-equipment-from-china',language)}>{c.kitchen}</a>
    <a className="inline-flex min-h-11 items-center underline" href={`${prefix}/sourcing-services/consolidation-export/`}>{c.service}</a>
    <a className="inline-flex min-h-11 items-center underline" href={buildQuoteHref({intent:'Freight Export',language,source:'country_cargo_planning',destination:countryName})}>{c.quote}</a>
   </nav>
  </div>
 </section>;
}
