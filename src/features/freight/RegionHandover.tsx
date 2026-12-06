import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { FreightPhotoStory, type FreightPhoto } from './FreightPhotoStory';
import type { Language } from '../../i18n/translations';
import type { RegionId } from './regions';
import { authoredRegionHandover } from './authoredRegionHandover';
import { vietnameseCentralRegions } from '../vietnamese-preview/locales/central-regions';
import { thaiRegionHandover } from './thaiRegionHandover';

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

const copy: Record<Region, Partial<Record<Language, Handover>>> = {
  'central-africa': {
    pt: {
      network: 'Do porto de Douala ao endereço de entrega nos Camarões',
      routes: 'Camarões: onde termina o serviço contratado?',
      focus: { cameroon: 'Compare duas propostas para o mesmo lote: retirada em Douala e entrega no endereço em Yaoundé. Se a proposta indicar Kribi, confirme o terminal e peça o trecho rodoviário desse porto em separado.' },
      photosTitle: 'Identificação da carga e preparação da descarga',
      photoNote: 'Fotos de referência de outras operações de carga e transferência.',
      photos: {
        'ru-container-origin': { alt: 'Contêiner carregado com uma empilhadeira junto às portas', caption: 'Acesso à carga pelas portas do contêiner', detail: 'Confirme se o veículo seguirá com o contêiner até o endereço ou se os volumes serão transferidos.' },
        'tm-staged-cargo': { alt: 'Caixas e volumes separados em uma área de carga coberta', caption: 'Marcação das caixas antes do embarque', detail: 'Use as mesmas marcas na carga e na lista entregue ao despachante e ao transportador.' },
        'ru-unloading-reference': { alt: 'Equipe transferindo caixas entre um contêiner e um caminhão', caption: 'Equipamento para a transferência', detail: 'Informe o peso da caixa mais pesada e verifique quem fornece o equipamento de descarga.' },
      },
      heading: 'Monte a cotação de Douala até a entrega em Yaoundé',
      checks: [
        ['Local de retirada e liberação', 'Peça o nome do terminal e o contato que agenda a retirada depois da liberação. Para carga consolidada, identifique o depósito onde os volumes serão separados e os serviços que ele cobra.'],
        ['Condições de descarga no endereço', 'Informe o bairro, o horário de recebimento e o acesso disponível para o caminhão. Separe na proposta o transporte rodoviário, a movimentação, a espera e a devolução do contêiner vazio, quando aplicável.'],
        ['Conferência antes da saída do porto', 'Compare destinatário, quantidade de volumes e marcas na fatura, na lista de embalagem e no documento de transporte. Peça ao despachante que confirme os documentos e tributos aplicáveis ao lote.'],
      ],
      scenarios: [
        { label: 'Cotar retirada em Douala', destination: 'Camarões · Douala', notes: 'Cotar retirada em Douala. Informar terminal ou depósito de desconsolidação, contato para liberação, agendamento e custos de retirada.' },
        { label: 'Cotar entrega em Yaoundé', destination: 'Camarões · Yaoundé', notes: 'Cotar Douala a Yaoundé até o endereço final. Discriminar trecho rodoviário, descarga, espera e devolução do vazio, se aplicável.' },
      ],
    },
    ar: {
      network: 'من ميناء دوالا إلى عنوان الاستلام في الكاميرون',
      routes: 'الكاميرون: حدّد نقطة تسلّم البضاعة',
      focus: { cameroon: 'قارن استلام الشحنة في دوالا بتسليمها إلى عنوان محدد في ياوندي. إذا اقترح الناقل ميناء كريبي، فاطلب تسعير النقل البري من محطته على حدة.' },
      photosTitle: 'تجهيز الطرود قبل تسليمها للناقل وعند التفريغ',
      photoNote: 'صور مرجعية من عمليات شحن ومناولة أخرى.',
      photos: {
        'ru-container-origin': { alt: 'حاوية محمّلة ورافعة شوكية بجوار بابها', caption: 'إتاحة الوصول إلى الطرود عند التفريغ', detail: 'حدّد ما إذا كانت الحاوية ستصل إلى العنوان أم ستُنقل الطرود إلى مركبة أخرى.' },
        'tm-staged-cargo': { alt: 'صناديق وطرود مرتبة في منطقة تحميل مغطاة', caption: 'وضع علامات على الصناديق', detail: 'طابق العلامات مع قائمة التعبئة التي يستلمها المخلّص والناقل.' },
        'ru-unloading-reference': { alt: 'عمال ينقلون صناديق بين حاوية وشاحنة', caption: 'تجهيز معدات المناولة', detail: 'اذكر وزن أثقل صندوق وحدّد الطرف المسؤول عن معدات التفريغ.' },
      },
      heading: 'تسعير الاستلام في دوالا أو التوصيل إلى ياوندي',
      checks: [
        ['موعد الاستلام بعد الإفراج', 'اطلب اسم المحطة وبيانات من يحجز موعد إخراج الشحنة. للشحنات المجمّعة، حدّد مستودع فصل الطرود وما يفرضه من رسوم مناولة وتسليم.'],
        ['دخول الشاحنة إلى عنوان المستلم', 'أرسل الحي وساعات عمل المستودع ومعلومات مدخل الشاحنات. اطلب تفصيل أجرة الطريق والمناولة والانتظار وإعادة الحاوية الفارغة عند الحاجة.'],
        ['مراجعة بيانات الشحنة مع المخلّص', 'طابق اسم المستلم وعدد الطرود وعلاماتها بين الفاتورة وقائمة التعبئة ومستند النقل. اطلب من المخلّص تأكيد المستندات والرسوم التي تنطبق على هذه الشحنة.'],
      ],
      scenarios: [
        { label: 'اطلب سعر الاستلام في دوالا', destination: 'الكاميرون · دوالا', notes: 'تسعير استلام الشحنة في دوالا. يرجى تحديد المحطة أو مستودع فصل الطرود، وإجراءات الإفراج، والموعد، ورسوم الاستلام.' },
        { label: 'اطلب سعر التسليم في ياوندي', destination: 'الكاميرون · ياوندي', notes: 'تسعير النقل من دوالا إلى عنوان التسليم في ياوندي مع فصل أجرة الطريق والتفريغ والانتظار وإعادة الحاوية الفارغة عند الحاجة.' },
      ],
    },
    tr: {
      network: 'Douala Limanı ve Kamerun içindeki teslimat',
      routes: 'Kamerun’da yükün teslim alınacağı noktayı belirleyin',
      focus: { cameroon: 'Aynı yük için Douala’da teslim alma ve Yaoundé’de adrese teslim seçeneklerini karşılaştırın. Kribi önerilirse terminali teyit edin ve o limandan başlayan kara taşımasını ayrıca fiyatlandırın.' },
      photosTitle: 'Yük işaretleri ve boşaltma hazırlığı',
      photoNote: 'Fotoğraflar başka yükleme ve aktarma operasyonlarından alınmış örneklerdir.',
      photos: {
        'ru-container-origin': { alt: 'Kapısında forklift bulunan yüklü konteyner', caption: 'Boşaltma sırasında yüke erişim', detail: 'Konteynerin adrese kadar gidip gitmeyeceğini veya kolilerin başka araca aktarılacağını belirleyin.' },
        'tm-staged-cargo': { alt: 'Kapalı yükleme alanında sıralanmış sandıklar ve koliler', caption: 'Sevkiyat öncesi koli işaretleri', detail: 'Sandık işaretlerini gümrük müşaviri ve taşıyıcıya verilen çeki listesiyle eşleştirin.' },
        'ru-unloading-reference': { alt: 'Konteyner ile kamyon arasında sandık taşıyan ekip', caption: 'Aktarmada kullanılacak ekipman', detail: 'En ağır sandığın ağırlığını belirtin ve boşaltma ekipmanını kimin sağlayacağını netleştirin.' },
      },
      heading: 'Douala’dan teslim alma ile Yaoundé’ye teslimi karşılaştırın',
      checks: [
        ['Terminalde yükün teslim alınması', 'Terminal adını, yükün teslimine kimin onay vereceğini ve araç randevusunu kimin alacağını sorun. Parsiyel yükte kolilerin ayrıldığı depoyu ve teslim alma ücretlerini öğrenin.'],
        ['Alıcının adresine kara taşıması', 'Yaoundé’de mahalleyi, depo saatlerini ve araç giriş koşullarını bildirin. Kara yolu, elleçleme, bekleme ve gerekiyorsa boş konteyner iadesini ayrı kalemler halinde isteyin.'],
        ['Müşavire iletilecek sevkiyat bilgileri', 'Faturadaki alıcıyı, koli adedini ve işaretleri çeki listesi ve taşıma belgesiyle karşılaştırın. Bu yüke uygulanacak belge ve vergi kalemlerini müşavirle teyit edin.'],
      ],
      scenarios: [
        { label: 'Douala’da teslim alma teklifi isteyin', destination: 'Kamerun · Douala', notes: 'Douala’da teslim alma için terminali veya ayrıştırma deposunu, teslim onayını, araç randevusunu ve yerel ücretleri belirtin.' },
        { label: 'Yaoundé’ye teslim teklifi isteyin', destination: 'Kamerun · Yaoundé', notes: 'Douala’dan Yaoundé’deki son adrese teslimi fiyatlandırın. Kara taşıması, boşaltma, bekleme ve gerekiyorsa boş konteyner iadesini ayırın.' },
      ],
    },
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
    pt: {
      network: 'Terminais do Pacífico e do Caribe na América Central',
      routes: 'Escolha o porto pelo país e pelo endereço final',
      focus: {
        panama: 'Balboa fica no Pacífico. Para uma opção via Colón ou Cristóbal, compare o ponto de descarga e as despesas locais. Confirme se o porto indicado é a descarga final ou apenas uma escala de transbordo.',
        'costa-rica': 'Compare Caldera, no Pacífico, e Moín, no Caribe, para o mesmo cantão e endereço. O custo rodoviário desde o terminal precisa constar em cada proposta.',
      },
      photosTitle: 'Embarque, separação dos lotes e conferência na chegada',
      photoNote: 'Fotos de outras expedições ilustram como preparar os lotes e conferir a entrega.',
      photos: {
        'ph-container-loading': { alt: 'Volumes embalados no contêiner e mastro de empilhadeira junto às portas', caption: 'Carga pronta para o embarque', detail: 'Compare as opções usando o mesmo tipo de contêiner e a mesma semana de disponibilidade da carga.' },
        'ar-consolidation': { alt: 'Caixas de tamanhos diferentes empilhadas no contêiner', caption: 'Separação dos volumes por destinatário', detail: 'Quando houver mais de uma entrega, marque cada caixa para facilitar a separação no destino.' },
        'ph-receiving-check': { alt: 'Pessoa conferindo caixas perto de uma balança de piso', caption: 'Contagem no recebimento', detail: 'Defina quem compara os volumes com o comprovante de entrega e registra diferenças.' },
      },
      heading: 'Compare o custo total por terminal no Panamá e na Costa Rica',
      checks: [
        ['Panamá: porto de descarga e destino do caminhão', 'Indique Balboa, Colón ou Cristóbal e o endereço final. Se a entrega ficar fora do Panamá, solicite uma proposta que detalhe a fronteira, o transportador do segundo trecho e o ponto de transferência.'],
        ['Costa Rica: entrega até o cantão indicado', 'Passe o cantão, o código postal e a janela de recebimento. Compare Caldera e Moín com os mesmos dados e confirme onde devolver o contêiner vazio em cada opção.'],
        ['Compare as mesmas linhas de custo', 'Peça os valores de movimentação no terminal, armazenagem quando houver, retirada, transporte, espera e devolução. A tarifa marítima isolada não mostra a diferença até o endereço final.'],
      ],
      scenarios: [
        { label: 'Cotar embarque via Balboa', destination: 'Panamá · Balboa', notes: 'Cotar rota via Balboa. Confirmar porto de descarga, endereço final e custos de retirada. Detalhar o trânsito internacional se houver.' },
        { label: 'Comparar Caldera e Moín', destination: 'Costa Rica · Caldera / Moín', notes: 'Comparar Caldera e Moín para o mesmo cantão e código postal. Separar terminal, transporte rodoviário, espera e devolução do contêiner vazio.' },
      ],
    },
    ar: {
      network: 'محطات المحيط الهادئ والبحر الكاريبي',
      routes: 'بنما وكوستاريكا: اختَر محطة التفريغ حسب عنوان التسليم',
      focus: {
        panama: 'تقع بالبوا على المحيط الهادئ. إذا كان العرض عبر كولون أو كريستوبال، فقارن رسوم المحطة ومسار الشاحنة. تحقّق مما إذا كان الميناء محطة التفريغ النهائية أم محطة لإعادة الشحن.',
        'costa-rica': 'قارن كالديرا على المحيط الهادئ وموين على البحر الكاريبي على أساس العنوان نفسه. اطلب تكلفة النقل من كل محطة إلى منطقة التسليم في كوستاريكا.',
      },
      photosTitle: 'تجهيز دفعات الشحن ومطابقة الطرود عند الوصول',
      photoNote: 'صور من شحنات أخرى توضّح ترتيب الطرود ومراجعتها يوم الاستلام.',
      photos: {
        'ph-container-loading': { alt: 'طرود مغلّفة داخل الحاوية وصاري رافعة قرب الباب', caption: 'تجهيز الحاوية قبل الإبحار', detail: 'قارن الخدمات لنوع الحاوية نفسه وللأسبوع نفسه من جاهزية البضاعة.' },
        'ar-consolidation': { alt: 'كراتين مختلفة الأحجام مرصوصة في حاوية', caption: 'فصل الطرود حسب المستلم', detail: 'ضع علامة واضحة على كل طرد إذا كانت البضاعة ستوزّع على أكثر من عنوان.' },
        'ph-receiving-check': { alt: 'موظف يعدّ الصناديق بجوار ميزان أرضي', caption: 'العدّ عند استلام الدفعة', detail: 'اتفق مسبقاً على من يطابق عدد الطرود مع سند التسليم ويسجّل أي فرق.' },
      },
      heading: 'حضّر طلبين منفصلين لبنما وكوستاريكا',
      checks: [
        ['بنما: ثبّت ميناء التفريغ ومسار الشاحنة', 'حدّد بالبوا أو كولون أو كريستوبال واكتب العنوان النهائي. إذا استمر النقل إلى بلد آخر، اطلب عرضاً منفصلاً لعبور الحدود يتضمّن المستندات والناقل ونقطة التسليم.'],
        ['كوستاريكا: قارن التكلفة حتى منطقة التسليم', 'للمقارنة بين كالديرا وموين، استخدم المقاطعة والرمز البريدي وساعات الاستلام نفسها في العرضين. اطلب تحديد مسار الشاحنة ومكان إرجاع الحاوية الفارغة في كل عرض.'],
        ['بنود المقارنة بين مسارات المحطات', 'قارن المناولة والتخزين عند الحاجة وخروج الحاوية وانتظار الشاحنة وإعادة الفارغ. بهذه التفاصيل يظهر الفرق في التكلفة حتى العنوان النهائي.'],
      ],
      scenarios: [
        { label: 'اطلب عرضاً عبر ميناء بالبوا', destination: 'بنما · بالبوا', notes: 'تسعير الشحن عبر بالبوا مع تأكيد محطة التفريغ والعنوان النهائي ورسوم إخراج الحاوية وأي عبور حدودي.' },
        { label: 'قارن كالديرا وموين', destination: 'كوستاريكا · كالديرا / موين', notes: 'مقارنة كالديرا وموين إلى نفس المنطقة والرمز البريدي. يرجى فصل رسوم المحطة والنقل البري والانتظار وإعادة الحاوية الفارغة.' },
      ],
    },
    tr: {
      network: 'Pasifik ve Karayip kıyısındaki yük terminalleri',
      routes: 'Panama ve Kosta Rika için teslimat adresine göre liman seçimi',
      focus: {
        panama: 'Balboa, Pasifik kıyısındadır. Colón veya Cristóbal tekliflerinde tahliye terminalini ve yerel masrafları ayrıca karşılaştırın. Belirtilen limanın son tahliye noktası mı yoksa aktarma limanı mı olduğunu sorun.',
        'costa-rica': 'Pasifik kıyısındaki Caldera ile Karayip kıyısındaki Moín’i aynı teslimat adresi için karşılaştırın. Her terminalden depoya kara taşımasını ayrı kalem olarak isteyin.',
      },
      photosTitle: 'Yükleme, alıcıya göre ayırma ve teslimde sayım',
      photoNote: 'Başka sevkiyatlardan çekilen fotoğraflar yükleme ve teslim kontrollerini örnekliyor.',
      photos: {
        'ph-container-loading': { alt: 'Konteynerde ambalajlı yük ve kapıda forklift direği', caption: 'Çıkışta konteyner yüklemesi', detail: 'Hatları aynı konteyner tipi ve aynı yük hazır olma haftası üzerinden karşılaştırın.' },
        'ar-consolidation': { alt: 'Konteyner içinde üst üste dizilmiş farklı boylarda koliler', caption: 'Kolilerin alıcıya göre işaretlenmesi', detail: 'Birden fazla teslim olacaksa her kolinin hangi adrese gideceğini önceden işaretleyin.' },
        'ph-receiving-check': { alt: 'Yer terazisi yanında koli sayan görevli', caption: 'Teslimde koli sayımı', detail: 'Kolileri teslim belgesiyle kimin karşılaştıracağını ve fark çıkarsa kimin tutanak tutacağını belirleyin.' },
      },
      heading: 'Panama ve Kosta Rika için ayrı teklif hazırlayın',
      checks: [
        ['Panama: tahliye limanı ve kara taşımasının sonu', 'Talebe Balboa, Colón veya Cristóbal’ı ve nihai adresi yazın. Yük başka ülkeye geçecekse sınır evrakı, devam taşıyıcısı ve devir noktasını ayrı fiyatlandırın.'],
        ['Kosta Rika: limandan teslimat ilçesine toplam maliyet', 'Caldera ve Moín tekliflerinde aynı ilçe, posta kodu ve kabul saatlerini kullanın. Kara taşıması için ayrı fiyat ve her seçenekte boş konteyner iade noktası isteyin.'],
        ['Terminal giderlerini ve araç süresini eşitleyin', 'Terminal elleçlemesini, varsa depolamayı, aracın beklemesini ve boş konteyner iadesini kalem kalem alın. Böylece iki rotanın adrese kadar maliyetini karşılaştırabilirsiniz.'],
      ],
      scenarios: [
        { label: 'Balboa üzerinden teklif isteyin', destination: 'Panama · Balboa', notes: 'Balboa güzergâhı için tahliye terminalini, nihai adresi, limandan teslim alma giderlerini ve varsa sınır geçişini belirtin.' },
        { label: 'Caldera ile Moín’i karşılaştırın', destination: 'Kosta Rika · Caldera / Moín', notes: 'Aynı ilçe ve posta kodu için Caldera ile Moín’i karşılaştırın. Terminal, kara taşıması, bekleme ve boş konteyner iadesini ayrı yazın.' },
      ],
    },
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

export function regionHandover(region: RegionId, locale: Language | 'th' | 'vi') {
  if (region !== 'central-africa' && region !== 'central-america') return;
  const text: Handover | undefined = locale === 'vi' ? vietnameseCentralRegions[region].text : locale === 'th' ? thaiRegionHandover[region].text : authoredRegionHandover(region, locale)?.text ?? copy[region][locale];
  if (text) return { text, photos: images[region] };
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
