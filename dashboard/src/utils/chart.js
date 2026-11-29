import { REQUEST_RANGES } from './constants';

/**
 * Normalize server buckets onto the exact grid for a range preset (Last Hour 60, Last Day 96, Last Week 84,
 * Last Month 120). Missing buckets become zero-count buckets; the grid ends at `now`.
 * @param {Array} raw Server buckets with bucketStartUtc, successCount, failureCount, averageDurationMs.
 * @param {string} rangeId hour | day | week | month.
 * @param {Date} now End of the window.
 * @returns {Array} Exactly bucketCount buckets.
 */
export function normalizeBuckets(raw, rangeId, now = new Date()) {
  const range = REQUEST_RANGES[rangeId] || REQUEST_RANGES.day;
  const sizeMs = range.bucketMinutes * 60 * 1000;
  const end = Math.ceil(now.getTime() / sizeMs) * sizeMs;
  const start = end - range.bucketCount * sizeMs;
  const byIndex = new Map();
  for (const b of raw || []) {
    const ts = new Date(b.bucketStartUtc).getTime();
    if (Number.isNaN(ts)) continue;
    const idx = Math.floor((ts - start) / sizeMs);
    if (idx < 0 || idx >= range.bucketCount) continue;
    const prev = byIndex.get(idx);
    const success = Number(b.successCount || 0) + (prev?.successCount || 0);
    const failure = Number(b.failureCount || 0) + (prev?.failureCount || 0);
    byIndex.set(idx, { successCount: success, failureCount: failure, averageDurationMs: Number(b.averageDurationMs || 0) });
  }
  const out = [];
  for (let i = 0; i < range.bucketCount; i++) {
    const s = start + i * sizeMs;
    const v = byIndex.get(i) || { successCount: 0, failureCount: 0, averageDurationMs: 0 };
    out.push({ bucketStartUtc: new Date(s).toISOString(), bucketEndUtc: new Date(s + sizeMs).toISOString(), ...v });
  }
  return out;
}

/**
 * X-axis labels for the shown indices of a time series, as a Map of index to text, with no label repeated (UT-11).
 * `format(iso, withSeconds)` formats one time. When two shown labels would read the same, every label gains seconds;
 * a label that still repeats the one before it (ticks in the same second) is left out.
 */
export function distinctAxisLabels(times, indices, format) {
  const shown = [...indices].sort((a, b) => a - b);
  const build = (withSeconds) => shown.map((i) => ({ index: i, text: format(times[i], withSeconds) }));
  let labels = build(false);
  if (new Set(labels.map((l) => l.text)).size < labels.length) labels = build(true);
  const out = new Map();
  let previous = null;
  for (const l of labels) {
    if (l.text !== previous) out.set(l.index, l.text);
    previous = l.text;
  }
  return out;
}

/**
 * How much of a time series chart's range holds data (UXP1-V030, UXP2-213). `points` counts the buckets with a value
 * other than zero; `first` and `last` are the first and last of them. The chart is `sparse` when it has fewer than two
 * points (no trend), and `narrow` when all its data sits within a tenth of a range of at least `minBuckets` buckets
 * (default 12), or within `minSpan` buckets (default 3) of a shorter tenth, such as the last half hour of a day. Either
 * way the chart draws compact with a note, instead of a full-height plot with a sliver of data at one edge.
 */
export function chartDensity(times = [], series = [], { minSpan = 3, share = 0.1, minBuckets = 12 } = {}) {
  const filled = [];
  times.forEach((_, i) => {
    if (series.some((s) => s.values[i] !== null && s.values[i] !== undefined && s.values[i] !== 0)) filled.push(i);
  });
  const points = filled.length;
  const first = points ? filled[0] : -1;
  const last = points ? filled[points - 1] : -1;
  const sparse = points > 0 && points < 2;
  const maxSpan = Math.max(minSpan, Math.floor(times.length * share));
  const narrow = !sparse && points > 0 && times.length >= minBuckets && last - first + 1 <= maxSpan;
  return { points, first, last, sparse, narrow };
}
