import type { CountryFreightCopy } from './countryFreightCopy';

export const englishCountryFreight: Partial<Record<string, CountryFreightCopy>> = {
  russia: {
    headline: 'Freight from China to Russia for Moscow warehouse restocking',
    subheadline: 'Restocking a Moscow warehouse from several Chinese suppliers? Compare rail terminal collection and delivery to your dock against the same stock deadline.',
    description: 'Get a China to Russia freight quote for Moscow restocking. Compare rail terminal pickup and warehouse delivery, including local trucking and unloading.',
    arrival: 'Work back from the date your warehouse needs the stock',
    arrivalText: 'Ask when the pallets will be available for collection and when they can actually reach your dock. If your own truck collects from the terminal, include its booking window and local transit in the comparison. Give both providers the same warehouse address and receiving cutoff.',
    preparation: 'Prepare one shipment brief before consolidating orders',
    checks: [
      ['Flag the items that cannot wait for the last supplier', 'List expected pickup dates by factory and quantities by SKU. If a late pallet would hold up fast sellers, ask for a separate price and receiving date for the priority stock.'],
      ['Confirm cargo acceptance before the collection date', 'Share what the products are, their intended use, and the shipment documents with the importer and carrier. Ask them to confirm whether they can accept the shipment through the proposed route.'],
    ],
    equipment: 'What your warehouse needs before the truck reaches the dock',
    equipmentBody: 'Send pallet counts, gross weights, the time slot, and the name of the receiving contact. If the warehouse accepts loose cartons only, ask where the load will be split and confirm who checks the carton count there.',
    faqTitle: 'Moscow stock delivery questions',
    faqs: [
      ['Is the terminal arrival date the date I can collect?', 'Ask for both dates. Confirm the release notification, collection window, and who books the vehicle for the last leg before you confirm a warehouse slot.'],
      ['How do I compare a terminal quote with a warehouse quote?', 'Add terminal pickup, local trucking, unloading, and any storage to the terminal quote. Compare the resulting total and the expected day of receipt at the same address.'],
    ],
    next: 'Compare your Moscow restocking options',
    brief: 'Send the pickup addresses in China, ready dates by supplier, pallet list, and Moscow receiving deadline. Tell us if you have a truck lined up for terminal pickup.',
  },
  turkmenistan: {
    headline: 'Machinery freight from China to Turkmenistan',
    subheadline: 'Receiving equipment in Ashgabat or Türkmenabat? Compare importer pickup with delivery to your site and agree who loads, lifts, and signs for the crate.',
    description: 'Request machinery freight from China to Turkmenistan. Compare importer pickup in Ashgabat with site delivery and ask for lifting and unloading costs.',
    arrival: 'Choose where the machinery crate changes hands',
    arrivalText: 'If the importer sends a vehicle, confirm the handover point and who loads the crate onto it. For a delivery to site, identify where the vehicle must stop and who takes over once the crate comes off the truck.',
    preparation: 'Check the crate, lifting equipment, and gate before booking',
    checks: [
      ['Send the handling sheet for the heaviest crate', 'Include gross weight, dimensions, centre of gravity, lifting points, and any orientation restrictions. Ask the loading and receiving teams to confirm their equipment can handle the same crate.'],
      ['Confirm driver authorisation and site access', 'Have the importer confirm the documents and driver information needed for pickup. For delivery, provide gate clearance, turning space, available lifting equipment, and the receiving window.'],
    ],
    equipment: 'Record the condition of the crate at handover',
    equipmentBody: 'Give both teams the same marked crate drawing. Ask who photographs the packaging and records a damaged seal, missing package, or other exception on the handover document.',
    faqTitle: 'Ashgabat pickup and machinery unloading questions',
    faqs: [
      ['Can the importer collect with their own vehicle?', 'Ask for the pickup location, booking window, and loading equipment. Compare the dimensions and weight of the crate with the truck deck and its rated capacity.'],
      ['Does delivery to our site include moving the machine inside?', 'Confirm the exact handover point. Request separate prices for the last truck leg, waiting, unloading, and any move from the truck to an indoor location.'],
    ],
    next: 'Quote pickup or delivery for an equipment crate',
    brief: 'Share the origin in China, a crate drawing, importer contact, and actual receiving address. Say who can provide a forklift or crane at each handover.',
  },
};
