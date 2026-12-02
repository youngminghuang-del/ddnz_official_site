import type { HandoverCopy } from './chineseWestAfricaHandover';

export const englishGermanySpainHandover: Partial<Record<string, HandoverCopy>> = {
  germany: {
    title: 'Shipping from China to Germany for Fragile Industrial Loads',
    subtitle: 'Does your German plant need heavy crates in a particular order? Compare direct collection by your haulier with staging the crates until the plant can receive and unload them.',
    description: 'Quote shipping from China to Germany for heavy or fragile equipment. Compare pickup by your haulier with staging and timed delivery to your plant.',
    compareTitle: 'Price direct collection against a staged handover',
    compareText: 'If your own haulier can collect all the crates and the plant has a receiving slot, ask for a quote ending at the named release point. If the plant can only take one crate at a time, ask whether a suitable staging site is available and what it charges for unloading, holding and reloading. Keep the same crate list in both requests so you can compare the end-to-end cost.',
    preparationTitle: 'Give the transport team a handling sheet by crate',
    preparationIntro: 'For a machine, test fixture or fragile assembly, request the supplier’s written handling instructions and a packing photo. Use one sheet to record the data the haulier and plant will both need.',
    checks: [
      'Record each crate’s ID, packed dimensions, gross weight and the supplier’s lifting and orientation instructions. Identify any crates that cannot be stacked.',
      'Mark which crates are needed at the plant first and whether the receiving crew can accept them all in the same appointment.',
      'If Hamburg is the proposed port, get the named terminal and pickup point from the forwarder before dispatching a vehicle. Confirm who receives the release notice.',
      'If there is a staging stop, ask who checks the packaging on arrival, how the crates are kept identifiable and who authorises the next dispatch.',
    ],
    arrivalTitle: 'Check crate condition at each change of custody',
    arrivalText: 'At collection, compare crate IDs and visible packaging condition with the dispatch record. Record any damage before the freight moves. If the crates go to a staging point, have the plant approve the order and date of the onward deliveries and send the receiving crew the latest crate list.',
    photosTitle: 'Reference photos for securing, collecting and transferring industrial crates',
    photos: [
      { file: 'tj-pallet-restraint', width: 760, height: 927, alt: 'Wheel rims wrapped and strapped to a pallet', caption: 'Record how the supplier has secured each load', detail: 'Use the packing photo and handling sheet when the haulier confirms the equipment needed for collection.' },
      { file: 'ru-container-origin', width: 760, height: 428, alt: 'Loaded container with a forklift beside its door', caption: 'Check which crates must come out first', detail: 'Share the planned unloading order if the plant cannot receive every crate at the same time.' },
      { file: 'tj-forklift-transfer', width: 760, height: 935, focus: 'center 58%', alt: 'Forklift placing a wrapped pallet into a trailer', caption: 'Record each transfer to another vehicle', detail: 'Match the package IDs and condition to the dispatch list before the next vehicle leaves.' },
    ],
    quoteTitle: 'Choose direct pickup or ask for staging to be assessed',
    quoteNotes: 'Please compare German terminal pickup by our haulier with assessed staging and sequenced delivery. Confirm the release point, handling requirements and cost of each step.',
    options: [
      { label: 'Quote collection by our haulier in Germany', detail: 'Name your haulier and give the package list and handling instructions. Ask where the driver takes custody and when the load will be available.', destination: 'Germany · direct collection by our haulier', notes: 'Please quote through to collection by our haulier in Germany. Name the terminal or release point and state the collection window, local charges and conditions for handling the crates.' },
      { label: 'Assess staging and sequenced delivery', detail: 'Give the final postcode, crate order and the plant’s receiving windows. Ask the forwarder to confirm where it could hold the crates safely.', destination: 'Germany · assessed staging and plant delivery', notes: 'Please assess staging and delivery by crate sequence to our plant in Germany. Separate pricing for collection, unloading into staging, storage, reloading and delivery by appointment.' },
    ],
  },
  spain: {
    title: 'Shipping from China to Spain for Preassembled Store Fixtures',
    subtitle: 'Will a contractor receive your counters and display units off-site, or can the premises accept them directly? Check the access and handover point before sending the order.',
    description: 'Quote shipping from China to Spain for preassembled store fixtures. Compare contractor depot delivery with delivery by appointment at your premises.',
    compareTitle: 'Compare receiving at the contractor’s depot and the premises',
    compareText: 'Use the same finished fixtures and package sizes for both options. A contractor depot needs space to check the complete units and plan the later site move. A direct delivery needs a named contact, approved unloading spot and enough clearance all the way to the agreed handover point. Ask the quote team to itemise any local transfer or separate site visit.',
    preparationTitle: 'Measure the route from the vehicle to the agreed handover point',
    preparationIntro: 'Ask the recipient to photograph the receiving entrance and measure the narrowest turn as well as the doorway. Give the supplier the access limits before finalising the packaging.',
    checks: [
      'Record packaged size and weight for each counter, cabinet and display. Mark any loose shelves or fittings so the recipient can check them against the main unit.',
      'For depot delivery, give the contractor’s address and receiving hours. Agree who will accept the units and record the condition before arranging the next move.',
      'For direct site delivery, confirm the postcode, vehicle stopping location and booked access window with the site contact. Ask who can authorise a different handover if access changes.',
      'If the quote routes through Valencia, confirm the terminal and when the freight is expected to be available for collection. Use that update to agree the handover appointment.',
    ],
    arrivalTitle: 'Confirm what the carrier’s crew will do at the destination',
    arrivalText: 'Write the agreed handover point on the delivery instructions and send the receiver a unit list before the vehicle arrives. Ask the crew what their price includes in terms of unloading and movement to that point. The contractor should check the visible packaging and make a note of any damage or missing fittings before signing.',
    photosTitle: 'Reference photos for load identification and delivery access',
    photos: [
      { file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%', alt: 'Cartons of several sizes stacked inside a shipping container', caption: 'Make loose fittings easy to find on arrival', detail: 'Give the contractor the carton IDs for brackets, shelves and other parts packed separately from each display.' },
      { file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%', alt: 'Crates and secured palletized goods inside a shipping container', caption: 'Use the packaged dimensions in the access check', detail: 'Measure the wrapped or crated unit, including the pallet, before agreeing to a direct site handover.' },
      { file: 'uk-receiving-liftgate', width: 760, height: 456, alt: 'Worker moving a pallet with a pallet jack on a truck liftgate', caption: 'Agree how fixtures will come off the truck', detail: 'If the site has no raised dock, ask what unloading equipment is suitable for the packaged weight and dimensions.' },
    ],
    quoteTitle: 'Quote a depot handover or a booked site delivery',
    quoteNotes: 'Please price Chinese store fixtures to Spain. Compare delivery to our contractor depot with booked delivery to the premises. Confirm unloading responsibilities and the final handover point.',
    options: [
      { label: 'Quote delivery to our contractor depot', detail: 'Give the depot’s address, unloading facilities and who will accept the units. State if your contractor will handle the site move.', destination: 'Spain · store fixtures to contractor depot', notes: 'Please quote store fixtures to the contractor depot in Spain. Confirm the release point, local delivery charges and unloading scope. Our contractor will confirm the onward move.' },
      { label: 'Assess booked delivery to the premises', detail: 'Share the site postcode, receiving appointment, vehicle limits and dimensions of the largest packaged unit.', destination: 'Spain · booked fixture delivery to premises', notes: 'Please assess booked delivery of preassembled fixtures to our Spanish premises. Specify the vehicle and unloading arrangement, point of handover and charges for waiting or transfer if required.' },
    ],
  },
};
