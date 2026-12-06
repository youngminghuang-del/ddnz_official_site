import SeaQuoteClosingZh from './SeaQuoteClosingZh';
import CountryRouteCarouselZh from './candidate-markets/CountryRouteCarouselZh';
import { ArrowUpRight, Boxes, ClipboardList, Container, MapPin, PackageCheck, ReceiptText, Route, Ruler, Truck } from 'lucide-react';
import { FreightSectionMark } from './FreightSectionVisual';
import SeaQuoteGuideZh from './SeaQuoteGuideZh';
import { FreightServiceBreadcrumb, FreightServiceIntro } from './FreightServiceIntro';
import { seaServiceFrontCopy } from './seaServiceFrontCopy';
import { FreightServicePhotos, seaCoverPhotoCopy } from './FreightServicePhotos';
import {AfricanCountryLinks, PacificCountryLinks} from './candidate-markets/CandidateRegionLinks';
import {DoorDeliveryLink} from './DoorDeliveryContent';
import { useEffect } from 'react';
import NewFreightEvidence from './NewFreightEvidence';
import ShipmentPreparation from './ShipmentPreparation';
import { freightPrefix, regions, words, type FreightLocale } from './regions';

const media = '/media/freight-20260918/';
export { seaFreightMetadata } from './seaServiceFrontCopy';

/** Pure markup: the same evidence and links are available in pre-rendered HTML. */
export default function SeaFreightContent({ locale }: { locale: FreightLocale }) {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!['fcl-quote-guide', 'fcl-container-guide', 'fcl-carrier-containers', 'choose-freight-service', 'loading-proof-title', 'mixed-loads', 'load-planning', 'freight-destinations', 'rfq-form-section', 'destination-records', 'route-photos'].includes(id)) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, []);
  const t = (zh: string, en: string, es: string) => words(zh, en, es)[locale];
  const prefix = freightPrefix(locale);
  const front = seaServiceFrontCopy[locale];
  const cover = seaCoverPhotoCopy(locale);
  const quote = `${prefix}/get-a-quote/?leadGoal=Freight+Export&source=sea_freight_fieldwork`+
    (locale === 'zh' || locale === 'en' ? '&freightRoute=1&shipmentType=FCL&notes='+encodeURIComponent(locale === 'zh'
      ? '请按起运港、目的港、货好日和箱型比较直航与中转，并分列中国端、海运和目的港费用。'
      : 'Please compare direct and transshipment sailings for the origin, destination, cargo-ready date and container size, with origin, ocean and destination charges itemised.') : '');
  const chapters = locale === 'zh' ? [
    { href: '#fcl-quote-guide', label: '核对整柜运费', icon: ReceiptText },
    { href: '#fcl-container-guide', label: '比较 20GP、40GP 和 40HQ', icon: Container },
    { href: '#loading-proof-title', label: '装柜现场', icon: PackageCheck },
    { href: '#freight-destinations', label: '查看目的地', icon: MapPin },
  ] : [
    { href: '#choose-freight-service', label: t('运输方式', 'Shipping options', 'Opciones de envío') },
    { href: '#loading-proof-title', label: t('装柜现场', 'Loading', 'Carga') },
    { href: '#load-planning', label: t('装载规划', 'Load planning', 'Planificación') },
    { href: '#freight-destinations', label: t('目的地', 'Destinations', 'Destinos') },
  ];
  return <main id="main-content" className={"freight-editorial freight-next freight-service-modern sea-service" + (locale === "zh" ? " freight-visual-zh" : "")}>
    {locale === 'zh' && <link rel="stylesheet" href="/media/freight-20260918/freight-hero-visual.css" precedence="freight-intent" />}
    <FreightServiceIntro locale={locale}
      breadcrumb={<FreightServiceBreadcrumb locale={locale} current={t('海运', 'Sea freight', 'Transporte marítimo')} />}
      eyebrow="FCL"
      title={front.title}
      subtitle={front.intro}
      actions={<>
        <a className="gulf-cta" href={quote}>{t('询整柜运费', 'Request an FCL quote', 'Cotizar un contenedor completo')} ↗</a>
        <a className="gulf-secondary" href={chapters[0].href}>{chapters[0].label} ↓</a>
      </>}
      detail={locale === 'zh' ? <figure className="freight-hero-photograph">
        <img src={`${media}fcl-loading-960.webp`}
          srcSet={`${media}fcl-loading-640.webp 640w, ${media}fcl-loading-960.webp 960w, ${media}fcl-loading-1290.webp 1290w`}
          sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1240px) 52vw, 635px"
          alt="工厂装货区的整柜，柜门打开可见已装货物" fetchPriority="high" width={1290} height={1700} />
        <figcaption><strong>工厂装柜实拍</strong>订舱前请用外箱尺寸、毛重和加固空间核对箱型。</figcaption>
      </figure> : <figure><img src={`${media}factory-container.jpg`} alt={cover.alt} fetchPriority="high" width={1290} height={1700} />
        <figcaption>{cover.caption}</figcaption></figure>}
      chapters={chapters} />
    {locale === 'zh' && <SeaQuoteGuideZh quote={quote} />}
    <section className="freight-wrap freight-section freight-service-primary-section" id="choose-freight-service">
      <p className="freight-kicker">{t("整箱 / 拼箱 / 集货","FCL / LCL / CONSOLIDATION","FCL / LCL / CONSOLIDACIÓN")}</p>
      <h2>{locale === "zh" && <FreightSectionMark icon={Truck} />}{front.choose}</h2>
      <div className="freight-service-ledger">
        {[
          ['#load-planning', 'FCL', t('整柜运输', 'Full container', 'Contenedor completo'), t('为整批货规划装载、船期与交付。', 'Plan loading, sailing and delivery for a full shipment.', 'Planifique la carga, la salida del buque y la entrega del contenedor completo.')],
          [`${prefix}/services/lcl-shipping-from-china/`, 'LCL', t('海运拼箱', 'Less than container load', 'Carga marítima compartida'), t('货量不足一柜？一起核对包装、计费与目的地操作。', 'Less than a full container? Review packing, charges and destination handling.', '¿Su carga no llena un contenedor? Revise el embalaje, los cargos y las operaciones en destino.')],
          [`${prefix}/sourcing-services/consolidation-export/`, 'CONSOLIDATION', t('多供应商集货', 'Multi-supplier consolidation', 'Consolidación de proveedores'), t('几家工厂的货，先收齐、核对，再安排拼箱或整柜。', 'Receive and reconcile several suppliers before arranging LCL or FCL.', 'Coordine la recepción y verificación de mercancía de varios proveedores antes de organizar un envío LCL o FCL.')],
        ].map(([href, label, title, description]) => <a key={label} href={href} className="freight-service-choice group"><span className="service-choice-key text-sm">{label}</span><span className="flex-1"><strong className="text-xl">{title}</strong><span className="mt-1 block leading-7">{description}</span></span><span aria-hidden="true" className="text-2xl group-hover:translate-x-1">↗</span></a>)}
      </div>
    </section>
    <section className="freight-wrap freight-section" id="loading-proof-title">
      <div className="freight-section-heading"><p className="freight-kicker">01 / {t('装柜与收货', 'FROM THE LOADING FLOOR', 'DESDE LA ZONA DE CARGA')}</p><h2>{locale === "zh" && <FreightSectionMark icon={PackageCheck} />}{t('把镜头拉近。\n看货物怎么装。', 'A closer look.\nHow cargo gets loaded.', 'Más de cerca.\nAsí se carga la mercancía.')}</h2><p>{t('进柜、码放、核标。三个现场片段，分别看清装载与收货的实际动作。', 'Loading, positioning and label checks. Three separate field records show the handling behind a shipment.', 'Carga, colocación y etiquetas. Tres registros independientes muestran el manejo de la mercancía.')}</p></div>
      <div className="freight-film-grid">
        {[
          ['loading-01', 'loading-01-poster.jpg', '00:27', t('从柜口，到柜内。', 'From the door, into the container.', 'De la puerta al contenedor.'), t('装柜现场 · 纸箱入柜与码放', 'Loading record · Cartons entering and being positioned', 'Registro de carga · Entrada y colocación de cajas')],
          ['loading-02', 'loading-02-poster.jpg', '00:38', t('另一视角，看搬运。', 'Another view of cargo handling.', 'Otra vista de la manipulación.'), t('装柜现场 · 搬运设备与柜内作业', 'Loading record · Handling equipment and work inside', 'Registro de carga · Equipo y trabajo interior')],
          ['receiving-silent', 'receiving-poster.jpg', '00:36', t('箱号，先对清楚。', 'Check the carton marks first.', 'Primero, revisar las marcas.'), t('收货现场 · 标签与到货件数核对', 'Receiving record · Label and package-count checks', 'Recepción · Revisión de etiquetas y bultos')],
        ].map(([file, poster, duration, title, caption], i) => <figure className="freight-film" key={file}><div className="freight-film-top"><span>0{i + 1} / {duration}</span><span>{t('点击播放', 'PLAY RECORD', 'REPRODUCIR')} ↗</span></div><video controls playsInline muted preload="none" poster={`${media}${poster}`} src={`${media}${file}.mp4`} aria-label={caption} /><figcaption><h3>{title}</h3><p>{caption}</p></figcaption></figure>)}
      </div>
      <div className="freight-questions">
        {[
          [t('整柜还是拼箱，先看什么？', 'FCL or LCL: where do we start?', '¿FCL o LCL: por dónde empezar?'), t('先看单件尺寸、总量、包装、货好时间和交付地址。整柜与拼箱的费用组成、仓库操作和交接环节不同，不能只用一个立方数门槛决定。', 'Start with package dimensions, quantity, packaging, ready date and delivery address. FCL and LCL have different cost components and handling steps; volume alone is not enough.', 'Empezar por medidas, cantidad, embalaje, fecha y dirección. FCL y LCL tienen costes y operaciones distintos; el volumen no basta.')],
          [t('几家供应商的货，能一起出吗？', 'Can goods from several suppliers ship together?', '¿Pueden salir juntos varios proveedores?'), t('先列出每家供应商的位置、货好时间与装箱资料，再确认集货地点和可接受的等待时间。到货不齐、包装差异和需要额外检查的货，分别记录后决定。', 'List supplier locations, ready dates and packing details, then agree the consolidation point and acceptable wait. Record missing cargo, packing differences and inspection needs separately.', 'Indicar ubicaciones, fechas y embalaje; acordar punto de consolidación y espera. Registrar faltantes, diferencias e inspecciones por separado.')],
          [t('到港和到门，报价差在哪里？', 'What changes between port and door quotes?', '¿Qué cambia entre puerto y domicilio?'), t('核对起运端提货、仓储、装柜、运输、目的港处理、清关和派送由谁负责、哪些已包含。目的地税费和特殊操作另列，避免到货后才发现范围不同。', 'Check who handles pickup, storage, loading, transport, destination handling, clearance and delivery—and what is included. List taxes and special handling separately.', 'Confirmar recogida, almacén, carga, transporte, gestión en destino, despacho y reparto, con sus responsables. Separar impuestos y operaciones especiales.')],
        ].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
    </section>
    <div className="freight-wrap"><FreightServicePhotos service="sea" locale={locale} /></div>
    <NewFreightEvidence locale={locale} />
    <ShipmentPreparation locale={locale} />
    <section className="freight-dark" id="mixed-loads"><div className="freight-wrap freight-section">
      <div className="freight-section-heading"><p className="freight-kicker">{t("02 / 拼箱与集货","02 / LCL & CONSOLIDATION","02 / LCL Y CONSOLIDACIÓN")}</p><h2>{locale === "zh" && <FreightSectionMark icon={Boxes} />}{t('不是所有包装，\n都能用同一种装法。', 'Different packages.\nDifferent loading decisions.', 'Distintos embalajes.\nDistintas decisiones de carga.')}</h2><p>{t('纸箱、袋装、托盘和木箱放在一起，要看的不只是总体积。把包装形态和单件尺寸提前说清楚。', 'Cartons, bags, pallets and crates need more than a total-volume figure. Share the packing format and individual dimensions early.', 'Cajas, sacos, palés y cajones requieren algo más que el volumen total. Indicar embalaje y medidas por bulto.')}</p></div>
      <a className="freight-cta" href={`${prefix}/services/lcl-shipping-from-china/#lcl-field-record`}>{t('查看 LCL 混装与托盘加固实拍', 'View LCL mixed loading and pallet securing', 'Ver carga mixta LCL y sujeción de palés')} ↗</a>
    </div></section>
    <section className="freight-wrap freight-section" id="load-planning"><div className="freight-planning-layout"><div><p className="freight-kicker">03 / {t('装载规划', 'LOAD PLANNING', 'PLANIFICACIÓN')}</p><h2>{locale === "zh" && <FreightSectionMark icon={Ruler} />}{t('立方数够，\n不等于装得下。', 'Volume fits.\nDoes the cargo?', 'Cabe el volumen.\n¿Y la mercancía?')}</h2><p className="freight-intro">{t('单箱尺寸、摆放方向和货物组合，都会改变装入数量。先把箱单变成可以讨论的装载方案。', 'Package dimensions, orientation and cargo mix affect what fits. Turn the packing list into a loading plan before dispatch.', 'Medidas, orientación y combinación afectan la capacidad. Convertir la lista de embalaje en un plan antes de salir.')}</p><a className="freight-cta" href={quote}>{t('带着箱单讨论方案', 'Discuss your packing list', 'Consultar mi lista de carga')} ↗</a></div><figure><a href={`${media}load-plan.png`} target="_blank" rel="noreferrer"><img src={`${media}load-plan.webp`} alt={t('40HC装载模拟截图，Item B 需求1000件、模拟装入906件', '40HC simulation: Item B requested 1,000, loaded 906', 'Simulación 40HC: Item B solicitado 1000, cargado 906')} loading="lazy" /></a><figcaption>{t('40HC 装载模拟：Item B 计划 1,000 件，模拟装入 906 件。装载数量需结合箱单与现场条件确认。', '40HC loading simulation: 1,000 units of Item B planned, 906 fitted. Confirm capacity against the packing list and loading conditions.', 'Simulación 40HC: 1000 unidades de Item B previstas, 906 colocadas. Confirmar capacidad según lista de embalaje y condiciones de carga.')}</figcaption></figure></div></section>
    <section className="freight-destination-band" id="freight-destinations"><div className="freight-wrap freight-section"><p className="freight-kicker">04 / {t('下一站，哪里？', 'WHERE NEXT?', '¿PRÓXIMO DESTINO?')}</p><h2>{locale === "zh" && <FreightSectionMark icon={Route} />}{t('选市场，再定路线。', 'Choose the market. Then the route.', 'Primero el mercado. Después la ruta.')}</h2><div className="freight-destination-links">{Object.entries(regions).map(([id, region]) => <a key={id} href={`${prefix}/shipping-from-china-to-${id}/`}><span>{region.name[locale]}</span>{locale === 'zh' ? <span className="freight-market-action">查看路线 <ArrowUpRight size={18} aria-hidden="true" /></span> : <span aria-hidden="true">↗</span>}</a>)}</div><a className="freight-specialist-link" href={`${prefix}/services/dangerous-goods-shipping-from-china/`}>{t('危险品、锂电池等特殊货物 → 查看专项运输与装柜记录', 'Dangerous goods or lithium batteries → Specialist shipping and loading records', 'Mercancías peligrosas o baterías → Transporte especializado y registros')}</a></div></section>
    {locale === "zh" ? <SeaQuoteClosingZh quote={quote} /> :
    <section className="freight-wrap freight-section freight-close" id="rfq-form-section"><p className="freight-kicker">{t("先把细节确认清楚","LET’S GET THE DETAILS RIGHT","CONFIRMEMOS LOS DETALLES")}</p><h2>{t('把这票货，\n具体聊一聊。', 'Let’s talk about\nyour actual cargo.', 'Solicite una cotización de flete')}</h2><p>{t('发来品名、包装尺寸、毛重、供应商地点与目的地。提货、装柜、到港还是到门，我们逐项确认。', 'Send product details, package dimensions, gross weight, supplier location and destination. We will clarify pickup, loading and port or door delivery scope.', 'Envíe el nombre del producto, las dimensiones, el peso bruto, la ubicación del proveedor y el destino. Revisaremos recogida, carga y entrega en puerto o domicilio.')}</p><a className="freight-cta" href={quote}>{t('提交货运需求', 'Discuss your shipment', 'Consultar un envío')} ↗</a><small>{t('DDNZ 协调采购与出口衔接 · 国际货运由华正邦泰执行', 'DDNZ coordinates sourcing and export handover · Freight executed by Heaven Born', 'DDNZ coordina compras y exportación · Transporte por Heaven Born')}</small></section>}
  {locale === "zh" ? <>
   <CountryRouteCarouselZh/>
   <section className="freight-wrap freight-section">
    <AfricanCountryLinks locale={locale}/>
    <div className="mt-4 flex flex-wrap gap-6">
     <a className="underline underline-offset-4" href="/zh-cn/shipping-from-china-to-united-states/">美国海运与内陆交付 ↗</a>
     <a className="underline underline-offset-4" href="/zh-cn/shipping-from-china-to-new-zealand/">新西兰海运 ↗</a>
     <a className="underline underline-offset-4" href="/zh-cn/shipping-from-china-to-sri-lanka/">斯里兰卡科伦坡海运 ↗</a>
    </div>
   </section>
  </> : <PacificCountryLinks locale={locale} />}<DoorDeliveryLink locale={locale} context="services/sea-freight"/></main>;
}
