import type { ThaiCentralAsiaCountry } from '../freight/thaiCentralAsiaCountries';

type LandMarketCopy = {
  name: string;
  city: string;
  title: string;
  intro: string;
  arrival: string;
  routes: readonly (readonly [string,string])[];
  check: string;
};

export const vietnameseLandMarkets: Record<ThaiCentralAsiaCountry,LandMarketCopy> = {
  kazakhstan: {
    name:'Kazakhstan',city:'Almaty / Astana',title:'Vận chuyển từ Trung Quốc đến Kazakhstan bằng tàu hỏa và xe tải',
    intro:'Hỏi giá riêng đến Almaty và Astana. Dùng địa chỉ từng lô để đối chiếu đường sắt và đường bộ theo cửa khẩu, điểm chuyển tải và chi phí giao đoạn cuối.',
    arrival:'Nếu giao hai người mua, tính chi phí gom tại Trung Quốc rồi tách ở đầu đến so với gửi riêng từng lô. Ghi rõ ga hoặc kho giải phóng hàng và bên nhận container cho mỗi thành phố.',
    routes:[
      ['Xe tải qua biên giới','So điểm lấy tại Trung Quốc và cửa khẩu dùng cho chuyến. Hỏi có đổi xe hoặc sang hàng qua biên giới hay không. Nếu giá dừng ở Almaty, hỏi phí xe đến Astana riêng.'],
      ['Tàu hỏa nối xe tải','Xin tên ga đi, điểm chuyển và ga dỡ. Xác nhận đơn vị lấy container khỏi ga và địa điểm trả vỏ.'],
    ],
    check:'Với pallet kim loại nặng, gửi kích thước đáy, trọng lượng và vị trí luồn càng. Đính kèm ảnh chằng buộc để nơi chuyển tải và nơi nhận dùng cùng hướng dẫn.',
  },
  uzbekistan: {
    name:'Uzbekistan',city:'Tashkent / Samarkand',title:'Vận chuyển từ Trung Quốc đến Uzbekistan bằng đường sắt hoặc xe tải',
    intro:'So tàu đến Tashkent với xe nhận tại xưởng Trung Quốc. Nếu giao Samarkand, xin thêm giá và thời gian cho chặng từ ga hoặc kho đến địa chỉ.',
    arrival:'Cho biết kho của nhà nhập khẩu và ai nhận ở ga hoặc kho hải quan. Nếu đi tiếp đến Samarkand, hẹn giờ dỡ theo điều kiện thực tế của nơi nhận.',
    routes:[
      ['Tàu Tây An – Khorgos – Tashkent','Ví dụ đã công bố ghi 5–6 ngày cho chặng được nêu. Hỏi ngày ga nhận, ngày giải phóng và xe đoạn cuối trước khi dùng lịch này để lên kế hoạch.'],
      ['Xe tải từ Giao Châu đến Tashkent','So phương án lấy từ địa chỉ xưởng bằng xe với phương án bắt đầu ở ga. Tách thời gian chờ gom khỏi thời gian làm thủ tục qua biên giới.'],
    ],
    check:'Trước khi xếp, phân theo người nhận. Đối chiếu danh sách của từng xưởng, tình trạng kiện và thứ tự dỡ. Gửi ảnh và phiếu đóng gói cho kho cuối.',
  },
  kyrgyzstan: {
    name:'Kyrgyzstan',city:'Bishkek / Osh',title:'Vận chuyển từ Trung Quốc đến Kyrgyzstan bằng xe tải',
    intro:'Chọn địa chỉ ở Bishkek hoặc Osh và so cước trên cùng phạm vi giao. Nếu giao cả hai thành phố, tách phí phân phối cho mỗi điểm.',
    arrival:'Báo ca nhận của kho và điều kiện đường xe vào. Khi phải sang hàng, xác định người kiểm đếm, kiện dễ vỡ và trách nhiệm trong thời gian đổi xe.',
    routes:[
      ['Xe qua cửa khẩu','Xác nhận cửa khẩu xuất và nhập cho chuyến, cỡ xe, ngày hàng sẵn, thời gian chờ và phương án dự phòng.'],
      ['Tàu hỏa nối xe tải','Nếu đi tàu qua nước lân cận, hỏi ga sang xe và giá riêng đến Bishkek hoặc Osh.'],
    ],
    check:'Xác nhận bên khai báo và địa chỉ để xem có thể chào DAP hoặc DDP cho lô này hay không. Yêu cầu tách giá theo phần việc nhận được.',
  },
  tajikistan: {
    name:'Tajikistan',city:'Dushanbe',title:'Vận chuyển từ Trung Quốc đến kho tại Dushanbe, Tajikistan',
    intro:'Dùng địa chỉ Dushanbe để so phương án xe xuyên biên giới và các điểm sang hàng. Nếu phải đổi xe, chốt nơi dừng và điều kiện nâng kiện trước khi đặt.',
    arrival:'Hỏi điểm bàn giao ở biên giới, tại kho hay đúng địa chỉ cuối. Ghi tên bên nhận chặng tiếp theo, nơi sang hàng và chứng từ kiểm đếm.',
    routes:[
      ['Xe qua biên giới','Kiểm tuyến và giới hạn xe theo tải trọng, đường vào và điểm nhận. Gửi kích thước kiện cùng vị trí luồn càng trước khi duyệt xe.'],
      ['Tàu hỏa kết hợp xe','Xin tên ga sang hàng và phạm vi chặng xe trước khi so ngày có thể nhận với phương án đi xe suốt từ Trung Quốc.'],
    ],
    check:'Chốt cách sang kiện và điểm chằng giữ cho hàng nặng. Bên nhận bố trí thiết bị dỡ theo kích thước và trọng lượng đã khai.',
  },
  turkmenistan: {
    name:'Turkmenistan',city:'Ashgabat',title:'Vận chuyển từ Trung Quốc đến Turkmenistan và giao tại Ashgabat',
    intro:'Gửi tên hàng, mục đích sử dụng, người nhận và địa chỉ Ashgabat. Yêu cầu xác nhận tuyến và điểm bàn giao theo chứng từ của lô hàng.',
    arrival:'Xác nhận kho hoặc ga bàn giao, nhà nhập khẩu và bên đặt xe nối. Hỏi riêng phí chờ, phí sang hàng và công dỡ.',
    routes:[
      ['Đường sắt','Xác nhận ga đi và ga đến, điểm sang hàng, chứng từ quá cảnh, ngày đi và phí xe đoạn cuối.'],
      ['Đường bộ và đổi xe','Kiểm loại xe phù hợp với hàng, chứng từ tại từng cửa khẩu và ai kiểm nhận khi sang xe.'],
    ],
    check:'Nếu mua từ nhiều xưởng, gộp ngày sẵn và thông tin kiện vào cùng danh sách. Người mua duyệt mô tả và bộ chứng từ trước khi hẹn xe lấy.',
  },
  russia: {
    name:'Nga',city:'Moscow / Novosibirsk',title:'Vận chuyển từ Trung Quốc đến Nga bằng đường sắt và xe nối',
    intro:'Tách yêu cầu giá đến Moscow và Novosibirsk. Gửi địa chỉ, nhà nhập khẩu, loại hàng và mục đích để kiểm điều kiện nhận và tuyến trước khi đặt.',
    arrival:'Xin tên ga dỡ, điểm làm thủ tục và đơn vị lấy hàng khỏi ga. Nếu giao kho, cho biết mã bưu chính, giờ nhận và điều kiện xuống hàng.',
    routes:[
      ['Tàu hỏa Trung Quốc – Nga','Hỏi ga xếp và dỡ container, cửa khẩu đường sắt, ngày đi và phạm vi xe nối. Dùng cùng thông tin lô hàng để so các tuyến.'],
      ['Xe tải và nối xe','Xác nhận cửa khẩu, điểm đổi xe và điều kiện nhận loại hàng thực tế với đơn vị chuyên chở.'],
    ],
    check:'Nhà nhập khẩu và đơn vị vận chuyển phải kiểm hàng, các bên liên quan, chứng từ và hạn chế áp dụng cho chuyến cụ thể trước khi nhận hoặc hẹn lịch.',
  },
};
