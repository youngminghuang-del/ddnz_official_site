import type { HandoverCopy } from './chineseWestAfricaHandover';

export const spanishGermanySpainHandover: Partial<Record<string, HandoverCopy>> = {
  germany: {
    title: 'Flete de China a Alemania con carga de varios proveedores',
    subtitle: '¿Recibe en Alemania un pedido de varias fábricas chinas? Compare la recogida en cada fábrica con la entrega de los proveedores en un punto común y confirme qué recibirá su almacén.',
    description: 'Cotice su flete de China a Alemania con varios proveedores. Compare recogidas en fábrica y entrega en un punto común, con recepción final en almacén.',
    compareTitle: 'Compare quién reúne los pedidos antes del embarque',
    compareText: 'Si los proveedores entregan en el mismo punto, pida que cada uno confirme cuándo puede hacerlo y quién firma la entrega. Si necesita que un transportista recoja los pedidos, solicite un desglose por dirección. Compare con el mismo destino en Alemania e indique quién revisará que se recibieron todas las cajas antes de cerrar el embarque.',
    preparationTitle: 'Prepare una lista que vincule las cajas con cada orden de compra',
    preparationIntro: 'Envíe una tabla de proveedores con la persona que libera el pedido, la fecha en que estará listo y el horario de carga. Use el mismo número de orden para marcar el embalaje y registrar su recepción.',
    checks: [
      'Pida a cada fábrica las dimensiones y el peso bruto por pallet. Indique si el embalaje se puede apilar y si hacen falta medios de carga especiales.',
      'Decida con su agente qué sucede si un proveedor llega después del corte. Pida que la propuesta indique el costo de esperar, mantener el pedido en depósito o reprogramar la recogida.',
      'Si la cotización indica Hamburgo, confirme el lugar exacto de retiro y quién toma la carga a partir de ese punto. Facilite el código postal de la dirección final para valorar el trayecto local.',
      'Comparta con el depósito de destino los números de orden, la etiqueta que llevará cada pallet y su horario de recepción. Pregunte si exige separar los pallets por proveedor o por pedido.',
    ],
    arrivalTitle: 'Use el mismo recuento en origen y en el almacén alemán',
    arrivalText: 'Antes de autorizar la carga, pida al punto de consolidación el recuento de bultos recibidos de cada fábrica. Al entregar en Alemania, el almacén puede usar esa misma lista para registrar qué llegó por orden de compra. Si faltan cajas o hay daños visibles, haga constar el número del bulto y la discrepancia al firmar.',
    photosTitle: 'Referencias para identificar y consolidar pedidos de distintas fábricas',
    photos: [
      {
        file: 'tj-pallet-restraint', width: 760, height: 927,
        alt: 'Rines envueltos y asegurados con flejes sobre un pallet',
        caption: 'Declare el peso y la estabilidad de cada pallet',
        detail: 'Pida a los proveedores que indiquen qué unidades son apilables y cuáles deben permanecer separadas.',
      },
      {
        file: 'ru-container-origin', width: 760, height: 428,
        alt: 'Contenedor cargado con un montacargas junto a las puertas',
        caption: 'Revise el recuento de origen antes de cerrar la carga',
        detail: 'Deje constancia de las cajas que llegaron al punto común por cada orden de compra.',
      },
      {
        file: 'tj-forklift-transfer', width: 760, height: 935, focus: 'center 58%',
        alt: 'Montacargas que introduce en un vehículo un pallet sujeto con película',
        caption: 'Comparta las medidas con el almacén que recibe',
        detail: 'Indique las medidas exteriores del pallet y cualquier restricción de manipulación para que el almacén pueda preparar la descarga.',
      },
    ],
    quoteTitle: 'Indique cómo llegarán los pedidos al punto de consolidación',
    quoteNotes: 'Necesito cotizar carga de varias fábricas de China al mismo almacén en Alemania. Comparen recogidas por proveedor y entrega en un punto acordado. Indiquen costos de consolidación y trayecto al código postal final.',
    options: [
      {
        label: 'Cotizar recogida en las fábricas de China',
        detail: 'Facilite las direcciones, contactos y fechas disponibles de cada pedido. Incluya el código postal del almacén alemán para calcular el trayecto completo.',
        destination: 'Alemania · consolidación con recogidas en fábrica',
        notes: 'Solicito cotización con recogida en varias fábricas chinas hasta un almacén en Alemania. Detallen cada recogida, recepción en origen, punto de retiro en destino y entrega final.',
      },
      {
        label: 'Cotizar desde el punto común de entrega en China',
        detail: 'Si los proveedores pueden trasladar la mercancía al mismo punto, pida instrucciones de entrega y confirme cómo se registrará cada orden antes de embarcar.',
        destination: 'Alemania · consolidación desde un punto común en China',
        notes: 'Mis proveedores entregarán en un punto común en China. Indiquen lugar y condiciones de recepción, cómo confirmar los bultos y qué incluye el flete al almacén alemán.',
      },
    ],
  },
  spain: {
    title: 'Transporte marítimo de China a España',
    subtitle: 'Compare transporte marítimo desde China a España en contenedor completo (FCL) o grupaje (LCL). Indique el código postal de entrega para pedir un presupuesto con el transporte hasta el puerto, los gastos en destino y el tramo hasta su almacén. Para Baleares o Canarias, confirme la conexión por separado.',
    description: 'Solicite presupuesto de transporte marítimo de China a España. Compare FCL o grupaje LCL, gastos en puerto y entrega en la península, Baleares o Canarias.',
    compareTitle: 'Compare presupuestos hasta el punto de entrega',
    compareText: 'Si la propuesta prevé la llegada a Valencia, pregunte en qué terminal descarga y dónde se libera la mercancía. Para un destino peninsular, pida el coste hasta su almacén. Si la mercancía va a una isla, confirme si el presupuesto incluye la conexión y dónde se entrega: en el puerto, en un almacén intermedio o en la dirección final.',
    preparationTitle: 'Facilite los datos del tramo que viene después del puerto',
    preparationIntro: 'Indique localidad, código postal y persona que recibe. Si otro operador se hará cargo de la carga, facilite la dirección de entrega al operador y el número de reserva que se usará para identificar el envío.',
    checks: [
      'Pida el nombre exacto de la terminal y el documento que permitirá saber cuándo está lista la carga. Si le proponen Barcelona u otro puerto, pida el presupuesto desde esa terminal hasta la misma dirección de entrega.',
      'Describa el lugar de descarga. Para una dirección sin muelle, indique el acceso, el peso por palé y si dispone de medios para bajarlo del vehículo.',
      'Si la mercancía sigue hacia Baleares o Canarias, facilite el destino insular exacto y solicite al operador que confirme la aceptación y los documentos que debe revisar para esa conexión.',
      'Solicite partidas separadas para retirada, almacenamiento de enlace si hace falta, transporte posterior y entrega al destinatario. Verifique qué cargo cambia si la carga debe esperar al siguiente enlace.',
    ],
    arrivalTitle: 'Sepa quién custodia la carga entre una entrega y la siguiente',
    arrivalText: 'Para una entrega directa, confirme la cita y el contacto que firma por la mercancía. Si una empresa recibe el envío en un punto intermedio, pida un comprobante de entrada con el recuento y acuerde quién coordina su salida. Comunique al destinatario quién confirmará la entrega final y a quién debe avisar si hay diferencias.',
    photosTitle: 'Referencias para preparar el enlace y recibir sin muelle',
    photos: [
      {
        file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%',
        alt: 'Cajas de tamaños distintos apiladas dentro de un contenedor',
        caption: 'Marque los bultos por destino final',
        detail: 'Si una parte del envío sigue viaje, identifíquela en la lista para que el operador pueda separarla al recibir.',
      },
      {
        file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%',
        alt: 'Embalajes de madera y mercancía fijada a palés en un contenedor',
        caption: 'Aclare cómo se trasladará la carga entre operadores',
        detail: 'Indique si los palés deben pasar juntos o si se pueden separar. Incluya las dimensiones exteriores y el peso de cada unidad.',
      },
      {
        file: 'uk-receiving-liftgate', width: 760, height: 456,
        alt: 'Operario con transpaleta y carga sobre la plataforma elevadora trasera de un camión',
        caption: 'Compruebe la descarga en una dirección sin muelle',
        detail: 'Consulte si el vehículo y la plataforma disponibles admiten el peso y las dimensiones de la unidad más grande.',
      },
    ],
    quoteTitle: 'Solicite un presupuesto de transporte marítimo a España',
    quoteNotes: 'Solicito un presupuesto de transporte marítimo de China a España. Indicaré el código postal final y si la mercancía necesita conexión insular. Desglosen el coste hasta el puerto, los gastos en destino y la entrega final.',
    options: [
      {
        label: 'Pedir presupuesto para entrega en la península',
        detail: 'Indique el código postal, el horario de recepción y los medios de descarga. Solicite un desglose de los gastos de terminal y del transporte hasta su almacén.',
        destination: 'España · entrega en dirección peninsular',
        notes: 'Solicito entrega a una dirección en España peninsular. Confirmen terminal de descarga, punto de recogida, transporte local, posibles esperas y condiciones de descarga.',
      },
      {
        label: 'Consultar entrega en Baleares o Canarias',
        detail: 'Indique isla, localidad y destinatario. Pida que el operador confirme si puede evaluar el tramo posterior y quién recibirá el envío antes de ese enlace.',
        destination: 'España · destino insular por evaluar',
        notes: 'Solicito evaluar una conexión hasta una dirección insular. Facilitaré isla, localidad y código postal. Detallen lugar de transferencia, gastos del enlace y los datos que necesitan para confirmar el alcance.',
      },
    ],
  },
};
