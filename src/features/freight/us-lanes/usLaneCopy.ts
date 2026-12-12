import type { ChicagoLocale } from '../candidate-markets/chicagoCopy';
import type { UsLaneId } from './usLanes';

type Locale = Exclude<ChicagoLocale, 'en'>;
type LocalLane = {
  title: string;
  description: string;
  intro: string;
  pickup: [title: string, body: string, title2: string, body2: string];
  costs: [oceanOrAir: string, local: string, boundary: string];
  timing: [departure: string, release: string, delivery: string];
};

const zh = {
  houston: {
    title: '中国到休斯敦海运｜码头提柜与德州到仓', description: '中国发休斯敦整柜，比较 Bayport 和 Barbours Cut 指定码头提柜，按德州 ZIP 单列短驳、底盘、等候和还柜费用。',
    intro: '货柜从中国到休斯敦后，先看船公司指定的是 Bayport 还是 Barbours Cut。把卸货地址和 ZIP 发来，分开比较到港自提和送德州仓库的总价。',
    pickup: ['Bayport 提柜', '把到货通知、柜号、可提日期发给车队，再确认预约、底盘和还空柜点。','Barbours Cut 提柜','用实际卸货码头询价。若要送仓，确认报价是否含底盘天数、到仓等卸和空柜回程。'],
    costs: ['按同一出运港、货好日和箱型比较海运段及码头收费。','提供德州收货邮编、卸货方式和收货时段，单列短驳和等候费。','核对空柜还到哪个堆场、免费时间和二次提送的费用。'],
    timing: ['根据货好日核对出港船期、到港日期及实际码头。','看放货状态、码头可提日和最后免堆日，再预约提柜。','若入仓时段晚于免堆截止，提前比较提柜后暂存与等候的费用。'],
  },
  california: {
    title: '中国到洛杉矶／长滩海运｜整柜拼箱与南加州到仓', description: '比较洛杉矶与长滩的整柜码头提柜和拼箱拆箱仓提货，用同一个南加州 ZIP 核对到仓短驳和预约费用。',
    intro: '送南加州仓库，先查实际卸的是洛杉矶港还是长滩港。用同一个 ZIP 和收货时段比较报价，再分清整柜提柜和拼箱到拆箱仓提件。',
    pickup: ['整柜到码头提柜','把具体码头、箱号和货物可提时间发给车队，核对预约及底盘。','拼箱到拆箱仓提货','确认拆箱仓（CFS）地址、放货时间和件数，按实际提货点询价。'],
    costs: ['整柜按相同箱型比价；拼箱按包装后各件尺寸、重量和拆箱费用核算。','拖车从码头或拆箱仓起算。看报价是否含底盘、尾板和预约等候。','送内陆帝国仓库时提供 ZIP 和卸货条件，确认当场卸货或落柜。'],
    timing: ['按同一备货日查洛杉矶和长滩航次，并核对是否中转。','整柜等码头可提。拼箱等拆箱仓卸柜、分货并通知可提。','确认仓库预约，再倒推提货时间；落柜要约定提空柜日期。'],
  },
  newYork: {
    title: '中国到纽约／新泽西海运｜拆箱仓提货与到仓报价', description: '中国到纽约／新泽西拼箱，核对拆箱仓（CFS）放货和免费存放期限。整柜确认实际码头，按收货 ZIP 报末段配送。',
    intro: '纽约／新泽西到港后，拼箱客户要等拆箱仓放货，整柜客户去指定码头提柜。把货站地址、最晚免费提货日和仓库 ZIP 放在同一份询价里。',
    pickup: ['拼箱拆箱仓放货','拿到 CFS 地址、放货单号、可提日和免费存放截止日，再安排车辆和入仓时段。','整柜指定码头提柜','纽瓦克、伊丽莎白和贝永是不同提柜地点，以到货通知上的码头为准，同时查还柜指引。'],
    costs: ['拼箱给逐件外箱尺寸和重量，整柜给箱型和货好日。','确认放货、文件和拆箱仓费用分别由谁收，以及超期存放如何计费。','给收货 ZIP、卸货设备和预约要求，单列到仓及等候费用。'],
    timing: ['CMA CGM 2026 年 4 月 CBX 指南列出上海到纽约港到港约 34 天。实际按订舱航次确认。','拼箱卸船后仍要等拆箱、分货和放货，以代理通知为准。','如果预约晚于免费存放截止日，先核仓租或改约费用。'],
  },
  lax: {
    title: '中国到洛杉矶 LAX 空运｜计费重与到仓报价', description: '中国到洛杉矶 LAX 空运急件，按包装尺寸和毛重核计费重。比较航空货站自提及按南加州 ZIP 到仓的报价。',
    intro: '样品、备件或补货急件从中国飞洛杉矶，给外箱尺寸、每件毛重和最晚收货时间。确认航空货站可提后，再比较机场自提和按 ZIP 送仓。',
    pickup: ['航空货站自提','以航空公司放货通知为准，确认货站地址、提货时段和放货号。','南加州按 ZIP 到仓','提供仓库邮编和收货时段，单列机场操作、卡车和等候费。'],
    costs: ['60 × 50 × 40 cm、毛重 14 kg 的外箱，按 6,000 cm³/kg 举例，体积重为 20 kg。实际除数和进位以报价为准。','把起运地操作、机场操作和末段卡车拆开比较。','带电池、液体等先申报实际品名和包装，由航空公司确认受理。'],
    timing: ['核对起运交货时间、实际航班、中转衔接和最晚收货日期。','航班落地后，向指定货站确认什么时候放货可提。','用货站提货时段和仓库收货时段倒推派车时间。'],
  },
} satisfies Record<UsLaneId, LocalLane>;

const fr = {
  houston: {
    title: 'Fret Chine–Houston | Enlèvement et livraison au Texas', description: 'Comparez le fret maritime Chine–Houston et la livraison au Texas. Identifiez Bayport ou Barbours Cut et chiffrez le camion au code ZIP.',
    intro: 'Un conteneur arrive de Chine à Houston ? Confirmez le terminal indiqué sur l’avis d’arrivée et comparez son enlèvement avec une livraison à votre entrepôt au Texas.',
    pickup: ['Enlèvement à Bayport','Transmettez au transporteur le terminal, le numéro du conteneur et la date de disponibilité. Confirmez le rendez-vous et le dépôt de retour du vide.','Enlèvement à Barbours Cut','Faites chiffrer le terminal exact, les jours de châssis et le retour au dépôt si le camion livre dans l’intérieur du Texas.'],
    costs: ['Comparez le même port de départ, le même conteneur et la même date de disponibilité.','Donnez le ZIP et les consignes de déchargement. Faites détailler le camion, le châssis et l’attente.','Demandez le lieu de retour du vide et les frais d’une seconde rotation si le conteneur doit rester à quai.'],
    timing: ['Vérifiez le départ, l’arrivée prévue et le terminal de Houston sur la même offre.','Attendez la mainlevée et vérifiez le dernier jour de franchise avant de réserver le camion.','Si l’entrepôt reçoit après la franchise, comparez le coût d’un retrait anticipé avec le stationnement au terminal.'],
  },
  california: {
    title: 'Fret Chine–Los Angeles et Long Beach | Livraison en Californie', description: 'Comparez les deux ports pour un même ZIP de Californie du Sud, avec enlèvement FCL au terminal ou retrait LCL au dépôt de dégroupage.',
    intro: 'Pour livrer un entrepôt de Californie du Sud, comparez Los Angeles et Long Beach sur le même code ZIP. Le départ du camion se fait au terminal en FCL ou au dépôt de dégroupage en LCL.',
    pickup: ['FCL au terminal maritime','Relevez le terminal sur l’avis d’arrivée. Demandez au transporteur de vérifier l’accès, le rendez-vous et le châssis.','LCL au dépôt de dégroupage','Demandez le nom et l’adresse du CFS, la disponibilité et le nombre de colis avant de faire chiffrer le camion.'],
    costs: ['Comparez les départs au même créneau. Pour le LCL, indiquez les dimensions et le poids par colis.','Séparez les frais de terminal ou de dépôt, le camion, l’attente et le hayon si nécessaire.','Pour l’Inland Empire, donnez le ZIP exact et précisez si le chauffeur attend ou dépose le conteneur.'],
    timing: ['Vérifiez le port de déchargement sur le service et tout transbordement éventuel.','Vérifiez la disponibilité au terminal en FCL ou au CFS après dégroupage en LCL.','Coordonnez l’heure d’enlèvement avec le rendez-vous d’entrepôt et le retour du vide si applicable.'],
  },
  newYork: {
    title: 'Fret maritime Chine–New York et New Jersey', description: 'Vérifiez le dépôt CFS, la date de mise à disposition du LCL ou le terminal FCL, puis chiffrez la livraison au ZIP de réception.',
    intro: 'Après l’arrivée au port de New York et du New Jersey, préparez l’enlèvement LCL au dépôt désigné ou le retrait du conteneur FCL. Donnez le ZIP de réception pour chiffrer la livraison séparément.',
    pickup: ['Enlèvement LCL au CFS','Obtenez l’adresse, la référence de mainlevée, la date de disponibilité et la fin de la franchise de stockage.','FCL au terminal assigné','Port Newark, Elizabeth et Bayonne sont des points de retrait distincts. Vérifiez le terminal sur l’avis d’arrivée, puis le rendez-vous et le retour du vide.'],
    costs: ['Donnez les dimensions et le poids des colis en LCL ou comparez une taille de conteneur identique en FCL.','Faites détailler la manutention, les documents et la mise à disposition au CFS.','Indiquez le ZIP, le quai de réception et le besoin éventuel de hayon. Demandez le prix de l’attente.'],
    timing: ['Le guide CMA CGM CBX d’avril 2026 donne 34 jours entre Shanghai et New York, port à port. Vérifiez le départ réel.','En LCL, le dégroupage et la mainlevée suivent l’arrivée du navire. Attendez l’avis du dépôt avant l’enlèvement.','Si l’entrepôt reçoit après la période gratuite, faites confirmer le coût du stockage ou du report.'],
  },
  lax: {
    title: 'Fret aérien Chine–Los Angeles LAX | Enlèvement et livraison', description: 'Calculez le poids taxable d’un envoi Chine–LAX, puis comparez le retrait au dépôt aéroportuaire avec une livraison au ZIP de réception.',
    intro: 'Pour une pièce urgente ou un réassort, indiquez les dimensions emballées, le poids brut et la date limite de réception. Comparez le retrait au dépôt LAX avec une livraison en Californie du Sud.',
    pickup: ['Retrait au dépôt du manutentionnaire','Relevez sur l’avis la référence de mainlevée, l’adresse du dépôt et les horaires de retrait.','Livraison à l’entrepôt','Donnez le ZIP et le créneau de réception. Faites détailler les frais aéroportuaires, le camion et l’attente.'],
    costs: ['Un carton de 60 × 50 × 40 cm pesant 14 kg donne 20 kg volumétriques avec un diviseur de 6 000 cm³/kg. Confirmez le diviseur et l’arrondi de l’offre.','Séparez frais de départ, manutention à LAX et livraison locale.','Déclarez les batteries, liquides ou contraintes particulières avant la réservation pour faire vérifier l’acceptation.'],
    timing: ['Confirmez l’heure de remise en Chine, le vol réel et les correspondances.','À LAX, demandez au manutentionnaire quand l’envoi sera disponible après mainlevée.','Réservez le camion selon les horaires du dépôt et le rendez-vous de l’entrepôt.'],
  },
} satisfies Record<UsLaneId, LocalLane>;

const es = {
  houston: {
    title: 'Flete de China a Houston | Retiro y entrega en Texas', description: 'Compara el retiro en Bayport o Barbours Cut con la entrega en Texas. Cotiza por ZIP el acarreo, chasis, espera y devolución del contenedor.',
    intro: 'Si tu contenedor llega a Houston, confirma si el retiro es en Bayport o Barbours Cut. Usa el ZIP del almacén para comparar el costo de retirar en puerto con el de entregar en Texas.',
    pickup: ['Retiro en Bayport','Comparte número de contenedor, disponibilidad y terminal con el transportista. Confirma la cita, el chasis y dónde devolver el vacío.','Retiro en Barbours Cut','Pide precio desde la terminal asignada e indica si habrá descarga en vivo o dejarás el contenedor en el almacén.'],
    costs: ['Compara el mismo origen, tamaño de contenedor y fecha de carga.','Por separado, cotiza acarreo al ZIP, días de chasis y espera.','Confirma el depósito de vacíos y si hay un segundo movimiento después de la descarga.'],
    timing: ['Verifica buque, llegada y terminal de Houston para ese embarque.','Comprueba liberación, disponibilidad y último día libre en terminal antes de programar el camión.','Si la cita del almacén es posterior, cotiza retiro anticipado y almacenamiento frente a esperar en terminal.'],
  },
  california: {
    title: 'Flete China–Los Ángeles y Long Beach | Entrega en California', description: 'Compara los puertos de Los Ángeles y Long Beach, retiro FCL o LCL y entrega a un mismo ZIP del sur de California.',
    intro: 'Para entregar en el sur de California, compara ambos puertos hasta el mismo almacén. Confirma si el retiro será en la terminal de contenedores o en el almacén desconsolidador (CFS).',
    pickup: ['FCL en la terminal','Verifica terminal, acceso del camión, cita y disponibilidad de chasis.','LCL en el CFS','Pide dirección de retiro, fecha de disponibilidad y número de bultos para reservar el vehículo correcto.'],
    costs: ['En FCL compara igual tamaño de contenedor. En LCL envía medidas y peso por bulto.','Cotiza desde la dirección de retiro real y pide separar chasis, espera y plataforma elevadora si la necesitas.','Para un almacén del Inland Empire, indica ZIP, cita y forma de descarga.'],
    timing: ['Compara escalas y transbordos para la fecha de disponibilidad del proveedor.','El FCL espera liberación en terminal; el LCL, descarga y disponibilidad en el CFS.','Confirma el turno de recepción y cuándo quedará libre el contenedor vacío.'],
  },
  newYork: {
    title: 'Flete marítimo China–Nueva York y Nueva Jersey', description: 'Confirma el CFS para LCL, la terminal para FCL y el último día libre. Solicita entrega a almacén en Nueva York o Nueva Jersey por ZIP.',
    intro: 'Al llegar a Nueva York o Nueva Jersey, el contenedor FCL se recoge en la terminal y la carga LCL en el CFS indicado. Confirma el punto de entrega antes de cotizar el camión al almacén.',
    pickup: ['Liberación LCL en el CFS','Pide dirección, referencia de liberación, disponibilidad y fecha límite sin almacenaje.','Retiro FCL en terminal','Newark, Elizabeth y Bayonne tienen puntos diferentes. Usa la terminal del aviso, la cita y las instrucciones de devolución.'],
    costs: ['En LCL indica peso y dimensiones de cada bulto; en FCL el tamaño del contenedor.','Separa documentos, manejo y almacenaje del CFS.','Da el ZIP y las condiciones del muelle. Comprueba si hay cargo por espera, cita o plataforma.'],
    timing: ['La guía CBX de CMA CGM de abril de 2026 indica 34 días de Shanghái a Nueva York, puerto a puerto. Confirma el viaje concreto.','En LCL, espera desconsolidación y confirmación de disponibilidad del CFS.','Compara la cita del almacén con la fecha límite sin almacenaje; cotiza un cambio si es necesario.'],
  },
  lax: {
    title: 'Carga aérea China–Los Ángeles LAX | Retiro y entrega', description: 'Cotiza carga aérea de China a LAX con peso y medidas embaladas. Compara retiro en bodega aeroportuaria y entrega por ZIP.',
    intro: 'Si necesitas repuestos o reposición urgente, envía las dimensiones embaladas, el peso bruto y la última fecha de recepción. Compara retiro en LAX con entrega al almacén.',
    pickup: ['Retiro en la bodega aérea','Consulta al agente indicado en el aviso. Confirma referencia de liberación, dirección y horario.','Entrega al almacén','Envía el ZIP y la franja de recepción. Pide desglosar manejo en LAX, transporte y espera.'],
    costs: ['Un bulto de 60 × 50 × 40 cm y 14 kg da 20 kg volumétricos usando un divisor de 6.000 cm³/kg. Confirma el divisor y el redondeo.','Separa manejo en origen, cargos de llegada y entrega local.','Declara baterías, líquidos u otros requisitos antes de reservar para que la aerolínea confirme la aceptación.'],
    timing: ['Confirma hora de entrega en origen, vuelo y cualquier conexión.','Tras aterrizar, espera que el agente de LAX confirme la disponibilidad.','Reserva el camión compatible con el horario de retiro y recepción.'],
  },
} satisfies Record<UsLaneId, LocalLane>;

const pt = {
  houston: {
    title: 'Frete China–Houston | Retirada e entrega no Texas', description: 'Compare retirada em Bayport ou Barbours Cut e entrega no Texas. Use o ZIP do armazém para cotar transporte, chassi e devolução.',
    intro: 'Seu contêiner sai da China com destino a Houston? Confirme o terminal na chegada e compare retirar no porto com receber no armazém no Texas.',
    pickup: ['Retirada em Bayport','Informe terminal, contêiner e data disponível à transportadora. Confirme agendamento e depósito de devolução.','Retirada em Barbours Cut','Use o terminal indicado no aviso e discrimine dias de chassi, espera na descarga e retorno do vazio.'],
    costs: ['Compare origem, tipo de contêiner e data de embarque iguais.','Passe o ZIP, horário e método de descarga para cotar a perna rodoviária.','Confirme a devolução e o custo de uma segunda viagem se precisar deixar o contêiner no local.'],
    timing: ['Confirme saída, terminal e chegada do serviço escolhido.','Espere a liberação e confirme o último dia livre antes de despachar o caminhão.','Se a janela do armazém for depois da franquia, compare retirada antecipada e armazenagem no terminal.'],
  },
  california: {
    title: 'Frete China–Los Angeles e Long Beach | Entrega na Califórnia', description: 'Compare FCL no terminal, LCL no armazém de desconsolidação e entrega para o mesmo ZIP no sul da Califórnia.',
    intro: 'Para entregar no sul da Califórnia, cote os dois portos para o mesmo ZIP. Confirme se a coleta será no terminal marítimo ou no armazém de desconsolidação.',
    pickup: ['FCL no terminal marítimo','Use o terminal no aviso de chegada e confirme acesso, agendamento e chassi com a transportadora.','LCL no armazém CFS','Confirme endereço do armazém, liberação e quantidade de volumes. Cote a coleta nesse endereço.'],
    costs: ['Compare FCL pelo mesmo tamanho de contêiner e LCL por dimensões e peso embalados.','Separe transporte local, chassi e eventual necessidade de plataforma elevatória.','Para o Inland Empire, passe o ZIP e confirme se o motorista espera ou deixa o contêiner.'],
    timing: ['Cheque o porto de descarga e eventual transbordo no embarque disponível.','Confirme liberação no terminal ou disponibilidade após desconsolidação.','Reserve a entrega dentro do horário do armazém e confirme a devolução do vazio.'],
  },
  newYork: {
    title: 'Frete marítimo China–Nova York e Nova Jersey', description: 'Confirme a liberação no CFS para LCL, o terminal para FCL e o fim da franquia. Cote entrega em Nova York ou Nova Jersey por ZIP.',
    intro: 'Ao chegar a Nova York ou Nova Jersey, o FCL sai do terminal indicado e o LCL do armazém de desconsolidação. Com o ponto de retirada e o ZIP, dá para cotar a entrega.',
    pickup: ['Liberação LCL no CFS','Peça endereço, referência da liberação, data disponível e fim da franquia de armazenagem.','Retirada FCL no terminal','Newark, Elizabeth e Bayonne têm pontos diferentes. Confira o aviso e confirme agendamento e devolução.'],
    costs: ['Informe tamanho do contêiner ou medidas e peso de cada volume.','Separe emissão de documentos, manuseio e armazenagem do CFS.','Informe ZIP, janela e equipamento do destinatário; cote espera e plataforma quando aplicáveis.'],
    timing: ['O guia CBX da CMA CGM de abril de 2026 indica 34 dias de Xangai a Nova York, porto a porto. Confirme o embarque.','Aguarde desconsolidação e aviso de disponibilidade do CFS.','Se o armazém só receber após a franquia, confirme custos de armazenagem ou reagendamento.'],
  },
  lax: {
    title: 'Frete aéreo China–Los Angeles LAX | Retirada e entrega', description: 'Calcule o peso tarifável no frete China–LAX e compare a retirada no terminal aéreo com entrega ao ZIP do armazém.',
    intro: 'Para peças urgentes e reposição rápida, informe peso bruto, medidas embaladas e data limite de recebimento. Compare retirada no LAX com entrega ao armazém.',
    pickup: ['Retirada no operador aéreo','Confirme endereço, referência de liberação e horário no aviso do operador responsável.','Entrega no armazém','Informe ZIP e janela de recebimento. Peça que o orçamento separe manuseio no aeroporto, transporte e espera.'],
    costs: ['Uma caixa de 60 × 50 × 40 cm e 14 kg tem 20 kg volumétricos com divisor de 6.000 cm³/kg. Confirme as regras da proposta.','Compare o preço com custos de origem, aeroporto e entrega destacados.','Declare baterias, líquidos ou condições especiais antes de confirmar a aceitação com a companhia aérea.'],
    timing: ['Confirme entrega na origem, voo e conexão conforme a carga aceita.','No LAX, confirme quando o operador disponibilizará a carga após liberação.','Combine o horário de retirada com a janela do destinatário.'],
  },
} satisfies Record<UsLaneId, LocalLane>;

const tr = {
  houston: {
    title: 'Çin–Houston denizyolu | Limandan alım ve Teksas teslimi', description: 'Bayport ve Barbours Cut için limandan alımı karşılaştırın. Teksas depo ZIP koduyla kamyon, şasi ve boş iade fiyatını isteyin.',
    intro: 'Çin’den gelen konteynerin Houston’da hangi terminale ineceğini teyit edin. Limandan alım ile Teksas’taki depoya teslimi aynı sevkiyat için karşılaştırın.',
    pickup: ['Bayport terminalinden alım','Varış bildirimiyle konteyner numarasını kamyoncuya verin. Randevuyu, şasiyi ve boş iade noktasını teyit edin.','Barbours Cut terminalinden alım','Atanan terminali belirtin. Teksas içi taşımada şasi süresini ve boş dönüş ücretini ayrı sorun.'],
    costs: ['Aynı kalkış limanı, kutu tipi ve yük hazır tarihiyle deniz navlununu karşılaştırın.','Depo ZIP kodu, boşaltma yöntemi ve kabul saatine göre kamyon fiyatı isteyin.','Boş konteynerin nereye döneceğini ve ikinci kamyon hareketinin ücretini teyit edin.'],
    timing: ['Kalkış, Houston varışı ve tahliye terminalini aynı teklifte kontrol edin.','Sahada çekilebilirlik ve son ücretsiz günü teyit edip aracı ayarlayın.','Depo randevusu geçse erken çekim ve geçici bekletme bedelini sorun.'],
  },
  california: {
    title: 'Çin–Los Angeles ve Long Beach denizyolu taşımacılığı', description: 'İki limanı aynı Güney Kaliforniya ZIP koduna göre karşılaştırın. FCL terminal alımı ve LCL CFS teslimi için ayrı fiyat alın.',
    intro: 'Güney Kaliforniya’daki aynı depo için Los Angeles ve Long Beach seçeneklerini yan yana koyun. FCL terminalden, LCL ise bildirilen CFS deposundan alınır.',
    pickup: ['Terminalden FCL alımı','Varış bildirimindeki terminali kullanın; randevu, kapı erişimi ve şasiyi taşıyıcıyla teyit edin.','CFS deposundan LCL alımı','Ayrıştırma deposunun adresini, teslim edilebilir tarihi ve koli sayısını öğrenin.'],
    costs: ['FCL için aynı kutu tipini, LCL için paket hacmi ve brüt ağırlığı baz alın.','Fiilî alım yerine göre kamyon, şasi, bekleme ve gerekiyorsa liftgate ücretlerini ayırın.','Inland Empire deposu için kesin ZIP ve boşaltma koşulunu verin.'],
    timing: ['Çıkış tarihine göre tahliye limanını ve aktarmayı teyit edin.','FCL terminal serbest bırakmasını, LCL CFS bildirimini bekler.','Depo randevusuna göre alımı ayarlayın ve gerekiyorsa boş iade gününü teyit edin.'],
  },
  newYork: {
    title: 'Çin–New York ve New Jersey denizyolu taşımacılığı', description: 'LCL için CFS adresini, FCL için terminali ve son ücretsiz günü teyit edin. Depoya teslimi ZIP koduna göre fiyatlatın.',
    intro: 'New York ve New Jersey bölgesinde parsiyel yükü bildirilen CFS deposundan, dolu konteyneri atanan terminalden çekersiniz. Araç ayarlamadan önce alım ve teslim noktalarını eşleştirin.',
    pickup: ['CFS deposunda LCL teslimi','Depo adresini, teslim referansını, yükün hazır gününü ve son ücretsiz günü isteyin.','Atanan terminalde FCL alımı','Newark, Elizabeth ve Bayonne farklı çekim noktalarıdır. Varış bildiriminden terminali, randevuyu ve boş iade talimatını kontrol edin.'],
    costs: ['LCL için paket ölçü ve ağırlıklarını, FCL için kutu tipini verin.','Belge, elleçleme ve CFS depolama masraflarını ayrı sorun.','Depo ZIP kodu, müsait randevu ve ekipman gereksinimini belirtin.'],
    timing: ['CMA CGM’in Nisan 2026 CBX rehberi Şanghay–New York için limandan limana 34 gün verir. Gerçek sefere bakın.','LCL yükü ayrıştırma ve serbest bırakmadan sonra teslim alınabilir.','Depo randevusu son ücretsiz günü geçerse bekletme ve yeniden planlama fiyatını sorun.'],
  },
  lax: {
    title: 'Çin–Los Angeles LAX hava kargo | Alım ve depoya teslim', description: 'Paket ölçüsü ve brüt ağırlıkla Çin–LAX hava kargo teklifi alın. Havaalanı deposundan alımı ve ZIP koduna teslimi karşılaştırın.',
    intro: 'Acil parça veya stok takviyesi için paket ölçüsü, brüt ağırlık ve son teslim tarihini gönderin. LAX kargo deposundan alım ile adrese teslimi kıyaslayın.',
    pickup: ['Hava kargo deposundan alım','Varış bildiriminde yazan depoyu ve işleticiyi kullanın. Teslim referansını ve alım saatini teyit edin.','Depoya teslim','ZIP kodu ve depo kabul saatini verin; havaalanı işlemleri, kamyon ve bekleme ayrı fiyatlansın.'],
    costs: ['60 × 50 × 40 cm ve 14 kg bir koli, 6.000 cm³/kg bölenle 20 kg hacim ağırlığı verir. Bölen ve yuvarlamayı teklifte doğrulayın.','Çıkış işlemleri, LAX masrafları ve son teslimi ayırın.','Pil, sıvı veya özel taşıma gereksinimini rezervasyondan önce bildirip kabulü doğrulayın.'],
    timing: ['Çıkış teslim saati, sefer ve varsa bağlantıyı teyit edin.','LAX’te uçak inişinden sonra yükün depodan alınabileceği saati sorun.','Kamyonu kargo deposunun alım saatiyle alıcının kabul aralığına göre planlayın.'],
  },
} satisfies Record<UsLaneId, LocalLane>;

const ru = {
  houston: {
    title: 'Морской фрахт Китай — Хьюстон и доставка по Техасу', description: 'Сравните выдачу в Bayport или Barbours Cut и доставку по ZIP-коду склада в Техасе. Проверьте стоимость шасси, ожидания и возврата.',
    intro: 'Контейнер из Китая идёт через Хьюстон? Уточните терминал по извещению о прибытии. Сравните самовывоз из порта с доставкой на склад по ZIP-коду в Техасе.',
    pickup: ['Вывоз из Bayport','Сообщите перевозчику номер контейнера, терминал и дату готовности. Согласуйте время въезда, шасси и возврат порожнего.','Вывоз из Barbours Cut','Укажите фактический терминал. Для доставки по Техасу запросите отдельно дни использования шасси и возврат контейнера.'],
    costs: ['Сравнивайте один порт отправления, один тип контейнера и одинаковую дату готовности.','Дайте ZIP и условия выгрузки; отдельно уточните автоплечо, шасси и ожидание.','Проверьте депо возврата, бесплатный срок и цену повторной подачи машины.'],
    timing: ['Сверьте отправление, прибытие и терминал по выбранному рейсу.','Перед заказом машины уточните выпуск, доступность и последний бесплатный день.','Если склад принимает позже, сравните досрочный вывоз и расходы на хранение.'],
  },
  california: {
    title: 'Морской фрахт Китай — Лос-Анджелес и Лонг-Бич', description: 'Сравните вывоз FCL с терминала и LCL со склада CFS в Лос-Анджелесе и Лонг-Бич с доставкой по ZIP в Южной Калифорнии.',
    intro: 'Для одного склада в Южной Калифорнии сравните оба порта по одному ZIP-коду. Уточните, где груз выдадут: на морском терминале или на складе расформирования.',
    pickup: ['Вывоз FCL с терминала','Проверьте фактический терминал по извещению, согласуйте въезд, время вывоза и шасси.','Выдача LCL на CFS','Узнайте адрес склада, дату выдачи и число мест. Запросите машину именно до этого пункта.'],
    costs: ['В FCL сравнивайте одинаковый тип контейнера, в LCL укажите габариты и вес мест.','Отдельно проверьте шасси, ожидание и разгрузочную платформу, если она нужна.','Для склада в Инленд-Эмпайр сообщите ZIP и вариант выгрузки с ожиданием или оставлением контейнера.'],
    timing: ['Сравните даты по фактическому порту выгрузки и пересадке, если она предусмотрена.','Для FCL проверьте выпуск терминалом; для LCL дождитесь извещения CFS.','Сверьте окно склада и дату возврата порожнего контейнера.'],
  },
  newYork: {
    title: 'Морской фрахт Китай — Нью-Йорк и Нью-Джерси', description: 'Уточните склад CFS для LCL, терминал для FCL, последний бесплатный день и доставку на склад по ZIP.',
    intro: 'В Нью-Йорке и Нью-Джерси сборный груз выдают на CFS, а контейнер — на указанном терминале. Уточните адрес выдачи и ZIP склада до заказа машины.',
    pickup: ['Выдача сборного груза на CFS','Запросите адрес, номер выпуска, дату готовности и окончание бесплатного хранения.','Вывоз контейнера с терминала','Ньюарк, Элизабет и Байонн — разные места выдачи. Проверьте терминал, запись и инструкцию по возврату.'],
    costs: ['Сообщите размеры и вес мест для LCL либо тип контейнера для FCL.','Уточните, кто оплачивает документы, обработку и хранение на CFS.','Укажите ZIP, время и способ разгрузки. Отдельно узнайте цену ожидания.'],
    timing: ['В справочнике CMA CGM CBX за апрель 2026 года Шанхай — Нью-Йорк занимает 34 дня порт–порт. Уточните рейс.','После прибытия судна LCL ждёт расформирования и выпуска на CFS.','Если склад принимает позже бесплатного срока, заранее уточните хранение или перенос.'],
  },
  lax: {
    title: 'Авиадоставка Китай — Лос-Анджелес LAX | Склад и выдача', description: 'Рассчитайте платный вес рейса Китай — LAX и сравните выдачу со склада аэропорта с доставкой на склад по ZIP.',
    intro: 'Для срочных запчастей и пополнения запасов сообщите габариты упаковки, вес брутто и крайний срок. Сравните самовывоз из LAX с доставкой до склада.',
    pickup: ['Выдача у оператора в LAX','Уточните склад оператора по извещению, номер выпуска и часы выдачи.','Доставка на склад','Сообщите ZIP и график склада. Попросите выделить обработку в аэропорту, машину и ожидание.'],
    costs: ['Для места 60 × 50 × 40 см и 14 кг объёмный вес при делителе 6 000 см³/кг — 20 кг. Проверьте делитель и округление в предложении.','Сравните отдельно обработку в Китае, расходы в LAX и местную перевозку.','Заранее заявите батареи, жидкости и особые условия для подтверждения приёма авиакомпанией.'],
    timing: ['Уточните срок сдачи в Китае, рейс и стыковки.','После посадки уточните у склада, когда возможна выдача.','Согласуйте машину с часами выдачи и временем приёмки склада.'],
  },
} satisfies Record<UsLaneId, LocalLane>;

const ar = {
  houston: {
    title: 'الشحن البحري من الصين إلى هيوستن والتسليم في تكساس', description: 'قارن الاستلام من بايبورت أو باربورز كت مع التسليم إلى المستودع في تكساس حسب الرمز البريدي وتكاليف الشاحنة والشاسيه.',
    intro: 'هل تصل حاويتك من الصين إلى هيوستن؟ تأكد من المحطة المحددة ثم قارن تكلفة استلامها من الميناء بالتسليم إلى مستودعك في تكساس.',
    pickup: ['الاستلام من بايبورت','أرسل رقم الحاوية وموعد جاهزيتها إلى الناقل. تحقق من موعد الدخول والشاسيه وموقع إعادة الحاوية الفارغة.','الاستلام من باربورز كت','استخدم اسم المحطة في إشعار الوصول، واطلب تسعير أيام الشاسيه والانتظار وإعادة الفارغ بشكل منفصل.'],
    costs: ['قارن ميناء الشحن وحجم الحاوية وتاريخ الجاهزية نفسه.','أرسل الرمز البريدي وموعد المستودع وطريقة التفريغ لتسعير الشاحنة.','تأكد من مستودع إعادة الفارغ وفترة السماح ورسوم الرحلة الإضافية.'],
    timing: ['راجع تاريخ الإبحار والوصول والمحطة الفعلية في العرض.','قبل طلب الشاحنة، تحقق من الإفراج وإمكانية السحب وآخر يوم مجاني.','إذا تأخر موعد المستودع، قارن السحب المبكر والتخزين برسوم البقاء في المحطة.'],
  },
  california: {
    title: 'الشحن البحري من الصين إلى لوس أنجلوس ولونغ بيتش', description: 'قارن الميناءين لنفس الرمز البريدي في جنوب كاليفورنيا. حدد استلام الحاوية من المحطة أو البضاعة المجمعة من مستودع CFS.',
    intro: 'قارن لوس أنجلوس ولونغ بيتش إلى المستودع نفسه في جنوب كاليفورنيا. تسلَّم الحاوية الكاملة من المحطة أو الطرود المجمعة من مستودع فك التجميع المحدد.',
    pickup: ['استلام حاوية كاملة','تحقق من اسم المحطة في إشعار الوصول ونسق الموعد والشاسيه مع الناقل.','استلام من مستودع فك التجميع','اطلب عنوان مستودع CFS وموعد الجاهزية وعدد الطرود قبل ترتيب المركبة.'],
    costs: ['قارن حاويات بالحجم نفسه أو أرسل أبعاد الطرود وأوزانها للشحن الجزئي.','اطلب فصل الشاحنة والشاسيه والانتظار ومنصة الرفع عند الحاجة.','للتسليم في إنلاند إمباير أرسل الرمز الدقيق وحدد إن كانت الشاحنة ستنتظر التفريغ.'],
    timing: ['قارن الإبحار إلى الميناء المحدد وتحقق من أي تبديل للسفينة.','تابع الإفراج من المحطة للحاوية، أو إشعار جاهزية البضاعة من CFS للشحن الجزئي.','طابق موعد المستودع مع موعد الاستلام وإعادة الفارغ عند الحاجة.'],
  },
  newYork: {
    title: 'الشحن البحري من الصين إلى نيويورك ونيوجيرسي', description: 'تأكد من عنوان مستودع CFS وموعد الإفراج للشحن الجزئي، أو المحطة للحاوية، ثم اطلب التسليم حسب الرمز البريدي.',
    intro: 'بعد وصول الشحنة إلى نيويورك أو نيوجيرسي، استلم الشحن الجزئي من مستودع CFS والحاوية الكاملة من المحطة المحددة. ثبّت نقطة الاستلام والرمز البريدي قبل طلب الشاحنة.',
    pickup: ['استلام الشحن الجزئي من CFS','اطلب العنوان ورقم الإفراج وتاريخ توفر الطرود وآخر يوم للتخزين المجاني.','السحب من محطة الحاويات','نيوارك وإليزابيث وبايون مواقع مختلفة. راجع إشعار الوصول وحدد موعد السحب وإعادة الفارغ.'],
    costs: ['حدد مقاس الحاوية أو أبعاد كل طرد ووزنه.','افصل رسوم المستندات والمناولة والتخزين في مستودع CFS.','أرسل الرمز البريدي وموعد الاستلام وطريقة التفريغ لتحديد رسوم الشاحنة والانتظار.'],
    timing: ['يعرض دليل CBX من CMA CGM لأبريل 2026 مثالاً بـ34 يوماً من شنغهاي إلى نيويورك بين الميناءين. تحقق من الرحلة.','الشحن الجزئي يحتاج إلى تفريغ وفرز وإفراج من المستودع بعد الوصول.','إذا تجاوز موعد المستودع فترة السماح، تحقق من تكلفة التخزين أو تغيير الموعد.'],
  },
  lax: {
    title: 'الشحن الجوي من الصين إلى مطار لوس أنجلوس LAX', description: 'قارن استلام الشحن الجوي في مطار LAX مع التوصيل حسب الرمز البريدي، واحسب الوزن المحتسب من أبعاد الطرود ووزنها الإجمالي.',
    intro: 'للقطع العاجلة أو تجديد المخزون، أرسل القياسات بعد التعبئة والوزن الإجمالي وآخر موعد للتسلم. قارن الاستلام من مستودع المطار مع التوصيل إلى موقعك.',
    pickup: ['الاستلام من مستودع الشحن الجوي','راجع المشغل في إشعار الوصول وحدد عنوان المستودع ومرجع الإفراج وأوقات العمل.','التسليم إلى المستودع','أرسل الرمز البريدي وفترة الاستلام، واطلب فصل رسوم المطار والشاحنة والانتظار.'],
    costs: ['في المثال، طرد 60 × 50 × 40 سم بوزن 14 كغ يصبح 20 كغ حجمياً بقاسم 6000 سم³/كغ. أكد طريقة الحساب في العرض.','اطلب فصل مناولة المنشأ والمطار والتسليم المحلي.','صرّح عن البطاريات والسوائل وأي متطلبات خاصة مسبقاً حتى تؤكد شركة الطيران قبولها.'],
    timing: ['تحقق من موعد تسليم الشحنة في الصين والرحلة وأي وصلة.','بعد هبوط الطائرة، انتظر إشعار الجاهزية من مشغل المستودع.','نسق موعد شاحنتك مع أوقات التسليم من المطار والاستلام في المستودع.'],
  },
} satisfies Record<UsLaneId, LocalLane>;

const th = {
  houston: {
    title: 'ขนส่งทางเรือจีน–ฮิวสตัน รับที่ท่าหรือส่งถึงคลังเท็กซัส', description: 'เปรียบเทียบรับตู้ที่ Bayport หรือ Barbours Cut กับส่งถึงคลังในเท็กซัส ใช้รหัส ZIP แยกค่ารถ แชสซี และคืนตู้เปล่า',
    intro: 'ตู้จากจีนจะลงท่าฮิวสตัน ให้ตรวจชื่อเทอร์มินัลจากใบแจ้งเรือเข้า ใช้ ZIP ปลายทางเดียวกันเทียบรับที่ท่ากับส่งคลังในเท็กซัส',
    pickup: ['รับตู้ที่ Bayport','แจ้งเลขตู้ วันพร้อมรับ และเทอร์มินัลให้ผู้ขนส่ง ยืนยันเวลานัด แชสซี และจุดคืนตู้เปล่า','รับตู้ที่ Barbours Cut','อ้างอิงท่าที่ระบุในใบแจ้ง แยกวันใช้แชสซี ค่ารอ และเที่ยวคืนตู้เมื่อส่งเข้าคลัง'],
    costs: ['เทียบต้นทาง ขนาดตู้ และวันพร้อมส่งเดียวกัน','แจ้ง ZIP วันรับ และวิธีลงสินค้าเพื่อแยกค่าลากตู้','ถามจุดคืนตู้ วันหมดเวลาฟรี และค่าเที่ยวเพิ่มหากต้องวางตู้ที่คลัง'],
    timing: ['ตรวจวันเรือออก วันถึง และท่าที่รับตู้ในใบเสนอราคาเดียวกัน','เช็กสถานะปล่อยตู้ วันพร้อมรับ และวันสุดท้ายที่ไม่เสียค่าฝากตู้ก่อนจองรถ','หากคลังรับช้า ให้เทียบค่าดึงตู้ก่อนกับค่าทิ้งตู้ไว้ที่เทอร์มินัล'],
  },
  california: {
    title: 'ขนส่งทางเรือจีน–ลอสแอนเจลิสและลองบีช', description: 'เทียบสองท่าไปยัง ZIP เดียวกันในแคลิฟอร์เนียตอนใต้ แยกรับตู้เต็มที่เทอร์มินัลและรับสินค้ารวมที่คลัง CFS',
    intro: 'ใช้ ZIP คลังเดียวกันเพื่อเทียบลอสแอนเจลิสกับลองบีช ตรวจว่าต้องรับตู้ที่เทอร์มินัลหรือรับสินค้าแยกชิ้นที่คลัง CFS',
    pickup: ['รับตู้ FCL ที่เทอร์มินัล','ใช้ชื่อท่าจากใบแจ้งเรือเข้า ถามเวลานัด ทางเข้ารถ และแชสซี','รับสินค้า LCL ที่คลัง CFS','ยืนยันที่อยู่ วันพร้อมรับและจำนวนชิ้น แล้วให้รถคิดราคาจากจุดรับจริง'],
    costs: ['เทียบขนาดตู้เดียวกัน หรือส่งขนาดพร้อมบรรจุและน้ำหนักสำหรับ LCL','แยกค่ารถ แชสซี ค่ารอ และลิฟต์ท้ายรถถ้าจำเป็น','คลังใน Inland Empire ต้องแจ้ง ZIP และยืนยันให้รถรอหรือวางตู้ไว้'],
    timing: ['ตรวจท่าลงและแผนต่อเรือสำหรับวันที่สินค้าพร้อม','FCL รอเทอร์มินัลปล่อยตู้ ส่วน LCL รอคลังแยกสินค้าแล้วแจ้งพร้อมรับ','เลือกเวลารถให้ตรงนัดคลัง และยืนยันวันเก็บตู้เปล่าถ้ามี'],
  },
  newYork: {
    title: 'ขนส่งทางเรือจีน–นิวยอร์กและนิวเจอร์ซีย์', description: 'ยืนยันคลัง CFS สำหรับ LCL หรือเทอร์มินัลสำหรับ FCL และวันหมดเวลาฝากฟรี แล้วขอราคาส่งคลังตาม ZIP',
    intro: 'สินค้า LCL รับที่คลัง CFS ส่วนตู้ FCL รับที่เทอร์มินัลในใบแจ้งเรือเข้า ขอที่อยู่รับของและ ZIP คลังปลายทางก่อนจองรถ',
    pickup: ['รับสินค้า LCL ที่ CFS','ขอที่อยู่ เลขปล่อยสินค้า วันพร้อมรับ และวันสุดท้ายที่ฝากฟรี','รับตู้ FCL ที่เทอร์มินัล','Newark, Elizabeth และ Bayonne มีจุดรับต่างกัน ตรวจเอกสาร นัดรถ และจุดคืนตู้ก่อนส่งรถ'],
    costs: ['ส่งขนาดและน้ำหนักแต่ละชิ้น หรือขนาดตู้สำหรับ FCL','ถามค่าเอกสาร ค่ายกขน และค่าฝากที่คลัง CFS แยกกัน','แจ้ง ZIP นัดเข้าคลัง และอุปกรณ์ลงของเพื่อขอราคาค่ารอหรือรถลิฟต์ท้าย'],
    timing: ['คู่มือ CBX ของ CMA CGM เดือนเมษายน 2026 ยกตัวอย่างเซี่ยงไฮ้ถึงนิวยอร์กทางเรือ 34 วัน โปรดตรวจเที่ยวจริง','LCL ต้องรอแยกสินค้าและได้รับแจ้งพร้อมรับจากคลัง','หากเวลารับเกินช่วงฝากฟรี ให้ยืนยันค่าฝากหรือค่าเปลี่ยนนัด'],
  },
  lax: {
    title: 'ขนส่งทางอากาศจีน–ลอสแอนเจลิส LAX', description: 'ขอราคาเครื่องบินจากจีนถึง LAX ตามขนาดบรรจุและน้ำหนัก เทียบรับที่คลังสนามบินกับส่งถึงคลังตาม ZIP',
    intro: 'หากอะไหล่หรือสินค้าต้องเติมด่วน แจ้งขนาดบรรจุ น้ำหนักรวม และวันรับล่าสุดที่ยอมรับได้ เทียบรับที่คลังสนามบินกับส่งถึงปลายทาง',
    pickup: ['รับเองที่คลังสินค้าสนามบิน','ตรวจที่อยู่คลังของผู้ให้บริการ รหัสปล่อย และเวลารับจากใบแจ้ง','ส่งเข้าคลังตาม ZIP','แจ้งช่วงเวลารับสินค้า ขอแยกค่าดำเนินการสนามบิน ค่ารถ และค่ารอ'],
    costs: ['กล่อง 60 × 50 × 40 ซม. หนัก 14 กก. ให้ค่าน้ำหนักปริมาตร 20 กก. เมื่อหารด้วย 6,000 ซม.³/กก. ยืนยันตัวหารและการปัดเศษกับผู้เสนอราคา','แยกค่าดำเนินการต้นทางและสนามบินกับค่าขนส่งช่วงปลาย','แจ้งแบตเตอรี่ ของเหลว หรือเงื่อนไขเฉพาะให้สายการบินประเมินก่อนจอง'],
    timing: ['ยืนยันเวลาส่งมอบในจีน เที่ยวบิน และการต่อเครื่อง','เมื่อเครื่องถึง ให้คลังสนามบินยืนยันวันพร้อมรับ','จองรถให้ตรงเวลารับของจากสนามบินและช่วงรับของที่คลัง'],
  },
} satisfies Record<UsLaneId, LocalLane>;

const vi = {
  houston: {
    title: 'Vận tải biển Trung Quốc – Houston và giao kho Texas', description: 'So sánh lấy container tại Bayport hoặc Barbours Cut với giao kho Texas theo ZIP, tách cước xe, moóc và trả vỏ.',
    intro: 'Container từ Trung Quốc đến Houston sẽ được dỡ tại bến ghi trong thông báo hàng đến. Xác nhận bến rồi so giá tự lấy với giá giao kho Texas theo ZIP.',
    pickup: ['Lấy container ở Bayport','Gửi số container, ngày sẵn sàng và tên bến cho hãng xe. Xác nhận lịch lấy, moóc và điểm trả vỏ.','Lấy container ở Barbours Cut','Báo đúng bến để tính giá. Hỏi riêng thời gian dùng moóc, phí chờ dỡ và chặng trả vỏ rỗng.'],
    costs: ['So sánh cùng cảng đi, loại container và ngày hàng sẵn sàng.','Gửi ZIP, khung giờ nhận và cách dỡ để tách giá kéo container.','Xác nhận nơi trả vỏ, hạn miễn phí và phí lượt xe thứ hai nếu phải hạ container.'],
    timing: ['Kiểm ngày tàu đi, ngày cập và bến Houston trên cùng một báo giá.','Kiểm trạng thái giải phóng, ngày có thể lấy và ngày miễn phí cuối trước khi đặt xe.','Nếu kho nhận muộn, so chi phí kéo ra sớm với lưu tại bến.'],
  },
  california: {
    title: 'Vận tải biển Trung Quốc – Los Angeles và Long Beach', description: 'So hai cảng đến cùng ZIP miền Nam California. Phân biệt lấy FCL ở bến và lấy LCL tại kho rút hàng CFS.',
    intro: 'Dùng cùng ZIP và giờ nhận để so Los Angeles với Long Beach. Kiểm tra địa chỉ lấy hàng thực tế, bến container FCL hoặc kho CFS cho LCL.',
    pickup: ['Lấy FCL tại bến','Dùng tên bến trong thông báo hàng đến. Hỏi hãng xe về lịch hẹn, cổng vào và moóc.','Lấy LCL tại kho CFS','Xác nhận địa chỉ rút hàng, ngày có thể lấy và số kiện trước khi đặt xe.'],
    costs: ['So giá FCL theo cùng cỡ container hoặc gửi kích thước và cân nặng từng kiện LCL.','Tách giá xe, moóc, chờ và bửng nâng nếu cần.','Kho Inland Empire cần ZIP chính xác và cách dỡ, cho xe chờ hay hạ container.'],
    timing: ['Xem cảng dỡ và chặng chuyển tải của chuyến phù hợp ngày hàng sẵn sàng.','FCL chờ bến giải phóng, LCL chờ kho rút và thông báo có hàng.','Ghép lịch lấy hàng với lịch nhận kho và hạn trả vỏ nếu có.'],
  },
  newYork: {
    title: 'Vận tải biển Trung Quốc – New York và New Jersey', description: 'Xác nhận kho CFS cho hàng lẻ, bến cho FCL và hạn lưu miễn phí. Hỏi giá giao kho New York hoặc New Jersey theo ZIP.',
    intro: 'Sau khi tàu đến, hàng LCL lấy ở kho rút hàng và FCL lấy tại bến được chỉ định. Có địa chỉ lấy và ZIP kho nhận thì mới so được cước xe cuối chặng.',
    pickup: ['Nhận LCL ở kho CFS','Hỏi địa chỉ, mã giải phóng, ngày hàng sẵn sàng và hạn lưu miễn phí trước khi gọi xe.','Lấy FCL tại bến','Newark, Elizabeth và Bayonne có địa điểm khác nhau. Dùng thông báo hàng đến để nhận đúng bến và trả đúng nơi.'],
    costs: ['Gửi loại container, hoặc kích thước và cân nặng theo kiện.','Hỏi riêng phí chứng từ, xử lý, lưu kho và giải phóng hàng.','Gửi ZIP, giờ nhận, điều kiện cầu kho và nhu cầu bửng nâng để tính xe.'],
    timing: ['Tài liệu CBX tháng 4/2026 của CMA CGM nêu 34 ngày Thượng Hải – New York giữa hai cảng. Hãy kiểm tra chuyến đặt thực tế.','LCL còn phải rút container, chia lô và chờ thông báo nhận hàng.','Nếu lịch nhận kho vượt hạn lưu miễn phí, hỏi giá lưu kho hoặc đổi hẹn trước.'],
  },
  lax: {
    title: 'Vận tải hàng không Trung Quốc – Los Angeles LAX', description: 'Tính trọng lượng tính cước theo thùng đã đóng. So sánh nhận ở kho sân bay LAX và giao kho Nam California theo ZIP.',
    intro: 'Với phụ tùng hoặc đơn bổ sung cần gấp, gửi kích thước đã đóng, khối lượng cả bì và hạn nhận. So sánh tự lấy từ kho sân bay với giao về kho.',
    pickup: ['Lấy tại kho hàng không LAX','Xác nhận đơn vị xử lý ghi trên thông báo, địa chỉ kho, mã giải phóng và giờ lấy hàng.','Giao kho theo ZIP','Cho biết mã ZIP và giờ kho nhận. Yêu cầu tách phí sân bay, xe giao và chờ dỡ.'],
    costs: ['Kiện 60 × 50 × 40 cm, 14 kg có trọng lượng thể tích 20 kg theo hệ số 6.000 cm³/kg. Xác nhận hệ số và cách làm tròn.','Tách xử lý ở Trung Quốc, phí LAX và giao cuối chặng.','Khai báo pin, chất lỏng hoặc yêu cầu riêng trước khi đặt để hãng bay xác nhận có nhận hay không.'],
    timing: ['Chốt giờ giao ở Trung Quốc, chuyến bay và điểm nối nếu có.','Sau khi hạ cánh, chờ kho LAX thông báo giờ có thể lấy.','Đặt xe theo giờ kho sân bay giao hàng và giờ bên nhận mở cửa.'],
  },
} satisfies Record<UsLaneId, LocalLane>;

export const usLaneLocalizedCopy: Record<Locale, Record<UsLaneId, LocalLane>> = { zh, fr, es, ru, ar, pt, tr, th, vi };
