import type { FreightDirectoryLanguage } from '../../config/freightNavigation';
import type { SiteLocale } from '../east-asia-site/contentTypes';

export type DdpLocale = FreightDirectoryLanguage | SiteLocale;
export const lanes = ['australia', 'new-zealand', 'thailand'] as const;
type Lane = typeof lanes[number];
type Copy = {
  menu: string;
  eyebrow: string;
  heading: string;
  intro: string;
  destinations: Record<Lane, [name: string, cities: string, note: string, action: string]>;
};

export const ddpCopy: Record<DdpLocale, Copy> = {
  zh: {
    menu: '双清包税到门', eyebrow: '从中国发货  /  海运拼箱', heading: '澳大利亚、新西兰、泰国\n双清包税到门询价',
    intro: '请把品名、箱数、尺寸、毛重和收货邮编发给 Heaven Born。我们会先确认能否包税到门，再列明报价包含的税费和派送范围。',
    destinations: {
      australia: ['澳大利亚', '悉尼 · 墨尔本 · 珀斯', '家具或建材送到仓库、门店时，如果现场没有叉车，请注明是否需要尾板车。', '查看澳洲线路'],
      'new-zealand': ['新西兰', '奥克兰 · 基督城', '木箱或托盘包装的货物，请附包装照片和尺寸，方便核对入境要求。', '查看新西兰线路'],
      thailand: ['泰国', '曼谷 · 春武里 · 罗勇', '曼谷送仓请提供邮编。送到春武里或罗勇工厂，可另询派送和卸货费。', '查看泰国线路'],
    },
  },
  en: {
    menu: 'Door to door · DDP', eyebrow: 'From China  /  LCL sea freight', heading: 'Door-to-door shipping with duties paid (DDP)',
    intro: 'Send your packing list and delivery postcode. Heaven Born will check DDP availability and confirm which duties, taxes and delivery charges are included.',
    destinations: {
      australia: ['Australia', 'Sydney · Melbourne · Perth', 'No forklift at the delivery address? Tell us if you need a tail lift for furniture or building materials.', 'Shipping to Australia'],
      'new-zealand': ['New Zealand', 'Auckland · Christchurch', 'Using wooden crates or pallets? Include photos and dimensions so we can check entry requirements.', 'Shipping to New Zealand'],
      thailand: ['Thailand', 'Bangkok · Chon Buri · Rayong', 'Send the Bangkok warehouse postcode. Ask separately about factory delivery and unloading in Chon Buri or Rayong.', 'Shipping to Thailand'],
    },
  },
  th: {
    menu: 'ส่งถึงที่แบบ DDP', eyebrow: 'ส่งจากจีน  /  ทางเรือแบบไม่เต็มตู้', heading: 'สอบราคาขนส่งถึงที่ รวมพิธีการศุลกากรและภาษี (DDP)',
    intro: 'มีผู้ขายอยู่แล้วก็ใช้บริการขนส่งอย่างเดียวได้ ส่งรายการสินค้าและรหัสไปรษณีย์ปลายทางให้ Heaven Born ตรวจสอบว่ารับขนส่งได้หรือไม่ พร้อมระบุภาษีและค่าจัดส่งที่รวมในใบเสนอราคา',
    destinations: {
      australia: ['ออสเตรเลีย', 'ซิดนีย์ · เมลเบิร์น · เพิร์ท', 'ถ้าจุดรับเฟอร์นิเจอร์หรือวัสดุก่อสร้างไม่มีรถยก โปรดแจ้งว่าต้องใช้รถที่มีลิฟต์ท้ายหรือไม่', 'ดูเส้นทางไปออสเตรเลีย'],
      'new-zealand': ['นิวซีแลนด์', 'โอ๊คแลนด์ · ไครสต์เชิร์ช', 'หากใช้ลังไม้หรือพาเลทไม้ กรุณาส่งรูปและขนาดบรรจุภัณฑ์เพื่อตรวจสอบข้อกำหนดนำเข้า', 'ดูเส้นทางไปนิวซีแลนด์'],
      thailand: ['ไทย', 'กรุงเทพฯ · ชลบุรี · ระยอง', 'ส่งรหัสไปรษณีย์คลังในกรุงเทพฯ หากส่งเข้าโรงงานที่ชลบุรีหรือระยอง สอบถามค่าจัดส่งและขนลงแยกได้', 'ดูเส้นทางมาไทย'],
    },
  },
  vi: {
    menu: 'Giao tận nơi · DDP', eyebrow: 'Từ Trung Quốc  /  Hàng lẻ đường biển', heading: 'Báo giá giao tận nơi đã gồm thuế (DDP)',
    intro: 'Gửi phiếu đóng gói và mã bưu chính nơi nhận để Heaven Born kiểm tra khả năng giao DDP và xác nhận các khoản thuế, phí giao hàng trong báo giá.',
    destinations: {
      australia: ['Úc', 'Sydney · Melbourne · Perth', 'Nơi nhận đồ nội thất hoặc vật liệu xây dựng không có xe nâng? Hãy cho biết nếu cần xe có bàn nâng sau.', 'Xem tuyến đi Úc'],
      'new-zealand': ['New Zealand', 'Auckland · Christchurch', 'Nếu dùng thùng hoặc pallet gỗ, hãy gửi ảnh và kích thước để kiểm tra yêu cầu nhập khẩu.', 'Xem tuyến đi New Zealand'],
      thailand: ['Thái Lan', 'Bangkok · Chon Buri · Rayong', 'Gửi mã bưu chính của kho tại Bangkok. Phí giao đến nhà máy và dỡ hàng tại Chon Buri hoặc Rayong được báo riêng.', 'Xem tuyến đi Thái Lan'],
    },
  },
  ja: {
    menu: '関税込み配送（DDP）', eyebrow: '中国発  /  海上混載便', heading: '関税・諸税込みの戸口配送（DDP）のお見積もり',
    intro: '仕入先がお決まりの場合は、輸送のみでも承ります。梱包明細とお届け先の郵便番号をお送りください。Heaven Born が対応の可否と、見積もりに含まれる税金・配送料を確認します。',
    destinations: {
      australia: ['オーストラリア', 'シドニー・メルボルン・パース', '家具や建材の納品先にフォークリフトがない場合は、テールゲートリフター付き車両の要否をお知らせください。', 'オーストラリア向け輸送'],
      'new-zealand': ['ニュージーランド', 'オークランド・クライストチャーチ', '木箱や木製パレットをご利用の場合は、輸入条件の確認用に梱包写真と寸法をお送りください。', 'ニュージーランド向け輸送'],
      thailand: ['タイ', 'バンコク・チョンブリー・ラヨーン', 'バンコクの倉庫の郵便番号をお知らせください。チョンブリーやラヨーンの工場への配送・荷下ろしは別途お見積もりします。', 'タイ向け輸送'],
    },
  },
  ko: {
    menu: '관세 포함 배송 (DDP)', eyebrow: '중국 출발  /  해상 혼재 운송', heading: '관세와 세금이 포함된 문전 배송(DDP) 견적',
    intro: '공급업체가 있다면 운송만 의뢰할 수 있습니다. 포장 명세서와 배송지 우편번호를 보내 주시면 Heaven Born이 운송 가능 여부와 견적에 포함되는 세금 및 배송비를 확인합니다.',
    destinations: {
      australia: ['호주', '시드니 · 멜버른 · 퍼스', '가구나 건축 자재를 받을 곳에 지게차가 없다면 리프트 차량이 필요한지 알려 주세요.', '호주 운송 보기'],
      'new-zealand': ['뉴질랜드', '오클랜드 · 크라이스트처치', '나무 상자나 목재 팔레트를 쓰는 경우 수입 요건을 확인할 수 있도록 포장 사진과 치수를 보내 주세요.', '뉴질랜드 운송 보기'],
      thailand: ['태국', '방콕 · 촌부리 · 라용', '방콕 창고의 우편번호를 알려 주세요. 촌부리와 라용 공장 배송 및 하역 비용은 별도로 문의해 주세요.', '태국 운송 보기'],
    },
  },
  ar: {
    menu: 'توصيل حتى الباب (DDP)', eyebrow: 'من الصين  /  شحن بحري جزئي', heading: 'عرض سعر للتوصيل حتى الباب شامل الرسوم والضرائب (DDP)',
    intro: 'أرسل قائمة التعبئة والرمز البريدي إلى Heaven Born للتحقق من إمكانية التوصيل وتحديد الرسوم والضرائب وتكاليف التوصيل المشمولة في العرض.',
    destinations: {
      australia: ['أستراليا', 'سيدني · ملبورن · بيرث', 'إذا لم تتوفر رافعة شوكية في موقع استلام الأثاث أو مواد البناء، فأخبرنا إن كنت تحتاج إلى شاحنة بمنصة رفع خلفية.', 'الشحن إلى أستراليا'],
      'new-zealand': ['نيوزيلندا', 'أوكلاند · كرايستشيرش', 'عند استخدام صناديق أو منصات خشبية، أرسل صور التغليف وأبعاده للتحقق من متطلبات الاستيراد.', 'الشحن إلى نيوزيلندا'],
      thailand: ['تايلاند', 'بانكوك · تشون بوري · رايونغ', 'أرسل الرمز البريدي للمستودع في بانكوك. اطلب سعراً منفصلاً للتوصيل والتفريغ في مصانع تشون بوري أو رايونغ.', 'الشحن إلى تايلاند'],
    },
  },
  ru: {
    menu: 'До двери · DDP', eyebrow: 'Из Китая  /  Сборный груз морем', heading: 'До двери с уплатой пошлин и налогов (DDP)',
    intro: 'Пришлите упаковочный лист и индекс получателя. Heaven Born проверит, доступна ли доставка DDP и какие налоги, пошлины и расходы входят в цену.',
    destinations: {
      australia: ['Австралия', 'Сидней · Мельбурн · Перт', 'На месте приёмки мебели или стройматериалов нет погрузчика? Уточните, нужна ли машина с гидробортом.', 'В Австралию'],
      'new-zealand': ['Новая Зеландия', 'Окленд · Крайстчерч', 'Для проверки требований к ввозу пришлите фото и размеры деревянных ящиков или поддонов.', 'В Новую Зеландию'],
      thailand: ['Таиланд', 'Бангкок · Чонбури · Районг', 'Укажите индекс склада в Бангкоке. Доставку на завод и разгрузку в Чонбури или Районге рассчитаем отдельно.', 'В Таиланд'],
    },
  },
  fr: {
    menu: 'Porte-à-porte · DDP', eyebrow: 'Depuis la Chine  /  Groupage maritime', heading: 'Livraison droits et taxes inclus (DDP)',
    intro: 'Envoyez la liste de colisage et le code postal. Heaven Born vérifiera la faisabilité et les droits, taxes et frais de livraison inclus.',
    destinations: {
      australia: ['Australie', 'Sydney · Melbourne · Perth', 'Pas de chariot élévateur à la réception des meubles ou matériaux ? Précisez si vous avez besoin d’un camion avec hayon.', 'Vers l’Australie'],
      'new-zealand': ['Nouvelle-Zélande', 'Auckland · Christchurch', 'Pour les caisses ou palettes en bois, joignez photos et dimensions afin de vérifier les conditions d’entrée.', 'Vers la Nouvelle-Zélande'],
      thailand: ['Thaïlande', 'Bangkok · Chon Buri · Rayong', 'Indiquez le code postal de l’entrepôt à Bangkok. Demandez un devis séparé pour la livraison et le déchargement en usine à Chon Buri ou Rayong.', 'Vers la Thaïlande'],
    },
  },
  es: {
    menu: 'Puerta a puerta · DDP', eyebrow: 'Desde China  /  Grupaje marítimo', heading: 'Entrega con impuestos y aranceles pagados (DDP)',
    intro: 'Envía la lista de empaque y el código postal. Heaven Born confirmará si es posible el envío DDP y qué impuestos, aranceles y gastos de entrega incluye.',
    destinations: {
      australia: ['Australia', 'Sídney · Melbourne · Perth', '¿No hay montacargas para recibir los muebles o materiales de construcción? Indica si necesitas un camión con plataforma elevadora.', 'Envíos a Australia'],
      'new-zealand': ['Nueva Zelanda', 'Auckland · Christchurch', 'Si usas cajas o palés de madera, envía fotos y medidas para comprobar los requisitos de entrada.', 'Envíos a Nueva Zelanda'],
      thailand: ['Tailandia', 'Bangkok · Chon Buri · Rayong', 'Indica el código postal del almacén en Bangkok. Pide el coste de entrega y descarga en fábrica en Chon Buri o Rayong por separado.', 'Envíos a Tailandia'],
    },
  },
  pt: {
    menu: 'Porta a porta · DDP', eyebrow: 'Da China  /  Carga marítima consolidada', heading: 'Entrega porta a porta com tributos incluídos (DDP)',
    intro: 'Envie a lista de volumes e o código postal de destino. A Heaven Born verificará se a entrega DDP está disponível e quais tributos e custos estão incluídos.',
    destinations: {
      australia: ['Austrália', 'Sydney · Melbourne · Perth', 'Não há empilhadeira para receber móveis ou materiais de construção? Informe se precisa de caminhão com plataforma elevatória.', 'Envios para a Austrália'],
      'new-zealand': ['Nova Zelândia', 'Auckland · Christchurch', 'Se usar caixas ou paletes de madeira, envie fotos e medidas para verificarmos os requisitos de entrada.', 'Envios para a Nova Zelândia'],
      thailand: ['Tailândia', 'Bangkok · Chon Buri · Rayong', 'Informe o código postal do armazém em Bangkok. Peça à parte o valor da entrega e descarga na fábrica em Chon Buri ou Rayong.', 'Envios para a Tailândia'],
    },
  },
  tr: {
    menu: 'Kapıya teslim · DDP', eyebrow: 'Çin’den  /  Parsiyel deniz taşımacılığı', heading: 'Gümrük vergileri ödenmiş kapıya teslim taşıma (DDP)',
    intro: 'Çeki listesini ve teslimat posta kodunu gönderin. Heaven Born, DDP teslimatın mümkün olup olmadığını ve fiyata dahil vergi ve masrafları teyit eder.',
    destinations: {
      australia: ['Avustralya', 'Sidney · Melbourne · Perth', 'Mobilya veya yapı malzemesi teslim edilecek yerde forklift yoksa arka liftli kamyon gerekip gerekmediğini belirtin.', 'Avustralya’ya nakliye'],
      'new-zealand': ['Yeni Zelanda', 'Auckland · Christchurch', 'Ahşap sandık veya palet kullanıyorsanız giriş koşullarını kontrol edebilmemiz için fotoğraf ve ölçüleri gönderin.', 'Yeni Zelanda’ya nakliye'],
      thailand: ['Tayland', 'Bangkok · Chon Buri · Rayong', 'Bangkok’taki deponun posta kodunu paylaşın. Chon Buri veya Rayong’daki fabrikaya teslimat ve boşaltma için ayrıca fiyat isteyin.', 'Tayland’a nakliye'],
    },
  },
};
