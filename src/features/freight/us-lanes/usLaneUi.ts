import type { ChicagoLocale } from '../candidate-markets/chicagoCopy';

type Chrome = [home: string, parent: string, breadcrumb: string, pageLanguage: string, route: string, onPage: string, related: string, source: string, usRoutes: string];
type Quote = [zip: string, warehouse: string, help: string, pickup: string, enterZip: string];
type Sections = [pickup: string, cost: string, timing: string, ready: string, ocean: string, air: string, oceanService: string, airService: string, lcl: string, chicago: string, article: string];
type Steps = [start: string, delivery: string, mainLeg: string, localCosts: string, risk: string, departure: string, release: string, final: string];
type Captions = [houston: string, california: string, newYork: string, lax: string, dock: string, count: string, rail: string, load: string, pack: string];

function ui(chrome: Chrome, quote: Quote, sections: Sections, steps: Steps, captions: Captions, inputs: [string,string,string,string]) {
  const [home, parent, breadcrumb, pageLanguage, route, onPage, related, source, usRoutes] = chrome;
  const [zip, warehouse, help, pickup, enterZip] = quote;
  const [pickupTitle, cost, timing, ready, ocean, air, oceanService, airService, lcl, chicago, article] = sections;
  const [start, delivery, mainLeg, localCosts, risk, departure, release, final] = steps;
  return {
    home, parent, breadcrumb, pageLanguage, route, onPage, related, source, usRoutes,
    zip, warehouse, help, pickup, enterZip, pickupTitle, cost, timing, ready,
    ocean, air, oceanService, airService, lcl, chicago, article, start, delivery,
    costs: [mainLeg, localCosts, risk], timingSteps: [departure, release, final],
    captions, inputs,
  };
}

export const usLaneUi = {
  en: ui(
    ['Home','United States freight','Breadcrumb','Page language','Shipment route','On this page','Related freight pages','Source','U.S. freight routes'],
    ['U.S. warehouse ZIP code','Quote warehouse delivery','Enter the 5-digit ZIP if known. Add your origin and cargo in the next step.','Quote pickup','Enter receiving ZIP'],
    ['Pickup options','Quote breakdown','Transit and release','Quote checklist','Ocean freight','Air freight','Ocean freight services','Air freight services','How ocean LCL works','Chicago rail and Midwest warehouse delivery','New York / New Jersey LCL pickup guide'],
    ['China origin','U.S. warehouse delivery','Main freight leg','Local charges','What to confirm','Departure','Cargo release','Final delivery'],
    ['Bayport Container Terminal, 2016','Port of Los Angeles, 2021','Port Newark–Elizabeth, 2014','Cathay Cargo aircraft at LAX, August 2026','Freight handover at a truck','Warehouse receiving and carton count','Container transfer at Long Beach','Forklift loading packaged freight','Cargo net over packaged cartons'],
    ['China origin and cargo-ready date','Package dimensions and gross weight or container size','Pickup point or receiving ZIP and hours','Any equipment or special handling needed'],
  ),
  zh: ui(
    ['首页','美国货运总览','面包屑','页面语言','运输路线','本页内容','相关货运页','查看来源','美国货运路线'],
    ['美国收货仓 ZIP 邮编','询到仓报价','知道邮编可填五位数字。下一步补起运地和货物资料。','询自提报价','填写收货 ZIP'],
    ['自提与送仓','费用怎么拆','时效与放货','询价需提供什么','海运','空运','海运服务','空运服务','海运拼箱服务','芝加哥海铁联运与中西部到仓','纽约／新泽西拼箱提货指南（英语）'],
    ['中国起运地','送美国仓库','主运输费','当地费用','报价前确认','起运','到达与放货','送仓'],
    ['Bayport 集装箱码头，2016 年','洛杉矶港装卸，2021 年','纽瓦克–伊丽莎白码头，2014 年','国泰货机在 LAX，2026 年 8 月','车辆装卸交接参考','仓库清点纸箱参考','长滩港集装箱转运','叉车装卸包装货物参考','货网固定纸箱参考'],
    ['中国起运城市和货好日','包装后尺寸、毛重或箱型','自提点，或收货 ZIP 和时段','卸货设备或特殊处理要求'],
  ),
  fr: ui(
    ['Accueil','Fret vers les États-Unis','Fil d’Ariane','Langue de la page','Itinéraire','Sur cette page','Services et itinéraires','Voir la source','Itinéraires de fret aux États-Unis'],
    ['Code ZIP de l’entrepôt américain','Chiffrer la livraison','Saisissez le ZIP à cinq chiffres si connu. Ajoutez ensuite l’origine et la marchandise.','Chiffrer l’enlèvement','Saisir le ZIP'],
    ['Points d’enlèvement','Postes du devis','Délais et mise à disposition','Informations pour le devis','Fret maritime','Fret aérien','Service maritime','Service aérien','Groupage maritime LCL','Chicago et livraison dans le Midwest','Guide LCL New York / New Jersey (anglais)'],
    ['Départ de Chine','Livraison à l’entrepôt','Transport principal','Frais locaux','Points à confirmer','Départ','Mise à disposition','Livraison finale'],
    ['Terminal de Bayport, 2016','Port de Los Angeles, 2021','Port Newark–Elizabeth, 2014','Avion-cargo à LAX, août 2026','Exemple de remise au camion','Comptage de cartons en entrepôt','Transfert de conteneur à Long Beach','Chariot manipulant des colis','Filet de retenue sur des cartons'],
    ['Ville de départ en Chine et date de disponibilité','Dimensions, poids brut ou taille du conteneur','Lieu d’enlèvement, ou ZIP et horaires de réception','Équipement ou manutention nécessaire'],
  ),
  es: ui(
    ['Inicio','Flete a Estados Unidos','Ruta de navegación','Idioma de la página','Itinerario','En esta página','Servicios relacionados','Ver fuente','Rutas de carga en Estados Unidos'],
    ['ZIP del almacén en EE. UU.','Cotizar entrega a almacén','Si lo conoces, indica el ZIP de cinco dígitos. Añade el origen y la carga en el paso siguiente.','Cotizar retiro','Indicar ZIP'],
    ['Opciones de retiro','Desglose de la cotización','Tránsito y liberación','Datos para cotizar','Flete marítimo','Carga aérea','Servicio marítimo','Servicio aéreo','Carga marítima LCL','Chicago y entrega al Medio Oeste','Guía de retiro LCL de NY/NJ (inglés)'],
    ['Salida de China','Entrega al almacén','Transporte principal','Cargos locales','Por confirmar','Salida','Liberación','Entrega final'],
    ['Terminal Bayport, 2016','Puerto de Los Ángeles, 2021','Puerto Newark–Elizabeth, 2014','Avión de carga en LAX, agosto de 2026','Ejemplo de entrega al camión','Recuento de cajas en almacén','Transferencia de contenedor en Long Beach','Carretilla manejando carga embalada','Red de sujeción sobre cajas'],
    ['Origen en China y fecha de disponibilidad','Dimensiones, peso bruto o tamaño del contenedor','Punto de retiro o ZIP y horario de recepción','Equipo o manipulación especial'],
  ),
  ru: ui(
    ['Главная','Перевозки в США','Хлебные крошки','Язык страницы','Маршрут','На этой странице','Связанные маршруты','Источник','Грузовые маршруты США'],
    ['ZIP-код склада в США','Запросить доставку','Укажите пятизначный ZIP, если он известен. На следующем шаге добавьте отправление и груз.','Запросить самовывоз','Указать ZIP'],
    ['Варианты выдачи','Состав цены','Сроки и выпуск','Данные для расчёта','Морской фрахт','Авиаперевозка','Морские перевозки','Авиаперевозки','Морская перевозка LCL','Чикаго и доставка по Среднему Западу','Руководство по LCL в Нью-Йорке и Нью-Джерси (английский)'],
    ['Отправление из Китая','Доставка на склад','Основная перевозка','Местные расходы','Что подтвердить','Отправление','Выдача груза','Доставка'],
    ['Терминал Bayport, 2016 год','Порт Лос-Анджелеса, 2021 год','Порт Ньюарк–Элизабет, 2014 год','Грузовой самолёт в LAX, август 2026 года','Пример передачи груза на автомобиль','Подсчёт коробок на складе','Перегрузка контейнера в Лонг-Бич','Погрузчик обрабатывает упакованный груз','Сетка для крепления коробок'],
    ['Город отправления в Китае и дата готовности','Размеры и вес брутто либо тип контейнера','Место выдачи или ZIP и часы приёмки','Требования к оснащению и обработке'],
  ),
  ar: ui(
    ['الرئيسية','الشحن إلى الولايات المتحدة','مسار التنقل','لغة الصفحة','مسار الشحنة','في هذه الصفحة','خدمات ومسارات أخرى','المصدر','مسارات الشحن في الولايات المتحدة'],
    ['الرمز البريدي للمستودع في الولايات المتحدة','اطلب سعر التسليم للمستودع','أدخل الرمز البريدي المكوّن من خمسة أرقام إن توفر. أضف المنشأ والبضاعة في الخطوة التالية.','اطلب سعر الاستلام','أدخل الرمز البريدي'],
    ['خيارات الاستلام','تفصيل عرض السعر','المدة والإفراج','بيانات طلب السعر','شحن بحري','شحن جوي','خدمة الشحن البحري','خدمة الشحن الجوي','شحن بحري جزئي','شيكاغو والتسليم إلى الغرب الأوسط','دليل استلام الشحن الجزئي في نيويورك ونيوجيرسي (بالإنجليزية)'],
    ['المغادرة من الصين','التسليم إلى المستودع','مرحلة النقل الرئيسية','الرسوم المحلية','ما يجب تأكيده','المغادرة','الإفراج عن البضاعة','التوصيل النهائي'],
    ['محطة بايبورت، 2016','ميناء لوس أنجلوس، 2021','ميناء نيوارك–إليزابيث، 2014','طائرة شحن في مطار LAX، أغسطس 2026','مثال لتسليم البضاعة إلى الشاحنة','عد الطرود في المستودع','نقل حاوية في لونغ بيتش','رافعة شوكية تحمل بضائع معبأة','شبكة لتثبيت الطرود'],
    ['مدينة المنشأ في الصين وتاريخ جاهزية الشحنة','الأبعاد والوزن الإجمالي أو مقاس الحاوية','نقطة الاستلام أو الرمز البريدي وساعات العمل','معدات التفريغ أو أي مناولة خاصة'],
  ),
  pt: ui(
    ['Início','Frete para os Estados Unidos','Navegação estrutural','Idioma da página','Rota da carga','Nesta página','Rotas relacionadas','Ver fonte','Rotas de frete nos EUA'],
    ['Código ZIP do armazém nos EUA','Cotar entrega no armazém','Se souber, informe o ZIP de cinco dígitos. Preencha origem e carga na próxima etapa.','Cotar retirada','Informar ZIP'],
    ['Opções de retirada','Itens da cotação','Prazo e liberação','Dados para cotação','Frete marítimo','Frete aéreo','Serviço marítimo','Serviço aéreo','Frete marítimo LCL','Chicago e entrega no Meio-Oeste','Guia de retirada LCL em Nova York/Nova Jersey (inglês)'],
    ['Origem na China','Entrega no armazém','Transporte principal','Custos locais','O que confirmar','Embarque','Liberação','Entrega final'],
    ['Terminal Bayport, 2016','Porto de Los Angeles, 2021','Porto Newark–Elizabeth, 2014','Avião cargueiro no LAX, agosto de 2026','Exemplo de entrega ao caminhão','Contagem de caixas no armazém','Transferência de contêiner em Long Beach','Empilhadeira movimentando carga embalada','Rede de contenção sobre caixas'],
    ['Cidade de coleta na China e data da carga pronta','Dimensões, peso bruto ou tamanho do contêiner','Local de retirada ou ZIP e horário de recebimento','Equipamento ou manuseio necessário'],
  ),
  tr: ui(
    ['Ana sayfa','ABD taşımacılığı','Gezinti yolu','Sayfa dili','Yük rotası','Bu sayfada','İlgili rotalar','Kaynağı inceleyin','ABD yük rotaları'],
    ['ABD depo ZIP kodu','Depoya teslim fiyatı alın','Biliyorsanız beş haneli ZIP kodunu girin. Çıkış ve yük bilgilerini sonraki adımda ekleyin.','Alım fiyatı isteyin','ZIP kodu girin'],
    ['Alım seçenekleri','Teklif kalemleri','Süre ve yükün serbest bırakılması','Teklif için gerekenler','Denizyolu','Hava kargo','Denizyolu hizmetleri','Hava kargo hizmetleri','Denizyolu parsiyel yük','Chicago ve Ortabatı depo teslimi','New York / New Jersey LCL alım rehberi (İngilizce)'],
    ['Çin çıkışı','Depoya teslim','Ana taşıma','Yerel ücretler','Teyit edilecekler','Çıkış','Alıma hazır','Son teslim'],
    ['Bayport terminali, 2016','Los Angeles Limanı, 2021','Newark–Elizabeth Limanı, 2014','LAX’te kargo uçağı, Ağustos 2026','Araca yük teslimi örneği','Depoda koli sayımı','Long Beach’te konteyner aktarımı','Paketli yükü taşıyan forklift','Kolilerin üzerine gerilmiş yük ağı'],
    ['Çin çıkış şehri ve hazır olma tarihi','Paket ölçüleri, brüt ağırlık veya kutu tipi','Alım noktası ya da ZIP ve depo kabul saati','Boşaltma veya özel elleçleme şartları'],
  ),
  th: ui(
    ['หน้าแรก','ขนส่งไปสหรัฐอเมริกา','เส้นทางหน้าเว็บ','ภาษาในหน้านี้','เส้นทางขนส่ง','ในหน้านี้','เส้นทางที่เกี่ยวข้อง','ดูแหล่งข้อมูล','เส้นทางขนส่งในสหรัฐฯ'],
    ['รหัส ZIP ของคลังในสหรัฐฯ','ขอราคาส่งเข้าคลัง','กรอกรหัส ZIP ห้าหลักถ้าทราบ แล้วเพิ่มต้นทางและข้อมูลสินค้าในขั้นถัดไป','ขอราคารับเอง','กรอกรหัส ZIP'],
    ['ทางเลือกรับสินค้า','รายการค่าใช้จ่าย','ระยะเวลาและการปล่อยสินค้า','ข้อมูลสำหรับขอราคา','ขนส่งทางเรือ','ขนส่งทางอากาศ','บริการขนส่งทางเรือ','บริการขนส่งทางอากาศ','บริการสินค้ารวมทางเรือ','ชิคาโกและส่งคลังในมิดเวสต์','คู่มือรับ LCL นิวยอร์กและนิวเจอร์ซีย์ (อังกฤษ)'],
    ['ต้นทางในจีน','ส่งเข้าคลัง','ค่าขนส่งหลัก','ค่าใช้จ่ายในพื้นที่','สิ่งที่ต้องยืนยัน','ออกเดินทาง','พร้อมรับสินค้า','ส่งถึงปลายทาง'],
    ['เทอร์มินัล Bayport ปี 2016','ท่าเรือลอสแอนเจลิส ปี 2021','ท่าเรือ Newark–Elizabeth ปี 2014','เครื่องบินขนส่งสินค้าที่ LAX สิงหาคม 2026','ตัวอย่างส่งมอบสินค้าให้รถ','นับกล่องที่คลังสินค้า','ย้ายตู้สินค้าที่ลองบีช','รถยกเคลื่อนสินค้าบรรจุหีบห่อ','ตาข่ายยึดกล่องสินค้า'],
    ['เมืองต้นทางในจีนและวันพร้อมส่ง','ขนาดบรรจุ น้ำหนักรวม หรือขนาดตู้','จุดรับ หรือ ZIP และเวลารับของคลัง','อุปกรณ์ลงของหรือเงื่อนไขพิเศษ'],
  ),
  vi: ui(
    ['Trang chủ','Vận chuyển đến Hoa Kỳ','Đường dẫn','Ngôn ngữ trang','Lộ trình','Trong trang này','Tuyến liên quan','Xem nguồn','Tuyến vận chuyển tại Hoa Kỳ'],
    ['Mã ZIP kho nhận tại Hoa Kỳ','Hỏi giá giao kho','Điền ZIP năm chữ số nếu biết. Thêm nơi gửi và thông tin hàng ở bước sau.','Hỏi giá tự lấy','Nhập mã ZIP'],
    ['Phương án nhận hàng','Các khoản trong báo giá','Thời gian và giải phóng hàng','Thông tin cần để báo giá','Vận tải biển','Vận tải hàng không','Dịch vụ vận tải biển','Dịch vụ vận tải hàng không','Hàng lẻ LCL đường biển','Chicago và giao kho ở Trung Tây','Hướng dẫn nhận LCL New York/New Jersey (tiếng Anh)'],
    ['Điểm gửi tại Trung Quốc','Giao kho nhận','Cước chặng chính','Phí địa phương','Chi tiết cần xác nhận','Khởi hành','Giải phóng hàng','Giao cuối chặng'],
    ['Bến Bayport, 2016','Cảng Los Angeles, 2021','Cảng Newark–Elizabeth, 2014','Máy bay chở hàng tại LAX, tháng 8/2026','Ví dụ bàn giao hàng cho xe','Đếm kiện tại kho','Chuyển container tại Long Beach','Xe nâng xử lý hàng đã đóng kiện','Lưới giữ các thùng hàng'],
    ['Thành phố gửi ở Trung Quốc và ngày hàng sẵn sàng','Kích thước đã đóng, trọng lượng cả bì hoặc loại container','Điểm lấy hàng hoặc ZIP và giờ nhận','Thiết bị dỡ hoặc yêu cầu xử lý riêng'],
  ),
} satisfies Record<ChicagoLocale, ReturnType<typeof ui>>;
