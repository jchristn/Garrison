// UX pass 2 fixes in the learning and layout area (LP6.5): the theme follows the browser until a person chooses one
// (UXP2-019), and a chart whose data fills a sliver of its range draws compact (UXP2-213).

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { chartDensity } from '../utils/chart';
import { initialTheme, saveTheme, savedTheme, watchSystemTheme } from '../utils/theme';
import { STORAGE_KEYS } from '../utils/constants';

describe('theme (UXP2-019)', () => {
  let original;
  let listeners;
  let dark;
  beforeEach(() => {
    original = window.matchMedia;
    listeners = [];
    dark = true;
    window.matchMedia = (q) => ({
      matches: q.includes('dark') ? dark : false,
      media: q,
      addEventListener: (_, fn) => listeners.push(fn),
      removeEventListener: (_, fn) => {
        listeners = listeners.filter((x) => x !== fn);
      }
    });
    localStorage.clear();
  });
  afterEach(() => {
    window.matchMedia = original;
    localStorage.clear();
  });

  it('follows the browser with no saved choice', () => {
    expect(savedTheme()).toBeNull();
    expect(initialTheme()).toBe('dark');
    dark = false;
    expect(initialTheme()).toBe('light');
  });

  it('keeps a saved choice over the browser', () => {
    saveTheme('light');
    expect(localStorage.getItem(STORAGE_KEYS.theme)).toBe('light');
    expect(initialTheme()).toBe('light');
  });

  it('follows a change in the browser only while nothing is saved', () => {
    const seen = [];
    const stop = watchSystemTheme((v) => seen.push(v));
    listeners.forEach((fn) => fn({ matches: false }));
    expect(seen).toEqual(['light']);
    saveTheme('dark');
    listeners.forEach((fn) => fn({ matches: false }));
    expect(seen).toEqual(['light']);
    stop();
    expect(listeners).toHaveLength(0);
  });
});

describe('chart density (UXP2-213)', () => {
  const times = Array.from({ length: 96 }, (_, i) => new Date(Date.UTC(2026, 10, 28, 0, i * 15)).toISOString());
  const series = (filled) => [{ key: 'a', values: times.map((_, i) => (filled.includes(i) ? 3 : 0)) }];

  it('calls one point sparse', () => {
    expect(chartDensity(times, series([95]))).toMatchObject({ points: 1, sparse: true, narrow: false });
  });

  it('calls two buckets at the end of a day narrow', () => {
    expect(chartDensity(times, series([94, 95]))).toMatchObject({ points: 2, first: 94, last: 95, sparse: false, narrow: true });
  });

  it('leaves data spread over the range alone', () => {
    expect(chartDensity(times, series([10, 50, 95]))).toMatchObject({ sparse: false, narrow: false });
  });

  it('does not call a short range narrow', () => {
    const short = times.slice(0, 6);
    expect(chartDensity(short, [{ key: 'a', values: [0, 0, 0, 0, 1, 2] }]).narrow).toBe(false);
  });

  it('has no points with no data', () => {
    expect(chartDensity(times, series([]))).toMatchObject({ points: 0, sparse: false, narrow: false });
  });
});
