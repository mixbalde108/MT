import React, { useState } from 'react';
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  INDEX_SERIES_BY_TIMEFRAME,
  MARKET_INDICES,
  MarketIndexSummary,
  SESSION_META,
  TOP_FOREIGN_FLOW,
  Timeframe,
  TIMEFRAME_LABELS,
} from '../data/marketData';
import {
  formatBillions,
  formatNumber,
  formatSigned,
  getChangeTextClass,
} from '../utils/formatters';

interface OverviewViewProps {
  timeframe: Timeframe;
  onTimeframeChange: (tf: Timeframe) => void;
  teamNote: string;
  onTeamNoteChange: (val: string) => void;
  onCopyTeamBrief: () => void;
  copiedBrief: boolean;
  onNavigateTab: (tab: 'overview' | 'sectors' | 'rotation' | 'vn30') => void;
  isDark: boolean;
}

function MiniSparkline({ data, isPositive }: { data: number[]; isPositive: boolean }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 92;
  const height = 32;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / range) * (height - 6) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={isPositive ? '#16A34A' : '#DC2626'}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  timeframe,
  onTimeframeChange,
  teamNote,
  onTeamNoteChange,
  onCopyTeamBrief,
  copiedBrief,
  onNavigateTab,
  isDark,
}) => {
  const [chartMode, setChartMode] = useState<'index' | 'compare'>('index');
  const series = INDEX_SERIES_BY_TIMEFRAME[timeframe];
  const vnIndex = MARKET_INDICES[0];
  const totalBreadth = vnIndex.advancers + vnIndex.unchanged + vnIndex.decliners;
  const advPct = (vnIndex.advancers / totalBreadth) * 100;
  const unchPct = (vnIndex.unchanged / totalBreadth) * 100;
  const decPct = (vnIndex.decliners / totalBreadth) * 100;

  const totalCash =
    SESSION_META.cashInflowAdvancersBn +
    SESSION_META.cashInflowUnchangedBn +
    SESSION_META.cashInflowDeclinersBn;
  const cashAdvPct = (SESSION_META.cashInflowAdvancersBn / totalCash) * 100;
  const cashDecPct = (SESSION_META.cashInflowDeclinersBn / totalCash) * 100;
  const liqVsAvgPct =
    ((SESSION_META.hoseTotalValueBn - SESSION_META.hoseAvg20DBn) / SESSION_META.hoseAvg20DBn) * 100;

  const foreignBuys = TOP_FOREIGN_FLOW.filter((item) => item.netValueBn > 0);
  const foreignSells = TOP_FOREIGN_FLOW.filter((item) => item.netValueBn < 0);
  const maxForeignAbs = Math.max(...TOP_FOREIGN_FLOW.map((i) => Math.abs(i.netValueBn)));

  const gridColor = isDark ? '#1E293B' : '#E2E8F0';
  const axisTextColor = isDark ? '#94A3B8' : '#64748B';
  const tooltipBg = isDark ? '#0F172A' : '#FFFFFF';
  const tooltipBorder = isDark ? '#334155' : '#E2E8F0';

  return (
    <div className="space-y-6">
      {/* 4-Column Index KPI Strip */}
      <section aria-label="Chỉ số thị trường chính">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {MARKET_INDICES.map((idx: MarketIndexSummary) => {
            const isPos = idx.change >= 0;
            return (
              <div
                key={idx.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 transition-colors hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                        {idx.name}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{idx.exchange}</span>
                    </div>
                    <div className="mt-2 font-mono tabular-nums text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                      {formatNumber(idx.value, 2)}
                    </div>
                    <div
                      className={`mt-1 flex items-center gap-1.5 font-mono tabular-nums text-xs font-medium ${getChangeTextClass(
                        idx.change
                      )}`}
                    >
                      {isPos ? (
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <ArrowDownRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{formatSigned(idx.change, 2)}</span>
                      <span>({formatSigned(idx.changePercent, 2, '%')})</span>
                    </div>
                  </div>
                  <MiniSparkline data={idx.sparkline} isPositive={isPos} />
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono tabular-nums">
                    GTGD {formatBillions(idx.valueBn)}
                  </span>
                  <div className="flex items-center gap-1.5 font-mono tabular-nums">
                    <span className="text-emerald-700 dark:text-emerald-400">
                      ↑{idx.advancers}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-700 dark:text-amber-400">{idx.unchanged}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-rose-700 dark:text-rose-400">↓{idx.decliners}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Primary Focal Chart: VN-Index & Liquidity / Relative Compare */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Diễn biến chỉ số & Thanh khoản HOSE
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {chartMode === 'index'
                ? 'Theo dõi điểm số VN-Index cùng giá trị giao dịch khớp lệnh (tỷ VNĐ)'
                : 'So sánh mức tăng trưởng tương đối (%) giữa VN-Index, VN30 và nhóm Midcap'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Mode Switcher */}
            <div
              className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-md"
              role="group"
              aria-label="Chế độ biểu đồ"
            >
              <button
                type="button"
                onClick={() => setChartMode('index')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  chartMode === 'index'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                VN-Index & Thanh khoản
              </button>
              <button
                type="button"
                onClick={() => setChartMode('compare')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  chartMode === 'compare'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                So sánh VN30 / Midcap
              </button>
            </div>

            {/* Timeframe Switcher */}
            <div
              className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-md"
              role="group"
              aria-label="Khung thời gian"
            >
              {(['1N', '1T', '1Th', '3Th'] as Timeframe[]).map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => onTimeframeChange(tf)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
        </div>

        {/* Chart Legend Inline */}
        <div className="mt-4 mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          {chartMode === 'index' ? (
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-0.5 bg-[#0F4C81] dark:bg-sky-400 inline-block" />
                VN-Index (điểm)
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-2.5 bg-slate-300 dark:bg-slate-700 inline-block rounded-xs" />
                Thanh khoản ({timeframe === '1N' ? 'tỷ / khung giờ' : 'tỷ / phiên'})
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-0.5 bg-[#0F4C81] dark:bg-sky-400 inline-block" />
                VN30 ({formatSigned(series[series.length - 1].vn30Pct, 2, '%')})
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-0.5 bg-emerald-600 inline-block" />
                VN-Index ({formatSigned(series[series.length - 1].vnIndexPct, 2, '%')})
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-0.5 bg-amber-600 inline-block" />
                VNMID ({formatSigned(series[series.length - 1].vnMidPct, 2, '%')})
              </span>
            </div>
          )}
          <span className="font-mono tabular-nums">
            Khung: {TIMEFRAME_LABELS[timeframe]}
          </span>
        </div>

        <div className="h-[310px] w-full mt-2">
          <ResponsiveContainer width="100%" height="100%">
            {chartMode === 'index' ? (
              <ComposedChart data={series} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="vniFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={isDark ? '#38BDF8' : '#0F4C81'} stopOpacity={0.18} />
                    <stop offset="100%" stopColor={isDark ? '#38BDF8' : '#0F4C81'} stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: axisTextColor, fontSize: 11 }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  domain={['auto', 'auto']}
                  tick={{ fill: axisTextColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => v.toFixed(0)}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: axisTextColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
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
                    if (name === 'vnIndex') return [formatNumber(num, 2) + ' điểm', 'VN-Index'];
                    return [formatNumber(num, 0) + ' tỷ VNĐ', 'Thanh khoản'];
                  }}
                />
                <Bar
                  yAxisId="right"
                  dataKey="valueBn"
                  fill={isDark ? '#334155' : '#CBD5E1'}
                  radius={[2, 2, 0, 0]}
                  barSize={timeframe === '1T' ? 36 : 20}
                />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="vnIndex"
                  stroke={isDark ? '#38BDF8' : '#0F4C81'}
                  strokeWidth={2.2}
                  fill="url(#vniFill)"
                  dot={{ r: 2.5, fill: isDark ? '#38BDF8' : '#0F4C81' }}
                  activeDot={{ r: 5 }}
                />
              </ComposedChart>
            ) : (
              <ComposedChart data={series} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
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
                    const num = Number(value);
                    const labelMap: Record<string, string> = {
                      vn30Pct: 'VN30',
                      vnIndexPct: 'VN-Index',
                      vnMidPct: 'Midcap (VNMID)',
                    };
                    return [formatSigned(num, 2, '%'), labelMap[String(name)] || String(name)];
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="vn30Pct"
                  stroke={isDark ? '#38BDF8' : '#0F4C81'}
                  strokeWidth={2.2}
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
                  strokeWidth={1.8}
                  strokeDasharray="4 3"
                  dot={{ r: 2 }}
                />
              </ComposedChart>
            )}
          </ResponsiveContainer>
        </div>
      </section>

      {/* Two-Column Breadth & Foreign Flow Row */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Market Breadth & Cash Distribution */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Độ rộng & Phân bổ dòng tiền HOSE
              </h2>
              <button
                type="button"
                onClick={() => onNavigateTab('rotation')}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0F4C81] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Xem luân chuyển
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Tỷ lệ số mã tăng/giảm và giá trị giao dịch tập trung theo chiều giá
            </p>

            {/* Breadth Bar */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-medium text-emerald-700 dark:text-emerald-400 font-mono tabular-nums">
                  Tăng: {vnIndex.advancers} ({vnIndex.ceiling} trần)
                </span>
                <span className="text-amber-700 dark:text-amber-400 font-mono tabular-nums">
                  Đứng: {vnIndex.unchanged}
                </span>
                <span className="font-medium text-rose-700 dark:text-rose-400 font-mono tabular-nums">
                  Giảm: {vnIndex.decliners} ({vnIndex.floor} sàn)
                </span>
              </div>
              <div className="h-3 w-full rounded-sm overflow-hidden flex bg-slate-100 dark:bg-slate-800">
                <div
                  style={{ width: `${advPct}%` }}
                  className="bg-emerald-600 dark:bg-emerald-500"
                  title={`Tăng: ${vnIndex.advancers} mã`}
                />
                <div
                  style={{ width: `${unchPct}%` }}
                  className="bg-amber-400 dark:bg-amber-500"
                  title={`Đứng giá: ${vnIndex.unchanged} mã`}
                />
                <div
                  style={{ width: `${decPct}%` }}
                  className="bg-rose-600 dark:bg-rose-500"
                  title={`Giảm: ${vnIndex.decliners} mã`}
                />
              </div>
            </div>

            {/* Cash Inflow Distribution */}
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Dòng tiền tăng</div>
                <div className="mt-1 font-mono tabular-nums text-lg font-semibold text-emerald-700 dark:text-emerald-400">
                  {formatBillions(SESSION_META.cashInflowAdvancersBn)}
                </div>
                <div className="mt-0.5 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {formatNumber(cashAdvPct, 1)}% tổng GTGD
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Dòng tiền giảm</div>
                <div className="mt-1 font-mono tabular-nums text-lg font-semibold text-rose-700 dark:text-rose-400">
                  {formatBillions(SESSION_META.cashInflowDeclinersBn)}
                </div>
                <div className="mt-0.5 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {formatNumber(cashDecPct, 1)}% tổng GTGD
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">So với TB 20 phiên</div>
                <div className="mt-1 font-mono tabular-nums text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {formatSigned(liqVsAvgPct, 1, '%')}
                </div>
                <div className="mt-0.5 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  TB: {formatBillions(SESSION_META.hoseAvg20DBn)}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Trạng thái độ rộng: Áp đảo bên mua (Tỷ lệ Tăng/Giảm = 2.16x)</span>
            <button
              type="button"
              onClick={() => onNavigateTab('vn30')}
              className="font-medium text-[#0F4C81] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mở Bảng giá & Vẽ biểu đồ
            </button>
          </div>
        </div>

        {/* Foreign Investor Flow */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Giao dịch Khối ngoại (HOSE)
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Top cổ phiếu mua ròng và bán ròng mạnh nhất phiên (tỷ VNĐ)
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-xs text-slate-500 dark:text-slate-400">Giá trị ròng</div>
              <div
                className={`font-mono tabular-nums text-base font-semibold ${getChangeTextClass(
                  SESSION_META.foreignNetTotalBn
                )}`}
              >
                {formatSigned(SESSION_META.foreignNetTotalBn, 1, ' tỷ')}
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Top Mua rong */}
            <div>
              <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400 pb-2 border-b border-slate-100 dark:border-slate-800">
                Top Mua ròng
              </div>
              <div className="mt-3 space-y-2.5">
                {foreignBuys.map((item) => {
                  const pct = (Math.abs(item.netValueBn) / maxForeignAbs) * 100;
                  return (
                    <div key={item.symbol} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {item.symbol}
                          </span>
                          <span className="text-slate-400 dark:text-slate-500 truncate">
                            {item.sector}
                          </span>
                        </div>
                        <span className="font-mono tabular-nums font-medium text-emerald-700 dark:text-emerald-400 shrink-0">
                          +{formatNumber(item.netValueBn, 1)}
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-xs overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 dark:bg-emerald-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top Ban rong */}
            <div>
              <div className="text-xs font-medium text-rose-700 dark:text-rose-400 pb-2 border-b border-slate-100 dark:border-slate-800">
                Top Bán ròng
              </div>
              <div className="mt-3 space-y-2.5">
                {foreignSells.map((item) => {
                  const pct = (Math.abs(item.netValueBn) / maxForeignAbs) * 100;
                  return (
                    <div key={item.symbol} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {item.symbol}
                          </span>
                          <span className="text-slate-400 dark:text-slate-500 truncate">
                            {item.sector}
                          </span>
                        </div>
                        <span className="font-mono tabular-nums font-medium text-rose-700 dark:text-rose-400 shrink-0">
                          {formatNumber(item.netValueBn, 1)}
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-xs overflow-hidden">
                        <div
                          className="h-full bg-rose-600 dark:bg-rose-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Sharing Summary Note */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Ghi chú nhanh gửi Team
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Tóm tắt góc nhìn cơ bản để chia sẻ nhanh với nhóm — tự động lưu trên trình duyệt của bạn
            </p>
          </div>
          <button
            type="button"
            onClick={onCopyTeamBrief}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedBrief ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                Đã sao chép bản tin
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Sao chép kèm số liệu phiên
              </>
            )}
          </button>
        </div>

        <textarea
          value={teamNote}
          onChange={(e) => onTeamNoteChange(e.target.value)}
          rows={3}
          aria-label="Ghi chú nhanh gửi nhóm"
          className="mt-4 w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0F4C81]/30 dark:focus:ring-sky-400/30 focus:border-[#0F4C81] dark:focus:border-sky-400"
        />
      </section>
    </div>
  );
};
