import { FreightPhotoStory, type FreightPhoto } from '../FreightPhotoStory';
import type { CandidateLocale, StandardCandidateCountry } from './model';
import copy from '../routePhotoCopy.json';

const markets = {
  'united-kingdom': [
    {
      file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 68%',
    },
    {
      file: 'southampton-terminal', width: 640, height: 418,
      credit: {
        name: 'Chris Allen / Geograph Britain and Ireland',
        source: 'https://commons.wikimedia.org/wiki/File:Southampton_container_terminal_-_geograph.org.uk_-_7569878.jpg',
        license: 'CC BY-SA 2.0', licensePath: 'by-sa/2.0',
      },
    },
    {
      file: 'uk-receiving-liftgate', width: 760, height: 456,
    },
  ],
  philippines: [
    {
      file: 'ph-container-loading', width: 760, height: 428,
    },
    {
      file: 'manila-container-terminal', width: 760, height: 570,
      credit: {
        name: 'Patrickroque01',
        source: 'https://commons.wikimedia.org/wiki/File:Manila_International_Container_Terminal_cranes_(Tondo,_Manila;_01-08-2024).jpg',
        license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
      },
    },
    {
      file: 'ph-receiving-check', width: 760, height: 950, focus: 'center 54%',
    },
  ],
} satisfies Record<string, readonly FreightPhoto[]>;

const thaiPhotos = {
  credit: 'แหล่งที่มาของภาพ',
  adjustment: 'ปรับขนาดและครอปภาพเพื่อแสดงบนเว็บไซต์',
  photos: {
    'uk-groupage-loading': {alt:'รถยกช่วยจัดสินค้ารวมลงตู้', caption:'รวมสินค้าตามเลขกล่องเมื่อส่งแบบ LCL', detail:'ตรวจป้ายกล่องและจำนวนของแต่ละผู้ส่งก่อนส่งต่อไปยังคลังเปิดตู้ปลายทาง'},
    'southampton-terminal': {alt:'ลานตู้และเครนที่ท่าเรือเซาแทมป์ตัน', caption:'ตรวจจุดรับที่เซาแทมป์ตัน', detail:'ภาพท่าเรืออ้างอิง ใช้ชื่อเทอร์มินัลหรือคลังจากเอกสารของเที่ยวจริง'},
    'uk-receiving-liftgate': {alt:'อุปกรณ์ยกท้ายรถสำหรับส่งถึงที่อยู่ผู้รับ', caption:'ระบุเครื่องมือลงสินค้าก่อนจองรถ', detail:'แจ้งน้ำหนักต่อหีบ ขนาด และพื้นที่จอดรถ เพื่อให้ผู้จัดรถเลือกอุปกรณ์และค่าลงสินค้าได้ตรงหน้างาน'},
    'ph-container-loading': {alt:'กล่องสินค้าห่อฟิล์มในตู้คอนเทนเนอร์', caption:'ตรวจจำนวนกล่องและเลขซีลก่อนส่ง', detail:'บันทึกตำแหน่งกล่องในตู้และป้ายอ้างอิงจากแต่ละโรงงาน ให้คนรับเทียบกับบัญชีบรรจุได้'},
    'manila-container-terminal': {alt:'เครนขนส่งตู้สินค้าที่ท่าเรือมะนิลา', caption:'ยืนยันเทอร์มินัลที่ลงสินค้าจริง', detail:'ภาพท่าเรืออ้างอิง ให้ใช้ชื่อจุดรับจากเอกสารยืนยันเที่ยวที่จอง'},
    'ph-receiving-check': {alt:'พนักงานตรวจหมายเลขกล่องข้างเครื่องชั่งในคลัง', caption:'ตรวจรับตามเลขกล่อง', detail:'เทียบจำนวนกล่องและสภาพบรรจุกับรายการบรรทุกก่อนแยกสินค้าเข้าคลัง'},
  },
};

const vietnamesePhotos = {
  credit:'Nguồn ảnh',adjustment:'Ảnh được cắt và đổi kích thước để hiển thị',
  photos: {
    'uk-groupage-loading': {alt:'Xe nâng xếp hàng gom vào container',caption:'Gom theo mã kiện khi gửi LCL',detail:'So ký mã và số kiện theo từng nhà gửi trước khi chuyển sang kho rút tại điểm đến.'},
    'southampton-terminal': {alt:'Bãi container và cẩu ở cảng Southampton',caption:'Xác nhận nơi lấy tại Southampton',detail:'Ảnh cảng tham khảo. Dùng tên bến hoặc kho trên chứng từ của chuyến đã đặt.'},
    'uk-receiving-liftgate': {alt:'Sàn nâng đuôi xe dùng khi giao hàng',caption:'Xác định thiết bị dỡ trước khi đặt xe',detail:'Gửi trọng lượng từng kiện, kích thước và chỗ đỗ để hãng xe chọn thiết bị và tính phí.'},
    'ph-container-loading': {alt:'Các kiện quấn màng đã xếp trong container',caption:'Kiểm số kiện và số niêm phong trước khi gửi',detail:'Ghi vị trí kiện và ký mã từng xưởng để bên nhận đối chiếu với phiếu đóng gói.'},
    'manila-container-terminal': {alt:'Cẩu container tại cảng Manila',caption:'Xác nhận bến dỡ thực tế',detail:'Ảnh cảng tham khảo. Dùng tên điểm nhận trên xác nhận đặt chỗ.'},
    'ph-receiving-check': {alt:'Nhân viên so mã kiện cạnh cân trong kho',caption:'Kiểm nhận theo mã kiện',detail:'So số kiện và tình trạng bao bì với danh sách xếp trước khi nhập kho.'},
  },
};

export function RoutePhotoStory({ country, locale }: { country: StandardCandidateCountry; locale: CandidateLocale } | { country: 'philippines' | 'united-kingdom'; locale: 'th' | 'vi' }) {
  if (country !== 'united-kingdom' && country !== 'philippines') return null;
  return <FreightPhotoStory entries={markets[country]} copy={locale==='vi'?vietnamesePhotos:locale==='th'?thaiPhotos:copy[locale]}/>;
}
