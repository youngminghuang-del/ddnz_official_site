import type { HandoverCopy } from './chineseWestAfricaHandover';

export const spanishColombiaPanamaHandover: Partial<Record<string, HandoverCopy>> = {
  colombia: {
    title: 'Flete de China a Colombia para reponer inventario',
    subtitle: '¿Compra mercancía para una bodega en Bogotá o Medellín? Compare el puerto de descarga, el costo del camión y la fecha en que podrá poner el pedido en inventario.',
    description: 'Cotice flete de China a Colombia para Bogotá o Medellín. Compare el puerto de descarga, el transporte terrestre y el costo hasta su bodega.',
    compareTitle: 'Compare las propuestas para la misma bodega en Colombia',
    compareText: 'El mapa ubica SPRC y Contecar en Cartagena. Si le ofrecen descargar en Buenaventura, pida un precio completo desde esa terminal hasta el mismo domicilio, con los gastos de retiro y el viaje en camión desglosados. Compare la fecha prevista de entrega en bodega con su fecha límite de reposición.',
    preparationTitle: 'Indique qué pedidos necesita recibir en Bogotá o Medellín',
    preparationIntro: 'Si varios proveedores chinos tienen fechas distintas, diga qué referencias pueden esperar y cuáles necesita recibir primero. Use el mismo listado cuando compare las propuestas.',
    checks: [
      'Identifique cada pedido de compra en la lista de empaque y anote el número de pallets, las dimensiones y el peso de la unidad más pesada.',
      'Pida al importador que compruebe los datos del consignatario y los documentos aplicables. Indique a quién debe avisar el operador cuando la mercancía esté disponible.',
      'Comparta la dirección de descarga, el horario de la bodega y las restricciones de entrada para vehículos. Indique si recibe el contenedor completo o si requiere la carga en otro camión.',
      'Solicite líneas separadas para retiro, viaje por carretera, espera y descarga. Si se transporta un contenedor completo, confirme dónde se devuelve vacío y quién asume ese costo.',
    ],
    arrivalTitle: 'Coordine el retiro con la cita de su bodega',
    arrivalText: 'Compruebe el puerto y la terminal en el aviso de llegada. Si la descarga es en Cartagena, confirme cuál de las dos terminales figura en los documentos. Antes de movilizar el camión, verifique que la carga ya se pueda retirar y pase a la bodega los datos del vehículo, la hora prevista y el recuento que debe firmar el receptor.',
    photosTitle: 'Referencias para preparar el envío y la recepción en bodega',
    photos: [
      {
        file: 'ru-container-origin', width: 760, height: 428,
        alt: 'Contenedor con mercancía y un montacargas junto a la puerta',
        caption: 'Mida la unidad más difícil de descargar',
        detail: 'Entregue las dimensiones y el peso al equipo receptor para que pueda asignar espacio y equipo antes de la llegada.',
      },
      {
        file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%',
        alt: 'Cajas de distintos tamaños apiladas en un contenedor',
        caption: 'Marque la mercancía que debe entrar primero al inventario',
        detail: 'Relacione las cajas prioritarias con sus pedidos de compra para que el personal de la bodega pueda identificarlas al descargar.',
      },
      {
        file: 'ru-unloading-reference', width: 760, height: 553,
        alt: 'Operarios trasladando bultos entre un contenedor y un camión cerrado',
        caption: 'Prevea la transferencia si el contenedor no entra',
        detail: 'Confirme dónde se haría el cambio de vehículo y agregue la maniobra al costo del traslado hasta la bodega.',
      },
    ],
    quoteTitle: 'Elija retiro en el puerto o entrega en su bodega',
    quoteNotes: 'Necesito cotizar la reposición de inventario en Colombia. Indiquen el puerto y la terminal, los costos de retiro y el precio hasta la bodega. Voy a facilitar el domicilio y la fecha de recepción.',
    options: [
      {
        label: 'Cotizar retiro en puerto colombiano',
        detail: 'Si su empresa ya contrata el camión en Colombia, pida los datos que necesita el conductor para retirar la carga y los costos a cargo del consignatario.',
        destination: 'Colombia · retiro en puerto',
        notes: 'Solicito cotización con retiro por mi transportista. Detallen el puerto, terminal, datos para agendar el retiro y devolución del contenedor vacío si aplica.',
      },
      {
        label: 'Cotizar entrega en Bogotá o Medellín',
        detail: 'Indique la ciudad y la dirección precisas, el horario de recepción y el acceso para el vehículo. Pida fecha prevista y cargos hasta el lugar donde firma su equipo.',
        destination: 'Colombia · entrega en bodega de Bogotá o Medellín',
        notes: 'Solicito entrega en bodega en Colombia. Confirmaré si el destino es Bogotá o Medellín y la dirección. Desglosen traslado, espera, descarga y devolución del vacío si aplica.',
      },
    ],
  },
  panama: {
    title: 'Flete de China a Panamá con entrega local o en Colón',
    subtitle: '¿El pedido se queda en Ciudad de Panamá o pasa a un operador en Colón? Defina quién firma la recepción y cotice el transporte hasta ese punto.',
    description: 'Cotice flete de China a Panamá para entrega local o entrega a un operador en Colón. Confirme la terminal y qué sucede con los lotes que siguen viaje.',
    compareTitle: 'Defina dónde termina el servicio antes de comparar precios',
    compareText: 'Pida que la propuesta identifique el puerto de descarga y la terminal. Balboa puede figurar en una opción por el Pacífico. Si le proponen Colón, confirme el nombre de la terminal y si allí se entrega la carga o solo cambia de buque. Para una distribución posterior, pregunte qué operador asume los bultos cuando acaba el servicio contratado.',
    preparationTitle: 'Prepare un listado para el receptor de cada lote',
    preparationIntro: 'Si compra a varias fábricas en China, asigne a cada bulto su número de pedido, receptor y punto de entrega. Decida con el operador dónde se podrá separar la parte que sigue viaje.',
    checks: [
      'Para una entrega local, comparta la dirección exacta y el contacto que recibe en Ciudad de Panamá. Indique si todo el pedido se entrega en una sola cita.',
      'Si la entrega termina en un almacén de Colón, identifique el operador y su referencia de recepción. Envíe las cantidades que debe recibir, separar o entregar para un tramo posterior.',
      'Si algún lote saldrá de Panamá, indique el destino real y el responsable del siguiente tramo. Pida al operador que confirme si puede aceptar la carga y qué documentación necesita revisar.',
      'Separe en el presupuesto las maniobras de terminal y el traslado al punto de entrega. Si el almacén debe clasificar lotes o guardarlos hasta el siguiente retiro, pida un precio para cada operación.',
    ],
    arrivalTitle: 'Documente el momento en que cambia el responsable',
    arrivalText: 'Al entregar en Panamá, coteje el número de bultos con la lista y registre cualquier diferencia antes de firmar. Si un operador en Colón recibe los lotes, pida un comprobante por cada partida que toma a su cargo. Para la mercancía que continúa, acuerde quién autoriza el retiro posterior y quién confirmará la recepción final.',
    photosTitle: 'Referencias para preparar y transferir lotes por separado',
    photos: [
      {
        file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%',
        alt: 'Cajas de madera y mercancía sujeta a pallets dentro de un contenedor',
        caption: 'Identifique los lotes antes de cargar',
        detail: 'Distinga en el embalaje qué mercancía se entrega en Panamá y qué bultos debe recibir otro operador.',
      },
      {
        file: 'tm-staged-cargo', width: 760, height: 575,
        alt: 'Cajas de madera y otros bultos en una zona de trabajo cubierta',
        caption: 'Asigne un lugar para los lotes pendientes de retiro',
        detail: 'Coordine con el almacén qué lotes quedan listos para el siguiente vehículo y cuáles deben mantenerse separados.',
      },
      {
        file: 'ar-receiving-scan', width: 760, height: 1189, focus: 'center 54%',
        alt: 'Operario revisando el código de una caja con un lector manual',
        caption: 'Vincule cada comprobante con su pedido',
        detail: 'Use el código del bulto o el número de pedido para identificar quién recibió la partida y en qué punto.',
      },
    ],
    quoteTitle: 'Solicite precio para el punto de entrega en Panamá',
    quoteNotes: 'Necesito definir dónde termina el flete a Panamá. Confirmen la terminal y coticen hasta la dirección del receptor local o hasta el operador que recibirá en Colón, según corresponda.',
    options: [
      {
        label: 'Cotizar entrega local en Ciudad de Panamá',
        detail: 'Indique el domicilio y la persona que firmará la recepción. Pida que la propuesta incluya el tramo entre la terminal indicada y ese domicilio.',
        destination: 'Panamá · entrega local en Ciudad de Panamá',
        notes: 'Solicito precio para entrega en Ciudad de Panamá. Indiquen puerto de descarga, terminal y costo de transporte hasta el domicilio que facilitaré.',
      },
      {
        label: 'Cotizar entrega a mi operador en Colón',
        detail: 'Identifique al operador y los lotes que debe recibir. Si necesita clasificación, almacenamiento o coordinación de una salida posterior, solicite esos servicios por separado.',
        destination: 'Panamá · entrega a operador en Colón',
        notes: 'Solicito entrega al operador que indicaré en Colón. Precisen la terminal y el costo del traslado, la recepción por lotes y los servicios de almacén aplicables. Evaluar por separado cualquier transporte posterior.',
      },
    ],
  },
};
