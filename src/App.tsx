import React, { useEffect, useState } from 'react';
import {
  Activity,
  BarChart3,
  Briefcase,
  Check,
  Compass,
  FileSpreadsheet,
  Globe,
  Layers,
  Menu,
  Moon,
  Share2,
  Sun,
  X,
} from 'lucide-react';
import {
  MARKET_INDICES,
  SECTORS_DATA,
  SESSION_META,
  Timeframe,
} from './data/marketData';
import { OverviewView } from './components/OverviewView';
import { SectorChainView } from './components/SectorChainView';
import { RotationView } from './components/RotationView';
import { PriceBoardView } from './components/PriceBoardView';
import { MacroValuationView } from './components/MacroValuationView';
import { BrokerHubView } from './components/BrokerHubView';
import { CompanyAnalysisView } from './components/CompanyAnalysisView';
import { COMPANY_DEEP_PROFILES } from './data/companyAnalysisData';
import { formatBillions, formatNumber, formatSigned } from './utils/formatters';

type TabId = 'overview' | 'sectors' | 'rotation' | 'vn30' | 'analysis' | 'macro' | 'broker';

const DEFAULT_TEAM_NOTE =
  'Dòng tiền tập trung rõ vào nhóm vốn hóa lớn (VN30 vượt trội VN-Index) và bộ ba Ngân hàng – Công nghệ – Chứng khoán. Nhóm Thép và BĐS KCN đang xoay vòng tích cực từ vùng Hồi phục, team ưu tiên theo dõi các mã đầu ngành khi thanh khoản HOSE duy trì trên 19 nghìn tỷ.';

const NAV_ITEMS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Toàn cảnh thị trường', icon: Activity },
  { id: 'vn30', label: 'Bảng giá', icon: BarChart3 },
  { id: 'sectors', label: 'Chuỗi giá trị ngành', icon: Layers },
  { id: 'rotation', label: 'Dòng tiền & Luân chuyển', icon: Compass },
  { id: 'analysis', label: 'Phân tích doanh nghiệp', icon: FileSpreadsheet },
  { id: 'macro', label: 'Vĩ mô & Hàng hóa', icon: Globe },
  { id: 'broker', label: 'Góc Môi giới (Broker)', icon: Briefcase },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [timeframe, setTimeframe] = useState<Timeframe>('1N');
  const [selectedSectorId, setSelectedSectorId] = useState<string>('oilgas');
  const [highlightedRotationId, setHighlightedRotationId] = useState<string | null>(null);
  const [selectedBoardSymbol, setSelectedBoardSymbol] = useState<string>('FPT');
  const [selectedAnalysisSymbol, setSelectedAnalysisSymbol] = useState<string>('VCB');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('vnm_lite_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [teamNote, setTeamNote] = useState<string>(() => {
    try {
      return window.localStorage.getItem('vnm_lite_team_note') || DEFAULT_TEAM_NOTE;
    } catch {
      return DEFAULT_TEAM_NOTE;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('vnm_lite_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [isDark]);

  const handleTeamNoteChange = (val: string) => {
    setTeamNote(val);
    try {
      window.localStorage.setItem('vnm_lite_team_note', val);
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopyTeamBrief = () => {
    const vni = MARKET_INDICES[0];
    const vn30 = MARKET_INDICES[1];
    const leadingNames = SECTORS_DATA.filter((s) => s.phase === 'leading')
      .map((s) => s.shortName)
      .join(', ');
    const improvingNames = SECTORS_DATA.filter((s) => s.phase === 'improving')
      .map((s) => s.shortName)
      .join(', ');

    const brief = [
      `BẢN TIN THỊ TRƯỜNG NHANH (${SESSION_META.dateLabel})`,
      `• VN-Index: ${formatNumber(vni.value, 2)} (${formatSigned(vni.change, 2)} | ${formatSigned(vni.changePercent, 2, '%')}) — GTGD: ${formatBillions(vni.valueBn)}`,
      `• VN30: ${formatNumber(vn30.value, 2)} (${formatSigned(vn30.change, 2)} | ${formatSigned(vn30.changePercent, 2, '%')})`,
      `• Độ rộng HOSE: ${vni.advancers} tăng / ${vni.unchanged} đứng / ${vni.decliners} giảm | Khối ngoại: ${formatSigned(SESSION_META.foreignNetTotalBn, 1, ' tỷ')}`,
      `• Ngành Dẫn dắt: ${leadingNames}`,
      `• Ngành Hồi phục: ${improvingNames}`,
      `• Nhận định nhóm: ${teamNote}`,
    ].join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(brief).catch(() => {});
    }
    setCopiedBrief(true);
    window.setTimeout(() => setCopiedBrief(false), 2200);
  };

  const handleOpenInRotation = (sectorId: string) => {
    setHighlightedRotationId(sectorId);
    setActiveTab('rotation');
  };

  const handleInspectSectorChain = (sectorId: string) => {
    setSelectedSectorId(sectorId);
    setActiveTab('sectors');
  };

  const handleOpenStockInBoard = (symbol: string) => {
    setSelectedBoardSymbol(symbol);
    setActiveTab('vn30');
  };

  const handleOpenCompanyAnalysis = (symbol: string) => {
    if (COMPANY_DEEP_PROFILES.some((c) => c.symbol === symbol)) {
      setSelectedAnalysisSymbol(symbol);
      setActiveTab('analysis');
    } else {
      setSelectedBoardSymbol(symbol);
      setActiveTab('vn30');
    }
  };

  const activeNavLabel = NAV_ITEMS.find((n) => n.id === activeTab)?.label || '';

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-20">
        {/* Brand Zone: Single element */}
        <div className="h-16 px-6 flex items-center border-b border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            VNM Lite
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-5 space-y-1" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#0F4C81] text-white dark:bg-sky-500/15 dark:text-sky-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Quiet Sidebar Footer: Session Date & Theme Switch */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <div className="px-2 text-xs text-slate-500 dark:text-slate-400 space-y-0.5">
            <div className="font-medium text-slate-700 dark:text-slate-300">
              {SESSION_META.dateLabel}
            </div>
            <div>{SESSION_META.sessionStatus} · Bản chia sẻ nhóm</div>
          </div>
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <span>{isDark ? 'Giao diện Sáng' : 'Giao diện Tối'}</span>
            {isDark ? (
              <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-50">
            <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
                VNM Lite
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Đóng trình đơn"
                className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#0F4C81] text-white dark:bg-sky-500/15 dark:text-sky-300'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                <span>{isDark ? 'Giao diện Sáng' : 'Giao diện Tối'}</span>
                {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Viewport */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Header Bar: Contextual Breadcrumb + Primary Action */}
        <header className="sticky top-0 z-10 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở trình đơn điều hướng"
              className="lg:hidden p-2 -ml-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0 truncate">
              <span className="text-slate-400 dark:text-slate-500 hidden sm:inline whitespace-nowrap">
                Thị trường Việt Nam
              </span>
              <span className="text-slate-300 dark:text-slate-700 hidden sm:inline" aria-hidden="true">
                /
              </span>
              <h1 className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                {activeNavLabel}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyTeamBrief}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md bg-[#0F4C81] hover:bg-[#0B3B66] dark:bg-sky-600 dark:hover:bg-sky-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedBrief ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Đã sao chép</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Chia sẻ bản tin</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Main Workspace Canvas */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1440px] w-full mx-auto">
          {activeTab === 'overview' && (
            <OverviewView
              timeframe={timeframe}
              onTimeframeChange={setTimeframe}
              teamNote={teamNote}
              onTeamNoteChange={handleTeamNoteChange}
              onCopyTeamBrief={handleCopyTeamBrief}
              copiedBrief={copiedBrief}
              onNavigateTab={setActiveTab}
              isDark={isDark}
            />
          )}

          {activeTab === 'sectors' && (
            <SectorChainView
              selectedChainId={selectedSectorId}
              onSelectChainId={setSelectedSectorId}
              onOpenInRotation={handleOpenInRotation}
              onOpenStockInBoard={handleOpenStockInBoard}
              onOpenCompanyAnalysis={handleOpenCompanyAnalysis}
            />
          )}

          {activeTab === 'rotation' && (
            <RotationView
              highlightedSectorId={highlightedRotationId}
              onHighlightSector={setHighlightedRotationId}
              onInspectSectorChain={handleInspectSectorChain}
              onOpenStockInBoard={handleOpenStockInBoard}
              isDark={isDark}
            />
          )}

          {activeTab === 'vn30' && (
            <PriceBoardView
              timeframe={timeframe}
              onTimeframeChange={setTimeframe}
              selectedSymbol={selectedBoardSymbol}
              onSelectSymbol={setSelectedBoardSymbol}
              isDark={isDark}
            />
          )}

          {activeTab === 'analysis' && (
            <CompanyAnalysisView
              selectedSymbol={selectedAnalysisSymbol}
              onSelectSymbol={setSelectedAnalysisSymbol}
              onOpenStockInBoard={handleOpenStockInBoard}
              isDark={isDark}
            />
          )}

          {activeTab === 'macro' && (
            <MacroValuationView
              onOpenCompanyAnalysis={handleOpenCompanyAnalysis}
              onOpenValueChain={handleInspectSectorChain}
              isDark={isDark}
            />
          )}

          {activeTab === 'broker' && <BrokerHubView />}
        </main>
      </div>
    </div>
  );
}
