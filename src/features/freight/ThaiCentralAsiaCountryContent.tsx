import { vietnameseLandMarkets } from '../vietnamese-preview/landMarkets';
import { vietnameseHomeLink } from '../vietnamese-preview/homeLocale';
import { vietnameseFoodRoutes, vietnameseRoutes } from '../vietnamese-preview/routes.mjs';
import { CountryGatewayMap } from '../../components/FreightRouteMap';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { ThaiBreadcrumbs } from '../thai-preview/pageIdentity';
import { thaiLandCountryRoutes, thaiRegionRoutes, thaiRoutes } from '../thai-preview/routes.mjs';
import { CentralAsiaCountryPhotos } from './CentralAsiaCasePhotos';
import CentralAsiaRouteOptions from './CentralAsiaRouteOptions';
import { DoorDeliveryLink } from './DoorDeliveryContent';
import FreightRelatedLinks from './FreightRelatedLinks';
import { thaiCentralAsiaCountries, type ThaiCentralAsiaCountry } from './thaiCentralAsiaCountries';

const thaiHandoverPlanning = {
  kyrgyzstan: {
    routeHeading: 'ส่งเข้าบิชเคกคลังเดียว หรือแบ่งรับที่ออช',
    documentsHeading: 'แยกเอกสารตามคลังที่รับสินค้า',
    documents: [
      ['รายการกล่องรายเมือง','แยกเลขกล่อง ผู้รับ และจำนวนหีบของบิชเคกกับออชไว้ในบัญชีโหลด ให้ชื่อผู้รับตรงกับคนที่มีสิทธิ์เซ็นรับที่แต่ละคลัง'],
      ['ส่งต่อระหว่างรถ','ถ่ายรูปซีลและเลขลังเมื่อผู้ขนส่งส่งมอบให้รถอีกคัน ให้ระบุว่าทีมใดนับสินค้าและรายงานหีบที่เสียหาย'],
      ['ราคาคลังเดียวกับสองปลายทาง','ขอราคาแยกจุดลงที่สองและค่ารอหากเวลารับของสองคลังไม่ตรงกัน รวมถึงเงื่อนไขคืนพาเลตถ้ามี'],
    ],
    originHeading: 'รวมของในจีนก่อนแบ่งส่งบิชเคกและออช',
    origin: 'กำหนดป้ายปลายทางตั้งแต่รับของจากผู้ขาย จัดกล่องของจุดลงแรกให้เข้าถึงง่ายโดยไม่ต้องรื้อทั้งคัน',
    quoteHeading: 'ขอราคาไปบิชเคกหรือออชตามจุดลงจริง',
    references: 'ตรวจด่าน ทางผ่าน และเงื่อนไข TIR ในคู่มือเอเชียกลาง ↗',
    source: { label: 'ข้อมูลด่านคีร์กีซสถานจาก CAREC', href: 'https://cpmm.carecprogram.org/2022-report/kyrgyz-republic/' },
  },
  tajikistan: {
    routeHeading: 'เทียบรถตรงกับรถไฟต่อรถสำหรับลังเครื่องจักร',
    documentsHeading: 'ตรวจวิธียกและความรับผิดชอบเมื่อเปลี่ยนรถ',
    documents: [
      ['แบบลังและจุดยก','ให้โรงงานระบุน้ำหนักรวมต่อชิ้น ตำแหน่งจุดศูนย์ถ่วง ขนาดฐานลัง และทิศทางสอดงา เพื่อให้ลานถ่ายตรวจอุปกรณ์ได้ล่วงหน้า'],
      ['ชื่อสถานีและจุดพักลัง','ถ้าใช้รถไฟ ให้ระบุสถานี ลานเก็บชั่วคราว และผู้รับผิดชอบค่าเช่าอุปกรณ์ยก แยกค่าฝากตามวันที่รอรถ'],
      ['รถเข้าคลังดูชานเบได้หรือไม่','ให้ผู้รับยืนยันรัศมีเลี้ยว ความสูงประตู และพื้นที่วางลัง ขอราคาเปลี่ยนรถหรือใช้เครนหากรถเดิมเข้าไม่ได้'],
    ],
    originHeading: 'ให้โรงงานเตรียมลังสำหรับยกมากกว่าหนึ่งครั้ง',
    origin: 'ขอรูปฐานลังและตำแหน่งยึดกับรถจากโรงงาน ก่อนเลือกจุดถ่าย ให้ผู้รับดูวิธียกเดียวกันและตรวจว่าเปิดลังได้ที่คลัง',
    quoteHeading: 'ส่งขนาดลังเพื่อเทียบราคาถึงดูชานเบ',
    references: 'ดูข้อกำหนดร่วมด้านทางผ่านและพิธีการ TIR ↗',
    source: { label: 'รายงานเส้นทางกุลมาและดูชานเบจาก CAREC', href: 'https://cpmm.carecprogram.org/uploads/CAREC-Corridor-Performance-Measurement-and-Monitoring-Annual-Report-2022.pdf#page=40' },
  },
} as const;

export default function ThaiCentralAsiaCountryContent({country, locale='th'}:{country:ThaiCentralAsiaCountry;locale?:'th'|'vi'}) {
  const vi = locale === 'vi';
  const c = vi ? vietnameseLandMarkets[country] : thaiCentralAsiaCountries[country];
  const planning = !vi && (country === 'kyrgyzstan' || country === 'tajikistan') ? thaiHandoverPlanning[country] : null;
  const region = vietnameseHomeLink('/shipping-from-china-to-central-asia/');
  const request = quoteLinkProps((vi ? vietnameseRoutes.quote : thaiRoutes.quote)+'?'+new URLSearchParams({
    leadGoal:'Freight Export',source:'central_asia_route_builder',destinationText:c.name,notes:c.check,
  }));
  const docs = vi ? [
    ['Hàng hóa và nhà nhập khẩu','Nêu mã, công dụng, mã HS nếu biết và bên làm thủ tục. Bên nhận kiểm giấy phép và yêu cầu với hàng trước khi đặt.'],
    ['Chứng từ khớp với kiện thực tế','Đối chiếu mô tả, số kiện, trọng lượng, trị giá và tên người nhận giữa hóa đơn, phiếu đóng gói và chứng từ vận tải.'],
    ['Tách cước và chi phí ở điểm nhận','Tách phí lấy tại xưởng, cước chính, phí sang hàng, khai báo, lưu kho và xe giao đoạn cuối trong báo giá.'],
  ] : [
    ['ข้อมูลสินค้าและผู้นำเข้า','ระบุรุ่น การใช้งาน พิกัดที่ทราบ และผู้ยื่นพิธีการ ให้ผู้รับตรวจใบอนุญาตและข้อกำหนดสำหรับสินค้านั้นก่อนจอง'],
    ['ตรวจเอกสารกับหีบห่อจริง','เทียบชื่อสินค้า จำนวนหีบ น้ำหนัก มูลค่า และชื่อผู้รับในใบกำกับ บัญชีบรรจุ และเอกสารขนส่ง'],
    ['ค่าขนส่งและค่ารับสินค้า','แยกค่ารับจากโรงงาน ค่าระวาง ค่าถ่ายสินค้า พิธีการ ค่าฝาก และค่ารถส่งช่วงสุดท้ายไว้ในใบเสนอราคา'],
  ];
  return <main id="main-content" className="country-editorial country-editorial--utility bg-slate-50 text-slate-900" lang={locale} data-country-cargo-planning={country}>
    <header className="bg-slate-950 text-white"><div className="mx-auto max-w-7xl px-6 py-16">
      {vi ? <nav className="mb-8 flex flex-wrap gap-2 text-sm" aria-label="Đường dẫn">
        <a href={vietnameseRoutes.home}>Trang chủ</a><span aria-hidden="true">/</span><a href={vietnameseRoutes.sea}>Vận tải biển</a><span aria-hidden="true">/</span>
        <a {...region}>Trung Á</a><span aria-hidden="true">/</span><span aria-current="page">{c.name}</span>
      </nav> : <ThaiBreadcrumbs route={thaiLandCountryRoutes[country]} className="mb-8 flex flex-wrap gap-2 text-sm" />}
      <p className="mb-6 text-sm text-orange-300">DDNZ GLOBAL · HEAVEN BORN</p>
      <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">{c.title}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">{c.intro}</p>
      <a className="mt-8 inline-block rounded-xl bg-orange-700 px-6 py-4 font-bold" {...request}>{vi ? 'Hỏi giá đến điểm nhận ↗' : 'ขอราคาตามจุดส่งปลายทาง ↗'}</a>
      <p className="mt-6 text-sm text-slate-300">{vi ? 'DDNZ điều phối hàng tại Trung Quốc. Heaven Born vận chuyển quốc tế theo phạm vi đã thống nhất.' : 'DDNZ ประสานสินค้าในจีน · Heaven Born ประสานและดำเนินการขนส่งระหว่างประเทศตามขอบเขตที่ตกลง'}</p>
    </div></header>
    {!planning && <CentralAsiaRouteOptions locale={locale} destination={country} />}
    <section id="freight-route-options" className="route-depth"><div className="route-depth-inner">
      <h2 id={planning ? "central-asia-road-rail" : undefined}>{planning?.routeHeading ?? (vi ? 'So sánh cửa khẩu và ga cho lô hàng' : 'เทียบด่านและสถานีสำหรับการขนส่งล็อตนี้')}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">{c.routes.map(([title,body])=><article key={title} className="rounded-xl border border-slate-200 bg-white p-5"><h3>{title}</h3><p>{body}</p></article>)}</div>
      {planning && <div className="mt-5 flex flex-wrap gap-4">
        <a className="underline underline-offset-4" href={thaiRegionRoutes['central-asia']+'#central-asia-shipping-checklist'}>{planning.references}</a>
        <a className="underline underline-offset-4" href={planning.source.href}>{planning.source.label} ↗</a>
      </div>}
      <div className="mt-6"><CountryGatewayMap country={country} locale={locale} destination={c.name} /></div>
    </div></section>
    <CentralAsiaCountryPhotos country={country} locale={locale} />
    <DoorDeliveryLink locale={locale} context={country} destination={c.name} />
    <div className="mx-auto max-w-7xl space-y-12 px-6 py-14">
      <section><h2 className="text-3xl font-bold">{vi ? 'Điểm bàn giao tại' : 'จุดส่งมอบที่'} {c.city}</h2><p className="mt-4 leading-7">{c.arrival}</p></section>
      <section><h2 className="text-3xl font-bold">{planning?.documentsHeading ?? (vi ? 'Kiểm chứng từ và kiện trước khi gửi' : 'ตรวจเอกสารและหีบห่อก่อนส่ง')}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">{(planning?.documents ?? docs).map(([title,body])=><article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-bold">{title}</h3><p className="mt-3 leading-7">{body}</p></article>)}</div>
        {!planning && <p className="mt-5 leading-7">{c.check}</p>}
      </section>
      <section id="country-cargo-planning" className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-3xl font-bold">{planning?.originHeading ?? (vi ? 'Gom hàng từ nhiều xưởng hoặc gửi máy móc' : 'รวมสินค้าหลายโรงงานหรือส่งเครื่องจักร')}</h2><p className="mt-4 leading-7">{planning?.origin ?? (vi ? 'Kiểm mã, năng suất, điện áp, phụ kiện đi kèm và kích thước kiện. Đối chiếu danh sách và kiểm đếm hàng từ từng xưởng trước khi gom.' : 'ตรวจรุ่น กำลังผลิต แรงดัน อุปกรณ์ที่รวม และขนาดลังจากผู้ขาย ให้เทียบรายการแต่ละโรงงานและตรวจนับก่อนรวบรวมเพื่อจัดส่ง')}</p>
        <div className="mt-5 flex flex-wrap gap-6 font-semibold underline">
          <a href={vi ? vietnameseRoutes.consolidation : thaiRoutes['consolidation-export']}>{vi ? 'Gom hàng và xuất khẩu từ Trung Quốc ↗' : 'รวมสินค้าและส่งออกจากจีน ↗'}</a>
          <a href={vi ? vietnameseRoutes.inspection : thaiRoutes['inspection-quality-control']}>{vi ? 'Kiểm hàng trước khi xuất ↗' : 'ตรวจสินค้าก่อนส่ง ↗'}</a>
          <a href={vi ? vietnameseFoodRoutes[0] : thaiRoutes['/sourcing/food-processing-machinery-from-china']}>{vi ? 'Xem máy chế biến thực phẩm ↗' : 'ดูเครื่องจักรแปรรูปอาหาร ↗'}</a>
        </div>
      </section>
      <section className="rounded-2xl bg-slate-900 p-8 text-white"><h2 className="text-3xl font-bold">{planning?.quoteHeading ?? (vi ? 'Gửi nơi lấy và địa chỉ nhận để tính tổng chi phí' : 'แจ้งต้นทางและที่อยู่รับเพื่อขอต้นทุนรวม')}</h2>
        <p className="mt-4 leading-7">{planning ? c.check : vi ? 'Gửi địa chỉ lấy tại Trung Quốc, địa chỉ giao, số kiện, kích thước, trọng lượng cả bì, ngày sẵn hàng và phạm vi cần hỗ trợ.' : 'ส่งที่อยู่รับของในจีนและปลายทาง จำนวนหีบ ขนาด น้ำหนักรวม วันพร้อมส่ง และขอบเขตบริการที่ต้องการ'}</p>
        <a className="mt-5 inline-block font-semibold underline" {...request}>{vi ? 'Gửi thông tin để hỏi giá ↗' : 'ส่งรายละเอียดเพื่อขอราคา ↗'}</a>
      </section>
    </div>
    <FreightRelatedLinks country={country} locale={locale} />
    <div className="freight-wrap pb-8"><a className="underline" {...(vi ? region : {href:thaiRegionRoutes['central-asia']})}>{vi ? 'Xem các tuyến Trung Á ↗' : 'ดูแผนเส้นทางเอเชียกลาง ↗'}</a></div>
  </main>;
}
