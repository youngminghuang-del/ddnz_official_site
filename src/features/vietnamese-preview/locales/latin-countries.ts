import type { ThaiLatinCountry } from '../../freight/latinCountriesThai';

type LatinCountryCopy = {
  name:string; port:string; title:string; intro:string; routes:readonly (readonly [string,string])[];
  badge:string; customs:readonly string[]; preparation:string; arrival:string;
};

export const vietnameseLatinCountries:Record<ThaiLatinCountry,LatinCountryCopy> = {
  ecuador:{
    name:'Ecuador',port:'Guayaquil',title:'Vận chuyển từ Trung Quốc đến Ecuador và giao kho ở Guayaquil hoặc Quito',
    intro:'So container qua Guayaquil và Posorja rồi hỏi giá xe tới kho ở Guayaquil hoặc Quito. Gửi nhà nhập khẩu, bến và địa chỉ thực tế.',
    routes:[['Guayaquil','Số tham khảo lấy theo Guayaquil. Xác nhận bến và ngày lấy khỏi cảng.'],['Posorja','Xin lịch, bến, phí lấy và xe đến kho riêng với phương án Guayaquil.']],
    badge:'ECUAPASS · DAI',
    customs:['Kiểm đăng ký nhập khẩu, đại lý có quyền, mã và giấy phép trước khi đóng.','Khai DAI qua ECUAPASS với hóa đơn, vận đơn và hồ sơ xuất xứ hoặc quản lý theo hàng.','Chốt bên nộp thuế, nhận lệnh giải phóng và hẹn xe. Tách lịch kho, công dỡ và trả vỏ.'],
    preparation:'Với máy bán hàng tự động hoặc máy công nghiệp, xin phiếu đóng gói theo xưởng, mã máy và kiện. So kích thước, trọng lượng và tổng số, xác định bên xuất khẩu rồi gửi bộ dự thảo cho nhà nhập khẩu.',
    arrival:'Gửi thành phố lấy tại Trung Quốc, cỡ kiện, ngày sẵn và địa chỉ kho tại Guayaquil hoặc Quito. Ghi rõ có cần giá kèm thuế, phí dỡ và trả vỏ không.',
  },
  'dominican-republic':{
    name:'Cộng hòa Dominica',port:'Caucedo',title:'Vận chuyển từ Trung Quốc đến Cộng hòa Dominica qua Caucedo',
    intro:'So cước nguyên container tới Caucedo và xe tới Santo Domingo. Xác nhận giấy tờ người nhận và nơi bàn giao trước khi xưởng giao container.',
    routes:[['Tàu đi thẳng từ Diêm Điền','Xin chuyến và bến Caucedo trên xác nhận đặt chỗ.'],['Nối tàu qua Kingston hoặc Panama','Xác nhận chuyến nối, thời gian chờ và điều kiện nếu lỡ chuyến.']],
    badge:'SIGA · DUA',
    customs:['Chốt bên nhập và tra giấy phép mặt hàng qua VUCE-RD trước khi gửi.','Bên khai lập DUA qua SIGA và so hóa đơn, vận đơn với hàng.','Xác nhận thanh toán và giải phóng trước khi hẹn lấy. Tách xe, dỡ và trả vỏ.'],
    preparation:'Trước khi niêm phong, đếm thùng và pallet, ghi trọng lượng cả bì và số niêm phong. Đối chiếu tên pháp lý của bên nhận trên hóa đơn và vận đơn dự thảo.',
    arrival:'Gửi địa chỉ lấy tại Trung Quốc, cỡ container, trọng lượng thực, nhà nhập khẩu và địa chỉ Santo Domingo. Tách phí lấy, chờ, dỡ và trả vỏ.',
  },
  mexico:{
    name:'Mexico',port:'Manzanillo / Lázaro Cárdenas',title:'Vận chuyển từ Trung Quốc đến Mexico qua cảng và giao kho',
    intro:'Chọn cảng theo địa chỉ kho Mexico, so hàng nguyên container với hàng lẻ và tách cước chính, thông quan cùng xe chặng cuối.',
    routes:[['Nguyên container từ Trung Quốc','So cảng dỡ với cùng loại container, trọng lượng, mã bưu chính và ngày sẵn.'],['Hàng lẻ cho hàng tồn nhiều loại','Kiểm kho rút, phí xử lý đầu đến và thời gian chờ trước khi lấy.']],
    badge:'Nhà nhập khẩu · Đại lý hải quan',
    customs:['Chốt nhà nhập khẩu và người khai, kiểm đăng ký và quyền nhập loại hàng.','So mã, nước xuất xứ và yêu cầu nhãn hoặc tiêu chuẩn theo hàng.','Tách giải phóng, xe lấy, mở container, thủ tục và thuế.'],
    preparation:'Tách tên, mã, kích thước và trọng lượng sau đóng, trị giá và xưởng trên bảng gom. Nhà nhập khẩu kiểm hồ sơ và yêu cầu hàng trước khi đặt.',
    arrival:'Gửi thành phố, mã bưu chính, giờ nhận và giới hạn xe. Ghi có cần xe nâng, nhân công dỡ hay người mua tự lấy.',
  },
  brazil:{
    name:'Brazil',port:'Santos',title:'Vận chuyển từ Trung Quốc đến Brazil qua Santos hoặc São Paulo',
    intro:'So hàng nguyên container và hàng lẻ qua Santos với hàng không qua São Paulo. Xin giá theo địa chỉ, bên làm thủ tục và phương án dỡ.',
    routes:[['Đường biển tới Santos','So giá theo container hoặc thể tích và trọng lượng. Tách phí giải phóng, cảng và xe nội địa.'],['Hàng không qua São Paulo','Với mẫu hoặc phụ tùng, so trọng lượng tính cước, thời gian giải phóng và xe nối.']],
    badge:'Nhà nhập khẩu · NCM',
    customs:['Chỉ định nhà nhập khẩu và đại lý kiểm dữ liệu trước khi gửi.','Kiểm NCM, trị giá và hồ sơ hoặc giấy phép theo hàng.','Chốt giải phóng từ hải quan và cảng trước khi gọi xe; tách thuế, lưu và dỡ.'],
    preparation:'Với máy móc, kiểm mã, nguồn điện, phụ kiện, kích thước kiện, trọng lượng và thiết bị nâng. Khi gom, lập bảng riêng theo xưởng.',
    arrival:'Gửi địa chỉ, người nhận, giờ mở và đường xe vào. Chốt điểm trả vỏ và xin riêng phí chuyển cảng, xe liên bang hoặc điểm giao hạn chế.',
  },
  chile:{
    name:'Chile',port:'San Antonio',title:'Vận chuyển từ Trung Quốc đến Chile qua San Antonio',
    intro:'Lập tuyến qua San Antonio và giao Santiago theo giờ nhận thực tế. So nguyên container và hàng lẻ trên cùng địa chỉ.',
    routes:[['Nhận tại San Antonio','Xin thời gian tàu, bến hoặc kho rút, nơi giải phóng và phí lấy.'],['Giao Santiago hoặc công trình','Tách xe, phí chờ và dỡ. Gửi lịch lắp và tách báo giá nếu gửi phụ tùng trước.']],
    badge:'Nhà nhập khẩu · Thông tin hàng',
    customs:['Chốt bên nhập và đại lý cho người nhận đã chọn.','So mã, hóa đơn, phiếu đóng gói và vận đơn với loại và số hàng.','Xác định bên thông quan, nộp thuế, hẹn lấy và giao cuối trong phạm vi giá.'],
    preparation:'Với thiết bị bếp hoặc máy, lập danh sách mã, điện, kiện và trọng lượng. Kiểm phụ tùng và chỗ dỡ theo lịch lắp.',
    arrival:'Xin phương án từ cảng đến địa chỉ, nêu đường xe vào, kích thước kiện, bên đặt xe nâng và ngày nhận.',
  },
  argentina:{
    name:'Argentina',port:'Buenos Aires',title:'Vận chuyển từ Trung Quốc đến Argentina qua Buenos Aires',
    intro:'So tuyến tới Buenos Aires. Tách mẫu hoặc phụ tùng gấp khỏi đơn hàng chính, xác nhận bên nhập và địa điểm giao trước khi đặt.',
    routes:[['Đơn chính đi đường biển','So FCL và LCL theo kích thước, trọng lượng, ngày sẵn và giờ kho nhận.'],['Mẫu hoặc phụ tùng gấp','Nêu kiện và hạn nhận riêng rồi hỏi cước bay cùng phí nhận đầu đến cho lô đó.']],
    badge:'Nhà nhập khẩu · Mã hàng',
    customs:['Xác định bên chịu trách nhiệm nhập và chuyển danh sách thực cho đại lý.','So mã, trị giá, tên người nhận và hồ sơ của đơn chính riêng với mẫu.','Xác nhận thời điểm giải phóng và đơn vị đặt xe trước khi lấy cảng hoặc kho.'],
    preparation:'Kiểm kích thước kiện, thiết bị nâng, mã máy, phụ kiện và phụ tùng trước khi gom nhiều xưởng. Gửi ngày sẵn theo từng nhà cung cấp.',
    arrival:'Gửi nơi nhận tại Buenos Aires, lịch xe và thiết bị dỡ. Xin giá tách cảng, xe và trả vỏ.',
  },
};
