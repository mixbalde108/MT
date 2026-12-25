export type Timeframe = '1N' | '1T' | '1Th' | '3Th';

export type RotationPhase = 'leading' | 'weakening' | 'lagging' | 'improving';

export interface MarketIndexSummary {
  id: 'VNINDEX' | 'VN30' | 'HNX' | 'UPCOM';
  name: string;
  exchange: string;
  value: number;
  change: number;
  changePercent: number;
  valueBn: number; // Tỷ VNĐ
  volumeM: number; // Triệu CP
  advancers: number;
  unchanged: number;
  decliners: number;
  ceiling: number;
  floor: number;
  sparkline: number[];
}

export interface IndexSeriesPoint {
  label: string;
  vnIndex: number;
  vn30: number;
  vnMid: number;
  vnIndexPct: number;
  vn30Pct: number;
  vnMidPct: number;
  valueBn: number; // Thanh khoản (Tỷ VNĐ)
}

export interface ForeignFlowItem {
  symbol: string;
  sector: string;
  netValueBn: number; // + Mua ròng, - Bán ròng (Tỷ VNĐ)
  price: number;
  changePercent: number;
}

export interface SectorChainNode {
  stage: string;
  description: string;
  tickers: {
    symbol: string;
    name: string;
    price: number;
    changePercent: number;
    valueBn: number;
    rsScore: number; // Sức mạnh tương đối vs VN-Index (base 100)
  }[];
}

export interface SectorData {
  id: string;
  name: string;
  shortName: string;
  color: string;
  weightPct: number; // Tỷ trọng vốn hóa trên HOSE (%)
  liquiditySharePct: number; // Tỷ trọng dòng tiền (%)
  liquidityBn: number; // Giá trị GD phiên (Tỷ VNĐ)
  foreignNetBn: number;
  perf: Record<Timeframe, number>; // % biến động tuyệt đối
  alphaVsVni: Record<Timeframe, number>; // Chênh lệch % so với VN-Index
  phase: RotationPhase;
  // Quỹ đạo luân chuyển RRG (8 điểm lịch sử theo tuần -> mới nhất ở cuối)
  rrgTrail: {
    week: string;
    rsRatio: number; // Trục X (tâm = 100)
    rsMomentum: number; // Trục Y (tâm = 100)
  }[];
  summary: string;
  chainNodes: SectorChainNode[];
}

export interface VN30Stock {
  symbol: string;
  name: string;
  sector: string;
  price: number; // Nghìn VNĐ
  refPrice: number;
  change: number;
  changePercent: number;
  volumeK: number; // Nghìn CP
  valueBn: number; // Tỷ VNĐ
  foreignNetBn: number;
  indexImpact: number; // Điểm đóng góp VN30 (+/-)
  weightPct: number; // Tỷ trọng trong rổ VN30 (%)
  perf1W: number;
  perf1M: number;
  rsVsVn30: number; // Base 100
  isCeiling?: boolean;
  isFloor?: boolean;
}

export const SESSION_META = {
  dateLabel: 'Phiên 23/12/2026',
  sessionStatus: 'Kết phiên 15:00',
  hoseTotalValueBn: 19480,
  hoseAvg20DBn: 16850,
  foreignNetTotalBn: 412.6,
  cashInflowAdvancersBn: 12640,
  cashInflowDeclinersBn: 5120,
  cashInflowUnchangedBn: 1720,
};

export const MARKET_INDICES: MarketIndexSummary[] = [
  {
    id: 'VNINDEX',
    name: 'VN-Index',
    exchange: 'HOSE',
    value: 1294.65,
    change: 11.42,
    changePercent: 0.89,
    valueBn: 19480,
    volumeM: 812.4,
    advancers: 268,
    unchanged: 62,
    decliners: 124,
    ceiling: 14,
    floor: 2,
    sparkline: [1283.2, 1285.1, 1284.4, 1286.8, 1288.5, 1287.9, 1290.2, 1291.8, 1293.1, 1294.65],
  },
  {
    id: 'VN30',
    name: 'VN30-Index',
    exchange: 'HOSE',
    value: 1368.20,
    change: 15.84,
    changePercent: 1.17,
    valueBn: 9840,
    volumeM: 318.6,
    advancers: 22,
    unchanged: 3,
    decliners: 5,
    ceiling: 1,
    floor: 0,
    sparkline: [1352.4, 1354.8, 1355.1, 1358.0, 1360.3, 1359.7, 1362.5, 1364.9, 1366.8, 1368.2],
  },
  {
    id: 'HNX',
    name: 'HNX-Index',
    exchange: 'HNX',
    value: 234.18,
    change: 1.64,
    changePercent: 0.71,
    valueBn: 1640,
    volumeM: 76.2,
    advancers: 102,
    unchanged: 58,
    decliners: 64,
    ceiling: 6,
    floor: 1,
    sparkline: [232.5, 232.9, 232.6, 233.1, 233.4, 233.2, 233.6, 233.8, 234.0, 234.18],
  },
  {
    id: 'UPCOM',
    name: 'UPCOM-Index',
    exchange: 'UPCOM',
    value: 94.52,
    change: 0.38,
    changePercent: 0.40,
    valueBn: 780,
    volumeM: 48.5,
    advancers: 148,
    unchanged: 94,
    decliners: 96,
    ceiling: 11,
    floor: 4,
    sparkline: [94.1, 94.2, 94.15, 94.28, 94.31, 94.25, 94.38, 94.42, 94.48, 94.52],
  },
];

export const INDEX_SERIES_BY_TIMEFRAME: Record<Timeframe, IndexSeriesPoint[]> = {
  '1N': [
    { label: '09:15', vnIndex: 1283.23, vn30: 1352.36, vnMid: 1842.1, vnIndexPct: 0.0, vn30Pct: 0.0, vnMidPct: 0.0, valueBn: 1620 },
    { label: '09:45', vnIndex: 1285.10, vn30: 1354.90, vnMid: 1845.4, vnIndexPct: 0.15, vn30Pct: 0.19, vnMidPct: 0.18, valueBn: 2180 },
    { label: '10:15', vnIndex: 1284.45, vn30: 1354.20, vnMid: 1844.2, vnIndexPct: 0.10, vn30Pct: 0.14, vnMidPct: 0.11, valueBn: 1940 },
    { label: '10:45', vnIndex: 1287.15, vn30: 1358.10, vnMid: 1848.6, vnIndexPct: 0.31, vn30Pct: 0.42, vnMidPct: 0.35, valueBn: 2450 },
    { label: '11:30', vnIndex: 1288.90, vn30: 1360.50, vnMid: 1851.0, vnIndexPct: 0.44, vn30Pct: 0.60, vnMidPct: 0.48, valueBn: 2310 },
    { label: '13:15', vnIndex: 1288.20, vn30: 1359.80, vnMid: 1849.8, vnIndexPct: 0.39, vn30Pct: 0.55, vnMidPct: 0.42, valueBn: 1580 },
    { label: '13:45', vnIndex: 1290.60, vn30: 1362.90, vnMid: 1853.9, vnIndexPct: 0.57, vn30Pct: 0.78, vnMidPct: 0.64, valueBn: 2290 },
    { label: '14:15', vnIndex: 1292.40, vn30: 1365.40, vnMid: 1856.2, vnIndexPct: 0.71, vn30Pct: 0.96, vnMidPct: 0.77, valueBn: 2680 },
    { label: '14:45', vnIndex: 1294.65, vn30: 1368.20, vnMid: 1858.5, vnIndexPct: 0.89, vn30Pct: 1.17, vnMidPct: 0.89, valueBn: 2430 },
  ],
  '1T': [
    { label: '17/12', vnIndex: 1264.80, vn30: 1329.10, vnMid: 1819.5, vnIndexPct: 0.0, vn30Pct: 0.0, vnMidPct: 0.0, valueBn: 15120 },
    { label: '18/12', vnIndex: 1271.20, vn30: 1337.40, vnMid: 1828.2, vnIndexPct: 0.51, vn30Pct: 0.62, vnMidPct: 0.48, valueBn: 16480 },
    { label: '19/12', vnIndex: 1268.50, vn30: 1335.20, vnMid: 1824.0, vnIndexPct: 0.29, vn30Pct: 0.46, vnMidPct: 0.25, valueBn: 14950 },
    { label: '22/12', vnIndex: 1283.23, vn30: 1352.36, vnMid: 1842.1, vnIndexPct: 1.46, vn30Pct: 1.75, vnMidPct: 1.24, valueBn: 18240 },
    { label: '23/12', vnIndex: 1294.65, vn30: 1368.20, vnMid: 1858.5, vnIndexPct: 2.36, vn30Pct: 2.94, vnMidPct: 2.14, valueBn: 19480 },
  ],
  '1Th': [
    { label: '25/11', vnIndex: 1236.40, vn30: 1296.80, vnMid: 1785.0, vnIndexPct: 0.0, vn30Pct: 0.0, vnMidPct: 0.0, valueBn: 14200 },
    { label: '28/11', vnIndex: 1244.10, vn30: 1305.20, vnMid: 1796.4, vnIndexPct: 0.62, vn30Pct: 0.65, vnMidPct: 0.64, valueBn: 15380 },
    { label: '02/12', vnIndex: 1251.80, vn30: 1314.90, vnMid: 1808.2, vnIndexPct: 1.25, vn30Pct: 1.40, vnMidPct: 1.30, valueBn: 16890 },
    { label: '05/12', vnIndex: 1248.20, vn30: 1311.50, vnMid: 1802.1, vnIndexPct: 0.95, vn30Pct: 1.13, vnMidPct: 0.96, valueBn: 14750 },
    { label: '09/12', vnIndex: 1260.40, vn30: 1326.10, vnMid: 1814.8, vnIndexPct: 1.94, vn30Pct: 2.26, vnMidPct: 1.67, valueBn: 17420 },
    { label: '12/12', vnIndex: 1267.90, vn30: 1334.80, vnMid: 1823.5, vnIndexPct: 2.55, vn30Pct: 2.93, vnMidPct: 2.16, valueBn: 16910 },
    { label: '16/12', vnIndex: 1262.30, vn30: 1328.40, vnMid: 1817.2, vnIndexPct: 2.09, vn30Pct: 2.44, vnMidPct: 1.80, valueBn: 15260 },
    { label: '19/12', vnIndex: 1268.50, vn30: 1335.20, vnMid: 1824.0, vnIndexPct: 2.60, vn30Pct: 2.96, vnMidPct: 2.18, valueBn: 16480 },
    { label: '23/12', vnIndex: 1294.65, vn30: 1368.20, vnMid: 1858.5, vnIndexPct: 4.71, vn30Pct: 5.51, vnMidPct: 4.12, valueBn: 19480 },
  ],
  '3Th': [
    { label: '25/09', vnIndex: 1218.50, vn30: 1264.20, vnMid: 1748.0, vnIndexPct: 0.0, vn30Pct: 0.0, vnMidPct: 0.0, valueBn: 15800 },
    { label: '09/10', vnIndex: 1232.10, vn30: 1281.50, vnMid: 1769.4, vnIndexPct: 1.12, vn30Pct: 1.37, vnMidPct: 1.22, valueBn: 16400 },
    { label: '23/10', vnIndex: 1224.80, vn30: 1276.90, vnMid: 1756.2, vnIndexPct: 0.52, vn30Pct: 1.00, vnMidPct: 0.47, valueBn: 14120 },
    { label: '06/11', vnIndex: 1246.30, vn30: 1304.40, vnMid: 1791.8, vnIndexPct: 2.28, vn30Pct: 3.18, vnMidPct: 2.51, valueBn: 17250 },
    { label: '20/11', vnIndex: 1234.90, vn30: 1295.10, vnMid: 1781.5, vnIndexPct: 1.35, vn30Pct: 2.44, vnMidPct: 1.92, valueBn: 14980 },
    { label: '04/12', vnIndex: 1254.20, vn30: 1318.60, vnMid: 1809.4, vnIndexPct: 2.93, vn30Pct: 4.30, vnMidPct: 3.51, valueBn: 16890 },
    { label: '15/12', vnIndex: 1265.10, vn30: 1331.20, vnMid: 1821.0, vnIndexPct: 3.82, vn30Pct: 5.30, vnMidPct: 4.18, valueBn: 16240 },
    { label: '23/12', vnIndex: 1294.65, vn30: 1368.20, vnMid: 1858.5, vnIndexPct: 6.25, vn30Pct: 8.23, vnMidPct: 6.32, valueBn: 19480 },
  ],
};

export const TOP_FOREIGN_FLOW: ForeignFlowItem[] = [
  { symbol: 'FPT', sector: 'Công nghệ', netValueBn: 248.4, price: 142.8, changePercent: 2.66 },
  { symbol: 'MWG', sector: 'Bán lẻ', netValueBn: 164.2, price: 66.4, changePercent: 2.15 },
  { symbol: 'TCB', sector: 'Ngân hàng', netValueBn: 138.6, price: 24.55, changePercent: 1.87 },
  { symbol: 'SSI', sector: 'Chứng khoán', netValueBn: 112.5, price: 26.85, changePercent: 2.48 },
  { symbol: 'HPG', sector: 'Thép', netValueBn: 96.8, price: 27.65, changePercent: 1.47 },
  { symbol: 'VHM', sector: 'Bất động sản', netValueBn: -142.3, price: 41.2, changePercent: -0.72 },
  { symbol: 'VNM', sector: 'Thực phẩm', netValueBn: -88.5, price: 64.5, changePercent: -0.46 },
  { symbol: 'VIC', sector: 'Bất động sản', netValueBn: -64.2, price: 40.8, changePercent: -0.24 },
  { symbol: 'VJC', sector: 'Vận tải', netValueBn: -52.9, price: 101.5, changePercent: -0.68 },
];

export const SECTORS_DATA: SectorData[] = [
  {
    id: 'bank',
    name: 'Ngân hàng',
    shortName: 'Ngân hàng',
    color: '#0F4C81',
    weightPct: 33.4,
    liquiditySharePct: 26.8,
    liquidityBn: 5220,
    foreignNetBn: 286.4,
    perf: { '1N': 1.42, '1T': 3.45, '1Th': 6.82, '3Th': 10.40 },
    alphaVsVni: { '1N': 0.53, '1T': 1.09, '1Th': 2.11, '3Th': 4.15 },
    phase: 'leading',
    rrgTrail: [
      { week: 'T-6', rsRatio: 99.4, rsMomentum: 100.3 },
      { week: 'T-5', rsRatio: 99.9, rsMomentum: 100.8 },
      { week: 'T-4', rsRatio: 100.5, rsMomentum: 101.2 },
      { week: 'T-3', rsRatio: 101.1, rsMomentum: 101.5 },
      { week: 'T-2', rsRatio: 101.8, rsMomentum: 101.4 },
      { week: 'T-1', rsRatio: 102.4, rsMomentum: 101.6 },
      { week: 'Nay', rsRatio: 103.1, rsMomentum: 101.9 },
    ],
    summary: 'Nhóm dẫn dắt trụ cột nhờ tăng trưởng tín dụng cuối năm và dòng tiền tổ chức tập trung vào nhóm TMCP tư nhân.',
    chainNodes: [
      {
        stage: 'Ngân hàng Quốc doanh (Big 3)',
        description: 'Giữ nhịp chỉ số VN-Index, hưởng lợi tăng trưởng tín dụng hạ tầng và chi phí vốn thấp.',
        tickers: [
          { symbol: 'CTG', name: 'VietinBank', price: 37.85, changePercent: 2.16, valueBn: 642, rsScore: 105.4 },
          { symbol: 'BID', name: 'BIDV', price: 48.20, changePercent: 1.47, valueBn: 385, rsScore: 102.8 },
          { symbol: 'VCB', name: 'Vietcombank', price: 92.40, changePercent: 0.98, valueBn: 294, rsScore: 100.6 },
        ],
      },
      {
        stage: 'TMCP Tư nhân Dẫn đầu',
        description: 'Hút dòng tiền mạnh nhất nhóm nhờ CASA cao, NIM cải thiện và tỷ lệ bao phủ nợ xấu an toàn.',
        tickers: [
          { symbol: 'TCB', name: 'Techcombank', price: 24.55, changePercent: 1.87, valueBn: 718, rsScore: 106.2 },
          { symbol: 'MBB', name: 'MBBank', price: 25.40, changePercent: 1.60, valueBn: 584, rsScore: 104.9 },
          { symbol: 'ACB', name: 'Ngân hàng Á Châu', price: 25.90, changePercent: 1.17, valueBn: 362, rsScore: 103.1 },
        ],
      },
      {
        stage: 'TMCP Năng động & Bán lẻ',
        description: 'Biên độ biến động lớn hơn, phản ứng nhạy với phục hồi tiêu dùng và bất động sản.',
        tickers: [
          { symbol: 'STB', name: 'Sacombank', price: 34.90, changePercent: 2.35, valueBn: 615, rsScore: 105.8 },
          { symbol: 'HDB', name: 'HDBank', price: 26.80, changePercent: 1.52, valueBn: 328, rsScore: 104.2 },
          { symbol: 'VPB', name: 'VPBank', price: 19.65, changePercent: 1.03, valueBn: 412, rsScore: 101.2 },
        ],
      },
    ],
  },
  {
    id: 'tech',
    name: 'Công nghệ thông tin',
    shortName: 'Công nghệ',
    color: '#0284C7',
    weightPct: 5.8,
    liquiditySharePct: 8.2,
    liquidityBn: 1597,
    foreignNetBn: 262.1,
    perf: { '1N': 2.38, '1T': 4.60, '1Th': 8.45, '3Th': 15.20 },
    alphaVsVni: { '1N': 1.49, '1T': 2.24, '1Th': 3.74, '3Th': 8.95 },
    phase: 'leading',
    rrgTrail: [
      { week: 'T-6', rsRatio: 101.2, rsMomentum: 100.1 },
      { week: 'T-5', rsRatio: 101.6, rsMomentum: 100.7 },
      { week: 'T-4', rsRatio: 102.1, rsMomentum: 101.3 },
      { week: 'T-3', rsRatio: 102.7, rsMomentum: 101.8 },
      { week: 'T-2', rsRatio: 103.4, rsMomentum: 102.2 },
      { week: 'T-1', rsRatio: 104.0, rsMomentum: 102.4 },
      { week: 'Nay', rsRatio: 104.6, rsMomentum: 102.6 },
    ],
    summary: 'Nhóm có sức mạnh tương đối cao nhất thị trường, khối ngoại mua ròng liên tiếp nhờ câu chuyện xuất khẩu phần mềm & hạ tầng AI.',
    chainNodes: [
      {
        stage: 'Xuất khẩu Phần mềm & Chuyển đổi số',
        description: 'Đầu tàu tăng trưởng doanh thu thị trường Nhật Bản, Mỹ và mảng Cloud/AI.',
        tickers: [
          { symbol: 'FPT', name: 'Tập đoàn FPT', price: 142.80, changePercent: 2.66, valueBn: 1120, rsScore: 111.4 },
          { symbol: 'CMG', name: 'CMC Corp', price: 54.60, changePercent: 2.05, valueBn: 186, rsScore: 106.8 },
        ],
      },
      {
        stage: 'Hạ tầng Viễn thông & Trung tâm Dữ liệu',
        description: 'Hưởng lợi từ triển khai 5G, Data Center và lưu lượng băng thông.',
        tickers: [
          { symbol: 'CTR', name: 'Viettel Construction', price: 128.40, changePercent: 1.82, valueBn: 164, rsScore: 105.1 },
          { symbol: 'ELC', name: 'Elcom', price: 27.10, changePercent: 1.50, valueBn: 72, rsScore: 103.4 },
        ],
      },
    ],
  },
  {
    id: 'securities',
    name: 'Chứng khoán',
    shortName: 'Chứng khoán',
    color: '#7C3AED',
    weightPct: 4.9,
    liquiditySharePct: 14.6,
    liquidityBn: 2844,
    foreignNetBn: 145.0,
    perf: { '1N': 2.15, '1T': 4.18, '1Th': 6.95, '3Th': 9.10 },
    alphaVsVni: { '1N': 1.26, '1T': 1.82, '1Th': 2.24, '3Th': 2.85 },
    phase: 'leading',
    rrgTrail: [
      { week: 'T-6', rsRatio: 98.2, rsMomentum: 99.6 },
      { week: 'T-5', rsRatio: 98.6, rsMomentum: 100.4 },
      { week: 'T-4', rsRatio: 99.2, rsMomentum: 101.2 },
      { week: 'T-3', rsRatio: 99.9, rsMomentum: 101.9 },
      { week: 'T-2', rsRatio: 100.6, rsMomentum: 102.3 },
      { week: 'T-1', rsRatio: 101.4, rsMomentum: 102.5 },
      { week: 'Nay', rsRatio: 102.2, rsMomentum: 102.8 },
    ],
    summary: 'Chỉ báo độ nhạy cao (high-beta) của thanh khoản thị trường; bứt phá mạnh từ vùng hồi phục sang dẫn dắt khi thanh khoản HOSE vượt 19 nghìn tỷ.',
    chainNodes: [
      {
        stage: 'Top Thị phần Môi giới & Margin',
        description: 'Hưởng lợi trực tiếp từ thanh khoản tăng và câu chuyện nâng hạng thị trường.',
        tickers: [
          { symbol: 'SSI', name: 'Chứng khoán SSI', price: 26.85, changePercent: 2.48, valueBn: 845, rsScore: 106.5 },
          { symbol: 'HCM', name: 'Chứng khoán TP.HCM', price: 30.40, changePercent: 2.70, valueBn: 468, rsScore: 107.2 },
          { symbol: 'VCI', name: 'Vietcap', price: 35.80, changePercent: 2.29, valueBn: 412, rsScore: 105.9 },
        ],
      },
      {
        stage: 'Nhóm Tăng trưởng & Tự doanh Năng động',
        description: 'Biên độ dao động nhanh, dòng tiền đầu cơ ngắn hạn tham gia mạnh.',
        tickers: [
          { symbol: 'FTS', name: 'Chứng khoán FPT', price: 44.50, changePercent: 3.13, valueBn: 286, rsScore: 108.1 },
          { symbol: 'MBS', name: 'Chứng khoán MB', price: 29.90, changePercent: 2.05, valueBn: 242, rsScore: 104.8 },
          { symbol: 'VIX', name: 'Chứng khoán VIX', price: 11.45, changePercent: 1.78, valueBn: 318, rsScore: 102.4 },
        ],
      },
    ],
  },
  {
    id: 'retail',
    name: 'Bán lẻ',
    shortName: 'Bán lẻ',
    color: '#0D9488',
    weightPct: 2.9,
    liquiditySharePct: 5.4,
    liquidityBn: 1052,
    foreignNetBn: 178.4,
    perf: { '1N': 1.78, '1T': 3.12, '1Th': 5.84, '3Th': 11.60 },
    alphaVsVni: { '1N': 0.89, '1T': 0.76, '1Th': 1.13, '3Th': 5.35 },
    phase: 'weakening',
    rrgTrail: [
      { week: 'T-6', rsRatio: 101.8, rsMomentum: 102.1 },
      { week: 'T-5', rsRatio: 102.4, rsMomentum: 101.8 },
      { week: 'T-4', rsRatio: 102.9, rsMomentum: 101.1 },
      { week: 'T-3', rsRatio: 103.1, rsMomentum: 100.5 },
      { week: 'T-2', rsRatio: 102.8, rsMomentum: 99.9 },
      { week: 'T-1', rsRatio: 102.5, rsMomentum: 99.5 },
      { week: 'Nay', rsRatio: 102.2, rsMomentum: 99.3 },
    ],
    summary: 'Vẫn giữ vị thế mạnh hơn VN-Index nhưng động lượng ngắn hạn đang hạ nhiệt sau nhịp tăng dài, cần tích lũy lại quanh nền cao.',
    chainNodes: [
      {
        stage: 'Chuỗi Bách hóa & ICT',
        description: 'Tái cơ cấu điểm bán thành công, biên lợi nhuận cải thiện theo mùa mua sắm cuối năm.',
        tickers: [
          { symbol: 'MWG', name: 'Thế Giới Di Động', price: 66.40, changePercent: 2.15, valueBn: 540, rsScore: 104.5 },
          { symbol: 'FRT', name: 'FPT Retail', price: 184.50, changePercent: 1.48, valueBn: 162, rsScore: 103.9 },
        ],
      },
      {
        stage: 'Phân phối Thiết bị & Trang sức',
        description: 'Gắn với sức mua tầng lớp trung lưu và chu kỳ thay mới thiết bị công nghệ.',
        tickers: [
          { symbol: 'DGW', name: 'Digiworld', price: 44.20, changePercent: 1.61, valueBn: 138, rsScore: 101.8 },
          { symbol: 'PNJ', name: 'Vàng bạc Đá quý Phú Nhuận', price: 96.80, changePercent: 0.94, valueBn: 124, rsScore: 100.4 },
        ],
      },
    ],
  },
  {
    id: 'seaport',
    name: 'Cảng biển & Vận tải',
    shortName: 'Cảng biển',
    color: '#0891B2',
    weightPct: 2.4,
    liquiditySharePct: 4.1,
    liquidityBn: 798,
    foreignNetBn: 46.2,
    perf: { '1N': 0.85, '1T': 1.95, '1Th': 4.92, '3Th': 9.85 },
    alphaVsVni: { '1N': -0.04, '1T': -0.41, '1Th': 0.21, '3Th': 3.60 },
    phase: 'weakening',
    rrgTrail: [
      { week: 'T-6', rsRatio: 100.9, rsMomentum: 101.9 },
      { week: 'T-5', rsRatio: 101.5, rsMomentum: 101.5 },
      { week: 'T-4', rsRatio: 101.9, rsMomentum: 100.8 },
      { week: 'T-3', rsRatio: 102.0, rsMomentum: 100.1 },
      { week: 'T-2', rsRatio: 101.7, rsMomentum: 99.6 },
      { week: 'T-1', rsRatio: 101.3, rsMomentum: 99.2 },
      { week: 'Nay', rsRatio: 101.0, rsMomentum: 98.9 },
    ],
    summary: 'Sản lượng thông quan duy trì tích cực nhưng giá cổ phiếu đang bước vào pha chững đà (Suy yếu), ưu tiên theo dõi vùng hỗ trợ.',
    chainNodes: [
      {
        stage: 'Khai thác Cảng nước sâu',
        description: 'Hưởng lợi từ tăng trưởng kim ngạch xuất nhập khẩu và mở rộng công suất Gemalink.',
        tickers: [
          { symbol: 'GMD', name: 'Gemadept', price: 67.20, changePercent: 1.05, valueBn: 265, rsScore: 102.4 },
          { symbol: 'PHP', name: 'Cảng Hải Phòng', price: 32.40, changePercent: 0.62, valueBn: 54, rsScore: 100.8 },
        ],
      },
      {
        stage: 'Vận tải Container & Biển',
        description: 'Nhạy cảm với giá cước container khu vực nội Á và đội tàu mới.',
        tickers: [
          { symbol: 'HAH', name: 'Xếp dỡ Hải An', price: 48.90, changePercent: 1.45, valueBn: 294, rsScore: 103.2 },
          { symbol: 'VOS', name: 'Vosco', price: 16.40, changePercent: 0.31, valueBn: 112, rsScore: 99.5 },
        ],
      },
    ],
  },
  {
    id: 'steel',
    name: 'Thép & Kim loại',
    shortName: 'Thép',
    color: '#D97706',
    weightPct: 4.1,
    liquiditySharePct: 7.8,
    liquidityBn: 1519,
    foreignNetBn: 104.5,
    perf: { '1N': 1.54, '1T': 2.85, '1Th': 3.90, '3Th': 4.10 },
    alphaVsVni: { '1N': 0.65, '1T': 0.49, '1Th': -0.81, '3Th': -2.15 },
    phase: 'improving',
    rrgTrail: [
      { week: 'T-6', rsRatio: 96.8, rsMomentum: 98.2 },
      { week: 'T-5', rsRatio: 96.5, rsMomentum: 98.9 },
      { week: 'T-4', rsRatio: 96.8, rsMomentum: 99.7 },
      { week: 'T-3', rsRatio: 97.3, rsMomentum: 100.4 },
      { week: 'T-2', rsRatio: 98.0, rsMomentum: 101.0 },
      { week: 'T-1', rsRatio: 98.7, rsMomentum: 101.5 },
      { week: 'Nay', rsRatio: 99.4, rsMomentum: 101.9 },
    ],
    summary: 'Đang xoay vòng rõ nét ở góc Hồi phục và tiệm cận vùng Dẫn dắt nhờ tiến độ Dung Quất 2 và nhu cầu xây dựng nội địa cải thiện.',
    chainNodes: [
      {
        stage: 'Thượng nguồn HRC & Thép xây dựng',
        description: 'Lợi thế quy mô lớn, dẫn dắt biên lợi nhuận toàn ngành khi giá HRC ổn định.',
        tickers: [
          { symbol: 'HPG', name: 'Tập đoàn Hòa Phát', price: 27.65, changePercent: 1.47, valueBn: 812, rsScore: 101.6 },
        ],
      },
      {
        stage: 'Tôn mạ & Ống thép Xuất khẩu',
        description: 'Biên lợi nhuận cải thiện nhanh nhờ chênh lệch giá tồn kho và đơn hàng xuất khẩu.',
        tickers: [
          { symbol: 'HSG', name: 'Tập đoàn Hoa Sen', price: 21.15, changePercent: 1.93, valueBn: 318, rsScore: 100.4 },
          { symbol: 'NKG', name: 'Thép Nam Kim', price: 22.40, changePercent: 1.82, valueBn: 264, rsScore: 100.1 },
        ],
      },
    ],
  },
  {
    id: 'chemical',
    name: 'Hóa chất & Phân bón',
    shortName: 'Hóa chất',
    color: '#16A34A',
    weightPct: 3.1,
    liquiditySharePct: 4.5,
    liquidityBn: 876,
    foreignNetBn: 38.0,
    perf: { '1N': 1.12, '1T': 2.40, '1Th': 3.45, '3Th': 3.80 },
    alphaVsVni: { '1N': 0.23, '1T': 0.04, '1Th': -1.26, '3Th': -2.45 },
    phase: 'improving',
    rrgTrail: [
      { week: 'T-6', rsRatio: 97.4, rsMomentum: 98.5 },
      { week: 'T-5', rsRatio: 97.2, rsMomentum: 99.1 },
      { week: 'T-4', rsRatio: 97.3, rsMomentum: 99.8 },
      { week: 'T-3', rsRatio: 97.8, rsMomentum: 100.4 },
      { week: 'T-2', rsRatio: 98.3, rsMomentum: 100.8 },
      { week: 'T-1', rsRatio: 98.8, rsMomentum: 101.1 },
      { week: 'Nay', rsRatio: 99.1, rsMomentum: 101.3 },
    ],
    summary: 'Tín hiệu cải thiện động lượng tích cực từ đáy chu kỳ, hưởng lợi từ nhu cầu phốt pho vàng cho bán dẫn và chính sách thuế VAT phân bón.',
    chainNodes: [
      {
        stage: 'Hóa chất Cơ bản & Phốt pho vàng',
        description: 'Gắn với chuỗi cung ứng chất bán dẫn và pin LFP toàn cầu.',
        tickers: [
          { symbol: 'DGC', name: 'Hóa chất Đức Giang', price: 116.50, changePercent: 1.75, valueBn: 382, rsScore: 102.1 },
          { symbol: 'CSV', name: 'Hóa chất Cơ bản Miền Nam', price: 41.20, changePercent: 1.23, valueBn: 94, rsScore: 100.2 },
        ],
      },
      {
        stage: 'Phân bón Urê & NPK',
        description: 'Tích cực nhờ vụ Đông Xuân và chính sách thuế khấu trừ đầu vào.',
        tickers: [
          { symbol: 'DCM', name: 'Đạm Cà Mau', price: 37.90, changePercent: 1.34, valueBn: 168, rsScore: 99.8 },
          { symbol: 'DPM', name: 'Đạm Phú Mỹ', price: 36.10, changePercent: 0.84, valueBn: 142, rsScore: 99.2 },
        ],
      },
    ],
  },
  {
    id: 'industrial_re',
    name: 'BĐS Khu công nghiệp',
    shortName: 'BĐS KCN',
    color: '#059669',
    weightPct: 3.6,
    liquiditySharePct: 4.8,
    liquidityBn: 935,
    foreignNetBn: 64.2,
    perf: { '1N': 1.28, '1T': 2.62, '1Th': 4.15, '3Th': 5.90 },
    alphaVsVni: { '1N': 0.39, '1T': 0.26, '1Th': -0.56, '3Th': -0.35 },
    phase: 'improving',
    rrgTrail: [
      { week: 'T-6', rsRatio: 98.1, rsMomentum: 99.0 },
      { week: 'T-5', rsRatio: 98.0, rsMomentum: 99.5 },
      { week: 'T-4', rsRatio: 98.2, rsMomentum: 100.1 },
      { week: 'T-3', rsRatio: 98.6, rsMomentum: 100.6 },
      { week: 'T-2', rsRatio: 99.1, rsMomentum: 101.0 },
      { week: 'T-1', rsRatio: 99.5, rsMomentum: 101.2 },
      { week: 'Nay', rsRatio: 99.8, rsMomentum: 101.5 },
    ],
    summary: 'Hút vốn FDI ổn định, sắp cắt lên trục RS-Ratio = 100 để bước vào nhóm Dẫn dắt cùng Ngân hàng và Chứng khoán.',
    chainNodes: [
      {
        stage: 'Quỹ đất KCN Phía Bắc & Phía Nam',
        description: 'Giá thuê duy trì cao nhờ làn sóng dịch chuyển chuỗi cung ứng điện tử.',
        tickers: [
          { symbol: 'SZC', name: 'Sonadezi Châu Đức', price: 42.60, changePercent: 1.91, valueBn: 218, rsScore: 102.6 },
          { symbol: 'KBC', name: 'Đô thị Kinh Bắc', price: 29.85, changePercent: 1.53, valueBn: 342, rsScore: 101.4 },
          { symbol: 'IDC', name: 'IDICO', price: 58.40, changePercent: 1.04, valueBn: 196, rsScore: 100.9 },
        ],
      },
      {
        stage: 'Chuyển đổi Đất Cao su sang KCN',
        description: 'Quỹ đất dự trữ lớn, hưởng lợi trung hạn từ phê duyệt quy hoạch tỉnh.',
        tickers: [
          { symbol: 'GVR', name: 'Tập đoàn Cao su VN', price: 33.40, changePercent: 1.21, valueBn: 179, rsScore: 100.5 },
        ],
      },
    ],
  },
  {
    id: 'oilgas',
    name: 'Dầu khí & Năng lượng',
    shortName: 'Dầu khí',
    color: '#EA580C',
    weightPct: 4.5,
    liquiditySharePct: 4.9,
    liquidityBn: 954,
    foreignNetBn: -18.4,
    perf: { '1N': 0.34, '1T': 0.85, '1Th': 1.40, '3Th': 1.15 },
    alphaVsVni: { '1N': -0.55, '1T': -1.51, '1Th': -3.31, '3Th': -5.10 },
    phase: 'lagging',
    rrgTrail: [
      { week: 'T-6', rsRatio: 99.8, rsMomentum: 99.2 },
      { week: 'T-5', rsRatio: 99.2, rsMomentum: 98.8 },
      { week: 'T-4', rsRatio: 98.7, rsMomentum: 98.5 },
      { week: 'T-3', rsRatio: 98.2, rsMomentum: 98.4 },
      { week: 'T-2', rsRatio: 97.9, rsMomentum: 98.6 },
      { week: 'T-1', rsRatio: 97.7, rsMomentum: 98.9 },
      { week: 'Nay', rsRatio: 97.6, rsMomentum: 99.2 },
    ],
    summary: 'Chịu áp lực từ diễn biến giá dầu Brent đi ngang; tuy nhiên nhóm thượng nguồn có dấu hiệu chững đà giảm nhờ tiến độ Lô B - Ô Môn.',
    chainNodes: [
      {
        stage: 'Thượng nguồn (Khoan & Xây lắp)',
        description: 'Độ nhạy cao với tiến độ dự án Lô B và giá thuê giàn khoan tự nâng.',
        tickers: [
          { symbol: 'PVS', name: 'Dịch vụ Kỹ thuật Dầu khí', price: 38.40, changePercent: 0.79, valueBn: 264, rsScore: 98.4 },
          { symbol: 'PVD', name: 'PV Drilling', price: 26.20, changePercent: 0.58, valueBn: 215, rsScore: 97.9 },
        ],
      },
      {
        stage: 'Trung & Hạ nguồn (Khí, Lọc dầu, Xăng dầu)',
        description: 'Dòng tiền phòng thủ hơn, phụ thuộc biên crack spread và tiêu thụ nội địa.',
        tickers: [
          { symbol: 'GAS', name: 'PV Gas', price: 71.80, changePercent: 0.28, valueBn: 148, rsScore: 96.8 },
          { symbol: 'PLX', name: 'Petrolimex', price: 42.10, changePercent: 0.48, valueBn: 126, rsScore: 97.4 },
          { symbol: 'BSR', name: 'Lọc hóa dầu Bình Sơn', price: 22.80, changePercent: -0.44, valueBn: 201, rsScore: 96.2 },
        ],
      },
    ],
  },
  {
    id: 'realestate',
    name: 'Bất động sản dân cư',
    shortName: 'BĐS Nhà ở',
    color: '#DC2626',
    weightPct: 12.8,
    liquiditySharePct: 11.4,
    liquidityBn: 2220,
    foreignNetBn: -214.5,
    perf: { '1N': -0.28, '1T': 0.42, '1Th': 0.95, '3Th': -1.40 },
    alphaVsVni: { '1N': -1.17, '1T': -1.94, '1Th': -3.76, '3Th': -7.65 },
    phase: 'lagging',
    rrgTrail: [
      { week: 'T-6', rsRatio: 98.6, rsMomentum: 99.1 },
      { week: 'T-5', rsRatio: 98.1, rsMomentum: 98.6 },
      { week: 'T-4', rsRatio: 97.5, rsMomentum: 98.2 },
      { week: 'T-3', rsRatio: 97.0, rsMomentum: 98.0 },
      { week: 'T-2', rsRatio: 96.6, rsMomentum: 98.1 },
      { week: 'T-1', rsRatio: 96.4, rsMomentum: 98.3 },
      { week: 'Nay', rsRatio: 96.2, rsMomentum: 98.5 },
    ],
    summary: 'Phân hóa mạnh: nhóm vốn hóa lớn chịu áp lực bán ròng khối ngoại, trong khi một số doanh nghiệp sạch pháp lý (KDH, NLG) giữ nền tốt hơn.',
    chainNodes: [
      {
        stage: 'Đại đô thị & Thương mại',
        description: 'Tỷ trọng lớn trong VN-Index, đang chịu áp lực cung ngoại ngắn hạn.',
        tickers: [
          { symbol: 'VHM', name: 'Vinhomes', price: 41.20, changePercent: -0.72, valueBn: 642, rsScore: 94.8 },
          { symbol: 'VIC', name: 'Vingroup', price: 40.80, changePercent: -0.24, valueBn: 248, rsScore: 95.4 },
          { symbol: 'VRE', name: 'Vincom Retail', price: 18.45, changePercent: -0.54, valueBn: 196, rsScore: 95.1 },
        ],
      },
      {
        stage: 'Nhà ở Trung cấp & Pháp lý sạch',
        description: 'Hấp thụ tốt ở phân khúc ở thực tại TP.HCM và vùng vệ tinh.',
        tickers: [
          { symbol: 'KDH', name: 'Nhà Khang Điền', price: 36.20, changePercent: 0.84, valueBn: 185, rsScore: 99.4 },
          { symbol: 'NLG', name: 'Nam Long Group', price: 41.50, changePercent: 0.73, valueBn: 164, rsScore: 98.9 },
          { symbol: 'DXG', name: 'Đất Xanh', price: 16.90, changePercent: -0.59, valueBn: 298, rsScore: 96.5 },
        ],
      },
    ],
  },
  {
    id: 'food',
    name: 'Thực phẩm & Đồ uống',
    shortName: 'Thực phẩm',
    color: '#9333EA',
    weightPct: 8.6,
    liquiditySharePct: 4.2,
    liquidityBn: 818,
    foreignNetBn: -102.4,
    perf: { '1N': -0.15, '1T': 0.55, '1Th': 1.25, '3Th': 0.80 },
    alphaVsVni: { '1N': -1.04, '1T': -1.81, '1Th': -3.46, '3Th': -5.45 },
    phase: 'lagging',
    rrgTrail: [
      { week: 'T-6', rsRatio: 99.2, rsMomentum: 99.4 },
      { week: 'T-5', rsRatio: 98.8, rsMomentum: 99.0 },
      { week: 'T-4', rsRatio: 98.4, rsMomentum: 98.7 },
      { week: 'T-3', rsRatio: 98.0, rsMomentum: 98.5 },
      { week: 'T-2', rsRatio: 97.6, rsMomentum: 98.4 },
      { week: 'T-1', rsRatio: 97.3, rsMomentum: 98.5 },
      { week: 'Nay', rsRatio: 97.1, rsMomentum: 98.6 },
    ],
    summary: 'Nhóm phòng thủ kém hút dòng tiền trong giai đoạn thị trường hướng rủi ro (risk-on), phù hợp quan sát hơn giải ngân mới.',
    chainNodes: [
      {
        stage: 'Hàng tiêu dùng thiết yếu & Sữa',
        description: 'Cổ tức ổn định nhưng tăng trưởng doanh thu chậm, khối ngoại cơ cấu danh mục.',
        tickers: [
          { symbol: 'VNM', name: 'Vinamilk', price: 64.50, changePercent: -0.46, valueBn: 264, rsScore: 95.8 },
          { symbol: 'MSN', name: 'Tập đoàn Masan', price: 74.20, changePercent: 0.41, valueBn: 318, rsScore: 98.6 },
        ],
      },
      {
        stage: 'Đồ uống & Thực phẩm Chế biến',
        description: 'Sức tiêu thụ đang hồi phục chậm, biên lợi nhuận phụ thuộc giá nguyên liệu.',
        tickers: [
          { symbol: 'SAB', name: 'Sabeco', price: 56.80, changePercent: -0.35, valueBn: 88, rsScore: 96.1 },
          { symbol: 'DBC', name: 'Dabaco', price: 28.40, changePercent: 0.71, valueBn: 148, rsScore: 99.4 },
        ],
      },
    ],
  },
  {
    id: 'construction',
    name: 'Xây dựng & Đầu tư công',
    shortName: 'Đầu tư công',
    color: '#64748B',
    weightPct: 3.4,
    liquiditySharePct: 3.3,
    liquidityBn: 642,
    foreignNetBn: 14.8,
    perf: { '1N': 0.92, '1T': 2.15, '1Th': 3.60, '3Th': 4.45 },
    alphaVsVni: { '1N': 0.03, '1T': -0.21, '1Th': -1.11, '3Th': -1.80 },
    phase: 'improving',
    rrgTrail: [
      { week: 'T-6', rsRatio: 97.1, rsMomentum: 98.8 },
      { week: 'T-5', rsRatio: 97.0, rsMomentum: 99.3 },
      { week: 'T-4', rsRatio: 97.3, rsMomentum: 99.9 },
      { week: 'T-3', rsRatio: 97.7, rsMomentum: 100.4 },
      { week: 'T-2', rsRatio: 98.1, rsMomentum: 100.7 },
      { week: 'T-1', rsRatio: 98.5, rsMomentum: 100.9 },
      { week: 'Nay', rsRatio: 98.9, rsMomentum: 101.1 },
    ],
    summary: 'Hưởng lợi mùa cao điểm giải ngân vốn đầu tư công cuối năm và các gói thầu hạ tầng giao thông lớn.',
    chainNodes: [
      {
        stage: 'Tổng thầu Hạ tầng & Xây lắp',
        description: 'Backlog lớn từ cao tốc Bắc Nam và sân bay Long Thành.',
        tickers: [
          { symbol: 'VCG', name: 'Vinaconex', price: 19.85, changePercent: 1.28, valueBn: 164, rsScore: 100.2 },
          { symbol: 'HHV', name: 'Đèo Cả', price: 12.15, changePercent: 1.25, valueBn: 142, rsScore: 99.8 },
          { symbol: 'CTD', name: 'Coteccons', price: 69.50, changePercent: 1.46, valueBn: 138, rsScore: 101.5 },
        ],
      },
      {
        stage: 'Vật liệu Xây dựng (Đá, Nhựa đường, Xi măng)',
        description: 'Hưởng lợi theo tiến độ thi công thực tế của các tuyến cao tốc.',
        tickers: [
          { symbol: 'KSB', name: 'Khoáng sản Bình Dương', price: 21.40, changePercent: 0.94, valueBn: 96, rsScore: 99.5 },
          { symbol: 'PLC', name: 'Hóa dầu Petrolimex', price: 26.80, changePercent: 0.75, valueBn: 48, rsScore: 98.9 },
        ],
      },
    ],
  },
];

// Đầy đủ 30 mã trong rổ VN30
export const VN30_STOCKS: VN30Stock[] = [
  { symbol: 'FPT', name: 'Tập đoàn FPT', sector: 'Công nghệ', price: 142.80, refPrice: 139.10, change: 3.70, changePercent: 2.66, volumeK: 7840, valueBn: 1120.4, foreignNetBn: 248.4, indexImpact: 3.18, weightPct: 9.8, perf1W: 4.85, perf1M: 8.90, rsVsVn30: 107.2 },
  { symbol: 'TCB', name: 'Techcombank', sector: 'Ngân hàng', price: 24.55, refPrice: 24.10, change: 0.45, changePercent: 1.87, volumeK: 29250, valueBn: 718.2, foreignNetBn: 138.6, indexImpact: 1.96, weightPct: 7.4, perf1W: 3.90, perf1M: 7.40, rsVsVn30: 104.5 },
  { symbol: 'ACB', name: 'Ngân hàng Á Châu', sector: 'Ngân hàng', price: 25.90, refPrice: 25.60, change: 0.30, changePercent: 1.17, volumeK: 13980, valueBn: 362.1, foreignNetBn: 28.4, indexImpact: 1.12, weightPct: 6.2, perf1W: 2.80, perf1M: 5.95, rsVsVn30: 102.1 },
  { symbol: 'MBB', name: 'Ngân hàng Quân đội', sector: 'Ngân hàng', price: 25.40, refPrice: 25.00, change: 0.40, changePercent: 1.60, volumeK: 22990, valueBn: 584.0, foreignNetBn: 64.2, indexImpact: 1.48, weightPct: 5.9, perf1W: 3.65, perf1M: 7.10, rsVsVn30: 103.8 },
  { symbol: 'HPG', name: 'Tập đoàn Hòa Phát', sector: 'Thép', price: 27.65, refPrice: 27.25, change: 0.40, changePercent: 1.47, volumeK: 29360, valueBn: 812.0, foreignNetBn: 96.8, indexImpact: 1.42, weightPct: 6.6, perf1W: 2.95, perf1M: 4.15, rsVsVn30: 100.8 },
  { symbol: 'MWG', name: 'Thế Giới Di Động', sector: 'Bán lẻ', price: 66.40, refPrice: 65.00, change: 1.40, changePercent: 2.15, volumeK: 8130, valueBn: 540.2, foreignNetBn: 164.2, indexImpact: 1.54, weightPct: 5.1, perf1W: 3.25, perf1M: 6.10, rsVsVn30: 103.4 },
  { symbol: 'STB', name: 'Sacombank', sector: 'Ngân hàng', price: 34.90, refPrice: 34.10, change: 0.80, changePercent: 2.35, volumeK: 17620, valueBn: 615.0, foreignNetBn: 42.6, indexImpact: 1.32, weightPct: 4.2, perf1W: 4.18, perf1M: 8.20, rsVsVn30: 105.1 },
  { symbol: 'CTG', name: 'VietinBank', sector: 'Ngân hàng', price: 37.85, refPrice: 37.05, change: 0.80, changePercent: 2.16, volumeK: 16960, valueBn: 642.0, foreignNetBn: 54.8, indexImpact: 1.24, weightPct: 3.8, perf1W: 4.40, perf1M: 8.60, rsVsVn30: 105.6 },
  { symbol: 'SSI', name: 'Chứng khoán SSI', sector: 'Chứng khoán', price: 26.85, refPrice: 26.20, change: 0.65, changePercent: 2.48, volumeK: 31470, valueBn: 845.0, foreignNetBn: 112.5, indexImpact: 0.94, weightPct: 2.9, perf1W: 4.55, perf1M: 7.45, rsVsVn30: 104.9 },
  { symbol: 'VCB', name: 'Vietcombank', sector: 'Ngân hàng', price: 92.40, refPrice: 91.50, change: 0.90, changePercent: 0.98, volumeK: 3180, valueBn: 294.0, foreignNetBn: 31.2, indexImpact: 0.88, weightPct: 5.8, perf1W: 2.10, perf1M: 4.20, rsVsVn30: 99.8 },
  { symbol: 'VPB', name: 'VPBank', sector: 'Ngân hàng', price: 19.65, refPrice: 19.45, change: 0.20, changePercent: 1.03, volumeK: 20960, valueBn: 412.0, foreignNetBn: 19.5, indexImpact: 0.72, weightPct: 4.7, perf1W: 2.34, perf1M: 4.80, rsVsVn30: 100.4 },
  { symbol: 'HDB', name: 'HDBank', sector: 'Ngân hàng', price: 26.80, refPrice: 26.40, change: 0.40, changePercent: 1.52, volumeK: 12240, valueBn: 328.0, foreignNetBn: 24.0, indexImpact: 0.68, weightPct: 3.4, perf1W: 3.12, perf1M: 6.40, rsVsVn30: 102.9 },
  { symbol: 'LPB', name: 'LPBank', sector: 'Ngân hàng', price: 33.45, refPrice: 31.30, change: 2.15, changePercent: 6.87, volumeK: 8640, valueBn: 289.0, foreignNetBn: 12.4, indexImpact: 1.18, weightPct: 2.4, perf1W: 7.90, perf1M: 12.40, rsVsVn30: 109.4, isCeiling: true },
  { symbol: 'BID', name: 'BIDV', sector: 'Ngân hàng', price: 48.20, refPrice: 47.50, change: 0.70, changePercent: 1.47, volumeK: 7980, valueBn: 385.0, foreignNetBn: 22.1, indexImpact: 0.54, weightPct: 2.5, perf1W: 2.98, perf1M: 5.75, rsVsVn30: 101.7 },
  { symbol: 'VIB', name: 'Ngân hàng Quốc tế', sector: 'Ngân hàng', price: 19.25, refPrice: 19.05, change: 0.20, changePercent: 1.05, volumeK: 11420, valueBn: 219.8, foreignNetBn: 8.6, indexImpact: 0.34, weightPct: 2.1, perf1W: 2.40, perf1M: 4.65, rsVsVn30: 100.2 },
  { symbol: 'TPB', name: 'TPBank', sector: 'Ngân hàng', price: 17.10, refPrice: 16.90, change: 0.20, changePercent: 1.18, volumeK: 10640, valueBn: 182.0, foreignNetBn: 11.2, indexImpact: 0.28, weightPct: 1.8, perf1W: 2.75, perf1M: 5.10, rsVsVn30: 101.1 },
  { symbol: 'SHB', name: 'Ngân hàng Sài Gòn - Hà Nội', sector: 'Ngân hàng', price: 10.65, refPrice: 10.55, change: 0.10, changePercent: 0.95, volumeK: 24850, valueBn: 264.6, foreignNetBn: -14.2, indexImpact: 0.24, weightPct: 1.9, perf1W: 1.90, perf1M: 3.40, rsVsVn30: 99.1 },
  { symbol: 'GVR', name: 'Tập đoàn Cao su VN', sector: 'BĐS KCN', price: 33.40, refPrice: 33.00, change: 0.40, changePercent: 1.21, volumeK: 5360, valueBn: 179.0, foreignNetBn: 18.4, indexImpact: 0.22, weightPct: 1.3, perf1W: 2.45, perf1M: 4.50, rsVsVn30: 100.3 },
  { symbol: 'MSN', name: 'Tập đoàn Masan', sector: 'Thực phẩm', price: 74.20, refPrice: 73.90, change: 0.30, changePercent: 0.41, volumeK: 4285, valueBn: 318.0, foreignNetBn: -22.5, indexImpact: 0.21, weightPct: 3.6, perf1W: 1.10, perf1M: 2.40, rsVsVn30: 98.2 },
  { symbol: 'PLX', name: 'Petrolimex', sector: 'Dầu khí', price: 42.10, refPrice: 41.90, change: 0.20, changePercent: 0.48, volumeK: 2990, valueBn: 126.0, foreignNetBn: 4.5, indexImpact: 0.09, weightPct: 1.2, perf1W: 0.96, perf1M: 1.95, rsVsVn30: 97.6 },
  { symbol: 'GAS', name: 'PV Gas', sector: 'Dầu khí', price: 71.80, refPrice: 71.60, change: 0.20, changePercent: 0.28, volumeK: 2060, valueBn: 148.0, foreignNetBn: -9.8, indexImpact: 0.08, weightPct: 1.6, perf1W: 0.56, perf1M: 1.12, rsVsVn30: 96.8 },
  { symbol: 'BVH', name: 'Tập đoàn Bảo Việt', sector: 'Tài chính', price: 46.50, refPrice: 46.20, change: 0.30, changePercent: 0.65, volumeK: 1420, valueBn: 66.0, foreignNetBn: 5.2, indexImpact: 0.06, weightPct: 0.7, perf1W: 1.53, perf1M: 3.10, rsVsVn30: 98.8 },
  { symbol: 'SSB', name: 'SeABank', sector: 'Ngân hàng', price: 17.40, refPrice: 17.40, change: 0.00, changePercent: 0.00, volumeK: 3120, valueBn: 54.3, foreignNetBn: -4.1, indexImpact: 0.00, weightPct: 1.7, perf1W: 0.58, perf1M: 1.16, rsVsVn30: 97.2 },
  { symbol: 'BCM', name: 'Becamex IDC', sector: 'BĐS KCN', price: 68.50, refPrice: 68.50, change: 0.00, changePercent: 0.00, volumeK: 890, valueBn: 61.0, foreignNetBn: 2.1, indexImpact: 0.00, weightPct: 0.9, perf1W: 0.88, perf1M: 2.24, rsVsVn30: 98.1 },
  { symbol: 'SAB', name: 'Sabeco', sector: 'Thực phẩm', price: 56.80, refPrice: 56.80, change: 0.00, changePercent: 0.00, volumeK: 1550, valueBn: 88.0, foreignNetBn: -11.4, indexImpact: 0.00, weightPct: 1.1, perf1W: -0.35, perf1M: 0.71, rsVsVn30: 96.4 },
  { symbol: 'VIC', name: 'Vingroup', sector: 'Bất động sản', price: 40.80, refPrice: 40.90, change: -0.10, changePercent: -0.24, volumeK: 6080, valueBn: 248.0, foreignNetBn: -64.2, indexImpact: -0.14, weightPct: 3.4, perf1W: -0.49, perf1M: -0.97, rsVsVn30: 94.6 },
  { symbol: 'VRE', name: 'Vincom Retail', sector: 'Bất động sản', price: 18.45, refPrice: 18.55, change: -0.10, changePercent: -0.54, volumeK: 10620, valueBn: 196.0, foreignNetBn: -28.4, indexImpact: -0.12, weightPct: 1.3, perf1W: -0.81, perf1M: -1.34, rsVsVn30: 94.2 },
  { symbol: 'VNM', name: 'Vinamilk', sector: 'Thực phẩm', price: 64.50, refPrice: 64.80, change: -0.30, changePercent: -0.46, volumeK: 4090, valueBn: 264.0, foreignNetBn: -88.5, indexImpact: -0.26, weightPct: 3.1, perf1W: -0.77, perf1M: -1.52, rsVsVn30: 94.9 },
  { symbol: 'VJC', name: 'Vietjet Air', sector: 'Vận tải', price: 101.50, refPrice: 102.20, change: -0.70, changePercent: -0.68, volumeK: 1180, valueBn: 119.8, foreignNetBn: -52.9, indexImpact: -0.24, weightPct: 2.0, perf1W: -1.16, perf1M: -2.10, rsVsVn30: 94.1 },
  { symbol: 'VHM', name: 'Vinhomes', sector: 'Bất động sản', price: 41.20, refPrice: 41.50, change: -0.30, changePercent: -0.72, volumeK: 15580, valueBn: 642.0, foreignNetBn: -142.3, indexImpact: -0.42, weightPct: 3.6, perf1W: -1.20, perf1M: -2.37, rsVsVn30: 93.8 },
];

export const PHASE_META: Record<
  RotationPhase,
  { label: string; shortDesc: string; color: string; bgLight: string; textClass: string }
> = {
  leading: {
    label: 'Dẫn dắt',
    shortDesc: 'Mạnh hơn VN-Index và đà tăng tiếp tục mở rộng',
    color: '#15803D',
    bgLight: 'rgba(21, 128, 61, 0.08)',
    textClass: 'text-emerald-700 dark:text-emerald-400',
  },
  weakening: {
    label: 'Suy yếu',
    shortDesc: 'Còn mạnh hơn thị trường nhưng động lượng giảm dần',
    color: '#D97706',
    bgLight: 'rgba(217, 119, 6, 0.08)',
    textClass: 'text-amber-700 dark:text-amber-400',
  },
  lagging: {
    label: 'Tụt hậu',
    shortDesc: 'Yếu hơn VN-Index cả về xu hướng lẫn động lượng',
    color: '#DC2626',
    bgLight: 'rgba(220, 38, 38, 0.08)',
    textClass: 'text-rose-700 dark:text-rose-400',
  },
  improving: {
    label: 'Hồi phục',
    shortDesc: 'Đang cải thiện động lượng, chuẩn bị hút dòng tiền',
    color: '#0284C7',
    bgLight: 'rgba(2, 132, 199, 0.08)',
    textClass: 'text-sky-700 dark:text-sky-400',
  },
};

export const TIMEFRAME_LABELS: Record<Timeframe, string> = {
  '1N': '1 Ngày',
  '1T': '1 Tuần',
  '1Th': '1 Tháng',
  '3Th': '3 Tháng',
};
