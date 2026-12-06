import React from 'react';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { vietnameseHomeLink } from '../vietnamese-preview/homeLocale';
import { thaiInternalLink } from '../thai-preview/routes.mjs';
import { navigationPath } from '../../lib/productLanguageRouting';
import { startupCopy, startupRoutes } from './startup-copy.mjs';
import { thaiStartupCopy } from './startup-th.mjs';

const detailPaths = [
 '/sourcing/restaurant-kitchen-packages-from-china/',
 '/sourcing/commercial-kitchen-equipment-from-china/',
 '/screen-protectors/compare/',
 '/screen-protectors/wholesale-for-stores/',
 '/sourcing/restaurant-kitchen-packages-from-china/cafe-light-meals/',
 '/sourcing/commercial-ice-machines-from-china/',
 '/sourcing-services/supplier-search/',
 '/phone-cases/materials-and-pricing/',
];
const language = locale => locale === 'zh-cn' ? 'zh' : locale;

const thaiStartupLinks = [
 'วางแผนอุปกรณ์สำหรับเปิดร้านอาหาร',
 'จัดชุดอุปกรณ์ครัวตามงบ',
 'เลือกฟิล์มกันมองสำหรับร้านมือถือ',
 'เลือกสินค้าอุปกรณ์มือถือสำหรับล็อตแรก',
 'เลือกอุปกรณ์สำหรับเปิดร้านกาแฟขนาดเล็ก',
 'วางแผนอุปกรณ์บาร์และร้านค็อกเทล',
 'เลือกซื้อลำโพงปาร์ตี้ในงบที่กำหนด',
 'วางแผนสั่งเคสมือถือไปขายบนมาร์เก็ตเพลส',
];

export function StartupBuyingLinks({locale='en'}) {
 const lang=language(locale), copy=startupCopy[lang];
 if(!copy && lang !== 'th')return null;
 const heading = lang==='th' ? 'วางแผนสั่งสินค้าล็อตแรกตามประเภทธุรกิจ' : copy.heading;
 const labels = lang==='th' ? thaiStartupLinks : copy.items.map(item=>item[0]);
 return <section data-startup-links="true" className="mx-auto max-w-7xl px-5 py-12 text-slate-900" dir={lang==='ar'?'rtl':'ltr'} aria-labelledby="startup-links-title">
  <h2 id="startup-links-title" className="text-3xl font-bold">{heading}</h2>
  <div className="mt-6 grid gap-4 md:grid-cols-2">{labels.map((label,i)=>{
   const [path, anchor] = startupRoutes[i];
   const link = lang==='th' ? thaiInternalLink(path+'#'+anchor) : {href:navigationPath(path,lang)+'#'+anchor};
   return <a key={anchor} className="rounded-xl border border-slate-300 bg-white p-5 font-semibold text-purple-900 underline underline-offset-4" {...link}>{label}{link.hrefLang==='en'?' (ภาษาอังกฤษ)':''} →</a>;
  })}</div>
 </section>;
}

const vietnameseAudioStartup = [
 'Chọn loa tiệc mua sỉ từ Trung Quốc theo ngân sách',
 'Yêu cầu cùng cấu hình khi so giá xưởng. Giá danh mục có thể khác do củ loa, pin, phụ kiện hoặc bao bì.',
 ['Yêu cầu cùng cỡ củ loa, cách đo công suất liên tục, pin, điều kiện phát và số micro.','Thử độ lớn, độ ổn định kết nối, pin và micro trên mẫu. Hỏi tài liệu theo đúng mã và nơi bán.','Tách số lượng tối thiểu, phí mẫu, hộp, logo, phụ tùng và cước. So bản tiêu chuẩn và bản nâng cấp.'],
 'Tìm loa tiệc vừa ngân sách để bán lại như thế nào?',
 'Nêu giá và số lượng mục tiêu, yêu cầu báo theo cùng tiêu chí. So mẫu, thông số và tổng chi phí về kho trước khi chọn xưởng.',
 'Nhờ so nhà cung cấp và báo giá',
];

const vietnameseStartupItems = {
  0:['Chọn thiết bị cần cho ngày mở quán','Bắt đầu từ thực đơn, suất giờ cao điểm và diện tích thực.','Chia bếp nóng, lạnh, sơ chế và rửa theo menu|Tách thiết bị phải có ngày mở khỏi phần mở rộng|Gửi menu, cỡ, điện nước, nơi nhận và ngân sách','Có thể mở bếp giao món với ít máy?','Có thể nếu đủ công suất và phù hợp vệ sinh. Kiểm hoạt động lạnh, hút và vị trí với bên lắp.','Xem bộ thiết bị nhà hàng'],
  1:['Giữ cấu hình bếp trong ngân sách','So báo giá xưởng theo cùng thực đơn, sản lượng, cấu hình và phạm vi giao.','Tách máy cần ngày đầu và máy để tăng công suất|Tách hàng, đóng, kiểm, vận chuyển và phí tại nơi nhận|So điện, lối vệ sinh, phụ tùng và kiện trước khi chọn giá thấp','Có thể hỏi theo ngân sách cho trước?','Nêu đồng tiền và phần đã tính vào ngân sách như máy, vận chuyển hoặc lắp.','So mẫu và thông số bếp'],
  2:['Chọn kính chống nhìn trộm mua sỉ từ Trung Quốc','Chọn theo máy của khách, cách dán và ngân sách bổ sung.','Ghi số theo máy rồi thử độ rõ, riêng tư, cảm ứng, độ vừa và khả năng lắp ốp|So hộp thường, hộp bán lẻ, bộ khung và đồ vệ sinh|Mức tham khảo OG28 là 1.000 chiếc mỗi đơn và 100 mỗi mẫu máy. Mẫu 001 và Titan tham khảo 500 mỗi mẫu máy. Xác nhận trước khi đặt','Cửa hàng mới nên thử kính chống nhìn trộm nào?','Dùng mẫu máy bán thực tế, duyệt mẫu kính và so MOQ, đóng hộp cùng chất lượng lô sau.','Xem mẫu kính và số lượng tối thiểu'],
  3:['Lập đơn phụ kiện đầu tiên cho cửa hàng','Bắt đầu theo mẫu điện thoại khách dùng và phần hàng cần bổ sung thường xuyên.','Tách số lượng theo mẫu, màu và cách bán bộ|Chốt mẫu ốp, kính và điểm nối dây trước khi tăng số lượng|Tính tổng giá tại nơi nhận và lượng dự phòng đặt lại','Có thể ghép các món trong một đơn?','Lập từng dòng theo mã. Xác nhận mức tối thiểu, hộp và lịch gửi của mỗi món.','Xem nhóm phụ kiện'],
  7:['Lập lô ốp điện thoại để bán sỉ','Chọn số mẫu và màu vừa sức bán trước khi đặt gia công.','Kiểm mẫu máy, nút, khe camera và độ vừa|Tách lượng tối thiểu hàng sẵn, in logo và hộp riêng|Duyệt bề mặt và màu, lưu mẫu để đối chiếu khi đặt lại','Làm sao hỏi giá cho nhiều mẫu điện thoại?','Gửi số lượng theo mẫu và màu, cấu hình bề mặt, nam châm, bao bì và nơi nhận.','So vật liệu và giá ốp'],
  4:['Chọn thiết bị Trung Quốc cho quán cà phê nhỏ','Tính số cốc mỗi giờ cao điểm và chỗ đặt trước.','Chọn máy pha, xay, nước lọc, tủ sữa, chậu và bàn theo menu|Thêm máy đá, máy xay sinh tố, tủ bánh hoặc thiết bị món nhẹ khi cần|Tách tiền máy, kiện và cước khỏi sửa mặt bằng, điện nước và lắp','Có thể dùng bộ khởi đầu để mở quán nhỏ?','Dùng sơ đồ bàn cách bố trí. Chốt cấu hình, giá và danh sách hàng theo báo giá.','Xem bố trí quán cà phê'],
  5:['Lập bộ thiết bị cho quầy bar và cocktail','Tính đồ uống, lượng đá và nhịp phục vụ theo thực đơn mở bán.','Tách sản lượng đá, sức chứa, tủ mát dưới quầy, máy rửa ly và chậu|Bổ sung máy xay, máy ép, dụng cụ và tủ theo món|Kiểm thoát nước, chất lượng nước, nguồn, độ ồn, vệ sinh và lắp','Làm sao giảm chi phí lô đầu của quầy bar?','So menu gọn và bộ cơ bản với phần mở rộng. Tính lượng đá và khu lạnh rồi gửi nơi nhận, menu và ngân sách.','So máy làm đá công nghiệp'],
  6:vietnameseAudioStartup,
};
for (const [index,item] of Object.entries(vietnameseStartupItems)) {
  if (index!=='6') item[2]=item[2].split('|');
}

export default function StartupBuyingContent({kind,locale='en',compact=false}) {
 const lang=language(locale);
 const thai = lang === 'th';
 const vi = lang==='vi';
 const copy = vi ? {items:vietnameseStartupItems,cta:'Lập yêu cầu mua hàng'} : thai ? thaiStartupCopy : startupCopy[lang];
 const indexes=kind==='restaurant-projects'?[0,1,4,5]:kind==='phone-stores'?[2]:kind==='hub'?[3]:kind==='audio'?[6]:kind==='cases'?[7]:[];
 if(!copy||!indexes.length)return null;
 if (compact && !thai && !vi) {
  const es = lang === 'es';
  return <section className="dealer-plans" aria-labelledby="project-budget-heading">
   <div id={startupRoutes[0][1]} className="scroll-mt-28">
    <h2 id="project-budget-heading">{es ? 'Equipo esencial para la apertura' : 'Equipment for opening day'}</h2>
    <p id={startupRoutes[1][1]} className="scroll-mt-28">{es ? 'Defina el menú inicial y el volumen en hora punta. Cotice primero los equipos esenciales y deje la ampliación en una partida aparte.' : 'Set the opening menu and peak volume first. Quote the essential equipment, with expansion items priced separately.'}</p>
    <a className="buyer-secondary" href={navigationPath(detailPaths[0],lang)}>{es ? 'Ver configuraciones de cocina' : 'Explore kitchen layouts'} ↗</a>
   </div>
   <div className="dealer-plan-grid mt-5">
    <article id={startupRoutes[4][1]} className="dealer-plan scroll-mt-28"><h3>{es ? 'Cafetería' : 'Café'}</h3><p>{es ? 'Parta de las bebidas por hora y reserve espacio para café, lavado y refrigeración bajo barra.' : 'Start with drinks per hour and leave room for coffee, washing and undercounter cooling.'}</p><a className="buyer-secondary" href={navigationPath(detailPaths[4],lang)}>{es ? 'Ver el escenario de cafetería' : 'Explore the café layout'} ↗</a></article>
    <article id={startupRoutes[5][1]} className="dealer-plan scroll-mt-28"><h3>{es ? 'Bar y coctelería' : 'Bar and cocktail service'}</h3><p>{es ? 'Dimensione por separado la producción y la reserva de hielo para el servicio punta.' : 'Size ice production and storage separately for peak service.'}</p><a className="buyer-secondary" href={navigationPath(detailPaths[5],lang)}>{es ? 'Comparar máquinas de hielo' : 'Compare ice machines'} ↗</a></article>
   </div>
  </section>;
 }
 return <div className="mx-auto max-w-7xl space-y-10 px-5 py-12 text-slate-900" dir={lang==='ar'?'rtl':'ltr'}>
  {indexes.filter(i=>copy.items[i]).map(i=>{
   const [title,intro,steps,question,answer,label]=copy.items[i], id=startupRoutes[i][1];
   const detail = vi ? vietnameseHomeLink(detailPaths[i]) : thai ? thaiInternalLink(detailPaths[i]) : { href:navigationPath(detailPaths[i],lang) };
   const quote = vi ? '/vi/get-a-quote/' : thai ? thaiInternalLink('/get-a-quote/').href : navigationPath('/get-a-quote/',lang);
   const query=new URLSearchParams({leadGoal:'Product Sourcing',source:'startup_plan',subcategory:id,overviewBrief:title,...(vi?{productScope:title}:{}),industry:[0,1,4,5].includes(i)?'Commercial Kitchen Equipment':i===6?'Audio & Speakers':'Mobile Accessories'});
   return <section key={id} id={id} data-startup-intent={id} className="scroll-mt-28 rounded-2xl border border-slate-300 bg-white p-6 sm:p-8" aria-labelledby={`${id}-title`}>
    <h2 id={`${id}-title`} className="text-3xl font-bold leading-tight">{title}</h2>
    <p className="mt-4 max-w-4xl leading-7">{intro}</p>
    <ol className="mt-6 list-decimal space-y-4 ps-6 leading-7">{steps.map(step=><li key={step}>{step}</li>)}</ol>
    <h3 className="mt-7 text-xl font-bold">{question}</h3><p className="mt-3 max-w-4xl leading-7">{answer}</p>
    <div className="mt-6 flex flex-wrap items-center gap-5"><a className="font-semibold text-purple-900 underline underline-offset-4" {...detail}>{label}{detail.hrefLang==='en' ? (vi?' (tiếng Anh)':' (ภาษาอังกฤษ)') : ''} →</a><a className="rounded-xl ddnz-action px-5 py-3 font-bold text-white" {...(vi?quoteLinkProps(`${quote}?${query}`):{href:`${quote}?${query}`})}>{copy.cta} →</a></div>
   </section>;
  })}
 </div>;
}
