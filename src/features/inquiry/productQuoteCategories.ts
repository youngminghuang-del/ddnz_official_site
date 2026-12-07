import type { Language } from '../../i18n/translations';

export const additionalProductCategories = {
  'Portable Power Stations': { en: 'Portable power stations', zh: '便携电源', es: 'Estaciones de energía portátiles', pt: 'Estações de energia portáteis', fr: 'Stations d’énergie portables', ru: 'Портативные электростанции', ar: 'محطات طاقة محمولة', tr: 'Taşınabilir güç istasyonları', th: 'พาวเวอร์สเตชัน', vi: 'Trạm điện di động' },
  'Home Energy Storage': { en: 'Home energy storage', zh: '家用储能', es: 'Almacenamiento de energía residencial', pt: 'Armazenamento de energia residencial', fr: 'Stockage d’énergie résidentiel', ru: 'Домашние накопители энергии', ar: 'تخزين الطاقة المنزلية', tr: 'Ev tipi enerji depolama', th: 'ระบบกักเก็บพลังงานสำหรับบ้าน', vi: 'Lưu trữ điện gia đình' },
  'Electric Bicycles': { en: 'Electric bicycles', zh: '电动自行车', es: 'Bicicletas eléctricas', pt: 'Bicicletas elétricas', fr: 'Vélos électriques', ru: 'Электровелосипеды', ar: 'دراجات كهربائية', tr: 'Elektrikli bisikletler', th: 'จักรยานไฟฟ้า', vi: 'Xe đạp điện' },
  'Electric Scooters': { en: 'Electric scooters & parts', zh: '电动滑板车及配件', es: 'Patinetes eléctricos y repuestos', pt: 'Patinetes elétricos e peças', fr: 'Trottinettes électriques et pièces', ru: 'Электросамокаты и запчасти', ar: 'سكوترات كهربائية وقطع غيار', tr: 'Elektrikli scooter ve yedek parçalar', th: 'สกู๊ตเตอร์ไฟฟ้าและอะไหล่', vi: 'Scooter điện và phụ tùng' },
} satisfies Record<string, Record<Language | 'th' | 'vi', string>>;

export type AdditionalProductCategory = keyof typeof additionalProductCategories;

export const additionalProductCategoryValues = Object.keys(additionalProductCategories) as AdditionalProductCategory[];
