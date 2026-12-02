import { chineseRegionHandover } from './chineseRegionHandover';
import { englishRegionHandover } from './englishRegionHandover';

const spanishCopy = {
  "central-africa": {
    "title": "Flete de China a África Central para recibir en Camerún",
    "subtitle": "¿Importa maquinaria o repuestos con destino a Yaundé? Compare cuánto cuesta retirar los bultos en Duala y cuánto cuesta recibirlos en su taller o almacén.",
    "description": "Cotice flete de China a África Central hacia Camerún. Compare retiro en Duala y entrega en Yaundé, con transporte terrestre y descarga por separado.",
    "text": {
      "network": "De la entrega en Duala al sitio de recepción en Camerún",
      "routes": "Camerún: dónde asumirá la carga su equipo local",
      "focus": {
        "cameroon": "Si el comprador ya tiene camión, confirme si los bultos estarán disponibles en la terminal o en el almacén de desconsolidación. Para entrega en Yaundé, adjunte los datos de acceso al sitio. Si le proponen Kribi, solicite una cotización separada desde esa terminal."
      },
      "photosTitle": "Embalajes y equipo para recibir maquinaria o repuestos",
      "photoNote": "Fotos de otras operaciones que ilustran cómo preparar y transferir la carga.",
      "photos": {
        "ru-container-origin": {
          "alt": "Contenedor cargado con un montacargas junto a las puertas",
          "caption": "Reserve espacio para sacar los bultos pesados",
          "detail": "Indique cuál es la caja más pesada y por dónde se debe extraer. El receptor puede cotejar esos datos con el espacio de descarga."
        },
        "tm-staged-cargo": {
          "alt": "Cajas de madera y otros bultos en una zona de carga cubierta",
          "caption": "Identifique las cajas antes de trasladarlas",
          "detail": "Use las mismas marcas en el embalaje y en la lista que revisarán el importador y el conductor."
        },
        "ru-unloading-reference": {
          "alt": "Operarios trasladando bultos entre un contenedor y un camión cerrado",
          "caption": "Coordine el equipo de descarga para el último tramo",
          "detail": "Antes de movilizar el camión, confirme quién aportará el equipo y quién supervisará la descarga."
        }
      },
      "heading": "Presupueste el retiro en Duala o la descarga en Yaundé",
      "checks": [
        [
          "Localice el punto de retiro antes de enviar al conductor",
          "Pida la dirección de la terminal o del almacén donde se separará el envío consolidado. Confirme cuándo estará disponible, quién autoriza la salida de los bultos y si el conductor necesita una cita."
        ],
        [
          "Revise si el camión puede llegar con el equipo",
          "Envíe la dirección, el ancho del acceso, el espacio de maniobra y el peso del cajón más pesado. Pida que se coticen por separado el tramo terrestre, el cambio de vehículo si hace falta y la descarga. Para un contenedor completo, aclare quién devuelve el vacío."
        ],
        [
          "Aclare quién confirmará la recepción del pedido",
          "Coteje referencias, número de piezas y nombre del destinatario en la factura, la lista de empaque y el documento de transporte. Pida al agente local que confirme los documentos y pagos aplicables a la carga y defina quién registrará el estado de los embalajes al recibirlos."
        ]
      ],
      "scenarios": [
        {
          "label": "Cotizar retiro en Duala",
          "destination": "Camerún · retiro en Duala",
          "notes": "Solicito una cotización con retiro en Duala por mi transportista. Indiquen la terminal o el almacén de desconsolidación, la liberación, la cita de retiro y los costos locales."
        },
        {
          "label": "Cotizar entrega en Yaundé",
          "destination": "Camerún · entrega en Yaundé",
          "notes": "Solicito entrega hasta la dirección del receptor en Yaundé. Detallen transporte desde el puerto indicado, cambio de vehículo si aplica, espera y descarga. Confirmaré las condiciones de acceso con el receptor."
        }
      ]
    }
  },
  "central-america": {
    "title": "Flete de China a Centroamérica para Panamá y Costa Rica",
    "subtitle": "Si distribuye mercancía en Panamá o Costa Rica, compare las propuestas hasta la dirección de cada comprador. Verifique si el puerto anunciado es el de descarga o una escala.",
    "description": "Cotice flete de China a Centroamérica para Panamá o Costa Rica. Compare puertos de descarga, los gastos locales y el tramo terrestre hasta cada comprador.",
    "text": {
      "network": "Puertos del Pacífico y del Caribe para planificar la distribución",
      "routes": "Elija el puerto según el destino de cada pedido",
      "focus": {
        "panama": "Si recibe cotizaciones vía Balboa y vía Colón o Cristóbal, pida en cada una el puerto y la terminal donde retirará la carga. Si Panamá aparece solo como escala, confirme dónde termina el traslado contratado antes de asignar un camión.",
        "costa-rica": "Al comparar Caldera y Moín, dé a ambos cotizadores el mismo cantón, dirección y ventana de recepción. Sume el transporte desde cada terminal y consulte dónde se separará la carga consolidada si es necesario."
      },
      "photosTitle": "Carga por comprador y comprobación de los bultos al llegar",
      "photoNote": "Fotos de referencia de otras operaciones para ilustrar la preparación y la recepción de los pedidos.",
      "photos": {
        "ph-container-loading": {
          "alt": "Mercancía embalada en un contenedor y montacargas junto a la puerta",
          "caption": "Compare las salidas con el mismo pedido listo",
          "detail": "Use la misma fecha de disponibilidad de la mercancía y los mismos datos de peso y embalaje al solicitar cada propuesta."
        },
        "ar-consolidation": {
          "alt": "Cajas de distintos tamaños apiladas dentro de un contenedor",
          "caption": "Marque las cajas por destinatario",
          "detail": "Si surte a varios compradores, vincule cada bulto al pedido y la dirección de la entrega que le corresponde."
        },
        "ph-receiving-check": {
          "alt": "Persona revisando cajas junto a una báscula de piso",
          "caption": "Coteje los bultos al llegar a su destino",
          "detail": "Acuerde quién cuenta los bultos al recibirlos y quién registra cualquier diferencia en el comprobante de entrega."
        }
      },
      "heading": "Presupueste cada entrega con el mismo lote y la misma dirección",
      "checks": [
        [
          "Exija el puerto de descarga en la propuesta",
          "En Panamá, identifique si el servicio entrega en el país o utiliza un puerto como escala. En Costa Rica, pida que se especifique la terminal correspondiente a Caldera o Moín. Use esos datos para pedir el costo real del tramo terrestre."
        ],
        [
          "Separe los pedidos en origen",
          "Prepare una lista por proveedor en China e indique cuántos bultos corresponden a cada comprador. Si el lote se dividirá al llegar, pida una línea para la clasificación y otra para el traslado de cada partida."
        ],
        [
          "Compare hasta la firma del destinatario",
          "Pida que el precio indique qué incluye en cada etapa, desde la descarga y el retiro hasta la entrega local. Si cambia la terminal, actualice el costo y el plazo propuesto para esa misma dirección antes de elegir."
        ]
      ],
      "scenarios": [
        {
          "label": "Cotizar entrega en Panamá",
          "destination": "Panamá · entrega al destinatario",
          "notes": "Solicito cotización de China a Panamá. Indiquen si el puerto señalado es de descarga o de transbordo y separen transporte internacional, cargos locales y entrega al destinatario."
        },
        {
          "label": "Comparar terminales para un destino en Costa Rica",
          "destination": "Costa Rica · comparación Caldera y Moín",
          "notes": "Solicito comparar las opciones por Caldera y Moín para el mismo destino. Voy a indicar cantón, dirección y horario de recepción. Detallen terminal, cargos de retiro y traslado terrestre."
        }
      ]
    }
  }
} as const;

export function authoredRegionHandover(region: string, locale: string) {
  if (region !== 'central-africa' && region !== 'central-america') return;
  if (locale === 'en') return englishRegionHandover[region];
  if (locale === 'zh') return chineseRegionHandover[region];
  if (locale === 'es') return spanishCopy[region];
}
