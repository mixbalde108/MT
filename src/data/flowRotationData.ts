export type DeskHorizon = '1P' | '5P' | '15P';

export interface StockFlowRankItem {
  symbol: string;
  name: string;
  sector: string;
  price: number;
  changePercent: number;
  valueBn: number;
  netFlowBn: number; // Dòng tiền chủ động ròng (+ vào, - ra) (tỷ VNĐ)
  volVsAvgPct: number; // % so với TB 20 phiên
  activeBuyPct: number;
  foreignNetBn: number;
  propNetBn: number;
  note: string;
}

export interface DeskStockItem {
  symbol: string;
  sector: string;
  netValueBn: number;
  price: number;
  changePercent: number;
}

export interface DeskHorizonData {
  label: string;
  foreignTotalNetBn: number;
  foreignBuyBn: number;
  foreignSellBn: number;
  propTotalNetBn: number;
  propBuyBn: number;
  propSellBn: number;
  estimatedVniImpactPts: number;
  estimatedVn30ImpactPts: number;
  verdict: string;
  summary: string;
  foreignTopBuys: DeskStockItem[];
  foreignTopSells: DeskStockItem[];
  propTopBuys: DeskStockItem[];
  propTopSells: DeskStockItem[];
  bySector: {
    sector: string;
    foreignNetBn: number;
    propNetBn: number;
  }[];
}

export interface QuadrantStockMetric {
  symbol: string;
  name: string;
  sector: string;
  color: string;
  price: number;
  changePercent: number;
  pb: number; // Trục X chế độ 1 (trung vị ~ 1.8)
  roe: number; // Trục Y chế độ 1 (trung vị ~ 15%)
  pe: number; // Trục X chế độ 2 (trung vị ~ 14.5)
  profitGrowthYoY: number; // Trục Y chế độ 2 (trung vị ~ 15%)
  eps: number;
  marketCapTrillion: number;
}

// Top cổ phiếu DÒNG TIỀN VÀO mạnh nhất hôm nay
export const TOP_MONEY_INFLOW_STOCKS: StockFlowRankItem[] = [
  {
    symbol: 'FPT',
    name: 'Tập đoàn FPT',
    sector: 'Công nghệ',
    price: 142.8,
    changePercent: 2.66,
    valueBn: 1120.4,
    netFlowBn: 418.5,
    volVsAvgPct: 58,
    activeBuyPct: 75,
    foreignNetBn: 248.4,
    propNetBn: 72.1,
    note: 'Cầu ngoại & tự doanh cùng đẩy vượt đỉnh ngắn hạn',
  },
  {
    symbol: 'SSI',
    name: 'Chứng khoán SSI',
    sector: 'Chứng khoán',
    price: 26.85,
    changePercent: 2.48,
    valueBn: 845.0,
    netFlowBn: 312.0,
    volVsAvgPct: 54,
    activeBuyPct: 72,
    foreignNetBn: 112.5,
    propNetBn: 48.2,
    note: 'Dẫn sóng thanh khoản toàn nhóm chứng khoán',
  },
  {
    symbol: 'TCB',
    name: 'Techcombank',
    sector: 'Ngân hàng',
    price: 24.55,
    changePercent: 1.87,
    valueBn: 718.2,
    netFlowBn: 264.8,
    volVsAvgPct: 42,
    activeBuyPct: 68,
    foreignNetBn: 138.6,
    propNetBn: 84.5,
    note: 'Khối ngoại & Tự doanh đồng thuận gom mạnh nhất Bank',
  },
  {
    symbol: 'HPG',
    name: 'Tập đoàn Hòa Phát',
    sector: 'Thép',
    price: 27.65,
    changePercent: 1.47,
    valueBn: 812.0,
    netFlowBn: 238.4,
    volVsAvgPct: 34,
    activeBuyPct: 66,
    foreignNetBn: 96.8,
    propNetBn: 39.6,
    note: 'Tiền lớn xoay vòng sớm vào đầu ngành Thép',
  },
  {
    symbol: 'CTG',
    name: 'VietinBank',
    sector: 'Ngân hàng',
    price: 37.85,
    changePercent: 2.16,
    valueBn: 642.0,
    netFlowBn: 215.6,
    volVsAvgPct: 38,
    activeBuyPct: 71,
    foreignNetBn: 54.8,
    propNetBn: 26.4,
    note: 'Lực mua chủ động áp đảo trong phiên chiều',
  },
  {
    symbol: 'STB',
    name: 'Sacombank',
    sector: 'Ngân hàng',
    price: 34.9,
    changePercent: 2.35,
    valueBn: 615.0,
    netFlowBn: 198.2,
    volVsAvgPct: 35,
    activeBuyPct: 69,
    foreignNetBn: 42.6,
    propNetBn: 19.2,
    note: 'Bứt phá khỏi vùng tích lũy với KL tăng mạnh',
  },
  {
    symbol: 'MWG',
    name: 'Thế Giới Di Động',
    sector: 'Bán lẻ',
    price: 66.4,
    changePercent: 2.15,
    valueBn: 540.2,
    netFlowBn: 186.4,
    volVsAvgPct: 32,
    activeBuyPct: 68,
    foreignNetBn: 164.2,
    propNetBn: 18.2,
    note: 'Khối ngoại mua ròng áp đảo cuối phiên',
  },
  {
    symbol: 'MBB',
    name: 'MBBank',
    sector: 'Ngân hàng',
    price: 25.4,
    changePercent: 1.6,
    valueBn: 584.0,
    netFlowBn: 174.5,
    volVsAvgPct: 29,
    activeBuyPct: 65,
    foreignNetBn: 64.2,
    propNetBn: 56.4,
    note: 'Cầu tổ chức giữ nhịp ổn định cả phiên',
  },
  {
    symbol: 'HCM',
    name: 'Chứng khoán TP.HCM',
    sector: 'Chứng khoán',
    price: 30.4,
    changePercent: 2.7,
    valueBn: 468.0,
    netFlowBn: 162.8,
    volVsAvgPct: 48,
    activeBuyPct: 74,
    foreignNetBn: 42.6,
    propNetBn: 18.4,
    note: 'Thanh khoản đột biến cao hơn 48% TB20',
  },
  {
    symbol: 'LPB',
    name: 'LPBank',
    sector: 'Ngân hàng',
    price: 33.45,
    changePercent: 6.87,
    valueBn: 289.0,
    netFlowBn: 158.0,
    volVsAvgPct: 86,
    activeBuyPct: 84,
    foreignNetBn: 12.4,
    propNetBn: 8.5,
    note: 'Tăng trần trắng bên bán, tiền vào quyết liệt',
  },
];

// Top cổ phiếu DÒNG TIỀN RÚT RA mạnh nhất hôm nay
export const TOP_MONEY_OUTFLOW_STOCKS: StockFlowRankItem[] = [
  {
    symbol: 'VHM',
    name: 'Vinhomes',
    sector: 'Bất động sản',
    price: 41.2,
    changePercent: -0.72,
    valueBn: 642.0,
    netFlowBn: -224.6,
    volVsAvgPct: 18,
    activeBuyPct: 38,
    foreignNetBn: -142.3,
    propNetBn: -54.8,
    note: 'Áp lực bán ròng đồng thời từ Khối ngoại & Tự doanh',
  },
  {
    symbol: 'VNM',
    name: 'Vinamilk',
    sector: 'Thực phẩm',
    price: 64.5,
    changePercent: -0.46,
    valueBn: 264.0,
    netFlowBn: -118.4,
    volVsAvgPct: -6,
    activeBuyPct: 39,
    foreignNetBn: -88.5,
    propNetBn: -31.2,
    note: 'Bị rút tiền cơ cấu danh mục sang nhóm tăng trưởng',
  },
  {
    symbol: 'VIC',
    name: 'Vingroup',
    sector: 'Bất động sản',
    price: 40.8,
    changePercent: -0.24,
    valueBn: 248.0,
    netFlowBn: -92.5,
    volVsAvgPct: -8,
    activeBuyPct: 42,
    foreignNetBn: -64.2,
    propNetBn: -18.4,
    note: 'Bán chủ động duy trì ở vùng giá thấp',
  },
  {
    symbol: 'DXG',
    name: 'Đất Xanh',
    sector: 'Bất động sản',
    price: 16.9,
    changePercent: -0.59,
    valueBn: 298.0,
    netFlowBn: -84.2,
    volVsAvgPct: -4,
    activeBuyPct: 40,
    foreignNetBn: -24.5,
    propNetBn: -12.0,
    note: 'Lực cung ngắn hạn áp đảo khi hồi phục',
  },
  {
    symbol: 'VRE',
    name: 'Vincom Retail',
    sector: 'Bất động sản',
    price: 18.45,
    changePercent: -0.54,
    valueBn: 196.0,
    netFlowBn: -71.8,
    volVsAvgPct: -12,
    activeBuyPct: 41,
    foreignNetBn: -28.4,
    propNetBn: -11.0,
    note: 'Thiếu lực cầu nâng đỡ, khối ngoại bán ròng',
  },
  {
    symbol: 'VJC',
    name: 'Vietjet Air',
    sector: 'Vận tải',
    price: 101.5,
    changePercent: -0.68,
    valueBn: 119.8,
    netFlowBn: -62.4,
    volVsAvgPct: -14,
    activeBuyPct: 37,
    foreignNetBn: -52.9,
    propNetBn: -5.5,
    note: 'Khối ngoại bán ròng kéo giảm điểm VN30',
  },
  {
    symbol: 'BSR',
    name: 'Lọc hóa dầu Bình Sơn',
    sector: 'Dầu khí',
    price: 22.8,
    changePercent: -0.44,
    valueBn: 201.0,
    netFlowBn: -54.0,
    volVsAvgPct: -9,
    activeBuyPct: 43,
    foreignNetBn: -16.8,
    propNetBn: -9.4,
    note: 'Dòng tiền rút nhẹ do giá dầu đi ngang',
  },
  {
    symbol: 'SAB',
    name: 'Sabeco',
    sector: 'Thực phẩm',
    price: 56.8,
    changePercent: 0.0,
    valueBn: 88.0,
    netFlowBn: -36.5,
    volVsAvgPct: -18,
    activeBuyPct: 45,
    foreignNetBn: -11.4,
    propNetBn: -16.4,
    note: 'Thanh khoản co hẹp, tự doanh hạ tỷ trọng',
  },
];

// Dữ liệu Khối ngoại & Tự doanh theo 3 khung thời gian: Hôm nay (1P) | 5 phiên | 15 phiên
export const DESK_FLOW_BY_HORIZON: Record<DeskHorizon, DeskHorizonData> = {
  '1P': {
    label: 'Hôm nay (1 phiên)',
    foreignTotalNetBn: 412.6,
    foreignBuyBn: 1984.2,
    foreignSellBn: 1571.6,
    propTotalNetBn: 284.6,
    propBuyBn: 812.4,
    propSellBn: 527.8,
    estimatedVniImpactPts: 5.85,
    estimatedVn30ImpactPts: 8.4,
    verdict: 'Đồng thuận Mua ròng mạnh — Nâng đỡ trực tiếp chỉ số',
    summary:
      'Phiên hôm nay cả Khối ngoại (+412,6 tỷ) và Tự doanh (+284,6 tỷ) cùng mua ròng, tập trung vào FPT, TCB, MWG, SSI, HPG và đóng góp khoảng +5,85 điểm cho VN-Index.',
    foreignTopBuys: [
      { symbol: 'FPT', sector: 'Công nghệ', netValueBn: 248.4, price: 142.8, changePercent: 2.66 },
      { symbol: 'MWG', sector: 'Bán lẻ', netValueBn: 164.2, price: 66.4, changePercent: 2.15 },
      { symbol: 'TCB', sector: 'Ngân hàng', netValueBn: 138.6, price: 24.55, changePercent: 1.87 },
      { symbol: 'SSI', sector: 'Chứng khoán', netValueBn: 112.5, price: 26.85, changePercent: 2.48 },
      { symbol: 'HPG', sector: 'Thép', netValueBn: 96.8, price: 27.65, changePercent: 1.47 },
      { symbol: 'MBB', sector: 'Ngân hàng', netValueBn: 64.2, price: 25.4, changePercent: 1.6 },
    ],
    foreignTopSells: [
      { symbol: 'VHM', sector: 'Bất động sản', netValueBn: -142.3, price: 41.2, changePercent: -0.72 },
      { symbol: 'VNM', sector: 'Thực phẩm', netValueBn: -88.5, price: 64.5, changePercent: -0.46 },
      { symbol: 'VIC', sector: 'Bất động sản', netValueBn: -64.2, price: 40.8, changePercent: -0.24 },
      { symbol: 'VJC', sector: 'Vận tải', netValueBn: -52.9, price: 101.5, changePercent: -0.68 },
      { symbol: 'VRE', sector: 'Bất động sản', netValueBn: -28.4, price: 18.45, changePercent: -0.54 },
      { symbol: 'MSN', sector: 'Thực phẩm', netValueBn: -22.5, price: 74.2, changePercent: 0.41 },
    ],
    propTopBuys: [
      { symbol: 'TCB', sector: 'Ngân hàng', netValueBn: 84.5, price: 24.55, changePercent: 1.87 },
      { symbol: 'FPT', sector: 'Công nghệ', netValueBn: 72.1, price: 142.8, changePercent: 2.66 },
      { symbol: 'MBB', sector: 'Ngân hàng', netValueBn: 56.4, price: 25.4, changePercent: 1.6 },
      { symbol: 'SSI', sector: 'Chứng khoán', netValueBn: 48.2, price: 26.85, changePercent: 2.48 },
      { symbol: 'HPG', sector: 'Thép', netValueBn: 39.6, price: 27.65, changePercent: 1.47 },
      { symbol: 'CTG', sector: 'Ngân hàng', netValueBn: 26.4, price: 37.85, changePercent: 2.16 },
    ],
    propTopSells: [
      { symbol: 'VHM', sector: 'Bất động sản', netValueBn: -54.8, price: 41.2, changePercent: -0.72 },
      { symbol: 'VNM', sector: 'Thực phẩm', netValueBn: -31.2, price: 64.5, changePercent: -0.46 },
      { symbol: 'GAS', sector: 'Dầu khí', netValueBn: -22.6, price: 71.8, changePercent: 0.28 },
      { symbol: 'VIC', sector: 'Bất động sản', netValueBn: -18.4, price: 40.8, changePercent: -0.24 },
      { symbol: 'SAB', sector: 'Thực phẩm', netValueBn: -16.4, price: 56.8, changePercent: 0.0 },
      { symbol: 'VRE', sector: 'Bất động sản', netValueBn: -11.0, price: 18.45, changePercent: -0.54 },
    ],
    bySector: [
      { sector: 'Ngân hàng', foreignNetBn: 286.4, propNetBn: 164.8 },
      { sector: 'Công nghệ', foreignNetBn: 262.1, propNetBn: 118.2 },
      { sector: 'Chứng khoán', foreignNetBn: 145.0, propNetBn: 92.5 },
      { sector: 'Bán lẻ', foreignNetBn: 178.4, propNetBn: 41.0 },
      { sector: 'Thép & Kim loại', foreignNetBn: 104.5, propNetBn: 58.4 },
      { sector: 'BĐS KCN', foreignNetBn: 64.2, propNetBn: 28.6 },
      { sector: 'Dầu khí', foreignNetBn: -18.4, propNetBn: -24.5 },
      { sector: 'Thực phẩm', foreignNetBn: -102.4, propNetBn: -36.8 },
      { sector: 'BĐS dân cư', foreignNetBn: -214.5, propNetBn: -88.2 },
    ],
  },
  '5P': {
    label: '5 phiên gần nhất',
    foreignTotalNetBn: 1485.4,
    foreignBuyBn: 9240.0,
    foreignSellBn: 7754.6,
    propTotalNetBn: 892.0,
    propBuyBn: 3860.5,
    propSellBn: 2968.5,
    estimatedVniImpactPts: 14.2,
    estimatedVn30ImpactPts: 19.6,
    verdict: 'Xu hướng gom ròng 5 phiên liên tiếp tại nhóm Bluechip',
    summary:
      'Trong 5 phiên gần nhất, dòng tiền tổ chức bơm ròng tổng cộng +2.377 tỷ đồng, đảo chiều hẳn so với giai đoạn bán ròng đầu tháng và là động lực chính kéo VN-Index vượt 1.290.',
    foreignTopBuys: [
      { symbol: 'FPT', sector: 'Công nghệ', netValueBn: 842.0, price: 142.8, changePercent: 4.85 },
      { symbol: 'TCB', sector: 'Ngân hàng', netValueBn: 524.5, price: 24.55, changePercent: 3.9 },
      { symbol: 'MWG', sector: 'Bán lẻ', netValueBn: 468.2, price: 66.4, changePercent: 3.25 },
      { symbol: 'SSI', sector: 'Chứng khoán', netValueBn: 394.0, price: 26.85, changePercent: 4.55 },
      { symbol: 'HPG', sector: 'Thép', netValueBn: 318.6, price: 27.65, changePercent: 2.95 },
      { symbol: 'CTG', sector: 'Ngân hàng', netValueBn: 246.0, price: 37.85, changePercent: 4.4 },
    ],
    foreignTopSells: [
      { symbol: 'VHM', sector: 'Bất động sản', netValueBn: -568.4, price: 41.2, changePercent: -1.2 },
      { symbol: 'VNM', sector: 'Thực phẩm', netValueBn: -342.0, price: 64.5, changePercent: -0.77 },
      { symbol: 'VIC', sector: 'Bất động sản', netValueBn: -215.8, price: 40.8, changePercent: -0.49 },
      { symbol: 'VJC', sector: 'Vận tải', netValueBn: -164.5, price: 101.5, changePercent: -1.16 },
      { symbol: 'MSN', sector: 'Thực phẩm', netValueBn: -112.0, price: 74.2, changePercent: 1.1 },
      { symbol: 'VRE', sector: 'Bất động sản', netValueBn: -94.2, price: 18.45, changePercent: -0.81 },
    ],
    propTopBuys: [
      { symbol: 'TCB', sector: 'Ngân hàng', netValueBn: 294.0, price: 24.55, changePercent: 3.9 },
      { symbol: 'FPT', sector: 'Công nghệ', netValueBn: 262.4, price: 142.8, changePercent: 4.85 },
      { symbol: 'MBB', sector: 'Ngân hàng', netValueBn: 218.5, price: 25.4, changePercent: 3.65 },
      { symbol: 'SSI', sector: 'Chứng khoán', netValueBn: 186.2, price: 26.85, changePercent: 4.55 },
      { symbol: 'HPG', sector: 'Thép', netValueBn: 148.0, price: 27.65, changePercent: 2.95 },
      { symbol: 'STB', sector: 'Ngân hàng', netValueBn: 124.5, price: 34.9, changePercent: 4.18 },
    ],
    propTopSells: [
      { symbol: 'VHM', sector: 'Bất động sản', netValueBn: -182.0, price: 41.2, changePercent: -1.2 },
      { symbol: 'VNM', sector: 'Thực phẩm', netValueBn: -118.4, price: 64.5, changePercent: -0.77 },
      { symbol: 'GAS', sector: 'Dầu khí', netValueBn: -84.6, price: 71.8, changePercent: 0.56 },
      { symbol: 'SAB', sector: 'Thực phẩm', netValueBn: -64.0, price: 56.8, changePercent: -0.35 },
      { symbol: 'VIC', sector: 'Bất động sản', netValueBn: -58.2, price: 40.8, changePercent: -0.49 },
      { symbol: 'VJC', sector: 'Vận tải', netValueBn: -42.5, price: 101.5, changePercent: -1.16 },
    ],
    bySector: [
      { sector: 'Ngân hàng', foreignNetBn: 1042.0, propNetBn: 584.5 },
      { sector: 'Công nghệ', foreignNetBn: 885.4, propNetBn: 298.0 },
      { sector: 'Chứng khoán', foreignNetBn: 512.0, propNetBn: 264.2 },
      { sector: 'Bán lẻ', foreignNetBn: 492.5, propNetBn: 112.4 },
      { sector: 'Thép & Kim loại', foreignNetBn: 348.2, propNetBn: 174.0 },
      { sector: 'BĐS KCN', foreignNetBn: 214.0, propNetBn: 88.5 },
      { sector: 'Dầu khí', foreignNetBn: -68.4, propNetBn: -96.2 },
      { sector: 'Thực phẩm', foreignNetBn: -418.0, propNetBn: -168.4 },
      { sector: 'BĐS dân cư', foreignNetBn: -842.5, propNetBn: -286.0 },
    ],
  },
  '15P': {
    label: '15 phiên gần nhất',
    foreignTotalNetBn: 2840.8,
    foreignBuyBn: 26420.0,
    foreignSellBn: 23579.2,
    propTotalNetBn: 1645.2,
    propBuyBn: 11280.0,
    propSellBn: 9634.8,
    estimatedVniImpactPts: 26.8,
    estimatedVn30ImpactPts: 34.5,
    verdict: 'Tích lũy trung hạn rõ nét — Tự doanh & Ngoại xoay trục vào Tài chính/CNTT',
    summary:
      'Xét chuỗi 15 phiên (3 tuần giao dịch), cả hai khối tích lũy ròng gần +4.486 tỷ đồng, tập trung mạnh vào FPT, nhóm Ngân hàng tư nhân (TCB, MBB, STB, CTG) và SSI, đồng thời giảm mạnh tỷ trọng BĐS lớn.',
    foreignTopBuys: [
      { symbol: 'FPT', sector: 'Công nghệ', netValueBn: 1945.0, price: 142.8, changePercent: 8.9 },
      { symbol: 'TCB', sector: 'Ngân hàng', netValueBn: 1280.4, price: 24.55, changePercent: 7.4 },
      { symbol: 'MWG', sector: 'Bán lẻ', netValueBn: 986.0, price: 66.4, changePercent: 6.1 },
      { symbol: 'SSI', sector: 'Chứng khoán', netValueBn: 842.5, price: 26.85, changePercent: 7.45 },
      { symbol: 'MBB', sector: 'Ngân hàng', netValueBn: 718.0, price: 25.4, changePercent: 7.1 },
      { symbol: 'HPG', sector: 'Thép', netValueBn: 645.2, price: 27.65, changePercent: 4.15 },
    ],
    foreignTopSells: [
      { symbol: 'VHM', sector: 'Bất động sản', netValueBn: -1480.0, price: 41.2, changePercent: -2.37 },
      { symbol: 'VNM', sector: 'Thực phẩm', netValueBn: -892.5, price: 64.5, changePercent: -1.52 },
      { symbol: 'VIC', sector: 'Bất động sản', netValueBn: -612.0, price: 40.8, changePercent: -0.97 },
      { symbol: 'VJC', sector: 'Vận tải', netValueBn: -428.4, price: 101.5, changePercent: -2.1 },
      { symbol: 'VRE', sector: 'Bất động sản', netValueBn: -314.0, price: 18.45, changePercent: -1.34 },
      { symbol: 'SAB', sector: 'Thực phẩm', netValueBn: -196.2, price: 56.8, changePercent: 0.71 },
    ],
    propTopBuys: [
      { symbol: 'TCB', sector: 'Ngân hàng', netValueBn: 642.0, price: 24.55, changePercent: 7.4 },
      { symbol: 'FPT', sector: 'Công nghệ', netValueBn: 584.6, price: 142.8, changePercent: 8.9 },
      { symbol: 'MBB', sector: 'Ngân hàng', netValueBn: 468.2, price: 25.4, changePercent: 7.1 },
      { symbol: 'CTG', sector: 'Ngân hàng', netValueBn: 392.4, price: 37.85, changePercent: 8.6 },
      { symbol: 'SSI', sector: 'Chứng khoán', netValueBn: 356.0, price: 26.85, changePercent: 7.45 },
      { symbol: 'HPG', sector: 'Thép', netValueBn: 284.5, price: 27.65, changePercent: 4.15 },
    ],
    propTopSells: [
      { symbol: 'VHM', sector: 'Bất động sản', netValueBn: -468.5, price: 41.2, changePercent: -2.37 },
      { symbol: 'VNM', sector: 'Thực phẩm', netValueBn: -312.0, price: 64.5, changePercent: -1.52 },
      { symbol: 'GAS', sector: 'Dầu khí', netValueBn: -224.8, price: 71.8, changePercent: 1.12 },
      { symbol: 'VIC', sector: 'Bất động sản', netValueBn: -178.4, price: 40.8, changePercent: -0.97 },
      { symbol: 'SAB', sector: 'Thực phẩm', netValueBn: -146.0, price: 56.8, changePercent: 0.71 },
      { symbol: 'PLX', sector: 'Dầu khí', netValueBn: -102.5, price: 42.1, changePercent: 1.95 },
    ],
    bySector: [
      { sector: 'Ngân hàng', foreignNetBn: 2480.0, propNetBn: 1320.4 },
      { sector: 'Công nghệ', foreignNetBn: 2065.0, propNetBn: 642.8 },
      { sector: 'Chứng khoán', foreignNetBn: 1184.5, propNetBn: 512.0 },
      { sector: 'Bán lẻ', foreignNetBn: 1092.0, propNetBn: 264.5 },
      { sector: 'Thép & Kim loại', foreignNetBn: 742.6, propNetBn: 368.0 },
      { sector: 'BĐS KCN', foreignNetBn: 486.0, propNetBn: 194.2 },
      { sector: 'Dầu khí', foreignNetBn: -194.2, propNetBn: -286.4 },
      { sector: 'Thực phẩm', foreignNetBn: -1124.0, propNetBn: -442.0 },
      { sector: 'BĐS dân cư', foreignNetBn: -2285.0, propNetBn: -698.5 },
    ],
  },
};

// Dữ liệu Bản đồ 4 góc Cổ phiếu: P/B vs ROE và P/E vs Tăng trưởng LNST YoY
export const QUADRANT_STOCK_METRICS: QuadrantStockMetric[] = [
  // Góc trên trái (P/B thấp, ROE cao — Định giá hấp dẫn & Chất lượng)
  { symbol: 'TCB', name: 'Techcombank', sector: 'Ngân hàng', color: '#0F4C81', price: 24.55, changePercent: 1.87, pb: 1.24, roe: 17.8, pe: 8.1, profitGrowthYoY: 22.4, eps: 3030, marketCapTrillion: 173.4 },
  { symbol: 'MBB', name: 'MBBank', sector: 'Ngân hàng', color: '#0F4C81', price: 25.4, changePercent: 1.6, pb: 1.32, roe: 21.6, pe: 6.8, profitGrowthYoY: 16.5, eps: 3735, marketCapTrillion: 134.8 },
  { symbol: 'ACB', name: 'Ngân hàng Á Châu', sector: 'Ngân hàng', color: '#0F4C81', price: 25.9, changePercent: 1.17, pb: 1.48, roe: 22.4, pe: 7.2, profitGrowthYoY: 14.8, eps: 3595, marketCapTrillion: 115.6 },
  { symbol: 'HDB', name: 'HDBank', sector: 'Ngân hàng', color: '#0F4C81', price: 26.8, changePercent: 1.52, pb: 1.52, roe: 24.8, pe: 6.9, profitGrowthYoY: 26.2, eps: 3880, marketCapTrillion: 78.2 },
  { symbol: 'CTG', name: 'VietinBank', sector: 'Ngân hàng', color: '#0F4C81', price: 37.85, changePercent: 2.16, pb: 1.45, roe: 17.2, pe: 9.1, profitGrowthYoY: 19.4, eps: 4160, marketCapTrillion: 203.2 },
  { symbol: 'STB', name: 'Sacombank', sector: 'Ngân hàng', color: '#0F4C81', price: 34.9, changePercent: 2.35, pb: 1.28, roe: 18.6, pe: 7.6, profitGrowthYoY: 24.5, eps: 4590, marketCapTrillion: 65.8 },
  { symbol: 'LPB', name: 'LPBank', sector: 'Ngân hàng', color: '#0F4C81', price: 33.45, changePercent: 6.87, pb: 1.65, roe: 23.2, pe: 8.8, profitGrowthYoY: 31.0, eps: 3800, marketCapTrillion: 85.4 },
  { symbol: 'VIB', name: 'Ngân hàng Quốc tế', sector: 'Ngân hàng', color: '#0F4C81', price: 19.25, changePercent: 1.05, pb: 1.42, roe: 19.5, pe: 7.9, profitGrowthYoY: 11.2, eps: 2435, marketCapTrillion: 57.4 },

  // Góc trên phải (P/B cao, ROE cao — Tăng trưởng & Chất lượng đầu ngành)
  { symbol: 'FPT', name: 'Tập đoàn FPT', sector: 'Công nghệ', color: '#0284C7', price: 142.8, changePercent: 2.66, pb: 3.45, roe: 27.4, pe: 24.6, profitGrowthYoY: 23.8, eps: 5805, marketCapTrillion: 210.2 },
  { symbol: 'DGC', name: 'Hóa chất Đức Giang', sector: 'Hóa chất', color: '#16A34A', price: 116.5, changePercent: 1.75, pb: 2.85, roe: 23.5, pe: 13.8, profitGrowthYoY: 16.4, eps: 8440, marketCapTrillion: 44.2 },
  { symbol: 'VCB', name: 'Vietcombank', sector: 'Ngân hàng', color: '#0F4C81', price: 92.4, changePercent: 0.98, pb: 2.68, roe: 19.8, pe: 14.9, profitGrowthYoY: 12.6, eps: 6200, marketCapTrillion: 516.4 },
  { symbol: 'BID', name: 'BIDV', sector: 'Ngân hàng', color: '#0F4C81', price: 48.2, changePercent: 1.47, pb: 2.12, roe: 18.4, pe: 12.4, profitGrowthYoY: 15.2, eps: 3885, marketCapTrillion: 274.8 },
  { symbol: 'MWG', name: 'Thế Giới Di Động', sector: 'Bán lẻ', color: '#0D9488', price: 66.4, changePercent: 2.15, pb: 3.15, roe: 16.8, pe: 21.5, profitGrowthYoY: 38.5, eps: 3088, marketCapTrillion: 97.1 },
  { symbol: 'GMD', name: 'Gemadept', sector: 'Cảng biển', color: '#0891B2', price: 67.2, changePercent: 1.05, pb: 2.24, roe: 17.6, pe: 14.9, profitGrowthYoY: 18.2, eps: 4510, marketCapTrillion: 28.1 },
  { symbol: 'VNM', name: 'Vinamilk', sector: 'Thực phẩm', color: '#9333EA', price: 64.5, changePercent: -0.46, pb: 3.32, roe: 25.4, pe: 14.8, profitGrowthYoY: 4.5, eps: 4358, marketCapTrillion: 134.8 },

  // Góc dưới trái (P/B thấp, ROE thấp — Giá trị sâu / Chu kỳ hồi phục)
  { symbol: 'HPG', name: 'Tập đoàn Hòa Phát', sector: 'Thép', color: '#D97706', price: 27.65, changePercent: 1.47, pb: 1.54, roe: 12.2, pe: 14.2, profitGrowthYoY: 34.2, eps: 1947, marketCapTrillion: 176.8 },
  { symbol: 'HSG', name: 'Tập đoàn Hoa Sen', sector: 'Thép', color: '#D97706', price: 21.15, changePercent: 1.93, pb: 1.18, roe: 9.6, pe: 13.4, profitGrowthYoY: 28.5, eps: 1578, marketCapTrillion: 13.1 },
  { symbol: 'SSI', name: 'Chứng khoán SSI', sector: 'Chứng khoán', color: '#7C3AED', price: 26.85, changePercent: 2.48, pb: 1.72, roe: 12.8, pe: 16.5, profitGrowthYoY: 26.8, eps: 1627, marketCapTrillion: 52.8 },
  { symbol: 'VCI', name: 'Vietcap', sector: 'Chứng khoán', color: '#7C3AED', price: 35.8, changePercent: 2.29, pb: 1.78, roe: 13.4, pe: 16.9, profitGrowthYoY: 29.4, eps: 2118, marketCapTrillion: 25.7 },
  { symbol: 'VPB', name: 'VPBank', sector: 'Ngân hàng', color: '#0F4C81', price: 19.65, changePercent: 1.03, pb: 1.12, roe: 11.4, pe: 10.6, profitGrowthYoY: 21.0, eps: 1854, marketCapTrillion: 155.9 },
  { symbol: 'VHM', name: 'Vinhomes', sector: 'Bất động sản', color: '#DC2626', price: 41.2, changePercent: -0.72, pb: 0.94, roe: 13.8, pe: 6.4, profitGrowthYoY: -4.2, eps: 6437, marketCapTrillion: 179.4 },
  { symbol: 'KDH', name: 'Nhà Khang Điền', sector: 'Bất động sản', color: '#DC2626', price: 36.2, changePercent: 0.84, pb: 1.62, roe: 8.8, pe: 19.4, profitGrowthYoY: 12.5, eps: 1865, marketCapTrillion: 36.6 },

  // Góc dưới phải (P/B cao, ROE thấp — Định giá cao / Cần thận trọng)
  { symbol: 'MSN', name: 'Tập đoàn Masan', sector: 'Thực phẩm', color: '#9333EA', price: 74.2, changePercent: 0.41, pb: 2.88, roe: 7.4, pe: 26.4, profitGrowthYoY: 18.0, eps: 2810, marketCapTrillion: 106.7 },
  { symbol: 'VIC', name: 'Vingroup', sector: 'Bất động sản', color: '#DC2626', price: 40.8, changePercent: -0.24, pb: 1.98, roe: 6.2, pe: 24.2, profitGrowthYoY: -8.5, eps: 1685, marketCapTrillion: 156.0 },
  { symbol: 'VJC', name: 'Vietjet Air', sector: 'Vận tải', color: '#EA580C', price: 101.5, changePercent: -0.68, pb: 3.12, roe: 8.6, pe: 25.8, profitGrowthYoY: 14.0, eps: 3934, marketCapTrillion: 55.0 },
  { symbol: 'SAB', name: 'Sabeco', sector: 'Thực phẩm', color: '#9333EA', price: 56.8, changePercent: 0.0, pb: 2.94, roe: 14.1, pe: 16.8, profitGrowthYoY: 3.2, eps: 3380, marketCapTrillion: 72.8 },
  { symbol: 'BCM', name: 'Becamex IDC', sector: 'BĐS KCN', color: '#059669', price: 68.5, changePercent: 0.0, pb: 3.24, roe: 12.6, pe: 22.4, profitGrowthYoY: 9.8, eps: 3058, marketCapTrillion: 70.9 },
];
