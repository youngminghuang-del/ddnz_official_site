const productImages = [
  ['vintage-range-hero-v1', 'ตัวตู้และผิวลายไม้ของลำโพงเรโทร', 'รูปทรงตู้ ผิวงาน และความเข้ากันกับสินค้าในร้าน', 1000, 1333],
  ['vintage-gramophone-detail-v1', 'ปากฮอร์น ตะแกรง และตู้ลายไม้', 'ทรงปากฮอร์น ลายตะแกรง และผิวตู้', 960, 960],
  ['vintage-horn-detail-v1', 'ปากฮอร์นทรงดอกไม้บนตู้ลายไม้', 'ผิวปากฮอร์นและสัดส่วนตู้', 960, 960],
  ['mini-black-product-v1', 'ลำโพงมินิสีดำพร้อมปุ่ม ไฟ และช่องชาร์จ', 'ตำแหน่งปุ่ม ไฟด้านบน และพอร์ต USB-C ที่มองเห็น', 1000, 1000],
] as const;

const supplierExamples = [
  ['โรงงาน A', 'ลำโพงปาร์ตี้', 'ได้รับแล้ว', 'กำลังตรวจ', 'รอเอกสารแบตเตอรี่'],
  ['โรงงาน B', 'ลำโพงเรโทร', 'ได้รับแล้ว', 'เทียบราคาได้', 'รออนุมัติรหัสผิวงาน'],
  ['โรงงาน C', 'ลำโพงมินิ', 'ขอแล้ว', 'ข้อมูลบางส่วน', 'ยังต้องยืนยันอุปกรณ์ในกล่อง'],
];

const vietnamesePhotos = [
  ['Vỏ và bề mặt gỗ của loa retro','Hình dáng vỏ, hoàn thiện và cách phối với hàng trong cửa hàng'],
  ['Miệng kèn, lưới và vỏ vân gỗ','Hình miệng kèn, hoa văn lưới và mặt vỏ'],
  ['Miệng kèn kiểu hoa trên vỏ gỗ','Chất liệu mặt kèn và tỷ lệ thân'],
  ['Loa mini đen có nút, đèn và cổng sạc','Vị trí nút, đèn phía trên và cổng USB-C nhìn thấy'],
];
const vietnameseFactories = [
  ['Xưởng A','Loa tiệc','Đã nhận','Đang kiểm','Chờ hồ sơ pin'],
  ['Xưởng B','Loa retro','Đã nhận','Có thể so báo giá','Chờ duyệt mã hoàn thiện'],
  ['Xưởng C','Loa mini','Đã hỏi','Có một phần dữ liệu','Cần chốt phụ kiện trong hộp'],
];
export default function ThaiAudioBuyingEvidence({locale='th'}:{locale?:'th'|'vi'}={}) {
  const vi = locale === 'vi';
  const photoTitle = vi ? 'Xem mặt vỏ, nút và cổng qua ảnh sản phẩm' : 'ดูผิวตู้ ปุ่ม และพอร์ตจากภาพสินค้า';
  const photoIntro = vi ? 'Dùng ảnh để đối chiếu hoàn thiện bên ngoài. Kiểm phụ kiện trong hộp trên mẫu sẽ đặt.' : 'ใช้ภาพสินค้าเพื่อตรวจรายละเอียดงานภายนอก แล้วเทียบอุปกรณ์ในกล่องกับตัวอย่างของรุ่นที่จะสั่ง';
  const factoryTitle = vi ? 'Ví dụ đối chiếu thông tin xưởng trước khi chốt giá' : 'ตัวอย่างการเทียบข้อมูลโรงงานก่อนต่อราคา';
  const factoryIntro = vi ? 'Ví dụ cho thấy mục đang chờ xác nhận. Danh sách xưởng thực tế phụ thuộc yêu cầu đặt mua và thông tin từng xưởng cung cấp.' : 'ตารางตัวอย่างใช้ดูว่ายังขาดอะไรบ้าง รายชื่อสำหรับงานจริงขึ้นอยู่กับบรีฟและข้อมูลที่ซัพพลายเออร์ยืนยัน';
  const labels = vi ? ['Nhóm hàng','Mẫu','Dữ liệu đối chiếu','Chờ xác nhận'] : ['กลุ่มสินค้า','ตัวอย่าง','ข้อมูลเปรียบเทียบ','รอยืนยัน'];
  return <>
    <section aria-labelledby="audio-photo-evidence" className="mt-10">
      <h2 id="audio-photo-evidence" className="text-2xl font-bold">{photoTitle}</h2>
      <p className="mt-3">{photoIntro}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {productImages.map(([file, alt, caption, width, height], i) => <figure key={file} className="ddnz-control border ddnz-line bg-white p-4">
          <img src={`/images/product-showcase/audio/${file}.webp`} alt={vi ? vietnamesePhotos[i][0] : alt} width={width} height={height} loading="lazy" className="aspect-square w-full object-contain" />
          <figcaption className="mt-3 text-sm leading-6">{vi ? vietnamesePhotos[i][1] : caption}</figcaption>
        </figure>)}
      </div>
    </section>
    <section aria-labelledby="audio-supplier-evidence" className="mt-10">
      <h2 id="audio-supplier-evidence" className="text-2xl font-bold">{factoryTitle}</h2>
      <p className="mt-3">{factoryIntro}</p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {(vi ? vietnameseFactories : supplierExamples).map(([name, range, sample, status, pending]) => <article className="ddnz-control border ddnz-line bg-white p-5" key={name}>
          <h3 className="font-bold">{name}</h3>
          <dl className="mt-3 space-y-2 text-sm leading-6">
            {[range, sample, status, pending].map((value,i) => <div key={labels[i]} className="flex flex-wrap gap-x-2">
              <dt className="font-semibold">{labels[i]}</dt><dd>{value}</dd>
            </div>)}
          </dl>
        </article>)}
      </div>
    </section>
  </>;
}
