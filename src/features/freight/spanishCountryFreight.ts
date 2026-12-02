import type { CountryFreightCopy } from './countryFreightCopy';

export const spanishCountryFreight: Partial<Record<string, CountryFreightCopy>> = {
  russia: {
    headline: 'Flete de China a Rusia para reabastecer su almacén en Moscú',
    subheadline: '¿Compra a varias fábricas chinas? Compare el retiro en una terminal ferroviaria con la entrega al almacén, usando la misma fecha límite de recepción.',
    description: 'Cotice flete de China a Rusia para reponer inventario en Moscú. Compare retiro en terminal y entrega al almacén con transporte local y descarga.',
    arrival: 'Calcule cuándo puede recibir el inventario en Moscú',
    arrivalText: 'Distinga la llegada del tren de la fecha en que podrá retirar la carga. Si su distribuidor recoge en la terminal, sume el tiempo para conseguir un camión y reservar la descarga. Use el mismo domicilio y horario de recepción para comparar la entrega al almacén.',
    preparation: 'Coordine los pedidos según lo que necesita reponer primero',
    checks: [
      ['Separe los productos prioritarios antes de consolidar', 'Agrupe los pallets por proveedor y referencia. Si un pedido se retrasa en China, solicite costo y fecha de llegada para enviar primero los productos que necesita reponer con urgencia.'],
      ['Prepare la recepción de la carga con su equipo local', 'Indique cuántos pallets acepta el almacén por turno y quién firma la entrega. Pida al importador y al transportista que confirmen la documentación aplicable y si pueden recibir la mercancía por la ruta propuesta.'],
    ],
    equipment: 'Datos que necesita el almacén para descargar',
    equipmentBody: 'Envíe la relación de pallets y cajas, peso bruto y hora de recepción. Si el almacén solo recibe cajas sueltas, confirme dónde se abrirá el contenedor y quién verificará el recuento antes de la entrega.',
    faqTitle: 'Preguntas sobre la reposición de inventario en Moscú',
    faqs: [
      ['¿Puedo reservar el camión para el día que llega el tren?', 'Pida la fecha estimada en que la terminal pondrá la carga a disposición y el contacto que avisa de la liberación. Con esa información, confirme el turno de retiro y la recepción en el almacén.'],
      ['¿Qué debo sumar al precio hasta la terminal?', 'Incluya retiro, camión local, descarga y almacenaje si corresponde. Compare el total y la fecha de recepción hasta la misma dirección.'],
    ],
    next: 'Compare dos cotizaciones con la misma fecha de recepción',
    brief: 'Indique los puntos de recogida en China, las fechas por proveedor, la lista de pallets y el último día de recepción en Moscú. Aclare si ya cuenta con un camión para el retiro.',
  },
  turkmenistan: {
    headline: 'Transporte de maquinaria de China a Turkmenistán',
    subheadline: '¿Tiene que recibir equipos en Asjabad o Türkmenabat? Compare el retiro con un vehículo del importador y la entrega en su instalación. Defina quién carga, descarga y firma la recepción.',
    description: 'Cotice transporte de maquinaria de China a Turkmenistán. Compare retiro en Asjabad y entrega en planta, con costos de izaje y descarga por separado.',
    arrival: 'Fije el punto de entrega de la caja de maquinaria',
    arrivalText: 'Para retirar con un vehículo propio, pida la dirección del punto de entrega y confirme quién carga la caja en el camión. Para entrega en su instalación, indique dónde puede detenerse el vehículo y quién recibirá la máquina al bajarla.',
    preparation: 'Compruebe la capacidad de izaje y el acceso al sitio',
    checks: [
      ['Envíe la ficha de la caja más pesada', 'Incluya peso bruto, dimensiones, centro de gravedad, puntos de izaje y restricciones de posición. Confirme con los dos equipos de manejo que pueden levantar la misma caja.'],
      ['Aclare el retiro con el importador y el acceso con el destinatario', 'Pida al importador que confirme la autorización del conductor y los documentos para retirar. Para la entrega en sitio, indique altura del portón, espacio de maniobra y equipo disponible.'],
    ],
    equipment: 'Revise el embalaje en cada entrega',
    equipmentBody: 'Envíe a ambos equipos la misma foto o el mismo plano de la caja. Acuerde quién anotará golpes, precintos dañados o piezas faltantes en el comprobante antes de firmar.',
    faqTitle: 'Preguntas sobre retiro y descarga de maquinaria en Asjabad',
    faqs: [
      ['¿Puede recoger la caja el camión del importador?', 'Compare el peso y las dimensiones de la caja con la capacidad y la plataforma del vehículo. Confirme qué equipo la levantará y a qué hora se puede cargar.'],
      ['¿La entrega incluye llevar la máquina al interior?', 'Defina el lugar exacto donde termina la entrega. Pida precios separados para el tramo local, la espera, la descarga y el movimiento desde el camión hasta el interior si se requiere.'],
    ],
    next: 'Cotice el retiro o la entrega de su equipo',
    brief: 'Facilite la dirección de recogida en China, el plano de la caja, el contacto del importador y la dirección final. Indique quién puede aportar una grúa o un montacargas.',
  },
};
