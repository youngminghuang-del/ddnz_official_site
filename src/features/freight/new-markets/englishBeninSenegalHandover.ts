import type { HandoverCopy } from './chineseWestAfricaHandover';

export const englishBeninSenegalHandover: Partial<Record<string, HandoverCopy>> = {
  benin: {
    title: 'Shipping from China to Benin for a Store Rollout',
    subtitle: 'Opening stores or updating displays in Cotonou? Price the first set for the site that is ready, then quote the rest of the fixtures against the warehouse’s receiving schedule.',
    description: 'Get a shipping quote from China to Benin for store fixtures. Plan the first display set and the remaining rollout order for receipt in Cotonou.',
    compareTitle: 'Match shipment size to the sites that are ready',
    compareText: 'If one shop needs its display fixtures ahead of the rest, ask what it would cost to send that complete set to Cotonou first. For a single rollout shipment, ask how much supplier stock can be combined and when the receiving warehouse can take it. Compare the combined cost of both deliveries with the cost of holding the first site’s fixtures until the larger order is ready.',
    preparationTitle: 'Keep matching fixtures and fittings on the same packing list',
    preparationIntro: 'Have the supplier identify the base units, shelves, fittings and hardware needed to build one complete display. Mark those packages as a set while leaving later orders identifiable by site.',
    checks: [
      'Give each supplier the same store and set codes. Put those codes on the outer cartons and show the box count for each set in the packing list.',
      'List the inspection date or opening target for the first store. If the later shipment is timed to a warehouse slot, give that date separately.',
      'For receipt in Cotonou, identify who will collect after release and who will check set completeness. If there is a truck-to-truck transfer, ask where packages will be counted.',
      'For the rollout stock, give the depot’s pallet capacity, maximum vehicle size and route from the dock to the storage area. Ask for sorting or temporary storage to be priced only if the plan needs it.',
    ],
    arrivalTitle: 'Check the first set before committing the remaining shipment',
    arrivalText: 'Have the site lead confirm which cartons arrived and whether the full fixture set can be assembled. Give the buyer a chance to resolve missing pieces or a changed order with the factory before the remaining stock is packed. For a consolidated order, ask the depot to sign off quantities by site before dispatching any of the sets.',
    photosTitle: 'Reference photos for packing a complete set and receiving rollout stock',
    photos: [
      { file: 'ru-container-origin', width: 760, height: 428, alt: 'Loaded shipping container with a forklift beside its door', caption: 'Plan how the longest packages will be unloaded', detail: 'Give the warehouse the dimensions and weight of long shelf or counter packages before assigning a vehicle.' },
      { file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%', alt: 'Cartons of different sizes stacked inside a shipping container', caption: 'Match fittings and fixtures to the same set', detail: 'Make the site code and package number visible so the receiver can find the hardware for each display.' },
      { file: 'ru-unloading-reference', width: 760, height: 553, alt: 'Workers transferring packages between a container and an enclosed truck', caption: 'Count the set again when the vehicle changes', detail: 'Record which packages are moving to the next truck and which will stay at the depot.' },
    ],
    quoteTitle: 'Quote the first display set or the full rollout order',
    quoteNotes: 'Please assess freight from China to Cotonou for a store rollout. Price the first complete display set and the remaining order separately, using the size, ready date and receiving address for each.',
    options: [
      { label: 'Quote the first display set for Cotonou', detail: 'Send the crate and carton list for the first site, the supplier ready date and the day the site can receive it.', destination: 'Benin · first display set in Cotonou', notes: 'Please quote the first complete display set from China to Cotonou. Confirm the proposed transport, delivery point and local receiving charges against the site’s intake date.' },
      { label: 'Quote the rollout order to our Cotonou warehouse', detail: 'Share fixture counts by store and give the depot’s receiving address, dock hours and capacity.', destination: 'Benin · fixture rollout stock to Cotonou depot', notes: 'Please quote the rollout order from China to our Cotonou warehouse. Itemize supplier collection, consolidation, destination handling, depot delivery and any requested sorting or storage.' },
    ],
  },
  senegal: {
    title: 'Shipping from China to Senegal for Parts and Stock',
    subtitle: 'Need a replacement part in Dakar before the full stock order? Get a separate express quote for the urgent package and a freight proposal for the remaining cartons.',
    description: 'Quote shipping from China to Senegal for an urgent part and regular stock. Compare express assessment and planned freight to separate Dakar handovers.',
    compareTitle: 'Separate the repair deadline from the stock schedule',
    compareText: 'Start with the part that must reach the technician and the date the repair team can receive it. Ask the express provider whether the packaged item is eligible and what the quote covers through handover. Set a separate arrival plan for regular stock and include the receiving warehouse’s release, collection and unloading arrangements in that proposal.',
    preparationTitle: 'Send one set of shipping details for each order',
    preparationIntro: 'Give the urgent package its own reference and delivery contact, then record stock quantities and destination requirements on a separate shipment list.',
    checks: [
      'For the repair part, provide its actual description, declared value, packed dimensions and gross weight. Ask the provider to confirm the service scope for those details.',
      'Confirm the technician’s address and receiving hours. Ask the express provider which check or local collection step could affect the delivery estimate.',
      'For regular stock, share the ready date, package marks and weights. Ask the forwarder to identify the Dakar discharge terminal or collection point and who will notify your trucker that the cargo can be collected.',
      'Give the warehouse its appointment and unloading details. Confirm who records the carton count and who handles any discrepancy between the purchase order and the received stock.',
    ],
    arrivalTitle: 'Confirm which team receives which shipment in Dakar',
    arrivalText: 'Send the express reference only to the people waiting for the repair part and ask them to confirm receipt. Give the stock team a separate release notice, pickup point and packing list. Align the warehouse truck with that notice and use the signed receiving record to close the stock order.',
    photosTitle: 'Reference photos for keeping urgent packages separate from stock',
    photos: [
      { file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%', alt: 'Crates and secured palletized goods inside a shipping container', caption: 'Identify packages assigned to the stock shipment', detail: 'Put pallet and carton IDs on the loading list so the importer knows which packages will come with regular freight.' },
      { file: 'tm-staged-cargo', width: 760, height: 575, alt: 'Wooden crates and packages staged under cover in a work area', caption: 'Check the urgent package before separate collection', detail: 'Set it apart from the crates awaiting the main shipment and verify the gross weight on its shipping instructions.' },
      { file: 'ar-receiving-scan', width: 760, height: 1189, focus: 'center 54%', alt: 'Worker using a barcode scanner beside shipping cartons', caption: 'Record which order each received package belongs to', detail: 'Keep the signed record for the urgent delivery separate from the warehouse’s carton count.' },
    ],
    quoteTitle: 'Choose the Dakar shipment you need to price',
    quoteNotes: 'Please assess a separate urgent repair part and a planned stock shipment from China to Dakar. Confirm the handover point, pickup or delivery timing and local charges for each.',
    options: [
      { label: 'Assess express shipping for the urgent part', detail: 'Provide the part description, gross weight, dimensions and the date your Dakar technician needs it.', destination: 'Senegal · urgent repair part in Dakar', notes: 'Please assess express shipping for one urgent repair part to Dakar. Confirm acceptance for the package described, proposed delivery or collection point, estimate through handover and local charges.' },
      { label: 'Quote the regular stock shipment to Dakar', detail: 'Give the stock shipment’s package list and warehouse intake slot. State who will collect after release.', destination: 'Senegal · planned stock receipt in Dakar', notes: 'Please quote regular stock freight from China to Dakar. Specify the delivery or release point, local charges and inland collection or delivery arrangements based on the warehouse address.' },
    ],
  },
};
