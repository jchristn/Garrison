// Activity trail views (LP2.3 to LP2.8) against the LP1.5 fixture: the sequence view (lanes, steps with an icon and a
// label, the hatched redacted step, the focus run, keyboard moves and Enter), the list view (columns, filters, row
// opens the drawer), the step drawer (a message, a report, an escalation, an effect, and a redacted step, with
// agent-written text shown as escaped data with its provenance), the Trail tab (summary, truncation banner, single
// run, load failure, ?step= opening the drawer, list only below 768px), and the Open trail links.
import { describe, it, expect, beforeAll, afterEach, vi } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import i18n from '../i18n';
import AuthContext from '../context/AuthContext';
import AppContext from '../context/AppContext';
import ToastContext from '../context/ToastContext';
import TrailSequence from '../components/trail/TrailSequence';
import TrailList from '../components/trail/TrailList';
import TrailStepDrawer, { stepTexts } from '../components/trail/TrailStepDrawer';
import RunTrailPanel from '../components/trail/RunTrailPanel';
import OpenTrailLink from '../components/trail/OpenTrailLink';
import { trailToFlow } from '../components/trail/TrailGraph';
import { stepPath, trailPath } from '../components/trail/trailParts';
import { runsConfig } from '../views/runConfigs';
import { columnWidthClass } from '../components/DataTable';
import { pathFor } from '../config/navConfig';
import fixture from './fixtures/runTrail.json';
import ApiClient from '../utils/api';
import EscalationDetailView from '../views/EscalationDetailView';
import ApprovalDetailView from '../views/ApprovalDetailView';
import ReportDetailView from '../views/ReportDetailView';
import MessageThreadView from '../views/MessageThreadView';
import ConversationDetailView from '../views/ConversationDetailView';
import KeeperDetailView from '../views/KeeperDetailView';
import BoardView from '../views/BoardView';
import { approval, board, escalation, messageThread, report, respond } from '../../tests/e2e/mocks.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const t = (...args) => i18n.t(...args);
const flush = () =>
  act(async () => {
    await new Promise((r) => setTimeout(r, 0));
  });

beforeAll(async () => {
  await i18n.changeLanguage('en');
  if (typeof globalThis.requestAnimationFrame !== 'function') globalThis.requestAnimationFrame = (cb) => setTimeout(cb, 0);
});

let mounted = [];
afterEach(() => {
  for (const { root, container } of mounted) {
    act(() => root.unmount());
    container.remove();
  }
  mounted = [];
  vi.unstubAllGlobals();
  document.documentElement.dir = 'ltr';
});

let lastLocation = null;
function LocationProbe() {
  lastLocation = useLocation();
  return null;
}

function mount(element, { apiClient = {}, path = '/dashboard/runs/run_b2?tab=trail' } = {}) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <AuthContext.Provider value={{ apiClient, principal: { isAdmin: true } }}>
          <AppContext.Provider value={{ tenantId: 'default', setWizardOpen: () => {}, setTourOpen: () => {} }}>
            <ToastContext.Provider value={{ addToast: vi.fn() }}>
              <Routes>
                <Route
                  path="*"
                  element={
                    <>
                      {element}
                      <LocationProbe />
                    </>
                  }
                />
              </Routes>
            </ToastContext.Provider>
          </AppContext.Provider>
        </AuthContext.Provider>
      </MemoryRouter>
    );
  });
  mounted.push({ root, container });
  return container;
}

const q = (sel) => document.body.querySelector(sel);
const qa = (sel) => [...document.body.querySelectorAll(sel)];
const step = (id) => qa('[data-testid="trail-step"]').find((n) => n.getAttribute('data-step-id') === id);
const key = (el, k) => act(() => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })));
const choose = (el, value) =>
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(el, value);
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
const node = (id) => fixture.nodes.find((n) => n.id === id);

function narrowScreen(narrow) {
  vi.stubGlobal('matchMedia', (query) => ({ matches: narrow && query.includes('767'), media: query, addEventListener: () => {}, removeEventListener: () => {} }));
}

describe('TrailSequence', () => {
  it('draws a lane per agent with the caller first and every step with an icon and a state label', () => {
    mount(<TrailSequence trail={fixture} />);
    const lanes = qa('.trail-lane').map((l) => l.getAttribute('data-lane-id'));
    expect(lanes).toEqual(['caller', 'agt_lead', 'agt_triage', 'agt_logs', 'agt_metrics']);
    expect(q('.trail-lane[data-lane-id="caller"] .trail-lane-name').textContent).toContain('Caller');
    expect(qa('[data-testid="trail-step"]')).toHaveLength(15);
    const failed = step('run_c4');
    expect(failed.getAttribute('class')).toContain('tone-danger');
    expect(failed.querySelector('.trail-tone-icon.tone-danger')).not.toBeNull();
    expect(failed.querySelector('.trail-step-detail').textContent).toContain('Failed');
    expect(qa('.trail-edge-label').map((e) => e.textContent)).toContain('woke');
  });

  it('shows on the caller step how the request came in (LP-013)', () => {
    mount(<TrailSequence trail={fixture} />);
    expect(step('usr_operator1').querySelector('.trail-step-detail').textContent).toContain('REST API');
    expect(step('run_a1').querySelector('.trail-step-detail').textContent).not.toContain('REST API');
  });

  it('labels every entry surface and the Shadowed and Delivered edges in every locale', () => {
    for (const surface of ['Rest', 'Mcp', 'A2a', 'App', 'Dashboard', 'Trigger', 'Keeper', 'Message', 'Escalation', 'Eval', 'Shadow', 'Internal']) {
      expect(i18n.exists(`trail.entrySurfaces.${surface}`)).toBe(true);
      expect(i18n.exists(`tips.trail.entrySurfaces.${surface}`)).toBe(true);
    }
    expect(i18n.t('trail.entrySurfaces.Rest')).toBe('REST API');
    expect(i18n.t('trail.edges.Shadowed')).toBe('shadowed');
    expect(i18n.t('trail.edges.Delivered')).toBe('delivered');
  });

  it('highlights the focus run and draws the redacted step as a hatched box with only its kind', () => {
    mount(<TrailSequence trail={fixture} />);
    expect(step('run_b2').getAttribute('class')).toContain('is-focus');
    expect(step('run_b2').getAttribute('tabindex')).toBe('0');
    const hidden = step('red_1');
    expect(hidden.getAttribute('class')).toContain('is-redacted');
    expect(hidden.querySelector('rect').getAttribute('fill')).toMatch(/^url\(#trail-hatch-/);
    expect(hidden.textContent).toBe('Approval (hidden)');
    expect(hidden.querySelector('.trail-step-detail')).toBeNull();
  });

  it('names each step with the words its box shows, in order, so the name contains the visible label (WCAG 2.5.3)', () => {
    mount(<TrailSequence trail={fixture} />);
    const words = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const steps = [...document.querySelectorAll('g.trail-step')];
    expect(steps.length).toBeGreaterThan(0);
    for (const g of steps) {
      expect(g.querySelector('title'), g.getAttribute('data-step-id')).toBeNull();
      expect(words(g.getAttribute('aria-label')), g.getAttribute('data-step-id')).toContain(words(g.textContent));
    }
    const caller = fixture.nodes.find((n) => n.kind === 'Caller' && n.callerName);
    const name = step(caller.id).getAttribute('aria-label');
    expect(name.split(caller.callerName)).toHaveLength(2);
  });

  it('moves between steps with the arrow keys and opens one with Enter', () => {
    const onSelect = vi.fn();
    const onOpen = vi.fn();
    mount(<TrailSequence trail={fixture} selectedId="run_b2" onSelect={onSelect} onOpen={onOpen} />);
    key(step('run_b2'), 'ArrowDown');
    expect(onSelect).toHaveBeenLastCalledWith('fan_1');
    key(step('run_b2'), 'ArrowRight');
    expect(onSelect).toHaveBeenLastCalledWith('run_c3');
    key(step('run_b2'), 'Enter');
    expect(onOpen).toHaveBeenCalledWith('run_b2');
    act(() => step('msg_2').dispatchEvent(new MouseEvent('click', { bubbles: true })));
    expect(onOpen).toHaveBeenLastCalledWith('msg_2');
  });

  it('mirrors the lanes in a right-to-left layout', () => {
    document.documentElement.dir = 'rtl';
    mount(<TrailSequence trail={fixture} />);
    const x = (id) => Number(q(`.trail-lane[data-lane-id="${id}"] .trail-lane-bg`).getAttribute('x'));
    expect(x('caller')).toBeGreaterThan(x('agt_lead'));
  });

  it('passes a basic accessibility scan', async () => {
    const axe = (await import('axe-core')).default;
    const container = mount(<TrailSequence trail={fixture} />);
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });
});

describe('TrailGraph', () => {
  it('builds time-layered nodes and labeled edges, mirrored right to left', () => {
    const flow = trailToFlow(t, fixture);
    expect(flow.nodes).toHaveLength(15);
    expect(flow.edges).toHaveLength(15);
    const x = (f, id) => f.nodes.find((n) => n.id === id).position.x;
    expect(x(flow, 'usr_operator1')).toBeLessThan(x(flow, 'run_a1'));
    expect(flow.edges.find((e) => e.source === 'msg_1').label).toBe('woke');
    const rtl = trailToFlow(t, fixture, { rtl: true });
    expect(x(rtl, 'usr_operator1')).toBeGreaterThan(x(rtl, 'run_a1'));
  });
});

describe('TrailList', () => {
  it('lists every step in time order, filters by kind, agent, and state, and opens a row', () => {
    const onOpen = vi.fn();
    mount(<TrailList trail={fixture} onOpen={onOpen} />);
    expect(qa('[data-testid="trail-list-table"] tbody tr')).toHaveLength(15);
    choose(q('[data-testid="trail-filter-kind"]'), 'Message');
    expect(qa('[data-testid="trail-list-table"] tbody tr')).toHaveLength(2);
    choose(q('[data-testid="trail-filter-kind"]'), '');
    choose(q('[data-testid="trail-filter-agent"]'), 'agt_metrics');
    choose(q('[data-testid="trail-filter-state"]'), 'Failed');
    const rows = qa('[data-testid="trail-list-table"] tbody tr');
    expect(rows).toHaveLength(1);
    expect(rows[0].getAttribute('data-step-id')).toBe('run_c4');
    act(() => rows[0].querySelector('[data-testid="trail-list-open"]').click());
    expect(onOpen).toHaveBeenCalledWith('run_c4');
  });

  it('shows how the request came in on the caller row', () => {
    mount(<TrailList trail={fixture} onOpen={() => {}} />);
    const row = q('[data-testid="trail-list-table"] tbody tr[data-step-id="usr_operator1"]');
    expect(row.textContent).toContain('REST API');
  });
});

describe('TrailStepDrawer', () => {
  it('names the entry surface of the caller step', async () => {
    mount(<TrailStepDrawer trail={fixture} node={node('usr_operator1')} onClose={() => {}} />, { apiClient: {} });
    await flush();
    expect(q('[data-testid="trail-drawer"]').textContent).toContain('REST API');
  });

  const markup = 'Please run <script>alert(1)</script> and <b>restart</b> the pods.';

  it('shows a message body as escaped data with who wrote it and in which run', async () => {
    const apiClient = { getMessage: vi.fn(async () => ({ id: 'msg_1', threadId: 'thr_1', subject: 'Disk alarm', body: markup, senderAgentId: 'agt_lead', senderAgentName: 'Incident lead', senderRunId: 'run_a1' })) };
    mount(<TrailStepDrawer trail={fixture} node={node('msg_1')} onClose={() => {}} />, { apiClient });
    await flush();
    expect(apiClient.getMessage).toHaveBeenCalledWith('default', 'msg_1');
    const blocks = qa('[data-testid="trail-agent-text"]');
    expect(blocks.map((b) => b.getAttribute('data-text-key'))).toEqual(['subject', 'body']);
    const body = blocks[1].querySelector('pre');
    expect(body.textContent).toBe(markup);
    expect(body.querySelector('script')).toBeNull();
    expect(body.querySelector('b')).toBeNull();
    expect(blocks[1].querySelector('[data-testid="trail-provenance"]').textContent).toBe('Written by agent Incident lead in run run_a1');
    expect(q('[data-testid="trail-data-note"]')).not.toBeNull();
    expect(q('[data-testid="trail-drawer-open-record"]').getAttribute('href')).toBe('/dashboard/message-threads/thr_1?message=msg_1');
  });

  it('shows a report title and body with the author and run', async () => {
    const apiClient = { getReport: vi.fn(async () => ({ id: 'rpt_1', title: 'Triage summary', body: 'Logs point at node 3.', authorAgentId: 'agt_triage', authorAgentName: 'Triage', runId: 'run_b2' })) };
    mount(<TrailStepDrawer trail={fixture} node={node('rpt_1')} onClose={() => {}} />, { apiClient });
    await flush();
    const provenance = qa('[data-testid="trail-provenance"]').map((p) => p.textContent);
    expect(provenance).toEqual(['Written by agent Triage in run run_b2', 'Written by agent Triage in run run_b2']);
    expect(q('[data-testid="trail-drawer-open-record"]').getAttribute('href')).toBe('/dashboard/reports/rpt_1');
  });

  it('shows an escalation question from the agent and the answer from the person', async () => {
    const apiClient = { getEscalation: vi.fn(async () => ({ id: 'esc_1', question: 'Restart node 3?', agentId: 'agt_triage', agentName: 'Triage', raisingRunId: 'run_b2', answerText: 'Yes, go ahead.', resolvedBy: 'operator@example.com', resolutionSource: 'Person' })) };
    mount(<TrailStepDrawer trail={fixture} node={node('esc_1')} onClose={() => {}} />, { apiClient });
    await flush();
    const blocks = qa('[data-testid="trail-agent-text"]');
    expect(blocks.map((b) => b.getAttribute('data-text-key'))).toEqual(['question', 'answer']);
    expect(blocks[1].querySelector('[data-testid="trail-provenance"]').textContent).toBe('Written by operator@example.com');
  });

  it('loads an effect from its run operations and shows the tool and digest, never arguments', async () => {
    const apiClient = { listRunOperations: vi.fn(async () => [{ id: 'eff_1', runId: 'run_a1', tool: 'garrison_send_message', argumentDigest: 'sha256:abc', state: 'Completed', leaseEpoch: 3 }]) };
    mount(<TrailStepDrawer trail={fixture} node={node('eff_1')} onClose={() => {}} />, { apiClient });
    await flush();
    expect(apiClient.listRunOperations).toHaveBeenCalledWith('default', 'run_a1');
    expect(q('[data-testid="trail-drawer"]').textContent).toContain('sha256:abc');
    expect(q('[data-testid="trail-drawer"]').textContent).toContain('garrison_send_message');
    expect(qa('[data-testid="trail-agent-text"]')).toHaveLength(0);
    expect(q('[data-testid="trail-drawer-open-record"]').getAttribute('href')).toBe('/dashboard/runs/run_a1');
  });

  it('loads nothing for a redacted step and shows only its kind and time', async () => {
    const apiClient = { getApproval: vi.fn() };
    const onClose = vi.fn();
    mount(<TrailStepDrawer trail={fixture} node={node('red_1')} onClose={onClose} />, { apiClient });
    await flush();
    expect(apiClient.getApproval).not.toHaveBeenCalled();
    expect(q('[data-testid="trail-drawer-redacted"]').textContent).toContain('You do not have permission to read this Approval');
    expect(q('[data-testid="trail-drawer-open-record"]')).toBeNull();
    key(q('[data-testid="trail-drawer"]'), 'Escape');
    expect(onClose).toHaveBeenCalled();
  });

  it('names a person, not an agent, when a person wrote the message', () => {
    const texts = stepTexts(t, node('msg_1'), { subject: 'Hi', body: '', senderName: 'operator@example.com', senderRunId: null });
    expect(texts).toEqual([{ key: 'subject', label: 'Subject', text: 'Hi', author: 'operator@example.com', authorIsAgent: false, runId: null }]);
  });
});

describe('RunTrailPanel', () => {
  it('opens on the sequence view with the summary strip and switches views', async () => {
    narrowScreen(false);
    const apiClient = { getRunTrail: vi.fn(async () => fixture) };
    mount(<RunTrailPanel runId="run_b2" />, { apiClient });
    await flush();
    expect(q('[data-testid="trail-sequence"]')).not.toBeNull();
    expect(q('[data-testid="trail-view-sequence"]').getAttribute('aria-pressed')).toBe('true');
    expect(q('[data-testid="trail-summary-agents"] dd').textContent).toBe('4');
    expect(q('[data-testid="trail-summary-hops"] dd').textContent).toBe('2');
    expect(q('[data-testid="trail-summary-failures"] dd').textContent).toBe('1');
    expect(q('[data-testid="trail-redacted-note"]')).not.toBeNull();
    expect(q('[data-testid="trail-truncated"]')).toBeNull();
    act(() => q('[data-testid="trail-view-list"]').click());
    expect(q('[data-testid="trail-list"]')).not.toBeNull();
    expect(q('[data-testid="trail-sequence"]')).toBeNull();
  });

  it('opens the drawer for ?step= and writes the step to the address when another opens', async () => {
    narrowScreen(false);
    const apiClient = { getRunTrail: vi.fn(async () => fixture), getReport: vi.fn(async () => ({ id: 'rpt_1', title: 'T', body: 'B', authorAgentName: 'Triage', authorAgentId: 'agt_triage', runId: 'run_b2' })), getRun: vi.fn(async () => ({ id: 'run_c4', resultText: '' })) };
    mount(<RunTrailPanel runId="run_b2" />, { apiClient, path: '/dashboard/runs/run_b2?tab=trail&step=rpt_1' });
    await flush();
    expect(q('[data-testid="trail-drawer"]').getAttribute('data-step-id')).toBe('rpt_1');
    act(() => step('run_c4').dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await flush();
    expect(q('[data-testid="trail-drawer"]').getAttribute('data-step-id')).toBe('run_c4');
    expect(lastLocation.search).toContain('step=run_c4');
    act(() => q('[data-testid="trail-drawer-close"]').click());
    expect(q('[data-testid="trail-drawer"]')).toBeNull();
    expect(lastLocation.search).not.toContain('step=');
  });

  it('writes the Trail tab with the step, so a copied step link opens the trail (UXP2-006)', async () => {
    narrowScreen(false);
    const apiClient = { getRunTrail: vi.fn(async () => fixture), getRun: vi.fn(async () => ({ id: 'run_c4', resultText: '' })) };
    mount(<RunTrailPanel runId="run_b2" />, { apiClient, path: '/dashboard/runs/run_b2' });
    await flush();
    act(() => step('run_c4').dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await flush();
    expect(lastLocation.search).toContain('tab=trail');
    expect(lastLocation.search).toContain('step=run_c4');
  });

  it('says on the reply and in the summary when work failed after a reply that succeeded (UXP2-116)', async () => {
    narrowScreen(false);
    const trail = {
      originId: 'usr_1', focusRunId: 'run_1', truncation: 'None', hopCount: 0, nodeCount: 4,
      nodes: [
        { id: 'usr_1', kind: 'Caller', lane: 'caller', callerName: 'ops@example.com', startedUtc: '2026-01-01T00:00:00Z' },
        { id: 'run_1', kind: 'Run', lane: 'agt_1', agentId: 'agt_1', agentName: 'lead', state: 'Succeeded', isFocus: true, startedUtc: '2026-01-01T00:00:01Z', endedUtc: '2026-01-01T00:00:02Z' },
        { id: 'rep_run_1', kind: 'Reply', lane: 'caller', callerName: 'ops@example.com', state: 'Succeeded', startedUtc: '2026-01-01T00:00:02Z' },
        { id: 'run_2', kind: 'Run', lane: 'agt_2', agentId: 'agt_2', agentName: 'member', state: 'Failed', startedUtc: '2026-01-01T00:00:03Z', endedUtc: '2026-01-01T00:00:04Z' }
      ],
      edges: [{ fromId: 'usr_1', toId: 'run_1', kind: 'Started' }, { fromId: 'run_1', toId: 'rep_run_1', kind: 'Replied' }, { fromId: 'run_1', toId: 'run_2', kind: 'Spawned' }]
    };
    mount(<RunTrailPanel runId="run_1" />, { apiClient: { getRunTrail: vi.fn(async () => trail) } });
    await flush();
    expect(q('[data-testid="trail-summary-failures"] dd').textContent).toBe('1');
    expect(q('[data-testid="trail-summary-failures-note"]').textContent).toBe('after the reply succeeded');
    expect(step('rep_run_1').getAttribute('aria-label')).toContain('Succeeded · 1 later step failed');
  });

  it('names the cap in a banner when the trail was truncated', async () => {
    narrowScreen(false);
    const apiClient = { getRunTrail: vi.fn(async () => ({ ...fixture, truncation: 'HopCap', hopCount: 12 })) };
    mount(<RunTrailPanel runId="run_b2" />, { apiClient });
    await flush();
    expect(q('[data-testid="trail-truncated"]').textContent).toContain('12 message hops');
    expect(q('[data-testid="trail-truncated"] a').getAttribute('href')).toBe(pathFor('settings'));
  });

  it('explains a run that started nothing else', async () => {
    narrowScreen(false);
    const single = { ...fixture, nodes: fixture.nodes.filter((n) => ['usr_operator1', 'run_a1', 'rep_run_a1'].includes(n.id)), edges: fixture.edges.filter((e) => e.kind === 'Started' || e.kind === 'Replied'), nodeCount: 3, hopCount: 0 };
    const apiClient = { getRunTrail: vi.fn(async () => single) };
    mount(<RunTrailPanel runId="run_a1" />, { apiClient });
    await flush();
    expect(document.body.textContent).toContain('This run started nothing else');
    expect(qa('[data-testid="trail-step"]')).toHaveLength(3);
    // A caption under the steps, not a headline above them (UXP2-008).
    const note = q('[data-testid="trail-single-note"]');
    expect(note.compareDocumentPosition(q('[data-testid="trail-sequence"]')) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
    expect(q('.empty-state')).toBeNull();
  });

  it('shows a retry banner when the trail cannot load', async () => {
    narrowScreen(false);
    const apiClient = { getRunTrail: vi.fn(async () => Promise.reject(Object.assign(new Error('gone'), { status: 404 }))) };
    mount(<RunTrailPanel runId="run_zz" />, { apiClient });
    await flush();
    expect(document.body.textContent).toContain("This run's trail could not be found");
    expect(q('.error-banner button')).not.toBeNull();
  });

  it('shows only the list view below 768px', async () => {
    narrowScreen(true);
    const apiClient = { getRunTrail: vi.fn(async () => fixture) };
    mount(<RunTrailPanel runId="run_b2" />, { apiClient });
    await flush();
    expect(q('[data-testid="trail-views"]')).toBeNull();
    expect(q('[data-testid="trail-list"]')).not.toBeNull();
    expect(q('[data-testid="trail-sequence"]')).toBeNull();
  });
});

describe('Open trail entry points (LP2.8)', () => {
  it('links to the run trail with the step selected', () => {
    mount(<OpenTrailLink runId="run_b2" step="esc_1" />);
    const link = q('[data-testid="open-trail"]');
    expect(link.textContent).toBe('Open trail');
    expect(link.getAttribute('href')).toBe('/dashboard/runs/run_b2?tab=trail&step=esc_1');
    act(() => link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })));
    expect(lastLocation.pathname).toBe('/dashboard/runs/run_b2');
    expect(lastLocation.search).toBe('?tab=trail&step=esc_1');
  });

  it('renders nothing without a run', () => {
    mount(<OpenTrailLink runId={null} step="esc_1" />);
    expect(q('[data-testid="open-trail"]')).toBeNull();
  });

  it('adds Open trail to the Runs row action menu', () => {
    const navigate = vi.fn();
    const actions = runsConfig.rowActions({ id: 'run_b2', status: 'Succeeded' }, { t, navigate });
    const open = actions.find((a) => a.label === 'Open trail');
    expect(open.tip.length).toBeGreaterThan(25);
    open.onClick();
    expect(navigate).toHaveBeenCalledWith(trailPath('run_b2'));
    expect(trailPath('run_b2')).toBe('/dashboard/runs/run_b2?tab=trail');
  });

  it('opens each step kind on its own record page', () => {
    expect(stepPath(fixture, node('run_c3'))).toBe('/dashboard/runs/run_c3');
    expect(stepPath(fixture, node('esc_1'))).toBe('/dashboard/escalations/esc_1');
    expect(stepPath(fixture, node('fan_1'))).toBe('/dashboard/runs/run_b2?tab=children&group=fan_1');
    expect(stepPath(fixture, node('usr_operator1'))).toBeNull();
  });
});

describe('Open trail on record pages (LP2.8)', () => {
  // The real API client over the e2e mock responder, so each page loads the same records the e2e suite uses.
  function mockedClient() {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url, init) => {
        const body = respond((init && init.method) || 'GET', new URL(String(url)));
        if (body === undefined) return new Response(JSON.stringify({ code: 'RouteNotFound' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
        return new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } });
      })
    );
    return new ApiClient('http://127.0.0.1:8700', 'tok');
  }
  const trailLinks = () => qa('a.trail-open-link').map((a) => a.getAttribute('href'));

  it('links an escalation to its raising run with the escalation selected', async () => {
    const e = escalation(1);
    mount(<EscalationDetailView recordId={e.id} />, { apiClient: mockedClient() });
    await flush();
    await flush();
    expect(q('[data-testid="escalation-open-trail"]').getAttribute('href')).toBe(trailPath(e.raisingRunId, e.id));
  });

  it('links an approval to its run with the approval selected', async () => {
    const a = approval(1);
    mount(<ApprovalDetailView recordId={a.id} />, { apiClient: mockedClient() });
    await flush();
    await flush();
    expect(q('[data-testid="approval-open-trail"]').getAttribute('href')).toBe(trailPath(a.runId, a.id));
  });

  it('links a report to the run that filed it with the report selected', async () => {
    const r = [1, 2, 3, 4, 5, 6].map(report).find((x) => x.runId);
    mount(<ReportDetailView recordId={r.id} />, { apiClient: mockedClient() });
    await flush();
    await flush();
    expect(q('[data-testid="report-open-trail"]').getAttribute('href')).toBe(trailPath(r.runId, r.id));
  });

  it('links each message of a thread to the run that sent it with the message selected', async () => {
    const thread = messageThread('amg_0001');
    mount(<MessageThreadView recordId="amg_0001" />, { apiClient: mockedClient() });
    await flush();
    await flush();
    const expected = thread.filter((m) => m.senderRunId || m.deliveredRunId).map((m) => trailPath(m.senderRunId || m.deliveredRunId, m.id));
    expect(expected.length).toBeGreaterThan(0);
    expect(qa('[data-testid="thread-open-trail"]').map((a) => a.getAttribute('href'))).toEqual(expected);
  });

  it('links conversation turns, keeper ticks, and board items that carry a run', async () => {
    mount(<ConversationDetailView recordId="cnv_0001" />, { apiClient: mockedClient() });
    await flush();
    await flush();
    const turns = qa('[data-testid="conversation-turn-trail"]').map((a) => a.getAttribute('href'));
    expect(turns.length).toBeGreaterThan(0);
    for (const href of turns) expect(href).toMatch(/^\/dashboard\/runs\/run_[^?]+\?tab=trail&step=run_/);
    act(() => mounted.splice(0).forEach(({ root, container }) => (root.unmount(), container.remove())));

    mount(<KeeperDetailView recordId="mdt_0001" />, { apiClient: mockedClient() });
    await flush();
    await flush();
    const ticks = qa('[data-testid^="keeper-tick-trail-"]');
    expect(ticks.length).toBeGreaterThan(0);
    expect(ticks[0].getAttribute('href')).toMatch(/\?tab=trail&step=mtk_/);
    act(() => mounted.splice(0).forEach(({ root, container }) => (root.unmount(), container.remove())));

    const b = board(1);
    mount(<BoardView recordId="org_0001" />, { apiClient: mockedClient() });
    await flush();
    await flush();
    const expected = [
      ...(b.escalations || []).filter((e) => e.raisingRunId).map((e) => trailPath(e.raisingRunId, e.id)),
      ...(b.unhealthyReports || []).filter((r) => r.runId).map((r) => trailPath(r.runId, r.id)),
      ...(b.latestBrief?.runId ? [trailPath(b.latestBrief.runId, b.latestBrief.id)] : [])
    ];
    expect(expected.length).toBeGreaterThan(0);
    expect(trailLinks()).toEqual(expected);
  });
});

// LP5.5 (UX pass 1): failed and reply steps, rings, narrow note, the graph's opening zoom, and the Runs list's hops.
describe('LP5.5 trail fixes', () => {
  it('keeps a failed focus step red and marks focus and selection with a ring (UXP1-V012)', () => {
    const trail = { ...fixture, focusRunId: 'run_c4', nodes: fixture.nodes.map((n) => ({ ...n, isFocus: n.id === 'run_c4' })) };
    mount(<TrailSequence trail={trail} selectedId="run_c4" />);
    const failed = step('run_c4');
    expect(failed.getAttribute('class')).toContain('tone-danger');
    expect(failed.getAttribute('class')).toContain('is-focus');
    expect(failed.querySelector('[data-testid="trail-step-ring"]')).not.toBeNull();
    expect(step('run_a1').querySelector('[data-testid="trail-step-ring"]')).toBeNull();
  });

  it('shows why a failed run step failed, from its run record (UXP1-S006)', async () => {
    const apiClient = { getRun: vi.fn(async () => ({ id: 'run_c4', status: 'Failed', outcome: 'HarnessFailed', exitCode: 1, errorMessage: 'The tool <b>broke</b>.' })) };
    mount(<TrailStepDrawer trail={fixture} node={node('run_c4')} onClose={() => {}} />, { apiClient });
    await flush();
    const box = q('[data-testid="trail-drawer-failure"]');
    expect(box.textContent).toContain('Harness failed');
    expect(box.textContent).toContain('1');
    expect(q('[data-testid="trail-drawer-error"]').textContent).toBe('The tool <b>broke</b>.');
    expect(box.querySelector('b')).toBeNull();
  });

  it('shows no failure box for a run that succeeded', async () => {
    const apiClient = { getRun: vi.fn(async () => ({ id: 'run_a1', status: 'Succeeded', outcome: 'Succeeded', exitCode: 0 })) };
    mount(<TrailStepDrawer trail={fixture} node={node('run_a1')} onClose={() => {}} />, { apiClient });
    await flush();
    expect(q('[data-testid="trail-drawer-failure"]')).toBeNull();
  });

  it('names the reply by who received it and shows the reply text from the run that replied (UXP1-S024)', async () => {
    const reply = node('rep_run_a1');
    const apiClient = { getRun: vi.fn(async () => ({ id: 'run_a1', agentName: 'Incident lead', resultText: 'All clear.' })) };
    mount(<TrailStepDrawer trail={fixture} node={reply} onClose={() => {}} />, { apiClient });
    await flush();
    expect(apiClient.getRun).toHaveBeenCalledWith('default', 'run_a1');
    expect(q('.trail-drawer-title').textContent).toBe('Reply to operator@example.com');
    expect(q('[data-testid="trail-drawer"]').textContent).toContain('Caller');
    expect(q('[data-testid="trail-drawer-reply-note"]').textContent).toContain('root run finished');
    expect(q('[data-text-key="reply"]').textContent).toContain('All clear.');
    expect(q('[data-testid="trail-drawer-open-record"]').textContent).toBe('Open the root run');
  });

  it('says why the list stands in for the diagrams below 768px (UXP1-V040)', async () => {
    narrowScreen(true);
    const apiClient = { getRunTrail: vi.fn(async () => fixture) };
    mount(<RunTrailPanel runId="run_b2" />, { apiClient });
    await flush();
    expect(q('[data-testid="trail-narrow-note"]').textContent).toContain('768 pixels');
  });

  it('shows no narrow note on a wide screen', async () => {
    narrowScreen(false);
    const apiClient = { getRunTrail: vi.fn(async () => fixture) };
    mount(<RunTrailPanel runId="run_b2" />, { apiClient });
    await flush();
    expect(q('[data-testid="trail-narrow-note"]')).toBeNull();
  });

  it('labels graph edges on a background (UXP1-V001)', () => {
    const flow = trailToFlow(t, fixture);
    expect(flow.edges.every((e) => e.labelShowBg)).toBe(true);
  });

  it('shows Run kind and Caller by default and links a hop run to its trail (UXP1-S001)', () => {
    const cols = runsConfig.columns({ t, i18n, navigate: () => {} });
    const kind = cols.find((c) => c.key === 'kind');
    const caller = cols.find((c) => c.key === 'callerName');
    expect(kind.defaultHidden).toBeFalsy();
    expect(caller.defaultHidden).toBeFalsy();
    // The server searches agent and caller names and filters on kind and hasHops, so the page offers all three.
    expect(runsConfig.search).not.toBe(false);
    expect(runsConfig.searchPlaceholder(t)).toBe('Agent or caller');
    expect(runsConfig.filters.map((f) => f.name)).toEqual(expect.arrayContaining(['agentId', 'outcome', 'kind', 'hasHops']));
    expect(runsConfig.urlFilters).toEqual(expect.arrayContaining(['kind', 'hasHops']));
    const hops = runsConfig.filters.find((f) => f.name === 'hasHops');
    expect(hops.options.map((o) => hops.optionLabel(o, t))).toEqual(['Longer request', 'Single run']);
    mount(<div>{kind.render({ id: 'run_x', kind: 'Message', callerName: 'message:amg_1' })}{caller.render({ id: 'run_x', kind: 'Message', callerName: 'message:amg_1' })}</div>);
    const link = q('[data-run-hop="message"]');
    expect(link.getAttribute('href')).toBe(trailPath('run_x'));
    expect(document.body.textContent).toContain('A message');
    act(() => {
      mounted.forEach(({ root }) => root.unmount());
    });
    mounted.forEach(({ container }) => container.remove());
    mounted = [];
    mount(<div>{kind.render({ id: 'run_y', kind: 'Invoke' })}</div>);
    expect(q('[data-run-hop]')).toBeNull();
  });
});

describe('LP6.5 runs list fixes (UX pass 2)', () => {
  it('cuts a long caller to one line, keeps agent names whole, and names the Generic harness (UXP2-201, 215, 012)', () => {
    const cols = runsConfig.columns({ t, i18n, navigate: () => {} });
    const caller = cols.find((c) => c.key === 'callerName');
    mount(<div>{caller.render({ id: 'run_e', kind: 'Eval', callerName: 'eval:evr_mx16rztz_aM8CQbegcK54HLmGafJ' })}</div>);
    const cut = q('.truncate-text.truncate-caller');
    expect(cut).not.toBeNull();
    // UXP2-202 shows a readable caller; the cut keeps it to one line whatever its length (UXP2-201).
    expect(cut.textContent).toBe('Eval run');
    expect(columnWidthClass({ key: 'agentName' })).toBe('col-short');
    const harness = runsConfig.filters.find((f) => f.name === 'harnessType');
    expect(harness.optionLabel('Generic', t)).toBe('Generic (fake harness and custom connections)');
    expect(harness.optionLabel('ClaudeCode', t)).toBe('Claude Code');
  });
});

// UXP1-S004: related records link to each other, by name. The trail drawer links its agent and unit, and a run's
// detail page links its agent, deployment, node, keeper, waking message, and the live run a shadow copy copies.
describe('links between related records (UXP1-S004)', () => {
  const organizations = {
    listOrganizations: vi.fn(async () => ({ items: [{ id: 'org_sre', name: 'Reliability' }] })),
    getOrganization: vi.fn(async () => ({ id: 'org_sre', name: 'Reliability', units: [{ id: 'unt_sre', name: 'Site reliability', leadAgentId: 'agt_lead', leadMandateId: 'mdt_watch', members: [] }] }))
  };

  it('links the agent and the unit of a trail step', async () => {
    const apiClient = { ...organizations, getRun: vi.fn(async () => ({ id: 'run_a1', status: 'Succeeded', outcome: 'Succeeded' })) };
    mount(<TrailStepDrawer trail={fixture} node={node('run_a1')} onClose={() => {}} />, { apiClient });
    await flush();
    await flush();
    const agent = q('[data-testid="trail-drawer-agent-link"]');
    expect(agent.getAttribute('href')).toBe('/dashboard/agents/agt_lead');
    expect(agent.textContent).toBe('Incident lead');
    const unit = q('[data-testid="trail-drawer-unit-link"]');
    expect(unit.getAttribute('href')).toBe('/dashboard/organizations/org_sre?tab=design&unit=unt_sre');
    expect(unit.textContent).toBe('Site reliability in Reliability');
  });

  it('keeps the unit name as text when no organization holds it', async () => {
    const apiClient = { listOrganizations: vi.fn(async () => ({ items: [] })), getOrganization: vi.fn(), getRun: vi.fn(async () => ({ id: 'run_a1' })) };
    mount(<TrailStepDrawer trail={fixture} node={node('run_a1')} onClose={() => {}} />, { apiClient });
    await flush();
    await flush();
    expect(q('[data-testid="trail-drawer-unit-link"]')).toBeNull();
    expect(q('[data-testid="trail-drawer"]').textContent).toContain('Site reliability');
  });

  it('links a keeper run to its keeper by name and a message wake to the thread', async () => {
    const { default: RunDetailView } = await import('../views/RunDetailView');
    const run = {
      id: 'run_k1', agentId: 'agt_lead', agentName: 'Incident lead', deploymentId: 'dep_1', deploymentName: 'lead-prod', leaseNodeName: 'worker-1', status: 'Succeeded', outcome: 'Succeeded',
      kind: 'Message', mandateId: 'mdt_watch', callerName: 'message:amg_2', shadowOfRunId: 'run_live', shadowTrialId: 'shd_1'
    };
    const apiClient = {
      getServerInfo: vi.fn(async () => ({})),
      getRun: vi.fn(async () => run),
      listRunEvents: vi.fn(async () => ({ items: [], hasMore: false })),
      listRunChildren: vi.fn(async () => ({ items: [] })),
      listApprovals: vi.fn(async () => ({ items: [] })),
      getDeployment: vi.fn(async () => ({ id: 'dep_1', name: 'lead-prod' })),
      getAgent: vi.fn(async () => ({ id: 'agt_lead', name: 'Incident lead' })),
      getMandate: vi.fn(async () => ({ id: 'mdt_watch', name: 'disk-watch' })),
      getMessage: vi.fn(async () => ({ id: 'amg_2', threadId: 'amg_1', senderAgentId: 'agt_triage', senderAgentName: 'Triage' })),
      getShadowTrial: vi.fn(async () => ({ id: 'shd_1', name: 'lead-candidate' }))
    };
    mount(<RunDetailView recordId="run_k1" />, { apiClient, path: '/dashboard/runs/run_k1' });
    await flush();
    await flush();
    expect(q('[data-testid="run-agent-link"]').getAttribute('href')).toBe('/dashboard/agents/agt_lead');
    expect(q('h1').textContent).toBe('Run of Incident lead');
    expect(q('[data-testid="run-deployment-link"]').getAttribute('href')).toBe('/dashboard/agents?tab=deployments&search=lead-prod');
    expect(q('[data-testid="run-node-link"]').getAttribute('href')).toBe('/dashboard/fleet?search=worker-1');
    const keeper = q('[data-testid="run-keeper-link"]');
    expect(keeper.getAttribute('href')).toBe('/dashboard/keepers/mdt_watch');
    expect(keeper.textContent).toBe('disk-watch');
    const caller = q('[data-testid="run-caller-message-link"]');
    expect(caller.getAttribute('href')).toBe('/dashboard/message-threads/amg_1?message=amg_2');
    expect(caller.textContent).toBe('Message from Triage');
    expect(q('[data-testid="run-shadow-of-link"]').getAttribute('href')).toBe('/dashboard/runs/run_live');
    expect(q('[data-testid="run-shadow-trial-link"]').textContent).toBe('lead-candidate');
  });

  it('lists the shadow runs of a trial on the Runs page', () => {
    expect(runsConfig.urlFilters).toContain('shadowTrialId');
  });
});
