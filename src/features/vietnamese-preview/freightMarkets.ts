import type { CountryFreightLocale } from '../freight/candidate-markets/country-locales/types';

export const vietnameseFreightMarketCopy: Record<string, CountryFreightLocale> = {
  egypt: {
    title: 'Vận chuyển hàng lẻ đường biển từ Trung Quốc đến Ai Cập',
    intro: 'So sánh cước LCL đến Alexandria hoặc El Dekheila và chặng giao kho ở Cairo. Thống nhất người phụ trách ACID và chứng từ trước khi xếp hàng.',
    places: ['Alexandria', 'El Dekheila', 'Cairo'],
    routes: [
      ['Nhận hàng tại kho rút hàng', 'Xác nhận bến hoặc kho giao kiện, người thông báo nhận hàng và các khoản phí rút hàng, giao hàng tại kho.'],
      ['Giao đến địa chỉ tại Cairo', 'Gửi quận, địa chỉ kho và yêu cầu dỡ. Yêu cầu tách cước xe sau khi hàng được giải phóng.'],
    ],
    costs: [
      ['Đầu Trung Quốc', 'Chốt giao kho hay lấy tại xưởng, điều kiện gom nhiều đơn và phí thao tác, chứng từ xuất khẩu.'],
      ['Cước biển LCL', 'Gửi kích thước ngoài, số kiện và trọng lượng cả bì. Hỏi đơn vị tính, cước tối thiểu và kho hoặc bến đích.'],
      ['Khi đến Ai Cập', 'Tách phí rút hàng, giao hàng và lưu kho khỏi thông quan, thuế và xe giao kho. Hỏi thời điểm bắt đầu tính lưu kho.'],
    ],
    documents: [
      ['Nhà nhập khẩu hoặc đại lý Ai Cập', 'Thống nhất ai yêu cầu ACID trên Nafeza. Gửi thông tin nhà nhập khẩu và lô dự kiến để đối chiếu trước khi xếp.'],
      ['Nhà cung cấp hoặc bên xuất khẩu tại Trung Quốc', 'So hóa đơn thương mại và packing list với kiện thực tế. Thống nhất người cung cấp và tải chứng từ.'],
      ['Đơn vị giao nhận và vận đơn', 'Với hàng gom, hỏi cách liên kết vận đơn chủ và vận đơn nhà. Kiểm ACID và thông tin các bên trên vận đơn nháp.'],
    ],
  },
  guatemala: {
    title: 'Vận chuyển đường biển từ Trung Quốc đến Guatemala',
    intro: 'So sánh hàng nguyên container (FCL) và hàng lẻ (LCL) đến Puerto Quetzal hoặc giao kho tại thành phố Guatemala. Tách cước biển, phí đầu đến và cước xe.',
    places: ['Puerto Quetzal', 'Thành phố Guatemala'],
    routes: [
      ['Nhận hàng tại Puerto Quetzal', 'Chốt bến hoặc kho giao với đại lý. Với LCL, xác nhận ai trả phí rút hàng và ai gửi thông báo có thể nhận.'],
      ['Giao đến kho tại thành phố Guatemala', 'Cung cấp mã bưu chính, địa chỉ, giờ nhận và điều kiện xe vào. Đề nghị ghi riêng phần giao nội địa.'],
    ],
    costs: [
      ['Hàng gom LCL', 'Gửi kích thước đã đóng gói và trọng lượng cả bì từng kiện. Hỏi đơn vị tính, mức tối thiểu và phí tại kho đầu đến.'],
      ['Nguyên container', 'So sánh thiết bị 20 hoặc 40 feet phù hợp. Xác nhận thời gian miễn phí và nơi trả vỏ rỗng.'],
      ['Xe giao kho', 'Dùng cùng điểm giao để so sánh. Xác nhận phương tiện, yêu cầu dỡ và phí chờ có thể phát sinh.'],
    ],
    documents: [
      ['Nhà nhập khẩu Guatemala', 'Thống nhất người nhận, mã NIT khi áp dụng và bên khai hồ sơ với SAT.'],
      ['Hóa đơn, packing list và vận đơn', 'Đối chiếu mô tả, số lượng, trị giá, kích thước, trọng lượng và tên người nhận trước khi phát hành.'],
    ],
    questions: [
      ['Có thể gom từ nhiều xưởng tại Trung Quốc không?', 'Gửi thành phố lấy hàng, ngày sẵn hàng và packing list từng xưởng. So sánh lịch gom với phương án gửi riêng phần gấp.'],
      ['Báo giá đến kho có gồm thuế không?', 'Yêu cầu xác nhận riêng trách nhiệm thông quan và thuế. Nếu cần DDP, Heaven Born đánh giá theo hàng, nhà nhập khẩu và địa chỉ.'],
    ],
  },
  uganda: {
    title: 'Vận chuyển từ Trung Quốc đến Uganda qua Kampala hoặc Entebbe',
    intro: 'So sánh đường biển qua Mombasa đến kho hoặc trạm hàng Kampala với hàng không đến Entebbe cho kiện bổ sung gấp. Xác nhận nơi, giờ và người nhận hàng.',
    places: ['Malaba', 'Kampala', 'Sân bay Entebbe (EBB)'],
    routes: [
      ['Nhận tại trạm hàng Kampala', 'Yêu cầu ghi tên trạm. Với LCL, chốt người gửi thông báo, phí rút hàng và số ngày lưu kho miễn phí.'],
      ['Giao đến kho ở Kampala', 'Gửi quận, đường và khung giờ nhận. Kiểm tra xe đầu kéo có vào được hay phải chuyển xe nhỏ. Ghi rõ bên dỡ hàng và trả container.'],
      ['Hàng gấp đến Entebbe (EBB)', 'Tách kiện cần bổ sung. Hỏi trọng lượng tính cước và thời điểm có thể nhận sau khi hạ cánh. Tách chặng từ sân bay đến Kampala.'],
    ],
    costs: [
      ['Đường biển và quá cảnh', 'Tàu đến Kenya trước khi đi tiếp vào Uganda. Tách ngày dỡ, giải phóng để quá cảnh, hàng đến trạm và ngày giao thực tế. Mombasa – Malaba – Kampala là hành lang tham chiếu.'],
      ['Hàng lẻ hoặc nguyên container', 'So mức tính tối thiểu, phí rút và nhận kiện LCL. Với FCL, so loại container, thời gian miễn phí và nơi trả rỗng. Dùng cùng điểm bàn giao.'],
      ['Bổ sung ít kiện bằng hàng không', 'Gửi kích thước và trọng lượng cả bì mỗi kiện. Hãng phải xác nhận điều kiện đối với pin, chất lỏng và mặt hàng có hạn chế.'],
    ],
    documents: [
      ['Đối chiếu hàng và thông tin nhập khẩu', 'Đưa hóa đơn, packing list và chứng từ vận tải nháp cho đại lý Uganda. So người nhận và số kiện, hỏi giấy phép hoặc hồ sơ phù hợp khi áp dụng.'],
      ['Chốt nơi giao hàng gom', 'Nếu dùng kho ngoại quan, hỏi vận đơn nhà riêng và đề nghị đại lý xác nhận hồ sơ theo TIN Uganda. Chốt nơi và cách nhận sau thông quan.'],
    ],
    questions: [
      ['Có thể báo giá đến Mombasa trước không?', 'Có thể hỏi riêng đến cảng nếu đại lý của bạn tiếp nhận chặng quá cảnh. Xác nhận ai tiếp quản và chịu phí cảng, biên giới và trạm hàng.'],
      ['Cước giao Kampala đã gồm thuế Uganda chưa?', 'Yêu cầu tách thông quan, thuế, lưu kho và giao cuối. Phạm vi và người thanh toán từng khoản được xác nhận cho mỗi lô.'],
    ],
  },
  'new-zealand': {
    title: 'Vận chuyển đường biển từ Trung Quốc đến New Zealand',
    intro: 'So sánh Auckland hoặc Tauranga cho Đảo Bắc, và Lyttelton cho kho tại Christchurch. Yêu cầu tách cước biển, chuyển đến cơ sở được MPI chấp thuận và giao cuối.',
    places: ['Auckland', 'Tauranga', 'Lyttelton'],
    routes: [
      ['Dỡ tại Auckland và giao địa phương', 'Ghi bến đến, cơ sở tháo hàng được chấp thuận và địa chỉ nhận. Nếu đại lý tự lấy sau thông quan, ghi trạm nhận thay vì địa chỉ giao.'],
      ['Tauranga, Bay of Plenty hoặc MetroPort', 'Hỏi giao nội vùng Bay of Plenty. Nếu nhận tại Auckland, kiểm tra chặng đường sắt tới MetroPort đã có trong giá hay chưa.'],
      ['Lyttelton đến Christchurch', 'Báo địa chỉ kho. Kiểm điểm nối chuyến, lịch cơ sở MPI, cách dỡ và điểm trả container rỗng.'],
    ],
    costs: [
      ['Hàng lẻ theo thùng hoặc pallet', 'Gửi kích thước đóng gói và trọng lượng cả bì từng kiện. Hỏi giá tối thiểu, kho rút và phí lưu kho hoặc giao tại kho.'],
      ['Nguyên container', 'Đối chiếu loại container và thời gian tại cảng, thời gian trả rỗng. Tách phí chuyển từ cầu cảng đến cơ sở được chấp thuận.'],
      ['Tính từ lúc tàu chạy đến khi giao kho', 'Hỏi hạn giao cảng, ngày tàu, ngày dỡ dự kiến và lịch cơ sở. Dùng cùng mã bưu chính, trách nhiệm kiểm tra và lưu kho khi so sánh.'],
    ],
    documents: [
      ['Cơ sở tiếp nhận được MPI chấp thuận', 'Đề nghị nhà nhập khẩu hoặc đại lý nêu tên cơ sở và đặt chuyển cảng trước khi tàu đến. Dự trù tháo hàng và kiểm nếu được yêu cầu.'],
      ['Pallet, kiện và gỗ chèn', 'Xác định phần gỗ nguyên khối. Xin ảnh dấu IPPC nếu ISPM 15 áp dụng, kiểm yêu cầu hiện hành và chốt người lập khai báo kiểm dịch cho container biển.'],
    ],
    questions: [
      ['Báo giá đến Auckland có giao tận kho không?', 'Yêu cầu ghi rõ điểm kết thúc là bến, lúc nhận tại cơ sở được chấp thuận hay địa chỉ cuối.'],
      ['Nếu kiện gỗ phải xử lý thêm, ai trả phí?', 'Nhà nhập khẩu và đại lý nên chốt việc kiểm, xử lý, chờ, lưu kho hoặc giao lại trước khi gửi.'],
    ],
  },
  syria: {
    title: 'Vận chuyển đường biển từ Trung Quốc đến Syria',
    intro: 'Hỏi khả năng nhận hàng và lịch đến Latakia hoặc Tartus trước. Nếu giao tiếp tới Damascus, yêu cầu tách phí giải phóng, cước xe và dỡ hàng.',
    places: ['Latakia', 'Tartus', 'Damascus'],
    routes: [
      ['Nhận tại cảng Latakia', 'Xác nhận bến giao, ngày miễn phí và nơi trả container nếu dùng nguyên container.'],
      ['Nhận tại cảng Tartus', 'Gửi cảng đi và ngày sẵn hàng. Đề nghị lịch của hãng ghi Tartus là cảng dỡ và nêu chặng nối nếu có.'],
      ['Giao tiếp đến Damascus', 'Gửi địa chỉ dỡ và người nhận. Đại lý xác nhận thông quan, đường xe vào, bên dỡ và phí chờ.'],
    ],
    costs: [
      ['FCL', 'Dùng cùng loại container, ngày sẵn hàng và cảng dỡ khi đối chiếu. So cước, phí đầu đến và phí thiết bị đến khi trả vỏ.'],
      ['LCL', 'Gửi kích thước ngoài và trọng lượng cả bì từng kiện. Kiểm có nhận hàng gom, điểm rút và phí kho người nhận chịu.'],
      ['Thời gian theo từng chặng', 'Hỏi lịch đi và chặng nối. Tách thời gian tàu đến, lúc hàng sẵn sàng nhận và lịch giao nội địa.'],
    ],
    transit: [
      'Phân biệt nối chuyến tại Beirut với giao ở cảng Beirut',
      'Beirut thuộc Lebanon. Nếu hãng đề xuất nối chuyến tại Beirut, xác nhận chuyến kết nối và Latakia là cảng dỡ ghi trên vận đơn.',
      'Nếu cảng dỡ ghi Beirut, chặng xe đi Syria tính riêng. Kiểm điều kiện nhận, hồ sơ qua biên giới và bên tiếp nhận trước khi đặt.',
    ],
    documents: [
      ['So chứng từ với kiện thực tế', 'Đối chiếu mô tả, số lượng, mẫu hoặc vật liệu, trọng lượng và mã kiện. Đề nghị đại lý kiểm mã HS và hồ sơ theo hàng.'],
      ['Người nhận và điều kiện tiếp nhận', 'Gửi bên nhận và địa chỉ. Đơn vị vận chuyển cùng đại lý kiểm hàng, các bên và mục đích sử dụng theo quy định hiện hành.'],
      ['Ghi rõ phạm vi chi phí', 'Tách khoản trả trước và khoản thu đầu đến, gồm thông quan, thuế, lưu cảng và xe giao nếu áp dụng.'],
    ],
    questions: [
      ['Cần chọn cảng trước khi hỏi giá không?', 'Gửi thành phố lấy hàng, chi tiết hàng và cảng muốn nhận. Nếu so hai cảng, dùng cùng loại hàng, ngày và điểm bàn giao tương đương.'],
      ['Tàu đến là đã lấy được hàng chưa?', 'Đại lý xác nhận khi hãng tàu, bến và kho hoàn tất thủ tục giao. Với LCL, hỏi thời điểm từng kiện sẵn sàng tại kho rút.'],
      ['Có thể gửi pin, chất lỏng hoặc máy móc không?', 'Gửi mẫu, thành phần, bao bì, mục đích và SDS khi áp dụng. Hãng và đại lý phải xác nhận điều kiện nhận.'],
      ['Có thể tính thuế và giao tận nơi không?', 'Cung cấp nhà nhập khẩu, loại hàng và địa chỉ. Yêu cầu tách phí cảng, thông quan, thuế và xe.'],
    ],
  },
};
