import { SydneyRateOverview } from '../freight/candidate-markets/SydneyRateOverview';
import FreightRatePreview, { type FreightRatePresentation } from '../freight/rates/FreightRatePreview';
import { MarketRateOverview } from '../freight/candidate-markets/MarketGuides';
import type { StandardCandidateCountry } from '../freight/candidate-markets/model';
import { vietnamDestination, vietnameseQuoteHref } from './quoteContext';

const origins: Record<string, string> = {
  NANSHA: 'Nam Sa (Quảng Châu)', SHEKOU: 'Xà Khẩu (Thâm Quyến)', YANTIAN: 'Diêm Điền (Thâm Quyến)',
  HUANGPU: 'Hoàng Phố (Quảng Châu)', NINGBO: 'Ninh Ba', SHANGHAI: 'Thượng Hải',
};
const fees: Record<string,string> = {
  THC: 'Phí xếp dỡ tại cảng (THC)', 'SEAL CHARGE': 'Phí niêm phong container',
  'EQUIPMENT INTERCHANGE RECEIPT': 'Phí phiếu giao nhận container (EIR)', 'DOC FEE': 'Phí chứng từ',
  'TELEX RELEASE FEE': 'Phí điện giao hàng (Telex Release)', 'VGM FEE': 'Phí xác nhận khối lượng toàn bộ container (VGM)',
};
const days: Record<string,string> = {
  Mon: 'Thứ hai', Tue: 'Thứ ba', Wed: 'Thứ tư', Thu: 'Thứ năm', Fri: 'Thứ sáu', Sat: 'Thứ bảy', Sun: 'Chủ nhật',
};
const originName = (name: string) => origins[name] ?? name;
const period = 'Quý 4/2026';
const scope = 'Cước tham khảo chỉ tính chặng cảng đi – cảng đến. Xác nhận riêng phí cảng, thông quan, thuế và giao nội địa.';
const presentation: FreightRatePresentation = {
  copy: {
    fcl: 'Hàng nguyên container (FCL)', heading: 'Cước biển tham khảo tới Cát Lái',
    regionHeading: 'Đối chiếu tuyến theo cảng đích',
    intro: 'Chọn cảng đi, cảng đến và loại container để so sánh cước biển và thời gian tàu chạy.',
    regionIntro: 'Đối chiếu cước tham khảo theo tuyến và loại container.',
    quarter: 'Dữ liệu cước tham khảo · ' + period, period,
    notice: 'Xác nhận lại cước, phụ phí và lịch tàu cho lô hàng trước khi đặt chỗ.',
    country: 'Nước đến', allCountries: 'Tất cả quốc gia', port: 'Cảng đến', allPorts: 'Tất cả cảng đến',
    origin: 'Cảng đi', allOrigins: 'Tất cả cảng đi', container: 'Loại container', ask: 'Yêu cầu báo giá',
    unit: 'Đơn vị', example: 'Số tuyến tham khảo', option: 'Số phương án',
    tableNote: 'Cước biển tham khảo theo loại container đã chọn.', regionNote: 'Các tuyến dùng để đối chiếu.',
    route: 'Tuyến vận chuyển', journey: 'Thời gian tàu chạy', freight: 'Cước biển', periodLabel: 'Kỳ dữ liệu', actions: 'Báo giá',
    days: 'ngày', feesBelow: 'Xem phụ phí bên dưới', actual: 'Xác nhận theo chuyến tàu', quote: 'Hỏi cước tuyến này',
    details: 'Xem phụ phí và điều kiện', detailHint: 'Phí chứng từ và chi phí khác',
    feeHeading: 'Phụ phí có trong dữ liệu', feeIntro: 'Mức tham khảo theo loại container hoặc bộ chứng từ.',
    ticket: 'bộ chứng từ', missingFee: 'Tuyến này chưa có phụ phí tách riêng. Vui lòng hỏi khi lấy báo giá.',
    feeNote: 'Kiểm tra mục đã gồm và mục tính riêng trên báo giá chính thức.',
    scope: 'Phạm vi tính cước', scopeNote: scope,
    scopeBrief: 'Nếu nhận tại kho, gửi địa chỉ, giờ nhận và điều kiện dỡ để kiểm tra cước xe.',
    conditions: 'Điều kiện chuyến tàu', conditionNote: 'Kiểm tra hạn hạ container và ngày tàu chạy trước khi đưa hàng vào cảng.',
    sailing: 'Hạn hạ container và ngày tàu chạy',
    conditional: 'Thời gian miễn lưu container và lưu bãi theo điều kiện đặt chỗ được xác nhận.',
    portPending: 'Chờ xác nhận bến', emptyHeading: 'Chưa có tuyến khớp bộ lọc này',
    portNote: 'Gửi tên bến hoặc điểm nhận để đội vận hành kiểm tra.', emptyNote: 'Đổi bộ lọc hoặc gửi yêu cầu riêng.',
    collapse: 'Thu gọn', more: 'Xem thêm', bottom: 'Hỏi cước theo phương án đã chọn',
    bottomNote: 'Gửi ngày hàng sẵn sàng để xác nhận cước, phụ phí và lịch tàu.', send: 'Chuẩn bị yêu cầu báo giá',
    original: 'Xem thông tin tuyến',
  },
  countryName: () => 'Việt Nam',
  originName,
  portName: port => port === 'HOCHIMINH CAT LAI' ? 'Cát Lái' : port,
  routeName: route => /^direct/i.test(route) ? 'Tàu đi thẳng' : /VUNG TAU/i.test(route) ? 'Nối chuyến qua Vũng Tàu' : 'Xác nhận cảng nối chuyến',
  feeName: fee => fees[fee] ?? fee,
  cutoff: value => value.replace(/^cutting\/ETD\s*[：:]\s*/i, 'Hạn hạ container / tàu chạy: ')
    .replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b/g, day => days[day]),
  otherContainer: 'Hỏi phụ phí cho loại container này',
  sourceConditions: 'Xác nhận thời gian miễn lưu bãi, giới hạn trọng lượng và phụ phí khi đặt chỗ.',
  quoteHref: ({ origin, container, reference }) => vietnameseQuoteHref({
    mode: 'fcl', scope: 'port', origin: originName(origin), destination: vietnamDestination, container,
    notes: reference ? `${reference} · Cước tham khảo ${period}. Xác nhận lại lịch và cước trước khi đặt chỗ.` : undefined,
  }),
};
const overview = {
  costTitle: 'Cước biển và thời gian tới {port}', sailing: 'Thời gian tàu chạy', days: 'ngày', routes: 'Tuyến tham khảo',
  main: 'Cước biển (USD/container)', reference: period, origins: 'Cảng xếp hàng tham khảo', scope,
  other: 'Hàng lẻ cần số kiện, kg và m³ để báo giá riêng. Hàng không cần kích thước từng kiện và trọng lượng thực.',
};
type Market = { country: string; name: string; port: string };
function marketPresentation(market:Market):FreightRatePresentation {
  return {
    ...presentation,
    copy: {...presentation.copy,heading:'Cước biển tham khảo tới '+market.port},
    countryName: () => market.name,
    portName: port => port,
    routeName: (route, port) => {
      if (/^direct/i.test(route)) return 'Tàu đi thẳng';
      const via=route.replace(/^Transfer\s*/i,'').trim();
      return via && via.toUpperCase()!==port.toUpperCase() ? 'Nối chuyến qua '+via : 'Xác nhận cảng nối chuyến';
    },
    quoteHref: ({origin,port,container,reference}) => vietnameseQuoteHref({
      mode:'fcl', scope:'port', origin:originName(origin), destination:port ? market.name+' · '+port : market.name, container,
      notes:reference ? reference+' · Cước tham khảo '+period : undefined,
    }),
  };
}
export function VietnamesePublishedRateTable({market}:{market:Market}) {
  return <FreightRatePreview context={market.country} locale="vi" presentation={marketPresentation(market)} />;
}
export default function VietnameseFreightRates({market}: {market?:(Market & {country:StandardCandidateCountry})} = {}) {
  if (market?.country === 'australia') return <SydneyRateOverview locale="vi" presentation={{
    port:market.port, originLabel:'Cảng đi', originName, copy:overview,
  }}/>;
  const country=market?.country ?? 'vietnam';
  const copy=market ? marketPresentation(market) : presentation;
  return <FreightRatePreview context={country} locale="vi" presentation={copy} renderOverview={payload =>
    <MarketRateOverview country={country} locale="vi" rows={payload?.rows ?? []}
      presentation={{ port: market?.port ?? 'Cát Lái', originLabel: 'Cảng đi', originName, copy: overview }} />
  } />;
}
