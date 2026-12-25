import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PHASE_META,
  RotationPhase,
  SECTORS_DATA,
  SESSION_META,
} from '../data/marketData';
import {
  INSTITUTIONAL_FLOW_SECTORS,
  TODAY_SECTOR_MONEY_FLOW,
  TodaySectorMoneyFlow,
} from '../data/extendedData';
import {
  DESK_FLOW_BY_HORIZON,
  DeskHorizon,
  TOP_MONEY_INFLOW_STOCKS,
  TOP_MONEY_OUTFLOW_STOCKS,
} from '../data/flowRotationData';
import { FourQuadrantMapTab } from './FourQuadrantMapTab';
import {
  formatBillions,
  formatNumber,
  formatSigned,
  getChangeTextClass,
} from '../utils/formatters';

interface RotationViewProps {
  highlightedSectorId: string | null;
  onHighlightSector: (sectorId: string | null) => void;
  onInspectSectorChain: (sectorId: string) => void;
  onOpenStockInBoard: (symbol: string) => void;
  isDark: boolean;
}

type FlowSubTab = 'stock_flow' | 'sector_rotation' | 'desks' | 'quadrant';

export const RotationView: React.FC<RotationViewProps> = ({
  highlightedSectorId,
  onHighlightSector,
  onInspectSectorChain,
  onOpenStockInBoard,
  isDark,
}) => {
  const [subTab, setSubTab] = useState<FlowSubTab>('stock_flow');
  const [selectedFlowSectorId, setSelectedFlowSectorId] = useState<string>('bank');
  const [deskHorizon, setDeskHorizon] = useState<DeskHorizon>('1P');

  const activeFlowSector: TodaySectorMoneyFlow =
    TODAY_SECTOR_MONEY_FLOW.find((s) => s.sectorId === selectedFlowSectorId) ||
    TODAY_SECTOR_MONEY_FLOW[0];

  const deskData = DESK_FLOW_BY_HORIZON[deskHorizon];
  const maxForeignAbs = useMemo(
    () =>
      Math.max(
        ...deskData.foreignTopBuys.map((i) => Math.abs(i.netValueBn)),
        ...deskData.foreignTopSells.map((i) => Math.abs(i.netValueBn)),
        1
      ),
    [deskData]
  );
  const maxPropAbs = useMemo(
    () =>
      Math.max(
        ...deskData.propTopBuys.map((i) => Math.abs(i.netValueBn)),
        ...deskData.propTopSells.map((i) => Math.abs(i.netValueBn)),
        1
      ),
    [deskData]
  );

  // Group 12 sectors by Rotation Phase for Tab 2
  const sectorsByPhase = useMemo(() => {
    const groups: Record<RotationPhase, typeof SECTORS_DATA> = {
      leading: [],
      improving: [],
      weakening: [],
      lagging: [],
    };
    SECTORS_DATA.forEach((s) => {
      groups[s.phase].push(s);
    });
    return groups;
  }, []);

  const totalCash =
    SESSION_META.cashInflowAdvancersBn +
    SESSION_META.cashInflowDeclinersBn +
    SESSION_META.cashInflowUnchangedBn;
  const inflowSharePct = (SESSION_META.cashInflowAdvancersBn / totalCash) * 100;
  const outflowSharePct = (SESSION_META.cashInflowDeclinersBn / totalCash) * 100;

  return (
    <div className="space-y-6">
      {/* Top 4-Tab Segmented Switcher */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div
          className="inline-flex flex-wrap items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg gap-1 self-start"
          role="tablist"
          aria-label="Các mục con Dòng tiền và Luân chuyển"
        >
          {(
            [
              { id: 'stock_flow', label: 'Dòng tiền cổ phiếu' },
              { id: 'sector_rotation', label: 'Luân chuyển ngành' },
              { id: 'desks', label: 'Khối ngoại & Tự doanh' },
              { id: 'quadrant', label: 'Bản đồ 4 góc RRG' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={subTab === t.id}
              onClick={() => setSubTab(t.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === t.id
                  ? 'bg-white dark:bg-slate-900 text-[#0F4C81] dark:text-sky-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
          {SESSION_META.dateLabel} · GTGD HOSE {formatBillions(SESSION_META.hoseTotalValueBn)}
        </span>
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: DÒNG TIỀN CỔ PHIẾU (VÀO CỔ PHIẾU NÀO / RA KHỎI CỔ PHIẾU NÀO)   */}
      {/* ===================================================================== */}
      {subTab === 'stock_flow' && (
        <div className="space-y-6">
          {/* Cash Flow Balance Strip */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Dòng tiền vào nhóm tăng giá
              </div>
              <div className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-emerald-700 dark:text-emerald-400">
                {formatBillions(SESSION_META.cashInflowAdvancersBn)}
              </div>
              <div className="mt-1.5 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                Chiếm {formatNumber(inflowSharePct, 1)}% tổng giá trị toàn sàn HOSE
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Dòng tiền rút ở nhóm giảm giá
              </div>
              <div className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-rose-700 dark:text-rose-400">
                {formatBillions(SESSION_META.cashInflowDeclinersBn)}
              </div>
              <div className="mt-1.5 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                Chiếm {formatNumber(outflowSharePct, 1)}% tổng giá trị toàn sàn HOSE
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Tâm điểm dòng tiền hôm nay
              </div>
              <div className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                Hút mạnh: <span className="font-mono text-emerald-700 dark:text-emerald-400">FPT, SSI, TCB, HPG, CTG</span>
              </div>
              <div className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                Rút ra: <span className="font-mono text-rose-700 dark:text-rose-400">VHM, VNM, VIC, DXG, VRE</span>
              </div>
            </div>
          </section>

          {/* 2-Column Direct Ranking: Dòng tiền VÀO vs Dòng tiền RA */}
          <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
            {/* TOP DÒNG TIỀN VÀO CỔ PHIẾU */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-emerald-700 dark:text-emerald-400">
                    Top Cổ phiếu Dòng tiền VÀO mạnh nhất
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Xếp theo dòng tiền chủ động ròng (tỷ VNĐ) · Bấm mã để xem biểu đồ & sổ lệnh
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-medium">
                      <th className="py-2.5 pl-6 pr-2">Mã CP</th>
                      <th className="py-2.5 px-2 text-right">Giá / %</th>
                      <th className="py-2.5 px-2 text-right">Tiền vào ròng</th>
                      <th className="py-2.5 px-2 text-right">KL vs TB20</th>
                      <th className="py-2.5 pl-2 pr-6 text-right">Mua CĐ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {TOP_MONEY_INFLOW_STOCKS.map((st) => (
                      <tr
                        key={st.symbol}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                      >
                        <td className="py-3 pl-6 pr-2">
                          <button
                            type="button"
                            onClick={() => onOpenStockInBoard(st.symbol)}
                            className="text-left group cursor-pointer"
                          >
                            <div className="font-mono font-semibold text-[#0F4C81] dark:text-sky-400 group-hover:underline">
                              {st.symbol}{' '}
                              <span className="font-sans font-normal text-[11px] text-slate-400">
                                · {st.sector}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[220px]">
                              {st.note}
                            </div>
                          </button>
                        </td>
                        <td className="py-3 px-2 text-right font-mono tabular-nums whitespace-nowrap">
                          <div className="font-semibold text-slate-900 dark:text-slate-100">
                            {formatNumber(st.price, 2)}
                          </div>
                          <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                            {formatSigned(st.changePercent, 2, '%')}
                          </div>
                        </td>
                        <td className="py-3 px-2 text-right font-mono tabular-nums whitespace-nowrap">
                          <div className="font-semibold text-emerald-700 dark:text-emerald-400">
                            +{formatNumber(st.netFlowBn, 1)} tỷ
                          </div>
                          <div className="text-[11px] text-slate-400">
                            GTGD {formatNumber(st.valueBn, 0)} tỷ
                          </div>
                        </td>
                        <td className="py-3 px-2 text-right font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
                          +{st.volVsAvgPct}%
                        </td>
                        <td className="py-3 pl-2 pr-6 text-right font-mono tabular-nums font-semibold text-slate-800 dark:text-slate-200">
                          {st.activeBuyPct}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* TOP DÒNG TIỀN RÚT RA KHỎI CỔ PHIẾU */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-rose-700 dark:text-rose-400">
                    Top Cổ phiếu Dòng tiền RÚT RA mạnh nhất
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Áp lực bán chủ động & rút vốn tổ chức hôm nay · Bấm mã để kiểm tra hỗ trợ
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-medium">
                      <th className="py-2.5 pl-6 pr-2">Mã CP</th>
                      <th className="py-2.5 px-2 text-right">Giá / %</th>
                      <th className="py-2.5 px-2 text-right">Tiền rút ròng</th>
                      <th className="py-2.5 px-2 text-right">Bán CĐ</th>
                      <th className="py-2.5 pl-2 pr-6 text-right">NN / TD</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {TOP_MONEY_OUTFLOW_STOCKS.map((st) => (
                      <tr
                        key={st.symbol}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                      >
                        <td className="py-3 pl-6 pr-2">
                          <button
                            type="button"
                            onClick={() => onOpenStockInBoard(st.symbol)}
                            className="text-left group cursor-pointer"
                          >
                            <div className="font-mono font-semibold text-[#0F4C81] dark:text-sky-400 group-hover:underline">
                              {st.symbol}{' '}
                              <span className="font-sans font-normal text-[11px] text-slate-400">
                                · {st.sector}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[220px]">
                              {st.note}
                            </div>
                          </button>
                        </td>
                        <td className="py-3 px-2 text-right font-mono tabular-nums whitespace-nowrap">
                          <div className="font-semibold text-slate-900 dark:text-slate-100">
                            {formatNumber(st.price, 2)}
                          </div>
                          <div
                            className={`text-[11px] font-medium ${getChangeTextClass(
                              st.changePercent
                            )}`}
                          >
                            {formatSigned(st.changePercent, 2, '%')}
                          </div>
                        </td>
                        <td className="py-3 px-2 text-right font-mono tabular-nums whitespace-nowrap">
                          <div className="font-semibold text-rose-700 dark:text-rose-400">
                            {formatNumber(st.netFlowBn, 1)} tỷ
                          </div>
                          <div className="text-[11px] text-slate-400">
                            GTGD {formatNumber(st.valueBn, 0)} tỷ
                          </div>
                        </td>
                        <td className="py-3 px-2 text-right font-mono tabular-nums font-semibold text-rose-700 dark:text-rose-400">
                          {100 - st.activeBuyPct}%
                        </td>
                        <td className="py-3 pl-2 pr-6 text-right font-mono tabular-nums whitespace-nowrap text-rose-700 dark:text-rose-400">
                          {formatSigned(st.foreignNetBn, 0)} / {formatSigned(st.propNetBn, 0)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Drill-down by Sector -> Stocks Today */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Chi tiết Dòng tiền theo từng Nhóm ngành → Cổ phiếu
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Chọn nhóm ngành bên trái để lọc nhanh dòng tiền đang vào/ra mã nào trong ngành đó
              </p>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-12">
              <div className="xl:col-span-4 xl:border-r border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80">
                {TODAY_SECTOR_MONEY_FLOW.map((sec) => {
                  const isActive = sec.sectorId === activeFlowSector.sectorId;
                  return (
                    <button
                      key={sec.sectorId}
                      type="button"
                      onClick={() => setSelectedFlowSectorId(sec.sectorId)}
                      className={`w-full text-left px-5 py-3 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-sky-50/80 dark:bg-sky-950/35'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {sec.sectorName}
                        </span>
                        <span
                          className={`font-mono tabular-nums font-semibold ${getChangeTextClass(
                            sec.flowDeltaPct
                          )}`}
                        >
                          {formatSigned(sec.flowDeltaPct, 1, '%')} tỷ trọng
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        <span>GTGD {formatBillions(sec.liquidityBn)}</span>
                        <span className={getChangeTextClass(sec.change1D)}>
                          {formatSigned(sec.change1D, 2, '%')}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="xl:col-span-8 p-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {activeFlowSector.sectorName}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {activeFlowSector.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectSectorChain(activeFlowSector.sectorId)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0F4C81] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Chuỗi ngành
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-medium">
                        <th className="py-2 pr-2">Mã CP</th>
                        <th className="py-2 px-2 text-right">Giá / %</th>
                        <th className="py-2 px-2 text-right">GTGD (tỷ)</th>
                        <th className="py-2 px-2 text-right">KL vs TB20</th>
                        <th className="py-2 px-2 text-right">Mua CĐ</th>
                        <th className="py-2 pl-2">Tín hiệu dòng tiền</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {activeFlowSector.topStocks.map((st) => (
                        <tr key={st.symbol}>
                          <td className="py-2.5 pr-2">
                            <button
                              type="button"
                              onClick={() => onOpenStockInBoard(st.symbol)}
                              className="font-mono font-semibold text-[#0F4C81] dark:text-sky-400 hover:underline cursor-pointer"
                            >
                              {st.symbol}
                            </button>
                          </td>
                          <td className="py-2.5 px-2 text-right font-mono tabular-nums whitespace-nowrap">
                            {formatNumber(st.price, 2)}{' '}
                            <span className={getChangeTextClass(st.changePercent)}>
                              ({formatSigned(st.changePercent, 2, '%')})
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-right font-mono tabular-nums">
                            {formatNumber(st.valueBn, 0)}
                          </td>
                          <td
                            className={`py-2.5 px-2 text-right font-mono tabular-nums font-medium ${getChangeTextClass(
                              st.volVsAvgPct
                            )}`}
                          >
                            {formatSigned(st.volVsAvgPct, 0, '%')}
                          </td>
                          <td className="py-2.5 px-2 text-right font-mono tabular-nums">
                            {st.activeBuyPct}%
                          </td>
                          <td className="py-2.5 pl-2 text-slate-600 dark:text-slate-400">
                            {st.flowTag}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: LUÂN CHUYỂN NGÀNH (DẪN DẮT · HỒI PHỤC · YẾU ĐI · TỤT HẬU)     */}
      {/* ===================================================================== */}
      {subTab === 'sector_rotation' && (
        <div className="space-y-6">
          {/* 4-Column Rotation Phase Board */}
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
            {(
              [
                {
                  phase: 'leading' as RotationPhase,
                  title: 'Đang Dẫn dắt (Leading)',
                  desc: 'Mạnh hơn VN-Index, dòng tiền duy trì áp đảo',
                },
                {
                  phase: 'improving' as RotationPhase,
                  title: 'Đang Hồi phục (Improving)',
                  desc: 'Động lượng tăng trở lại, tiềm năng hút tiền kế tiếp',
                },
                {
                  phase: 'weakening' as RotationPhase,
                  title: 'Đang Yếu đi (Weakening)',
                  desc: 'Vẫn cao hơn VNI nhưng động lượng đang hạ nhiệt',
                },
                {
                  phase: 'lagging' as RotationPhase,
                  title: 'Đang Tụt hậu (Lagging)',
                  desc: 'Dòng tiền rút bớt, hiệu suất kém thị trường chung',
                },
              ] as const
            ).map((col) => {
              const phaseStyle = PHASE_META[col.phase];
              const list = sectorsByPhase[col.phase];
              return (
                <div
                  key={col.phase}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                      <div className={`text-sm font-semibold ${phaseStyle.textClass}`}>
                        {col.title}
                      </div>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {col.desc}
                      </p>
                    </div>

                    <div className="mt-3 divide-y divide-slate-100 dark:divide-slate-800/80">
                      {list.map((sec) => {
                        const latest = sec.rrgTrail[sec.rrgTrail.length - 1];
                        const leaders = sec.chainNodes
                          .flatMap((n) => n.tickers)
                          .slice(0, 3);
                        return (
                          <div key={sec.id} className="py-3 space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => onInspectSectorChain(sec.id)}
                                className="flex items-center gap-2 text-left hover:underline cursor-pointer"
                              >
                                <span
                                  className="w-2 h-2 rounded-xs shrink-0"
                                  style={{ backgroundColor: sec.color }}
                                />
                                <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                                  {sec.shortName}
                                </span>
                              </button>
                              <span
                                className={`font-mono tabular-nums text-xs font-semibold ${getChangeTextClass(
                                  sec.perf['1N']
                                )}`}
                              >
                                {formatSigned(sec.perf['1N'], 2, '%')}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                              <span>RS {formatNumber(latest.rsRatio, 1)} · ĐL {formatNumber(latest.rsMomentum, 1)}</span>
                              <span>1Th {formatSigned(sec.perf['1Th'], 1, '%')}</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                              <span className="text-slate-400">Mã chính:</span>
                              {leaders.map((t, idx) => (
                                <React.Fragment key={t.symbol}>
                                  <button
                                    type="button"
                                    onClick={() => onOpenStockInBoard(t.symbol)}
                                    className="font-mono font-medium text-[#0F4C81] dark:text-sky-400 hover:underline cursor-pointer"
                                  >
                                    {t.symbol}
                                  </button>
                                  {idx < leaders.length - 1 && (
                                    <span className="text-slate-300 dark:text-slate-700">·</span>
                                  )}
                                </React.Fragment>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </section>

          {/* Sector Liquidity Shift Table (Today vs 5D Average) */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <div className="xl:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Dịch chuyển Tỷ trọng Dòng tiền (Nay vs TB 5P)
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Nhận diện nhanh dòng tiền đang dịch chuyển từ ngành nào sang ngành nào
                </p>
              </div>
              <div className="p-5 space-y-3">
                {INSTITUTIONAL_FLOW_SECTORS.map((row) => {
                  const isPos = row.flowDeltaPct >= 0;
                  const barW = Math.min(100, (Math.abs(row.flowDeltaPct) / 3.6) * 100);
                  return (
                    <div key={row.sector} className="space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {row.sector}
                        </span>
                        <div className="font-mono tabular-nums flex items-center gap-2">
                          <span className="text-slate-400">
                            {formatNumber(row.liquidityShare5D, 1)}% → {formatNumber(row.liquidityShareNow, 1)}%
                          </span>
                          <span className={`font-semibold w-12 text-right ${getChangeTextClass(row.flowDeltaPct)}`}>
                            {formatSigned(row.flowDeltaPct, 1, '%')}
                          </span>
                        </div>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-xs overflow-hidden">
                        <div
                          className={isPos ? 'h-full bg-emerald-600 dark:bg-emerald-500' : 'h-full bg-rose-600 dark:bg-rose-500'}
                          style={{ width: `${barW}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Full Sector Rotation Alpha Matrix */}
            <div className="xl:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    So sánh Luân chuyển & Alpha vs VN-Index (%)
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Đánh giá sức mạnh tương đối của từng nhóm ngành qua 4 khung thời gian
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubTab('quadrant')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#0F4C81] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Xem Bản đồ 4 góc
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-medium">
                      <th className="py-3 pl-6 pr-3">Nhóm ngành</th>
                      <th className="py-3 px-2.5 text-right">Alpha 1N</th>
                      <th className="py-3 px-2.5 text-right">Alpha 1T</th>
                      <th className="py-3 px-2.5 text-right">Alpha 1Th</th>
                      <th className="py-3 px-2.5 text-right">Alpha 3Th</th>
                      <th className="py-3 pl-2.5 pr-6 text-right">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {SECTORS_DATA.map((sec) => {
                      const phaseInfo = PHASE_META[sec.phase];
                      return (
                        <tr
                          key={sec.id}
                          onClick={() => onInspectSectorChain(sec.id)}
                          className="hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                        >
                          <td className="py-2.5 pl-6 pr-3 font-medium text-slate-900 dark:text-slate-100">
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-xs shrink-0" style={{ backgroundColor: sec.color }} />
                              <span>{sec.shortName}</span>
                            </div>
                          </td>
                          {(['1N', '1T', '1Th', '3Th'] as const).map((tf) => (
                            <td
                              key={tf}
                              className={`py-2.5 px-2.5 text-right font-mono tabular-nums font-medium ${getChangeTextClass(
                                sec.alphaVsVni[tf]
                              )}`}
                            >
                              {formatSigned(sec.alphaVsVni[tf], 2, '%')}
                            </td>
                          ))}
                          <td className={`py-2.5 pl-2.5 pr-6 text-right font-medium whitespace-nowrap ${phaseInfo.textClass}`}>
                            {phaseInfo.label}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: KHỐI NGOẠI & TỰ DOANH (HÔM NAY 1P | 5 PHIÊN | 15 PHIÊN)       */}
      {/* ===================================================================== */}
      {subTab === 'desks' && (
        <div className="space-y-6">
          {/* Horizon Selector & Market Impact Banner */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Thống kê Khối ngoại & Tự doanh CTCK — {deskData.label}
                </h2>
                <p className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {deskData.verdict}
                </p>
              </div>

              <div
                className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-md self-start"
                role="group"
                aria-label="Khung thời gian Khối ngoại và Tự doanh"
              >
                {(
                  [
                    { id: '1P', label: 'Hôm nay (1P)' },
                    { id: '5P', label: '5 phiên' },
                    { id: '15P', label: '15 phiên' },
                  ] as const
                ).map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setDeskHorizon(h.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      deskHorizon === h.id
                        ? 'bg-white dark:bg-slate-900 text-[#0F4C81] dark:text-sky-400 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 font-mono tabular-nums">
              <div>
                <div className="text-xs font-sans text-slate-500 dark:text-slate-400">
                  Khối ngoại ròng ({deskHorizon})
                </div>
                <div
                  className={`mt-1 text-2xl font-semibold ${getChangeTextClass(
                    deskData.foreignTotalNetBn
                  )}`}
                >
                  {formatSigned(deskData.foreignTotalNetBn, 1, ' tỷ')}
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Mua {formatNumber(deskData.foreignBuyBn, 0)} · Bán {formatNumber(deskData.foreignSellBn, 0)}
                </div>
              </div>

              <div>
                <div className="text-xs font-sans text-slate-500 dark:text-slate-400">
                  Tự doanh CTCK ròng ({deskHorizon})
                </div>
                <div
                  className={`mt-1 text-2xl font-semibold ${getChangeTextClass(
                    deskData.propTotalNetBn
                  )}`}
                >
                  {formatSigned(deskData.propTotalNetBn, 1, ' tỷ')}
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Mua {formatNumber(deskData.propBuyBn, 0)} · Bán {formatNumber(deskData.propSellBn, 0)}
                </div>
              </div>

              <div>
                <div className="text-xs font-sans text-slate-500 dark:text-slate-400">
                  Tổng lực cầu 2 khối tổ chức
                </div>
                <div
                  className={`mt-1 text-2xl font-semibold ${getChangeTextClass(
                    deskData.foreignTotalNetBn + deskData.propTotalNetBn
                  )}`}
                >
                  {formatSigned(deskData.foreignTotalNetBn + deskData.propTotalNetBn, 1, ' tỷ')}
                </div>
                <div className="mt-1 text-xs font-sans text-slate-500 dark:text-slate-400">
                  Đồng thuận gom ròng nhóm vốn hóa lớn
                </div>
              </div>

              <div>
                <div className="text-xs font-sans text-slate-500 dark:text-slate-400">
                  Ảnh hưởng ước tính lên chỉ số
                </div>
                <div className="mt-1 text-2xl font-semibold text-emerald-700 dark:text-emerald-400">
                  +{formatNumber(deskData.estimatedVniImpactPts, 1)}đ VNI
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  +{formatNumber(deskData.estimatedVn30ImpactPts, 1)}đ VN30
                </div>
              </div>
            </div>

            <p className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {deskData.summary}
            </p>
          </section>

          {/* Side-by-Side Rankings: Foreign vs Proprietary Top Bought & Top Sold */}
          <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
            {/* KHỐI NGOẠI */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
              <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Khối ngoại: Mua & Bán nhiều nhất ({deskHorizon})
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Đơn vị: tỷ VNĐ · Bấm mã để xem biểu đồ
                  </p>
                </div>
                <span className="font-mono tabular-nums text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  {formatSigned(deskData.foreignTotalNetBn, 1, ' tỷ')}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400 pb-2 border-b border-slate-100 dark:border-slate-800">
                    Top Mua ròng nhiều nhất
                  </div>
                  <div className="mt-3 space-y-3">
                    {deskData.foreignTopBuys.map((item) => (
                      <div key={item.symbol} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <button
                            type="button"
                            onClick={() => onOpenStockInBoard(item.symbol)}
                            className="font-mono font-semibold text-[#0F4C81] dark:text-sky-400 hover:underline cursor-pointer"
                          >
                            {item.symbol}{' '}
                            <span className="font-sans font-normal text-slate-400">{item.sector}</span>
                          </button>
                          <span className="font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
                            +{formatNumber(item.netValueBn, 1)}
                          </span>
                        </div>
                        <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-xs overflow-hidden">
                          <div
                            className="h-full bg-emerald-600 dark:bg-emerald-500"
                            style={{ width: `${(Math.abs(item.netValueBn) / maxForeignAbs) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-rose-700 dark:text-rose-400 pb-2 border-b border-slate-100 dark:border-slate-800">
                    Top Bán ròng nhiều nhất
                  </div>
                  <div className="mt-3 space-y-3">
                    {deskData.foreignTopSells.map((item) => (
                      <div key={item.symbol} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <button
                            type="button"
                            onClick={() => onOpenStockInBoard(item.symbol)}
                            className="font-mono font-semibold text-[#0F4C81] dark:text-sky-400 hover:underline cursor-pointer"
                          >
                            {item.symbol}{' '}
                            <span className="font-sans font-normal text-slate-400">{item.sector}</span>
                          </button>
                          <span className="font-mono tabular-nums font-semibold text-rose-700 dark:text-rose-400">
                            {formatNumber(item.netValueBn, 1)}
                          </span>
                        </div>
                        <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-xs overflow-hidden">
                          <div
                            className="h-full bg-rose-600 dark:bg-rose-500"
                            style={{ width: `${(Math.abs(item.netValueBn) / maxForeignAbs) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* TỰ DOANH CTCK */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
              <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Tự doanh CTCK: Mua & Bán nhiều nhất ({deskHorizon})
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Đơn vị: tỷ VNĐ · Bấm mã để xem biểu đồ
                  </p>
                </div>
                <span className="font-mono tabular-nums text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  {formatSigned(deskData.propTotalNetBn, 1, ' tỷ')}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400 pb-2 border-b border-slate-100 dark:border-slate-800">
                    Top Mua ròng nhiều nhất
                  </div>
                  <div className="mt-3 space-y-3">
                    {deskData.propTopBuys.map((item) => (
                      <div key={item.symbol} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <button
                            type="button"
                            onClick={() => onOpenStockInBoard(item.symbol)}
                            className="font-mono font-semibold text-[#0F4C81] dark:text-sky-400 hover:underline cursor-pointer"
                          >
                            {item.symbol}{' '}
                            <span className="font-sans font-normal text-slate-400">{item.sector}</span>
                          </button>
                          <span className="font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
                            +{formatNumber(item.netValueBn, 1)}
                          </span>
                        </div>
                        <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-xs overflow-hidden">
                          <div
                            className="h-full bg-emerald-600 dark:bg-emerald-500"
                            style={{ width: `${(Math.abs(item.netValueBn) / maxPropAbs) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-rose-700 dark:text-rose-400 pb-2 border-b border-slate-100 dark:border-slate-800">
                    Top Bán ròng nhiều nhất
                  </div>
                  <div className="mt-3 space-y-3">
                    {deskData.propTopSells.map((item) => (
                      <div key={item.symbol} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <button
                            type="button"
                            onClick={() => onOpenStockInBoard(item.symbol)}
                            className="font-mono font-semibold text-[#0F4C81] dark:text-sky-400 hover:underline cursor-pointer"
                          >
                            {item.symbol}{' '}
                            <span className="font-sans font-normal text-slate-400">{item.sector}</span>
                          </button>
                          <span className="font-mono tabular-nums font-semibold text-rose-700 dark:text-rose-400">
                            {formatNumber(item.netValueBn, 1)}
                          </span>
                        </div>
                        <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-xs overflow-hidden">
                          <div
                            className="h-full bg-rose-600 dark:bg-rose-500"
                            style={{ width: `${(Math.abs(item.netValueBn) / maxPropAbs) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Foreign & Proprietary Flow by Sector */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Tổng hợp Khối ngoại & Tự doanh theo Nhóm ngành ({deskData.label})
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-medium">
                    <th className="py-3 pl-6 pr-3">Nhóm ngành</th>
                    <th className="py-3 px-3 text-right">Khối ngoại (tỷ)</th>
                    <th className="py-3 px-3 text-right">Tự doanh (tỷ)</th>
                    <th className="py-3 px-3 text-right">Tổng 2 khối (tỷ)</th>
                    <th className="py-3 pl-3 pr-6 text-right">Đồng thuận</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {deskData.bySector.map((row) => {
                    const total = row.foreignNetBn + row.propNetBn;
                    const sameDir =
                      (row.foreignNetBn > 0 && row.propNetBn > 0) ||
                      (row.foreignNetBn < 0 && row.propNetBn < 0);
                    return (
                      <tr key={row.sector} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                        <td className="py-2.5 pl-6 pr-3 font-medium text-slate-900 dark:text-slate-100">
                          {row.sector}
                        </td>
                        <td
                          className={`py-2.5 px-3 text-right font-mono tabular-nums ${getChangeTextClass(
                            row.foreignNetBn
                          )}`}
                        >
                          {formatSigned(row.foreignNetBn, 1)}
                        </td>
                        <td
                          className={`py-2.5 px-3 text-right font-mono tabular-nums ${getChangeTextClass(
                            row.propNetBn
                          )}`}
                        >
                          {formatSigned(row.propNetBn, 1)}
                        </td>
                        <td
                          className={`py-2.5 px-3 text-right font-mono tabular-nums font-semibold ${getChangeTextClass(
                            total
                          )}`}
                        >
                          {formatSigned(total, 1)}
                        </td>
                        <td className="py-2.5 pl-3 pr-6 text-right whitespace-nowrap">
                          {sameDir ? (
                            <span
                              className={`font-medium ${
                                total > 0
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-rose-700 dark:text-rose-400'
                              }`}
                            >
                              {total > 0 ? 'Cùng mua ròng' : 'Cùng bán ròng'}
                            </span>
                          ) : (
                            <span className="text-slate-500 dark:text-slate-400">Phân hóa</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: BẢN ĐỒ 4 GÓC RRG (SỨC MẠNH TƯƠNG ĐỐI VS ĐỘNG LƯỢNG NGÀNH)     */}
      {/* ===================================================================== */}
      {subTab === 'quadrant' && (
        <FourQuadrantMapTab
          scope="rrg"
          highlightedSectorId={highlightedSectorId}
          onHighlightSector={onHighlightSector}
          onInspectSectorChain={onInspectSectorChain}
          onOpenStockInBoard={onOpenStockInBoard}
          isDark={isDark}
        />
      )}
    </div>
  );
};
