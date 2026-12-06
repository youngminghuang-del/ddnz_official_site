import type { Language } from '../../i18n/translations';
import { FreightPhotoStory, type FreightPhoto } from './FreightPhotoStory';
import routeCopy from './routePhotoCopy.json';
import serviceCopy from './servicePhotoCopy.json';

const servicePhotos = {
  sea: [
    {
      file: 'sea-yantian-port', width: 960, height: 720, focus: 'center 35%',
      credit: {
        name: 'LN9267',
        source: 'https://commons.wikimedia.org/wiki/File:Yantian_International_Container_Terminal_19-10-2026(4).jpg',
        license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      },
    },
    { file: 'sea-carton-label-check', width: 960, height: 1501, focus: 'center 56%' },
  ],
  door: [
    { file: 'door-carton-count', width: 960, height: 1200, focus: 'center 54%' },
    { file: 'door-liftgate-unloading', width: 960, height: 576 },
    { file: 'ph-receiving-check', width: 760, height: 950 },
  ],
} satisfies Record<string, readonly FreightPhoto[]>;

const thaiPhotoCopy = {
  seaCover: { alt: 'งานบรรทุกตู้ที่โรงงานต้นทางในจีน', caption: 'ภาพงานบรรทุกตู้จากต้นทางในจีน' },
  photos: {
    'sea-yantian-port': { alt: 'ท่าเทียบเรือตู้สินค้าที่เหยียนเถียน', caption: 'ท่าเรือตู้สินค้าเหยียนเถียน', detail: 'เช็กท่าเทียบเรือและวันปิดรับตามใบจอง' },
    'sea-carton-label-check': { alt: 'ตรวจฉลากบนกล่องก่อนส่งออก', caption: 'ตรวจรหัสกล่องกับรายการบรรจุ', detail: 'เก็บข้อมูลจำนวนกล่องและรหัสอ้างอิงก่อนส่งมอบ' },
    'door-carton-count': { alt: 'พนักงานนับกล่องก่อนส่งมอบ', caption: 'นับกล่องก่อนส่งถึงผู้รับ', detail: 'เทียบจำนวนที่ส่งกับเอกสารรับมอบ' },
    'door-liftgate-unloading': { alt: 'กำลังลงสินค้าจากรถที่มีลิฟต์ท้าย', caption: 'ลงสินค้าด้วยลิฟต์ท้ายรถ', detail: 'ตรวจทางเข้ารถ พื้นที่จอด และน้ำหนักพาเลตก่อนนัดส่ง' },
    'ph-receiving-check': { alt: 'พนักงานคลังจดจำนวนกล่องขณะรับสินค้า', caption: 'ตรวจจำนวนที่คลังปลายทาง', detail: 'ตกลงผู้ตรวจนับ ผู้เซ็นรับ และผู้ประสานเมื่อจำนวนไม่ตรง' },
  },
};
export function seaCoverPhotoCopy(locale: Language | 'th') {
  return locale === 'th' ? thaiPhotoCopy.seaCover : serviceCopy[locale].seaCover;
}

export function FreightServicePhotos({ service, locale }: { service: keyof typeof servicePhotos; locale: string }) {
  if (locale === 'th') return <FreightPhotoStory entries={servicePhotos[service]}
    copy={{ credit: 'เครดิตภาพ', adjustment: 'ปรับขนาดและครอบภาพ', photos: thaiPhotoCopy.photos }} />;
  if (!Object.hasOwn(serviceCopy, locale)) return null;
  const language = locale as Language;
  const { credit, adjustment, photos } = routeCopy[language];
  const entries = service === 'door' && language === 'zh'
    ? [
        ...servicePhotos.door.slice(0, 2),
        { file: 'door-destination-handoff', width: 960, height: 698 },
      ].map(photo => ({
        ...photo,
        sizes: '(max-width: 719px) calc(100vw - 40px), (max-width: 1200px) 46vw, 580px',
      }))
    : servicePhotos[service];
  const localPhotos: Record<string, { alt: string; caption: string; detail: string }> = language === 'zh' ? {
    'door-destination-handoff': {
      alt: '车辆停在仓库交接区，车旁有木箱和打包货物',
      caption: '到仓后确认车辆与卸货条件',
      detail: '现场交接参考。预约送达时确认车辆停靠位置、卸货设备和负责签收的人员。',
    },
  } : {};
  return <FreightPhotoStory entries={entries} copy={{ credit, adjustment, photos: { ...photos, ...serviceCopy[language].photos, ...localPhotos } }} />;
}
