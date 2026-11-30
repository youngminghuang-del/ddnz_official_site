import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { FreightPhotoStory, type FreightPhoto } from './FreightPhotoStory';
import type { Language } from '../../i18n/translations';
import type { RegionId } from './regions';

type Region = 'central-africa' | 'central-america';
type Scenario = { label: string; destination: string; notes: string };
type PhotoText = { alt: string; caption: string; detail: string };
type Handover = {
  network: string;
  routes: string;
  focus: Record<string, string>;
  photosTitle: string;
  photoNote: string;
  photos: Record<string, PhotoText>;
  heading: string;
  checks: readonly (readonly [heading: string, detail: string])[];
  scenarios: readonly Scenario[];
};

const images: Record<Region, readonly FreightPhoto[]> = {
  'central-africa': [
    { file: 'ru-container-origin', width: 760, height: 428 },
    { file: 'tm-staged-cargo', width: 760, height: 575 },
    { file: 'ru-unloading-reference', width: 760, height: 553 },
  ],
  'central-america': [
    { file: 'ph-container-loading', width: 760, height: 428 },
    { file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%' },
    { file: 'ph-receiving-check', width: 760, height: 950 },
  ],
};

const copy: Record<Region, Record<'fr' | 'ru', Handover>> = {
  'central-africa': {
    fr: {
      network: 'Douala et l’acheminement intérieur au Cameroun',
      routes: 'Partir de Douala pour établir le périmètre au Cameroun',
      focus: { cameroon: 'Comparez le retrait au terminal de Douala et la livraison à Yaoundé. Si le transporteur propose Kribi, demandez un prix distinct avec son terminal et son trajet routier.' },
      photosTitle: 'Chargement, identification des caisses et déchargement',
      photoNote: 'Photos de référence prises sur d’autres opérations pour préparer le chargement et le transfert.',
      photos: {
        'ru-container-origin': { alt: 'Conteneur chargé et chariot élévateur près des portes', caption: 'Vérifier l’accès aux colis', detail: 'Précisez si le lot doit être repris en conteneur ou dépoté pour le dernier trajet.' },
        'tm-staged-cargo': { alt: 'Caisses et colis sous une aire de chargement couverte', caption: 'Identifier les caisses avant départ', detail: 'Faites correspondre les marques de colis à la liste remise au courtier et au transporteur.' },
        'ru-unloading-reference': { alt: 'Équipe déplaçant des caisses entre un conteneur et un camion', caption: 'Préparer la manutention au transfert', detail: 'Identifiez l’équipe qui reprendra le lot et le matériel disponible à destination.' },
      },
      heading: 'Chiffrer le retrait à Douala ou la livraison à Yaoundé',
      checks: [
        ['Retrait au terminal', 'Demandez le terminal de mise à disposition, l’avis de mainlevée et le contact qui réserve le créneau de retrait. En groupage, identifiez aussi le dépôt de dépotage et ce qu’il facture.'],
        ['Livraison dans l’intérieur', 'Indiquez le quartier et les horaires du quai à Yaoundé. Confirmez si le camion emporte le conteneur ou des colis dépotés. Faites détailler le trajet, la manutention, l’attente et le retour du vide si nécessaire.'],
        ['Dossier à remettre au courtier', 'Faites concorder les marques, le nombre de caisses et le destinataire avec la facture, la liste de colisage et le document de transport. Demandez au courtier de confirmer les pièces et les taxes applicables au lot.'],
      ],
      scenarios: [
        { label: 'Chiffrer le retrait à Douala', destination: 'Cameroun · Douala', notes: 'Chiffrer le retrait à Douala. Préciser terminal ou dépôt de dépotage, mainlevée, créneau et frais de mise à disposition.' },
        { label: 'Chiffrer la livraison à Yaoundé', destination: 'Cameroun · Yaoundé', notes: 'Chiffrer Douala–Yaoundé jusqu’à l’adresse finale. Détailler transfert, déchargement, attente et restitution du vide si applicable.' },
      ],
    },
    ru: {
      network: 'Дуала и доставка вглубь Камеруна',
      routes: 'Камерун: от порта Дуала до места приёмки',
      focus: { cameroon: 'Сравните выдачу в Дуале и доставку в Яунде. Если предложен Криби, запросите отдельный расчёт для его терминала и автомобильного плеча.' },
      photosTitle: 'Что проверить при погрузке, маркировке и перегрузке',
      photoNote: 'Снимки других грузовых операций показывают, как подготовить партию к перегрузке.',
      photos: {
        'ru-container-origin': { alt: 'Загруженный контейнер с погрузчиком у дверей', caption: 'Доступ к грузовым местам при выгрузке', detail: 'Уточните, продолжит ли груз путь в контейнере или потребует выгрузки и перегрузки.' },
        'tm-staged-cargo': { alt: 'Ящики и упаковки под навесом в зоне погрузки', caption: 'Маркировка ящиков до отправки', detail: 'Сверьте маркировку с упаковочным листом для брокера и автоперевозчика.' },
        'ru-unloading-reference': { alt: 'Рабочие перемещают ящики между контейнером и фургоном', caption: 'Подготовка к перегрузке', detail: 'Назначьте сторону, которая примет груз, и уточните наличие техники на месте.' },
      },
      heading: 'Сравните выдачу в Дуале и доставку в Яунде',
      checks: [
        ['Выдача на терминале', 'Запросите название терминала, подтверждение выпуска и контакт для записи на вывоз. Для сборной партии отдельно уточните склад расформирования и его сборы.'],
        ['Автомобильное плечо до получателя', 'Укажите район Яунде и часы работы склада. Уточните, повезут ли контейнер целиком или груз перегрузят. Попросите отдельные строки за перевозку, ожидание, выгрузку и возврат порожнего контейнера, если он нужен.'],
        ['Документы для брокера', 'Сверьте маркировку, число мест и получателя в счёте, упаковочном листе и транспортном документе. Попросите брокера подтвердить комплект бумаг и применимые платежи по этой партии.'],
      ],
      scenarios: [
        { label: 'Запросить расчёт выдачи в Дуале', destination: 'Камерун · Дуала', notes: 'Рассчитать выдачу в Дуале. Указать терминал или склад расформирования, выпуск, запись на вывоз и сборы за выдачу.' },
        { label: 'Запросить доставку в Яунде', destination: 'Камерун · Яунде', notes: 'Рассчитать Дуала — Яунде до адреса. Отдельно показать перегрузку, выгрузку, ожидание и возврат порожнего контейнера при необходимости.' },
      ],
    },
  },
  'central-america': {
    fr: {
      network: 'Terminaux du Pacifique et des Caraïbes',
      routes: 'Panama et Costa Rica : choisir le terminal par pays',
      focus: {
        panama: 'Balboa se trouve côté Pacifique. Pour Colón ou Cristóbal, demandez un itinéraire et des frais distincts. Faites préciser si le port indiqué est celui du déchargement final ou une escale de transbordement.',
        'costa-rica': 'Comparez Caldera côté Pacifique et Moín côté Caraïbes selon le canton de livraison. Demandez un devis pour le terminal retenu et l’adresse exacte au Costa Rica.',
      },
      photosTitle: 'Contrôles avant remise au transporteur et réception',
      photoNote: 'Photos d’autres expéditions pour illustrer la manutention et le contrôle des colis à réception.',
      photos: {
        'ph-container-loading': { alt: 'Colis filmés dans un conteneur et mât de chariot près des portes', caption: 'Chargement du conteneur au départ', detail: 'Utilisez le même type de conteneur et la même semaine de disponibilité pour comparer les services.' },
        'ar-consolidation': { alt: 'Cartons de tailles différentes empilés dans un conteneur', caption: 'Colis regroupés avant expédition', detail: 'Marquez chaque colis par destinataire lorsque le lot nécessite plusieurs réceptions.' },
        'ph-receiving-check': { alt: 'Agent comptant des cartons près d’une balance au sol', caption: 'Contrôle à la réception', detail: 'Confirmez qui compare les colis au bon de livraison et signe en cas d’écart.' },
      },
      heading: 'Préparer deux demandes de devis distinctes',
      checks: [
        ['Panama : préciser la destination du conteneur', 'Indiquez Balboa, Colón ou Cristóbal sur la demande. Confirmez le port de déchargement et l’adresse finale. Demandez si le camion reste au Panama ou si une frontière supplémentaire doit être chiffrée.'],
        ['Costa Rica : chiffrer depuis le terminal jusqu’au canton', 'Donnez le canton, le code postal et le créneau de réception pour comparer Caldera et Moín. Demandez le prix du trajet intérieur et le point de retour du conteneur vide.'],
        ['Frais de terminal et de camion', 'Faites détailler le retrait, le stockage éventuel, l’attente du véhicule et la restitution du vide. En cas de transit vers un autre pays, faites confirmer séparément les documents, le transporteur et le point de remise.'],
      ],
      scenarios: [
        { label: 'Chiffrer un envoi via Balboa', destination: 'Panama · Balboa', notes: 'Chiffrer via Balboa, côté Pacifique. Préciser terminal de déchargement réel, adresse finale, retrait et éventuel transit.' },
        { label: 'Comparer Caldera et Moín', destination: 'Costa Rica · Caldera / Moín', notes: 'Comparer Caldera et Moín pour le même canton et code postal. Séparer frais de terminal, trajet intérieur, attente et restitution du vide.' },
      ],
    },
    ru: {
      network: 'Терминалы Тихого океана и Карибского моря',
      routes: 'Панама и Коста-Рика: выбор терминала по стране',
      focus: {
        panama: 'Бальбоа находится на тихоокеанской стороне. Для Колона или Кристобаля запросите отдельный маршрут и сборы. Проверьте, указан порт выгрузки или промежуточной перевалки.',
        'costa-rica': 'Сравните тихоокеанскую Кальдеру и карибский Мо́ин по кантону и адресу склада. Попросите расчёт для конкретного терминала и получателя в Коста-Рике.',
      },
      photosTitle: 'Проверки при отправке и приёмке',
      photoNote: 'Снимки других отправок иллюстрируют погрузку и сверку числа мест при приёмке.',
      photos: {
        'ph-container-loading': { alt: 'Груз в плёнке внутри контейнера, рядом видна мачта погрузчика', caption: 'Погрузка контейнера перед отправкой', detail: 'Сравнивайте отправления для одинакового типа контейнера и одной недели готовности груза.' },
        'ar-consolidation': { alt: 'Коробки разного размера внутри контейнера', caption: 'Комплектование партии', detail: 'Если получателей несколько, пометьте каждое грузовое место отдельно.' },
        'ph-receiving-check': { alt: 'Сотрудник считает коробки рядом с напольными весами', caption: 'Сверка числа мест при приёмке', detail: 'Уточните, кто сверяет груз с накладной и подписывает акт при расхождении.' },
      },
      heading: 'Подготовьте отдельные запросы для Панамы и Коста-Рики',
      checks: [
        ['Панама: назвать порт и конечный пункт', 'Укажите Бальбоа, Колон или Кристобаль. Попросите подтвердить терминал выгрузки и конечный адрес. Уточните, останется ли машина в Панаме или потребуется отдельный расчёт пограничного участка.'],
        ['Коста-Рика: считать доставку до кантона', 'Для сравнения Кальдеры и Мо́ина укажите кантон, почтовый индекс и часы приёмки. Запросите стоимость автомобильного плеча и место возврата порожнего контейнера.'],
        ['Расходы терминала и автоперевозки', 'Разделите вывоз, возможное хранение, ожидание и возврат порожнего контейнера. Если партия следует в другую страну, отдельно согласуйте бумаги для транзита, перевозчика и место передачи.'],
      ],
      scenarios: [
        { label: 'Запросить маршрут через Бальбоа', destination: 'Панама · Бальбоа', notes: 'Рассчитать через Бальбоа на Тихом океане: терминал выгрузки, конечный адрес, вывоз и возможный транзит.' },
        { label: 'Сравнить Кальдеру и Мо́ин', destination: 'Коста-Рика · Кальдера / Мо́ин', notes: 'Сравнить Кальдеру и Мо́ин для одного кантона и индекса. Раздельно указать терминал, автомобильное плечо, ожидание и возврат контейнера.' },
      ],
    },
  },
};

export function regionHandover(region: RegionId, locale: Language) {
  if ((region === 'central-africa' || region === 'central-america') && (locale === 'fr' || locale === 'ru')) {
    return { text: copy[region][locale], photos: images[region] };
  }
}

export function RegionHandoverPhotos({ handover }: { handover: NonNullable<ReturnType<typeof regionHandover>> }) {
  const { text, photos } = handover;
  return <section className="freight-region-evidence" aria-labelledby="region-evidence-heading">
    <div className="freight-wrap freight-section">
      <h2 id="region-evidence-heading">{text.photosTitle}</h2>
      <p className="freight-region-evidence-note">{text.photoNote}</p>
      <FreightPhotoStory entries={photos} copy={{ photos: text.photos, credit: '', adjustment: '' }} />
    </div>
  </section>;
}

export function RegionHandoverPlanning({ handover, prefix }: { handover: NonNullable<ReturnType<typeof regionHandover>>; prefix: string }) {
  const { text } = handover;
  return <section id="regional-handover" className="freight-wrap freight-section scroll-mt-32" aria-labelledby="regional-handover-heading">
    <h2 id="regional-handover-heading">{text.heading}</h2>
    <div className="freight-steps mt-6">{text.checks.map(([heading, detail]) => <article key={heading}><h3>{heading}</h3><p>{detail}</p></article>)}</div>
    <div className="freight-region-actions mt-8" data-region-quote-options>
      {text.scenarios.map(({ label, destination, notes }) => {
        const params = new URLSearchParams({ leadGoal: 'Freight Export', source: 'international_country', destinationText: destination, notes });
        return <a key={label} className="freight-cta" {...quoteLinkProps(`${prefix}/get-a-quote/?${params}`)}>{label} ↗</a>;
      })}
    </div>
  </section>;
}
