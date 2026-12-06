import { Maximize2 } from 'lucide-react';
import type { SourcingServiceLocale } from './copy';
import { useLanguage } from '../../contexts/LanguageContext';
import { servicePhotos, type ServicePhotoId } from './servicePhotoSelection';
import { photoLabels, servicePhotoAlt, thaiPhotoLabels } from './servicePhotoCopy';

const thaiPhotoDescriptions: Partial<Record<ServicePhotoId, string>> = {
  '02': 'พนักงานบนสายประกอบลำโพง',
  '04': 'พื้นที่ผลิตฟิล์มกันรอยของ DZColors',
  '05': 'เครื่องและแท่นจับสำหรับพิมพ์ลายเคสมือถือ',
  '08': 'ชั่งน้ำแข็งที่ได้ระหว่างทดสอบกำลังผลิต',
  '09': 'ทีมงานกำลังตรวจรายละเอียดและสเปกที่ผู้ซื้อต้องการ',
  '11': 'ตรวจอุปกรณ์ที่ติดตั้งเทียบกับสเปก',
  '12': 'ตรวจบรรจุภัณฑ์และกล่องนอก',
  '13': 'ผลิตอุปกรณ์ครัวร้านอาหารในโรงงาน',
  '21': 'พนักงานโกดังนับกล่องบนพาเลต',
  '22': 'เคสโทรศัพท์ที่แยกตามรุ่น',
  '23': 'ตัวอย่างเคสโทรศัพท์ในตู้แสดงสินค้า',
  '29': 'บรรทุกกล่องอุปกรณ์มือถือเข้าตู้',
  '30': 'พนักงานตรวจสินค้าบริเวณประตูตู้',
  '33': 'สินค้าภายในตู้ที่บรรทุกแล้ว',
  '36': 'ดุมล้อที่แพ็กและยึดบนพาเลต',
  '37': 'พื้นที่ทำงานในสำนักงาน DDNZ',
  '38': 'ภาพทีม DDNZ',
  '42': 'ตู้สินค้าบนรถไฟในอาคารถ่ายลำที่อาลาซานโข่ว',
  '46': 'ตัวอย่างการจัดชุดอุปกรณ์ครัวร้านอาหาร',
  '49': 'พนักงานเก็บรายละเอียดหมวกในโรงงาน',
  '52': 'ชั่งตัวอย่างที่จับโทรศัพท์แม่เหล็กสี่แบบด้วยวิธีเดียวกัน',
  '01': 'พื้นที่ผลิตอุปกรณ์ครัวร้านอาหาร',
  '07': 'ตรวจฟิล์มกันรอยใต้โคมไฟที่โรงงาน',
  '24': 'ถ่ายภาพสิ่งของภายในกล่องเพื่อบันทึกการตรวจ',
  '25': 'เปิดกล่องขนส่งที่มีฉลากระบุสินค้า',
  '34': 'บรรทุกสินค้าเข้าตู้คอนเทนเนอร์',
  '41': 'บรรทุกพาเลตสินค้าทางอากาศ',
  '48': 'งานพับแผ่นโลหะภายในโรงงาน',
};
const alternateLanguages = { es: 0, fr: 1, ru: 2, ar: 3, pt: 4, tr: 5 } as const;
export function servicePhotoDescription(id: ServicePhotoId, language: SourcingServiceLocale) {
  if (language === 'th') return thaiPhotoDescriptions[id] ?? 'ภาพหน้างานของ DDNZ';
  return language === 'en' || language === 'zh'
    ? servicePhotos[id][language]
    : servicePhotoAlt[id][alternateLanguages[language]];
}

export default function ServicePhotoStrip({ ids, slot, layout = 'standard', locale }: {
  locale?: SourcingServiceLocale;
  ids: readonly ServicePhotoId[];
  slot: string;
  layout?: 'standard' | 'compact' | 'reference' | 'inset';
}) {
  const { language: siteLanguage } = useLanguage();
  const language = locale ?? siteLanguage;
  const labels = language === 'th' ? thaiPhotoLabels : photoLabels[language];
  const sizes = {
    compact: '(max-width: 640px) 44vw, (max-width: 1000px) 23vw, 320px',
    inset: '(max-width: 760px) 192px, 280px',
    reference: '(max-width: 640px) 84vw, 420px',
    standard: ids.length > 1
      ? '(max-width: 640px) 46vw, (max-width: 1080px) 30vw, 440px'
      : '(max-width: 640px) 92vw, (max-width: 1000px) 44vw, 480px',
  }[layout];

  return <div className={`service-photo-strip service-photo-strip--${layout}`} data-service-photo-slot={slot} data-photo-count={ids.length}>
    {ids.map(id => {
      const photo = servicePhotos[id];
      const description = servicePhotoDescription(id, language);
      const isSampleChart = id === '52';
      const image = <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} width={photo.width} height={photo.height}
        alt={description} loading="lazy" decoding="async" className="service-photo-frame" data-service-photo={id} />;
      return <figure key={id} className={isSampleChart ? 'service-photo-figure service-photo-figure--document' : 'service-photo-figure'}>
        {isSampleChart ? (
          <a className="service-photo-enlarge" href={photo.src} target="_blank" rel="noopener" aria-label={`${labels.open} · ${description}`}>
            {image}
            <span aria-hidden="true"><Maximize2 size={15} /></span>
          </a>
        ) : image}
      </figure>;
    })}
  </div>;
}
