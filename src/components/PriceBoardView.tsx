import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowDown, ArrowUp, Search } from 'lucide-react';
import {
  INDEX_SERIES_BY_TIMEFRAME,
  TIMEFRAME_LABELS,
  Timeframe,
  VN30_STOCKS,
} from '../data/marketData';
import {
  ALL_BOARD_STOCKS,
  VN30_SYMBOL_SET,
  getStockDetailBundle,
} from '../data/priceBoardData';
import { InteractiveDrawingChart } from './InteractiveDrawingChart';
import { PutThroughMarketPanel } from './PutThroughMarketPanel';
import {
  formatNumber,
  formatSigned,
  getChangeTextClass,
  getHeatmapTileClass,
} from '../utils/formatters';

interface PriceBoardViewProps {
  timeframe: Timeframe;
  onTimeframeChange: (tf: Timeframe) => void;
  selectedSymbol: string;
  onSelectSymbol: (symbol: string) => void;
  isDark: boolean;
}

type BoardGroup = 'VN30' | 'Tất cả' | 'Ngân hàng' | 'Chứng khoán' | 'Thép' | 'Bất động sản';
type DetailTab = 'orderbook' | 'putthrough' | 'desks' | 'events';
type SortField = 'symbol' | 'price' | 'changePercent' | 'valueBn' | 'foreignNetBn';

export const PriceBoardView: React.FC<PriceBoardViewProps> = ({
  timeframe,
  onTimeframeChange,
  selectedSymbol,
  onSelectSymbol,
  isDark,
}) => {
  const [pageMode, setPageMode] = useState<'terminal' | 'putthrough' | 'vn30map'>('terminal');
  const [group, setGroup] = useState<BoardGroup>('VN30');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('valueBn');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const setSelectedSymbol = onSelectSymbol;
  const [detailTab, setDetailTab] = useState<DetailTab>('orderbook');

  const filteredStocks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = ALL_BOARD_STOCKS.filter((s) => {
      const matchGroup =
        group === 'Tất cả'
          ? true
          : group === 'VN30'
            ? VN30_SYMBOL_SET.has(s.symbol)
            : s.sector === group;
      const matchSearch =
        !q ||
        s.symbol.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.sector.toLowerCase().includes(q);
      return matchGroup && matchSearch;
    });

    list.sort((a, b) => {
      const mul = sortDir === 'desc' ? -1 : 1;
      if (sortField === 'symbol') return a.symbol.localeCompare(b.symbol) * mul;
      return (a[sortField] - b[sortField]) * mul;
    });

    return list;
  }, [group, searchQuery, sortField, sortDir]);

  const detail = useMemo(() => getStockDetailBundle(selectedSymbol), [selectedSymbol]);
  const maxDepthVol = useMemo(() => {
    const all = [...detail.bids, ...detail.asks].map((l) => l.volumeK);
    return Math.max(...all, 1);
  }, [detail]);
  const maxPriceBucketVol = useMemo(
    () => Math.max(...detail.volumeByPrice.map((b) => b.totalVolK), 1),
    [detail]
  );

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDir === 'desc' ? (
      <ArrowDown className="w-3 h-3 inline ml-0.5" aria-hidden="true" />
    ) : (
      <ArrowUp className="w-3 h-3 inline ml-0.5" aria-hidden="true" />
    );
  };

  const gridColor = isDark ? '#1E293B' : '#E2E8F0';
  const axisTextColor = isDark ? '#94A3B8' : '#64748B';
  const tooltipBg = isDark ? '#0F172A' : '#FFFFFF';
  const tooltipBorder = isDark ? '#334155' : '#E2E8F0';

  const series = INDEX_SERIES_BY_TIMEFRAME[timeframe];
  const latestPt = series[series.length - 1];
  const vn30VsVniSpread = latestPt.vn30Pct - latestPt.vnIndexPct;

  return (
    <div className="space-y-5">
      {/* Top Mode Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div
          className="inline-flex items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-md self-start"
          role="group"
          aria-label="Chế độ xem Bảng giá"
        >
          <button
            type="button"
            onClick={() => setPageMode('terminal')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              pageMode === 'terminal'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Bảng giá & Biểu đồ vẽ
          </button>
          <button
            type="button"
            onClick={() => setPageMode('putthrough')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              pageMode === 'putthrough'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Giao dịch thỏa thuận
          </button>
          <button
            type="button"
            onClick={() => setPageMode('vn30map')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              pageMode === 'vn30map'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Bản đồ nhiệt & So sánh VN30
          </button>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
          Đang xem: <strong className="text-slate-900 dark:text-slate-100">{detail.stock.symbol}</strong> ·{' '}
          {formatNumber(detail.stock.price, 2)} ({formatSigned(detail.stock.changePercent, 2, '%')})
        </div>
      </div>

      {pageMode === 'terminal' ? (
        /* Split Trading Terminal: Left = Bảng giá | Right = Drawing Chart + Order Book / Desks / Events */
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* LEFT PANEL: Bảng giá Cổ phiếu */}
          <aside className="xl:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Bảng giá Cổ phiếu
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {filteredStocks.length} mã
                </span>
              </div>

              <div className="relative">
                <Search
                  className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm nhanh mã (FPT, TCB, SSI, HPG)..."
                  aria-label="Tìm kiếm mã cổ phiếu trên bảng giá"
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]/30 dark:focus:ring-sky-400/30"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1">
                {(
                  ['VN30', 'Ngân hàng', 'Chứng khoán', 'Thép', 'Bất động sản', 'Tất cả'] as BoardGroup[]
                ).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGroup(g)}
                    className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      group === g
                        ? 'bg-[#0F4C81] text-white dark:bg-sky-600'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {filteredStocks.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                <p>Không tìm thấy mã phù hợp.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setGroup('Tất cả');
                  }}
                  className="mt-2.5 text-[#0F4C81] dark:text-sky-400 font-medium hover:underline cursor-pointer"
                >
                  Hiển thị tất cả mã
                </button>
              </div>
            ) : (
              <div className="overflow-y-auto max-h-[760px]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="sticky top-0 bg-white dark:bg-slate-900 z-10 border-b border-slate-100 dark:border-slate-800 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <tr>
                      <th className="py-2.5 pl-4 pr-2">
                        <button
                          type="button"
                          onClick={() => handleSort('symbol')}
                          className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer whitespace-nowrap"
                        >
                          Mã <SortIcon field="symbol" />
                        </button>
                      </th>
                      <th className="py-2.5 px-2 text-right">
                        <button
                          type="button"
                          onClick={() => handleSort('price')}
                          className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer whitespace-nowrap"
                        >
                          Khớp <SortIcon field="price" />
                        </button>
                      </th>
                      <th className="py-2.5 px-2 text-right">
                        <button
                          type="button"
                          onClick={() => handleSort('changePercent')}
                          className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer whitespace-nowrap"
                        >
                          % <SortIcon field="changePercent" />
                        </button>
                      </th>
                      <th className="py-2.5 px-2 text-right">
                        <button
                          type="button"
                          onClick={() => handleSort('valueBn')}
                          className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer whitespace-nowrap"
                        >
                          GTGD <SortIcon field="valueBn" />
                        </button>
                      </th>
                      <th className="py-2.5 pl-2 pr-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleSort('foreignNetBn')}
                          className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer whitespace-nowrap"
                        >
                          NN <SortIcon field="foreignNetBn" />
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                    {filteredStocks.map((s) => {
                      const isActive = s.symbol === selectedSymbol;
                      const cls = getChangeTextClass(s.change, s.isCeiling, s.isFloor);
                      return (
                        <tr
                          key={s.symbol}
                          onClick={() => setSelectedSymbol(s.symbol)}
                          className={`cursor-pointer transition-colors ${
                            isActive
                              ? 'bg-sky-50 dark:bg-sky-950/40'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                          }`}
                        >
                          <td className="py-2.5 pl-4 pr-2">
                            <div className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                              {s.symbol}
                            </div>
                            <div className="text-[10.5px] text-slate-400 dark:text-slate-500 truncate max-w-[92px]">
                              {s.sector}
                            </div>
                          </td>
                          <td className={`py-2.5 px-2 text-right font-mono tabular-nums font-semibold ${cls}`}>
                            {formatNumber(s.price, 2)}
                          </td>
                          <td className={`py-2.5 px-2 text-right font-mono tabular-nums font-medium ${cls}`}>
                            {formatSigned(s.changePercent, 2, '%')}
                          </td>
                          <td className="py-2.5 px-2 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                            {formatNumber(s.valueBn, 0)}
                          </td>
                          <td
                            className={`py-2.5 pl-2 pr-4 text-right font-mono tabular-nums ${getChangeTextClass(
                              s.foreignNetBn
                            )}`}
                          >
                            {formatSigned(s.foreignNetBn, 0)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </aside>

          {/* RIGHT PANEL: Interactive Drawing Chart + Order Book / Desks / Events */}
          <div className="xl:col-span-8 space-y-5 min-w-0">
            {/* Stock Summary Header + Candlestick Drawing Chart */}
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5">
              {/* Stock Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-bold font-mono text-slate-900 dark:text-slate-50">
                      {detail.stock.symbol}
                    </h2>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {detail.stock.name}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      {detail.exchange} · {detail.stock.sector}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-3 font-mono tabular-nums">
                    <span
                      className={`text-2xl font-bold ${getChangeTextClass(
                        detail.stock.change,
                        detail.stock.isCeiling,
                        detail.stock.isFloor
                      )}`}
                    >
                      {formatNumber(detail.stock.price, 2)}
                    </span>
                    <span
                      className={`text-sm font-semibold ${getChangeTextClass(
                        detail.stock.change,
                        detail.stock.isCeiling,
                        detail.stock.isFloor
                      )}`}
                    >
                      {formatSigned(detail.stock.change, 2)} ({formatSigned(detail.stock.changePercent, 2, '%')})
                    </span>
                    <span className="text-xs text-amber-700 dark:text-amber-400">
                      TC {formatNumber(detail.stock.refPrice, 2)}
                    </span>
                    <span className="text-xs text-purple-700 dark:text-purple-400">
                      Trần {formatNumber(detail.ceiling, 2)}
                    </span>
                    <span className="text-xs text-cyan-700 dark:text-cyan-400">
                      Sàn {formatNumber(detail.floor, 2)}
                    </span>
                  </div>
                </div>

                {/* Compact Intraday OHLC + Liquidity */}
                <div className="grid grid-cols-3 gap-x-5 gap-y-1.5 text-xs font-mono tabular-nums shrink-0">
                  <div>
                    <div className="text-[11px] font-sans text-slate-400">Cao / Thấp</div>
                    <div className="text-slate-800 dark:text-slate-200 font-medium">
                      {formatNumber(detail.high, 2)} / {formatNumber(detail.low, 2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-sans text-slate-400">Khối lượng</div>
                    <div className="text-slate-800 dark:text-slate-200 font-medium">
                      {formatNumber(detail.stock.volumeK, 0)}k CP
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-sans text-slate-400">GTGD</div>
                    <div className="text-slate-800 dark:text-slate-200 font-medium">
                      {formatNumber(detail.stock.valueBn, 1)} tỷ
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Drawing Candlestick Chart */}
              <InteractiveDrawingChart
                symbol={detail.stock.symbol}
                candlesByRange={detail.candles}
                refPrice={detail.stock.refPrice}
                isDark={isDark}
              />
            </section>

            {/* Bottom Deep-Dive Tabs: Order Book & Tape | Foreign & Proprietary | Corporate Events & Info */}
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div
                  className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-md"
                  role="group"
                  aria-label="Chi tiết cổ phiếu"
                >
                  {(
                    [
                      { id: 'orderbook', label: 'Bước giá & Khớp lệnh' },
                      {
                        id: 'putthrough',
                        label: `Giao dịch thỏa thuận (${detail.putThroughTrades.length})`,
                      },
                      { id: 'desks', label: 'Khối ngoại & Tự doanh' },
                      { id: 'events', label: 'Sự kiện & Thông tin CP' },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setDetailTab(t.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        detailTab === t.id
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  {detail.stock.symbol} · {detail.exchange}
                </span>
              </div>

              {/* TAB 1: Bước giá 3 mức, Phân bổ khối lượng & Sổ lệnh khớp chi tiết */}
              {detailTab === 'orderbook' && (
                <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left: 3-Level Bid/Ask + Active Buy/Sell Ratio + Volume by Price */}
                  <div className="lg:col-span-6 space-y-5">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          3 Bước giá Dư mua / Dư bán (nghìn CP)
                        </span>
                        <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          TB: {formatNumber(detail.avgPrice, 2)}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs font-mono tabular-nums">
                        {/* Bids */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] font-sans text-slate-400 pb-1 border-b border-slate-100 dark:border-slate-800">
                            <span>KL Mua</span>
                            <span>Giá Mua</span>
                          </div>
                          {detail.bids.map((b, i) => (
                            <div
                              key={`bid-${i}`}
                              className="relative flex items-center justify-between py-1 px-2 rounded-xs overflow-hidden"
                            >
                              <div
                                className="absolute inset-y-0 right-0 bg-emerald-500/12 dark:bg-emerald-500/20"
                                style={{ width: `${(b.volumeK / maxDepthVol) * 100}%` }}
                              />
                              <span className="relative text-slate-700 dark:text-slate-300">
                                {formatNumber(b.volumeK, 0)}
                              </span>
                              <span className="relative font-semibold text-emerald-700 dark:text-emerald-400">
                                {formatNumber(b.price, 2)}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Asks */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] font-sans text-slate-400 pb-1 border-b border-slate-100 dark:border-slate-800">
                            <span>Giá Bán</span>
                            <span>KL Bán</span>
                          </div>
                          {detail.asks.map((a, i) => (
                            <div
                              key={`ask-${i}`}
                              className="relative flex items-center justify-between py-1 px-2 rounded-xs overflow-hidden"
                            >
                              {a.price > 0 ? (
                                <>
                                  <div
                                    className="absolute inset-y-0 left-0 bg-rose-500/12 dark:bg-rose-500/20"
                                    style={{ width: `${(a.volumeK / maxDepthVol) * 100}%` }}
                                  />
                                  <span className="relative font-semibold text-rose-700 dark:text-rose-400">
                                    {formatNumber(a.price, 2)}
                                  </span>
                                  <span className="relative text-slate-700 dark:text-slate-300">
                                    {formatNumber(a.volumeK, 0)}
                                  </span>
                                </>
                              ) : (
                                <span className="text-slate-400 font-sans text-[11px]">
                                  Trắng bên bán
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Active Buy vs Active Sell Bar */}
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-center justify-between text-xs mb-1.5 font-mono tabular-nums">
                        <span className="font-medium text-emerald-700 dark:text-emerald-400">
                          Mua chủ động: {detail.activeBuyPct}%
                        </span>
                        <span className="font-medium text-rose-700 dark:text-rose-400">
                          Bán chủ động: {detail.activeSellPct}%
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-xs overflow-hidden flex bg-slate-100 dark:bg-slate-800">
                        <div
                          style={{ width: `${detail.activeBuyPct}%` }}
                          className="bg-emerald-600 dark:bg-emerald-500"
                        />
                        <div
                          style={{ width: `${detail.activeSellPct}%` }}
                          className="bg-rose-600 dark:bg-rose-500"
                        />
                      </div>
                    </div>

                    {/* Volume by Price Profile */}
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-2.5">
                        Phân bổ Khối lượng theo Bước giá (nghìn CP)
                      </div>
                      <div className="space-y-2 text-xs font-mono tabular-nums">
                        {detail.volumeByPrice.map((bucket) => {
                          const buyW = (bucket.buyVolK / maxPriceBucketVol) * 100;
                          const sellW = (bucket.sellVolK / maxPriceBucketVol) * 100;
                          return (
                            <div key={bucket.price} className="flex items-center gap-2.5">
                              <span
                                className={`w-12 text-right font-medium ${getChangeTextClass(
                                  bucket.price - detail.stock.refPrice
                                )}`}
                              >
                                {formatNumber(bucket.price, 2)}
                              </span>
                              <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-xs overflow-hidden flex">
                                <div
                                  style={{ width: `${buyW}%` }}
                                  className="bg-emerald-600 dark:bg-emerald-500"
                                />
                                <div
                                  style={{ width: `${sellW}%` }}
                                  className="bg-rose-500 dark:bg-rose-400"
                                />
                              </div>
                              <span className="w-14 text-right text-slate-600 dark:text-slate-400">
                                {formatNumber(bucket.totalVolK, 0)}k
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right: Matched Trades Tape */}
                  <div className="lg:col-span-6 lg:border-l lg:border-slate-100 dark:lg:border-slate-800 lg:pl-6">
                    <div className="flex items-center justify-between text-xs mb-2.5">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        Chi tiết Khớp lệnh (Sổ lệnh phiên)
                      </span>
                      <span className="text-slate-400 dark:text-slate-500">Đơn vị: CP</span>
                    </div>

                    <div className="overflow-y-auto max-h-[340px]">
                      <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
                        <thead className="sticky top-0 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 text-[11px] font-sans text-slate-400">
                          <tr>
                            <th className="py-2 pr-2">Thời gian</th>
                            <th className="py-2 px-2 text-right">Giá khớp</th>
                            <th className="py-2 px-2 text-right">+/- %</th>
                            <th className="py-2 px-2 text-right">KL khớp</th>
                            <th className="py-2 pl-2 text-right">Loại</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                          {detail.matchedTrades.map((tr, i) => (
                            <tr key={`${tr.time}-${i}`}>
                              <td className="py-2 pr-2 text-slate-500 dark:text-slate-400">
                                {tr.time}
                              </td>
                              <td
                                className={`py-2 px-2 text-right font-semibold ${getChangeTextClass(
                                  tr.changePercent
                                )}`}
                              >
                                {formatNumber(tr.price, 2)}
                              </td>
                              <td
                                className={`py-2 px-2 text-right ${getChangeTextClass(
                                  tr.changePercent
                                )}`}
                              >
                                {formatSigned(tr.changePercent, 2, '%')}
                              </td>
                              <td className="py-2 px-2 text-right text-slate-800 dark:text-slate-200">
                                {formatNumber(tr.volume, 0)}
                              </td>
                              <td className="py-2 pl-2 text-right font-sans font-medium">
                                <span
                                  className={
                                    tr.side === 'Mua CĐ'
                                      ? 'text-emerald-700 dark:text-emerald-400'
                                      : tr.side === 'Bán CĐ'
                                        ? 'text-rose-700 dark:text-rose-400'
                                        : 'text-amber-700 dark:text-amber-400'
                                  }
                                >
                                  {tr.side}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 1B: Giao dịch thỏa thuận riêng của mã đang chọn */}
              {detailTab === 'putthrough' && (
                <div className="p-5 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        Giao dịch thỏa thuận trong phiên của {detail.stock.symbol}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                        {detail.putThroughTrades.length > 0 ? (
                          <>
                            {detail.putThroughTrades.length} lệnh · Tổng KL{' '}
                            {formatNumber(
                              detail.putThroughTrades.reduce((s, t) => s + t.volume, 0),
                              0
                            )}{' '}
                            CP · Tổng GT{' '}
                            <strong className="text-slate-900 dark:text-slate-100">
                              {formatNumber(
                                detail.putThroughTrades.reduce((s, t) => s + t.valueBn, 0),
                                1
                              )}{' '}
                              tỷ
                            </strong>
                          </>
                        ) : (
                          'Chưa ghi nhận lệnh thỏa thuận phiên hôm nay'
                        )}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPageMode('putthrough')}
                      className="text-xs font-medium text-[#0F4C81] dark:text-sky-400 hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Xem toàn thị trường thỏa thuận →
                    </button>
                  </div>

                  {detail.putThroughTrades.length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
                      <p>
                        Cổ phiếu <strong className="font-mono text-slate-700 dark:text-slate-200">{detail.stock.symbol}</strong> chưa phát sinh giao dịch thỏa thuận lô lớn trong phiên hôm nay.
                      </p>
                      <button
                        type="button"
                        onClick={() => setPageMode('putthrough')}
                        className="mt-2.5 text-[#0F4C81] dark:text-sky-400 font-medium hover:underline cursor-pointer"
                      >
                        Mở bảng Giao dịch thỏa thuận toàn thị trường
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead className="border-b border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 font-medium">
                          <tr>
                            <th className="py-2 pr-2">Thời gian</th>
                            <th className="py-2 px-2 text-right">Giá TT</th>
                            <th className="py-2 px-2 text-right">+/- vs TC</th>
                            <th className="py-2 px-2 text-right">Khối lượng (CP)</th>
                            <th className="py-2 px-2 text-right">Giá trị (tỷ)</th>
                            <th className="py-2 pl-3">Ghi chú bên giao dịch</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                          {detail.putThroughTrades.map((pt) => {
                            const ptCls =
                              pt.priceType === 'Trần'
                                ? 'text-purple-700 dark:text-purple-400'
                                : pt.priceType === 'Sàn'
                                  ? 'text-cyan-700 dark:text-cyan-400'
                                  : pt.priceType === 'Tham chiếu'
                                    ? 'text-amber-700 dark:text-amber-400'
                                    : getChangeTextClass(pt.changePercent);
                            return (
                              <tr key={pt.id}>
                                <td className="py-2.5 pr-2 font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                  {pt.time}
                                </td>
                                <td className={`py-2.5 px-2 text-right font-mono tabular-nums font-semibold whitespace-nowrap ${ptCls}`}>
                                  {formatNumber(pt.price, 2)}{' '}
                                  <span className="font-sans text-[10.5px] font-normal">
                                    ({pt.priceType})
                                  </span>
                                </td>
                                <td className={`py-2.5 px-2 text-right font-mono tabular-nums whitespace-nowrap ${ptCls}`}>
                                  {formatSigned(pt.changePercent, 2, '%')}
                                </td>
                                <td className="py-2.5 px-2 text-right font-mono tabular-nums text-slate-800 dark:text-slate-200 whitespace-nowrap">
                                  {formatNumber(pt.volume, 0)}
                                </td>
                                <td className="py-2.5 px-2 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                                  {formatNumber(pt.valueBn, 1)}
                                </td>
                                <td className="py-2.5 pl-3 text-slate-600 dark:text-slate-300">
                                  {pt.buyerSellerNote}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: Khối ngoại & Tự doanh của mã đang chọn */}
              {detailTab === 'desks' && (
                <div className="p-5 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Khối ngoại phiên nay ({detail.stock.symbol})
                      </div>
                      <div
                        className={`mt-1 font-mono tabular-nums text-xl font-semibold ${getChangeTextClass(
                          detail.stock.foreignNetBn
                        )}`}
                      >
                        {formatSigned(detail.stock.foreignNetBn, 1, ' tỷ')}
                      </div>
                      <div className="mt-1 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        Mua {formatNumber(detail.foreignBuyBn, 1)} tỷ · Bán{' '}
                        {formatNumber(detail.foreignSellBn, 1)} tỷ
                      </div>
                    </div>

                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Tự doanh CTCK phiên nay ({detail.stock.symbol})
                      </div>
                      <div
                        className={`mt-1 font-mono tabular-nums text-xl font-semibold ${getChangeTextClass(
                          detail.propNetBn
                        )}`}
                      >
                        {formatSigned(detail.propNetBn, 1, ' tỷ')}
                      </div>
                      <div className="mt-1 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        Mua {formatNumber(detail.propBuyBn, 1)} tỷ · Bán{' '}
                        {formatNumber(detail.propSellBn, 1)} tỷ
                      </div>
                    </div>

                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Room ngoại còn lại
                      </div>
                      <div className="mt-1 font-mono tabular-nums text-xl font-semibold text-slate-900 dark:text-slate-100">
                        {formatNumber(detail.foreignRoomRemainPct, 1)}%
                      </div>
                      <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Tỷ lệ sở hữu nước ngoài khả dụng
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        Giao dịch ròng Khối ngoại & Tự doanh 5 phiên gần nhất (tỷ VNĐ)
                      </span>
                      <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-xs bg-[#0F4C81] dark:bg-sky-400 inline-block" />
                          Khối ngoại
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 inline-block" />
                          Tự doanh CTCK
                        </span>
                      </div>
                    </div>

                    <div className="h-[220px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={detail.fiveDayDesk}
                          margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                          <XAxis
                            dataKey="date"
                            tick={{ fill: axisTextColor, fontSize: 11 }}
                            axisLine={{ stroke: gridColor }}
                            tickLine={false}
                          />
                          <YAxis
                            tick={{ fill: axisTextColor, fontSize: 11 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: tooltipBg,
                              borderColor: tooltipBorder,
                              borderRadius: '8px',
                              fontSize: '12px',
                            }}
                            formatter={(value: unknown, name: unknown) => [
                              formatSigned(Number(value), 1, ' tỷ'),
                              name === 'foreignNetBn' ? 'Khối ngoại' : 'Tự doanh CTCK',
                            ]}
                          />
                          <ReferenceLine y={0} stroke={isDark ? '#475569' : '#94A3B8'} />
                          <Bar
                            dataKey="foreignNetBn"
                            fill={isDark ? '#38BDF8' : '#0F4C81'}
                            radius={[2, 2, 0, 0]}
                            barSize={22}
                          />
                          <Bar
                            dataKey="propNetBn"
                            fill="#16A34A"
                            radius={[2, 2, 0, 0]}
                            barSize={22}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: Sự kiện quyền, Lịch doanh nghiệp & Thông tin cơ bản cổ phiếu */}
              {detailTab === 'events' && (
                <div className="p-5 space-y-6">
                  {/* Quick Fundamentals Grid */}
                  <div>
                    <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-3">
                      Thông tin tài chính nhanh ({detail.stock.symbol})
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-slate-100 dark:border-slate-800 text-xs">
                      <div>
                        <div className="text-slate-500 dark:text-slate-400">Vốn hóa</div>
                        <div className="mt-1 font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {formatNumber(detail.fundamentals.marketCapTrillion, 1)} nghìn tỷ
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-500 dark:text-slate-400">P/E · P/B</div>
                        <div className="mt-1 font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {formatNumber(detail.fundamentals.pe, 1)}x ·{' '}
                          {formatNumber(detail.fundamentals.pb, 2)}x
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-500 dark:text-slate-400">EPS · ROE</div>
                        <div className="mt-1 font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {formatNumber(detail.fundamentals.eps, 0)} đ ·{' '}
                          {formatNumber(detail.fundamentals.roePct, 1)}%
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-500 dark:text-slate-400">Biên độ 52 tuần</div>
                        <div className="mt-1 font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {formatNumber(detail.fundamentals.low52W, 2)} –{' '}
                          {formatNumber(detail.fundamentals.high52W, 2)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Corporate Events & Catalysts Timeline */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        Sự kiện quyền, BCTC & Tin nổi bật của {detail.stock.symbol}
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                        Tỷ suất cổ tức ~{formatNumber(detail.fundamentals.dividendYieldPct, 1)}%/năm
                      </span>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-800/80 border-t border-slate-100 dark:border-slate-800/80">
                      {detail.events.map((ev, idx) => (
                        <div key={`${ev.date}-${idx}`} className="py-3.5 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                              <span className="font-mono tabular-nums font-medium text-slate-700 dark:text-slate-300">
                                {ev.date}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-[#0F4C81] dark:text-sky-400">
                                {ev.type}
                              </span>
                            </div>
                            <span
                              className={`text-xs font-medium ${
                                ev.status === 'Sắp tới'
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {ev.status}
                            </span>
                          </div>
                          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {ev.title}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            {ev.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
      ) : pageMode === 'putthrough' ? (
        <PutThroughMarketPanel
          onSelectTickerForChart={(sym) => {
            setSelectedSymbol(sym);
            setDetailTab('putthrough');
            setPageMode('terminal');
          }}
        />
      ) : (
        /* Mode 3: Full VN30 Heatmap + VN30 vs VN-Index Relative Performance Comparison */
        <div className="space-y-6">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  So sánh Hiệu suất VN30 vs VN-Index & Midcap
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Chênh lệch VN30 / VN-Index ({TIMEFRAME_LABELS[timeframe]}):{' '}
                  <strong className={`font-mono tabular-nums ${getChangeTextClass(vn30VsVniSpread)}`}>
                    {formatSigned(vn30VsVniSpread, 2, '%')}
                  </strong>
                </p>
              </div>
              <div
                className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-md self-start"
                role="group"
                aria-label="Khung thời gian so sánh VN30"
              >
                {(['1N', '1T', '1Th', '3Th'] as Timeframe[]).map((tf) => (
                  <button
                    key={tf}
                    type="button"
                    onClick={() => onTimeframeChange(tf)}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      timeframe === tf
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-[250px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={series} margin={{ top: 8, right: 10, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: axisTextColor, fontSize: 11 }}
                    axisLine={{ stroke: gridColor }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: axisTextColor, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      borderColor: tooltipBorder,
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                    formatter={(value: unknown, name: unknown) => {
                      const labelMap: Record<string, string> = {
                        vn30Pct: 'VN30',
                        vnIndexPct: 'VN-Index',
                        vnMidPct: 'Midcap (VNMID)',
                      };
                      return [
                        formatSigned(Number(value), 2, '%'),
                        labelMap[String(name)] || String(name),
                      ];
                    }}
                  />
                  <ReferenceLine y={0} stroke={gridColor} />
                  <Line
                    type="monotone"
                    dataKey="vn30Pct"
                    stroke={isDark ? '#38BDF8' : '#0F4C81'}
                    strokeWidth={2.3}
                    dot={{ r: 2.5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="vnIndexPct"
                    stroke="#16A34A"
                    strokeWidth={2}
                    dot={{ r: 2.5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="vnMidPct"
                    stroke="#D97706"
                    strokeWidth={1.75}
                    strokeDasharray="4 3"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Bản đồ nhiệt 30 mã VN30
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Bấm vào bất kỳ ô mã nào để mở ngay biểu đồ nến & sổ lệnh chi tiết
                </p>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Tím: Trần · Xanh: Tăng · Vàng: TC · Đỏ: Giảm
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-2.5">
              {VN30_STOCKS.map((stock) => (
                <button
                  key={stock.symbol}
                  type="button"
                  onClick={() => {
                    setSelectedSymbol(stock.symbol);
                    setPageMode('terminal');
                  }}
                  className={`p-3 rounded-md border text-left transition-transform hover:-translate-y-0.5 cursor-pointer ${getHeatmapTileClass(
                    stock.changePercent,
                    stock.isCeiling,
                    stock.isFloor
                  )}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono font-bold text-sm">{stock.symbol}</span>
                    <span className="text-[11px] opacity-85 truncate">{stock.sector}</span>
                  </div>
                  <div className="mt-2 font-mono tabular-nums text-base font-semibold">
                    {formatSigned(stock.changePercent, 2, '%')}
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] font-mono tabular-nums opacity-85">
                    <span>{formatNumber(stock.price, 2)}</span>
                    <span>{formatNumber(stock.valueBn, 0)} tỷ</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
