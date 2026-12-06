type ContentLink = readonly [label: string, path: string];
type Photo = readonly [path: string, caption: string];
type Point = readonly [title: string, detail: string];
export type ContentSection = {
  title: string;
  text?: string;
  points?: readonly Point[];
  links?: readonly ContentLink[];
  photo?: Photo;
};
type SitePage = {
  title: string;
  description: string;
  crumb: string;
  kind: 'CollectionPage' | 'AboutPage' | 'WebPage';
  photo?: Photo;
  parent?: string;
  sections: readonly ContentSection[];
  quote?: { source: string; leadGoal: string; label?: string };
};

export const sourcingPath = '/vi/sourcing-services/';
export const productsPath = '/vi/products/';
export const homePath = '/vi/';
export const workflowPath = '/vi/how-we-work/';
export const aboutPath = '/vi/about/';
export const insightsPath = '/vi/insights/';
export const seaPath = '/vi/services/sea-freight/';
export const airPath = '/vi/services/air-freight/';
export const lclPath = '/vi/services/lcl-shipping-from-china/';
export const fbaPath = '/vi/services/amazon-fba/';
export const warehousePath = '/vi/services/warehouse-services/';
export const specialCargoPath = '/vi/services/dangerous-goods-shipping-from-china/';
export const supplierPath = sourcingPath + 'supplier-search/';
export const inspectionPath = sourcingPath + 'inspection-quality-control/';
export const consolidationPath = sourcingPath + 'consolidation-export/';

const fieldPhoto = (filename: string, caption: string): Photo => ['/media/sourcing-overview/' + filename, caption];

const services = {
  supplier: ['Tìm và đối chiếu nhà sản xuất', supplierPath],
  inspection: ['Kiểm hàng trước khi xuất', inspectionPath],
  consolidation: ['Gom hàng và chuẩn bị xuất khẩu', consolidationPath],
} as const;

export const categories = [
  {
    id: 'commercial-kitchen-refrigeration',
    title: 'Thiết bị bếp công nghiệp và thiết bị lạnh',
    scope: 'Bếp, thiết bị sơ chế, tủ mát, tủ đông và máy làm đá.',
    details: 'Gửi thực đơn, sản lượng theo ca, nguồn điện và mặt bằng. Đối chiếu kích thước lắp đặt, công suất và phụ kiện đi kèm.',
    image: '/images/product-showcase/kitchen/kitchen-product-range-sanitized.webp',
    links: [['Xem thiết bị bếp', '/sourcing/commercial-kitchen-equipment-from-china/'], ['Xem thiết bị lạnh', '/refrigeration-equipment/']],
  },
  {
    id: 'audio-speakers',
    title: 'Loa và thiết bị âm thanh',
    scope: 'Loa kéo, loa karaoke, loa để bàn, tai nghe và mẫu đặt nhãn riêng.',
    details: 'Đối chiếu công suất, loa thành phần, thời lượng pin, kết nối và phụ kiện trong hộp trước khi duyệt mẫu.',
    image: '/images/product-showcase/index/audio-speakers-category.webp',
    links: [['Xem danh mục âm thanh', '/sourcing/audio-speakers-from-china/']],
  },
  {
    id: 'mobile-accessories',
    title: 'Phụ kiện điện thoại',
    scope: 'Ốp lưng, kính cường lực, dây đeo, cáp và củ sạc.',
    details: 'Lập danh sách theo mẫu máy, màu, số lượng mỗi mã và quy cách đóng gói để kiểm mẫu và đặt bổ sung.',
    image: '/images/product-showcase/mobile/family-phone-cases-v1.webp',
    links: [['Xem danh mục phụ kiện', '/sourcing/mobile-accessories-from-china/'], ['So sánh kính cường lực', '/screen-protectors/compare/']],
  },
  {
    id: 'outdoor-products',
    title: 'Thiết bị dã ngoại và nguồn điện di động',
    scope: 'Trạm điện di động, tấm pin mặt trời gập, tủ lạnh ô tô và máy lạnh di động.',
    details: 'Tính thời gian chạy theo mức tiêu thụ thực tế. Kiểm tra nguồn sạc, kích thước kiện và giấy tờ pin trước khi đặt vận chuyển.',
    image: '/images/product-showcase/index/outdoor-portable-energy-brand-neutral-v1.webp',
    links: [['Xem thiết bị dã ngoại', '/sourcing/outdoor-products-from-china/'], ['Tính nhu cầu nguồn điện', '/portable-power/selection-guide/']],
  },
  {
    id: 'food-processing-machinery',
    title: 'Máy chế biến thực phẩm',
    scope: 'Máy nhào và cán bột, máy sơ chế thịt, rau củ, đậu, gạo và trái cây.',
    details: 'Gửi nguyên liệu, sản lượng mỗi mẻ và thành phẩm cần đạt. So sánh động cơ, lưỡi cắt, điện áp và cách vệ sinh.',
    image: '/food-processing-media/spiral-mixer.webp',
    links: [['Xem máy và bộ thiết bị theo công việc', '/sourcing/food-processing-machinery-from-china/']],
  },
] as const;

export const sitePages: Readonly<Record<string, SitePage>> = {
  [homePath]: {
    title: 'Đặt sản xuất, mua sỉ và vận chuyển hàng từ Trung Quốc',
    description: 'DDNZ hỗ trợ chọn hàng, tìm nhà máy, kiểm hàng và gom hàng tại Trung Quốc. Trao đổi với Heaven Born về cước đến Cát Lái, Tân Sơn Nhất hoặc giao đến kho tại Việt Nam.',
    crumb: 'Trang chủ',
    kind: 'WebPage',
    photo: fieldPhoto('ddnz-team-960.webp', 'Đội ngũ DDNZ tại Trung Quốc'),
    sections: [
      { title: 'Chọn nhóm hàng theo nhu cầu kinh doanh', text: 'Tìm thiết bị cho cửa hàng, nhà phân phối hoặc dự án. Chuẩn bị danh sách mẫu, tiêu chí kỹ thuật và số lượng để so sánh báo giá cùng phạm vi.', links: [['Xem danh mục hàng và OEM', productsPath]] },
      { title: 'Tìm nguồn hàng và kiểm soát đơn mua', points: [
        ['Bắt đầu từ yêu cầu của bạn', 'Nếu chưa chốt nhà cung cấp, gửi thông số, số lượng và mẫu tham chiếu để làm rõ tiêu chí chọn xưởng.'],
        ['Đã có nhà cung cấp', 'Gửi thông tin đơn mua và ngày sẵn hàng để đánh giá phần kiểm hàng, gom hàng hoặc giao cho đơn vị vận chuyển.'],
      ], links: Object.values(services), photo: fieldPhoto('spec-discussion-720.webp', 'Trao đổi mẫu và thông số kỹ thuật tại Trung Quốc') },
      { title: 'Vận chuyển từ Trung Quốc về Việt Nam', text: 'So sánh hàng nguyên container (FCL), hàng lẻ đường biển (LCL) và hàng không. Xác định nhận tại cảng, sân bay hay giao tới kho. Heaven Born xác nhận lịch, chỗ và cước theo từng lô.', links: [['Xem tuyến Việt Nam', '/vi/shipping-from-china-to-vietnam/']], photo: fieldPhoto('fcl-loading-960.webp', 'Đóng hàng vào container tại đầu Trung Quốc') },
      { title: 'Theo dõi từ lúc duyệt mẫu đến khi bàn giao', text: 'Thống nhất mẫu được duyệt, lịch sản xuất, tiêu chí nghiệm thu và trách nhiệm tại từng điểm bàn giao trước khi hàng rời xưởng.', links: [['Xem quy trình làm việc', workflowPath], ['Tìm hiểu về DDNZ', aboutPath], ['Đọc bài viết và hướng dẫn', insightsPath]] },
    ],
    quote: { source: 'homepage_v2', leadGoal: 'Product Sourcing' },
  },
  [productsPath]: {
    title: 'Danh mục hàng mua sỉ và đặt sản xuất từ Trung Quốc',
    description: 'So sánh thiết bị bếp công nghiệp, thiết bị lạnh, loa, phụ kiện điện thoại, thiết bị dã ngoại và máy chế biến thực phẩm theo thông số, số lượng và điều kiện đặt hàng.',
    crumb: 'Sản phẩm và OEM',
    kind: 'CollectionPage',
    sections: [
      { title: 'Chuẩn bị yêu cầu mua hàng', points: [
        ['Mẫu và thông số', 'Cho biết mẫu hoặc cấu hình, ứng dụng thực tế, điện áp nếu có và yêu cầu nghiệm thu.'],
        ['Số lượng và bao bì', 'Gửi số lượng theo từng mã, nhu cầu in nhãn, quy cách thùng và kế hoạch đặt bổ sung.'],
        ['Chi phí theo từng khoản', 'Yêu cầu xác nhận riêng giá thiết bị, phụ kiện, đóng gói xuất khẩu, kiểm hàng, cước và phí ở đầu nhận.'],
      ], links: [['Dịch vụ tìm nguồn hàng', sourcingPath], ['Xem quy trình đặt hàng', workflowPath]] },
    ],
    quote: { source: 'products_index', leadGoal: 'Product Sourcing' },
  },
  [sourcingPath]: {
    title: 'Dịch vụ tìm nguồn hàng, kiểm hàng và gom hàng tại Trung Quốc',
    description: 'So sánh xưởng theo cùng thông số, duyệt mẫu, kiểm trước khi xuất hoặc gom đơn từ nhiều nhà cung cấp về một đầu mối bàn giao.',
    crumb: 'Dịch vụ tìm nguồn hàng',
    kind: 'CollectionPage',
    photo: fieldPhoto('spec-discussion-720.webp', 'Trao đổi yêu cầu sản phẩm và mẫu tại Trung Quốc'),
    sections: [
      { title: 'Chọn phần việc bạn cần', points: [
        ['Tìm nhà máy', 'So sánh tên pháp nhân, vai trò sản xuất, công đoạn thuê ngoài, giá theo số lượng và thời gian làm mẫu.'],
        ['Kiểm hàng', 'Gửi mẫu đã duyệt, danh sách cần kiểm và điều kiện xuất hàng. Thống nhất cách xử lý nếu phát hiện sai lệch.'],
        ['Gom hàng', 'Lập lịch nhận từ từng xưởng, đối chiếu số kiện, đóng gói và bàn giao theo phương thức vận chuyển đã chốt.'],
      ], links: Object.values(services) },
      { title: 'Mua cho cửa hàng hay cho dự án?', points: [
        ['Đặt theo mã để bán lẻ', 'Chốt số lượng theo mẫu, màu và bao bì; cùng nhà cung cấp kiểm tra mức tối thiểu và khả năng đặt bổ sung.'],
        ['Đặt thiết bị hoặc đặt sản xuất', 'Chốt thông số, mẫu đối chiếu, thay đổi được phép và tiêu chí kiểm trước khi xuất.'],
      ], links: [['Xem nhóm hàng và OEM', productsPath], ['Xem các bước làm việc', workflowPath]] },
      { title: 'So sánh báo giá trên cùng cơ sở', text: 'Dùng cùng cấu hình, số lượng và quy cách đóng gói khi hỏi nhiều xưởng. Lưu phiên bản báo giá, mẫu duyệt và các hạng mục tính riêng để đối chiếu lúc đặt hàng.' },
    ],
    quote: { source: 'sourcing_services', leadGoal: 'Product Sourcing' },
  },
  [supplierPath]: {
    title: 'Tìm nhà máy tại Trung Quốc và so sánh báo giá mua hàng',
    description: 'Xác minh pháp nhân, vai trò sản xuất, thông số, mức đặt tối thiểu và khả năng làm mẫu trước khi chọn xưởng cho đơn mua.',
    crumb: 'Tìm nhà máy',
    parent: sourcingPath,
    kind: 'WebPage',
    photo: fieldPhoto('kitchen-production-720.webp', 'Công đoạn sản xuất thiết bị bếp tại Trung Quốc'),
    sections: [
      { title: 'Gửi cùng một yêu cầu cho các xưởng', points: [
        ['Phạm vi đơn mua', 'Gửi thông số, bản vẽ hoặc mẫu tham chiếu, sản lượng dự kiến, quy cách đóng gói và hạn cần hàng.'],
        ['Vai trò và năng lực', 'Đối chiếu tên pháp nhân, địa điểm và công đoạn tự sản xuất. Hỏi rõ phần gia công ngoài và khả năng lặp lại mẫu.'],
        ['Các khoản trong báo giá', 'Yêu cầu tách giá theo bậc số lượng, phí mẫu, khuôn, tùy chỉnh, đóng gói và điều kiện giao tại Trung Quốc.'],
      ] },
      { title: 'Duyệt mẫu và làm rõ trách nhiệm', text: 'Ghi nhận thông số đã duyệt, dung sai, màu, vật liệu và tiêu chí kiểm. Trước khi đặt cọc, thống nhất mốc sản xuất, thanh toán, xử lý sai khác và quyền phê duyệt giao hàng.', links: [services.inspection, ['Xem quy trình từ đặt hàng đến bàn giao', workflowPath]], photo: fieldPhoto('device-spec-check-960.webp', 'Đối chiếu thông số và mẫu thiết bị') },
    ],
    quote: { source: 'supplier_search_service', leadGoal: 'Product Sourcing' },
  },
  [inspectionPath]: {
    title: 'Kiểm hàng tại Trung Quốc trước khi xuất',
    description: 'Thống nhất cách lấy mẫu, thông số, chức năng, số lượng, nhãn và bao bì. Nhận kết quả kiểm để quyết định giữ hàng, sửa hoặc duyệt xuất.',
    crumb: 'Kiểm hàng trước khi xuất',
    parent: sourcingPath,
    kind: 'WebPage',
    photo: fieldPhoto('packaging-inspection-960.webp', 'Đối chiếu bao bì hàng xuất tại Trung Quốc'),
    sections: [
      { title: 'Chuẩn bị tiêu chí nghiệm thu', points: [
        ['Tài liệu đối chiếu', 'Gửi đơn mua, mẫu hoặc bản vẽ đã duyệt, mã hàng, cách đóng gói và số lượng cần kiểm.'],
        ['Phạm vi kiểm', 'Chốt cách lấy mẫu và cách phân loại lỗi. Nếu phải thử chức năng, xác nhận thiết bị thử, nguồn điện và điều kiện vận hành.'],
        ['Chứng cứ', 'Ghi lô, ngày và nơi kiểm. Đối chiếu ảnh, số lượng, kết quả theo từng tiêu chí và các phần chưa kiểm được.'],
      ], photo: fieldPhoto('ice-output-weighing-576.webp', 'Cân lượng đá trong một lần kiểm máy làm đá') },
      { title: 'Quyết định trước khi bàn giao', text: 'Khi có sai lệch, ghi rõ bên chịu trách nhiệm và thời hạn sửa, sau đó xác nhận có cần kiểm lại. Chỉ bàn giao cho đơn vị vận chuyển theo phạm vi đã thống nhất.', links: [services.consolidation, ['Xem quy trình làm việc', workflowPath]] },
    ],
    quote: { source: 'quality_control_service', leadGoal: 'Supplier Inspection & Consolidation' },
  },
  [consolidationPath]: {
    title: 'Gom hàng từ nhiều nhà cung cấp và chuẩn bị xuất khẩu tại Trung Quốc',
    description: 'Hẹn lịch nhận hàng từng xưởng, kiểm đếm, dán mã kiện, đóng gói lại khi cần và đối chiếu packing list trước khi chuyển sang đường biển hoặc hàng không.',
    crumb: 'Gom hàng và xuất khẩu',
    parent: sourcingPath,
    kind: 'WebPage',
    photo: fieldPhoto('labelled-carton-959.webp', 'Kiện hàng có nhãn để đối chiếu khi gom'),
    sections: [
      { title: 'Nhận và kiểm đếm tại kho', points: [
        ['Trước khi giao kho', 'Gửi danh sách nhà cung cấp, ngày hàng sẵn sàng, mã kiện và thông tin hàng có pin, chất lỏng hoặc yêu cầu xử lý riêng.'],
        ['Khi nhận hàng', 'Đối chiếu số kiện và tình trạng bao bì. Nếu cần mở kiện hoặc đóng lại, chốt trước phạm vi, cách dán nhãn và chứng từ cần cập nhật.'],
        ['Trước khi xuất', 'So lại danh sách đóng gói, kích thước và trọng lượng cả bì. Ghi rõ kiện gộp, kiện tách và bên ký bàn giao.'],
      ], photo: fieldPhoto('open-carton-check-960.webp', 'Đối chiếu hàng trong kiện tại Trung Quốc') },
      { title: 'Chọn hàng lẻ đường biển hoặc bổ sung bằng đường hàng không', text: 'Với LCL, xác nhận kho CFS, hạn nhận hàng, số khối và khâu tách lô. Với hàng không, tính trọng lượng tính cước và xác nhận điều kiện hãng nhận. Chốt riêng phần nhận tại cảng, sân bay hoặc giao tới kho.', links: [['Xem tuyến vận chuyển về Việt Nam', '/vi/shipping-from-china-to-vietnam/'], services.inspection] },
    ],
    quote: { source: 'consolidation_export_service', leadGoal: 'Supplier Inspection & Consolidation' },
  },
  [aboutPath]: {
    title: 'Về DDNZ Global và đội ngũ làm hàng tại Trung Quốc',
    description: 'Tìm hiểu vai trò của DDNZ trong đặt sản xuất, tìm nguồn hàng và chuẩn bị xuất khẩu. Heaven Born đánh giá và thực hiện phần vận chuyển theo phạm vi đã thống nhất.',
    crumb: 'Về DDNZ',
    kind: 'AboutPage',
    photo: fieldPhoto('ddnz-team-960.webp', 'Đội ngũ DDNZ tại Trung Quốc'),
    sections: [
      { title: 'Hai đầu mối theo từng phần việc', points: [
        ['DDNZ Global tại Trung Quốc', 'Phối hợp theo yêu cầu sản phẩm, mẫu, kiểm hàng, đóng gói và chuẩn bị bàn giao hàng xuất.'],
        ['Heaven Born International Freight', 'Xem xét mặt hàng, tuyến và điểm nhận. Cước và lịch được xác nhận theo thông tin lô hàng và phạm vi thực hiện.'],
      ], links: [['Xem dịch vụ tìm nguồn hàng', sourcingPath], ['Xem tuyến về Việt Nam', '/vi/shipping-from-china-to-vietnam/']] },
      { title: 'Đầu mối liên hệ', text: 'Chuẩn bị tên doanh nghiệp, mặt hàng, số lượng và điểm đến để đội ngũ chuyển đúng phụ trách. Thông tin liên hệ chính thức của DDNZ nằm ở cuối trang.', links: [['Xem quy trình làm việc', workflowPath], ['Xem danh mục sản phẩm và OEM', productsPath]] },
    ],
    quote: { source: 'about_company', leadGoal: 'Product Sourcing' },
  },
  [workflowPath]: {
    title: 'Quy trình mua hàng từ Trung Quốc, từ duyệt mẫu đến bàn giao',
    description: 'Theo dõi bảy bước từ gửi yêu cầu, chọn xưởng và so báo giá đến duyệt mẫu, theo dõi sản xuất, kiểm hàng và bàn giao để xuất.',
    crumb: 'Quy trình làm việc',
    kind: 'WebPage',
    photo: fieldPhoto('spec-discussion-720.webp', 'Thảo luận thông số và duyệt mẫu tại Trung Quốc'),
    sections: [
      { title: 'Bảy bước để theo dõi một đơn mua', points: [
        ['1. Gửi yêu cầu', 'Chốt mục đích sử dụng, thông số, số lượng và điểm đến.'],
        ['2. Chọn nhà cung cấp phù hợp', 'Đối chiếu pháp nhân, công đoạn sản xuất và khả năng đáp ứng.'],
        ['3. So sánh báo giá', 'Dùng cùng cấu hình, số lượng, bao bì và điều kiện bàn giao để hỏi giá.'],
        ['4. Duyệt mẫu', 'Ghi lại phiên bản được duyệt cùng tiêu chí nghiệm thu.'],
        ['5. Theo dõi sản xuất', 'Lưu mốc và thay đổi ảnh hưởng đến chất lượng, chi phí hoặc lịch.'],
        ['6. Kiểm hàng và bao bì', 'Đối chiếu chức năng, số lượng, nhãn và packing list trước khi duyệt xuất.'],
        ['7. Bàn giao xuất khẩu', 'Thống nhất chứng từ, nơi nhận, phạm vi cước và bên chịu trách nhiệm.'],
      ], links: Object.values(services) },
      { title: 'Đã đặt hàng tại xưởng?', text: 'Có thể bắt đầu từ khâu kiểm trước khi xuất hoặc gom hàng. Gửi đơn mua, mẫu đã duyệt, lịch giao kho và thông tin người nhận.', links: [['Xem tuyến vận chuyển về Việt Nam', '/vi/shipping-from-china-to-vietnam/']] },
    ],
    quote: { source: 'how_we_work', leadGoal: 'Product Sourcing' },
  },
  [warehousePath]: {
    title: 'Kho nhận và gom hàng tại Trung Quốc trước khi xuất',
    description: 'Đặt lịch giao kho theo từng nhà cung cấp, kiểm đếm kiện, xác nhận khâu đóng lại và chọn thời điểm bàn giao đường biển hoặc hàng không.',
    crumb: 'Kho và gom hàng',
    parent: sourcingPath,
    kind: 'WebPage',
    photo: fieldPhoto('warehouse-carton-count-500.webp', 'Kiểm đếm kiện tại kho đầu Trung Quốc'),
    sections: [
      { title: 'Đăng ký trước khi đưa hàng tới kho', points: [
        ['Danh sách giao kho', 'Gửi địa chỉ lấy hàng, người giao, ngày dự kiến, mã lô, số kiện và loại hàng của từng xưởng. Xác nhận khu vực kho phù hợp với tuyến.'],
        ['Hàng cần xử lý riêng', 'Báo trước hàng có pin, từ tính, chất lỏng hoặc kiện lớn. Ghi yêu cầu xếp chồng, chống ẩm, giữ nguyên bao bì hoặc đổi nhãn.'],
        ['Lưu kho và nhận hàng', 'Hỏi thời gian lưu, cách tính phí và người được quyền ký nhận. Đối chiếu biên bản nhận, tình trạng thùng và chênh lệch theo từng lô.'],
      ] },
      { title: 'Chốt số liệu dùng để đặt chỗ', text: 'Cân, đo và đối chiếu packing list sau khi gom. Chốt kho CFS và hạn giao nếu đi LCL, hoặc khối lượng tính cước và điều kiện hãng nhận nếu đi đường hàng không.', links: [['Dịch vụ gom hàng và chuẩn bị xuất', consolidationPath], ['Hàng lẻ đường biển', lclPath], ['Vận chuyển hàng không', airPath]], photo: fieldPhoto('open-carton-check-960.webp', 'Đối chiếu tình trạng và hàng bên trong kiện') },
    ],
    quote: { source: 'warehouse_services', leadGoal: 'Freight Export' },
  },
  [fbaPath]: {
    title: 'Vận chuyển hàng từ Trung Quốc đến kho Amazon FBA',
    description: 'Đối chiếu mã kiện, nhãn FBA, địa chỉ kho Amazon và yêu cầu đặt lịch giao trước khi lấy hàng hoặc gom hàng tại Trung Quốc.',
    crumb: 'Giao tới kho Amazon FBA',
    parent: seaPath,
    kind: 'WebPage',
    photo: fieldPhoto('labelled-carton-959.webp', 'Kiện hàng được dán nhãn để đối chiếu trước khi giao'),
    sections: [
      { title: 'Dùng thông tin của kế hoạch gửi hàng', points: [
        ['Thông tin điểm nhận', 'Gửi thị trường bán, mã kho, địa chỉ và kế hoạch gửi hàng đã tạo. Kiểm tra lại nếu kế hoạch chia hàng sang nhiều kho.'],
        ['Nhãn và đóng kiện', 'Xác nhận yêu cầu nhãn sản phẩm, nhãn thùng hoặc pallet theo hướng dẫn áp dụng cho lô. Đối chiếu số thùng, kích thước và trọng lượng.'],
        ['Bên phụ trách nhập khẩu và giao kho', 'Xác định người đứng tên nhập khẩu, hồ sơ và phần cước nội địa. Hỏi ai đặt lịch, cần mã tham chiếu nào và xử lý ra sao nếu kho từ chối nhận.'],
      ] },
      { title: 'So sánh đường biển và hàng không', text: 'Giá phụ thuộc khối lượng, tuyến, số điểm giao và thời gian hàng sẵn sàng. Xác nhận phụ phí, hẹn giao và chứng từ riêng theo lô.', links: [['Vận tải biển', seaPath], ['Vận tải hàng không', airPath], ['Kho nhận và gom tại Trung Quốc', warehousePath]] },
    ],
    quote: { source: 'amazon_fba', leadGoal: 'Freight Export' },
  },
  [specialCargoPath]: {
    title: 'Đánh giá vận chuyển hàng nguy hiểm và hàng có pin từ Trung Quốc',
    description: 'Gửi thông tin hàng, cấu hình pin và chứng từ để kiểm tra phân loại, bao bì và khả năng hãng vận chuyển nhận theo từng tuyến.',
    crumb: 'Hàng nguy hiểm và hàng có pin',
    parent: seaPath,
    kind: 'WebPage',
    sections: [
      { title: 'Khai đúng loại hàng trước khi hỏi cước', points: [
        ['Tên và cấu hình hàng', 'Gửi tên thương mại, nhà sản xuất, mẫu, thành phần hoặc loại pin. Nêu pin lắp sẵn, đóng kèm hay gửi riêng.'],
        ['Hồ sơ đang có', 'Gửi tài liệu an toàn (SDS), tóm tắt thử nghiệm UN 38.3 khi áp dụng và thông số của đúng mẫu. Nhờ bên phụ trách kiểm tra tài liệu còn thiếu.'],
        ['Phân loại và nhận hàng theo tuyến', 'Bên phụ trách xác nhận phân loại, bao bì, nhãn, chứng từ và hãng có thể tiếp nhận. Khả năng nhận thay đổi theo phương thức và lô thực tế.'],
      ] },
      { title: 'Chỉ đóng gói và giao hàng theo hướng dẫn đã xác nhận', text: 'Khai cùng thông tin khi hỏi các phương án. Thống nhất cách xử lý kiện hư hỏng, điều kiện lấy hàng và nơi bàn giao trước khi chuyển hàng tới kho hoặc nhà ga.', links: [['Vận tải biển', seaPath], ['Vận tải hàng không', airPath], ['Kho nhận hàng đầu Trung Quốc', warehousePath]] },
    ],
    quote: { source: 'dangerous_goods_shipping', leadGoal: 'Freight Export' },
  },
  [insightsPath]: {
    title: 'Hướng dẫn mua hàng và vận chuyển từ Trung Quốc',
    description: 'Tìm bài viết về chọn hàng, kiểm trước khi xuất, gom hàng và làm việc với đơn vị vận chuyển. Mỗi bài giữ ngôn ngữ và đường dẫn gốc.',
    crumb: 'Bài viết và hướng dẫn',
    kind: 'CollectionPage',
    sections: [
      { title: 'Tài liệu thao tác theo công việc', links: [['Lập yêu cầu mua hàng', sourcingPath], ['Chuẩn bị kiểm hàng', inspectionPath], ['Đối chiếu kiện khi gom hàng', consolidationPath], ['Chuẩn bị cước về Việt Nam', '/vi/shipping-from-china-to-vietnam/']] },
    ],
  },
};
