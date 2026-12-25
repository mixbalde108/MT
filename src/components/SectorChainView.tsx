import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  FileSpreadsheet,
} from 'lucide-react';
import {
  ChainImpactLevel,
  INDUSTRY_VALUE_CHAINS,
  IndustryValueChain,
  ValueChainStage,
} from '../data/valueChainData';
import { formatNumber, formatSigned, getChangeTextClass } from '../utils/formatters';

interface SectorChainViewProps {
  selectedChainId: string;
  onSelectChainId: (chainId: string) => void;
  onOpenInRotation: (sectorId: string) => void;
  onOpenStockInBoard: (symbol: string) => void;
  onOpenCompanyAnalysis: (symbol: string) => void;
}

const IMPACT_TEXT_STYLE: Record<ChainImpactLevel, string> = {
  positive: 'text-emerald-700 dark:text-emerald-400',
  neutral: 'text-amber-700 dark:text-amber-400',
  negative: 'text-rose-700 dark:text-rose-400',
};

export const SectorChainView: React.FC<SectorChainViewProps> = ({
  selectedChainId,
  onSelectChainId,
  onOpenInRotation,
  onOpenStockInBoard,
  onOpenCompanyAnalysis,
}) => {
  const activeChain: IndustryValueChain = useMemo(() => {
    return (
      INDUSTRY_VALUE_CHAINS.find(
        (c) => c.id === selectedChainId || c.sectorIdMatch === selectedChainId
      ) || INDUSTRY_VALUE_CHAINS[0]
    );
  }, [selectedChainId]);

  const [selectedStageId, setSelectedStageId] = useState<string>(activeChain.stages[0].id);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    activeChain.scenarios[0].id
  );

  useEffect(() => {
    setSelectedStageId(activeChain.stages[0].id);
    setSelectedScenarioId(activeChain.scenarios[0].id);
  }, [activeChain]);

  const activeStage: ValueChainStage = useMemo(() => {
    return (
      activeChain.stages.find((s) => s.id === selectedStageId) || activeChain.stages[0]
    );
  }, [activeChain, selectedStageId]);

  const activeScenario = useMemo(() => {
    return (
      activeChain.scenarios.find((sc) => sc.id === selectedScenarioId) ||
      activeChain.scenarios[0]
    );
  }, [activeChain, selectedScenarioId]);

  const activeStageImpact = activeScenario.stageImpacts[activeStage.id];

  return (
    <div className="space-y-6">
      {/* Header & Industry Selector Strip */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Sơ đồ Chuỗi giá trị ngành (Thượng nguồn → Trung nguồn → Hạ nguồn)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Trực quan hóa dòng chảy giá trị, biến số vĩ mô tác động và các doanh nghiệp niêm yết ở từng mắt xích
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenInRotation(activeChain.sectorIdMatch)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C81] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <span>Xem ngành trên RRG</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* 7 Industry Selector Tabs */}
        <div
          className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-md overflow-x-auto"
          role="tablist"
          aria-label="Chọn ngành xem chuỗi giá trị"
        >
          {INDUSTRY_VALUE_CHAINS.map((chain) => {
            const isActive = chain.id === activeChain.id;
            return (
              <button
                key={chain.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectChainId(chain.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#0F4C81] text-white dark:bg-sky-600'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {chain.shortName}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {activeChain.overview}
        </p>
      </section>

      {/* Main Visual Value Chain Diagram Canvas */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-5">
        {/* Scenario Simulator Toolbar */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-0.5">
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Mô phỏng kịch bản vĩ mô & hàng hóa tác động lên chuỗi {activeChain.shortName}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {activeScenario.description}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-md self-start xl:self-auto shrink-0"
            role="group"
            aria-label="Chọn kịch bản vĩ mô"
          >
            {activeChain.scenarios.map((sc) => {
              const isSelected = sc.id === activeScenario.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSelectedScenarioId(sc.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-slate-800 text-[#0F4C81] dark:text-sky-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {sc.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Input -> Value Chain Flow -> Output Header Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs bg-slate-50 dark:bg-slate-950/70 rounded-md p-3.5 border border-slate-200/70 dark:border-slate-800">
          <div className="lg:col-span-5">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              Biến số đầu vào chính:{' '}
            </span>
            <span className="text-slate-600 dark:text-slate-400">
              {activeChain.inputFactors.join(' · ')}
            </span>
          </div>
          <div className="lg:col-span-2 hidden lg:flex items-center justify-center text-slate-400 dark:text-slate-600">
            <svg width="72" height="14" viewBox="0 0 72 14" aria-hidden="true">
              <line x1="0" y1="7" x2="62" y2="7" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M58 3 L66 7 L58 11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              Đầu ra tiêu thụ:{' '}
            </span>
            <span className="text-slate-600 dark:text-slate-400">
              {activeChain.outputMarkets.join(' · ')}
            </span>
          </div>
        </div>

        {/* Architectural 3-Tier Visual Diagram: Upstream -> Midstream -> Downstream */}
        <div className="flex flex-col xl:flex-row items-stretch gap-3">
          {activeChain.stages.map((stage, idx) => {
            const isSelected = stage.id === activeStage.id;
            const impact = activeScenario.stageImpacts[stage.id];
            const isLast = idx === activeChain.stages.length - 1;

            return (
              <React.Fragment key={stage.id}>
                {/* Stage Column Node */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedStageId(stage.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedStageId(stage.id);
                    }
                  }}
                  className={`flex-1 rounded-lg border p-4 flex flex-col justify-between transition-colors cursor-pointer text-left ${
                    isSelected
                      ? 'border-[#0F4C81] dark:border-sky-500 bg-sky-50/40 dark:bg-sky-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50/70 dark:hover:bg-slate-800/35'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Stage Tier Kicker & Scenario Impact */}
                    <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-slate-200/80 dark:border-slate-800">
                      <div className="text-xs">
                        <span className="font-mono font-bold text-[#0F4C81] dark:text-sky-400">
                          0{idx + 1}. {stage.tierCode}
                        </span>
                        <span className="text-slate-400 dark:text-slate-500 ml-1.5">
                          · {stage.englishTag}
                        </span>
                      </div>
                      {impact && (
                        <span
                          className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                            IMPACT_TEXT_STYLE[impact.level]
                          }`}
                        >
                          {impact.label}
                        </span>
                      )}
                    </div>

                    {/* Stage Title & Summary */}
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {stage.summary}
                      </p>
                    </div>

                    {/* Scenario Reason Callout (Quiet inline text, no thick left border) */}
                    {impact && (
                      <div className="text-[11px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/70 rounded-sm px-3 py-2 leading-relaxed">
                        <span className={`font-semibold ${IMPACT_TEXT_STYLE[impact.level]}`}>
                          Tác động kịch bản:{' '}
                        </span>
                        {impact.reason}
                      </div>
                    )}
                  </div>

                  {/* Stocks inside this Stage */}
                  <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Doanh nghiệp đại diện ({stage.stocks.length})
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {stage.stocks.map((st) => (
                        <div
                          key={`${stage.id}-${st.symbol}`}
                          className="py-1.5 flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex items-baseline gap-2 min-w-0">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (st.hasDeepAnalysis) {
                                  onOpenCompanyAnalysis(st.symbol);
                                } else {
                                  onOpenStockInBoard(st.symbol);
                                }
                              }}
                              className="font-mono font-bold text-[#0F4C81] dark:text-sky-400 hover:underline shrink-0 cursor-pointer"
                            >
                              {st.symbol}
                            </button>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {st.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 font-mono tabular-nums shrink-0">
                            <span className="text-slate-800 dark:text-slate-200">
                              {formatNumber(st.price, 1)}
                            </span>
                            <span
                              className={`font-semibold w-12 text-right ${getChangeTextClass(
                                st.changePercent
                              )}`}
                            >
                              {formatSigned(st.changePercent, 1, '%')}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Directional SVG Connector Arrow between Stages */}
                {!isLast && (
                  <div
                    className="flex xl:flex-col items-center justify-center py-1 xl:py-0 xl:px-0.5 text-slate-400 dark:text-slate-500 shrink-0"
                    aria-hidden="true"
                  >
                    {/* Desktop Horizontal Flow Arrow */}
                    <svg
                      width="28"
                      height="24"
                      viewBox="0 0 28 24"
                      className="hidden xl:block"
                    >
                      <line
                        x1="2"
                        y1="12"
                        x2="21"
                        y2="12"
                        stroke="currentColor"
                        strokeWidth="1.75"
                      />
                      <path
                        d="M16 6 L23 12 L16 18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {/* Mobile/Tablet Vertical Flow Arrow */}
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      className="xl:hidden"
                    >
                      <line
                        x1="12"
                        y1="2"
                        x2="12"
                        y2="18"
                        stroke="currentColor"
                        strokeWidth="1.75"
                      />
                      <path
                        d="M6 13 L12 20 L18 13"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </section>

      {/* Focused Stage Deep-Dive Detail & Representative Stocks Table */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Left: Economic Drivers, Margin Profile & Cycle Timing */}
        <div className="xl:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                <span>Phân tích chi tiết mắt xích</span>
                <span aria-hidden="true"> · </span>
                <span className="font-medium text-[#0F4C81] dark:text-sky-400">
                  {activeStage.tierCode} ({activeStage.englishTag})
                </span>
              </div>
              <h3 className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                {activeStage.title}
              </h3>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Biến số quyết định doanh thu & lợi nhuận
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeStage.keyDrivers.map((driver, i) => (
                  <li key={driver} className="flex items-start gap-2">
                    <span className="font-mono text-slate-400 dark:text-slate-500 shrink-0">
                      0{i + 1}.
                    </span>
                    <span>{driver}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3 text-xs">
            <div>
              <div className="text-slate-500 dark:text-slate-400">Đặc thù biên lợi nhuận</div>
              <div className="mt-0.5 font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                {activeStage.marginProfile}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-slate-400">Nhịp chu kỳ hưởng lợi</div>
              <div className="mt-0.5 font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                {activeStage.cycleTiming}
              </div>
            </div>
            {activeStageImpact && (
              <div>
                <div className="text-slate-500 dark:text-slate-400">
                  Đánh giá dưới kịch bản "{activeScenario.label}"
                </div>
                <div className={`mt-0.5 font-semibold ${IMPACT_TEXT_STYLE[activeStageImpact.level]}`}>
                  {activeStageImpact.label} — {activeStageImpact.reason}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Detailed Table of Companies in Selected Stage */}
        <div className="xl:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Doanh nghiệp tiêu biểu khâu {activeStage.tierCode} — {activeChain.shortName}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Bấm BCTC để mở phân tích tài chính chuyên sâu hoặc Đồ thị để xem sổ lệnh & vẽ kỹ thuật
              </p>
            </div>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-medium">
                  <th className="py-3 pl-5 pr-3">Mã CP</th>
                  <th className="py-3 px-3">Vai trò trong mắt xích</th>
                  <th className="py-3 px-3 text-right whitespace-nowrap">Giá / %</th>
                  <th className="py-3 pl-3 pr-5 text-right whitespace-nowrap">Chuyển nhanh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {activeStage.stocks.map((st) => (
                  <tr
                    key={`detail-${st.symbol}`}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3.5 pl-5 pr-3 whitespace-nowrap">
                      <div className="font-mono font-bold text-slate-900 dark:text-slate-100">
                        {st.symbol}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {st.name}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-slate-700 dark:text-slate-300 leading-relaxed">
                      {st.role}
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        {formatNumber(st.price, 2)}
                      </div>
                      <div className={`text-[11px] font-semibold ${getChangeTextClass(st.changePercent)}`}>
                        {formatSigned(st.changePercent, 2, '%')}
                      </div>
                    </td>
                    <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-3">
                        {st.hasDeepAnalysis && (
                          <button
                            type="button"
                            onClick={() => onOpenCompanyAnalysis(st.symbol)}
                            className="inline-flex items-center gap-1 font-medium text-[#0F4C81] dark:text-sky-400 hover:underline cursor-pointer"
                          >
                            <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>BCTC</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenStockInBoard(st.symbol)}
                          className="inline-flex items-center gap-0.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                        >
                          <span>Bảng giá</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
