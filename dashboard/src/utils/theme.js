// The dashboard theme (UXP2-019). A choice the person made with the theme button is saved and always wins. Until they
// make one, the dashboard follows the browser's prefers-color-scheme, and follows it again when it changes.

import { STORAGE_KEYS } from './constants';

/** The media query that says the browser prefers a dark theme. */
export const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

/** The theme the person saved ('light' or 'dark'), or null when they never chose one. */
export function savedTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEYS.theme);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

/** Save the person's choice. */
export function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch {
    // Storage unavailable: the choice lasts until the page reloads.
  }
}

/** The browser's preference: 'dark' when it prefers dark, otherwise 'light'. */
export function systemTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 'light';
  return window.matchMedia(DARK_SCHEME_QUERY).matches ? 'dark' : 'light';
}

/** The theme to start with: the saved choice, else the browser's preference. */
export function initialTheme() {
  return savedTheme() || systemTheme();
}

/**
 * Call `onChange(theme)` when the browser's preference changes, for as long as the person has not saved a choice.
 * Returns a function that stops listening.
 */
export function watchSystemTheme(onChange) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return () => {};
  const query = window.matchMedia(DARK_SCHEME_QUERY);
  const handler = (e) => {
    if (!savedTheme()) onChange(e.matches ? 'dark' : 'light');
  };
  if (typeof query.addEventListener === 'function') {
    query.addEventListener('change', handler);
    return () => query.removeEventListener('change', handler);
  }
  if (typeof query.addListener === 'function') {
    query.addListener(handler);
    return () => query.removeListener(handler);
  }
  return () => {};
}
