import type { Language } from '../../i18n/translations';

export const factoryPhotos = [
  { id: '01', position: 'center 58%' },
  { id: '02', position: 'center 49%' },
  { id: '03', position: 'center 53%' },
  { id: '05', position: 'center 28%' },
  { id: '11', position: 'center 55%' },
  { id: '09', position: 'center 47%' },
  { id: '04', position: 'center 57%' },
  { id: '07', position: 'center 46%' },
  { id: '12', position: 'center 55%' },
] as const;

type FactoryPhotoId = (typeof factoryPhotos)[number]['id'];
export type FactoryCopy = {
  title: string;
  intro: readonly [string, string, string];
  footer: string;
  process: string;
  enlarge: string;
  close: string;
  previous: string;
  next: string;
  photos: Record<FactoryPhotoId, readonly [title: string, caption: string]>;
};

export const factoryGalleryCopy: Record<Language, FactoryCopy> = {
  en: {
    title: 'On the factory floor',
    intro: ['We agree on samples, specifications and packaging before production.', 'We follow up on the agreed production steps.', 'Before dispatch, we check finished goods, quantities and packaging.'],
    footer: 'Ask about models, minimum order quantities, unit prices, lead times and OEM/ODM packaging.',
    process: 'See the process from quote to shipment',
    enlarge: 'Enlarge photo', close: 'Close photo', previous: 'Previous', next: 'Next',
    photos: {
      '01': ['Speaker assembly line', 'Teams assemble components at multiple workstations.'],
      '02': ['Commercial kitchen equipment workshop', 'The team reviews cabinets and equipment on the factory floor.'],
      '03': ['Screen protector workshop', 'Machinery and workstations at the DZColors factory.'],
      '05': ['Cabinet details checked on site', 'The factory manager and team review the cabinet structure.'],
      '11': ['Phone case printing station', 'Printing equipment, jigs and trays for batch production.'],
      '09': ['Speaker enclosure cleaning', 'An operator wipes down the enclosure.'],
      '04': ['Ice machine testing stations', 'Equipment is powered on for checks at the KAISON workshop.'],
      '07': ['Manual screen protector inspection', 'An operator examines each piece under a light.'],
      '12': ['Ice output weighing', 'Ice from the machine is weighed on a digital scale.'],
    },
  },
  zh: {
    title: '工厂生产现场',
    intro: ['批量生产前确认样品、规格和包装。', '生产中按约定跟进关键工序。', '出货前核对成品、数量和包装。'],
    footer: '询价时可确认型号、起订量、单价、交期和 OEM/ODM 包装要求。',
    process: '查看从报价到出货的流程',
    enlarge: '放大查看', close: '关闭大图', previous: '上一张', next: '下一张',
    photos: {
      '01': ['音箱装配线', '多排工位同时进行部件装配'],
      '02': ['餐厨设备车间', '在生产现场查看柜体和设备'],
      '03': ['手机膜加工车间', 'DZColors 工厂设备与工位'],
      '05': ['现场核对柜体细节', '厂长和团队核对柜体结构'],
      '11': ['手机壳印刷工位', '印刷设备、工装与批量摆盘'],
      '09': ['音箱部件表面处理', '操作人员擦拭外壳表面'],
      '04': ['制冰机检测工位', 'KAISON 车间的设备通电检查'],
      '07': ['手机膜人工复查', '操作员在灯下查看单片'],
      '12': ['制冰机出冰称重', '出冰后使用电子秤称量'],
    },
  },
  ru: {
    title: 'На производстве',
    intro: ['Перед серийным выпуском согласовываем образцы, спецификации и упаковку.', 'Во время производства отслеживаем согласованные этапы.', 'Перед отправкой проверяем готовые изделия, количество и упаковку.'],
    footer: 'При запросе цены уточните модели, минимальный объём заказа, цену за единицу, сроки и требования к упаковке OEM/ODM.',
    process: 'От запроса цены до отгрузки',
    enlarge: 'Увеличить фото', close: 'Закрыть фото', previous: 'Предыдущее', next: 'Следующее',
    photos: {
      '01': ['Линия сборки колонок', 'Сотрудники собирают компоненты на нескольких рабочих местах.'],
      '02': ['Цех кухонного оборудования', 'Команда осматривает шкафы и оборудование на производстве.'],
      '03': ['Цех защитных стёкол для телефонов', 'Оборудование и рабочие места на фабрике DZColors.'],
      '05': ['Проверка деталей шкафа в цехе', 'Руководитель фабрики и команда проверяют конструкцию шкафа.'],
      '11': ['Участок печати на чехлах', 'Печатное оборудование, оснастка и лотки для серийной работы.'],
      '09': ['Очистка корпуса колонки', 'Сотрудник протирает поверхность корпуса.'],
      '04': ['Участок проверки льдогенераторов', 'В цехе KAISON оборудование проверяют после включения.'],
      '07': ['Ручной осмотр защитных стёкол', 'Оператор рассматривает каждое стекло под лампой.'],
      '12': ['Взвешивание льда', 'Готовый лёд взвешивают на электронных весах.'],
    },
  },
  fr: {
    title: 'Dans les ateliers de production',
    intro: ['Avant la production en série, nous validons les échantillons, les spécifications et l’emballage.', 'Nous suivons les étapes de fabrication convenues.', 'Avant l’expédition, nous contrôlons les produits finis, les quantités et l’emballage.'],
    footer: 'Demandez un devis pour connaître les modèles, les quantités minimales, les prix unitaires, les délais et les options d’emballage OEM/ODM.',
    process: 'Voir les étapes du devis à l’expédition',
    enlarge: 'Agrandir la photo', close: 'Fermer la photo', previous: 'Précédente', next: 'Suivante',
    photos: {
      '01': ['Ligne d’assemblage d’enceintes', 'Les équipes assemblent les composants sur plusieurs postes.'],
      '02': ['Atelier d’équipements de cuisine professionnelle', 'L’équipe examine les armoires et les équipements dans l’atelier.'],
      '03': ['Atelier de protections d’écran', 'Machines et postes de travail de l’usine DZColors.'],
      '05': ['Contrôle d’une armoire en atelier', 'La responsable de l’usine et l’équipe examinent la structure de l’armoire.'],
      '11': ['Poste d’impression sur coques', 'Imprimante, gabarits et plateaux pour la production en série.'],
      '09': ['Nettoyage du boîtier d’une enceinte', 'Un opérateur essuie la surface du boîtier.'],
      '04': ['Postes d’essai de machines à glaçons', 'Mise sous tension des appareils pour les contrôles chez KAISON.'],
      '07': ['Inspection manuelle des protections d’écran', 'L’opératrice examine chaque pièce à la lumière.'],
      '12': ['Pesée de la glace produite', 'La glace sortant de la machine est pesée sur une balance électronique.'],
    },
  },
  es: {
    title: 'Así se trabaja en fábrica',
    intro: ['Antes de producir en serie, acordamos las muestras, las especificaciones y el embalaje.', 'Durante la producción, damos seguimiento a las etapas acordadas.', 'Antes del envío, revisamos el producto terminado, las cantidades y el embalaje.'],
    footer: 'Al solicitar una cotización, puede consultar modelos, pedidos mínimos, precios unitarios, plazos y opciones de embalaje OEM/ODM.',
    process: 'Ver el proceso de la cotización al envío',
    enlarge: 'Ampliar foto', close: 'Cerrar foto', previous: 'Anterior', next: 'Siguiente',
    photos: {
      '01': ['Línea de ensamblaje de altavoces', 'Varios equipos ensamblan componentes en paralelo.'],
      '02': ['Taller de equipos de cocina profesional', 'El equipo revisa armarios y equipos en el área de producción.'],
      '03': ['Taller de protectores de pantalla', 'Equipos y puestos de trabajo en la fábrica de DZColors.'],
      '05': ['Revisión de un armario en el taller', 'La responsable de la fábrica y el equipo revisan la estructura del armario.'],
      '11': ['Puesto de impresión de fundas', 'Equipo de impresión, plantillas y bandejas para producción por lotes.'],
      '09': ['Limpieza de la carcasa de un altavoz', 'Un operario limpia la superficie de la carcasa.'],
      '04': ['Puestos de prueba de máquinas de hielo', 'En el taller de KAISON se encienden los equipos para su revisión.'],
      '07': ['Inspección manual de protectores de pantalla', 'Una operaria revisa cada pieza bajo una luz.'],
      '12': ['Pesaje de la producción de hielo', 'El hielo que sale de la máquina se pesa en una báscula digital.'],
    },
  },
  ar: {
    title: 'داخل ورش الإنتاج',
    intro: ['قبل بدء الإنتاج، نعتمد العينات والمواصفات والتغليف.', 'نتابع مراحل التصنيع المتفق عليها.', 'قبل الشحن، نراجع المنتجات الجاهزة والكميات والتغليف.'],
    footer: 'عند طلب عرض سعر، يمكنك الاستفسار عن الطرازات والحد الأدنى للطلب وسعر الوحدة ومواعيد التسليم وخيارات التغليف بنظام OEM/ODM.',
    process: 'اطّلع على الخطوات من عرض السعر إلى الشحن',
    enlarge: 'تكبير الصورة', close: 'إغلاق الصورة', previous: 'السابقة', next: 'التالية',
    photos: {
      '01': ['خط تجميع مكبرات الصوت', 'تُجمَّع المكونات في عدة محطات عمل في الوقت نفسه.'],
      '02': ['ورشة معدات المطابخ التجارية', 'يراجع الفريق الخزائن والمعدات في موقع الإنتاج.'],
      '03': ['ورشة تصنيع واقيات الشاشات', 'المعدات ومحطات العمل في مصنع DZColors.'],
      '05': ['فحص تفاصيل الخزانة في الورشة', 'تراجع مديرة المصنع والفريق هيكل الخزانة.'],
      '11': ['محطة الطباعة على أغطية الهواتف', 'معدات الطباعة والقوالب والصواني المستخدمة في إنتاج الدفعات.'],
      '09': ['تنظيف غلاف مكبر الصوت', 'يمسح أحد العاملين السطح الخارجي للغلاف.'],
      '04': ['محطات اختبار ماكينات صنع الثلج', 'تُشغَّل الأجهزة للفحص في ورشة KAISON.'],
      '07': ['فحص يدوي لواقيات الشاشات', 'تفحص العاملة كل قطعة تحت الضوء.'],
      '12': ['وزن الثلج الناتج', 'يُوزن الثلج الخارج من الماكينة على ميزان رقمي.'],
    },
  },
  pt: {
    title: 'No chão de fábrica',
    intro: ['Antes da produção em série, validamos as amostras, as especificações e a embalagem.', 'Acompanhamos as etapas de produção combinadas.', 'Antes do embarque, conferimos os produtos acabados, as quantidades e a embalagem.'],
    footer: 'Ao pedir uma cotação, você pode consultar modelos, pedido mínimo, preço unitário, prazo e opções de embalagem OEM/ODM.',
    process: 'Veja as etapas da cotação ao embarque',
    enlarge: 'Ampliar foto', close: 'Fechar foto', previous: 'Anterior', next: 'Próxima',
    photos: {
      '01': ['Linha de montagem de caixas de som', 'Os componentes são montados em várias bancadas ao mesmo tempo.'],
      '02': ['Fábrica de equipamentos para cozinhas profissionais', 'A equipe confere gabinetes e equipamentos no chão de fábrica.'],
      '03': ['Fábrica de películas para celular', 'Máquinas e postos de trabalho da fábrica da DZColors.'],
      '05': ['Conferência do gabinete na fábrica', 'A responsável pela fábrica e a equipe conferem a estrutura do gabinete.'],
      '11': ['Posto de impressão de capas para celular', 'Impressora, gabaritos e bandejas para produção em lotes.'],
      '09': ['Limpeza do gabinete da caixa de som', 'Um operador limpa a superfície externa do gabinete.'],
      '04': ['Bancadas de teste de máquinas de gelo', 'Os equipamentos são ligados para testes na fábrica da KAISON.'],
      '07': ['Inspeção manual de películas para celular', 'A operadora examina cada peça sob a luz.'],
      '12': ['Pesagem do gelo produzido', 'O gelo retirado da máquina é pesado em uma balança digital.'],
    },
  },
  tr: {
    title: 'Üretimden görüntüler',
    intro: ['Seri üretimden önce numuneleri, teknik özellikleri ve ambalajı onaylıyoruz.', 'Üretimde üzerinde anlaşılan aşamaları takip ediyoruz.', 'Sevkiyattan önce bitmiş ürünleri, adetleri ve ambalajı kontrol ediyoruz.'],
    footer: 'Teklif isterken modelleri, asgari sipariş adedini, birim fiyatı, teslim süresini ve OEM/ODM ambalaj seçeneklerini sorabilirsiniz.',
    process: 'Tekliften sevkiyata kadar olan adımları görün',
    enlarge: 'Fotoğrafı büyüt', close: 'Fotoğrafı kapat', previous: 'Önceki', next: 'Sonraki',
    photos: {
      '01': ['Hoparlör montaj hattı', 'Parçalar birden fazla iş istasyonunda eş zamanlı monte ediliyor.'],
      '02': ['Endüstriyel mutfak ekipmanı atölyesi', 'Ekip dolapları ve ekipmanları üretim alanında inceliyor.'],
      '03': ['Ekran koruyucu üretim atölyesi', 'DZColors fabrikasındaki makineler ve iş istasyonları.'],
      '05': ['Dolap ayrıntılarının yerinde kontrolü', 'Fabrika yöneticisi ve ekip dolap yapısını inceliyor.'],
      '11': ['Telefon kılıfı baskı istasyonu', 'Parti üretimi için baskı makinesi, aparat ve tepsiler.'],
      '09': ['Hoparlör kasasının temizlenmesi', 'Üretim çalışanı kasanın dış yüzeyini siliyor.'],
      '04': ['Buz makineleri test istasyonları', 'KAISON atölyesinde cihazlar kontrol için çalıştırılıyor.'],
      '07': ['Ekran koruyucuların elle kontrolü', 'Operatör parçaları ışık altında tek tek inceliyor.'],
      '12': ['Üretilen buzun tartılması', 'Makineden çıkan buz dijital terazide tartılıyor.'],
    },
  },
};
