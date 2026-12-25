export type ChainImpactLevel = 'positive' | 'neutral' | 'negative';

export interface ChainStockItem {
  symbol: string;
  name: string;
  role: string;
  price: number;
  changePercent: number;
  hasDeepAnalysis?: boolean;
}

export interface ValueChainStage {
  id: string;
  tierCode: string; // e.g. 'THƯỢNG NGUỒN', 'TRUNG NGUỒN', 'HẠ NGUỒN'
  englishTag: string; // e.g. 'Upstream', 'Midstream', 'Downstream'
  title: string;
  summary: string;
  keyDrivers: string[];
  marginProfile: string;
  cycleTiming: string;
  stocks: ChainStockItem[];
}

export interface ChainScenario {
  id: string;
  label: string;
  description: string;
  stageImpacts: Record<
    string,
    {
      level: ChainImpactLevel;
      label: string;
      reason: string;
    }
  >;
}

export interface IndustryValueChain {
  id: string;
  sectorIdMatch: string; // matches SECTORS_DATA id for RRG linking
  name: string;
  shortName: string;
  overview: string;
  inputFactors: string[];
  outputMarkets: string[];
  flowCaption: string;
  stages: ValueChainStage[];
  scenarios: ChainScenario[];
}

export const INDUSTRY_VALUE_CHAINS: IndustryValueChain[] = [
  // 1. DẦU KHÍ (Featured first per user request)
  {
    id: 'oilgas',
    sectorIdMatch: 'oilgas',
    name: 'Ngành Dầu khí',
    shortName: 'Dầu khí',
    overview:
      'Chuỗi giá trị Dầu khí phân tách rõ rệt thành 3 tầng: Thượng nguồn (thăm dò, khoan, xây lắp giàn), Trung nguồn (đường ống khí, kho cảng, vận tải tàu dầu) và Hạ nguồn (lọc hóa dầu, phân phối xăng dầu, đạm khí). Mỗi mắt xích phản ứng khác nhau với biến động giá dầu Brent và tiến độ các siêu dự án E&P như Lô B – Ô Môn.',
    inputFactors: ['Giá dầu Brent & WTI', 'Tiến độ dự án Lô B – Ô Môn', 'Giá thuê giàn Jack-up', 'Crack spread châu Á'],
    outputMarkets: ['Điện khí & Nhiệt điện', 'Xăng dầu bán lẻ toàn quốc', 'Phân đạm & Hóa dầu', 'Vận tải biển quốc tế'],
    flowCaption: 'Thăm dò & Khai thác (E&P) → Vận chuyển khí & Tàu dầu → Lọc hóa dầu & Bán lẻ xăng dầu',
    stages: [
      {
        id: 'og_upstream',
        tierCode: 'Thượng nguồn',
        englishTag: 'Upstream · E&P & Dịch vụ',
        title: 'Thăm dò, Khoan & Xây lắp ngoài khơi',
        summary:
          'Cung cấp giàn khoan tự nâng (Jack-up), thiết kế – chế tạo chân đế/giàn khoan (EPCIC), bọc ống dẫn dầu khí và dung dịch khoan cho các mỏ dầu khí ngoài khơi.',
        keyDrivers: [
          'Giá dầu Brent duy trì vùng >75 USD/thùng kích thích vốn đầu tư E&P',
          'Đơn giá cho thuê giàn khoan Jack-up tại Đông Nam Á giữ ở mức cao (~100–115 nghìn USD/ngày)',
          'Tiến độ giải ngân siêu dự án Lô B – Ô Môn, Lạc Đà Vàng và điện gió ngoài khơi',
        ],
        marginProfile: 'Biên gộp 12% – 22%, đòn bẩy hoạt động lớn khi hiệu suất sử dụng giàn >90%',
        cycleTiming: 'Hưởng lợi đầu tiên khi chu kỳ đầu tư mỏ mới khởi động (backlog 3–5 năm)',
        stocks: [
          { symbol: 'PVS', name: 'Dịch vụ Kỹ thuật Dầu khí', role: 'Tổng thầu EPCIC, FSO/FPSO & Điện gió ngoài khơi', price: 37.8, changePercent: 1.61 },
          { symbol: 'PVD', name: 'Khoan & DV Khoan Dầu khí', role: 'Sở hữu đội giàn khoan tự nâng Jack-up', price: 25.4, changePercent: 1.20 },
          { symbol: 'PVB', name: 'Bọc ống Dầu khí VN', role: 'Độc quyền bọc ống dẫn khí cho Lô B – Ô Môn', price: 31.2, changePercent: 2.30 },
          { symbol: 'PVC', name: 'Hóa chất & DV Dầu khí', role: 'Cung cấp dung dịch khoan & hóa phẩm khai thác', price: 12.6, changePercent: 0.80 },
        ],
      },
      {
        id: 'og_midstream',
        tierCode: 'Trung nguồn',
        englishTag: 'Midstream · Vận tải & Khí',
        title: 'Vận chuyển khí, Kho LNG & Vận tải tàu dầu',
        summary:
          'Thu gom – vận chuyển khí từ mỏ vào bờ qua hệ thống đường ống, nhập khẩu – tái hóa khí LNG và vận tải dầu thô/dầu sản phẩm bằng đội tàu biển.',
        keyDrivers: [
          'Sản lượng khí khô tiêu thụ cho nhà máy điện khí & tiến độ kho cảng LNG Thị Vải, Sơn Mỹ',
          'Giá cước định hạn tàu chở dầu sản phẩm (MR/Aframax) toàn cầu neo cao',
          'Dòng tiền ổn định dạng phí vận chuyển (tariff), ít biến động sốc hơn lọc dầu',
        ],
        marginProfile: 'Biên EBITDA dày (22% – 35%), dòng tiền kinh doanh rất đều đặn',
        cycleTiming: 'Phòng thủ tốt trong trung hạn, tăng tốc khi mở rộng đội tàu & nhập LNG',
        stocks: [
          { symbol: 'GAS', name: 'Tổng Công ty Khí Việt Nam', role: 'Độc quyền đường ống khí & đầu mối nhập khẩu LNG', price: 70.4, changePercent: 0.72 },
          { symbol: 'PVT', name: 'Vận tải Dầu khí (PVTrans)', role: 'Đội tàu chở dầu thô, dầu sản phẩm & LPG lớn nhất VN', price: 27.6, changePercent: 1.47 },
          { symbol: 'PVP', name: 'Vận tải Dầu khí Thái Bình Dương', role: 'Vận tải dầu thô tuyến quốc tế & nhà máy lọc dầu', price: 15.8, changePercent: 0.64 },
        ],
      },
      {
        id: 'og_downstream',
        tierCode: 'Hạ nguồn',
        englishTag: 'Downstream · Lọc dầu & Phân phối',
        title: 'Lọc hóa dầu, Phân phối xăng dầu & Đạm khí',
        summary:
          'Chế biến dầu thô thành xăng dầu thành phẩm (Diesel, Jet A1, Mogas), hệ thống phân phối bán lẻ xăng dầu toàn quốc và sản xuất phân đạm từ khí tự nhiên.',
        keyDrivers: [
          'Chênh lệch giá sản phẩm lọc dầu với dầu thô (Crack Spread) khu vực châu Á',
          'Nghị định mới về kinh doanh xăng dầu cho phép doanh nghiệp chủ động hơn về định mức chi phí',
          'Nhu cầu tiêu thụ nhiên liệu hàng không, vận tải và giá khí đầu vào cho mảng đạm',
        ],
        marginProfile: 'Biên gộp 4% – 10% (xăng dầu) và 18% – 25% (đạm khí), nhạy với tồn kho giá dầu',
        cycleTiming: 'Hưởng lợi khi giá dầu ổn định/hạ nhiệt giúp crack spread mở rộng & chi phí đầu vào giảm',
        stocks: [
          { symbol: 'BSR', name: 'Lọc Hóa dầu Bình Sơn', role: 'Nhà máy lọc dầu Dung Quất (chuyển sàn HOSE)', price: 21.8, changePercent: 1.40 },
          { symbol: 'PLX', name: 'Tập đoàn Xăng dầu Petrolimex', role: 'Chiếm ~50% thị phần bán lẻ xăng dầu nội địa', price: 41.2, changePercent: 0.98 },
          { symbol: 'OIL', name: 'Tổng Công ty Dầu VN (PVOil)', role: 'Phân phối bán lẻ & cung ứng nhiên liệu hàng không', price: 12.9, changePercent: 0.78 },
          { symbol: 'DPM', name: 'Đạm Phú Mỹ', role: 'Sản xuất Ure từ khí thiên nhiên (hạ nguồn khí)', price: 36.2, changePercent: 1.12 },
        ],
      },
    ],
    scenarios: [
      {
        id: 'brent_high',
        label: 'Giá dầu Brent tăng cao (>85 USD)',
        description: 'Thượng nguồn & Trung nguồn hưởng lợi trực tiếp; Hạ nguồn lọc dầu/đạm chịu áp lực giá đầu vào nếu crack spread không tăng tương ứng.',
        stageImpacts: {
          og_upstream: { level: 'positive', label: 'Hưởng lợi mạnh', reason: 'Kích thích phê duyệt dự án mới, giá thuê giàn khoan tăng cao.' },
          og_midstream: { level: 'positive', label: 'Tích cực', reason: 'Giá khí bán ra neo theo giá dầu FO, cước vận tải dầu thuận lợi.' },
          og_downstream: { level: 'neutral', label: 'Phân hóa', reason: 'Lãi tồn kho ngắn hạn nhưng chi phí khí đầu vào tăng với nhóm đạm.' },
        },
      },
      {
        id: 'brent_stable',
        label: 'Giá dầu ổn định (70 – 80 USD) + Đẩy tiến độ Lô B',
        description: 'Kịch bản cân bằng nhất cho cả 3 khâu: dự án Lô B triển khai đúng nhịp, crack spread lành mạnh và không gây áp lực lạm phát.',
        stageImpacts: {
          og_upstream: { level: 'positive', label: 'Tích cực', reason: 'Backlog EPCIC (PVS, PVB) và hiệu suất giàn (PVD) duy trì cao.' },
          og_midstream: { level: 'positive', label: 'Tích cực', reason: 'GAS hưởng lợi đường ống Lô B & nhập khẩu LNG; PVT ổn định.' },
          og_downstream: { level: 'positive', label: 'Tích cực', reason: 'BSR & PLX duy trì biên lọc dầu và lợi nhuận bán lẻ ổn định.' },
        },
      },
      {
        id: 'brent_low',
        label: 'Giá dầu giảm sâu (<65 USD)',
        description: 'Vốn đầu tư E&P chậm lại ở Thượng nguồn, nhưng nhóm Hạ nguồn tiêu thụ khí/xăng dầu có thể cải thiện biên khi chi phí đầu vào hạ.',
        stageImpacts: {
          og_upstream: { level: 'negative', label: 'Chịu áp lực', reason: 'Tâm lý thận trọng về ngân sách thăm dò & đàm phán lại giá thuê giàn.' },
          og_midstream: { level: 'neutral', label: 'Trung tính', reason: 'Doanh thu neo theo dầu FO giảm nhẹ, nhưng phí đường ống vẫn ổn định.' },
          og_downstream: { level: 'positive', label: 'Cải thiện biên', reason: 'Đạm khí (DPM, DCM) giảm mạnh chi phí khí đầu vào; bán lẻ ổn định sản lượng.' },
        },
      },
    ],
  },

  // 2. THÉP & VẬT LIỆU XÂY DỰNG
  {
    id: 'steel',
    sectorIdMatch: 'steel',
    name: 'Ngành Thép & Vật liệu',
    shortName: 'Thép',
    overview:
      'Chuỗi giá trị Thép đi từ nguyên liệu thô (quặng sắt, than cốc, điện) qua luyện thép lò cao thượng nguồn (thép xây dựng & HRC), xuống cán nguội/tôn mạ trung nguồn và cuối cùng tới các nhà thầu xây dựng & đầu tư công.',
    inputFactors: ['Giá quặng sắt 62% Fe', 'Giá than mỡ luyện cốc', 'Giá HRC Trung Quốc', 'Thuế chống bán phá giá (CBPG)'],
    outputMarkets: ['Xây dựng dân dụng & BĐS', 'Đầu tư công & Đường sắt cao tốc', 'Xuất khẩu Tôn mạ Mỹ/EU/ASEAN'],
    flowCaption: 'Luyện thép thô & HRC (Thượng nguồn) → Cán tôn mạ & Ống thép (Trung nguồn) → Xây dựng & Hạ tầng (Hạ nguồn)',
    stages: [
      {
        id: 'st_upstream',
        tierCode: 'Thượng nguồn',
        englishTag: 'Upstream · Lò cao BOF & HRC',
        title: 'Luyện gang thép lò cao & Sản xuất thép cuộn cán nóng (HRC)',
        summary:
          'Nhập quặng sắt và than cốc luyện thành thép lỏng, sản xuất thép xây dựng và đặc biệt là thép cuộn cán nóng (HRC) — nguyên liệu gốc cho toàn ngành thép hạ nguồn.',
        keyDrivers: [
          'Tiến độ vận hành Khu liên hợp Dung Quất 2 (+5,6 triệu tấn HRC/năm)',
          'Chênh lệch giá bán thép thành phẩm với rổ nguyên liệu quặng sắt + than cốc',
          'Chính sách áp thuế chống bán phá giá (CBPG) với thép HRC nhập khẩu từ Trung Quốc',
        ],
        marginProfile: 'Biên gộp 13% – 18% nhờ tự chủ khép kín lò cao BOF, giá thành thấp nhất nội địa',
        cycleTiming: 'Hưởng lợi lớn khi đầu tư công tăng tốc & bảo hộ HRC nội địa có hiệu lực',
        stocks: [
          { symbol: 'HPG', name: 'Tập đoàn Hòa Phát', role: 'Doanh nghiệp niêm yết duy nhất sản xuất HRC từ lò cao BOF', price: 27.6, changePercent: 1.85, hasDeepAnalysis: true },
        ],
      },
      {
        id: 'st_midstream',
        tierCode: 'Trung nguồn',
        englishTag: 'Midstream · Tôn mạ & Ống thép',
        title: 'Cán nguội, Tôn mạ màu & Ống thép thương mại',
        summary:
          'Mua thép cuộn cán nóng (HRC) làm đầu vào (từ HPG, Formosa hoặc nhập khẩu) để cán nguội, mạ kẽm/mạ màu và sản xuất ống thép phục vụ dân dụng và xuất khẩu.',
        keyDrivers: [
          'Chênh lệch giá tôn mạ xuất khẩu Mỹ/EU so với giá HRC đầu vào',
          'Tồn kho giá rẻ tích trữ đúng đáy chu kỳ giá thép',
          'Thuế CBPG tôn mạ nhập khẩu giúp bảo vệ thị phần nội địa',
        ],
        marginProfile: 'Biên gộp 9% – 13%, lợi nhuận biến động rất mạnh theo chu kỳ tồn kho HRC',
        cycleTiming: 'Nhạy nhất với sóng phục hồi giá HRC toàn cầu & đơn hàng xuất khẩu',
        stocks: [
          { symbol: 'HSG', name: 'Tập đoàn Hoa Sen', role: 'Số 1 thị phần tôn mạ nội địa & chuỗi Hoa Sen Home', price: 19.4, changePercent: 1.57 },
          { symbol: 'NKG', name: 'Thép Nam Kim', role: 'Tỷ trọng xuất khẩu tôn mạ cao & dự án nhà máy Phú Mỹ', price: 16.2, changePercent: 1.25 },
          { symbol: 'GDA', name: 'Tôn Đông Á', role: 'Top 3 tôn mạ chất lượng cao xuất khẩu Mỹ/Châu Âu', price: 24.8, changePercent: 0.81 },
        ],
      },
      {
        id: 'st_downstream',
        tierCode: 'Hạ nguồn',
        englishTag: 'Downstream · Xây dựng & Hạ tầng',
        title: 'Nhà thầu Xây dựng dân dụng & Đầu tư công',
        summary:
          'Tiêu thụ trực tiếp thép xây dựng, ống thép và vật liệu hoàn thiện vào các dự án khu đô thị, nhà xưởng FDI và hạ tầng giao thông trọng điểm.',
        keyDrivers: [
          'Tốc độ giải ngân vốn đầu tư công (cao tốc Bắc–Nam, sân bay Long Thành)',
          'Nguồn cung dự án BĐS mở mới và dòng vốn xây dựng nhà xưởng FDI',
          'Giá thép ổn định giúp nhà thầu không bị đội giá vốn hợp đồng trọn gói',
        ],
        marginProfile: 'Biên gộp 5% – 9%, cần kiểm soát chặt công nợ phải thu từ chủ đầu tư',
        cycleTiming: 'Hưởng lợi khi giá VLXD ổn định và backlog trúng thầu tăng mạnh',
        stocks: [
          { symbol: 'CTD', name: 'Coteccons', role: 'Tổng thầu xây dựng dân dụng & nhà xưởng FDI hàng đầu', price: 76.5, changePercent: 1.73 },
          { symbol: 'VCG', name: 'Vinaconex', role: 'Liên danh thi công nhiều gói thầu sân bay & cao tốc', price: 19.8, changePercent: 1.02 },
          { symbol: 'HHV', name: 'Đầu tư Hạ tầng Giao thông Đèo Cả', role: 'Thi công hầm đường bộ & thu phí BOT ổn định', price: 12.4, changePercent: 0.81 },
        ],
      },
    ],
    scenarios: [
      {
        id: 'cbpg_hrc',
        label: 'Áp thuế CBPG HRC & Đẩy mạnh Đầu tư công',
        description: 'Thượng nguồn (HPG) mở rộng thị phần nội địa mạnh mẽ; các nhà thầu hạ tầng tăng backlog.',
        stageImpacts: {
          st_upstream: { level: 'positive', label: 'Hưởng lợi mạnh nhất', reason: 'HPG thay thế HRC nhập khẩu Trung Quốc, đảm bảo đầu ra cho Dung Quất 2.' },
          st_midstream: { level: 'neutral', label: 'Phân hóa', reason: 'Chi phí đầu vào HRC nội địa tăng nhẹ nhưng được bù bởi thuế CBPG tôn mạ.' },
          st_downstream: { level: 'positive', label: 'Tích cực', reason: 'Khối lượng công việc đầu tư công tăng, doanh thu ghi nhận đều.' },
        },
      },
      {
        id: 'raw_down_demand_up',
        label: 'Quặng sắt/Than cốc giảm + BĐS ấm lên',
        description: 'Kịch bản lý tưởng: biên lợi nhuận mở rộng đồng loạt ở cả Thượng nguồn và Trung nguồn.',
        stageImpacts: {
          st_upstream: { level: 'positive', label: 'Mở rộng biên mạnh', reason: 'Giá vốn luyện thép giảm nhanh trong khi sản lượng tiêu thụ phục hồi.' },
          st_midstream: { level: 'positive', label: 'Tích cực', reason: 'Cầu xây dựng dân dụng hồi phục đẩy sản lượng tôn mạ nội địa.' },
          st_downstream: { level: 'positive', label: 'Tích cực', reason: 'Áp lực chi phí vật liệu giảm, nhiều dự án nhà ở tái khởi động.' },
        },
      },
    ],
  },

  // 3. BẤT ĐỘNG SẢN KHU CÔNG NGHIỆP
  {
    id: 'ip',
    sectorIdMatch: 'ip',
    name: 'Bất động sản Khu công nghiệp',
    shortName: 'BĐS KCN',
    overview:
      'Chuỗi giá trị BĐS KCN bắt đầu từ quỹ đất nông/lâm nghiệp (chủ yếu là đất cao su thanh lý chuyển đổi), đi qua các chủ đầu tư hạ tầng KCN cho thuê đất FDI, và kết nối tới hệ sinh thái cảng biển – logistics – điện nước phục vụ nhà máy.',
    inputFactors: ['Dòng vốn FDI đăng ký & giải ngân', 'Quy hoạch sử dụng đất tỉnh', 'Giá thuê đất USD/m²', 'Làn sóng dịch chuyển chuỗi cung ứng'],
    outputMarkets: ['Tập đoàn điện tử/bán dẫn FDI', 'Xuất khẩu cảng biển', 'Đô thị dịch vụ phụ trợ KCN'],
    flowCaption: 'Chuyển đổi đất Cao su (Thượng nguồn) → Phát triển hạ tầng KCN (Trung nguồn) → Cảng biển & Tiện ích (Hạ nguồn)',
    stages: [
      {
        id: 'ip_upstream',
        tierCode: 'Thượng nguồn',
        englishTag: 'Upstream · Quỹ đất chuyển đổi',
        title: 'Doanh nghiệp sở hữu Quỹ đất Cao su chuyển đổi KCN',
        summary:
          'Nắm giữ hàng chục nghìn ha đất trồng cao su tại Bình Dương, Đồng Nai, Tây Ninh, Bình Phước — chuyển đổi thành đất KCN sạch với chi phí đền bù thấp và nhận tiền đền bù đất.',
        keyDrivers: [
          'Phê duyệt quy hoạch tỉnh cho phép chuyển đổi hàng nghìn ha đất cao su sang KCN',
          'Đơn giá đền bù đất tăng (1 – 1,5 tỷ/ha) ghi nhận thu nhập bất thường lớn',
          'Giá mủ cao su tự nhiên tăng hỗ trợ lợi nhuận mảng kinh doanh cốt lõi',
        ],
        marginProfile: 'Chi phí đất cực thấp, biên lợi nhuận từ tiền đền bù và liên doanh KCN rất cao',
        cycleTiming: 'Hưởng lợi theo từng đợt phê duyệt quy hoạch & quyết định thu hồi đất',
        stocks: [
          { symbol: 'GVR', name: 'Tập đoàn CN Cao su VN', role: 'Quỹ đất lớn nhất sàn (~40.000 ha tiềm năng chuyển đổi)', price: 33.4, changePercent: 1.52 },
          { symbol: 'PHR', name: 'Cao su Phước Hòa', role: 'Quỹ đất vàng Bình Dương (VSIP III, Nam Tân Uyên)', price: 59.8, changePercent: 1.18 },
          { symbol: 'DPR', name: 'Cao su Đồng Phú', role: 'Quỹ đất Bình Phước chuẩn bị mở rộng KCN Bắc/Nam Đồng Phú', price: 41.2, changePercent: 0.98 },
        ],
      },
      {
        id: 'ip_midstream',
        tierCode: 'Trung nguồn',
        englishTag: 'Midstream · Chủ đầu tư KCN',
        title: 'Phát triển hạ tầng KCN & Cho thuê đất công nghiệp',
        summary:
          'Đầu tư san lấp, hạ tầng đường/điện/xử lý nước thải và ký hợp đồng cho thuê đất 50 năm hoặc nhà xưởng xây sẵn (RBF) cho các tập đoàn FDI.',
        keyDrivers: [
          'Diện tích đất thương phẩm sẵn sàng cho thuê (quỹ đất sạch lớn là lợi thế)',
          'Giá thuê trung bình tăng đều 5% – 9%/năm tại cả miền Bắc và miền Nam',
          'Dòng tiền thu trước một lần rất lớn (Doanh thu chưa thực hiện)',
        ],
        marginProfile: 'Biên gộp cho thuê đất KCN rất cao (45% – 65%), dòng tiền trả trước cực mạnh',
        cycleTiming: 'Hưởng lợi trực tiếp khi FDI giải ngân & bàn giao diện tích lớn theo quý',
        stocks: [
          { symbol: 'IDC', name: 'Tổng Công ty IDICO', role: 'Quỹ đất sạch dồi dào, cổ tức tiền mặt 40%/năm đều đặn', price: 57.6, changePercent: 1.41 },
          { symbol: 'KBC', name: 'Đô thị Kinh Bắc', role: 'Hút đại bàng công nghệ miền Bắc (Tràng Duệ 3)', price: 29.4, changePercent: 1.73 },
          { symbol: 'SZC', name: 'Sonadezi Châu Đức', role: 'Quỹ đất lớn Bà Rịa – Vũng Tàu hưởng lợi cao tốc & cảng Cái Mép', price: 41.8, changePercent: 1.95 },
          { symbol: 'SIP', name: 'Đầu tư Sài Gòn VRG', role: 'Doanh thu chưa thực hiện >12 nghìn tỷ & mảng điện nước KCN', price: 82.4, changePercent: 1.23 },
        ],
      },
      {
        id: 'ip_downstream',
        tierCode: 'Hạ nguồn',
        englishTag: 'Downstream · Cảng biển & Tiện ích',
        title: 'Cảng biển, Logistics xuất khẩu & Hạ tầng điện – nước',
        summary:
          'Cung cấp dịch vụ bốc xếp container xuất nhập khẩu, vận tải biển và cung cấp điện/nước sạch liên tục cho toàn bộ nhà máy đã đi vào hoạt động trong KCN.',
        keyDrivers: [
          'Sản lượng container thông qua cảng tăng cùng kim ngạch xuất nhập khẩu FDI',
          'Tỷ lệ lấp đầy nhà máy tăng kéo theo tiêu thụ nước sạch và điện ổn định hàng tháng',
          'Điều chỉnh tăng khung giá dịch vụ bốc xếp cảng biển nước sâu',
        ],
        marginProfile: 'Biên EBITDA 35% – 48%, dòng tiền định kỳ bền vững ít rủi ro chu kỳ',
        cycleTiming: 'Hưởng lợi bền bỉ sau khi các nhà máy FDI hoàn thiện xây dựng và chạy hết công suất',
        stocks: [
          { symbol: 'GMD', name: 'Gemadept', role: 'Cảng nước sâu Gemalink (Cái Mép) & Nam Đình Vũ (Hải Phòng)', price: 66.8, changePercent: 1.67 },
          { symbol: 'HAH', name: 'Vận tải & Xếp dỡ Hải An', role: 'Đội tàu container nội địa & tuyến nội Á lớn nhất VN', price: 49.4, changePercent: 2.07 },
          { symbol: 'BWE', name: 'Nước – Môi trường Bình Dương', role: 'Cấp nước sạch & xử lý rác cho thủ phủ KCN Bình Dương', price: 46.2, changePercent: 0.65 },
        ],
      },
    ],
    scenarios: [
      {
        id: 'fdi_boom',
        label: 'FDI công nghệ cao tăng tốc (Bán dẫn, AI, Điện tử)',
        description: 'Tất cả các mắt xích hưởng lợi đồng loạt, đặc biệt Trung nguồn (có đất sạch ngay) và Hạ nguồn cảng nước sâu.',
        stageImpacts: {
          ip_upstream: { level: 'positive', label: 'Tích cực', reason: 'Đẩy nhanh tiến độ phê duyệt chuyển đổi đất cao su sang KCN mới.' },
          ip_midstream: { level: 'positive', label: 'Hưởng lợi mạnh nhất', reason: 'Tốc độ ký biên bản ghi nhớ (MOU) và giá thuê đất tăng vượt kỳ vọng.' },
          ip_downstream: { level: 'positive', label: 'Hưởng lợi mạnh', reason: 'Sản lượng container xuất nhập khẩu qua Gemalink và Hải Phòng lập đỉnh.' },
        },
      },
      {
        id: 'tariff_caution',
        label: 'Thuế quan thương mại toàn cầu thận trọng',
        description: 'Dòng ký mới FDI chậm lại trong ngắn hạn; các doanh nghiệp đã thu tiền sẵn và tiện ích định kỳ phòng thủ tốt hơn.',
        stageImpacts: {
          ip_upstream: { level: 'neutral', label: 'Chờ tín hiệu', reason: 'Tiến độ bàn giao đất có thể lùi nhịp, giá mủ cao su đỡ lợi nhuận.' },
          ip_midstream: { level: 'neutral', label: 'Phân hóa', reason: 'Ưu tiên mã có doanh thu chưa thực hiện dày và cổ tức cao như IDC, SIP.' },
          ip_downstream: { level: 'positive', label: 'Phòng thủ tốt', reason: 'Dịch vụ nước sạch (BWE) & cảng nội địa vẫn giữ dòng tiền ổn định.' },
        },
      },
    ],
  },

  // 4. HÓA CHẤT & PHÂN BÓN
  {
    id: 'chem',
    sectorIdMatch: 'chemicals',
    name: 'Hóa chất & Phân bón',
    shortName: 'Hóa chất',
    overview:
      'Chuỗi giá trị Hóa chất xoay quanh quyền tự chủ nguyên liệu khoáng sản/khí đầu vào (Quặng Apatit, Khí thiên nhiên), chế biến thành hóa chất cơ bản & chuyên dụng (Phốt pho vàng P4, Xút–Clo, Ure, DAP) phục vụ ngành bán dẫn, pin xe điện và nông nghiệp.',
    inputFactors: ['Quặng Apatit Lào Cai', 'Giá khí thiên nhiên', 'Giá Phốt pho vàng (P4) Trung Quốc', 'Giá phân Ure thế giới'],
    outputMarkets: ['Chuỗi bán dẫn Nhật/Hàn/Đài Loan', 'Pin LFP xe điện', 'Công nghiệp nội địa (Xút–Clo)', 'Nông nghiệp'],
    flowCaption: 'Khai thác Quặng/Khí (Thượng nguồn) → Chế biến P4, Xút-Clo, Phân bón (Trung nguồn) → Bán dẫn & Nông nghiệp (Hạ nguồn)',
    stages: [
      {
        id: 'ch_upstream',
        tierCode: 'Thượng nguồn',
        englishTag: 'Upstream · Quặng & Khí đầu vào',
        title: 'Tự chủ mỏ Quặng Apatit & Nguồn Khí thiên nhiên',
        summary:
          'Sở hữu quyền khai thác mỏ quặng Apatit chất lượng cao hoặc hạ tầng cung cấp khí tự nhiên giúp quyết định 60% – 70% lợi thế giá vốn của toàn ngành hóa chất.',
        keyDrivers: [
          'Trữ lượng và thời hạn khai thác Khai trường 25, 19B (Apatit Lào Cai)',
          'Cơ chế giá khí đầu vào cho nhà máy đạm Phú Mỹ và Cà Mau',
          'Chính sách thuế xuất khẩu tài nguyên & thuế VAT 5% phân bón được khấu trừ đầu vào',
        ],
        marginProfile: 'Tự chủ nguyên liệu giúp biên gộp cao hơn đối thủ 10 – 15 điểm %',
        cycleTiming: 'Lợi thế cấu trúc dài hạn, bảo vệ biên lợi nhuận ngay cả khi giá hàng hóa tạo đáy',
        stocks: [
          { symbol: 'DGC', name: 'Hóa chất Đức Giang', role: 'Tự chủ quặng Apatit Khai trường 25 & lò điện P4', price: 116.4, changePercent: 2.28, hasDeepAnalysis: true },
          { symbol: 'GAS', name: 'PV Gas', role: 'Cung cấp khí đầu vào cho sản xuất phân đạm miền Nam', price: 70.4, changePercent: 0.72 },
        ],
      },
      {
        id: 'ch_midstream',
        tierCode: 'Trung nguồn',
        englishTag: 'Midstream · Hóa chất chuyên dụng & Đạm',
        title: 'Sản xuất Phốt pho vàng (P4), Xút–Clo & Phân bón Ure/DAP',
        summary:
          'Tinh luyện hóa chất công nghiệp giá trị cao xuất khẩu (P4, Axit Photphoric điện tử, Xút NaOH) và sản xuất phân bón vô cơ cung ứng nội địa + xuất khẩu.',
        keyDrivers: [
          'Chu kỳ phục hồi đơn hàng chip bán dẫn & pin LFP kéo giá P4 tăng',
          'Luật thuế GTGT sửa đổi áp thuế 5% phân bón giúp DCM, DPM, DDV được hoàn thuế đầu vào',
          'Thay thế Xút (NaOH) nhập khẩu nhờ dự án Nghi Sơn (DGC) và mở rộng CSV',
        ],
        marginProfile: 'Biên gộp 22% – 38%, dòng tiền mặt ròng cực kỳ dồi dào',
        cycleTiming: 'Bật mạnh khi giá P4/Ure đảo chiều tăng và luật thuế VAT có hiệu lực',
        stocks: [
          { symbol: 'DGC', name: 'Hóa chất Đức Giang', role: 'Số 1 xuất khẩu P4 châu Á & dự án Xút–Clo Nghi Sơn', price: 116.4, changePercent: 2.28, hasDeepAnalysis: true },
          { symbol: 'CSV', name: 'Hóa chất Cơ bản Miền Nam', role: 'Dẫn đầu hóa chất cơ bản Xút–Clo, Axit Sunfuric', price: 42.6, changePercent: 1.91 },
          { symbol: 'DCM', name: 'Đạm Cà Mau', role: 'Nhà máy đã hết khấu hao, hưởng lợi lớn từ thuế VAT 5%', price: 36.8, changePercent: 1.38 },
          { symbol: 'DPM', name: 'Đạm Phú Mỹ', role: 'Đầu ngành Ure miền Nam, cổ tức tiền mặt cao', price: 36.2, changePercent: 1.12 },
        ],
      },
      {
        id: 'ch_downstream',
        tierCode: 'Hạ nguồn',
        englishTag: 'Downstream · Xuất khẩu & Tiêu dùng',
        title: 'Ứng dụng Bán dẫn, Cao su kỹ thuật & Nông nghiệp',
        summary:
          'Cung cấp hóa chất tinh khiết cho các nhà máy bán dẫn/điện tử tại Đông Á, hóa chất tẩy rửa – nhựa PVC nội địa và phân bón chất lượng cao cho vùng nguyên liệu nông sản.',
        keyDrivers: [
          'Nhu cầu tiêu thụ chip AI toàn cầu thúc đẩy đơn hàng axit photphoric điện tử',
          'Mùa vụ nông nghiệp Đông Xuân – Hè Thu & giá nông sản (gạo, cà phê, sầu riêng) neo cao',
          'Sự mở rộng của các nhà máy sản xuất linh kiện điện tử FDI tại Việt Nam',
        ],
        marginProfile: 'Sản phẩm tinh khiết (hóa chất điện tử) có biên lợi nhuận cao gấp 2x hàng thông thường',
        cycleTiming: 'Tăng trưởng dài hạn theo dịch chuyển công nghiệp công nghệ cao vào Việt Nam',
        stocks: [
          { symbol: 'DDV', name: 'DAP – Vinachem', role: 'Sản xuất phân DAP & hưởng lợi xuất khẩu nông sản', price: 18.4, changePercent: 1.66 },
          { symbol: 'LAS', name: 'Supe Phốt phát Lâm Thao', role: 'Phân phối mạnh phân NPK tại miền Bắc & miền Trung', price: 22.1, changePercent: 0.91 },
          { symbol: 'BMP', name: 'Nhựa Bình Minh', role: 'Hạ nguồn hạt nhựa PVC — biên gộp kỷ lục >40%', price: 124.5, changePercent: 1.22 },
        ],
      },
    ],
    scenarios: [
      {
        id: 'semi_up',
        label: 'Chu kỳ Bán dẫn bứt tốc + Luật VAT 5% phân bón',
        description: 'Cả nhóm hóa chất tinh khiết xuất khẩu (DGC) và nhóm phân đạm nội địa (DCM, DPM) cùng tăng tốc lợi nhuận.',
        stageImpacts: {
          ch_upstream: { level: 'positive', label: 'Hưởng lợi mạnh', reason: 'Giá trị mỏ quặng tự chủ tăng mạnh khi giá đầu ra P4 đi lên.' },
          ch_midstream: { level: 'positive', label: 'Bứt phá lợi nhuận', reason: 'DGC tăng giá bán P4; DCM/DPM được hoàn hàng trăm tỷ thuế VAT đầu vào.' },
          ch_downstream: { level: 'positive', label: 'Tích cực', reason: 'Cầu nông nghiệp và đơn hàng công nghiệp điện tử mở rộng.' },
        },
      },
      {
        id: 'china_oversupply',
        label: 'Trung Quốc tăng cung P4 & Ure giá rẻ',
        description: 'Áp lực cạnh tranh giá bán tăng lên; doanh nghiệp tự chủ nguyên liệu và chi phí thấp nhất giữ được biên lãi.',
        stageImpacts: {
          ch_upstream: { level: 'positive', label: 'Lá chắn giá vốn', reason: 'Tự chủ quặng Apatit giúp bảo vệ biên lợi nhuận trước sóng giảm giá.' },
          ch_midstream: { level: 'negative', label: 'Thu hẹp biên', reason: 'Giá bán P4 & Ure thế giới chịu áp lực nếu Trung Quốc nới xuất khẩu.' },
          ch_downstream: { level: 'positive', label: 'Giảm giá vốn', reason: 'Nhóm hạ nguồn như nhựa (BMP) hưởng lợi khi hạt nhựa đầu vào rẻ.' },
        },
      },
    ],
  },

  // 5. ĐIỆN & NĂNG LƯỢNG
  {
    id: 'power',
    sectorIdMatch: 'utilities',
    name: 'Điện & Năng lượng',
    shortName: 'Điện',
    overview:
      'Chuỗi giá trị ngành Điện theo Quy hoạch Điện VIII gồm 3 khâu: Nguồn nhiên liệu sơ cấp (nước, khí LNG, than, gió/mặt trời), Khâu Phát điện (các nhà máy bán điện lên lưới EVN) và Khâu Xây lắp – Truyền tải lưới điện 500kV/220kV.',
    inputFactors: ['Chu kỳ thời tiết La Niña / El Niño', 'Giá khí LNG & Than trộn', 'Quy hoạch Điện VIII', 'Cơ chế DPPA (mua bán điện trực tiếp)'],
    outputMarkets: ['Tập đoàn Điện lực EVN', 'Khu công nghiệp & Data Center AI', 'Tiêu thụ điện dân dụng'],
    flowCaption: 'Nhiên liệu & Thủy văn → Nhà máy Phát điện (Thủy/Khí/Tái tạo) → Xây lắp & Truyền tải lưới điện',
    stages: [
      {
        id: 'pw_hydro_renew',
        tierCode: 'Thượng nguồn',
        englishTag: 'Generation · Thủy điện & Tái tạo',
        title: 'Phát điện Chi phí thấp (Thủy điện, Điện gió & Mặt trời)',
        summary:
          'Tận dụng nguồn nước và năng lượng tái tạo không tốn chi phí nhiên liệu hóa thạch, hưởng lợi lớn từ cơ chế mua bán điện trực tiếp (DPPA) cho các nhà máy FDI.',
        keyDrivers: [
          'Chu kỳ La Niña mang lại lượng mưa dồi dào giúp sản lượng thủy điện tăng vọt',
          'Cơ chế DPPA mở đường bán điện sạch trực tiếp cho doanh nghiệp FDI và trung tâm dữ liệu',
          'Chi phí lãi vay hạ nhiệt giảm gánh nặng tài chính cho các dự án điện gió',
        ],
        marginProfile: 'Biên gộp thủy điện rất cao (45% – 65%), dòng tiền tự do lớn trả cổ tức đều',
        cycleTiming: 'Tăng tốc mạnh vào mùa mưa và giai đoạn thời tiết pha trung tính – La Niña',
        stocks: [
          { symbol: 'REE', name: 'Cơ điện lạnh REE', role: 'Danh mục thủy điện + điện gió + cho thuê văn phòng bền vững', price: 68.4, changePercent: 1.33 },
          { symbol: 'HDG', name: 'Tập đoàn Hà Đô', role: 'Sở hữu cụm thủy điện & điện gió biên lợi nhuận cao', price: 29.8, changePercent: 1.02 },
          { symbol: 'GEG', name: 'Điện Gia Lai', role: 'Chuyên biệt năng lượng tái tạo (gió, mặt trời, thủy điện)', price: 13.6, changePercent: 0.74 },
        ],
      },
      {
        id: 'pw_thermal',
        tierCode: 'Trung nguồn',
        englishTag: 'Baseload · Điện khí LNG & Nhiệt điện',
        title: 'Phát điện chạy nền (Điện khí LNG & Nhiệt điện than)',
        summary:
          'Đảm bảo công suất nền ổn định cho lưới điện quốc gia đặc biệt vào mùa khô cao điểm miền Bắc và giai đoạn tăng trưởng phụ tải >10%/năm.',
        keyDrivers: [
          'Nhà máy điện khí LNG đầu tiên (Nhơn Trạch 3 & 4) vận hành thương mại',
          'Sản lượng điện hợp đồng (Qc) giao ở mức cao đảm bảo dòng tiền cố định',
          'Nhiều nhà máy nhiệt điện than/khí cũ đã gần hết khấu hao',
        ],
        marginProfile: 'Biên gộp 10% – 16%, tăng mạnh khi tỷ lệ huy động Qc cao và giá than/khí dịu',
        cycleTiming: 'Hưởng lợi cao điểm mùa khô (Quý 2) và khi công suất mới hòa lưới',
        stocks: [
          { symbol: 'POW', name: 'Điện lực Dầu khí (PV Power)', role: 'Chủ đầu tư siêu dự án điện khí LNG Nhơn Trạch 3 & 4', price: 12.8, changePercent: 1.59 },
          { symbol: 'NT2', name: 'Điện lực Dầu khí Nhơn Trạch 2', role: 'Nhà máy điện khí đã hết khấu hao, cổ tức tiền mặt cao', price: 20.6, changePercent: 0.98 },
          { symbol: 'QTP', name: 'Nhiệt điện Quảng Ninh', role: 'Chạy nền miền Bắc, không còn nợ vay, cổ tức >10%', price: 14.5, changePercent: 0.69 },
        ],
      },
      {
        id: 'pw_grid',
        tierCode: 'Hạ nguồn',
        englishTag: 'Grid · Xây lắp & Truyền tải',
        title: 'Xây lắp Đường dây, Trạm biến áp & Tư vấn Điện',
        summary:
          'Thi công mạng lưới truyền tải 500kV/220kV, trạm biến áp và tư vấn thiết kế các dự án nguồn – lưới điện trọng điểm theo Quy hoạch Điện VIII.',
        keyDrivers: [
          'Nhu cầu đầu tư hàng chục tỷ USD cho lưới truyền tải giải tỏa công suất điện tái tạo & LNG',
          'Backlog xây lắp điện và trạm biến áp tăng vọt giai đoạn 2025 – 2030',
          'Mở rộng sang mảng khu công nghiệp & khai thác khoáng sản phụ trợ',
        ],
        marginProfile: 'Biên gộp xây lắp 10% – 14%, tư vấn thiết kế 20% – 25%',
        cycleTiming: 'Hưởng lợi đầu sóng mỗi khi EVN giải ngân mạnh đầu tư lưới truyền tải',
        stocks: [
          { symbol: 'PC1', name: 'Tập đoàn PC1', role: 'Số 1 xây lắp điện 500kV/trạm biến áp + KCN + Niken', price: 26.4, changePercent: 1.93 },
          { symbol: 'TV2', name: 'Tư vấn Xây dựng Điện 2', role: 'Tư vấn thiết kế & tổng thầu EPC hàng đầu ngành điện', price: 36.8, changePercent: 1.66 },
        ],
      },
    ],
    scenarios: [
      {
        id: 'lanina_grid',
        label: 'La Niña mưa nhiều + Đẩy mạnh đầu tư lưới QHĐ VIII',
        description: 'Thủy điện bùng nổ sản lượng chi phí rẻ; doanh nghiệp xây lắp lưới kín backlog.',
        stageImpacts: {
          pw_hydro_renew: { level: 'positive', label: 'Hưởng lợi mạnh nhất', reason: 'Lưu lượng nước về hồ cao giúp sản lượng và biên gộp tăng vọt.' },
          pw_thermal: { level: 'neutral', label: 'Cạnh tranh huy động', reason: 'Nhiệt điện giá cao bị giảm huy động khi thủy điện dồi dào.' },
          pw_grid: { level: 'positive', label: 'Tích cực', reason: 'EVN đẩy nhanh tiến độ đường dây & trạm biến áp giải tỏa công suất.' },
        },
      },
      {
        id: 'peak_demand',
        label: 'Phụ tải điện tăng >11% (Mùa nóng & Data Center)',
        description: 'Nhu cầu điện căng thẳng giúp cả điện nền (khí/than) và cơ chế DPPA bứt tốc.',
        stageImpacts: {
          pw_hydro_renew: { level: 'positive', label: 'Tích cực', reason: 'Giá bán điện trên thị trường cạnh tranh (CGM) neo sát trần.' },
          pw_thermal: { level: 'positive', label: 'Hưởng lợi mạnh', reason: 'Điện khí & nhiệt điện được huy động tối đa công suất chạy nền.' },
          pw_grid: { level: 'positive', label: 'Tích cực', reason: 'Cấp bách nâng cấp lưới truyền tải chống quá tải.' },
        },
      },
    ],
  },

  // 6. NGÂN HÀNG
  {
    id: 'bank',
    sectorIdMatch: 'bank',
    name: 'Chuỗi giá trị Ngành Ngân hàng',
    shortName: 'Ngân hàng',
    overview:
      'Khác với ngành sản xuất, chuỗi giá trị Ngân hàng vận hành theo dòng luân chuyển tiền tệ: Huy động nguồn vốn rẻ (CASA & Tiền gửi) → Cấp tín dụng & Quản trị rủi ro (NPL/LLR) → Bán chéo hệ sinh thái dịch vụ (Thẻ, Bancassurance, Chứng khoán IB).',
    inputFactors: ['Mặt bằng lãi suất điều hành NHNN', 'Tỷ lệ CASA toàn hệ thống', 'Hạn mức tăng trưởng tín dụng (Room)', 'Tỷ giá USD/VND'],
    outputMarkets: ['Tín dụng Doanh nghiệp & FDI', 'Tín dụng Bán lẻ & Mua nhà', 'Dịch vụ thanh toán & Quản lý gia sản'],
    flowCaption: 'Huy động vốn giá rẻ (CASA) → Cấp tín dụng & Tạo NIM → Bán chéo hệ sinh thái (Thẻ, IB, Chứng khoán)',
    stages: [
      {
        id: 'bk_funding',
        tierCode: 'Đầu vào vốn',
        englishTag: 'Funding · Lợi thế CASA & COF',
        title: 'Ngân hàng dẫn đầu Vốn giá rẻ (CASA > 35%)',
        summary:
          'Sở hữu nền tảng ngân hàng số mạnh, tính năng sinh lời tự động và tệp khách hàng giao dịch lớn giúp duy trì chi phí huy động (COF) thấp nhất toàn hệ thống.',
        keyDrivers: [
          'Tỷ lệ CASA cao tạo bộ đệm bảo vệ biên lãi ròng (NIM) khi lãi suất huy động biến động',
          'Chi phí vốn thấp giúp chọn lọc được khách hàng vay chất lượng tốt nhất (rủi ro nợ xấu thấp)',
        ],
        marginProfile: 'Chi phí vốn (COF) chỉ ~2,9% – 3,3%, thấp hơn 80–120 bps so với mặt bằng chung',
        cycleTiming: 'Vượt trội trong mọi pha lãi suất nhờ lợi thế cấu trúc tiền gửi không kỳ hạn',
        stocks: [
          { symbol: 'TCB', name: 'Techcombank', role: 'CASA số 1 ngành (39,8%), Sinh lời tự động', price: 25.4, changePercent: 2.42, hasDeepAnalysis: true },
          { symbol: 'MBB', name: 'MB Bank', role: 'CASA số 2 ngành (37,4%), 30 triệu user App MBBank', price: 25.9, changePercent: 2.37, hasDeepAnalysis: true },
          { symbol: 'VCB', name: 'Vietcombank', role: 'CASA 35,2%, nền tảng tiền gửi FDI & xuất nhập khẩu', price: 93.4, changePercent: 1.52, hasDeepAnalysis: true },
        ],
      },
      {
        id: 'bk_credit',
        tierCode: 'Lõi tín dụng',
        englishTag: 'Core Lending · Tăng trưởng & Bộ đệm',
        title: 'Cấp tín dụng quy mô lớn & Quản trị chất lượng tài sản',
        summary:
          'Chuyển hóa nguồn vốn thành danh mục cho vay doanh nghiệp, hạ tầng, bán lẻ và kiểm soát chặt tỷ lệ nợ xấu (NPL) cùng quỹ dự phòng (LLR).',
        keyDrivers: [
          'Hạn mức tăng trưởng tín dụng cao (đặc biệt nhóm nhận chuyển giao bắt buộc)',
          'Áp lực trích lập dự phòng giảm dần khi nợ xấu tạo đỉnh',
          'Nhu cầu vay mua nhà và vay vốn lưu động sản xuất phục hồi',
        ],
        marginProfile: 'NIM 3,0% – 4,5%, ROE duy trì cao 18% – 24%',
        cycleTiming: 'Tăng tốc mạnh nhất khi tăng trưởng tín dụng toàn ngành đạt >15%/năm',
        stocks: [
          { symbol: 'CTG', name: 'VietinBank', role: 'Quy mô cho vay lớn, giảm dần áp lực trích lập dự phòng', price: 38.6, changePercent: 2.12 },
          { symbol: 'ACB', name: 'Ngân hàng Á Châu', role: 'Bán lẻ & SME sạch, 0% trái phiếu doanh nghiệp', price: 26.2, changePercent: 1.55, hasDeepAnalysis: true },
          { symbol: 'BID', name: 'BIDV', role: 'Tổng tài sản & dư nợ tín dụng lớn nhất hệ thống', price: 48.2, changePercent: 0.84 },
        ],
      },
      {
        id: 'bk_ecosystem',
        tierCode: 'Hệ sinh thái',
        englishTag: 'Fee & Wealth · Ngoài lãi & CTCK',
        title: 'Khai thác Thu nhập ngoài lãi, Chứng khoán & Bảo hiểm',
        summary:
          'Mở rộng biên lợi nhuận không tốn vốn tín dụng thông qua phí thanh toán, ngoại hối, ngân hàng đầu tư (IB), môi giới chứng khoán và tài chính tiêu dùng.',
        keyDrivers: [
          'Sóng nâng hạng thị trường chứng khoán đẩy lợi nhuận các công ty con (TCBS, MBS, ACBS)',
          'Phí dịch vụ thẻ, tài trợ thương mại và quản lý gia sản (Wealth Management)',
          'Tiềm năng IPO công ty con định giá lại giá trị sổ sách ngân hàng mẹ',
        ],
        marginProfile: 'Tỷ trọng thu ngoài lãi 20% – 28% TOI, giúp nâng ROE không cần tăng rủi ro tín dụng',
        cycleTiming: 'Hưởng lợi cộng hưởng khi thị trường vốn và chứng khoán sôi động',
        stocks: [
          { symbol: 'TCB', name: 'Techcombank (TCBS)', role: 'Hệ sinh thái TCBS dẫn đầu trái phiếu & kế hoạch IPO', price: 25.4, changePercent: 2.42, hasDeepAnalysis: true },
          { symbol: 'MBB', name: 'MB Bank (MBS, MIC)', role: 'Hệ sinh thái tài chính toàn diện chứng khoán – bảo hiểm', price: 25.9, changePercent: 2.37, hasDeepAnalysis: true },
          { symbol: 'VPB', name: 'VPBank (VPBankS, FE)', role: 'Hậu thuẫn SMBC, phục hồi tài chính tiêu dùng & CTCK', price: 19.8, changePercent: 1.02 },
        ],
      },
    ],
    scenarios: [
      {
        id: 'credit_up_rate_low',
        label: 'Lãi suất thấp + Tín dụng toàn ngành >15%',
        description: 'Kịch bản thuận lợi cho cả 3 khâu: CASA mở rộng, tín dụng tăng tốc và thị trường vốn sôi động.',
        stageImpacts: {
          bk_funding: { level: 'positive', label: 'Mở rộng CASA', reason: 'Dòng tiền giao dịch ở lại tài khoản thanh toán nhiều hơn khi lãi suất gửi thấp.' },
          bk_credit: { level: 'positive', label: 'Tăng tốc lợi nhuận', reason: 'Nhu cầu vay mua nhà & sản xuất hồi phục, nợ xấu giảm dần.' },
          bk_ecosystem: { level: 'positive', label: 'Hưởng lợi mạnh', reason: 'Thanh khoản chứng khoán cao thúc đẩy lợi nhuận công ty con CTCK.' },
        },
      },
      {
        id: 'rate_tick_up',
        label: 'Lãi suất huy động nhích tăng nhẹ',
        description: 'Phân hóa mạnh: nhóm có nền CASA cao giữ vững NIM, trong khi nhóm phụ thuộc tiền gửi kỳ hạn chịu áp lực chi phí vốn.',
        stageImpacts: {
          bk_funding: { level: 'positive', label: 'Lợi thế vượt trội', reason: 'TCB, MBB, VCB ít chịu áp lực tăng chi phí vốn nhờ tỷ lệ CASA >35%.' },
          bk_credit: { level: 'neutral', label: 'Phân hóa NIM', reason: 'Ngân hàng bán lẻ/CASA thấp phải hy sinh một phần NIM để giữ khách.' },
          bk_ecosystem: { level: 'neutral', label: 'Trung tính', reason: 'Mảng ngoại hối và dịch vụ thanh toán giữ vai trò bù đắp.' },
        },
      },
    ],
  },

  // 7. CÔNG NGHỆ & HẠ TẦNG SỐ
  {
    id: 'tech',
    sectorIdMatch: 'tech',
    name: 'Công nghệ & Hạ tầng số',
    shortName: 'Công nghệ',
    overview:
      'Chuỗi giá trị Công nghệ tại Việt Nam đi từ đào tạo nhân lực & hạ tầng tính toán AI/Viễn thông 5G, qua xuất khẩu phần mềm chuyển đổi số toàn cầu, tới phân phối bán lẻ thiết bị công nghệ và dịch vụ số cho người tiêu dùng cuối.',
    inputFactors: ['Đầu tư chuyển đổi số toàn cầu (Nhật, Mỹ, EU)', 'Thương mại hóa mạng 5G', 'Hạ tầng GPU AI & Data Center', 'Sức mua tiêu dùng ICT'],
    outputMarkets: ['Doanh nghiệp Fortune 500 quốc tế', 'Nhà mạng viễn thông', 'Người tiêu dùng & Doanh nghiệp VN'],
    flowCaption: 'Hạ tầng 5G & AI Data Center → Xuất khẩu Phần mềm & Cloud → Bán lẻ Công nghệ & Dịch vụ số',
    stages: [
      {
        id: 'tc_infra',
        tierCode: 'Hạ tầng lõi',
        englishTag: 'Infrastructure · 5G, TowerCo & AI Cloud',
        title: 'Hạ tầng Viễn thông 5G, Trạm BTS & Nhà máy AI',
        summary:
          'Xây dựng và cho thuê trạm phát sóng BTS (TowerCo), tuyến cáp quang băng rộng và đầu tư Trung tâm dữ liệu (Data Center) / GPU Cloud AI.',
        keyDrivers: [
          'Lộ trình phủ sóng 5G toàn quốc kéo nhu cầu xây mới & dùng chung hàng chục nghìn trạm BTS',
          'Nhu cầu lưu trữ dữ liệu & điện toán AI bùng nổ tại châu Á',
          'Dòng tiền thuê bao viễn thông và cho thuê hạ tầng cực kỳ ổn định',
        ],
        marginProfile: 'Biên EBITDA mảng cho thuê hạ tầng & viễn thông đạt 30% – 55%',
        cycleTiming: 'Tăng trưởng cấu trúc nhiều năm theo chu kỳ đầu tư 5G và AI',
        stocks: [
          { symbol: 'CTR', name: 'Viettel Construction', role: 'Số 1 hạ tầng cho thuê trạm BTS (TowerCo) hưởng lợi 5G', price: 128.5, changePercent: 1.98 },
          { symbol: 'FOX', name: 'FPT Telecom', role: 'Hạ tầng băng rộng cố định & Data Center Fornix', price: 96.4, changePercent: 1.47 },
        ],
      },
      {
        id: 'tc_software',
        tierCode: 'Trung nguồn',
        englishTag: 'Software · Xuất khẩu CNTT & Chuyển đổi số',
        title: 'Xuất khẩu Phần mềm, AI Factory & Giải pháp số',
        summary:
          'Cung cấp dịch vụ lập trình, chuyển đổi số, phần mềm ô tô (Automotive) và dịch vụ AI Cloud cho khách hàng doanh nghiệp tại Nhật Bản, Mỹ, Châu Âu và APAC.',
        keyDrivers: [
          'Giá trị hợp đồng ký mới (Backlog) tăng >20%/năm, đặc biệt tại thị trường Nhật Bản',
          'Chi phí kỹ sư CNTT Việt Nam cạnh tranh hơn 30% – 40% so với Ấn Độ và Đông Âu',
          'Thương mại hóa 2 Nhà máy AI hợp tác chiến lược cùng NVIDIA',
        ],
        marginProfile: 'Biên LN trước thuế ~17% – 18%, ROE bền bỉ 25% – 29%',
        cycleTiming: 'Tăng trưởng kép đều đặn qua các quý, ít phụ thuộc chu kỳ nội địa',
        stocks: [
          { symbol: 'FPT', name: 'Tập đoàn FPT', role: 'Dẫn đầu xuất khẩu phần mềm, AI Factory & Giáo dục CNTT', price: 148.5, changePercent: 2.77, hasDeepAnalysis: true },
          { symbol: 'CMG', name: 'Tập đoàn Công nghệ CMC', role: 'Hạ tầng số, Data Center & xuất khẩu phần mềm Nhật/Hàn', price: 46.8, changePercent: 1.52 },
          { symbol: 'ELC', name: 'Elcom', role: 'Giải pháp giao thông thông minh (ITS) trên các tuyến cao tốc', price: 24.6, changePercent: 1.23 },
        ],
      },
      {
        id: 'tc_retail',
        tierCode: 'Hạ nguồn',
        englishTag: 'Distribution · Phân phối & Bán lẻ ICT',
        title: 'Phân phối & Bán lẻ Thiết bị số, AI Laptop & Dịch vụ tiêu dùng',
        summary:
          'Đưa sản phẩm điện thoại, laptop AI, điện máy và hệ sinh thái bán lẻ hiện đại (thực phẩm, nhà thuốc) tới tay hàng chục triệu người tiêu dùng Việt Nam.',
        keyDrivers: [
          'Chu kỳ thay mới thiết bị (AI PC, smartphone thế hệ mới) khi thu nhập hồi phục',
          'Mở rộng các mảng bán lẻ thiết yếu tăng trưởng cao (Bách Hóa Xanh, Long Châu)',
          'Tối ưu mặt bằng và chi phí vận hành giúp biên ròng bật mạnh',
        ],
        marginProfile: 'Biên gộp 18% – 26% (bán lẻ), 8% – 10% (phân phối), vòng quay hàng nhanh',
        cycleTiming: 'Nhạy với chu kỳ phục hồi tiêu dùng nội địa & hiệu quả mở rộng chuỗi mới',
        stocks: [
          { symbol: 'MWG', name: 'Thế Giới Di Động', role: 'ICT hồi phục + Bách Hóa Xanh có lãi mở rộng miền Trung', price: 64.5, changePercent: 1.89, hasDeepAnalysis: true },
          { symbol: 'FRT', name: 'FPT Retail', role: 'Chuỗi FPT Shop + động cơ tăng trưởng nhà thuốc Long Châu', price: 182.4, changePercent: 2.18 },
          { symbol: 'DGW', name: 'Digiworld', role: 'Nhà phân phối hàng đầu thiết bị ICT & gia dụng', price: 42.6, changePercent: 1.43 },
        ],
      },
    ],
    scenarios: [
      {
        id: 'ai_5g_wave',
        label: 'Làn sóng AI toàn cầu + Phủ sóng 5G nội địa',
        description: 'Hạ tầng số và xuất khẩu phần mềm bứt phá nhờ đầu tư công nghệ toàn cầu.',
        stageImpacts: {
          tc_infra: { level: 'positive', label: 'Hưởng lợi mạnh', reason: 'Nhu cầu trạm BTS 5G (CTR) và Data Center tăng mạnh.' },
          tc_software: { level: 'positive', label: 'Tăng tốc backlog', reason: 'FPT đẩy mạnh dịch vụ AI Cloud, Automotive và chuyển đổi số Nhật.' },
          tc_retail: { level: 'positive', label: 'Tích cực', reason: 'Chu kỳ nâng cấp AI Laptop & smartphone thế hệ mới hỗ trợ doanh số.' },
        },
      },
      {
        id: 'yen_weak_it_slow',
        label: 'Ngân sách IT Mỹ/EU thận trọng ngắn hạn',
        description: 'Nhóm xuất khẩu giữ tăng trưởng nhờ thị trường Nhật/APAC, trong khi bán lẻ dựa vào sức cầu tiêu dùng trong nước.',
        stageImpacts: {
          tc_infra: { level: 'positive', label: 'Ổn định cao', reason: 'Hợp đồng thuê trạm BTS & băng rộng tạo dòng tiền phòng thủ.' },
          tc_software: { level: 'neutral', label: 'Phân hóa thị trường', reason: 'Khách hàng Mỹ chậm lại nhưng thị trường Nhật & APAC bù đắp tốt.' },
          tc_retail: { level: 'positive', label: 'Động lực nội địa', reason: 'Bách Hóa Xanh & Long Châu tăng trưởng độc lập với chu kỳ IT toàn cầu.' },
        },
      },
    ],
  },
];
