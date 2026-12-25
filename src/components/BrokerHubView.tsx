import React, { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  Check,
  Copy,
  Download,
  Plus,
  RotateCcw,
  Sunrise,
  Sunset,
  Trash2,
} from 'lucide-react';
import { MARKET_INDICES, SECTORS_DATA, SESSION_META } from '../data/marketData';
import {
  BrokerWatchItem,
  COMMODITIES_DATA,
  DEFAULT_BROKER_WATCHLIST,
  MACRO_INDICATORS,
  PROPRIETARY_DESK_SUMMARY,
} from '../data/extendedData';
import { DESK_FLOW_BY_HORIZON, TOP_MONEY_INFLOW_STOCKS } from '../data/flowRotationData';
import { formatBillions, formatNumber, formatSigned, getChangeTextClass } from '../utils/formatters';

type BrokerSubTab = 'morning_brief' | 'eod_brief' | 'watchlist_calc';
type BriefStyle = 'concise' | 'detailed';

const STORAGE_KEY_WATCHLIST = 'vnm_lite_broker_watchlist_v1';
const STORAGE_KEY_SIGNATURE = 'vnm_lite_broker_signature_v1';

interface MorningConfig {
  style: BriefStyle;
  stance: 'Tích cực — Ưu tiên nắm giữ' | 'Trung lập — Chọn lọc ngành' | 'Thận trọng — Quản trị tỷ trọng';
  supportZone: string;
  resistanceZone: string;
  includeGlobalMacro: boolean;
  includeMarketPlan: boolean;
  includeSectors: boolean;
  includeWatchlist: boolean;
  includeEvents: boolean;
  customNote: string;
}

interface EodConfig {
  style: BriefStyle;
  sessionTone:
    | 'Dòng tiền lan tỏa, dẫn dắt rõ nét'
    | 'Tăng điểm phân hóa theo nhóm đầu ngành'
    | 'Rung lắc tích lũy, chốt lời ngắn hạn'
    | 'Điều chỉnh, ưu tiên quản trị rủi ro';
  nextSessionPlan: string;
  includeIndexLiquidity: boolean;
  includeInstitutionalFlow: boolean;
  includeSectorRotation: boolean;
  includeWatchlistUpdate: boolean;
  includeActionPlan: boolean;
  customNote: string;
}

function buildMorningBrief(
  cfg: MorningConfig,
  watchlist: BrokerWatchItem[],
  signature: string
): string {
  const vni = MARKET_INDICES[0];
  const leading = SECTORS_DATA.filter((s) => s.phase === 'leading')
    .map((s) => s.shortName)
    .join(', ');
  const improving = SECTORS_DATA.filter((s) => s.phase === 'improving')
    .map((s) => s.shortName)
    .join(', ');

  const usdVnd = MACRO_INDICATORS.find((m) => m.id === 'usdvnd')?.value || '25.280';
  const dxy = MACRO_INDICATORS.find((m) => m.id === 'dxy')?.value || '104,15';
  const deposit = MACRO_INDICATORS.find((m) => m.id === 'deposit12m')?.value || '4,80%';
  const brent = COMMODITIES_DATA.find((c) => c.id === 'brent');
  const hrc = COMMODITIES_DATA.find((c) => c.id === 'hrc');
  const gold = COMMODITIES_DATA.find((c) => c.id === 'gold');

  const activeWatch = watchlist.filter((w) => w.status !== 'Chốt lời').slice(0, 5);
  const sections: string[] = [];

  sections.push(`BẢN TIN THỊ TRƯỜNG ĐẦU NGÀY — ${SESSION_META.dateLabel}`);
  sections.push(`Góc nhìn trong ngày: ${cfg.stance}`);

  if (cfg.includeGlobalMacro) {
    if (cfg.style === 'concise') {
      sections.push(
        [
          `1. Vĩ mô & Liên thị trường:`,
          `• Tỷ giá USD/VND quanh ${usdVnd} | DXY ${dxy} | Lãi suất 12T ổn định ${deposit}.`,
          `• Hàng hóa: Dầu Brent ${brent ? formatNumber(brent.price, 1) : '74,8'} USD (${brent ? formatSigned(brent.change1D, 1, '%') : '+0,8%'}), HRC ${hrc ? formatSigned(hrc.change1M, 1, '%/tháng') : '+4,2%/tháng'}, Vàng ${gold ? formatSigned(gold.change1M, 1, '%/tháng') : '+3,1%/tháng'}.`,
        ].join('\n')
      );
    } else {
      sections.push(
        [
          `1. Điểm tin Vĩ mô & Hàng hóa trước giờ mở cửa:`,
          `• Trong nước: Tỷ giá USD/VND duy trì ổn định quanh ${usdVnd}, mặt bằng lãi suất huy động 12 tháng giữ ở vùng thấp ${deposit}, tiếp tục hỗ trợ định giá cổ phiếu.`,
          `• Quốc tế: Chỉ số DXY quanh ${dxy}, áp lực tỷ giá hạ nhiệt tạo điều kiện cho khối ngoại quay lại mua ròng các mã đầu ngành.`,
          `• Hàng hóa đáng chú ý: Dầu Brent ${brent ? `${formatNumber(brent.price, 2)} USD (${formatSigned(brent.change1D, 2, '%')})` : '74,8 USD'}, Thép HRC (${hrc ? formatSigned(hrc.change1M, 1, '% 1Th') : '+4,2%'}), Vàng thế giới (${gold ? formatSigned(gold.change1M, 1, '% 1Th') : '+3,1%'}).`,
        ].join('\n')
      );
    }
  }

  if (cfg.includeMarketPlan) {
    sections.push(
      [
        `2. Kịch bản VN-Index phiên sáng:`,
        `• Mốc tham chiếu gần nhất: ${formatNumber(vni.value, 2)} điểm | Vùng hỗ trợ: ${cfg.supportZone} | Vùng kháng cự: ${cfg.resistanceZone}.`,
        cfg.style === 'detailed'
          ? `• Định giá thị trường chung (P/E VN-Index ~13,3x) vẫn chiết khấu so với trung bình 5 năm (14,8x), dòng tiền lớn duy trì tốt trên nền thanh khoản ~19 nghìn tỷ.`
          : `• Ưu tiên quan sát độ rộng và thanh khoản đầu phiên, hạn chế mua đuổi khi chỉ số tiến sát kháng cự ${cfg.resistanceZone}.`,
      ].join('\n')
    );
  }

  if (cfg.includeSectors) {
    sections.push(
      [
        `3. Nhóm ngành trọng tâm hôm nay:`,
        `• Nhóm Dẫn dắt (giữ vị thế): ${leading}.`,
        `• Nhóm Đang Hồi phục (canh điểm vào nhịp chỉnh): ${improving}.`,
      ].join('\n')
    );
  }

  if (cfg.includeWatchlist && activeWatch.length > 0) {
    const watchLines = activeWatch.map((w) =>
      cfg.style === 'detailed'
        ? `• ${w.symbol} (${w.sector}): Vùng mua ${w.buyZone} | Mục tiêu ${formatNumber(w.targetPrice, 1)} | Cắt lỗ ${formatNumber(w.stopLoss, 1)} — ${w.thesis}`
        : `• ${w.symbol}: Vùng mua ${w.buyZone} | Target ${formatNumber(w.targetPrice, 1)} | SL ${formatNumber(w.stopLoss, 1)}`
    );
    sections.push([`4. Cổ phiếu chú ý trong ngày:`, ...watchLines].join('\n'));
  }

  if (cfg.includeEvents) {
    sections.push(
      [
        `5. Sự kiện & Lịch lưu ý trong phiên:`,
        `• Theo dõi diễn biến giao dịch khối ngoại tại nhóm VN30 (FPT, TCB, SSI, HPG) và lịch chốt quyền cổ tức / cập nhật KQKD quý mới của các mã đầu ngành.`,
      ].join('\n')
    );
  }

  if (cfg.customNote.trim()) {
    sections.push(`Ghi chú thêm: ${cfg.customNote.trim()}`);
  }

  sections.push(`Chúc Quý Anh/Chị một phiên giao dịch hiệu quả!\n— ${signature || 'Team Tư vấn Đầu tư'}`);
  return sections.join('\n\n');
}

function buildEodBrief(
  cfg: EodConfig,
  watchlist: BrokerWatchItem[],
  signature: string
): string {
  const vni = MARKET_INDICES[0];
  const vn30 = MARKET_INDICES[1];
  const leading = SECTORS_DATA.filter((s) => s.phase === 'leading')
    .map((s) => s.shortName)
    .join(', ');
  const improving = SECTORS_DATA.filter((s) => s.phase === 'improving')
    .map((s) => s.shortName)
    .join(', ');
  const lagging = SECTORS_DATA.filter((s) => s.phase === 'lagging')
    .map((s) => s.shortName)
    .join(', ');

  const desk1P = DESK_FLOW_BY_HORIZON['1P'];
  const topForeignBuys = desk1P.foreignTopBuys
    .slice(0, 4)
    .map((x) => `${x.symbol} (+${formatNumber(x.netValueBn, 0)} tỷ)`)
    .join(', ');
  const topForeignSells = desk1P.foreignTopSells
    .slice(0, 3)
    .map((x) => `${x.symbol} (${formatNumber(x.netValueBn, 0)} tỷ)`)
    .join(', ');
  const topPropBuys = desk1P.propTopBuys
    .slice(0, 4)
    .map((x) => `${x.symbol} (+${formatNumber(x.netValueBn, 0)} tỷ)`)
    .join(', ');
  const topInflow = TOP_MONEY_INFLOW_STOCKS.slice(0, 5)
    .map((s) => `${s.symbol} (${formatSigned(s.changePercent, 1, '%')})`)
    .join(', ');

  const sections: string[] = [];
  sections.push(`BẢN TIN TỔNG KẾT CUỐI NGÀY — ${SESSION_META.dateLabel}`);
  sections.push(`Trạng thái phiên: ${cfg.sessionTone}`);

  if (cfg.includeIndexLiquidity) {
    sections.push(
      [
        `1. Diễn biến Chỉ số & Thanh khoản:`,
        `• VN-Index đóng cửa tại ${formatNumber(vni.value, 2)} điểm (${formatSigned(vni.change, 2)} | ${formatSigned(vni.changePercent, 2, '%')}).`,
        `• VN30 đạt ${formatNumber(vn30.value, 2)} điểm (${formatSigned(vn30.changePercent, 2, '%')}), tiếp tục giữ vai trò nâng đỡ chỉ số chung.`,
        `• Thanh khoản HOSE đạt ${formatBillions(vni.valueBn)} (+15,6% so với TB 20 phiên). Độ rộng thị trường: ${vni.advancers} mã tăng / ${vni.unchanged} đứng giá / ${vni.decliners} mã giảm.`,
      ].join('\n')
    );
  }

  if (cfg.includeInstitutionalFlow) {
    if (cfg.style === 'concise') {
      sections.push(
        [
          `2. Dòng tiền Khối ngoại & Tự doanh:`,
          `• Khối ngoại ròng ${formatSigned(SESSION_META.foreignNetTotalBn, 1, ' tỷ')} — Mua mạnh: ${topForeignBuys}.`,
          `• Tự doanh CTCK ròng ${formatSigned(PROPRIETARY_DESK_SUMMARY.totalNetBn, 1, ' tỷ')} — Gom chính: ${topPropBuys}.`,
        ].join('\n')
      );
    } else {
      sections.push(
        [
          `2. Giao dịch Khối ngoại & Tự doanh CTCK:`,
          `• Khối ngoại giao dịch ròng ${formatSigned(SESSION_META.foreignNetTotalBn, 1, ' tỷ')}: tập trung mua ròng ${topForeignBuys}; bán ròng ở ${topForeignSells}.`,
          `• Tự doanh CTCK giao dịch ròng ${formatSigned(PROPRIETARY_DESK_SUMMARY.totalNetBn, 1, ' tỷ')}: đồng thuận giải ngân vào ${topPropBuys}.`,
          `• Cổ phiếu hút tiền chủ động nổi bật: ${topInflow}.`,
        ].join('\n')
      );
    }
  }

  if (cfg.includeSectorRotation) {
    sections.push(
      [
        `3. Luân chuyển dòng tiền nhóm ngành:`,
        `• Dẫn dắt đà tăng: ${leading}.`,
        `• Cải thiện & Hồi phục tốt: ${improving}.`,
        `• Yếu hơn thị trường chung: ${lagging}.`,
      ].join('\n')
    );
  }

  if (cfg.includeWatchlistUpdate && watchlist.length > 0) {
    const watchSummary = watchlist.slice(0, 5).map((w) => {
      const upside = ((w.targetPrice - w.currentPrice) / w.currentPrice) * 100;
      return `• ${w.symbol} (${w.status}): Đóng cửa ${formatNumber(w.currentPrice, 2)} | Mục tiêu ${formatNumber(w.targetPrice, 1)} (${formatSigned(upside, 1, '%')}) | Cắt lỗ ${formatNumber(w.stopLoss, 1)}`;
    });
    sections.push([`4. Cập nhật Danh mục khuyến nghị Team:`, ...watchSummary].join('\n'));
  }

  if (cfg.includeActionPlan) {
    sections.push(
      [
        `5. Chiến lược phiên giao dịch kế tiếp:`,
        `• ${cfg.nextSessionPlan}`,
      ].join('\n')
    );
  }

  if (cfg.customNote.trim()) {
    sections.push(`Ghi chú cuối ngày: ${cfg.customNote.trim()}`);
  }

  sections.push(`Trân trọng cảm ơn Quý Anh/Chị!\n— ${signature || 'Team Tư vấn Đầu tư'}`);
  return sections.join('\n\n');
}

const STATUS_CYCLE: BrokerWatchItem['status'][] = ['Chờ mua', 'Đang nắm giữ', 'Chốt lời'];

export const BrokerHubView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<BrokerSubTab>('morning_brief');

  const [signature, setSignature] = useState<string>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY_SIGNATURE) || 'Team Tư vấn Đầu tư VNM';
    } catch {
      return 'Team Tư vấn Đầu tư VNM';
    }
  });

  const [watchlist, setWatchlist] = useState<BrokerWatchItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_WATCHLIST);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_BROKER_WATCHLIST;
  });

  // Morning Brief Builder state
  const [morningCfg, setMorningCfg] = useState<MorningConfig>({
    style: 'concise',
    stance: 'Tích cực — Ưu tiên nắm giữ',
    supportZone: '1.265 – 1.275',
    resistanceZone: '1.300 – 1.310',
    includeGlobalMacro: true,
    includeMarketPlan: true,
    includeSectors: true,
    includeWatchlist: true,
    includeEvents: true,
    customNote: '',
  });
  const [morningManualText, setMorningManualText] = useState<string | null>(null);
  const [copiedMorning, setCopiedMorning] = useState(false);

  // End-of-Day Brief Builder state
  const [eodCfg, setEodCfg] = useState<EodConfig>({
    style: 'detailed',
    sessionTone: 'Dòng tiền lan tỏa, dẫn dắt rõ nét',
    nextSessionPlan:
      'Duy trì tỷ trọng cổ phiếu 70 – 80% ở các mã đầu ngành Dẫn dắt; tận dụng nhịp rung lắc trong phiên để gia tăng nhóm Hồi phục (Thép, BĐS KCN), không mua đuổi khi chỉ số chạm kháng cự.',
    includeIndexLiquidity: true,
    includeInstitutionalFlow: true,
    includeSectorRotation: true,
    includeWatchlistUpdate: true,
    includeActionPlan: true,
    customNote: '',
  });
  const [eodManualText, setEodManualText] = useState<string | null>(null);
  const [copiedEod, setCopiedEod] = useState(false);

  // Watchlist add form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSymbol, setNewSymbol] = useState('');
  const [newSector, setNewSector] = useState('Ngân hàng');
  const [newBuyZone, setNewBuyZone] = useState('');
  const [newCurrent, setNewCurrent] = useState('');
  const [newTarget, setNewTarget] = useState('');
  const [newStop, setNewStop] = useState('');
  const [newThesis, setNewThesis] = useState('');

  // Broker quick R:R & Position Sizing Calculator
  const [navMillion, setNavMillion] = useState<number>(500);
  const [riskPct, setRiskPct] = useState<number>(1.5);
  const [entryPrice, setEntryPrice] = useState<number>(24.5);
  const [targetPrice, setTargetPrice] = useState<number>(28.0);
  const [stopPrice, setStopPrice] = useState<number>(22.8);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_WATCHLIST, JSON.stringify(watchlist));
    } catch {
      // ignore
    }
  }, [watchlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_SIGNATURE, signature);
    } catch {
      // ignore
    }
  }, [signature]);

  const generatedMorningText = useMemo(
    () => buildMorningBrief(morningCfg, watchlist, signature),
    [morningCfg, watchlist, signature]
  );
  const activeMorningText = morningManualText ?? generatedMorningText;

  const generatedEodText = useMemo(
    () => buildEodBrief(eodCfg, watchlist, signature),
    [eodCfg, watchlist, signature]
  );
  const activeEodText = eodManualText ?? generatedEodText;

  const updateMorningCfg = <K extends keyof MorningConfig>(key: K, val: MorningConfig[K]) => {
    setMorningManualText(null);
    setMorningCfg((prev) => ({ ...prev, [key]: val }));
  };

  const updateEodCfg = <K extends keyof EodConfig>(key: K, val: EodConfig[K]) => {
    setEodManualText(null);
    setEodCfg((prev) => ({ ...prev, [key]: val }));
  };

  const handleCopyText = (text: string, which: 'morning' | 'eod') => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    if (which === 'morning') {
      setCopiedMorning(true);
      window.setTimeout(() => setCopiedMorning(false), 2000);
    } else {
      setCopiedEod(true);
      window.setTimeout(() => setCopiedEod(false), 2000);
    }
  };

  const handleDownloadTxt = (text: string, filename: string) => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCycleStatus = (id: string) => {
    setWatchlist((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextIdx = (STATUS_CYCLE.indexOf(item.status) + 1) % STATUS_CYCLE.length;
        return { ...item, status: STATUS_CYCLE[nextIdx] };
      })
    );
  };

  const handleDeleteWatchItem = (id: string) => {
    setWatchlist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddWatchItem = (e: React.FormEvent) => {
    e.preventDefault();
    const sym = newSymbol.trim().toUpperCase();
    const curr = parseFloat(newCurrent);
    const tgt = parseFloat(newTarget);
    const sl = parseFloat(newStop);
    if (!sym || Number.isNaN(curr) || Number.isNaN(tgt) || Number.isNaN(sl)) return;

    const item: BrokerWatchItem = {
      id: `w-${Date.now()}`,
      symbol: sym,
      sector: newSector,
      buyZone: newBuyZone.trim() || `${formatNumber(curr * 0.98, 2)} - ${formatNumber(curr, 2)}`,
      currentPrice: curr,
      targetPrice: tgt,
      stopLoss: sl,
      status: 'Chờ mua',
      thesis: newThesis.trim() || 'Theo dõi nhịp tích lũy theo dòng tiền ngành.',
    };

    setWatchlist((prev) => [item, ...prev]);
    setNewSymbol('');
    setNewBuyZone('');
    setNewCurrent('');
    setNewTarget('');
    setNewStop('');
    setNewThesis('');
    setShowAddForm(false);
  };

  const handleLoadToCalc = (item: BrokerWatchItem) => {
    setEntryPrice(item.currentPrice);
    setTargetPrice(item.targetPrice);
    setStopPrice(item.stopLoss);
  };

  // Position Sizing Math (Vietnamese stock price in nghìn VNĐ, lot = 100 CP)
  const riskPerShare = Math.max(entryPrice - stopPrice, 0.01);
  const rewardPerShare = Math.max(targetPrice - entryPrice, 0);
  const rrRatio = rewardPerShare / riskPerShare;
  const maxRiskVnd = navMillion * 1_000_000 * (riskPct / 100);
  const rawShares = maxRiskVnd / (riskPerShare * 1000);
  const suggestedShares = Math.max(100, Math.floor(rawShares / 100) * 100);
  const positionValueMillion = (suggestedShares * entryPrice * 1000) / 1_000_000;
  const navAllocationPct = navMillion > 0 ? (positionValueMillion / navMillion) * 100 : 0;
  const expectedProfitMillion = (suggestedShares * rewardPerShare * 1000) / 1_000_000;
  const expectedLossMillion = (suggestedShares * riskPerShare * 1000) / 1_000_000;

  const getStatusClass = (status: BrokerWatchItem['status']) => {
    if (status === 'Đang nắm giữ') return 'text-emerald-700 dark:text-emerald-400';
    if (status === 'Chờ mua') return 'text-sky-700 dark:text-sky-400';
    return 'text-amber-700 dark:text-amber-400';
  };

  return (
    <div className="space-y-6">
      {/* Workspace Header & 3-Tab Switcher */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Công cụ Dành cho Môi giới (Broker Hub)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Soạn nhanh Bản tin Sáng, Bản tin Cuối ngày gửi Room khách hàng và quản trị Danh mục / Đi vốn R:R cho cả nhóm
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md self-start xl:self-auto shrink-0"
          role="tablist"
          aria-label="Chức năng Góc Môi giới"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSubTab === 'morning_brief'}
            onClick={() => setActiveSubTab('morning_brief')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSubTab === 'morning_brief'
                ? 'bg-[#0F4C81] text-white dark:bg-sky-600'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Sunrise className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tạo Bản tin Sáng</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSubTab === 'eod_brief'}
            onClick={() => setActiveSubTab('eod_brief')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSubTab === 'eod_brief'
                ? 'bg-[#0F4C81] text-white dark:bg-sky-600'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Sunset className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tạo Bản tin Cuối ngày</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSubTab === 'watchlist_calc'}
            onClick={() => setActiveSubTab('watchlist_calc')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSubTab === 'watchlist_calc'
                ? 'bg-[#0F4C81] text-white dark:bg-sky-600'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Danh mục & Đi vốn R:R</span>
          </button>
        </div>
      </div>

      {/* ================================================================= */}
      {/* TAB 1: TẠO BẢN TIN SÁNG (MORNING BRIEF BUILDER)                   */}
      {/* ================================================================= */}
      {activeSubTab === 'morning_brief' && (
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          {/* Left: Configuration Controls */}
          <div className="xl:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-4">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Cấu hình Bản tin Sáng (Trước 09:00)
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Chọn góc nhìn, mốc kỹ thuật và các mục muốn tự động tổng hợp cho Room khách hàng
              </p>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    Chữ ký Broker / Nhóm
                  </label>
                  <input
                    type="text"
                    value={signature}
                    onChange={(e) => {
                      setMorningManualText(null);
                      setSignature(e.target.value);
                    }}
                    className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    Độ dài bản tin
                  </label>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-md">
                    <button
                      type="button"
                      onClick={() => updateMorningCfg('style', 'concise')}
                      className={`py-1.5 rounded-sm font-medium transition-colors cursor-pointer ${
                        morningCfg.style === 'concise'
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Ngắn gọn
                    </button>
                    <button
                      type="button"
                      onClick={() => updateMorningCfg('style', 'detailed')}
                      className={`py-1.5 rounded-sm font-medium transition-colors cursor-pointer ${
                        morningCfg.style === 'detailed'
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Chuyên sâu
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1">
                  Góc nhìn thị trường đầu ngày
                </label>
                <select
                  value={morningCfg.stance}
                  onChange={(e) =>
                    updateMorningCfg('stance', e.target.value as MorningConfig['stance'])
                  }
                  className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 cursor-pointer"
                >
                  <option value="Tích cực — Ưu tiên nắm giữ">Tích cực — Ưu tiên nắm giữ</option>
                  <option value="Trung lập — Chọn lọc ngành">Trung lập — Chọn lọc ngành</option>
                  <option value="Thận trọng — Quản trị tỷ trọng">Thận trọng — Quản trị tỷ trọng</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    Hỗ trợ VN-Index
                  </label>
                  <input
                    type="text"
                    value={morningCfg.supportZone}
                    onChange={(e) => updateMorningCfg('supportZone', e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    Kháng cự VN-Index
                  </label>
                  <input
                    type="text"
                    value={morningCfg.resistanceZone}
                    onChange={(e) => updateMorningCfg('resistanceZone', e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <div className="font-medium text-slate-700 dark:text-slate-300">
                  Các mục tự động tổng hợp:
                </div>
                {(
                  [
                    { key: 'includeGlobalMacro', label: 'Vĩ mô, Tỷ giá, DXY & Giá hàng hóa' },
                    { key: 'includeMarketPlan', label: 'Kịch bản VN-Index & Mốc Hỗ trợ / Kháng cự' },
                    { key: 'includeSectors', label: 'Nhóm ngành Dẫn dắt & Hồi phục theo RRG' },
                    { key: 'includeWatchlist', label: `Cổ phiếu chú ý từ Danh mục Team (${watchlist.length} mã)` },
                    { key: 'includeEvents', label: 'Sự kiện doanh nghiệp & Lịch lưu ý trong phiên' },
                  ] as const
                ).map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={morningCfg[item.key]}
                      onChange={(e) => updateMorningCfg(item.key, e.target.checked)}
                      className="w-3.5 h-3.5 accent-[#0F4C81] dark:accent-sky-500 cursor-pointer"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1">
                  Ghi chú thêm của riêng bạn (tùy chọn)
                </label>
                <input
                  type="text"
                  placeholder="VD: Lưu ý hôm nay đáo hạn phái sinh, ưu tiên quản trị margin..."
                  value={morningCfg.customNote}
                  onChange={(e) => updateMorningCfg('customNote', e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          {/* Right: Live Editable Preview & Export */}
          <div className="xl:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 flex flex-col justify-between">
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Xem trước & Chỉnh sửa Bản tin Sáng
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    {activeMorningText.length} ký tự · Sẵn sàng dán vào Zalo / Telegram
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {morningManualText !== null && (
                    <button
                      type="button"
                      onClick={() => setMorningManualText(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tạo lại mẫu</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadTxt(activeMorningText, `ban-tin-sang-${SESSION_META.dateLabel.replace(/\//g, '-')}.txt`)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tải .txt</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyText(activeMorningText, 'morning')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md bg-[#0F4C81] hover:bg-[#0B3B66] dark:bg-sky-600 dark:hover:bg-sky-500 text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedMorning ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Sao chép Bản tin Sáng</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <textarea
                value={activeMorningText}
                onChange={(e) => setMorningManualText(e.target.value)}
                rows={16}
                aria-label="Nội dung bản tin sáng gửi khách hàng"
                className="w-full flex-1 min-h-[360px] rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 px-4 py-3 text-xs sm:text-sm font-sans text-slate-800 dark:text-slate-200 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0F4C81]/30 dark:focus:ring-sky-400/30"
              />
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* TAB 2: TẠO BẢN TIN CUỐI NGÀY (END-OF-DAY BRIEF BUILDER)           */}
      {/* ================================================================= */}
      {activeSubTab === 'eod_brief' && (
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          {/* Left: Configuration Controls */}
          <div className="xl:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-4">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Cấu hình Bản tin Cuối ngày (Sau 15:00)
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Tự động lấy số liệu đóng cửa VN-Index, thanh khoản, Khối ngoại, Tự doanh và danh mục Team
              </p>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    Chữ ký Broker / Nhóm
                  </label>
                  <input
                    type="text"
                    value={signature}
                    onChange={(e) => {
                      setEodManualText(null);
                      setSignature(e.target.value);
                    }}
                    className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    Độ dài bản tin
                  </label>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-md">
                    <button
                      type="button"
                      onClick={() => updateEodCfg('style', 'concise')}
                      className={`py-1.5 rounded-sm font-medium transition-colors cursor-pointer ${
                        eodCfg.style === 'concise'
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Ngắn gọn
                    </button>
                    <button
                      type="button"
                      onClick={() => updateEodCfg('style', 'detailed')}
                      className={`py-1.5 rounded-sm font-medium transition-colors cursor-pointer ${
                        eodCfg.style === 'detailed'
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Chuyên sâu
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1">
                  Đánh giá trạng thái phiên đóng cửa
                </label>
                <select
                  value={eodCfg.sessionTone}
                  onChange={(e) =>
                    updateEodCfg('sessionTone', e.target.value as EodConfig['sessionTone'])
                  }
                  className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 cursor-pointer"
                >
                  <option value="Dòng tiền lan tỏa, dẫn dắt rõ nét">
                    Dòng tiền lan tỏa, dẫn dắt rõ nét
                  </option>
                  <option value="Tăng điểm phân hóa theo nhóm đầu ngành">
                    Tăng điểm phân hóa theo nhóm đầu ngành
                  </option>
                  <option value="Rung lắc tích lũy, chốt lời ngắn hạn">
                    Rung lắc tích lũy, chốt lời ngắn hạn
                  </option>
                  <option value="Điều chỉnh, ưu tiên quản trị rủi ro">
                    Điều chỉnh, ưu tiên quản trị rủi ro
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1">
                  Chiến lược cho phiên ngày mai
                </label>
                <textarea
                  rows={2}
                  value={eodCfg.nextSessionPlan}
                  onChange={(e) => updateEodCfg('nextSessionPlan', e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 leading-relaxed"
                />
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <div className="font-medium text-slate-700 dark:text-slate-300">
                  Các mục tổng kết cuối phiên:
                </div>
                {(
                  [
                    { key: 'includeIndexLiquidity', label: 'Điểm số VN-Index, VN30, Thanh khoản & Độ rộng' },
                    { key: 'includeInstitutionalFlow', label: 'Thống kê Khối ngoại & Tự doanh mua/bán ròng' },
                    { key: 'includeSectorRotation', label: 'Luân chuyển ngành (Dẫn dắt · Hồi phục · Tụt hậu)' },
                    { key: 'includeWatchlistUpdate', label: `Cập nhật hiệu suất Danh mục Team (${watchlist.length} mã)` },
                    { key: 'includeActionPlan', label: 'Chiến lược hành động phiên kế tiếp' },
                  ] as const
                ).map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={eodCfg[item.key]}
                      onChange={(e) => updateEodCfg(item.key, e.target.checked)}
                      className="w-3.5 h-3.5 accent-[#0F4C81] dark:accent-sky-500 cursor-pointer"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1">
                  Ghi chú cuối ngày (tùy chọn)
                </label>
                <input
                  type="text"
                  placeholder="VD: Anh/Chị cần cơ cấu danh mục nhắn riêng để Team hỗ trợ..."
                  value={eodCfg.customNote}
                  onChange={(e) => updateEodCfg('customNote', e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          {/* Right: Live Editable Preview & Export */}
          <div className="xl:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 flex flex-col justify-between">
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Xem trước & Chỉnh sửa Bản tin Cuối ngày
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    {activeEodText.length} ký tự · Sẵn sàng gửi tổng kết cuối phiên
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {eodManualText !== null && (
                    <button
                      type="button"
                      onClick={() => setEodManualText(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tạo lại mẫu</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadTxt(activeEodText, `ban-tin-cuoi-ngay-${SESSION_META.dateLabel.replace(/\//g, '-')}.txt`)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tải .txt</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyText(activeEodText, 'eod')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md bg-[#0F4C81] hover:bg-[#0B3B66] dark:bg-sky-600 dark:hover:bg-sky-500 text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedEod ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Sao chép Bản tin Cuối ngày</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <textarea
                value={activeEodText}
                onChange={(e) => setEodManualText(e.target.value)}
                rows={16}
                aria-label="Nội dung bản tin cuối ngày gửi khách hàng"
                className="w-full flex-1 min-h-[360px] rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 px-4 py-3 text-xs sm:text-sm font-sans text-slate-800 dark:text-slate-200 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0F4C81]/30 dark:focus:ring-sky-400/30"
              />
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* TAB 3: DANH MỤC THEO DÕI TEAM & MÁY TÍNH ĐI VỐN R:R               */}
      {/* ================================================================= */}
      {activeSubTab === 'watchlist_calc' && (
        <div className="space-y-6">
          {/* Position Sizing & R:R Calculator */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
            <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Tính nhanh Đi vốn & Tỷ lệ Lời / Lỗ (R:R)
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Hỗ trợ Broker tư vấn khối lượng mua chuẩn lô 100 CP theo quy mô NAV và điểm cắt lỗ · Bấm vào mã CP ở bảng dưới để nạp nhanh
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    NAV (triệu)
                  </label>
                  <input
                    type="number"
                    min={10}
                    step={50}
                    value={navMillion}
                    onChange={(e) => setNavMillion(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono tabular-nums text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    Rủi ro / lệnh (%)
                  </label>
                  <input
                    type="number"
                    min={0.5}
                    max={10}
                    step={0.5}
                    value={riskPct}
                    onChange={(e) => setRiskPct(Math.max(0.1, Number(e.target.value)))}
                    className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono tabular-nums text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    Giá mua (nghìn)
                  </label>
                  <input
                    type="number"
                    step={0.1}
                    value={entryPrice}
                    onChange={(e) => setEntryPrice(Math.max(0.1, Number(e.target.value)))}
                    className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono tabular-nums text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    Cắt lỗ (nghìn)
                  </label>
                  <input
                    type="number"
                    step={0.1}
                    value={stopPrice}
                    onChange={(e) => setStopPrice(Math.max(0.1, Number(e.target.value)))}
                    className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono tabular-nums text-rose-700 dark:text-rose-400"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    Chốt lời (nghìn)
                  </label>
                  <input
                    type="number"
                    step={0.1}
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(Math.max(0.1, Number(e.target.value)))}
                    className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono tabular-nums text-emerald-700 dark:text-emerald-400"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4 lg:border-l lg:border-slate-200 dark:lg:border-slate-800 lg:pl-6">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">KL đề xuất (lô 100)</div>
                  <div className="mt-0.5 font-mono tabular-nums text-lg font-semibold text-slate-900 dark:text-slate-50">
                    {formatNumber(suggestedShares, 0)} CP
                  </div>
                  <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    ~{formatNumber(positionValueMillion, 1)} tr ({formatNumber(navAllocationPct, 1)}% NAV)
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Tỷ lệ Lời / Lỗ (R:R)</div>
                  <div
                    className={`mt-0.5 font-mono tabular-nums text-lg font-semibold ${
                      rrRatio >= 2
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : rrRatio >= 1.2
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    1 : {formatNumber(rrRatio, 2)}
                  </div>
                  <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    +{formatNumber(expectedProfitMillion, 1)} tr / -{formatNumber(expectedLossMillion, 1)} tr
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Team Broker Watchlist & Recommendation Board */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Danh mục Theo dõi & Khuyến nghị của Team Môi giới
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Mọi thay đổi ở đây tự động cập nhật vào cả Bản tin Sáng và Bản tin Cuối ngày · Bấm Trạng thái để chuyển đổi nhanh
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap self-start"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                {showAddForm ? 'Đóng biểu mẫu' : 'Thêm mã theo dõi'}
              </button>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleAddWatchItem}
                className="p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs"
              >
                <input
                  type="text"
                  required
                  placeholder="Mã CP (VD: CTG)"
                  value={newSymbol}
                  onChange={(e) => setNewSymbol(e.target.value)}
                  className="px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-mono uppercase"
                />
                <input
                  type="text"
                  placeholder="Ngành"
                  value={newSector}
                  onChange={(e) => setNewSector(e.target.value)}
                  className="px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
                <input
                  type="text"
                  placeholder="Vùng mua (VD: 36-37)"
                  value={newBuyZone}
                  onChange={(e) => setNewBuyZone(e.target.value)}
                  className="px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-mono"
                />
                <input
                  type="number"
                  step="0.05"
                  required
                  placeholder="Giá hiện tại"
                  value={newCurrent}
                  onChange={(e) => setNewCurrent(e.target.value)}
                  className="px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-mono"
                />
                <input
                  type="number"
                  step="0.05"
                  required
                  placeholder="Mục tiêu"
                  value={newTarget}
                  onChange={(e) => setNewTarget(e.target.value)}
                  className="px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-mono"
                />
                <input
                  type="number"
                  step="0.05"
                  required
                  placeholder="Cắt lỗ"
                  value={newStop}
                  onChange={(e) => setNewStop(e.target.value)}
                  className="px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-mono"
                />
                <input
                  type="text"
                  placeholder="Luận điểm ngắn cho team môi giới..."
                  value={newThesis}
                  onChange={(e) => setNewThesis(e.target.value)}
                  className="sm:col-span-2 lg:col-span-5 px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-[#0F4C81] hover:bg-[#0B3B66] dark:bg-sky-600 dark:hover:bg-sky-500 text-white font-medium cursor-pointer"
                >
                  Lưu mã
                </button>
              </form>
            )}

            {watchlist.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Chưa có mã nào trong danh mục theo dõi của nhóm.
                </p>
                <button
                  type="button"
                  onClick={() => setShowAddForm(true)}
                  className="mt-3 px-4 py-2 text-xs font-medium rounded-md bg-[#0F4C81] text-white hover:bg-[#0B3B66] cursor-pointer"
                >
                  Thêm mã đầu tiên
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <th className="py-3 pl-6 pr-3">Mã CP</th>
                      <th className="py-3 px-3">Vùng mua</th>
                      <th className="py-3 px-3 text-right">Hiện tại</th>
                      <th className="py-3 px-3 text-right">Mục tiêu</th>
                      <th className="py-3 px-3 text-right">Cắt lỗ</th>
                      <th className="py-3 px-3 text-right">R:R</th>
                      <th className="py-3 px-3">Trạng thái</th>
                      <th className="py-3 px-3 hidden lg:table-cell">Luận điểm nhanh</th>
                      <th className="py-3 pl-2 pr-6 text-right">Xóa</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
                    {watchlist.map((item) => {
                      const upside = ((item.targetPrice - item.currentPrice) / item.currentPrice) * 100;
                      const downside = ((item.stopLoss - item.currentPrice) / item.currentPrice) * 100;
                      const ratio =
                        item.currentPrice > item.stopLoss
                          ? (item.targetPrice - item.currentPrice) / (item.currentPrice - item.stopLoss)
                          : 0;

                      return (
                        <tr
                          key={item.id}
                          className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                        >
                          <td className="py-3 pl-6 pr-3">
                            <button
                              type="button"
                              onClick={() => handleLoadToCalc(item)}
                              title="Nạp vào công cụ tính đi vốn"
                              className="text-left group cursor-pointer"
                            >
                              <div className="font-mono font-semibold text-[#0F4C81] dark:text-sky-400 group-hover:underline">
                                {item.symbol}
                              </div>
                              <div className="text-[11px] text-slate-400 dark:text-slate-500">
                                {item.sector}
                              </div>
                            </button>
                          </td>
                          <td className="py-3 px-3 font-mono tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                            {item.buyZone}
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                            {formatNumber(item.currentPrice, 2)}
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                            <div className="font-medium text-emerald-700 dark:text-emerald-400">
                              {formatNumber(item.targetPrice, 2)}
                            </div>
                            <div className="text-[11px] text-slate-400 dark:text-slate-500">
                              {formatSigned(upside, 1, '%')}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                            <div className="font-medium text-rose-700 dark:text-rose-400">
                              {formatNumber(item.stopLoss, 2)}
                            </div>
                            <div className="text-[11px] text-slate-400 dark:text-slate-500">
                              {formatSigned(downside, 1, '%')}
                            </div>
                          </td>
                          <td
                            className={`py-3 px-3 text-right font-mono tabular-nums font-semibold ${getChangeTextClass(
                              ratio - 1.5
                            )}`}
                          >
                            1:{formatNumber(Math.max(ratio, 0), 1)}
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => handleCycleStatus(item.id)}
                              className={`font-medium hover:underline cursor-pointer ${getStatusClass(
                                item.status
                              )}`}
                            >
                              {item.status}
                            </button>
                          </td>
                          <td className="py-3 px-3 hidden lg:table-cell text-slate-600 dark:text-slate-400 max-w-xs">
                            {item.thesis}
                          </td>
                          <td className="py-3 pl-2 pr-6 text-right">
                            <button
                              type="button"
                              onClick={() => handleDeleteWatchItem(item.id)}
                              aria-label={`Xóa ${item.symbol} khỏi danh sách`}
                              className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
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
      )}
    </div>
  );
};
