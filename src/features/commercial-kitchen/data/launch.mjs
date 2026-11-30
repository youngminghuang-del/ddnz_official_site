import catalog from './products.mjs';
export default {
  "featuredProductIds": [
    "ice-49",
    "ZH-101V",
    "cold-2",
    "ZH-102V",
    "ZH-818",
    "cold-7",
    "ice-61",
    "juice-500"
  ],
  "productHighlights": {
    "ice-49": {
      "useCase": "A compact cube-ice option for beverage equipment ranges.",
      "sellingPoints": [
        "Rated at 55 kg per 24 hours",
        "Tap or bottled-water supply"
      ]
    },
    "ZH-101V": {
      "useCase": "A single-tank fryer for compact countertop cooking ranges.",
      "sellingPoints": [
        "10 L single-tank format",
        "3 kW rated power"
      ]
    },
    "ZH-102V": {
      "useCase": "A twin-tank step-up for broader countertop fryer selections.",
      "sellingPoints": [
        "Two independent 10 L tanks",
        "3 + 3 kW rated power"
      ]
    },
    "ZH-818": {
      "useCase": "A flat countertop griddle for compact hot-food equipment lines.",
      "sellingPoints": [
        "548 × 350 mm cooking plate",
        "8 mm flat plate"
      ]
    },
    "ice-61": {
      "useCase": "A higher-output cube-ice option for beverage equipment ranges.",
      "sellingPoints": [
        "Rated at 100 kg per 24 hours",
        "448 × 400 × 798 mm footprint"
      ]
    },
    "cold-2": {
      "useCase": "An upright chilled-storage anchor for a distributor's core range.",
      "sellingPoints": [
        "566 L listed capacity",
        "Forced-air cooling, 0°C to 10°C"
      ]
    },
    "cold-7": {
      "useCase": "A refrigerated prep counter combining workspace and chilled storage.",
      "sellingPoints": [
        "283 L listed capacity",
        "Forced-air cooling, 0°C to 10°C"
      ]
    },
    "juice-500": {
      "useCase": "A plug-in cold press juicer for beverage counters.",
      "sellingPoints": [
        "600 W rated power",
        "500 mL capacity · 9 kg net weight"
      ]
    }
  },
  "markets": [
    {
      "country": "United Arab Emirates",
      "currency": "AED",
      "title": "Build a focused equipment range for the UAE",
      "description": "Start with clear model, capacity and footprint comparisons, then request a destination-specific quotation for the mix you plan to distribute.",
      "selectionNote": "The available UAE evidence is strongest for HZB-50/AB: one observed listing matches the model code and key dimensions. The griddle reference is only the same equipment category, so its model and plate details should not be treated as equivalent. Use both as retail context, not verified resale pricing."
    },
    {
      "country": "Singapore",
      "currency": "SGD",
      "title": "Shape a compact commercial range for Singapore",
      "description": "Compare countertop cooking, chilled storage and beverage equipment by working capacity and dimensions before building a mixed sourcing list.",
      "selectionNote": "The available Singapore reference supports the 10 L, 3 kW fryer class. Its listed dimensions differ from ZH-101V, and brand, construction, checkout price and warranty were not confirmed as identical. Treat it as a comparison point only."
    },
    {
      "country": "Mexico",
      "currency": "MXN",
      "title": "Compare practical equipment tiers for Mexico",
      "description": "Use the single- and twin-tank fryers as a clear capacity ladder, then add refrigeration, ice or beverage models to fit your customer mix.",
      "selectionNote": "The available Mexico references cover the same fryer capacity classes, but their listed power and features differ from ZH-101V and ZH-102V. They do not verify an identical local configuration or resale price. Confirm the selected model's electrical setup for Mexico during quotation."
    }
  ],
  "meta": {
    "title": "Commercial Kitchen Equipment from China | DDNZ Global",
    "description": `DDNZ is a China-based manufacturer and exporter. Compare ${catalog.length} commercial kitchen models and request a wholesale quote by model, quantity and destination.`
  },
  "faq": [
    {
      "question": "What should I include for a mixed-equipment quotation?",
      "answer": "List each product ID, the quantity you are considering, your destination country and port, and any branding or spare-parts needs. The quotation can then confirm whether that mix can be consolidated, along with packing and commercial terms."
    },
    {
      "question": "Can I use one shortlist for more than one destination country?",
      "answer": "Yes, but request a separate quotation for each destination. Voltage, frequency, phase, plug and other destination-specific details are confirmed after the models and country are selected."
    },
    {
      "question": "Which details should be fixed before I compare quotations?",
      "answer": "Keep the product ID, quantity, destination and intended use consistent. Then compare the quoted configuration, unit basis, packing, freight scope, taxes and any included accessories line by line."
    },
    {
      "question": "Are the starter assortment quantities fixed order quantities?",
      "answer": "No. They are editable planning quantities for building a distributor range. Availability, mixed-order feasibility and order quantities are confirmed for the final product combination in the quotation."
    }
  ],
  "assortments": [
    {
      "name": "Countertop Cooking Starter",
      "description": "A three-model fryer and griddle range with single- and twin-tank choices.",
      "items": [
        {
          "productId": "ZH-101V",
          "defaultQty": 10
        },
        {
          "productId": "ZH-102V",
          "defaultQty": 4
        },
        {
          "productId": "ZH-818",
          "defaultQty": 6
        }
      ]
    },
    {
      "name": "Cold & Beverage Starter",
      "description": "A mixed range spanning two ice-output tiers, chilled storage, prep and juice extraction.",
      "items": [
        {
          "productId": "ice-49",
          "defaultQty": 2
        },
        {
          "productId": "ice-61",
          "defaultQty": 1
        },
        {
          "productId": "cold-2",
          "defaultQty": 2
        },
        {
          "productId": "cold-7",
          "defaultQty": 2
        },
        {
          "productId": "juice-500",
          "defaultQty": 4
        }
      ]
    }
  ]
};
