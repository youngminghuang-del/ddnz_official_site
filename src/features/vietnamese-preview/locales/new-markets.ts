import type { NewMarket } from '../../freight/new-markets/model';
import type { HandoverCopy } from '../../freight/new-markets/chineseWestAfricaHandover';

export const vietnameseNewMarketUi = {
  home:'Trang chủ',latin:'Mỹ Latinh',west:'Tây Phi',central:'Trung Phi',
  title:'Vận chuyển từ Trung Quốc đến {country}',heading:'Chuẩn bị trước khi đặt vận chuyển',
  description:'Lập phương án vận chuyển từ Trung Quốc đến {country} theo hàng, nơi lấy và nơi giao.',
  quote:'Yêu cầu báo giá',origin:'Nơi lấy tại Trung Quốc',gateway:'Cửa ngõ vận tải',handover:'Điểm bàn giao',diagram:'Bản đồ tuyến tham khảo',
  roles:'DDNZ điều phối mua hàng tại Trung Quốc. Heaven Born vận chuyển theo phạm vi đã thống nhất.',
  arrival:'Chuẩn bị nhận hàng đầu đến',arrivalText:'Gửi điểm bàn giao, người nhận và điều kiện dỡ để tách từng phần trong báo giá.',
  brief:'Danh sách kiểm trước khi đặt',goods:'Tên hàng, mã và bên nhập khẩu',packing:'Số kiện, kích thước, trọng lượng cả bì',
  ready:'Thành phố lấy tại Trung Quốc và ngày sẵn',receiver:'Cảng hoặc địa chỉ, người nhận và điều kiện dỡ',
  boundary:'Xác nhận tuyến, thời gian, phí cảng, thủ tục nhập, thuế và xe đoạn cuối theo lô hàng.',
  sources:'Thông tin từ cảng và hướng dẫn liên quan',exportLink:'Xem quy trình gom hàng và xuất khẩu',
  compare:'So thời gian và phạm vi báo giá',compareText:'Dùng cùng nơi lấy, ngày sẵn và điểm nhận để so giá.',
};

type NewMarketText = {
  name:string;title:string;intro:string;compare:string;preparation:string;checks:readonly string[];arrival:string;
  options:readonly (readonly [string,string])[];
};

export const vietnameseNewMarkets: Record<NewMarket,NewMarketText> = {
  colombia:{
    name:'Colombia',title:'Vận chuyển từ Trung Quốc đến Colombia qua Cartagena và giao Bogotá',
    intro:'So nhận ở Cartagena với giao kho Bogotá. Ghi SPRC hoặc Contecar theo chứng từ và tách phí xe nội địa.',
    compare:'Chọn CARTAGENA, CO khi đặt. Đối chiếu chi phí bến và xe nội địa theo đúng cảng Cartagena ở Colombia.',
    preparation:'Gửi số container, ngày hàng sẵn, số kiện và phần cần bổ sung gấp.',
    checks:['So tên nhà nhập và người nhận với hóa đơn cùng phiếu đóng gói.','Xin tên bến, ngày giải phóng và giờ lấy.','Nếu giao Bogotá, gửi địa chỉ, giờ và hạn chế xe.','Tách lưu container, chờ, dỡ và trả vỏ.'],
    arrival:'Đại lý kiểm bến và giải phóng trước khi gọi xe. Nếu tách kiện đi Bogotá, chốt điểm tách và mã kiện.',
    options:[['Nhận container tại Cartagena','Xin giá theo bến, giờ lấy và bãi trả vỏ.'],['Giao địa chỉ tại Bogotá','Gửi địa chỉ và ngày nhận để tính chặng xe từ cảng.']],
  },
  'ivory-coast':{
    name:'Côte d’Ivoire',title:'Vận chuyển từ Trung Quốc đến Côte d’Ivoire qua Abidjan',
    intro:'So lấy container tại cảng Abidjan với giao kho. Tách phí giải phóng, dỡ và trả vỏ.',
    compare:'So riêng cước biển, phí bến và xe vào kho. Hỏi bao gồm dỡ và trả vỏ hay tính riêng.',
    preparation:'Nhà nhập khẩu kiểm hồ sơ trước khi xếp và chốt bên nhận thông báo tàu đến.',
    checks:['So người nhận, hàng, số kiện và trọng lượng cả bì.','Chốt bến, giờ giải phóng, giờ lấy và thời gian miễn container.','Gửi loại xe kho nhận được và kiện lớn, nặng nhất.','Tách lưu bãi, chờ, dỡ và trả vỏ.'],
    arrival:'Khi tự lấy, kiểm quyền của tài xế và bãi trả vỏ. Khi giao kho, kiểm thiết bị dỡ và phương án sang hàng nếu xe container không vào được.',
    options:[['Tự lấy ở cảng Abidjan','Ghi bến, giờ lấy, phí nhận và bãi trả vỏ.'],['Giao kho tại Abidjan','Gửi địa chỉ, giờ và thiết bị nâng để tách xe và dỡ.']],
  },
  senegal:{
    name:'Senegal',title:'Vận chuyển máy móc từ Trung Quốc đến Senegal qua Dakar',
    intro:'So biển qua Dakar với hàng không qua DSS. Chốt lúc nhận và cách nâng dỡ trước khi đặt.',
    compare:'Dakar là mốc cảng, DSS là mốc sân bay. Xin phạm vi riêng từ điểm đến tới nhà máy.',
    preparation:'Gửi kích thước ngoài, trọng lượng, điểm nâng và ngày công trình có thể nhận.',
    checks:['Ghi trọng lượng từng kiện và kiện nặng nhất.','Nêu trọng tâm, điểm cố định và mặt không được xếp chồng.','Kiểm xe, cẩu và giờ vào.','Chốt bên kiểm, hồ sơ và điểm giải phóng.'],
    arrival:'Hẹn nhận ở cảng hoặc tại điểm dỡ thực tế. Báo nếu cần chỗ tập kết trước khi lắp.',
    options:[['Nhận thiết bị tại cảng Dakar','Kiểm giải phóng, hẹn xe và thiết bị nâng.'],['Giao thiết bị tới công trình Dakar','Gửi đường vào, giờ nhận và phương án nâng tại chỗ.']],
  },
  panama:{
    name:'Panama',title:'Vận chuyển từ Trung Quốc đến Panama qua Balboa hoặc kho Colón',
    intro:'So tuyến vào Balboa phía Thái Bình Dương với kế hoạch tới kho Colón. Tách nhận Panama City và giao kho phân phối tiếp.',
    compare:'Balboa là cảng phía Thái Bình Dương. Colón và Cristóbal ở phía Đại Tây Dương. So phí xe và thời gian theo bến và địa chỉ thực.',
    preparation:'Tách hàng cho thị trường Panama khỏi hàng sẽ phân phối tiếp trước khi đóng. Chốt nhãn với người nhận.',
    checks:['Tách mã kiện theo đích giao.','Gửi địa chỉ và người có quyền nhận từng nhóm.','Kiểm hồ sơ với bên nhập và kho phân phối.','Tách phí sang container, lưu, xe và chờ.'],
    arrival:'Sau khi đến Balboa, chốt nơi giải phóng và bên đặt xe đến Panama City hoặc kho Colón.',
    options:[['Nhận tại Panama City','Gửi địa chỉ và giờ nhận để tính xe.'],['Giao kho phân phối Colón','Gửi nhãn, khu nhận và yêu cầu lưu hoặc tách hàng.']],
  },
  'costa-rica':{
    name:'Costa Rica',title:'Vận chuyển từ Trung Quốc đến Costa Rica qua Caldera hoặc Moín',
    intro:'Chọn Caldera phía Thái Bình Dương hoặc Moín phía Caribe theo địa chỉ kho. Ghi hàng bán và phụ tùng nhận cùng hay khác nơi.',
    compare:'Để hãng vận chuyển tính từ cảng đến kho theo địa chỉ. Dùng dữ liệu của tuyến Costa Rica cho báo giá này.',
    preparation:'Bên bán và bên phụ tùng chốt mã kiện và địa chỉ trước khi xếp.',
    checks:['Tách hàng để bán và phụ tùng.','Ghi người nhận theo từng nhóm trên phiếu đóng gói.','Kiểm loại xe kho có thể nhận và chỗ dỡ.','Xin giá xe riêng khi giao hai nơi.'],
    arrival:'Nhà nhập khẩu kiểm bến và giải phóng rồi hẹn kho theo mã kiện của từng nhóm.',
    options:[['Giao chung hàng bán và phụ tùng','Dùng một địa chỉ và đề nghị tách kiện theo danh sách.'],['Giao riêng kho bán hàng và kho phụ tùng','Gửi hai địa chỉ cùng lịch nhận riêng.']],
  },
  spain:{
    name:'Tây Ban Nha',title:'Vận chuyển từ Trung Quốc đến Tây Ban Nha qua Valencia và giao cửa hàng',
    intro:'Lập phương án nhận ở Valencia rồi tách giao kho hoặc cửa hàng. Xin giá theo mã bưu chính và cách dỡ.',
    compare:'Cước biển tham khảo Valencia. Nếu chọn Barcelona, cảng khác hoặc một đảo, kiểm tuyến và phí riêng.',
    preparation:'Gửi mã bưu chính, hồ sơ nhập và kế hoạch giao từng chi nhánh trước khi đóng.',
    checks:['So bến, chuyến và người nhận trên chứng từ.','Dán nhãn theo từng chi nhánh.','Chốt điểm tách và số chuyến xe.','Kiểm chỗ đỗ, cách dỡ và giờ nhận từng nơi.'],
    arrival:'Bên có quyền lấy chốt trạng thái giải phóng trước khi chia hàng. Nếu không có sàn kho, xin giá xe có bàn nâng hoặc cách dỡ phù hợp.',
    options:[['Giao chung đến kho phân phối','Gửi mã bưu chính và giờ dỡ.'],['Đánh giá giao từng cửa hàng','Gửi địa chỉ, giới hạn xe, giờ nhận và kiện của từng chi nhánh.']],
  },
  germany:{
    name:'Đức',title:'Vận chuyển từ Trung Quốc đến Đức qua Hamburg và giao nhà máy',
    intro:'So tự lấy container Hamburg và giao nhà máy. Gửi mã bưu chính, giờ vào và thông số pallet.',
    compare:'Hamburg là cảng biển tham khảo. Frankfurt và ga đường sắt là những điểm bàn giao khác. So từng tuyến theo nơi nhận thực.',
    preparation:'Chốt mã bưu chính, giờ làm thủ tục vào cổng và cách nâng pallet trước khi đặt.',
    checks:['Ghi mã, kích thước, trọng lượng và giới hạn xếp pallet.','Kiểm bến thực và quyền lấy container.','So hồ sơ sản phẩm với nhà nhập khẩu.','Gửi loại xe vào được, tải nâng và pallet gấp nếu có.'],
    arrival:'Hỏi nhà máy có cần hẹn giờ xuống hàng không, bố trí xe và xe nâng theo pallet nặng nhất.',
    options:[['Tự lấy tại Hamburg','Chốt bến, người nhận hồ sơ, giờ lấy và bãi trả vỏ.'],['Hẹn giao nhà máy theo mã bưu chính','Gửi số cổng, loại xe được nhận và giờ dỡ.']],
  },
  togo:{
    name:'Togo',title:'Vận chuyển từ Trung Quốc đến Togo qua Lomé hoặc chuyển tiếp biên giới',
    intro:'Xác định nhận ở Lomé hay dùng Togo làm điểm quá cảnh. Gửi nước và thành phố cuối trước khi hỏi giá.',
    compare:'Lomé có thể là điểm cuối hoặc điểm quá cảnh. Tách xe và cửa khẩu nếu lô đi tiếp, đồng thời kiểm hồ sơ theo từng phạm vi.',
    preparation:'Chuẩn bị chứng từ và nhãn ở Trung Quốc theo hai nhóm nhận tại Togo và chuyển tiếp.',
    checks:['Xin bến, người nhận và đích thực.','Ghi nước đến và cửa khẩu cần đánh giá.','Kiểm điểm sang xe và cách nhận ở từng chặng.','Tách phí bến, hồ sơ, xe và qua biên giới.'],
    arrival:'Trước khi rời cảng, chốt điểm bàn giao và bên tiếp quản. Với quá cảnh, kiểm hồ sơ cùng nhà nhập khẩu thực tế.',
    options:[['Nhận hàng tại Lomé','Xin phạm vi tự lấy tại cảng hoặc giao địa chỉ ở Togo.'],['Quá cảnh qua Lomé','Gửi nước, thành phố, người nhận và điểm sang hàng.']],
  },
  benin:{
    name:'Benin',title:'Vận chuyển từ Trung Quốc đến Benin qua Cotonou',
    intro:'So lấy ở Cotonou với giao kho Benin. Xác nhận hồ sơ nhập và bên chịu phí cảng trước khi điều xe.',
    compare:'Dùng cảng Cotonou tại Benin. Nếu địa chỉ là Benin City ở Nigeria, xin một phương án riêng.',
    preparation:'Gom hóa đơn và bảng kiện từng xưởng rồi đối chiếu mã kiện với đơn mua.',
    checks:['Xác nhận nhà nhập khẩu và bên có quyền lấy.','Ghi lượng, kích thước, trọng lượng và kiện cần dỡ trước.','Hỏi giờ lấy và điều kiện trả vỏ.','Nếu giao kho, kiểm lối vào, sang xe và bốc xếp lại.'],
    arrival:'Kiểm giải phóng với cảng trước khi hẹn xe. Kho đối chiếu mã kiện theo đơn khi nhận.',
    options:[['Tự lấy tại Cotonou','Gửi bến, bên nhận và giờ để so phí cảng.'],['Giao kho tại Cotonou','Gửi địa chỉ, giờ và cách dỡ để tính riêng phí xe.']],
  },
  cameroon:{
    name:'Cameroon',title:'Vận chuyển từ Trung Quốc đến Cameroon qua Douala và giao dự án',
    intro:'So giao thiết bị qua Douala nguyên lô hay theo từng điểm lắp. Chốt máy nâng cho kiện nặng.',
    compare:'Dùng Douala làm mốc. Nếu đi Kribi, xin phí giải phóng và xe đến công trình theo đúng cảng.',
    preparation:'Lập bảng theo điểm lắp và mã pallet, có thứ tự giao và vị trí tập kết.',
    checks:['Ghi kích thước, trọng lượng và điểm nâng mỗi pallet.','Tách giao kho và giao theo điểm lắp.','Gửi ngày sẵn, lối vào và thiết bị nâng.','Chốt kho, đội lắp hay hãng xe sẽ ký kiểm nhận.'],
    arrival:'Bố trí khu tập kết để lấy theo thứ tự lắp. Đối chiếu người nhận và số kiện tại nơi giao.',
    options:[['Giao chung đến kho dự án','Gửi vị trí tập kết và bên nhận toàn bộ lô.'],['Hẹn giao theo điểm lắp','Gửi lịch, lối vào và nơi dỡ của từng nhóm.']],
  },
};

const captions:Record<string,readonly [string,string]> = {
  'ru-container-origin':['Container trong lúc chuẩn bị xếp','Kiểm kiện lớn nhất và thứ tự dỡ.'],
  'ar-consolidation':['Kiện nhiều đơn cùng container','Ghép mã kiện với phiếu nhập và người nhận.'],
  'ru-unloading-reference':['Sang kiện giữa xe và container','Xác nhận nơi sang, loại xe và phí thêm.'],
  'uk-groupage-loading':['Chuẩn bị xếp hàng gom từ nhiều đơn','Dán từng nhóm theo điểm giao và thứ tự dỡ.'],
  'tm-staged-cargo':['Khu chờ bàn giao','Chừa vị trí và xếp theo giờ hẹn.'],
  'ar-receiving-scan':['Quét mã kiện','Giữ chứng từ bàn giao và đối chiếu số kiện.'],
  'ph-receiving-check':['Kiểm kiện tại điểm nhận','Dùng danh sách riêng cho hàng bán và phụ tùng.'],
  'uk-receiving-liftgate':['Xe có bàn nâng đuôi','Xác nhận cách dỡ tại nơi không có sàn kho.'],
  'tj-pallet-restraint':['Pallet đã chằng trước khi di chuyển','Ghi kích thước, trọng lượng và khả năng xếp của từng pallet.'],
  'tj-forklift-transfer':['Xe nâng ở điểm sang hàng','Xác nhận càng xe, vùng thao tác và tải trọng.'],
  'kg-pallet-handoff':['Bàn giao pallet ở điểm nhận','Chốt mã lô và bên tiếp quản trước khi chuyển.'],
};

export function vietnameseNewMarketHandover(country:NewMarket,reference:HandoverCopy):HandoverCopy {
  const c=vietnameseNewMarkets[country];
  return {
    title:c.title,subtitle:c.intro,description:c.intro,
    compareTitle:vietnameseNewMarketUi.compare,compareText:c.compare,
    preparationTitle:vietnameseNewMarketUi.brief,preparationIntro:c.preparation,checks:[...c.checks],
    arrivalTitle:vietnameseNewMarketUi.arrival,arrivalText:c.arrival,photosTitle:'Hình ảnh chuẩn bị và bàn giao hàng',
    photos:reference.photos.map(photo=>{
      const [caption,detail]=captions[photo.file];
      return {...photo,alt:caption,caption,detail};
    }),
    quoteTitle:'Chọn phạm vi báo giá',quoteNotes:[c.compare,c.preparation,c.arrival].join('\n'),
    options:c.options.map(([label,detail])=>({label,detail,destination:c.name+' · '+label,notes:detail})),
  };
}
