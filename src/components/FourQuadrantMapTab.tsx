import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Eye, EyeOff, FileSpreadsheet, Pause, Play, RotateCcw } from 'lucide-react';
import { PHASE_META, SECTORS_DATA, SectorData } from '../data/marketData';
import { QUADRANT_STOCK_METRICS, QuadrantStockMetric } from '../data/flowRotationData';
import { COMPANY_DEEP_PROFILES } from '../data/companyAnalysisData';
import { formatNumber, formatSigned, getChangeTextClass } from '../utils/formatters';

type QuadrantMode = 'pb_roe' | 'pe_growth' | 'rrg';

interface FourQuadrantMapTabProps {
  scope?: 'valuation' | 'rrg';
  highlightedSectorId?: string | null;
  onHighlightSector?: (sectorId: string | null) => void;
  onInspectSectorChain?: (sectorId: string) => void;
  onOpenStockInBoard: (symbol: string) => void;
  onOpenCompanyDeepDive?: (symbol: string) => void;
  isDark: boolean;
}

const WEEK_LABELS = ['T-6', 'T-5', 'T-4', 'T-3', 'T-2', 'T-1', 'Nay'];

export const FourQuadrantMapTab: React.FC<FourQuadrantMapTabProps> = ({
  scope = 'valuation',
  highlightedSectorId = null,
  onHighlightSector = () => {},
  onInspectSectorChain = () => {},
  onOpenStockInBoard,
  onOpenCompanyDeepDive,
  isDark,
}) => {
  const [mode, setMode] = useState<QuadrantMode>(scope === 'rrg' ? 'rrg' : 'pb_roe');
  const [sectorFilter, setSectorFilter] = useState<string>('all');
  const [selectedStockSymbol, setSelectedStockSymbol] = useState<string>('TCB');
  const [hoveredStockSymbol, setHoveredStockSymbol] = useState<string | null>(null);

  useEffect(() => {
    setMode(scope === 'rrg' ? 'rrg' : 'pb_roe');
  }, [scope]);

  // RRG state
  const [tailLength, setTailLength] = useState<3 | 5 | 7>(5);
  const [stepIndex, setStepIndex] = useState<number>(6);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hiddenIds, setHiddenIds] = useState<Record<string, boolean>>({});
  const [hoveredSectorId, setHoveredSectorId] = useState<string | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= 6) {
          setIsPlaying(false);
          return 6;
        }
        return prev + 1;
      });
    }, 900);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (stepIndex >= 6) setStepIndex(1);
    setIsPlaying(true);
  };

  const uniqueStockSectors = useMemo(
    () => Array.from(new Set(QUADRANT_STOCK_METRICS.map((s) => s.sector))),
    []
  );

  const filteredStocks = useMemo(() => {
    if (sectorFilter === 'all') return QUADRANT_STOCK_METRICS;
    return QUADRANT_STOCK_METRICS.filter((s) => s.sector === sectorFilter);
  }, [sectorFilter]);

  const activeStock: QuadrantStockMetric =
    QUADRANT_STOCK_METRICS.find(
      (s) => s.symbol === (hoveredStockSymbol || selectedStockSymbol)
    ) || QUADRANT_STOCK_METRICS[0];

  // Stock Quadrant Geometry (Shared SVG)
  const svgW = 700;
  const svgH = 440;
  const pad = { top: 32, right: 32, bottom: 44, left: 56 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  // Axis config for pb_roe vs pe_growth
  const cfg =
    mode === 'pb_roe'
      ? {
          xMin: 0.7,
          xMax: 3.7,
          xMid: 1.8,
          yMin: 4,
          yMax: 30,
          yMid: 15,
          xTicks: [1.0, 1.5, 1.8, 2.5, 3.0, 3.5],
          yTicks: [5, 10, 15, 20, 25, 30],
          xLabel: 'Định giá P/B (lần) — Trung vị 1,8x',
          yLabel: 'Hiệu quả sinh lời ROE (%) — Trung vị 15%',
          qTopLeft: 'Rẻ & Chất lượng (ROE cao · P/B thấp)',
          qTopRight: 'Chất lượng Định giá cao (ROE cao · P/B cao)',
          qBottomLeft: 'Giá trị Chờ hồi phục (ROE thấp · P/B thấp)',
          qBottomRight: 'Định giá cao / Thận trọng (ROE thấp · P/B cao)',
          getX: (s: QuadrantStockMetric) => s.pb,
          getY: (s: QuadrantStockMetric) => s.roe,
        }
      : {
          xMin: 5,
          xMax: 28,
          xMid: 14.5,
          yMin: -12,
          yMax: 44,
          yMid: 15,
          xTicks: [6, 10, 14.5, 18, 22, 26],
          yTicks: [-10, 0, 15, 25, 35, 42],
          xLabel: 'Định giá P/E (lần) — Trung vị 14,5x',
          yLabel: 'Tăng trưởng LNST YoY (%) — Trung vị 15%',
          qTopLeft: 'Tăng trưởng Giá rẻ (PEG hấp dẫn)',
          qTopRight: 'Tăng trưởng Định giá cao',
          qBottomLeft: 'Giá trị Tăng trưởng chậm',
          qBottomRight: 'Định giá cao · Tăng trưởng yếu',
          getX: (s: QuadrantStockMetric) => s.pe,
          getY: (s: QuadrantStockMetric) => s.profitGrowthYoY,
        };

  const toStockX = (val: number) =>
    pad.left + ((val - cfg.xMin) / (cfg.xMax - cfg.xMin)) * plotW;
  const toStockY = (val: number) =>
    pad.top + ((cfg.yMax - val) / (cfg.yMax - cfg.yMin)) * plotH;

  const midX = toStockX(cfg.xMid);
  const midY = toStockY(cfg.yMid);

  const classifyStockQuadrant = (s: QuadrantStockMetric) => {
    const x = cfg.getX(s);
    const y = cfg.getY(s);
    if (x < cfg.xMid && y >= cfg.yMid) {
      return {
        label: mode === 'pb_roe' ? 'Rẻ & Chất lượng' : 'Tăng trưởng giá rẻ',
        cls: 'text-emerald-700 dark:text-emerald-400',
      };
    }
    if (x >= cfg.xMid && y >= cfg.yMid) {
      return {
        label: mode === 'pb_roe' ? 'Đầu ngành định giá cao' : 'Tăng trưởng P/E cao',
        cls: 'text-sky-700 dark:text-sky-400',
      };
    }
    if (x < cfg.xMid && y < cfg.yMid) {
      return {
        label: mode === 'pb_roe' ? 'Giá trị chờ hồi phục' : 'Giá trị tăng chậm',
        cls: 'text-amber-700 dark:text-amber-400',
      };
    }
    return {
      label: 'Định giá cao / Thận trọng',
      cls: 'text-rose-700 dark:text-rose-400',
    };
  };

  // RRG geometry
  const rrgXMin = 95.5;
  const rrgXMax = 105.5;
  const rrgYMin = 97.5;
  const rrgYMax = 103.5;
  const toRrgX = (v: number) => pad.left + ((v - rrgXMin) / (rrgXMax - rrgXMin)) * plotW;
  const toRrgY = (v: number) => pad.top + ((rrgYMax - v) / (rrgYMax - rrgYMin)) * plotH;
  const rrgCx = toRrgX(100);
  const rrgCy = toRrgY(100);

  const activeFocusSectorId = hoveredSectorId || highlightedSectorId;
  const focusedSector: SectorData | null = useMemo(() => {
    if (!activeFocusSectorId) return null;
    return SECTORS_DATA.find((s) => s.id === activeFocusSectorId) || null;
  }, [activeFocusSectorId]);
  const visibleRrgSectors = SECTORS_DATA.filter((s) => !hiddenIds[s.id]);

  return (
    <div className="space-y-6">
      {/* Top Axis Metric Selector Bar */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {scope === 'valuation' ? (
            <>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                Bộ chỉ số định giá 4 góc:
              </span>
              <div
                className="inline-flex flex-wrap items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-md gap-1"
                role="group"
                aria-label="Chọn cặp chỉ số định giá bản đồ 4 góc"
              >
                {(
                  [
                    { id: 'pb_roe', label: 'P/B vs ROE' },
                    { id: 'pe_growth', label: 'P/E vs Tăng trưởng LNST' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMode(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      mode === opt.id
                        ? 'bg-white dark:bg-slate-900 text-[#0F4C81] dark:text-sky-400 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Bản đồ 4 góc Luân chuyển Nhóm ngành (RRG)
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Theo dõi quỹ đạo dòng tiền dịch chuyển qua 4 pha: Hồi phục → Dẫn dắt → Suy yếu → Tụt hậu
              </div>
            </div>
          )}
        </div>

        {mode !== 'rrg' ? (
          <div className="flex items-center gap-2">
            <label
              htmlFor="quad-sector-filter"
              className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap"
            >
              Lọc ngành:
            </label>
            <select
              id="quad-sector-filter"
              value={sectorFilter}
              onChange={(e) => setSectorFilter(e.target.value)}
              className="px-3 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              <option value="all">Tất cả ngành ({QUADRANT_STOCK_METRICS.length} mã)</option>
              {uniqueStockSectors.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-md">
              {([3, 5, 7] as const).map((len) => (
                <button
                  key={len}
                  type="button"
                  onClick={() => setTailLength(len)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tailLength === len
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {len} tuần
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Tạm dừng' : 'Chạy luân chuyển'}
            </button>
            {stepIndex < 6 && (
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIndex(6);
                }}
                aria-label="Về hiện tại"
                className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </section>

      {mode !== 'rrg' ? (
        /* STOCK 4-QUADRANT MAP (P/B vs ROE OR P/E vs Profit Growth) */
        <>
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
            {/* Interactive 4-Quadrant Scatter SVG */}
            <div className="xl:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {mode === 'pb_roe'
                      ? 'Bản đồ 4 góc Cổ phiếu: Định giá P/B vs Hiệu quả ROE'
                      : 'Bản đồ 4 góc Cổ phiếu: Định giá P/E vs Tăng trưởng LNST YoY'}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Di chuột hoặc bấm trực tiếp vào từng cổ phiếu để xem toàn bộ chỉ số đo định giá & hiệu quả sinh lời
                  </p>
                </div>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {filteredStocks.length} cổ phiếu
                </span>
              </div>

              <div className="mt-3 w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${svgW} ${svgH}`}
                  className="w-full h-auto min-w-[540px] select-none"
                  role="img"
                  aria-label="Bản đồ 4 góc định giá và hiệu quả cổ phiếu"
                >
                  {/* 4 Subtle Quadrant Background Fills */}
                  {/* Top-Left (BEST: Cheap + High Quality / High Growth) */}
                  <rect
                    x={pad.left}
                    y={pad.top}
                    width={midX - pad.left}
                    height={midY - pad.top}
                    fill={isDark ? 'rgba(34, 197, 94, 0.08)' : 'rgba(21, 128, 61, 0.06)'}
                  />
                  {/* Top-Right (High Quality / High Valuation) */}
                  <rect
                    x={midX}
                    y={pad.top}
                    width={pad.left + plotW - midX}
                    height={midY - pad.top}
                    fill={isDark ? 'rgba(14, 165, 233, 0.06)' : 'rgba(2, 132, 199, 0.045)'}
                  />
                  {/* Bottom-Left (Deep Value / Turnaround) */}
                  <rect
                    x={pad.left}
                    y={midY}
                    width={midX - pad.left}
                    height={pad.top + plotH - midY}
                    fill={isDark ? 'rgba(245, 158, 11, 0.06)' : 'rgba(217, 119, 6, 0.045)'}
                  />
                  {/* Bottom-Right (Expensive / Low ROE or Low Growth) */}
                  <rect
                    x={midX}
                    y={midY}
                    width={pad.left + plotW - midX}
                    height={pad.top + plotH - midY}
                    fill={isDark ? 'rgba(244, 63, 94, 0.06)' : 'rgba(220, 38, 38, 0.045)'}
                  />

                  {/* Grid X */}
                  {cfg.xTicks.map((xv) => (
                    <g key={`sx-${xv}`}>
                      <line
                        x1={toStockX(xv)}
                        y1={pad.top}
                        x2={toStockX(xv)}
                        y2={pad.top + plotH}
                        stroke={
                          xv === cfg.xMid
                            ? isDark
                              ? '#64748B'
                              : '#94A3B8'
                            : isDark
                              ? '#1E293B'
                              : '#E2E8F0'
                        }
                        strokeWidth={xv === cfg.xMid ? 1.5 : 1}
                        strokeDasharray={xv === cfg.xMid ? undefined : '3 3'}
                      />
                      <text
                        x={toStockX(xv)}
                        y={pad.top + plotH + 17}
                        textAnchor="middle"
                        fontSize="10.5"
                        fill={isDark ? '#94A3B8' : '#64748B'}
                        className="font-mono"
                      >
                        {xv}x
                      </text>
                    </g>
                  ))}

                  {/* Grid Y */}
                  {cfg.yTicks.map((yv) => (
                    <g key={`sy-${yv}`}>
                      <line
                        x1={pad.left}
                        y1={toStockY(yv)}
                        x2={pad.left + plotW}
                        y2={toStockY(yv)}
                        stroke={
                          yv === cfg.yMid
                            ? isDark
                              ? '#64748B'
                              : '#94A3B8'
                            : isDark
                              ? '#1E293B'
                              : '#E2E8F0'
                        }
                        strokeWidth={yv === cfg.yMid ? 1.5 : 1}
                        strokeDasharray={yv === cfg.yMid ? undefined : '3 3'}
                      />
                      <text
                        x={pad.left - 8}
                        y={toStockY(yv) + 3.5}
                        textAnchor="end"
                        fontSize="10.5"
                        fill={isDark ? '#94A3B8' : '#64748B'}
                        className="font-mono"
                      >
                        {yv}%
                      </text>
                    </g>
                  ))}

                  {/* Plot Border */}
                  <rect
                    x={pad.left}
                    y={pad.top}
                    width={plotW}
                    height={plotH}
                    fill="none"
                    stroke={isDark ? '#334155' : '#CBD5E1'}
                    strokeWidth="1"
                  />

                  {/* Quadrant Corner Labels */}
                  <text
                    x={pad.left + 10}
                    y={pad.top + 18}
                    fontSize="11"
                    fontWeight="600"
                    fill={isDark ? '#4ADE80' : '#15803D'}
                  >
                    {cfg.qTopLeft}
                  </text>
                  <text
                    x={pad.left + plotW - 10}
                    y={pad.top + 18}
                    textAnchor="end"
                    fontSize="11"
                    fontWeight="600"
                    fill={isDark ? '#38BDF8' : '#0369A1'}
                  >
                    {cfg.qTopRight}
                  </text>
                  <text
                    x={pad.left + 10}
                    y={pad.top + plotH - 10}
                    fontSize="11"
                    fontWeight="600"
                    fill={isDark ? '#FBBF24' : '#B45309'}
                  >
                    {cfg.qBottomLeft}
                  </text>
                  <text
                    x={pad.left + plotW - 10}
                    y={pad.top + plotH - 10}
                    textAnchor="end"
                    fontSize="11"
                    fontWeight="600"
                    fill={isDark ? '#FB7185' : '#BE123C'}
                  >
                    {cfg.qBottomRight}
                  </text>

                  {/* Axis Titles */}
                  <text
                    x={pad.left + plotW / 2}
                    y={svgH - 6}
                    textAnchor="middle"
                    fontSize="11"
                    fill={isDark ? '#94A3B8' : '#64748B'}
                  >
                    {cfg.xLabel}
                  </text>
                  <text
                    x={14}
                    y={pad.top + plotH / 2}
                    textAnchor="middle"
                    fontSize="11"
                    fill={isDark ? '#94A3B8' : '#64748B'}
                    transform={`rotate(-90, 14, ${pad.top + plotH / 2})`}
                  >
                    {cfg.yLabel}
                  </text>

                  {/* Stock Scatter Points */}
                  {filteredStocks.map((s) => {
                    const cx = toStockX(
                      Math.max(cfg.xMin + 0.08, Math.min(cfg.xMax - 0.08, cfg.getX(s)))
                    );
                    const cy = toStockY(
                      Math.max(cfg.yMin + 1, Math.min(cfg.yMax - 1, cfg.getY(s)))
                    );
                    const isFocused = activeStock.symbol === s.symbol;
                    const radius = Math.min(9.5, Math.max(4.8, Math.sqrt(s.marketCapTrillion) * 0.42));

                    return (
                      <g
                        key={s.symbol}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredStockSymbol(s.symbol)}
                        onMouseLeave={() => setHoveredStockSymbol(null)}
                        onClick={() => setSelectedStockSymbol(s.symbol)}
                      >
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isFocused ? radius + 2.2 : radius}
                          fill={s.color}
                          fillOpacity={isFocused ? 1 : 0.82}
                          stroke={isFocused ? (isDark ? '#FFFFFF' : '#0F172A') : isDark ? '#0F172A' : '#FFFFFF'}
                          strokeWidth={isFocused ? 2.2 : 1.5}
                        />
                        <text
                          x={cx + radius + 4}
                          y={cy + 3.5}
                          fontSize={isFocused ? '11.5' : '10.5'}
                          fontWeight={isFocused ? '700' : '600'}
                          fill={isDark ? '#F1F5F9' : '#0F172A'}
                          className="font-mono"
                        >
                          {s.symbol}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Right Panel: Selected Stock Metric Inspector */}
            <div className="xl:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 flex flex-col justify-between">
              <div>
                <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-lg text-slate-900 dark:text-slate-50">
                        {activeStock.symbol}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {activeStock.sector}
                      </span>
                    </div>
                    <div className="text-sm text-slate-700 dark:text-slate-300">
                      {activeStock.name}
                    </div>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {formatNumber(activeStock.price, 2)}
                    </div>
                    <div
                      className={`text-xs font-semibold ${getChangeTextClass(
                        activeStock.changePercent
                      )}`}
                    >
                      {formatSigned(activeStock.changePercent, 2, '%')}
                    </div>
                  </div>
                </div>

                {/* Quadrant Classification */}
                <div className="mt-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Vị trí bản đồ 4 góc</div>
                  <div className={`mt-1 text-sm font-semibold ${classifyStockQuadrant(activeStock).cls}`}>
                    {classifyStockQuadrant(activeStock).label}
                  </div>
                </div>

                {/* Full Indicator Grid */}
                <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">P/B (Giá/Sổ sách)</div>
                    <div className="mt-1 font-mono tabular-nums text-base font-semibold text-slate-900 dark:text-slate-100">
                      {formatNumber(activeStock.pb, 2)}x
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {activeStock.pb < 1.8 ? 'Thấp hơn TB (1,8x)' : 'Cao hơn TB (1,8x)'}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">ROE (Sinh lời VCSH)</div>
                    <div className="mt-1 font-mono tabular-nums text-base font-semibold text-slate-900 dark:text-slate-100">
                      {formatNumber(activeStock.roe, 1)}%
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {activeStock.roe >= 15 ? 'Hiệu quả cao (≥15%)' : 'Dưới ngưỡng 15%'}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">P/E (Định giá LN)</div>
                    <div className="mt-1 font-mono tabular-nums text-base font-semibold text-slate-900 dark:text-slate-100">
                      {formatNumber(activeStock.pe, 1)}x
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">Tăng trưởng LNST</div>
                    <div
                      className={`mt-1 font-mono tabular-nums text-base font-semibold ${getChangeTextClass(
                        activeStock.profitGrowthYoY
                      )}`}
                    >
                      {formatSigned(activeStock.profitGrowthYoY, 1, '%')}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">EPS (VNĐ/CP)</div>
                    <div className="mt-1 font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {formatNumber(activeStock.eps, 0)} đ
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">Vốn hóa</div>
                    <div className="mt-1 font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {formatNumber(activeStock.marketCapTrillion, 1)} nghìn tỷ
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Góc trên trái (<strong className="text-emerald-700 dark:text-emerald-400">P/B thấp · ROE cao</strong>) thường hội tụ các doanh nghiệp hiệu quả cao nhưng định giá còn hấp dẫn để ưu tiên chọn lọc.
                </p>
                {onOpenCompanyDeepDive &&
                  COMPANY_DEEP_PROFILES.some((c) => c.symbol === activeStock.symbol) && (
                    <button
                      type="button"
                      onClick={() => onOpenCompanyDeepDive(activeStock.symbol)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-md bg-[#0F4C81] hover:bg-[#0B3B66] dark:bg-sky-600 dark:hover:bg-sky-500 text-white transition-colors cursor-pointer"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Mở Phân tích & BCTC {activeStock.symbol}</span>
                    </button>
                  )}
                <button
                  type="button"
                  onClick={() => onOpenStockInBoard(activeStock.symbol)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <span>Mở Bảng giá & Vẽ biểu đồ {activeStock.symbol}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          {/* Detailed Stock Metrics Table */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Bảng chỉ số đo chi tiết (P/B · ROE · P/E · Tăng trưởng LNST)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-medium">
                    <th className="py-3 pl-6 pr-3">Mã CP</th>
                    <th className="py-3 px-3">Ngành</th>
                    <th className="py-3 px-3 text-right">P/B</th>
                    <th className="py-3 px-3 text-right">ROE (%)</th>
                    <th className="py-3 px-3 text-right">P/E</th>
                    <th className="py-3 px-3 text-right">LNST YoY</th>
                    <th className="py-3 px-3 text-right">EPS</th>
                    <th className="py-3 pl-3 pr-6 text-right">Phân loại 4 góc</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {filteredStocks.map((s) => {
                    const q = classifyStockQuadrant(s);
                    const isSelected = activeStock.symbol === s.symbol;
                    return (
                      <tr
                        key={s.symbol}
                        onClick={() => setSelectedStockSymbol(s.symbol)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-sky-50/70 dark:bg-sky-950/30'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <td className="py-2.5 pl-6 pr-3 font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {s.symbol}
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400">{s.sector}</td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
                          {formatNumber(s.pb, 2)}x
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                          {formatNumber(s.roe, 1)}%
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                          {formatNumber(s.pe, 1)}x
                        </td>
                        <td
                          className={`py-2.5 px-3 text-right font-mono tabular-nums font-semibold ${getChangeTextClass(
                            s.profitGrowthYoY
                          )}`}
                        >
                          {formatSigned(s.profitGrowthYoY, 1, '%')}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">
                          {formatNumber(s.eps, 0)}
                        </td>
                        <td className={`py-2.5 pl-3 pr-6 text-right font-medium whitespace-nowrap ${q.cls}`}>
                          {q.label}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : (
        /* RRG 4-QUADRANT SECTOR ROTATION MAP */
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          <div className="xl:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Bản đồ 4 góc Nhóm ngành (RRG: RS-Ratio vs RS-Momentum)
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Đo sức mạnh tương đối và động lượng của 12 nhóm ngành so với VN-Index (tâm = 100)
                </p>
              </div>
              <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                Mốc: {WEEK_LABELS[stepIndex]}
              </span>
            </div>

            <div className="mt-3 min-h-[28px] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              {focusedSector ? (
                <div className="flex flex-wrap items-center gap-2 text-slate-800 dark:text-slate-200">
                  <span
                    className="w-2.5 h-2.5 rounded-xs inline-block shrink-0"
                    style={{ backgroundColor: focusedSector.color }}
                  />
                  <span className="font-semibold">{focusedSector.name}</span>
                  <span aria-hidden="true">·</span>
                  <span className={PHASE_META[focusedSector.phase].textClass}>
                    {PHASE_META[focusedSector.phase].label}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    RS {formatNumber(focusedSector.rrgTrail[stepIndex].rsRatio, 2)} · ĐL{' '}
                    {formatNumber(focusedSector.rrgTrail[stepIndex].rsMomentum, 2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInspectSectorChain(focusedSector.id)}
                    className="ml-1 text-[#0F4C81] dark:text-sky-400 font-medium hover:underline cursor-pointer"
                  >
                    Chuỗi ngành
                  </button>
                </div>
              ) : (
                <span>Di chuột hoặc bấm vào một nhóm ngành để xem quỹ đạo dịch chuyển</span>
              )}
            </div>

            <div className="mt-2 w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full h-auto min-w-[540px] select-none"
                role="img"
                aria-label="Biểu đồ 4 góc RRG nhóm ngành"
              >
                <rect
                  x={pad.left}
                  y={pad.top}
                  width={rrgCx - pad.left}
                  height={rrgCy - pad.top}
                  fill={isDark ? 'rgba(14, 165, 233, 0.06)' : 'rgba(2, 132, 199, 0.045)'}
                />
                <rect
                  x={rrgCx}
                  y={pad.top}
                  width={pad.left + plotW - rrgCx}
                  height={rrgCy - pad.top}
                  fill={isDark ? 'rgba(34, 197, 94, 0.07)' : 'rgba(21, 128, 61, 0.055)'}
                />
                <rect
                  x={pad.left}
                  y={rrgCy}
                  width={rrgCx - pad.left}
                  height={pad.top + plotH - rrgCy}
                  fill={isDark ? 'rgba(244, 63, 94, 0.06)' : 'rgba(220, 38, 38, 0.045)'}
                />
                <rect
                  x={rrgCx}
                  y={rrgCy}
                  width={pad.left + plotW - rrgCx}
                  height={pad.top + plotH - rrgCy}
                  fill={isDark ? 'rgba(245, 158, 11, 0.06)' : 'rgba(217, 119, 6, 0.045)'}
                />

                {[96, 98, 100, 102, 104].map((xVal) => (
                  <g key={`rx-${xVal}`}>
                    <line
                      x1={toRrgX(xVal)}
                      y1={pad.top}
                      x2={toRrgX(xVal)}
                      y2={pad.top + plotH}
                      stroke={xVal === 100 ? (isDark ? '#475569' : '#94A3B8') : isDark ? '#1E293B' : '#E2E8F0'}
                      strokeWidth={xVal === 100 ? 1.5 : 1}
                      strokeDasharray={xVal === 100 ? undefined : '3 3'}
                    />
                    <text
                      x={toRrgX(xVal)}
                      y={pad.top + plotH + 17}
                      textAnchor="middle"
                      fontSize="10.5"
                      fill={isDark ? '#94A3B8' : '#64748B'}
                      className="font-mono"
                    >
                      {xVal}
                    </text>
                  </g>
                ))}

                {[98, 99, 100, 101, 102, 103].map((yVal) => (
                  <g key={`ry-${yVal}`}>
                    <line
                      x1={pad.left}
                      y1={toRrgY(yVal)}
                      x2={pad.left + plotW}
                      y2={toRrgY(yVal)}
                      stroke={yVal === 100 ? (isDark ? '#475569' : '#94A3B8') : isDark ? '#1E293B' : '#E2E8F0'}
                      strokeWidth={yVal === 100 ? 1.5 : 1}
                      strokeDasharray={yVal === 100 ? undefined : '3 3'}
                    />
                    <text
                      x={pad.left - 10}
                      y={toRrgY(yVal) + 3.5}
                      textAnchor="end"
                      fontSize="10.5"
                      fill={isDark ? '#94A3B8' : '#64748B'}
                      className="font-mono"
                    >
                      {yVal}
                    </text>
                  </g>
                ))}

                <rect
                  x={pad.left}
                  y={pad.top}
                  width={plotW}
                  height={plotH}
                  fill="none"
                  stroke={isDark ? '#334155' : '#CBD5E1'}
                  strokeWidth="1"
                />

                <text x={pad.left + 12} y={pad.top + 20} fontSize="11.5" fontWeight="600" fill={isDark ? '#38BDF8' : '#0369A1'}>
                  Hồi phục (Improving)
                </text>
                <text x={pad.left + plotW - 12} y={pad.top + 20} textAnchor="end" fontSize="11.5" fontWeight="600" fill={isDark ? '#4ADE80' : '#15803D'}>
                  Dẫn dắt (Leading)
                </text>
                <text x={pad.left + 12} y={pad.top + plotH - 12} fontSize="11.5" fontWeight="600" fill={isDark ? '#FB7185' : '#BE123C'}>
                  Tụt hậu (Lagging)
                </text>
                <text x={pad.left + plotW - 12} y={pad.top + plotH - 12} textAnchor="end" fontSize="11.5" fontWeight="600" fill={isDark ? '#FBBF24' : '#B45309'}>
                  Suy yếu (Weakening)
                </text>

                <text x={pad.left + plotW / 2} y={svgH - 6} textAnchor="middle" fontSize="11" fill={isDark ? '#94A3B8' : '#64748B'}>
                  Sức mạnh tương đối vs VN-Index (RS-Ratio)
                </text>
                <text
                  x={14}
                  y={pad.top + plotH / 2}
                  textAnchor="middle"
                  fontSize="11"
                  fill={isDark ? '#94A3B8' : '#64748B'}
                  transform={`rotate(-90, 14, ${pad.top + plotH / 2})`}
                >
                  Động lượng (RS-Momentum)
                </text>

                {visibleRrgSectors.map((sector) => {
                  const startIdx = Math.max(0, stepIndex - tailLength + 1);
                  const slice = sector.rrgTrail.slice(startIdx, stepIndex + 1);
                  const isDimmed = activeFocusSectorId !== null && activeFocusSectorId !== sector.id;
                  const isActive = activeFocusSectorId === sector.id;
                  const pathPoints = slice
                    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${toRrgX(pt.rsRatio).toFixed(1)} ${toRrgY(pt.rsMomentum).toFixed(1)}`)
                    .join(' ');
                  const head = slice[slice.length - 1];
                  const hx = toRrgX(head.rsRatio);
                  const hy = toRrgY(head.rsMomentum);

                  return (
                    <g
                      key={sector.id}
                      opacity={isDimmed ? 0.2 : 1}
                      className="cursor-pointer transition-opacity duration-150"
                      onMouseEnter={() => setHoveredSectorId(sector.id)}
                      onMouseLeave={() => setHoveredSectorId(null)}
                      onClick={() => onHighlightSector(highlightedSectorId === sector.id ? null : sector.id)}
                    >
                      <path
                        d={pathPoints}
                        fill="none"
                        stroke={sector.color}
                        strokeWidth={isActive ? 2.8 : 1.9}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {slice.slice(0, -1).map((pt, i) => (
                        <circle
                          key={`${sector.id}-${pt.week}`}
                          cx={toRrgX(pt.rsRatio)}
                          cy={toRrgY(pt.rsMomentum)}
                          r={isActive ? 3 : 2.2}
                          fill={isDark ? '#0F172A' : '#FFFFFF'}
                          stroke={sector.color}
                          strokeWidth={1.5}
                          opacity={0.45 + (i / slice.length) * 0.45}
                        />
                      ))}
                      <circle cx={hx} cy={hy} r={isActive ? 6.5 : 5} fill={sector.color} stroke={isDark ? '#0F172A' : '#FFFFFF'} strokeWidth="2" />
                      <text x={hx + 9} y={hy + 4} fontSize={isActive ? '12' : '11'} fontWeight={isActive ? '700' : '600'} fill={isDark ? '#F1F5F9' : '#0F172A'}>
                        {sector.shortName}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
              <label htmlFor="rrg-slider" className="text-xs font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                Mốc thời gian:
              </label>
              <input
                id="rrg-slider"
                type="range"
                min={1}
                max={6}
                step={1}
                value={stepIndex}
                onChange={(e) => {
                  setIsPlaying(false);
                  setStepIndex(Number(e.target.value));
                }}
                className="w-full accent-[#0F4C81] dark:accent-sky-400 cursor-pointer"
              />
              <span className="font-mono tabular-nums text-xs font-semibold text-slate-900 dark:text-slate-100 w-10 text-right">
                {WEEK_LABELS[stepIndex]}
              </span>
            </div>
          </div>

          <div className="xl:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  12 Nhóm ngành trên RRG
                </h3>
                {Object.values(hiddenIds).some(Boolean) && (
                  <button
                    type="button"
                    onClick={() => setHiddenIds({})}
                    className="text-xs font-medium text-[#0F4C81] dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    Hiện tất cả
                  </button>
                )}
              </div>
              <div className="mt-2 divide-y divide-slate-100 dark:divide-slate-800/80">
                {SECTORS_DATA.map((sec) => {
                  const isHidden = !!hiddenIds[sec.id];
                  const pt = sec.rrgTrail[stepIndex];
                  return (
                    <div key={sec.id} className="py-2 flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => onHighlightSector(highlightedSectorId === sec.id ? null : sec.id)}
                        className={`flex items-center gap-2 min-w-0 cursor-pointer ${isHidden ? 'opacity-40' : ''}`}
                      >
                        <span className="w-2.5 h-2.5 rounded-xs shrink-0" style={{ backgroundColor: sec.color }} />
                        <span className="font-medium text-slate-900 dark:text-slate-100 truncate">{sec.shortName}</span>
                      </button>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className={PHASE_META[sec.phase].textClass}>{PHASE_META[sec.phase].label}</span>
                        <span className="font-mono tabular-nums text-slate-500 w-9 text-right">
                          {formatNumber(pt.rsRatio, 1)}
                        </span>
                        <button
                          type="button"
                          onClick={() => setHiddenIds((p) => ({ ...p, [sec.id]: !p[sec.id] }))}
                          aria-label={isHidden ? `Hiện ${sec.name}` : `Ẩn ${sec.name}`}
                          className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                        >
                          {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
