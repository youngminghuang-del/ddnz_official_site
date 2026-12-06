import type { SourcingServiceLocale } from './copy';
import { thaiConsolidationShipping } from './thaiCopy';

export type ShippingCopy = {
  heading: string;
  intro: string;
  warehouse: { title: string; steps: readonly [string, string, string] };
  sea: { title: string; fit: string; pricing: string; quote: string; guide: string };
  air: {
    title: string;
    fit: string;
    checks: readonly [string, string];
    examples: readonly [string, string][];
    quote: string;
  };
};

export const consolidationShippingCopy = {
  th: thaiConsolidationShipping,
  zh: {
    heading: '从仓库收货到\n海运拼箱与空运补货',
    intro: '多家供应商的货先在中国仓库按订单核对。备货日期不一致或只缺少数畅销款时，可以请 DDNZ 和 Heaven Born 按同一份货物清单比较整批拼箱与紧急部分先空运的方案。',
    warehouse: {
      title: '收货后拆箱复核，按需要重新打包',
      steps: [
        '入仓后按供应商、订单和箱号核对件数，记录破箱、受潮或包装松动。需要拆箱时，先确认开箱和重包范围，并保留前后照片。',
        '按货物加内衬、填充或护角，必要时换箱、分箱或固定上托，减少碰撞、挤压和箱内移位。重包后重新量外箱、称毛重。',
        '按目的地要求核对商品标签、原产地标识与箱唛，保留必要的原标识，同步更新装箱单。把货物、标签与申报资料对齐，有助于提前发现进口资料缺项。',
      ],
    },
    sea: {
      title: '海运拼箱（LCL）',
      fit: '几箱、几托或多家供应商的常规货，交期允许且适合共柜，可以按最终包装后的体积和毛重询价。确认可否堆叠、拼箱仓截仓时间、晚到货怎么安排，以及目的地拆箱后由谁提货。',
      pricing: '比较同一交付范围的报价。核对计费吨与最低收费、中国提货和入仓、海运、目的地拆箱、清关与派送。询 DDP 到门时，另写明邮编、适用税费、进口安排和卸货是否包含。',
      quote: '询海运拼箱报价',
      guide: '查看拼箱费用、包装与交付',
    },
    air: {
      title: '小批量空运补货与敏感货评估',
      fit: '新品试销、门店断码或维修件缺货时，可按销量和到货日安排小量多批空运，常规库存再走海运。比较每批实重、体积重、最低收费和到门费用，确定哪些 SKU 值得先发。',
      checks: [
        '提交实物和包装照片、型号、材质、用途、数量、货值和目的地。外形、外观材质或功能接近品牌款时，先核对目的地的商标、外观设计及相关权利。提供进货凭证，并按需要补充适用授权。',
        '标明电池、粉末、液体、油品或加压部件等属性。按具体型号、航线和承运人确认分类、包装及所需文件。每批按实物如实申报，确认接货条件后再订舱。',
      ],
      examples: [
        ['服装鞋帽', '按畅销款、颜色和尺码补货，提供材质、标签和品牌信息。'],
        ['箱包', '按颜色或款式试销补货，核对品牌、外观和材质，提供最终外箱尺寸。'],
        ['硒鼓和碳粉盒', '按兼容机型补货，注明是否含碳粉、全新或再制造，并提供规格和适用的安全资料。'],
        ['汽车配件', '按零件号和适配车型补维修急件，注明是否带电池、残油或加压部件。'],
      ],
      quote: '提交空运货物评估',
    },
  },
  en: {
    heading: 'From warehouse receiving to LCL and air replenishment',
    intro: 'We reconcile orders from different suppliers at the China warehouse. If ready dates differ or only a few fast-selling SKUs are short, ask DDNZ and Heaven Born to compare one LCL shipment with sending the urgent portion by air first.',
    warehouse: {
      title: 'Open, check and repack on receipt as agreed',
      steps: [
        'Match packages to supplier, order and carton marks. Record damage, moisture or loose packing. Agree what can be opened or repacked and keep before-and-after photos.',
        'Add inserts, padding or corner protection. Change cartons, split boxes or secure pallets where needed to limit impact, crushing and movement. Recheck outer dimensions and gross weight.',
        'Check product labels, origin markings and carton marks against destination requirements. Retain required markings and update the packing list to match the goods and declaration data.',
      ],
    },
    sea: {
      title: 'Ocean freight by shared container (LCL)',
      fit: 'Use final packed volume and gross weight to evaluate a few cartons, pallets or compatible supplier lots with a flexible deadline. Confirm stackability, the receiving cut-off, late-lot handling and who collects after deconsolidation.',
      pricing: 'Compare quotes to the same delivery point. Check weight or measure billing, minimums, pickup and receiving in China, ocean freight, destination handling, clearance and delivery. For DDP, give the postcode and confirm import arrangements, duties and unloading.',
      quote: 'Request an LCL quote',
      guide: 'See LCL costs, packing and delivery',
    },
    air: {
      title: 'Small air shipments and cargo that needs pre-checking',
      fit: 'Plan small, repeated air shipments for launch stock, missing sizes or urgent spares, and send routine inventory by sea where suitable. Compare actual and volumetric weight, minimum charges and delivered cost for each batch.',
      checks: [
        'Send product and packaging photos, model, material, use, quantity, value and destination. For goods with a shape, finish, material or function similar to a branded item, check trademarks, designs and other relevant rights in the destination market. Provide purchase records and any required authorizations.',
        'Flag batteries, powders, liquids, oils and pressurized parts. Confirm classification, packing and paperwork for the model, route and carrier. Declare each batch accurately and verify acceptance before booking.',
      ],
      examples: [
        ['Apparel, footwear and hats', 'Replenish by style, colour and size. Provide material, label and brand details.'],
        ['Bags and luggage', 'Test or replenish selected styles. Verify design, branding and material, and give packed dimensions.'],
        ['Toner and drum cartridges', 'List compatible printer models, toner content and whether items are new or remanufactured. Include relevant safety data.'],
        ['Auto parts', 'List part numbers and vehicle fitment. Flag batteries, residual oil and pressurized components.'],
      ],
      quote: 'Submit cargo for an air freight review',
    },
  },
  es: {
    heading: 'De la recepción en almacén al marítimo LCL y la reposición aérea',
    intro: 'Cotejamos pedidos de varios proveedores en el almacén en China. Si las fechas de entrega difieren o faltan pocas referencias de alta rotación, DDNZ y Heaven Born pueden comparar un envío LCL con el envío aéreo inicial de la parte urgente.',
    warehouse: {
      title: 'Apertura, revisión y reembalaje al recibir la mercancía',
      steps: [
        'Verificamos bultos por proveedor, pedido y marcas. Registramos daños, humedad o embalajes flojos. Acordamos qué abrir o reembalar y guardamos fotos antes y después.',
        'Podemos añadir relleno y cantoneras, cambiar cajas, dividir bultos o fijarlos a un palé para reducir golpes, aplastamiento y movimientos. Volvemos a medir y pesar cada bulto.',
        'Revisamos etiquetas, indicaciones de origen y marcas de los bultos según el destino. Conservamos las marcas obligatorias y actualizamos la lista de empaque para que coincida con la mercancía y la declaración.',
      ],
    },
    sea: {
      title: 'Flete marítimo en contenedor compartido (LCL)',
      fit: 'Para unas cajas, unos palés o lotes compatibles de varios proveedores con plazo flexible, cotice con volumen y peso bruto definitivos. Confirme el apilado, el cierre de recepción, los lotes tardíos y quién retira la carga tras la desconsolidación.',
      pricing: 'Compare cotizaciones hasta el mismo punto. Revise el cobro por peso o volumen, los mínimos, la recogida y recepción en China, el flete, la desconsolidación, el despacho y la entrega. Para DDP, indique código postal y confirme importación, impuestos y descarga.',
      quote: 'Solicitar cotización marítima LCL',
      guide: 'Ver costos, embalaje y entrega LCL',
    },
    air: {
      title: 'Reposición aérea de lotes pequeños y carga que requiere revisión',
      fit: 'Considere lotes aéreos pequeños y sucesivos para lanzamientos, tallas agotadas o repuestos urgentes. El inventario habitual puede ir por mar. Compare peso real y volumétrico, mínimos y costo entregado por lote.',
      checks: [
        'Facilite fotos del producto y embalaje, modelo, material, uso, cantidad, valor y destino. Si el diseño, acabado, materiales o función se asemejan a un artículo de marca, compruebe los derechos aplicables en destino. Aporte justificantes de compra y las autorizaciones que se requieran.',
        'Indique baterías, polvos, líquidos, aceites y partes a presión. Confirme clasificación, embalaje y documentos según modelo, ruta y transportista. Declare cada lote con precisión y confirme su aceptación antes de reservar.',
      ],
      examples: [
        ['Ropa, calzado y gorras', 'Reponga por modelo, color y talla. Facilite materiales, etiqueta y marca.'],
        ['Bolsos y equipaje', 'Pruebe o reponga modelos concretos. Verifique diseño y materiales e indique dimensiones embaladas.'],
        ['Tóner y cartuchos de tambor', 'Identifique impresoras compatibles, contenido de tóner y si es nuevo o remanufacturado. Adjunte los datos de seguridad aplicables.'],
        ['Repuestos de automóvil', 'Indique referencia y compatibilidad. Declare baterías, residuos de aceite o piezas presurizadas.'],
      ],
      quote: 'Solicitar evaluación para flete aéreo',
    },
  },
  fr: {
    heading: 'De la réception en entrepôt au groupage maritime et au réassort aérien',
    intro: 'Nous rapprochons les commandes des différents fournisseurs dans notre entrepôt en Chine. Si les dates diffèrent ou que seules quelques références se vendent vite, DDNZ et Heaven Born peuvent comparer un envoi LCL avec le départ aérien du lot urgent.',
    warehouse: {
      title: 'Ouverture, contrôle et reconditionnement dès la réception',
      steps: [
        'Pointez les colis par fournisseur, commande et marquage. Relevez dégâts, humidité et emballages desserrés. Convenez des ouvertures et du reconditionnement, avec photos avant et après.',
        'Ajoutez calage, protection d’angle ou emballage intérieur. Remplacez les cartons ou fixez les colis sur palette au besoin pour limiter chocs et écrasement. Mesurez et pesez à nouveau.',
        'Vérifiez les étiquettes, indications d’origine et marques des cartons selon la destination. Conservez les mentions requises et alignez la liste de colisage sur les marchandises et la déclaration.',
      ],
    },
    sea: {
      title: 'Groupage maritime en conteneur partagé (LCL)',
      fit: 'Pour quelques cartons, palettes ou lots compatibles avec un délai souple, utilisez le volume emballé et le poids brut définitifs. Vérifiez la gerbabilité, la clôture de réception, le traitement des retards et le retrait après dégroupage.',
      pricing: 'Comparez jusqu’au même point de livraison. Vérifiez l’unité poids-volume, les minimums, l’enlèvement et la réception en Chine, le fret, le dégroupage, le dédouanement et la livraison. En DDP, précisez le code postal et confirmez les modalités d’importation, les droits et le déchargement.',
      quote: 'Demander un devis maritime LCL',
      guide: 'Voir les coûts, l’emballage et la livraison LCL',
    },
    air: {
      title: 'Réassort aérien en petits lots et marchandises à vérifier',
      fit: 'Envisagez des petits lots aériens successifs pour un lancement, des tailles épuisées ou des pièces urgentes. Le stock courant peut partir par mer. Comparez poids réel et volumétrique, minimums et coût livré par lot.',
      checks: [
        'Fournissez photos du produit et de l’emballage, modèle, matière, usage, quantité, valeur et destination. En cas de ressemblance avec un article de marque par la forme, la finition, la matière ou la fonction, vérifiez les droits applicables dans le pays de destination. Joignez les justificatifs d’achat et les autorisations requises.',
        'Signalez batteries, poudres, liquides, huiles et pièces sous pression. Confirmez le classement, l’emballage et les documents selon le modèle, le trajet et le transporteur. Déclarez chaque lot avec précision avant toute réservation.',
      ],
      examples: [
        ['Vêtements, chaussures et casquettes', 'Réassort par modèle, couleur et taille. Indiquez la matière, l’étiquetage et la marque.'],
        ['Sacs et bagages', 'Testez ou réassortissez des modèles ciblés. Vérifiez le design et la matière. Indiquez les dimensions emballées.'],
        ['Toners et tambours', 'Précisez les imprimantes compatibles, le contenu en toner, le statut neuf ou remanufacturé et les données de sécurité applicables.'],
        ['Pièces automobiles', 'Indiquez référence et compatibilité. Signalez batteries, résidus d’huile et pièces sous pression.'],
      ],
      quote: 'Soumettre mon lot à une évaluation aérienne',
    },
  },
  pt: {
    heading: 'Do recebimento no armazém ao LCL marítimo e à reposição aérea',
    intro: 'Conferimos pedidos de diferentes fornecedores no armazém na China. Se as datas de prontidão variam ou faltam só alguns itens de alta saída, DDNZ e Heaven Born podem comparar um embarque LCL com o envio aéreo antecipado da parte urgente.',
    warehouse: {
      title: 'Abertura, conferência e reembalagem no recebimento',
      steps: [
        'Confira volumes por fornecedor, pedido e marcação. Registre danos, umidade e embalagens frouxas. Combine a abertura ou reembalagem e mantenha fotos de antes e depois.',
        'Acrescente proteção interna e cantoneiras, troque caixas ou fixe em paletes conforme necessário para reduzir choques, esmagamento e movimento. Meça e pese novamente.',
        'Confira etiquetas, marcações de origem e identificação das caixas conforme o destino. Preserve as marcações exigidas e atualize a lista de volumes de acordo com a carga e a declaração.',
      ],
    },
    sea: {
      title: 'Frete marítimo em contêiner compartilhado (LCL)',
      fit: 'Para poucas caixas, paletes ou lotes compatíveis com prazo flexível, use o volume final embalado e o peso bruto. Confirme empilhamento, limite de recebimento, lotes atrasados e quem retira após a desconsolidação.',
      pricing: 'Compare até o mesmo ponto de entrega. Confira cobrança por peso ou volume, mínimos, coleta e recebimento na China, frete, desconsolidação, desembaraço e entrega. Para DDP, informe o CEP e confirme importação, tributos e descarga.',
      quote: 'Pedir cotação de LCL marítimo',
      guide: 'Ver custos, embalagem e entrega LCL',
    },
    air: {
      title: 'Reposição aérea em pequenos lotes e carga sujeita a análise',
      fit: 'Planeje pequenos lotes aéreos sucessivos para lançamentos, tamanhos em falta ou peças urgentes. O estoque normal pode seguir por mar. Compare peso real e cubado, mínimos e custo entregue por lote.',
      checks: [
        'Envie fotos do produto e da embalagem, modelo, material, uso, quantidade, valor e destino. Se formato, acabamento, materiais ou função forem semelhantes a um produto de marca, verifique os direitos no destino e apresente os comprovantes de compra e as autorizações exigidas.',
        'Sinalize baterias, pós, líquidos, óleos e componentes pressurizados. Confirme classificação, embalagem e documentos por modelo, rota e transportadora. Declare cada lote com precisão e confirme a aceitação antes da reserva.',
      ],
      examples: [
        ['Roupas, calçados e bonés', 'Reponha por modelo, cor e tamanho. Identifique material, etiqueta e marca.'],
        ['Bolsas e malas', 'Teste ou reponha modelos específicos. Confira design e material e informe as medidas embaladas.'],
        ['Toner e cartuchos de cilindro', 'Informe impressoras compatíveis, presença de pó, condição nova ou remanufaturada e dados de segurança aplicáveis.'],
        ['Autopeças', 'Indique código e aplicação no veículo. Sinalize baterias, resíduos de óleo e peças pressurizadas.'],
      ],
      quote: 'Enviar carga para análise de frete aéreo',
    },
  },
  ru: {
    heading: 'От приёмки на складе до морской сборной отправки и авиапополнения',
    intro: 'На складе в Китае сверяем заказы разных поставщиков. Если сроки готовности различаются или не хватает нескольких ходовых позиций, DDNZ и Heaven Born могут сравнить единую отправку LCL и отправку срочной части самолётом.',
    warehouse: {
      title: 'Вскрытие, проверка и переупаковка при приёмке',
      steps: [
        'Сверяем места по поставщикам, заказам и маркировке. Фиксируем повреждения, влагу и слабую упаковку. Согласуем объём вскрытия и переупаковки, сохраняем фото до и после.',
        'Добавляем прокладки, амортизирующий материал и защиту углов. При необходимости меняем коробки или закрепляем груз на палете. Повторно снимаем размеры и вес брутто.',
        'Проверяем этикетки, указание страны происхождения и маркировку мест по требованиям назначения. Сохраняем обязательные обозначения и сверяем обновлённый упаковочный лист с грузом и декларацией.',
      ],
    },
    sea: {
      title: 'Морская перевозка сборного груза (LCL)',
      fit: 'Для нескольких коробок, палет или совместимых партий с гибким сроком укажите итоговый объём и вес брутто. Уточните возможность штабелирования, срок приёмки, порядок работы с опоздавшим грузом и выдачу после расконсолидации.',
      pricing: 'Сравнивайте ставки до одной точки. Уточните расчёт по массе или объёму, минимум, забор и приёмку в Китае, фрахт, расконсолидацию, таможню и доставку. Для DDP укажите индекс и проверьте условия импорта, пошлины и выгрузку.',
      quote: 'Запросить расчёт морской отправки LCL',
      guide: 'Стоимость, упаковка и доставка LCL',
    },
    air: {
      title: 'Авиапополнение малыми партиями и предварительная проверка груза',
      fit: 'Малые партии подходят для пробных продаж, пополнения размеров и срочных запчастей. Основной запас можно отправить морем. Сравните фактический и объёмный вес, минимальные сборы и стоимость доставки каждой партии.',
      checks: [
        'Укажите фото товара и упаковки, модель, материал, назначение, количество, стоимость и пункт назначения. При сходстве с брендовой продукцией по форме, отделке, материалу или функции проверьте применимые права в стране назначения. Приложите документы о покупке и необходимые разрешения.',
        'Отметьте аккумуляторы, порошки, жидкости, масла и детали под давлением. Согласуйте классификацию, упаковку и документы для модели, маршрута и перевозчика. Точно декларируйте содержимое каждой партии.',
      ],
      examples: [
        ['Одежда, обувь и головные уборы', 'Пополняйте по модели, цвету и размеру. Укажите материал, этикетку и бренд.'],
        ['Сумки и багаж', 'Тестируйте или пополняйте отдельные модели. Сверьте дизайн и материал, укажите габариты упаковки.'],
        ['Тонер-картриджи и фотобарабаны', 'Перечислите совместимые принтеры, наличие тонера, новый или восстановленный товар и необходимые данные по безопасности.'],
        ['Автозапчасти', 'Сообщите номер детали и совместимость. Отметьте аккумуляторы, остатки масла и детали под давлением.'],
      ],
      quote: 'Отправить данные для оценки авиаперевозки',
    },
  },
  ar: {
    heading: 'من الاستلام في المستودع إلى الشحن البحري المجمع والتوريد الجوي',
    intro: 'نطابق طلبات الموردين في المستودع في الصين. إذا اختلفت مواعيد الجاهزية أو نقصت أصناف سريعة البيع، يمكن لفريقي DDNZ وHeaven Born مقارنة شحنة بحرية مجمعة بإرسال الجزء العاجل جوًا أولًا.',
    warehouse: {
      title: 'فتح الطرود وفحصها وإعادة تعبئتها عند الاستلام',
      steps: [
        'نطابق الطرود مع المورد والطلب وعلامات الصناديق، ونسجل الضرر والرطوبة وضعف التغليف. نتفق على نطاق الفتح وإعادة التعبئة ونحتفظ بصور قبل العمل وبعده.',
        'نضيف الحشوات وواقيات الزوايا أو نستبدل الصناديق ونثبّت الطرود على منصات حسب الحاجة للحد من الصدمات والسحق والحركة. ثم نعيد القياس والوزن.',
        'نراجع ملصقات المنتجات وعلامات المنشأ والصناديق حسب الوجهة. نحافظ على العلامات المطلوبة ونحدّث قائمة التعبئة لتطابق البضاعة وبيانات التصريح.',
      ],
    },
    sea: {
      title: 'الشحن البحري بحاوية مشتركة (LCL)',
      fit: 'لشحن بضعة صناديق أو منصات أو دفعات متوافقة بمهلة مرنة، استخدم الحجم النهائي والوزن الإجمالي بعد التعبئة. تحقق من إمكانية التكديس وموعد إغلاق الاستلام والتعامل مع التأخير والاستلام بعد فك التجميع.',
      pricing: 'قارن الأسعار إلى نقطة التسليم نفسها. تحقق من أساس الوزن أو الحجم والحد الأدنى والاستلام في الصين والشحن البحري وفك التجميع والتخليص والتوصيل. لخيار DDP قدّم الرمز البريدي وراجع الاستيراد والرسوم والتفريغ.',
      quote: 'اطلب تسعير الشحن البحري المجمع',
      guide: 'راجع تكاليف الشحن المجمع والتعبئة والتسليم',
    },
    air: {
      title: 'دفعات جوية صغيرة وبضائع تحتاج إلى مراجعة قبل الحجز',
      fit: 'استخدم دفعات جوية متتابعة لاختبار المنتجات أو لتعويض نفاد المقاسات أو لتوريد قطع غيار عاجلة، وأرسل المخزون المعتاد بحرًا عند الملاءمة. قارن الوزن الفعلي والحجمي والحد الأدنى وتكلفة التسليم لكل دفعة.',
      checks: [
        'أرسل صور المنتج والعبوة والموديل والمادة والاستخدام والكمية والقيمة والوجهة. عند التشابه مع منتج يحمل علامة تجارية في الشكل أو التشطيب أو المادة أو الوظيفة، تحقّق من الحقوق في بلد الوجهة وقدّم إثباتات الشراء والتراخيص المطلوبة.',
        'أفصح عن البطاريات والمساحيق والسوائل والزيوت والأجزاء المضغوطة. تحقّق من التصنيف والتعبئة والمستندات للموديل والمسار والناقل. صرّح بدقة عن كل دفعة وأكّد قبولها قبل الحجز.',
      ],
      examples: [
        ['ملابس وأحذية وقبعات', 'استكمل الأصناف حسب التصميم واللون والمقاس. وضّح المواد والملصقات والعلامة التجارية.'],
        ['حقائب وأمتعة', 'اختبر أو استكمل أصنافًا مختارة. راجع التصميم والمواد وحدد الأبعاد بعد التعبئة.'],
        ['خراطيش الحبر الجاف والأسطوانات', 'اذكر الطابعات المتوافقة ومحتوى مسحوق الحبر وما إذا كان المنتج جديدًا أو معاد تصنيعه، وأرفق بيانات السلامة اللازمة.'],
        ['قطع غيار السيارات', 'اذكر رقم القطعة والطرازات المتوافقة، وأفصح عن البطاريات وبقايا الزيت والأجزاء المضغوطة.'],
      ],
      quote: 'أرسل تفاصيل البضاعة لمراجعة الشحن الجوي',
    },
  },
  tr: {
    heading: 'Depo kabulünden parsiyel denizyolu ve havayolu stok takviyesine',
    intro: 'Çin’deki depoda farklı tedarikçilerin siparişlerini eşleştiriyoruz. Hazır olma tarihleri farklıysa veya yalnızca hızlı satılan birkaç ürün eksikse DDNZ ve Heaven Born, tek LCL sevkiyatı ile acil kısmın önce havayoluyla gönderilmesini karşılaştırabilir.',
    warehouse: {
      title: 'Depoda açma, kontrol ve yeniden ambalajlama',
      steps: [
        'Kolileri tedarikçi, sipariş ve koli işaretlerine göre eşleştiririz. Hasarı, nemi ve gevşek ambalajı kaydederiz. Açma ve yeniden ambalajlama kapsamını teyit eder, öncesini ve sonrasını fotoğraflarız.',
        'Darbe, ezilme ve hareketi azaltmak için dolgu veya köşe koruyucu ekler, gerektiğinde koli değiştirir ya da yükü palete sabitleriz. Dış ölçü ve brüt ağırlığı tekrar alırız.',
        'Varış ülkesine göre ürün etiketlerini, menşe ve koli işaretlerini kontrol ederiz. Gerekli işaretleri korur, çeki listesini ürün ve beyan verileriyle eşleştiririz.',
      ],
    },
    sea: {
      title: 'Parsiyel denizyolu taşımacılığı (LCL)',
      fit: 'Esnek teslim süreli birkaç koli, palet veya uyumlu tedarikçi partisi için nihai ambalaj hacmi ve brüt ağırlıkla teklif isteyin. İstifleme, depo kapanış saati, geciken yükler ve ayrıştırma sonrası teslim alma koşullarını teyit edin.',
      pricing: 'Aynı teslim noktasına kadar teklifleri karşılaştırın. Ağırlık veya hacim hesabını, asgari ücreti, Çin içi alım ve depoyu, navlunu, ayrıştırmayı, gümrüklemeyi ve teslimatı kontrol edin. DDP için posta kodunu verin, ithalatı, vergileri ve boşaltmayı netleştirin.',
      quote: 'Parsiyel denizyolu teklifi alın',
      guide: 'LCL ücretleri, ambalaj ve teslimat',
    },
    air: {
      title: 'Küçük partilerle hava kargo ve ön inceleme gerektiren yükler',
      fit: 'Ürün denemesi, tükenen bedenler veya acil yedek parçalar için küçük partilerle takviye yapın. Rutin stok uygun olduğunda denizyoluyla gelebilir. Parti başına gerçek ve hacimsel ağırlığı, asgari ücreti ve teslim maliyetini karşılaştırın.',
      checks: [
        'Ürünün ve ambalajın fotoğraflarını, modeli, malzemeyi, kullanım amacını, miktarı, değeri ve varış yerini iletin. Şekli, yüzeyi, malzemesi veya işlevi markalı bir ürüne benziyorsa varış ülkesindeki hakları kontrol edin. Satın alma belgelerini ve gereken izinleri sağlayın.',
        'Pil, toz, sıvı, yağ veya basınçlı parça olup olmadığını belirtin. Modele, rotaya ve taşıyıcıya göre sınıflandırmayı, ambalajı ve belgeleri doğrulayın. Her partiyi doğru beyan edin ve rezervasyon öncesi kabulü teyit edin.',
      ],
      examples: [
        ['Giyim, ayakkabı ve şapka', 'Model, renk ve bedene göre stok yenileyin. Malzeme, etiket ve markayı belirtin.'],
        ['Çanta ve valiz', 'Seçili modelleri deneyin veya yenileyin. Tasarımı ve malzemeyi kontrol edin, ambalajlı ölçüleri verin.'],
        ['Toner ve drum kartuşları', 'Uyumlu yazıcıyı, toner içeriğini, yeni veya yenilenmiş durumunu ve geçerli güvenlik verilerini iletin.'],
        ['Otomotiv yedek parçaları', 'Parça numarası ve araç uyumunu belirtin. Pil, yağ kalıntısı ve basınçlı parçaları bildirin.'],
      ],
      quote: 'Hava kargo incelemesi için bilgi gönderin',
    },
  },
} satisfies Record<SourcingServiceLocale, ShippingCopy>;
