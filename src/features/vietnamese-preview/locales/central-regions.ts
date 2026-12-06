export const vietnameseCentralRegions = {
  'central-africa': {
    name: 'Trung Phi',
    title: 'Vận chuyển từ Trung Quốc đến Trung Phi qua cảng Douala',
    subtitle: 'Bổ sung hàng cho kho tại Cameroon. So phương án tự bố trí xe lấy ở Douala với giao tới địa chỉ và lịch nhận kho đã hẹn.',
    description: 'So phương án vận chuyển Trung Quốc – Trung Phi, tự nhận ở Douala hoặc giao kho Cameroon. Kiểm phí cảng, xe và dỡ hàng.',
    diagram: 'Bắt đầu từ Douala. Xác định nhà ga hay kho tách hàng là nơi giải phóng hàng. Đánh giá riêng nếu báo qua Kribi hoặc địa chỉ ngoài Cameroon.',
    port: 'Douala (CMDLA)',
    countries: {cameroon:'Cameroon'},
    text: {
      network: 'Từ nơi lấy hàng ở Trung Quốc đến kho Cameroon',
      routes: 'Chọn bên tiếp nhận sau khi hàng tới cảng',
      focus: {cameroon:'Khi tự bố trí xe lấy tại Douala, xác nhận nơi giải phóng rồi mới đặt xe. Với giao Yaoundé hoặc thành phố khác, ghi địa chỉ và giờ kiểm đếm pallet. Tuyến ngoài Cameroon cần đánh giá riêng.'},
      photosTitle: 'Ảnh tham khảo chuẩn bị hàng bổ sung và nhận kho',
      photoNote: 'Ảnh từ chuyến khác minh họa xếp, đánh dấu và chuyển hàng giữa xe.',
      photos: {
        'ru-container-origin':{alt:'Xe nâng ở cửa container đã có hàng',caption:'Chừa lối tiếp cận pallet khi mở cửa',detail:'Gửi thứ tự pallet cần dỡ cho cả đội đóng hàng và đội đầu nhận.'},
        'tm-staged-cargo':{alt:'Thùng gỗ và carton tại khu chờ có mái',caption:'Dán nhãn nhìn được khi hàng chờ',detail:'Ghi số đơn và mã thùng bên ngoài trước khi đưa kiện vào khu chờ.'},
        'ru-unloading-reference':{alt:'Nhân viên chuyển kiện giữa container và xe thùng',caption:'Chỉ định người đếm khi đổi xe',detail:'Đội chuyển hàng đối chiếu với phiếu đóng gói và ghi hư hỏng trước khi xe tiếp theo rời đi.'},
      },
      heading: 'Tính ngược từ ngày kho bắt đầu xuất hàng',
      checks: [
        ['Xếp lịch lấy theo ngày sẵn hàng của từng xưởng','Gom tên xưởng, địa chỉ, ngày sẵn và số pallet vào một bảng. Đánh dấu hàng sắp hết trước rồi hỏi chi phí và ngày vào kho nếu cần gửi tách.'],
        ['Đặt xe trùng ngày hàng được giải phóng','Chốt vị trí lấy và người xác nhận. Thống nhất bên đặt xe và trả phí nâng hạ hoặc lưu khi chờ. Với nguyên container, kiểm nơi trả vỏ.'],
        ['Tách chi phí tới lúc kiểm nhận','Ghi địa chỉ, giờ nhận và cỡ xe tối đa vào được cửa dỡ. Tách phí xe, chờ, chuyển và dỡ. Chỉ định người ký sau khi đếm pallet.'],
      ],
      scenarios: [
        {label:'Hỏi giá tự bố trí xe lấy tại Douala',destination:'Cameroon · tự nhận Douala',notes:'Tính phương án để người nhận bố trí xe lấy ở Douala. Ghi điểm giải phóng hàng, lịch hẹn, nâng hạ và nơi trả vỏ nếu có.'},
        {label:'Hỏi giao tới kho tại Cameroon',destination:'Cameroon · giao kho theo địa chỉ',notes:'Tính tới địa chỉ thực và giờ kho nhận. Tách nhận sau khi giải phóng, cước xe, chờ, chuyển tải và dỡ.'},
      ],
    },
  },
  'central-america': {
    name: 'Trung Mỹ',
    title: 'Vận chuyển từ Trung Quốc đến Trung Mỹ cho đơn bán lẻ',
    subtitle: 'Với lô đầu tới Panama hoặc Costa Rica, dùng ngày kho nhận để so chuyến tàu, cảng dỡ và xe chặng cuối.',
    description: 'Hỏi cước Trung Quốc – Panama, Costa Rica và Guatemala. So cảng, ngày lấy hàng, cước biển và phí xe tới kho.',
    diagram: 'So tuyến Thái Bình Dương và Caribe từ địa chỉ nhận. Kiểm cảng nối chuyến và chặng qua biên giới riêng với hành trình biển chính.',
    port: 'Balboa / Caldera / Moín',
    countries: {panama:'Panama','costa-rica':'Costa Rica',guatemala:'Guatemala'},
    text: {
      network: 'So cảng theo địa chỉ giao lô đầu',
      routes: 'Chọn nước đến theo lịch nhận của người mua',
      focus: {
        panama:'Hỏi nhà ga dỡ, điểm giải phóng và phí xe đến địa chỉ người mua. Nếu Panama xuất hiện ở chặng nối, xác nhận cảng dỡ thật trước khi tính xe.',
        'costa-rica':'Dùng cùng địa chỉ và lịch nhận khi so Caldera với Moín. Xin ngày có thể lấy và thời gian chạy đường bộ từ từng cảng.',
        guatemala:'So lấy ở Puerto Quetzal với giao kho Guatemala City trên cùng dữ liệu hàng và ngày cần nhận.',
      },
      photosTitle: 'Ảnh chuẩn bị và nhận lô hàng bán lẻ',
      photoNote: 'Ảnh đóng container và kiểm nhận từ chuyến khác, dùng để tham khảo công việc trước khi xuất và sau khi về kho.',
      photos: {
        'ph-container-loading':{alt:'Hàng bọc màng trong container mở có xe nâng bên cạnh',caption:'Kiểm kiện nào kịp hạn đóng hàng',detail:'Dùng ngày sẵn hàng do xưởng xác nhận, đánh dấu kiện còn chờ người mua duyệt.'},
        'ar-consolidation':{alt:'Các thùng khác cỡ xếp trong container',caption:'Tách kiện trưng bày khỏi kiện bổ sung tồn',detail:'Nếu cần trưng bày trước, ghi mã kiện phải giữ lại cho người mua lúc kho nhận.'},
        'ph-receiving-check':{alt:'Nhân viên kiểm thùng cạnh cân sàn',caption:'Đối chiếu nhập kho với đơn đặt',detail:'Báo số kiện cần nhận và người ghi hàng thiếu trước khi phân phối.'},
      },
      heading: 'Giao lô đầu kịp ngày khai trương hoặc chương trình bán hàng',
      checks: [
        ['Hỏi ngày muộn nhất kho nhận','Xin hạn nhận, địa chỉ và cách hẹn. Nếu kho dùng số đơn để đặt lịch, gửi số đơn và ngày dự phòng khi hàng đi trễ.'],
        ['Tách ngày dỡ, ngày lấy và ngày vào kho','Hỏi ngày dự kiến dỡ ở cảng, khoảng giờ lấy và thời gian chạy xe riêng. Chỉ định bên báo kho nếu lịch đổi.'],
        ['Chỉ định người nhập khẩu và người ký nhận','Gửi mẫu nhãn và số lượng mỗi thùng. Nếu cần một phần trước, xin giá tách chuyến rồi so tổng chi phí cả đơn.'],
      ],
      scenarios: [
        {label:'Hỏi giao lô đầu tại Panama',destination:'Panama · giao lô đầu cho cửa hàng',notes:'Tính từ Trung Quốc đến nơi mua tại Panama. Ghi nhà ga dỡ, ngày có thể lấy và phí xe theo lịch kho.'},
        {label:'So cước giao kho tại Costa Rica',destination:'Costa Rica · giao lô đầu tới kho',notes:'So Caldera và Moín tới cùng một địa chỉ. Tách phí lấy tại nhà ga, xe và ngày giờ kho nhận được.'},
      ],
    },
  },
} as const;
export type VietnameseCentralRegion = keyof typeof vietnameseCentralRegions;
