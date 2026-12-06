export const freightPath = '/vi/shipping-from-china-to-vietnam/';
export const quotePath = '/vi/get-a-quote/';
export const freightTitle = 'Vận chuyển hàng từ Trung Quốc về Việt Nam';
export const freightDescription = 'So sánh vận tải đường biển FCL, LCL và đường hàng không từ Trung Quốc về Việt Nam. Yêu cầu báo giá đến cảng Cát Lái, sân bay hoặc kho nhận hàng.';
export const modes = [
  { id: 'fcl', title: 'Hàng nguyên container (FCL)', text: 'Phù hợp với lô hàng đủ đóng riêng một container. Gửi loại container, cảng xếp, ngày hàng sẵn sàng và yêu cầu trả container rỗng.', destination: 'Cảng Cát Lái, TP. Hồ Chí Minh' },
  { id: 'lcl', title: 'Hàng lẻ đường biển (LCL)', text: 'Phù hợp khi cần ghép hàng từ một hoặc nhiều nhà cung cấp. Gửi số kiện, kích thước, tổng trọng lượng và thể tích để đối chiếu cước và phí kho hàng lẻ.', destination: 'Kho hàng lẻ tại TP. Hồ Chí Minh' },
  { id: 'air', title: 'Vận tải hàng không', text: 'Dành cho hàng mẫu và lô bổ sung gấp. Gửi kích thước từng kiện và thông tin về pin, chất lỏng hoặc từ tính để kiểm tra điều kiện nhận vận chuyển.', destination: 'Sân bay Tân Sơn Nhất (SGN)' },
] as const;
export const scopes = [
  { id: 'port', title: 'Nhận hàng tại cảng hoặc sân bay' },
  { id: 'door', title: 'Giao đến kho hoặc nhà máy' },
] as const;
export const chapters = [
  ['routes', 'Phương thức vận chuyển'],
  ['arrival', 'Nhận hàng tại Việt Nam'],
  ['documents', 'Chứng từ nhập khẩu'],
  ['cost', 'Yêu cầu báo giá'],
] as const;
export const documents = [
  ['Hóa đơn thương mại', 'Đối chiếu người bán, người mua, mô tả hàng, số lượng, trị giá và loại tiền.'],
  ['Phiếu đóng gói', 'Ghi số kiện, kích thước, trọng lượng cả bì và ký mã hiệu để đối chiếu tại kho hoặc cảng.'],
  ['Vận đơn và tờ khai', 'Đối chiếu người nhận trên vận đơn. Xác nhận ai khai trên VNACCS và gửi hồ sơ xuất xứ hoặc giấy phép nếu lô hàng yêu cầu.'],
] as const;
export const photos = [
  ['labelled-carton-959.webp', 'Đối chiếu nhãn và số kiện tại kho ở Trung Quốc'],
  ['fcl-loading-960.webp', 'Xếp hàng vào container trước khi xuất khẩu'],
  ['loaded-container-960.webp', 'Kiểm tra hàng sau khi xếp container'],
] as const;
