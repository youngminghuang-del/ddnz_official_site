import type { LocalizedUsedGoodsMarket, UsedGoodsCountry } from '../../freight/UsedGoodsContent';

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

export const vietnameseUsedGoodsDestinations: Record<UsedGoodsCountry,LocalizedUsedGoodsMarket> = {
  ghana:{
    name:'Ghana',port:'Tema',title:"Vận chuyển từ Trung Quốc đến Ghana | Cảng Tema và kho Accra",
    intro:"So cước đường biển đến Tema với chi phí giao kho Accra. Với hàng đã qua sử dụng, nhờ nhà nhập khẩu đối chiếu từng nhóm hàng trước khi gom.",
    compliance:'Nhà nhập khẩu kiểm với GSA và hải quan, loại khỏi lô các mặt hàng đã qua sử dụng bị cấm nhập.',
    options:['Nhận tại Tema','Giao kho tại Ghana'],
    arrival:'Ghi bến Tema, nơi giải phóng và phí xe tới Accra hoặc thành phố cuối. Xin riêng phí cảng, kiểm và dỡ.',
    planning: {
      chapters: ["Kiểm hàng trước khi gom đi Tema", "Ca đóng kiện tại đầu Trung Quốc", "Nhận ở Tema hay giao kho Accra", "Hồ sơ hỏi cước Tema–Accra"],
      focus: "Nếu gom hàng từ nhiều kho Trung Quốc, hãy yêu cầu danh sách đã phân loại trước khi điều xe. Tách những nhóm hàng mà bên nhập Ghana còn đang kiểm tra.",
      paragraphs: [
        "Đối chiếu quần áo, giày và túi theo tình trạng và mã kiện. Nhà nhập khẩu Ghana xác nhận với GSA và hải quan từng nhóm hàng được đưa vào lô và việc kiểm tra cần làm.",
        "Thống nhất ảnh mẫu và số lượng từng hạng trước khi thanh toán khâu gom. Kho Accra có thể kiểm nhận theo đúng mã kiện và danh sách đã chốt.",
        "Khi đóng container, giữ lại ảnh mã kiện dễ đọc. Nếu có kiểm tra tại Tema, ghi rõ ai làm việc với đơn vị kiểm và ai chịu phí di chuyển container.",
        "Với hàng lấy ở Tema, nhờ đại lý xác nhận bãi nhận container và nơi trả vỏ. Nếu giao Accra, hỏi đường xe vào kho và bên chịu trách nhiệm bốc dỡ.",
        "Gửi điểm gom ở Trung Quốc, số kiện và tên bên nhận. Nêu rõ lấy ở Tema hay giao tới kho nào tại Accra rồi yêu cầu tách phí kiểm, chờ xe và trả vỏ.",
      ],
      faq: [
        ["Có xe lấy ở Tema rồi, còn phải chốt gì?", "Xác nhận bến hoặc bãi giải phóng, đầu mối nhận container và nơi trả vỏ. Nếu chưa chốt bãi, đề nghị tách riêng khoản xe."],
        ["Có thể dùng số kiện trong ảnh để đặt container không?", "Hãy dùng ảnh để xem cách đóng kiện. Tính lại số lượng, kích thước và tải trọng theo lô đang chuẩn bị."],
      ],
    },
  },
  india:{
    name:'Ấn Độ',port:'Nhava Sheva / Mundra',title:"Vận chuyển từ Trung Quốc đến Ấn Độ | Nhava Sheva hay Mundra",
    intro:"So cước Nhava Sheva và Mundra theo cùng mã bưu chính nhận hàng. Tách phí giải phóng và xe nối, kiểm mã và hồ sơ trước khi gửi quần áo đã qua sử dụng.",
    compliance:'Nhà nhập khẩu đối chiếu nhóm hàng và giấy phép theo DGFT trước khi nhận quần áo đã mặc. Mô tả và tình trạng trong hồ sơ phải đúng lô.',
    options:['Nhận tại cảng Ấn Độ','Giao đến địa chỉ ở Ấn Độ'],
    arrival:'Khi so Nhava Sheva với Mundra, dùng chung mã bưu chính. Tách bến, phí giải phóng, xe và dỡ.',
    planning: {
      chapters: ["So cảng theo mã bưu chính", "Kiểm hàng và hồ sơ trước khi xếp", "Tính phí sau khi tàu đến Ấn Độ", "Dữ liệu để hỏi cước hai cảng"],
      focus: "Lấy địa chỉ nhận làm điểm xuất phát. Kho quanh Mumbai và kho tại Gujarat cần được tính theo cảng, quãng đường xe và điều kiện dỡ hàng riêng.",
      paragraphs: [
        "Dùng cùng loại container, ngày sẵn hàng và địa chỉ kho khi hỏi hai phương án. Nếu một giá chỉ đến cảng, xin thêm khoản xe từ bến đó về kho.",
        "Với quần áo đã mặc, ghi đúng tình trạng để người nhập đối chiếu mã và hồ sơ với DGFT. Giữ riêng giày và túi nếu bên nhập còn cần kiểm theo nhóm hàng.",
        "Lưu tên nhà cung cấp và ảnh nhãn theo từng nhóm trước khi đóng. Để riêng các kiện còn chờ nhà nhập khẩu xác nhận.",
        "Với phương án Nhava Sheva, xin tên terminal trong xác nhận đặt chỗ. Đối chiếu thời hạn miễn phí và bãi trả vỏ của từng phương án rồi mới so tổng đến kho.",
        "Gửi mã bưu chính nhận, điểm lấy ở Trung Quốc, ngày đóng, loại container và yêu cầu kiểm hàng đã biết. Xin tách cước biển, phí bến và xe giao trong từng báo giá.",
      ],
      faq: [
        ["Mundra có cước biển thấp hơn thì chọn ngay được không?", "Cộng phần xe tới cùng địa chỉ, phí bến, thời hạn miễn phí và trả vỏ trước khi so tổng."],
        ["Chưa xác định mã của quần áo đã qua sử dụng có hỏi cước được không?", "Có thể so tuyến và phạm vi báo giá trước. Nhờ bên nhập tại Ấn Độ xác nhận mã và hồ sơ trước khi trả tiền đặt chỗ."],
      ],
    },
  },
  bangladesh:{
    name:'Bangladesh',port:'Chittagong',title:"Vận chuyển từ Trung Quốc đến Bangladesh | Chittagong và giao Dhaka",
    intro:"So đường biển qua Chittagong và chặng xe đến Dhaka với phương án bay cho lô gấp. Chốt điểm giải phóng và hồ sơ của người nhập trước khi đặt lịch.",
    compliance:'Trước khi ép và xếp, kiểm thông báo CCIE áp dụng, bên đủ điều kiện, nhóm hàng và thời gian được phép xuất.',
    options:['Nhận tại Chittagong','Giao tới kho Bangladesh'],
    arrival:'Xin riêng thời gian và phí xe Chittagong–Dhaka. Với lô gấp, so chuyến bay, trọng lượng tính cước và cách lấy ở sân bay.',
    planning: {
      chapters: ["Chọn biển đến Chittagong hay bay tới Dhaka", "Chốt hồ sơ trước lịch xuất", "Lấy hàng ở Chittagong và nối xe đến Dhaka", "Hỏi cước theo ngày kho cần hàng"],
      focus: "Tách phần cần gấp ra khỏi lô chính. So giá bay cho lượng cần ngay và phương án đi biển cho phần còn lại.",
      paragraphs: [
        "Hỏi lô đi biển được giải phóng tại cảng hay bãi ngoài cảng. Lấy địa điểm đó để tính xe đi Dhaka. Với lô bay, ghi riêng ngày hàng sẵn và kích thước kiện.",
        "Nếu có hàng đã qua sử dụng, đề nghị người mua gửi thông báo CCIE áp dụng và xác nhận người nhập, nhóm hàng và ngày đủ điều kiện trước khi xếp.",
        "Cho kho Trung Quốc đánh dấu kiện đã xếp biển, kiện chờ hồ sơ và kiện đi máy bay. Lập bảng riêng để không trộn số kiện trên chứng từ của hai chuyến.",
        "Chờ đại lý báo địa điểm và khung giờ lấy thực tế, rồi xác nhận kho Dhaka nhận được loại xe nào vào giờ nào. Xin báo riêng phí chờ nếu lịch hai đầu lệch nhau.",
        "Gửi ngày kho Dhaka cần nhận, số kiện có thể chuyển đường bay, địa chỉ giao và giờ dỡ hàng. Yêu cầu so dự kiến đến cửa kho theo từng phương án.",
      ],
      faq: [
        ["Chỉ vài thùng gấp thì hỏi báo giá thế nào?", "Ghi số lượng, chiều dài, rộng, cao và trọng lượng phần gấp. Xin giá riêng cho phần đi bay và phần đi biển."],
        ["Khi nào nên hẹn xe từ Chittagong?", "Sau khi đại lý xác nhận điểm lấy và thời gian hàng có thể rời bãi, đối chiếu với giờ nhận của kho Dhaka."],
      ],
    },
  },
  pakistan:{
    name:'Pakistan',port:'Karachi / Port Qasim',title:"Vận chuyển từ Trung Quốc đến Pakistan | Karachi và Port Qasim",
    intro:"Xin giá riêng Karachi và Port Qasim theo terminal. Kiểm hồ sơ trị giá, phí kéo container, giao kho và trả vỏ trước khi chọn chuyến.",
    compliance:'Chốt phân loại PCT, chính sách đang áp dụng và chứng từ định giá với nhà nhập khẩu trước khi đặt.',
    options:['Nhận tại cảng Pakistan','Giao tới kho Pakistan'],
    arrival:'Kiểm xác nhận đặt chỗ là Karachi hay Port Qasim, bến và bên tiếp nhận. Tách kéo container, lấy kiện và trả vỏ.',
    planning: {
      chapters: ["Xác định cảng và terminal trên booking", "Chuẩn bị chứng từ trị giá theo từng nhóm", "Kéo container, dỡ kiện và trả vỏ", "Hỏi riêng phí cảng và xe giao kho"],
      focus: "Nếu kho nhận nằm trong khu vực Karachi, hãy gửi cổng nhận và đường xe vào cùng cảng dự kiến. Chi phí xe phải tính từ nơi container thực sự được giao.",
      paragraphs: [
        "Xin tên terminal và điểm trả vỏ của hai phương án Karachi, Port Qasim. Báo giá ghi tên thành phố có thể chưa phản ánh nơi tàu dỡ hàng.",
        "Tách quần áo, giày và túi đã qua sử dụng theo nhóm mà nhà nhập khẩu xác nhận PCT. Cung cấp hình tình trạng thực cùng giấy tờ mua bán để kiểm trị giá.",
        "Lưu mã lô, mã kiện và hình lúc xếp theo từng nhóm. Nếu giá khác nhau theo hạng, trình bày rõ để đại lý có thể đối chiếu với hóa đơn.",
        "Chốt trước bên lấy container, bên dỡ tại kho và bên trả vỏ. Xin tách phí chờ nếu kho chỉ nhận theo ca hoặc không có chỗ giữ container.",
        "Gửi điểm lấy ở Trung Quốc, danh sách hàng theo tình trạng, loại container, tên cảng cần so và địa chỉ xe tiếp cận được để chốt phạm vi cước.",
      ],
      faq: [
        ["Booking chỉ ghi Karachi thì đã đủ để đặt xe chưa?", "Hỏi lại tên cảng và terminal, chế độ lấy và hạn trả vỏ. Những thông tin này ảnh hưởng quãng đường xe và chi phí tại cảng."],
        ["Đại lý cần gì để xem xét trị giá hàng đã dùng?", "Chuẩn bị hóa đơn hoặc giấy mua bán, hình tình trạng, mô tả và số lượng theo nhóm. Để nhà nhập khẩu xác nhận giấy tờ phù hợp với mã PCT."],
      ],
    },
  },
};
