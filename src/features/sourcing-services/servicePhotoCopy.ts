import type { Language } from '../../i18n/translations';
import type { ServicePhotoId } from './servicePhotoSelection';

type TranslatedPhoto = [es: string, fr: string, ru: string, ar: string, pt: string, tr: string];

export const servicePhotoAlt: Record<ServicePhotoId, TranslatedPhoto> = {
  '01': ['Taller de equipos de cocina profesional', 'Atelier de matériel de cuisine professionnelle', 'Цех оборудования для профессиональных кухонь', 'ورشة معدات المطابخ التجارية', 'Oficina de equipamentos para cozinhas profissionais', 'Endüstriyel mutfak ekipmanı atölyesi'],
  '02': ['Operarios en una línea de montaje de altavoces', 'Opérateurs sur une ligne d’assemblage d’enceintes', 'Рабочие на линии сборки колонок', 'عمال على خط تجميع مكبرات الصوت', 'Operários na linha de montagem de caixas de som', 'Hoparlör montaj hattında çalışanlar'],
  '04': ['Taller de protectores de pantalla de DZColors', 'Atelier de protections d’écran DZColors', 'Цех защитных стёкол DZColors', 'ورشة واقيات الشاشة لدى DZColors', 'Oficina de películas protetoras da DZColors', 'DZColors ekran koruyucu atölyesi'],
  '05': ['Máquina y soporte para imprimir fundas de móvil', 'Machine et support d’impression de coques', 'Станок с оснасткой для печати на чехлах', 'آلة وطاولة تثبيت لطباعة أغطية الهواتف', 'Máquina e suporte de impressão de capas para celular', 'Telefon kılıfı baskı makinesi ve fikstürü'],
  '07': ['Inspección de protectores de pantalla bajo una lámpara', 'Contrôle de protections d’écran sous une lampe', 'Осмотр защитного стекла под лампой', 'فحص واقيات الشاشة تحت مصباح', 'Inspeção de películas protetoras sob uma luminária', 'Ekran koruyucuların lamba altında kontrolü'],
  '08': ['Pesaje del hielo producido por una máquina comercial durante una prueba', 'Pesée des glaçons produits par une machine professionnelle lors d’un essai', 'Взвешивание льда при проверке производительности промышленного льдогенератора', 'وزن الثلج الناتج من آلة ثلج تجارية أثناء اختبار الإنتاج', 'Pesagem do gelo produzido por uma máquina comercial durante o teste', 'Ticari buz makinesinin kapasite testinde üretilen buzun tartılması'],
  '09': ['Equipo revisando requisitos y especificaciones de compra', 'Équipe examinant les besoins et spécifications d’achat', 'Команда обсуждает требования и спецификации закупки', 'فريق يراجع متطلبات الشراء والمواصفات', 'Equipe discutindo requisitos e especificações da compra', 'Satın alma gereksinimlerini ve teknik özellikleri görüşen ekip'],
  '11': ['Verificación de la configuración de un equipo', 'Vérification de la configuration d’un équipement', 'Проверка комплектации оборудования', 'مطابقة تجهيزات الجهاز مع المواصفات', 'Verificação da configuração de um equipamento', 'Ekipman konfigürasyonunun kontrolü'],
  '12': ['Revisión de embalajes y cajas exteriores', 'Contrôle des emballages et cartons extérieurs', 'Осмотр упаковки и внешних коробок', 'فحص التغليف والكرتون الخارجي', 'Conferência de embalagens e caixas externas', 'Ambalajların ve dış kolilerin kontrolü'],
  '13': ['Fabricación de equipos de cocina en un taller', 'Fabrication de matériel de cuisine en atelier', 'Изготовление кухонного оборудования в цехе', 'تصنيع معدات مطابخ داخل ورشة', 'Fabricação de equipamentos de cozinha em uma oficina', 'Atölyede mutfak ekipmanı üretimi'],
  '14': ['Carga de mercancías para exportación', 'Chargement de marchandises pour l’export', 'Погрузка товара на экспорт', 'تحميل البضائع للتصدير', 'Carregamento de mercadorias para exportação', 'İhracat yüklemesi'],
  '16': ['Muestras de materiales y colores de fundas', 'Échantillons de matières et de couleurs de coques', 'Образцы материалов и цветов чехлов', 'عينات مواد وألوان أغطية الهواتف', 'Amostras de materiais e cores de capas', 'Telefon kılıfı malzeme ve renk numuneleri'],
  '18': ['Equipos para fabricar fundas de móvil', 'Équipement de fabrication de coques de téléphone', 'Оборудование для производства чехлов', 'معدات تصنيع أغطية الهواتف', 'Equipamento para produção de capas de celular', 'Telefon kılıfı üretim ekipmanı'],
  '21': ['Personal del almacén contando cajas en palés', 'Équipe d’entrepôt contrôlant les cartons sur palettes', 'Работники склада сверяют коробки на палетах', 'عمال مستودع يراجعون الكراتين على منصات التحميل', 'Equipe do armazém conferindo caixas nos paletes', 'Paletlerdeki kolileri sayan depo çalışanları'],
  '22': ['Fundas de móvil clasificadas por modelo', 'Coques de téléphone triées par modèle', 'Чехлы, рассортированные по модели телефона', 'أغطية هواتف مصنفة بحسب الموديل', 'Capas de celular separadas por modelo', 'Modele göre ayrılmış telefon kılıfları'],
  '23': ['Exposición de muestras de fundas de móvil', 'Échantillons de coques de téléphone exposés', 'Витрина с образцами чехлов', 'عينات أغطية الهواتف معروضة جنبًا إلى جنب', 'Mostruário de capas de celular', 'Sergilenen telefon kılıfı numuneleri'],
  '24': ['Fotografía del contenido de cajas abiertas para su revisión', 'Photographie du contenu de cartons ouverts pour contrôle', 'Фотографирование содержимого открытых коробок для проверки', 'تصوير محتويات الكراتين المفتوحة للتحقق منها', 'Fotografia do conteúdo de caixas abertas para conferência', 'Kontrol için açık kolilerin içeriğinin fotoğraflanması'],
  '25': ['Apertura de una caja de envío etiquetada', 'Ouverture d’un carton d’expédition étiqueté', 'Вскрытие маркированной транспортной коробки', 'فتح كرتونة شحن عليها ملصق تعريف', 'Abertura de caixa de embarque com etiqueta', 'Etiketli sevkiyat kolisinin açılması'],
  '29': ['Carga de accesorios de móvil en un contenedor', 'Chargement d’accessoires de téléphone dans un conteneur', 'Погрузка коробок с аксессуарами в контейнер', 'تحميل كراتين إكسسوارات الهواتف في حاوية', 'Carregamento de acessórios para celular em um contêiner', 'Telefon aksesuarı kolilerinin konteynere yüklenmesi'],
  '30': ['Personal revisando un envío en las puertas del contenedor', 'Contrôle d’une expédition aux portes du conteneur', 'Проверка груза у дверей контейнера', 'موظفون يراجعون الشحنة عند باب الحاوية', 'Equipe conferindo a carga junto à porta do contêiner', 'Konteyner kapısında sevkiyat kontrolü yapan ekip'],
  '33': ['Mercancía dentro de un contenedor cargado', 'Marchandises dans un conteneur chargé', 'Груз внутри загруженного контейнера', 'بضائع داخل حاوية محملة', 'Mercadorias em um contêiner carregado', 'Yüklemesi tamamlanan konteynerin içi'],
  '34': ['Operación de carga de un contenedor completo', 'Chargement d’un conteneur complet', 'Погрузка полного контейнера', 'تحميل شحنة حاوية كاملة', 'Carregamento de um contêiner completo', 'Tam konteyner yükleme işlemi'],
  '36': ['Cubos de rueda embalados y fijados en palés', 'Moyeux de roue emballés et arrimés sur palettes', 'Ступицы колёс, упакованные и закреплённые на палетах', 'صرات عجلات معبأة ومثبتة على منصات تحميل', 'Cubos de roda embalados e fixados em paletes', 'Paletlerde paketlenip sabitlenmiş tekerlek göbekleri'],
  '37': ['Área de trabajo de la oficina de DDNZ', 'Espace de travail de DDNZ', 'Рабочее пространство офиса DDNZ', 'مساحة العمل في مكتب DDNZ', 'Área de trabalho do escritório da DDNZ', 'DDNZ ofis çalışma alanı'],
  '38': ['Foto del equipo de DDNZ', 'Photo de l’équipe DDNZ', 'Фото команды DDNZ', 'صورة فريق DDNZ', 'Foto da equipe da DDNZ', 'DDNZ ekip fotoğrafı'],
  '41': ['Palés de carga junto a un avión en Ciudad Ho Chi Minh', 'Palettes de fret près d’un avion à Hô Chi Minh-Ville', 'Грузовые палеты у самолёта в Хошимине', 'منصات شحن قرب طائرة في مدينة هو تشي منه', 'Paletes de carga junto a um avião na Cidade de Ho Chi Minh', 'Ho Chi Minh kentinde uçak yanında kargo paletleri'],
  '42': ['Contenedor sobre un vagón en la terminal de transbordo de Alashankou', 'Conteneur sur un wagon au terminal de transbordement d’Alashankou', 'Контейнер на платформе в перегрузочном павильоне Алашанькоу', 'حاوية على عربة في محطة التبديل في ألاشانتكو', 'Contêiner em vagão na área de transbordo de Alashankou', 'Alashankou aktarma terminalinde vagon üzerindeki konteyner'],
  '46': ['Ejemplo de equipamiento para una cocina profesional', 'Exemple d’équipement pour une cuisine professionnelle', 'Пример оборудования для профессиональной кухни', 'مثال لتجهيز مطبخ تجاري', 'Exemplo de equipamentos para cozinha profissional', 'Endüstriyel mutfak ekipmanı örneği'],
  '48': ['Estación de plegado de chapa de un proveedor de equipos de cocina', 'Poste de pliage de tôle chez un fournisseur de matériel de cuisine', 'Участок гибки металла у поставщика кухонного оборудования', 'محطة ثني الصفائح لدى مورد معدات المطابخ', 'Estação de dobra de chapas de um fornecedor de equipamentos de cozinha', 'Mutfak ekipmanı tedarikçisinde sac büküm istasyonu'],
  '49': ['Operarios dando acabado a gorras en el taller', 'Opérateurs réalisant la finition de casquettes en atelier', 'Рабочие за отделкой кепок в цехе', 'عمال ينجزون تشطيب القبعات في الورشة', 'Operários fazendo o acabamento de bonés na oficina', 'Atölyede şapka son işlemlerini yapan çalışanlar'],
  '52': ['Pesaje de cuatro soportes magnéticos con el mismo método', 'Pesée de quatre supports magnétiques selon la même méthode', 'Четыре магнитные подставки взвешены одним методом', 'وزن أربع عينات حوامل مغناطيسية بالطريقة نفسها', 'Pesagem de quatro suportes magnéticos pelo mesmo método', 'Dört manyetik telefon standının aynı yöntemle tartılması'],
};

export const photoLabels: Record<Language, {
  kind: [sea: string, air: string, rail: string];
  open: string;
  mobile: string;
  kitchen: string;
}> = {
  en: { kind: ['Sea freight', 'Air freight', 'Rail freight'], open: 'Open full image', mobile: 'Phone accessories', kitchen: 'Commercial kitchen equipment' },
  zh: { kind: ['海运', '空运', '铁路'], open: '查看清晰大图', mobile: '手机配件', kitchen: '商用餐厨设备' },
  es: { kind: ['Flete marítimo', 'Flete aéreo', 'Flete ferroviario'], open: 'Abrir imagen completa', mobile: 'Accesorios de móvil', kitchen: 'Equipos de cocina profesional' },
  fr: { kind: ['Fret maritime', 'Fret aérien', 'Fret ferroviaire'], open: 'Ouvrir l’image en grand', mobile: 'Accessoires de téléphone', kitchen: 'Matériel de cuisine professionnelle' },
  ru: { kind: ['Морская перевозка', 'Авиаперевозка', 'Железнодорожная перевозка'], open: 'Открыть изображение целиком', mobile: 'Аксессуары для телефонов', kitchen: 'Оборудование для профессиональной кухни' },
  ar: { kind: ['الشحن البحري', 'الشحن الجوي', 'الشحن بالسكك الحديدية'], open: 'فتح الصورة الكاملة', mobile: 'إكسسوارات الهواتف', kitchen: 'معدات المطابخ التجارية' },
  pt: { kind: ['Frete marítimo', 'Frete aéreo', 'Frete ferroviário'], open: 'Abrir imagem completa', mobile: 'Acessórios para celular', kitchen: 'Equipamentos de cozinha profissional' },
  tr: { kind: ['Denizyolu taşımacılığı', 'Hava kargo', 'Demiryolu taşımacılığı'], open: 'Görseli tam boy aç', mobile: 'Telefon aksesuarları', kitchen: 'Endüstriyel mutfak ekipmanları' },
};
