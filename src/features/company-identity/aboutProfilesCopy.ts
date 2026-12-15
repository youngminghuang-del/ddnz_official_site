import type { RegistrationLocale } from './registrationCopy';
import { COMPANY } from '../../config/companyIdentity';

type Detail = readonly [title: string, description: string];
type LinkedDetail = readonly [title: string, description: string, link: string];

type Profile = {
  hero: readonly [heading: string, intro: string, records: string, final: string, quoteHint: string];
  company: readonly [intro: string, process: string, manufacturingLink: string, freightLink: string];
  manufacturing: { title: string; intro: string; note: string; catalog: string; examples: readonly LinkedDetail[] };
  order: { title: string; link: string; steps: readonly Detail[] };
  evidence: readonly [title: string, photoLink: string, caseLabel: string];
  questions: { title: string; inspection: string; freight: string; items: readonly Detail[] };
  hb: {
    title: string; intro: string; scope: string; quote: string; registrationLink: string; registrationTitle: string;
    registrationNote: string; servicesTitle: string; services: readonly Detail[];
    stepsTitle: string; steps: readonly Detail[]; routesTitle: string; routes: readonly [string, string, string, string];
    caseTitle: string; caseText: string; caseLink: string;
  };
  native?: {
    labels: { eyebrow: string; title: string; intro: string; records: string; source: string; note: string; verify: string; instructions: string; contract: string };
    evidence: { caseTitle: string; caseBody: string; caseLink: string; loading: string; loadingBody: string; photos: readonly [Detail, Detail] };
  };
};

export const aboutProfilesCopy = {
  zh: {
    hero: ['立足广州的制造与出口团队','DDNZ Global 为海外进口商、批发商和经销商提供中国制造产品的批量供货与 OEM/ODM 定制。我们从型号、规格和数量谈起，按订单确认样品、生产、验货和出运安排。','查看公司登记及分工','您下一批打算采购什么？','告诉我们产品型号或发一张参考图，再附上大致数量和目的地。有定制、包装或交期要求，也可以一起说明。'],
    company: [`DDNZ Global 是${COMPANY.zh}的制造与出口品牌。我们从广州为进口商、批发商和经销商提供标准型号的批量供货，并按品类承接 OEM/ODM 定制。`,'选型和报价对照目标市场、订单数量与配置。确认样品后，DDNZ 与相关制造团队对接生产、出货前检查及出口准备。','了解 DDNZ 的制造与供货','了解 Heaven Born 的货运业务'],
    manufacturing: { title:'DDNZ 制造、定制与批量供货',intro:'常规供货按型号、配置和数量报价。有品牌或规格要求的订单，先确认可做的调整、起订量和样品，再确定量产条件。',note:'已有指定供应商的订单，也可以按需求约定验货、集货和出口交接。',catalog:'查看全部产品',examples:[
      ['商用餐厨设备','按门店空间、供电和实际用量选整机。以制冰设备为例，先核对产冰量、散热方式和进排水条件，再确认配置、配件与报价。','查看餐厨设备'],
      ['食品加工机械','从原料、每批加工量和工序入手，选择和面、切配或绞肉等设备。报价前确认设备规格、供电和随附配件。','查看食品加工机械'],
      ['手机壳及配件','先按适配机型和材料选款，按需确认颜色、标识和包装。定制项目以确认样品为准，批量验货时对照机型、开孔、按键和外观。','查看手机壳款式'],
    ] },
    order:{title:'一笔订单怎么从报价走到出运',link:'查看完整订单流程',steps:[
      ['确认报价范围','列清型号、配置、数量、单价、配件及包装。样品、定制和运输涉及的费用按约定确认。'],
      ['确认样品与量产要求','确认样品、关键规格、标识和包装，再约定生产跟进节点。如需要照片、视频或测试记录，先约定记录的项目。'],
      ['按约定验货','按品类核对成品和包装。设备可约定检查运行项目，手机配件可按样品核对适配和外观。如需返工，先确认处理办法和复检范围。'],
      ['备好出运资料并交接','核对箱数、尺寸、毛重及所需单证。由 HB 执行国际运输的订单，按报价和约定交付条件办理交接。'],
    ]},
    evidence:['生产现场与一笔实际出运订单','查看并放大生产现场照片','广州至阿比让 · 音响出口案例'],
    questions:{title:'下单前常问的三个问题',inspection:'了解验货安排',freight:'查看国际运输服务',items:[
      ['OEM/ODM 的起订量怎么定？','起订量、样品费用和生产周期取决于产品型号及定制范围。询价时可提供目标数量，以及是否需要改配置、贴牌或定制包装。'],
      ['可以只做验货、集货或发运吗？','已有供应商时，可以先说明货物是否备妥、供应商地点和需要的服务。验货、集货与国际运输可按实际需求分别沟通。'],
      ['怎么核对负责供货和运输的公司？','本页公司资料分别列出 DDNZ 和 HB 的企业登记。下单前可用具体订单的报价、合同及运输安排进一步核对实际签约主体和服务范围。'],
    ]},
    hb:{title:'Heaven Born 国际货运', intro:`Heaven Born（HB）是${COMPANY.freightZh}的货运品牌。公司于 2005 年在广州登记成立，团队的货运从业经历始于 1997 年。`, scope:'我们在中国安排进出口货物的国际运输，服务从中国进口的企业、有多家供应商需要集中出运的采购团队，也承接已有货源的独立货运委托。DDNZ 供货订单则由双方按订单衔接备货与运输。',
      quote:'获取国际货运报价',registrationLink:'查看企业登记资料',registrationTitle:'Heaven Born 企业登记资料',registrationNote:'图为脱敏登记摘录，点击可查看大图。',
      servicesTitle:'从中国发货，可以怎样安排',services:[
        ['海运整柜与拼箱','按体积、重量、箱型和备货批次比较整柜与拼箱，明确起运港、目的港和交接地点。'],
        ['空运','针对补货或有到货期限的订单，先核对计费重量、货物限制及可选航线。'],
        ['中欧铁路','根据起运地、目的地和货物条件比较铁路与海运方案，再核对车站及接驳安排。'],
        ['到门运输','有到门需求时，按路线明确提货、清关、税费和末端派送分别由谁承担。'],
      ],stepsTitle:'从询价到交接，要确认哪些事',steps:[
        ['先看货物和交付要求','提供品名、每箱或每件的尺寸和重量、备货地、可提货日期及目的地。需要送门时，可补充邮编和收货地址。'],
        ['把费用和交接范围说清楚','根据具体方案确认起运地费用、干线运费和目的地服务。多家工厂分别备货时，先核对收货地、到齐时间和装柜方式。'],
        ['按订单确认关键节点','按实际运输方式确认订舱、截单或交货时间，以及离港、到港和末端交接等节点。遇到变更时，先核对它会影响哪段安排。'],
      ],routesTitle:'查看目的地运输指南',routes:['泰国','欧洲','中东','西非'],caseTitle:'盐田至泰国的整柜排期实例',caseText:'想判断何时到仓，这篇实例从曼谷仓库的收货时间往前排，核对林查班到港后的提柜和派送安排。',caseLink:'查看整柜排期实例（泰语）',
    },
  },
  en: {
    hero:['Manufacturing and export from Guangzhou','DDNZ Global supplies Chinese-made products in bulk to importers, wholesalers and distributors. For standard orders and OEM/ODM projects, we confirm the model, quantity and specifications before agreeing on samples, production, inspection and shipment.','View company records and responsibilities','What are you planning to buy next?','Send a model number or reference photo, an approximate quantity and the destination. Include any customization, packaging or delivery requirements.'],
    company:['DDNZ Global is the manufacturing and export brand of DDNZ Global Trade Co., Ltd. From Guangzhou, we supply standard models in bulk and take on OEM/ODM work where the product range allows.','We quote against the market, quantity and configuration you need. Once the sample is approved, DDNZ works with the production team on the order, pre-shipment checks and export preparation.','Explore DDNZ manufacturing and supply','Explore Heaven Born freight services'],
    manufacturing:{title:'DDNZ manufacturing, customization and bulk supply',intro:'For standard products, we quote by model, configuration and quantity. For branded or custom orders, we first confirm feasible changes, minimum quantities and sample requirements.',note:'If you already have a supplier, we can discuss inspection, consolidation and export handover for your order.',catalog:'See all products',examples:[
      ['Commercial kitchen equipment','Choose equipment to fit the space, power supply and expected use. For an ice maker, confirm output, cooling method, water supply and drainage before finalizing the configuration and quote.','Browse kitchen equipment'],
      ['Food processing machinery','Start with the ingredients, batch size and process. For mixers, cutters or meat grinders, confirm specifications, power supply and included parts before requesting a quote.','Browse food processing machinery'],
      ['Phone cases and accessories','Select the phone model and material, then agree on colors, branding and packaging. Check fit, cutouts, buttons and finish against the approved sample before shipment.','Browse phone cases'],
    ]},
    order:{title:'From quotation to shipment',link:'See the full order process',steps:[
      ['Define what the quote covers','Confirm model, configuration, quantity, unit price, accessories and packaging. Agree separately on any sample, customization or transport charges.'],
      ['Approve the sample and production requirements','Confirm specifications, branding and packaging, then agree on production checkpoints and any photos, video or test records you need.'],
      ['Inspect against the agreed criteria','Check goods and packaging by product type. Agree on equipment operating checks or compare phone accessories with the approved sample. If rework is needed, agree on the fix and reinspection.'],
      ['Prepare the export handover','Check carton counts, dimensions, gross weights and documents. Where HB handles international freight, the quote and agreed delivery terms define the handover.'],
    ]},
    evidence:['Production on site and a shipment example','View and enlarge the production photos','Guangzhou to Abidjan · Speaker export case'],
    questions:{title:'Questions before you order',inspection:'See inspection options',freight:'See international freight services',items:[
      ['How is the OEM/ODM minimum order set?','It depends on the model and scope of customization. Share your target volume and any configuration, branding or packaging changes so we can confirm sample costs and timing.'],
      ['Can I request only inspection, consolidation or shipping?','Yes. Tell us where the supplier is, when the goods are ready and what you need. The services can be discussed separately.'],
      ['How can I verify who supplies the goods and who handles freight?','The company records on this page identify DDNZ and HB. Use your order quotation, contract and delivery arrangements to confirm the contracting entity and scope.'],
    ]},
    hb:{title:'Heaven Born international freight',intro:'Heaven Born (HB) is the freight brand of Heaven Born International Freight (Guangzhou) Co., Ltd. The company was registered in Guangzhou in 2005. The team has worked in freight since 1997.',scope:'We arrange international freight for businesses importing from China, buyers consolidating goods from several suppliers and customers whose goods are already sourced. For orders supplied by DDNZ, the two teams coordinate the handover to freight.',
      quote:'Get an international freight quote',registrationLink:'View company registration',registrationTitle:'Heaven Born company registration',registrationNote:'This is a redacted registry extract. Select the image to enlarge it.',
      servicesTitle:'Shipping options from China',services:[
        ['Full-container and consolidated ocean freight','Compare FCL and LCL by volume, weight, container size and readiness dates. Confirm both ports and the handover point.'],
        ['Air freight','For time-sensitive replenishment, check chargeable weight, cargo restrictions and available routes.'],
        ['China–Europe rail freight','Compare rail and ocean options based on origin, destination and cargo. Check terminals and onward transport.'],
        ['Door delivery','Agree who handles pickup, customs clearance, duties and taxes, and final delivery on the selected route.'],
      ],stepsTitle:'What we confirm from quote to handover',steps:[
        ['Cargo and delivery requirements','Share the goods description, dimensions, weight, pickup location, ready date and destination. Include the postal code and address for door delivery.'],
        ['Charges and responsibilities','Confirm origin charges, main freight and destination services. For multiple suppliers, agree on the receiving location, cutoffs and loading plan.'],
        ['Shipment milestones','Confirm booking, cutoff, departure, arrival and final handover as applicable. If plans change, identify the affected leg.'],
      ],routesTitle:'Destination shipping guides',routes:['Thailand','Europe','Middle East','West Africa'],caseTitle:'Scheduling an FCL shipment from Yantian to Thailand',caseText:'The example works back from a Bangkok warehouse receiving window to plan container pickup and delivery after arrival at Laem Chabang.',caseLink:'Read the FCL scheduling example (Thai)',
    },
  },
  es: {
    hero:['Fabricación y exportación desde Guangzhou','DDNZ Global suministra productos fabricados en China a importadores, mayoristas y distribuidores. Para pedidos en volumen u OEM/ODM, confirmamos el modelo, la cantidad y las especificaciones antes de acordar las muestras, la producción, la inspección y el envío.','Ver el registro y las funciones de cada empresa','¿Qué quiere comprar en su próximo pedido?','Envíe el modelo o una foto, la cantidad aproximada y el destino. Indique también si necesita personalización, un embalaje especial o una fecha de entrega.'],
    company:['DDNZ Global es la marca de fabricación y exportación de DDNZ Global Trade Co., Ltd. Desde Guangzhou suministramos modelos estándar al por mayor y gestionamos proyectos OEM/ODM según la categoría.','La cotización parte del mercado de destino, la cantidad y la configuración. Tras aprobar la muestra, DDNZ coordina la producción, los controles previos al envío y la preparación para exportar.','Conocer la fabricación y el suministro de DDNZ','Conocer los servicios de transporte de Heaven Born'],
    manufacturing:{title:'Fabricación, personalización y suministro al por mayor',intro:'Los modelos estándar se cotizan por configuración y cantidad. Para pedidos personalizados, primero confirmamos los cambios viables, el pedido mínimo y las muestras.',note:'Si ya tiene un proveedor, podemos acordar la inspección, la consolidación y la entrega para exportación.',catalog:'Ver todos los productos',examples:[
      ['Equipos de cocina profesional','Elija el equipo según el espacio, la alimentación eléctrica y el uso previsto. Para una máquina de hielo, revise la producción, la refrigeración, la entrada de agua y el desagüe.','Ver equipos de cocina'],
      ['Maquinaria para procesar alimentos','Parta del ingrediente, el volumen por lote y el proceso. Antes de cotizar una amasadora, cortadora o picadora, confirme las especificaciones, la alimentación y los accesorios.','Ver maquinaria alimentaria'],
      ['Fundas y accesorios para móviles','Seleccione el modelo de teléfono y el material. Acuerde colores, marca y embalaje. Para la producción en serie se comprueban el ajuste, las aberturas, los botones y el acabado con la muestra aprobada.','Ver fundas para móviles'],
    ]},
    order:{title:'De la cotización al envío',link:'Ver el proceso completo',steps:[
      ['Definir el alcance de la cotización','Aclare modelo, configuración, cantidad, precio unitario, accesorios y embalaje. Acuerde los gastos de muestras, personalización o transporte.'],
      ['Aprobar la muestra y las condiciones de producción','Confirme las especificaciones, la marca y el embalaje. Acuerde los controles en producción y las fotos, vídeos o pruebas que se necesitan.'],
      ['Inspeccionar según lo acordado','Compruebe producto y embalaje según la categoría. Si hay que corregir un lote, acuerde el trabajo y el alcance de la nueva inspección.'],
      ['Preparar la entrega para exportación','Revise número de cajas, dimensiones, peso bruto y documentos. Cuando HB gestiona el flete, la cotización y las condiciones de entrega definen el traspaso.'],
    ]},
    evidence:['La producción y un ejemplo de exportación','Ver y ampliar las fotos de producción','De Guangzhou a Abiyán · Exportación de altavoces'],
    questions:{title:'Preguntas antes de hacer un pedido',inspection:'Ver las opciones de inspección',freight:'Ver los servicios de transporte internacional',items:[
      ['¿Cómo se fija el pedido mínimo para OEM/ODM?','Depende del modelo y de los cambios. Indique el volumen, la configuración y los requisitos de marca o embalaje para confirmar muestras, gastos y plazos.'],
      ['¿Puedo pedir solo inspección, consolidación o transporte?','Sí. Indique dónde está el proveedor, cuándo estará lista la mercancía y qué servicio necesita. Se pueden acordar por separado.'],
      ['¿Cómo verifico quién vende y quién transporta?','Aquí figuran los registros de DDNZ y HB. La cotización, el contrato y las condiciones de entrega del pedido precisan la entidad contratante y el servicio.'],
    ]},
    hb:{title:'Heaven Born · Transporte internacional',intro:'Heaven Born (HB) es la marca de transporte de Heaven Born International Freight (Guangzhou) Co., Ltd. La empresa se registró en Guangzhou en 2005. La trayectoria del equipo en el transporte de carga comenzó en 1997.',scope:'Organizamos el transporte internacional para importadores, para compradores que reúnen pedidos de varios proveedores y para clientes que ya disponen de la mercancía. Cuando DDNZ suministra el pedido, ambos equipos coordinan la entrega al transporte.',
      quote:'Solicitar una cotización de flete',registrationLink:'Ver el registro de la empresa',registrationTitle:'Registro mercantil de Heaven Born',registrationNote:'Extracto con datos personales ocultos. Seleccione la imagen para ampliarla.',
      servicesTitle:'Opciones de envío desde China',services:[
        ['Transporte marítimo FCL y LCL','Compare contenedor completo y grupaje según volumen, peso, tipo de contenedor y fechas. Confirme los puertos y el punto de entrega.'],
        ['Transporte aéreo','Para reposiciones urgentes, revise el peso facturable, las restricciones de la mercancía y las rutas disponibles.'],
        ['Ferrocarril China–Europa','Compare el ferrocarril y el transporte marítimo según origen, destino y producto, con sus terminales y conexiones.'],
        ['Entrega a domicilio','Aclare quién se encarga de la recogida, el despacho, los impuestos y la entrega final según la ruta.'],
      ],stepsTitle:'Qué se confirma desde la consulta hasta la entrega',steps:[
        ['Mercancía y requisitos de entrega','Indique producto, medidas, peso, lugar de recogida, fecha disponible y destino. Para entrega a domicilio, incluya dirección y código postal.'],
        ['Costes y responsabilidades','Confirme los gastos en origen, el flete principal y los servicios en destino. Si son varios proveedores, acuerde dónde recibir, cuándo cerrar y cómo cargar.'],
        ['Fechas clave','Confirme reserva, cierre, salida, llegada y entrega según proceda. Si hay cambios, identifique qué tramo queda afectado.'],
      ],routesTitle:'Guías por destino',routes:['Tailandia','Europa','Oriente Medio','África occidental'],caseTitle:'Planificación de un contenedor de Yantian a Tailandia',caseText:'El ejemplo parte del horario de recepción del almacén en Bangkok para planificar la recogida del contenedor en Laem Chabang y la entrega.',caseLink:'Ver el ejemplo de planificación FCL (en tailandés)',
    },
  },
  fr: {
    hero:['Fabrication et exportation depuis Guangzhou','DDNZ Global fournit en gros des produits fabriqués en Chine aux importateurs, grossistes et distributeurs. Pour une commande standard ou un projet OEM/ODM, nous vérifions le modèle, les spécifications et le volume avant de convenir de l’échantillon, des contrôles et de l’expédition.','Voir les registres et les rôles des sociétés','Que souhaitez-vous commander ensuite ?','Indiquez le modèle ou joignez une photo, avec la quantité approximative et la destination. Précisez vos besoins de personnalisation, d’emballage ou de délai.'],
    company:['DDNZ Global est la marque de fabrication et d’exportation de DDNZ Global Trade Co., Ltd. À Guangzhou, nous proposons des modèles standard en gros et des projets OEM/ODM selon la gamme.','Le devis dépend du marché, du volume et de la configuration. Après validation de l’échantillon, DDNZ suit la production, le contrôle avant expédition et la préparation de l’export.','Découvrir la fabrication et la fourniture DDNZ','Découvrir les services de fret de Heaven Born'],
    manufacturing:{title:'Fabrication, personnalisation et fourniture en gros',intro:'Le devis standard dépend du modèle, de la configuration et du volume. Pour une commande personnalisée, nous convenons d’abord des modifications possibles, du minimum et de l’échantillon.',note:'Si vous avez déjà un fournisseur, nous pouvons convenir du contrôle, du groupage et de la remise au transporteur.',catalog:'Voir tous les produits',examples:[
      ['Équipement de cuisine professionnelle','Le choix dépend de l’espace, de l’alimentation électrique et de l’usage. Pour une machine à glaçons, vérifiez la production, le refroidissement, l’arrivée et l’évacuation d’eau.','Voir les équipements de cuisine'],
      ['Machines de transformation alimentaire','Partez des ingrédients, de la taille des lots et de l’opération. Pour un pétrin, un coupe-légumes ou un hachoir, confirmez la puissance, les caractéristiques et les accessoires avant le devis.','Voir les machines alimentaires'],
      ['Coques et accessoires pour téléphone','Choisissez l’appareil et la matière, puis convenez des couleurs, du marquage et de l’emballage. Comparez l’ajustement, les ouvertures, les boutons et la finition à l’échantillon approuvé.','Voir les coques de téléphone'],
    ]},
    order:{title:'Du devis à l’expédition',link:'Voir le déroulement complet',steps:[
      ['Définir le contenu du devis','Vérifiez modèle, configuration, quantité, prix unitaire, accessoires et emballage. Précisez les frais d’échantillon, de personnalisation et de transport.'],
      ['Valider l’échantillon et les conditions de série','Confirmez les caractéristiques, le marquage et l’emballage. Convenez des étapes à suivre et des photos, vidéos ou relevés d’essai nécessaires.'],
      ['Contrôler selon les critères convenus','Vérifiez produits et emballages selon la catégorie. Si une reprise est nécessaire, convenez de la correction et du nouveau contrôle.'],
      ['Préparer la remise pour l’export','Vérifiez cartons, dimensions, poids bruts et documents. Quand HB gère le fret, le devis et les conditions de livraison fixent la remise.'],
    ]},
    evidence:['La production sur site et un exemple d’expédition','Voir et agrandir les photos de production','De Guangzhou à Abidjan · Exportation d’enceintes'],
    questions:{title:'Questions avant de commander',inspection:'Voir les options de contrôle',freight:'Voir les services de transport international',items:[
      ['Comment est fixé le minimum de commande OEM/ODM ?','Il dépend du modèle et des modifications. Indiquez le volume souhaité, les changements de configuration, de marquage ou d’emballage.'],
      ['Peut-on demander uniquement le contrôle, le groupage ou le transport ?','Oui. Indiquez où se trouve votre fournisseur, quand la marchandise sera prête et le service souhaité.'],
      ['Comment vérifier qui fournit et qui transporte ?','Les registres de DDNZ et HB figurent sur cette page. Le devis, le contrat et les conditions de livraison précisent l’entité contractante et les prestations.'],
    ]},
    hb:{title:'Heaven Born · Fret international',intro:'Heaven Born (HB) est la marque de fret de Heaven Born International Freight (Guangzhou) Co., Ltd. La société a été immatriculée à Guangzhou en 2005. L’équipe travaille dans le fret depuis 1997.',scope:'Nous organisons le fret pour les importateurs, les acheteurs qui regroupent les produits de plusieurs fournisseurs et les clients qui disposent déjà de la marchandise. Pour une commande fournie par DDNZ, les deux équipes organisent la remise au transport.',
      quote:'Demander un devis de fret international',registrationLink:'Voir l’immatriculation de la société',registrationTitle:'Immatriculation de Heaven Born',registrationNote:'Extrait du registre avec les données personnelles masquées. Cliquez sur l’image pour l’agrandir.',
      servicesTitle:'Options d’expédition depuis la Chine',services:[
        ['Fret maritime FCL et LCL','Comparez conteneur complet et groupage selon volume, poids, type de conteneur et date de disponibilité. Confirmez les ports et le lieu de remise.'],
        ['Fret aérien','Pour un réapprovisionnement urgent, vérifiez le poids taxable, les restrictions de la marchandise et les itinéraires.'],
        ['Fret ferroviaire Chine–Europe','Comparez rail et maritime selon l’origine, la destination et la marchandise. Vérifiez les terminaux et les correspondances.'],
        ['Livraison à l’adresse finale','Précisez qui organise l’enlèvement, le dédouanement, le paiement des droits et taxes et la livraison finale.'],
      ],stepsTitle:'Points à confirmer du devis à la livraison',steps:[
        ['Marchandise et livraison','Indiquez nature, dimensions, poids, lieu d’enlèvement, date de disponibilité et destination. Ajoutez le code postal pour une livraison à l’adresse.'],
        ['Frais et responsabilités','Confirmez les frais d’origine, le transport principal et les prestations à destination. Pour plusieurs fournisseurs, fixez le lieu de réception, l’échéance et le plan de chargement.'],
        ['Étapes du transport','Confirmez selon le mode choisi la réservation, les délais de remise, le départ, l’arrivée et la livraison. En cas de changement, identifiez l’étape concernée.'],
      ],routesTitle:'Guides par destination',routes:['Thaïlande','Europe','Moyen-Orient','Afrique de l’Ouest'],caseTitle:'Planifier un conteneur de Yantian vers la Thaïlande',caseText:'L’exemple remonte depuis le créneau de réception à Bangkok pour prévoir la sortie du conteneur à Laem Chabang et la livraison à l’entrepôt.',caseLink:'Lire l’exemple de planification FCL (en thaï)',
    },
  },
  pt: {
    hero:['Fabricação e exportação a partir de Guangzhou','A DDNZ Global fornece produtos fabricados na China a importadores, atacadistas e distribuidores. Atendemos pedidos em volume e projetos OEM/ODM. Modelo, quantidade e especificações orientam a amostra, a produção, a inspeção e o embarque.','Ver registros e responsabilidades das empresas','O que pretende comprar no próximo pedido?','Informe o modelo ou envie uma foto de referência, a quantidade aproximada e o destino. Inclua as exigências de personalização, embalagem ou prazo.'],
    company:['DDNZ Global é a marca de fabricação e exportação da DDNZ Global Trade Co., Ltd. De Guangzhou, fornecemos modelos padrão no atacado e atendemos projetos OEM/ODM conforme a linha.','A cotação considera o mercado, a quantidade e a configuração. Após aprovar a amostra, a DDNZ acompanha a produção, a inspeção e a preparação para exportar.','Conheça a fabricação e o fornecimento da DDNZ','Conheça os serviços de frete da Heaven Born'],
    manufacturing:{title:'Fabricação, personalização e fornecimento em volume',intro:'O preço de um modelo padrão depende da configuração e da quantidade. Para pedidos personalizados, confirme os ajustes possíveis, o mínimo e a amostra antes de produzir.',note:'Se já tem fornecedor, podemos combinar inspeção, consolidação e entrega para exportação.',catalog:'Ver todos os produtos',examples:[
      ['Equipamentos para cozinhas profissionais','Considere espaço, energia e intensidade de uso. Para uma máquina de gelo, verifique produção, refrigeração, entrada de água e drenagem.','Ver equipamentos de cozinha'],
      ['Máquinas para processamento de alimentos','Use o ingrediente, o volume do lote e a etapa de produção para escolher o equipamento. Confirme especificações, tensão e acessórios no orçamento.','Ver máquinas para alimentos'],
      ['Capas e acessórios para celular','Defina o modelo de aparelho, material, cores, marca e embalagem. Confira encaixe, recortes, botões e acabamento com a amostra aprovada.','Ver capas para celular'],
    ]},
    order:{title:'Da cotação ao embarque',link:'Ver o processo completo',steps:[
      ['Confirme o que está incluído','Defina modelo, configuração, quantidade, preço unitário, acessórios e embalagem. Combine os custos de amostra, personalização e frete.'],
      ['Aprove amostra e requisitos de produção','Confirme medidas, marca e embalagem. Combine etapas de acompanhamento e os registros em foto, vídeo ou teste.'],
      ['Inspecione conforme o combinado','Confira o produto e a embalagem. Se for preciso corrigir o lote, combine o retrabalho e o que será inspecionado novamente.'],
      ['Prepare a entrega ao transporte','Confirme os volumes, medidas, peso bruto e documentos. Quando a HB organiza o frete, a cotação e as condições de entrega definem a passagem de responsabilidade.'],
    ]},
    evidence:['Produção em campo e um exemplo de embarque','Veja e amplie as fotos da produção','De Guangzhou a Abidjan · Exportação de alto-falantes'],
    questions:{title:'Perguntas antes de comprar',inspection:'Ver opções de inspeção',freight:'Ver serviços de frete internacional',items:[
      ['Como é definido o pedido mínimo para OEM/ODM?','Depende do modelo e da personalização. Informe o volume e as alterações de configuração, marca ou embalagem para confirmar amostras, custos e prazos.'],
      ['Posso pedir apenas inspeção, consolidação ou frete?','Sim. Informe onde está o fornecedor, quando a carga ficará pronta e de qual serviço precisa.'],
      ['Como verifico quem fornece e quem transporta?','Os registros da DDNZ e da HB estão nesta página. A cotação e o contrato indicam a empresa contratada e o serviço acertado.'],
    ]},
    hb:{title:'Heaven Born · Frete internacional',intro:'Heaven Born (HB) é a marca de frete da Heaven Born International Freight (Guangzhou) Co., Ltd., registrada em Guangzhou em 2005. A equipe atua no transporte de cargas desde 1997.',scope:'Organizamos frete para importadores, compradores com vários fornecedores e clientes com mercadoria já comprada. Nas encomendas fornecidas pela DDNZ, as duas equipes coordenam a entrega ao transporte.',
      quote:'Pedir cotação de frete internacional',registrationLink:'Ver registro da empresa',registrationTitle:'Registro empresarial da Heaven Born',registrationNote:'Extrato com dados pessoais ocultos. Selecione a imagem para ampliar.',
      servicesTitle:'Opções de envio a partir da China',services:[
        ['Frete marítimo FCL e LCL','Compare contêiner completo e carga consolidada por volume, peso, tipo de contêiner e data da carga pronta. Confirme os portos e pontos de entrega.'],
        ['Frete aéreo','Confira peso tarifável, restrições da mercadoria e rotas quando houver urgência.'],
        ['Frete ferroviário China–Europa','Compare ferrovia e marítimo conforme origem, destino e mercadoria. Verifique terminais e conexões.'],
        ['Entrega no endereço final','Defina quem assume a coleta, o desembaraço, os impostos e a entrega no destino.'],
      ],stepsTitle:'O que confirmar da consulta à entrega',steps:[
        ['Carga e entrega','Informe produto, dimensões, peso, local de coleta, data em que estará pronto e destino. Acrescente o CEP para entrega no endereço.'],
        ['Preços e responsabilidades','Confirme custos na origem, frete principal e serviços no destino. Para vários fornecedores, combine local de recebimento, prazos e carregamento.'],
        ['Etapas do transporte','Confirme a reserva, os prazos de entrega da carga, a saída, a chegada e a entrega final. Se o plano mudar, identifique o trecho afetado.'],
      ],routesTitle:'Guias de destinos',routes:['Tailândia','Europa','Oriente Médio','África Ocidental'],caseTitle:'Planejamento de um contêiner de Yantian à Tailândia',caseText:'O exemplo começa pelo horário de recebimento em Bangkok para planejar a retirada do contêiner em Laem Chabang e a entrega ao armazém.',caseLink:'Ler o exemplo de planejamento FCL (em tailandês)',
    },
  },
  ru: {
    hero:['Производство и экспорт из Гуанчжоу','DDNZ Global поставляет товары китайского производства импортёрам, оптовикам и дистрибьюторам. Для оптовых заказов и проектов OEM/ODM согласуем модель, объём, образец, требования к проверке и отгрузке.','Посмотреть регистрацию и роли компаний','Что планируете закупить в следующий раз?','Пришлите модель или фото, примерное количество и пункт назначения. Укажите требования к доработке, упаковке и срокам.'],
    company:['DDNZ Global — производственно-экспортный бренд DDNZ Global Trade Co., Ltd. Из Гуанчжоу мы поставляем стандартные модели оптом и принимаем заказы OEM/ODM с учётом категории товара.','Цена зависит от рынка, количества и комплектации. После утверждения образца DDNZ координирует производство, проверку и подготовку к экспорту.','Подробнее о производстве и поставках DDNZ','Подробнее о перевозках Heaven Born'],
    manufacturing:{title:'Производство DDNZ, доработка и оптовые поставки',intro:'Стандартные товары рассчитываем по модели, комплектации и количеству. Для нестандартного заказа сначала уточняем возможные изменения, минимальную партию и образец.',note:'При наличии поставщика можно отдельно согласовать проверку, консолидацию и передачу груза на экспорт.',catalog:'Все товары',examples:[
      ['Оборудование для профессиональной кухни','Учитывайте место, электропитание и нагрузку. Для льдогенератора сравните производительность, охлаждение, подачу воды и слив.','Оборудование для кухни'],
      ['Оборудование для пищевого производства','Начните с сырья, объёма партии и операции. Перед расчётом тестомеса, измельчителя или мясорубки проверьте параметры, питание и комплект.','Оборудование для пищевого производства'],
      ['Чехлы и аксессуары для телефонов','Уточните модель телефона, материал, цвет, маркировку и упаковку. При проверке сверяйте посадку, вырезы, кнопки и отделку с образцом.','Чехлы для телефонов'],
    ]},
    order:{title:'От расчёта до отгрузки',link:'Посмотреть все этапы заказа',steps:[
      ['Согласуйте состав предложения','Уточните модель, комплектацию, объём, цену за единицу, аксессуары и упаковку. Отдельно оговорите расходы на образцы, доработку и доставку.'],
      ['Утвердите образец и требования к партии','Согласуйте параметры, маркировку, упаковку и этапы производства, для которых нужны фото, видео или результаты испытаний.'],
      ['Проверьте по согласованным критериям','Проверяйте товар и упаковку по категории. Если нужна доработка, согласуйте исправления и объём повторной проверки.'],
      ['Подготовьте передачу груза','Проверьте количество коробок, размеры, вес брутто и документы. При перевозке через HB условия передачи определяет предложение по заказу.'],
    ]},
    evidence:['Производство на месте и пример отгрузки','Посмотреть и увеличить фото производства','Гуанчжоу — Абиджан · Экспорт акустики'],
    questions:{title:'Вопросы перед заказом',inspection:'Варианты проверки товара',freight:'Услуги международной перевозки',items:[
      ['От чего зависит минимальный заказ OEM/ODM?','От модели и доработок. Укажите объём, нужную комплектацию, маркировку и упаковку, чтобы согласовать образец, стоимость и сроки.'],
      ['Можно заказать только проверку, консолидацию или перевозку?','Да. Сообщите, где поставщик, когда товар готов и какая услуга нужна.'],
      ['Как проверить, кто поставляет и кто перевозит?','На этой странице приведены регистрационные данные DDNZ и HB. Стороны и услуги по заказу уточняйте в предложении, договоре и условиях поставки.'],
    ]},
    hb:{title:'Heaven Born · Международные перевозки',intro:'Heaven Born (HB) — логистический бренд Heaven Born International Freight (Guangzhou) Co., Ltd. Компания зарегистрирована в Гуанчжоу в 2005 году. Команда работает с грузоперевозками с 1997 года.',scope:'Организуем международную перевозку для импортёров, для закупок у нескольких поставщиков и для клиентов с уже подготовленным товаром. По заказам DDNZ обе команды согласуют передачу груза.',
      quote:'Рассчитать международную перевозку',registrationLink:'Посмотреть регистрацию компании',registrationTitle:'Регистрационные данные Heaven Born',registrationNote:'В выписке скрыты персональные данные. Нажмите на изображение, чтобы увеличить.',
      servicesTitle:'Как отправить груз из Китая',services:[
        ['Морская перевозка FCL и LCL','Сравните полный контейнер и сборный груз по объёму, весу, типу контейнера и готовности. Уточните порты и пункт передачи.'],
        ['Авиаперевозка','Для срочной поставки проверьте расчётный вес, ограничения по товару и доступные маршруты.'],
        ['Железная дорога Китай — Европа','Сравните железную дорогу с морем с учётом отправления, назначения и груза. Уточните станции и подвоз.'],
        ['Доставка до адреса','Согласуйте, кто отвечает за забор, оформление, пошлины и налоги, а также доставку получателю.'],
      ],stepsTitle:'Что согласуем от запроса до передачи',steps:[
        ['Груз и условия доставки','Сообщите наименование, габариты, вес, место и дату готовности и пункт назначения. Для доставки до двери добавьте адрес и индекс.'],
        ['Расходы и объём работ','Уточните расходы при отправлении, основной фрахт и услуги в пункте назначения. Для нескольких поставщиков согласуйте место и сроки приёмки, а также загрузку.'],
        ['Контрольные точки перевозки','Уточните бронирование, дедлайны сдачи, отправление, прибытие и передачу. При изменении плана определите, какой этап затронут.'],
      ],routesTitle:'Справочники по направлениям',routes:['Таиланд','Европа','Ближний Восток','Западная Африка'],caseTitle:'Планирование контейнера из Яньтяня в Таиланд',caseText:'В примере сроки забора контейнера в Лаем-Чабанге и доставки рассчитываются от окна приёмки склада в Бангкоке.',caseLink:'Пример графика FCL (на тайском)',
    },
  },
  tr: {
    hero:['Guangzhou’dan üretim ve ihracat','DDNZ Global, ithalatçılara, toptancılara ve distribütörlere Çin’de üretilen ürünleri toplu olarak tedarik eder. Standart ve OEM/ODM siparişlerinde model, adet, teknik özellik, numune, kontrol ve sevkiyatı birlikte netleştiririz.','Şirket kayıtlarını ve görev dağılımını görün','Bir sonraki siparişinizde ne almayı planlıyorsunuz?','Modeli veya referans fotoğrafını, yaklaşık adedi ve varış yerini gönderin. Özelleştirme, ambalaj veya teslim süresi konusunda beklentinizi de belirtin.'],
    company:['DDNZ Global, DDNZ Global Trade Co., Ltd.’nin üretim ve ihracat markasıdır. Guangzhou’dan standart modelleri toptan tedarik ediyor, ürün grubuna göre OEM/ODM siparişleri alıyoruz.','Teklif pazarınıza, adede ve donanıma göre hazırlanır. Numune onayından sonra DDNZ üretimi, sevkiyat öncesi kontrolü ve ihracat hazırlığını koordine eder.','DDNZ üretim ve tedarik seçeneklerini görün','Heaven Born taşıma hizmetlerini görün'],
    manufacturing:{title:'DDNZ üretim, özelleştirme ve toptan tedarik',intro:'Standart ürünleri model, donanım ve adede göre fiyatlandırırız. Özel siparişlerde önce yapılabilecek değişiklikleri, asgari adedi ve numuneyi netleştiririz.',note:'Bir tedarikçiniz varsa kontrol, yük birleştirme ve ihracat teslimini ayrı olarak görüşebiliriz.',catalog:'Tüm ürünleri görün',examples:[
      ['Profesyonel mutfak ekipmanları','Alan, elektrik beslemesi ve kullanım yoğunluğuna göre seçim yapın. Buz makinesinde kapasite, soğutma, su beslemesi ve tahliyeyi kontrol edin.','Mutfak ekipmanlarını görün'],
      ['Gıda işleme makineleri','Hammadde, parti miktarı ve işleme göre makine seçin. Hamur yoğurma, kesme veya kıyma makinelerinde teknik özellik, güç ve aksesuarı doğrulayın.','Gıda işleme makinelerini görün'],
      ['Telefon kılıfları ve aksesuarları','Telefon modeli ve malzemeyi seçin, renk, logo ve ambalajı belirleyin. Uyum, açıklıklar, tuşlar ve görünümü onaylı numuneyle karşılaştırın.','Telefon kılıflarını görün'],
    ]},
    order:{title:'Tekliften sevkiyata sipariş adımları',link:'Tüm sipariş sürecini görün',steps:[
      ['Teklif kapsamını belirleyin','Model, donanım, adet, birim fiyat, aksesuar ve ambalajı doğrulayın. Numune, özelleştirme ve taşıma giderlerini görüşün.'],
      ['Numune ve seri üretim şartlarını onaylayın','Teknik özellik, işaretleme ve ambalaj üzerinde anlaşın. Üretim aşamalarını ve istenen fotoğraf, video ya da test kaydını belirleyin.'],
      ['Kararlaştırılan kontrolleri yapın','Ürün ve ambalajı kategoriye göre inceleyin. Düzeltme gerekiyorsa yapılacak işi ve yeniden kontrol kapsamını netleştirin.'],
      ['İhracat teslimini hazırlayın','Koli sayısı, ölçüler, brüt ağırlık ve belgeleri kontrol edin. Taşımayı HB yapacaksa teslimi teklif ve teslim koşullarına göre planlayın.'],
    ]},
    evidence:['Üretim sahası ve bir ihracat örneği','Üretim fotoğraflarını görüntüleyin ve büyütün','Guangzhou’dan Abidjan’a · Hoparlör ihracatı'],
    questions:{title:'Sipariş vermeden önce sorulanlar',inspection:'Kontrol seçeneklerini görün',freight:'Uluslararası taşıma hizmetlerini görün',items:[
      ['OEM/ODM asgari sipariş adedi nasıl belirlenir?','Modele ve değişikliklere bağlıdır. Hedef adedi, donanım, logo ve ambalaj beklentilerinizi iletin.'],
      ['Yalnızca kontrol, konsolidasyon veya taşıma isteyebilir miyim?','Evet. Tedarikçinin konumunu, yükün hazır olacağı tarihi ve gereken hizmeti belirtin.'],
      ['Tedarikçiyi ve taşıyıcıyı nasıl doğrularım?','DDNZ ve HB kayıtlarını bu sayfada görebilirsiniz. Sözleşme tarafı ve kapsamı teklif ile teslim belgelerinden doğrulanır.'],
    ]},
    hb:{title:'Heaven Born · Uluslararası taşımacılık',intro:'Heaven Born (HB), Heaven Born International Freight (Guangzhou) Co., Ltd.’nin taşımacılık markasıdır. Şirket 2005’te Guangzhou’da tescil edildi. Ekibin taşımacılık deneyimi 1997’ye dayanır.',scope:'İthalatçıların, birden çok tedarikçiden mal alan alıcıların ve yükü hazır olan müşterilerin uluslararası taşımalarını düzenliyoruz. DDNZ’nin tedarik ettiği siparişlerde yük teslimini iki ekip birlikte planlar.',
      quote:'Uluslararası taşıma teklifi alın',registrationLink:'Şirket kaydını görün',registrationTitle:'Heaven Born şirket tescil kaydı',registrationNote:'Kişisel bilgileri gizlenmiş kayıt özeti. Büyütmek için görseli seçin.',
      servicesTitle:'Çin’den gönderim seçenekleri',services:[
        ['Denizyolu, komple ve parsiyel','Hacim, ağırlık, konteyner türü ve yükün hazır olacağı tarihe göre FCL ve LCL seçeneklerini karşılaştırın. Limanları ve teslim noktasını belirleyin.'],
        ['Havayolu','Acil yük için ücretlendirilen ağırlığı, kargo kısıtlarını ve rotaları kontrol edin.'],
        ['Çin–Avrupa demiryolu','Çıkış, varış ve yük durumuna göre demiryolunu denizyoluyla karşılaştırın. Terminalleri ve bağlantıları doğrulayın.'],
        ['Adrese teslimat','Alım, gümrükleme, vergiler ve son teslimattan kimin sorumlu olduğunu rotaya göre belirleyin.'],
      ],stepsTitle:'Tekliften teslimata doğrulanan bilgiler',steps:[
        ['Yük ve teslim bilgileri','Ürün, ölçü, ağırlık, yükün konumu, hazır tarihi ve varış yerini verin. Adrese teslim için posta kodu ve adresi ekleyin.'],
        ['Ücret ve görev paylaşımı','Çıkış masraflarını, ana navlunu ve varış hizmetlerini netleştirin. Birden çok tedarikçi varsa kabul noktasını, tarihi ve yükleme planını belirleyin.'],
        ['Sevkiyat planı','Uygunsa rezervasyon, son teslim, çıkış, varış ve son teslimat tarihlerini doğrulayın. Değişiklik olursa etkilenen etabı belirleyin.'],
      ],routesTitle:'Varış noktası rehberleri',routes:['Tayland','Avrupa','Orta Doğu','Batı Afrika'],caseTitle:'Yantian’dan Tayland’a bir FCL gönderisini planlamak',caseText:'Örnek, Bangkok deposunun kabul saatinden geriye giderek Laem Chabang’dan konteyner alımı ve teslimatı planlar.',caseLink:'FCL planlama örneğini okuyun (Tayca)',
    },
  },
  ar: {
    hero:['التصنيع والتصدير من قوانغتشو','تورد DDNZ Global منتجات مصنّعة في الصين للمستوردين وتجار الجملة والموزعين. في الطلبات القياسية وطلبات OEM/ODM نحدد الطراز والكمية والمواصفات، ثم نتفق على العينة والإنتاج والفحص والشحن.','اطّلع على سجلات الشركتين وأدوارهما','ما المنتجات التي تخطط لشرائها؟','أرسل رقم الطراز أو صورة مرجعية والكمية التقريبية والوجهة. اذكر أي متطلبات للتخصيص أو التغليف أو موعد التسليم.'],
    company:['DDNZ Global هي علامة التصنيع والتصدير لشركة DDNZ Global Trade Co., Ltd. نورد من قوانغتشو الطرز القياسية بالجملة وننفّذ طلبات OEM/ODM بحسب فئة المنتج.','نعدّ العرض وفق السوق والكمية والمواصفات. بعد اعتماد العينة، تنسّق DDNZ الإنتاج والفحص قبل الشحن والتحضير للتصدير.','تعرّف على التصنيع والتوريد لدى DDNZ','تعرّف على خدمات الشحن لدى Heaven Born'],
    manufacturing:{title:'تصنيع DDNZ والتخصيص والتوريد بالجملة',intro:'نسعّر الطرز القياسية وفق الطراز والمواصفات والكمية. في الطلبات المخصصة نراجع التعديلات الممكنة والحد الأدنى والعينة قبل الإنتاج.',note:'إذا كان لديك مورد بالفعل، يمكن الاتفاق على فحص البضاعة وتجميعها وتسليمها للنقل.',catalog:'اطّلع على جميع المنتجات',examples:[
      ['معدات المطابخ التجارية','اختر المعدات وفق المساحة والكهرباء وحجم الاستعمال. ولآلة الثلج، تحقق من الطاقة الإنتاجية ونظام التبريد ومدخل المياه والتصريف.','اطّلع على معدات المطابخ'],
      ['آلات تجهيز الأغذية','حدد المادة الخام وحجم الدفعة والعملية المطلوبة. قبل التسعير، تحقّق من مواصفات العجّانة أو القطّاعة أو المفرمة والكهرباء والملحقات.','اطّلع على آلات تجهيز الأغذية'],
      ['أغطية الهواتف وملحقاتها','حدد طراز الهاتف والمادة والألوان والعلامة والتغليف. قارِن الملاءمة والفتحات والأزرار والتشطيب بالعينة المعتمدة.','اطّلع على أغطية الهواتف'],
    ]},
    order:{title:'من عرض السعر إلى الشحن',link:'اطّلع على مراحل الطلب كاملة',steps:[
      ['تحديد نطاق عرض السعر','حدّد الطراز والتجهيز والكمية وسعر الوحدة والملحقات والتغليف. اتفق على تكاليف العينة والتخصيص والنقل.'],
      ['اعتماد العينة وشروط الإنتاج','حدّد المواصفات والعلامة والتغليف. اتفق على مراحل المتابعة والصور أو مقاطع الفيديو أو نتائج الاختبارات المطلوبة.'],
      ['الفحص وفق المعايير المتفق عليها','افحص المنتج والتغليف بحسب الفئة. إذا احتاجت الدفعة إلى تعديل، حدّد الإجراء ونطاق إعادة الفحص.'],
      ['التحضير للتسليم والتصدير','تحقق من عدد الطرود والأبعاد والوزن الإجمالي والمستندات. عندما تتولى HB الشحن تحدد شروط العرض والتسليم إجراءات المناولة.'],
    ]},
    evidence:['صور من الإنتاج ومثال على الشحن','شاهد صور الإنتاج وكبّرها','من قوانغتشو إلى أبيدجان · تصدير مكبرات الصوت'],
    questions:{title:'أسئلة قبل الطلب',inspection:'اطّلع على ترتيبات الفحص',freight:'اطّلع على خدمات الشحن الدولي',items:[
      ['كيف يتحدد الحد الأدنى لطلبات OEM/ODM؟','يعتمد على الطراز والتعديلات. اذكر الكمية المطلوبة وأي تغيير في التجهيز أو العلامة أو التغليف.'],
      ['هل يمكن طلب الفحص أو التجميع أو الشحن وحده؟','نعم. اذكر موقع المورد وتاريخ جاهزية البضاعة والخدمة التي تحتاج إليها.'],
      ['كيف أتحقق من المورد ومن يتولى الشحن؟','تجد سجلي DDNZ وHB في هذه الصفحة. يحدد عرض السعر والعقد وشروط التسليم الطرف المتعاقد ونطاق الخدمة.'],
    ]},
    hb:{title:'Heaven Born · الشحن الدولي',intro:'Heaven Born ‏(HB) هي علامة الشحن لشركة Heaven Born International Freight (Guangzhou) Co., Ltd. سُجّلت الشركة في قوانغتشو عام 2005، ويعمل الفريق في نقل البضائع منذ 1997.',scope:'نرتب الشحن الدولي للمستوردين، وللمشترين الذين يجمعون طلبات من عدة موردين، ولمن لديه بضاعة جاهزة. في طلبات توريد DDNZ، ينسّق الفريقان تسليم البضاعة للنقل.',
      quote:'اطلب عرض سعر للشحن الدولي',registrationLink:'اطّلع على تسجيل الشركة',registrationTitle:'سجل شركة Heaven Born',registrationNote:'مقتطف من السجل حُجبت منه البيانات الشخصية. اختر الصورة لتكبيرها.',
      servicesTitle:'خيارات الشحن من الصين',services:[
        ['الشحن البحري بحاوية كاملة أو مشتركة','قارِن بين FCL وLCL وفق الحجم والوزن ونوع الحاوية وموعد الجاهزية، ثم حدّد الميناءين ونقطة التسليم.'],
        ['الشحن الجوي','للطلبيات العاجلة، تحقّق من الوزن المحتسب والقيود على البضاعة والمسارات المتاحة.'],
        ['السكك الحديدية بين الصين وأوروبا','قارِن السكك الحديدية بالشحن البحري بحسب المنشأ والوجهة والبضاعة. راجع المحطات والنقل المتصل بها.'],
        ['التسليم إلى العنوان','حدّد مسؤوليات الاستلام والتخليص والرسوم والضرائب والتسليم النهائي وفق المسار.'],
      ],stepsTitle:'ما الذي نؤكده من التسعير إلى التسليم؟',steps:[
        ['البضاعة ومتطلبات التسليم','اذكر نوع البضاعة وأبعادها ووزنها ومكانها وتاريخ جاهزيتها والوجهة. أضف العنوان والرمز البريدي للتسليم إلى الباب.'],
        ['التكاليف والمسؤوليات','راجع تكاليف المنشأ والنقل الرئيسي وخدمات الوجهة. عند تعدد الموردين، اتفق على مكان الاستلام والمهلة وطريقة التحميل.'],
        ['مواعيد الشحنة','أكد الحجز والمهلة والمغادرة والوصول والتسليم حسب نوع النقل. عند أي تغيير، حدّد المرحلة المتأثرة.'],
      ],routesTitle:'أدلة الشحن حسب الوجهة',routes:['تايلاند','أوروبا','الشرق الأوسط','غرب أفريقيا'],caseTitle:'جدولة حاوية كاملة من يانتيان إلى تايلاند',caseText:'يبدأ المثال من موعد استلام مستودع بانكوك لترتيب سحب الحاوية من ميناء لايم تشابانغ وتسليمها.',caseLink:'اقرأ مثال جدولة حاوية كاملة (بالتايلاندية)',
    },
  },
  th: {
    hero:['ทีมผลิตและส่งออกจากกว่างโจว','DDNZ Global จำหน่ายสินค้าที่ผลิตในจีนให้ผู้นำเข้า ผู้ค้าส่ง และผู้จัดจำหน่าย ทั้งสินค้ารุ่นมาตรฐานและงาน OEM/ODM เราคุยเรื่องรุ่น จำนวน และสเปก แล้วจึงตกลงเรื่องตัวอย่าง การผลิต การตรวจ และการจัดส่ง','ดูทะเบียนและบทบาทของทั้งสองบริษัท','ออเดอร์ถัดไปต้องการซื้ออะไร?','ส่งรุ่นหรือรูปตัวอย่าง จำนวนโดยประมาณ และปลายทาง หากต้องการปรับสินค้า บรรจุภัณฑ์ หรือกำหนดส่ง ให้แจ้งมาด้วย'],
    company:['DDNZ Global เป็นแบรนด์ด้านการผลิตและส่งออกของ DDNZ Global Trade Co., Ltd. จากกว่างโจว เราจำหน่ายรุ่นมาตรฐานแบบขายส่งและรับงาน OEM/ODM ตามประเภทสินค้า','ใบเสนอราคาอิงตลาดปลายทาง จำนวน และสเปก หลังอนุมัติตัวอย่าง DDNZ ประสานการผลิต การตรวจก่อนส่ง และการเตรียมส่งออก','ดูการผลิตและจัดหาสินค้าของ DDNZ','ดูบริการขนส่งของ Heaven Born'],
    manufacturing:{title:'การผลิต งานสั่งทำ และการขายส่งของ DDNZ',intro:'สินค้ารุ่นมาตรฐานเสนอราคาตามรุ่น สเปก และจำนวน สำหรับงานสั่งทำ ให้ตกลงการปรับสเปก จำนวนขั้นต่ำ และตัวอย่างก่อนผลิตจริง',note:'หากมีซัพพลายเออร์อยู่แล้ว สามารถคุยแยกเรื่องตรวจสินค้า รวมสินค้า และส่งมอบเพื่อขนส่งได้',catalog:'ดูสินค้าทั้งหมด',examples:[
      ['อุปกรณ์ครัวเชิงพาณิชย์','เลือกรุ่นจากพื้นที่ ระบบไฟ และปริมาณใช้งาน เครื่องทำน้ำแข็งควรเช็กกำลังผลิต ระบบระบายความร้อน จุดน้ำเข้า และท่อระบาย','ดูอุปกรณ์ครัว'],
      ['เครื่องจักรแปรรูปอาหาร','เริ่มจากวัตถุดิบ ปริมาณต่อรอบ และขั้นตอน เช่น นวด ตัด หรือบด แล้วค่อยยืนยันสเปก กำลังไฟ และอุปกรณ์ที่รวมในราคา','ดูเครื่องจักรแปรรูปอาหาร'],
      ['เคสและอุปกรณ์โทรศัพท์','เลือกตามรุ่นโทรศัพท์และวัสดุ แล้วตกลงสี โลโก้ และบรรจุภัณฑ์ ตอนตรวจสินค้าเทียบความพอดี ช่องเปิด ปุ่ม และผิวงานกับตัวอย่างที่อนุมัติ','ดูเคสโทรศัพท์'],
    ]},
    order:{title:'จากใบเสนอราคาถึงการจัดส่ง',link:'ดูขั้นตอนออเดอร์ทั้งหมด',steps:[
      ['ตกลงรายการในใบเสนอราคา','ยืนยันรุ่น สเปก จำนวน ราคาต่อหน่วย อุปกรณ์ และบรรจุภัณฑ์ รวมถึงค่าใช้จ่ายสำหรับตัวอย่าง งานสั่งทำ และการขนส่ง'],
      ['อนุมัติตัวอย่างและเงื่อนไขผลิต','ตกลงสเปก เครื่องหมาย และบรรจุภัณฑ์ รวมทั้งจุดติดตามผลิตและหลักฐานภาพ วิดีโอ หรือผลทดสอบที่ต้องการ'],
      ['ตรวจตามเกณฑ์ที่ตกลง','ตรวจสินค้าและบรรจุภัณฑ์ตามประเภท หากต้องแก้ไข ให้ตกลงวิธีแก้และรายการตรวจซ้ำ'],
      ['เตรียมส่งมอบเพื่อส่งออก','ตรวจจำนวนกล่อง ขนาด น้ำหนักรวม และเอกสาร หาก HB ดูแลขนส่ง ให้ส่งมอบตามขอบเขตในใบเสนอราคาและเงื่อนไขส่งมอบ'],
    ]},
    evidence:['ภาพการผลิตและตัวอย่างงานส่งออก','ดูและขยายภาพหน้างานผลิต','กว่างโจว–อาบีจาน · งานส่งออกลำโพง'],
    questions:{title:'คำถามก่อนสั่งซื้อ',inspection:'ดูทางเลือกในการตรวจสินค้า',freight:'ดูบริการขนส่งระหว่างประเทศ',items:[
      ['จำนวนขั้นต่ำสำหรับ OEM/ODM คิดอย่างไร?','ขึ้นอยู่กับรุ่นและรายละเอียดที่ปรับ แจ้งจำนวนเป้าหมาย สเปก โลโก้ หรือบรรจุภัณฑ์ เพื่อยืนยันตัวอย่าง ค่าใช้จ่าย และระยะเวลา'],
      ['ขอแค่ตรวจสินค้า รวมสินค้า หรือขนส่งได้ไหม?','ได้ แจ้งที่ตั้งผู้ขาย วันที่สินค้าพร้อม และบริการที่ต้องการ แต่ละงานตกลงขอบเขตแยกได้'],
      ['ตรวจสอบได้อย่างไรว่าใครขายและใครขนส่ง?','ดูข้อมูลทะเบียน DDNZ และ HB ในหน้านี้ บริษัทคู่สัญญาและขอบเขตงานระบุไว้ในใบเสนอราคา สัญญา และเงื่อนไขส่งมอบ'],
    ]},
    hb:{title:'Heaven Born · ขนส่งระหว่างประเทศ',intro:'Heaven Born (HB) เป็นแบรนด์ขนส่งของ Heaven Born International Freight (Guangzhou) Co., Ltd. บริษัทจดทะเบียนที่กว่างโจวในปี 2005 ทีมเริ่มทำงานด้านขนส่งสินค้าตั้งแต่ปี 1997',scope:'เราจัดขนส่งให้ผู้นำเข้า ผู้ซื้อที่รวมสินค้าจากหลายซัพพลายเออร์ และลูกค้าที่มีสินค้าพร้อมแล้ว สำหรับออเดอร์ที่ DDNZ จัดหา ทั้งสองทีมประสานการส่งมอบสินค้าให้ฝ่ายขนส่ง',
      quote:'ขอใบเสนอราคาขนส่งระหว่างประเทศ',registrationLink:'ดูข้อมูลทะเบียนบริษัท',registrationTitle:'ทะเบียนบริษัท Heaven Born',registrationNote:'ภาพทะเบียนปิดข้อมูลส่วนบุคคลแล้ว แตะที่ภาพเพื่อขยาย',
      servicesTitle:'ทางเลือกขนส่งออกจากจีน',services:[
        ['เรือแบบเต็มตู้และรวมตู้','เปรียบเทียบ FCL และ LCL ตามปริมาตร น้ำหนัก ประเภทตู้และวันที่สินค้าพร้อม แล้วระบุท่าและจุดรับส่ง'],
        ['ขนส่งทางอากาศ','งานเร่งให้ตรวจน้ำหนักที่ใช้คิดราคา ข้อจำกัดของสินค้า และเส้นทางที่ให้บริการ'],
        ['รถไฟจีน–ยุโรป','เปรียบเทียบรถไฟกับเรือตามต้นทาง ปลายทาง และสินค้า แล้วตรวจสถานีและรถต่อ'],
        ['ส่งถึงที่อยู่ปลายทาง','ระบุผู้รับผิดชอบการรับสินค้า พิธีการศุลกากร ภาษี และการส่งช่วงสุดท้ายตามเส้นทาง'],
      ],stepsTitle:'สิ่งที่ต้องยืนยันตั้งแต่ขอราคาถึงส่งมอบ',steps:[
        ['สินค้าและจุดส่ง','แจ้งประเภท ขนาด น้ำหนัก จุดรับ วันพร้อมส่ง และปลายทาง พร้อมรหัสไปรษณีย์และที่อยู่หากต้องส่งถึงที่'],
        ['ค่าใช้จ่ายและขอบเขตงาน','ยืนยันค่าใช้จ่ายต้นทาง ค่าขนส่งหลัก และบริการปลายทาง สำหรับหลายผู้ขายให้ตกลงจุดรวมสินค้า วันตัดรอบ และแผนบรรทุก'],
        ['จุดติดตามการขนส่ง','ตรวจการจอง วันตัดรอบ ออกเดินทาง ถึงปลายทาง และส่งมอบตามรูปแบบขนส่ง หากเปลี่ยนแผน ให้ระบุช่วงที่ได้รับผลกระทบ'],
      ],routesTitle:'คู่มือขนส่งตามปลายทาง',routes:['ไทย','ยุโรป','ตะวันออกกลาง','แอฟริกาตะวันตก'],caseTitle:'ตัวอย่างวางแผนตู้เต็มจากเหยียนเถียนมาไทย',caseText:'ไล่เวลาจากรอบรับสินค้าของคลังกรุงเทพฯ ย้อนกลับไปถึงการรับตู้ที่แหลมฉบังและการส่งปลายทาง',caseLink:'อ่านตัวอย่างวางแผนขนส่งเต็มตู้',
    },
  },
  vi: {
    hero:['Sản xuất và xuất khẩu từ Quảng Châu','DDNZ Global cung ứng hàng sản xuất tại Trung Quốc cho nhà nhập khẩu, nhà bán sỉ và nhà phân phối. Với đơn hàng tiêu chuẩn hoặc OEM/ODM, chúng tôi xác nhận mẫu mã, số lượng và thông số trước khi thống nhất mẫu, sản xuất, kiểm hàng và giao vận.','Xem hồ sơ đăng ký và vai trò của hai công ty','Bạn định đặt mua sản phẩm gì tiếp theo?','Gửi mã sản phẩm hoặc ảnh tham khảo, số lượng dự kiến và điểm đến. Nếu cần tùy chỉnh, đóng gói riêng hoặc có hạn giao hàng, hãy ghi rõ.'],
    company:['DDNZ Global là thương hiệu sản xuất và xuất khẩu của DDNZ Global Trade Co., Ltd. Từ Quảng Châu, chúng tôi cung ứng sỉ các mẫu tiêu chuẩn và nhận đơn OEM/ODM tùy nhóm hàng.','Báo giá dựa trên thị trường, cấu hình và số lượng. Sau khi duyệt mẫu, DDNZ phối hợp sản xuất, kiểm hàng trước khi xuất và chuẩn bị giao vận.','Tìm hiểu sản xuất và cung ứng của DDNZ','Tìm hiểu dịch vụ vận chuyển Heaven Born'],
    manufacturing:{title:'Sản xuất, tùy chỉnh và cung ứng sỉ của DDNZ',intro:'Mẫu tiêu chuẩn được báo giá theo mã hàng, cấu hình và số lượng. Với đơn tùy chỉnh, hai bên xác nhận thay đổi khả thi, số lượng tối thiểu và mẫu trước khi sản xuất hàng loạt.',note:'Nếu đã có nhà cung cấp, bạn có thể trao đổi riêng về kiểm hàng, gom hàng và bàn giao để xuất khẩu.',catalog:'Xem tất cả sản phẩm',examples:[
      ['Thiết bị bếp thương mại','Chọn thiết bị theo mặt bằng, nguồn điện và nhu cầu sử dụng. Với máy làm đá, kiểm tra công suất, cách tản nhiệt, cấp nước và thoát nước.','Xem thiết bị bếp'],
      ['Máy chế biến thực phẩm','Dựa vào nguyên liệu, khối lượng mỗi mẻ và công đoạn. Trước khi báo giá máy trộn, máy cắt hay máy xay thịt, kiểm tra thông số, nguồn điện và phụ kiện.','Xem máy chế biến'],
      ['Ốp lưng và phụ kiện điện thoại','Chọn dòng máy và vật liệu, sau đó xác nhận màu, nhãn hiệu và bao bì. Khi kiểm hàng, đối chiếu độ vừa, lỗ khoét, phím bấm và bề mặt với mẫu duyệt.','Xem ốp lưng điện thoại'],
    ]},
    order:{title:'Từ báo giá đến bàn giao lô hàng',link:'Xem toàn bộ quy trình đặt hàng',steps:[
      ['Làm rõ phạm vi báo giá','Chốt mã hàng, cấu hình, số lượng, đơn giá, phụ kiện và bao bì. Thống nhất chi phí mẫu, tùy chỉnh và vận chuyển.'],
      ['Duyệt mẫu và điều kiện sản xuất','Xác nhận thông số, nhãn và bao bì. Thống nhất mốc theo dõi và loại ảnh, video hoặc kết quả thử nghiệm cần lưu.'],
      ['Kiểm hàng theo tiêu chí thống nhất','Đối chiếu hàng và bao bì theo từng nhóm sản phẩm. Nếu cần làm lại, thống nhất cách xử lý và phạm vi kiểm lại.'],
      ['Chuẩn bị bàn giao xuất khẩu','Kiểm số kiện, kích thước, trọng lượng cả bì và chứng từ. Nếu HB vận chuyển, phạm vi bàn giao căn cứ vào báo giá và điều kiện giao hàng.'],
    ]},
    evidence:['Hình ảnh sản xuất và ví dụ giao hàng xuất khẩu','Xem và phóng to ảnh sản xuất','Quảng Châu – Abidjan · Ví dụ xuất khẩu loa'],
    questions:{title:'Những câu hỏi trước khi đặt hàng',inspection:'Xem phương án kiểm hàng',freight:'Xem dịch vụ vận chuyển quốc tế',items:[
      ['Số lượng tối thiểu cho OEM/ODM được tính thế nào?','Tùy mã hàng và phạm vi tùy chỉnh. Hãy nêu số lượng dự kiến và yêu cầu về cấu hình, nhãn hoặc bao bì.'],
      ['Có thể chỉ đặt kiểm hàng, gom hàng hoặc vận chuyển không?','Có. Hãy cho biết vị trí nhà cung cấp, ngày hàng sẵn sàng và dịch vụ cần dùng.'],
      ['Làm sao biết ai cung ứng và ai vận chuyển?','Trang này có hồ sơ đăng ký của DDNZ và HB. Báo giá, hợp đồng và điều kiện giao hàng cho biết bên ký hợp đồng và phạm vi dịch vụ.'],
    ]},
    hb:{title:'Heaven Born · Vận chuyển quốc tế',intro:'Heaven Born (HB) là thương hiệu vận chuyển của Heaven Born International Freight (Guangzhou) Co., Ltd. Công ty đăng ký tại Quảng Châu năm 2005. Đội ngũ bắt đầu làm vận tải hàng hóa từ năm 1997.',scope:'Chúng tôi thu xếp vận chuyển cho nhà nhập khẩu, bên mua cần gom hàng từ nhiều nhà cung cấp và khách đã có hàng. Với đơn hàng do DDNZ cung ứng, hai đội phối hợp bàn giao hàng để vận chuyển.',
      quote:'Yêu cầu báo giá vận chuyển quốc tế',registrationLink:'Xem hồ sơ đăng ký',registrationTitle:'Hồ sơ đăng ký của Heaven Born',registrationNote:'Bản trích đã che dữ liệu cá nhân. Chọn ảnh để phóng to.',
      servicesTitle:'Các phương án vận chuyển từ Trung Quốc',services:[
        ['Đường biển FCL và LCL','So sánh nguyên container với hàng lẻ theo thể tích, trọng lượng, loại container và ngày hàng sẵn sàng. Xác nhận cảng và điểm bàn giao.'],
        ['Đường hàng không','Với hàng gấp, kiểm tra trọng lượng tính cước, hạn chế với mặt hàng và tuyến vận chuyển.'],
        ['Đường sắt Trung Quốc – châu Âu','So sánh đường sắt và đường biển theo nơi đi, nơi đến và loại hàng. Kiểm tra ga và phương án nối chuyến.'],
        ['Giao đến địa chỉ nhận','Thống nhất bên chịu trách nhiệm lấy hàng, thông quan, thuế phí và chặng giao cuối.'],
      ],stepsTitle:'Cần xác nhận gì từ báo giá đến giao hàng?',steps:[
        ['Thông tin hàng và điểm giao','Cung cấp tên hàng, kích thước, trọng lượng, nơi lấy hàng, ngày sẵn sàng và điểm đến. Giao tận nơi cần thêm địa chỉ và mã bưu chính.'],
        ['Chi phí và phạm vi công việc','Chốt chi phí nơi đi, cước chính và dịch vụ ở nơi đến. Nếu có nhiều nhà cung cấp, thống nhất điểm gom, hạn nhận và cách đóng container.'],
        ['Các mốc vận chuyển','Xác nhận đặt chỗ, hạn giao hàng, ngày đi, ngày đến và bàn giao theo phương thức vận chuyển. Khi đổi kế hoạch, xác định chặng bị ảnh hưởng.'],
      ],routesTitle:'Hướng dẫn theo điểm đến',routes:['Thái Lan','Châu Âu','Trung Đông','Tây Phi'],caseTitle:'Ví dụ lên lịch nguyên container từ Diêm Điền đi Thái Lan',caseText:'Ví dụ tính ngược từ giờ nhận của kho Bangkok để lên lịch lấy container ở Laem Chabang và giao đến kho.',caseLink:'Đọc ví dụ lên lịch FCL (tiếng Thái)',
    },
    native:{
      labels:{eyebrow:'Thông tin doanh nghiệp',title:'DDNZ và Heaven Born',intro:'DDNZ phụ trách cung ứng và chuẩn bị xuất khẩu. Heaven Born phụ trách vận chuyển quốc tế theo phạm vi đã thống nhất.',records:'Xem hồ sơ đăng ký của hai công ty',source:'Nguồn: Hệ thống công khai thông tin tín dụng doanh nghiệp quốc gia Trung Quốc. Ảnh chụp ngày 29/09/2026.',note:'Bản trích đã che dữ liệu cá nhân. Bản dịch dùng để tham khảo.',verify:'Mở hệ thống công khai chính thức',instructions:'Tra cứu bằng tên tiếng Trung hoặc mã tín dụng xã hội thống nhất.',contract:'Báo giá và hợp đồng xác định bên ký, thanh toán và phạm vi dịch vụ.'},
      evidence:{caseTitle:'Điều chỉnh cách đóng gói để tăng sức chứa',caseBody:'Trong đơn loa từ Quảng Châu đi Abidjan, DDNZ và kỹ sư nhà máy thiết kế phương án gửi linh kiện để lắp tại điểm đến. Với mẫu loa đầu tiên, một container 40HQ chở được 740 bộ linh kiện thay cho 637 loa nguyên chiếc.',caseLink:'Xem ví dụ xuất khẩu loa',loading:'Bàn giao hàng cho đơn vị vận chuyển',loadingBody:'Ảnh lô phụ kiện điện thoại. Khi bàn giao, nhân viên kiểm tra cửa container và niêm phong.',photos:[['Xưởng thiết bị bếp thương mại','Nhân viên kiểm tra thân tủ cạnh các lô tấm kim loại.'],['Dây chuyền thiết bị lạnh','Nhân viên kiểm tra thiết bị cạnh băng tải con lăn. Hình trích từ video sản xuất.']]},
    },
  },
  ja: {
    hero:['広州から製造・輸出を手配','DDNZ Globalは中国製品を輸入業者、卸売業者、販売代理店に供給しています。既製品の大口仕入れからOEM・ODMまで、型番、数量、仕様を確認し、サンプル、量産、検品、出荷の条件を取り決めます。','会社登記と役割分担を見る','次の仕入れについてお聞かせください','型番か参考写真、概算数量、仕向地をお知らせください。特注仕様、包装、納期のご希望もあわせてお伝えください。'],
    company:['DDNZ GlobalはDDNZ Global Trade Co., Ltd.の製造・輸出ブランドです。広州を拠点に既製品を卸供給し、製品分野に応じてOEM・ODMを受け付けています。','販売先の市場、数量、仕様に基づいて見積もります。サンプル承認後は、DDNZが製造チームと量産、出荷前検品、輸出準備を進めます。','DDNZの製造・供給について','Heaven Bornの輸送サービスを見る'],
    manufacturing:{title:'DDNZの製造・特注・卸供給',intro:'既製品は型番、仕様、数量で見積もります。特注品は変更可能な範囲、最低発注数、サンプルを先に確認してから量産条件を決めます。',note:'仕入先が決まっている場合も、検品、集荷、輸出時の引渡しを個別にご相談いただけます。',catalog:'全製品を見る',examples:[
      ['業務用厨房機器','設置スペース、電源、使用量に合わせて機種を選びます。製氷機では製氷能力、冷却方式、給排水を確認してから見積もります。','厨房機器を見る'],
      ['食品加工機械','原料、1回の処理量、工程を確認します。ミキサー、カッター、ミンサーなどの仕様、電源、付属品を見積もり前に確認します。','食品加工機械を見る'],
      ['スマートフォンケース・アクセサリー','対応機種と素材を選び、色、ロゴ、包装を決めます。量産品は承認サンプルと照らし、装着性、開口部、ボタン、外観を確認します。','スマートフォンケースを見る'],
    ]},
    order:{title:'見積もりから出荷まで',link:'注文の全工程を見る',steps:[
      ['見積もり範囲を確認','型番、仕様、数量、単価、付属品、包装を確認し、サンプル、特注、輸送の費用を取り決めます。'],
      ['サンプルと量産条件を承認','仕様、ロゴ、包装を決め、確認する製造工程や必要な写真、動画、試験記録を取り決めます。'],
      ['取り決めた基準で検品','品目に応じて製品と包装を確認します。手直しが必要なら対応方法と再検品の範囲を決めます。'],
      ['輸出の引渡しを準備','梱包数、寸法、総重量、書類を確認します。HBが輸送を担当する場合は、見積もりと引渡条件に沿って進めます。'],
    ]},
    evidence:['製造現場と輸出事例','製造写真を拡大して見る','広州からアビジャンへ · スピーカーの輸出事例'],
    questions:{title:'発注前によくある質問',inspection:'検品の方法を見る',freight:'国際輸送サービスを見る',items:[
      ['OEM・ODMの最低発注数は？','型番と変更内容によって異なります。希望数量と、仕様、ロゴ、包装の変更の有無をお知らせください。'],
      ['検品、集荷、輸送だけを依頼できますか？','可能です。仕入先の所在地、荷物が用意できる日、必要なサービスをお知らせください。'],
      ['供給会社と輸送会社はどう確認できますか？','このページでDDNZとHBの登記を確認できます。実際の契約当事者とサービス範囲は案件の見積書、契約書、引渡条件をご確認ください。'],
    ]},
    hb:{title:'Heaven Bornの国際貨物輸送',intro:'Heaven Born（HB）はHeaven Born International Freight (Guangzhou) Co., Ltd.の輸送ブランドです。会社は2005年に広州で登記されました。チームは1997年から貨物輸送に携わっています。',scope:'中国から輸入する企業、複数の仕入先から荷物をまとめる企業、すでに商品を調達済みのお客様の国際輸送を手配します。DDNZの供給案件では両チームで貨物の引渡しを調整します。',
      quote:'国際輸送の見積もりを依頼',registrationLink:'会社登記を確認',registrationTitle:'Heaven Bornの会社登記',registrationNote:'個人情報を伏せた登記抜粋です。画像を選択すると拡大できます。',
      servicesTitle:'中国からの輸送方法',services:[
        ['海上輸送（FCL・LCL）','容積、重量、コンテナ種別、出荷可能日をもとに専用コンテナと混載を比較し、出発港・到着港と引渡場所を確認します。'],
        ['航空輸送','急ぎの補充には、課金重量、貨物の制限、選べる路線を確認します。'],
        ['中国–欧州鉄道輸送','発着地と貨物に応じて鉄道と海上を比較し、駅と接続輸送を確認します。'],
        ['指定住所への配送','集荷、通関、関税・税金、最終配送を誰が担当するか路線ごとに確認します。'],
      ],stepsTitle:'見積もりから引渡しまでに確認すること',steps:[
        ['貨物と配送要件','品名、寸法、重量、集荷地、出荷可能日、仕向地をお知らせください。住所配送では住所と郵便番号も確認します。'],
        ['費用と役割分担','出発地費用、主要輸送費、到着地のサービスを確認します。複数社からの集荷では受入場所、締切、積載方法を取り決めます。'],
        ['輸送の節目','輸送方法に応じて予約、搬入締切、出発、到着、最終引渡しを確認します。変更時は影響する区間を確認します。'],
      ],routesTitle:'仕向地別の輸送ガイド',routes:['タイ','欧州','中東','西アフリカ'],caseTitle:'塩田からタイへのFCL輸送計画例',caseText:'バンコク倉庫の搬入枠から逆算し、レムチャバン港でのコンテナ引取りと倉庫への配送を計画する例です。',caseLink:'FCLの計画例を読む（タイ語）',
    },
    native:{
      labels:{eyebrow:'会社情報',title:'DDNZとHeaven Born',intro:'DDNZは供給と輸出準備を担い、Heaven Bornは契約で定めた国際輸送を手配します。',records:'両社の登記情報を見る',source:'出典：中国の国家企業信用情報公示システム。2026年9月29日取得。',note:'個人情報を伏せた登記抜粋です。翻訳は参考用です。',verify:'公式の公示システムを開く',instructions:'中国語の会社名または統一社会信用コードで検索できます。',contract:'契約当事者、支払条件、サービス範囲は見積書と契約書に記載します。'},
      evidence:{caseTitle:'梱包の見直しで積載数を改善',caseBody:'広州からアビジャンへのスピーカー輸出で、DDNZと工場の技術者は現地組立用に部品で出荷する方法を設計しました。初回機種では40HQに完成品637台の代わりに部品740セットを積載できました。',caseLink:'スピーカー輸出事例を見る',loading:'貨物の引渡し現場',loadingBody:'携帯電話アクセサリーの出荷時、コンテナの扉と封印を確認しています。',photos:[['業務用厨房機器の工場','金属板材が並ぶ作業場でキャビネット本体を確認しています。'],['冷凍・冷蔵機器の生産ライン','ローラーコンベヤーのそばで機器を確認しています。製造動画からの1コマです。']]},
    },
  },
  ko: {
    hero:['광저우에서 제조하고 수출합니다','DDNZ Global은 중국산 제품을 수입업체, 도매업체, 유통업체에 공급합니다. 표준 제품과 OEM·ODM 주문 모두 모델, 수량, 사양을 확인한 뒤 샘플, 생산, 검품, 출하 조건을 협의합니다.','회사 등록 정보와 역할 보기','다음에 어떤 제품을 구매할 계획인가요?','모델명 또는 참고 사진, 예상 수량과 목적지를 보내 주세요. 맞춤 사양, 포장 또는 납기 요구사항도 알려 주세요.'],
    company:['DDNZ Global은 DDNZ Global Trade Co., Ltd.의 제조·수출 브랜드입니다. 광저우에서 표준 모델을 도매 공급하며, 품목에 따라 OEM·ODM 주문을 받습니다.','목표 시장, 수량, 구성에 따라 견적을 작성합니다. 샘플을 승인한 뒤에는 DDNZ가 생산팀과 양산, 출하 전 검품, 수출 준비를 조율합니다.','DDNZ 제조·공급 알아보기','Heaven Born 운송 서비스 알아보기'],
    manufacturing:{title:'DDNZ 제조·맞춤 생산·도매 공급',intro:'표준 제품은 모델, 구성, 수량으로 견적을 냅니다. 맞춤 주문은 변경 가능 범위와 최소 주문 수량, 샘플을 확인한 뒤 양산 조건을 정합니다.',note:'이미 공급업체가 정해져 있다면 검품, 집하, 수출 인계를 별도로 협의할 수 있습니다.',catalog:'전체 제품 보기',examples:[
      ['업소용 주방 설비','설치 공간, 전원, 사용량에 맞게 장비를 선택합니다. 제빙기는 생산량, 냉각 방식, 급수 및 배수를 확인합니다.','주방 설비 보기'],
      ['식품 가공 기계','원료, 1회 처리량, 공정에 맞춰 반죽기, 절단기, 분쇄기 등을 선택합니다. 견적 전에 사양, 전원, 부속품을 확인합니다.','식품 가공 기계 보기'],
      ['휴대폰 케이스와 액세서리','호환 기종과 소재를 선택하고 색상, 로고, 포장을 정합니다. 양산품은 승인 샘플과 비교하여 장착 상태, 개구부, 버튼, 외관을 확인합니다.','휴대폰 케이스 보기'],
    ]},
    order:{title:'견적부터 출하까지',link:'전체 주문 절차 보기',steps:[
      ['견적 범위 확인','모델, 구성, 수량, 단가, 부속품, 포장을 확인하고 샘플, 맞춤 생산, 운송 비용을 협의합니다.'],
      ['샘플과 양산 조건 승인','사양, 표시, 포장을 확정하고 생산 확인 시점과 필요한 사진, 동영상, 시험 기록을 정합니다.'],
      ['합의한 기준에 따라 검품','품목에 맞춰 완제품과 포장을 점검합니다. 재작업이 필요하면 처리 방법과 재검품 범위를 합의합니다.'],
      ['수출 인계 준비','상자 수, 치수, 총중량, 문서를 확인합니다. HB가 국제운송을 맡는 주문은 견적과 인도 조건에 따라 인계합니다.'],
    ]},
    evidence:['생산 현장과 실제 수출 사례','생산 사진 확대해서 보기','광저우에서 아비장으로 · 스피커 수출 사례'],
    questions:{title:'주문 전에 자주 묻는 질문',inspection:'검품 옵션 보기',freight:'국제운송 서비스 보기',items:[
      ['OEM·ODM 최소 주문 수량은 어떻게 정하나요?','모델과 변경 범위에 따라 달라집니다. 예상 수량과 구성, 로고, 포장 변경 요구사항을 알려 주세요.'],
      ['검품, 집하 또는 운송만 의뢰할 수 있나요?','가능합니다. 공급업체 위치, 출고 가능일, 필요한 서비스를 알려 주세요.'],
      ['공급업체와 운송 담당 회사를 어떻게 확인하나요?','이 페이지에서 DDNZ와 HB의 등록 정보를 확인할 수 있습니다. 계약 주체와 서비스 범위는 주문별 견적, 계약서와 인도 조건에 명시합니다.'],
    ]},
    hb:{title:'Heaven Born 국제운송',intro:'Heaven Born(HB)은 Heaven Born International Freight (Guangzhou) Co., Ltd.의 운송 브랜드입니다. 회사는 2005년 광저우에서 등록되었으며, 팀은 1997년부터 화물 운송에 종사해 왔습니다.',scope:'중국에서 수입하는 기업, 여러 공급업체의 물량을 모으는 구매팀, 이미 화물을 확보한 고객을 위해 국제운송을 주선합니다. DDNZ 공급 건은 두 팀이 화물 인계를 조율합니다.',
      quote:'국제운송 견적 받기',registrationLink:'회사 등록 정보 보기',registrationTitle:'Heaven Born 회사 등록 정보',registrationNote:'개인정보를 가린 등록 자료입니다. 이미지를 선택하면 확대됩니다.',
      servicesTitle:'중국에서 발송하는 방법',services:[
        ['해상운송 FCL·LCL','부피, 중량, 컨테이너 종류, 출고 가능일을 기준으로 전용 컨테이너와 혼적을 비교하고 출발항, 도착항, 인계 지점을 확인합니다.'],
        ['항공운송','긴급한 재고 보충은 과금 중량, 화물 제한, 이용 가능한 노선을 확인합니다.'],
        ['중국–유럽 철도운송','출발지, 목적지, 화물 조건에 따라 철도와 해상을 비교하고 터미널과 연계 운송을 확인합니다.'],
        ['최종 주소 배송','노선별로 픽업, 통관, 세금 및 최종 배송의 담당을 정합니다.'],
      ],stepsTitle:'견적부터 화물 인계까지 확인할 사항',steps:[
        ['화물과 배송 조건','품명, 치수, 중량, 집화 장소, 출고 가능일, 목적지를 알려 주세요. 주소지 배송은 우편번호와 주소도 필요합니다.'],
        ['비용과 인계 범위','출발지 비용, 본선 운임, 목적지 서비스를 확인합니다. 여러 공급업체의 물량이면 집하 장소, 마감일, 적재 방법을 정합니다.'],
        ['주요 운송 일정','예약, 화물 반입 마감, 출발, 도착, 최종 인계 일정을 운송 방식에 맞춰 확인합니다. 변경 시 영향을 받는 구간을 먼저 확인합니다.'],
      ],routesTitle:'목적지별 운송 안내',routes:['태국','유럽','중동','서아프리카'],caseTitle:'옌톈에서 태국까지 FCL 일정 사례',caseText:'방콕 창고의 수령 시간에서 역산해 람차방항의 컨테이너 반출과 창고 배송을 계획합니다.',caseLink:'FCL 일정 사례 보기(태국어)',
    },
    native:{
      labels:{eyebrow:'회사 정보',title:'DDNZ와 Heaven Born',intro:'DDNZ는 공급 및 수출 준비를 맡고 Heaven Born은 합의한 범위의 국제운송을 담당합니다.',records:'두 회사의 등록 정보 보기',source:'출처: 중국 국가기업신용정보공시시스템. 2026년 9월 29일 캡처.',note:'개인정보를 가린 등록 자료입니다. 번역은 참고용입니다.',verify:'공식 공시 시스템 열기',instructions:'중국어 회사명 또는 통일사회신용코드로 검색할 수 있습니다.',contract:'계약 주체, 결제 조건, 서비스 범위는 견적서와 계약서에 명시합니다.'},
      evidence:{caseTitle:'포장 방식을 바꿔 적재량을 높인 사례',caseBody:'광저우에서 아비장으로 스피커를 수출할 때 DDNZ와 공장 기술팀이 현지 조립용 부품으로 나누어 출하했습니다. 첫 모델의 경우 40HQ 한 대에 완제품 637대 대신 부품 740세트를 적재했습니다.',caseLink:'스피커 수출 사례 보기',loading:'화물 인계 현장',loadingBody:'휴대폰 액세서리 출하 과정에서 컨테이너 문과 봉인을 확인합니다.',photos:[['업소용 주방 설비 작업장','금속 판재가 놓인 작업장에서 캐비닛 본체를 확인합니다.'],['냉장·냉동 설비 생산 라인','작업자가 롤러 컨베이어 옆에서 설비를 점검합니다. 생산 영상의 한 장면입니다.']]},
    },
  },
} as const satisfies Record<RegistrationLocale, Profile>;

export function profileCopy(locale: RegistrationLocale): Profile {
  return aboutProfilesCopy[locale];
}
