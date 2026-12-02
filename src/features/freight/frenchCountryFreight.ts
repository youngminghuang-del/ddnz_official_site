import type { CountryFreightCopy } from './countryFreightCopy';

export const frenchCountryFreight: Partial<Record<string, CountryFreightCopy>> = {
  russia: {
    headline: 'Fret de Chine vers la Russie : réapprovisionnement à Moscou',
    subheadline: 'Vous regroupez des commandes de plusieurs fournisseurs chinois ? Comparez le retrait au terminal avec la livraison à votre entrepôt avant la date de réapprovisionnement.',
    description: 'Demandez un devis de fret de Chine vers la Russie pour votre stock à Moscou. Comparez le retrait au terminal et la livraison à votre entrepôt.',
    arrival: 'Fixez la date de réception de vos palettes à Moscou',
    arrivalText: 'Partez du dernier créneau où votre entrepôt peut réceptionner la marchandise. Pour un retrait au terminal, demandez la date de mise à disposition et ajoutez le délai de réservation du camion local. Pour une livraison à quai, indiquez les horaires et le contact de réception.',
    preparation: 'Regroupez les commandes par date de disponibilité',
    checks: [
      ['Repérez le lot qui ne peut pas attendre', 'Listez les références et les palettes par fournisseur. Si une usine livre en retard, chiffrez séparément un départ anticipé pour les articles en rupture et le regroupement complet à une date ultérieure.'],
      ['Faites vérifier le dossier avant la collecte', 'Communiquez à l’importateur les références, leur usage et les documents disponibles. Faites confirmer par les parties concernées que la marchandise est admissible et que les formalités applicables sont couvertes avant de réserver.'],
    ],
    equipment: 'Palettes de réassort, accessoires et contrôle à quai',
    equipmentBody: 'Associez chaque palette à sa commande et indiquez les articles à réceptionner ensemble. Signalez les articles qui doivent repartir en distribution dès réception. Faites confirmer le nombre de palettes et leur état à chaque remise.',
    faqTitle: 'Questions sur le réapprovisionnement à Moscou',
    faqs: [
      ['Quand puis-je réserver le véhicule qui retirera les palettes ?', 'Demandez le nom du terminal, le contact qui vous avertit de la mise à disposition et la plage horaire de retrait. Utilisez cette plage pour arrêter votre rendez-vous à quai.'],
      ['Que comparer si un devis va au terminal et l’autre à l’entrepôt ?', 'Comparez le coût et la date de réception au même entrepôt. Ajoutez au devis terminal le retrait, le camion local, le déchargement et, le cas échéant, les frais de stockage.'],
    ],
    next: 'Demandez un devis selon votre date de réapprovisionnement',
    brief: 'Indiquez les lieux de collecte en Chine, les dates de disponibilité et le nombre de palettes par fournisseur. Précisez votre date limite de réception et si vous avez déjà un véhicule pour le retrait à Moscou.',
  },
  turkmenistan: {
    headline: 'Transport de machines de Chine vers le Turkménistan',
    subheadline: 'Une machine à réceptionner à Achgabat ou Türkmenabat ? Comparez l’enlèvement par l’importateur avec la livraison à l’entrepôt, déchargement compris ou chiffré à part.',
    description: 'Demandez un devis pour une machine de Chine vers le Turkménistan. Comparez l’enlèvement à Achgabat et la livraison avec déchargement à l’entrepôt.',
    arrival: 'Décidez qui reprend la caisse à Achgabat',
    arrivalText: 'Si l’importateur envoie son véhicule, confirmez le lieu de remise, l’autorisation du conducteur et qui charge la caisse. Pour un entrepôt à Achgabat ou Türkmenabat, précisez le point final exact et demandez qui descend la machine du camion.',
    preparation: 'Vérifiez le véhicule et les moyens de levage',
    checks: [
      ['Décrivez la caisse la plus lourde', 'Donnez son poids brut, ses dimensions, son centre de gravité et ses points de levage. Joignez la photo du marquage et indiquez dans quel sens la caisse peut être manutentionnée.'],
      ['Validez le retrait et l’accès au dépôt', 'Faites confirmer les documents et les modalités de retrait par l’importateur. Pour une livraison, mesurez le portail et l’aire de manœuvre et demandez au dépôt s’il dispose d’un engin adapté.'],
    ],
    equipment: 'Consignes de manutention pour la machine',
    equipmentBody: 'Remettez la même fiche de caisse à l’équipe de chargement et au destinataire. Identifiez la personne qui inspectera la caisse au transfert et consignera les dommages ou le matériel manquant sur le document de remise.',
    faqTitle: 'Questions sur l’enlèvement et le déchargement à Achgabat',
    faqs: [
      ['Le camion de l’importateur peut-il emporter cette caisse ?', 'Vérifiez la capacité du véhicule, ses dimensions utiles et son accès au point de remise. Confirmez aussi la disponibilité du matériel qui soulèvera la caisse pour la charger.'],
      ['Comment faire chiffrer une livraison jusqu’à l’intérieur du dépôt ?', 'Indiquez le trajet entre le camion et l’emplacement final. Demandez des lignes distinctes pour le trajet routier, l’attente, le déchargement et le déplacement à l’intérieur si celui-ci est demandé.'],
    ],
    next: 'Chiffrez l’enlèvement ou la livraison de votre machine',
    brief: 'Communiquez l’adresse de collecte en Chine, le plan de caisse, le contact de l’importateur et l’adresse finale. Précisez quel intervenant peut fournir le chariot ou la grue.',
  },
};
