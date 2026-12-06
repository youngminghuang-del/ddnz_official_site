import type { CoastalMarket, MarketCopy } from '../freight/candidate-markets/coastalMarketCopy';

type CoastalCopy = Omit<MarketCopy, 'options' | 'photos' | 'sources'> & {
  options: readonly (readonly [title: string, detail: string, destination: string, action: string])[];
  photos: readonly (readonly [alt: string, caption: string])[];
};

export const vietnameseCoastalCopy: Record<CoastalMarket, CoastalCopy> = {
 'sri-lanka': {
  name: 'Sri Lanka', title: 'Vận chuyển đường biển từ Trung Quốc đến Sri Lanka',
  searchTitle: 'Vận chuyển từ Trung Quốc đến Sri Lanka qua Colombo',
  description: 'So sánh cước nguyên container, hàng lẻ qua kho gom và giao đến Kandy. Xác nhận điểm nhận tại Colombo và chặng xe sau khi thông quan.',
  serviceType: 'Báo giá vận chuyển đường biển đến Sri Lanka',
  intro: 'So sánh nhận nguyên container ở Colombo, lấy kiện lẻ tại kho CFS hoặc giao tiếp đến Kandy. Gửi số kiện, kích thước và trọng lượng đóng gói để đối chiếu cước.',
  ask: 'Chọn cách nhận hàng', quoteHeading: 'Bạn muốn nhận hàng ở đâu?',
  options: [
   ['Nhận nguyên container tại Colombo','So cùng loại container và ngày sẵn hàng. Chốt bến dỡ, điểm giao cho xe và nơi trả vỏ.','Sri Lanka · Colombo (FCL)','Hỏi cước FCL'],
   ['Lấy kiện lẻ tại kho CFS ở Colombo','Liệt kê từng kiện, kiểm địa chỉ kho rút hàng, lúc có thể nhận và phí giao kiện.','Sri Lanka · kho CFS Colombo (LCL)','Hỏi cước LCL'],
   ['Giao đến Kandy sau thông quan','Gửi địa chỉ và khu vực dỡ. Chốt bên lo xe, nơi giao và phí giao nội vùng.','Sri Lanka · địa chỉ nhận ở Kandy','Hỏi cước giao Kandy'],
  ],
  quoteNote: 'Heaven Born kiểm lịch, điều kiện nhận hàng và phạm vi bàn giao theo từng yêu cầu.',
  planningHeading: 'Đối chiếu phí đến cùng một điểm nhận',
  planning: [
   ['Cơ sở tính của FCL và LCL','Hỏi giá theo container đối với FCL. Với LCL, gửi kích thước và trọng lượng cả bì mỗi kiện để xác nhận đơn vị và mức tối thiểu.'],
   ['Ngày tàu đến và ngày nhận kiện','Hỏi ngày giải phóng dự kiến và khi nào kho CFS tách lô để bàn giao từng kiện.'],
   ['Cảng Colombo và bến dỡ thực tế','Tham khảo tuyến CIX của CMA CGM, sau đó xác nhận bến dỡ theo chuyến đã chọn. Ghi riêng nơi nhận hàng.'],
  ],
  checksHeading: 'Chuẩn bị với đại lý trước khi tàu đến',
  checks: [
   ['Bên nhập khẩu và hồ sơ giải phóng','Gửi thông tin người nhận, hóa đơn, packing list và vận đơn nháp. Đại lý xác nhận khai CusDec và hồ sơ theo mặt hàng.'],
   ['Đối chiếu kiện trước khi gom','Dán mã xưởng và mã kiện. Giữ số lượng, kích thước và trọng lượng cả bì để kho CFS đối chiếu.'],
   ['Chặng giao nội địa','Hỏi ai đặt xe, kho có xe nâng không và phí phát sinh nếu phải chờ hoặc hẹn giao lại.'],
  ],
  photosHeading: 'Cảng Colombo và công đoạn đầu Trung Quốc',
  photos: [
   ['Tàu và cẩu container tại Colombo','Cảng Colombo năm 2015. Ảnh của Rehman Abubakr, đã thu nhỏ và chuyển định dạng.'],
   ['Kiểm đếm thùng khi nhận kho','Ảnh tham chiếu đầu đi. Ghi số kiện theo từng xưởng trước khi gom.'],
   ['Lưới giữ hàng đã đóng gói','Ảnh tham chiếu chằng hàng. Tính chỗ cho vật liệu giữ hàng khi báo kích thước.'],
  ],
  faq: [
   ['Các xưởng có thể giao riêng tới kho ở Trung Quốc không?','Thống nhất mã kiện, lịch giao và packing list của từng xưởng để kho đối chiếu trước khi gom.'],
   ['Có thể lấy hàng lẻ ngay khi tàu đến không?','Hỏi lịch rút hàng và giải phóng theo kho CFS. So với lịch tàu để dự kiến ngày nhận.'],
   ['Có thể đối chiếu phí tự lấy ở Colombo và giao Kandy không?','Dùng cùng số kiện, kích thước, trọng lượng và ngày sẵn hàng. Xin báo riêng phần xe giao và dỡ ở Kandy.'],
  ],
  final:'Gửi thành phố lấy hàng ở Trung Quốc, số xưởng, ngày sẵn hàng, kích thước và trọng lượng cả bì mỗi kiện. Ghi kho CFS hoặc địa chỉ Kandy nếu cần.',
 },
 greece: {
  name:'Hy Lạp', title:'Vận chuyển đường biển từ Trung Quốc đến Hy Lạp',
  searchTitle:'Vận chuyển Trung Quốc – Hy Lạp qua Piraeus hoặc Thessaloniki',
  description:'So sánh nhận tại Piraeus hoặc Thessaloniki với giao tới kho Attica. Kiểm bến và lộ trình, vai trò khai ICS2 và chi phí sau khi dỡ.',
  serviceType:'Báo giá đường biển đến Hy Lạp',
  intro:'Chọn Piraeus cho khu vực Athens hoặc hỏi Thessaloniki nếu nhận ở miền bắc Hy Lạp. Tách cước biển, phí địa phương và giao kho khi so báo giá.',
  ask:'Chọn cảng hoặc địa chỉ nhận', quoteHeading:'Người nhận sẽ tiếp quản hàng ở đâu?',
  options:[
   ['Nhận tại Piraeus cho khu vực Athens','Chốt cảng và bến dỡ, thời gian miễn phí và điểm lấy container hoặc lấy hàng lẻ.','Hy Lạp · cảng Piraeus','Hỏi cước Piraeus'],
   ['Thessaloniki cho miền bắc Hy Lạp','Yêu cầu xác nhận chuyến đến Thessaloniki và điểm nối nếu có. Báo riêng cước xe tới địa chỉ nhận.','Hy Lạp · cảng Thessaloniki','Hỏi cước Thessaloniki'],
   ['Giao kho ở Attica','Gửi mã bưu chính, giờ nhận và điều kiện xe vào. Chốt phí xe, chờ, dỡ và trả vỏ nếu áp dụng.','Hy Lạp · kho ở Attica','Hỏi cước giao kho'],
  ],
  quoteNote:'Xác nhận hãng, bến và khả năng nhận hàng theo ngày sẵn hàng và thông tin lô.',
  planningHeading:'So sánh lộ trình đến cùng một điểm bàn giao',
  planning:[
   ['Piraeus: lịch và bến dỡ','Dùng lịch theo chuyến. Xác nhận tên bến, điểm giao container hoặc kho rút hàng và thời gian miễn phí.'],
   ['Thessaloniki: chặng giao miền bắc','So với phương án đi qua Piraeus bằng chi phí và thời điểm đến cùng địa chỉ nhận hàng.'],
   ['Nguyên container và hàng lẻ','Với nguyên container, hỏi bến và nơi trả vỏ. Với hàng lẻ, hỏi kho rút, phí xử lý và điều kiện giao kiện.'],
  ],
  checksHeading:'Xác nhận chứng từ và công việc đầu đến',
  checks:[
   ['Bên gửi dữ liệu ICS2','Xác nhận người phụ trách và thời hạn gửi dữ liệu an ninh, cùng số tham chiếu với hãng hoặc bên khai.'],
   ['Nhà nhập khẩu và giải phóng','Chốt người nhận, bên khai, hóa đơn, packing list và vận đơn. Thuế và thủ tục xác nhận theo lô.'],
   ['Tách phí lưu và phí sử dụng thiết bị','Hỏi thời gian miễn phí, thời điểm bắt đầu tính và nơi trả vỏ. Xác nhận phí xe chờ và giới hạn nhận hàng.'],
  ],
  photosHeading:'Cảng Piraeus và kiểm hàng tại đầu đi',
  photos:[
   ['Cẩu container và bãi tại Piraeus','Cảng container Piraeus. Ảnh Aaaatu tháng 5/2026, đã thu nhỏ và chuyển định dạng.'],
   ['Kiểm linh kiện trên pallet ở kho','Ảnh tham chiếu đầu đi. Xác nhận loại pallet và trọng lượng cả bì trước khi chọn thiết bị.'],
   ['Xe nâng ở cửa container có kiện hàng','Ảnh tham chiếu xếp hàng tại đầu đi. Kiểm khoảng trống khi xếp và dỡ.'],
  ],
  faq:[
   ['Nhận ở miền bắc nên hỏi Piraeus hay Thessaloniki?','Xin lịch tới mỗi cảng và chi phí xe tới cùng địa chỉ, kèm ngày có thể lấy hàng.'],
   ['Cước biển có gồm xe tới kho Athens không?','Yêu cầu nêu điểm kết thúc. Phí xe, dỡ hàng và trả rỗng ghi riêng khi áp dụng.'],
   ['Dùng cước cảng–cảng cho địa chỉ trên đảo được không?','Gửi mã bưu chính và yêu cầu kiểm chặng phà, lịch giao và phạm vi tại đảo riêng.'],
  ],
  final:'Gửi nơi lấy hàng tại Trung Quốc, ngày sẵn hàng, tên hàng, kích thước, trọng lượng cả bì, cảng hoặc mã bưu chính và ngày kho muộn nhất có thể nhận.',
 },
 portugal: {
  name:'Bồ Đào Nha', title:'Vận chuyển đường biển từ Trung Quốc đến Bồ Đào Nha',
  searchTitle:'Vận chuyển Trung Quốc – Bồ Đào Nha qua Sines và Leixões',
  description:'So sánh nhận nguyên container ở Sines, hàng lẻ ở Leixões và giao tới kho quanh Lisbon hoặc Porto.',
  serviceType:'Báo giá đường biển đến Bồ Đào Nha',
  intro:'So sánh nhận container ở Sines, lấy hàng lẻ qua Leixões hoặc giao đến kho ở vùng Lisbon và Porto. Đối chiếu cảng, phí nhận và mã bưu chính giao cuối.',
  ask:'Chọn điểm bàn giao', quoteHeading:'Bạn cần nhận tại cảng, kho rút hay kho người mua?',
  options:[
   ['Nhận nguyên container tại Sines','Ghi cảng đi, ngày sẵn hàng và loại container. Hỏi bến dỡ, phí giao và nơi trả rỗng.','Bồ Đào Nha · Sines (FCL)','Hỏi cước đi Sines'],
   ['Lấy hàng lẻ cho khu vực Porto','Xác nhận Leixões và kho rút hàng, phí giao kiện và ngày có thể lấy.','Bồ Đào Nha · Leixões (LCL)','Hỏi cước LCL đến Porto'],
   ['Giao đến kho quanh Lisbon hoặc Porto','Gửi mã bưu chính, địa chỉ, giờ nhận và điều kiện dỡ. Xin báo riêng cước xe và phí điểm đến.','Bồ Đào Nha · kho Lisbon hoặc Porto','Hỏi cước giao kho'],
  ],
  quoteNote:'Mỗi phương án được xác nhận theo mặt hàng, chỗ trên chuyến và điểm nhận thực tế.',
  planningHeading:'Đối chiếu các khoản đến điểm nhận',
  planning:[
   ['Phạm vi tính phí','Hỏi cước biển, phí cảng, kho rút hàng nếu là LCL và chặng xe nếu cần.'],
   ['Tên cảng trong xác nhận đặt chỗ','Kiểm cảng dỡ và nơi nhận trong hồ sơ. Xác nhận điểm nối và nơi trả rỗng.'],
   ['Tàu đến và ngày nhận là hai mốc','Chốt thời điểm dự kiến giải phóng, thông báo có hàng và lịch xe cuối.'],
  ],
  checksHeading:'Hồ sơ và điều kiện trước khi bàn giao',
  checks:[
   ['Bên nhập khẩu và người khai','Đối chiếu người nhận, hóa đơn, packing list và vận đơn. Đại lý xác nhận thủ tục, dữ liệu an ninh và thuế theo lô.'],
   ['Thông số kiện và nhãn','Ghi số kiện, kích thước ngoài, trọng lượng cả bì và mã kiện sau khi đóng gói.'],
   ['Kế hoạch tiếp nhận','Chốt thông báo lấy hàng, giờ kho nhận, chiều cao xe và người phụ trách dỡ hoặc trả container.'],
  ],
  photosHeading:'Kiểm đếm và bảo vệ kiện tại Trung Quốc',
  photos:[
   ['Đội kho kiểm đếm thùng','Ảnh tham chiếu kho đầu đi. Kiểm số lượng khi nhận từ từng xưởng.'],
   ['Xe nâng tại cửa container','Ảnh tham chiếu xếp hàng. Xác nhận kích thước kiện trước khi lập phương án xếp.'],
   ['Dùng lưới để chằng giữ hàng','Ảnh tham chiếu đầu đi. Chốt vật liệu chằng và khoảng hở trước khi đóng cửa container.'],
  ],
  faq:[
   ['Nên hỏi cảng nào ở Bồ Đào Nha?','Gửi địa chỉ nhận và ngày cần hàng. Đối chiếu lựa chọn Sines hoặc Leixões theo chuyến và cước tiếp theo.'],
   ['Các xưởng có thể cùng giao tới một kho Trung Quốc không?','Gửi mã kiện và ngày giao của mỗi xưởng để kiểm điều kiện nhận, gom và đóng kiện.'],
   ['Khi nào có thể hẹn xe sau khi tàu đến?','Chốt lịch với đại lý qua thông báo giải phóng, địa điểm lấy và giờ kho nhận.'],
  ],
  final:'Gửi thành phố lấy hàng tại Trung Quốc, ngày sẵn hàng, kích thước kiện và trọng lượng cả bì. Nếu giao kho, cung cấp mã bưu chính cuối.',
 },
};

const sourceLabels = {
 'sri-lanka': ['CMA CGM · Tuyến Trung Quốc – Colombo','Cơ quan cảng Sri Lanka · Các bến tại Colombo','Hải quan Sri Lanka · Khai nhập và giải phóng hàng','Maersk · Vận tải nội địa Sri Lanka'],
 greece: ['CMA CGM · Tuyến BEX từ Trung Quốc đến Piraeus','Cảng Thessaloniki · Bến container','Maersk · Nhập khẩu và giải phóng hàng tại Hy Lạp','Ủy ban châu Âu · Khai báo ICS2'],
 portugal: ['Cảng Sines · Bến container','Cảng Leixões · Thông tin bến','Ủy ban châu Âu · ICS2','Ủy ban châu Âu · EORI'],
} as const;

export function vietnameseCoastalMarket(country: CoastalMarket, source: MarketCopy): MarketCopy {
 const copy = vietnameseCoastalCopy[country];
 return {
  ...copy,
  options: source.options.map((option, index) => {
   const [title, detail, destination, action] = copy.options[index];
   return {...option,title,detail,destination,action,notes:detail};
  }),
  sources: source.sources.map(([,href],index) => [sourceLabels[country][index],href]),
  photos: source.photos.map((photo,index) => ({...photo,alt:copy.photos[index][0],caption:copy.photos[index][1]})),
 };
}
