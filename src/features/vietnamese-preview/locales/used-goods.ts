import type { UsedGoodsCountry } from '../../freight/UsedGoodsContent';

export const vietnameseUsedGoods = {
  countries:['Ghana','Ấn Độ','Bangladesh','Pakistan'],
  heading:'Vận chuyển từ Trung Quốc đến {country}',
  intro:'Lập tuyến theo loại hàng, phiếu đóng gói và điểm giao. Mẫu quần áo, túi và giày đã qua sử dụng minh họa cách kiểm và đóng trước khi đặt.',
  chapters:['Phân loại và chuẩn bị','Ép kiện và xếp container','Thủ tục và bàn giao','Chuẩn bị yêu cầu báo giá'],
  ui:{
    china:'Trung Quốc',request:'Yêu cầu báo giá',chapters:'Trong trang này',reading:'Đang đọc',record:'Hình ảnh đầu Trung Quốc',
    full:'Xem ảnh đầy đủ',choose:'Chọn ảnh',silent:'Video không có tiếng. Có thể bật phụ đề tiếng Việt.',
    gross:'Trọng lượng cả bì mỗi kiện',container:'Loại container',total:'Tổng trọng lượng hàng',bales:'Số kiện ghi nhận',
    packing:'Ví dụ xếp hàng thực tế',destination:'Kế hoạch nhận hàng',official:'Nguồn chính thức cho nhà nhập khẩu',
    guidance:'Xem hướng dẫn của cơ quan',map:'Mở Google Maps',mapNote:'Bản đồ định vị quốc gia và cảng. Xác nhận điểm nhận thực tế trước khi đặt.',
    prepare:'Chuẩn bị thông tin báo giá',faq:'Câu hỏi trước khi đặt',scope:'Chốt phạm vi bàn giao',
    categories:'Quần áo, túi và giày đã qua sử dụng',sorting:'Phân loại hàng đã qua sử dụng',packingVideo:'Ép kiện và đóng gói',
    cargoVideo:'Lưu kiện đã ép trong kho',handling:'Di chuyển kiện',loading:'Xếp vào container',
    photoNote:'Ảnh phân loại và xếp tại Trung Quốc',docs:'Chứng từ và bên phụ trách',source:'Nguồn thông tin',related:'Tuyến đến các quốc gia khác',
  },
  paras:[
    'Ảnh và video là ví dụ phân loại, ép kiện và chuẩn bị xếp quần áo, giày và túi đã qua sử dụng tại Trung Quốc.',
    'Tách tên từng nhóm hàng trong hồ sơ. Chốt hạng, tình trạng, số lượng và mã kiện với người mua, rồi so phiếu đóng gói với hàng thực.',
    'Lô đã ghi nhận dùng container 45HC với 352 kiện. Mỗi kiện khoảng 80 kg cả bì, tổng hàng kèm bao bì khoảng 28 tấn.',
    'Chốt nhà nhập khẩu, đại lý, loại hàng, quyền lấy và trách nhiệm xe, dỡ trước khi hẹn ở đầu đi. Kiểm khả năng nhập của đơn hiện tại theo hồ sơ của đơn.',
    'Gửi loại hàng, số kiện, trọng lượng, kích thước, nơi lấy ở Trung Quốc, ngày sẵn, thành phố đến và điểm giao. Nêu rõ mục còn chờ xác nhận.',
  ],
  notes:[
    'Mức cân trong ví dụ áp dụng cho quần áo và giày. Kiểm đóng túi riêng.',
    'Khoảng 28 tấn gồm bao bì, chưa gồm vỏ container. Kiểm trọng lượng thực tế và giới hạn tải của chuyến.',
    'Dùng các trang chính thức để kiểm điều kiện cho đơn hàng cụ thể.',
  ],
  questions:['Có thể dùng cùng cỡ kiện cho quần áo, giày và túi không?','80 kg tính theo trọng lượng nào?','Một container 45HC luôn xếp được 352 kiện không?','Cước giới hạn tới điểm nào?'],
  answers:[
    'Tách nhóm và đo kích thước thực. Mức 80 kg là ví dụ quần áo và giày, còn túi cần đo và cân riêng.',
    '80 kg là cả bì từng kiện. Khoảng 28 tấn gồm bao bì, chưa gồm vỏ container.',
    '352 kiện là con số của một lô đã ghi nhận. So kích thước kiện, trọng lượng và tải trọng xe, container cho chuyến mới.',
    'Chốt điểm cuối là cảng, kho hay địa chỉ. Xác định ai làm thủ tục, trả phí đầu đến và dỡ hàng.',
  ],
  focus:[
    'Tách quần áo, giày và túi, để nhà nhập khẩu Ghana kiểm loại được phép trước khi đóng.',
    'Kiểm mã và quyền nhập tại Ấn Độ trước khi ép hoặc nhập kho đi biển.',
    'Ghi mã kiện và người mua trong khi nhà nhập khẩu Bangladesh xác nhận quyền nhập và thời hạn.',
    'Đối chiếu mã kiện, bảng xếp và điểm giao với mã hàng nhà nhập khẩu Pakistan xác nhận.',
  ],
};

type UsedGoodsMarket = {name:string;port:string;title:string;intro:string;compliance:string;options:[string,string];arrival:string};
export const vietnameseUsedGoodsDestinations: Record<UsedGoodsCountry,UsedGoodsMarket> = {
  ghana:{
    name:'Ghana',port:'Tema',title:'Vận chuyển từ Trung Quốc đến Ghana qua cảng Tema',
    intro:'So nhận ở Tema với giao kho Accra. Với quần áo, giày và túi đã qua sử dụng, kiểm loại được phép nhập và điều kiện GSA trước khi lấy.',
    compliance:'Nhà nhập khẩu kiểm với GSA và hải quan, loại khỏi lô các mặt hàng đã qua sử dụng bị cấm nhập.',
    options:['Nhận tại Tema','Giao kho tại Ghana'],
    arrival:'Ghi bến Tema, nơi giải phóng và phí xe tới Accra hoặc thành phố cuối. Xin riêng phí cảng, kiểm và dỡ.',
  },
  india:{
    name:'Ấn Độ',port:'Nhava Sheva / Mundra',title:'Vận chuyển từ Trung Quốc đến Ấn Độ, so cảng và chứng từ nhập',
    intro:'Chọn cảng theo địa chỉ, tách xe nối. Với quần áo đã qua sử dụng, bên nhập kiểm mã và quyền nhập trước khi đặt.',
    compliance:'Nhà nhập khẩu đối chiếu nhóm hàng và giấy phép theo DGFT trước khi nhận quần áo đã mặc. Mô tả và tình trạng trong hồ sơ phải đúng lô.',
    options:['Nhận tại cảng Ấn Độ','Giao đến địa chỉ ở Ấn Độ'],
    arrival:'Khi so Nhava Sheva với Mundra, dùng chung mã bưu chính. Tách bến, phí giải phóng, xe và dỡ.',
  },
  bangladesh:{
    name:'Bangladesh',port:'Chittagong',title:'Vận chuyển từ Trung Quốc đến Bangladesh qua Chittagong',
    intro:'So biển tới Chittagong với hàng không gấp tới Dhaka. Kiểm quyền và hồ sơ nhà nhập khẩu trước khi chọn tuyến cho hàng đã qua sử dụng.',
    compliance:'Trước khi ép và xếp, kiểm thông báo CCIE áp dụng, bên đủ điều kiện, nhóm hàng và thời gian được phép xuất.',
    options:['Nhận tại Chittagong','Giao tới kho Bangladesh'],
    arrival:'Xin riêng thời gian và phí xe Chittagong–Dhaka. Với lô gấp, so chuyến bay, trọng lượng tính cước và cách lấy ở sân bay.',
  },
  pakistan:{
    name:'Pakistan',port:'Karachi / Port Qasim',title:'Vận chuyển từ Trung Quốc đến Pakistan qua Karachi hoặc Port Qasim',
    intro:'Xin giá riêng Karachi và Port Qasim, ghi người nhận kho. Với hàng đã qua sử dụng, kiểm mã, tình trạng và trị giá với đại lý trước khi đóng.',
    compliance:'Chốt phân loại PCT, chính sách đang áp dụng và chứng từ định giá với nhà nhập khẩu trước khi đặt.',
    options:['Nhận tại cảng Pakistan','Giao tới kho Pakistan'],
    arrival:'Kiểm xác nhận đặt chỗ là Karachi hay Port Qasim, bến và bên tiếp nhận. Tách kéo container, lấy kiện và trả vỏ.',
  },
};
