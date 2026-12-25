import React, { useState } from 'react';
import { Building2, GitCompare, LayoutGrid } from 'lucide-react';
import {
  AnalysisSectorKey,
  COMPANY_DEEP_PROFILES,
} from '../data/companyAnalysisData';
import { SingleCompanyTab } from './SingleCompanyTab';
import { SectorComparisonTab } from './SectorComparisonTab';
import { FourQuadrantMapTab } from './FourQuadrantMapTab';

interface CompanyAnalysisViewProps {
  selectedSymbol: string;
  onSelectSymbol: (symbol: string) => void;
  onOpenStockInBoard: (symbol: string) => void;
  isDark: boolean;
}

type AnalysisSubTab = 'single' | 'sector_compare' | 'valuation_quadrant';

export const CompanyAnalysisView: React.FC<CompanyAnalysisViewProps> = ({
  selectedSymbol,
  onSelectSymbol,
  onOpenStockInBoard,
  isDark,
}) => {
  const [subTab, setSubTab] = useState<AnalysisSubTab>('single');
  const [compareSectorKey, setCompareSectorKey] = useState<AnalysisSectorKey>('bank');
  const [preselectedCompareSymbol, setPreselectedCompareSymbol] = useState<string | null>(null);

  const handleCompareInSector = (sectorKey: AnalysisSectorKey, symbol: string) => {
    setCompareSectorKey(sectorKey);
    setPreselectedCompareSymbol(symbol);
    setSubTab('sector_compare');
  };

  const handleOpenCompanyDeepDive = (symbol: string) => {
    if (COMPANY_DEEP_PROFILES.some((c) => c.symbol === symbol)) {
      onSelectSymbol(symbol);
      setSubTab('single');
    } else {
      onOpenStockInBoard(symbol);
    }
  };

  return (
    <div className="space-y-6">
      {/* Workspace Header & Primary Mode Switcher */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Phân tích doanh nghiệp, BCTC & Định giá 4 góc
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Đọc sâu cơ cấu nguồn thu & BCTC từng công ty, so sánh chỉ số đặc thù cùng ngành và lọc định giá P/B – ROE · P/E trên bản đồ 4 góc
          </p>
        </div>

        {/* 3-Tab Segmented Switcher */}
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md self-start xl:self-auto shrink-0"
          role="tablist"
          aria-label="Chế độ phân tích doanh nghiệp"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'single'}
            onClick={() => setSubTab('single')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'single'
                ? 'bg-[#0F4C81] text-white dark:bg-sky-600'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Phân tích đơn lẻ & BCTC</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'sector_compare'}
            onClick={() => setSubTab('sector_compare')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'sector_compare'
                ? 'bg-[#0F4C81] text-white dark:bg-sky-600'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>So sánh ngành</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'valuation_quadrant'}
            onClick={() => setSubTab('valuation_quadrant')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'valuation_quadrant'
                ? 'bg-[#0F4C81] text-white dark:bg-sky-600'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Bản đồ định giá 4 góc</span>
          </button>
        </div>
      </div>

      {/* Active Sub-Tab Body */}
      {subTab === 'single' && (
        <SingleCompanyTab
          selectedSymbol={selectedSymbol}
          onSelectSymbol={onSelectSymbol}
          onCompareInSector={handleCompareInSector}
          onOpenStockInBoard={onOpenStockInBoard}
          isDark={isDark}
        />
      )}

      {subTab === 'sector_compare' && (
        <SectorComparisonTab
          selectedSectorKey={compareSectorKey}
          onSelectSectorKey={(key) => {
            setCompareSectorKey(key);
            setPreselectedCompareSymbol(null);
          }}
          preselectedSymbol={preselectedCompareSymbol}
          onOpenCompanyDeepDive={handleOpenCompanyDeepDive}
          onOpenStockInBoard={onOpenStockInBoard}
          isDark={isDark}
        />
      )}

      {subTab === 'valuation_quadrant' && (
        <FourQuadrantMapTab
          scope="valuation"
          onOpenStockInBoard={onOpenStockInBoard}
          onOpenCompanyDeepDive={handleOpenCompanyDeepDive}
          isDark={isDark}
        />
      )}
    </div>
  );
};
