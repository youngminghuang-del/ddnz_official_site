import type { HandoverCopy } from './chineseWestAfricaHandover';

export const frenchGermanySpainHandover: Partial<Record<string, HandoverCopy>> = {
  germany: {
    title: 'Fret de Chine vers un entrepôt en Allemagne',
    subtitle: 'Votre dépôt n’accepte pas de porte-conteneur ou n’ouvre la réception que sur rendez-vous ? Comparez le retrait avec votre transporteur et le transfert sur un véhicule qui peut accéder au quai.',
    description: 'Demandez un devis de fret de Chine vers l’Allemagne. Comparez le retrait à Hambourg et la livraison sur rendez-vous avec un véhicule adapté au dépôt.',
    compareTitle: 'Choisissez le véhicule en fonction de l’accès au dépôt',
    compareText: 'Si vous avez déjà un transporteur en Allemagne, demandez à quel endroit il pourra reprendre le lot et sous quelle forme. Sinon, faites évaluer le transfert des palettes sur un véhicule adapté au dépôt. Donnez le même code postal et le même créneau aux deux prestataires pour comparer le prix jusqu’au quai.',
    preparationTitle: 'Transmettez les contraintes du quai avant de réserver',
    preparationIntro: 'Demandez au réceptionnaire les dimensions maximales du véhicule, la hauteur du quai et les plages de livraison. Communiquez ces informations avec les dimensions et le poids des palettes.',
    checks: [
      'Confirmez si le dépôt accepte un véhicule long, si le déchargement se fait par l’arrière et si l’accès exige une réservation. Indiquez le numéro de porte ou de quai.',
      'Pour un retrait à Hambourg, demandez le terminal ou dépôt exact indiqué dans l’avis d’arrivée. Votre transporteur doit savoir s’il y reprend un conteneur ou des palettes déjà déchargées.',
      'Si un transfert est nécessaire, identifiez le lieu où l’on pourra décharger le conteneur et le type de véhicule qui reprendra les palettes. Demandez des lignes séparées pour le transfert, le trajet et l’attente.',
      'Renseignez le nom de la personne qui valide le rendez-vous ainsi que les références de livraison à transmettre au chauffeur. Demandez au dépôt comment reporter la réception si la mise à disposition tarde.',
    ],
    arrivalTitle: 'Confirmez le créneau avec le dépôt avant de faire partir le camion',
    arrivalText: 'Après l’avis de disponibilité, vérifiez le point de retrait, le type de véhicule et le rendez-vous. Si les palettes changent de camion, faites enregistrer leur nombre et les écarts avant le départ. Remettez au chauffeur le bordereau et le contact du quai afin que le dépôt puisse rapprocher les palettes de sa réservation.',
    photosTitle: 'Exemples pour préparer la reprise des palettes et l’accès au quai',
    photos: [
      {
        file: 'tj-pallet-restraint', width: 760, height: 927,
        alt: 'Jantes filmées et maintenues par des sangles sur une palette',
        caption: 'Mesurer la palette après emballage',
        detail: 'Communiquez les dimensions et le poids réel au transporteur pour vérifier le véhicule qui reprendra la charge.',
      },
      {
        file: 'ru-container-origin', width: 760, height: 428,
        alt: 'Chariot élévateur devant les portes d’un conteneur chargé',
        caption: 'Fixer le point de déchargement du conteneur',
        detail: 'Si le dépôt ne peut pas accueillir le porte-conteneur, demandez où les palettes pourront être déchargées et reprises.',
      },
      {
        file: 'tj-forklift-transfer', width: 760, height: 935, focus: 'center 58%',
        alt: 'Chariot élévateur introduisant une palette filmée dans un véhicule',
        caption: 'Vérifier les moyens de reprise lors du transfert',
        detail: 'Transmettez au site de transfert le poids de la palette la plus lourde et les indications de prise.',
      },
    ],
    quoteTitle: 'Choisissez qui organise le transport jusqu’au quai',
    quoteNotes: 'Je souhaite chiffrer un fret de Chine vers un dépôt allemand sur rendez-vous. Comparez le retrait par mon transporteur et une livraison avec transfert sur un véhicule adapté.',
    options: [
      {
        label: 'Chiffrer le retrait par mon transporteur',
        detail: 'Si votre transporteur peut reprendre le lot, indiquez le véhicule disponible. Demandez le lieu exact de mise à disposition et ce qu’il pourra y reprendre.',
        destination: 'Allemagne · retrait par mon transporteur',
        notes: 'Merci de chiffrer une remise à mon transporteur. Précisez le terminal ou dépôt, le créneau de retrait et si le lot est repris en conteneur ou sur palettes.',
      },
      {
        label: 'Évaluer le transfert et la livraison sur rendez-vous',
        detail: 'Donnez le code postal, la hauteur du quai et les dimensions de véhicule autorisées. Faites estimer le transfert et le trajet au créneau disponible.',
        destination: 'Allemagne · transfert et livraison à quai',
        notes: 'Merci d’évaluer un transfert des palettes sur un véhicule adapté au dépôt allemand. Je préciserai accès et réception. Séparez mise à disposition, transfert, trajet jusqu’au quai et attente.',
      },
    ],
  },
  spain: {
    title: 'Fret de Chine vers l’Espagne avec contrôle à réception',
    subtitle: 'Vous importez des produits dont l’emballage doit être inspecté avant la mise en stock ? Précisez si votre équipe fera le contrôle ou si un dépôt doit recevoir et vérifier les colis.',
    description: 'Demandez un devis de fret de Chine vers l’Espagne. Comparez une livraison directe et un passage par un dépôt pour vérifier l’emballage avant mise en stock.',
    compareTitle: 'Décidez qui constatera l’état des colis à l’arrivée',
    compareText: 'Si votre entrepôt peut vérifier le lot au déchargement, demandez une livraison à cette adresse et convenez du contrôle que fera l’équipe. Si la marchandise doit être examinée avant d’entrer en stock, identifiez le dépôt qui la recevra. Demandez un chiffrage distinct pour le trajet jusqu’au dépôt, le contrôle, le stockage éventuel et la livraison finale.',
    preparationTitle: 'Donnez au dépôt une consigne de contrôle précise',
    preparationIntro: 'Fournissez les photos des emballages prises en Chine, la liste des numéros de colis et le nom de la personne à prévenir en cas de dommage apparent. Précisez si l’opérateur doit simplement examiner les cartons ou ouvrir une sélection autorisée.',
    checks: [
      'Pour un itinéraire via Valence, demandez le terminal exact et le lieu où les colis seront libérés. Indiquez à l’importateur qui doit recevoir l’avis de disponibilité.',
      'Décrivez ce que l’équipe de réception doit relever, par exemple un carton enfoncé ou une fermeture abîmée. Demandez comment elle vous transmettra les photos et le comptage.',
      'Pour les colis à ouvrir, indiquez les références et les quantités à vérifier. Convenez à l’avance de qui referme les emballages et de ce qui peut être expédié au destinataire.',
      'Donnez le code postal du dépôt et celui du destinataire final. Faites séparer dans le devis manutention, contrôle et réexpédition pour que chaque opérateur sache où s’arrête son intervention.',
    ],
    arrivalTitle: 'Transmettez le relevé d’anomalies avant la mise en stock',
    arrivalText: 'À chaque remise, comparez le nombre de colis au bordereau et notez les réserves. Si un dépôt contrôle le lot, demandez qu’il identifie les colis à mettre de côté et confirme ceux que l’on peut livrer. Faites suivre au destinataire le relevé de contrôle et le contact du responsable de la livraison.',
    photosTitle: 'Exemples de repérage des colis et de contrôle à l’arrivée',
    photos: [
      {
        file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%',
        alt: 'Cartons de plusieurs tailles empilés dans un conteneur',
        caption: 'Relier les étiquettes au bordereau',
        detail: 'Donnez au réceptionnaire les numéros des colis qui doivent faire l’objet d’une vérification particulière.',
      },
      {
        file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%',
        alt: 'Caisses en bois et marchandises fixées sur des palettes dans un conteneur',
        caption: 'Photographier les emballages au départ',
        detail: 'Prenez les mêmes angles pour chaque caisse à contrôler afin de faciliter la comparaison à l’arrivée.',
      },
      {
        file: 'uk-receiving-liftgate', width: 760, height: 456,
        alt: 'Personne qui déplace une palette au transpalette sur le hayon d’un camion',
        caption: 'Préparer une zone pour la vérification',
        detail: 'Si le contrôle se déroule à la livraison, demandez au réceptionnaire où déposer les palettes et avec quel équipement les déplacer.',
      },
    ],
    quoteTitle: 'Chiffrez le transport jusqu’au lieu de contrôle',
    quoteNotes: 'Je souhaite comparer la livraison de Chine à mon entrepôt en Espagne et le passage par un dépôt pour contrôler les colis. Précisez terminal, retrait et prestations de contrôle.',
    options: [
      {
        label: 'Chiffrer une livraison avec contrôle par mon équipe',
        detail: 'Donnez votre adresse et votre créneau. Votre équipe reçoit les colis et fait le contrôle sur place.',
        destination: 'Espagne · livraison et contrôle par le destinataire',
        notes: 'Merci de chiffrer la livraison jusqu’à mon adresse en Espagne. Nous contrôlons le lot à réception. Indiquez terminal de déchargement, retrait, créneau et éventuelles conditions de déchargement.',
      },
      {
        label: 'Évaluer un passage par un dépôt de contrôle',
        detail: 'Fournissez la liste des colis à examiner et les étapes souhaitées avant la livraison de ce qui peut être mis en stock.',
        destination: 'Espagne · passage par un dépôt de contrôle',
        notes: 'Merci d’évaluer le transport jusqu’à un dépôt en Espagne et le contrôle des colis. Je fournirai la consigne et le code postal final. Séparez manutention, vérification, attente et livraison après contrôle.',
      },
    ],
  },
};
