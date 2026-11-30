type PlanningNote = readonly [heading: string, instruction: string];

const pilotNotes: Record<string, Record<string, PlanningNote>> = {
  en: {
    kyrgyzstan: ['Confirm the importer and receiving plan', 'Have the Kyrgyz importer or broker check which EAEU customs and product documents apply. For a split load, give them carton marks and a packing breakdown by receiving city before pickup.'],
    tajikistan: ['Confirm clearance and warehouse access', 'Ask the Tajik importer or broker which documents apply under Tajikistan’s import rules. Give the carrier the receiving hours and unloading equipment at the final address before booking either option.'],
  },
  zh: {
    russia: ['发俄罗斯前，把进口方和货物可接条件核实到这一票', '把买方、收货方、最终用途和货物清单一起交给出口方及承运商，发运前核实出口管制、制裁和承运限制。让进口方确认申报与放货职责，再按莫斯科仓库最迟收货日倒推订舱。'],
    turkmenistan: ['设备抵达土库曼斯坦前，落实谁接车和谁卸货', '让当地进口方确认本票设备的单证、放货联系人和提货授权。若收货点在土库曼纳巴德，把准确地址写进报价，并确认车辆是否需从阿什哈巴德另行调度。'],
    kyrgyzstan: ['吉尔吉斯斯坦交接前确认', '若比什凯克和奥什分别收货，按仓库拆分箱单和唛头，逐仓确认联系人、卸货条件及二次分拨是否单独计费。'],
    tajikistan: ['塔吉克斯坦到仓前确认', '如果报价含铁转公，列明铁路段截至哪个站、谁安排接车，以及杜尚别或苦盏仓库的卸货和等待费用由谁承担。'],
  },
  fr: {
    kyrgyzstan: ['Préparer la réception au Kirghizistan', 'Faites confirmer les justificatifs applicables par l’importateur ou son courtier. En cas de répartition, transmettez des listes de colis distinctes, avec les marques et le contact qui signe dans chaque ville.'],
    tajikistan: ['Préparer la remise à l’entrepôt tadjik', 'Demandez au courtier de vérifier les pièces applicables à votre importation. Indiquez au transporteur les heures du quai, les restrictions d’accès et l’équipement disponible pour la dernière livraison.'],
    chile: ['Organiser le retrait et la restitution au Chili', 'Demandez à l’agent le terminal indiqué au connaissement, la disponibilité du conteneur et le lieu de retour du vide. Donnez au camionneur l’adresse et la plage de réception à Santiago.'],
    argentina: ['Préparer deux dossiers pour Buenos Aires', 'Si l’échantillon part avant le réassort, distinguez les listes de colis et les destinataires. Pour le stock, confirmez l’importateur, le retrait au terminal ou au dépôt et le créneau de réception.'],
  },
  ru: {
    chile: ['Подготовьте вывоз и возврат контейнера в Чили', 'Попросите агента сверить терминал в коносаменте, статус выдачи и площадку возврата порожнего контейнера. Передайте водителю адрес и часы приёмки в Сантьяго.'],
    argentina: ['Подготовьте два комплекта данных для Буэнос-Айреса', 'Разведите образец и товарную партию по упаковочным листам и получателям. Для складской партии уточните импортёра, место выдачи и окно разгрузки.'],
  },
  ar: {
    chile: ['رتّب استلام الحاوية وإعادتها في تشيلي', 'اطلب من الوكيل مطابقة المحطة في بوليصة الشحن مع إشعار الإفراج وتأكيد موقع إعادة الحاوية الفارغة. أرسل للسائق عنوان مستودع سانتياغو وساعات الاستلام.'],
    argentina: ['جهّز ملفين للشحن إلى بوينس آيرس', 'إذا سبقت العينة شحنة المخزون، افصل قوائم الطرود والمستلمين. أكّد مستورد الدفعة التجارية ومكان استلامها وموعد دخول الشاحنة إلى المستودع.'],
    kyrgyzstan: ['جهّز الاستلام في قيرغيزستان', 'اطلب من المستورد أو وسيطه تأكيد الوثائق اللازمة. عند توزيع الشحنة على مدينتين، سلّم قائمة منفصلة لكل مستودع تشمل علامات الطرود واسم مسؤول الاستلام.'],
    tajikistan: ['رتّب التسليم في المستودع الطاجيكي', 'راجع مع الوسيط وثائق هذه الشحنة. إذا نُقلت الحمولة إلى شاحنة، اتفق مع الطرف الذي يستلمها على موعد التحويل ونافذة الدخول ومعدات التفريغ في العنوان النهائي.'],
    turkmenistan: ['اتفق على إجراءات الاستلام في عشق آباد', 'اطلب من المستورد تأكيد نقطة الإفراج وتفويض السائق والمرجع الذي سيستخدمه للاستلام. أرسل للناقل تفاصيل رصيف المستودع وبيانات الموقّع إذا شمل العرض التوصيل.'],
  },
  es: {
    kyrgyzstan: ['Prepare la recepción en Kirguistán', 'Pida al importador o a su agente que confirme la documentación aplicable. Para dos entregas, identifique las marcas y los destinatarios por ciudad antes de recoger la carga.'],
    tajikistan: ['Prepare la entrega en la bodega tayika', 'Confirme con el agente los documentos que corresponden a ese embarque. Si el último tramo es en camión, indique acceso, horario y medios de descarga en el domicilio pactado.'],
    argentina: ['Antes de recoger la carga para Argentina', 'Si la muestra viaja antes que la reposición, entrega al almacén listas de bultos separadas y confirma con tu despachante qué documentación necesita cada envío.'],
    chile: ['Antes de recoger la carga para Chile', 'Si compras a varias fábricas, identifica los bultos por proveedor y pide dimensiones y peso finales antes de comparar el retiro desde San Antonio y Valparaíso.'],
  },
};

type Region = 'central-asia' | 'latin-america';
const regionalLinks: Record<Region, Record<string, { href: string; label: string }[]>> = {
  'central-asia': {
    ar: [{ href: '/ar/shipping-from-china-to-central-asia/', label: 'اطّلع على دليل الشحن إلى آسيا الوسطى' }],
    en: [{ href: '/shipping-from-china-to-central-asia/#central-asia-shipping-checklist', label: 'See the Central Asia shipment checklist and FAQs' }],
    zh: [{ href: '/zh-cn/shipping-from-china-to-central-asia/#central-asia-shipping-checklist', label: '查看中亚口岸、单证与运输常见问题' }],
    fr: [{ href: '/fr/shipping-from-china-to-central-asia/', label: 'Consulter le guide du fret en Asie centrale' }],
    es: [{ href: '/es/shipping-from-china-to-central-asia/', label: 'Consultar la guía de transporte a Asia Central' }],
  },
  'latin-america': {
    ru: [{ href: '/ru/shipping-from-china-to-latin-america/', label: 'Сравнить варианты перевозки по Латинской Америке' }],
    ar: [{ href: '/ar/shipping-from-china-to-latin-america/', label: 'قارن خيارات الشحن إلى أمريكا اللاتينية' }],
    fr: [{ href: '/fr/shipping-from-china-to-latin-america/', label: 'Comparer les options de fret en Amérique latine' }],
    es: [
      { href: '/es/shipping-from-china-to-latin-america/#latin-america-shipping-checklist', label: 'Comparar modalidades y preparar el despacho en Latinoamérica' },
      { href: '/es/sourcing-services/consolidation-export/', label: 'Ver cómo consolidamos pedidos de varios proveedores en China' },
    ],
  },
};

export function countryPlanningNote(country: string, locale: string) {
  return pilotNotes[locale]?.[country];
}

export default function CountryPlanningLinks({ note, locale, region }: { note: PlanningNote; locale: string; region: Region }) {
  const links = regionalLinks[region][locale] ?? [];
  return (
    <section className="border-y border-slate-200 bg-[#f3f5f7] text-[#10243f]" aria-labelledby="country-planning-heading">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 id="country-planning-heading" className="text-2xl font-black">{note[0]}</h2>
        <p className="mt-3 max-w-3xl leading-7">{note[1]}</p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {links.map(({ href, label }) => (
            <li key={href}><a className="inline-flex min-h-11 items-center font-bold underline underline-offset-4" href={href}>{label}</a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
