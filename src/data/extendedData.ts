export interface InstitutionalFlowBySector {
  sector: string;
  foreignNetBn: number; // Khối ngoại mua/bán ròng (tỷ)
  proprietaryNetBn: number; // Tự doanh CTCK mua/bán ròng (tỷ)
  liquidityShareNow: number; // Tỷ trọng dòng tiền phiên nay (%)
  liquidityShare5D: number; // Tỷ trọng dòng tiền TB 5 phiên (%)
  flowDeltaPct: number; // Mức dịch chuyển tỷ trọng dòng tiền (%)
}

export interface ProprietaryTopItem {
  symbol: string;
  sector: string;
  netValueBn: number;
  price: number;
  changePercent: number;
}

export interface MacroIndicator {
  id: string;
  name: string;
  region: 'Việt Nam' | 'Quốc tế';
  value: string;
  changeLabel: string;
  trend: 'positive' | 'neutral' | 'caution';
  note: string;
}

export interface ValuationHistoryPoint {
  period: string;
  pe: number;
  peAvg5Y: number;
  pb: number;
  earningsYieldPct: number;
  depositRatePct: number;
}

export interface EnterpriseValuationRow {
  sector: string;
  pe: number;
  pb: number;
  roePct: number;
  profitGrowthYoY: number;
  representativeTickers: string;
  valuationStatus: 'Hấp dẫn' | 'Hợp lý' | 'Cao';
}

export interface CommodityItem {
  id: string;
  name: string;
  unit: string;
  price: number;
  decimals: number;
  change1D: number;
  change1M: number;
  vnSectorLink: string;
  tickers: string;
}

export interface BrokerWatchItem {
  id: string;
  symbol: string;
  sector: string;
  buyZone: string;
  targetPrice: number;
  stopLoss: number;
  currentPrice: number;
  status: 'Chờ mua' | 'Đang nắm giữ' | 'Chốt lời';
  thesis: string;
}

export interface StockPricePoint {
  date: string;
  price: number;
  ma20: number;
  volumeK: number;
}

// Khối ngoại & Tự doanh + Dịch chuyển dòng tiền theo nhóm ngành
export const INSTITUTIONAL_FLOW_SECTORS: InstitutionalFlowBySector[] = [
  {
    sector: 'Ngân hàng',
    foreignNetBn: 286.4,
    proprietaryNetBn: 164.8,
    liquidityShareNow: 26.8,
    liquidityShare5D: 23.4,
    flowDeltaPct: 3.4,
  },
  {
    sector: 'Chứng khoán',
    foreignNetBn: 145.0,
    proprietaryNetBn: 92.5,
    liquidityShareNow: 14.6,
    liquidityShare5D: 12.1,
    flowDeltaPct: 2.5,
  },
  {
    sector: 'Công nghệ',
    foreignNetBn: 262.1,
    proprietaryNetBn: 118.2,
    liquidityShareNow: 8.2,
    liquidityShare5D: 6.8,
    flowDeltaPct: 1.4,
  },
  {
    sector: 'Thép & Kim loại',
    foreignNetBn: 104.5,
    proprietaryNetBn: 58.4,
    liquidityShareNow: 7.8,
    liquidityShare5D: 6.5,
    flowDeltaPct: 1.3,
  },
  {
    sector: 'Bán lẻ',
    foreignNetBn: 178.4,
    proprietaryNetBn: 41.0,
    liquidityShareNow: 5.4,
    liquidityShare5D: 5.9,
    flowDeltaPct: -0.5,
  },
  {
    sector: 'BĐS KCN',
    foreignNetBn: 64.2,
    proprietaryNetBn: 28.6,
    liquidityShareNow: 4.8,
    liquidityShare5D: 4.0,
    flowDeltaPct: 0.8,
  },
  {
    sector: 'Hóa chất & Phân bón',
    foreignNetBn: 38.0,
    proprietaryNetBn: 16.2,
    liquidityShareNow: 4.5,
    liquidityShare5D: 4.1,
    flowDeltaPct: 0.4,
  },
  {
    sector: 'Dầu khí',
    foreignNetBn: -18.4,
    proprietaryNetBn: -24.5,
    liquidityShareNow: 4.9,
    liquidityShare5D: 5.8,
    flowDeltaPct: -0.9,
  },
  {
    sector: 'Thực phẩm & Đồ uống',
    foreignNetBn: -102.4,
    proprietaryNetBn: -36.8,
    liquidityShareNow: 4.2,
    liquidityShare5D: 5.4,
    flowDeltaPct: -1.2,
  },
  {
    sector: 'Bất động sản dân cư',
    foreignNetBn: -214.5,
    proprietaryNetBn: -88.2,
    liquidityShareNow: 11.4,
    liquidityShare5D: 14.6,
    flowDeltaPct: -3.2,
  },
];

export const PROPRIETARY_DESK_SUMMARY = {
  totalNetBn: 284.6,
  buyValueBn: 812.4,
  sellValueBn: 527.8,
  topFlow: [
    { symbol: 'TCB', sector: 'Ngân hàng', netValueBn: 84.5, price: 24.55, changePercent: 1.87 },
    { symbol: 'FPT', sector: 'Công nghệ', netValueBn: 72.1, price: 142.8, changePercent: 2.66 },
    { symbol: 'MBB', sector: 'Ngân hàng', netValueBn: 56.4, price: 25.4, changePercent: 1.6 },
    { symbol: 'SSI', sector: 'Chứng khoán', netValueBn: 48.2, price: 26.85, changePercent: 2.48 },
    { symbol: 'HPG', sector: 'Thép', netValueBn: 39.6, price: 27.65, changePercent: 1.47 },
    { symbol: 'VHM', sector: 'Bất động sản', netValueBn: -54.8, price: 41.2, changePercent: -0.72 },
    { symbol: 'VNM', sector: 'Thực phẩm', netValueBn: -31.2, price: 64.5, changePercent: -0.46 },
    { symbol: 'GAS', sector: 'Dầu khí', netValueBn: -22.6, price: 71.8, changePercent: 0.28 },
    { symbol: 'SAB', sector: 'Thực phẩm', netValueBn: -16.4, price: 56.8, changePercent: 0.0 },
  ] as ProprietaryTopItem[],
};

// Dữ liệu Vĩ mô Việt Nam & Quốc tế
export const MACRO_INDICATORS: MacroIndicator[] = [
  {
    id: 'usdvnd',
    name: 'Tỷ giá USD/VND (Liên NH)',
    region: 'Việt Nam',
    value: '25.280',
    changeLabel: '-0,18% tuần',
    trend: 'positive',
    note: 'Hạ nhiệt nhờ nguồn kiều hối cuối năm và giải ngân FDI tích cực',
  },
  {
    id: 'deposit12m',
    name: 'Lãi suất huy động 12T (Big4)',
    region: 'Việt Nam',
    value: '4,80%',
    changeLabel: 'Ổn định',
    trend: 'positive',
    note: 'Mặt bằng lãi suất thấp tiếp tục hỗ trợ định giá kênh cổ phiếu',
  },
  {
    id: 'credit',
    name: 'Tăng trưởng Tín dụng YTD',
    region: 'Việt Nam',
    value: '13,8%',
    changeLabel: '+1,4% tháng',
    trend: 'positive',
    note: 'Tăng tốc mạnh trong Q4, dẫn dắt lợi nhuận nhóm Ngân hàng',
  },
  {
    id: 'cpi',
    name: 'Lạm phát CPI (YoY)',
    region: 'Việt Nam',
    value: '3,42%',
    changeLabel: 'Dưới mục tiêu 4,5%',
    trend: 'positive',
    note: 'Trong tầm kiểm soát, tạo dư địa duy trì chính sách tiền tệ nới lỏng',
  },
  {
    id: 'pmi',
    name: 'Chỉ số PMI Sản xuất VN',
    region: 'Việt Nam',
    value: '51,4',
    changeLabel: '+0,6 điểm',
    trend: 'positive',
    note: 'Đơn hàng xuất khẩu mới mở rộng tháng thứ 3 liên tiếp',
  },
  {
    id: 'dxy',
    name: 'Chỉ số USD Index (DXY)',
    region: 'Quốc tế',
    value: '104,15',
    changeLabel: '-0,42% tuần',
    trend: 'positive',
    note: 'Suy yếu nhẹ giúp giảm áp lực rút vốn khối ngoại tại thị trường mới nổi',
  },
  {
    id: 'us10y',
    name: 'Lợi suất TPCP Mỹ 10Y',
    region: 'Quốc tế',
    value: '4,18%',
    changeLabel: '-6 bps',
    trend: 'neutral',
    note: 'Dao động ổn định quanh vùng 4,1%–4,3%',
  },
  {
    id: 'fed',
    name: 'Lãi suất Điều hành Fed',
    region: 'Quốc tế',
    value: '4,25% - 4,50%',
    changeLabel: 'Kỳ vọng giữ ổn định',
    trend: 'neutral',
    note: 'Thị trường theo dõi lộ trình cắt giảm thêm trong năm tới',
  },
];

// Định giá VN-Index lịch sử (P/E, P/B, Earnings Yield vs Lãi suất 12T)
export const VALUATION_HISTORY: ValuationHistoryPoint[] = [
  { period: 'Q1/24', pe: 14.2, peAvg5Y: 14.8, pb: 1.72, earningsYieldPct: 7.04, depositRatePct: 4.9 },
  { period: 'Q2/24', pe: 13.8, peAvg5Y: 14.8, pb: 1.68, earningsYieldPct: 7.25, depositRatePct: 4.8 },
  { period: 'Q3/24', pe: 14.1, peAvg5Y: 14.8, pb: 1.71, earningsYieldPct: 7.09, depositRatePct: 4.7 },
  { period: 'Q4/24', pe: 13.4, peAvg5Y: 14.8, pb: 1.65, earningsYieldPct: 7.46, depositRatePct: 4.8 },
  { period: 'Q1/25', pe: 13.1, peAvg5Y: 14.8, pb: 1.62, earningsYieldPct: 7.63, depositRatePct: 4.8 },
  { period: 'Q2/25', pe: 13.6, peAvg5Y: 14.8, pb: 1.67, earningsYieldPct: 7.35, depositRatePct: 4.8 },
  { period: 'Q3/25', pe: 13.3, peAvg5Y: 14.8, pb: 1.66, earningsYieldPct: 7.52, depositRatePct: 4.8 },
  { period: 'Q4/25', pe: 12.9, peAvg5Y: 14.8, pb: 1.61, earningsYieldPct: 7.75, depositRatePct: 4.8 },
  { period: 'Q1/26', pe: 13.2, peAvg5Y: 14.8, pb: 1.64, earningsYieldPct: 7.58, depositRatePct: 4.8 },
  { period: 'Q2/26', pe: 13.5, peAvg5Y: 14.8, pb: 1.68, earningsYieldPct: 7.41, depositRatePct: 4.8 },
  { period: 'Q3/26', pe: 13.1, peAvg5Y: 14.8, pb: 1.65, earningsYieldPct: 7.63, depositRatePct: 4.8 },
  { period: 'Hiện tại', pe: 13.3, peAvg5Y: 14.8, pb: 1.69, earningsYieldPct: 7.52, depositRatePct: 4.8 },
];

export const ENTERPRISE_VALUATION_SECTORS: EnterpriseValuationRow[] = [
  {
    sector: 'Ngân hàng',
    pe: 9.4,
    pb: 1.48,
    roePct: 17.8,
    profitGrowthYoY: 18.4,
    representativeTickers: 'TCB, MBB, CTG, ACB, STB',
    valuationStatus: 'Hấp dẫn',
  },
  {
    sector: 'Chứng khoán',
    pe: 16.8,
    pb: 1.95,
    roePct: 12.6,
    profitGrowthYoY: 26.5,
    representativeTickers: 'SSI, HCM, VCI, FTS',
    valuationStatus: 'Hợp lý',
  },
  {
    sector: 'Công nghệ thông tin',
    pe: 24.6,
    pb: 6.12,
    roePct: 26.4,
    profitGrowthYoY: 22.8,
    representativeTickers: 'FPT, CMG, CTR',
    valuationStatus: 'Cao',
  },
  {
    sector: 'Thép & Kim loại',
    pe: 14.2,
    pb: 1.54,
    roePct: 11.4,
    profitGrowthYoY: 34.2,
    representativeTickers: 'HPG, HSG, NKG',
    valuationStatus: 'Hấp dẫn',
  },
  {
    sector: 'Bán lẻ',
    pe: 21.5,
    pb: 3.40,
    roePct: 16.2,
    profitGrowthYoY: 42.0,
    representativeTickers: 'MWG, FRT, DGW, PNJ',
    valuationStatus: 'Hợp lý',
  },
  {
    sector: 'BĐS Khu công nghiệp',
    pe: 15.6,
    pb: 2.25,
    roePct: 15.1,
    profitGrowthYoY: 19.6,
    representativeTickers: 'SZC, KBC, IDC, GVR',
    valuationStatus: 'Hấp dẫn',
  },
  {
    sector: 'Hóa chất & Phân bón',
    pe: 13.8,
    pb: 2.38,
    roePct: 18.5,
    profitGrowthYoY: 14.2,
    representativeTickers: 'DGC, DCM, DPM',
    valuationStatus: 'Hợp lý',
  },
  {
    sector: 'Cảng biển & Vận tải',
    pe: 14.9,
    pb: 2.04,
    roePct: 14.8,
    profitGrowthYoY: 16.8,
    representativeTickers: 'GMD, HAH, VOS',
    valuationStatus: 'Hợp lý',
  },
  {
    sector: 'Bất động sản dân cư',
    pe: 15.2,
    pb: 1.24,
    roePct: 8.4,
    profitGrowthYoY: -4.2,
    representativeTickers: 'VHM, KDH, NLG, DXG',
    valuationStatus: 'Hấp dẫn',
  },
];

// Hàng hóa thế giới liên kết nhóm ngành TTCK VN
export const COMMODITIES_DATA: CommodityItem[] = [
  {
    id: 'brent',
    name: 'Dầu thô Brent',
    unit: 'USD/thùng',
    price: 74.85,
    decimals: 2,
    change1D: 0.62,
    change1M: 1.85,
    vnSectorLink: 'Dầu khí thượng/trung nguồn',
    tickers: 'PVS, PVD, GAS, PLX',
  },
  {
    id: 'gold',
    name: 'Vàng thế giới (XAU)',
    unit: 'USD/oz',
    price: 2684.5,
    decimals: 1,
    change1D: 0.45,
    change1M: 3.12,
    vnSectorLink: 'Trang sức & Bán lẻ vàng',
    tickers: 'PNJ',
  },
  {
    id: 'hrc',
    name: 'Thép cuộn cán nóng (HRC)',
    unit: 'USD/tấn',
    price: 548.0,
    decimals: 0,
    change1D: 1.15,
    change1M: 4.2,
    vnSectorLink: 'Thép & Tôn mạ',
    tickers: 'HPG, HSG, NKG',
  },
  {
    id: 'urea',
    name: 'Phân Urê (Trung Đông)',
    unit: 'USD/tấn',
    price: 368.0,
    decimals: 0,
    change1D: 0.82,
    change1M: 2.95,
    vnSectorLink: 'Phân bón & Hóa chất',
    tickers: 'DCM, DPM',
  },
  {
    id: 'yellow_p',
    name: 'Phốt pho vàng (Trung Quốc)',
    unit: 'CNY/tấn',
    price: 24450,
    decimals: 0,
    change1D: 0.94,
    change1M: 3.6,
    vnSectorLink: 'Hóa chất cơ bản',
    tickers: 'DGC, CSV',
  },
  {
    id: 'rubber',
    name: 'Cao su tự nhiên (TOCOM)',
    unit: 'JPY/kg',
    price: 364.2,
    decimals: 1,
    change1D: 0.55,
    change1M: 2.4,
    vnSectorLink: 'Cao su & BĐS KCN',
    tickers: 'GVR, PHR, DPR',
  },
  {
    id: 'container',
    name: 'Cước Container (WCI)',
    unit: 'USD/FEU',
    price: 3420,
    decimals: 0,
    change1D: -0.35,
    change1M: -1.8,
    vnSectorLink: 'Cảng biển & Vận tải biển',
    tickers: 'HAH, GMD, VOS',
  },
  {
    id: 'pork',
    name: 'Giá heo hơi nội địa',
    unit: 'VNĐ/kg',
    price: 65500,
    decimals: 0,
    change1D: 0.77,
    change1M: 3.9,
    vnSectorLink: 'Chăn nuôi & Thực phẩm',
    tickers: 'DBC, BAF, HAG',
  },
];

// Danh mục theo dõi mặc định cho Góc Môi giới (Broker Hub)
export const DEFAULT_BROKER_WATCHLIST: BrokerWatchItem[] = [
  {
    id: 'w-tcb',
    symbol: 'TCB',
    sector: 'Ngân hàng',
    buyZone: '23,80 - 24,40',
    targetPrice: 28.0,
    stopLoss: 22.8,
    currentPrice: 24.55,
    status: 'Đang nắm giữ',
    thesis: 'Khối ngoại & Tự doanh đồng thuận mua ròng, CASA dẫn đầu ngành và P/B vẫn dưới 1,3x.',
  },
  {
    id: 'w-fpt',
    symbol: 'FPT',
    sector: 'Công nghệ',
    buyZone: '138,0 - 141,0',
    targetPrice: 158.0,
    stopLoss: 133.0,
    currentPrice: 142.8,
    status: 'Đang nắm giữ',
    thesis: 'Đầu tàu tăng trưởng xuất khẩu phần mềm & AI, RS mạnh nhất rổ VN30.',
  },
  {
    id: 'w-ssi',
    symbol: 'SSI',
    sector: 'Chứng khoán',
    buyZone: '25,80 - 26,50',
    targetPrice: 30.5,
    stopLoss: 24.6,
    currentPrice: 26.85,
    status: 'Đang nắm giữ',
    thesis: 'Hưởng lợi trực tiếp khi thanh khoản HOSE duy trì >19 nghìn tỷ và câu chuyện nâng hạng.',
  },
  {
    id: 'w-hpg',
    symbol: 'HPG',
    sector: 'Thép',
    buyZone: '26,80 - 27,50',
    targetPrice: 31.5,
    stopLoss: 25.5,
    currentPrice: 27.65,
    status: 'Chờ mua',
    thesis: 'Ngành Thép xoay vòng từ Hồi phục lên Dẫn dắt, giá HRC tăng trở lại 4,2% trong tháng.',
  },
  {
    id: 'w-mwg',
    symbol: 'MWG',
    sector: 'Bán lẻ',
    buyZone: '63,50 - 65,00',
    targetPrice: 74.0,
    stopLoss: 61.0,
    currentPrice: 66.4,
    status: 'Chốt lời',
    thesis: 'Biên lợi nhuận cải thiện tốt nhưng nhóm Bán lẻ đang vào pha Suy yếu ngắn hạn, ưu tiên chốt từng phần.',
  },
];

// Tạo chuỗi lịch sử giá + MA20 + khối lượng nhất quán cho từng mã trong bảng giá VN30
export function buildStockHistory(
  symbol: string,
  currentPrice: number,
  perf1M: number,
  avgVolumeK: number
): StockPricePoint[] {
  const dates = [
    '02/12', '03/12', '04/12', '05/12', '06/12',
    '09/12', '10/12', '11/12', '12/12', '13/12',
    '16/12', '17/12', '18/12', '19/12', '22/12', '23/12',
  ];

  // Deterministic seed based on symbol characters
  const seed = symbol.split('').reduce((acc, ch) => acc + ch.charCodeAt(0) * 13, 0);
  const startPrice = currentPrice / (1 + perf1M / 100);
  const points: StockPricePoint[] = [];

  for (let i = 0; i < dates.length; i++) {
    const progress = i / (dates.length - 1);
    const wave =
      Math.sin((i + (seed % 7)) * 0.85) * 0.012 +
      Math.cos((i * 1.3 + (seed % 5))) * 0.007;
    const rawPrice =
      i === dates.length - 1
        ? currentPrice
        : startPrice + (currentPrice - startPrice) * progress + startPrice * wave;
    const price = Number(rawPrice.toFixed(2));
    const ma20 = Number(
      (startPrice + (currentPrice - startPrice) * Math.max(0, progress - 0.12)).toFixed(2)
    );
    const volFactor = 0.72 + ((seed + i * 29) % 55) / 100;
    const volumeK = Math.round(avgVolumeK * (i === dates.length - 1 ? 1 : volFactor));

    points.push({
      date: dates[i],
      price,
      ma20,
      volumeK,
    });
  }

  return points;
}

export interface TodayStockFlowItem {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  valueBn: number;
  volVsAvgPct: number; // % đột biến thanh khoản so với TB 20 phiên
  activeBuyPct: number; // % mua chủ động
  foreignNetBn: number;
  propNetBn: number;
  flowTag: string; // Mô tả ngắn dòng tiền
}

export interface TodaySectorMoneyFlow {
  sectorId: string;
  sectorName: string;
  direction: 'inflow' | 'outflow';
  liquidityBn: number;
  liquiditySharePct: number;
  flowDeltaPct: number; // Dịch chuyển tỷ trọng vs TB 5 phiên
  change1D: number;
  foreignNetBn: number;
  propNetBn: number;
  summary: string;
  topStocks: TodayStockFlowItem[];
}

export const TODAY_SECTOR_MONEY_FLOW: TodaySectorMoneyFlow[] = [
  {
    sectorId: 'bank',
    sectorName: 'Ngân hàng',
    direction: 'inflow',
    liquidityBn: 5220,
    liquiditySharePct: 26.8,
    flowDeltaPct: 3.4,
    change1D: 1.42,
    foreignNetBn: 286.4,
    propNetBn: 164.8,
    summary: 'Hút tiền mạnh nhất toàn sàn, dòng tiền lan tỏa đều từ nhóm TMCP tư nhân sang Big 3.',
    topStocks: [
      { symbol: 'TCB', name: 'Techcombank', price: 24.55, changePercent: 1.87, valueBn: 718.2, volVsAvgPct: 42, activeBuyPct: 68, foreignNetBn: 138.6, propNetBn: 84.5, flowTag: '2 khối đồng thuận gom' },
      { symbol: 'CTG', name: 'VietinBank', price: 37.85, changePercent: 2.16, valueBn: 642.0, volVsAvgPct: 38, activeBuyPct: 71, foreignNetBn: 54.8, propNetBn: 26.4, flowTag: 'Tiền lớn đẩy vượt nền' },
      { symbol: 'STB', name: 'Sacombank', price: 34.9, changePercent: 2.35, valueBn: 615.0, volVsAvgPct: 35, activeBuyPct: 69, foreignNetBn: 42.6, propNetBn: 19.2, flowTag: 'Mua chủ động áp đảo' },
      { symbol: 'MBB', name: 'MBBank', price: 25.4, changePercent: 1.6, valueBn: 584.0, volVsAvgPct: 29, activeBuyPct: 65, foreignNetBn: 64.2, propNetBn: 56.4, flowTag: 'Tự doanh & Ngoại mua' },
      { symbol: 'LPB', name: 'LPBank', price: 33.45, changePercent: 6.87, valueBn: 289.0, volVsAvgPct: 86, activeBuyPct: 84, foreignNetBn: 12.4, propNetBn: 8.5, flowTag: 'Đóng trần, dư mua lớn' },
    ],
  },
  {
    sectorId: 'securities',
    sectorName: 'Chứng khoán',
    direction: 'inflow',
    liquidityBn: 2844,
    liquiditySharePct: 14.6,
    flowDeltaPct: 2.5,
    change1D: 2.15,
    foreignNetBn: 145.0,
    propNetBn: 92.5,
    summary: 'Nhóm hưởng lợi trực tiếp khi thanh khoản HOSE bứt lên trên 19,4 nghìn tỷ; dòng tiền vào quyết liệt ở nhóm đầu ngành.',
    topStocks: [
      { symbol: 'SSI', name: 'Chứng khoán SSI', price: 26.85, changePercent: 2.48, valueBn: 845.0, volVsAvgPct: 54, activeBuyPct: 72, foreignNetBn: 112.5, propNetBn: 48.2, flowTag: 'Dẫn sóng toàn ngành' },
      { symbol: 'HCM', name: 'Chứng khoán TP.HCM', price: 30.4, changePercent: 2.7, valueBn: 468.0, volVsAvgPct: 48, activeBuyPct: 74, foreignNetBn: 42.6, propNetBn: 18.4, flowTag: 'Thanh khoản đột biến' },
      { symbol: 'VCI', name: 'Vietcap', price: 35.8, changePercent: 2.29, valueBn: 412.0, volVsAvgPct: 36, activeBuyPct: 69, foreignNetBn: 38.4, propNetBn: 14.8, flowTag: 'Cầu tổ chức ổn định' },
      { symbol: 'FTS', name: 'Chứng khoán FPT', price: 44.5, changePercent: 3.13, valueBn: 286.0, volVsAvgPct: 44, activeBuyPct: 76, foreignNetBn: 8.2, propNetBn: 6.1, flowTag: 'Độ nhạy beta cao' },
    ],
  },
  {
    sectorId: 'tech',
    sectorName: 'Công nghệ thông tin',
    direction: 'inflow',
    liquidityBn: 1597,
    liquiditySharePct: 8.2,
    flowDeltaPct: 1.4,
    change1D: 2.38,
    foreignNetBn: 262.1,
    propNetBn: 118.2,
    summary: 'Dòng tiền tập trung cao độ vào đầu tàu FPT với lực mua ròng áp đảo của cả Khối ngoại và Tự doanh.',
    topStocks: [
      { symbol: 'FPT', name: 'Tập đoàn FPT', price: 142.8, changePercent: 2.66, valueBn: 1120.4, volVsAvgPct: 58, activeBuyPct: 75, foreignNetBn: 248.4, propNetBn: 72.1, flowTag: 'Đóng góp +3,18đ VN30' },
      { symbol: 'CMG', name: 'CMC Corp', price: 54.6, changePercent: 2.05, valueBn: 186.0, volVsAvgPct: 31, activeBuyPct: 66, foreignNetBn: 9.4, propNetBn: 11.2, flowTag: 'Hút tiền theo sóng AI' },
      { symbol: 'CTR', name: 'Viettel Construction', price: 128.4, changePercent: 1.82, valueBn: 164.0, volVsAvgPct: 24, activeBuyPct: 64, foreignNetBn: 6.2, propNetBn: 8.4, flowTag: 'Tích lũy nâng đáy' },
    ],
  },
  {
    sectorId: 'steel',
    sectorName: 'Thép & Kim loại',
    direction: 'inflow',
    liquidityBn: 1519,
    liquiditySharePct: 7.8,
    flowDeltaPct: 1.3,
    change1D: 1.54,
    foreignNetBn: 104.5,
    propNetBn: 58.4,
    summary: 'Tiền xoay vòng sớm vào nhóm Thép từ vùng Hồi phục nhờ giá HRC bật tăng và kỳ vọng Dung Quất 2.',
    topStocks: [
      { symbol: 'HPG', name: 'Tập đoàn Hòa Phát', price: 27.65, changePercent: 1.47, valueBn: 812.0, volVsAvgPct: 34, activeBuyPct: 66, foreignNetBn: 96.8, propNetBn: 39.6, flowTag: 'Tổ chức quay lại gom' },
      { symbol: 'HSG', name: 'Tập đoàn Hoa Sen', price: 21.15, changePercent: 1.93, valueBn: 318.0, volVsAvgPct: 28, activeBuyPct: 64, foreignNetBn: 19.2, propNetBn: 12.4, flowTag: 'Cầu nội đẩy cuối phiên' },
      { symbol: 'NKG', name: 'Thép Nam Kim', price: 22.4, changePercent: 1.82, valueBn: 264.0, volVsAvgPct: 25, activeBuyPct: 62, foreignNetBn: 6.5, propNetBn: 6.4, flowTag: 'Bám sát sóng tôn mạ' },
    ],
  },
  {
    sectorId: 'industrial_re',
    sectorName: 'BĐS Khu công nghiệp',
    direction: 'inflow',
    liquidityBn: 935,
    liquiditySharePct: 4.8,
    flowDeltaPct: 0.8,
    change1D: 1.28,
    foreignNetBn: 64.2,
    propNetBn: 28.6,
    summary: 'Dòng tiền chọn lọc vào các doanh nghiệp có quỹ đất sẵn sàng cho thuê và dòng vốn FDI mới.',
    topStocks: [
      { symbol: 'KBC', name: 'Đô thị Kinh Bắc', price: 29.85, changePercent: 1.53, valueBn: 342.0, volVsAvgPct: 26, activeBuyPct: 63, foreignNetBn: 24.5, propNetBn: 11.2, flowTag: 'Thanh khoản cải thiện' },
      { symbol: 'SZC', name: 'Sonadezi Châu Đức', price: 42.6, changePercent: 1.91, valueBn: 218.0, volVsAvgPct: 32, activeBuyPct: 67, foreignNetBn: 14.8, propNetBn: 8.6, flowTag: 'Dẫn dắt nhóm KCN' },
      { symbol: 'GVR', name: 'Tập đoàn Cao su VN', price: 33.4, changePercent: 1.21, valueBn: 179.0, volVsAvgPct: 19, activeBuyPct: 61, foreignNetBn: 18.4, propNetBn: 6.2, flowTag: 'Giữ nhịp trong VN30' },
    ],
  },
  {
    sectorId: 'realestate',
    sectorName: 'Bất động sản dân cư',
    direction: 'outflow',
    liquidityBn: 2220,
    liquiditySharePct: 11.4,
    flowDeltaPct: -3.2,
    change1D: -0.28,
    foreignNetBn: -214.5,
    propNetBn: -88.2,
    summary: 'Dòng tiền rút khỏi nhóm BĐS vốn hóa lớn do áp lực bán ròng từ cả Khối ngoại & Tự doanh, chỉ phân hóa nhẹ ở KDH/NLG.',
    topStocks: [
      { symbol: 'VHM', name: 'Vinhomes', price: 41.2, changePercent: -0.72, valueBn: 642.0, volVsAvgPct: 18, activeBuyPct: 38, foreignNetBn: -142.3, propNetBn: -54.8, flowTag: 'Áp lực bán ròng 2 khối' },
      { symbol: 'VIC', name: 'Vingroup', price: 40.8, changePercent: -0.24, valueBn: 248.0, volVsAvgPct: -8, activeBuyPct: 42, foreignNetBn: -64.2, propNetBn: -18.4, flowTag: 'Khối ngoại bán ròng' },
      { symbol: 'VRE', name: 'Vincom Retail', price: 18.45, changePercent: -0.54, valueBn: 196.0, volVsAvgPct: -12, activeBuyPct: 41, foreignNetBn: -28.4, propNetBn: -11.0, flowTag: 'Thiếu lực cầu đẩy' },
      { symbol: 'KDH', name: 'Nhà Khang Điền', price: 36.2, changePercent: 0.84, valueBn: 185.0, volVsAvgPct: 14, activeBuyPct: 59, foreignNetBn: 14.2, propNetBn: 5.4, flowTag: 'Điểm sáng phân hóa' },
    ],
  },
  {
    sectorId: 'food',
    sectorName: 'Thực phẩm & Đồ uống',
    direction: 'outflow',
    liquidityBn: 818,
    liquiditySharePct: 4.2,
    flowDeltaPct: -1.2,
    change1D: -0.15,
    foreignNetBn: -102.4,
    propNetBn: -36.8,
    summary: 'Nhóm phòng thủ bị rút bớt tỷ trọng để luân chuyển sang nhóm tài chính – công nghệ có độ nhạy cao hơn.',
    topStocks: [
      { symbol: 'VNM', name: 'Vinamilk', price: 64.5, changePercent: -0.46, valueBn: 264.0, volVsAvgPct: -6, activeBuyPct: 39, foreignNetBn: -88.5, propNetBn: -31.2, flowTag: 'Bị cơ cấu bán ròng' },
      { symbol: 'SAB', name: 'Sabeco', price: 56.8, changePercent: 0.0, valueBn: 88.0, volVsAvgPct: -18, activeBuyPct: 48, foreignNetBn: -11.4, propNetBn: -16.4, flowTag: 'Thanh khoản thấp' },
      { symbol: 'MSN', name: 'Tập đoàn Masan', price: 74.2, changePercent: 0.41, valueBn: 318.0, volVsAvgPct: 6, activeBuyPct: 54, foreignNetBn: -22.5, propNetBn: 8.2, flowTag: 'Cầu nội cân cung ngoại' },
    ],
  },
];

// Đánh giá tác động của Khối ngoại & Tự doanh đến thị trường phiên nay
export const INSTITUTIONAL_MARKET_IMPACT = {
  combinedNetBn: 697.2, // 412.6 + 284.6
  foreignShareOfHosePct: 14.2,
  propShareOfHosePct: 6.9,
  estimatedVniPointImpact: 5.85,
  estimatedVn30PointImpact: 8.4,
  consensusVerdict: 'Đồng thuận Mua ròng mạnh — Nâng đỡ trực tiếp chỉ số',
  marketEffectSummary:
    'Cả Khối ngoại (+412,6 tỷ) và Tự doanh CTCK (+284,6 tỷ) cùng mua ròng, tạo lực cầu tổ chức +697,2 tỷ đồng tập trung vào rổ VN30 (FPT, TCB, MBB, SSI, HPG). Lực cầu này đóng góp khoảng +5,85 điểm (hơn 51% mức tăng phiên) cho VN-Index và giúp hấp thụ hoàn toàn áp lực bán ròng tại nhóm BĐS lớn (VHM, VIC) và VNM.',
  topPositiveImpact: [
    { symbol: 'FPT', combinedNetBn: 320.5, indexImpactPts: 3.18 },
    { symbol: 'TCB', combinedNetBn: 223.1, indexImpactPts: 1.96 },
    { symbol: 'MWG', combinedNetBn: 182.4, indexImpactPts: 1.54 },
    { symbol: 'SSI', combinedNetBn: 160.7, indexImpactPts: 0.94 },
    { symbol: 'HPG', combinedNetBn: 136.4, indexImpactPts: 1.42 },
  ],
  topNegativeImpact: [
    { symbol: 'VHM', combinedNetBn: -197.1, indexImpactPts: -0.42 },
    { symbol: 'VNM', combinedNetBn: -119.7, indexImpactPts: -0.26 },
    { symbol: 'VIC', combinedNetBn: -82.6, indexImpactPts: -0.14 },
    { symbol: 'VJC', combinedNetBn: -58.4, indexImpactPts: -0.24 },
  ],
};

