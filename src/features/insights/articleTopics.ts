export const discoveryTopics = ['products', 'orders', 'freight', 'compliance', 'markets'] as const;
export type DiscoveryTopic = typeof discoveryTopics[number];

// Group articles by the buyer's task when the editorial category is broader than the article.
const overrides: Partial<Record<string, DiscoveryTopic>> = {
  'australia-lcl-bmsb-container-hold': 'compliance',
  'china-egypt-lcl-cost-acid': 'compliance',
  'china-us-maersk-shipping-instructions': 'compliance',
  'coffee-shop-equipment-checklist': 'products',
  'import-phone-cases-poland-gpsr-traceability': 'compliance',
  'regulatory-compliance-alert-complete-sop-and-new-2026-mandates-for-china-nev-exp': 'compliance',
  'saber-2026': 'compliance',
  'accesorios-celulares-china-consolidar-pedidos-envio-aereo': 'freight',
  'equipos-cocina-china-consolidar-varios-proveedores': 'freight',
  'ramadan-2027-gulf-stock-china-sea-air-shipping': 'freight',
  'small-wholesale-phone-cases-china-europe-lcl': 'freight',
  'cairo-mixed-phone-cases-screen-protectors-packing': 'orders',
  'cheap-speakers-china-african-trader-verification': 'orders',
  'commercial-kitchen-equipment-china-saudi-rfq-checklist': 'orders',
  'comprar-equipos-cocina-industrial-china-inspeccion-calidad': 'orders',
  'fabricantes-fundas-celular-china-mayoreo-personalizacion': 'orders',
  'fundas-celular-mayoreo-china-comparar-precios': 'orders',
  'hurtowe-domowienia-etui-polska-model-kolor': 'orders',
  'mixed-sku-phone-cases-china-poland-moq-packing-reorders': 'orders',
  'magsafe-phone-cases-china-turkiye-dealer-verification': 'orders',
  'magsafe-ring-stand-sourcing-four-sample-comparison': 'orders',
  'top-10-commercial-deep-fryer-manufacturers-china': 'orders',
  'top-10-commercial-dishwasher-manufacturers-china': 'orders',
  'top-10-commercial-ice-machine-manufacturers-china': 'orders',
  'top-10-fabricantes-estaciones-energia-portatiles-china': 'orders',
  'top-10-privacy-screen-protector-manufacturers-china': 'orders',
  'top-10-screen-protector-manufacturers-alibaba': 'orders',
  'wholesale-foldable-wallet-phone-case-sample-checks': 'orders',
};

const categoryTopics: Partial<Record<string, DiscoveryTopic>> = {
  sourcing: 'products',
  'supply chain strategy': 'orders',
  'project logistics': 'freight',
  logistics: 'freight',
  railway: 'freight',
  compliance: 'compliance',
  market: 'markets',
};

export function articleTopic(category: string, slug?: string): DiscoveryTopic {
  return (slug && overrides[slug]) || categoryTopics[category.trim().toLowerCase()] || 'orders';
}
