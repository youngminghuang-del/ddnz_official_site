import type { Language } from '../../i18n/translations';

export type FactoryHomeLanguage = Language | 'th' | 'vi';

type FactoryEvidenceCopy = {
  title: string;
  intro: string;
  enquiryAction: string;
  checksTitle: string;
  checks: readonly (readonly [title: string, detail: string])[];
  workshopAction: string;
  testAction: string;
  photos: Record<'02' | '12', readonly [title: string, caption: string]>;
};

export const factoryEvidenceCopy: Record<FactoryHomeLanguage, FactoryEvidenceCopy> = {
  en: {
    title: 'Source directly from factories in China',
    intro: 'Tell us the model or what you need it for, and roughly how many units. We’ll confirm which specifications are available, the minimum order and the lead time, and agree on what to check before you place the order.',
    enquiryAction: 'Ask about minimums and lead times',
    checksTitle: 'How we check bulk orders',
    checks: [
      ['Before production', 'Approve the sample, dimensions and packaging, and agree on what counts as a pass.'],
      ['During production', 'Follow up at the agreed stages and confirm any changes to the specifications or packaging.'],
      ['Before shipment', 'Check that the goods work, count the units, check the carton markings and record anything that needs fixing.'],
    ],
    workshopAction: 'Browse commercial kitchen equipment',
    testAction: 'Choose an ice machine by output',
    photos: {
      '02': ['Commercial kitchen equipment workshop', 'The team inspects a cabinet next to batches of metal panels.'],
      '12': ['Weighing ice machine output', 'The ice goes straight on the scale. Compare results using the test duration, room temperature and inlet water temperature.'],
    },
  },
  zh: {
    title: '从中国源头工厂采购',
    intro: '发来产品型号或用途，以及预计采购数量。我们会核对能做的规格、起订量和交期，下单前把验货项目定下来。',
    enquiryAction: '问起订量和交期',
    checksTitle: '批量订单怎么验货',
    checks: [
      ['量产前', '确认样品、尺寸和包装，定好验收标准。'],
      ['生产中', '按约定跟进关键工序。规格或包装有变动，先确认再继续。'],
      ['出货前', '检查成品功能、数量和外箱标识，记录需要处理的问题。'],
    ],
    workshopAction: '看商用餐厨设备',
    testAction: '按产冰量选制冰机',
    photos: {
      '02': ['商用餐厨设备车间', '现场人员在核对柜体，一旁成批摆放着金属板件。'],
      '12': ['制冰机产冰量实测', '出冰后上秤。比产冰量时，还要对照测试时长、室温和进水温度。'],
    },
  },
  ru: {
    title: 'Закупка напрямую у производителей в Китае',
    intro: 'Сообщите модель или назначение товара и примерный объём заказа. Мы уточним доступные характеристики, минимальную партию и сроки, а до заказа согласуем, что нужно проверить.',
    enquiryAction: 'Узнать минимальную партию и сроки',
    checksTitle: 'Как проверяем оптовые заказы',
    checks: [
      ['До запуска партии', 'Утверждаем образец, размеры и упаковку, согласуем критерии приёмки.'],
      ['В ходе производства', 'Проверяем согласованные этапы. Изменения характеристик или упаковки сначала согласуем.'],
      ['Перед отгрузкой', 'Проверяем работу изделий, количество и маркировку коробок. Записываем, что нужно исправить.'],
    ],
    workshopAction: 'Оборудование для профессиональной кухни',
    testAction: 'Подобрать льдогенератор по производительности',
    photos: {
      '02': ['Цех оборудования для профессиональной кухни', 'Сотрудники осматривают корпус шкафа, рядом стоят партии металлических панелей.'],
      '12': ['Замер производительности льдогенератора', 'Готовый лёд взвешивают. При сравнении учитывают длительность замера, температуру воздуха и воды на входе.'],
    },
  },
  fr: {
    title: 'Acheter directement auprès de fabricants en Chine',
    intro: 'Indiquez le modèle ou l’usage prévu, ainsi que la quantité approximative. Nous vérifierons les caractéristiques réalisables, le minimum de commande et le délai, puis conviendrons des points à contrôler avant de passer commande.',
    enquiryAction: 'Demander le minimum de commande et le délai',
    checksTitle: 'Comment nous contrôlons une commande en gros',
    checks: [
      ['Avant la série', 'Valider l’échantillon, les dimensions et l’emballage, puis fixer les critères de réception.'],
      ['Pendant la fabrication', 'Suivre les étapes convenues et valider tout changement de caractéristiques ou d’emballage.'],
      ['Avant l’expédition', 'Vérifier le fonctionnement, les quantités et le marquage des cartons. Noter les points à corriger.'],
    ],
    workshopAction: 'Voir le matériel de cuisine professionnelle',
    testAction: 'Choisir une machine à glaçons selon sa production',
    photos: {
      '02': ['Atelier de matériel de cuisine professionnelle', 'L’équipe vérifie un caisson à côté de plusieurs lots de panneaux métalliques.'],
      '12': ['Mesure de la production de glace', 'La glace produite est pesée. Pour comparer les résultats, vérifiez la durée du test et la température de l’air et de l’eau à l’entrée.'],
    },
  },
  es: {
    title: 'Compra directa a fabricantes en China',
    intro: 'Indíquenos el modelo o el uso previsto y la cantidad aproximada. Confirmaremos qué especificaciones se pueden fabricar, el pedido mínimo y el plazo, y acordaremos qué revisar antes de hacer el pedido.',
    enquiryAction: 'Consultar pedido mínimo y plazo',
    checksTitle: 'Cómo revisamos los pedidos al por mayor',
    checks: [
      ['Antes de producir', 'Aprobamos la muestra, las dimensiones y el embalaje, y acordamos los criterios de aceptación.'],
      ['Durante la producción', 'Revisamos las etapas acordadas y confirmamos cualquier cambio en las especificaciones o el embalaje.'],
      ['Antes del envío', 'Comprobamos el funcionamiento, la cantidad y el marcado de las cajas. Anotamos lo que haya que corregir.'],
    ],
    workshopAction: 'Ver equipos de cocina profesional',
    testAction: 'Elegir máquina de hielo por capacidad',
    photos: {
      '02': ['Taller de equipos de cocina profesional', 'El equipo revisa la estructura de un armario junto a varios lotes de paneles metálicos.'],
      '12': ['Prueba de producción de hielo', 'Se pesa el hielo recién hecho. Para comparar resultados, revise la duración de la prueba y la temperatura ambiente y del agua de entrada.'],
    },
  },
  ar: {
    title: 'الشراء مباشرة من المصانع في الصين',
    intro: 'أرسل لنا الطراز أو الاستخدام المطلوب والكمية التقريبية. نراجع المواصفات الممكنة والحد الأدنى للطلب وموعد التسليم، ونتفق معك على بنود الفحص قبل تأكيد الطلب.',
    enquiryAction: 'اسأل عن الحد الأدنى للطلب وموعد التسليم',
    checksTitle: 'كيف نفحص طلبات الجملة؟',
    checks: [
      ['قبل الإنتاج', 'نعتمد العينة والأبعاد والتغليف، ونتفق على معايير القبول.'],
      ['أثناء الإنتاج', 'نتابع المراحل المتفق عليها ونعتمد أي تغيير في المواصفات أو التغليف قبل المتابعة.'],
      ['قبل الشحن', 'نفحص التشغيل والعدد والبيانات المطبوعة على الكراتين، ونسجل ما يحتاج إلى تصحيح.'],
    ],
    workshopAction: 'تصفّح معدات المطابخ التجارية',
    testAction: 'اختر ماكينة الثلج حسب طاقتها الإنتاجية',
    photos: {
      '02': ['ورشة معدات المطابخ التجارية', 'يفحص العاملون هيكل خزانة بجوار دفعات من الألواح المعدنية.'],
      '12': ['قياس إنتاج ماكينة الثلج', 'يوزن الثلج بعد خروجه. عند مقارنة النتائج، راجع مدة الاختبار ودرجة حرارة المكان والماء الداخل.'],
    },
  },
  pt: {
    title: 'Compras diretas de fabricantes na China',
    intro: 'Informe o modelo ou a aplicação e a quantidade estimada. Vamos confirmar as especificações disponíveis, o pedido mínimo e o prazo, e combinar o que será inspecionado antes de fechar o pedido.',
    enquiryAction: 'Consultar pedido mínimo e prazo',
    checksTitle: 'Como conferimos pedidos em volume',
    checks: [
      ['Antes da produção', 'Aprovamos a amostra, as dimensões e a embalagem e definimos os critérios de aceitação.'],
      ['Durante a produção', 'Acompanhamos as etapas combinadas e confirmamos mudanças nas especificações ou na embalagem.'],
      ['Antes do embarque', 'Conferimos o funcionamento, a quantidade e a identificação nas caixas. Registramos o que precisa de correção.'],
    ],
    workshopAction: 'Ver equipamentos para cozinha profissional',
    testAction: 'Escolher máquina de gelo pela produção',
    photos: {
      '02': ['Oficina de equipamentos para cozinha profissional', 'A equipe confere a estrutura de um armário ao lado de lotes de painéis metálicos.'],
      '12': ['Medição da produção de gelo', 'O gelo produzido é pesado. Para comparar resultados, confira a duração do teste e a temperatura ambiente e da água de entrada.'],
    },
  },
  tr: {
    title: 'Çin’deki fabrikalardan doğrudan tedarik',
    intro: 'Modeli veya kullanım amacını ve tahmini sipariş adedini paylaşın. Üretilebilecek özellikleri, asgari sipariş adedini ve teslim süresini netleştirelim. Siparişten önce nelerin kontrol edileceğini birlikte belirleyelim.',
    enquiryAction: 'Asgari siparişi ve teslim süresini sorun',
    checksTitle: 'Toplu siparişleri nasıl kontrol ediyoruz?',
    checks: [
      ['Üretim öncesi', 'Numuneyi, ölçüleri ve ambalajı onaylar, kabul ölçütlerini belirleriz.'],
      ['Üretim sırasında', 'Kararlaştırılan aşamaları takip eder, özellik veya ambalaj değişikliklerini önceden onaylarız.'],
      ['Sevkiyat öncesi', 'Ürünlerin çalışmasını, adedini ve koli işaretlerini kontrol eder, düzeltilmesi gerekenleri kaydederiz.'],
    ],
    workshopAction: 'Endüstriyel mutfak ekipmanlarını inceleyin',
    testAction: 'Kapasiteye göre buz makinesi seçin',
    photos: {
      '02': ['Endüstriyel mutfak ekipmanı atölyesi', 'Ekip bir dolap gövdesini kontrol ediyor. Yanında partiler hâlinde dizilmiş metal paneller var.'],
      '12': ['Buz makinesinin üretim testi', 'Makineden çıkan buz tartılır. Sonuçları karşılaştırırken test süresine, ortam ve giriş suyu sıcaklığına bakın.'],
    },
  },
  th: {
    title: 'สั่งซื้อโดยตรงจากโรงงานในจีน',
    intro: 'แจ้งรุ่นหรือการใช้งานพร้อมจำนวนที่ต้องการโดยประมาณ เราจะเช็กว่าสเปกไหนผลิตได้ สั่งขั้นต่ำเท่าไร ใช้เวลานานแค่ไหน และตกลงรายการตรวจสินค้าก่อนสั่งซื้อ',
    enquiryAction: 'สอบถามยอดสั่งขั้นต่ำและกำหนดส่ง',
    checksTitle: 'ตรวจสินค้าสำหรับออเดอร์จำนวนมากอย่างไร',
    checks: [
      ['ก่อนเริ่มผลิต', 'ยืนยันตัวอย่าง ขนาด และบรรจุภัณฑ์ แล้วตกลงเกณฑ์ตรวจรับ'],
      ['ระหว่างผลิต', 'ติดตามขั้นตอนที่ตกลงกัน หากปรับสเปกหรือบรรจุภัณฑ์ ต้องยืนยันก่อนผลิตต่อ'],
      ['ก่อนส่งสินค้า', 'ตรวจการทำงาน จำนวน และเครื่องหมายบนกล่อง แล้วบันทึกจุดที่ต้องแก้ไข'],
    ],
    workshopAction: 'ดูอุปกรณ์ครัวเชิงพาณิชย์',
    testAction: 'เลือกเครื่องทำน้ำแข็งตามกำลังผลิต',
    photos: {
      '02': ['โรงงานผลิตอุปกรณ์ครัวเชิงพาณิชย์', 'ทีมงานตรวจตัวตู้ ข้าง ๆ มีแผ่นโลหะวางเรียงเป็นชุด'],
      '12': ['ทดสอบกำลังผลิตของเครื่องทำน้ำแข็ง', 'ชั่งน้ำแข็งที่ผลิตได้จริง เวลาเทียบผลให้ดูระยะเวลาทดสอบ อุณหภูมิห้อง และอุณหภูมิน้ำเข้า'],
    },
  },
  vi: {
    title: 'Mua trực tiếp từ nhà máy tại Trung Quốc',
    intro: 'Cho chúng tôi biết mẫu máy hoặc mục đích sử dụng và số lượng dự kiến. Chúng tôi sẽ xác nhận thông số có thể sản xuất, số lượng đặt tối thiểu và thời gian giao hàng, rồi thống nhất các hạng mục kiểm hàng trước khi đặt.',
    enquiryAction: 'Hỏi số lượng đặt tối thiểu và thời gian giao hàng',
    checksTitle: 'Kiểm hàng cho đơn số lượng lớn như thế nào?',
    checks: [
      ['Trước khi sản xuất', 'Duyệt mẫu, kích thước và bao bì rồi thống nhất tiêu chí nghiệm thu.'],
      ['Trong lúc sản xuất', 'Theo dõi các công đoạn đã thống nhất. Nếu đổi thông số hoặc bao bì, cần xác nhận trước khi làm tiếp.'],
      ['Trước khi xuất hàng', 'Kiểm tra máy hoạt động, đếm số lượng và đối chiếu ký hiệu trên thùng. Ghi lại các lỗi cần xử lý.'],
    ],
    workshopAction: 'Xem thiết bị bếp công nghiệp',
    testAction: 'Chọn máy làm đá theo sản lượng',
    photos: {
      '02': ['Xưởng sản xuất thiết bị bếp công nghiệp', 'Nhân viên kiểm tra thân tủ, bên cạnh là các tấm kim loại xếp theo lô.'],
      '12': ['Đo sản lượng máy làm đá', 'Đá vừa ra máy được đem cân. Khi so sánh, cần đối chiếu thời gian thử, nhiệt độ phòng và nhiệt độ nước cấp.'],
    },
  },
};
