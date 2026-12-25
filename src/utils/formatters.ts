export function formatNumber(value: number, decimals = 2): string {
  return value.toLocaleString('vi-VN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatSigned(value: number, decimals = 2, suffix = ''): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${formatNumber(value, decimals)}${suffix}`;
}

export function formatBillions(valueBn: number): string {
  if (Math.abs(valueBn) >= 1000) {
    return `${formatNumber(valueBn / 1000, 2)} nghìn tỷ`;
  }
  return `${formatNumber(valueBn, 0)} tỷ`;
}

export function getChangeTextClass(change: number, isCeiling?: boolean, isFloor?: boolean): string {
  if (isCeiling) return 'text-purple-700 dark:text-purple-400';
  if (isFloor) return 'text-cyan-700 dark:text-cyan-400';
  if (change > 0) return 'text-emerald-700 dark:text-emerald-400';
  if (change < 0) return 'text-rose-700 dark:text-rose-400';
  return 'text-amber-700 dark:text-amber-400';
}

export function getHeatmapTileClass(changePercent: number, isCeiling?: boolean, isFloor?: boolean): string {
  if (isCeiling) {
    return 'bg-purple-700 text-white border-purple-800 dark:bg-purple-600 dark:border-purple-500';
  }
  if (isFloor) {
    return 'bg-cyan-700 text-white border-cyan-800 dark:bg-cyan-600 dark:border-cyan-500';
  }
  if (changePercent >= 2.0) {
    return 'bg-emerald-700 text-white border-emerald-800 dark:bg-emerald-600 dark:border-emerald-500';
  }
  if (changePercent >= 0.8) {
    return 'bg-emerald-600 text-white border-emerald-700 dark:bg-emerald-700 dark:border-emerald-600';
  }
  if (changePercent > 0) {
    return 'bg-emerald-50 text-emerald-900 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-800';
  }
  if (changePercent === 0) {
    return 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800';
  }
  if (changePercent <= -1.5) {
    return 'bg-rose-700 text-white border-rose-800 dark:bg-rose-600 dark:border-rose-500';
  }
  return 'bg-rose-50 text-rose-900 border-rose-200 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-800';
}
