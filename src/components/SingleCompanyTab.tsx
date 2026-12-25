import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BarChart2,
  Check,
  Copy,
  GitCompare,
  Search,
} from 'lucide-react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ANNUAL_PERIODS,
  AnalysisSectorKey,
  COMPANY_DEEP_PROFILES,
  CompanyDeepProfile,
  QUARTERLY_PERIODS,
  StatementRow,
} from '../data/companyAnalysisData';
import {
  formatBillions,
  formatNumber,
  formatSigned,
  getChangeTextClass,
} from '../utils/formatters';

interface SingleCompanyTabProps {
  selectedSymbol: string;
  onSelectSymbol: (symbol: string) => void;
  onCompareInSector: (sectorKey: AnalysisSectorKey, symbol: string) => void;
  onOpenStockInBoard: (symbol: string) => void;
  isDark: boolean;
}

type StatementTab = 'income' | 'balance' | 'cashflow' | 'charts';
type PeriodMode = 'annual' | 'quarterly';

const SECTOR_FILTER_OPTIONS: { key: 'all' | AnalysisSectorKey; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'bank', label: 'Ngân hàng' },
  { key: 'securities', label: 'Chứng khoán' },
  { key: 'realestate', label: 'Bất động sản' },
  { key: 'tech_retail', label: 'Công nghệ & Bán lẻ' },
  { key: 'steel_mfg', label: 'Thép & Sản xuất' },
];

export const SingleCompanyTab: React.FC<SingleCompanyTabProps> = ({
  selectedSymbol,
  onSelectSymbol,
  onCompareInSector,
  onOpenStockInBoard,
  isDark,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sectorFilter, setSectorFilter] = useState<'all' | AnalysisSectorKey>('all');
  const [statementTab, setStatementTab] = useState<StatementTab>('income');
  const [periodMode, setPeriodMode] = useState<PeriodMode>('annual');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const company: CompanyDeepProfile = useMemo(() => {
    return (
      COMPANY_DEEP_PROFILES.find((c) => c.symbol === selectedSymbol) ||
      COMPANY_DEEP_PROFILES[0]
    );
  }, [selectedSymbol]);

  const filteredCompanies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COMPANY_DEEP_PROFILES.filter((c) => {
      const matchSector = sectorFilter === 'all' || c.sectorKey === sectorFilter;
      const matchQuery =
        !q ||
        c.symbol.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q);
      return matchSector && matchQuery;
    });
  }, [searchQuery, sectorFilter]);

  const periods = periodMode === 'annual' ? ANNUAL_PERIODS : QUARTERLY_PERIODS;

  const activeRows: StatementRow[] = useMemo(() => {
    if (statementTab === 'income') return company.incomeStatement;
    if (statementTab === 'balance') return company.balanceSheet;
    return company.cashFlow;
  }, [company, statementTab]);

  const chartSeries = periodMode === 'annual' ? company.annualSeries : company.quarterlySeries;

  const handleCopySummary = () => {
    const lines = [
      `PHÂN TÍCH NHANH DOANH NGHIỆP: ${company.symbol} — ${company.name}`,
      `• Giá: ${formatNumber(company.price, 2)} (${formatSigned(company.changePercent, 2, '%')}) | Vốn hóa: ${formatBillions(company.marketCapBn)}`,
      `• Định giá & Sinh lời: P/E ${formatNumber(company.pe, 1)}x | P/B ${formatNumber(company.pb, 2)}x | ROE ${formatNumber(company.roe, 1)}% | EPS ${formatNumber(company.eps, 0)}đ`,
      `• Luận điểm chính: ${company.headlineThesis}`,
      `• Mảng kiếm tiền chính: ${company.segments
        .slice(0, 2)
        .map((s) => `${s.name} (${formatNumber(s.revenueSharePct, 1)}%)`)
        .join('; ')}`,
      `• Điểm cần theo dõi: ${company.watchpoints.map((w) => `${w.title} (${w.metric})`).join('; ')}`,
    ].join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines).catch(() => {});
    }
    setCopiedSummary(true);
    window.setTimeout(() => setCopiedSummary(false), 2000);
  };

  const axisTextColor = isDark ? '#94A3B8' : '#64748B';
  const gridColor = isDark ? '#1E293B' : '#E2E8F0';
  const tooltipBg = isDark ? '#0F172A' : '#FFFFFF';
  const tooltipBorder = isDark ? '#334155' : '#E2E8F0';

  const revenueLabel = company.statementType === 'bank' ? 'Tổng thu nhập HĐ (TOI)' : 'Doanh thu thuần';
  const marginLabel = company.statementType === 'bank' ? 'Biên lãi ròng NIM (%)' : 'Biên LN ròng (%)';

  return (
    <div className="space-y-6">
      {/* Company Selector & Filter Toolbar */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm mã cổ phiếu, tên doanh nghiệp..."
              aria-label="Tìm kiếm doanh nghiệp phân tích"
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-md text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]/30 dark:focus:ring-sky-500/30"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-md overflow-x-auto">
            {SECTOR_FILTER_OPTIONS.map((opt) => {
              const active = sectorFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSectorFilter(opt.key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Company Quick Picker Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {filteredCompanies.length === 0 ? (
            <span className="text-xs text-slate-500 dark:text-slate-400 py-1">
              Không tìm thấy doanh nghiệp phù hợp với từ khóa "{searchQuery}".
            </span>
          ) : (
            filteredCompanies.map((item) => {
              const isSelected = item.symbol === company.symbol;
              return (
                <button
                  key={item.symbol}
                  type="button"
                  onClick={() => onSelectSymbol(item.symbol)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0F4C81] border-[#0F4C81] text-white dark:bg-sky-600 dark:border-sky-600'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono font-semibold">{item.symbol}</span>
                  <span
                    className={`font-mono tabular-nums ${
                      isSelected
                        ? 'text-sky-100'
                        : getChangeTextClass(item.changePercent)
                    }`}
                  >
                    {formatSigned(item.changePercent, 2, '%')}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </section>

      {/* Company Overview Header Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
        <div className="p-5 flex flex-col xl:flex-row xl:items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-mono">
                {company.symbol}
              </h2>
              <span className="text-base font-semibold text-slate-800 dark:text-slate-200">
                {company.name}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>Sàn {company.exchange}</span>
              <span aria-hidden="true">·</span>
              <span>Ngành {company.sectorLabel}</span>
              <span aria-hidden="true">·</span>
              <span>
                Vốn hóa{' '}
                <strong className="font-mono tabular-nums font-medium text-slate-700 dark:text-slate-200">
                  {formatBillions(company.marketCapBn)}
                </strong>
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl pt-1">
              {company.headlineThesis}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row xl:flex-col items-start sm:items-center xl:items-end justify-between gap-3 shrink-0">
            <div className="flex items-baseline gap-2.5">
              <span className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
                {formatNumber(company.price, 2)}
              </span>
              <span
                className={`text-sm font-mono font-semibold tabular-nums ${getChangeTextClass(
                  company.changePercent
                )}`}
              >
                {formatSigned(company.changePercent, 2, '%')}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onCompareInSector(company.sectorKey, company.symbol)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-[#0F4C81] hover:bg-[#0B3B66] dark:bg-sky-600 dark:hover:bg-sky-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>So sánh cùng ngành</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenStockInBoard(company.symbol)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Mở bảng giá</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sao chép tóm tắt</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* 6-Metric Financial Valuation Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-slate-200 dark:border-slate-800 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
          {[
            { label: 'P/E trượt', value: `${formatNumber(company.pe, 1)}x` },
            { label: 'P/B hiện tại', value: `${formatNumber(company.pb, 2)}x` },
            { label: 'ROE (TTM)', value: `${formatNumber(company.roe, 1)}%` },
            { label: 'ROA (TTM)', value: `${formatNumber(company.roa, 2)}%` },
            { label: 'EPS (4 quý)', value: `${formatNumber(company.eps, 0)} đ` },
            {
              label: 'Lợi suất cổ tức',
              value: company.dividendYield > 0 ? `${formatNumber(company.dividendYield, 1)}%` : '0,0%',
            },
          ].map((kpi) => (
            <div key={kpi.label} className="px-5 py-3.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">{kpi.label}</div>
              <div className="mt-1 text-base font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {kpi.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 1: Business Model — How does this company make money? */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Cơ cấu nguồn thu — {company.shortName} kiếm tiền từ những mảng nào?
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Phân rã tỷ trọng doanh thu, đóng góp lợi nhuận và biên sinh lời từng mảng kinh doanh cốt lõi năm 2025
            </p>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums shrink-0">
            {company.segments.length} mảng hoạt động chính
          </div>
        </div>

        {/* Stacked Revenue Mix Bar */}
        <div className="space-y-2">
          <div className="w-full h-3 rounded-sm overflow-hidden flex bg-slate-100 dark:bg-slate-800">
            {company.segments.map((seg) => (
              <div
                key={seg.name}
                style={{ width: `${seg.revenueSharePct}%`, backgroundColor: seg.color }}
                title={`${seg.name}: ${formatNumber(seg.revenueSharePct, 1)}% doanh thu`}
                className="h-full first:rounded-l-sm last:rounded-r-sm"
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            {company.segments.map((seg) => (
              <div key={seg.name} className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: seg.color }}
                  aria-hidden="true"
                />
                <span>{seg.name}</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                  {formatNumber(seg.revenueSharePct, 1)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Segment Table */}
        <div className="overflow-x-auto border-t border-slate-200 dark:border-slate-800 pt-3">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <th className="py-2.5 pr-4 text-left font-medium">Mảng kinh doanh</th>
                <th className="py-2.5 px-3 text-right font-medium whitespace-nowrap">Tỷ trọng DT</th>
                <th className="py-2.5 px-3 text-right font-medium whitespace-nowrap">Đóng góp LN</th>
                <th className="py-2.5 px-3 text-right font-medium whitespace-nowrap">
                  {company.statementType === 'bank' ? 'NIM / Biên mảng' : 'Biên gộp / mảng'}
                </th>
                <th className="py-2.5 px-3 text-right font-medium whitespace-nowrap">Tăng trưởng YoY</th>
                <th className="py-2.5 pl-4 text-left font-medium">Động lực kiếm tiền chính</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {company.segments.map((seg) => (
                <tr
                  key={seg.name}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="py-3 pr-4 font-medium text-slate-900 dark:text-slate-100">
                    {seg.name}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                    {formatNumber(seg.revenueSharePct, 1)}%
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                    {formatNumber(seg.profitSharePct, 1)}%
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                    {formatNumber(seg.marginPct, 1)}%
                  </td>
                  <td
                    className={`py-3 px-3 text-right font-mono tabular-nums font-medium ${getChangeTextClass(
                      seg.growthYoY
                    )}`}
                  >
                    {formatSigned(seg.growthYoY, 1, '%')}
                  </td>
                  <td className="py-3 pl-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                    {seg.driver}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Key Issues, Strengths, Deals & Cash Flow Health */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Left: Strengths & Catalysts/Deals */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Điểm mạnh cốt lõi & Lợi thế cạnh tranh
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Các yếu tố nền tảng hỗ trợ tăng trưởng dài hạn của {company.symbol}
              </p>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {company.strengths.map((item) => (
                <div key={item.title} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {item.title}
                    </span>
                    <span className="text-xs font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
                      {item.metric}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-2.5">
            <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              Các deal & Chất xúc tác riêng đang theo dõi
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              {company.dealsAndCatalysts.map((deal, idx) => (
                <li key={deal} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="font-mono text-slate-400 dark:text-slate-500 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{deal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Watchpoints / Issues & Financial Health Diagnostics */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Vấn đề trọng yếu & Rủi ro cần lưu ý
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Các điểm nghẽn từ báo cáo tài chính mà nhà đầu tư cần giám sát qua từng quý
              </p>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {company.watchpoints.map((item) => (
                <div key={item.title} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {item.title}
                    </span>
                    <span className="text-xs font-mono tabular-nums font-semibold text-amber-700 dark:text-amber-400">
                      {item.metric}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Financial Health & Cash Flow Quality Check */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3">
            <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              Kiểm định chất lượng dòng tiền & cấu trúc tài chính
            </h4>
            <div className="grid grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-950/70 rounded-md p-3">
              <div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">CFO / LNST</div>
                <div
                  className={`mt-0.5 text-sm font-mono tabular-nums font-semibold ${
                    company.cashFlowSummary.cfoToNetProfit >= 1
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  {formatNumber(company.cashFlowSummary.cfoToNetProfit, 2)}x
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {company.statementType === 'bank' ? 'Tài sản / VCSH' : 'Nợ vay / VCSH'}
                </div>
                <div className="mt-0.5 text-sm font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                  {formatNumber(company.cashFlowSummary.debtToEquity, 2)}x
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {company.cashFlowSummary.metric3Label}
                </div>
                <div className="mt-0.5 text-sm font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {company.cashFlowSummary.metric3Value}
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {company.cashFlowSummary.verdict}
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Professional Multi-Period Financial Statements */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        {/* Statement Controls Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Báo cáo tài chính chi tiết — {company.symbol}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Đơn vị: Tỷ đồng (trừ các chỉ tiêu ghi chú %) · Chuẩn phân loại riêng cho nhóm {company.sectorLabel}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Statement Type Switcher */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-md overflow-x-auto">
              {(
                [
                  { id: 'income', label: 'Kết quả kinh doanh' },
                  { id: 'balance', label: 'Cân đối kế toán' },
                  { id: 'cashflow', label: 'Lưu chuyển tiền tệ' },
                  { id: 'charts', label: 'Biểu đồ tài chính' },
                ] as const
              ).map((tab) => {
                const active = statementTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatementTab(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Period Toggle */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-md shrink-0">
              <button
                type="button"
                onClick={() => setPeriodMode('annual')}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                  periodMode === 'annual'
                    ? 'bg-[#0F4C81] text-white dark:bg-sky-600'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Theo Năm
              </button>
              <button
                type="button"
                onClick={() => setPeriodMode('quarterly')}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                  periodMode === 'quarterly'
                    ? 'bg-[#0F4C81] text-white dark:bg-sky-600'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Theo Quý
              </button>
            </div>
          </div>
        </div>

        {/* Statement Table or Financial Charts */}
        {statementTab !== 'charts' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-950/70 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  <th className="py-3 pl-5 pr-4 text-left font-medium min-w-[260px]">
                    Chỉ tiêu tài chính
                  </th>
                  {periods.map((p) => (
                    <th
                      key={p}
                      className="py-3 px-4 text-right font-mono font-medium whitespace-nowrap"
                    >
                      {p}
                    </th>
                  ))}
                  <th className="py-3 pl-4 pr-5 text-right font-medium whitespace-nowrap">
                    {periodMode === 'annual' ? 'Tăng trưởng 2025' : 'So quý trước'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {activeRows.map((row) => {
                  const values = periodMode === 'annual' ? row.annual : row.quarterly;
                  const latest = values[values.length - 1];
                  const prev = values[values.length - 2];
                  const isPercentUnit = row.unit === '%';
                  const delta =
                    isPercentUnit
                      ? latest - prev
                      : prev !== 0
                      ? ((latest - prev) / Math.abs(prev)) * 100
                      : 0;

                  return (
                    <tr
                      key={row.id}
                      className={`${
                        row.isHighlight
                          ? 'bg-slate-50/70 dark:bg-slate-800/35 font-semibold'
                          : 'hover:bg-slate-50/50 dark:hover:bg-slate-800/25'
                      } transition-colors`}
                    >
                      <td
                        className={`py-3 pr-4 ${
                          row.isSubItem
                            ? 'pl-9 text-slate-600 dark:text-slate-300'
                            : 'pl-5 text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {row.label}
                      </td>
                      {values.map((val, idx) => (
                        <td
                          key={`${row.id}-${idx}`}
                          className={`py-3 px-4 text-right font-mono tabular-nums whitespace-nowrap ${
                            row.isHighlight
                              ? 'text-slate-900 dark:text-slate-50'
                              : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {isPercentUnit
                            ? `${formatNumber(val, val < 10 ? 2 : 0)}%`
                            : formatNumber(val, 0)}
                        </td>
                      ))}
                      <td
                        className={`py-3 pl-4 pr-5 text-right font-mono tabular-nums whitespace-nowrap font-medium ${getChangeTextClass(
                          delta
                        )}`}
                      >
                        {isPercentUnit
                          ? `${formatSigned(delta, 2, ' đpt')}`
                          : formatSigned(delta, 1, '%')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue & Net Profit + ROE Composed Chart */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {revenueLabel} & Lợi nhuận sau thuế (tỷ đồng)
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Kết hợp đường ROE (%) theo trục phải
                  </p>
                </div>
                <BarChart2 className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={chartSeries} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                    <XAxis
                      dataKey="period"
                      tick={{ fontSize: 11, fill: axisTextColor }}
                      axisLine={{ stroke: gridColor }}
                      tickLine={false}
                    />
                    <YAxis
                      yAxisId="left"
                      tick={{ fontSize: 11, fill: axisTextColor }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${formatNumber(v / 1000, 0)}k`}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fontSize: 11, fill: axisTextColor }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${v}%`}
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
                        const label = String(name);
                        if (label === 'ROE (%)') return [`${formatNumber(num, 1)}%`, label];
                        return [`${formatNumber(num, 0)} tỷ`, label];
                      }}
                    />
                    <Bar
                      yAxisId="left"
                      dataKey="revenueBn"
                      name={revenueLabel}
                      fill={isDark ? '#38BDF8' : '#0F4C81'}
                      radius={[3, 3, 0, 0]}
                      maxBarSize={32}
                    />
                    <Bar
                      yAxisId="left"
                      dataKey="netProfitBn"
                      name="Lợi nhuận sau thuế"
                      fill={isDark ? '#34D399' : '#0D9488'}
                      radius={[3, 3, 0, 0]}
                      maxBarSize={32}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="roe"
                      name="ROE (%)"
                      stroke="#D97706"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Margin / NIM Trend Chart */}
            <div className="space-y-3">
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Xu hướng hiệu suất sinh lời — {marginLabel}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Theo dõi khả năng giữ biên lợi nhuận qua các chu kỳ kinh doanh
                </p>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartSeries} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                    <XAxis
                      dataKey="period"
                      tick={{ fontSize: 11, fill: axisTextColor }}
                      axisLine={{ stroke: gridColor }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: axisTextColor }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: tooltipBg,
                        borderColor: tooltipBorder,
                        borderRadius: '6px',
                        fontSize: '12px',
                      }}
                      formatter={(val: unknown) => [`${formatNumber(Number(val), 2)}%`, marginLabel]}
                    />
                    <Line
                      type="monotone"
                      dataKey="marginPct"
                      name={marginLabel}
                      stroke={isDark ? '#38BDF8' : '#0F4C81'}
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
