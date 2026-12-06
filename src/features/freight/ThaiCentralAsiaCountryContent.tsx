import { CountryGatewayMap } from '../../components/FreightRouteMap';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { ThaiBreadcrumbs } from '../thai-preview/pageIdentity';
import { thaiLandCountryRoutes, thaiRegionRoutes, thaiRoutes } from '../thai-preview/routes.mjs';
import { CentralAsiaCountryPhotos } from './CentralAsiaCasePhotos';
import CentralAsiaRouteOptions from './CentralAsiaRouteOptions';
import { DoorDeliveryLink } from './DoorDeliveryContent';
import FreightRelatedLinks from './FreightRelatedLinks';
import { thaiCentralAsiaCountries, type ThaiCentralAsiaCountry } from './thaiCentralAsiaCountries';

export default function ThaiCentralAsiaCountryContent({country}:{country:ThaiCentralAsiaCountry}) {
  const c = thaiCentralAsiaCountries[country];
  const request = quoteLinkProps(thaiRoutes.quote+'?'+new URLSearchParams({
    leadGoal:'Freight Export',source:'central_asia_route_builder',destinationText:c.name,notes:c.check,
  }));
  const docs = [
    ['ข้อมูลสินค้าและผู้นำเข้า','ระบุรุ่น การใช้งาน พิกัดที่ทราบ และผู้ยื่นพิธีการ ให้ผู้รับตรวจใบอนุญาตและข้อกำหนดสำหรับสินค้านั้นก่อนจอง'],
    ['ตรวจเอกสารกับหีบห่อจริง','เทียบชื่อสินค้า จำนวนหีบ น้ำหนัก มูลค่า และชื่อผู้รับในใบกำกับ บัญชีบรรจุ และเอกสารขนส่ง'],
    ['ค่าขนส่งและค่ารับสินค้า','แยกค่ารับจากโรงงาน ค่าระวาง ค่าถ่ายสินค้า พิธีการ ค่าฝาก และค่ารถส่งช่วงสุดท้ายไว้ในใบเสนอราคา'],
  ];
  return <main id="main-content" className="country-editorial country-editorial--utility bg-slate-50 text-slate-900" lang="th" data-country-cargo-planning={country}>
    <header className="bg-slate-950 text-white"><div className="mx-auto max-w-7xl px-6 py-16">
      <ThaiBreadcrumbs route={thaiLandCountryRoutes[country]} className="mb-8 flex flex-wrap gap-2 text-sm" />
      <p className="mb-6 text-sm text-orange-300">DDNZ GLOBAL · HEAVEN BORN</p>
      <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">{c.title}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">{c.intro}</p>
      <a className="mt-8 inline-block rounded-xl bg-orange-700 px-6 py-4 font-bold" {...request}>ขอราคาตามจุดส่งปลายทาง ↗</a>
      <p className="mt-6 text-sm text-slate-300">DDNZ ประสานสินค้าในจีน · Heaven Born ประสานและดำเนินการขนส่งระหว่างประเทศตามขอบเขตที่ตกลง</p>
    </div></header>
    <CentralAsiaRouteOptions locale="th" destination={country} />
    <section id="freight-route-options" className="route-depth"><div className="route-depth-inner">
      <h2>เทียบด่านและสถานีสำหรับการขนส่งล็อตนี้</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">{c.routes.map(([title,body])=><article key={title} className="rounded-xl border border-slate-200 bg-white p-5"><h3>{title}</h3><p>{body}</p></article>)}</div>
      <div className="mt-6"><CountryGatewayMap country={country} locale="th" destination={c.name} /></div>
    </div></section>
    <CentralAsiaCountryPhotos country={country} locale="th" />
    <DoorDeliveryLink locale="th" context={country} />
    <div className="mx-auto max-w-7xl space-y-12 px-6 py-14">
      <section><h2 className="text-3xl font-bold">จุดส่งมอบที่ {c.city}</h2><p className="mt-4 leading-7">{c.arrival}</p></section>
      <section><h2 className="text-3xl font-bold">ตรวจเอกสารและหีบห่อก่อนส่ง</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">{docs.map(([title,body])=><article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-bold">{title}</h3><p className="mt-3 leading-7">{body}</p></article>)}</div>
        <p className="mt-5 leading-7">{c.check}</p>
      </section>
      <section id="country-cargo-planning" className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-3xl font-bold">รวมสินค้าหลายโรงงานหรือส่งเครื่องจักร</h2><p className="mt-4 leading-7">ตรวจรุ่น กำลังผลิต แรงดัน อุปกรณ์ที่รวม และขนาดลังจากผู้ขาย ให้เทียบรายการแต่ละโรงงานและตรวจนับก่อนรวบรวมเพื่อจัดส่ง</p>
        <div className="mt-5 flex flex-wrap gap-6 font-semibold underline">
          <a href={thaiRoutes['consolidation-export']}>รวมสินค้าและส่งออกจากจีน ↗</a>
          <a href={thaiRoutes['inspection-quality-control']}>ตรวจสินค้าก่อนส่ง ↗</a>
          <a href={thaiRoutes['/sourcing/food-processing-machinery-from-china']}>ดูเครื่องจักรแปรรูปอาหาร ↗</a>
        </div>
      </section>
      <section className="rounded-2xl bg-slate-900 p-8 text-white"><h2 className="text-3xl font-bold">แจ้งต้นทางและที่อยู่รับเพื่อขอต้นทุนรวม</h2>
        <p className="mt-4 leading-7">ส่งที่อยู่รับของในจีนและปลายทาง จำนวนหีบ ขนาด น้ำหนักรวม วันพร้อมส่ง และขอบเขตบริการที่ต้องการ</p>
        <a className="mt-5 inline-block font-semibold underline" {...request}>ส่งรายละเอียดเพื่อขอราคา ↗</a>
      </section>
    </div>
    <FreightRelatedLinks country={country} locale="th" />
    <div className="freight-wrap pb-8"><a className="underline" href={thaiRegionRoutes['central-asia']}>ดูแผนเส้นทางเอเชียกลาง ↗</a></div>
  </main>;
}
