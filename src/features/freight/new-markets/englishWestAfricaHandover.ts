import type { HandoverCopy } from './chineseWestAfricaHandover';

export const englishWestAfricaHandover: Partial<Record<string, HandoverCopy>> = {
  'ivory-coast': {
    title: 'Shipping from China to Côte d’Ivoire for Abidjan Warehouses',
    subtitle: 'Restocking a distribution warehouse in Abidjan? Compare picking up the container at the terminal with delivery to your receiving dock, including who unloads it and returns the empty container.',
    description: 'Get a shipping quote from China to Côte d’Ivoire. Compare Abidjan terminal pickup and warehouse delivery, with local charges and unloading spelled out.',
    compareTitle: 'Compare both quotes through receipt at your warehouse',
    compareText: 'Use the same shipment, warehouse address and receiving deadline. For terminal pickup, add what your own trucker charges for collection, delivery, waiting and the empty return. Ask the warehouse delivery provider to itemize the same work and say whether unloading is included. That gives you a comparable total and a list of jobs your team still needs to book.',
    preparationTitle: 'Send the quote team your warehouse receiving constraints',
    preparationIntro: 'Start with the replenishment order and the receiving slot. Your warehouse team can identify the vehicle and unloading limits before anyone quotes the delivery.',
    checks: [
      'List the supplier pickup addresses in China, cargo-ready dates, carton or pallet counts and gross weight. Flag the stock your receiving team needs first.',
      'Confirm the dock address, receiving hours, largest vehicle the site can admit and who can sign for the shipment.',
      'Give the forklift capacity and weight of the heaviest piece. If the site needs a smaller truck, ask where the freight could be transferred and price the extra handling.',
      'Ask the local agent to identify the terminal, release contact, collection window and empty return point. Include any applicable storage or waiting charges in the comparison.',
    ],
    arrivalTitle: 'Book the truck once the container is available for collection',
    arrivalText: 'Ask your agent when the container can be released and collected. Then line up the driver, dock appointment and unloading crew. Send the warehouse the packing list before the truck arrives so the receiver can check incoming quantities by SKU and record any shortages or damage on the delivery receipt.',
    photosTitle: 'Reference photos for receiving an inbound container',
    photos: [
      { file: 'ru-container-origin', width: 760, height: 428, alt: 'Loaded shipping container with a forklift beside its door', caption: 'Check the heaviest piece against dock equipment', detail: 'Share the maximum crate dimensions and gross weight with the team unloading the container.' },
      { file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%', alt: 'Cartons of different sizes stacked inside a shipping container', caption: 'Match the cartons to the replenishment order', detail: 'Give the receiver the carton marks and packing list so the goods can be checked into stock.' },
      { file: 'ru-unloading-reference', width: 760, height: 553, alt: 'Workers moving packages between a container and a box truck', caption: 'Plan for sites that need a smaller vehicle', detail: 'If the warehouse cannot accept a container truck, ask where the freight would be transferred and who will handle it.' },
    ],
    quoteTitle: 'Choose how your warehouse will receive the freight',
    quoteNotes: 'Please compare Abidjan terminal pickup with delivery to our warehouse. Itemize collection, trucking, waiting, unloading and empty return. Confirm the terminal and which party arranges each step.',
    options: [
      { label: 'Quote Abidjan terminal pickup', detail: 'Use this option if you have a local trucker. Ask for the release contact, collection window and charges your trucker should allow for.', destination: 'Côte d’Ivoire · Abidjan terminal pickup', notes: 'Please quote to the Abidjan terminal for collection by our trucker. Identify the terminal, release requirements and terminal charges. Confirm the empty return point and any applicable collection deadlines.' },
      { label: 'Quote delivery to an Abidjan warehouse', detail: 'Provide the receiving address, dock hours and unloading equipment. Ask for any transfer to a smaller vehicle to be priced separately.', destination: 'Côte d’Ivoire · Abidjan warehouse delivery', notes: 'Please quote to our Abidjan warehouse, with terminal pickup, delivery, waiting, unloading and empty return listed separately. Confirm vehicle access and the unloading scope.' },
    ],
  },
  togo: {
    title: 'Shipping from China to Togo via Lomé',
    subtitle: 'Collect your goods in Lomé or request a separate assessment for onward transport. Give us the final consignee and delivery city so the quote makes clear where each carrier hands over the cargo.',
    description: 'Request a China to Togo freight quote for pickup in Lomé or onward transit assessment. Confirm the final consignee and cost for each leg.',
    compareTitle: 'Decide where the first transport contract ends',
    compareText: 'If the buyer collects in Togo, name the person or agent who takes custody in Lomé and specify the collection point. If the cargo continues to another country, ask for two costed legs with a named handover between them. Have the local agent check whether the proposed onward route is suitable and what paperwork will be needed before you rely on the onward price.',
    preparationTitle: 'Give each lot a destination before consolidating in China',
    preparationIntro: 'For orders from several suppliers, prepare a lot list showing which packages stay in Togo and which may continue across a border. Use the same lot references on the packages and the paperwork.',
    checks: [
      'Record the supplier, carton or pallet IDs, piece count and gross weight for each lot. Mark which lots the receiving agent may separate.',
      'Name a pickup contact in Lomé for local freight. For onward lots, give the final country, city, consignee and delivery address.',
      'Ask the destination agent which documents must travel with each lot and who will verify the information before any onward movement.',
      'If the lots will split after discharge, request separate prices for sorting, storage and transfer to the onward carrier. Identify who approves a change of plan.',
    ],
    arrivalTitle: 'Record the handover before onward freight leaves Lomé',
    arrivalText: 'Have the receiving agent and onward driver check the lot marks and sign for the pieces they accept. Agree who reports missing cartons or visible damage and who sends proof of delivery to the final consignee. For a local pickup, use the named Lomé collection point as the endpoint on both the quote and the handover record.',
    photosTitle: 'Reference photos for sorting and transferring freight',
    photos: [
      { file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%', alt: 'Crates and secured palletized goods loaded in a shipping container', caption: 'Keep each delivery lot identifiable', detail: 'Mark packages by final destination so the agent can separate local cargo and onward lots without opening the packages.' },
      { file: 'tm-staged-cargo', width: 760, height: 575, alt: 'Crates and packages staged in a covered work area', caption: 'Count the next leg’s cargo before loading', detail: 'Have the two handlers match the staged pieces to the lot list and record who took custody.' },
      { file: 'ar-receiving-scan', width: 760, height: 1189, focus: 'center 54%', alt: 'Worker using a barcode scanner beside cartons', caption: 'Keep a record of what changed hands', detail: 'Save the package IDs and handover record so the final consignee can reconcile what arrives.' },
    ],
    quoteTitle: 'Choose the endpoint for your Lomé quote',
    quoteNotes: 'Please confirm whether the shipment ends at local pickup in Lomé or needs assessment for onward transport. Show the handover point, final consignee and price for each leg.',
    options: [
      { label: 'Quote local pickup in Lomé', detail: 'Use this for goods collected by a buyer or a nominated agent in Togo. Provide their contact details and preferred handover point.', destination: 'Togo · Lomé local pickup', notes: 'Please quote local collection in Lomé. Confirm the destination terminal, release steps, pickup point and local handling charges.' },
      { label: 'Assess onward transport via Lomé', detail: 'Provide the final destination country and city, consignee and delivery address. List which lots continue and which stay in Togo.', destination: 'Via Lomé · onward transport assessment', notes: 'Please assess onward transport after discharge in Lomé. Confirm the feasible route and documents with the local agent. Itemize sorting, handover, onward carriage and final delivery, and name the responsible party for each leg.' },
    ],
  },
};
