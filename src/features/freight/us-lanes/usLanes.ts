import type { ChicagoLocale } from '../candidate-markets/chicagoCopy';
import { lanePaths, usLaneLocales, usLaneRoute, usLocalePath } from './routes.mjs';
import { usLaneLocalizedCopy } from './usLaneCopy';
import { usLaneUi } from './usLaneUi';
import { getUsLaneNav } from './laneNav';

export const usLaneParent = '/shipping-from-china-to-united-states/';
export const siteOrigin = 'https://www.ddnzglobal.com';

type Reference = { label: string; href: string };
type Detail = { title: string; body: string; source?: Reference };
type Photo = {
  src: string; width: number; height: number; alt: string; caption: string;
  credit?: { label: string; href: string; license: string; licenseHref: string };
};
type UsLane = {
  path: `/${string}/`; name: string; linkLabel: string; title: string; description: string; h1: string;
  intro: string; mode: 'sea' | 'air'; area: string; destination: string; zipExample: string;
  warehouseNotes: string; photo: Photo; route: string[];
  pickupTitle: string; pickup: Detail[]; pickupLabel: string; pickupDestination: string;
  costTitle: string; costIntro: string; costs: Detail[];
  timingTitle: string; timing: Detail[];
  readyTitle: string; ready: string[]; related: Reference[];
};

const houstonTerminal = (kind: 'bayport' | 'barbours-cut') =>
  `https://porthouston.com/infrastructure/facilities-capabilities/${kind}-container-terminal/`;
const portNy = 'https://www.panynj.gov/port/en/shipping/truck.html';
const laxCargo = 'https://www.lacbffa.org/cpages/lax-air-cargo-directory';
const westPort = 'https://portoflosangeles.org/business/terminals/container';
const lcl: Reference = { label: 'How ocean LCL works', href: '/services/lcl-shipping-from-china/' };

export const usLanes = {
  houston: {
    path: lanePaths.houston,
    name: 'Houston and Texas',
    linkLabel: 'Houston port pickup and Texas warehouse delivery',
    title: 'Shipping from China to Houston | Texas Drayage',
    description: 'Compare China-to-Houston ocean freight, pickup at Bayport or Barbours Cut, and truck delivery to a Texas warehouse. Request a quote by ZIP.',
    h1: 'Shipping from China to Houston and Texas warehouses',
    intro: 'Compare China-to-Houston ocean freight with container drayage from Bayport or Barbours Cut. For a delivered quote, send the receiving ZIP and ask for the Texas truck, chassis and return leg separately.',
    mode: 'sea', area: 'Texas', destination: 'Texas warehouse via Port Houston', zipExample: '77032',
    warehouseNotes: 'Quote ocean freight through Port Houston and warehouse delivery by ZIP separately. Confirm assigned terminal, trucking, chassis, waiting terms and empty return.',
    photo: {
      src: '/images/freight/us-lanes/houston-bayport.webp', width: 1200, height: 800,
      alt: 'Aerial view of Bayport Container Terminal near Houston, with cranes and container stacks',
      caption: 'Bayport Container Terminal near Houston, photographed in 2016.',
      credit: { label: 'formulanone', href: 'https://commons.wikimedia.org/wiki/File:Bayport_Container_Terminal_Aerial_-_Near_Houston_(43373625235).jpg', license: 'CC BY-SA 2.0', licenseHref: 'https://creativecommons.org/licenses/by-sa/2.0/' },
    },
    route: ['China loading port', 'Port Houston', 'Texas receiving ZIP'],
    pickupTitle: 'Confirm the Houston terminal before you book a truck',
    pickup: [
      { title: 'Bayport', body: 'Get the terminal on the arrival notice and send it to your trucker with the container number. Ask for a pickup appointment and an empty-return location before dispatch.', source: { label: 'Bayport terminal', href: houstonTerminal('bayport') } },
      { title: 'Barbours Cut', body: 'If the booking shows Barbours Cut, quote that terminal by name. For a delivery inland, ask whether the quoted truck charge includes chassis time and the return trip to the depot.', source: { label: 'Barbours Cut terminal', href: houstonTerminal('barbours-cut') } },
    ],
    pickupLabel: 'Quote Houston port pickup', pickupDestination: 'Port Houston terminal pickup (Bayport or Barbours Cut)',
    costTitle: 'What belongs on a Houston-to-Texas freight quote?',
    costIntro: 'Give both forwarders the same origin, container type, ready date and receiving ZIP. Ask each to price the same delivery scope.',
    costs: [
      { title: 'Ocean freight to Houston', body: 'Compare the booked loading port, vessel service, box size and destination charges. Mark which costs stop at the terminal.' },
      { title: 'Texas trucking', body: 'Give a full ZIP and expected unloading method. Ask which truck and chassis fees are included and what triggers a waiting charge.' },
      { title: 'Container return', body: 'Confirm the empty depot, free-time limits and whether a second move is charged if the warehouse needs a drop rather than a live unload.' },
    ],
    timingTitle: 'Plan from Houston arrival to Texas delivery',
    timing: [
      { title: 'China cut-off to Houston arrival', body: 'Use the sailing tied to your ready date and loading port. Ask for the expected arrival and assigned Houston terminal on the same quote.', source: { label: 'Port Houston schedules', href: 'https://porthouston.com/toolbox/container-terminals/schedules-arrivals/' } },
      { title: 'Released and available for pickup', body: 'Confirm the cargo release, terminal availability and last free day before reserving a truck. Vessel arrival is only the first milestone.' },
      { title: 'Delivery slot and empty return', body: 'Compare the warehouse’s first receiving slot with the last free day. If the dates do not line up, ask for the cost of an earlier pull and a later delivery.' },
    ],
    readyTitle: 'Send these details for a Texas delivery quote',
    ready: ['Chinese pickup city, ready date and preferred loading port', 'Box size, cargo type and gross weight', 'Texas receiving ZIP, appointment window and unloading method', 'Container number and named terminal if already booked'],
    related: [lcl, { label: 'Chicago rail and Midwest warehouse delivery', href: '/shipping-from-china-to-chicago/' }],
  },
  california: {
    path: lanePaths.california,
    name: 'Los Angeles and Long Beach',
    linkLabel: 'Los Angeles and Long Beach freight to a Southern California warehouse',
    title: 'China to Los Angeles & Long Beach Shipping | DDNZ',
    description: 'Compare FCL terminal pickup and LCL freight-station pickup at Los Angeles and Long Beach. Quote Southern California warehouse delivery by ZIP.',
    h1: 'Shipping from China to Los Angeles and Long Beach',
    intro: 'Shipping from China to Los Angeles or Long Beach? Compare port drayage for a full container with CFS pickup for LCL. Use the same Southern California warehouse ZIP, including for Inland Empire deliveries.',
    mode: 'sea', area: 'Southern California', destination: 'Southern California warehouse via Los Angeles or Long Beach', zipExample: '91761',
    warehouseNotes: 'Compare LA and Long Beach for the same warehouse ZIP. Confirm whether the shipment is FCL terminal pickup or LCL freight-station pickup, and price each delivery leg.',
    photo: {
      src: '/images/freight/united-states/los-angeles-terminal-handling.webp', width: 1120, height: 611,
      alt: 'Ship-to-shore cranes handling containers at the Port of Los Angeles',
      caption: 'Container handling at the Port of Los Angeles, 2021.',
    },
    route: ['China loading port', 'Los Angeles or Long Beach', 'Southern California warehouse'],
    pickupTitle: 'Where will the freight actually be ready for collection?',
    pickup: [
      { title: 'FCL at the ocean terminal', body: 'Use the terminal from the arrival notice, not the metro area on the rate sheet. Ask the trucker to confirm gate access, chassis availability and who books the terminal appointment.', source: { label: 'Los Angeles container terminals', href: westPort } },
      { title: 'LCL at the freight station', body: 'Get the name and address of the CFS where the container will be unloaded. Make sure the quote covers pickup from that warehouse, piece count and delivery equipment for your dock.', source: { label: 'Southern California ocean terminal directory', href: 'https://www.lacbffa.org/cpages/los-angeles-long-beach-ocean-terminals' } },
    ],
    pickupLabel: 'Quote LA / Long Beach pickup', pickupDestination: 'Los Angeles or Long Beach port pickup',
    costTitle: 'Compare both ports to the same warehouse',
    costIntro: 'Use one receiving ZIP and one cargo-ready date. A lower ocean rate can still produce a higher delivered price once the actual pickup point is known.',
    costs: [
      { title: 'Compare like-for-like quotes', body: 'For a full container, ask for the same box size and vessel window. For part loads, give the packed dimensions and weight of each piece and ask which CFS charges are included.' },
      { title: 'Quote the pickup address', body: 'Specify the terminal for FCL or the CFS for LCL. Ask for separate charges for a chassis, dock wait, liftgate or an extra stop only where the shipment needs them.' },
      { title: 'Check the receiving window', body: 'For a warehouse in the Inland Empire, send the exact ZIP and earliest appointment. Confirm whether the driver waits for unloading or leaves the container.' },
    ],
    timingTitle: 'From vessel arrival to your warehouse appointment',
    timing: [
      { title: 'Sailing choice', body: 'Compare sailings to the exact discharge port. Check any transfer and the intended pickup location together before choosing the cheaper rate.' },
      { title: 'Freight availability', body: 'For FCL check terminal release. If the freight is consolidated, ask for the estimated CFS availability date and reconfirm it after the container is unloaded.' },
      { title: 'Southern California receiving', body: 'Ask the local carrier to confirm the warehouse’s receiving slot. If a container will stay at the warehouse, agree when it can be collected and returned.' },
    ],
    readyTitle: 'What to send for an LA or Long Beach quote',
    ready: ['China origin and ready date', 'Container size, or dimensions and weight for each LCL piece', 'Warehouse ZIP and appointment rules', 'Arrival notice, terminal or CFS if known'],
    related: [lcl, { label: 'Compare air freight to LAX for urgent orders', href: '/air-freight-from-china-to-los-angeles/' }],
  },
  newYork: {
    path: lanePaths.newYork,
    name: 'New York and New Jersey',
    linkLabel: 'New York / New Jersey CFS pickup and delivery',
    title: 'China to New York & New Jersey Ocean Freight | DDNZ',
    description: 'Compare New York/New Jersey LCL freight-station pickup, FCL container pickup and warehouse delivery. Check cargo release and request a ZIP-based quote.',
    h1: 'Shipping from China to New York and New Jersey',
    intro: 'Shipping LCL from China to New York or New Jersey? Confirm the CFS pickup address, cargo release and last free day. For FCL, use the terminal on your arrival notice. Request the final truck by warehouse ZIP.',
    mode: 'sea', area: 'New York and New Jersey', destination: 'New York / New Jersey warehouse via Port of New York and New Jersey', zipExample: '07032',
    warehouseNotes: 'Confirm New York/New Jersey terminal or LCL freight station, cargo availability, pickup deadline and delivery to the supplied warehouse ZIP.',
    photo: {
      src: '/images/freight/us-lanes/port-newark-elizabeth.webp', width: 1200, height: 900,
      alt: 'View of Port Newark–Elizabeth Marine Terminal with container cranes and the New York skyline in the distance',
      caption: 'Port Newark–Elizabeth Marine Terminal, photographed in 2014.',
      credit: { label: 'Chattus', href: 'https://commons.wikimedia.org/wiki/File:Port_Newark-Elizabeth_Marine_Terminal.jpg', license: 'CC BY-SA 4.0', licenseHref: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    },
    route: ['China loading port', 'New York / New Jersey port or CFS', 'Receiving address'],
    pickupTitle: 'New Jersey CFS pickup and container terminal release',
    pickup: [
      { title: 'LCL release at the CFS', body: 'Ask the destination agent for the freight station address, release reference, availability and last free day. Confirm the piece count and collect from the released facility once your truck is booked.', source: { label: 'CFS pickup checklist', href: '/blog/china-new-york-new-jersey-lcl-christmas-pickup/' } },
      { title: 'FCL pickup from the assigned terminal', body: 'Send the terminal name and container number to your carrier. Confirm release, the terminal appointment and empty-return instructions. Port Newark, Elizabeth and Bayonne are different pickup locations.', source: { label: 'Port Authority truck information', href: portNy } },
    ],
    pickupLabel: 'Quote NY / NJ freight pickup', pickupDestination: 'New York / New Jersey ocean freight pickup',
    costTitle: 'Separate the destination bill before you compare prices',
    costIntro: 'Ask for a quote to the same handover point. A price to the ocean terminal, a CFS and a receiving dock covers a different amount of work.',
    costs: [
      { title: 'Ocean charges', body: 'For LCL, send carton or pallet dimensions and weight so the consolidator can confirm its billing basis. For FCL, compare the same container size and shipping window.' },
      { title: 'Release and local handling', body: 'Ask which handling and document charges are already included. For LCL, identify the CFS separately and ask when storage starts if the freight is not collected.' },
      { title: 'Final delivery', body: 'Provide the actual receiving ZIP and any delivery appointment or liftgate requirement. Ask the trucker to list possible waiting, appointment or other access charges.' },
    ],
    timingTitle: 'Schedule delivery from the cargo-ready notice',
    timing: [
      { title: 'Book a suitable arrival window', body: 'CMA CGM’s April 2026 CBX guide lists Shanghai to New York at 34 days port to port. Check the actual sailing for your ready date and add the release and local truck legs to your estimate.', source: { label: 'CMA CGM CBX sailing guide', href: 'https://www.cma-cgm.com/assets/public/documents/CBX_2.pdf#page=2' } },
      { title: 'Wait for release confirmation', body: 'For LCL, unloading, sorting and release happen after vessel arrival. Use the destination agent’s availability notice for truck dispatch.' },
      { title: 'Confirm the receiving slot', body: 'Give your warehouse a realistic window when booking delivery. If the available appointment is after the last free day, get the storage or rescheduling cost in writing.' },
    ],
    readyTitle: 'Send these details for New York / New Jersey pickup or delivery',
    ready: ['Origin and cargo-ready date, plus packed dimensions or box size', 'Arrival notice or freight-station reference if the shipment has already sailed', 'Consignee’s ZIP, dock hours and equipment requirements', 'Earliest pickup date and any release or last-free-day details already provided'],
    related: [lcl, { label: 'New York / New Jersey holiday LCL pickup and storage guide', href: '/blog/china-new-york-new-jersey-lcl-christmas-pickup/' }],
  },
  lax: {
    path: lanePaths.lax,
    name: 'Los Angeles air cargo (LAX)',
    linkLabel: 'LAX air cargo and delivery by ZIP',
    title: 'Air Freight from China to Los Angeles (LAX) | DDNZ',
    description: 'Get a China-to-LAX air cargo quote using packed dimensions and weight. Compare airport pickup with delivery to your Southern California ZIP.',
    h1: 'Air freight from China to Los Angeles (LAX)',
    intro: 'Get a China-to-LAX air cargo quote for urgent parts or replenishment. Send packed dimensions, gross weight and the required receiving date. Compare pickup at the LAX cargo warehouse with delivery to your ZIP.',
    mode: 'air', area: 'Los Angeles', destination: 'Southern California warehouse via Los Angeles International Airport (LAX)', zipExample: '90245',
    warehouseNotes: 'Quote air freight from China to LAX and warehouse delivery separately. Confirm chargeable weight basis, cargo acceptance, airline handler and earliest pickup.',
    photo: {
      src: '/images/freight/us-lanes/lax-cargo-aircraft.webp', width: 1200, height: 800,
      alt: 'A Cathay Cargo Boeing 747 freighter photographed at Los Angeles International Airport',
      caption: 'Cathay Cargo aircraft at LAX, August 2026.',
      credit: { label: 'Liam Thompson', href: 'https://commons.wikimedia.org/wiki/File:B-LJG.jpg', license: 'CC BY-SA 4.0', licenseHref: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    },
    route: ['China airport handover', 'LAX cargo warehouse', 'Airport pickup or ZIP delivery'],
    pickupTitle: 'Choose LAX airport pickup or warehouse delivery',
    pickup: [
      { title: 'Collect from the airline handler', body: 'Use the handler named on the arrival or release notice. Confirm the warehouse address, pickup hours, release reference and whether you need to arrange a collection appointment.', source: { label: 'LAX air cargo handler directory', href: laxCargo } },
      { title: 'Book delivery to the receiving ZIP', body: 'Give the receiving hours and exact ZIP. Ask for the earliest truck after release and confirm whether airport handling, final delivery and waiting are listed separately.' },
    ],
    pickupLabel: 'Quote LAX airport pickup', pickupDestination: 'Los Angeles International Airport (LAX) cargo warehouse pickup',
    costTitle: 'How does a China-to-LAX air quote calculate weight?',
    costIntro: 'Use the outer dimensions after packing. The airline or forwarder quotes on the greater of gross and volumetric weight, subject to its rate rules.',
    costs: [
      { title: 'Example carton', body: 'A 60 × 50 × 40 cm carton weighing 14 kg works out to 20 kg volumetric weight at a 6,000 cm³/kg divisor. In this example, price against 20 kg. Confirm the actual divisor and rounding with the quoted service.', source: { label: 'Chargeable-weight guidance', href: 'https://www.maersk.com/logistics-explained/transportation-and-freight/2025/03/10/air-cargo-chargeable-weight' } },
      { title: 'Airport and local charges', body: 'Ask what the air line includes at origin and arrival. Compare like-for-like quotes with airport handling and delivery priced on their own lines.' },
      { title: 'Cargo acceptance before booking', body: 'If the shipment contains batteries, liquids, magnets or temperature-sensitive items, declare that when you enquire. The forwarder can check acceptance and document needs with the airline before you rely on a schedule.' },
    ],
    timingTitle: 'Plan the flight, cargo release and receiving window',
    timing: [
      { title: 'Before departure', body: 'Give the China handover city, earliest ready time and last acceptable arrival. Confirm the actual flight or connection and cargo acceptance before booking.' },
      { title: 'At LAX', body: 'Ask which airline warehouse will release the shipment and when it is expected to be available. Aircraft arrival alone cannot set the truck collection time.', source: { label: 'LAX airport operations overview', href: 'https://www.lawa.org/lawa-our-lax/airport-basics' } },
      { title: 'After release', body: 'Match the handler’s pickup hours to the warehouse receiving window. If delivery is urgent, confirm whether both locations can accept a same-day handover for that shipment.' },
    ],
    readyTitle: 'Send these details for an air freight quote',
    ready: ['China origin city and earliest cargo-ready time', 'Outer dimensions and gross weight per piece', 'Commodity, packaging and any special handling requirement', 'LAX pickup or warehouse ZIP, plus latest acceptable receiving date'],
    related: [{ label: 'General air freight service', href: '/services/air-freight/' }, { label: 'Compare ocean freight to LA / Long Beach', href: '/shipping-from-china-to-los-angeles-long-beach/' }],
  },
} satisfies Record<string, UsLane>;

export type UsLaneId = keyof typeof usLanes;
export const usLaneIds = Object.keys(usLanes) as UsLaneId[];
export const usLanePaths = usLaneIds.map(id => usLanes[id].path);


export function usLaneForPath(path: string): UsLane | undefined {
  const route = usLaneRoute(path);
  return route && usLaneIds.map(id => usLanes[id]).find(item => item.path === route.path);
}

export function usLaneAlternates(path: string) {
  return usLaneLocales.map(locale => ({
    hrefLang: locale === 'zh' ? 'zh-cn' as const : locale,
    href: siteOrigin + usLocalePath(locale, path),
  }));
}

const cards = {
  houston: [
    ['/images/freight/route-photo-stories/door-destination-handoff-384.webp', 4],
    ['/images/freight/route-photo-stories/door-liftgate-unloading-384.webp', 4],
  ],
  california: [
    ['/images/freight/united-states/long-beach-intermodal-transfer.webp', 6],
    ['/images/freight/route-photo-stories/door-carton-count-384.webp', 5],
  ],
  newYork: [
    ['/images/freight/route-photo-stories/sea-carton-label-check-384.webp', 5],
    ['/images/operations/container-loading-forklift-wide-v1.webp', 7],
  ],
  lax: [
    ['/images/operations/carton-cargo-net-restraint-anonymized.webp', 8],
    ['/images/freight/route-photo-stories/door-liftgate-unloading-384.webp', 4],
  ],
} as const satisfies Record<UsLaneId, ReadonlyArray<readonly [string, number]>>;

export function getUsLane(locale: ChicagoLocale, path: string) {
  const route = usLaneRoute(path);
  const id = route && usLaneIds.find(key => usLanes[key].path === route.path);
  if (!id) return undefined;
  const base: UsLane = usLanes[id];
  const ui = usLaneUi[locale];
  const local = locale === 'en' ? undefined : usLaneLocalizedCopy[locale][id];
  const name = getUsLaneNav(locale).find(item => item.id === id)?.label ?? base.name;
  const lane: UsLane = local ? {
    ...base,
    name, linkLabel: name, title: local.title, h1: local.title,
    description: local.description, intro: local.intro,
    destination: name + ' · ' + ui.delivery,
    pickupDestination: name + ' · ' + local.pickup[0],
    pickupLabel: ui.pickup,
    warehouseNotes: local.intro + ' ' + local.costs[1],
    photo: { ...base.photo, alt: ui.captions[usLaneIds.indexOf(id)], caption: ui.captions[usLaneIds.indexOf(id)] },
    route: [ui.start, name, ui.delivery],
    pickupTitle: ui.pickupTitle,
    pickup: base.pickup.map((detail, i) => ({ ...detail, title: local.pickup[i === 0 ? 0 : 2], body: local.pickup[i === 0 ? 1 : 3] })),
    costTitle: ui.cost,
    costIntro: '',
    costs: base.costs.map((detail, i) => ({ ...detail, title: ui.costs[i], body: local.costs[i] })),
    timingTitle: ui.timing,
    timing: base.timing.map((detail, i) => ({ ...detail, title: ui.timingSteps[i], body: local.timing[i] })),
    readyTitle: ui.ready,
    ready: ui.inputs,
  } : base;
  return { id, lane, ui, cards: cards[id].map(([src, caption]) => ({ src, alt: ui.captions[caption] })) };
}
