export type AnalysisSectorKey = 'bank' | 'securities' | 'realestate' | 'steel_mfg' | 'tech_retail';

export interface RevenueSegment {
  name: string;
  revenueSharePct: number;
  profitSharePct: number;
  marginPct: number;
  growthYoY: number;
  driver: string;
  color: string;
}

export interface StatementRow {
  id: string;
  label: string;
  unit?: string;
  isHighlight?: boolean;
  isSubItem?: boolean;
  annual: [number, number, number, number, number]; // 2021, 2022, 2023, 2024, 2025
  quarterly: [number, number, number, number]; // Q1/25, Q2/25, Q3/25, Q4/25
}

export interface RatioPoint {
  period: string;
  revenueBn: number;
  netProfitBn: number;
  roe: number;
  marginPct: number; // NIM for bank, Net Margin for non-bank
}

export interface CompanyDiagnostic {
  title: string;
  metric: string;
  detail: string;
}

export interface CompanyDeepProfile {
  symbol: string;
  name: string;
  shortName: string;
  exchange: 'HOSE' | 'HNX';
  sectorKey: AnalysisSectorKey;
  sectorLabel: string;
  statementType: 'bank' | 'securities' | 'corporate';
  price: number; // nghìn đồng
  changePercent: number;
  marketCapBn: number;
  pe: number;
  pb: number;
  roe: number;
  roa: number;
  eps: number; // đồng
  dividendYield: number;
  headlineThesis: string;
  segments: RevenueSegment[];
  strengths: CompanyDiagnostic[];
  watchpoints: CompanyDiagnostic[];
  dealsAndCatalysts: string[];
  cashFlowSummary: {
    cfoToNetProfit: number;
    debtToEquity: number;
    metric3Label: string;
    metric3Value: string;
    verdict: string;
  };
  incomeStatement: StatementRow[];
  balanceSheet: StatementRow[];
  cashFlow: StatementRow[];
  annualSeries: RatioPoint[];
  quarterlySeries: RatioPoint[];
}

export const ANNUAL_PERIODS = ['2021', '2022', '2023', '2024', '2025'] as const;
export const QUARTERLY_PERIODS = ['Q1/25', 'Q2/25', 'Q3/25', 'Q4/25'] as const;

export const COMPANY_DEEP_PROFILES: CompanyDeepProfile[] = [
  // ===================== NGÂN HÀNG =====================
  {
    symbol: 'VCB',
    name: 'Ngân hàng TMCP Ngoại thương Việt Nam',
    shortName: 'Vietcombank',
    exchange: 'HOSE',
    sectorKey: 'bank',
    sectorLabel: 'Ngân hàng',
    statementType: 'bank',
    price: 93.4,
    changePercent: 1.52,
    marketCapBn: 522050,
    pe: 14.8,
    pb: 2.65,
    roe: 20.6,
    roa: 1.82,
    eps: 6310,
    dividendYield: 0.9,
    headlineThesis:
      'Ngân hàng dẫn đầu chất lượng tài sản toàn hệ thống với tỷ lệ nợ xấu thấp nhất ngành (0,96%), bộ đệm dự phòng LLR 215% và lợi thế vốn giá rẻ từ nguồn CASA ổn định.',
    segments: [
      {
        name: 'Thu nhập lãi thuần (Tín dụng & Trái phiếu)',
        revenueSharePct: 77.2,
        profitSharePct: 79.4,
        marginPct: 3.08,
        growthYoY: 8.6,
        driver: 'Cho vay doanh nghiệp FDI, xuất nhập khẩu và bán lẻ chất lượng cao',
        color: '#0F4C81',
      },
      {
        name: 'Hoạt động dịch vụ (Thanh toán, Thẻ, Ngân hàng số)',
        revenueSharePct: 10.8,
        profitSharePct: 9.2,
        marginPct: 58.4,
        growthYoY: 11.2,
        driver: 'Phí thanh toán quốc tế, tài trợ thương mại và VCB Digibank',
        color: '#0284C7',
      },
      {
        name: 'Kinh doanh ngoại hối & Vàng',
        revenueSharePct: 9.4,
        profitSharePct: 9.6,
        marginPct: 86.0,
        growthYoY: 6.4,
        driver: 'Thị phần thanh toán xuất nhập khẩu lớn nhất hệ thống (~19%)',
        color: '#0D9488',
      },
      {
        name: 'Thu nhập từ góp vốn, xử lý nợ & khác',
        revenueSharePct: 2.6,
        profitSharePct: 1.8,
        marginPct: 45.0,
        growthYoY: -4.2,
        driver: 'Thu hồi nợ đã xử lý rủi ro và cổ tức liên doanh',
        color: '#64748B',
      },
    ],
    strengths: [
      {
        title: 'Chất lượng tài sản & bộ đệm dự phòng số 1 ngành',
        metric: 'NPL 0,96% · LLR 215%',
        detail: 'Tỷ lệ bao phủ nợ xấu vượt xa trung bình ngành (~88%), tạo dư địa giảm trích lập để giữ tăng trưởng lợi nhuận khi cần.',
      },
      {
        title: 'Chi phí vốn (COF) thấp nhờ nền CASA bền vững',
        metric: 'CASA 35,2% · COF 2,9%',
        detail: 'Nguồn tiền gửi không kỳ hạn từ khách hàng doanh nghiệp FDI và bán lẻ giúp VCB duy trì lợi thế cạnh tranh lãi suất cho vay.',
      },
      {
        title: 'Hiệu quả vận hành tối ưu',
        metric: 'CIR 32,4%',
        detail: 'Tỷ lệ chi phí trên thu nhập duy trì vùng thấp nhờ số hóa quy trình và quy mô tài sản vượt 2 triệu tỷ đồng.',
      },
    ],
    watchpoints: [
      {
        title: 'Biên lãi ròng (NIM) thu hẹp nhẹ do cạnh tranh lãi suất đầu ra',
        metric: 'NIM 3,08% (-12 bps)',
        detail: 'Chính sách giữ lãi suất cho vay hỗ trợ nền kinh tế khiến NIM khó bật mạnh trong ngắn hạn.',
      },
      {
        title: 'Định giá P/B cao nhất nhóm Ngân hàng',
        metric: 'P/B 2,65x vs ngành 1,45x',
        detail: 'Mức định giá cao đòi hỏi câu chuyện tăng vốn điều lệ riêng lẻ 6,5% sớm có tiến triển cụ thể để tạo chất xúc tác mới.',
      },
    ],
    dealsAndCatalysts: [
      'Kế hoạch phát hành riêng lẻ 6,5% vốn điều lệ cho nhà đầu tư chiến lược nước ngoài (quy mô dự kiến ~1 tỷ USD)',
      'Hoàn tất tiếp nhận chuyển giao bắt buộc ngân hàng yếu kém, mở khóa hạn mức tăng trưởng tín dụng cao hơn (15–16%)',
      'Kế hoạch chia cổ tức bằng cổ phiếu từ nguồn lợi nhuận giữ lại các năm trước',
    ],
    cashFlowSummary: {
      cfoToNetProfit: 1.38,
      debtToEquity: 10.4,
      metric3Label: 'Hệ số an toàn vốn (CAR)',
      metric3Value: '11,8%',
      verdict: 'Thanh khoản dồi dào, LDR thuần 79,5% nằm rất an toàn dưới trần 85% của NHNN.',
    },
    incomeStatement: [
      { id: 'nii', label: 'Thu nhập lãi thuần (NII)', isHighlight: true, annual: [42400, 53246, 53621, 56840, 61720], quarterly: [14820, 15210, 15540, 16150] },
      { id: 'fee', label: 'Lãi thuần từ hoạt động dịch vụ', isSubItem: true, annual: [7407, 6839, 5780, 6420, 7140], quarterly: [1680, 1740, 1810, 1910] },
      { id: 'fx', label: 'Lãi thuần kinh doanh ngoại hối', isSubItem: true, annual: [4375, 5752, 5660, 6120, 6510], quarterly: [1540, 1610, 1650, 1710] },
      { id: 'toi', label: 'Tổng thu nhập hoạt động (TOI)', isHighlight: true, annual: [56724, 68083, 67723, 71890, 77940], quarterly: [18680, 19210, 19660, 20390] },
      { id: 'opex', label: 'Chi phí hoạt động (OPEX)', isSubItem: true, annual: [-17572, -21251, -21912, -23420, -25250], quarterly: [-6050, -6180, -6390, -6630] },
      { id: 'prov', label: 'Chi phí dự phòng rủi ro tín dụng', isSubItem: true, annual: [-11761, -9464, -4567, -5120, -5680], quarterly: [-1410, -1450, -1380, -1440] },
      { id: 'pbt', label: 'Lợi nhuận trước thuế (LNTT)', isHighlight: true, annual: [27389, 37368, 41244, 43350, 47010], quarterly: [11220, 11580, 11890, 12320] },
      { id: 'pat', label: 'Lợi nhuận sau thuế cổ đông công ty mẹ', isHighlight: true, annual: [21911, 29899, 33033, 34710, 37620], quarterly: [8980, 9260, 9520, 9860] },
    ],
    balanceSheet: [
      { id: 'assets', label: 'Tổng tài sản', isHighlight: true, annual: [1414673, 1813815, 1839613, 2015400, 2240800], quarterly: [2068000, 2124000, 2182000, 2240800] },
      { id: 'loans', label: 'Cho vay khách hàng (ròng)', isSubItem: true, annual: [934774, 1120263, 1237645, 1412300, 1618500], quarterly: [1458000, 1512000, 1564000, 1618500] },
      { id: 'deposits', label: 'Tiền gửi khách hàng', isSubItem: true, annual: [1135324, 1243468, 1395666, 1528400, 1692000], quarterly: [1565000, 1608000, 1649000, 1692000] },
      { id: 'equity', label: 'Vốn chủ sở hữu', isHighlight: true, annual: [109111, 135655, 164835, 198420, 232600], quarterly: [207100, 215800, 224200, 232600] },
      { id: 'npl', label: 'Tỷ lệ nợ xấu (NPL, %)', unit: '%', annual: [0.64, 0.68, 0.98, 1.02, 0.96], quarterly: [1.04, 1.01, 0.98, 0.96] },
      { id: 'llr', label: 'Tỷ lệ bao phủ nợ xấu (LLR, %)', unit: '%', annual: [424, 317, 230, 208, 215], quarterly: [205, 209, 212, 215] },
    ],
    cashFlow: [
      { id: 'cfo', label: 'Lưu chuyển tiền thuần từ HĐKD (CFO)', isHighlight: true, annual: [48200, 62400, 51800, 49200, 51900], quarterly: [11400, 12800, 13500, 14200] },
      { id: 'cfi', label: 'Lưu chuyển tiền từ hoạt động đầu tư (CFI)', isSubItem: true, annual: [-2150, -3420, -2890, -3100, -3450], quarterly: [-780, -860, -890, -920] },
      { id: 'cff', label: 'Lưu chuyển tiền từ hoạt động tài chính (CFF)', isSubItem: true, annual: [-2900, 4200, -1800, 2600, -1200], quarterly: [-300, -300, -300, -300] },
      { id: 'netcf', label: 'Lưu chuyển tiền thuần trong kỳ', isHighlight: true, annual: [43150, 63180, 47110, 48700, 47250], quarterly: [10320, 11640, 12310, 12980] },
    ],
    annualSeries: [
      { period: '2021', revenueBn: 56724, netProfitBn: 21911, roe: 21.4, marginPct: 3.16 },
      { period: '2022', revenueBn: 68083, netProfitBn: 29899, roe: 24.2, marginPct: 3.38 },
      { period: '2023', revenueBn: 67723, netProfitBn: 33033, roe: 21.8, marginPct: 3.12 },
      { period: '2024', revenueBn: 71890, netProfitBn: 34710, roe: 20.1, marginPct: 3.15 },
      { period: '2025', revenueBn: 77940, netProfitBn: 37620, roe: 20.6, marginPct: 3.08 },
    ],
    quarterlySeries: [
      { period: 'Q1/25', revenueBn: 18680, netProfitBn: 8980, roe: 20.2, marginPct: 3.06 },
      { period: 'Q2/25', revenueBn: 19210, netProfitBn: 9260, roe: 20.4, marginPct: 3.07 },
      { period: 'Q3/25', revenueBn: 19660, netProfitBn: 9520, roe: 20.5, marginPct: 3.09 },
      { period: 'Q4/25', revenueBn: 20390, netProfitBn: 9860, roe: 20.6, marginPct: 3.10 },
    ],
  },
  {
    symbol: 'TCB',
    name: 'Ngân hàng TMCP Kỹ thương Việt Nam',
    shortName: 'Techcombank',
    exchange: 'HOSE',
    sectorKey: 'bank',
    sectorLabel: 'Ngân hàng',
    statementType: 'bank',
    price: 25.4,
    changePercent: 2.42,
    marketCapBn: 179450,
    pe: 7.9,
    pb: 1.24,
    roe: 16.4,
    roa: 2.52,
    eps: 3215,
    dividendYield: 5.9,
    headlineThesis:
      'Dẫn đầu nhóm ngân hàng tư nhân về tỷ lệ CASA (39,8%) và NIM (4,28%), hưởng lợi trực tiếp từ sự ấm lại của thị trường bất động sản và chuỗi giá trị khách hàng thu nhập cao.',
    segments: [
      {
        name: 'Thu nhập lãi thuần (Bán lẻ, Nhà ở & DN chuỗi giá trị)',
        revenueSharePct: 74.5,
        profitSharePct: 76.2,
        marginPct: 4.28,
        growthYoY: 22.4,
        driver: 'Cho vay mua nhà, cho vay doanh nghiệp lớn và sản phẩm Sinh lời tự động',
        color: '#0F4C81',
      },
      {
        name: 'Phí dịch vụ & Ngân hàng đầu tư (TCBS, Thẻ, Bancassurance)',
        revenueSharePct: 19.6,
        profitSharePct: 18.8,
        marginPct: 68.5,
        growthYoY: 16.8,
        driver: 'Đóng góp mạnh từ công ty con TCBS (trái phiếu & môi giới) và doanh số thẻ thanh toán',
        color: '#0284C7',
      },
      {
        name: 'Kinh doanh ngoại hối & Chứng khoán đầu tư',
        revenueSharePct: 5.9,
        profitSharePct: 5.0,
        marginPct: 62.0,
        growthYoY: 14.5,
        driver: 'Giao dịch trái phiếu doanh nghiệp & trái phiếu chính phủ',
        color: '#0D9488',
      },
    ],
    strengths: [
      {
        title: 'CASA cao nhất toàn ngành nhờ tính năng Sinh lời tự động',
        metric: 'CASA 39,8% · NIM 4,28%',
        detail: 'Giữ vững vị thế dẫn đầu chi phí huy động khối tư nhân, giúp NIM vượt trội so với trung bình ngành (3,45%).',
      },
      {
        title: 'Hệ sinh thái TCBS mang lại nguồn thu ngoài lãi chất lượng cao',
        metric: 'Thu ngoài lãi 25,5% TOI',
        detail: 'TCBS đóng góp hơn 15% lợi nhuận hợp nhất và là động lực tăng giá trị tài sản khi IPO.',
      },
      {
        title: 'Chính sách cổ tức tiền mặt hấp dẫn & CAR dồi dào',
        metric: 'CAR 14,8% · Cổ tức 1.500đ',
        detail: 'Bộ đệm vốn cấp 1 dày cho phép vừa tăng trưởng tín dụng >18% vừa duy trì cổ tức tiền mặt đều đặn.',
      },
    ],
    watchpoints: [
      {
        title: 'Tỷ trọng tín dụng liên quan Bất động sản & Xây dựng cao',
        metric: '~33% dư nợ cho vay DN',
        detail: 'Dù tập trung vào các chủ đầu tư top đầu có pháp lý tốt, rủi ro chu kỳ BĐS vẫn là yếu tố nhà đầu tư lớn theo dõi sát.',
      },
      {
        title: 'Tỷ lệ bao phủ nợ xấu (LLR) ở mức trung bình khá',
        metric: 'NPL 1,24% · LLR 104%',
        detail: 'Thấp hơn nhóm quốc doanh (150–215%) nhưng tài sản đảm bảo chủ yếu là bất động sản thanh khoản tốt.',
      },
    ],
    dealsAndCatalysts: [
      'Kế hoạch IPO công ty con Chứng khoán Kỹ thương (TCBS) định giá kỳ vọng 3,5–4 tỷ USD',
      'Chi trả cổ tức tiền mặt ổn định 1.500 đồng/cp (~6% lợi suất)',
      'Đà phục hồi giải ngân mua nhà sơ cấp tại Hà Nội và TP.HCM đẩy tín dụng bán lẻ tăng tốc',
    ],
    cashFlowSummary: {
      cfoToNetProfit: 1.26,
      debtToEquity: 5.2,
      metric3Label: 'Hệ số an toàn vốn (CAR)',
      metric3Value: '14,8%',
      verdict: 'Cấu trúc vốn tự có dày nhất trong nhóm ngân hàng tư nhân, tỷ lệ đòn bẩy thấp.',
    },
    incomeStatement: [
      { id: 'nii', label: 'Thu nhập lãi thuần (NII)', isHighlight: true, annual: [26699, 30290, 27691, 35508, 41280], quarterly: [9850, 10180, 10460, 10790] },
      { id: 'fee', label: 'Lãi thuần từ hoạt động dịch vụ', isSubItem: true, annual: [6382, 8527, 8980, 9640, 11120], quarterly: [2620, 2740, 2810, 2950] },
      { id: 'toi', label: 'Tổng thu nhập hoạt động (TOI)', isHighlight: true, annual: [37076, 40902, 40061, 47920, 55420], quarterly: [13210, 13650, 14040, 14520] },
      { id: 'opex', label: 'Chi phí hoạt động (OPEX)', isSubItem: true, annual: [-11173, -13398, -13252, -15380, -17240], quarterly: [-4120, -4250, -4380, -4490] },
      { id: 'prov', label: 'Chi phí dự phòng rủi ro tín dụng', isSubItem: true, annual: [-2665, -1936, -3921, -4390, -5020], quarterly: [-1240, -1260, -1250, -1270] },
      { id: 'pbt', label: 'Lợi nhuận trước thuế (LNTT)', isHighlight: true, annual: [23238, 25568, 22888, 28150, 33160], quarterly: [7850, 8140, 8410, 8760] },
      { id: 'pat', label: 'Lợi nhuận sau thuế cổ đông công ty mẹ', isHighlight: true, annual: [18052, 20150, 18004, 22180, 26190], quarterly: [6210, 6430, 6640, 6910] },
    ],
    balanceSheet: [
      { id: 'assets', label: 'Tổng tài sản', isHighlight: true, annual: [568729, 699033, 849482, 968400, 1118500], quarterly: [1002000, 1038000, 1076000, 1118500] },
      { id: 'loans', label: 'Cho vay khách hàng (ròng)', isSubItem: true, annual: [343606, 415752, 512456, 618200, 738400], quarterly: [646000, 676000, 706000, 738400] },
      { id: 'deposits', label: 'Tiền gửi khách hàng', isSubItem: true, annual: [314753, 358404, 454661, 524800, 614200], quarterly: [545000, 567000, 591000, 614200] },
      { id: 'equity', label: 'Vốn chủ sở hữu', isHighlight: true, annual: [93042, 113425, 131616, 149200, 169800], quarterly: [154100, 159200, 164400, 169800] },
      { id: 'npl', label: 'Tỷ lệ nợ xấu (NPL, %)', unit: '%', annual: [0.66, 0.72, 1.19, 1.32, 1.24], quarterly: [1.31, 1.29, 1.26, 1.24] },
      { id: 'llr', label: 'Tỷ lệ bao phủ nợ xấu (LLR, %)', unit: '%', annual: [163, 125, 102, 101, 104], quarterly: [100, 101, 103, 104] },
    ],
    cashFlow: [
      { id: 'cfo', label: 'Lưu chuyển tiền thuần từ HĐKD (CFO)', isHighlight: true, annual: [24100, 29400, 26800, 28900, 33000], quarterly: [7600, 8100, 8450, 8850] },
      { id: 'cfi', label: 'Lưu chuyển tiền từ hoạt động đầu tư (CFI)', isSubItem: true, annual: [-1250, -1840, -2100, -1950, -2200], quarterly: [-520, -550, -560, -570] },
      { id: 'cff', label: 'Lưu chuyển tiền từ hoạt động tài chính (CFF)', isSubItem: true, annual: [1800, 2400, -1200, -5280, -5280], quarterly: [0, -5280, 0, 0] },
      { id: 'netcf', label: 'Lưu chuyển tiền thuần trong kỳ', isHighlight: true, annual: [24650, 29960, 23500, 21670, 25520], quarterly: [7080, 2270, 7890, 8280] },
    ],
    annualSeries: [
      { period: '2021', revenueBn: 37076, netProfitBn: 18052, roe: 21.7, marginPct: 5.58 },
      { period: '2022', revenueBn: 40902, netProfitBn: 20150, roe: 19.7, marginPct: 5.14 },
      { period: '2023', revenueBn: 40061, netProfitBn: 18004, roe: 14.8, marginPct: 4.02 },
      { period: '2024', revenueBn: 47920, netProfitBn: 22180, roe: 15.8, marginPct: 4.21 },
      { period: '2025', revenueBn: 55420, netProfitBn: 26190, roe: 16.4, marginPct: 4.28 },
    ],
    quarterlySeries: [
      { period: 'Q1/25', revenueBn: 13210, netProfitBn: 6210, roe: 16.0, marginPct: 4.22 },
      { period: 'Q2/25', revenueBn: 13650, netProfitBn: 6430, roe: 16.1, marginPct: 4.25 },
      { period: 'Q3/25', revenueBn: 14040, netProfitBn: 6640, roe: 16.3, marginPct: 4.27 },
      { period: 'Q4/25', revenueBn: 14520, netProfitBn: 6910, roe: 16.4, marginPct: 4.28 },
    ],
  },
  {
    symbol: 'MBB',
    name: 'Ngân hàng TMCP Quân đội',
    shortName: 'MB Bank',
    exchange: 'HOSE',
    sectorKey: 'bank',
    sectorLabel: 'Ngân hàng',
    statementType: 'bank',
    price: 25.9,
    changePercent: 2.37,
    marketCapBn: 137420,
    pe: 5.8,
    pb: 1.18,
    roe: 22.8,
    roa: 2.38,
    eps: 4465,
    dividendYield: 1.9,
    headlineThesis:
      'Tăng trưởng tín dụng top đầu hệ thống (~22%/năm) nhờ nhận chuyển giao OceanBank, kết hợp CASA cao thứ 2 ngành (37,4%) và ROE trên 22% nhưng định giá P/B mới chỉ quanh 1,18x.',
    segments: [
      {
        name: 'Thu nhập lãi thuần (Tín dụng SME, Bán lẻ & DN sản xuất)',
        revenueSharePct: 79.4,
        profitSharePct: 81.2,
        marginPct: 4.42,
        growthYoY: 16.5,
        driver: 'Hạn mức tín dụng vượt trội >20% và tệp 30 triệu khách hàng số App MBBank',
        color: '#0F4C81',
      },
      {
        name: 'Hệ sinh thái công ty con (MBS, MIC, MB Ageas, MCredit)',
        revenueSharePct: 14.2,
        profitSharePct: 12.8,
        marginPct: 44.0,
        growthYoY: 12.4,
        driver: 'Chứng khoán MBS và bảo hiểm phi nhân thọ MIC tăng trưởng ổn định',
        color: '#0284C7',
      },
      {
        name: 'Kinh doanh ngoại hối, Trái phiếu & Thu hồi nợ',
        revenueSharePct: 6.4,
        profitSharePct: 6.0,
        marginPct: 71.0,
        growthYoY: 9.8,
        driver: 'Thu hồi nợ đã xử lý rủi ro và kinh doanh trái phiếu',
        color: '#0D9488',
      },
    ],
    strengths: [
      {
        title: 'ROE hàng đầu ngành kết hợp định giá hấp dẫn',
        metric: 'ROE 22,8% · P/B 1,18x',
        detail: 'Mức sinh lời vốn chủ top 2 hệ thống nhưng định giá thấp hơn trung bình ngành, tạo biên an toàn rõ nét.',
      },
      {
        title: 'Đặc quyền hạn mức tăng trưởng tín dụng cao',
        metric: 'Tín dụng +21,8% YoY',
        detail: 'Nhờ hoàn tất tiếp nhận OceanBank (MBV), MBB được ưu tiên room tín dụng cao hơn đáng kể so với phần còn lại.',
      },
    ],
    watchpoints: [
      {
        title: 'Theo dõi sát chất lượng nợ nhóm 2 và dư nợ tại một số dự án năng lượng/BĐS',
        metric: 'NPL 1,58% · LLR 108%',
        detail: 'Tỷ lệ nợ xấu đã giảm dần so với đỉnh 2024 nhưng vẫn cần tiếp tục duy trì bộ đệm trích lập đều đặn.',
      },
      {
        title: 'Mảng tài chính tiêu dùng (MCredit) phục hồi từ từ',
        metric: 'Chi phí dự phòng 7.120 tỷ',
        detail: 'Áp lực trích lập tại công ty con tài chính tiêu dùng ảnh hưởng nhẹ tới lợi nhuận hợp nhất.',
      },
    ],
    dealsAndCatalysts: [
      'Room tín dụng năm 2026 dự kiến tiếp tục duy trì trên 20% nhờ tái cơ cấu MBV',
      'Kế hoạch chia cổ tức kết hợp tiền mặt (5%) và cổ phiếu (15–20%)',
      'Tiềm năng tăng vốn và thoái bớt tỷ lệ tại công ty con tài chính tiêu dùng',
    ],
    cashFlowSummary: {
      cfoToNetProfit: 1.32,
      debtToEquity: 8.6,
      metric3Label: 'Hệ số an toàn vốn (CAR)',
      metric3Value: '11,4%',
      verdict: 'Dòng tiền hoạt động ổn định, huy động CASA tốt giúp duy trì chi phí vốn cạnh tranh.',
    },
    incomeStatement: [
      { id: 'nii', label: 'Thu nhập lãi thuần (NII)', isHighlight: true, annual: [26200, 36023, 38684, 42950, 49820], quarterly: [11820, 12260, 12610, 13130] },
      { id: 'fee', label: 'Lãi thuần từ hoạt động dịch vụ', isSubItem: true, annual: [4368, 4135, 4086, 4680, 5340], quarterly: [1260, 1310, 1360, 1410] },
      { id: 'toi', label: 'Tổng thu nhập hoạt động (TOI)', isHighlight: true, annual: [36934, 45593, 47306, 53410, 61920], quarterly: [14720, 15280, 15680, 16240] },
      { id: 'opex', label: 'Chi phí hoạt động (OPEX)', isSubItem: true, annual: [-12377, -14815, -14912, -16920, -19310], quarterly: [-4610, -4760, -4890, -5050] },
      { id: 'prov', label: 'Chi phí dự phòng rủi ro tín dụng', isSubItem: true, annual: [-8030, -8048, -6088, -7480, -7120], quarterly: [-1850, -1790, -1760, -1720] },
      { id: 'pbt', label: 'Lợi nhuận trước thuế (LNTT)', isHighlight: true, annual: [16527, 22729, 26306, 29010, 35490], quarterly: [8260, 8730, 9030, 9470] },
      { id: 'pat', label: 'Lợi nhuận sau thuế cổ đông công ty mẹ', isHighlight: true, annual: [12697, 17483, 20677, 22850, 27960], quarterly: [6510, 6880, 7110, 7460] },
    ],
    balanceSheet: [
      { id: 'assets', label: 'Tổng tài sản', isHighlight: true, annual: [607140, 728532, 944954, 1086500, 1284000], quarterly: [1132000, 1181000, 1232000, 1284000] },
      { id: 'loans', label: 'Cho vay khách hàng (ròng)', isSubItem: true, annual: [355079, 449689, 599695, 726400, 884200], quarterly: [762000, 801000, 842000, 884200] },
      { id: 'deposits', label: 'Tiền gửi khách hàng', isSubItem: true, annual: [384692, 443606, 567533, 668200, 792500], quarterly: [696000, 728000, 759000, 792500] },
      { id: 'equity', label: 'Vốn chủ sở hữu', isHighlight: true, annual: [62486, 79613, 96846, 115900, 141200], quarterly: [121800, 127900, 134400, 141200] },
      { id: 'npl', label: 'Tỷ lệ nợ xấu (NPL, %)', unit: '%', annual: [0.90, 1.09, 1.60, 1.78, 1.58], quarterly: [1.74, 1.68, 1.62, 1.58] },
      { id: 'llr', label: 'Tỷ lệ bao phủ nợ xấu (LLR, %)', unit: '%', annual: [268, 238, 117, 102, 108], quarterly: [103, 105, 106, 108] },
    ],
    cashFlow: [
      { id: 'cfo', label: 'Lưu chuyển tiền thuần từ HĐKD (CFO)', isHighlight: true, annual: [28400, 31200, 34900, 33800, 36900], quarterly: [8600, 9100, 9400, 9800] },
      { id: 'cfi', label: 'Lưu chuyển tiền từ hoạt động đầu tư (CFI)', isSubItem: true, annual: [-1980, -2450, -2820, -2940, -3100], quarterly: [-740, -760, -790, -810] },
      { id: 'cff', label: 'Lưu chuyển tiền từ hoạt động tài chính (CFF)', isSubItem: true, annual: [1200, -1400, -2250, -2640, -2800], quarterly: [0, -2800, 0, 0] },
      { id: 'netcf', label: 'Lưu chuyển tiền thuần trong kỳ', isHighlight: true, annual: [27620, 27350, 29830, 28220, 31000], quarterly: [7860, 5540, 8610, 8990] },
    ],
    annualSeries: [
      { period: '2021', revenueBn: 36934, netProfitBn: 12697, roe: 23.6, marginPct: 5.12 },
      { period: '2022', revenueBn: 45593, netProfitBn: 17483, roe: 25.8, marginPct: 5.64 },
      { period: '2023', revenueBn: 47306, netProfitBn: 20677, roe: 24.5, marginPct: 4.82 },
      { period: '2024', revenueBn: 53410, netProfitBn: 22850, roe: 22.1, marginPct: 4.35 },
      { period: '2025', revenueBn: 61920, netProfitBn: 27960, roe: 22.8, marginPct: 4.42 },
    ],
    quarterlySeries: [
      { period: 'Q1/25', revenueBn: 14720, netProfitBn: 6510, roe: 22.3, marginPct: 4.36 },
      { period: 'Q2/25', revenueBn: 15280, netProfitBn: 6880, roe: 22.5, marginPct: 4.39 },
      { period: 'Q3/25', revenueBn: 15680, netProfitBn: 7110, roe: 22.7, marginPct: 4.41 },
      { period: 'Q4/25', revenueBn: 16240, netProfitBn: 7460, roe: 22.8, marginPct: 4.42 },
    ],
  },
  {
    symbol: 'ACB',
    name: 'Ngân hàng TMCP Á Châu',
    shortName: 'ACB',
    exchange: 'HOSE',
    sectorKey: 'bank',
    sectorLabel: 'Ngân hàng',
    statementType: 'bank',
    price: 26.2,
    changePercent: 1.55,
    marketCapBn: 117020,
    pe: 6.4,
    pb: 1.32,
    roe: 22.4,
    roa: 2.31,
    eps: 4090,
    dividendYield: 3.8,
    headlineThesis:
      'Ngân hàng bán lẻ thận trọng nhất khối tư nhân: không nắm trái phiếu doanh nghiệp, 92% dư nợ là bán lẻ & SME, nợ xấu duy trì thấp (1,34%) và ROE trên 22% suốt 5 năm liên tiếp.',
    segments: [
      {
        name: 'Thu nhập lãi thuần (Bán lẻ & Doanh nghiệp SME)',
        revenueSharePct: 81.2,
        profitSharePct: 82.8,
        marginPct: 3.84,
        growthYoY: 13.4,
        driver: 'Cho vay hộ kinh doanh, mua nhà và doanh nghiệp vừa & nhỏ khu vực phía Nam',
        color: '#0F4C81',
      },
      {
        name: 'Dịch vụ thanh toán, Thẻ & Bancassurance (Sun Life)',
        revenueSharePct: 12.1,
        profitSharePct: 11.4,
        marginPct: 64.2,
        growthYoY: 9.2,
        driver: 'Phí thẻ quốc tế và phân phối bảo hiểm độc quyền',
        color: '#0284C7',
      },
      {
        name: 'Kinh doanh ngoại hối & Công ty con ACBS',
        revenueSharePct: 6.7,
        profitSharePct: 5.8,
        marginPct: 59.0,
        growthYoY: 18.6,
        driver: 'Chứng khoán ACBS mở rộng dư nợ margin và mảng ngoại hối xuất nhập khẩu',
        color: '#0D9488',
      },
    ],
    strengths: [
      {
        title: 'Bảng cân đối sạch, không dính rủi ro trái phiếu doanh nghiệp',
        metric: 'TPDN = 0% · NPL 1,34%',
        detail: 'Khẩu vị rủi ro kỷ luật giúp ACB gần như miễn nhiễm với sóng vỡ nợ trái phiếu doanh nghiệp.',
      },
      {
        title: 'Khả năng sinh lời ổn định hàng đầu khối tư nhân',
        metric: 'ROE 22,4% · Cổ tức đều',
        detail: 'Duy trì chia cổ tức 25%/năm (10% tiền mặt + 15% cổ phiếu) liên tục nhiều năm.',
      },
    ],
    watchpoints: [
      {
        title: 'Tỷ lệ bao phủ nợ xấu giảm nhẹ theo mặt bằng chung bán lẻ',
        metric: 'LLR 82% · CASA 22,6%',
        detail: 'CASA thấp hơn TCB/MBB nên chi phí vốn kém lợi thế hơn khi lãi suất huy động tăng.',
      },
    ],
    dealsAndCatalysts: [
      'Tăng vốn cho công ty con ACBS lên 10.000 tỷ để mở rộng thị phần môi giới và margin',
      'Duy trì cổ tức 10% tiền mặt + 15% cổ phiếu hàng năm',
      'Đẩy mạnh mở rộng tệp khách hàng doanh nghiệp FDI và SME tại miền Bắc',
    ],
    cashFlowSummary: {
      cfoToNetProfit: 1.24,
      debtToEquity: 8.1,
      metric3Label: 'Hệ số an toàn vốn (CAR)',
      metric3Value: '12,2%',
      verdict: 'Chất lượng dòng tiền đều đặn, quản trị thanh khoản bảo thủ.',
    },
    incomeStatement: [
      { id: 'nii', label: 'Thu nhập lãi thuần (NII)', isHighlight: true, annual: [18945, 23534, 24960, 28140, 31890], quarterly: [7640, 7880, 8090, 8280] },
      { id: 'fee', label: 'Lãi thuần từ hoạt động dịch vụ', isSubItem: true, annual: [2894, 3526, 2928, 3360, 3690], quarterly: [880, 910, 940, 960] },
      { id: 'toi', label: 'Tổng thu nhập hoạt động (TOI)', isHighlight: true, annual: [23564, 28790, 32747, 34920, 39280], quarterly: [9420, 9710, 9960, 10190] },
      { id: 'opex', label: 'Chi phí hoạt động (OPEX)', isSubItem: true, annual: [-8229, -11598, -10875, -11980, -13320], quarterly: [-3210, -3290, -3380, -3440] },
      { id: 'prov', label: 'Chi phí dự phòng rủi ro tín dụng', isSubItem: true, annual: [-3336, -71, -1804, -1720, -1890], quarterly: [-460, -470, -480, -480] },
      { id: 'pbt', label: 'Lợi nhuận trước thuế (LNTT)', isHighlight: true, annual: [11998, 17114, 20068, 21220, 24070], quarterly: [5750, 5950, 6100, 6270] },
      { id: 'pat', label: 'Lợi nhuận sau thuế cổ đông công ty mẹ', isHighlight: true, annual: [9603, 13688, 16045, 16980, 19260], quarterly: [4600, 4760, 4880, 5020] },
    ],
    balanceSheet: [
      { id: 'assets', label: 'Tổng tài sản', isHighlight: true, annual: [527770, 607875, 718795, 814200, 932500], quarterly: [842000, 871000, 902000, 932500] },
      { id: 'loans', label: 'Cho vay khách hàng (ròng)', isSubItem: true, annual: [356051, 408867, 482235, 568400, 661200], quarterly: [591000, 614000, 637000, 661200] },
      { id: 'deposits', label: 'Tiền gửi khách hàng', isSubItem: true, annual: [379921, 413953, 482703, 542100, 618400], quarterly: [560000, 579000, 598000, 618400] },
      { id: 'equity', label: 'Vốn chủ sở hữu', isHighlight: true, annual: [44901, 58439, 70956, 83600, 98400], quarterly: [87200, 90800, 94500, 98400] },
      { id: 'npl', label: 'Tỷ lệ nợ xấu (NPL, %)', unit: '%', annual: [0.78, 0.74, 1.22, 1.46, 1.34], quarterly: [1.44, 1.40, 1.37, 1.34] },
      { id: 'llr', label: 'Tỷ lệ bao phủ nợ xấu (LLR, %)', unit: '%', annual: [209, 159, 91, 80, 82], quarterly: [80, 81, 81, 82] },
    ],
    cashFlow: [
      { id: 'cfo', label: 'Lưu chuyển tiền thuần từ HĐKD (CFO)', isHighlight: true, annual: [15200, 17800, 19400, 20800, 23880], quarterly: [5600, 5850, 6080, 6350] },
      { id: 'cfi', label: 'Lưu chuyển tiền từ hoạt động đầu tư (CFI)', isSubItem: true, annual: [-840, -920, -1100, -1180, -1240], quarterly: [-300, -310, -310, -320] },
      { id: 'cff', label: 'Lưu chuyển tiền từ hoạt động tài chính (CFF)', isSubItem: true, annual: [-1200, -2100, -3880, -4460, -4460], quarterly: [0, -4460, 0, 0] },
      { id: 'netcf', label: 'Lưu chuyển tiền thuần trong kỳ', isHighlight: true, annual: [13160, 14780, 14420, 15160, 18180], quarterly: [5300, 1080, 5770, 6030] },
    ],
    annualSeries: [
      { period: '2021', revenueBn: 23564, netProfitBn: 9603, roe: 23.9, marginPct: 4.02 },
      { period: '2022', revenueBn: 28790, netProfitBn: 13688, roe: 26.5, marginPct: 4.24 },
      { period: '2023', revenueBn: 32747, netProfitBn: 16045, roe: 24.8, marginPct: 3.91 },
      { period: '2024', revenueBn: 34920, netProfitBn: 16980, roe: 22.0, marginPct: 3.80 },
      { period: '2025', revenueBn: 39280, netProfitBn: 19260, roe: 22.4, marginPct: 3.84 },
    ],
    quarterlySeries: [
      { period: 'Q1/25', revenueBn: 9420, netProfitBn: 4600, roe: 22.1, marginPct: 3.81 },
      { period: 'Q2/25', revenueBn: 9710, netProfitBn: 4760, roe: 22.2, marginPct: 3.83 },
      { period: 'Q3/25', revenueBn: 9960, netProfitBn: 4880, roe: 22.3, marginPct: 3.84 },
      { period: 'Q4/25', revenueBn: 10190, netProfitBn: 5020, roe: 22.4, marginPct: 3.85 },
    ],
  },

  // ===================== CHỨNG KHOÁN =====================
  {
    symbol: 'SSI',
    name: 'Công ty CP Chứng khoán SSI',
    shortName: 'Chứng khoán SSI',
    exchange: 'HOSE',
    sectorKey: 'securities',
    sectorLabel: 'Chứng khoán',
    statementType: 'securities',
    price: 27.1,
    changePercent: 3.04,
    marketCapBn: 53280,
    pe: 15.6,
    pb: 1.98,
    roe: 13.4,
    roa: 4.85,
    eps: 1735,
    dividendYield: 3.7,
    headlineThesis:
      'Đầu ngành chứng khoán về quy mô vốn chủ sở hữu (~27 nghìn tỷ) và dư nợ cho vay Margin (22,8 nghìn tỷ); hưởng lợi mạnh nhất từ hệ thống KRX và lộ trình nâng hạng FTSE Emerging Markets.',
    segments: [
      {
        name: 'Cho vay Margin & Ứng trước tiền bán',
        revenueSharePct: 43.8,
        profitSharePct: 51.2,
        marginPct: 76.4,
        growthYoY: 28.5,
        driver: 'Dư nợ margin lập đỉnh 22.800 tỷ đồng, lãi suất cho vay duy trì ~10,8%/năm',
        color: '#0F4C81',
      },
      {
        name: 'Tự doanh tài sản tài chính (FVTPL & Trái phiếu/CD)',
        revenueSharePct: 32.4,
        profitSharePct: 29.8,
        marginPct: 68.0,
        growthYoY: 14.2,
        driver: 'Danh mục lớn chứng chỉ tiền gửi (CD) và trái phiếu ngân hàng thanh khoản cao, rủi ro thấp',
        color: '#0284C7',
      },
      {
        name: 'Môi giới chứng khoán (Bán lẻ & Định chế ngoại)',
        revenueSharePct: 18.6,
        profitSharePct: 13.4,
        marginPct: 31.5,
        growthYoY: 19.4,
        driver: 'Thị phần HOSE giữ vững top 2 (~9,4%) và vị thế dẫn đầu khách hàng tổ chức nước ngoài',
        color: '#0D9488',
      },
      {
        name: 'Ngân hàng đầu tư (IB) & Quản lý quỹ SSIAM',
        revenueSharePct: 5.2,
        profitSharePct: 5.6,
        marginPct: 54.0,
        growthYoY: 22.0,
        driver: 'Tư vấn phát hành tăng vốn, M&A và quỹ ETF nội địa',
        color: '#64748B',
      },
    ],
    strengths: [
      {
        title: 'Dư địa cho vay Margin còn rất lớn so với trần 200% VCSH',
        metric: 'Margin/VCSH 84,8%',
        detail: 'Vốn chủ sở hữu lớn nhất ngành cho phép SSI mở rộng thêm hơn 30.000 tỷ dư nợ margin mà không đụng trần pháp lý.',
      },
      {
        title: 'Tâm điểm đón dòng vốn ngoại khi nâng hạng & triển khai Non-Prefunding',
        metric: 'Top 1–2 khách hàng tổ chức',
        detail: 'Hạ tầng giao dịch và năng lực bảo lãnh thanh toán (Non-Prefunding) giúp SSI chiếm ưu thế lớn với các quỹ ngoại.',
      },
    ],
    watchpoints: [
      {
        title: 'Biên lợi nhuận mảng môi giới bị nén do cạnh tranh Zero-Fee',
        metric: 'Biên môi giới ~31,5%',
        detail: 'Áp lực miễn phí giao dịch từ các công ty chứng khoán trực thuộc ngân hàng làm giảm đóng góp ròng của mảng môi giới.',
      },
      {
        title: 'Pha loãng ngắn hạn sau các đợt tăng vốn liên tiếp',
        metric: 'ROE 13,4% (vừa tăng vốn)',
        detail: 'Cần thanh khoản thị trường duy trì trên 20.000 tỷ/phiên để hấp thụ hết vốn mới và kéo ROE lên >15%.',
      },
    ],
    dealsAndCatalysts: [
      'Triển khai sản phẩm Non-Prefunding (NPF) cho nhà đầu tư tổ chức nước ngoài',
      'Hưởng lợi trực tiếp khi FTSE Russell công bố nâng hạng thị trường Việt Nam',
      'Kế hoạch phát hành riêng lẻ 104 triệu cổ phiếu cho đối tác chiến lược quốc tế',
    ],
    cashFlowSummary: {
      cfoToNetProfit: 0.72,
      debtToEquity: 1.62,
      metric3Label: 'Dư nợ Margin / VCSH',
      metric3Value: '84,8% (Trần 200%)',
      verdict: 'Đòn bẩy nợ vay ngắn hạn dùng để tài trợ cho vay margin và danh mục CD an toàn.',
    },
    incomeStatement: [
      { id: 'rev', label: 'Tổng doanh thu hoạt động', isHighlight: true, annual: [7449, 6335, 7157, 8520, 9940], quarterly: [2280, 2410, 2560, 2690] },
      { id: 'margin_rev', label: 'Lãi từ các khoản cho vay và phải thu (Margin)', isSubItem: true, annual: [1585, 1742, 1564, 2180, 2890], quarterly: [660, 705, 745, 780] },
      { id: 'fvtpl_rev', label: 'Lãi từ tài sản tài chính FVTPL (Tự doanh)', isSubItem: true, annual: [2480, 2060, 3160, 3580, 3920], quarterly: [910, 955, 1010, 1045] },
      { id: 'brok_rev', label: 'Doanh thu nghiệp vụ môi giới', isSubItem: true, annual: [2519, 1712, 1495, 1790, 2080], quarterly: [480, 505, 535, 560] },
      { id: 'opex', label: 'Chi phí hoạt động & Chi phí tài chính', isSubItem: true, annual: [-4084, -4225, -4309, -4960, -5620], quarterly: [-1310, -1370, -1440, -1500] },
      { id: 'pbt', label: 'Lợi nhuận trước thuế (LNTT)', isHighlight: true, annual: [3365, 2110, 2848, 3560, 4320], quarterly: [970, 1040, 1120, 1190] },
      { id: 'pat', label: 'Lợi nhuận sau thuế (LNST)', isHighlight: true, annual: [2695, 1698, 2295, 2860, 3480], quarterly: [780, 838, 902, 960] },
    ],
    balanceSheet: [
      { id: 'assets', label: 'Tổng tài sản', isHighlight: true, annual: [50793, 52226, 69241, 73850, 82400], quarterly: [75400, 77800, 80100, 82400] },
      { id: 'margin', label: 'Các khoản cho vay (Margin & Ứng trước)', isSubItem: true, annual: [23698, 11057, 15134, 19450, 22820], quarterly: [20100, 21050, 21900, 22820] },
      { id: 'fvtpl', label: 'Tài sản tài chính FVTPL (Tự doanh)', isSubItem: true, annual: [12580, 30088, 43554, 42100, 45200], quarterly: [42600, 43400, 44300, 45200] },
      { id: 'debt', label: 'Nợ vay tài chính ngắn hạn', isSubItem: true, annual: [31150, 27890, 42850, 43900, 48100], quarterly: [44800, 45900, 47000, 48100] },
      { id: 'equity', label: 'Vốn chủ sở hữu', isHighlight: true, annual: [14220, 22384, 23244, 25620, 26910], quarterly: [25950, 26280, 26600, 26910] },
    ],
    cashFlow: [
      { id: 'cfo', label: 'Lưu chuyển tiền thuần từ HĐKD (CFO)', isHighlight: true, annual: [-9800, 4200, -5600, -1850, 2510], quarterly: [420, 580, 710, 800] },
      { id: 'cfi', label: 'Lưu chuyển tiền từ hoạt động đầu tư (CFI)', isSubItem: true, annual: [-420, -280, -350, -410, -480], quarterly: [-110, -120, -120, -130] },
      { id: 'cff', label: 'Lưu chuyển tiền từ hoạt động tài chính (CFF)', isSubItem: true, annual: [11200, -2400, 6800, 3420, -1250], quarterly: [-200, -650, -200, -200] },
      { id: 'netcf', label: 'Lưu chuyển tiền thuần trong kỳ', isHighlight: true, annual: [980, 1520, 850, 1160, 780], quarterly: [110, -190, 390, 470] },
    ],
    annualSeries: [
      { period: '2021', revenueBn: 7449, netProfitBn: 2695, roe: 22.4, marginPct: 36.2 },
      { period: '2022', revenueBn: 6335, netProfitBn: 1698, roe: 9.3, marginPct: 26.8 },
      { period: '2023', revenueBn: 7157, netProfitBn: 2295, roe: 10.1, marginPct: 32.1 },
      { period: '2024', revenueBn: 8520, netProfitBn: 2860, roe: 11.7, marginPct: 33.6 },
      { period: '2025', revenueBn: 9940, netProfitBn: 3480, roe: 13.4, marginPct: 35.0 },
    ],
    quarterlySeries: [
      { period: 'Q1/25', revenueBn: 2280, netProfitBn: 780, roe: 12.2, marginPct: 34.2 },
      { period: 'Q2/25', revenueBn: 2410, netProfitBn: 838, roe: 12.6, marginPct: 34.8 },
      { period: 'Q3/25', revenueBn: 2560, netProfitBn: 902, roe: 13.0, marginPct: 35.2 },
      { period: 'Q4/25', revenueBn: 2690, netProfitBn: 960, roe: 13.4, marginPct: 35.7 },
    ],
  },
  {
    symbol: 'VCI',
    name: 'Công ty CP Chứng khoán Vietcap',
    shortName: 'Vietcap (VCI)',
    exchange: 'HOSE',
    sectorKey: 'securities',
    sectorLabel: 'Chứng khoán',
    statementType: 'securities',
    price: 36.8,
    changePercent: 3.37,
    marketCapBn: 26420,
    pe: 21.4,
    pb: 2.38,
    roe: 11.8,
    roa: 5.42,
    eps: 1720,
    dividendYield: 1.6,
    headlineThesis:
      'Thế mạnh số 1 mảng Ngân hàng đầu tư (IB) và khách hàng tổ chức nước ngoài (~30% thị phần khối ngoại), đồng thời nắm danh mục đầu tư cổ phiếu AFS giá vốn thấp với khoản lãi chưa thực hiện lớn.',
    segments: [
      {
        name: 'Tự doanh & Hiện thực hóa danh mục AFS (Cổ phiếu đầu ngành)',
        revenueSharePct: 41.5,
        profitSharePct: 48.0,
        marginPct: 74.2,
        growthYoY: 36.4,
        driver: 'Nắm giữ các cổ phiếu tăng trưởng tốt (IDP, KDH, MWG, FPT, PNJ...) hạch toán AFS',
        color: '#0F4C81',
      },
      {
        name: 'Cho vay Margin',
        revenueSharePct: 32.8,
        profitSharePct: 34.5,
        marginPct: 78.0,
        growthYoY: 31.2,
        driver: 'Mở rộng nhanh quy mô margin sau đợt tăng vốn lên >11.000 tỷ',
        color: '#0284C7',
      },
      {
        name: 'Môi giới (Dẫn đầu khách hàng định chế ngoại)',
        revenueSharePct: 19.2,
        profitSharePct: 12.1,
        marginPct: 34.0,
        growthYoY: 26.8,
        driver: 'Thị phần môi giới HOSE vươn lên top 5 (~6,8%) với tỷ suất phí cao hơn trung bình ngành',
        color: '#0D9488',
      },
      {
        name: 'Tư vấn M&A & Bảo lãnh phát hành (IB)',
        revenueSharePct: 6.5,
        profitSharePct: 5.4,
        marginPct: 62.0,
        growthYoY: 45.0,
        driver: 'Các thương vụ M&A lớn trong lĩnh vực bán lẻ, tiêu dùng và y tế',
        color: '#64748B',
      },
    ],
    strengths: [
      {
        title: 'Khoản lãi tiềm ẩn lớn từ danh mục AFS chưa ghi nhận vào KQKD',
        metric: 'Danh mục AFS ~8.400 tỷ',
        detail: 'Chênh lệch đánh giá lại danh mục AFS ghi trực tiếp vào VCSH, tạo "của để dành" cho lợi nhuận các quý tới.',
      },
      {
        title: 'Định vị dẫn đầu khách hàng ngoại và IB',
        metric: '~30% thị phần khối ngoại',
        detail: 'Biên phí môi giới cao hơn nhóm đánh mạnh vào khách hàng cá nhân miễn phí.',
      },
    ],
    watchpoints: [
      {
        title: 'Lợi nhuận biến động theo nhịp chốt lời tự doanh & tiến độ deal IB',
        metric: 'Tự doanh chiếm 48% LN',
        detail: 'Nhạy cảm với xu hướng thị trường chung do tỷ trọng đầu tư cổ phiếu cao hơn SSI.',
      },
    ],
    dealsAndCatalysts: [
      'Pipeline thương vụ IB trị giá hàng chục nghìn tỷ (thoái vốn doanh nghiệp tiêu dùng, IPO chuỗi bán lẻ)',
      'Tăng vốn mạnh từ phát hành riêng lẻ 143,6 triệu cổ phiếu cho quỹ ngoại, mở rộng hạn mức Margin',
      'Hưởng lợi trực tiếp từ dòng vốn quỹ chủ động khi Việt Nam tiến gần nâng hạng',
    ],
    cashFlowSummary: {
      cfoToNetProfit: 0.68,
      debtToEquity: 1.08,
      metric3Label: 'Dư nợ Margin / VCSH',
      metric3Value: '98,4% (Trần 200%)',
      verdict: 'Cơ cấu tài chính cân bằng sau đợt tăng vốn riêng lẻ, dư địa margin rộng.',
    },
    incomeStatement: [
      { id: 'rev', label: 'Tổng doanh thu hoạt động', isHighlight: true, annual: [3707, 3156, 2472, 3695, 4580], quarterly: [1040, 1110, 1180, 1250] },
      { id: 'margin_rev', label: 'Lãi từ cho vay Margin', isSubItem: true, annual: [620, 680, 690, 920, 1340], quarterly: [305, 325, 345, 365] },
      { id: 'fvtpl_rev', label: 'Lãi từ bán tài sản tài chính (Tự doanh)', isSubItem: true, annual: [2040, 1520, 1080, 1790, 2060], quarterly: [465, 500, 535, 560] },
      { id: 'brok_rev', label: 'Doanh thu môi giới & IB', isSubItem: true, annual: [980, 890, 660, 945, 1140], quarterly: [260, 275, 290, 315] },
      { id: 'opex', label: 'Chi phí hoạt động & Tài chính', isSubItem: true, annual: [-1857, -2096, -1902, -2585, -3040], quarterly: [-695, -740, -785, -820] },
      { id: 'pbt', label: 'Lợi nhuận trước thuế (LNTT)', isHighlight: true, annual: [1850, 1060, 570, 1110, 1540], quarterly: [345, 370, 395, 430] },
      { id: 'pat', label: 'Lợi nhuận sau thuế (LNST)', isHighlight: true, annual: [1498, 869, 492, 925, 1245], quarterly: [280, 298, 320, 347] },
    ],
    balanceSheet: [
      { id: 'assets', label: 'Tổng tài sản', isHighlight: true, annual: [16636, 14243, 17255, 23800, 27400], quarterly: [24600, 25500, 26400, 27400] },
      { id: 'margin', label: 'Dư nợ cho vay Margin', isSubItem: true, annual: [7650, 5279, 7990, 10200, 11950], quarterly: [10600, 11050, 11500, 11950] },
      { id: 'fvtpl', label: 'Danh mục tự doanh (FVTPL + AFS)', isSubItem: true, annual: [6210, 5940, 6820, 8950, 10420], quarterly: [9300, 9680, 10040, 10420] },
      { id: 'debt', label: 'Nợ vay tài chính', isSubItem: true, annual: [8120, 6320, 8960, 11850, 13100], quarterly: [12150, 12480, 12790, 13100] },
      { id: 'equity', label: 'Vốn chủ sở hữu', isHighlight: true, annual: [6542, 6495, 7371, 10940, 12140], quarterly: [11220, 11510, 11820, 12140] },
    ],
    cashFlow: [
      { id: 'cfo', label: 'Lưu chuyển tiền thuần từ HĐKD (CFO)', isHighlight: true, annual: [-2150, 1840, -1420, -1980, 850], quarterly: [160, 200, 230, 260] },
      { id: 'cfi', label: 'Lưu chuyển tiền từ hoạt động đầu tư (CFI)', isSubItem: true, annual: [-120, -90, -110, -140, -160], quarterly: [-35, -40, -40, -45] },
      { id: 'cff', label: 'Lưu chuyển tiền từ hoạt động tài chính (CFF)', isSubItem: true, annual: [2600, -1200, 1950, 3250, -320], quarterly: [-80, -80, -80, -80] },
      { id: 'netcf', label: 'Lưu chuyển tiền thuần trong kỳ', isHighlight: true, annual: [330, 550, 420, 1130, 370], quarterly: [45, 80, 110, 135] },
    ],
    annualSeries: [
      { period: '2021', revenueBn: 3707, netProfitBn: 1498, roe: 27.1, marginPct: 40.4 },
      { period: '2022', revenueBn: 3156, netProfitBn: 869, roe: 13.3, marginPct: 27.5 },
      { period: '2023', revenueBn: 2472, netProfitBn: 492, roe: 7.1, marginPct: 19.9 },
      { period: '2024', revenueBn: 3695, netProfitBn: 925, roe: 10.1, marginPct: 25.0 },
      { period: '2025', revenueBn: 4580, netProfitBn: 1245, roe: 11.8, marginPct: 27.2 },
    ],
    quarterlySeries: [
      { period: 'Q1/25', revenueBn: 1040, netProfitBn: 280, roe: 10.6, marginPct: 26.9 },
      { period: 'Q2/25', revenueBn: 1110, netProfitBn: 298, roe: 11.0, marginPct: 26.8 },
      { period: 'Q3/25', revenueBn: 1180, netProfitBn: 320, roe: 11.4, marginPct: 27.1 },
      { period: 'Q4/25', revenueBn: 1250, netProfitBn: 347, roe: 11.8, marginPct: 27.8 },
    ],
  },

  // ===================== BẤT ĐỘNG SẢN =====================
  {
    symbol: 'VHM',
    name: 'Công ty CP Vinhomes',
    shortName: 'Vinhomes',
    exchange: 'HOSE',
    sectorKey: 'realestate',
    sectorLabel: 'Bất động sản',
    statementType: 'corporate',
    price: 42.3,
    changePercent: -0.94,
    marketCapBn: 173740,
    pe: 5.3,
    pb: 0.89,
    roe: 17.8,
    roa: 6.45,
    eps: 7980,
    dividendYield: 0,
    headlineThesis:
      'Nhà phát triển đại đô thị lớn nhất Việt Nam với doanh số chưa ghi nhận (unbilled bookings) đạt 118 nghìn tỷ đồng và định giá P/B thấp lịch sử (0,89x).',
    segments: [
      {
        name: 'Chuyển nhượng BĐS Đại đô thị (Bán lẻ & Bán buôn lô lớn)',
        revenueSharePct: 76.4,
        profitSharePct: 83.2,
        marginPct: 38.5,
        growthYoY: 8.2,
        driver: 'Bàn giao Vinhomes Royal Island (Vũ Yên), Ocean Park 2-3 và các giao dịch bán buôn lô lớn',
        color: '#0F4C81',
      },
      {
        name: 'Dịch vụ Tổng thầu xây dựng & Tư vấn thiết kế',
        revenueSharePct: 13.8,
        profitSharePct: 8.6,
        marginPct: 18.2,
        growthYoY: 14.5,
        driver: 'Thi công cho các dự án hợp tác kinh doanh (BCC) và đối tác',
        color: '#0284C7',
      },
      {
        name: 'Cho thuê & Quản lý vận hành đô thị',
        revenueSharePct: 9.8,
        profitSharePct: 8.2,
        marginPct: 34.0,
        growthYoY: 16.2,
        driver: 'Dòng tiền định kỳ từ phí quản lý cư dân và khu công nghiệp VHM IZ',
        color: '#0D9488',
      },
    ],
    strengths: [
      {
        title: 'Doanh số chưa ghi nhận (Backlog) khổng lồ đảm bảo lợi nhuận 2 năm tới',
        metric: 'Backlog 118.000 tỷ đồng',
        detail: 'Khoản người mua trả tiền trước và doanh số bán buôn lớn giúp khả năng hoàn thành kế hoạch lợi nhuận rất cao.',
      },
      {
        title: 'Quỹ đất sạch >19.000 ha lớn nhất sàn niêm yết',
        metric: 'Định giá P/B 0,89x',
        detail: 'Lợi thế tuyệt đối về quy mô pháp lý và tiến độ triển khai các đại dự án tại Hà Nội, Hải Phòng, Long An, TP.HCM.',
      },
    ],
    watchpoints: [
      {
        title: 'Các khoản phải thu & cho vay bên liên quan chiếm tỷ trọng đáng chú ý',
        metric: 'Nợ vay ròng/VCSH 28%',
        detail: 'Nhà đầu tư tổ chức luôn chiết khấu định giá do dòng tiền liên kết trong hệ sinh thái tập đoàn.',
      },
      {
        title: 'Áp lực hấp thụ nguồn cung nhà ở thấp tầng giá trị lớn',
        metric: 'Biên gộp giảm nhẹ về 34%',
        detail: 'Cần theo dõi tốc độ bán hàng thực tế tại Vinhomes Global Gate (Cổ Loa) và Wonder Park (Đan Phượng).',
      },
    ],
    dealsAndCatalysts: [
      'Mở bán & ghi nhận dòng tiền từ 2 siêu dự án Vinhomes Cổ Loa và Vinhomes Đan Phượng (Hà Nội)',
      'Hoàn tất thương vụ mua lại cổ phiếu quỹ quy mô lớn hỗ trợ giá trị sổ sách/cổ phiếu',
      'Khởi công đại dự án Cần Giờ và các khu công nghiệp tại Hải Phòng, Hà Tĩnh',
    ],
    cashFlowSummary: {
      cfoToNetProfit: 0.94,
      debtToEquity: 0.36,
      metric3Label: 'Người mua trả tiền trước',
      metric3Value: '46.200 tỷ đồng',
      verdict: 'Đòn bẩy nợ vay ròng/VCSH chỉ 28% — an toàn nhất trong nhóm BĐS vốn hóa lớn.',
    },
    incomeStatement: [
      { id: 'rev', label: 'Doanh thu thuần (cả BCC quy đổi)', isHighlight: true, annual: [84986, 62393, 103557, 102400, 114800], quarterly: [24800, 28600, 29900, 31500] },
      { id: 'gp', label: 'Lợi nhuận gộp', isSubItem: true, annual: [48470, 30570, 35584, 34200, 39150], quarterly: [8420, 9760, 10210, 10760] },
      { id: 'fin', label: 'Doanh thu tài chính (chuyển nhượng dự án BCC)', isSubItem: true, annual: [11240, 16980, 19420, 18600, 16400], quarterly: [3900, 4100, 4150, 4250] },
      { id: 'sga', label: 'Chi phí bán hàng & Quản lý DN', isSubItem: true, annual: [-5940, -5620, -7640, -8120, -8680], quarterly: [-2040, -2140, -2210, -2290] },
      { id: 'pbt', label: 'Lợi nhuận trước thuế (LNTT)', isHighlight: true, annual: [48252, 38643, 43326, 40850, 43920], quarterly: [9540, 10920, 11410, 12050] },
      { id: 'pat', label: 'Lợi nhuận sau thuế cổ đông công ty mẹ', isHighlight: true, annual: [38825, 28831, 33371, 31800, 34450], quarterly: [7480, 8560, 8950, 9460] },
    ],
    balanceSheet: [
      { id: 'assets', label: 'Tổng tài sản', isHighlight: true, annual: [230516, 361813, 444631, 512400, 562800], quarterly: [524000, 536500, 549200, 562800] },
      { id: 'cash', label: 'Tiền & Tiền gửi ngắn hạn', isSubItem: true, annual: [10824, 15210, 17940, 21800, 26400], quarterly: [22600, 23900, 25100, 26400] },
      { id: 'inv', label: 'Hàng tồn kho (BĐS đang xây dựng)', isSubItem: true, annual: [28581, 64362, 55318, 62400, 68900], quarterly: [63800, 65400, 67200, 68900] },
      { id: 'adv', label: 'Người mua trả tiền trước ngắn hạn', isSubItem: true, annual: [14820, 61420, 35890, 41600, 46200], quarterly: [42800, 44100, 45200, 46200] },
      { id: 'debt', label: 'Tổng nợ vay tài chính', isSubItem: true, annual: [19920, 36180, 56684, 71200, 74500], quarterly: [72100, 72900, 73800, 74500] },
      { id: 'equity', label: 'Vốn chủ sở hữu', isHighlight: true, annual: [131407, 148522, 182636, 198500, 206900], quarterly: [199800, 202100, 204500, 206900] },
    ],
    cashFlow: [
      { id: 'cfo', label: 'Lưu chuyển tiền thuần từ HĐKD (CFO)', isHighlight: true, annual: [26400, 29100, 24800, 28900, 32400], quarterly: [7100, 8050, 8450, 8800] },
      { id: 'cfi', label: 'Lưu chuyển tiền từ hoạt động đầu tư (CFI)', isSubItem: true, annual: [-18400, -34200, -39500, -24200, -21600], quarterly: [-5100, -5400, -5500, -5600] },
      { id: 'cff', label: 'Lưu chuyển tiền từ hoạt động tài chính (CFF)', isSubItem: true, annual: [-9800, 9400, 17400, -840, -6200], quarterly: [-1200, -1800, -1600, -1600] },
      { id: 'netcf', label: 'Lưu chuyển tiền thuần trong kỳ', isHighlight: true, annual: [-1800, 4300, 2700, 3860, 4600], quarterly: [800, 850, 1350, 1600] },
    ],
    annualSeries: [
      { period: '2021', revenueBn: 84986, netProfitBn: 38825, roe: 36.8, marginPct: 45.7 },
      { period: '2022', revenueBn: 62393, netProfitBn: 28831, roe: 21.4, marginPct: 46.2 },
      { period: '2023', revenueBn: 103557, netProfitBn: 33371, roe: 20.5, marginPct: 32.2 },
      { period: '2024', revenueBn: 102400, netProfitBn: 31800, roe: 16.9, marginPct: 31.1 },
      { period: '2025', revenueBn: 114800, netProfitBn: 34450, roe: 17.8, marginPct: 30.0 },
    ],
    quarterlySeries: [
      { period: 'Q1/25', revenueBn: 24800, netProfitBn: 7480, roe: 16.8, marginPct: 30.2 },
      { period: 'Q2/25', revenueBn: 28600, netProfitBn: 8560, roe: 17.2, marginPct: 29.9 },
      { period: 'Q3/25', revenueBn: 29900, netProfitBn: 8950, roe: 17.5, marginPct: 29.9 },
      { period: 'Q4/25', revenueBn: 31500, netProfitBn: 9460, roe: 17.8, marginPct: 30.0 },
    ],
  },
  {
    symbol: 'NLG',
    name: 'Công ty CP Đầu tư Nam Long',
    shortName: 'Nam Long (NLG)',
    exchange: 'HOSE',
    sectorKey: 'realestate',
    sectorLabel: 'Bất động sản',
    statementType: 'corporate',
    price: 39.2,
    changePercent: 1.82,
    marketCapBn: 15090,
    pe: 14.2,
    pb: 1.48,
    roe: 10.6,
    roa: 3.62,
    eps: 2760,
    dividendYield: 1.5,
    headlineThesis:
      'Chủ đầu tư phân khúc nhà ở nhu cầu thực (Flora/EHome) có tài chính lành mạnh nhất nhóm mid-cap BĐS phía Nam, sở hữu đối tác chiến lược Nhật Bản (Hankyu Hanshin, Nishi Nippon) cùng 680 ha quỹ đất sạch.',
    segments: [
      {
        name: 'Bàn giao nhà ở vừa túi tiền & Khu đô thị tích hợp',
        revenueSharePct: 86.2,
        profitSharePct: 84.5,
        marginPct: 41.2,
        growthYoY: 32.4,
        driver: 'Bàn giao Akari City Phase 2, Southgate (Waterpoint) và Cần Thơ Central Lake',
        color: '#0F4C81',
      },
      {
        name: 'Chuyển nhượng cổ phần dự án cho đối tác Nhật',
        revenueSharePct: 9.4,
        profitSharePct: 12.1,
        marginPct: 68.0,
        growthYoY: 18.0,
        driver: 'Bán 25% dự án Paragon Đại Phước và hợp tác phân khu mới Waterpoint',
        color: '#0284C7',
      },
      {
        name: 'Dịch vụ quản lý dự án & Cho thuê thương mại',
        revenueSharePct: 4.4,
        profitSharePct: 3.4,
        marginPct: 32.0,
        growthYoY: 12.5,
        driver: 'Phí quản lý các liên doanh và tiện ích thương mại khu đô thị',
        color: '#0D9488',
      },
    ],
    strengths: [
      {
        title: 'Phân khúc nhu cầu ở thực thanh khoản tốt & pháp lý minh bạch',
        metric: 'Người mua trả trước 4.680 tỷ',
        detail: 'Tỷ lệ hấp thụ các đợt mở bán Akari, Mizuki và Southgate luôn đạt trên 75%.',
      },
      {
        title: 'Sức khỏe tài chính an toàn, tiền mặt dồi dào',
        metric: 'Nợ vay ròng/VCSH 18%',
        detail: 'Lượng tiền mặt & tiền gửi tương đương hơn 65% tổng nợ vay tài chính, không có áp lực đáo hạn trái phiếu.',
      },
    ],
    watchpoints: [
      {
        title: 'Lợi nhuận có tính mùa vụ mạnh, tập trung lớn vào Quý 4',
        metric: 'Q4 chiếm ~52% LN cả năm',
        detail: 'Tiến độ bàn giao thường dồn vào cuối năm dễ khiến KQKD 6 tháng đầu năm thấp.',
      },
      {
        title: 'Tiến độ tháo gỡ quy hoạch 1/500 dự án Izumi City (Đồng Nai)',
        metric: 'Tồn kho Izumi ~8.500 tỷ',
        detail: 'Đây là dự án trọng điểm quyết định nhịp tăng trưởng doanh số giai đoạn 2026–2027.',
      },
    ],
    dealsAndCatalysts: [
      'Hoàn thiện điều chỉnh quy hoạch tổng thể dự án Izumi City (170 ha, Đồng Nai) để mở bán lại',
      'Bàn giao đồng loạt Cần Thơ II và phân khu mới Waterpoint trong năm 2026',
      'Kế hoạch hợp tác thêm với đối tác Nhật Bản giảm áp lực vốn đầu tư ban đầu',
    ],
    cashFlowSummary: {
      cfoToNetProfit: 1.18,
      debtToEquity: 0.48,
      metric3Label: 'Người mua trả tiền trước',
      metric3Value: '4.680 tỷ đồng',
      verdict: 'Dòng tiền thu từ khách hàng tốt, cấu trúc nợ vay nhẹ và kỳ hạn dài.',
    },
    incomeStatement: [
      { id: 'rev', label: 'Doanh thu thuần', isHighlight: true, annual: [5206, 4339, 3181, 5620, 6840], quarterly: [720, 1240, 1680, 3200] },
      { id: 'gp', label: 'Lợi nhuận gộp', isSubItem: true, annual: [1775, 1979, 1564, 2410, 2890], quarterly: [305, 520, 710, 1355] },
      { id: 'sga', label: 'Chi phí bán hàng & Quản lý DN', isSubItem: true, annual: [-964, -1080, -942, -1240, -1420], quarterly: [-220, -310, -370, -520] },
      { id: 'pbt', label: 'Lợi nhuận trước thuế (LNTT)', isHighlight: true, annual: [1643, 1084, 976, 1280, 1590], quarterly: [110, 245, 385, 850] },
      { id: 'pat', label: 'Lợi nhuận sau thuế cổ đông công ty mẹ', isHighlight: true, annual: [1071, 556, 484, 790, 1060], quarterly: [72, 168, 265, 555] },
    ],
    balanceSheet: [
      { id: 'assets', label: 'Tổng tài sản', isHighlight: true, annual: [23618, 27085, 28611, 29850, 31600], quarterly: [30100, 30550, 31080, 31600] },
      { id: 'cash', label: 'Tiền & Tiền gửi ngân hàng', isSubItem: true, annual: [3912, 4774, 3592, 4120, 4580], quarterly: [4180, 4290, 4410, 4580] },
      { id: 'inv', label: 'Hàng tồn kho (Quỹ đất & Dự án dở dang)', isSubItem: true, annual: [15487, 14828, 17348, 18120, 18650], quarterly: [18250, 18400, 18520, 18650] },
      { id: 'adv', label: 'Người mua trả tiền trước', isSubItem: true, annual: [2180, 3270, 3814, 4290, 4680], quarterly: [4360, 4480, 4590, 4680] },
      { id: 'debt', label: 'Tổng nợ vay tài chính', isSubItem: true, annual: [3607, 5179, 6107, 6350, 6420], quarterly: [6380, 6400, 6410, 6420] },
      { id: 'equity', label: 'Vốn chủ sở hữu', isHighlight: true, annual: [13536, 13322, 13535, 13920, 14680], quarterly: [14010, 14190, 14410, 14680] },
    ],
    cashFlow: [
      { id: 'cfo', label: 'Lưu chuyển tiền thuần từ HĐKD (CFO)', isHighlight: true, annual: [-1250, -480, 620, 980, 1250], quarterly: [140, 260, 340, 510] },
      { id: 'cfi', label: 'Lưu chuyển tiền từ hoạt động đầu tư (CFI)', isSubItem: true, annual: [-1120, -640, -520, -340, -420], quarterly: [-90, -100, -110, -120] },
      { id: 'cff', label: 'Lưu chuyển tiền từ hoạt động tài chính (CFF)', isSubItem: true, annual: [4210, 1340, -1120, -112, -370], quarterly: [0, -190, -90, -90] },
      { id: 'netcf', label: 'Lưu chuyển tiền thuần trong kỳ', isHighlight: true, annual: [1840, 220, -1020, 528, 460], quarterly: [50, -30, 140, 300] },
    ],
    annualSeries: [
      { period: '2021', revenueBn: 5206, netProfitBn: 1071, roe: 11.4, marginPct: 20.6 },
      { period: '2022', revenueBn: 4339, netProfitBn: 556, roe: 6.1, marginPct: 12.8 },
      { period: '2023', revenueBn: 3181, netProfitBn: 484, roe: 5.2, marginPct: 15.2 },
      { period: '2024', revenueBn: 5620, netProfitBn: 790, roe: 8.2, marginPct: 14.1 },
      { period: '2025', revenueBn: 6840, netProfitBn: 1060, roe: 10.6, marginPct: 15.5 },
    ],
    quarterlySeries: [
      { period: 'Q1/25', revenueBn: 720, netProfitBn: 72, roe: 8.5, marginPct: 10.0 },
      { period: 'Q2/25', revenueBn: 1240, netProfitBn: 168, roe: 9.1, marginPct: 13.5 },
      { period: 'Q3/25', revenueBn: 1680, netProfitBn: 265, roe: 9.8, marginPct: 15.8 },
      { period: 'Q4/25', revenueBn: 3200, netProfitBn: 555, roe: 10.6, marginPct: 17.3 },
    ],
  },

  // ===================== CÔNG NGHỆ & BÁN LẺ =====================
  {
    symbol: 'FPT',
    name: 'Công ty CP FPT',
    shortName: 'Tập đoàn FPT',
    exchange: 'HOSE',
    sectorKey: 'tech_retail',
    sectorLabel: 'Công nghệ & Bán lẻ',
    statementType: 'corporate',
    price: 148.5,
    changePercent: 2.77,
    marketCapBn: 218300,
    pe: 24.6,
    pb: 6.42,
    roe: 28.4,
    roa: 13.6,
    eps: 6035,
    dividendYield: 1.4,
    headlineThesis:
      'Doanh nghiệp tăng trưởng kép ~20%/năm bền bỉ nhất VN30 nhờ xuất khẩu phần mềm (Nhật, Mỹ, EU), nhà máy AI (AI Factory hợp tác NVIDIA) và dòng tiền bò sữa từ Viễn thông + Giáo dục.',
    segments: [
      {
        name: 'Dịch vụ CNTT toàn cầu (Xuất khẩu phần mềm & AI)',
        revenueSharePct: 50.4,
        profitSharePct: 48.2,
        marginPct: 17.4,
        growthYoY: 28.6,
        driver: 'Chuyển đổi số tại Nhật Bản (+32%), Châu Á - TBD và dịch vụ GPU Cloud AI Factory',
        color: '#0F4C81',
      },
      {
        name: 'Dịch vụ Viễn thông & Trung tâm dữ liệu (FPT Telecom)',
        revenueSharePct: 28.2,
        profitSharePct: 31.8,
        marginPct: 21.8,
        growthYoY: 11.4,
        driver: 'Dòng tiền thuê bao băng rộng ổn định và mở rộng Data Center Fornix',
        color: '#0284C7',
      },
      {
        name: 'Giáo dục FPT & Đầu tư (FPT Education + FRT)',
        revenueSharePct: 11.8,
        profitSharePct: 15.2,
        marginPct: 29.5,
        growthYoY: 19.2,
        driver: 'Hơn 160.000 học sinh, sinh viên trên toàn quốc & đóng góp từ chuỗi nhà thuốc Long Châu (FRT)',
        color: '#0D9488',
      },
      {
        name: 'Dịch vụ CNTT trong nước (FPT IS)',
        revenueSharePct: 9.6,
        profitSharePct: 4.8,
        marginPct: 8.6,
        growthYoY: 9.5,
        driver: 'Giải pháp Made-by-FPT cho ngân hàng, tài chính và chính phủ số',
        color: '#64748B',
      },
    ],
    strengths: [
      {
        title: 'Chất lượng lợi nhuận & dòng tiền tự do (FCF) xuất sắc',
        metric: 'CFO/LNST = 1,42x · Tiền mặt 31.200 tỷ',
        detail: 'Lượng tiền mặt ròng lớn hơn tổng nợ vay, ROE duy trì liên tục 27–29% suốt nhiều năm.',
      },
      {
        title: 'Ký mới hợp đồng quốc tế (Backlog) tăng trưởng mạnh',
        metric: 'Ký mới >38.000 tỷ (+24% YoY)',
        detail: 'Đẩy mạnh các thương vụ quy mô >5 triệu USD tại Nhật, EU và mảng AI/Automotive.',
      },
    ],
    watchpoints: [
      {
        title: 'Định giá P/E cao so với trung bình lịch sử 5 năm',
        metric: 'P/E 24,6x vs TB 5 năm 19,5x',
        detail: 'Thị trường đang trả trước kỳ vọng lớn cho mảng AI Factory, nên cần theo dõi tốc độ lấp đầy công suất GPU.',
      },
      {
        title: 'Capex tăng mạnh cho hạ tầng GPU & Data Center',
        metric: 'Capex ~6.800 tỷ/năm',
        detail: 'Chi phí khấu hao hạ tầng AI bắt đầu tăng từ cuối 2025, đòi hỏi doanh thu AI Cloud tăng tương ứng.',
      },
    ],
    dealsAndCatalysts: [
      'Vận hành thương mại 2 Nhà máy AI (AI Factory) tại Việt Nam và Nhật Bản hợp tác chiến lược cùng NVIDIA',
      'Thương vụ M&A các công ty tư vấn công nghệ tại Mỹ và Đức mở rộng tệp khách hàng Fortune 500',
      'Trung tâm dữ liệu quy mô lớn tại Quận 9 (TP.HCM) đi vào khai thác',
    ],
    cashFlowSummary: {
      cfoToNetProfit: 1.42,
      debtToEquity: 0.44,
      metric3Label: 'Tiền mặt ròng (Net Cash)',
      metric3Value: '+14.800 tỷ đồng',
      verdict: 'Bảng cân đối thuộc nhóm khỏe nhất sàn HOSE: tiền mặt vượt xa nợ vay, dòng tiền kinh doanh vượt lợi nhuận ròng.',
    },
    incomeStatement: [
      { id: 'rev', label: 'Doanh thu thuần', isHighlight: true, annual: [35657, 44010, 52618, 62849, 75420], quarterly: [17450, 18420, 19380, 20170] },
      { id: 'gp', label: 'Lợi nhuận gộp', isSubItem: true, annual: [13631, 17177, 20312, 24180, 29260], quarterly: [6720, 7140, 7520, 7880] },
      { id: 'sga', label: 'Chi phí bán hàng & Quản lý DN', isSubItem: true, annual: [-7928, -9960, -11810, -13740, -16290], quarterly: [-3780, -3960, -4190, -4360] },
      { id: 'pbt', label: 'Lợi nhuận trước thuế (LNTT)', isHighlight: true, annual: [6337, 7662, 9203, 11071, 13480], quarterly: [3090, 3280, 3470, 3640] },
      { id: 'pat', label: 'Lợi nhuận sau thuế cổ đông công ty mẹ', isHighlight: true, annual: [4337, 5310, 6465, 7857, 9540], quarterly: [2190, 2320, 2450, 2580] },
    ],
    balanceSheet: [
      { id: 'assets', label: 'Tổng tài sản', isHighlight: true, annual: [53698, 51650, 60283, 72013, 84200], quarterly: [74800, 77900, 81100, 84200] },
      { id: 'cash', label: 'Tiền & Tiền gửi ngắn hạn', isSubItem: true, annual: [26149, 19485, 24383, 28640, 31200], quarterly: [29100, 29800, 30500, 31200] },
      { id: 'fixed', label: 'Tài sản cố định (Hạ tầng viễn thông, AI, Trường học)', isSubItem: true, annual: [10480, 12050, 13640, 16920, 21450], quarterly: [17900, 19050, 20200, 21450] },
      { id: 'debt', label: 'Tổng nợ vay tài chính', isSubItem: true, annual: [20097, 12382, 14045, 15200, 16400], quarterly: [15450, 15780, 16100, 16400] },
      { id: 'equity', label: 'Vốn chủ sở hữu', isHighlight: true, annual: [21418, 25356, 29933, 34950, 41200], quarterly: [36400, 37900, 39500, 41200] },
    ],
    cashFlow: [
      { id: 'cfo', label: 'Lưu chuyển tiền thuần từ HĐKD (CFO)', isHighlight: true, annual: [5680, 5120, 9640, 11420, 13540], quarterly: [3120, 3290, 3480, 3650] },
      { id: 'cfi', label: 'Lưu chuyển tiền từ hoạt động đầu tư (CFI)', isSubItem: true, annual: [-7250, -3420, -5180, -6480, -7620], quarterly: [-1780, -1890, -1950, -2000] },
      { id: 'cff', label: 'Lưu chuyển tiền từ hoạt động tài chính (CFF)', isSubItem: true, annual: [2410, -4980, -2140, -2380, -3360], quarterly: [-420, -1580, -420, -940] },
      { id: 'netcf', label: 'Lưu chuyển tiền thuần trong kỳ', isHighlight: true, annual: [840, -3280, 2320, 2560, 2560], quarterly: [920, -180, 1110, 710] },
    ],
    annualSeries: [
      { period: '2021', revenueBn: 35657, netProfitBn: 4337, roe: 25.8, marginPct: 12.2 },
      { period: '2022', revenueBn: 44010, netProfitBn: 5310, roe: 27.2, marginPct: 12.1 },
      { period: '2023', revenueBn: 52618, netProfitBn: 6465, roe: 28.1, marginPct: 12.3 },
      { period: '2024', revenueBn: 62849, netProfitBn: 7857, roe: 28.3, marginPct: 12.5 },
      { period: '2025', revenueBn: 75420, netProfitBn: 9540, roe: 28.4, marginPct: 12.6 },
    ],
    quarterlySeries: [
      { period: 'Q1/25', revenueBn: 17450, netProfitBn: 2190, roe: 28.1, marginPct: 12.6 },
      { period: 'Q2/25', revenueBn: 18420, netProfitBn: 2320, roe: 28.2, marginPct: 12.6 },
      { period: 'Q3/25', revenueBn: 19380, netProfitBn: 2450, roe: 28.3, marginPct: 12.6 },
      { period: 'Q4/25', revenueBn: 20170, netProfitBn: 2580, roe: 28.4, marginPct: 12.8 },
    ],
  },
  {
    symbol: 'MWG',
    name: 'Công ty CP Đầu tư Thế Giới Di Động',
    shortName: 'Thế Giới Di Động',
    exchange: 'HOSE',
    sectorKey: 'tech_retail',
    sectorLabel: 'Công nghệ & Bán lẻ',
    statementType: 'corporate',
    price: 64.5,
    changePercent: 1.89,
    marketCapBn: 94310,
    pe: 18.4,
    pb: 3.12,
    roe: 18.2,
    roa: 7.4,
    eps: 3505,
    dividendYield: 0.8,
    headlineThesis:
      'Bước vào chu kỳ tăng trưởng lợi nhuận mới khi Bách Hóa Xanh chính thức có lãi bền vững và mở rộng ra miền Trung, trong khi chuỗi Điện Máy Xanh/TGDĐ đã tái cấu trúc chi phí tối ưu.',
    segments: [
      {
        name: 'Điện Máy Xanh & Thế Giới Di Động (ICT / CE)',
        revenueSharePct: 63.4,
        profitSharePct: 74.0,
        marginPct: 21.8,
        growthYoY: 8.4,
        driver: 'Biên gộp hồi phục sau tái cấu trúc mặt bằng, đóng cửa cửa hàng kém hiệu quả',
        color: '#0F4C81',
      },
      {
        name: 'Bách Hóa Xanh (Bán lẻ thực phẩm hiện đại)',
        revenueSharePct: 33.8,
        profitSharePct: 24.5,
        marginPct: 26.4,
        growthYoY: 26.2,
        driver: 'Doanh thu bình quân ~2,15 tỷ/cửa hàng/tháng, mở mới 250+ cửa hàng khu vực miền Trung',
        color: '#0284C7',
      },
      {
        name: 'Nhà thuốc An Khang, AvaKids & EraBlue (Indonesia)',
        revenueSharePct: 2.8,
        profitSharePct: 1.5,
        marginPct: 19.5,
        growthYoY: 18.0,
        driver: 'EraBlue tại Indonesia đã đạt điểm hòa vốn cấp công ty và mở rộng nhanh',
        color: '#0D9488',
      },
    ],
    strengths: [
      {
        title: 'Bách Hóa Xanh chuyển mình thành động cơ lợi nhuận thực sự',
        metric: 'BHX lãi ròng >1.150 tỷ/năm',
        detail: 'Tỷ lệ hao hụt hàng tươi sống giảm mạnh và chi phí logistics tối ưu dưới 4% doanh thu.',
      },
      {
        title: 'Vị thế tiền mặt ròng dồi dào, giảm mạnh hàng tồn kho',
        metric: 'Tiền mặt 34.500 tỷ · Net Cash',
        detail: 'Lãi tiền gửi ngân hàng giúp bù đắp gần như toàn bộ chi phí lãi vay ngắn hạn.',
      },
    ],
    watchpoints: [
      {
        title: 'Sức cầu điện thoại & điện máy tăng trưởng chậm hơn giai đoạn trước',
        metric: 'Thị phần ICT ~55% (bão hòa)',
        detail: 'Động lực định giá lại cổ phiếu phụ thuộc chủ yếu vào tốc độ mở rộng và biên lãi của Bách Hóa Xanh.',
      },
    ],
    dealsAndCatalysts: [
      'Kế hoạch IPO chuỗi Bách Hóa Xanh giai đoạn 2026–2027 sau khi hoàn tất bán 5% vốn cho CDH Investments',
      'Mở rộng mạnh mạng lưới Bách Hóa Xanh ra các tỉnh duyên hải miền Trung',
      'Mở rộng chuỗi liên doanh điện máy EraBlue vượt mốc 150 cửa hàng tại Indonesia',
    ],
    cashFlowSummary: {
      cfoToNetProfit: 1.58,
      debtToEquity: 0.72,
      metric3Label: 'Vòng quay tồn kho',
      metric3Value: '5,4 lần/năm',
      verdict: 'Dòng tiền hoạt động rất mạnh nhờ đặc thù thu tiền mặt ngay từ chuỗi bán lẻ thực phẩm.',
    },
    incomeStatement: [
      { id: 'rev', label: 'Doanh thu thuần', isHighlight: true, annual: [122958, 133405, 118280, 134340, 151200], quarterly: [35800, 37400, 38600, 39400] },
      { id: 'gp', label: 'Lợi nhuận gộp', isSubItem: true, annual: [27664, 30862, 22548, 28620, 33560], quarterly: [7920, 8310, 8580, 8750] },
      { id: 'sga', label: 'Chi phí bán hàng & Quản lý DN', isSubItem: true, annual: [-21782, -25260, -22420, -24480, -27520], quarterly: [-6560, -6820, -7010, -7130] },
      { id: 'pbt', label: 'Lợi nhuận trước thuế (LNTT)', isHighlight: true, annual: [6472, 6056, 689, 4820, 6480], quarterly: [1480, 1610, 1680, 1710] },
      { id: 'pat', label: 'Lợi nhuận sau thuế cổ đông công ty mẹ', isHighlight: true, annual: [4899, 4100, 168, 3733, 5120], quarterly: [1160, 1270, 1330, 1360] },
    ],
    balanceSheet: [
      { id: 'assets', label: 'Tổng tài sản', isHighlight: true, annual: [62983, 55834, 60111, 68400, 74200], quarterly: [69800, 71200, 72800, 74200] },
      { id: 'cash', label: 'Tiền & Tiền gửi ngắn hạn', isSubItem: true, annual: [18414, 15130, 24305, 31200, 34500], quarterly: [31900, 32800, 33700, 34500] },
      { id: 'inv', label: 'Hàng tồn kho', isSubItem: true, annual: [29180, 25696, 21824, 21450, 22100], quarterly: [21600, 21800, 21950, 22100] },
      { id: 'debt', label: 'Tổng nợ vay tài chính', isSubItem: true, annual: [24649, 16586, 25132, 22800, 21900], quarterly: [22600, 22350, 22100, 21900] },
      { id: 'equity', label: 'Vốn chủ sở hữu', isHighlight: true, annual: [20378, 23933, 23344, 26850, 30420], quarterly: [27750, 28620, 29510, 30420] },
    ],
    cashFlow: [
      { id: 'cfo', label: 'Lưu chuyển tiền thuần từ HĐKD (CFO)', isHighlight: true, annual: [1840, 8920, 3810, 6940, 8100], quarterly: [1880, 2020, 2080, 2120] },
      { id: 'cfi', label: 'Lưu chuyển tiền từ hoạt động đầu tư (CFI)', isSubItem: true, annual: [-5420, -2140, -6120, -3450, -3100], quarterly: [-740, -760, -790, -810] },
      { id: 'cff', label: 'Lưu chuyển tiền từ hoạt động tài chính (CFF)', isSubItem: true, annual: [5210, -8940, 5620, -1120, -1700], quarterly: [-320, -740, -320, -320] },
      { id: 'netcf', label: 'Lưu chuyển tiền thuần trong kỳ', isHighlight: true, annual: [1630, -2160, 3310, 2370, 3300], quarterly: [820, 520, 970, 990] },
    ],
    annualSeries: [
      { period: '2021', revenueBn: 122958, netProfitBn: 4899, roe: 27.3, marginPct: 4.0 },
      { period: '2022', revenueBn: 133405, netProfitBn: 4100, roe: 18.5, marginPct: 3.1 },
      { period: '2023', revenueBn: 118280, netProfitBn: 168, roe: 0.7, marginPct: 0.1 },
      { period: '2024', revenueBn: 134340, netProfitBn: 3733, roe: 14.9, marginPct: 2.8 },
      { period: '2025', revenueBn: 151200, netProfitBn: 5120, roe: 18.2, marginPct: 3.4 },
    ],
    quarterlySeries: [
      { period: 'Q1/25', revenueBn: 35800, netProfitBn: 1160, roe: 15.8, marginPct: 3.2 },
      { period: 'Q2/25', revenueBn: 37400, netProfitBn: 1270, roe: 16.7, marginPct: 3.4 },
      { period: 'Q3/25', revenueBn: 38600, netProfitBn: 1330, roe: 17.5, marginPct: 3.4 },
      { period: 'Q4/25', revenueBn: 39400, netProfitBn: 1360, roe: 18.2, marginPct: 3.5 },
    ],
  },

  // ===================== THÉP & SẢN XUẤT =====================
  {
    symbol: 'HPG',
    name: 'Công ty CP Tập đoàn Hòa Phát',
    shortName: 'Tập đoàn Hòa Phát',
    exchange: 'HOSE',
    sectorKey: 'steel_mfg',
    sectorLabel: 'Thép & Sản xuất',
    statementType: 'corporate',
    price: 27.6,
    changePercent: 1.85,
    marketCapBn: 176530,
    pe: 12.1,
    pb: 1.49,
    roe: 12.9,
    roa: 6.42,
    eps: 2280,
    dividendYield: 0,
    headlineThesis:
      'Nhà sản xuất thép lớn nhất Đông Nam Á bước vào chu kỳ bứt tốc công suất khi siêu dự án Khu liên hợp Dung Quất 2 đi vào vận hành thương mại, nâng công suất thép thô lên 14,5 triệu tấn/năm.',
    segments: [
      {
        name: 'Thép xây dựng, Thép cuộn cán nóng (HRC) & Thép chất lượng cao',
        revenueSharePct: 91.2,
        profitSharePct: 89.6,
        marginPct: 14.8,
        growthYoY: 22.4,
        driver: 'Thị phần thép xây dựng số 1 (~38%), hưởng lợi thuế chống bán phá giá HRC và mở lò cao Dung Quất 2',
        color: '#0F4C81',
      },
      {
        name: 'Nông nghiệp công nghệ cao (Thức ăn chăn nuôi, Heo, Trứng gà)',
        revenueSharePct: 5.4,
        profitSharePct: 6.2,
        marginPct: 18.4,
        growthYoY: 16.8,
        driver: 'Giá heo hơi duy trì vùng cao và sản lượng trứng gà sạch dẫn đầu miền Bắc',
        color: '#0284C7',
      },
      {
        name: 'Bất động sản Khu công nghiệp & Đô thị',
        revenueSharePct: 3.4,
        profitSharePct: 4.2,
        marginPct: 41.0,
        growthYoY: 12.0,
        driver: 'Cho thuê KCN Yên Mỹ II, Phố Nối A và Hòa Mạc',
        color: '#0D9488',
      },
    ],
    strengths: [
      {
        title: 'Siêu dự án Dung Quất 2 tạo bước nhảy vọt công suất +65%',
        metric: '5,6 triệu tấn HRC mới',
        detail: 'Giúp HPG trở thành doanh nghiệp nội địa chủ lực thay thế nguồn HRC nhập khẩu và cung cấp thép đường sắt cao tốc.',
      },
      {
        title: 'Biên lợi nhuận cải thiện nhờ giá nguyên liệu (quặng sắt, than cốc) hạ nhiệt',
        metric: 'Biên gộp 14,8% (+140 bps)',
        detail: 'Lợi thế tích hợp dọc từ lò cao BOF giúp giá thành sản xuất thấp hơn đối thủ dùng lò điện EAF.',
      },
    ],
    watchpoints: [
      {
        title: 'Nợ vay tài chính tăng trong giai đoạn đỉnh đầu tư Dung Quất 2',
        metric: 'Nợ vay/VCSH 0,68x',
        detail: 'Chi phí lãi vay và khấu hao tăng đáng kể khi nhà máy mới chuyển từ XDCB dở dang sang tài sản cố định.',
      },
      {
        title: 'Biến động giá thép Trung Quốc & áp lực bảo hộ thương mại',
        metric: 'Giá HRC Trung Quốc nhạy cảm',
        detail: 'Cần theo dõi hiệu lực áp thuế chống bán phá giá HRC nhập khẩu tại thị trường Việt Nam.',
      },
    ],
    dealsAndCatalysts: [
      'Đưa vào vận hành Lò cao số 1 & số 2 Khu liên hợp Dung Quất 2 (vốn đầu tư 85.000 tỷ đồng)',
      'Hưởng lợi trực tiếp từ thuế chống bán phá giá (CBPG) thép HRC nhập khẩu từ Trung Quốc',
      'Nghiên cứu sản xuất thép ray cho dự án Đường sắt tốc độ cao Bắc – Nam và đầu tư công',
    ],
    cashFlowSummary: {
      cfoToNetProfit: 1.54,
      debtToEquity: 0.68,
      metric3Label: 'Tài sản dở dang Dung Quất 2',
      metric3Value: '58.400 tỷ đồng',
      verdict: 'Dòng tiền hoạt động ổn định >22 nghìn tỷ/năm đủ đáp ứng nghĩa vụ lãi vay trong đỉnh Capex.',
    },
    incomeStatement: [
      { id: 'rev', label: 'Doanh thu thuần', isHighlight: true, annual: [149680, 141409, 118953, 138855, 168400], quarterly: [38200, 40900, 43400, 45900] },
      { id: 'gp', label: 'Lợi nhuận gộp', isSubItem: true, annual: [41108, 16758, 12937, 18420, 24920], quarterly: [5480, 5980, 6460, 7000] },
      { id: 'fin', label: 'Chi phí tài chính (Lãi vay & Tỷ giá)', isSubItem: true, annual: [-3732, -7027, -5187, -3890, -4920], quarterly: [-1120, -1190, -1280, -1330] },
      { id: 'sga', label: 'Chi phí bán hàng & Quản lý DN', isSubItem: true, annual: [-3210, -3710, -3270, -3540, -4120], quarterly: [-960, -1010, -1050, -1100] },
      { id: 'pbt', label: 'Lợi nhuận trước thuế (LNTT)', isHighlight: true, annual: [37057, 9923, 7793, 13690, 17420], quarterly: [3780, 4190, 4560, 4890] },
      { id: 'pat', label: 'Lợi nhuận sau thuế cổ đông công ty mẹ', isHighlight: true, annual: [34478, 8484, 6835, 12020, 14580], quarterly: [3180, 3510, 3820, 4070] },
    ],
    balanceSheet: [
      { id: 'assets', label: 'Tổng tài sản', isHighlight: true, annual: [178236, 170336, 187783, 224490, 246800], quarterly: [229500, 235400, 241200, 246800] },
      { id: 'cash', label: 'Tiền & Tiền gửi ngắn hạn', isSubItem: true, annual: [40708, 34585, 34429, 25840, 27400], quarterly: [26100, 26500, 26900, 27400] },
      { id: 'inv', label: 'Hàng tồn kho (Quặng, Than, Thép)', isSubItem: true, annual: [42134, 34491, 34504, 46120, 48900], quarterly: [46800, 47500, 48200, 48900] },
      { id: 'cip', label: 'Xây dựng cơ bản dở dang (Dung Quất 2)', isSubItem: true, annual: [9699, 13362, 26115, 63740, 58400], quarterly: [65200, 63400, 61000, 58400] },
      { id: 'debt', label: 'Tổng nợ vay tài chính', isSubItem: true, annual: [57213, 57901, 65381, 82950, 84800], quarterly: [83500, 84100, 84600, 84800] },
      { id: 'equity', label: 'Vốn chủ sở hữu', isHighlight: true, annual: [90781, 96113, 102836, 114647, 124900], quarterly: [117200, 119800, 122300, 124900] },
    ],
    cashFlow: [
      { id: 'cfo', label: 'Lưu chuyển tiền thuần từ HĐKD (CFO)', isHighlight: true, annual: [27500, 11840, 12950, 18240, 22450], quarterly: [4980, 5420, 5850, 6200] },
      { id: 'cfi', label: 'Lưu chuyển tiền từ hoạt động đầu tư (CFI)', isSubItem: true, annual: [-21400, -14250, -19840, -34200, -24800], quarterly: [-6400, -6300, -6100, -6000] },
      { id: 'cff', label: 'Lưu chuyển tiền từ hoạt động tài chính (CFF)', isSubItem: true, annual: [2100, -2480, 7450, 15800, 3910], quarterly: [1600, 1100, 700, 510] },
      { id: 'netcf', label: 'Lưu chuyển tiền thuần trong kỳ', isHighlight: true, annual: [8200, -4890, 560, -160, 1560], quarterly: [180, 220, 450, 710] },
    ],
    annualSeries: [
      { period: '2021', revenueBn: 149680, netProfitBn: 34478, roe: 46.1, marginPct: 23.0 },
      { period: '2022', revenueBn: 141409, netProfitBn: 8484, roe: 9.1, marginPct: 6.0 },
      { period: '2023', revenueBn: 118953, netProfitBn: 6835, roe: 6.9, marginPct: 5.7 },
      { period: '2024', revenueBn: 138855, netProfitBn: 12020, roe: 11.1, marginPct: 8.7 },
      { period: '2025', revenueBn: 168400, netProfitBn: 14580, roe: 12.9, marginPct: 8.7 },
    ],
    quarterlySeries: [
      { period: 'Q1/25', revenueBn: 38200, netProfitBn: 3180, roe: 11.4, marginPct: 8.3 },
      { period: 'Q2/25', revenueBn: 40900, netProfitBn: 3510, roe: 11.9, marginPct: 8.6 },
      { period: 'Q3/25', revenueBn: 43400, netProfitBn: 3820, roe: 12.4, marginPct: 8.8 },
      { period: 'Q4/25', revenueBn: 45900, netProfitBn: 4070, roe: 12.9, marginPct: 8.9 },
    ],
  },
  {
    symbol: 'DGC',
    name: 'Công ty CP Tập đoàn Hóa chất Đức Giang',
    shortName: 'Hóa chất Đức Giang',
    exchange: 'HOSE',
    sectorKey: 'steel_mfg',
    sectorLabel: 'Thép & Sản xuất',
    statementType: 'corporate',
    price: 116.4,
    changePercent: 2.28,
    marketCapBn: 44210,
    pe: 12.8,
    pb: 3.04,
    roe: 25.1,
    roa: 21.4,
    eps: 9090,
    dividendYield: 2.6,
    headlineThesis:
      'Nhà xuất khẩu Phốt pho vàng (P4) lớn nhất châu Á với bảng cân đối "núi tiền mặt" (11.200 tỷ tiền gửi, gần như không nợ vay), hưởng lợi từ phục hồi ngành bán dẫn toàn cầu và dự án Tổ hợp Xút – Clo Nghi Sơn.',
    segments: [
      {
        name: 'Phốt pho vàng (P4) & Axit Photphoric trích ly (WPA)',
        revenueSharePct: 72.4,
        profitSharePct: 78.5,
        marginPct: 38.2,
        growthYoY: 14.2,
        driver: 'Xuất khẩu sang Nhật Bản, Hàn Quốc, Ấn Độ phục vụ chuỗi cung ứng chất bán dẫn & pin LFP',
        color: '#0F4C81',
      },
      {
        name: 'Phân bón DAP, MAP & Phụ gia thức ăn chăn nuôi',
        revenueSharePct: 21.6,
        profitSharePct: 16.8,
        marginPct: 24.5,
        growthYoY: 11.5,
        driver: 'Tự chủ hoàn toàn quặng Apatit từ Khai trường 25 giúp biên gộp vượt trội đối thủ',
        color: '#0284C7',
      },
      {
        name: 'Hóa chất công nghiệp khác & Pin LFP/Xút-Clo mới',
        revenueSharePct: 6.0,
        profitSharePct: 4.7,
        marginPct: 26.0,
        growthYoY: 24.0,
        driver: 'Mở rộng sang hóa chất cơ bản nội địa (Nghi Sơn) và hóa chất điện tử tinh khiết',
        color: '#0D9488',
      },
    ],
    strengths: [
      {
        title: 'Bảng cân đối tiền mặt thuộc hàng đẹp nhất thị trường',
        metric: 'Tiền gửi 11.200 tỷ · Nợ vay/VCSH 0,06x',
        detail: 'Tiền mặt chiếm gần 65% tổng tài sản, thu lãi tiền gửi ổn định >650 tỷ đồng/năm.',
      },
      {
        title: 'Tự chủ nguồn quặng Apatit đầu vào (Khai trường 25)',
        metric: 'Biên gộp 35,8% · ROE 25,1%',
        detail: 'Giúp kiểm soát chi phí sản xuất thấp nhất khu vực, duy trì lợi nhuận cao ngay cả khi giá P4 điều chỉnh.',
      },
    ],
    watchpoints: [
      {
        title: 'Phụ thuộc diễn biến giá Phốt pho vàng (P4) tại thị trường Trung Quốc',
        metric: 'P4 chiếm >70% lợi nhuận',
        detail: 'Khi nguồn cung thủy điện tại Vân Nam (Trung Quốc) dồi dào, giá P4 toàn cầu có thể chịu áp lực cạnh tranh.',
      },
    ],
    dealsAndCatalysts: [
      'Khởi công Tổ hợp Hóa chất Đức Giang – Nghi Sơn (Xút – Clo) giai đoạn 1 công suất 150.000 tấn/năm',
      'Tiến độ cấp phép mở rộng Khai trường 19B và dự án Tổ hợp Bauxite – Nhôm Đắk Nông',
      'Duy trì cổ tức tiền mặt đều đặn 3.000 – 4.000 đồng/cổ phiếu',
    ],
    cashFlowSummary: {
      cfoToNetProfit: 1.19,
      debtToEquity: 0.06,
      metric3Label: 'Tiền mặt / Tổng tài sản',
      metric3Value: '64,2%',
      verdict: 'Doanh nghiệp gần như không có đòn bẩy nợ vay, dòng tiền tự do rất cao.',
    },
    incomeStatement: [
      { id: 'rev', label: 'Doanh thu thuần', isHighlight: true, annual: [9550, 14444, 9748, 9865, 11420], quarterly: [2620, 2790, 2940, 3070] },
      { id: 'gp', label: 'Lợi nhuận gộp', isSubItem: true, annual: [3128, 6789, 3444, 3490, 4090], quarterly: [935, 995, 1055, 1105] },
      { id: 'fin', label: 'Thu nhập tài chính ròng (Lãi tiền gửi)', isSubItem: true, annual: [118, 412, 624, 580, 640], quarterly: [152, 158, 162, 168] },
      { id: 'sga', label: 'Chi phí bán hàng & Quản lý DN', isSubItem: true, annual: [-598, -864, -674, -685, -760], quarterly: [-182, -188, -192, -198] },
      { id: 'pbt', label: 'Lợi nhuận trước thuế (LNTT)', isHighlight: true, annual: [2648, 6375, 3411, 3392, 3980], quarterly: [908, 968, 1028, 1076] },
      { id: 'pat', label: 'Lợi nhuận sau thuế cổ đông công ty mẹ', isHighlight: true, annual: [2389, 5565, 3100, 3110, 3455], quarterly: [790, 840, 890, 935] },
    ],
    balanceSheet: [
      { id: 'assets', label: 'Tổng tài sản', isHighlight: true, annual: [8522, 13405, 15524, 15820, 17450], quarterly: [16150, 16580, 17010, 17450] },
      { id: 'cash', label: 'Tiền & Tiền gửi ngân hàng', isSubItem: true, annual: [3717, 8991, 10423, 10680, 11200], quarterly: [10820, 10940, 11080, 11200] },
      { id: 'inv', label: 'Hàng tồn kho', isSubItem: true, annual: [1394, 992, 855, 960, 1080], quarterly: [985, 1020, 1050, 1080] },
      { id: 'debt', label: 'Tổng nợ vay tài chính', isSubItem: true, annual: [845, 428, 1326, 860, 890], quarterly: [870, 880, 885, 890] },
      { id: 'equity', label: 'Vốn chủ sở hữu', isHighlight: true, annual: [6292, 10815, 12002, 13540, 14550], quarterly: [13790, 14040, 14290, 14550] },
    ],
    cashFlow: [
      { id: 'cfo', label: 'Lưu chuyển tiền thuần từ HĐKD (CFO)', isHighlight: true, annual: [2840, 6120, 3680, 3420, 4110], quarterly: [940, 1000, 1060, 1110] },
      { id: 'cfi', label: 'Lưu chuyển tiền từ hoạt động đầu tư (CFI)', isSubItem: true, annual: [-2150, -4920, -2140, -1850, -2120], quarterly: [-480, -520, -550, -570] },
      { id: 'cff', label: 'Lưu chuyển tiền từ hoạt động tài chính (CFF)', isSubItem: true, annual: [-420, -1180, -1140, -1140, -1140], quarterly: [0, -570, 0, -570] },
      { id: 'netcf', label: 'Lưu chuyển tiền thuần trong kỳ', isHighlight: true, annual: [270, 20, 400, 430, 850], quarterly: [460, -90, 510, -30] },
    ],
    annualSeries: [
      { period: '2021', revenueBn: 9550, netProfitBn: 2389, roe: 46.8, marginPct: 25.0 },
      { period: '2022', revenueBn: 14444, netProfitBn: 5565, roe: 66.2, marginPct: 38.5 },
      { period: '2023', revenueBn: 9748, netProfitBn: 3100, roe: 27.6, marginPct: 31.8 },
      { period: '2024', revenueBn: 9865, netProfitBn: 3110, roe: 24.4, marginPct: 31.5 },
      { period: '2025', revenueBn: 11420, netProfitBn: 3455, roe: 25.1, marginPct: 30.3 },
    ],
    quarterlySeries: [
      { period: 'Q1/25', revenueBn: 2620, netProfitBn: 790, roe: 24.6, marginPct: 30.2 },
      { period: 'Q2/25', revenueBn: 2790, netProfitBn: 840, roe: 24.8, marginPct: 30.1 },
      { period: 'Q3/25', revenueBn: 2940, netProfitBn: 890, roe: 25.0, marginPct: 30.3 },
      { period: 'Q4/25', revenueBn: 3070, netProfitBn: 935, roe: 25.1, marginPct: 30.5 },
    ],
  },
];

// =========================================================================
// SECTOR PEER COMPARISON MATRICES (NGÀNH NGÂN HÀNG, CHỨNG KHOÁN, BĐS, THÉP, CN-BL)
// =========================================================================

export interface PeerColumnDef {
  key: string;
  label: string;
  shortLabel: string;
  unit: string;
  decimals: number;
  betterDirection: 'higher' | 'lower' | 'neutral';
  description: string;
}

export interface PeerChartPreset {
  id: string;
  label: string;
  metricA: string;
  metricB: string;
  subtitle: string;
}

export interface SectorPeerRow {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  marketCapBn: number;
  hasDeepProfile: boolean;
  dealHighlight: string;
  metrics: Record<string, number>;
}

export interface SectorPeerConfig {
  sectorKey: AnalysisSectorKey;
  label: string;
  subtitle: string;
  analystFramework: string;
  columns: PeerColumnDef[];
  chartPresets: PeerChartPreset[];
  peers: SectorPeerRow[];
}

export const SECTOR_PEER_CONFIGS: SectorPeerConfig[] = [
  {
    sectorKey: 'bank',
    label: 'Ngân hàng',
    subtitle: 'So sánh chất lượng tài sản (Nợ xấu NPL, Bao phủ LLR), chi phí vốn (CASA), biên lãi (NIM) và định giá P/B – ROE',
    analystFramework: 'Trọng tâm phân tích ngân hàng: NIM & CASA quyết định năng lực tạo lợi nhuận, trong khi NPL & LLR quyết định độ an toàn bộ đệm rủi ro.',
    columns: [
      { key: 'creditGrowth', label: 'Tăng trưởng tín dụng', shortLabel: 'Tín dụng', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Tốc độ tăng trưởng dư nợ cho vay khách hàng YoY' },
      { key: 'nim', label: 'Biên lãi ròng (NIM)', shortLabel: 'NIM', unit: '%', decimals: 2, betterDirection: 'higher', description: 'Chênh lệch giữa lãi suất tài sản sinh lời và chi phí huy động' },
      { key: 'casa', label: 'Tỷ lệ CASA', shortLabel: 'CASA', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Tỷ lệ tiền gửi không kỳ hạn giá rẻ trên tổng tiền gửi khách hàng' },
      { key: 'npl', label: 'Tỷ lệ nợ xấu (NPL)', shortLabel: 'Nợ xấu', unit: '%', decimals: 2, betterDirection: 'lower', description: 'Nợ nhóm 3-5 trên tổng dư nợ cho vay (càng thấp càng an toàn)' },
      { key: 'llr', label: 'Bao phủ nợ xấu (LLR)', shortLabel: 'Bao phủ LLR', unit: '%', decimals: 0, betterDirection: 'higher', description: 'Quỹ dự phòng rủi ro / Tổng nợ xấu (>100% là bộ đệm dày)' },
      { key: 'cir', label: 'Chi phí / Thu nhập (CIR)', shortLabel: 'CIR', unit: '%', decimals: 1, betterDirection: 'lower', description: 'Hiệu quả kiểm soát chi phí vận hành trên tổng thu nhập' },
      { key: 'roe', label: 'ROE', shortLabel: 'ROE', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Tỷ suất sinh lời trên vốn chủ sở hữu' },
      { key: 'pb', label: 'P/B', shortLabel: 'P/B', unit: 'x', decimals: 2, betterDirection: 'lower', description: 'Hệ số giá thị trường trên giá trị sổ sách' },
    ],
    chartPresets: [
      { id: 'asset_quality', label: 'Nợ xấu (NPL) vs Bao phủ (LLR)', metricA: 'npl', metricB: 'llr', subtitle: 'Đánh giá chất lượng tài sản và độ dày quỹ dự phòng rủi ro' },
      { id: 'funding_nim', label: 'CASA vs NIM', metricA: 'casa', metricB: 'nim', subtitle: 'Lợi thế vốn giá rẻ chuyển hóa thành biên lãi ròng' },
      { id: 'val_roe', label: 'ROE vs P/B', metricA: 'roe', metricB: 'pb', subtitle: 'Tương quan giữa hiệu quả sinh lời và mức định giá thị trường' },
    ],
    peers: [
      { symbol: 'VCB', name: 'Vietcombank', price: 93.4, changePercent: 1.52, marketCapBn: 522050, hasDeepProfile: true, dealHighlight: 'Phát hành riêng lẻ 6,5% vốn cho khối ngoại; bộ đệm LLR 215% số 1 ngành', metrics: { creditGrowth: 14.8, nim: 3.08, casa: 35.2, npl: 0.96, llr: 215, cir: 32.4, roe: 20.6, pb: 2.65 } },
      { symbol: 'TCB', name: 'Techcombank', price: 25.4, changePercent: 2.42, marketCapBn: 179450, hasDeepProfile: true, dealHighlight: 'Kế hoạch IPO TCBS; CASA dẫn đầu toàn hệ thống 39,8%; cổ tức tiền mặt 1.500đ', metrics: { creditGrowth: 19.6, nim: 4.28, casa: 39.8, npl: 1.24, llr: 104, cir: 31.1, roe: 16.4, pb: 1.24 } },
      { symbol: 'MBB', name: 'MB Bank', price: 25.9, changePercent: 2.37, marketCapBn: 137420, hasDeepProfile: true, dealHighlight: 'Room tín dụng >20% nhờ nhận chuyển giao OceanBank (MBV); ROE 22,8%', metrics: { creditGrowth: 21.8, nim: 4.42, casa: 37.4, npl: 1.58, llr: 108, cir: 31.2, roe: 22.8, pb: 1.18 } },
      { symbol: 'ACB', name: 'Ngân hàng Á Châu', price: 26.2, changePercent: 1.55, marketCapBn: 117020, hasDeepProfile: true, dealHighlight: '0% trái phiếu doanh nghiệp; cổ tức đều 25%/năm; tăng vốn ACBS', metrics: { creditGrowth: 17.4, nim: 3.84, casa: 22.6, npl: 1.34, llr: 82, cir: 33.9, roe: 22.4, pb: 1.32 } },
      { symbol: 'CTG', name: 'VietinBank', price: 38.6, changePercent: 2.12, marketCapBn: 207280, hasDeepProfile: false, dealHighlight: 'Tăng vốn bằng cổ tức cổ phiếu; trích lập dự phòng giảm dần hỗ trợ LN tăng mạnh', metrics: { creditGrowth: 16.2, nim: 2.96, casa: 24.1, npl: 1.38, llr: 162, cir: 29.8, roe: 17.8, pb: 1.46 } },
      { symbol: 'BID', name: 'BIDV', price: 48.2, changePercent: 0.84, marketCapBn: 274800, hasDeepProfile: false, dealHighlight: 'Kế hoạch phát hành riêng lẻ tăng vốn cấp 1; tổng tài sản lớn nhất Việt Nam', metrics: { creditGrowth: 15.1, nim: 2.68, casa: 20.4, npl: 1.42, llr: 148, cir: 34.2, roe: 19.2, pb: 2.02 } },
      { symbol: 'VPB', name: 'VPBank', price: 19.8, changePercent: 1.02, marketCapBn: 157100, hasDeepProfile: false, dealHighlight: 'Đối tác chiến lược SMBC (15% vốn); FE Credit quay lại có lãi; nhận chuyển giao GPBank', metrics: { creditGrowth: 18.4, nim: 5.86, casa: 16.2, npl: 3.85, llr: 54, cir: 28.5, roe: 11.8, pb: 1.12 } },
      { symbol: 'STB', name: 'Sacombank', price: 34.5, changePercent: 1.77, marketCapBn: 65040, hasDeepProfile: false, dealHighlight: 'Đấu giá lô 32,5% cổ phần VAMC hoàn tất đề án tái cơ cấu; thu hồi KCN Phong Phú', metrics: { creditGrowth: 13.6, nim: 3.74, casa: 19.2, npl: 2.28, llr: 76, cir: 48.4, roe: 20.1, pb: 1.28 } },
      { symbol: 'HDB', name: 'HDBank', price: 24.1, changePercent: 1.26, marketCapBn: 84230, hasDeepProfile: false, dealHighlight: 'Room tín dụng cao nhờ nhận chuyển giao DongA Bank; ROE dẫn đầu ~25%', metrics: { creditGrowth: 22.4, nim: 5.42, casa: 12.8, npl: 1.94, llr: 68, cir: 34.8, roe: 24.6, pb: 1.54 } },
    ],
  },
  {
    sectorKey: 'securities',
    label: 'Chứng khoán',
    subtitle: 'So sánh quy mô Margin, tỷ lệ Margin/VCSH (so với trần 200%), danh mục tự doanh (FVTPL), thị phần môi giới và P/B',
    analystFramework: 'Trọng tâm phân tích chứng khoán: Margin/VCSH cho thấy dư địa tăng trưởng cho vay; FVTPL/VCSH đo lường khẩu vị rủi ro tự doanh; Thị phần HOSE thể hiện vị thế đón sóng thanh khoản & nâng hạng.',
    columns: [
      { key: 'marginLoan', label: 'Dư nợ Margin', shortLabel: 'Dư nợ Margin', unit: ' nghìn tỷ', decimals: 1, betterDirection: 'higher', description: 'Tổng dư nợ cho vay ký quỹ tại cuối kỳ gần nhất' },
      { key: 'marginToEquity', label: 'Margin / VCSH (Trần 200%)', shortLabel: 'Margin/VCSH', unit: '%', decimals: 1, betterDirection: 'neutral', description: 'Tỷ lệ sử dụng hạn mức cho vay ký quỹ (càng gần 200% càng sớm cần tăng vốn)' },
      { key: 'hoseShare', label: 'Thị phần môi giới HOSE', shortLabel: 'Thị phần HOSE', unit: '%', decimals: 2, betterDirection: 'higher', description: 'Thị phần giá trị giao dịch môi giới trên sàn HOSE' },
      { key: 'fvtplToEquity', label: 'Tự doanh (FVTPL+AFS)/VCSH', shortLabel: 'Tự doanh/VCSH', unit: '%', decimals: 0, betterDirection: 'neutral', description: 'Quy mô danh mục đầu tư tự doanh so với vốn chủ sở hữu' },
      { key: 'profitGrowth', label: 'Tăng trưởng LNST YoY', shortLabel: 'LNST YoY', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Tốc độ tăng trưởng lợi nhuận sau thuế so với cùng kỳ năm trước' },
      { key: 'roe', label: 'ROE', shortLabel: 'ROE', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Hiệu suất sinh lời trên vốn chủ sở hữu' },
      { key: 'pb', label: 'P/B', shortLabel: 'P/B', unit: 'x', decimals: 2, betterDirection: 'lower', description: 'Hệ số định giá cổ phiếu trên giá trị sổ sách' },
    ],
    chartPresets: [
      { id: 'margin_power', label: 'Dư nợ Margin vs % Trần VCSH', metricA: 'marginLoan', metricB: 'marginToEquity', subtitle: 'Quy mô cho vay ký quỹ và dư địa mở rộng trước khi chạm trần 200%' },
      { id: 'prop_broker', label: 'Thị phần HOSE vs Tự doanh/VCSH', metricA: 'hoseShare', metricB: 'fvtplToEquity', subtitle: 'Phân biệt mô hình thiên về môi giới – dịch vụ hay thiên về tự doanh' },
      { id: 'sec_val', label: 'ROE vs P/B ngành Chứng khoán', metricA: 'roe', metricB: 'pb', subtitle: 'So sánh định giá tương đối theo hiệu suất sử dụng vốn' },
    ],
    peers: [
      { symbol: 'SSI', name: 'Chứng khoán SSI', price: 27.1, changePercent: 3.04, marketCapBn: 53280, hasDeepProfile: true, dealHighlight: 'Vốn chủ số 1 ngành; đón sóng Non-Prefunding & phát hành riêng lẻ 104 triệu cp', metrics: { marginLoan: 22.8, marginToEquity: 84.8, hoseShare: 9.42, fvtplToEquity: 168, profitGrowth: 21.7, roe: 13.4, pb: 1.98 } },
      { symbol: 'VCI', name: 'Chứng khoán Vietcap', price: 36.8, changePercent: 3.37, marketCapBn: 26420, hasDeepProfile: true, dealHighlight: 'Top 1 IB & ~30% thị phần khối ngoại; khoản lãi chưa ghi nhận lớn ở danh mục AFS', metrics: { marginLoan: 12.0, marginToEquity: 98.4, hoseShare: 6.84, fvtplToEquity: 86, profitGrowth: 34.6, roe: 11.8, pb: 2.38 } },
      { symbol: 'HCM', name: 'Chứng khoán TP.HCM (HSC)', price: 30.4, changePercent: 2.70, marketCapBn: 21900, hasDeepProfile: false, dealHighlight: 'Tỷ lệ Margin/VCSH cao (~178%) -> chuẩn bị đợt phát hành quyền mua tăng vốn tiếp theo', metrics: { marginLoan: 19.6, marginToEquity: 178.2, hoseShare: 6.72, fvtplToEquity: 32, profitGrowth: 28.4, roe: 12.6, pb: 2.12 } },
      { symbol: 'MBS', name: 'Chứng khoán MB', price: 29.8, changePercent: 2.41, marketCapBn: 17080, hasDeepProfile: false, dealHighlight: 'Tận dụng hệ sinh thái ngân hàng mẹ MBB; ROE cao top đầu khối chứng khoán', metrics: { marginLoan: 10.8, marginToEquity: 154.0, hoseShare: 5.18, fvtplToEquity: 46, profitGrowth: 26.5, roe: 14.8, pb: 2.45 } },
      { symbol: 'VND', name: 'VNDirect', price: 14.6, changePercent: 0.69, marketCapBn: 22230, hasDeepProfile: false, dealHighlight: 'Định giá P/B thấp nhất nhóm đầu ngành (~1,15x); đang cơ cấu lại danh mục trái phiếu doanh nghiệp', metrics: { marginLoan: 11.4, marginToEquity: 58.2, hoseShare: 5.45, fvtplToEquity: 138, profitGrowth: -6.2, roe: 9.2, pb: 1.15 } },
      { symbol: 'FTS', name: 'Chứng khoán FPT (FPTS)', price: 45.2, changePercent: 3.19, marketCapBn: 13840, hasDeepProfile: false, dealHighlight: 'Nắm giữ cổ phần MSH hạch toán FVTPL; biên hoạt động tinh gọn, công nghệ ổn định', metrics: { marginLoan: 7.4, marginToEquity: 176.5, hoseShare: 3.42, fvtplToEquity: 54, profitGrowth: 19.8, roe: 13.9, pb: 3.18 } },
      { symbol: 'BSI', name: 'Chứng khoán BIDV', price: 49.6, changePercent: 2.06, marketCapBn: 11060, hasDeepProfile: false, dealHighlight: 'Đối tác chiến lược Hana Securities (Hàn Quốc, 35% vốn); lợi thế vốn vay từ BIDV', metrics: { marginLoan: 5.8, marginToEquity: 112.4, hoseShare: 2.68, fvtplToEquity: 64, profitGrowth: 16.4, roe: 11.2, pb: 2.16 } },
    ],
  },
  {
    sectorKey: 'realestate',
    label: 'Bất động sản',
    subtitle: 'So sánh Người mua trả tiền trước (của để dành), Tồn kho/Tổng tài sản, Nợ vay ròng/VCSH và chất lượng quỹ đất',
    analystFramework: 'Trọng tâm phân tích BĐS: Người mua trả tiền trước là "lợi nhuận tương lai", Hàng tồn kho thể hiện quy mô dự án, còn Nợ vay ròng/VCSH & Tiền mặt/Nợ ngắn hạn quyết định sức chịu đựng dòng tiền.',
    columns: [
      { key: 'prepayments', label: 'Người mua trả tiền trước', shortLabel: 'Trả tiền trước', unit: ' tỷ', decimals: 0, betterDirection: 'higher', description: 'Khoản tiền khách hàng đã đặt cọc/đóng theo tiến độ — sẽ ghi nhận thành doanh thu khi bàn giao' },
      { key: 'invToAssets', label: 'Hàng tồn kho / Tổng TS', shortLabel: 'Tồn kho/TS', unit: '%', decimals: 1, betterDirection: 'neutral', description: 'Tỷ trọng quỹ đất và dự án đang triển khai trên tổng tài sản' },
      { key: 'netDebtToEq', label: 'Nợ vay ròng / VCSH', shortLabel: 'Nợ ròng/VCSH', unit: '%', decimals: 1, betterDirection: 'lower', description: '(Tổng nợ vay - Tiền mặt) / Vốn chủ sở hữu (<50% là rất an toàn)' },
      { key: 'cashToShortDebt', label: 'Tiền mặt / Nợ ngắn hạn', shortLabel: 'Tiền/Nợ NH', unit: '%', decimals: 0, betterDirection: 'higher', description: 'Khả năng thanh toán ngay các khoản nợ vay đến hạn trong 12 tháng' },
      { key: 'grossMargin', label: 'Biên lợi nhuận gộp', shortLabel: 'Biên gộp', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Hiệu quả sinh lời trên giá vốn quỹ đất & xây dựng' },
      { key: 'roe', label: 'ROE', shortLabel: 'ROE', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Tỷ suất sinh lời trên vốn chủ sở hữu' },
      { key: 'pb', label: 'P/B', shortLabel: 'P/B', unit: 'x', decimals: 2, betterDirection: 'lower', description: 'Giá thị trường so với giá trị sổ sách' },
    ],
    chartPresets: [
      { id: 're_safety', label: 'Nợ vay ròng/VCSH vs Tiền/Nợ NH', metricA: 'netDebtToEq', metricB: 'cashToShortDebt', subtitle: 'Đo lường độ an toàn thanh khoản và áp lực đáo hạn nợ' },
      { id: 're_margin', label: 'Biên gộp vs Hàng tồn kho/Tổng TS', metricA: 'grossMargin', metricB: 'invToAssets', subtitle: 'Chất lượng quỹ đất và khả năng sinh lời dự án' },
      { id: 're_val', label: 'ROE vs P/B nhóm Bất động sản', metricA: 'roe', metricB: 'pb', subtitle: 'Định giá tương đối so với hiệu quả tạo lợi nhuận' },
    ],
    peers: [
      { symbol: 'VHM', name: 'Vinhomes', price: 42.3, changePercent: -0.94, marketCapBn: 173740, hasDeepProfile: true, dealHighlight: 'Backlog 118 nghìn tỷ; mở bán Cổ Loa & Đan Phượng; P/B thấp lịch sử 0,89x', metrics: { prepayments: 46200, invToAssets: 12.2, netDebtToEq: 23.2, cashToShortDebt: 112, grossMargin: 34.1, roe: 17.8, pb: 0.89 } },
      { symbol: 'NLG', name: 'Nam Long', price: 39.2, changePercent: 1.82, marketCapBn: 15090, hasDeepProfile: true, dealHighlight: 'Đối tác Nhật; phân khúc ở thực Akari/Waterpoint; tháo gỡ quy hoạch Izumi City', metrics: { prepayments: 4680, invToAssets: 59.0, netDebtToEq: 12.5, cashToShortDebt: 184, grossMargin: 42.3, roe: 10.6, pb: 1.48 } },
      { symbol: 'KDH', name: 'Nhà Khang Điền', price: 35.6, changePercent: 1.42, marketCapBn: 36010, hasDeepProfile: false, dealHighlight: 'Liên doanh Keppel mở bán 2 dự án hạng sang Thủ Đức (Emeria & Clarita); pháp lý sạch nhất TP.HCM', metrics: { prepayments: 3820, invToAssets: 72.4, netDebtToEq: 26.8, cashToShortDebt: 245, grossMargin: 48.6, roe: 7.8, pb: 2.04 } },
      { symbol: 'PDR', name: 'Phát Đạt', price: 21.4, changePercent: 0.94, marketCapBn: 18680, hasDeepProfile: false, dealHighlight: 'Đã đưa dư nợ trái phiếu về 0; triển khai bán hàng Bắc Hà Thanh (Quy Nhơn) & Thuận An 1-2', metrics: { prepayments: 1180, invToAssets: 56.2, netDebtToEq: 34.5, cashToShortDebt: 68, grossMargin: 36.2, roe: 6.4, pb: 1.68 } },
      { symbol: 'DXG', name: 'Đất Xanh', price: 16.8, changePercent: 1.20, marketCapBn: 12140, hasDeepProfile: false, dealHighlight: 'Tái khởi động siêu dự án Gem Riverside (DatXanhHomes Riverside, Thủ Đức) có GPXD', metrics: { prepayments: 1540, invToAssets: 48.6, netDebtToEq: 31.2, cashToShortDebt: 72, grossMargin: 44.0, roe: 4.2, pb: 1.12 } },
      { symbol: 'DIG', name: 'DIC Corp', price: 20.1, changePercent: -0.50, marketCapBn: 12260, hasDeepProfile: false, dealHighlight: 'Quỹ đất lớn tại Vũng Tàu & Đồng Nai (Long Tân, Vị Thanh); theo dõi tiến độ tăng vốn & thu tiền', metrics: { prepayments: 2410, invToAssets: 44.8, netDebtToEq: 28.4, cashToShortDebt: 84, grossMargin: 28.4, roe: 3.1, pb: 1.54 } },
    ],
  },
  {
    sectorKey: 'steel_mfg',
    label: 'Thép & Sản xuất',
    subtitle: 'So sánh Biên gộp, Vòng quay tồn kho, Đòn bẩy nợ vay/VCSH, ROIC và định giá EV/EBITDA – P/E',
    analystFramework: 'Trọng tâm phân tích doanh nghiệp sản xuất: Biên gộp & Vòng quay tồn kho phản ánh chu kỳ giá hàng hóa; Nợ vay/VCSH và ROIC đo hiệu quả mở rộng nhà máy (Capex).',
    columns: [
      { key: 'revGrowth', label: 'Tăng trưởng DT YoY', shortLabel: 'DT YoY', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Tốc độ tăng trưởng doanh thu thuần' },
      { key: 'grossMargin', label: 'Biên lợi nhuận gộp', shortLabel: 'Biên gộp', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Lợi nhuận gộp / Doanh thu thuần' },
      { key: 'netMargin', label: 'Biên lợi nhuận ròng', shortLabel: 'Biên ròng', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Lợi nhuận sau thuế / Doanh thu thuần' },
      { key: 'debtToEq', label: 'Nợ vay / VCSH', shortLabel: 'Nợ/VCSH', unit: 'x', decimals: 2, betterDirection: 'lower', description: 'Mức độ sử dụng đòn bẩy nợ vay tài chính' },
      { key: 'invTurnover', label: 'Vòng quay tồn kho', shortLabel: 'VQ tồn kho', unit: 'x', decimals: 1, betterDirection: 'higher', description: 'Số vòng luân chuyển hàng tồn kho trong năm' },
      { key: 'roic', label: 'ROIC', shortLabel: 'ROIC', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Tỷ suất sinh lời trên vốn đầu tư' },
      { key: 'pe', label: 'P/E', shortLabel: 'P/E', unit: 'x', decimals: 1, betterDirection: 'lower', description: 'Hệ số giá trên thu nhập mỗi cổ phiếu' },
    ],
    chartPresets: [
      { id: 'mfg_margin', label: 'Biên gộp vs Biên ròng', metricA: 'grossMargin', metricB: 'netMargin', subtitle: 'So sánh năng lực tạo giá trị và kiểm soát chi phí' },
      { id: 'mfg_eff', label: 'ROIC vs Nợ vay/VCSH', metricA: 'roic', metricB: 'debtToEq', subtitle: 'Hiệu quả đầu tư nhà máy so với mức độ sử dụng nợ' },
      { id: 'mfg_growth', label: 'Tăng trưởng DT vs P/E', metricA: 'revGrowth', metricB: 'pe', subtitle: 'Tương quan tăng trưởng và định giá' },
    ],
    peers: [
      { symbol: 'HPG', name: 'Hòa Phát', price: 27.6, changePercent: 1.85, marketCapBn: 176530, hasDeepProfile: true, dealHighlight: 'Vận hành Dung Quất 2 (+5,6 triệu tấn HRC); hưởng lợi thuế CBPG HRC & đầu tư công', metrics: { revGrowth: 21.3, grossMargin: 14.8, netMargin: 8.7, debtToEq: 0.68, invTurnover: 3.1, roic: 10.8, pe: 12.1 } },
      { symbol: 'DGC', name: 'Hóa chất Đức Giang', price: 116.4, changePercent: 2.28, marketCapBn: 44210, hasDeepProfile: true, dealHighlight: 'Núi tiền mặt 11.200 tỷ; khởi công Tổ hợp Xút – Clo Nghi Sơn; xuất khẩu P4 bán dẫn', metrics: { revGrowth: 15.8, grossMargin: 35.8, netMargin: 30.3, debtToEq: 0.06, invTurnover: 7.2, roic: 26.4, pe: 12.8 } },
      { symbol: 'HSG', name: 'Tập đoàn Hoa Sen', price: 19.4, changePercent: 1.57, marketCapBn: 12050, hasDeepProfile: false, dealHighlight: 'Mở rộng chuỗi siêu thị VLXD Hoa Sen Home; hưởng lợi áp thuế CBPG tôn mạ nhập khẩu', metrics: { revGrowth: 16.4, grossMargin: 11.2, netMargin: 2.8, debtToEq: 0.48, invTurnover: 3.8, roic: 7.4, pe: 13.6 } },
      { symbol: 'NKG', name: 'Thép Nam Kim', price: 16.2, changePercent: 1.25, marketCapBn: 7250, hasDeepProfile: false, dealHighlight: 'Đầu tư Nhà máy Thép Nam Kim Phú Mỹ (công suất 1,2 triệu tấn tôn mạ cao cấp)', metrics: { revGrowth: 12.8, grossMargin: 9.6, netMargin: 2.6, debtToEq: 0.82, invTurnover: 3.2, roic: 6.8, pe: 12.9 } },
      { symbol: 'GMD', name: 'Gemadept', price: 66.8, changePercent: 1.67, marketCapBn: 27650, hasDeepProfile: false, dealHighlight: 'Mở rộng cảng nước sâu Gemalink giai đoạn 2A & Nam Đình Vũ giai đoạn 3; thoái vốn cao su', metrics: { revGrowth: 24.2, grossMargin: 45.4, netMargin: 31.8, debtToEq: 0.18, invTurnover: 14.5, roic: 16.2, pe: 17.4 } },
      { symbol: 'VNM', name: 'Vinamilk', price: 64.2, changePercent: -0.31, marketCapBn: 134170, hasDeepProfile: false, dealHighlight: 'Cổ tức tiền mặt ~6%/năm; tái định vị thương hiệu tăng trưởng xuất khẩu & dòng tiền cực mạnh', metrics: { revGrowth: 5.2, grossMargin: 41.8, netMargin: 15.4, debtToEq: 0.22, invTurnover: 6.4, roic: 27.8, pe: 14.9 } },
    ],
  },
  {
    sectorKey: 'tech_retail',
    label: 'Công nghệ & Bán lẻ',
    subtitle: 'So sánh Tăng trưởng DT & LNST, Biên gộp, ROIC, P/E và hệ số PEG (Định giá theo tăng trưởng)',
    analystFramework: 'Trọng tâm phân tích Công nghệ & Bán lẻ: Tốc độ mở rộng quy mô doanh thu kết hợp cải thiện biên ròng và ROIC cao; PEG < 1,2x thường là vùng định giá hấp dẫn cho cổ phiếu tăng trưởng.',
    columns: [
      { key: 'revGrowth', label: 'Tăng trưởng DT YoY', shortLabel: 'DT YoY', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Tốc độ tăng trưởng doanh thu thuần' },
      { key: 'profitGrowth', label: 'Tăng trưởng LNST YoY', shortLabel: 'LNST YoY', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Tốc độ tăng trưởng lợi nhuận sau thuế' },
      { key: 'grossMargin', label: 'Biên lợi nhuận gộp', shortLabel: 'Biên gộp', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Sức mạnh định giá và cơ cấu sản phẩm' },
      { key: 'netMargin', label: 'Biên lợi nhuận ròng', shortLabel: 'Biên ròng', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Tỷ lệ lợi nhuận giữ lại trên mỗi đồng doanh thu' },
      { key: 'roe', label: 'ROE', shortLabel: 'ROE', unit: '%', decimals: 1, betterDirection: 'higher', description: 'Hiệu suất sinh lời vốn chủ sở hữu' },
      { key: 'pe', label: 'P/E', shortLabel: 'P/E', unit: 'x', decimals: 1, betterDirection: 'lower', description: 'Hệ số giá trên thu nhập' },
      { key: 'peg', label: 'PEG (P/E ÷ Tăng trưởng)', shortLabel: 'PEG', unit: 'x', decimals: 2, betterDirection: 'lower', description: 'Định giá điều chỉnh theo tốc độ tăng trưởng (<1,2x hấp dẫn)' },
    ],
    chartPresets: [
      { id: 'tr_growth', label: 'Tăng trưởng DT vs LNST', metricA: 'revGrowth', metricB: 'profitGrowth', subtitle: 'Độ mở đòn bẩy hoạt động khi doanh thu tăng tốc' },
      { id: 'tr_val', label: 'P/E vs PEG', metricA: 'pe', metricB: 'peg', subtitle: 'Đánh giá cổ phiếu tăng trưởng đắt hay rẻ tương đối' },
      { id: 'tr_profit', label: 'Biên gộp vs ROE', metricA: 'grossMargin', metricB: 'roe', subtitle: 'Chất lượng mô hình kinh doanh & sinh lời vốn' },
    ],
    peers: [
      { symbol: 'FPT', name: 'Tập đoàn FPT', price: 148.5, changePercent: 2.77, marketCapBn: 218300, hasDeepProfile: true, dealHighlight: 'AI Factory cùng NVIDIA; xuất khẩu phần mềm Nhật +32%; tăng trưởng kép 20% bền bỉ', metrics: { revGrowth: 20.0, profitGrowth: 21.4, grossMargin: 38.8, netMargin: 12.6, roe: 28.4, pe: 24.6, peg: 1.15 } },
      { symbol: 'MWG', name: 'Thế Giới Di Động', price: 64.5, changePercent: 1.89, marketCapBn: 94310, hasDeepProfile: true, dealHighlight: 'Bách Hóa Xanh có lãi >1.150 tỷ & mở rộng miền Trung; chuẩn bị lộ trình IPO BHX', metrics: { revGrowth: 12.5, profitGrowth: 37.2, grossMargin: 22.2, netMargin: 3.4, roe: 18.2, pe: 18.4, peg: 0.78 } },
      { symbol: 'FRT', name: 'FPT Retail', price: 182.4, changePercent: 2.18, marketCapBn: 24850, hasDeepProfile: false, dealHighlight: 'Chuỗi nhà thuốc Long Châu vượt 2.000 cửa hàng & mở rộng hệ sinh thái trung tâm tiêm chủng', metrics: { revGrowth: 24.8, profitGrowth: 68.4, grossMargin: 21.4, netMargin: 1.8, roe: 24.5, pe: 34.2, peg: 0.86 } },
      { symbol: 'PNJ', name: 'Vàng bạc Đá quý Phú Nhuận', price: 96.8, changePercent: 0.94, marketCapBn: 32710, hasDeepProfile: false, dealHighlight: 'Chiếm thêm thị phần trang sức bán lẻ sau siết chuẩn nguồn gốc vàng; mở rộng cửa hàng phía Bắc', metrics: { revGrowth: 14.2, profitGrowth: 15.8, grossMargin: 18.6, netMargin: 6.1, roe: 21.2, pe: 14.6, peg: 0.92 } },
      { symbol: 'DGW', name: 'Digiworld', price: 42.6, changePercent: 1.43, marketCapBn: 9240, hasDeepProfile: false, dealHighlight: 'Phân phối thiết bị văn phòng, gia dụng & chu kỳ thay mới PC/AI laptop', metrics: { revGrowth: 16.5, profitGrowth: 22.8, grossMargin: 8.9, netMargin: 2.4, roe: 16.8, pe: 17.8, peg: 0.84 } },
      { symbol: 'CTR', name: 'Viettel Construction', price: 128.5, changePercent: 1.98, marketCapBn: 14700, hasDeepProfile: false, dealHighlight: 'Hưởng lợi thương mại hóa 5G và sở hữu hạ tầng cho thuê trạm BTS (TowerCo) lớn nhất VN', metrics: { revGrowth: 18.2, profitGrowth: 16.4, grossMargin: 8.2, netMargin: 4.8, roe: 29.6, pe: 23.8, peg: 1.38 } },
    ],
  },
];

export function getCompanyProfile(symbol: string): CompanyDeepProfile | undefined {
  return COMPANY_DEEP_PROFILES.find((c) => c.symbol === symbol);
}

export function getSectorPeerConfig(sectorKey: AnalysisSectorKey): SectorPeerConfig {
  return SECTOR_PEER_CONFIGS.find((s) => s.sectorKey === sectorKey) || SECTOR_PEER_CONFIGS[0];
}
