import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  COMMODITIES_DATA,
  MACRO_INDICATORS,
  VALUATION_HISTORY,
} from '../data/extendedData';
import { formatNumber, formatSigned, getChangeTextClass } from '../utils/formatters';

interface MacroValuationViewProps {
  onOpenCompanyAnalysis: (symbol: string) => void;
  onOpenValueChain: (chainId: string) => void;
  isDark: boolean;
}

const COMMODITY_CHAIN_MAP: Record<string, string> = {
  brent: 'oilgas',
  hrc: 'steel',
  urea: 'chem',
  gold: 'tech',
  rubber: 'ip',
  p4: 'chem',
};

export const MacroValuationView: React.FC<MacroValuationViewProps> = ({
  onOpenCompanyAnalysis,
  onOpenValueChain,
  isDark,
}) => {
  const [macroRegion, setMacroRegion] = useState<'all' | 'Việt Nam' | 'Quốc tế'>('all');
  const [valChartMode, setValChartMode] = useState<'pe' | 'yield'>('pe');

  const visibleMacro =
    macroRegion === 'all'
      ? MACRO_INDICATORS
      : MACRO_INDICATORS.filter((m) => m.region === macroRegion);

  const latestVal = VALUATION_HISTORY[VALUATION_HISTORY.length - 1];
  const gridColor = isDark ? '#1E293B' : '#E2E8F0';
  const axisTextColor = isDark ? '#94A3B8' : '#64748B';
  const tooltipBg = isDark ? '#0F172A' : '#FFFFFF';
  const tooltipBorder = isDark ? '#334155' : '#E2E8F0';

  const getTrendColor = (trend: 'positive' | 'neutral' | 'caution') => {
    if (trend === 'positive') return 'text-emerald-700 dark:text-emerald-400';
    if (trend === 'caution') return 'text-rose-700 dark:text-rose-400';
    return 'text-amber-700 dark:text-amber-400';
  };

  const equitySpread = latestVal.earningsYieldPct - latestVal.depositRatePct;

  return (
    <div className="space-y-6">
      {/* Section 1: Macro Indicators (Vietnam & Global) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Các chỉ số Vĩ mô cốt lõi
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Theo dõi tỷ giá, lãi suất, tăng trưởng tín dụng, PMI trong nước và biến số DXY / US10Y toàn cầu
            </p>
          </div>
          <div
            className="inline-flex items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-md self-start"
            role="group"
            aria-label="Lọc khu vực vĩ mô"
          >
            {(['all', 'Việt Nam', 'Quốc tế'] as const).map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setMacroRegion(region)}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  macroRegion === region
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {region === 'all' ? 'Tất cả' : region}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {visibleMacro.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="truncate">{item.region}</span>
                  <span className={`font-medium shrink-0 ${getTrendColor(item.trend)}`}>
                    {item.changeLabel}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {item.name}
                </div>
                <div className="mt-2 font-mono tabular-nums text-2xl font-semibold text-slate-900 dark:text-slate-50">
                  {item.value}
                </div>
              </div>
              <p className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Global & Local Commodities + Market-Wide Macro Allocation (VN-Index E/P vs Interest Rate) */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Global & Local Commodities Linked to VN Value Chains */}
        <div className="xl:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Giá Hàng hóa & Tác động tới Chuỗi giá trị Việt Nam
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Biến động hàng hóa đầu vào / đầu ra ảnh hưởng trực tiếp tới biên lợi nhuận từng khâu ngành
            </p>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-3 pl-6 pr-3">Hàng hóa</th>
                  <th className="py-3 px-3 text-right">Giá</th>
                  <th className="py-3 px-3 text-right">1N / 1Th</th>
                  <th className="py-3 px-3">Ngành tác động</th>
                  <th className="py-3 pl-3 pr-6 text-right">Mã & Chuỗi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
                {COMMODITIES_DATA.map((item) => {
                  const firstTicker = item.tickers.split(',')[0].trim();
                  const chainId = COMMODITY_CHAIN_MAP[item.id];
                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <td className="py-3 pl-6 pr-3">
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-slate-400 dark:text-slate-500">
                          {item.unit}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                        {formatNumber(item.price, item.decimals)}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                        <div className={getChangeTextClass(item.change1D)}>
                          {formatSigned(item.change1D, 2, '%')}
                        </div>
                        <div className={`text-[11px] font-semibold ${getChangeTextClass(item.change1M)}`}>
                          1Th {formatSigned(item.change1M, 2, '%')}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                        {item.vnSectorLink}
                      </td>
                      <td className="py-3 pl-3 pr-6 text-right whitespace-nowrap">
                        <div className="flex flex-col items-end gap-0.5">
                          <button
                            type="button"
                            onClick={() => onOpenCompanyAnalysis(firstTicker)}
                            className="font-mono font-medium text-[#0F4C81] dark:text-sky-400 hover:underline cursor-pointer"
                          >
                            {item.tickers}
                          </button>
                          {chainId && (
                            <button
                              type="button"
                              onClick={() => onOpenValueChain(chainId)}
                              className="inline-flex items-center gap-0.5 text-[11px] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
                            >
                              <span>Chuỗi giá trị</span>
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Market-Wide Macro Allocation Chart (VN-Index E/P vs Deposit Rate & P/E Band) */}
        <div className="xl:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Mặt bằng Định giá Toàn thị trường (VN-Index)
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  So sánh hấp dẫn kênh cổ phiếu với lãi suất tiền gửi 12 tháng
                </p>
              </div>
              <div
                className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-md self-start"
                role="group"
                aria-label="Chế độ biểu đồ định giá thị trường chung"
              >
                <button
                  type="button"
                  onClick={() => setValChartMode('yield')}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    valChartMode === 'yield'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  E/P vs Lãi suất
                </button>
                <button
                  type="button"
                  onClick={() => setValChartMode('pe')}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    valChartMode === 'pe'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  P/E vs TB 5 năm
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              {valChartMode === 'pe' ? (
                <>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-0.5 bg-[#0F4C81] dark:bg-sky-400 inline-block" />
                    P/E VN-Index ({formatNumber(latestVal.pe, 1)}x)
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-0.5 bg-amber-600 inline-block" />
                    Trung bình 5 năm (14,8x)
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-0.5 bg-emerald-600 inline-block" />
                    Earnings Yield E/P ({formatNumber(latestVal.earningsYieldPct, 2)}%)
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-0.5 bg-rose-600 inline-block" />
                    Lãi suất 12T ({formatNumber(latestVal.depositRatePct, 2)}%)
                  </span>
                </>
              )}
            </div>

            <div className="h-[260px] w-full mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={VALUATION_HISTORY}
                  margin={{ top: 10, right: 10, left: -16, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis
                    dataKey="period"
                    tick={{ fill: axisTextColor, fontSize: 11 }}
                    axisLine={{ stroke: gridColor }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={valChartMode === 'pe' ? [11, 16.5] : [3.5, 9]}
                    tick={{ fill: axisTextColor, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) =>
                      valChartMode === 'pe' ? `${v.toFixed(0)}x` : `${v.toFixed(0)}%`
                    }
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      borderColor: tooltipBorder,
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                    formatter={(value: unknown, name: unknown) => {
                      const num = Number(value);
                      if (name === 'pe') return [`${formatNumber(num, 2)}x`, 'P/E VN-Index'];
                      if (name === 'peAvg5Y') return [`${formatNumber(num, 2)}x`, 'TB 5 năm'];
                      if (name === 'earningsYieldPct')
                        return [`${formatNumber(num, 2)}%`, 'Earnings Yield (E/P)'];
                      return [`${formatNumber(num, 2)}%`, 'Lãi suất 12T'];
                    }}
                  />
                  {valChartMode === 'pe' ? (
                    <>
                      <ReferenceLine y={14.8} stroke="#D97706" strokeDasharray="4 4" />
                      <Line
                        type="monotone"
                        dataKey="pe"
                        stroke={isDark ? '#38BDF8' : '#0F4C81'}
                        strokeWidth={2.2}
                        dot={{ r: 2.5 }}
                      />
                    </>
                  ) : (
                    <>
                      <Line
                        type="monotone"
                        dataKey="earningsYieldPct"
                        stroke="#16A34A"
                        strokeWidth={2.2}
                        dot={{ r: 2.5 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="depositRatePct"
                        stroke="#DC2626"
                        strokeWidth={2}
                        strokeDasharray="4 3"
                        dot={false}
                      />
                    </>
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            <div className="flex items-center justify-between font-mono tabular-nums text-slate-800 dark:text-slate-200">
              <span>Chênh lệch E/P – Lãi suất 12T</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                +{formatNumber(equitySpread, 2)}%
              </span>
            </div>
            <p>
              Định giá toàn thị trường ở vùng chiết khấu so với trung bình 5 năm. Để lọc định giá từng cổ phiếu và ngành (P/B · ROE · P/E), chuyển sang mục <strong className="text-slate-700 dark:text-slate-200">Phân tích doanh nghiệp</strong>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
