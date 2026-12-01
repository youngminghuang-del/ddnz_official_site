import type { HandoverCopy } from './chineseWestAfricaHandover';

export const spanishWestAfricaHandover: Partial<Record<string, HandoverCopy>> = {
  'ivory-coast': {
    title: 'Flete de China a Costa de Marfil para entrega en Abiyán',
    subtitle: 'Si importa para reponer inventario, compare cuánto le cuesta retirar el contenedor en Abiyán con su propio transportista y cuánto cuesta recibir la mercancía en su almacén.',
    description: 'Cotice su flete de China a Costa de Marfil. Compare el retiro del contenedor en Abiyán con la entrega en almacén y revise los gastos de descarga.',
    compareTitle: 'Compare las dos cotizaciones hasta el mismo almacén',
    compareText: 'En la opción de retiro, sume por su cuenta el camión local, la descarga y la devolución del contenedor vacío. Pida que la opción con entrega desglose esas mismas partidas. Haga el cálculo para la misma carga y dirección y compruebe en qué momento el almacén podrá disponer de la mercancía.',
    preparationTitle: 'Prepare la reposición y confirme el acceso del camión',
    preparationIntro: 'Antes de reservar, alinee la fecha en que los proveedores chinos tendrán listo el pedido con la ventana de recepción de su almacén en Abiyán.',
    checks: [
      'Envíe una lista por proveedor con referencias, cantidad de cajas o palés y peso bruto. Identifique los artículos que necesita incorporar primero al inventario.',
      'Pida a su importador que coteje factura y lista de empaque, y especifique quién recibirá el aviso de llegada y gestionará la liberación del contenedor.',
      'Comparta la dirección, el horario del muelle, el espacio de maniobra y la capacidad del montacargas. Indique las medidas y el peso del bulto más pesado.',
      'Confirme con el transportista local si puede entrar un camión portacontenedores. Si hace falta descargar fuera y cambiar de vehículo, pida que la cotización lo indique.',
    ],
    arrivalTitle: 'Coordine el retiro con el turno de descarga',
    arrivalText: 'Antes de enviar al conductor, verifique la terminal, la autorización de retiro y la franja de atención. Reserve el turno del almacén solo cuando el transportista confirme la disponibilidad del contenedor. Identifique quién firmará la recepción, dónde se devolverá el vacío y qué tiempo libre aplica a la operación.',
    photosTitle: 'Referencias para preparar la descarga del pedido',
    photos: [
      {
        file: 'ru-container-origin', width: 760, height: 428,
        alt: 'Contenedor con mercancía y un montacargas junto a la puerta',
        caption: 'Revise el bulto más pesado antes del embarque',
        detail: 'Facilite al almacén el peso y las dimensiones del embalaje más difícil de manipular para que pueda asignar un equipo de descarga adecuado.',
      },
      {
        file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%',
        alt: 'Cajas de distintos tamaños apiladas dentro de un contenedor',
        caption: 'Relacione cada caja con su pedido de reposición',
        detail: 'Entregue al encargado de recepción una lista con números de caja y referencias para agilizar el recuento.',
      },
      {
        file: 'ru-unloading-reference', width: 760, height: 553,
        alt: 'Operarios trasladando bultos entre un contenedor y un camión cerrado',
        caption: 'Calcule cómo se hará un cambio de vehículo',
        detail: 'Si su almacén no puede recibir el contenedor, indique dónde se descargaría, qué vehículo haría el tramo final y quién pagaría la manipulación adicional.',
      },
    ],
    quoteTitle: 'Solicite un precio según quién organiza la entrega en Abiyán',
    quoteNotes: 'Necesito comparar el retiro del contenedor en Abiyán con la entrega en mi almacén. Indiquen los gastos de terminal y quién se encarga del transporte local, la descarga y la devolución del vacío.',
    options: [
      {
        label: 'Cotizar retiro en la terminal de Abiyán',
        detail: 'Si ya cuenta con un transportista local, indique quién coordinará el retiro. Pida que le confirmen la terminal y qué cargos debe pagar antes de enviar el camión.',
        destination: 'Costa de Marfil · retiro en la terminal de Abiyán',
        notes: 'Solicito una cotización con retiro por cuenta del consignatario. Indiquen la terminal, el procedimiento de liberación, los cargos aplicables y dónde devolver el contenedor vacío.',
      },
      {
        label: 'Cotizar entrega en mi almacén de Abiyán',
        detail: 'Adjunte el domicilio y las condiciones de acceso y descarga. Así podrá comprobar si ambos precios llegan hasta el mismo punto de recepción.',
        destination: 'Costa de Marfil · entrega en almacén de Abiyán',
        notes: 'Solicito entrega en un almacén de Abiyán. Desglosen el transporte local, la espera, la descarga y la devolución del vacío. Confirmaré el acceso y el turno de recepción con el almacén.',
      },
    ],
  },
  togo: {
    title: 'Flete de China a Togo con entrega o tránsito vía Lomé',
    subtitle: '¿Distribuye un pedido entre clientes de Lomé y compradores de otro país? Identifique los lotes que siguen viaje para cotizar la entrega local y evaluar el transporte transfronterizo por separado.',
    description: 'Cotice flete de China a Togo para recibir en Lomé. Si parte del pedido sigue a otro país, indique el destino final y solicite evaluar el tramo adicional.',
    compareTitle: 'Defina dónde termina el transporte de cada lote',
    compareText: 'Asigne a cada partida un destinatario y una ciudad de entrega. Si la carga queda en Togo, indique quién la recibe en Lomé. Si cruza otra frontera, solicite que la propuesta identifique los puntos de transferencia y separe el coste de cada tramo. Así sabrá si aún debe contratar un operador para completar la entrega.',
    preparationTitle: 'Identifique los lotes antes de consolidarlos en China',
    preparationIntro: 'Para pedidos de varios proveedores, entregue al consolidador una lista de empaque agrupada por destinatario final. Decida con él dónde conviene separar la mercancía antes de cerrar el embarque.',
    checks: [
      'Use códigos visibles en los bultos para distinguir los pedidos destinados a Lomé de los que tienen otro destino. Añada al listado el número de piezas de cada grupo.',
      'Indique quién recogerá la carga local y facilite, para los lotes de tránsito, el país, la ciudad y los datos del importador que recibirá el pedido.',
      'Pida al operador del tramo terrestre que confirme si puede transportar la mercancía por el itinerario previsto y qué documentación necesita revisar antes de aceptar el encargo.',
      'Si hay que dividir el envío después de la llegada, indique qué lote se separará primero y solicite precios para la clasificación, el almacenamiento y la nueva carga.',
    ],
    arrivalTitle: 'Deje constancia de quién recibe cada lote en Lomé',
    arrivalText: 'Cuando cambie el responsable de la carga, coteje los bultos con la lista y anote cualquier diferencia antes de firmar. Para los lotes de tránsito, confirme por escrito quién recoge en Lomé, quién sigue con el recorrido y qué comprobante recibirá usted en el destino final.',
    photosTitle: 'Referencias para separar y entregar pedidos por destinatario',
    photos: [
      {
        file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%',
        alt: 'Cajones de madera y mercancía sujeta a palés dentro de un contenedor',
        caption: 'Identifique los lotes antes de cargar',
        detail: 'Marque los bultos de venta local y los destinados a otros países para que el equipo sepa cómo separarlos al descargar.',
      },
      {
        file: 'tm-staged-cargo', width: 760, height: 575,
        alt: 'Cajones y otros bultos listos en una zona de operaciones cubierta',
        caption: 'Revise el recuento cuando cambie el transportista',
        detail: 'Registre qué bultos recibe el siguiente operador y con quién puede contactar si hay diferencias.',
      },
      {
        file: 'ar-receiving-scan', width: 760, height: 1189, focus: 'center 54%',
        alt: 'Operario usando un lector de códigos de barras junto a varias cajas',
        caption: 'Vincule la recepción con el destinatario final',
        detail: 'Use el código de cada bulto para cotejar las cantidades e identificar quién firmó la entrega.',
      },
    ],
    quoteTitle: 'Indique si la mercancía se queda en Lomé o continúa viaje',
    quoteNotes: 'Quiero confirmar si el precio termina en Lomé o incluye un tramo posterior. Indiquen los datos que necesitan del receptor y qué partes del servicio pueden evaluar de forma separada.',
    options: [
      {
        label: 'Cotizar recepción en Lomé',
        detail: 'Para mercancía destinada a Togo, indique quién recibirá el pedido y en qué punto debe ponerse a su disposición.',
        destination: 'Togo · recepción local en Lomé',
        notes: 'Solicito precio para mercancía que se queda en Togo. Indiquen la terminal, la ubicación de retiro y los gastos de la entrega local en Lomé.',
      },
      {
        label: 'Solicitar una evaluación de tránsito vía Lomé',
        detail: 'Comparta el destino de cada lote y quién se hará cargo del pedido al final. Pida evaluar el recorrido y sus costes antes de reservar.',
        destination: 'Vía Lomé · tránsito a otro país',
        notes: 'Evalúen un tramo de transporte posterior a Lomé. Facilitaré país, ciudad, importador y dirección final. Detallen las transferencias, la documentación por revisar y el comprobante de entrega.',
      },
    ],
  },
};
