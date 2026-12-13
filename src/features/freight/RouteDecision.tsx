import RouteDecisionPhotos, { type RoutePhotoCaptions } from './RouteDecisionPhotos';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import type { DeliveryScope, ShipmentType } from './FreightRouteDetails';

type DecisionOption = {
  name: string;
  handoff: string;
  charges: string;
  destination: string;
  quoteNote: string;
  oceanQuote?: { scope: DeliveryScope; shipment?: ShipmentType };
};

type Decision = {
  title: string;
  intro: string;
  options: DecisionOption[];
  note: string;
  source: 'central_asia_route_builder' | 'international_country';
  keepPreparation?: boolean;
};

const decisions: Partial<Record<string, Partial<Record<string, Decision>>>> = {
  kuwait: { tr: {
    source: 'international_country',
    title: 'Ana depoya mı, şubelere ayrı ayrı mı?',
    intro: 'Tek tablodan koli adetlerini verin. Mağazalara dağıtım gerekiyorsa her teslimin kabul saatini ve ikinci uğrama koşulunu ekleyin.',
    options: [
      {name:'Kuveyt şehrinde tek depo',handoff:'Depo ve kabul sorumlusunu belirtin. Kutuların mağazalara dağıtımını kendi ekibiniz yapacaksa not düşürün.',charges:'Depoya taşıma ve boşaltmayı, varsa bekleme ve ayrıştırmadan ayrı isteyin.',destination:'Kuveyt · ana depo',quoteNote:'Kuveyt şehrindeki tek depo için fiyat verin. Kabul saati, boşaltma ve varsa beklemeyi belirtin.'},
      {name:'Mağazalara ayrı teslimat',handoff:'Şube başına adres, koli kodu, kabul saati ve imza yetkilisini verin.',charges:'Ayırma, her durak ve yeniden teslimat bedelini ayrı gösterin.',destination:'Kuveyt · şube dağıtımı',quoteNote:'Kuveyt’te mağaza bazında dağıtımı fiyatlandırın. Şubeler için ayırma, durak, bekleme ve teslim belgesini belirtin.'},
    ],
    note:'Her adrese uygun aracı ve kabul saatlerini rezervasyondan önce doğrulayın.',
  }, pt: {
    source: 'international_country',
    title: 'Entrega em um depósito na Cidade do Kuwait ou por filial?',
    intro: 'Cote o mesmo lote nos dois cenários. Para um depósito, confirme onde termina a entrega. Se a carga for para as lojas, peça o preço e o horário possível por endereço.',
    options: [
      {name:'Um depósito na Cidade do Kuwait',handoff:'Passe o endereço, horário de descarga e contato que recebe tudo. Combine quem vai separar os volumes para as lojas.',charges:'Peça o total até o depósito e separe descarga, espera e triagem caso sejam necessárias.',destination:'Kuwait · depósito na Cidade do Kuwait',quoteNote:'Cotar um depósito na Cidade do Kuwait. Detalhar entrega, janela de descarga e eventual triagem. O comprador confirmará o endereço e o contato.'},
      {name:'Entregas em lojas diferentes',handoff:'Envie a lista de caixas por loja, os endereços e quem confere cada entrega. Identifique quais volumes precisam chegar juntos.',charges:'Discrimine a separação dos lotes, as paradas por endereço, a espera e eventual nova tentativa.',destination:'Kuwait · entrega por filial',quoteNote:'Cotar distribuição por filial no Kuwait. Separar custos de triagem, paradas, descarga e espera conforme a lista de volumes e os endereços.'},
    ],
    note:'Confirme o terminal ou ponto de liberação, a disponibilidade da distribuição e os horários de cada endereço na cotação.',
  }},
  'saudi-arabia': { tr: {
    source: 'international_country',
    title: 'Cidde’de teslim alma veya Riyad’da restorana teslim',
    intro: 'Aynı makine listesi ve hazır olma tarihiyle iki seçenek isteyin. Kurulum adresi için taşıyıcıya kapı ölçülerini ve boşaltma saatini bildirin.',
    options: [
      {name:'Cidde terminalinden teslim alma',handoff:'Teklifteki terminali, teslim alacak firmayı ve liman sonrası taşımayı kimin üstlendiğini sorun.',charges:'Terminal işlemleri ile teslim alma giderlerini ve varsa depolamayı ayrı görün.',destination:'Suudi Arabistan · Cidde terminali',quoteNote:'Cidde terminalinden teslim alma için mutfak ekipmanı taşımasını fiyatlandırın. Terminali, yerel giderleri ve yükün devredileceği noktayı belirtin.'},
      {name:'Riyad’da restoran adresine teslim',handoff:'Kabul alanını, manevra mesafesini ve yükü indirecek ekibi teyit edin.',charges:'Son araç, bekleme ve adresteki boşaltma işini ayrı fiyatlandırın.',destination:'Suudi Arabistan · Riyad restoran teslimi',quoteNote:'Riyad’da restoran adresine mutfak ekipmanı teslimini fiyatlandırın. Son taşıma, araç erişimi ve boşaltma kapsamını belirtin.'},
    ],
    note:'Yük kabulü, teslim noktası ve ekipman uygunluğu sevkiyat bilgileriyle teyit edilir.',
  }, pt: {
    source: 'international_country',
    title: 'Retirar em Jidá ou receber os equipamentos no restaurante em Riade?',
    intro: 'Se a rota proposta passar por Jidá, confira qual terminal receberá a carga. Compare a retirada no porto com a entrega até o restaurante, usando a mesma lista de máquinas e a mesma data de disponibilidade.',
    options: [
      {name:'Retirada no terminal indicado em Jidá',handoff:'Confirme terminal, agente local, liberação e quem leva as caixas na etapa seguinte. Passe a relação de máquinas ao importador.',charges:'Peça a separação do frete, da operação no terminal e da retirada, indicando onde termina a responsabilidade do transportador.',destination:'Arábia Saudita · retirada em Jidá',quoteNote:'Cotar retirada no terminal indicado em Jidá para equipamento de cozinha. Informar o terminal, o contato responsável pela liberação, os custos locais e o ponto de entrega.'},
      {name:'Entrega no restaurante em Riade',handoff:'Envie o endereço, a janela de recebimento e as medidas do acesso. Diga quem fornece a empilhadeira ou outro equipamento para descarregar.',charges:'Discrimine o trecho rodoviário até Riade, a espera no local e a descarga ou movimentação contratada.',destination:'Arábia Saudita · restaurante em Riade',quoteNote:'Cotar entrega em restaurante em Riade. Detalhar retirada no porto, trajeto até o endereço, horário de recebimento e responsabilidade pelo equipamento de descarga.'},
    ],
    note:'Confirme com o importador os documentos por modelo e peça ao transportador a validação do trajeto e do acesso antes de reservar.',
  }},

  india: { en: {
    source: 'international_country',
    keepPreparation: true,
    title: 'Compare FCL and LCL quotes for India',
    intro: 'Use the same cargo list and ready date for each quote. Give the named port and the final collection or delivery point so you can compare both the cost and the date you can receive the shipment.',
    options: [
      {name:'FCL to Nhava Sheva or Mundra',handoff:'Ask which port and terminal the carrier can serve. Confirm the sailing, free time and empty-container return point with your local agent.',charges:'List ocean freight by container size, terminal fees at destination and any collection or return charges.',destination:'India · Nhava Sheva or Mundra',quoteNote:'Compare FCL services via Nhava Sheva and Mundra for my cargo. State available sailings, port-to-port transit, terminal charges and free time.',oceanQuote:{shipment:'FCL',scope:'terminal'}},
      {name:'LCL with collection from a CFS',handoff:'Provide the packed dimensions and gross weight. Ask where the shared container will be unpacked and when your cargo can be collected.',charges:'Separate the freight charging basis and minimum from destination handling, unpacking and any storage.',destination:'India · CFS pickup',quoteNote:'Quote LCL to an Indian container freight station. Confirm charging basis and minimum, unpacking location, release date and local charges.',oceanQuote:{shipment:'LCL',scope:'terminal'}},
      {name:'Deliver to an Indian warehouse',handoff:'Give the receiving city, postcode, dock hours and unloading needs. Confirm where your importer expects cargo clearance and release.',charges:'Itemise port or CFS collection, the inland leg and any unloading or waiting. State which items the importer pays separately.',destination:'India · warehouse delivery',quoteNote:'Quote sea freight to my warehouse address. Separate ocean transit, release and inland transport. I will provide the postcode and receiving hours.',oceanQuote:{scope:'warehouse'}},
    ],
    note:'Compare the sailing time, cargo-release date and warehouse delivery window separately.',
  }},
  nigeria: { en: {
    source: 'international_country',
    keepPreparation: true,
    title: 'Lagos LCL groupage, FCL or delivery to your address?',
    intro: 'Give each supplier’s cargo-ready date and the packed volume and weight. Decide whether your agent will collect from a Lagos terminal or release warehouse, or whether you want local delivery included.',
    options: [
      {name:'LCL groupage and Lagos warehouse pickup',handoff:'Ask where the shared container will be unpacked and which release notice your driver needs before collecting the cartons.',charges:'Ask for the minimum charge, charging basis, unpacking and release fees. Check when warehouse storage starts.',destination:'Nigeria · Lagos LCL warehouse pickup',quoteNote:'Quote LCL groupage with pickup at the Lagos release warehouse. State the charging basis, minimum, local release costs and when cargo can be collected.',oceanQuote:{shipment:'LCL',scope:'terminal'}},
      {name:'FCL with port collection in Lagos',handoff:'Confirm the named terminal at Apapa, Tin Can or another offered gateway, and which local agent will arrange release and collection.',charges:'Show ocean freight, port handling, free-time terms and the specified empty-container return arrangements.',destination:'Nigeria · Lagos FCL port pickup',quoteNote:'Quote a full container to Lagos for collection by my agent. Name the terminal, local charges, free time and empty-container return point.',oceanQuote:{shipment:'FCL',scope:'terminal'}},
      {name:'Delivery in Lagos after release',handoff:'Give the warehouse or shop address, the contact who will receive the cargo and any limits on vehicle entry or unloading.',charges:'Separate release and collection from local delivery, driver waiting and unloading. Identify who handles import clearance and pays duties and taxes.',destination:'Nigeria · Lagos delivery to an address',quoteNote:'Quote ocean freight with delivery to my Lagos receiving address. Itemise local collection, trucking and unloading, and state who handles import clearance.',oceanQuote:{scope:'door'}},
    ],
    note:'For port collection, ask for the exact terminal. For LCL, ask for the actual release warehouse before arranging a truck.',
  }},
  kazakhstan: { ru: {
    source: 'central_asia_route_builder',
    keepPreparation: true,
    title: 'Рассчитать доставку до терминала или склада?',
    intro: 'Для сравнения укажите один и тот же груз, город отправления в Китае и дату готовности. Для доставки до склада добавьте адрес приёмки в Алматы или Астане.',
    options: [
      {name:'Ж/д до терминала в Алматы',handoff:'Уточните станцию выдачи и день, когда груз можно будет забрать. Сообщите, если машину для вывоза предоставляете вы.',charges:'Запросите отдельные суммы за железную дорогу, перегрузку на границе и выдачу груза. Спросите, когда начисляется плата за хранение.',destination:'Казахстан · терминал в Алматы',quoteNote:'Рассчитать ж/д перевозку до терминала в Алматы. Указать станцию, погранпереход, расходы на перегрузку и срок выдачи для самовывоза.'},
      {name:'Авто до склада в Алматы',handoff:'Укажите адрес, часы приёмки и наличие погрузчика. Уточните, где возможна смена машины и кто согласует разгрузку.',charges:'Попросите цену до склада с указанием доплат за ожидание, смену машины и разгрузку.',destination:'Казахстан · склад в Алматы',quoteNote:'Рассчитать автодоставку до склада в Алматы. Указать погранпереход, возможную смену машины, сроки и условия разгрузки.'},
      {name:'Доставка до склада в Астане',handoff:'Передайте адрес и крайний срок приёмки. Если в предложении есть железнодорожный участок, уточните станцию и перевозчика до склада.',charges:'Попросите выделить рейс до Астаны, возможную перегрузку и расходы на приёмку по адресу.',destination:'Казахстан · склад в Астане',quoteNote:'Сравнить авто и ж/д с доставкой до склада в Астане. Чётко выделить участок после станции, сроки и расходы до адреса.'},
    ],
    note:'Сверьте, что входит в смету до выбранной точки. Импортное оформление, пошлины и налоги обсуждаются с импортёром отдельно.',
  }, tr: {
    source: 'central_asia_route_builder',
    title: 'Almatı deposuna yetişmek için tren mi, kamyon mu?',
    intro: 'Aynı palet listesini ve depo kabul tarihini verin. Tren seçeneğinde terminalden alınabilir tarihi, kamyonda ise depodaki randevuyu teyit edin.',
    options: [
      {name:'Almatı’da tren terminalinden alım',handoff:'İstasyon, yükün teslim alınabilir olduğu zaman ve yerel aracı ayarlayacak kişiyi doğrulayın.',charges:'Tren, terminal çıkışı, olası depolama ve son araç için ayrı bedel isteyin.',destination:'Kazakistan · Almatı tren terminali',quoteNote:'Almatı tren terminaline stok sevkiyatını fiyatlandırın. Terminalden alım tarihi, masraflar ve depoya son taşıma ayrı gösterilsin.'},
      {name:'Kamyonla Almatı deposuna teslim',handoff:'Depo adresini, randevu saatini ve varsa araç değişiminin nerede yapılacağını sorun.',charges:'Depoya kadar taşıma, bekleme ve boşaltma kapsamını yazdırın.',destination:'Kazakistan · Almatı deposu',quoteNote:'Almatı deposuna kamyon teslimini fiyatlandırın. Son kabul tarihi, bekleme, araç değişimi ve boşaltma kapsamını belirtin.'},
    ],
    note:'Tahmini süreyi, paletlerin hazır olduğu hafta ve depo kabul saatine göre doğrulayın.',
  }, pt: {
    source: 'central_asia_route_builder',
    title: 'Quando os paletes chegam ao armazém em Almaty?',
    intro: 'Use a mesma lista de paletes e a mesma data de recebimento nas duas propostas. Na ferrovia, verifique a data de retirada no terminal. No rodoviário, confira o horário previsto de entrega na doca.',
    options: [
      { name: 'Ferrovia até o terminal em Almaty', handoff: 'Peça o nome da estação, a data prevista de liberação e o contato que avisa quando os paletes estiverem disponíveis para retirada.', charges: 'Separe a ferrovia da retirada no terminal, da armazenagem se houver e do veículo até o armazém.', destination: 'Cazaquistão · terminal em Almaty', quoteNote: 'Cotar ferrovia até o terminal em Almaty. Indicar estação, data de disponibilização, custo da retirada e estimativa do trecho até o armazém.' },
      { name: 'Rodoviário até o armazém em Almaty', handoff: 'Informe a doca, o horário em que o veículo pode entrar e a data-limite para repor o estoque. Confirme se há transferência entre veículos.', charges: 'Peça o valor até a doca e confirme se espera, transferência e descarga estão incluídas.', destination: 'Cazaquistão · armazém em Almaty', quoteNote: 'Cotar rodoviário até o armazém em Almaty. Detalhar recebimento na doca, data-limite, eventuais transferências, espera e descarga.' },
    ],
    note: 'Confirme o trajeto, a disponibilidade e o prazo de cada etapa na proposta para a sua carga.',
  }},
  kyrgyzstan: { ru: {
    source: 'central_asia_route_builder',
    title: 'Один склад в Бишкеке или развоз до Оша?',
    intro: 'Дайте перевозчику одну ведомость партии и два варианта приёмки. Сравните доставку в Бишкек с полной сметой на развоз и подписью получателя в каждой точке.',
    options: [
      {
        name: 'Вся партия на склад в Бишкеке',
        handoff: 'Укажите склад, часы работы и маркировку коробок, которые позже заберёт ваша машина в Ош.',
        charges: 'Выделите доставку до склада, выгрузку и ожидание, если оно оплачивается отдельно.',
        destination: 'Кыргызстан · склад в Бишкеке',
        quoteNote: 'Рассчитать доставку всей партии до склада в Бишкеке. Указать условия приёмки, выгрузки и ожидания.',
      },
      {
        name: 'Доставка в Бишкек и Ош',
        handoff: 'Передайте два адреса, ведомость по городам и контакты тех, кто подпишет приёмку.',
        charges: 'Попросите раздельные суммы за сортировку, рейс в Ош и выгрузку по обоим адресам.',
        destination: 'Кыргызстан · Бишкек и Ош',
        quoteNote: 'Рассчитать развоз в Бишкек и Ош. Указать место сортировки, стоимость второго рейса и порядок подтверждения двух доставок.',
      },
    ],
    note: 'До забора уточните переход, условия смены машины и часы приёмки в каждой точке.',
  }, tr: {
    source: 'central_asia_route_builder',
    title: 'Bişkek’te tek depo mu, Bişkek ve Oş’a ayrı teslimat mı?',
    intro: 'İki teklif için aynı koli listesini ve hazır olma tarihini kullanın. Çift teslimatta yükün nerede ayrılacağını ve her partiyi kimin teslim alacağını sorun.',
    options: [
      {name:'Bişkek’te tek depoya teslimat',handoff:'Deponun adresini, boşaltma saatini ve teslim alacak kişiyi yazın. Oş kolilerini daha sonra alıcı dağıtacaksa bunu teklifte belirtin.',charges:'Depoya kadar taşıma, boşaltma ve varsa ayrıştırmayı ayrı satırlarda isteyin.',destination:'Kırgızistan · Bişkek deposu',quoteNote:'Bişkek’te tek depo için teklif verin. Teslimat noktası, kabul saati, boşaltma ve varsa ayrıştırma ücretini belirtin.'},
      {name:'Bişkek ve Oş’a ayrı teslimat',handoff:'Her şehir için koli işareti, adet, adres ve teslim alacak kişiyi ayrı paylaşın.',charges:'Yük ayrıştırma, Oş’a devam taşıması, ikinci boşaltma ve varsa beklemeyi ayırın.',destination:'Kırgızistan · Bişkek / Oş',quoteNote:'Bişkek ve Oş’a ayrı teslimatı fiyatlandırın. Ayrıştırma yeri, ikinci teslimat, boşaltma ve iki alıcının teslim tutanağını belirtin.'},
    ],
    note:'Sınır geçişini, varsa araç değişimini ve iki deponun kabul saatlerini taşıyıcıyla teyit edin.',
  }, pt: {
    source: 'central_asia_route_builder',
    title: 'Um armazém em Bishkek ou entregas separadas para Osh?',
    intro: 'Apresente os mesmos volumes, pesos e data de coleta para as duas propostas. Pergunte onde a carga seria separada e quem assina o recebimento de cada lote.',
    options: [
      { name: 'Entrega em um armazém em Bishkek', handoff: 'Indique o armazém, o horário de descarga e quem recebe também os volumes que seguirão para Osh.', charges: 'Peça o custo até o endereço em Bishkek e confirme se a descarga está incluída.', destination: 'Quirguistão · Bishkek', quoteNote: 'Cotar um armazém em Bishkek. Indicar a fronteira proposta, o ponto de entrega e o custo de descarga.' },
      { name: 'Entregas em Bishkek e Osh', handoff: 'Envie uma lista por cidade, com marcas das caixas e dois contatos de recebimento.', charges: 'Separe a triagem, o segundo percurso e as eventuais taxas de descarga por endereço.', destination: 'Quirguistão · Bishkek / Osh', quoteNote: 'Cotar entregas em Bishkek e Osh. Detalhar onde os volumes serão separados, o custo do segundo percurso e a comprovação de cada entrega.' },
    ],
    note: 'Confirme a passagem de fronteira, o ponto de separação e as datas disponíveis com o transportador antes da coleta.',
  }, en: {
    source: 'central_asia_route_builder',
    title: 'One warehouse in Bishkek or split delivery to Osh?',
    intro: 'Ask the carrier which crossing it proposes for your cargo, such as Irkeshtam or Torugart, and where the truck would change. Then price both receiving plans using the same shipment.',
    options: [
      {name:'One warehouse in Bishkek', handoff:'Give the warehouse address, unloading hours and receiving contact. Confirm whether the quote ends at a terminal or includes delivery to the warehouse.', charges:'Ask which charges cover border waiting, any truck change and unloading at the warehouse.', destination:'Kyrgyzstan · Bishkek', quoteNote:'Quote one Bishkek warehouse. Identify the planned border crossing, any truck change, waiting, final delivery and unloading.'},
      {name:'Split delivery to Bishkek and Osh', handoff:'List carton marks, package counts, weights and receiving contacts for each city. Ask where the load would be split and how each delivery will be signed for.', charges:'Itemise sorting and handling, the second delivery leg and any separate unloading charge.', destination:'Kyrgyzstan · Bishkek / Osh', quoteNote:'Quote split delivery to Bishkek and Osh. Identify the split point, second delivery charges and proof of delivery for each city.'},
    ],
    note:'Ask the carrier to confirm the crossing and transfer plan for your cargo and ready date.',
  }, zh: {
    source: 'central_asia_route_builder',
    title: '吉尔吉斯斯坦送货怎么选：比什凯克单仓还是分拨到奥什？',
    intro: '请承运商按同一批货比较伊尔克什坦、吐尔尕特或经哈萨克斯坦的备选线路，并注明计划口岸、换车地点和边境等待是否包含。',
    options: [
      {name:'比什凯克单仓', handoff:'报一个仓库地址、卸货条件及收货时间，明确由仓库签收还是买家自提。', charges:'区分到站交接与送仓，单列卸货和等待。', destination:'吉尔吉斯斯坦 · 比什凯克', quoteNote:'请按比什凯克单仓报价，注明口岸、换车、等待、末段及卸货范围。'},
      {name:'比什凯克、奥什两地分拨', handoff:'按城市提供箱号、件数、重量和各自的签收联系人。', charges:'单列分拨操作、第二站运费及两地签收凭证。', destination:'吉尔吉斯斯坦 · 比什凯克 / 奥什', quoteNote:'请按比什凯克与奥什两地分拨报价，列出各地交接、第二站运费和签收安排。'},
    ],
    note:'过境安排以承运商对实际起运地、货物和货好日的确认为准。',
  }, fr: {
    source: 'central_asia_route_builder',
    title: 'Bichkek seul ou livraison répartie entre Bichkek et Och ?',
    intro: 'Demandez au transporteur quel poste-frontière convient à votre lot, par exemple Irkechtam ou Torougart. Comparez ensuite les deux plans de réception sur la même liste de colis.',
    options: [
      {name:'Un entrepôt à Bichkek', handoff:'Transmettez l’adresse, les créneaux de déchargement et le contact du quai.', charges:'Distinguez l’attente à la frontière, le transfert éventuel entre camions et la livraison à l’entrepôt.', destination:'Kirghizistan · Bichkek', quoteNote:'Chiffrer un entrepôt à Bichkek. Préciser le poste-frontière, le transfert éventuel et le déchargement.'},
      {name:'Répartition entre Bichkek et Och', handoff:'Indiquez les marques de colis, les poids et les contacts par ville. Identifiez le lieu de séparation du lot.', charges:'Isolez le tri, le second trajet et le coût de deux remises signées.', destination:'Kirghizistan · Bichkek / Och', quoteNote:'Chiffrer la répartition Bichkek–Och. Indiquer le point de séparation, le second trajet et les preuves de remise.'},
    ],
    note:'Le passage et le transfert de camion sont à confirmer selon le chargement et la date de départ.',
  }, es: {
    source: 'central_asia_route_builder',
    title: '¿Un almacén en Biskek o entregas en Biskek y Osh?',
    intro: 'Pida al transportista el paso fronterizo propuesto, por ejemplo Irkeshtam o Torugart. Use el mismo lote para comprobar si la segunda entrega justifica separar los bultos antes del despacho.',
    options: [
      {name:'Un almacén en Biskek', handoff:'Facilite el domicilio, el horario de descarga y el contacto que firmará la entrega.', charges:'Pida partidas para espera en frontera, transbordo si aplica y descarga en el almacén.', destination:'Kirguistán · Biskek', quoteNote:'Cotizar un almacén en Biskek. Indicar el paso, el transbordo previsto y el alcance de la descarga.'},
      {name:'Reparto entre Biskek y Osh', handoff:'Asigne marcas, bultos y peso a cada ciudad. Pregunte dónde se separa la carga y quién firma en cada destino.', charges:'Separe el costo de clasificación, el segundo reparto y las dos entregas.', destination:'Kirguistán · Biskek / Osh', quoteNote:'Cotizar reparto en Biskek y Osh. Detallar punto de separación, segundo tramo y comprobantes de recepción.'},
    ],
    note:'El transportista confirma el paso y los cambios de vehículo según el lote y la fecha.',
  }, ar: {
    source: 'central_asia_route_builder',
    title: 'مستودع واحد في بيشكيك أم تسليم في بيشكيك وأوش؟',
    intro: 'اطلب من الناقل تحديد المعبر المقترح لشحنتك، مثل إركشتام أو تورغارت. قارن خطتي الاستلام باستخدام قائمة الطرود نفسها.',
    options: [
      {name:'مستودع واحد في بيشكيك', handoff:'أرسل عنوان المستودع وساعات التفريغ واسم من يوقّع عند الاستلام.', charges:'اطلب تفصيل انتظار الحدود وتبديل الشاحنة عند الحاجة والتفريغ في المستودع.', destination:'قيرغيزستان · بيشكيك', quoteNote:'اطلب عرض سعر إلى مستودع واحد في بيشكيك مع تحديد المعبر وتبديل الشاحنة عند الحاجة ونطاق التفريغ.'},
      {name:'توزيع بين بيشكيك وأوش', handoff:'وزّع علامات الطرود وعددها ووزنها على المدينتين وحدّد نقطة الفرز ومستلم كل دفعة.', charges:'افصل تكلفة الفرز والرحلة الثانية وإثبات التسليم في كل مدينة.', destination:'قيرغيزستان · بيشكيك / أوش', quoteNote:'اطلب تسعير التوزيع بين بيشكيك وأوش. بيّن نقطة الفرز وأجرة الرحلة الثانية وإثبات التسليم في المدينتين.'},
    ],
    note:'يؤكّد الناقل المعبر وأي تبديل للمركبة وفق البضاعة وتاريخ جاهزيتها.',
  }},
  tajikistan: { ru: {
    source: 'central_asia_route_builder',
    title: 'Автомобиль или поезд с перегрузкой на машину?',
    intro: 'Зафиксируйте адрес площадки и параметры самого тяжёлого места. Попросите указать ожидаемую дату приёмки и ответственного за ящик при каждой передаче.',
    options: [
      {
        name: 'Автоперевозка до объекта',
        handoff: 'Уточните транзит и возможную смену машины. Проверьте, может ли последний автомобиль заехать на площадку.',
        charges: 'Сверьте платное ожидание, возможную перегрузку и работы на площадке при выгрузке.',
        destination: 'Таджикистан · автодоставка до объекта',
        quoteNote: 'Рассчитать автодоставку оборудования на площадку. Указать транзит, возможную смену машины, ожидание и условия выгрузки.',
      },
      {
        name: 'Железная дорога и машина от станции',
        handoff: 'Запросите станцию выдачи, способ подъёма ящика и имя компании, которая заберёт груз.',
        charges: 'Выделите перегрузку, хранение при необходимости, рейс от станции и выгрузку на объекте.',
        destination: 'Таджикистан · железная дорога и машина',
        quoteNote: 'Рассчитать перевозку по железной дороге с машиной до объекта. Указать станцию выдачи, перегрузку, хранение и стоимость последнего рейса.',
      },
    ],
    note: 'Станцию, срок выдачи и доступность перегрузки перевозчик подтверждает по грузу и дате его готовности.',
  }, tr: {
    source: 'central_asia_route_builder',
    title: 'Duşanbe veya Hocent’e tam karayolu mu, tren ve kamyon mu?',
    intro: 'Aynı varış adresini ve makine kasasının ölçülerini verin. Tren teklifinde son istasyonu ve kamyona aktarma yerini, doğrudan karayolunda son aracın depoya giriş koşullarını sorun.',
    options: [
      {name:'Depoya kadar karayolu',handoff:'Geçiş ülkelerini, varsa araç değişikliğini ve son kamyonun depo sahasına girip giremeyeceğini teyit edin.',charges:'Sınır ve depo beklemesini, son taşıma bedelini ve boşaltmanın kime ait olduğunu ayırın.',destination:'Tacikistan · Duşanbe / Hocent karayolu',quoteNote:'Belirtilen depoya kadar karayolu teklifini verin. Geçiş, varsa araç değişimi, bekleme ve depo boşaltmasını ayrı belirtin.'},
      {name:'Demiryolu ve son bölümde kamyon',handoff:'Son istasyonu, kasanın kamyona yüklendiği yeri ve yükü devralacak firmayı belirtin. Kasanın kaldırılabileceğini teyit edin.',charges:'Aktarma işlemi, varsa kısa süreli depolama ve son kamyonun ücretini ayrı isteyin.',destination:'Tacikistan · demiryolu ve kamyon',quoteNote:'Demiryolu ve kamyon için teklif verin. Son istasyon, aktarma yeri, yükü teslim alan firma, varsa depolama ve depoya son taşıma bedelini belirtin.'},
    ],
    note:'Aktarma imkanını ve tahmini teslim tarihini yük, hazır olma tarihi ve depo adresi belli olduktan sonra doğrulayın.',
  }, pt: {
    source: 'central_asia_route_builder',
    title: 'Rodoviário ou trem seguido de caminhão até Dushanbe ou Khujand?',
    intro: 'Compare as propostas para a mesma doca. No trajeto com trem, pergunte qual estação atende a carga e onde é feita a transferência ao veículo da última etapa.',
    options: [
      { name: 'Rodoviário até o armazém', handoff: 'Confirme os países de trânsito e as condições de acesso do último veículo à doca.', charges: 'Detalhe as esperas incluídas, as eventuais trocas de veículo e a responsabilidade pela descarga.', destination: 'Tadjiquistão · Dushanbe / Khujand', quoteNote: 'Cotar todo o percurso rodoviário até o endereço. Indicar trânsito, eventual troca de veículo, espera e condições de descarga na doca.' },
      { name: 'Ferrovia e último trecho em caminhão', handoff: 'Confirme a estação, quem retira a carga e se o ponto de transferência consegue movimentar a caixa mais pesada.', charges: 'Separe o transbordo, eventual armazenagem e o caminhão até o endereço final.', destination: 'Tadjiquistão · ferrovia e caminhão', quoteNote: 'Cotar ferrovia com entrega em caminhão. Informar estação, ponto de transferência, armazenamento se aplicável e quem responde pelo último trecho.' },
    ],
    note: 'A estação e a disponibilidade de transferência dependem do lote, da data e da proposta confirmada.',
  }, en: {
    source: 'central_asia_route_builder',
    title: 'All-road or rail-to-road delivery to Dushanbe or Khujand?',
    intro: 'Use the same warehouse address and cargo dimensions for both quotes. Compare when the warehouse can receive the cargo and who takes responsibility at each handover.',
    options: [
      {name:'All-road to the warehouse', handoff:'Ask which countries and crossings the load would pass through. Confirm whether the same truck reaches the warehouse and whether it can enter the receiving yard.', charges:'Ask if border waiting, a truck change and unloading are included. Confirm the waiting allowance at delivery.', destination:'Tajikistan · Dushanbe / Khujand', quoteNote:'Quote all-road delivery to Dushanbe or Khujand. List transit countries, any truck change, waiting allowances and unloading scope.'},
      {name:'Rail-to-road to the warehouse', handoff:'Ask for the last rail station, the point where the cargo is loaded onto a truck and who arranges collection. Give the trucker the warehouse access requirements.', charges:'Separate transfer handling, short-term storage and the final truck leg. Confirm who pays if collection is delayed.', destination:'Tajikistan · Dushanbe / Khujand', quoteNote:'Quote rail-to-road delivery to Dushanbe or Khujand. Name the last rail station, transfer point and receiving party. Itemise handling, storage and final trucking.'},
    ],
    note:'Confirm availability, handover points and charges against the actual shipment and address.',
  }, zh: {
    source: 'central_asia_route_builder',
    title: '杜尚别或苦盏到仓：全程公路和铁转公怎么比？',
    intro: '把同一个最终地址写进两份询价。提前确认铁路与公路的交接地点、负责接货的一方，以及到中转点和送达仓库的费用差别。',
    options: [
      {name:'全程公路', handoff:'确认过境国家和公路段交接方式，注明送到杜尚别或苦盏的具体地址。', charges:'核对边境等待、可能换车和到仓卸货是否另计。', destination:'塔吉克斯坦 · 杜尚别 / 苦盏', quoteNote:'请比较全程公路到仓，列明经行国家、边境等待、换车及末段交付范围。'},
      {name:'铁转公', handoff:'请注明转公地点、谁接货和谁负责最后一段运输。', charges:'单列换装、短存和送仓费用，确认车辆能否进入收货点。', destination:'塔吉克斯坦 · 杜尚别 / 苦盏', quoteNote:'请比较铁转公到仓，列明换装地点、接货方、短存和送仓费用。'},
    ],
    note:'路线、换装和费用按具体货物与收货地址确认。',
  }, fr: {
    source: 'central_asia_route_builder',
    title: 'Douchanbé ou Khodjent : tout routier ou relais rail-route ?',
    intro: 'Faites chiffrer les deux solutions jusqu’au même entrepôt. Demandez au prestataire le point exact où sa responsabilité commence et où le destinataire reprend le lot.',
    options: [
      {name:'Tout routier jusqu’à l’entrepôt', handoff:'Demandez les pays traversés et vérifiez si le camion final peut accéder à la cour de réception.', charges:'Précisez le temps d’attente inclus à la frontière et au quai, ainsi que le déchargement.', destination:'Tadjikistan · Douchanbé / Khodjent', quoteNote:'Chiffrer le tout routier. Préciser les pays traversés, les changements de camion et les conditions au quai.'},
      {name:'Rail puis camion', handoff:'Faites nommer la dernière gare desservie, le point de transfert et la partie chargée d’enlever le lot.', charges:'Séparez manutention au transfert, stockage court et dernier trajet routier.', destination:'Tadjikistan · Douchanbé / Khodjent', quoteNote:'Chiffrer le relais rail-route. Identifier dernière gare, équipe de transfert, stockage et camion final.'},
    ],
    note:'Vérifiez la disponibilité du parcours complet et la responsabilité en cas de retard à l’enlèvement.',
  }, es: {
    source: 'central_asia_route_builder',
    title: 'Dusambé o Juyand: ¿todo por carretera o enlace tren-camión?',
    intro: 'Mantenga fijo el domicilio de entrega para comparar los dos recorridos. Antes de reservar, aclare quién recibe la mercancía en cada cambio de transporte.',
    options: [
      {name:'Carretera hasta la bodega', handoff:'Confirme los países de tránsito y si el vehículo de reparto puede entrar al patio de recepción.', charges:'Defina el tiempo de espera incluido y quién paga la descarga si la bodega no dispone de equipo.', destination:'Tayikistán · Dusambé / Juyand', quoteNote:'Cotizar solo carretera. Indicar países de tránsito, posibles cambios de camión, espera y descarga final.'},
      {name:'Tren con último tramo en camión', handoff:'Pida el nombre de la última estación, el lugar de transbordo y quién recoge allí la carga.', charges:'Desglose la maniobra, el almacenaje breve y el camión al domicilio pactado.', destination:'Tayikistán · Dusambé / Juyand', quoteNote:'Cotizar tren más camión. Indicar estación final, responsable del retiro, almacenaje y transporte a bodega.'},
    ],
    note:'Confirme que la combinación propuesta está disponible para la carga y fecha concretas.',
  }, ar: {
    source: 'central_asia_route_builder',
    title: 'دوشنبه أو خجند: طريق بري كامل أم قطار يتبعه نقل بالشاحنة؟',
    intro: 'ثبّت عنوان المستودع وأبعاد الطرود في العرضين. اسأل من يستلم البضاعة عند كل انتقال، وما إذا كان الوصول يوافق ساعات عمل المستودع.',
    options: [
      {name:'نقل بري حتى المستودع', handoff:'حدّد دول العبور واسأل إن كانت مركبة المرحلة الأخيرة تصل إلى ساحة الاستلام.', charges:'أكّد فترة الانتظار المشمولة عند المعبر والمستودع ومن يتحمل التفريغ.', destination:'طاجيكستان · دوشنبه / خجند', quoteNote:'اطلب تسعير النقل البري إلى عنوان المستودع. حدّد دول العبور وأي تبديل للشاحنة والانتظار والتفريغ.'},
      {name:'قطار ثم شاحنة إلى المستودع', handoff:'اطلب اسم آخر محطة تخدم الشحنة فعلياً ومكان نقل الحمولة ومن يرسل الشاحنة لاستلامها.', charges:'افصل أجرة المناولة والتخزين القصير والنقل من نقطة التحويل إلى المستودع.', destination:'طاجيكستان · دوشنبه / خجند', quoteNote:'اطلب تسعير القطار ثم الشاحنة. حدّد آخر محطة ومسؤول الاستلام وتكاليف المناولة والتخزين والنقل الأخير.'},
    ],
    note:'أكّد توافر المسار الكامل ونقاط التسليم والمسؤولية عند تأخّر الاستلام.',
  }},
  russia: { fr: {
    source: 'central_asia_route_builder',
    title: 'Retirer les palettes au terminal ou recevoir le stock à quai ?',
    intro: 'Utilisez le même lot et la même date limite de réception dans les deux demandes. Précisez aussi qui gère le camion local si le devis s’arrête au terminal.',
    options: [
      {name:'Retrait au terminal dans la région de Moscou',handoff:'Demandez le terminal, le créneau de mise à disposition et le contact qui valide l’enlèvement.',charges:'Isolez le retrait, le stockage éventuel et le camion jusqu’à votre quai.',destination:'Russie · retrait au terminal à Moscou',quoteNote:'Chiffrer le fret de réapprovisionnement jusqu’au terminal dans la région de Moscou. Indiquer le terminal, la mise à disposition, le retrait et les frais locaux.'},
      {name:'Livraison à l’entrepôt à Moscou',handoff:'Donnez l’adresse, le créneau de réception et le nombre de palettes à décharger.',charges:'Précisez le prix jusqu’au quai, l’attente et le déchargement éventuel.',destination:'Russie · entrepôt à Moscou',quoteNote:'Chiffrer la livraison des palettes à l’entrepôt à Moscou. Confirmer la date de réception, le dernier trajet et le déchargement.'},
    ],
    note:'Le transporteur et l’importateur doivent confirmer l’admissibilité du lot et le périmètre écrit de la prestation avant réservation.',
  }, es: {
    source: 'central_asia_route_builder',
    title: '¿Retiro en la terminal de Moscú o entrega al almacén?',
    intro: 'Use el mismo lote y la misma fecha límite en las dos cotizaciones. Para la terminal, pregunte cuándo podrá retirar la mercancía y quién reserva el camión.',
    options: [
      {name:'Retiro en terminal ferroviaria en Moscú',handoff:'Confirme la terminal, la fecha en que se puede retirar el lote y el contacto que autoriza el retiro.',charges:'Separe el flete ferroviario, la operación de retiro, el almacenaje si corresponde y el camión hasta el almacén.',destination:'Rusia · retiro en terminal de Moscú',quoteNote:'Cotice hasta una terminal ferroviaria de Moscú. Indique terminal, disponibilidad, requisitos de retiro y gastos locales.'},
      {name:'Entrega al almacén en Moscú',handoff:'Indique domicilio, turno de descarga y tipo de vehículo admitido por el almacén. Identifique quién firma la entrega.',charges:'Separe el último tramo, la espera y la descarga. Indique si el precio incluye un cambio de vehículo.',destination:'Rusia · almacén en Moscú',quoteNote:'Cotice la entrega al almacén en Moscú. Confirme fecha límite, acceso del camión, gastos locales y alcance de la descarga.'},
    ],
    note:'Antes de reservar, confirme la admisión de la carga y los puntos de entrega con el transportista y el importador.',
  }, en: {
    source: 'central_asia_route_builder',
    title: 'Collect at a Moscow terminal or receive stock at your dock?',
    intro: 'Use the same shipment and stock deadline for both quotes. Identify the release and collection time before you compare the final receiving dates.',
    options: [
      {name:'Collect from the Moscow rail terminal',handoff:'Ask where and when the pallets are released, who books collection, and what the driver needs.',charges:'Itemise the rail leg, terminal collection, possible storage, and the last truck to the warehouse.',destination:'Russia · Moscow rail terminal',quoteNote:'Quote freight for Moscow terminal pickup. Name the terminal, expected release, collection requirements, and local charges.'},
      {name:'Deliver the stock to the Moscow warehouse',handoff:'Give the address, receiving slot, and accepted vehicle type. Confirm who unloads and signs for the stock.',charges:'Separate the warehouse leg, waiting outside the slot, unloading, and any transfer between vehicles.',destination:'Russia · Moscow warehouse',quoteNote:'Quote delivery to the Moscow warehouse. Confirm the receiving deadline, dock access and unloading scope, with local charges separated.'},
    ],
    note:'Confirm cargo acceptance and the proposed handover points with the carrier and importer before booking.',
  }, zh: {
    source: 'central_asia_route_builder',
    title: '莫斯科仓库有收货日期，铁路到站和公路送仓怎么比？',
    intro: '铁路方案先问到哪个站、何时可提；公路方案先问车能否进仓、什么时候签收。把同一份箱单和最迟收货日发给承运方，按送到同一地址的成本和日期比较。',
    options: [
      {name:'铁路到莫斯科站，再安排送仓', handoff:'写明拟到站名、场站可提日期和负责提箱的公司。若仓库只收散件，确认掏箱地点和送仓车辆。', charges:'把铁路段、场站提箱、短驳及适用的还箱或堆存费拆开。', destination:'俄罗斯 · 莫斯科', quoteNote:'请报铁路到莫斯科，列明到站、可提货日期、提箱和到仓短驳费用，以及是否需另计掏箱、堆存或还箱。'},
      {name:'公路送到莫斯科仓库', handoff:'报仓库门牌、可进场车型和收货预约。要求方案写清入境口岸、是否换车，以及最终签收人。', charges:'区分跨境车费、换车或接驳、预约外等待与卸货。', destination:'俄罗斯 · 莫斯科仓库', quoteNote:'请按公路到莫斯科仓库报价，写明口岸、换车或接驳、约仓、等待与卸货范围。'},
    ],
    note:'请分别注明发车依据、到站可提时间和到仓签收日。路线及货物可接条件以逐票书面确认为准。',
  }},
  turkmenistan: { tr: {
    source: 'central_asia_route_builder',
    title: 'Aşkabat’ta kendi aracınızla alın veya depoya gönderin',
    intro: 'Sandığın ölçülerini, brüt ağırlığını ve kaldırma noktalarını verin. İki teklifte de yükün hangi noktada ve kime devredileceğini belirtin.',
    options: [
      {name:'Aşkabat’ta ithalatçının aracıyla alım',handoff:'Teslim yeri, sürücü yetkisi ve sandığın araca nasıl yükleneceğini doğrulayın.',charges:'Yükleme, bekleme ve teslim yerindeki işlemleri ayrı fiyatlandırın.',destination:'Türkmenistan · Aşkabat’ta teslim alma',quoteNote:'Aşkabat’ta ithalatçının kamyonuna teslimi fiyatlandırın. Teslim yeri, sürücü evrakı, yükleme ve beklemeyi belirtin.'},
      {name:'Makinenin depo adresine teslimi',handoff:'Giriş ölçülerini ve vinç ya da forklift olanağını paylaşın. Boşaltmadan sorumlu tarafı yazın.',charges:'Son araç, bekleme, kaldırma ekipmanı ve boşaltma giderlerini ayırın.',destination:'Türkmenistan · depoya makine teslimi',quoteNote:'Makine sandığını Türkmenistan’daki depoya teslim etmek için fiyat verin. Araç erişimi, son taşıma, boşaltma ve beklemeyi ayrı gösterin.'},
    ],
    note:'Alım yetkisini ithalatçıyla, aracın ve kaldırma ekipmanının kapasitesini operatörle teyit edin.',
  }, fr: {
    source: 'central_asia_route_builder',
    title: 'Votre véhicule à Achgabat ou une livraison jusqu’au dépôt ?',
    intro: 'Envoyez le poids de la caisse, ses points de levage et le contact qui doit la reprendre. Faites préciser où chacun prend en charge la machine.',
    options: [
      {name:'Enlèvement à Achgabat par l’importateur',handoff:'Validez le point de retrait, l’accès du chauffeur et la capacité de levage pour charger son véhicule.',charges:'Séparez la manutention au retrait, le chargement et l’attente.',destination:'Turkménistan · enlèvement à Achgabat',quoteNote:'Chiffrer la remise de la machine au véhicule de l’importateur à Achgabat. Indiquer les modalités de retrait, le chargement et l’attente.'},
      {name:'Livraison de la machine à l’entrepôt',handoff:'Précisez l’adresse, la hauteur du portail et l’engin disponible. Désignez l’équipe qui décharge la caisse.',charges:'Détaillez le dernier trajet, l’équipement de levage, l’attente et le travail de déchargement.',destination:'Turkménistan · livraison à l’entrepôt',quoteNote:'Chiffrer la livraison de la machine jusqu’au dépôt. Séparer le véhicule, l’attente, le levage et le déchargement.'},
    ],
    note:'Faites confirmer la remise et les moyens de levage d’après les caractéristiques de la caisse.',
  }, es: {
    source: 'central_asia_route_builder',
    title: '¿Retiro en Asjabad o entrega de la máquina en su instalación?',
    intro: 'Comparta el plano de la caja y la dirección de recepción. En cada propuesta, confirme quién recibe el equipo y quién dispone de medios para levantarlo.',
    options: [
      {name:'Retiro en Asjabad con vehículo del importador',handoff:'Confirme autorización del conductor, horario de carga y capacidad del camión antes de que salga a recoger.',charges:'Separe la carga al vehículo, la espera y el almacenaje si hay demora.',destination:'Turkmenistán · retiro en Asjabad',quoteNote:'Cotice la entrega al vehículo del importador en Asjabad. Indique punto de retiro, requisitos, equipo de carga y espera.'},
      {name:'Entrega de la máquina en la instalación',handoff:'Indique altura del portón, espacio de maniobra, equipo de descarga y responsable de la firma.',charges:'Pida líneas separadas para tramo local, espera, izaje y descarga.',destination:'Turkmenistán · entrega de maquinaria en sitio',quoteNote:'Cotice la entrega de la máquina en la dirección indicada. Separe traslado local, espera, izaje y descarga.'},
    ],
    note:'Compruebe que el vehículo y el equipo de izaje admitan las medidas y el peso bruto de la caja.',
  }, en: {
    source: 'central_asia_route_builder',
    title: 'Importer pickup in Ashgabat or delivery to your site?',
    intro: 'Supply the crate drawing and final delivery address. Ask each provider to state where the crate is handed over and who supplies the lifting equipment.',
    options: [
      {name:'Importer collects in Ashgabat',handoff:'Confirm driver authorisation, handover address, loading appointment and vehicle capacity.',charges:'Separate loading at the collection point, waiting, and any storage if the vehicle is late.',destination:'Turkmenistan · Ashgabat pickup',quoteNote:'Quote importer pickup in Ashgabat. Confirm the site, authorisation requirements, loading equipment, and possible waiting charges.'},
      {name:'Deliver machinery to the receiving site',handoff:'Share gate height, turning space, unloading equipment, and the name of the person signing for the crate.',charges:'Quote the last truck leg, waiting, lift equipment, and unloading as separate items.',destination:'Turkmenistan · machinery site delivery',quoteNote:'Quote machinery delivery to the named site in Turkmenistan. Separate local trucking, lifting, unloading, and waiting charges.'},
    ],
    note:'Verify the lift and vehicle against the actual crate dimensions and gross weight.',
  }, pt: {
    source: 'central_asia_route_builder',
    title: 'Em Asgabate, o importador retira ou o transportador entrega a máquina?',
    intro: 'Antes de escolher, confirme quem recebe a carga quando ela é liberada. Se for usar o próprio veículo, verifique a capacidade de carregamento no local. Se for entrega no endereço, confirme espaço e equipamento de descarga.',
    options: [
      { name: 'Retirada no ponto de entrega em Asgabate', handoff: 'Confirme endereço, horário de atendimento e autorização do motorista. Informe o peso da caixa mais pesada e as condições para carregá-la no veículo do importador.', charges: 'Veja se o carregamento está incluído e quanto custa manter a caixa no local caso a retirada atrase.', destination: 'Turcomenistão · retirada em Asgabate', quoteNote: 'Cotar retirada em Asgabate. Identificar local, autorização do motorista, equipamento de carregamento e eventual armazenagem.' },
      { name: 'Entrega no armazém indicado pelo comprador', handoff: 'Informe o endereço final, medidas da entrada, janela de recebimento e contato que vai assinar. Defina de quem é o equipamento para içar ou descarregar.', charges: 'Discrimine o veículo local, a descarga no endereço e eventual espera ou reagendamento.', destination: 'Turcomenistão · armazém indicado', quoteNote: 'Cotar entrega no armazém. Confirmar cidade, endereço, altura da entrada, equipamento de descarga e responsabilidade por espera e assinatura.' },
    ],
    note: 'A proposta deve nomear o ponto de entrega, quem assume a máquina após a liberação e como será registrado o recebimento.',
  }, zh: {
    source: 'central_asia_route_builder',
    title: '设备到了阿什哈巴德，买家派车提货还是让承运商送仓？',
    intro: '先问当地进口方能否在放货后安排车辆。能自提就报现场交接；需要送仓就把仓库门高、可用吊装设备和签收联系人写进询价。',
    options: [
      {name:'阿什哈巴德交接点自提', handoff:'请对方确认提货地址、营业时间和司机授权。重箱自提时，提前核对车辆载重和现场装车能力。', charges:'问清交接点装车是否包含，超时未提如何计收保管费。', destination:'土库曼斯坦 · 阿什哈巴德自提', quoteNote:'请报阿什哈巴德交接点自提，注明放货联系人、司机授权、装车能力及逾期保管费。'},
      {name:'送至收货方指定仓库', handoff:'提供阿什哈巴德或土库曼纳巴德的具体地址、卸货设备及在场收货人。确认承运方负责送达还是包含卸货。', charges:'单列当地派车、设备卸货和超出预约时间的等待。', destination:'土库曼斯坦 · 指定仓库', quoteNote:'请报土库曼斯坦指定仓库交付，确认最终城市、收货地址、派车、卸货及签收各由谁负责。'},
    ],
    note:'两种报价都应写明放货后从哪里交接、由谁接手，以及交接完成的凭证。',
  }, ar: {
    source: 'central_asia_route_builder',
    title: 'عشق آباد: استلام من نقطة التسليم أم توصيل إلى المستودع؟',
    intro: 'ابدأ بتحديد من يتسلّم الشحنة بعد الإفراج عنها في عشق آباد. قارن الاستلام بمركبتك مع طلب توصيل إلى مستودعك، وحدّد نقطة انتهاء كل عرض.',
    options: [
      {name:'استلام من نقطة التسليم في عشق آباد', handoff:'اطلب عنوان نقطة الاستلام وساعاتها والمستند المطلوب لتفويض السائق. حدّد قدرة مركبتك على تحميل أكبر طرد.', charges:'تحقّق من رسوم المناولة والتخزين وكيف تُحسب إذا تأخرت المركبة.', destination:'تركمانستان · عشق آباد', quoteNote:'اطلب سعراً حتى نقطة الاستلام في عشق آباد. حدّد العنوان والتفويض وساعات العمل ورسوم المناولة والتخزين.'},
      {name:'توصيل إلى مستودع المستلم', handoff:'أرسل الحي والعنوان وموعد الدخول وسعة معدات الرفع في المستودع. سمّ الشخص المخوّل بالتوقيع على التسليم.', charges:'اطلب تفصيل التوصيل المحلي وانتظار السائق والتفريغ ومصاريف إعادة المحاولة عند تعذّر الدخول.', destination:'تركمانستان · مستودع في عشق آباد', quoteNote:'اطلب سعراً إلى المستودع في عشق آباد يشمل تفصيلاً للتوصيل والانتظار والتفريغ وشروط إعادة محاولة التسليم.'},
    ],
    note:'أكّد نقطة الإفراج ونطاق التسليم مع المستورد والناقل قبل الحجز.',
  }},
  chile: { tr: {
    source: 'international_country',
    title: 'Ekipmanı limandan mı, Santiago’daki kurulum adresinde mi teslim alacaksınız?',
    intro: 'Teklifte San Antonio yer alıyorsa terminali doğrulayın. Aynı makine ve kasa listesiyle yerel nakliyecinizin limandan çekim planını, kurulum adresine teslim seçeneğiyle karşılaştırın.',
    options: [
      {
        name: 'San Antonio’da yerel nakliyeciyle çekim',
        handoff: 'Acenteden çekime açılacağı günü öğrenin. Kamyon randevusunu kimin alacağını ve çekim bilgisini montaj ekibine kimin ileteceğini belirleyin.',
        charges: 'Terminal işlemlerini, çekimi ve gerekiyorsa boş konteyner iadesini ayrı fiyatlandırın.',
        destination: 'Şili · San Antonio’da limandan çekim',
        quoteNote: 'San Antonio güzergâhı uygunsa ekipmanın yerel nakliyecimiz tarafından limandan çekilmesi için teklif verin. Terminali, çekim zamanını, masrafları ve varsa boş konteynerin iade yerini belirtin.',
      },
      {
        name: 'Santiago’da restoranın kurulum adresine teslim',
        handoff: 'Kamyonun giriş saatini, kapı ölçülerini ve en büyük kasanın ağırlığını verin. Teslim ve boşaltma sırasında sahada kimin bulunacağını bildirin.',
        charges: 'Liman sonrası taşıma, araç beklemesi ve gerekli boşaltma ekipmanını ayrı kalemlerde isteyin. Kasaların bırakılacağı noktayı fiyatla birlikte teyit edin.',
        destination: 'Şili · Santiago’da restoran kurulum adresine teslim',
        quoteNote: 'Restoran ekipmanının Santiago’daki kurulum adresine teslimi için teklif verin. Limandan çekim, teslim saati, araç beklemesi, boşaltma ekipmanı ve sahadaki teslim noktasını belirtin.',
      },
    ],
    note: 'Kurulum randevusunu kesinleştirmeden önce limandan çekim saatini ve adresteki teslim saatini taşıyıcıyla teyit edin.',
  }, pt: {
    source: 'international_country',
    title: 'Sua equipe retira no porto ou recebe na obra?',
    intro: 'Para uma proposta via San Antonio, confira o terminal efetivo. Use a mesma ficha das máquinas para avaliar a retirada pelo seu agente e a entrega coordenada com a obra em Santiago.',
    options: [
      {
        name: 'Retirada pelo agente no porto',
        handoff: 'Peça a previsão de liberação e passe ao agente as dimensões do maior engradado. Combine quem agenda o veículo e envia a confirmação de retirada à equipe da obra.',
        charges: 'Separe as despesas no terminal, a operação de retirada e, se aplicável, a devolução do contêiner vazio.',
        destination: 'Chile · retirada em San Antonio',
        quoteNote: 'Avaliar retirada pelo nosso agente se a rota passar por San Antonio. Indicar terminal previsto, liberação, custos de retirada e eventual devolução do contêiner vazio.',
      },
      {
        name: 'Entrega para instalação em Santiago',
        handoff: 'Forneça a janela da obra, as medidas da entrada e o ponto de entrega. Combine onde o caminhão pode descarregar e quem recebe cada volume.',
        charges: 'Detalhe o trecho rodoviário, a espera e o equipamento necessário para a descarga. Indique até onde vai a movimentação das caixas.',
        destination: 'Chile · entrega de equipamentos na obra em Santiago',
        quoteNote: 'Cotar transporte de equipamentos até a obra em Santiago. Indicar a previsão de retirada no porto, veículo, janela de entrega, custos de espera e escopo da descarga até o ponto acordado.',
      },
    ],
    note: 'A data da montagem depende da confirmação da liberação e da janela de entrega no endereço.',
  }, es: {
    source: 'international_country',
    title: 'San Antonio o Valparaíso para entregar en Santiago',
    intro: 'Pida dos cotizaciones para el mismo contenedor y la misma dirección en Santiago. La terminal de descarga, la cita de retiro y el regreso del contenedor vacío pueden cambiar el costo hasta la bodega.',
    options: [
      {name:'San Antonio → Santiago', handoff:'Pida el nombre de la terminal confirmada y quién coordina el retiro con el agente y el camionero.', charges:'Separe la operación en terminal, el transporte a Santiago y la devolución del vacío.', destination:'Chile · San Antonio → Santiago', quoteNote:'Compare vía San Antonio hasta la dirección en Santiago. Indique terminal, retiro y devolución del vacío.'},
      {name:'Valparaíso → Santiago', handoff:'Confirme la terminal del servicio ofrecido y cruce la cita de retiro con los horarios de la bodega.', charges:'Pida el tramo interior al mismo domicilio y confirme qué espera de camión se cobra aparte.', destination:'Chile · Valparaíso → Santiago', quoteNote:'Compare vía Valparaíso hasta la misma dirección en Santiago. Indique terminal, cita de retiro y espera de camión.'},
    ],
    note:'Cotice solo las terminales disponibles para el servicio y la fecha de salida previstos.',
  }, fr: {
    source: 'international_country',
    title: 'San Antonio ou Valparaíso pour livrer à Santiago ?',
    intro: 'Comparez le même conteneur livré à la même adresse à Santiago. Demandez un prix qui identifie le terminal, le créneau d’enlèvement et le lieu de restitution du conteneur vide.',
    options: [
      {name:'Via San Antonio', handoff:'Demandez quel terminal reçoit le navire et qui coordonne l’enlèvement avec le camionneur.', charges:'Séparez les frais de terminal, le trajet jusqu’à Santiago et le retour du vide.', destination:'Chili · San Antonio → Santiago', quoteNote:'Comparer via San Antonio vers Santiago. Indiquer terminal, rendez-vous d’enlèvement et restitution du vide.'},
      {name:'Via Valparaíso', handoff:'Faites coïncider le créneau de retrait avec les heures de réception de l’entrepôt à Santiago.', charges:'Chiffrez le même domicile et précisez à partir de quand l’attente camion est facturée.', destination:'Chili · Valparaíso → Santiago', quoteNote:'Comparer via Valparaíso vers la même adresse. Préciser le terminal, le retrait et l’attente camion.'},
    ],
    note:'Le service maritime et les créneaux se confirment pour la date, le terminal et le conteneur retenus.',
  }, ru: {
    source: 'international_country',
    title: 'Сан-Антонио или Вальпараисо для доставки в Сантьяго?',
    intro: 'Запросите два расчёта для одного контейнера и одного склада в Сантьяго. Сравните названный терминал, окно вывоза и место возврата порожнего контейнера.',
    options: [
      {name:'Через Сан-Антонио', handoff:'Уточните терминал выгрузки и кто согласует выпуск с агентом и водителем.', charges:'Разделите услуги терминала, рейс до Сантьяго и возврат порожнего контейнера.', destination:'Чили · Сан-Антонио → Сантьяго', quoteNote:'Рассчитать через Сан-Антонио до склада в Сантьяго. Указать терминал, окно вывоза и место возврата порожнего контейнера.'},
      {name:'Через Вальпараисо', handoff:'Сверьте время вывоза с часами приёмки склада и уточните, возможен ли въезд тягача.', charges:'Запросите расчёт на тот же адрес и уточните, когда начисляется плата за ожидание.', destination:'Чили · Вальпараисо → Сантьяго', quoteNote:'Рассчитать через Вальпараисо до того же склада. Указать терминал, окно вывоза и условия платного ожидания.'},
    ],
    note:'Терминал, рейс и часы выдачи уточняются для выбранного судна и даты отправки.',
  }, ar: {
    source: 'international_country',
    title: 'سان أنطونيو أم فالبارايسو للتسليم في سانتياغو؟',
    intro: 'اطلب تسعير الحاوية نفسها إلى عنوان مستودع واحد في سانتياغو. قارن محطة التفريغ وموعد استلام الحاوية وموقع إعادتها فارغة.',
    options: [
      {name:'عبر سان أنطونيو', handoff:'حدّد محطة التفريغ واسأل من ينسق الإفراج والاستلام مع وكيل الشحن والسائق.', charges:'اطلب فصل رسوم المحطة عن النقل إلى سانتياغو وتكلفة إعادة الحاوية الفارغة.', destination:'تشيلي · سان أنطونيو إلى سانتياغو', quoteNote:'قارن الشحن عبر سان أنطونيو إلى مستودع سانتياغو. حدّد محطة التفريغ وموعد الاستلام ومكان إعادة الحاوية الفارغة.'},
      {name:'عبر فالبارايسو', handoff:'طابق موعد استلام الحاوية مع ساعات عمل المستودع وتحقّق من إمكانية دخول الشاحنة.', charges:'اطلب تسعير النقل إلى العنوان نفسه وحدّد متى تبدأ رسوم انتظار الشاحنة.', destination:'تشيلي · فالبارايسو إلى سانتياغو', quoteNote:'قارن الشحن عبر فالبارايسو إلى المستودع نفسه. حدّد المحطة وموعد الاستلام وشروط احتساب انتظار الشاحنة.'},
    ],
    note:'أكّد المحطة وموعد الاستلام للرحلة وتاريخ الشحن المختارين.',
  }},
  argentina: { tr: {
    source: 'international_country',
    title: 'Buenos Aires’e test numunesi mi, ticari stok mu?',
    intro: 'Numune için teslim adresini ve test tarihini yazın. Stok teklifinde depoya kabul haftasını ve hazır olan tedarikçi partilerini belirtin. Her gönderinin ücretlerini kendi teslim noktasına göre isteyin.',
    options: [
      {
        name: 'Değerlendirme için numune gönderimi',
        handoff: 'Numuneyi test ekibinden kimin teslim alacağını, paketin ölçülerini ve son kabul tarihini bildirin. Beyan bilgilerini ithalatçıyla kontrol edin.',
        charges: 'Teslim adresine kadar taşıma bedelini ve alıcının ayrıca karşılayacağı yerel işlemleri ayrı gösterin.',
        destination: 'Arjantin · Buenos Aires’te test numunesi',
        quoteNote: 'Buenos Aires’te ürün değerlendirmesi için ayrı numune teklifi verin. Uygun taşıma seçeneğini, teslim noktasını ve yerel masrafları belirtin. Son test tarihi ve paket ölçüleri teyit edilecek.',
      },
      {
        name: 'Ticari stok partisinin depoya sevki',
        handoff: 'Tedarikçi ve koli listesini iletin. Yükün alınacağı terminali veya depoyu, kamyonu ayarlayacak kişiyi ve stok kabul saatini belirleyin.',
        charges: 'Navlun, çekim, varsa depolama, yerel taşıma ve depo boşaltmasını ayrı kalemlerde isteyin.',
        destination: 'Arjantin · Buenos Aires deposuna stok sevkiyatı',
        quoteNote: 'Buenos Aires’teki depoya ticari stok sevkiyatı için fiyat verin. Terminal veya depo teslimini, çekimi, adrese taşıma ve boşaltma ücretlerini ayrı gösterin.',
      },
    ],
    note: 'Her gönderinin evrakını ve yerel teslim sorumlusunu rezervasyondan önce ithalatçıyla teyit edin.',
  }, pt: {
    source: 'international_country',
    title: 'Que envio precisa chegar primeiro a Buenos Aires?',
    intro: 'A amostra tem uma data de avaliação. O pedido comercial tem uma data de entrada no estoque. Use o contato e o endereço de cada recebimento para comparar o escopo das duas cotações.',
    options: [
      {
        name: 'Amostra para avaliação',
        handoff: 'Identifique quem recebe para o teste, o endereço, a data-limite e as dimensões da caixa. Peça ao importador que confira os dados da amostra.',
        charges: 'Peça o valor até o ponto de recebimento e discrimine as despesas locais que ficam por conta do comprador.',
        destination: 'Argentina · amostra para avaliação em Buenos Aires',
        quoteNote: 'Cotar separadamente uma amostra para avaliação em Buenos Aires. Indicar o transporte disponível, o ponto de recebimento e os custos locais. A data de teste, as dimensões e o valor declarado serão confirmados.',
      },
      {
        name: 'Reposição comercial para o armazém',
        handoff: 'Confirme o terminal ou depósito de retirada, o contato que agenda o veículo e a janela em que o armazém recebe o lote.',
        charges: 'Discrimine frete, retirada, eventual armazenagem, entrega e descarga usando a mesma lista de volumes.',
        destination: 'Argentina · reposição comercial em Buenos Aires',
        quoteNote: 'Cotar pedido comercial para reposição em Buenos Aires. Informar terminal ou depósito, retirada, transporte até o armazém e despesas de recebimento. Considerar volumes discriminados por fornecedor.',
      },
    ],
    note: 'Confirme com o importador os responsáveis e os documentos aplicáveis a cada envio antes da coleta.',
  }, es: {
    source: 'international_country',
    title: 'Buenos Aires: separar una muestra de un pedido de reposición',
    intro: 'Una muestra con fecha de evaluación y un pedido comercial para reponer inventario pueden requerir cotizaciones distintas. Defina quién recibe cada envío y dónde termina el servicio antes de comparar precios.',
    options: [
      {name:'Muestra de evaluación', handoff:'Indique bultos, dimensiones, valor declarado, destinatario y fecha límite para recibirla.', charges:'Pida el valor hasta el punto de recepción, con entrega y gestiones en destino por separado.', destination:'Argentina · Buenos Aires', quoteNote:'Cotice una muestra de evaluación por separado. Indique modalidad disponible, recepción y alcance de entrega.'},
      {name:'Reposición comercial por Buenos Aires', handoff:'Confirme terminal o depósito, importador, domicilio de la bodega y quién coordina el retiro.', charges:'Separe flete, gastos de retiro, almacenaje cuando corresponda y traslado a la bodega.', destination:'Argentina · Puerto Buenos Aires', quoteNote:'Cotice la reposición comercial por Buenos Aires. Separe terminal o depósito, retiro y transporte hasta la bodega.'},
    ],
    note:'Confirme la modalidad y las responsabilidades con el importador antes de reservar cada envío.',
  }, fr: {
    source: 'international_country',
    title: 'Buenos Aires : séparer l’échantillon du réassort',
    intro: 'Fixez la date de réception de l’échantillon et le lieu de livraison du stock. Identifiez le destinataire de chaque envoi et demandez deux devis lorsque les échéances diffèrent.',
    options: [
      {name:'Échantillon pour validation', handoff:'Indiquez les dimensions, la valeur déclarée, le destinataire et la date limite d’évaluation.', charges:'Demandez ce que couvre le prix jusqu’au destinataire et les éventuelles opérations locales.', destination:'Argentine · Buenos Aires', quoteNote:'Chiffrer un échantillon séparément et préciser la modalité proposée, le délai visé et le périmètre de remise.'},
      {name:'Réassort commercial par Buenos Aires', handoff:'Identifiez le terminal ou dépôt, le courtier et la personne qui réserve le créneau de retrait.', charges:'Détaillez le retrait, le stockage éventuel et le trajet jusqu’à l’entrepôt.', destination:'Argentine · Port de Buenos Aires', quoteNote:'Chiffrer le réassort via Buenos Aires. Séparer terminal ou dépôt, retrait et livraison à l’entrepôt.'},
    ],
    note:'Faites confirmer à l’importateur les documents et les responsabilités propres à chaque envoi.',
  }, ru: {
    source: 'international_country',
    title: 'Буэнос-Айрес: образец на проверку и отдельное пополнение склада',
    intro: 'У образца есть дата проверки, у складской партии — график приёмки. Передайте отдельный список мест и ответственного получателя для каждой отправки.',
    options: [
      {name:'Образец для проверки', handoff:'Укажите размеры упаковки, заявленную стоимость, контакт получателя и крайний день получения.', charges:'Уточните цену до точки приёмки и какие операции по прибытии оплачиваются отдельно.', destination:'Аргентина · Буэнос-Айрес', quoteNote:'Рассчитать образец отдельно. Указать доступный способ перевозки, крайний срок получения и точку передачи.'},
      {name:'Пополнение склада через порт', handoff:'Согласуйте с импортёром терминал или склад выдачи и кто запишет машину на вывоз.', charges:'Разделите морскую перевозку, вывоз, хранение при необходимости и доставку на склад.', destination:'Аргентина · порт Буэнос-Айреса', quoteNote:'Рассчитать складскую партию через Буэнос-Айрес. Раздельно указать терминал, вывоз, возможное хранение и доставку на склад.'},
    ],
    note:'Попросите импортёра проверить документы и объём услуг отдельно по каждой отправке.',
  }, ar: {
    source: 'international_country',
    title: 'بوينس آيرس: عينة للتقييم وشحنة مستقلة لتجديد المخزون',
    intro: 'حدّد آخر موعد لاستلام العينة وموعد استقبال دفعة المخزون في المستودع. أعدّ لكل دفعة قائمة طرود وبيانات المستلم قبل طلب السعر.',
    options: [
      {name:'عينة للتقييم', handoff:'أرسل أبعاد الطرد وقيمته المصرّح بها واسم المستلم وآخر يوم للاستلام.', charges:'أكّد نطاق السعر حتى نقطة الاستلام وحدّد العمليات المحلية التي تُحسب منفصلة.', destination:'الأرجنتين · بوينس آيرس', quoteNote:'اطلب عرضاً مستقلاً للعينة يبيّن وسيلة النقل المتاحة وآخر موعد للاستلام ونقطة التسليم.'},
      {name:'دفعة تجديد المخزون عبر الميناء', handoff:'نسّق مع المستورد لتحديد محطة التفريغ أو مستودع الإفراج ومن يحجز موعد استلام الشاحنة.', charges:'اطلب فصل أجرة النقل البحري والاستلام والتخزين عند الحاجة والنقل إلى المستودع.', destination:'الأرجنتين · ميناء بوينس آيرس', quoteNote:'اطلب سعراً لدفعة المخزون عبر ميناء بوينس آيرس مع تفصيل المحطة والاستلام والتخزين المحتمل والنقل إلى المستودع.'},
    ],
    note:'اطلب من المستورد مراجعة مستندات كل دفعة وتقسيم المسؤوليات قبل الحجز.',
  }},
};

const labels = {
  en: {option:'Delivery option', handoff:'What to confirm at handover', charges:'Charges to itemise', quote:'Get a quote for this option', reference:'See route timing and sources'},
  tr: {option:'Taşıma seçeneği', handoff:'Teslimde neyi teyit etmeli?', charges:'Ayrı fiyatlandırılacak giderler', quote:'Bu seçenek için teklif alın', reference:'Güzergâh sürelerini ve kaynakları görün'},
  pt: {option:'Opção de frete', handoff:'O que confirmar na entrega', charges:'Custos a discriminar', quote:'Cotar esta opção', reference:'Ver prazos por trajeto e fontes'},
  zh: {option:'报价方案', handoff:'交接要确认什么', charges:'哪些费用要单列', quote:'按此方案询价', reference:'查看线路时效及来源'},
  ru: {option:'Вариант доставки', handoff:'Что подтвердить при передаче', charges:'Какие расходы выделить', quote:'Запросить расчёт этого варианта', reference:'Сроки перевозки и источники'},
  ar: {option:'خيار التسليم', handoff:'ما الذي يجب تأكيده عند التسليم', charges:'التكاليف التي تُفصّل', quote:'اطلب عرض سعر لهذا الخيار', reference:'راجع المدد والمصادر'},
  fr: {option:'Option de livraison', handoff:'Points de remise à confirmer', charges:'Frais à détailler', quote:'Demander un devis pour cette option', reference:'Consulter les délais et les sources'},
  es: {option:'Opción', handoff:'Qué confirmar para la entrega', charges:'Qué costos separar', quote:'Cotizar esta opción', reference:'Ver plazos y fuentes de la ruta'},
};

export function routeDecision(country: string, locale: string) {
  return decisions[country]?.[locale];
}

export default function RouteDecision({decision, country, locale, photoCaptions}: {decision: Decision; country: string; locale: string; photoCaptions?: RoutePhotoCaptions}) {
  const text = labels[locale as keyof typeof labels] ?? labels.en;
  const prefix = locale === 'en' ? '' : locale === 'zh' ? '/zh-cn' : `/${locale}`;
  return <section className="route-depth latin-arrival" id="freight-transit-reference" aria-labelledby="freight-decision-heading" dir={locale === 'ar' ? 'rtl' : undefined} data-route-decision>
    <div className="route-depth-inner">
      <h2 id="freight-decision-heading">{decision.title}</h2>
      <p className="route-depth-intro">{decision.intro}</p>
      <RouteDecisionPhotos country={country} locale={locale} captions={photoCaptions} />
      <table className="latin-transit-table freight-decision-table">
        <thead><tr><th scope="col">{text.option}</th><th scope="col">{text.handoff}</th><th scope="col">{text.charges}</th><th scope="col">{text.quote}</th></tr></thead>
        <tbody>{decision.options.map(option => {
          const params = new URLSearchParams({
            leadGoal: 'Freight Export',
            source: decision.source,
            destinationText: option.destination,
            notes: option.quoteNote,
          });
          if (option.oceanQuote) {
            params.set('freightRoute', '1');
            params.set('deliveryScope', option.oceanQuote.scope);
            if (option.oceanQuote.shipment) params.set('shipmentType', option.oceanQuote.shipment);
          }
          return <tr key={option.name}>
            <th scope="row">{option.name}</th><td>{option.handoff}</td><td>{option.charges}</td>
            <td><a aria-label={text.quote + ' · ' + option.name} {...quoteLinkProps(prefix + '/get-a-quote/?' + params)}>{text.quote} ↗</a></td>
          </tr>;
        })}</tbody>
      </table>
      <p className="route-depth-note">{decision.note} <a className="underline underline-offset-4" href="#freight-route-options">{text.reference} ↓</a></p>
    </div>
  </section>;
}
