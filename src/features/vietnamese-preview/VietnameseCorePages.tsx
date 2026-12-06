import { ArrowRight, ClipboardList, PackageSearch, Ship, Truck } from 'lucide-react';
import { vietnameseQuoteProps } from './quoteContext';
import { vietnameseRoutes as route } from './routes.mjs';

type Section = readonly [string, string];
type Page = {
  title: string;
  description: string;
  sections: readonly Section[];
  links: readonly string[];
};
const sourcing = 'Product Sourcing';
const inspection = 'Supplier Inspection & Consolidation';
export const vietnamesePageCopy: Record<string, Page> = {
 [route.sea]: {
   title:'Vận chuyển đường biển từ Trung Quốc',
   description:'So sánh nguyên container và hàng lẻ theo cảng đi, cảng đến và loại hàng. Xác nhận cước, phụ phí và phương án giao sau khi tàu đến.',
   sections:[
     ['Nguyên container và hàng lẻ','FCL chốt loại container, giới hạn tải và nơi đóng. LCL chốt số kiện, kg, m³ và điểm nhận tại kho hàng lẻ.'],
     ['Xác nhận cảng dỡ và thời gian','Hỏi tàu thẳng hay nối chuyến, thời hạn hạ container, ngày tàu chạy và điểm lấy lệnh giao hàng.'],
     ['Tách tiền cước và chi phí đầu đến','Hỏi khoản nào thuộc cước cảng–cảng, phí chứng từ, phí đầu đến và phí giao kho nếu cần.'],
   ],links:[route.country,route.lcl,route.ddp],
 },
 [route.lcl]: {
   title:'Gửi hàng lẻ đường biển (LCL) từ Trung Quốc',
   description:'Gom hàng theo mã kiện và đối chiếu cước LCL theo kg, m³, cảng đến và phạm vi nhận hàng.',
   sections:[
     ['Gửi số liệu sau khi đóng gói','Ghi số kiện, kích thước từng loại kiện, trọng lượng cả bì và mã kiện. Báo sớm kiện không xếp chồng hoặc cần gia cố.'],
     ['Xác nhận kho gom và kho rút hàng','Hỏi điểm giao hàng tại Trung Quốc, ngày chốt kho và địa chỉ kho hàng lẻ ở đầu đến.'],
     ['Đối chiếu phí tính theo lô và theo đơn vị','Yêu cầu tách cước biển, phí gom, phụ phí đầu đến và cước xe. Không dùng cùng một đơn giá cho mọi loại kiện.'],
   ],links:[route.sea,route.country,route.consolidation,route.ddp],
 },
 [route.air]: {
   title:'Vận chuyển hàng không từ Trung Quốc',
   description:'Báo giá hàng mẫu và lô bổ sung gấp theo sân bay, trọng lượng tính cước và điều kiện hãng nhận hàng.',
   sections:[
     ['Gửi kích thước và khối lượng từng kiện','Hãng có thể tính theo trọng lượng quy đổi. Cần số kiện, kích thước, kg cả bì và sân bay hoặc địa chỉ nhận.'],
     ['Khai loại hàng trước khi đặt chỗ','Thông báo nếu hàng có pin, từ tính, chất lỏng hoặc thành phần cần kiểm tra. Hãng và tuyến sẽ xác nhận nhận hàng theo hồ sơ.'],
     ['Chốt điểm nhận và giờ hàng sẵn sàng','Xác nhận ngày lấy hàng, sân bay đến và phạm vi giao nội địa. Thời gian thực tế phụ thuộc chuyến và khâu bàn giao.'],
   ],links:[route.country,route.consolidation,route.sea],
 },
 [route.ddp]: {
   title:'Hỏi phương án hàng lẻ giao tận nơi theo DDP',
   description:'Kiểm tra theo từng lô xem có thể nhận giao tận địa chỉ theo DDP và khoản nào được tính trong báo giá.',
   sections:[
     ['Gửi địa chỉ và thông tin hàng thực tế','Cần mã bưu chính, địa chỉ, số kiện, kích thước, khối lượng, tên hàng và mục đích sử dụng.'],
     ['Xác nhận ai làm thủ tục nhập khẩu','Khả năng áp dụng phụ thuộc thị trường, chủ thể nhập khẩu, hồ sơ hàng và thuế, phí. Với tuyến Việt Nam cần kiểm tra riêng theo lô.'],
     ['Tách việc giao, xuống hàng và phụ phí','Ghi rõ cửa nhận, giờ hẹn, điều kiện xe, phương tiện dỡ hàng và trường hợp phát sinh.'],
   ],links:[route.country,route.lcl,route.sea],
 },

};
export const vietnameseLabels: Record<string,string> = {
 [route.home]:'Trang chủ',[route.about]:'Về DDNZ',[route.workflow]:'Quy trình',[route.products]:'Danh mục hàng',
 [route.sourcing]:'Dịch vụ tại Trung Quốc',[route.supplier]:'Tìm nhà cung cấp',[route.inspection]:'Kiểm hàng',
 [route.consolidation]:'Gom hàng',[route.sea]:'Vận tải biển',[route.lcl]:'Hàng lẻ LCL',[route.air]:'Vận tải hàng không',
 [route.ddp]:'Giao tận nơi DDP',[route.insights]:'Kiến thức',[route.country]:'Tuyến Việt Nam',[route.quote]:'Yêu cầu báo giá',
};
const freightServices = new Set<string>([route.sea, route.lcl, route.air, route.ddp]);
export default function VietnameseCorePages({path,freightDestinations}:{path:string;freightDestinations?:readonly (readonly [string,string])[]}) {
 const copy=vietnamesePageCopy[path];
 const intent = freightServices.has(path) ? 'Freight Export' : path===route.inspection || path===route.consolidation ? inspection : sourcing;
 const breadcrumbParent=freightServices.has(path)&&path!==route.sea ? route.sea : [route.supplier,route.inspection,route.consolidation].some(x=>x===path) ? route.sourcing : undefined;
 const links=copy.links;
 return <main id="main-content" className="gulf-page" lang="vi"><div className="gulf-wrap">
   {path!==route.home&&<nav className="gulf-breadcrumb" aria-label="Đường dẫn"><a href={route.home}>Trang chủ</a><span aria-hidden="true">/</span>
     {breadcrumbParent&&<><a href={breadcrumbParent}>{vietnameseLabels[breadcrumbParent]}</a><span aria-hidden="true">/</span></>}
     <span aria-current="page">{vietnameseLabels[path]}</span></nav>}
   <header className="gulf-hero vi-core-hero">
     <div><h1>{copy.title}</h1><p className="gulf-lede">{copy.description}</p>
     {path!==route.insights&&<div className="gulf-actions"><a className="gulf-cta" {...vietnameseQuoteProps({intent})}>Yêu cầu báo giá <ArrowRight size={18}/></a></div>}</div>
     {path===route.home&&<img src="/media/sourcing-overview/fcl-loading-960.webp" alt="Xếp hàng xuất khẩu vào container tại Trung Quốc" width="960" height="1092" />}
   </header>
   {copy.sections.length>0&&<section className="gulf-section vi-core-sections" aria-label="Thông tin chi tiết">
    {copy.sections.map(([title,body],i)=>{ const Icon=[PackageSearch,ClipboardList,freightServices.has(path)?Ship:Truck][i];return <article key={title}><Icon size={23} aria-hidden="true"/><h2>{title}</h2><p>{body}</p></article>; })}
   </section>}
   <nav className="gulf-section vi-core-links" aria-label="Nội dung liên quan">{links.map(link=><a key={link} href={link}>{vietnameseLabels[link]} <ArrowRight size={15} aria-hidden="true"/></a>)}</nav>
   {freightDestinations?.length ? <section className="gulf-section" aria-labelledby="vi-sea-destinations">
     <h2 id="vi-sea-destinations">Chọn quốc gia nhận hàng</h2>
     <ul className="vi-core-links">{freightDestinations.map(([href,name]) => <li key={href}><a href={href}>{name} <ArrowRight size={15} aria-hidden="true"/></a></li>)}</ul>
   </section> : null}
 </div></main>;
}
