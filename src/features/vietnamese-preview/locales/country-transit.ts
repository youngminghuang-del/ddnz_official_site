export const vietnameseTransitUi = {
  title:'Thời gian vận chuyển và kế hoạch nhận',
  intro:'So khoảng tham khảo trên từng tuyến rồi xác nhận ngày đi và nơi bàn giao cho lô hàng.',
  method:'Phạm vi và nguồn tham khảo',
  preparation:'Chuẩn bị xếp và nhận hàng',
  methodText:'Khoảng FCL theo hồ sơ tổng hợp các trường thời gian có dữ liệu quý IV/2026 theo cảng và chuyến. Các khoảng còn lại lấy từ tham khảo đã công bố hoặc kế hoạch khu vực, cần xác nhận với Heaven Born.',
  stages:'Tính thêm thời gian chờ xưởng, lấy, chờ đi, thông quan và xe cuối theo phạm vi. Mốc đến cảng hay ga chỉ tính đến điểm đó.',
  scopes:{
    'ocean-records':'Khoảng chặng biển trong hồ sơ. Tách lấy hàng, thông quan và xe cuối.',
    'ocean-public':'Số tham khảo theo tuyến biển đã công bố. Đối chiếu riêng với hồ sơ FCL.',
    lcl:'Tham khảo LCL. Hạn kho, gom và giải phóng ảnh hưởng ngày nhận.',
    'lcl-planning':'Tham khảo LCL khu vực. Chốt kho gom, hạn nhận và nơi giải phóng.',
    air:'Tham khảo hàng không. Kiểm chuyến nối, xử lý sân bay, thông quan và giao cuối.',
    'air-planning':'Tham khảo hàng không khu vực. Chốt sân bay, tuyến và phạm vi xử lý.',
    road:'Tham khảo xe. Cửa khẩu, sang tải, thông quan và điều kiện giao ảnh hưởng thời gian.',
    'road-documents':'Tham khảo xe và hồ sơ. Xác nhận cửa khẩu và kho bàn giao.',
    corridor:'Các hành lang có thời gian khác nhau. Kiểm điều kiện cửa khẩu và mùa.',
    rail:'Tham khảo tàu. Tính thời gian gom, chờ chuyến, chuyển khổ ray và xe nối.',
    warehouse:'Tính từ lúc rời kho Trung Quốc đến kho cuối. Tách nhận và gom trước khi đi.',
    'road-planning':'Tham khảo xe theo tuyến. Chốt nơi đi, xe riêng hoặc ghép và nơi giao.',
    'lcl-door-public':'Khoảng tham khảo LCL đến địa chỉ, gồm xử lý và giao. Xác nhận phạm vi trên báo giá.',
    'lcl-march-2026':'Dữ liệu LCL công bố tháng 3/2026. Chốt hạn kho, gom và giải phóng theo chuyến cần.',
    'air-march-2026':'Dữ liệu hàng không công bố tháng 3/2026. Chốt chặng nối, phí sân bay, thông quan và giao cuối theo lô.',
  },
  modes:{rail:'Đường sắt',road:'Đường bộ','road-full':'Xe nguyên chuyến','road-shared':'Xe ghép'},
  source:'Tham khảo tuyến',
};

export const vietnameseTransitTable = [
  'Thời gian vận chuyển và nhận hàng','Phương thức và tuyến','Khoảng tham khảo','Phạm vi đối chiếu',
  'Hỏi về tuyến này','Đường biển FCL','Đường biển LCL','Hàng không','ngày',
];
