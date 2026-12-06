import { ArrowRight, ClipboardList, PackageSearch, Ship, Truck } from 'lucide-react';
import posts from '../../data/notionBlogData.json';
import { articleRoutePath } from '../../lib/notionArticleRouting';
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
 [route.home]: {
   title:'Sản xuất, bán sỉ và xuất khẩu từ Trung Quốc',
   description:'DDNZ hỗ trợ doanh nghiệp nhập hàng từ Trung Quốc: đặt sản xuất theo mẫu, mua hàng sỉ, kiểm hàng, gom đơn và báo giá vận chuyển.',
   sections:[
     ['Đặt sản xuất hoặc nhập sỉ theo mã hàng','Gửi mẫu tham chiếu, quy cách, số lượng theo từng mã và bao bì cần dùng. DDNZ xác nhận khả năng sản xuất, mẫu và điều kiện bán sỉ trước khi đặt cọc.'],
     ['Kiểm hàng và gom đơn từ nhiều nhà cung cấp','Thống nhất danh sách kiểm và cách ghi nhận sai lệch. Khi gom, đối chiếu mã kiện, số lượng và phiếu đóng gói trước khi chuyển sang khâu xuất.'],
     ['Có nhà cung cấp rồi? Hỏi riêng cước vận chuyển','Gửi điểm lấy hàng, điểm nhận, số kiện, kg, m³ và ngày hàng sẵn sàng. Heaven Born kiểm tra tuyến hàng theo loại hàng và phạm vi bàn giao.'],
   ],links:[route.products,route.sourcing,route.country,route.insights],
 },
 [route.about]: {
   title:'DDNZ Global tại Quảng Châu',
   description:'DDNZ phối hợp sản xuất, mua hàng và chuẩn bị xuất khẩu tại Trung Quốc. Heaven Born thực hiện vận chuyển theo phạm vi đã thống nhất.',
   sections:[
     ['Từ mẫu duyệt đến lô sản xuất','Trước khi chạy lô, thống nhất mẫu chuẩn, quy cách và cách đóng gói. Các hạng mục ngoài phạm vi sản xuất được xác nhận riêng.'],
     ['Một hồ sơ cho cả lô hàng','Đối chiếu đơn hàng, kết quả kiểm, nhãn và phiếu đóng gói. Xác nhận người duyệt thay đổi và người nhận bàn giao trước khi xếp hàng.'],
     ['Trách nhiệm vận chuyển','Heaven Born xử lý vận chuyển quốc tế trong phạm vi báo giá. Người nhập khẩu, thuế, thông quan và giao nội địa được xác nhận theo tuyến và chứng từ.'],
   ],links:[route.workflow,route.sourcing,route.country],
 },
 [route.workflow]: {
   title:'Quy trình đặt hàng và xuất khẩu từ Trung Quốc',
   description:'Theo dõi từ yêu cầu mua hàng, mẫu duyệt, sản xuất, kiểm hàng đến gom đơn và bàn giao vận chuyển.',
   sections:[
     ['01 · Chốt yêu cầu và mẫu','Xác nhận mẫu, mã hàng, số lượng tối thiểu theo mã, tem nhãn, bao bì và thời điểm cần nhận.'],
     ['02 · Theo dõi sản xuất và kiểm hàng','Dùng mẫu đã duyệt làm căn cứ. Ghi lỗi, số lượng cần sửa và người có quyền quyết định cho xuất hàng.'],
     ['03 · Gom đơn và đối chiếu chứng từ','Chốt số kiện, kích thước, trọng lượng, nhãn và phiếu đóng gói. Bàn giao cho đơn vị vận chuyển sau khi xác nhận điểm nhận và phạm vi dịch vụ.'],
   ],links:[route.supplier,route.inspection,route.consolidation],
 },
 [route.products]: {
   title:'Danh mục hàng sỉ và sản xuất theo yêu cầu từ Trung Quốc',
   description:'Xem nhóm hàng DDNZ hỗ trợ. Gửi mã hàng, quy cách, số lượng theo mã và thị trường để kiểm tra mẫu, bao bì và báo giá.',
   sections:[
     ['Phụ kiện điện thoại','Tách ốp, kính bảo vệ màn hình và dây đeo theo máy, màu và quy cách đóng gói. Chọn mẫu theo nhóm máy đang bán trước khi đặt lô.'],
     ['Thiết bị bếp và thiết bị lạnh thương mại','Gửi nhu cầu sử dụng, kích thước lắp, nguồn điện và công suất. Xác nhận linh kiện, đóng kiện và đường đưa thiết bị vào mặt bằng.'],
     ['Loa, thiết bị ngoài trời và nguồn điện di động','Kiểm tra công suất định mức, dung lượng, đầu nối, trọng lượng đóng gói và yêu cầu vận chuyển theo cấu hình thực tế.'],
   ],links:[route.supplier,route.inspection,route.workflow],
 },
 [route.sourcing]: {
   title:'Dịch vụ tìm nguồn hàng, kiểm hàng và gom hàng tại Trung Quốc',
   description:'So sánh nhà cung cấp, xác nhận mẫu, kiểm hàng và gom đơn tại Trung Quốc trước khi bàn giao xuất khẩu.',
   sections:[
     ['Tìm xưởng và đối chiếu báo giá','Gửi mẫu, thông số, số lượng và yêu cầu đóng gói để báo giá trên cùng một cơ sở.'],
     ['Kiểm hàng trước khi xuất','Chốt danh sách kiểm và cách xử lý sai lệch. Khi cần tái kiểm, xác nhận lỗi phải khắc phục và hạn bàn giao mới.'],
     ['Gom đơn và đóng gói lại','Đối chiếu kiện từ từng nhà cung cấp. Phạm vi mở kiện, gia cố, thay nhãn hoặc đóng lại được thống nhất trước khi làm.'],
   ],links:[route.supplier,route.inspection,route.consolidation],
 },
 [route.supplier]: {
   title:'Tìm và so sánh nhà cung cấp tại Trung Quốc',
   description:'Kiểm tra khả năng sản xuất, báo giá, mẫu, số lượng tối thiểu và điều kiện giao hàng trước khi chọn nhà cung cấp.',
   sections:[
     ['Định nghĩa cùng một yêu cầu','Dùng cùng quy cách, vật liệu, số lượng theo mã, điều kiện bao bì và thời hạn để yêu cầu các nhà cung cấp báo giá.'],
     ['Kiểm tra mẫu và năng lực làm lô','Hỏi công đoạn tự thực hiện, công đoạn thuê ngoài, thời gian chuẩn bị mẫu và điều kiện duyệt mẫu trước khi đặt hàng.'],
     ['Chốt hạng mục cần xác minh','Đối chiếu số lượng tối thiểu, phí mẫu, phí khuôn hoặc in, điều kiện thanh toán và phạm vi chịu trách nhiệm nếu có sai lệch.'],
   ],links:[route.sourcing,route.inspection,route.workflow],
 },
 [route.inspection]: {
   title:'Kiểm hàng tại Trung Quốc trước khi xuất',
   description:'Lập danh sách kiểm theo mẫu đã duyệt. Đối chiếu kích thước, chức năng, số lượng, bao bì và nhãn trước khi bàn giao lô.',
   sections:[
     ['Xác nhận cách kiểm trước khi tới xưởng','Gửi mẫu chuẩn, thông số, ảnh lỗi không chấp nhận và số lượng theo từng mã. Thống nhất lấy mẫu hay kiểm toàn bộ theo nhu cầu.'],
     ['Ghi nhận lỗi để có căn cứ xử lý','Đối chiếu mẫu, chức năng, hình thức và nhãn. Ghi bằng ảnh, mã hàng, số kiện và số lượng phát hiện.'],
     ['Quyết định sau khi có kết quả','Người mua xác nhận xuất, giữ, sửa hoặc tái kiểm. Khi giữ hàng, thống nhất nơi lưu và ngày bàn giao mới.'],
   ],links:[route.supplier,route.consolidation,route.workflow],
 },
 [route.consolidation]: {
   title:'Gom hàng từ nhiều nhà cung cấp tại Trung Quốc',
   description:'Phối hợp nhận hàng, đối chiếu mã kiện và chuẩn bị đóng gói, nhãn và chứng từ trước khi xuất.',
   sections:[
     ['Nhận hàng theo danh sách nhà cung cấp','Gửi địa chỉ và người liên hệ của từng xưởng, mã hàng, số kiện dự kiến và ngày giao kho.'],
     ['Kiểm và đóng gói lại theo thỏa thuận','Nếu cần mở kiện, gia cố hoặc thay nhãn, chốt việc nào được phép làm và mẫu nhãn trước khi thao tác.'],
     ['Cân đo sau khi gom','Chốt số kiện, trọng lượng cả bì, kích thước và tổng m³ sau khi gom. Dùng số liệu này để so sánh LCL hoặc lô hàng không bổ sung gấp.'],
   ],links:[route.inspection,route.lcl,route.air,route.country],
 },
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
 [route.insights]: {
   title:'Kiến thức nhập hàng, kiểm hàng và vận chuyển',
   description:'Tìm bài hướng dẫn hiện có về đặt hàng, kiểm hàng, gom đơn và vận chuyển quốc tế. Mỗi bài giữ ngôn ngữ gốc.',
   sections:[],links:[route.workflow,route.sourcing,route.country],
 },
};
export const vietnameseLabels: Record<string,string> = {
 [route.home]:'Trang chủ',[route.about]:'Về DDNZ',[route.workflow]:'Quy trình',[route.products]:'Danh mục hàng',
 [route.sourcing]:'Dịch vụ tại Trung Quốc',[route.supplier]:'Tìm nhà cung cấp',[route.inspection]:'Kiểm hàng',
 [route.consolidation]:'Gom hàng',[route.sea]:'Vận tải biển',[route.lcl]:'Hàng lẻ LCL',[route.air]:'Vận tải hàng không',
 [route.ddp]:'Giao tận nơi DDP',[route.insights]:'Kiến thức',[route.country]:'Tuyến Việt Nam',[route.quote]:'Yêu cầu báo giá',
};
const languageNames: Record<string,string> = {
 en:'tiếng Anh',zh:'tiếng Trung','zh-cn':'tiếng Trung',es:'tiếng Tây Ban Nha',pt:'tiếng Bồ Đào Nha',
 ar:'tiếng Ả Rập',fr:'tiếng Pháp',tr:'tiếng Thổ Nhĩ Kỳ',ru:'tiếng Nga',pl:'tiếng Ba Lan',id:'tiếng Indonesia',
};
const freightServices = new Set<string>([route.sea, route.lcl, route.air, route.ddp]);
export default function VietnameseCorePages({path}:{path:string}) {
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
   {path===route.insights&&<section className="gulf-section"><h2>Bài viết gốc</h2><ul className="vi-article-list">
    {posts.filter(post=>post.slug).map(post=>{const lang=post.language.toLowerCase();return <li key={post.id}><small>Bản gốc · {languageNames[lang]??lang}</small>
     <a href={articleRoutePath(post)} lang={lang}>{post.title}</a></li>;})}</ul></section>}
   <nav className="gulf-section vi-core-links" aria-label="Nội dung liên quan">{links.map(link=><a key={link} href={link}>{vietnameseLabels[link]} <ArrowRight size={15} aria-hidden="true"/></a>)}</nav>
 </div></main>;
}
