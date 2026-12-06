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

export default function ThaiAudioBuyingEvidence() {
  return <>
    <section aria-labelledby="audio-photo-evidence" className="mt-10">
      <h2 id="audio-photo-evidence" className="text-2xl font-bold">ดูผิวตู้ ปุ่ม และพอร์ตจากภาพสินค้า</h2>
      <p className="mt-3">ใช้ภาพสินค้าเพื่อตรวจรายละเอียดงานภายนอก แล้วเทียบอุปกรณ์ในกล่องกับตัวอย่างของรุ่นที่จะสั่ง</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {productImages.map(([file, alt, caption, width, height]) => <figure key={file} className="ddnz-control border ddnz-line bg-white p-4">
          <img src={`/images/product-showcase/audio/${file}.webp`} alt={alt} width={width} height={height} loading="lazy" className="aspect-square w-full object-contain" />
          <figcaption className="mt-3 text-sm leading-6">{caption}</figcaption>
        </figure>)}
      </div>
    </section>
    <section aria-labelledby="audio-supplier-evidence" className="mt-10">
      <h2 id="audio-supplier-evidence" className="text-2xl font-bold">ตัวอย่างการเทียบข้อมูลโรงงานก่อนต่อราคา</h2>
      <p className="mt-3">ตารางตัวอย่างใช้ดูว่ายังขาดอะไรบ้าง รายชื่อสำหรับงานจริงขึ้นอยู่กับบรีฟและข้อมูลที่ซัพพลายเออร์ยืนยัน</p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {supplierExamples.map(([name, range, sample, status, pending]) => <article className="ddnz-control border ddnz-line bg-white p-5" key={name}>
          <h3 className="font-bold">{name}</h3>
          <dl className="mt-3 space-y-2 text-sm leading-6">
            {[['กลุ่มสินค้า', range], ['ตัวอย่าง', sample], ['ข้อมูลเปรียบเทียบ', status], ['รอยืนยัน', pending]].map(([label, value]) => <div key={label} className="flex flex-wrap gap-x-2">
              <dt className="font-semibold">{label}</dt><dd>{value}</dd>
            </div>)}
          </dl>
        </article>)}
      </div>
    </section>
  </>;
}
