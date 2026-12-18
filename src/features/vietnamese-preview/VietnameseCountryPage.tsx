import MarketCalculatorLinks from '../landed-cost/MarketCalculatorLinks';
import { useEffect, useState } from 'react';
import { ArrowRight, ClipboardList, FileText, PackageCheck, Plane, Ship, Truck } from 'lucide-react';
import { CountryGatewayMap } from '../../components/FreightRouteMap';
import CountryFreightFrame from '../freight/candidate-markets/CountryFreightFrame';
import CountryFreightHero from '../freight/candidate-markets/CountryFreightHero';
import { FreightPhotoStory, type FreightPhoto } from '../freight/FreightPhotoStory';
import { documents, freightTitle, modes } from './copy';
import { vietnamDestination, vietnameseQuoteProps } from './quoteContext';
import { vietnameseRoutes as route } from './routes.mjs';
import VietnameseFreightRates from './VietnameseFreightRates';

const chapters = [
  ['quotation', 'Chọn phạm vi báo giá'], ['cost-transit', 'Cước, thời gian và tuyến'],
  ['preparation', 'Chuẩn bị hàng và chứng từ'], ['arrival', 'Nhận hàng tại Việt Nam'],
] as const;
const scenarios = [
  ['port', 'Nhận tại cảng hoặc sân bay', 'Chốt điểm nhận, người nhận và phạm vi phụ phí trước khi đặt chỗ.', 'Hỏi giá đến cảng'],
  ['door', 'Giao tới kho hoặc nhà máy', 'Cho biết địa chỉ, giờ nhận, điều kiện xe vào và cách dỡ hàng. Yêu cầu tách cước xe và chi phí tại cảng.', 'Hỏi giá giao tới kho'],
  ['clearance', 'Kiểm tra hồ sơ trước khi gửi', 'Xác nhận doanh nghiệp nhập khẩu hoặc đại lý khai báo, bộ chứng từ và khoản thuế, phí cần dự trù.', 'Gửi thông tin cần kiểm tra'],
] as const;
const images: readonly FreightPhoto[] = [
  { file:'vi-origin-loading', width:960, height:1092 },
  { file:'vi-cat-lai', width:960, height:638, credit:{name:'Bem photography',source:'https://commons.wikimedia.org/wiki/File:Cảng_Cát_Lái.jpg',license:'CC BY 2.0',licensePath:'by/2.0'} },
  { file:'vi-tan-son-nhat', width:960, height:663, credit:{name:'Biodin',source:'https://commons.wikimedia.org/wiki/File:Tan_Son_Nhat_Terminal_3_Jan_25,_2025.jpg',license:'CC BY 4.0',licensePath:'by/4.0'} },
  { file:'vi-binh-tay', width:960, height:723, credit:{name:'Syced',source:'https://commons.wikimedia.org/wiki/File:Binh_Tay_market.jpg',license:'CC0 1.0',licensePath:'zero/1.0'} },
];
const imageCopy = {
  credit: 'Nguồn ảnh và giấy phép',
  adjustment: 'Ảnh được thu nhỏ và chuyển sang WebP.',
  photos: {
    'vi-origin-loading': {alt:'Xếp hàng xuất khẩu vào container tại Trung Quốc',caption:'Trung Quốc · Xếp hàng vào container',detail:'Ảnh công đoạn tại đầu đi. Đối chiếu số kiện, mã kiện và trọng lượng trước khi xếp.'},
    'vi-cat-lai': {alt:'Bến container Cát Lái, Thành phố Hồ Chí Minh',caption:'TP. Hồ Chí Minh · Cảng Cát Lái',detail:'Ảnh tham chiếu địa điểm. Lấy tên bến dỡ và điểm giao container từ xác nhận chuyến thực tế.'},
    'vi-tan-son-nhat': {alt:'Nhà ga T3 tại sân bay Tân Sơn Nhất',caption:'TP. Hồ Chí Minh · Sân bay Tân Sơn Nhất',detail:'Ảnh nhà ga hành khách để nhận diện sân bay. Hàng hóa nhận tại ga hàng hóa theo vận đơn và thông báo của hãng.'},
    'vi-binh-tay': {alt:'Bên trong chợ Bình Tây, khu Chợ Lớn',caption:'Chợ Lớn · Chợ Bình Tây',detail:'Bối cảnh buôn bán tại địa phương. Khi báo giá giao hàng hãy ghi địa chỉ kho thực tế và điều kiện xe vào.'},
  },
};
const faq = [
  ['Đi tàu thẳng hay nối chuyến qua Vũng Tàu?', 'Yêu cầu báo lịch cho cùng cảng xếp, loại container và ngày hàng sẵn sàng. Xác nhận riêng thời gian chờ nối chuyến và thời gian xe nhận tại Cát Lái.'],
  ['Cước biển đã gồm thuế và giao tận kho chưa?', 'Cần xác nhận từng khoản trên báo giá. Cước cảng–cảng, phí đầu đến, thuế nhập khẩu, cước xe và dỡ hàng được xem xét riêng.'],
  ['Đã có nhiều nhà cung cấp thì gửi gì trước?', 'Gửi danh sách nơi lấy hàng, mã kiện của từng nhà cung cấp và ngày hàng sẵn sàng. Cần có số kiện, kg và m³ sau khi gom.'],
] as const;
export { faq as vietnamCountryFaq };
export default function VietnameseCountryPage() {
  const [active, setActive] = useState(() => typeof window === 'undefined' ? 'quotation' : window.location.hash.slice(1) || 'quotation');
  useEffect(() => {
    const syncChapter = () => setActive(location.hash.slice(1) || 'quotation');
    window.addEventListener('hashchange', syncChapter);
    return () => window.removeEventListener('hashchange', syncChapter);
  }, []);
  return <CountryFreightFrame country="vietnam" language="vi">
    <nav className="gulf-breadcrumb" aria-label="Đường dẫn" data-freight-breadcrumb>
      <a href={route.home}>Trang chủ</a><span aria-hidden="true">/</span>
      <a href={route.sea}>Vận tải biển</a><span aria-hidden="true">/</span><span aria-current="page">Việt Nam</span>
    </nav>
    <CountryFreightHero map={<CountryGatewayMap country="vietnam" locale="vi" destination="Việt Nam" focusBounds={[105.45,9.55,107.8,11.6]} />}>
      <p className="gulf-eyebrow">Việt Nam · Cảng Cát Lái</p><h1>{freightTitle}</h1>
      <p className="gulf-lede">Đối chiếu tuyến biển từ Trung Quốc về Cát Lái và phương án hàng không về Tân Sơn Nhất. Gửi cảng đi, loại hàng và địa chỉ giao nếu cần vận chuyển tiếp tới kho.</p>
      <p className="candidate-hero-detail">Có thể phối hợp gom hàng từ nhiều nhà cung cấp tại Trung Quốc. Heaven Born thực hiện vận chuyển quốc tế theo phạm vi được xác nhận trên báo giá.</p>
      <div className="gulf-actions"><a className="gulf-cta" {...vietnameseQuoteProps({destination:vietnamDestination})}>Yêu cầu báo giá <ArrowRight size={18} /></a>
        <a className="gulf-secondary" href="#preparation" onClick={()=>setActive('preparation')}>Xem phần chuẩn bị hàng ↓</a></div>
    </CountryFreightHero>
    <nav aria-label="Nội dung tuyến Việt Nam" className="gulf-chapters vi-numbered-chapters">
      {chapters.map(([id,label],index)=><a key={id} href={`#${id}`} aria-current={active===id ? 'location' : undefined} onClick={()=>setActive(id)}><span aria-hidden="true">0{index+1}</span>{label}</a>)}
    </nav>
    <MarketCalculatorLinks country="vietnam" locale="vi" />
    <section id="quotation" className="gulf-section candidate-scenarios"><h2>Chọn phạm vi vận chuyển cần báo giá</h2>
      <div className="candidate-scenario-grid">{scenarios.map(([id,title,detail,label],i)=>{
        const Icon=[Ship,Truck,ClipboardList][i];
        return <article key={id} data-quote-scenario={id}><Icon size={23} aria-hidden="true" /><h3>{title}</h3><p>{detail}</p>
          <a className="candidate-scenario-cta" {...vietnameseQuoteProps({scope:id,destination:id==='door'?'Việt Nam':vietnamDestination,notes:id==='clearance'?detail:undefined})}>{label}<ArrowRight size={16}/></a>
        </article>;
      })}</div>
    </section>
    <VietnameseFreightRates />
    <section id="routes" className="gulf-section"><h2>Chọn phương thức theo hàng và hạn nhận</h2>
      <div className="candidate-mode-grid">{modes.map((mode,i)=><article key={mode.id}>
        {i===2?<Plane size={24} aria-hidden="true"/>:<Ship size={24} aria-hidden="true"/>}
        <h3>{mode.title}</h3><p>{mode.text}</p>
        <a className="vi-freight-link" {...vietnameseQuoteProps({mode:mode.id,scope:'port',destination:mode.destination})}>Hỏi cước phương án này <ArrowRight size={16}/></a>
      </article>)}</div>
      <div className="candidate-route-note"><Ship size={25} aria-hidden="true"/><div>
        <h3>Tàu thẳng tới Cát Lái hoặc nối chuyến tại Vũng Tàu</h3><p>So sánh với cùng cảng đi, loại container và ngày hàng sẵn sàng. Hỏi riêng thời gian chờ nối chuyến, nơi dỡ hàng và lịch xe sau khi hàng được giải phóng.</p>
      </div></div>
      <div className="vi-route-photo-grid"><FreightPhotoStory entries={images} copy={imageCopy} /></div>
    </section>
    <section id="import-rules" className="gulf-section candidate-market-guide">
      <h2>Khai nhập khẩu và xác nhận thuế, phí</h2>
      <p>Chốt doanh nghiệp đứng tên nhập khẩu và bên khai trên VNACCS. Bên khai kiểm tra mã HS, trị giá, xuất xứ, điều kiện giấy phép và thuế theo hàng thực tế.</p>
      <a className="vi-freight-link" href="https://www.customs.gov.vn/">Cổng thông tin Hải quan Việt Nam ↗</a>
    </section>
    <section id="preparation" className="gulf-section"><h2>Chuẩn bị hàng và chứng từ trước khi đặt chỗ</h2>
      <div className="candidate-document-flow">{documents.map(([name, detail])=><article key={name}><FileText size={23} aria-hidden="true"/><h3>{name}</h3><p>{detail}</p></article>)}</div>
      <p>Với lô gom từ nhiều xưởng, đối chiếu nhãn, số kiện, kích thước và trọng lượng sau khi gom. Nếu chưa đo, ghi rõ số liệu nào chưa có.</p>
      <a className="vi-freight-link" href={route.consolidation}>Xem cách gom hàng tại Trung Quốc <ArrowRight size={16}/></a>
    </section>
    <section id="arrival" className="gulf-section"><h2>Nhận tại Cát Lái hoặc giao tới kho</h2>
      <div className="candidate-handover"><article><PackageCheck size={28} aria-hidden="true"/><h3>Ra hàng tại bến hoặc kho hàng lẻ</h3><p>Kiểm tra người có quyền nhận và lịch nhận, tên bến hoặc kho trên thông báo hàng đến. Với FCL, xác nhận điểm trả container rỗng.</p></article>
      <article><Truck size={28} aria-hidden="true"/><h3>Đi tiếp tới kho hoặc nhà máy</h3><p>Gửi địa chỉ, giờ nhận, giới hạn xe và phương tiện dỡ hàng. Tách phí chờ, dỡ và trả container nếu có.</p></article></div>
    </section>
    <section id="faq" className="gulf-section candidate-market-guide"><h2>Câu hỏi thường gặp</h2>
      {faq.map(([question,answer])=><details className="candidate-scenario-details" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    </section>
    <section className="gulf-section candidate-final"><h2>Gửi thông tin lô hàng để nhận báo giá</h2>
      <p>Nêu nơi lấy hàng, nơi nhận, mô tả hàng, số kiện, kg, m³ và ngày hàng sẵn sàng. Đội vận hành sẽ kiểm tra phương án phù hợp với lô thực tế.</p>
      <a className="gulf-cta" {...vietnameseQuoteProps({destination:vietnamDestination})}>Chuẩn bị yêu cầu báo giá <ArrowRight size={18}/></a>
      <div className="candidate-related"><a href={route.sea}>Vận tải biển ↗</a><a href={route.lcl}>Hàng lẻ LCL ↗</a><a href={route.air}>Vận tải hàng không ↗</a></div>
    </section>
  </CountryFreightFrame>;
}
