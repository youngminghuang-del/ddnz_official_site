export const vietnameseEastAfrica = {
  kenya:{name:'Kenya',port:'Mombasa',inland:'Nairobi'},
  tanzania:{name:'Tanzania',port:'Dar es Salaam',inland:'Dodoma'},
};

export const vietnameseAfricaAir = {
  nav:'Vận tải hàng không',timeTitle:'Xác nhận chuyến và thời điểm giải phóng hàng tại sân bay',
  timeText:'Dùng ngày sẵn để hỏi chuyến còn chỗ, nơi nối và giờ có thể lấy. Nếu giao kho, tính riêng thủ tục và xe.',
  rateTitle:'Thông tin để hỏi cước hàng không',
  rateText:'Gửi nơi lấy ở Trung Quốc, hàng, số kiện, kích thước, trọng lượng cả bì và ngày sẵn. Cân tính cước thường lấy số lớn hơn giữa cân thực và quy đổi thể tích. Xin tách xử lý, thủ tục và phí xe.',
  quote:'Hỏi giá vận tải hàng không',service:'Xem dịch vụ hàng không',
};
export const vietnameseEastAfricaAir = {
  ...vietnameseAfricaAir,
  kenya:{title:'Hàng không từ Trung Quốc đến Kenya',intro:'So đường biển Mombasa và chuyến bay Nairobi (NBO). Hỏi giá xe theo địa chỉ kho.',body:'Với phụ tùng, mẫu hoặc lô nhỏ gấp, hỏi chuyến xuống Jomo Kenyatta (NBO). Đại lý dùng vận đơn AWB để kiểm nhà ga giải phóng và xe nối về kho Nairobi.'},
  tanzania:{title:'Hàng không từ Trung Quốc đến Tanzania',intro:'So biển và hàng không tới Dar es Salaam, rồi tính tới Dodoma hoặc địa chỉ thực.',body:'Hỏi chuyến xuống Julius Nyerere (DAR) cho lô gấp. Đại lý kiểm giải phóng bằng AWB. Tách phí lấy sân bay, xe và giờ kho Dodoma nhận.'},
};
const trade = {
  nav:'Mua hàng cho cửa hàng và đại lý',title:'Đặt phụ kiện điện thoại và thiết bị bếp từ Trung Quốc',
  phoneTitle:'Mua sỉ phụ kiện điện thoại và điện tử',kitchenTitle:'Đặt thiết bị cho quán ăn và đơn vị suất ăn',
  phoneLink:'Xem ốp và cách đặt phối mẫu',kitchenLink:'So thiết bị bếp nhà hàng',
  routesTitle:'Chọn hàng không, hàng lẻ hoặc nguyên container',
  airTitle:'Mẫu và hàng bổ sung gấp',airBody:'Hỏi cước riêng cho mẫu, phụ tùng hoặc lô nhỏ cần sớm. Khai pin lithium để hãng kiểm điều kiện nhận.',
  lclTitle:'Gom nhiều mã từ nhiều xưởng',lclBody:'So LCL cho ốp, kính, cáp hoặc vài máy. Ghi kích thước, trọng lượng và mã kiện. Tách phí gom, tách và nhận.',
  fclTitle:'Thiết bị lô lớn và đóng nguyên container',fclBody:'Với nhiều lò, tủ lạnh hoặc máy, kiểm cỡ sau đóng, trọng lượng, khả năng chồng và cách dỡ trước khi hỏi giá.',
  quote:'Hỏi giá theo phương thức này',airCaption:'Ảnh tham khảo chuẩn bị hàng đầu đi',
};
export const vietnameseEastAfricaTrade = {
  ...trade,
  kenya:{
     phone:'Các cửa hàng dọc Luthuli Avenue ở Nairobi có ốp, kính và cáp. Khi bổ sung từ Trung Quốc, tách mã máy và kiện rồi so hàng gấp đi máy bay với LCL theo kỳ.',
     kitchen:'Có cửa hàng thiết bị bếp dọc Mombasa Road và Enterprise Road. Kiểm tem, điện và kích thước kiện lò, máy trộn hoặc tủ lạnh trước khi tính xe từ Mombasa.',
     phoneAlt:'Kiểm hộp bán lẻ của ốp',kitchenAlt:'Kiểm thiết bị inox cho thực phẩm tại xưởng',airAlt:'Kiểm thùng đầu đi',
  },
  tanzania:{
     phone:'Các cửa hàng quanh Aggrey và Likoma ở Kariakoo, Dar es Salaam bán phụ kiện điện thoại và điện tử. Kiểm mã, ký hiệu thùng, số lượng và trị giá theo xưởng trước khi bổ sung.',
     kitchen:'Kariakoo có cửa hàng thiết bị bếp và làm bánh. Một số nhà cung cấp khách sạn ở Mikocheni. Gửi cỡ kiện, trọng lượng và cách dỡ để tính xe trong hoặc ngoài thành phố.',
     phoneAlt:'Bề mặt và màu ốp tham khảo',kitchenAlt:'Tủ trưng bày cho cửa hàng',airAlt:'Quét nhãn thùng đầu đi',
  },
};
export const vietnameseSouthAfrica = {
  name:'Nam Phi',durban:'Durban',johannesburg:'Johannesburg',
  ratesTitle:'Thời gian và cước tham khảo đến Durban',
  sailingLabel:'Chuyến mẫu của hãng tàu',shenzhenLabel:'Thâm Quyến – Durban · ví dụ từ đơn vị giao nhận',
  nanshaLabel:'Nam Sa – Durban · giá thị trường tham khảo',
  days:'ngày',expiry:'Hạn của giá mẫu',snapshot:'Ngày ghi nhận',
  sailingNote:'Chuyến ví dụ rời Xà Khẩu ngày 4/12 và đến Durban ngày 2/1.',
  shenzhenNote:'Ví dụ cũ đã công bố, khoảng 37 ngày trên biển.',
  nanshaNote:'Ba giá tham khảo nguyên container. Xác nhận riêng lịch và thời hạn báo giá.',
  scope:'Tham khảo quý 4/2026. Hỏi theo cảng đi, cỡ container và ngày sẵn thực. Tách phí đầu đi, đầu đến, thuế và xe tới Johannesburg.',
};
export const vietnameseSouthAfricaTrade = {
  ...trade,air:vietnameseAfricaAir,
  intro:'So container từ Trung Quốc đi Durban với hàng không tới Johannesburg (JNB). Tách giá lấy, xe tới kho và trả vỏ theo địa chỉ.',
  airHeading:'Hàng không từ Trung Quốc đến Nam Phi',
  airRoute:'Phụ tùng, mẫu và lô gấp có thể đi O.R. Tambo (JNB). Đại lý dùng AWB kiểm nhà ga, giải phóng và giao tiếp.',
  phone:'Có cửa hàng phụ tùng điện thoại tại China Mall ở Amalgam và cửa hàng phụ kiện tại China Cash and Carry ở Crown Mines. Ghi mẫu máy, mã phụ tùng và nhãn. Tách hàng gấp khỏi bổ sung thường kỳ.',
  kitchen:'Các điểm bán quanh Vlak Street ở Selby và Main Reef Road ở Fordsburg có thiết bị bếp. Kiểm tem, điện, cỡ kiện và giờ dỡ máy trộn, lò và tủ lạnh trước khi tính xe Durban – Johannesburg.',
  phoneAlt:'Màu ốp điện thoại tham khảo',kitchenAlt:'Máy trộn thực phẩm công nghiệp',airAlt:'Nhận và cân kiện trong kho tham khảo',
};
export const vietnameseEastAfricaRates = {
  labels:['Nam Sa · thời gian tham khảo từ hãng tàu','Quý 4/2026 · giá trung vị theo cỡ container','Xác nhận thời hạn theo báo giá thực'] as const,
  guide:{
    costTitle:'Cước biển và thời gian tới {port}',days:'ngày',reference:'Nguồn tham khảo',
    scope:'Giá tham khảo giữa hai cảng. Kiểm riêng phí cảng, thủ tục, thuế và cước xe tại nơi đến.',
    other:'Với hàng lẻ hoặc hàng không, hỏi theo kích thước, trọng lượng và địa chỉ nhận.',
  },
};
