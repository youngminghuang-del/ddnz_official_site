export const vietnameseUsRoutes = {
  heading:'Chọn cảng dỡ và điểm giao tại Mỹ',
  ask:'Hỏi giá đi',
  comparison:'So chuyến đi thẳng và chuyến nối tàu',
  modes:[
    ['Tàu đi thẳng','Container đi trên cùng một tàu dù ghé cảng khác. So ngày đi, nhà ga dỡ và ngày đến.'],
    ['Nối tàu','Container chuyển sang tàu khác. Hỏi cảng nối, chuyến sau và phương án nếu lỡ chuyến nối.'],
  ],
  routes:{
    west:['Bờ Tây','Los Angeles và Long Beach','So hai cảng theo đúng nhà ga. Nếu giao Nam California, tách phí lấy container, rơ-moóc, dỡ và trả vỏ.'],
    east:['Bờ Đông','New York / New Jersey và Savannah','Dùng cùng mã ZIP và phạm vi giao để so chuyến, lấy container và xe tới kho từ mỗi cảng.'],
    gulf:['Bờ Vịnh Mexico','Houston','Với hàng đi Texas, ghi nhà ga Houston và mã ZIP. Kiểm phí cảng, kéo container và trả vỏ.'],
    inland:['Giao tiếp vào nội địa','Ví dụ Chicago','So tàu hỏa nối xe với xe từ cảng. Ghi ga cuối, ZIP kho, điểm làm thủ tục và bên phụ trách từng chặng.'],
  },
  preference:'Phương án chuyến tàu cần hỏi giá',
  compareBoth:'So cả hai nếu có chuyến',
};

export const vietnameseUsEvidence = {
  photoCredits:'Nguồn ảnh minh họa',
  photos:{
    customs:['Nhân viên CBP và người vận hành máy quét tại cảng Philadelphia','Ví dụ kiểm tra container không mở tại Packer Avenue Marine Terminal, Philadelphia, năm 2024'],
    terminal:['Cẩu chuyển container giữa tàu và xe ở Los Angeles','Xếp dỡ container tại cảng Los Angeles năm 2021'],
    rail:['Cẩu chuyển container lên toa tại Long Beach','Chuyển container từ tàu biển sang đường sắt tại Long Beach, khoảng năm 2005–2006'],
  },
};
