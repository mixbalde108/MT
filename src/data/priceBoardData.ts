import { VN30_STOCKS, VN30Stock } from './marketData';

export interface CandlePoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volumeK: number;
  ma20: number;
}

export interface OrderBookLevel {
  price: number;
  volumeK: number;
}

export interface MatchedTradeItem {
  time: string;
  price: number;
  changePercent: number;
  volume: number; // Cổ phiếu
  side: 'Mua CĐ' | 'Bán CĐ' | 'ATC';
}

export interface PriceVolumeBucket {
  price: number;
  buyVolK: number;
  sellVolK: number;
  totalVolK: number;
}

export interface FiveDayDeskPoint {
  date: string;
  foreignNetBn: number;
  propNetBn: number;
}

export interface StockEventItem {
  date: string;
  type: 'Cổ tức' | 'ĐHCĐ' | 'BCTC' | 'Phát hành' | 'Tin doanh nghiệp';
  title: string;
  detail: string;
  status: 'Sắp tới' | 'Gần đây';
}

export interface PutThroughTrade {
  id: string;
  time: string;
  symbol: string;
  name: string;
  exchange: 'HOSE' | 'HNX';
  sector: string;
  price: number;
  refPrice: number;
  changePercent: number;
  priceType: 'Trần' | 'Sàn' | 'Tham chiếu' | 'Trên TC' | 'Dưới TC';
  volume: number; // Cổ phiếu
  valueBn: number; // Tỷ VNĐ
  buyerSellerNote: string;
  isForeignRelated: boolean;
}

export interface StockDetailBundle {
  stock: VN30Stock;
  exchange: 'HOSE';
  ceiling: number;
  floor: number;
  open: number;
  high: number;
  low: number;
  avgPrice: number;
  candles: Record<'1Th' | '3Th' | '6Th', CandlePoint[]>;
  bids: OrderBookLevel[];
  asks: OrderBookLevel[];
  activeBuyPct: number;
  activeSellPct: number;
  matchedTrades: MatchedTradeItem[];
  volumeByPrice: PriceVolumeBucket[];
  foreignBuyBn: number;
  foreignSellBn: number;
  foreignRoomRemainPct: number;
  propBuyBn: number;
  propSellBn: number;
  propNetBn: number;
  fiveDayDesk: FiveDayDeskPoint[];
  fundamentals: {
    marketCapTrillion: number;
    pe: number;
    pb: number;
    eps: number;
    roePct: number;
    dividendYieldPct: number;
    high52W: number;
    low52W: number;
  };
  events: StockEventItem[];
  putThroughTrades: PutThroughTrade[];
}

// Bổ sung thêm các mã dẫn dắt ngoài VN30 để bảng giá phong phú hơn cho team
const EXTRA_LEADERS: VN30Stock[] = [
  {
    symbol: 'HCM',
    name: 'Chứng khoán TP.HCM',
    sector: 'Chứng khoán',
    price: 30.4,
    refPrice: 29.6,
    change: 0.8,
    changePercent: 2.7,
    volumeK: 15420,
    valueBn: 468.0,
    foreignNetBn: 42.6,
    indexImpact: 0,
    weightPct: 0,
    perf1W: 4.8,
    perf1M: 7.9,
    rsVsVn30: 106.2,
  },
  {
    symbol: 'VCI',
    name: 'Chứng khoán Vietcap',
    sector: 'Chứng khoán',
    price: 35.8,
    refPrice: 35.0,
    change: 0.8,
    changePercent: 2.29,
    volumeK: 11520,
    valueBn: 412.0,
    foreignNetBn: 38.4,
    indexImpact: 0,
    weightPct: 0,
    perf1W: 4.2,
    perf1M: 7.1,
    rsVsVn30: 105.4,
  },
  {
    symbol: 'HSG',
    name: 'Tập đoàn Hoa Sen',
    sector: 'Thép',
    price: 21.15,
    refPrice: 20.75,
    change: 0.4,
    changePercent: 1.93,
    volumeK: 15040,
    valueBn: 318.0,
    foreignNetBn: 19.2,
    indexImpact: 0,
    weightPct: 0,
    perf1W: 3.1,
    perf1M: 4.5,
    rsVsVn30: 101.2,
  },
  {
    symbol: 'DGC',
    name: 'Hóa chất Đức Giang',
    sector: 'Hóa chất',
    price: 116.5,
    refPrice: 114.5,
    change: 2.0,
    changePercent: 1.75,
    volumeK: 3280,
    valueBn: 382.0,
    foreignNetBn: 34.0,
    indexImpact: 0,
    weightPct: 0,
    perf1W: 2.8,
    perf1M: 4.2,
    rsVsVn30: 102.4,
  },
  {
    symbol: 'GMD',
    name: 'Gemadept',
    sector: 'Cảng biển',
    price: 67.2,
    refPrice: 66.5,
    change: 0.7,
    changePercent: 1.05,
    volumeK: 3940,
    valueBn: 265.0,
    foreignNetBn: 28.5,
    indexImpact: 0,
    weightPct: 0,
    perf1W: 2.1,
    perf1M: 5.2,
    rsVsVn30: 102.1,
  },
  {
    symbol: 'KDH',
    name: 'Nhà Khang Điền',
    sector: 'Bất động sản',
    price: 36.2,
    refPrice: 35.9,
    change: 0.3,
    changePercent: 0.84,
    volumeK: 5110,
    valueBn: 185.0,
    foreignNetBn: 14.2,
    indexImpact: 0,
    weightPct: 0,
    perf1W: 1.4,
    perf1M: 2.8,
    rsVsVn30: 99.6,
  },
];

export const ALL_BOARD_STOCKS: VN30Stock[] = [...VN30_STOCKS, ...EXTRA_LEADERS];

export const VN30_SYMBOL_SET = new Set(VN30_STOCKS.map((s) => s.symbol));

// Danh sách Giao dịch thỏa thuận (Put-through / Block trades) toàn thị trường phiên hôm nay
export const MARKET_PUT_THROUGH_TRADES: PutThroughTrade[] = [
  {
    id: 'pt-01',
    time: '14:38:12',
    symbol: 'TCB',
    name: 'Techcombank',
    exchange: 'HOSE',
    sector: 'Ngân hàng',
    price: 25.4,
    refPrice: 24.45,
    changePercent: 3.89,
    priceType: 'Trên TC',
    volume: 14500000,
    valueBn: 368.3,
    buyerSellerNote: 'Tổ chức ngoại thỏa thuận nội khối (Foreign-to-Foreign)',
    isForeignRelated: true,
  },
  {
    id: 'pt-02',
    time: '14:22:45',
    symbol: 'FPT',
    name: 'Tập đoàn FPT',
    exchange: 'HOSE',
    sector: 'Công nghệ',
    price: 158.8,
    refPrice: 148.5,
    changePercent: 6.94,
    priceType: 'Trần',
    volume: 1850000,
    valueBn: 293.8,
    buyerSellerNote: 'Sang tay giá trần — Quỹ ngoại gom hết room khả dụng',
    isForeignRelated: true,
  },
  {
    id: 'pt-03',
    time: '14:15:30',
    symbol: 'VPB',
    name: 'VPBank',
    exchange: 'HOSE',
    sector: 'Ngân hàng',
    price: 19.65,
    refPrice: 19.65,
    changePercent: 0.0,
    priceType: 'Tham chiếu',
    volume: 12200000,
    valueBn: 239.7,
    buyerSellerNote: 'Chuyển nhượng lô lớn giữa tổ chức nội & tự doanh',
    isForeignRelated: false,
  },
  {
    id: 'pt-04',
    time: '14:04:18',
    symbol: 'VHM',
    name: 'Vinhomes',
    exchange: 'HOSE',
    sector: 'Bất động sản',
    price: 41.2,
    refPrice: 41.8,
    changePercent: -1.44,
    priceType: 'Dưới TC',
    volume: 5100000,
    valueBn: 210.1,
    buyerSellerNote: 'Khối ngoại cơ cấu danh mục cuối năm sang tổ chức nội',
    isForeignRelated: true,
  },
  {
    id: 'pt-05',
    time: '13:52:09',
    symbol: 'MBB',
    name: 'Ngân hàng Quân Đội',
    exchange: 'HOSE',
    sector: 'Ngân hàng',
    price: 26.85,
    refPrice: 25.1,
    changePercent: 6.97,
    priceType: 'Trần',
    volume: 6400000,
    valueBn: 171.8,
    buyerSellerNote: 'Khối ngoại trao tay giá trần (chênh +7% vượt thị giá)',
    isForeignRelated: true,
  },
  {
    id: 'pt-06',
    time: '13:41:55',
    symbol: 'HPG',
    name: 'Tập đoàn Hòa Phát',
    exchange: 'HOSE',
    sector: 'Thép',
    price: 27.65,
    refPrice: 27.35,
    changePercent: 1.1,
    priceType: 'Trên TC',
    volume: 5600000,
    valueBn: 154.8,
    buyerSellerNote: 'Quỹ ETF nội tái cơ cấu danh mục VN30',
    isForeignRelated: false,
  },
  {
    id: 'pt-07',
    time: '13:26:40',
    symbol: 'STB',
    name: 'Sacombank',
    exchange: 'HOSE',
    sector: 'Ngân hàng',
    price: 34.4,
    refPrice: 34.6,
    changePercent: -0.58,
    priceType: 'Dưới TC',
    volume: 4200000,
    valueBn: 144.5,
    buyerSellerNote: 'Thỏa thuận lô lớn giữa các nhóm NĐT tổ chức nội',
    isForeignRelated: false,
  },
  {
    id: 'pt-08',
    time: '13:12:14',
    symbol: 'SSI',
    name: 'Chứng khoán SSI',
    exchange: 'HOSE',
    sector: 'Chứng khoán',
    price: 26.9,
    refPrice: 26.1,
    changePercent: 3.07,
    priceType: 'Trên TC',
    volume: 4800000,
    valueBn: 129.1,
    buyerSellerNote: 'Khối ngoại mua thỏa thuận từ tự doanh CTCK',
    isForeignRelated: true,
  },
  {
    id: 'pt-09',
    time: '11:24:05',
    symbol: 'MSN',
    name: 'Tập đoàn Masan',
    exchange: 'HOSE',
    sector: 'Thực phẩm',
    price: 73.5,
    refPrice: 74.2,
    changePercent: -0.94,
    priceType: 'Dưới TC',
    volume: 1650000,
    valueBn: 121.3,
    buyerSellerNote: 'Quỹ ngoại sang tay nội khối tại vùng hỗ trợ tuần',
    isForeignRelated: true,
  },
  {
    id: 'pt-10',
    time: '11:15:33',
    symbol: 'MWG',
    name: 'Thế Giới Di Động',
    exchange: 'HOSE',
    sector: 'Bán lẻ',
    price: 63.4,
    refPrice: 61.9,
    changePercent: 2.42,
    priceType: 'Trên TC',
    volume: 1750000,
    valueBn: 111.0,
    buyerSellerNote: 'Quỹ ngoại mua thỏa thuận bổ sung tỷ trọng bán lẻ',
    isForeignRelated: true,
  },
  {
    id: 'pt-11',
    time: '11:02:48',
    symbol: 'ACB',
    name: 'Ngân hàng Á Châu',
    exchange: 'HOSE',
    sector: 'Ngân hàng',
    price: 27.3,
    refPrice: 25.55,
    changePercent: 6.85,
    priceType: 'Trần',
    volume: 3800000,
    valueBn: 103.7,
    buyerSellerNote: 'Giao dịch kín room ngoại — khớp thỏa thuận giá trần',
    isForeignRelated: true,
  },
  {
    id: 'pt-12',
    time: '10:49:21',
    symbol: 'SHB',
    name: 'Ngân hàng SHB',
    exchange: 'HOSE',
    sector: 'Ngân hàng',
    price: 10.65,
    refPrice: 10.65,
    changePercent: 0.0,
    priceType: 'Tham chiếu',
    volume: 8500000,
    valueBn: 90.5,
    buyerSellerNote: 'Chuyển nhượng cổ phần giữa NĐT lớn trong nước',
    isForeignRelated: false,
  },
  {
    id: 'pt-13',
    time: '10:36:17',
    symbol: 'TCB',
    name: 'Techcombank',
    exchange: 'HOSE',
    sector: 'Ngân hàng',
    price: 24.45,
    refPrice: 24.45,
    changePercent: 0.0,
    priceType: 'Tham chiếu',
    volume: 3200000,
    valueBn: 78.2,
    buyerSellerNote: 'Tự doanh CTCK chuyển nhượng lô trung bình phiên sáng',
    isForeignRelated: false,
  },
  {
    id: 'pt-14',
    time: '10:21:08',
    symbol: 'IDC',
    name: 'Tổng Công ty IDICO',
    exchange: 'HNX',
    sector: 'BĐS KCN',
    price: 58.2,
    refPrice: 57.6,
    changePercent: 1.04,
    priceType: 'Trên TC',
    volume: 1150000,
    valueBn: 66.9,
    buyerSellerNote: 'Tổ chức nội gom thỏa thuận nhóm BĐS KCN trên HNX',
    isForeignRelated: false,
  },
  {
    id: 'pt-15',
    time: '10:08:52',
    symbol: 'VCB',
    name: 'Vietcombank',
    exchange: 'HOSE',
    sector: 'Ngân hàng',
    price: 93.2,
    refPrice: 92.8,
    changePercent: 0.43,
    priceType: 'Trên TC',
    volume: 680000,
    valueBn: 63.4,
    buyerSellerNote: 'Quỹ chỉ số ngoại thực hiện hoán đổi rổ VN30',
    isForeignRelated: true,
  },
  {
    id: 'pt-16',
    time: '09:54:19',
    symbol: 'VCI',
    name: 'Chứng khoán Vietcap',
    exchange: 'HOSE',
    sector: 'Chứng khoán',
    price: 35.6,
    refPrice: 35.0,
    changePercent: 1.71,
    priceType: 'Trên TC',
    volume: 1400000,
    valueBn: 49.8,
    buyerSellerNote: 'Thỏa thuận tổ chức đầu phiên sáng',
    isForeignRelated: true,
  },
  {
    id: 'pt-17',
    time: '09:42:35',
    symbol: 'PVS',
    name: 'Dịch vụ Kỹ thuật Dầu khí',
    exchange: 'HNX',
    sector: 'Dầu khí',
    price: 39.8,
    refPrice: 39.4,
    changePercent: 1.02,
    priceType: 'Trên TC',
    volume: 1100000,
    valueBn: 43.8,
    buyerSellerNote: 'Khối nội thỏa thuận nhóm thượng nguồn Lô B trên HNX',
    isForeignRelated: false,
  },
  {
    id: 'pt-18',
    time: '09:28:11',
    symbol: 'NVL',
    name: 'Tập đoàn Novaland',
    exchange: 'HOSE',
    sector: 'Bất động sản',
    price: 10.15,
    refPrice: 10.9,
    changePercent: -6.88,
    priceType: 'Sàn',
    volume: 2800000,
    valueBn: 28.4,
    buyerSellerNote: 'Thỏa thuận giá sàn đầu phiên — cơ cấu tài sản đảm bảo',
    isForeignRelated: false,
  },
  {
    id: 'pt-19',
    time: '09:19:44',
    symbol: 'FPT',
    name: 'Tập đoàn FPT',
    exchange: 'HOSE',
    sector: 'Công nghệ',
    price: 152.0,
    refPrice: 148.5,
    changePercent: 2.36,
    priceType: 'Trên TC',
    volume: 180000,
    valueBn: 27.4,
    buyerSellerNote: 'Lô lẻ tổ chức nội thỏa thuận nhẹ trên tham chiếu',
    isForeignRelated: false,
  },
  {
    id: 'pt-20',
    time: '09:16:05',
    symbol: 'DGC',
    name: 'Hóa chất Đức Giang',
    exchange: 'HOSE',
    sector: 'Hóa chất',
    price: 116.0,
    refPrice: 114.5,
    changePercent: 1.31,
    priceType: 'Trên TC',
    volume: 210000,
    valueBn: 24.4,
    buyerSellerNote: 'Quỹ đầu tư nội giải ngân thỏa thuận đầu phiên',
    isForeignRelated: false,
  },
];

export const PUT_THROUGH_MARKET_SUMMARY = (() => {
  const totalValueBn = MARKET_PUT_THROUGH_TRADES.reduce((sum, t) => sum + t.valueBn, 0);
  const totalVolumeM = MARKET_PUT_THROUGH_TRADES.reduce((sum, t) => sum + t.volume, 0) / 1_000_000;
  const largeBlockCount = MARKET_PUT_THROUGH_TRADES.filter((t) => t.valueBn >= 100).length;
  const foreignValueBn = MARKET_PUT_THROUGH_TRADES.filter((t) => t.isForeignRelated).reduce(
    (sum, t) => sum + t.valueBn,
    0
  );
  const ceilingFloorCount = MARKET_PUT_THROUGH_TRADES.filter(
    (t) => t.priceType === 'Trần' || t.priceType === 'Sàn'
  ).length;
  return {
    totalValueBn: Number(totalValueBn.toFixed(1)),
    totalVolumeM: Number(totalVolumeM.toFixed(2)),
    totalDeals: MARKET_PUT_THROUGH_TRADES.length,
    largeBlockCount,
    foreignValueBn: Number(foreignValueBn.toFixed(1)),
    ceilingFloorCount,
  };
})();

// Sự kiện doanh nghiệp đặc trưng cho các mã lớn
const CURATED_EVENTS: Record<string, StockEventItem[]> = {
  FPT: [
    {
      date: '15/01/2027',
      type: 'BCTC',
      title: 'Công bố KQKD Quý 4 & Cả năm 2026',
      detail: 'Dự kiến doanh thu CNTT nước ngoài vượt mốc 1,5 tỷ USD nhờ mảng AI Factory tại Nhật Bản.',
      status: 'Sắp tới',
    },
    {
      date: '08/01/2027',
      type: 'Cổ tức',
      title: 'Tạm ứng cổ tức tiền mặt đợt 1/2026 (10%)',
      detail: 'Tỷ lệ 1.000 VNĐ/cổ phiếu — Ngày thanh toán dự kiến cuối tháng 01/2027.',
      status: 'Sắp tới',
    },
    {
      date: '18/12/2026',
      type: 'Tin doanh nghiệp',
      title: 'Ký kết hợp đồng chuyển đổi số 115 triệu USD tại châu Âu',
      detail: 'Mở rộng hợp tác hạ tầng Cloud & GenAI với tập đoàn năng lượng châu Âu trong 3 năm.',
      status: 'Gần đây',
    },
  ],
  TCB: [
    {
      date: '20/01/2027',
      type: 'BCTC',
      title: 'Công bố BCTC Quý 4/2026 & Tăng trưởng tín dụng',
      detail: 'Tăng trưởng tín dụng cả năm ước đạt 18,5%, tỷ lệ CASA duy trì dẫn đầu hệ thống ~40%.',
      status: 'Sắp tới',
    },
    {
      date: '12/12/2026',
      type: 'Tin doanh nghiệp',
      title: 'Hoàn tất chia sẻ hạn mức tín dụng bổ sung từ NHNN',
      detail: 'Hỗ trợ mở rộng cho vay bán lẻ và chuỗi cung ứng cuối năm với biên NIM ổn định.',
      status: 'Gần đây',
    },
    {
      date: '25/04/2027',
      type: 'ĐHCĐ',
      title: 'Dự kiến tổ chức ĐHĐCĐ thường niên 2027',
      detail: 'Trình kế hoạch chi trả cổ tức tiền mặt duy trì đều đặn hàng năm.',
      status: 'Sắp tới',
    },
  ],
  SSI: [
    {
      date: '18/01/2027',
      type: 'BCTC',
      title: 'Công bố BCTC Quý 4/2026 & Dư nợ Margin',
      detail: 'Dư nợ cho vay ký quỹ đạt kỷ lục mới khi thanh khoản toàn sàn cải thiện mạnh.',
      status: 'Sắp tới',
    },
    {
      date: '09/12/2026',
      type: 'Phát hành',
      title: 'Niêm yết bổ sung cổ phiếu tăng vốn điều lệ',
      detail: 'Nâng quy mô vốn chủ sở hữu dẫn đầu ngành, sẵn sàng triển khai dịch vụ Non-Prefunding.',
      status: 'Gần đây',
    },
    {
      date: '02/12/2026',
      type: 'Tin doanh nghiệp',
      title: 'Dẫn đầu thị phần môi giới khách hàng tổ chức trên HOSE',
      detail: 'Hưởng lợi trực tiếp từ lộ trình nâng hạng thị trường FTSE Russell.',
      status: 'Gần đây',
    },
  ],
  HPG: [
    {
      date: '22/01/2027',
      type: 'BCTC',
      title: 'Công bố BCTC Quý 4/2026 & Sản lượng bán hàng tháng 12',
      detail: 'Sản lượng thép xây dựng và HRC tăng trưởng hai chữ số so với cùng kỳ.',
      status: 'Sắp tới',
    },
    {
      date: '15/12/2026',
      type: 'Tin doanh nghiệp',
      title: 'Chạy thử nghiệm phân kỳ 1 Khu liên hợp Dung Quất 2',
      detail: 'Bổ sung công suất HRC chất lượng cao, tạo động lực tăng trưởng doanh thu 2027–2028.',
      status: 'Gần đây',
    },
    {
      date: '28/11/2026',
      type: 'Tin doanh nghiệp',
      title: 'Theo dõi kết luận điều tra chống bán phá giá thép HRC',
      detail: 'Kỳ vọng cải thiện đáng kể thị phần HRC nội địa cho doanh nghiệp sản xuất trong nước.',
      status: 'Gần đây',
    },
  ],
  MWG: [
    {
      date: '24/01/2027',
      type: 'BCTC',
      title: 'Công bố BCTC Quý 4/2026 & Biên lợi nhuận Bách Hóa Xanh',
      detail: 'Chuỗi Bách Hóa Xanh duy trì có lãi ròng ổn định và tăng tốc mở mới tại miền Trung.',
      status: 'Sắp tới',
    },
    {
      date: '11/12/2026',
      type: 'Tin doanh nghiệp',
      title: 'Doanh thu mùa mua sắm cuối năm tăng 14% YoY',
      detail: 'Mảng điện máy và ICT phục hồi rõ nhờ nhu cầu thay mới thiết bị.',
      status: 'Gần đây',
    },
  ],
};

function hashSymbol(symbol: string): number {
  return symbol.split('').reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 17), 0);
}

function getPriceTick(price: number): number {
  if (price < 10) return 0.01;
  if (price < 50) return 0.05;
  return 0.1;
}

function roundToTick(price: number, tick: number): number {
  return Number((Math.round(price / tick) * tick).toFixed(2));
}

function generateCandles(
  symbol: string,
  currentPrice: number,
  perfPct: number,
  avgVolK: number,
  count: number,
  stepDays: number
): CandlePoint[] {
  const seed = hashSymbol(symbol) + count * 31;
  const startPrice = currentPrice / (1 + perfPct / 100);
  const candles: CandlePoint[] = [];
  const tick = getPriceTick(currentPrice);

  // Base date: 23/12/2026 backwards
  const endDate = new Date(2026, 11, 23);
  let prevClose = startPrice;

  for (let i = 0; i < count; i++) {
    const progress = i / Math.max(count - 1, 1);
    const dt = new Date(endDate);
    dt.setDate(endDate.getDate() - (count - 1 - i) * stepDays);
    const dd = String(dt.getDate()).padStart(2, '0');
    const mm = String(dt.getMonth() + 1).padStart(2, '0');
    const dateLabel = `${dd}/${mm}`;

    const wave1 = Math.sin(i * 0.42 + (seed % 11)) * 0.022;
    const wave2 = Math.cos(i * 0.91 + (seed % 7)) * 0.012;
    const targetClose =
      i === count - 1
        ? currentPrice
        : startPrice + (currentPrice - startPrice) * progress + startPrice * (wave1 + wave2);

    const close = roundToTick(Math.max(tick * 10, targetClose), tick);
    const gap = (((seed + i * 19) % 11) - 5) * 0.002 * prevClose;
    const open = i === 0 ? roundToTick(startPrice, tick) : roundToTick(prevClose + gap, tick);

    const upperWick = (0.004 + ((seed + i * 23) % 13) * 0.0014) * close;
    const lowerWick = (0.004 + ((seed + i * 17) % 11) * 0.0014) * close;
    const high = roundToTick(Math.max(open, close) + upperWick, tick);
    const low = roundToTick(Math.max(tick * 5, Math.min(open, close) - lowerWick), tick);

    const volMult = 0.65 + ((seed + i * 37) % 75) / 100;
    const volumeK = Math.round(avgVolK * (i === count - 1 ? 1 : volMult));

    candles.push({
      date: dateLabel,
      open,
      high,
      low,
      close,
      volumeK,
      ma20: close,
    });
    prevClose = close;
  }

  // Compute true rolling MA20 (with graceful warm-up on initial bars)
  for (let i = 0; i < candles.length; i++) {
    const start = Math.max(0, i - 19);
    let sum = 0;
    for (let j = start; j <= i; j++) sum += candles[j].close;
    candles[i].ma20 = Number((sum / (i - start + 1)).toFixed(2));
  }

  return candles;
}

export function getStockDetailBundle(symbol: string): StockDetailBundle {
  const stock =
    ALL_BOARD_STOCKS.find((s) => s.symbol === symbol) || ALL_BOARD_STOCKS[0];
  const seed = hashSymbol(stock.symbol);
  const tick = getPriceTick(stock.price);

  const ceiling = roundToTick(stock.refPrice * 1.07, tick);
  const floor = roundToTick(stock.refPrice * 0.93, tick);

  const candles1M = generateCandles(stock.symbol, stock.price, stock.perf1M, stock.volumeK, 26, 1);
  const candles3M = generateCandles(
    stock.symbol,
    stock.price,
    stock.perf1M * 1.85,
    stock.volumeK,
    60,
    1
  );
  const candles6M = generateCandles(
    stock.symbol,
    stock.price,
    stock.perf1M * 2.6,
    stock.volumeK,
    96,
    2
  );

  const todayCandle = candles1M[candles1M.length - 1];
  const open = roundToTick(
    Math.min(ceiling, Math.max(floor, todayCandle.open)),
    tick
  );
  const high = roundToTick(
    Math.min(ceiling, Math.max(stock.price, open, todayCandle.high)),
    tick
  );
  const low = roundToTick(
    Math.max(floor, Math.min(stock.price, open, todayCandle.low)),
    tick
  );
  const avgPrice = roundToTick((open + high + low + stock.price) / 4, tick);

  // 3 bước giá Dư mua / Dư bán sát giá khớp
  const baseDepth = Math.max(20, Math.round(stock.volumeK * 0.018));
  const bids: OrderBookLevel[] = [
    {
      price: stock.isCeiling ? ceiling : roundToTick(Math.max(floor, stock.price), tick),
      volumeK: Math.round(baseDepth * (1.2 + (seed % 5) * 0.25)),
    },
    {
      price: roundToTick(Math.max(floor, stock.price - tick), tick),
      volumeK: Math.round(baseDepth * (1.5 + ((seed + 2) % 5) * 0.22)),
    },
    {
      price: roundToTick(Math.max(floor, stock.price - tick * 2), tick),
      volumeK: Math.round(baseDepth * (1.8 + ((seed + 4) % 5) * 0.2)),
    },
  ];

  const asks: OrderBookLevel[] = stock.isCeiling
    ? [
        { price: 0, volumeK: 0 },
        { price: 0, volumeK: 0 },
        { price: 0, volumeK: 0 },
      ]
    : [
        {
          price: roundToTick(Math.min(ceiling, stock.price + tick), tick),
          volumeK: Math.round(baseDepth * (0.95 + ((seed + 1) % 5) * 0.2)),
        },
        {
          price: roundToTick(Math.min(ceiling, stock.price + tick * 2), tick),
          volumeK: Math.round(baseDepth * (1.35 + ((seed + 3) % 5) * 0.2)),
        },
        {
          price: roundToTick(Math.min(ceiling, stock.price + tick * 3), tick),
          volumeK: Math.round(baseDepth * (1.7 + ((seed + 5) % 5) * 0.2)),
        },
      ];

  const activeBuyPct = Math.min(
    84,
    Math.max(28, Math.round(52 + stock.changePercent * 8 + ((seed % 7) - 3)))
  );
  const activeSellPct = 100 - activeBuyPct;

  // Sổ lệnh khớp chi tiết (14 lệnh cuối phiên)
  const times = [
    '14:45:00', '14:29:56', '14:29:38', '14:29:14', '14:28:49',
    '14:28:22', '14:27:55', '14:27:19', '14:26:41', '14:25:58',
    '14:25:12', '14:24:36', '14:23:48', '14:22:55',
  ];
  const matchedTrades: MatchedTradeItem[] = times.map((time, idx) => {
    const isAtc = idx === 0;
    const offsetSteps = isAtc ? 0 : (((seed + idx * 7) % 3) - 1);
    const p = roundToTick(
      Math.min(ceiling, Math.max(floor, stock.price + offsetSteps * tick)),
      tick
    );
    const pct = Number((((p - stock.refPrice) / stock.refPrice) * 100).toFixed(2));
    const isBuy = ((seed + idx * 13) % 100) < activeBuyPct;
    const baseLot = Math.max(100, Math.round((stock.volumeK * 1000) / 420 / 100) * 100);
    const vol = isAtc
      ? baseLot * 9
      : Math.max(100, Math.round((baseLot * (0.4 + ((seed + idx * 17) % 18) * 0.14)) / 100) * 100);

    return {
      time,
      price: p,
      changePercent: pct,
      volume: vol,
      side: isAtc ? 'ATC' : isBuy ? 'Mua CĐ' : 'Bán CĐ',
    };
  });

  // Phân bổ khối lượng theo bước giá (6 mức giá quanh giá khớp)
  const priceLevels = [-2, -1, 0, 1, 2].map((step) =>
    roundToTick(Math.min(ceiling, Math.max(floor, stock.price + step * tick)), tick)
  );
  const uniquePriceLevels = Array.from(new Set(priceLevels)).sort((a, b) => b - a);
  const volumeByPrice: PriceVolumeBucket[] = uniquePriceLevels.map((p, idx) => {
    const weight = p === stock.price ? 0.34 : idx === 1 || idx === 3 ? 0.22 : 0.11;
    const totalVolK = Math.max(10, Math.round(stock.volumeK * weight));
    const buyRatio = Math.min(0.85, Math.max(0.2, activeBuyPct / 100 + (p >= stock.price ? 0.06 : -0.06)));
    const buyVolK = Math.round(totalVolK * buyRatio);
    return {
      price: p,
      buyVolK,
      sellVolK: Math.max(0, totalVolK - buyVolK),
      totalVolK,
    };
  });

  // Khối ngoại & Tự doanh chi tiết + chuỗi 5 phiên
  const fBase = Math.max(12, Math.abs(stock.foreignNetBn) * 1.45 + stock.valueBn * 0.08);
  const foreignBuyBn = Number(
    (stock.foreignNetBn >= 0 ? fBase + stock.foreignNetBn : fBase).toFixed(1)
  );
  const foreignSellBn = Number((foreignBuyBn - stock.foreignNetBn).toFixed(1));
  const foreignRoomRemainPct = Number((4.5 + (seed % 34) * 0.85).toFixed(1));

  const propNetBn = Number(
    (
      stock.foreignNetBn * 0.32 +
      (stock.changePercent >= 0 ? 12.4 : -9.8) +
      ((seed % 9) - 4) * 2.1
    ).toFixed(1)
  );
  const propBuyBn = Number(
    (Math.abs(propNetBn) * 1.3 + 8 + (propNetBn > 0 ? propNetBn : 0)).toFixed(1)
  );
  const propSellBn = Number((propBuyBn - propNetBn).toFixed(1));

  const deskDates = ['17/12', '18/12', '19/12', '22/12', '23/12'];
  const fiveDayDesk: FiveDayDeskPoint[] = deskDates.map((d, idx) => {
    if (idx === 4) {
      return { date: d, foreignNetBn: stock.foreignNetBn, propNetBn };
    }
    const fFactor = 0.45 + ((seed + idx * 19) % 9) * 0.11;
    const pFactor = 0.35 + ((seed + idx * 23) % 9) * 0.12;
    const fSign = idx === 2 && stock.foreignNetBn > 0 ? -0.3 : 1;
    const pSign = idx === 1 ? -0.4 : 1;
    return {
      date: d,
      foreignNetBn: Number((stock.foreignNetBn * fFactor * fSign).toFixed(1)),
      propNetBn: Number((propNetBn * pFactor * pSign).toFixed(1)),
    };
  });

  // Thông số cơ bản nhanh của doanh nghiệp
  const sectorPeBase: Record<string, number> = {
    'Ngân hàng': 9.4,
    'Chứng khoán': 16.5,
    'Công nghệ': 24.6,
    'Thép': 14.2,
    'Bán lẻ': 21.0,
    'Bất động sản': 15.0,
    'BĐS KCN': 15.6,
    'Thực phẩm': 17.4,
    'Dầu khí': 13.8,
    'Hóa chất': 13.5,
    'Cảng biển': 14.9,
  };
  const pe = Number(((sectorPeBase[stock.sector] || 14.5) + ((seed % 7) - 3) * 0.4).toFixed(1));
  const pb = Number((stock.sector === 'Công nghệ' ? 6.1 : 1.35 + (seed % 14) * 0.14).toFixed(2));
  const eps = Math.round((stock.price * 1000) / Math.max(pe, 5));
  const roePct = Number((12.5 + (seed % 14) * 0.95).toFixed(1));
  const marketCapTrillion = Number(
    (stock.weightPct > 0 ? stock.weightPct * 26.5 + 14 : stock.valueBn * 0.085 + 12).toFixed(1)
  );
  const dividendYieldPct = Number((1.4 + (seed % 9) * 0.45).toFixed(1));
  const high52W = roundToTick(stock.price * (1.06 + (seed % 7) * 0.025), tick);
  const low52W = roundToTick(stock.price * (0.72 + (seed % 6) * 0.02), tick);

  // Sự kiện cổ phiếu (nếu chưa có trong CURATED_EVENTS thì sinh sự kiện thực tế theo ngành)
  const events: StockEventItem[] = CURATED_EVENTS[stock.symbol] || [
    {
      date: '20/01/2027',
      type: 'BCTC',
      title: `Công bố BCTC Quý 4/2026 — ${stock.name}`,
      detail: `Theo dõi tăng trưởng doanh thu, biên lợi nhuận gộp và triển vọng kế hoạch kinh doanh năm 2027 của nhóm ${stock.sector}.`,
      status: 'Sắp tới',
    },
    {
      date: '10/04/2027',
      type: 'ĐHCĐ',
      title: 'Dự kiến chốt danh sách tham dự ĐHĐCĐ thường niên 2027',
      detail: 'Nội dung trọng tâm: Kế hoạch lợi nhuận 2027, phương án phân phối lợi nhuận và chia cổ tức.',
      status: 'Sắp tới',
    },
    {
      date: '05/12/2026',
      type: 'Cổ tức',
      title: `Cập nhật tỷ suất cổ tức hiện tại ~${dividendYieldPct}%/năm`,
      detail: `Chính sách cổ tức duy trì ổn định so với mặt bằng nhóm ngành ${stock.sector}.`,
      status: 'Gần đây',
    },
  ];

  // Giao dịch thỏa thuận theo mã đang chọn (ưu tiên lấy từ danh sách toàn thị trường)
  const curatedPutThrough = MARKET_PUT_THROUGH_TRADES.filter((t) => t.symbol === stock.symbol);
  const autoPtPrice = roundToTick(stock.refPrice * (1 + ((seed % 5) - 2) * 0.008), tick);
  const autoPtPct = Number(
    (((autoPtPrice - stock.refPrice) / stock.refPrice) * 100).toFixed(2)
  );
  const autoPtVol = Math.max(
    150000,
    Math.round((stock.volumeK * 1000 * 0.06) / 10000) * 10000
  );
  const putThroughTrades: PutThroughTrade[] =
    curatedPutThrough.length > 0
      ? curatedPutThrough
      : stock.valueBn >= 240
        ? [
            {
              id: `pt-auto-${stock.symbol}-1`,
              time: '13:46:20',
              symbol: stock.symbol,
              name: stock.name,
              exchange: 'HOSE',
              sector: stock.sector,
              price: autoPtPrice,
              refPrice: stock.refPrice,
              changePercent: autoPtPct,
              priceType:
                autoPtPct > 0 ? 'Trên TC' : autoPtPct < 0 ? 'Dưới TC' : 'Tham chiếu',
              volume: autoPtVol,
              valueBn: Number(((autoPtVol * autoPtPrice) / 1_000_000).toFixed(1)),
              buyerSellerNote: 'Thỏa thuận lô tổ chức nội trong phiên chiều',
              isForeignRelated: seed % 3 === 0,
            },
          ]
        : [];

  return {
    stock,
    exchange: 'HOSE',
    ceiling,
    floor,
    open,
    high,
    low,
    avgPrice,
    candles: {
      '1Th': candles1M,
      '3Th': candles3M,
      '6Th': candles6M,
    },
    bids,
    asks,
    activeBuyPct,
    activeSellPct,
    matchedTrades,
    volumeByPrice,
    foreignBuyBn,
    foreignSellBn,
    foreignRoomRemainPct,
    propBuyBn,
    propSellBn,
    propNetBn,
    fiveDayDesk,
    fundamentals: {
      marketCapTrillion,
      pe,
      pb,
      eps,
      roePct,
      dividendYieldPct,
      high52W,
      low52W,
    },
    events,
    putThroughTrades,
  };
}
