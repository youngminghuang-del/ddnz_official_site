export const englishRegionHandover = {
  'central-africa': {
    title: 'Shipping from China to Central Africa for Cameroon Buyers',
    subtitle: 'Restocking a warehouse in Cameroon? Compare a pickup your team manages in Douala with delivery to your depot, using the date inventory needs to be available.',
    description: 'Request freight from China to Central Africa for Cameroon stock replenishment. Compare Douala pickup with depot delivery, local charges and receipt.',
    text: {
      network: 'From supplier pickup in China to warehouse receipt in Cameroon',
      routes: 'Choose where your stock team takes over',
      focus: {
        cameroon: 'If you dispatch your own haulier in Douala, confirm the cargo release point before allocating a truck. For delivery to a depot in Yaoundé or another inland city, submit the exact address and confirm when the receiving team can count the pallets. Ask for a separate assessment for addresses outside Cameroon.',
      },
      photosTitle: 'Reference photos for preparing stock and checking warehouse receipt',
      photoNote: 'These reference photos from other shipments show how goods are loaded, identified and transferred.',
      photos: {
        'ru-container-origin': {
          alt: 'Loaded shipping container with a forklift beside its doors',
          caption: 'Leave the receiving crew room to reach each pallet',
          detail: 'Tell the operator which pallets must come out first and share that sequence with the people unloading.',
        },
        'tm-staged-cargo': {
          alt: 'Wooden crates and packages staged under cover in a work area',
          caption: 'Keep the replenishment lot identifiable while it waits',
          detail: 'Place the purchase order and package ID on an outward-facing label before the load is staged.',
        },
        'ru-unloading-reference': {
          alt: 'Workers moving packages between a container and an enclosed truck',
          caption: 'Agree who counts packages if the vehicle changes',
          detail: 'Have the transferring team match the count to the packing list and record damage before the next truck leaves.',
        },
      },
      heading: 'Work back from the date your warehouse needs to release the stock',
      checks: [
        [
          'Plan China collection by supplier ready date',
          'Put the factories, pickup addresses, ready dates and pallet counts on one list. Flag items needed for this replenishment cycle and ask for the cost and warehouse receipt date if critical items move ahead of the rest.',
        ],
        [
          'Book the local truck against cargo release',
          'Ask the agent to name the pickup site and the contact who confirms release. For a Douala pickup quote, establish who books the vehicle and who pays for handling or any storage before your truck arrives. For a full container, check the empty return arrangements.',
        ],
        [
          'Confirm which costs carry through to inventory intake',
          'Use the actual warehouse address and receiving hours in the delivery quote. Specify the largest vehicle the dock can take and ask the carrier to itemize local trucking, waiting, transfer and unloading where applicable. Agree which staff member signs the receipt once the pallet count is checked.',
        ],
      ],
      scenarios: [
        {
          label: 'Quote Douala pickup by my haulier',
          destination: 'Cameroon · stock pickup in Douala',
          notes: 'Please quote a Cameroon replenishment shipment for pickup by our haulier in Douala. Specify the release point, pickup appointment, local handling costs and empty return if applicable.',
        },
        {
          label: 'Quote delivery to my Cameroon depot',
          destination: 'Cameroon · stock delivery to named depot',
          notes: 'Please quote delivery through to the named depot in Cameroon. Itemize collection after release, inland transport, waiting, extra handling and unloading. Confirm the receiving window using the exact address.',
        },
      ],
    },
  },
  'central-america': {
    title: 'Shipping from China to Central America for Retail Launches',
    subtitle: 'Getting a first shipment to a buyer in Panama or Costa Rica? Match the sailing and local delivery plan to the buyer’s stock intake date before you commit.',
    description: 'Quote shipping from China to Central America for a first retail order. Confirm the buyer, discharge terminal and receiving date in Panama or Costa Rica.',
    text: {
      network: 'Compare gateway options against the first delivery address',
      routes: 'Choose the destination from the retailer’s intake instructions',
      focus: {
        panama: 'For a buyer in Panama, request the discharge terminal, release point and the cost to the retailer’s address. If the itinerary lists Panama as a connection, confirm where cargo will be discharged for the buyer before pricing the local truck.',
        'costa-rica': 'If a provider proposes either Caldera or Moín, give both quote teams the same receiving address and opening date. Compare when the goods can be collected and how much time the inland trip needs before the first delivery slot.',
      },
      photosTitle: 'Reference photos for preparing and checking a first retail shipment',
      photoNote: 'These examples from other loading and receiving jobs illustrate the checks buyers can plan for.',
      photos: {
        'ph-container-loading': {
          alt: 'Packaged freight inside an open container with a forklift beside it',
          caption: 'Check what can be loaded by the cutoff',
          detail: 'Use the supplier’s confirmed ready date and flag cartons still waiting for buyer approval.',
        },
        'ar-consolidation': {
          alt: 'Cartons of several sizes stacked inside a shipping container',
          caption: 'Mark the first display and backstock cartons',
          detail: 'If the buyer needs display items first, tell the receiving depot which carton IDs to put aside when the order arrives.',
        },
        'ph-receiving-check': {
          alt: 'Worker inspecting cartons beside a floor scale',
          caption: 'Reconcile the arrival with the retailer’s order',
          detail: 'Give the warehouse the expected carton count and tell the buyer who will report shortages before stock is allocated.',
        },
      },
      heading: 'Plan the first delivery around the buyer’s opening or promotion date',
      checks: [
        [
          'Agree the latest acceptable intake date with the retailer',
          'Ask for the stock deadline, delivery address and whether the warehouse books appointments by purchase order. Give the quote team the receiver’s preferred days and a backup appointment in case cargo becomes available later.',
        ],
        [
          'Ask for the dates between discharge and the receiving dock',
          'Request the estimated discharge date, expected pickup window and inland delivery estimate as separate milestones. Ask which operation could move the delivery date and confirm who alerts the receiver if the truck needs a new slot.',
        ],
        [
          'Confirm who can accept and count the first order',
          'Have the buyer identify the importer and the person authorised to sign. Share the carton labels and pack quantities with the warehouse. If a small group of cartons is needed immediately, ask for a separate shipment assessment and compare how it affects total cost.',
        ],
      ],
      scenarios: [
        {
          label: 'Quote a first delivery in Panama',
          destination: 'Panama · first delivery to retail buyer',
          notes: 'Please quote China to Panama to our retail buyer. Confirm which terminal will discharge the cargo, when it can be collected and the local delivery cost through the booked receiving appointment.',
        },
        {
          label: 'Quote a first delivery in Costa Rica',
          destination: 'Costa Rica · first delivery to receiving warehouse',
          notes: 'Please assess the available gateway options for the same receiving address in Costa Rica. Break out terminal collection, inland delivery cost and the time needed to meet the retailer’s first intake slot.',
        },
      ],
    },
  },
} as const;
