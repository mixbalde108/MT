import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  ArrowUpRight,
  FileSpreadsheet,
  Info,
} from 'lucide-react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AnalysisSectorKey,
  PeerColumnDef,
  SECTOR_PEER_CONFIGS,
  SectorPeerConfig,
  SectorPeerRow,
} from '../data/companyAnalysisData';
import {
  formatBillions,
  formatNumber,
  formatSigned,
  getChangeTextClass,
} from '../utils/formatters';

interface SectorComparisonTabProps {
  selectedSectorKey: AnalysisSectorKey;
  onSelectSectorKey: (sectorKey: AnalysisSectorKey) => void;
  preselectedSymbol?: string | null;
  onOpenCompanyDeepDive: (symbol: string) => void;
  onOpenStockInBoard: (symbol: string) => void;
  isDark: boolean;
}

export const SectorComparisonTab: React.FC<SectorComparisonTabProps> = ({
  selectedSectorKey,
  onSelectSectorKey,
  preselectedSymbol,
  onOpenCompanyDeepDive,
  onOpenStockInBoard,
  isDark,
}) => {
  const sectorConfig: SectorPeerConfig = useMemo(() => {
    return (
      SECTOR_PEER_CONFIGS.find((s) => s.sectorKey === selectedSectorKey) ||
      SECTOR_PEER_CONFIGS[0]
    );
  }, [selectedSectorKey]);

  const [presetId, setPresetId] = useState<string>(sectorConfig.chartPresets[0].id);
  const [sortKey, setSortKey] = useState<string>('marketCapBn');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selectedPeers, setSelectedPeers] = useState<string[]>(() =>
    sectorConfig.peers.slice(0, 3).map((p) => p.symbol)
  );
  const [showGlossary, setShowGlossary] = useState<boolean>(false);

  // Sync presets and default selected peers when sector changes
  useEffect(() => {
    setPresetId(sectorConfig.chartPresets[0].id);
    setSortKey('marketCapBn');
    setSortDir('desc');

    const defaults = sectorConfig.peers.slice(0, 3).map((p) => p.symbol);
    if (
      preselectedSymbol &&
      sectorConfig.peers.some((p) => p.symbol === preselectedSymbol)
    ) {
      const merged = [
        preselectedSymbol,
        ...defaults.filter((s) => s !== preselectedSymbol),
      ].slice(0, 3);
      setSelectedPeers(merged);
    } else {
      setSelectedPeers(defaults);
    }
  }, [sectorConfig, preselectedSymbol]);

  const activePreset = useMemo(() => {
    return (
      sectorConfig.chartPresets.find((p) => p.id === presetId) ||
      sectorConfig.chartPresets[0]
    );
  }, [sectorConfig, presetId]);

  const colMap = useMemo(() => {
    const map: Record<string, PeerColumnDef> = {};
    sectorConfig.columns.forEach((c) => {
      map[c.key] = c;
    });
    return map;
  }, [sectorConfig]);

  const sortedPeers = useMemo(() => {
    const list = [...sectorConfig.peers];
    list.sort((a, b) => {
      let va = 0;
      let vb = 0;
      if (sortKey === 'marketCapBn') {
        va = a.marketCapBn;
        vb = b.marketCapBn;
      } else if (sortKey === 'price') {
        va = a.price;
        vb = b.price;
      } else if (sortKey === 'changePercent') {
        va = a.changePercent;
        vb = b.changePercent;
      } else {
        va = a.metrics[sortKey] ?? 0;
        vb = b.metrics[sortKey] ?? 0;
      }
      return sortDir === 'desc' ? vb - va : va - vb;
    });
    return list;
  }, [sectorConfig, sortKey, sortDir]);

  // Sector averages & best value per column
  const columnStats = useMemo(() => {
    const avg: Record<string, number> = {};
    const best: Record<string, number> = {};
    sectorConfig.columns.forEach((col) => {
      const vals = sectorConfig.peers.map((p) => p.metrics[col.key] ?? 0);
      avg[col.key] = vals.reduce((acc, v) => acc + v, 0) / Math.max(vals.length, 1);
      if (col.betterDirection === 'higher') {
        best[col.key] = Math.max(...vals);
      } else if (col.betterDirection === 'lower') {
        best[col.key] = Math.min(...vals);
      }
    });
    return { avg, best };
  }, [sectorConfig]);

  const headToHeadRows: SectorPeerRow[] = useMemo(() => {
    return selectedPeers
      .map((sym) => sectorConfig.peers.find((p) => p.symbol === sym))
      .filter((p): p is SectorPeerRow => Boolean(p));
  }, [selectedPeers, sectorConfig]);

  const chartData = useMemo(() => {
    return sectorConfig.peers.map((p) => ({
      symbol: p.symbol,
      name: p.name,
      valueA: p.metrics[activePreset.metricA] ?? 0,
      valueB: p.metrics[activePreset.metricB] ?? 0,
    }));
  }, [sectorConfig, activePreset]);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortKey(key);
      const col = colMap[key];
      setSortDir(col?.betterDirection === 'lower' ? 'asc' : 'desc');
    }
  };

  const togglePeerSelection = (symbol: string) => {
    setSelectedPeers((prev) => {
      if (prev.includes(symbol)) {
        if (prev.length <= 2) return prev; // keep at least 2 for side-by-side comparison
        return prev.filter((s) => s !== symbol);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), symbol];
      }
      return [...prev, symbol];
    });
  };

  const metricADef = colMap[activePreset.metricA];
  const metricBDef = colMap[activePreset.metricB];

  const axisTextColor = isDark ? '#94A3B8' : '#64748B';
  const gridColor = isDark ? '#1E293B' : '#E2E8F0';
  const tooltipBg = isDark ? '#0F172A' : '#FFFFFF';
  const tooltipBorder = isDark ? '#334155' : '#E2E8F0';

  const formatColValue = (col: PeerColumnDef, val: number) => {
    return `${formatNumber(val, col.decimals)}${col.unit}`;
  };

  const getMetricCellHighlight = (col: PeerColumnDef, val: number) => {
    if (col.betterDirection !== 'neutral' && columnStats.best[col.key] === val) {
      return 'font-semibold text-emerald-700 dark:text-emerald-400';
    }
    // Industry risk callouts
    if (col.key === 'npl' && val >= 2.5) {
      return 'font-semibold text-rose-700 dark:text-rose-400';
    }
    if (col.key === 'marginToEquity' && val >= 170) {
      return 'font-semibold text-amber-700 dark:text-amber-400';
    }
    if (col.key === 'netDebtToEq' && val >= 40) {
      return 'font-semibold text-amber-700 dark:text-amber-400';
    }
    return 'text-slate-700 dark:text-slate-300';
  };

  return (
    <div className="space-y-6">
      {/* Sector Selector Bar */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-md overflow-x-auto">
            {SECTOR_PEER_CONFIGS.map((sec) => {
              const active = sec.sectorKey === sectorConfig.sectorKey;
              return (
                <button
                  key={sec.sectorKey}
                  type="button"
                  onClick={() => onSelectSectorKey(sec.sectorKey)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F4C81] text-white dark:bg-sky-600'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {sec.label} ({sec.peers.length})
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowGlossary((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <Info className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{showGlossary ? 'Ẩn giải thích chỉ số' : 'Giải thích chỉ số ngành'}</span>
          </button>
        </div>

        <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <strong className="font-semibold text-slate-900 dark:text-slate-100">
            Khung so sánh ngành {sectorConfig.label}:{' '}
          </strong>
          {sectorConfig.analystFramework}
        </div>

        {showGlossary && (
          <div className="border-t border-slate-200 dark:border-slate-800 pt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {sectorConfig.columns.map((col) => (
              <div key={col.key} className="text-xs space-y-0.5">
                <div className="font-semibold text-slate-900 dark:text-slate-100">
                  {col.label}
                </div>
                <div className="text-slate-500 dark:text-slate-400 leading-relaxed">
                  {col.description}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Visual Peer Comparison Chart */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Biểu đồ đối chiếu đặc thù ngành {sectorConfig.label}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {activePreset.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-md overflow-x-auto">
            {sectorConfig.chartPresets.map((preset) => {
              const active = preset.id === activePreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setPresetId(preset.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="symbol"
                tick={{ fontSize: 12, fill: axisTextColor, fontWeight: 600 }}
                axisLine={{ stroke: gridColor }}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                tick={{ fontSize: 11, fill: axisTextColor }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${formatNumber(v, metricADef?.decimals === 0 ? 0 : 1)}`}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fontSize: 11, fill: axisTextColor }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${formatNumber(v, metricBDef?.decimals === 0 ? 0 : 1)}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: tooltipBg,
                  borderColor: tooltipBorder,
                  borderRadius: '6px',
                  fontSize: '12px',
                }}
                formatter={(val: unknown, name: unknown) => {
                  const num = Number(val);
                  const strName = String(name);
                  if (metricADef && strName === metricADef.label) {
                    return [formatColValue(metricADef, num), strName];
                  }
                  if (metricBDef && strName === metricBDef.label) {
                    return [formatColValue(metricBDef, num), strName];
                  }
                  return [String(num), strName];
                }}
              />
              <Bar
                yAxisId="left"
                dataKey="valueA"
                name={metricADef?.label || 'Chỉ số 1'}
                fill={isDark ? '#38BDF8' : '#0F4C81'}
                radius={[3, 3, 0, 0]}
                maxBarSize={36}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="valueB"
                name={metricBDef?.label || 'Chỉ số 2'}
                stroke="#D97706"
                strokeWidth={2.5}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-2.5 rounded-xs inline-block"
              style={{ backgroundColor: isDark ? '#38BDF8' : '#0F4C81' }}
              aria-hidden="true"
            />
            <span>Trục trái (Cột): {metricADef?.label}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-0.5 bg-amber-600 inline-block" aria-hidden="true" />
            <span>Trục phải (Đường): {metricBDef?.label}</span>
          </div>
        </div>
      </section>

      {/* Sortable Industry Peer Table */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Bảng so sánh chỉ số ngành {sectorConfig.label}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Bấm tiêu đề cột để xếp hạng · Tích chọn 2–4 mã để đối chiếu trực diện bên dưới · Giá trị màu xanh là dẫn đầu nhóm
            </p>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
            Đang chọn so sánh:{' '}
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
              {selectedPeers.join(' · ')}
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950/70 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <th className="py-3 pl-4 pr-2 text-center font-medium w-10">Chọn</th>
                <th className="py-3 px-3 text-left font-medium min-w-[140px]">Doanh nghiệp</th>
                <th className="py-3 px-3 text-right font-medium whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => handleSort('marketCapBn')}
                    className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
                  >
                    <span>Vốn hóa</span>
                    <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
                {sectorConfig.columns.map((col) => (
                  <th
                    key={col.key}
                    title={col.description}
                    className="py-3 px-3 text-right font-medium whitespace-nowrap"
                  >
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className={`inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer ${
                        sortKey === col.key ? 'text-[#0F4C81] dark:text-sky-400 font-semibold' : ''
                      }`}
                    >
                      <span>{col.shortLabel}</span>
                      <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </th>
                ))}
                <th className="py-3 pl-3 pr-4 text-right font-medium whitespace-nowrap">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {sortedPeers.map((peer) => {
                const isChecked = selectedPeers.includes(peer.symbol);
                return (
                  <tr
                    key={peer.symbol}
                    className={`transition-colors ${
                      isChecked
                        ? 'bg-[#0F4C81]/[0.04] dark:bg-sky-500/[0.06]'
                        : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/35'
                    }`}
                  >
                    <td className="py-3 pl-4 pr-2 text-center">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => togglePeerSelection(peer.symbol)}
                        aria-label={`Chọn ${peer.symbol} để so sánh trực diện`}
                        className="w-3.5 h-3.5 rounded-xs accent-[#0F4C81] dark:accent-sky-500 cursor-pointer"
                      />
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-baseline gap-2">
                        {peer.hasDeepProfile ? (
                          <button
                            type="button"
                            onClick={() => onOpenCompanyDeepDive(peer.symbol)}
                            className="font-mono font-bold text-[#0F4C81] dark:text-sky-400 hover:underline cursor-pointer"
                          >
                            {peer.symbol}
                          </button>
                        ) : (
                          <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                            {peer.symbol}
                          </span>
                        )}
                        <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                          {formatNumber(peer.price, 1)}
                        </span>
                        <span
                          className={`font-mono tabular-nums text-[11px] ${getChangeTextClass(
                            peer.changePercent
                          )}`}
                        >
                          {formatSigned(peer.changePercent, 1, '%')}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[170px]">
                        {peer.name}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {formatBillions(peer.marketCapBn)}
                    </td>
                    {sectorConfig.columns.map((col) => {
                      const val = peer.metrics[col.key] ?? 0;
                      return (
                        <td
                          key={`${peer.symbol}-${col.key}`}
                          className={`py-3 px-3 text-right font-mono tabular-nums whitespace-nowrap ${getMetricCellHighlight(
                            col,
                            val
                          )}`}
                        >
                          {formatColValue(col, val)}
                        </td>
                      );
                    })}
                    <td className="py-3 pl-3 pr-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        {peer.hasDeepProfile && (
                          <button
                            type="button"
                            onClick={() => onOpenCompanyDeepDive(peer.symbol)}
                            title={`Mở Báo cáo tài chính chi tiết của ${peer.symbol}`}
                            className="inline-flex items-center gap-1 text-[#0F4C81] dark:text-sky-400 hover:underline font-medium cursor-pointer"
                          >
                            <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>BCTC</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenStockInBoard(peer.symbol)}
                          title={`Mở bảng giá & đồ thị ${peer.symbol}`}
                          className="inline-flex items-center gap-0.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
                        >
                          <span>Đồ thị</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {/* Sector Average Summary Row */}
              <tr className="bg-slate-50 dark:bg-slate-950/80 font-semibold border-t border-slate-200 dark:border-slate-700">
                <td className="py-3 pl-4 pr-2 text-center text-slate-400">—</td>
                <td className="py-3 px-3 text-slate-900 dark:text-slate-100">
                  Trung bình nhóm {sectorConfig.label}
                </td>
                <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                  {formatBillions(
                    sectorConfig.peers.reduce((acc, p) => acc + p.marketCapBn, 0) /
                      sectorConfig.peers.length
                  )}
                </td>
                {sectorConfig.columns.map((col) => (
                  <td
                    key={`avg-${col.key}`}
                    className="py-3 px-3 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100 whitespace-nowrap"
                  >
                    {formatColValue(col, columnStats.avg[col.key] ?? 0)}
                  </td>
                ))}
                <td className="py-3 pl-3 pr-4 text-right text-slate-400">—</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Head-to-Head Side-by-Side Comparison + Deals / Catalysts */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Đối chiếu trực diện & Deal riêng của từng mã ({headToHeadRows.map((r) => r.symbol).join(' vs ')})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              So sánh từng chỉ số cốt lõi cùng câu chuyện tăng trưởng / thương vụ (deal) đặc thù của các doanh nghiệp đang chọn
            </p>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Tối đa 4 mã cùng lúc
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950/70 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <th className="py-3 pl-5 pr-4 text-left font-medium w-56">
                  Tiêu chí đối chiếu
                </th>
                {headToHeadRows.map((peer) => (
                  <th key={peer.symbol} className="py-3 px-4 text-left font-medium min-w-[180px]">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                        {peer.symbol}
                      </span>
                      <span className="font-normal text-slate-500 dark:text-slate-400 truncate">
                        {peer.name}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {/* Row 1: Deal & Catalyst Highlight */}
              <tr className="bg-slate-50/50 dark:bg-slate-800/25">
                <td className="py-3.5 pl-5 pr-4 font-semibold text-slate-900 dark:text-slate-100 align-top">
                  Deal & Câu chuyện nổi bật
                </td>
                {headToHeadRows.map((peer) => (
                  <td
                    key={`deal-${peer.symbol}`}
                    className="py-3.5 px-4 text-slate-700 dark:text-slate-200 leading-relaxed align-top"
                  >
                    {peer.dealHighlight}
                  </td>
                ))}
              </tr>

              {/* Row 2..N: Industry KPIs */}
              {sectorConfig.columns.map((col) => {
                const vals = headToHeadRows.map((p) => p.metrics[col.key] ?? 0);
                const winningVal =
                  col.betterDirection === 'higher'
                    ? Math.max(...vals)
                    : col.betterDirection === 'lower'
                    ? Math.min(...vals)
                    : null;

                return (
                  <tr
                    key={`h2h-${col.key}`}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-800/25"
                  >
                    <td className="py-2.5 pl-5 pr-4 font-medium text-slate-700 dark:text-slate-300">
                      {col.label}
                    </td>
                    {headToHeadRows.map((peer) => {
                      const val = peer.metrics[col.key] ?? 0;
                      const isWinner = winningVal !== null && val === winningVal;
                      return (
                        <td
                          key={`h2h-${col.key}-${peer.symbol}`}
                          className="py-2.5 px-4 font-mono tabular-nums"
                        >
                          <span
                            className={
                              isWinner
                                ? 'font-bold text-emerald-700 dark:text-emerald-400'
                                : 'text-slate-800 dark:text-slate-200'
                            }
                          >
                            {formatColValue(col, val)}
                          </span>
                          {isWinner && (
                            <span className="ml-2 font-sans text-[11px] text-emerald-700 dark:text-emerald-400">
                              · Tốt nhất
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
