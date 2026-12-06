import type { ThaiGulfCountry } from '../../freight/gulfCountriesThai';

type GulfCountryCopy = {
  name:string;port:string;city:string;title:string;intro:string;prep:string;compliance:string;delivery:string;
  modes:readonly (readonly [string,string])[];
  faq:readonly (readonly [string,string])[];
};

export const vietnameseGulfCountries: Record<ThaiGulfCountry,GulfCountryCopy> = {
  'saudi-arabia': {
    name:'Ả Rập Xê Út',port:'Jeddah / Dammam',city:'Riyadh',title:'Vận chuyển từ Trung Quốc đến Ả Rập Xê Út và giao tới Riyadh',
    intro:'So tuyến Jeddah và Dammam rồi tính xe tới kho hoặc công trình ở Riyadh. Gửi thông tin hàng, nhà nhập khẩu và giờ nhận để so giá.',
    prep:'Tách thiết bị bếp hoặc cửa hàng theo mã, điện áp, kích thước kiện, phụ tùng và ngày sẵn. Bên nhận kiểm hồ sơ theo hàng và lịch lắp.',
    compliance:'Nhà nhập khẩu kiểm thông tin theo mặt hàng trên SABER và thống nhất với đại lý ai làm chứng nhận trước khi đóng container. So hóa đơn, phiếu đóng gói, vận đơn và xuất xứ với hàng thực.',
    delivery:'Gửi vị trí công trình, điều kiện xe vào, cao độ và cách dỡ. Tách ngày tàu đến, ngày giải phóng và lịch vào lắp. Tính phí xe và chờ theo bến thực.',
    modes:[['Đường biển qua Jeddah hoặc Dammam','Xin lịch và phí xe từ hai cảng với cùng ngày và địa chỉ.'],['Hàng không cho thiết bị khai trương hoặc phụ tùng gấp','Tách món cần sớm và khai pin, chất lỏng hoặc hàng cần kiểm điều kiện nhận.']],
    faq:[['Giá tới Jeddah có gồm giao Riyadh không?','Kiểm điểm kết thúc trên báo giá và xin riêng phí xe, dỡ và chờ theo địa chỉ.'],['Có thể gửi trước thiết bị cần lắp không?','Gửi món cần có trước, hạn nhận, kích thước và trọng lượng để so gửi gấp với chuyến chính.']],
  },
  uae: {
    name:'Các Tiểu vương quốc Ả Rập Thống nhất',port:'Jebel Ali',city:'Dubai / Abu Dhabi',title:'Vận chuyển từ Trung Quốc đến UAE, nhận tại cảng hoặc kho',
    intro:'Chọn FCL hoặc LCL đến Dubai, Abu Dhabi hay địa chỉ cụ thể. Tách phương án nhận tại cảng với giao kho và nêu rõ hàng có tiếp tục tới nước khác không.',
    prep:'Tách địa điểm, ngày sẵn, số kiện và cách đóng theo xưởng. Chốt việc kiểm hoặc đóng lại trước khi xếp.',
    compliance:'Bên nhập kiểm luồng nhập nội địa, khu thương mại tự do hoặc chuyển tiếp. Chốt bên khai, giấy phép theo hàng và cách giải phóng ở bến thực tế.',
    delivery:'Ghi cảng, bên nhận lịch, đội mở container và người kiểm đếm. Gửi kích thước, xe nâng, ô dỡ và người ký nhập kho.',
    modes:[['Đến Jebel Ali','Tách cước tới cảng, phí giải phóng, hồ sơ, bên khai và xe lấy.'],['Giao kho hoặc chuyển tiếp','Dùng địa chỉ, giờ dỡ và báo giá riêng cho giao nội địa với chuyển máy bay hoặc xe.']],
    faq:[['Có thể chuyển từ Dubai sang quốc gia khác không?','Gửi thành phố cuối và tình trạng hàng để kiểm cảng cùng thủ tục chuyển tiếp phù hợp.'],['Kho cần chuẩn bị gì khi mở container?','Chốt giờ, xe nâng, chỗ dỡ và bên kiểm đếm, ghi tình trạng trước khi ký nhận.']],
  },
  kuwait: {
    name:'Kuwait',port:'Shuwaikh / Shuaiba',city:'Kuwait City',title:'Vận chuyển đường biển từ Trung Quốc đến Kuwait và giao kho',
    intro:'Ghi rõ giao kho trung tâm hay nhiều chi nhánh tại Kuwait. So thời gian và phí xe theo bến dỡ thực tế.',
    prep:'Ghi mã chi nhánh hoặc điểm giao trên kiện theo đơn. Khi gom nhiều xưởng, lập bảng theo nhà gửi và mã điểm đến.',
    compliance:'Kiểm người nhận, nhà nhập khẩu và hồ sơ theo hàng với đại lý. Xác nhận tên người nhận trên hóa đơn và vận đơn.',
    delivery:'Tách giao kho trung tâm, phân phối nhiều điểm và phí chờ tại từng chi nhánh. Xác nhận giờ và cách dỡ ở cửa hàng trước khi đặt xe.',
    modes:[['Đường biển nguyên container hoặc hàng lẻ','Dùng cùng địa chỉ và ngày sẵn để so Shuwaikh với Shuaiba.'],['Giao từng chi nhánh hoặc gửi mẫu gấp','Tách giờ nhận từng nơi và cho biết hạn mẫu phải đến.']],
    faq:[['Có thể báo giá nhiều chi nhánh trong một yêu cầu không?','Gửi địa chỉ, số kiện và giờ nhận tại mỗi nơi để tách phí xe và phí chờ.'],['Điểm nhận cần xe nâng không?','Gửi trọng lượng kiện lớn nhất, lối vào và bên chuẩn bị thiết bị trước khi đặt xe.']],
  },
  bahrain: {
    name:'Bahrain',port:'Khalifa Bin Salman',city:'Manama',title:'Vận chuyển từ Trung Quốc đến Bahrain qua cảng hoặc giao công trình',
    intro:'So giá theo điểm nhận ở Manama hay thành phố khác. Tách giao cửa hàng, giao kho và giao công trình để tính đúng phí xe, phí dỡ.',
    prep:'Ghi mã và số lượng theo điểm nhận. Tách món cần lắp trước và nêu nhu cầu xe nâng, dốc hoặc đội dỡ.',
    compliance:'Chốt nhà nhập, bên khai và hồ sơ theo hàng trước khi đặt. Nhờ đại lý kiểm mã, trị giá và yêu cầu theo lô.',
    delivery:'Gửi bến, người nhận, giờ và đường xe vào. Tách dỡ tại công trình, đưa vào tòa nhà và lắp đặt.',
    modes:[['Nguyên container hoặc hàng lẻ','So chuyến qua Khalifa Bin Salman theo ngày có hàng và chi phí bến.'],['Xe đến cửa hàng hoặc công trình','Kiểm chỗ đỗ, giờ nhận và điều kiện dỡ tại từng điểm.']],
    faq:[['Giá giao công trình có bao gồm lắp không?','Tách dỡ, đưa vào trong và lắp thành từng phần của báo giá.'],['Xưởng chưa đủ hàng có thể hỏi giá chưa?','Gửi mã, lượng, ngày sẵn và phần còn thiếu để so gom một chuyến với chia chuyến.']],
  },
  qatar: {
    name:'Qatar',port:'Hamad',city:'Doha',title:'Vận chuyển từ Trung Quốc đến Qatar và gom hàng nhiều xưởng',
    intro:'Gộp đơn của các xưởng, lịch lấy và địa chỉ Qatar vào cùng bản yêu cầu để so phí gom, vận chuyển và nhận kho ở Doha.',
    prep:'Ghi số đơn, mặt hàng, nhãn kiện, số lượng dự kiến, ngày sẵn và địa chỉ xưởng. Kiểm số vào kho và kiện thiếu trước khi nhập cùng lô.',
    compliance:'Kiểm mã nhà nhập khẩu và bên khai qua Al Nadeeb. Tách loại hàng trong phiếu đóng gói và hẹn xe từ Hamad theo trạng thái giải phóng.',
    delivery:'Tách phí lấy xưởng, kiểm, đóng lại, cước, phí bến, thủ tục, thuế, xe và bảo hiểm. Xác định bên chịu từng khoản.',
    modes:[['Gom và gửi hàng lẻ','Kiểm kích thước, trọng lượng và khả năng xếp chồng sau đóng lại. So thể tích với phí rút ở đầu đến.'],['Gửi trước phụ kiện cần lắp','Hỏi giá gửi mẫu hoặc phụ kiện theo ngày cần, mã, kích thước và vật liệu để kiểm chuyến.']],
    faq:[['Có thể gom từ nhiều cửa hàng 1688 không?','Gửi địa chỉ, ngày sẵn và quy cách đóng từng nơi. Thống nhất ký mã kiện và mặt hàng sẽ gom.'],['Kiểm nhận thùng có bao gồm đếm từng chiếc không?','Nêu mức kiểm cần. Mở thùng, đếm sản phẩm và thử chức năng là những hạng mục riêng.']],
  },
  oman: {
    name:'Oman',port:'Sohar',city:'Muscat',title:'Vận chuyển từ Trung Quốc đến Oman qua Sohar và giao công trình',
    intro:'Lập phương án gửi thiết bị cỡ lớn theo kích thước sau đóng, điểm nâng và đường vào tại Oman. So cách xếp ở Trung Quốc với cách dỡ tại nơi nhận.',
    prep:'Với sáu bàn bi-a và phụ kiện từ Quảng Châu, xin danh sách kiện theo thân bàn, phụ tùng và phụ kiện. Ghi trọng lượng, điểm nâng và giới hạn xếp.',
    compliance:'So Sohar theo địa chỉ cuối. Nhà nhập khẩu kiểm hồ sơ Bayan gồm hóa đơn, xuất xứ, chứng từ xuất và giấy phép nếu áp dụng.',
    delivery:'Gửi nơi xe có thể tới, thiết bị nâng, độ rộng cửa, cao độ và bên kiểm nhận. Tách phí dỡ, đưa vào nhà, mở kiện và lắp.',
    modes:[['Chọn nguyên container hoặc hàng lẻ theo kích thước kiện','Kiểm xếp chồng, chiều dài kiện lớn nhất, thiết bị nâng và phí nhận trước khi chọn container.'],['Lô gấp hoặc kiện quá khổ','Gửi kiện dài và nặng nhất, hạn nhận và lối vào để hãng vận chuyển kiểm cách thực hiện.']],
    faq:[['Sáu bàn bi-a có vừa một container không?','Dùng số kiện thực tế, kích thước ngoài, trọng lượng và điều kiện xếp để tính sơ đồ.'],['Cần khai gì về kiện gỗ?','Kiểm tấm đệm, chằng, độ ẩm và điểm nâng. Xác nhận quy định nhập vật liệu đóng gói với bên nhập.']],
  },
};
