import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Search } from 'lucide-react';
import {
  ALL_BOARD_STOCKS,
  MARKET_PUT_THROUGH_TRADES,
  PUT_THROUGH_MARKET_SUMMARY,
  PutThroughTrade,
} from '../data/priceBoardData';
import { formatNumber, formatSigned, getChangeTextClass } from '../utils/formatters';

interface PutThroughMarketPanelProps {
  onSelectTickerForChart: (symbol: string) => void;
}

type ExchangeFilter = 'Tất cả' | 'HOSE' | 'HNX';
type DealFilter = 'all' | 'large' | 'extrema' | 'foreign';
type SortKey = 'time' | 'symbol' | 'price' | 'changePercent' | 'volume' | 'valueBn';

const BOARD_SYMBOL_SET = new Set(ALL_BOARD_STOCKS.map((s) => s.symbol));

function getPriceTypeColorClass(trade: PutThroughTrade): string {
  if (trade.priceType === 'Trần') return 'text-purple-700 dark:text-purple-400';
  if (trade.priceType === 'Sàn') return 'text-cyan-700 dark:text-cyan-400';
  if (trade.priceType === 'Tham chiếu') return 'text-amber-700 dark:text-amber-400';
  return getChangeTextClass(trade.changePercent);
}

export const PutThroughMarketPanel: React.FC<PutThroughMarketPanelProps> = ({
  onSelectTickerForChart,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [exchangeFilter, setExchangeFilter] = useState<ExchangeFilter>('Tất cả');
  const [dealFilter, setDealFilter] = useState<DealFilter>('all');
  const [sortKey, setSortKey] = useState<SortKey>('valueBn');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const topTickers = useMemo(() => {
    const map = new Map<
      string,
      { symbol: string; name: string; sector: string; totalValueBn: number; deals: number; avgPct: number }
    >();
    for (const t of MARKET_PUT_THROUGH_TRADES) {
      const existing = map.get(t.symbol);
      if (existing) {
        existing.totalValueBn = Number((existing.totalValueBn + t.valueBn).toFixed(1));
        existing.deals += 1;
        existing.avgPct = Number(((existing.avgPct + t.changePercent) / 2).toFixed(2));
      } else {
        map.set(t.symbol, {
          symbol: t.symbol,
          name: t.name,
          sector: t.sector,
          totalValueBn: t.valueBn,
          deals: 1,
          avgPct: t.changePercent,
        });
      }
    }
    return Array.from(map.values())
      .sort((a, b) => b.totalValueBn - a.totalValueBn)
      .slice(0, 6);
  }, []);

  const maxTopVal = Math.max(...topTickers.map((t) => t.totalValueBn), 1);

  const filteredTrades = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MARKET_PUT_THROUGH_TRADES.filter((t) => {
      const matchExchange = exchangeFilter === 'Tất cả' || t.exchange === exchangeFilter;
      const matchDeal =
        dealFilter === 'all'
          ? true
          : dealFilter === 'large'
            ? t.valueBn >= 100
            : dealFilter === 'extrema'
              ? t.priceType === 'Trần' || t.priceType === 'Sàn'
              : t.isForeignRelated;
      const matchQuery =
        !q ||
        t.symbol.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.sector.toLowerCase().includes(q) ||
        t.buyerSellerNote.toLowerCase().includes(q);
      return matchExchange && matchDeal && matchQuery;
    });

    list.sort((a, b) => {
      const mul = sortDir === 'desc' ? -1 : 1;
      if (sortKey === 'time') return a.time.localeCompare(b.time) * mul;
      if (sortKey === 'symbol') return a.symbol.localeCompare(b.symbol) * mul;
      return (a[sortKey] - b[sortKey]) * mul;
    });

    return list;
  }, [searchQuery, exchangeFilter, dealFilter, sortKey, sortDir]);

  const filteredTotalValueBn = useMemo(
    () => filteredTrades.reduce((sum, t) => sum + t.valueBn, 0),
    [filteredTrades]
  );

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return null;
    return sortDir === 'desc' ? (
      <ArrowDown className="w-3 h-3 inline ml-0.5" aria-hidden="true" />
    ) : (
      <ArrowUp className="w-3 h-3 inline ml-0.5" aria-hidden="true" />
    );
  };

  const foreignSharePct =
    PUT_THROUGH_MARKET_SUMMARY.totalValueBn > 0
      ? (PUT_THROUGH_MARKET_SUMMARY.foreignValueBn / PUT_THROUGH_MARKET_SUMMARY.totalValueBn) * 100
      : 0;

  return (
    <div className="space-y-5">
      {/* 4-KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Tổng GTGD Thỏa thuận
          </div>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
            {formatNumber(PUT_THROUGH_MARKET_SUMMARY.totalValueBn, 1)}{' '}
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">tỷ</span>
          </div>
          <div className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            {PUT_THROUGH_MARKET_SUMMARY.totalDeals} lệnh toàn thị trường
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Tổng Khối lượng Thỏa thuận
          </div>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
            {formatNumber(PUT_THROUGH_MARKET_SUMMARY.totalVolumeM, 2)}{' '}
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">triệu CP</span>
          </div>
          <div className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            Tập trung mạnh ở nhóm Ngân hàng & Công nghệ
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Lệnh Lô lớn (≥ 100 tỷ)
          </div>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#0F4C81] dark:text-sky-400">
            {PUT_THROUGH_MARKET_SUMMARY.largeBlockCount}{' '}
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">lệnh</span>
          </div>
          <div className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            {PUT_THROUGH_MARKET_SUMMARY.ceilingFloorCount} lệnh thỏa thuận Trần / Sàn
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Thỏa thuận có Khối ngoại
          </div>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
            {formatNumber(PUT_THROUGH_MARKET_SUMMARY.foreignValueBn, 1)}{' '}
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">tỷ</span>
          </div>
          <div className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            Chiếm {formatNumber(foreignSharePct, 1)}% tổng giá trị thỏa thuận
          </div>
        </div>
      </div>

      {/* Top Tickers by Put-Through Value */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Top cổ phiếu có giá trị Giao dịch thỏa thuận lớn nhất phiên
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Bấm vào mã cổ phiếu để mở nhanh biểu đồ kỹ thuật và sổ lệnh chi tiết.
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Đơn vị: tỷ VNĐ
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3.5">
          {topTickers.map((item) => {
            const pctWidth = Math.max(8, (item.totalValueBn / maxTopVal) * 100);
            const canJump = BOARD_SYMBOL_SET.has(item.symbol);
            return (
              <div key={item.symbol} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5 min-w-0">
                    {canJump ? (
                      <button
                        type="button"
                        onClick={() => onSelectTickerForChart(item.symbol)}
                        className="font-mono font-semibold text-[#0F4C81] dark:text-sky-400 hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                      >
                        {item.symbol}
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    ) : (
                      <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                        {item.symbol}
                      </span>
                    )}
                    <span className="text-slate-400 dark:text-slate-500 truncate">
                      · {item.sector} ({item.deals} lệnh)
                    </span>
                  </div>
                  <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100 shrink-0">
                    {formatNumber(item.totalValueBn, 1)} tỷ
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-xs overflow-hidden">
                  <div
                    style={{ width: `${pctWidth}%` }}
                    className="h-full bg-[#0F4C81] dark:bg-sky-500 rounded-xs"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Put-Through Deals Table */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Bảng chi tiết Giao dịch thỏa thuận (Put-through)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Theo dõi các lô chuyển nhượng lớn, giao dịch kín room ngoại và khớp thỏa thuận giá Trần/Sàn.
              </p>
            </div>
            <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              Hiển thị {filteredTrades.length} lệnh · Tổng{' '}
              <strong className="text-slate-900 dark:text-slate-100">
                {formatNumber(filteredTotalValueBn, 1)} tỷ
              </strong>
            </div>
          </div>

          {/* Filters Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Lọc mã CP, nhóm ngành, ghi chú giao dịch..."
                aria-label="Lọc danh sách giao dịch thỏa thuận"
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]/30 dark:focus:ring-sky-400/30"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md"
                role="group"
                aria-label="Lọc theo sàn"
              >
                {(['Tất cả', 'HOSE', 'HNX'] as ExchangeFilter[]).map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => setExchangeFilter(ex)}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      exchangeFilter === ex
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {ex}
                  </button>
                ))}
              </div>

              <div
                className="inline-flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md"
                role="group"
                aria-label="Lọc theo loại giao dịch thỏa thuận"
              >
                {(
                  [
                    { id: 'all', label: 'Tất cả' },
                    { id: 'large', label: 'Lô lớn ≥ 100 tỷ' },
                    { id: 'extrema', label: 'Trần / Sàn' },
                    { id: 'foreign', label: 'Có Khối ngoại' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setDealFilter(f.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      dealFilter === f.id
                        ? 'bg-white dark:bg-slate-900 text-[#0F4C81] dark:text-sky-400 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {filteredTrades.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500 dark:text-slate-400">
            <p>Không có giao dịch thỏa thuận nào khớp với bộ lọc hiện tại.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setExchangeFilter('Tất cả');
                setDealFilter('all');
              }}
              className="mt-2.5 text-[#0F4C81] dark:text-sky-400 font-medium hover:underline cursor-pointer"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="border-b border-slate-100 dark:border-slate-800 text-[11px] font-medium text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-950/40">
                <tr>
                  <th className="py-2.5 pl-5 pr-2">
                    <button
                      type="button"
                      onClick={() => handleSort('time')}
                      className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer whitespace-nowrap"
                    >
                      Thời gian <SortIcon col="time" />
                    </button>
                  </th>
                  <th className="py-2.5 px-2">
                    <button
                      type="button"
                      onClick={() => handleSort('symbol')}
                      className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer whitespace-nowrap"
                    >
                      Mã CP <SortIcon col="symbol" />
                    </button>
                  </th>
                  <th className="py-2.5 px-2 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('price')}
                      className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer whitespace-nowrap"
                    >
                      Giá TT <SortIcon col="price" />
                    </button>
                  </th>
                  <th className="py-2.5 px-2 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('changePercent')}
                      className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer whitespace-nowrap"
                    >
                      +/- vs TC <SortIcon col="changePercent" />
                    </button>
                  </th>
                  <th className="py-2.5 px-2 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('volume')}
                      className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer whitespace-nowrap"
                    >
                      Khối lượng (CP) <SortIcon col="volume" />
                    </button>
                  </th>
                  <th className="py-2.5 px-2 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('valueBn')}
                      className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer whitespace-nowrap"
                    >
                      Giá trị (tỷ) <SortIcon col="valueBn" />
                    </button>
                  </th>
                  <th className="py-2.5 pl-3 pr-5">Ghi chú & Bên giao dịch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {filteredTrades.map((t) => {
                  const priceCls = getPriceTypeColorClass(t);
                  const canJump = BOARD_SYMBOL_SET.has(t.symbol);
                  return (
                    <tr
                      key={t.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3 pl-5 pr-2 font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {t.time}
                      </td>
                      <td className="py-3 px-2 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          {canJump ? (
                            <button
                              type="button"
                              onClick={() => onSelectTickerForChart(t.symbol)}
                              title={`Xem biểu đồ & sổ lệnh ${t.symbol}`}
                              className="font-mono font-semibold text-[#0F4C81] dark:text-sky-400 hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                            >
                              {t.symbol}
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </button>
                          ) : (
                            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                              {t.symbol}
                            </span>
                          )}
                          <span className="text-[11px] text-slate-400 dark:text-slate-500">
                            {t.exchange}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {t.sector}
                        </div>
                      </td>
                      <td className={`py-3 px-2 text-right font-mono tabular-nums font-semibold whitespace-nowrap ${priceCls}`}>
                        {formatNumber(t.price, 2)}
                        <div className="text-[10.5px] font-sans font-normal opacity-85">
                          {t.priceType}
                        </div>
                      </td>
                      <td className={`py-3 px-2 text-right font-mono tabular-nums font-medium whitespace-nowrap ${priceCls}`}>
                        {formatSigned(t.changePercent, 2, '%')}
                      </td>
                      <td className="py-3 px-2 text-right font-mono tabular-nums text-slate-800 dark:text-slate-200 whitespace-nowrap">
                        {formatNumber(t.volume, 0)}
                      </td>
                      <td className="py-3 px-2 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                        {formatNumber(t.valueBn, 1)}
                      </td>
                      <td className="py-3 pl-3 pr-5 text-slate-600 dark:text-slate-300 min-w-[240px]">
                        <div>{t.buyerSellerNote}</div>
                        <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                          {t.isForeignRelated ? 'Có sự tham gia Khối ngoại' : 'Giao dịch Khối nội'}
                          {t.valueBn >= 100 ? ' · Lô lớn ≥ 100 tỷ' : ''}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
