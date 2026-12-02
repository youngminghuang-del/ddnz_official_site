import type { HandoverCopy } from './chineseWestAfricaHandover';

export const englishColombiaPanamaHandover: Partial<Record<string, HandoverCopy>> = {
  colombia: {
    title: 'Shipping from China to Colombia for Parts Restocking',
    subtitle: 'Replenishing parts at a Bogotá or Medellín depot? Set a receiving deadline, then compare collecting at the named port terminal with delivery to your warehouse dock.',
    description: 'Quote shipping from China to Colombia for parts restocking. Compare Cartagena terminal pickup with delivery to Bogotá or Medellín, including dock costs.',
    compareTitle: 'Price the shipment against the day parts must be back in stock',
    compareText: 'Give both quote teams the same purchase order and stock deadline. If your haulier collects at the port, add the time and charges to get from release to warehouse receipt. If the forwarder delivers inland, have them price the nominated address and confirm whether the truck waits while your team unloads. Ask for a separate price on critical cartons if waiting for the full order could delay repairs.',
    preparationTitle: 'Build the packing list around your depot’s receiving plan',
    preparationIntro: 'Group cartons by part number and supplier ready date. If a buyer needs a few parts urgently, flag the exact cartons so the quote team can assess a separate shipment without regrouping the whole order.',
    checks: [
      'Send the China pickup addresses, carton dimensions and gross weights. Identify any cases that must stay together because their components are checked in as a set.',
      'Give the depot street address, intake window and loading-bay or gate limits. Name the person who can approve a different vehicle if the original truck cannot reach the dock.',
      'If the plan uses Cartagena, ask the agent to confirm the terminal shown on the arrival notice, when cargo is available for pickup and whether your haulier needs an appointment.',
      'Ask the importer to reconcile the product description, count and consignee across shipment documents. Share the final packing list with the depot before the truck arrives.',
    ],
    arrivalTitle: 'Reserve the dock from the confirmed pickup window',
    arrivalText: 'Have your agent pass the actual pickup window to dispatch, then ask for an updated arrival estimate at the depot. Confirm who counts the priority items first and where to record a shortage. If release moves, update the dock slot and the stock team’s replenishment date together.',
    photosTitle: 'Reference photos for loading, carton identification and depot receipt',
    photos: [
      { file: 'ru-container-origin', width: 760, height: 428, alt: 'Loaded shipping container with a forklift beside its door', caption: 'Confirm how the heavy cases will come out', detail: 'Give the receiving crew the dimensions and gross weight of the largest case before booking a dock.' },
      { file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%', alt: 'Cartons of different sizes stacked inside a shipping container', caption: 'Keep priority parts identifiable inside mixed stock', detail: 'Mark the purchase order and part number on the cartons so the depot can put urgent items into stock first.' },
      { file: 'ru-unloading-reference', width: 760, height: 553, alt: 'Workers transferring packages between a container and a box truck', caption: 'Plan the last vehicle for the depot entrance', detail: 'If the receiving site needs a different truck, ask where the freight would be transferred and who pays for the extra handling.' },
    ],
    quoteTitle: 'Request a price for the handover your stock team needs',
    quoteNotes: 'Please compare port terminal pickup with delivery to our named depot in Colombia. Confirm the Cartagena terminal if proposed, available pickup time, inland costs and the delivery window.',
    options: [
      { label: 'Price pickup at the Colombian terminal', detail: 'Use this if your own haulier will collect. Ask for the collection site and the costs your agent must settle before dispatching a vehicle.', destination: 'Colombia · terminal pickup by our haulier', notes: 'Please quote to the named terminal for collection by our haulier. Confirm the discharge terminal, release contact, pickup window and local handling costs.' },
      { label: 'Price delivery to the Colombia depot', detail: 'Share the exact depot address and when it can put the parts into stock. Include any vehicle access and unloading limits.', destination: 'Colombia · delivery to our parts depot', notes: 'Please quote delivery to our Colombia depot. Itemize collection from the terminal, inland trucking, waiting, transfer if needed and unloading. Confirm where the truck hands over the stock.' },
    ],
  },
  panama: {
    title: 'Shipping from China to Panama for Pickup or Transfer',
    subtitle: 'Splitting a shipment between a Panama buyer and an onward forwarder? Identify who takes custody of each lot and ask for separate scopes before booking.',
    description: 'Get a quote for shipping from China to Panama. Choose local handover or request assessment of an onward leg with a named forwarder and final consignee.',
    compareTitle: 'Use the custody change to define what each quote covers',
    compareText: 'For a local handover, name the consignee in Panama and tell the quote team where that consignee will collect. For an onward shipment, agree where the nominated forwarder takes custody and list the final destination. Ask for each leg and any split handling to be priced separately, subject to the agent checking the route and documents for that cargo.',
    preparationTitle: 'Give the receiving agent written instructions for each lot',
    preparationIntro: 'Use a lot ID on the labels and on the release instructions. Before China loading, specify which lots the Panama buyer receives and which are assigned to a different company for an onward leg.',
    checks: [
      'Read the proposed itinerary for the named discharge terminal and collection site. If Panama appears as a connection, establish whether your cargo will actually be made available there before authorizing a local pickup.',
      'Label the outer packaging with the lot ID and carton count so the receiving agent can separate it without opening individual packages.',
      'Give the local buyer’s receiving contact. For onward cargo, provide the next carrier’s contact, final consignee and delivery country and address.',
      'Ask the receiving agent whether the proposed release, lot split and transfer can be arranged for this cargo. Identify what is required of the importer and the next carrier before pricing an onward movement.',
    ],
    arrivalTitle: 'Release each lot against the named receiver’s instructions',
    arrivalText: 'Ask the receiving agent for the confirmed handover location and time. Have the person collecting verify the lot IDs and sign for the package count. Record any missing or damaged cartons at that handover so the local buyer or next forwarder can resolve the difference before the lot moves again.',
    photosTitle: 'Reference photos for separating and handing over consignments',
    photos: [
      { file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%', alt: 'Crates and secured palletized goods inside a shipping container', caption: 'Put the handover reference on visible packaging', detail: 'Give the agent a loading list that shows where to find each lot assigned to a different receiver.' },
      { file: 'tm-staged-cargo', width: 760, height: 575, alt: 'Wooden crates and packages staged under cover in a work area', caption: 'Separate the lots before the collector arrives', detail: 'Keep the local buyer’s packages apart from the forwarder’s and confirm who pays for staging if the pickups are at different times.' },
      { file: 'ar-receiving-scan', width: 760, height: 1189, focus: 'center 54%', alt: 'Worker using a barcode scanner beside shipping cartons', caption: 'Save the release record by lot', detail: 'Keep the piece count, handover time and collector’s name with the delivery or transfer receipt.' },
    ],
    quoteTitle: 'Quote local collection or ask for the onward leg to be assessed',
    quoteNotes: 'Please confirm the Panama discharge terminal and handover site. Specify local collection by the Panama buyer or a handover to a nominated forwarder for an onward leg.',
    options: [
      { label: 'Price collection by the Panama buyer', detail: 'State who will collect in Panama and the agreed location. Ask when the buyer may collect and what terminal or depot costs are included.', destination: 'Panama · collection by local buyer', notes: 'Please quote shipping to Panama with local collection. Confirm the actual discharge terminal, collection site, release contact and local charges through handover.' },
      { label: 'Assess transfer to the next forwarder', detail: 'Give the receiving forwarder’s details and the final destination. If the load must be split, list the packages assigned to the onward leg.', destination: 'Via Panama · handover to onward forwarder', notes: 'Please assess handover to the nominated forwarder in Panama and the proposed onward movement. Identify the transfer point, required documents and charges for sorting, staging and subsequent carriage.' },
    ],
  },
};
