import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Grid3X3,
  Maximize2,
  Minimize2,
  Minus,
  MousePointer2,
  RotateCcw,
  Square,
  Trash2,
  TrendingUp,
  Undo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CandlePoint } from '../data/priceBoardData';
import { formatNumber, formatSigned, getChangeTextClass } from '../utils/formatters';

type DrawingTool = 'cursor' | 'trendline' | 'hline' | 'zone' | 'fib';
type ChartRange = '1Th' | '3Th' | '6Th';
type ChartType = 'candlestick' | 'line' | 'area';
type DrawingColorKey = 'blue' | 'amber' | 'emerald' | 'rose';

interface TrendlineDrawing {
  id: string;
  type: 'trendline';
  x1Idx: number;
  y1Price: number;
  x2Idx: number;
  y2Price: number;
  color?: DrawingColorKey;
}

interface HLineDrawing {
  id: string;
  type: 'hline';
  price: number;
  color?: DrawingColorKey;
}

interface ZoneDrawing {
  id: string;
  type: 'zone';
  x1Idx: number;
  y1Price: number;
  x2Idx: number;
  y2Price: number;
  color?: DrawingColorKey;
}

interface FibDrawing {
  id: string;
  type: 'fib';
  x1Idx: number;
  y1Price: number;
  x2Idx: number;
  y2Price: number;
  color?: DrawingColorKey;
}

type ChartDrawing = TrendlineDrawing | HLineDrawing | ZoneDrawing | FibDrawing;

interface ChartPreferences {
  chartType: ChartType;
  showMa20: boolean;
  showMa50: boolean;
  showBB: boolean;
  showVolume: boolean;
  showRsi: boolean;
  showGrid: boolean;
  isExpanded: boolean;
  drawColor: DrawingColorKey;
}

const DEFAULT_PREFS: ChartPreferences = {
  chartType: 'candlestick',
  showMa20: true,
  showMa50: false,
  showBB: false,
  showVolume: true,
  showRsi: false,
  showGrid: true,
  isExpanded: false,
  drawColor: 'blue',
};

const PREFS_STORAGE_KEY = 'vnm_lite_chart_prefs_v1';

const FIB_LEVELS = [0, 0.236, 0.382, 0.5, 0.618, 1];

const COLOR_OPTIONS: {
  key: DrawingColorKey;
  label: string;
  lightStroke: string;
  darkStroke: string;
  lightFill: string;
  darkFill: string;
  swatchClass: string;
}[] = [
  {
    key: 'blue',
    label: 'Xanh dương',
    lightStroke: '#0F4C81',
    darkStroke: '#38BDF8',
    lightFill: 'rgba(15, 76, 129, 0.11)',
    darkFill: 'rgba(56, 189, 248, 0.14)',
    swatchClass: 'bg-[#0F4C81] dark:bg-sky-400',
  },
  {
    key: 'amber',
    label: 'Vàng cam',
    lightStroke: '#D97706',
    darkStroke: '#FBBF24',
    lightFill: 'rgba(217, 119, 6, 0.12)',
    darkFill: 'rgba(251, 191, 36, 0.14)',
    swatchClass: 'bg-amber-600 dark:bg-amber-400',
  },
  {
    key: 'emerald',
    label: 'Xanh lá',
    lightStroke: '#15803D',
    darkStroke: '#4ADE80',
    lightFill: 'rgba(21, 128, 61, 0.11)',
    darkFill: 'rgba(74, 222, 128, 0.14)',
    swatchClass: 'bg-emerald-600 dark:bg-emerald-400',
  },
  {
    key: 'rose',
    label: 'Đỏ',
    lightStroke: '#DC2626',
    darkStroke: '#F87171',
    lightFill: 'rgba(220, 38, 38, 0.11)',
    darkFill: 'rgba(248, 113, 113, 0.14)',
    swatchClass: 'bg-rose-600 dark:bg-rose-400',
  },
];

function resolveColorStyle(key: DrawingColorKey | undefined, isDark: boolean) {
  const found = COLOR_OPTIONS.find((c) => c.key === key) || COLOR_OPTIONS[0];
  return {
    stroke: isDark ? found.darkStroke : found.lightStroke,
    fill: isDark ? found.darkFill : found.lightFill,
  };
}

interface EnrichedCandle extends CandlePoint {
  globalIdx: number;
  ma50: number;
  bbUpper: number;
  bbLower: number;
  rsi14: number;
}

function computeIndicators(candles: CandlePoint[]): EnrichedCandle[] {
  const n = candles.length;
  const rsiArr: number[] = new Array(n).fill(50);

  // Wilder-style RSI(14)
  if (n > 1) {
    let avgGain = 0;
    let avgLoss = 0;
    const period = 14;
    for (let i = 1; i < n; i++) {
      const diff = candles[i].close - candles[i - 1].close;
      const gain = diff > 0 ? diff : 0;
      const loss = diff < 0 ? -diff : 0;
      if (i <= period) {
        avgGain += gain;
        avgLoss += loss;
        const count = i;
        const g = avgGain / count;
        const l = avgLoss / count;
        rsiArr[i] = l === 0 ? (g === 0 ? 50 : 85) : 100 - 100 / (1 + g / l);
        if (i === period) {
          avgGain = g;
          avgLoss = l;
        }
      } else {
        avgGain = (avgGain * (period - 1) + gain) / period;
        avgLoss = (avgLoss * (period - 1) + loss) / period;
        rsiArr[i] = avgLoss === 0 ? 90 : 100 - 100 / (1 + avgGain / avgLoss);
      }
    }
  }

  return candles.map((c, i) => {
    // Rolling MA50 (graceful warm-up)
    const start50 = Math.max(0, i - 49);
    let sum50 = 0;
    for (let j = start50; j <= i; j++) sum50 += candles[j].close;
    const ma50 = Number((sum50 / (i - start50 + 1)).toFixed(2));

    // Rolling Bollinger Bands (20, 2σ)
    const start20 = Math.max(0, i - 19);
    const len20 = i - start20 + 1;
    let sum20 = 0;
    for (let j = start20; j <= i; j++) sum20 += candles[j].close;
    const mean20 = sum20 / len20;
    let variance = 0;
    for (let j = start20; j <= i; j++) {
      const d = candles[j].close - mean20;
      variance += d * d;
    }
    const std20 = Math.sqrt(variance / len20);
    // Slight minimum band width on very first candle so BB band renders smoothly
    const effStd = i === 0 ? c.close * 0.015 : std20;

    return {
      ...c,
      globalIdx: i,
      ma50,
      bbUpper: Number((mean20 + 2 * effStd).toFixed(2)),
      bbLower: Number(Math.max(0.1, mean20 - 2 * effStd).toFixed(2)),
      rsi14: Number(rsiArr[i].toFixed(1)),
    };
  });
}

interface InteractiveDrawingChartProps {
  symbol: string;
  candlesByRange: Record<ChartRange, CandlePoint[]>;
  refPrice: number;
  isDark: boolean;
}

export const InteractiveDrawingChart: React.FC<InteractiveDrawingChartProps> = ({
  symbol,
  candlesByRange,
  refPrice,
  isDark,
}) => {
  const uniqueId = useId().replace(/:/g, '');
  const [range, setRange] = useState<ChartRange>('3Th');
  const [tool, setTool] = useState<DrawingTool>('cursor');

  const [prefs, setPrefs] = useState<ChartPreferences>(() => {
    try {
      const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...DEFAULT_PREFS, ...parsed };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PREFS;
  });

  const updatePref = <K extends keyof ChartPreferences>(
    key: K,
    value: ChartPreferences[K]
  ) => {
    setPrefs((prev) => {
      const next = { ...prev, [key]: value };
      try {
        window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // Zoom & pan viewport state (reset whenever symbol or range changes)
  const [visibleCount, setVisibleCount] = useState<number | null>(null);
  const [panOffset, setPanOffset] = useState<number>(0);

  const [hoverPoint, setHoverPoint] = useState<{
    localIdx: number;
    globalIdx: number;
    price: number;
    svgX: number;
    svgY: number;
  } | null>(null);

  const [draftStart, setDraftStart] = useState<{ globalIdx: number; price: number } | null>(null);

  const storageKey = `vnm_lite_drawings_${symbol}_${range}`;
  const [drawings, setDrawings] = useState<ChartDrawing[]>([]);

  useEffect(() => {
    setDraftStart(null);
    setVisibleCount(null);
    setPanOffset(0);
    setHoverPoint(null);
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setDrawings(parsed);
          return;
        }
      }
    } catch {
      // ignore storage errors
    }
    setDrawings([]);
  }, [storageKey]);

  const persistDrawings = (next: ChartDrawing[]) => {
    setDrawings(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const svgRef = useRef<SVGSVGElement | null>(null);
  const rawCandles = candlesByRange[range];
  const allCandles = useMemo(() => computeIndicators(rawCandles), [rawCandles]);

  // Compute sliced viewport window based on zoom & pan
  const totalLen = allCandles.length;
  const effVisibleCount = Math.min(
    totalLen,
    Math.max(Math.min(14, totalLen), visibleCount ?? totalLen)
  );
  const maxPan = Math.max(0, totalLen - effVisibleCount);
  const effPanOffset = Math.min(maxPan, Math.max(0, panOffset));
  const sliceEnd = totalLen - effPanOffset;
  const sliceStart = Math.max(0, sliceEnd - effVisibleCount);

  const visibleCandles = useMemo(
    () => allCandles.slice(sliceStart, sliceEnd),
    [allCandles, sliceStart, sliceEnd]
  );

  const isZoomed = effVisibleCount < totalLen;
  const canZoomIn = effVisibleCount > Math.min(14, totalLen);
  const canZoomOut = effVisibleCount < totalLen;
  const canPanLeft = effPanOffset < maxPan;
  const canPanRight = effPanOffset > 0;

  const handleZoomIn = () => {
    const nextCount = Math.max(Math.min(14, totalLen), Math.round(effVisibleCount * 0.72));
    setVisibleCount(nextCount);
  };

  const handleZoomOut = () => {
    const nextCount = Math.min(totalLen, Math.round(effVisibleCount * 1.38));
    setVisibleCount(nextCount >= totalLen ? null : nextCount);
    setPanOffset((prev) => Math.min(prev, Math.max(0, totalLen - nextCount)));
  };

  const handleResetViewport = () => {
    setVisibleCount(null);
    setPanOffset(0);
  };

  const handlePanLeft = () => {
    const step = Math.max(3, Math.round(effVisibleCount * 0.25));
    setPanOffset((prev) => Math.min(maxPan, prev + step));
  };

  const handlePanRight = () => {
    const step = Math.max(3, Math.round(effVisibleCount * 0.25));
    setPanOffset((prev) => Math.max(0, prev - step));
  };

  // Dynamic SVG geometry based on expanded height, volume, and RSI toggles
  const svgW = 760;
  const pad = { top: 16, right: 64, bottom: 26, left: 12 };
  const plotW = svgW - pad.left - pad.right;

  const pricePlotH = prefs.isExpanded ? 290 : 215;
  const volGap = prefs.showVolume ? 10 : 0;
  const volH = prefs.showVolume ? (prefs.isExpanded ? 66 : 56) : 0;
  const volTop = pad.top + pricePlotH + volGap;

  const rsiGap = prefs.showRsi ? 12 : 0;
  const rsiH = prefs.showRsi ? 72 : 0;
  const rsiTop = volTop + volH + rsiGap;

  const svgH = rsiTop + rsiH + pad.bottom;

  const { minPrice, maxPrice, maxVol } = useMemo(() => {
    let lo = Infinity;
    let hi = -Infinity;
    let mv = 0;
    for (const c of visibleCandles) {
      if (c.low < lo) lo = c.low;
      if (c.high > hi) hi = c.high;
      if (prefs.showBB) {
        if (c.bbLower < lo) lo = c.bbLower;
        if (c.bbUpper > hi) hi = c.bbUpper;
      }
      if (prefs.showMa50) {
        if (c.ma50 < lo) lo = c.ma50;
        if (c.ma50 > hi) hi = c.ma50;
      }
      if (c.volumeK > mv) mv = c.volumeK;
    }
    const spread = Math.max(hi - lo, hi * 0.04, 0.5);
    return {
      minPrice: lo - spread * 0.08,
      maxPrice: hi + spread * 0.08,
      maxVol: Math.max(mv, 1),
    };
  }, [visibleCandles, prefs.showBB, prefs.showMa50]);

  const stepX = plotW / Math.max(visibleCandles.length, 1);
  const candleBodyW = Math.max(3, Math.min(14, stepX * 0.62));

  const localIdxToX = (localIdx: number) => pad.left + (localIdx + 0.5) * stepX;
  const globalIdxToX = (globalIdx: number) => localIdxToX(globalIdx - sliceStart);

  const priceToY = (price: number) =>
    pad.top + ((maxPrice - price) / (maxPrice - minPrice)) * pricePlotH;
  const yToPrice = (svgY: number) => {
    const clamped = Math.min(pad.top + pricePlotH, Math.max(pad.top, svgY));
    return maxPrice - ((clamped - pad.top) / pricePlotH) * (maxPrice - minPrice);
  };
  const xToLocalIdx = (svgX: number) => {
    const raw = (svgX - pad.left) / stepX - 0.5;
    return Math.max(0, Math.min(visibleCandles.length - 1, Math.round(raw)));
  };
  const rsiToY = (rsiVal: number) =>
    rsiTop + ((100 - Math.min(100, Math.max(0, rsiVal))) / 100) * rsiH;

  const getSvgCoords = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const scaleX = svgW / rect.width;
    const scaleY = svgH / rect.height;
    const svgX = (e.clientX - rect.left) * scaleX;
    const svgY = (e.clientY - rect.top) * scaleY;
    return { svgX, svgY };
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const coords = getSvgCoords(e);
    if (!coords) return;
    if (
      coords.svgX < pad.left ||
      coords.svgX > pad.left + plotW ||
      coords.svgY < pad.top ||
      coords.svgY > svgH - pad.bottom
    ) {
      setHoverPoint(null);
      return;
    }
    const localIdx = xToLocalIdx(coords.svgX);
    const globalIdx = sliceStart + localIdx;
    const price = Number(yToPrice(coords.svgY).toFixed(2));
    setHoverPoint({ localIdx, globalIdx, price, svgX: coords.svgX, svgY: coords.svgY });
  };

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (tool === 'cursor') return;
    const coords = getSvgCoords(e);
    if (!coords) return;
    if (
      coords.svgX < pad.left ||
      coords.svgX > pad.left + plotW ||
      coords.svgY < pad.top ||
      coords.svgY > pad.top + pricePlotH
    ) {
      return;
    }

    const localIdx = xToLocalIdx(coords.svgX);
    const globalIdx = sliceStart + localIdx;
    const price = Number(yToPrice(coords.svgY).toFixed(2));

    if (tool === 'hline') {
      persistDrawings([
        ...drawings,
        { id: `hl-${Date.now()}`, type: 'hline', price, color: prefs.drawColor },
      ]);
      return;
    }

    if (tool === 'trendline' || tool === 'zone' || tool === 'fib') {
      if (!draftStart) {
        setDraftStart({ globalIdx, price });
      } else {
        const nextDrawing: ChartDrawing =
          tool === 'trendline'
            ? {
                id: `tl-${Date.now()}`,
                type: 'trendline',
                x1Idx: draftStart.globalIdx,
                y1Price: draftStart.price,
                x2Idx: globalIdx,
                y2Price: price,
                color: prefs.drawColor,
              }
            : tool === 'zone'
              ? {
                  id: `zn-${Date.now()}`,
                  type: 'zone',
                  x1Idx: draftStart.globalIdx,
                  y1Price: draftStart.price,
                  x2Idx: globalIdx,
                  y2Price: price,
                  color: prefs.drawColor,
                }
              : {
                  id: `fb-${Date.now()}`,
                  type: 'fib',
                  x1Idx: draftStart.globalIdx,
                  y1Price: draftStart.price,
                  x2Idx: globalIdx,
                  y2Price: price,
                  color: prefs.drawColor,
                };
        persistDrawings([...drawings, nextDrawing]);
        setDraftStart(null);
      }
    }
  };

  const handleUndo = () => {
    if (draftStart) {
      setDraftStart(null);
      return;
    }
    if (drawings.length > 0) {
      persistDrawings(drawings.slice(0, -1));
    }
  };

  const handleClear = () => {
    setDraftStart(null);
    persistDrawings([]);
  };

  const activeCandle =
    hoverPoint !== null
      ? visibleCandles[hoverPoint.localIdx] || visibleCandles[visibleCandles.length - 1]
      : visibleCandles[visibleCandles.length - 1];
  const prevCandle =
    activeCandle.globalIdx > 0
      ? allCandles[activeCandle.globalIdx - 1]
      : activeCandle;
  const activeDeltaPct =
    prevCandle && prevCandle.close > 0
      ? ((activeCandle.close - prevCandle.close) / prevCandle.close) * 100
      : 0;

  // Build paths for Close Line, Area, MA20, MA50, Bollinger Bands, RSI
  const {
    closeLinePath,
    areaFillPath,
    ma20Path,
    ma50Path,
    bbUpperPath,
    bbLowerPath,
    bbChannelPath,
    rsiPath,
  } = useMemo(() => {
    const closePts = visibleCandles.map((c, i) => ({
      x: localIdxToX(i),
      y: priceToY(c.close),
    }));
    const closeLine = closePts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    const baseY = pad.top + pricePlotH;
    const areaFill =
      closePts.length > 0
        ? `${closeLine} L ${closePts[closePts.length - 1].x.toFixed(1)} ${baseY.toFixed(1)} L ${closePts[0].x.toFixed(1)} ${baseY.toFixed(1)} Z`
        : '';

    const ma20 = visibleCandles
      .map(
        (c, i) => `${i === 0 ? 'M' : 'L'} ${localIdxToX(i).toFixed(1)} ${priceToY(c.ma20).toFixed(1)}`
      )
      .join(' ');

    const ma50 = visibleCandles
      .map(
        (c, i) => `${i === 0 ? 'M' : 'L'} ${localIdxToX(i).toFixed(1)} ${priceToY(c.ma50).toFixed(1)}`
      )
      .join(' ');

    const bbU = visibleCandles.map((c, i) => ({
      x: localIdxToX(i),
      y: priceToY(c.bbUpper),
    }));
    const bbL = visibleCandles.map((c, i) => ({
      x: localIdxToX(i),
      y: priceToY(c.bbLower),
    }));
    const bbUpper = bbU
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    const bbLower = bbL
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    const bbChannel =
      bbU.length > 0
        ? `${bbUpper} ${[...bbL]
            .reverse()
            .map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
            .join(' ')} Z`
        : '';

    const rsi = visibleCandles
      .map(
        (c, i) => `${i === 0 ? 'M' : 'L'} ${localIdxToX(i).toFixed(1)} ${rsiToY(c.rsi14).toFixed(1)}`
      )
      .join(' ');

    return {
      closeLinePath: closeLine,
      areaFillPath: areaFill,
      ma20Path: ma20,
      ma50Path: ma50,
      bbUpperPath: bbUpper,
      bbLowerPath: bbLower,
      bbChannelPath: bbChannel,
      rsiPath: rsi,
    };
  }, [visibleCandles, minPrice, maxPrice, pricePlotH, rsiTop, rsiH]);

  const priceTicks = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i <= 4; i++) {
      arr.push(minPrice + ((maxPrice - minPrice) * i) / 4);
    }
    return arr;
  }, [minPrice, maxPrice]);

  const gridStroke = isDark ? '#1E293B' : '#E2E8F0';
  const labelFill = isDark ? '#94A3B8' : '#64748B';
  const draftStyle = resolveColorStyle(prefs.drawColor, isDark);

  const toolHint =
    tool === 'cursor'
      ? 'Di chuột để xem OHLC & chỉ báo · Dùng nút +/- để thu phóng'
      : tool === 'hline'
        ? 'Bấm mức giá bất kỳ để kẻ Hỗ trợ / Kháng cự'
        : draftStart
          ? 'Bấm điểm thứ 2 trên biểu đồ để hoàn tất nét vẽ'
          : tool === 'trendline'
            ? 'Bấm điểm đầu và điểm cuối để vẽ đường xu hướng'
            : tool === 'zone'
              ? 'Bấm 2 góc đối diện để đánh dấu vùng mua / vùng kháng cự'
              : 'Bấm đỉnh và đáy (hoặc đáy và đỉnh) để đo thoái lui Fibonacci';

  const renderFibonacci = (
    x1: number,
    y1Price: number,
    x2: number,
    y2Price: number,
    stroke: string,
    fill: string,
    isDraft: boolean,
    keyId: string
  ) => {
    const leftX = Math.max(pad.left, Math.min(x1, x2));
    const rightX = Math.min(pad.left + plotW, Math.max(x1, x2));
    const spanW = Math.max(36, rightX - leftX);
    const drawRightX = Math.min(pad.left + plotW, leftX + spanW);
    const topY = Math.min(priceToY(y1Price), priceToY(y2Price));
    const botY = Math.max(priceToY(y1Price), priceToY(y2Price));

    return (
      <g key={keyId} opacity={isDraft ? 0.78 : 1}>
        <rect
          x={leftX}
          y={topY}
          width={drawRightX - leftX}
          height={Math.max(2, botY - topY)}
          fill={fill}
        />
        {FIB_LEVELS.map((lvl) => {
          const levelPrice = y2Price + (y1Price - y2Price) * lvl;
          const ly = priceToY(levelPrice);
          const isKeyLevel = lvl === 0.382 || lvl === 0.5 || lvl === 0.618;
          return (
            <g key={`${keyId}-${lvl}`}>
              <line
                x1={leftX}
                y1={ly}
                x2={drawRightX}
                y2={ly}
                stroke={stroke}
                strokeWidth={isKeyLevel ? 1.4 : 1}
                strokeDasharray={isKeyLevel ? '4 2' : '2 2'}
              />
              <text
                x={drawRightX - 3}
                y={ly - 3}
                textAnchor="end"
                fontSize="9.5"
                fill={stroke}
                className="font-mono"
              >
                {(lvl * 100).toFixed(1)}% ({formatNumber(levelPrice, 2)})
              </text>
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <div className="space-y-3">
      {/* Row 1: Chart Type, Indicators, Display & Timeframe Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Chart Style Segmented Control */}
          <div
            className="inline-flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md"
            role="group"
            aria-label="Kiểu hiển thị biểu đồ"
          >
            {(
              [
                { id: 'candlestick', label: 'Nến' },
                { id: 'line', label: 'Đường' },
                { id: 'area', label: 'Vùng' },
              ] as const
            ).map((style) => (
              <button
                key={style.id}
                type="button"
                onClick={() => updatePref('chartType', style.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  prefs.chartType === style.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {style.label}
              </button>
            ))}
          </div>

          {/* Technical Indicator Toggles */}
          <button
            type="button"
            onClick={() => updatePref('showMa20', !prefs.showMa20)}
            className={`px-2 py-1 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              prefs.showMa20
                ? 'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            MA20
          </button>

          <button
            type="button"
            onClick={() => updatePref('showMa50', !prefs.showMa50)}
            className={`px-2 py-1 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              prefs.showMa50
                ? 'border-violet-300 dark:border-violet-700 bg-violet-50 dark:bg-violet-950/40 text-violet-800 dark:text-violet-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            MA50
          </button>

          <button
            type="button"
            onClick={() => updatePref('showBB', !prefs.showBB)}
            className={`px-2 py-1 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              prefs.showBB
                ? 'border-sky-300 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            BB(20)
          </button>

          <button
            type="button"
            onClick={() => updatePref('showVolume', !prefs.showVolume)}
            className={`px-2 py-1 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              prefs.showVolume
                ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Khối lượng
          </button>

          <button
            type="button"
            onClick={() => updatePref('showRsi', !prefs.showRsi)}
            className={`px-2 py-1 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              prefs.showRsi
                ? 'border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            RSI(14)
          </button>

          <button
            type="button"
            onClick={() => updatePref('showGrid', !prefs.showGrid)}
            title="Bật / tắt lưới giá"
            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              prefs.showGrid
                ? 'border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Lưới</span>
          </button>
        </div>

        {/* Right: Zoom, Expand & Range Switcher */}
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Zoom & Pan Group */}
          <div
            className="inline-flex items-center border border-slate-200 dark:border-slate-700 rounded-md overflow-hidden"
            role="group"
            aria-label="Thu phóng biểu đồ"
          >
            {isZoomed && (
              <button
                type="button"
                onClick={handlePanLeft}
                disabled={!canPanLeft}
                title="Xem phiên cũ hơn"
                className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={!canZoomIn}
              title="Phóng to biểu đồ"
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={!canZoomOut}
              title="Thu nhỏ biểu đồ"
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            {isZoomed && (
              <>
                <button
                  type="button"
                  onClick={handlePanRight}
                  disabled={!canPanRight}
                  title="Xem phiên gần hơn"
                  className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleResetViewport}
                  title="Đưa về khung mặc định"
                  className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border-l border-slate-200 dark:border-slate-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => updatePref('isExpanded', !prefs.isExpanded)}
            title={prefs.isExpanded ? 'Thu gọn chiều cao biểu đồ' : 'Mở rộng chiều cao biểu đồ'}
            className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {prefs.isExpanded ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Gọn</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Rộng</span>
              </>
            )}
          </button>

          {/* Range Switcher */}
          <div
            className="inline-flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md"
            role="group"
            aria-label="Khung thời gian biểu đồ"
          >
            {(['1Th', '3Th', '6Th'] as ChartRange[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  range === r
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Drawing Tools, Color Swatch & Undo/Clear */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-1.5">
          <div
            className="inline-flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md"
            role="group"
            aria-label="Công cụ vẽ kỹ thuật"
          >
            {(
              [
                { id: 'cursor', label: 'Con trỏ', icon: MousePointer2 },
                { id: 'trendline', label: 'Trendline', icon: TrendingUp },
                { id: 'hline', label: 'Hỗ trợ/KC', icon: Minus },
                { id: 'zone', label: 'Vùng giá', icon: Square },
                { id: 'fib', label: 'Fibonacci', icon: GitBranch },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTool(item.id);
                    setDraftStart(null);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tool === item.id
                      ? 'bg-white dark:bg-slate-900 text-[#0F4C81] dark:text-sky-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Drawing Color Selector */}
          <div
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700"
            role="group"
            aria-label="Màu nét vẽ"
          >
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Màu:</span>
            {COLOR_OPTIONS.map((c) => (
              <button
                key={c.key}
                type="button"
                title={`Màu nét vẽ: ${c.label}`}
                aria-label={`Chọn màu ${c.label}`}
                onClick={() => updatePref('drawColor', c.key)}
                className={`w-3.5 h-3.5 rounded-full transition-transform cursor-pointer ${c.swatchClass} ${
                  prefs.drawColor === c.key
                    ? 'ring-2 ring-offset-1 ring-slate-900 dark:ring-slate-100 dark:ring-offset-slate-900 scale-110'
                    : 'opacity-70 hover:opacity-100'
                }`}
              />
            ))}
          </div>

          {(drawings.length > 0 || draftStart) && (
            <>
              <button
                type="button"
                onClick={handleUndo}
                title="Hoàn tác nét vẽ gần nhất"
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                <Undo2 className="w-3.5 h-3.5" />
                Hoàn tác
              </button>
              <button
                type="button"
                onClick={handleClear}
                title="Xóa toàn bộ nét vẽ của mã này"
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Xóa ({drawings.length})
              </button>
            </>
          )}
        </div>

        <span className="text-[11px] text-slate-500 dark:text-slate-400">{toolHint}</span>
      </div>

      {/* OHLC + Active Indicator Readout */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono tabular-nums text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {activeCandle.date}
          </span>
          <span>M: {formatNumber(activeCandle.open, 2)}</span>
          <span>C: {formatNumber(activeCandle.high, 2)}</span>
          <span>T: {formatNumber(activeCandle.low, 2)}</span>
          <span className={`font-semibold ${getChangeTextClass(activeDeltaPct)}`}>
            Đ: {formatNumber(activeCandle.close, 2)} ({formatSigned(activeDeltaPct, 2, '%')})
          </span>
          <span>KL: {formatNumber(activeCandle.volumeK, 0)}k</span>
          {prefs.showMa20 && (
            <span className="text-amber-700 dark:text-amber-400">
              MA20: {formatNumber(activeCandle.ma20, 2)}
            </span>
          )}
          {prefs.showMa50 && (
            <span className="text-violet-700 dark:text-violet-400">
              MA50: {formatNumber(activeCandle.ma50, 2)}
            </span>
          )}
          {prefs.showBB && (
            <span className="text-sky-700 dark:text-sky-400">
              BB: {formatNumber(activeCandle.bbUpper, 2)} / {formatNumber(activeCandle.bbLower, 2)}
            </span>
          )}
          {prefs.showRsi && (
            <span className="text-indigo-700 dark:text-indigo-400">
              RSI(14): {formatNumber(activeCandle.rsi14, 1)}
            </span>
          )}
        </div>
        {isZoomed && (
          <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Hiển thị {visibleCandles.length}/{totalLen} phiên
          </span>
        )}
      </div>

      {/* Interactive SVG Canvas */}
      <div className="w-full overflow-x-auto">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${svgW} ${svgH}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverPoint(null)}
          onClick={handleSvgClick}
          className={`w-full h-auto min-w-[560px] select-none ${
            tool === 'cursor' ? 'cursor-crosshair' : 'cursor-cell'
          }`}
          role="img"
          aria-label={`Biểu đồ kỹ thuật tương tác của cổ phiếu ${symbol}`}
        >
          <defs>
            <clipPath id={`plot-clip-${uniqueId}`}>
              <rect x={pad.left} y={pad.top} width={plotW} height={pricePlotH} />
            </clipPath>
            <linearGradient id={`area-grad-${uniqueId}`} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isDark ? '#38BDF8' : '#0F4C81'}
                stopOpacity={isDark ? 0.28 : 0.22}
              />
              <stop
                offset="100%"
                stopColor={isDark ? '#38BDF8' : '#0F4C81'}
                stopOpacity={0.01}
              />
            </linearGradient>
          </defs>

          {/* Horizontal Price Grid & Y-axis Labels */}
          {priceTicks.map((p, i) => {
            const y = priceToY(p);
            return (
              <g key={`pt-${i}`}>
                {prefs.showGrid && (
                  <line
                    x1={pad.left}
                    y1={y}
                    x2={pad.left + plotW}
                    y2={y}
                    stroke={gridStroke}
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                )}
                <text
                  x={pad.left + plotW + 8}
                  y={y + 3.5}
                  fontSize="10.5"
                  fill={labelFill}
                  className="font-mono"
                >
                  {formatNumber(p, 2)}
                </text>
              </g>
            );
          })}

          {/* Reference Price Dashed Line */}
          {refPrice >= minPrice && refPrice <= maxPrice && (
            <line
              x1={pad.left}
              y1={priceToY(refPrice)}
              x2={pad.left + plotW}
              y2={priceToY(refPrice)}
              stroke="#D97706"
              strokeWidth="1"
              strokeDasharray="2 3"
              opacity={0.55}
            />
          )}

          {/* Price Plot Clipped Layer */}
          <g clipPath={`url(#plot-clip-${uniqueId})`}>
            {/* Bollinger Bands Channel */}
            {prefs.showBB && (
              <g>
                <path
                  d={bbChannelPath}
                  fill={isDark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(2, 132, 199, 0.07)'}
                />
                <path
                  d={bbUpperPath}
                  fill="none"
                  stroke={isDark ? '#38BDF8' : '#0284C7'}
                  strokeWidth="1.15"
                  strokeDasharray="3 2"
                  opacity={0.8}
                />
                <path
                  d={bbLowerPath}
                  fill="none"
                  stroke={isDark ? '#38BDF8' : '#0284C7'}
                  strokeWidth="1.15"
                  strokeDasharray="3 2"
                  opacity={0.8}
                />
              </g>
            )}

            {/* Main Price Series: Candlestick | Line | Area */}
            {prefs.chartType === 'candlestick' &&
              visibleCandles.map((c, i) => {
                const cx = localIdxToX(i);
                const yOpen = priceToY(c.open);
                const yClose = priceToY(c.close);
                const yHigh = priceToY(c.high);
                const yLow = priceToY(c.low);
                const isUp = c.close >= c.open;
                const color = isUp
                  ? isDark
                    ? '#22C55E'
                    : '#15803D'
                  : isDark
                    ? '#F87171'
                    : '#DC2626';
                const bodyY = Math.min(yOpen, yClose);
                const bodyH = Math.max(1.5, Math.abs(yClose - yOpen));

                return (
                  <g key={`c-${c.globalIdx}`}>
                    <line
                      x1={cx}
                      y1={yHigh}
                      x2={cx}
                      y2={yLow}
                      stroke={color}
                      strokeWidth="1.2"
                    />
                    <rect
                      x={cx - candleBodyW / 2}
                      y={bodyY}
                      width={candleBodyW}
                      height={bodyH}
                      fill={color}
                      rx="0.75"
                    />
                  </g>
                );
              })}

            {prefs.chartType === 'area' && (
              <>
                <path d={areaFillPath} fill={`url(#area-grad-${uniqueId})`} />
                <path
                  d={closeLinePath}
                  fill="none"
                  stroke={isDark ? '#38BDF8' : '#0F4C81'}
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </>
            )}

            {prefs.chartType === 'line' && (
              <path
                d={closeLinePath}
                fill="none"
                stroke={isDark ? '#38BDF8' : '#0F4C81'}
                strokeWidth="2"
                strokeLinejoin="round"
              />
            )}

            {/* MA20 Overlay Line */}
            {prefs.showMa20 && (
              <path
                d={ma20Path}
                fill="none"
                stroke="#D97706"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            )}

            {/* MA50 Overlay Line */}
            {prefs.showMa50 && (
              <path
                d={ma50Path}
                fill="none"
                stroke={isDark ? '#A78BFA' : '#7C3AED'}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            )}

            {/* Committed User Drawings (inside clipped plot area) */}
            {drawings.map((d) => {
              const style = resolveColorStyle(d.color, isDark);

              if (d.type === 'hline') {
                const y = priceToY(d.price);
                if (y < pad.top - 5 || y > pad.top + pricePlotH + 5) return null;
                return (
                  <line
                    key={d.id}
                    x1={pad.left}
                    y1={y}
                    x2={pad.left + plotW}
                    y2={y}
                    stroke={style.stroke}
                    strokeWidth="1.6"
                    strokeDasharray="5 3"
                  />
                );
              }

              if (d.type === 'trendline') {
                const x1 = globalIdxToX(d.x1Idx);
                const y1 = priceToY(d.y1Price);
                const x2 = globalIdxToX(d.x2Idx);
                const y2 = priceToY(d.y2Price);
                return (
                  <g key={d.id}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={style.stroke}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx={x1} cy={y1} r="3" fill={style.stroke} />
                    <circle cx={x2} cy={y2} r="3" fill={style.stroke} />
                  </g>
                );
              }

              if (d.type === 'fib') {
                const x1 = globalIdxToX(d.x1Idx);
                const x2 = globalIdxToX(d.x2Idx);
                return renderFibonacci(
                  x1,
                  d.y1Price,
                  x2,
                  d.y2Price,
                  style.stroke,
                  style.fill,
                  false,
                  d.id
                );
              }

              // Zone
              const x1 = globalIdxToX(d.x1Idx);
              const y1 = priceToY(d.y1Price);
              const x2 = globalIdxToX(d.x2Idx);
              const y2 = priceToY(d.y2Price);
              const rx = Math.min(x1, x2);
              const ry = Math.min(y1, y2);
              const rw = Math.max(8, Math.abs(x2 - x1));
              const rh = Math.max(8, Math.abs(y2 - y1));
              return (
                <rect
                  key={d.id}
                  x={rx}
                  y={ry}
                  width={rw}
                  height={rh}
                  fill={style.fill}
                  stroke={style.stroke}
                  strokeWidth="1.25"
                  strokeDasharray="4 2"
                />
              );
            })}

            {/* Live Draft Previews */}
            {draftStart && hoverPoint && tool === 'trendline' && (
              <g>
                <line
                  x1={globalIdxToX(draftStart.globalIdx)}
                  y1={priceToY(draftStart.price)}
                  x2={localIdxToX(hoverPoint.localIdx)}
                  y2={priceToY(hoverPoint.price)}
                  stroke={draftStyle.stroke}
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
                <circle
                  cx={globalIdxToX(draftStart.globalIdx)}
                  cy={priceToY(draftStart.price)}
                  r="3.5"
                  fill={draftStyle.stroke}
                />
              </g>
            )}

            {draftStart && hoverPoint && tool === 'zone' && (
              <rect
                x={Math.min(globalIdxToX(draftStart.globalIdx), localIdxToX(hoverPoint.localIdx))}
                y={Math.min(priceToY(draftStart.price), priceToY(hoverPoint.price))}
                width={Math.max(
                  4,
                  Math.abs(localIdxToX(hoverPoint.localIdx) - globalIdxToX(draftStart.globalIdx))
                )}
                height={Math.max(4, Math.abs(priceToY(hoverPoint.price) - priceToY(draftStart.price)))}
                fill={draftStyle.fill}
                stroke={draftStyle.stroke}
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
            )}

            {draftStart && hoverPoint && tool === 'fib' &&
              renderFibonacci(
                globalIdxToX(draftStart.globalIdx),
                draftStart.price,
                localIdxToX(hoverPoint.localIdx),
                hoverPoint.price,
                draftStyle.stroke,
                draftStyle.fill,
                true,
                'draft-fib'
              )}
          </g>

          {/* Horizontal Line Price Tags on Right Axis */}
          {drawings
            .filter((d): d is HLineDrawing => d.type === 'hline')
            .map((d) => {
              const y = priceToY(d.price);
              if (y < pad.top - 5 || y > pad.top + pricePlotH + 5) return null;
              const style = resolveColorStyle(d.color, isDark);
              return (
                <g key={`hl-tag-${d.id}`}>
                  <rect
                    x={pad.left + plotW + 2}
                    y={y - 8}
                    width={58}
                    height={16}
                    rx="3"
                    fill={style.stroke}
                  />
                  <text
                    x={pad.left + plotW + 31}
                    y={y + 3.5}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill={isDark ? '#0F172A' : '#FFFFFF'}
                    className="font-mono"
                  >
                    {formatNumber(d.price, 2)}
                  </text>
                </g>
              );
            })}

          {/* Volume Sub-pane */}
          {prefs.showVolume && (
            <g>
              <line
                x1={pad.left}
                y1={volTop - 4}
                x2={pad.left + plotW}
                y2={volTop - 4}
                stroke={gridStroke}
                strokeWidth="1"
              />
              <text
                x={pad.left + plotW + 8}
                y={volTop + 10}
                fontSize="9.5"
                fill={labelFill}
                className="font-mono"
              >
                KL (k)
              </text>
              {visibleCandles.map((c, i) => {
                const x = localIdxToX(i) - candleBodyW / 2;
                const barH = Math.max(2, (c.volumeK / maxVol) * volH);
                const y = volTop + volH - barH;
                const isUp = c.close >= c.open;
                return (
                  <rect
                    key={`vol-${c.globalIdx}`}
                    x={x}
                    y={y}
                    width={candleBodyW}
                    height={barH}
                    fill={
                      isUp
                        ? isDark
                          ? 'rgba(34, 197, 94, 0.35)'
                          : 'rgba(22, 163, 74, 0.3)'
                        : isDark
                          ? 'rgba(248, 113, 113, 0.35)'
                          : 'rgba(220, 38, 38, 0.28)'
                    }
                    rx="1"
                  />
                );
              })}
            </g>
          )}

          {/* RSI(14) Sub-pane */}
          {prefs.showRsi && (
            <g>
              <line
                x1={pad.left}
                y1={rsiTop - 5}
                x2={pad.left + plotW}
                y2={rsiTop - 5}
                stroke={gridStroke}
                strokeWidth="1"
              />
              {/* 30 - 70 band */}
              <rect
                x={pad.left}
                y={rsiToY(70)}
                width={plotW}
                height={rsiToY(30) - rsiToY(70)}
                fill={isDark ? 'rgba(99, 102, 241, 0.08)' : 'rgba(79, 70, 229, 0.05)'}
              />
              {[70, 50, 30].map((lvl) => (
                <g key={`rsi-lvl-${lvl}`}>
                  <line
                    x1={pad.left}
                    y1={rsiToY(lvl)}
                    x2={pad.left + plotW}
                    y2={rsiToY(lvl)}
                    stroke={gridStroke}
                    strokeDasharray={lvl === 50 ? '2 3' : '4 2'}
                    strokeWidth="1"
                  />
                  <text
                    x={pad.left + plotW + 8}
                    y={rsiToY(lvl) + 3}
                    fontSize="9.5"
                    fill={labelFill}
                    className="font-mono"
                  >
                    {lvl}
                  </text>
                </g>
              ))}
              <text
                x={pad.left + 4}
                y={rsiTop + 10}
                fontSize="9.5"
                fill={isDark ? '#818CF8' : '#4F46E5'}
                className="font-mono"
              >
                RSI(14): {formatNumber(activeCandle.rsi14, 1)}
              </text>
              <path
                d={rsiPath}
                fill="none"
                stroke={isDark ? '#818CF8' : '#4F46E5'}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* X-Axis Date Labels */}
          {visibleCandles.map((c, i) => {
            const stride = Math.max(1, Math.floor(visibleCandles.length / 6));
            if (i % stride !== 0 && i !== visibleCandles.length - 1) return null;
            return (
              <text
                key={`dt-${c.globalIdx}`}
                x={localIdxToX(i)}
                y={svgH - 7}
                textAnchor="middle"
                fontSize="10.5"
                fill={labelFill}
                className="font-mono"
              >
                {c.date}
              </text>
            );
          })}

          {/* Hover Crosshair */}
          {hoverPoint && (
            <g pointerEvents="none">
              <line
                x1={localIdxToX(hoverPoint.localIdx)}
                y1={pad.top}
                x2={localIdxToX(hoverPoint.localIdx)}
                y2={svgH - pad.bottom}
                stroke={isDark ? '#64748B' : '#94A3B8'}
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              {hoverPoint.svgY <= pad.top + pricePlotH && (
                <>
                  <line
                    x1={pad.left}
                    y1={hoverPoint.svgY}
                    x2={pad.left + plotW}
                    y2={hoverPoint.svgY}
                    stroke={isDark ? '#64748B' : '#94A3B8'}
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <rect
                    x={pad.left + plotW + 2}
                    y={hoverPoint.svgY - 8}
                    width={58}
                    height={16}
                    rx="3"
                    fill={isDark ? '#334155' : '#0F172A'}
                  />
                  <text
                    x={pad.left + plotW + 31}
                    y={hoverPoint.svgY + 3.5}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#FFFFFF"
                    className="font-mono"
                  >
                    {formatNumber(hoverPoint.price, 2)}
                  </text>
                </>
              )}
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
