export const guatemalaCopy = {
  name: 'Guatemala',
  title: 'Flete marítimo de China a Guatemala',
  searchTitle: 'Flete de China a Guatemala: Puerto Quetzal y entrega',
  description: 'Cotice flete marítimo de China a Guatemala. Compare carga consolidada LCL y contenedor FCL, retiro en Puerto Quetzal o entrega en bodega en la capital.',
  intro: '¿Su agente retira la carga en Puerto Quetzal o necesita recibirla en su bodega en la capital? Compare el flete de un contenedor completo (FCL) o de carga consolidada (LCL) con los gastos de destino y el traslado por carretera por separado.',
  quotes: [
    {
      scope: 'port',
      title: 'Retiro en Puerto Quetzal',
      text: 'Si ya tiene agente aduanero y transporte local, pida el nombre de la terminal o del depósito donde se libera la carga. En LCL, confirme quién paga la desconsolidación y quién avisa que los bultos se pueden retirar.',
      action: 'Cotizar hasta Puerto Quetzal',
      destination: 'Guatemala · Puerto Quetzal (GTPRQ)',
      notes: 'Cotizar retiro en Puerto Quetzal. Detallar flete, terminal o depósito, liberación y gastos de destino. Comparar FCL y carga consolidada LCL si el volumen lo permite.',
    },
    {
      scope: 'warehouse',
      title: 'Entrega en bodega en Ciudad de Guatemala',
      text: 'Indique municipio, zona, dirección y horario de recepción. Si la bodega no recibe un chasis con contenedor, pida comparar la descarga en depósito y un camión local. Aclare quién descarga y quién devuelve el contenedor vacío.',
      action: 'Cotizar hasta mi bodega',
      destination: 'Guatemala · Ciudad de Guatemala (entrega en bodega)',
      notes: 'Cotizar entrega en bodega desde Puerto Quetzal. Separar traslado terrestre, maniobras de descarga y devolución del vacío cuando apliquen. Confirmar municipio, zona, acceso de camión y responsable del despacho.',
    },
  ],
  costs: [
    ['Carga consolidada LCL', 'Para un lote de cajas o tarimas, envíe las medidas exteriores de cada bulto y el peso bruto. Pida que la oferta indique la unidad facturable, el mínimo y el cargo del depósito donde se separa la carga al llegar.'],
    ['Contenedor completo FCL', 'Para un lote que necesita un contenedor exclusivo, pida el precio por equipo de 20 o 40 pies admitido. Compruebe si incluye recogida, carga y sellado, y cuántos días hay para retirar el lleno y devolver el vacío.'],
    ['Fecha de entrega', 'Compare ofertas sobre la misma fecha de carga lista. Pida salida estimada, puerto de transbordo si aplica, llegada y fecha de disponibilidad para el retiro. Si hay entrega a bodega, añada la cita de descarga al cronograma.'],
  ],
  documents: [
    ['Identifique al importador', 'Antes de reservar, confirme con el importador y su agente aduanero el consignatario, el NIT que corresponda y quién tramitará la declaración ante la SAT.'],
    ['Coteje factura y bultos', 'Revise la descripción comercial, cantidades y valor con la factura del proveedor. Use la lista de empaque para cotejar peso y medidas y confirme los datos del conocimiento de embarque antes de emitirlo.'],
    ['Separe los gastos en Guatemala', 'Pida al agente que confirme clasificación arancelaria y permisos según el producto. Defina quién paga tributos, revisión, almacenamiento y transporte terrestre en cada opción.'],
  ],
  faq: [
    ['¿Puedo reunir compras de varios proveedores chinos?', 'Puede solicitar una evaluación de consolidación. Envíe la ciudad, la fecha de disponibilidad y la lista de empaque de cada proveedor para comparar una recogida por etapas con el envío separado del lote urgente.'],
    ['¿Cuánto cuesta el flete de China a Guatemala?', 'Se cotiza según ciudad de recogida, fecha de carga lista, peso, volumen y punto de entrega. Pida dos totales sobre la misma carga y compruebe los gastos que pagaría directamente su agente o transportista en Guatemala.'],
    ['¿La entrega en bodega incluye impuestos?', 'Pida que el alcance indique por escrito quién despacha y paga los tributos. La entrega por carretera y el despacho de importación se evalúan por separado. Si necesita DDP, HB debe evaluar la mercancía, el importador y la dirección para ese embarque.'],
  ],
} as const;
