// Build (BH-001 to BH-010): the hub and its redirects, the template catalog (team manifests match the examples and hold
// only draft kinds), the gallery (preview without side effects, seeded create, the wizard and blank cards, notes), the
// network diagram (legend, side summary, list view, keyboard), the draft's Diagram tab, the apply result's organization
// link, and the entry points that now lead into Build.
import { describe, it, expect, beforeAll, afterEach, vi } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import i18n from '../i18n';
import AuthContext from '../context/AuthContext';
import AppContext from '../context/AppContext';
import ToastContext from '../context/ToastContext';
import { HUBS, LEGACY_REDIRECTS, NAV_SECTIONS, findHub, findPage, hubForPath, pathFor } from '../config/navConfig';
import { PAGE_VIEWS } from '../views/hubs/hubPanels';
import BuildGallery from '../components/build/BuildGallery';
import NetworkDiagram, { NETWORK_READABLE_ZOOM, networkToFlow, nodeAriaLabel, openingViewport } from '../components/build/NetworkDiagram';
import { legendEntries } from '../components/build/NetworkLegend';
import { summaryRows } from '../components/build/NetworkSummary';
import StudioDraftView from '../views/StudioDraftView';
import StudioDiffPanel from '../components/studio/StudioDiffPanel';
import { layoutNetwork } from '../utils/networkLayout';
import { BUILD_CATEGORIES, BUILD_TEMPLATES, blankOrganizationManifest, buildTemplate, categoryFrom, contentCounts, draftBody, recordName, startsKeepers, templateTextKey, templatesIn } from '../utils/buildTemplates';
import * as TEAM from '../utils/teamTemplateManifests';
import { ORG_TEMPLATES } from '../utils/orgTemplates';
import { DRAFT_KINDS, TEAM_TEMPLATE_FILES, teamManifest } from '../../scripts/sync-org-templates.mjs';
import { agentsConfig, deploymentsConfig, organizationsConfig } from '../views/resourceConfigs';
import { appsConfig } from '../views/appConfigs';
import { graphFromManifest, manifestDocuments } from '../../tests/e2e/buildMocks.js';

// React Flow measures the DOM, which jsdom cannot do, so the diagram renders its nodes as plain focusable boxes.
vi.mock('@xyflow/react', async () => {
  const React = await import('react');
  return {
    Handle: () => null,
    BaseEdge: () => null,
    Position: { Left: 'left', Right: 'right', Top: 'top', Bottom: 'bottom' },
    MarkerType: { Arrow: 'arrow', ArrowClosed: 'arrowclosed' },
    MiniMap: () => React.createElement('div', { 'data-testid': 'minimap' }),
    ReactFlowProvider: ({ children }) => children,
    useReactFlow: () => ({ fitView: () => {}, zoomIn: () => {}, zoomOut: () => {} }),
    ReactFlow: ({ nodes, edges, nodeTypes, onNodeClick }) =>
      React.createElement(
        'div',
        { className: 'react-flow', 'data-edges': edges.length },
        nodes.map((n) =>
          React.createElement(
            'div',
            { key: n.id, className: 'react-flow__node', 'data-id': n.id, 'aria-label': n.ariaLabel, tabIndex: 0, onClick: () => onNodeClick?.(null, n) },
            React.createElement(nodeTypes[n.type], { data: n.data, selected: n.selected, type: n.type })
          )
        )
      )
  };
});

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const t = (...args) => i18n.t(...args);

beforeAll(async () => {
  await i18n.changeLanguage('en');
});

let mounted = [];
afterEach(() => {
  for (const { root, container } of mounted) {
    act(() => root.unmount());
    container.remove();
  }
  mounted = [];
  document.body.innerHTML = '';
});

function Where() {
  const location = useLocation();
  return <div data-testid="where">{`${location.pathname}${location.search}`}</div>;
}

function mount(element, apiClient = {}, initial = '/dashboard/build') {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const addToast = vi.fn();
  act(() =>
    root.render(
      <MemoryRouter initialEntries={[initial]}>
        <AuthContext.Provider value={{ apiClient, principal: { isAdmin: true } }}>
          <AppContext.Provider value={{ tenantId: 'default' }}>
            <ToastContext.Provider value={{ addToast }}>
              {element}
              <Routes>
                <Route path="*" element={<Where />} />
              </Routes>
            </ToastContext.Provider>
          </AppContext.Provider>
        </AuthContext.Provider>
      </MemoryRouter>
    )
  );
  mounted.push({ root, container });
  return { container, addToast };
}

const flush = async (times = 6) => {
  for (let i = 0; i < times; i += 1) {
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
  }
};
const q = (selector) => document.querySelector(selector);
const qa = (selector) => [...document.querySelectorAll(selector)];
const where = () => q('[data-testid="where"]').textContent;
const click = async (el) => {
  await act(async () => el.click());
  await flush();
};
const type = (el, value) =>
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });

const previewClient = (extra = {}) => ({
  previewStudioGraph: vi.fn((_t, manifest) => Promise.resolve(graphFromManifest(manifest))),
  createStudioDraft: vi.fn((_t, body) => Promise.resolve({ id: 'drf_0200', title: body.title, items: [] })),
  ...extra
});

describe('the Build hub (BH-001)', () => {
  it('is first under Operate after Home, with New (the gallery) and Drafts', () => {
    const operate = NAV_SECTIONS.find((s) => s.key === 'operate');
    expect(operate.items.map((h) => h.key).slice(0, 3)).toEqual(['home', 'build', 'invoke']);
    const build = findHub('build');
    expect(build).toMatchObject({ slug: 'build', icon: 'BuildIcon' });
    expect(build.tabs.filter((tab) => !tab.hidden).map((tab) => tab.id)).toEqual(['buildNew', 'studio']);
    expect(PAGE_VIEWS.buildNew).toBeTruthy();
    expect(HUBS.find((h) => h.key === 'agents').tabs.some((tab) => tab.id === 'studio')).toBe(false);
  });

  it('keeps the draft workspace at /dashboard/studio/<id>, presented as Build, and redirects the old Studio URL to Drafts', () => {
    expect(pathFor('buildNew')).toBe('/dashboard/build');
    expect(pathFor('buildNew', null, { category: 'organization' })).toBe('/dashboard/build?category=organization');
    expect(pathFor('studio')).toBe('/dashboard/build?tab=studio');
    expect(pathFor('studio', 'drf_1')).toBe('/dashboard/studio/drf_1');
    expect(LEGACY_REDIRECTS).toContainEqual({ from: 'studio', to: '/dashboard/build', tab: 'studio' });
    expect(hubForPath('/dashboard/studio/drf_1').key).toBe('build');
    expect(hubForPath('/dashboard/agent-wizard/new').key).toBe('build');
    expect(findPage('studio')).toMatchObject({ hub: 'build', detail: true });
    expect(t('nav.items.studio.label')).toBe('Drafts');
    expect(t('nav.hubs.build.label')).toBe('Build');
  });
});

describe('the template catalog (BH-003)', () => {
  it('lists Agent, Team of agents, and Organization cards in order', () => {
    expect(BUILD_CATEGORIES).toEqual(['agent', 'team', 'organization']);
    expect(templatesIn('agent').map((x) => x.id)).toEqual(['architect', 'blankAgent']);
    expect(templatesIn('team').map((x) => x.id)).toEqual(['researchOverview', 'supportTriage', 'docConverter', 'multiAgent', 'fanOut']);
    expect(templatesIn('organization').map((x) => x.id)).toEqual(['blankOrganization', ...ORG_TEMPLATES.filter((x) => x.manifest).map((x) => x.id)]);
    expect(templatesIn('organization')).toHaveLength(12);
    expect(templatesIn(null)).toHaveLength(BUILD_TEMPLATES.length);
    expect(categoryFrom('team')).toBe('team');
    expect(categoryFrom('nope')).toBeNull();
    for (const x of BUILD_TEMPLATES) {
      expect(t(`${templateTextKey(x)}.name`), x.id).not.toContain('.');
      expect(t(`${templateTextKey(x)}.body`).length, x.id).toBeGreaterThan(30);
    }
  });

  it('copies the team examples, keeping only draft kinds and naming the secrets left out (run scripts/sync-org-templates.mjs)', () => {
    for (const [name, files] of Object.entries(TEAM_TEMPLATE_FILES)) {
      const { manifest, dropped } = teamManifest(files);
      expect(TEAM[name], name).toBe(manifest);
      expect(TEAM[name.replace(/_MANIFEST$/, '_DROPPED')], name).toEqual(dropped);
    }
    for (const x of BUILD_TEMPLATES.filter((y) => y.manifest)) {
      const kinds = manifestDocuments(x.manifest).map((d) => d.kind);
      expect(kinds.every((k) => DRAFT_KINDS.includes(k)), x.id).toBe(true);
      expect(kinds, x.id).not.toContain('Secret');
    }
    expect(buildTemplate('multiAgent').secrets).toEqual(['claude-credential', 'codex-credential']);
    expect(buildTemplate('fanOut').secrets).toEqual([]);
    expect(buildTemplate('researchOverview').tools).toEqual(['pandoc', 'soffice']);
    // The research overview calls the doc-converter, so it carries that bundle too.
    expect(manifestDocuments(buildTemplate('researchOverview').manifest).map((d) => `${d.kind}/${d.metadata.name}`)).toContain('Agent/doc-converter');
  });

  it('counts contents by kind, shape first, and builds the seeded create body', () => {
    expect(contentCounts(buildTemplate('siteReliability').manifest)).toEqual([
      { kind: 'Organization', count: 1 },
      { kind: 'Agent', count: 5 },
      { kind: 'Mandate', count: 5 },
      { kind: 'Deployment', count: 5 },
      { kind: 'PromptTemplate', count: 2 },
      { kind: 'HarnessProfile', count: 1 }
    ]);
    expect(contentCounts(null)).toEqual([]);
    expect(startsKeepers(buildTemplate('gerbil'))).toBe(true);
    expect(startsKeepers(buildTemplate('fanOut'))).toBe(false);
    expect(draftBody(buildTemplate('architect'))).toBeNull();
    expect(draftBody(buildTemplate('blankAgent'), { title: '  Mine ' })).toEqual({ title: 'Mine' });
    expect(draftBody(buildTemplate('fanOut'), { title: 'Fan' })).toEqual({ title: 'Fan', manifest: buildTemplate('fanOut').manifest });
    expect(recordName('  Refund Operations!! ')).toBe('refund-operations');
    expect(blankOrganizationManifest('Refunds', 'Pays "people" back')).toBe('apiVersion: garrison/v1\nkind: Organization\nmetadata:\n  name: refunds\nspec:\n  description: "Pays \\"people\\" back"\n  units: []\n');
    expect(manifestDocuments(draftBody(buildTemplate('blankOrganization'), { organizationName: 'refunds' }).manifest)).toEqual([{ apiVersion: 'garrison/v1', kind: 'Organization', metadata: { name: 'refunds' }, spec: { units: [] } }]);
  });
});

describe('the gallery (BH-003, BH-004, BH-005)', () => {
  it('previews a template without creating anything, then seeds a draft and opens its Diagram tab', async () => {
    const api = previewClient();
    const { addToast } = mount(<BuildGallery />, api, '/dashboard/build?template=researchOverview');
    await flush();
    expect(api.previewStudioGraph).toHaveBeenCalledWith('default', buildTemplate('researchOverview').manifest);
    expect(api.createStudioDraft).not.toHaveBeenCalled();
    expect(q('[data-testid="build-preview"]').getAttribute('data-template')).toBe('researchOverview');
    expect(q('[data-testid="build-card-researchOverview"]').getAttribute('aria-pressed')).toBe('true');
    expect(qa('[data-testid="build-preview-contents"] li').map((li) => li.getAttribute('data-kind'))).toEqual(['AgenticApp', 'Agent', 'Deployment', 'HarnessProfile', 'AgentAsset']);
    expect(q('[data-network-node="AgenticApp/research-overview"]')).not.toBeNull();
    expect(q('[data-network-node="Agent/research-orchestrator"]').className).toContain('is-entry');
    expect(q('[data-testid="build-note-tools"]').textContent).toContain('pandoc, soffice');
    await click(q('[data-testid="build-use"]'));
    expect(api.createStudioDraft).toHaveBeenCalledWith('default', { title: 'Research overview', manifest: buildTemplate('researchOverview').manifest });
    expect(where()).toBe('/dashboard/studio/drf_0200');
    expect(addToast).toHaveBeenCalledWith(expect.objectContaining({ type: 'success' }));
  });

  it('reads each preview once, filters by category, and keeps the category when a card is picked', async () => {
    const api = previewClient();
    mount(<BuildGallery />, api, '/dashboard/build?category=organization');
    await flush();
    expect(qa('.build-category').map((s) => s.getAttribute('data-category'))).toEqual(['organization']);
    expect(q('[data-testid="build-filter-organization"]').getAttribute('aria-checked')).toBe('true');
    expect(q('[data-testid="build-preview"]').getAttribute('data-template')).toBe('blankOrganization');
    expect(api.previewStudioGraph).not.toHaveBeenCalled();
    await click(q('[data-testid="build-card-siteReliability"]'));
    expect(where()).toBe('/dashboard/build?category=organization&template=siteReliability');
    expect(api.previewStudioGraph).toHaveBeenCalledTimes(1);
    expect(q('[data-testid="build-note-keepers"]')).not.toBeNull();
    expect(q('[data-network-node="Organization/site-reliability-org"]')).not.toBeNull();
    await click(q('[data-testid="build-card-gerbil"]'));
    await click(q('[data-testid="build-card-siteReliability"]'));
    expect(api.previewStudioGraph).toHaveBeenCalledTimes(2);
    await click(q('[data-testid="build-filter-all"]'));
    expect(where()).toBe('/dashboard/build');
    expect(qa('.build-category').map((s) => s.getAttribute('data-category'))).toEqual(['agent', 'team', 'organization']);
  });

  it('names a blank organization before it seeds the draft with it', async () => {
    const api = previewClient();
    mount(<BuildGallery />, api, '/dashboard/build?template=blankOrganization');
    await flush();
    const use = q('[data-testid="build-use"]');
    expect(use.getAttribute('aria-disabled')).toBe('true');
    await click(use);
    expect(api.createStudioDraft).not.toHaveBeenCalled();
    type(q('[data-testid="build-org-name"]'), 'Refund Operations');
    expect(q('.build-preview-form .field-hint').textContent).toContain('refund-operations');
    await click(q('[data-testid="build-use"]'));
    expect(api.createStudioDraft).toHaveBeenCalledWith('default', { title: 'Blank organization', manifest: blankOrganizationManifest('refund-operations') });
  });

  it('opens the agent wizard from its card and a blank agent at the architect', async () => {
    const api = previewClient();
    mount(<BuildGallery />, api, '/dashboard/build');
    await flush();
    expect(q('[data-testid="build-preview"]').getAttribute('data-template')).toBe('architect');
    expect(q('[data-testid="build-preview-explain"]')).not.toBeNull();
    await click(q('[data-testid="build-use"]'));
    expect(where()).toBe('/dashboard/agent-wizard/new');
    expect(api.createStudioDraft).not.toHaveBeenCalled();
  });

  it('opens a blank agent draft on the architect tab', async () => {
    const api = previewClient();
    mount(<BuildGallery />, api, '/dashboard/build?template=blankAgent');
    await flush();
    type(q('[data-testid="build-draft-title"]'), 'Triage helper');
    await click(q('[data-testid="build-use"]'));
    expect(api.createStudioDraft).toHaveBeenCalledWith('default', { title: 'Triage helper' });
    expect(where()).toBe('/dashboard/studio/drf_0200?tab=architect');
  });

  it('names the secrets a team template leaves out, and shows a refused preview or create', async () => {
    const refusal = Object.assign(new Error('Secret documents are not allowed.'), { status: 400, code: 'ValidationFailed' });
    const api = previewClient({ previewStudioGraph: vi.fn(() => Promise.reject(refusal)), createStudioDraft: vi.fn(() => Promise.reject(refusal)) });
    mount(<BuildGallery />, api, '/dashboard/build?template=multiAgent');
    await flush();
    expect(q('[data-testid="build-note-secrets"]').textContent).toContain('claude-credential, codex-credential');
    expect(q('[data-testid="build-note-secrets-link"]').getAttribute('href')).toBe('/dashboard/configuration');
    expect(q('.build-preview .error-banner')).not.toBeNull();
    await click(q('[data-testid="build-use"]'));
    expect(qa('.build-preview .error-banner').length).toBeGreaterThanOrEqual(1);
    expect(where()).toBe('/dashboard/build?template=multiAgent');
  });
});

const SAMPLE = {
  nodes: [
    { key: 'Organization/o', kind: 'Organization', name: 'o', inDraft: true, entryOf: [], memberOf: [], capabilities: [], unitOf: [], description: 'Keeps it running' },
    { key: 'OrgUnit/o/top', kind: 'OrgUnit', name: 'o/top', organization: 'o', lead: 'boss', inDraft: true, entryOf: [], memberOf: [], capabilities: [], unitOf: [] },
    { key: 'OrgUnit/o/ops', kind: 'OrgUnit', name: 'o/ops', organization: 'o', parentUnit: 'top', lead: 'ops', inDraft: true, entryOf: [], memberOf: [], capabilities: [], unitOf: [] },
    { key: 'AgenticApp/desk', kind: 'AgenticApp', name: 'desk', inDraft: true, entryOf: [], memberOf: [], capabilities: [], unitOf: [] },
    { key: 'Pipeline/notes', kind: 'Pipeline', name: 'notes', inDraft: true, entryOf: [], memberOf: [], capabilities: [], unitOf: [] },
    { key: 'Agent/boss', kind: 'Agent', name: 'boss', inDraft: true, entryOf: [], memberOf: [], capabilities: [], unitOf: ['o/top'] },
    { key: 'Agent/ops', kind: 'Agent', name: 'ops', inDraft: true, entryOf: [], memberOf: [], capabilities: ['pager'], unitOf: ['o/ops'] },
    { key: 'Agent/front', kind: 'Agent', name: 'front', inDraft: false, entryOf: ['desk'], memberOf: ['desk'], capabilities: [], unitOf: [] },
    { key: 'Agent/back', kind: 'Agent', name: 'back', inDraft: true, deleted: true, entryOf: [], memberOf: ['desk'], capabilities: [], unitOf: [] },
    { key: 'Mandate/watch', kind: 'Keeper', name: 'watch', agent: 'ops', inDraft: true, entryOf: [], memberOf: [], capabilities: [], unitOf: [] }
  ],
  edges: [
    { app: 'desk', from: 'front', to: 'back', fanOut: true, depth: 1 },
    { kind: 'Stage', pipeline: 'notes', from: 'notes', to: 'front', index: 1, requiresReview: true },
    { kind: 'Stage', pipeline: 'notes', from: 'front', to: 'ops', index: 2, requiresReview: false },
    { kind: 'Keeps', from: 'watch', to: 'ops' }
  ]
};

describe('the network diagram (BH-007)', () => {
  it('has a legend of exactly the shapes and lines it draws', () => {
    const { shapes, lines } = legendEntries(layoutNetwork(SAMPLE));
    expect(shapes).toEqual(['organization', 'unit', 'app', 'agent', 'entry', 'lead', 'pipeline', 'stage', 'review', 'keeper', 'live', 'deleted']);
    expect(lines).toEqual(['Report', 'FanOut', 'Stage', 'Keeps']);
    expect(legendEntries(layoutNetwork({ nodes: [SAMPLE.nodes[5]], edges: [] }))).toEqual({ shapes: ['agent'], lines: [] });
  });

  it('labels every node for assistive technology and marks fan-out calls', () => {
    const layout = layoutNetwork(SAMPLE);
    const flow = networkToFlow(t, layout);
    const label = (id) => flow.nodes.find((n) => n.id === id).ariaLabel;
    expect(label('Agent/front')).toBe('Agent: front, Entry');
    expect(label('Agent/boss')).toBe('Agent: boss, Lead');
    expect(label('Agent/back')).toBe('Agent: back, Removed');
    expect(label('OrgUnit/o/ops')).toBe('Unit: ops');
    expect(label('stage:notes:1')).toBe('Stage 1 of notes: front, Review');
    expect(flow.nodes.find((n) => n.type === 'lane').ariaLabel).toBeUndefined();
    const call = flow.edges.find((e) => e.id.startsWith('call:'));
    expect(call).toMatchObject({ label: 'fan-out', className: 'network-edge kind-Call is-fan-out' });
    expect(flow.edges.find((e) => e.id.startsWith('stage:')).markerEnd).toMatchObject({ color: 'var(--network-stage)' });
    expect(nodeAriaLabel(t, layout.nodes.find((n) => n.type === 'group') || { type: 'group', data: {} })).toBe('Agents on their own');
  });

  it('opens a side summary with the description and memberships, and closes it with Escape', async () => {
    mount(<NetworkDiagram graph={SAMPLE} testId="nd" />);
    await flush();
    expect(q('[data-testid="nd-description"]').textContent).toBe('Organizations: 1 · Units: 2 · Apps: 1 · Agents: 4 · Pipelines: 1 · Keepers: 1');
    await click(q('.react-flow__node[data-id="Agent/ops"]'));
    const summary = q('[data-testid="nd-summary"]');
    expect(summary.getAttribute('data-selected')).toBe('Agent/ops');
    const rows = Object.fromEntries(qa('[data-testid="nd-summary"] [data-row]').map((r) => [r.getAttribute('data-row'), r.querySelector('dd').textContent]));
    expect(rows).toMatchObject({ status: 'In this draft', units: 'ops (lead)', pipelines: 'notes, stage 2', keepers: 'watch', capabilities: 'pager' });
    await click(q('.react-flow__node[data-id="Organization/o"]'));
    expect(q('[data-testid="nd-summary"] .network-summary-description').textContent).toBe('Keeps it running');
    await act(async () => q('.network-frame').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })));
    expect(q('[data-testid="nd-summary"]')).toBeNull();
    // Enter on a focused node opens it, as a click does.
    const node = q('.react-flow__node[data-id="stage:notes:1"]');
    await act(async () => node.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })));
    expect(q('[data-testid="nd-summary"]').getAttribute('data-selected')).toBe('stage:notes:1');
    expect(q('[data-testid="nd-summary"] [data-row="review"] dd').textContent).toBe('A person reviews this stage before the next one starts');
  });

  it('shows the same graph as nested lists, and an empty note for an empty graph', async () => {
    mount(<NetworkDiagram graph={SAMPLE} testId="nd" />);
    await flush();
    await click(q('[data-testid="nd-toggle"]'));
    expect(q('.network-frame')).toBeNull();
    const list = q('[data-testid="nd-list"]');
    expect(list.querySelector('[data-list-unit="OrgUnit/o/top"]').textContent).toContain('Lead: boss');
    expect(list.querySelector('[data-list-unit="OrgUnit/o/top"] [data-list-unit="OrgUnit/o/ops"]')).not.toBeNull();
    expect(list.querySelector('[data-list-call="front>back"]').textContent).toBe('front calls back with fan-out');
    expect([...list.querySelectorAll('[data-list-stage]')].map((li) => li.textContent)).toEqual(['front (Review)', 'ops']);
    expect(q('[data-testid="nd-toggle"]').getAttribute('aria-pressed')).toBe('true');
    await click(q('[data-testid="nd-toggle"]'));
    expect(q('.network-frame')).not.toBeNull();
    act(() => mounted.pop().root.unmount());
    mount(<NetworkDiagram graph={{ nodes: [], edges: [] }} testId="empty" emptyText="Nothing here" />);
    expect(q('[data-testid="empty-empty"]').textContent).toBe('Nothing here');
  });

  it('opens fitted when that stays readable, else at the readable zoom from the top start corner', () => {
    expect(openingViewport({ width: 400, height: 200 }, 1000, 500)).toEqual({ x: 300, y: 150, zoom: 1 });
    const fitted = openingViewport({ width: 1200, height: 500 }, 900, 500);
    expect(fitted.zoom).toBeCloseTo(868 / 1200);
    expect(openingViewport({ width: 3000, height: 1200 }, 900, 500)).toEqual({ x: 16, y: 16, zoom: NETWORK_READABLE_ZOOM });
    expect(openingViewport({ width: 3000, height: 1200 }, 900, 500, { rtl: true }).x).toBeCloseTo(900 - 16 - 3000 * NETWORK_READABLE_ZOOM);
    expect(openingViewport({ width: 400, height: 200 }, 0, 0)).toBeNull();
  });

  it('summarizes units and stages from the graph', () => {
    const layout = layoutNetwork(SAMPLE);
    const rows = (id) => Object.fromEntries(summaryRows(t, SAMPLE, layout, layout.nodes.find((n) => n.id === id)).map((r) => [r.key, r.value]));
    expect(rows('OrgUnit/o/ops')).toMatchObject({ organization: 'o', reportsTo: 'top', lead: 'ops' });
    expect(rows('OrgUnit/o/top')).toMatchObject({ reportsTo: 'Top of the chart', lead: 'boss' });
    expect(rows('AgenticApp/desk')).toMatchObject({ entry: 'front', members: 'front and back' });
    expect(rows('Pipeline/notes')).toMatchObject({ stages: 'front and ops' });
    expect(rows('Mandate/watch')).toMatchObject({ agent: 'ops' });
    expect(rows('Agent/front')).toMatchObject({ status: 'Live, not changed by this draft', apps: 'desk (entry)' });
  });
});

const DRAFT = { id: 'drf_7', title: 'Ops', status: 'Open', version: 2, items: [{ kind: 'Organization', name: 'o', operation: 'Upsert' }], ownerName: 'admin' };

function draftClient(extra = {}) {
  return {
    getStudioDraft: vi.fn(() => Promise.resolve(DRAFT)),
    getStudioDraftGraph: vi.fn(() => Promise.resolve(SAMPLE)),
    getStudioDraftDiff: vi.fn(() => Promise.resolve({ valid: true, items: [] })),
    listDeployments: vi.fn(() => Promise.resolve({ items: [] })),
    listArchitects: vi.fn(() => Promise.resolve({ items: [] })),
    ...extra
  };
}

describe('the draft workspace (BH-007, BH-008)', () => {
  it('opens on the Diagram tab, keeps the editable Graph tab as Edit canvas, and goes back to Build > Drafts', async () => {
    mount(<StudioDraftView recordId="drf_7" />, draftClient(), '/dashboard/studio/drf_7');
    await flush(10);
    expect(q('[data-testid="studio-diagram"]')).not.toBeNull();
    expect(q('[data-testid="studio-network"]')).not.toBeNull();
    expect(q('[data-network-node="Organization/o"]')).not.toBeNull();
    const tabs = qa('[role="tab"]').map((tab) => tab.textContent);
    expect(tabs[0]).toBe('Diagram');
    expect(tabs).toContain('Edit canvas');
    expect(q('[data-testid="studio-back-to-build"]').getAttribute('href')).toBe('/dashboard/build?tab=studio');
    await click(q('[data-testid="studio-diagram-architect"]'));
    expect(where()).toBe('/dashboard/studio/drf_7?tab=architect');
  });

  it('links an applied organization draft to the new organization on Design, and draws what it built', async () => {
    const applied = { ...DRAFT, status: 'Applied', manifestApplyId: 'mfa_1' };
    const api = { getManifestApply: vi.fn(() => Promise.resolve({ items: [{ kind: 'Organization', name: 'o', resourceId: 'org_42' }] })) };
    mount(<StudioDiffPanel draft={applied} diff={{ valid: true, items: [] }} graph={SAMPLE} onDiff={() => {}} onReload={() => {}} />, api, '/dashboard/studio/drf_7?tab=apply');
    await flush(10);
    expect(api.getManifestApply).toHaveBeenCalledWith('default', 'mfa_1');
    expect(q('[data-testid="studio-applied-org-o"]').getAttribute('href')).toBe('/dashboard/organizations/org_42?tab=design');
    expect(q('[data-testid="studio-applied-diagram"]')).not.toBeNull();
  });
});

describe('entry points lead into Build (BH-008)', () => {
  it('points Agents, Deployments, and Apps at their gallery category, and Organizations at the organization cards', () => {
    expect([agentsConfig.buildCategory, deploymentsConfig.buildCategory, appsConfig.buildCategory]).toEqual(['agent', 'agent', 'team']);
    expect(t('build.entry.team')).toBe('Build a team');
    const navigate = vi.fn();
    const el = organizationsConfig.headerActions({ t, navigate, lookups: {} });
    el.props.onClick();
    expect(navigate).toHaveBeenCalledWith('/dashboard/build?category=organization');
    expect(el.props['data-testid']).toBe('org-open-templates');
  });
});
