// UX pass 2, autonomy forms and pages (LP6.5): readable run callers (UXP2-202), the Memory page when memory is off
// (UXP2-206), and the search box labels (UXP2-207).

import { describe, it, expect, beforeAll, afterEach } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import i18n from '../i18n';
import RunCaller from '../components/RunCaller';
import { callerEvalRunId, callerOf, evalRunLabel } from '../utils/runCaller';
import { memoryConfig, escalationsConfig, messagesConfig, reportsConfig, usersConfig, evalRunsConfig } from '../views/resourceConfigs';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const t = (k, o) => i18n.t(k, o);
let root = null;
let host = null;

beforeAll(async () => {
  await i18n.changeLanguage('en');
});

afterEach(() => {
  if (root) act(() => root.unmount());
  host?.remove();
  root = null;
  host = null;
});

function render(node) {
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
  act(() => root.render(<MemoryRouter>{node}</MemoryRouter>));
  return host;
}

describe('run callers (UXP2-202)', () => {
  it('reads the kind and the identifier out of the callers Garrison writes', () => {
    expect(callerOf({ callerName: 'keeper:first-keeper' })).toEqual({ kind: 'keeper', id: 'first-keeper', raw: 'keeper:first-keeper' });
    expect(callerOf({ callerName: 'eval:evr_1' }).kind).toBe('eval');
    expect(callerOf({ callerName: 'admin@garrison' })).toEqual({ kind: null, id: null, raw: 'admin@garrison' });
    expect(callerOf({ callerName: 'agent support-lead' }).kind).toBe(null);
    expect(callerOf({})).toBe(null);
    expect(callerEvalRunId({ callerName: 'eval:evr_1' })).toBe('evr_1');
    expect(callerEvalRunId({ callerName: 'eval:evr_1', evalRunId: 'evr_2' })).toBe('evr_2');
    expect(evalRunLabel(t, { setName: 'docs-helper-checks', setVersion: 1 })).toBe('docs-helper-checks v1');
  });

  it('shows a keeper and an eval run by name, linking to them', () => {
    const el = render(
      <>
        <RunCaller run={{ callerName: 'keeper:first-keeper', mandateId: 'mdt_1' }} />
        <RunCaller run={{ callerName: 'eval:evr_1' }} evalRunLabel="docs-helper-checks v1" />
        <RunCaller run={{ callerName: 'admin@garrison' }} />
      </>
    );
    const keeper = el.querySelector('[data-testid="run-caller-keeper-link"]');
    expect(keeper.textContent).toBe('Keeper first-keeper');
    expect(keeper.getAttribute('href')).toBe('/dashboard/keepers/mdt_1');
    const evalLink = el.querySelector('[data-testid="run-caller-eval-link"]');
    expect(evalLink.textContent).toBe('Eval run docs-helper-checks v1');
    expect(evalLink.getAttribute('href')).toBe('/dashboard/eval-runs/evr_1');
    expect(el.textContent).toContain('admin@garrison');
    expect(el.textContent).not.toContain('keeper:first-keeper');
  });
});

describe('memory turned off (UXP2-206)', () => {
  it('swaps the empty state when the server says memory is off', () => {
    expect(memoryConfig.labels({ memoryOff: true })).toEqual({ emptyTitle: 'memory.off.emptyTitle', emptyBody: 'memory.off.emptyBody' });
    expect(memoryConfig.labels({ memoryOff: false })).toBe(null);
    expect(t('memory.off.emptyTitle')).toBe('Agent memory is off');
  });
});

describe('search box labels (UXP2-207)', () => {
  it('names what each list searches, and hides the box where the server has no search', () => {
    expect(escalationsConfig.searchPlaceholder(t)).toBe('Search questions');
    expect(messagesConfig.searchPlaceholder(t)).toBe('Search subjects');
    expect(reportsConfig.searchPlaceholder(t)).toBe('Search titles');
    expect(usersConfig.search).toBe(false);
    expect(evalRunsConfig.search).toBe(false);
  });
});
