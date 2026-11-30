// The network diagram's layout (BH-007, BH-010): organizations as unit trees top-down, apps as call layers left to
// right, pipelines as stage chains, keepers as badges under their agents, and the rest in one box; no two cards overlap,
// every agent is drawn once, and a right-to-left layout mirrors. Also checks every Build template lays out cleanly.

import { describe, it, expect } from 'vitest';
import { NETWORK_GEOMETRY, layoutNetwork, networkOutline, unitParts } from '../utils/networkLayout';
import { BUILD_TEMPLATES } from '../utils/buildTemplates';
import { bigGraph, graphFromManifest } from '../../tests/e2e/buildMocks.js';

const agent = (name, extra = {}) => ({ key: `Agent/${name}`, kind: 'Agent', name, inDraft: true, deleted: false, entryOf: [], memberOf: [], capabilities: [], unitOf: [], ...extra });
const unit = (org, name, extra = {}) => ({ key: `OrgUnit/${org}/${name}`, kind: 'OrgUnit', name: `${org}/${name}`, organization: org, inDraft: true, deleted: false, entryOf: [], memberOf: [], capabilities: [], unitOf: [], ...extra });
const org = (name) => ({ key: `Organization/${name}`, kind: 'Organization', name, inDraft: true, deleted: false, entryOf: [], memberOf: [], capabilities: [], unitOf: [] });
const app = (name) => ({ key: `AgenticApp/${name}`, kind: 'AgenticApp', name, inDraft: true, deleted: false, entryOf: [], memberOf: [], capabilities: [], unitOf: [] });

const CARD_TYPES = ['agent', 'keeper', 'stage', 'pipeline'];
const overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const byId = (layout, id) => layout.nodes.find((n) => n.id === id);
const inside = (inner, outer) => inner.x >= outer.x && inner.y >= outer.y && inner.x + inner.w <= outer.x + outer.w && inner.y + inner.h <= outer.y + outer.h;

/** Cards that overlap another card, as "a|b" pairs. */
function cardOverlaps(layout) {
  const cards = layout.nodes.filter((n) => CARD_TYPES.includes(n.type));
  const out = [];
  for (let i = 0; i < cards.length; i += 1) for (let j = i + 1; j < cards.length; j += 1) if (overlaps(cards[i], cards[j])) out.push(`${cards[i].id}|${cards[j].id}`);
  return out;
}

/** Boxes of the same level that overlap (units of one organization, top-level blocks). */
function boxOverlaps(layout) {
  const boxes = layout.nodes.filter((n) => n.type === 'unit');
  const tops = layout.nodes.filter((n) => ['organization', 'app', 'lane', 'group'].includes(n.type));
  const out = [];
  for (const set of [boxes, tops]) for (let i = 0; i < set.length; i += 1) for (let j = i + 1; j < set.length; j += 1) if (overlaps(set[i], set[j])) out.push(`${set[i].id}|${set[j].id}`);
  return out;
}

/** Axis-aligned segment against a rectangle's interior (touching an edge is not a crossing). */
function segmentCrosses(p, q, r) {
  const x1 = Math.min(p.x, q.x);
  const x2 = Math.max(p.x, q.x);
  const y1 = Math.min(p.y, q.y);
  const y2 = Math.max(p.y, q.y);
  return x2 > r.x && x1 < r.x + r.w && y2 > r.y && y1 < r.y + r.h && !(x1 === x2 && (x1 <= r.x || x1 >= r.x + r.w)) && !(y1 === y2 && (y1 <= r.y || y1 >= r.y + r.h));
}

/** Peer lines whose path crosses a unit (any unit for a middle segment, others for the end segments), as "edge unit". */
function peerCrossings(layout) {
  const units = layout.nodes.filter((n) => n.type === 'unit');
  const out = [];
  for (const e of layout.edges.filter((x) => x.kind === 'Peer')) {
    expect(e.points.length).toBeGreaterThanOrEqual(4);
    for (let i = 0; i + 1 < e.points.length; i += 1) {
      const p = e.points[i];
      const q = e.points[i + 1];
      expect(p.x === q.x || p.y === q.y, `${e.id} segment ${i} is not orthogonal`).toBe(true);
      for (const u of units) if (segmentCrosses(p, q, u)) out.push(`${e.id} ${u.id}`);
    }
  }
  return out;
}

const SRE = {
  nodes: [
    org('sre'),
    unit('sre', 'reliability', { lead: 'lead' }),
    unit('sre', 'uptime', { parentUnit: 'reliability', lead: 'up' }),
    unit('sre', 'latency', { parentUnit: 'reliability', lead: 'lat' }),
    agent('lead', { unitOf: ['sre/reliability'] }),
    agent('curator', { unitOf: ['sre/reliability'] }),
    agent('up', { unitOf: ['sre/uptime'] }),
    agent('lat', { unitOf: ['sre/latency'] }),
    { key: 'Mandate/up-watch', kind: 'Keeper', name: 'up-watch', agent: 'up', inDraft: true, entryOf: [], memberOf: [], capabilities: [], unitOf: [] }
  ],
  edges: [
    { kind: 'Peer', organization: 'sre', from: 'latency', to: 'uptime', fanOut: false, depth: 0 },
    { kind: 'Peer', organization: 'sre', from: 'uptime', to: 'latency', fanOut: false, depth: 0 },
    { kind: 'Keeps', from: 'up-watch', to: 'up', app: '', fanOut: false, depth: 0 }
  ]
};

describe('organizations', () => {
  it('draws units top-down by reporting line, the parent centred over its children, the lead first and marked', () => {
    const l = layoutNetwork(SRE);
    const root = byId(l, 'OrgUnit/sre/reliability');
    const up = byId(l, 'OrgUnit/sre/uptime');
    const lat = byId(l, 'OrgUnit/sre/latency');
    expect(up.y).toBe(lat.y);
    expect(up.y).toBeGreaterThan(root.y + root.h);
    const childrenMid = (Math.min(up.x, lat.x) + Math.max(up.x + up.w, lat.x + lat.w)) / 2;
    expect(Math.abs(root.x + root.w / 2 - childrenMid)).toBeLessThan(1);
    const lead = byId(l, 'Agent/lead');
    const curator = byId(l, 'Agent/curator');
    expect(lead.data.lead).toBe(true);
    expect(curator.data.lead).toBe(false);
    expect(lead.y).toBeLessThan(curator.y);
    for (const a of [lead, curator]) expect(inside(a, root)).toBe(true);
    expect(inside(root, byId(l, 'Organization/sre'))).toBe(true);
    expect(l.edges.filter((e) => e.kind === 'Report').map((e) => `${e.source}>${e.target}`).sort()).toEqual(['OrgUnit/sre/reliability>OrgUnit/sre/latency', 'OrgUnit/sre/reliability>OrgUnit/sre/uptime']);
    for (const e of l.edges.filter((x) => x.kind === 'Report')) expect([e.sourceHandle, e.targetHandle]).toEqual(['bottom', 'top']);
  });

  it('draws one peer line per pair, leaving and entering the tops of its units', () => {
    const l = layoutNetwork(SRE);
    const peers = l.edges.filter((e) => e.kind === 'Peer');
    expect(peers).toHaveLength(1);
    const [e] = peers;
    const a = byId(l, e.source);
    const b = byId(l, e.target);
    expect([e.sourceHandle, e.targetHandle]).toEqual(['top', 'top']);
    expect(e.points[0]).toMatchObject({ y: a.y });
    expect(e.points[e.points.length - 1]).toMatchObject({ y: b.y });
    expect(peerCrossings(l)).toEqual([]);
  });

  it('routes peer lines around units: adjacent and non-adjacent siblings, and units in different rows', () => {
    const units = ['a', 'b', 'c', 'd'].map((name) => unit('o', name, { parentUnit: 'root', lead: `${name}-lead` }));
    const g = {
      nodes: [org('o'), unit('o', 'root', { lead: 'boss' }), agent('boss', { unitOf: ['o/root'] }), ...units, ...units.map((u) => agent(u.lead, { unitOf: [u.name] })), unit('o', 'deep', { parentUnit: 'a', lead: 'deep-lead' }), agent('deep-lead', { unitOf: ['o/deep'] })],
      edges: [
        { kind: 'Peer', organization: 'o', from: 'a', to: 'b' },
        { kind: 'Peer', organization: 'o', from: 'a', to: 'd' },
        { kind: 'Peer', organization: 'o', from: 'd', to: 'b' },
        { kind: 'Peer', organization: 'o', from: 'deep', to: 'c' },
        { kind: 'Peer', organization: 'o', from: 'root', to: 'deep' }
      ]
    };
    for (const rtl of [false, true]) {
      const l = layoutNetwork(g, { rtl });
      expect(l.edges.filter((e) => e.kind === 'Peer')).toHaveLength(5);
      expect(peerCrossings(l), rtl ? 'rtl' : 'ltr').toEqual([]);
      for (const e of l.edges.filter((x) => x.kind === 'Peer')) expect(inside({ ...e.points[2], w: 0, h: 0 }, byId(l, 'Organization/o'))).toBe(true);
    }
  });

  it('puts a keeper badge under the card of the agent it keeps, joined to it', () => {
    const l = layoutNetwork(SRE);
    const badge = byId(l, 'Mandate/up-watch');
    const card = byId(l, 'Agent/up');
    expect(badge.type).toBe('keeper');
    expect(badge.y).toBeGreaterThanOrEqual(card.y + card.h);
    expect(badge.x + badge.w / 2).toBeCloseTo(card.x + card.w / 2);
    expect(inside(badge, byId(l, 'OrgUnit/sre/uptime'))).toBe(true);
    expect(l.edges.find((e) => e.kind === 'Keeps')).toMatchObject({ source: 'Mandate/up-watch', target: 'Agent/up', sourceHandle: 'top', targetHandle: 'bottom' });
    expect(card.data.keepers).toEqual(['up-watch']);
  });

  it('draws an organization with no units as an empty box, and splits unit names', () => {
    const l = layoutNetwork({ nodes: [org('empty')], edges: [] });
    expect(l.nodes).toHaveLength(1);
    expect(l.nodes[0]).toMatchObject({ type: 'organization', data: { empty: true } });
    expect(unitParts({ name: 'acme/sales/emea', organization: 'acme' })).toEqual({ organization: 'acme', unit: 'sales/emea' });
    expect(unitParts({ name: 'acme/sales' })).toEqual({ organization: 'acme', unit: 'sales' });
  });

  it('draws a unit whose parent chain loops as a root instead of hanging', () => {
    const g = { nodes: [org('o'), unit('o', 'a', { parentUnit: 'b' }), unit('o', 'b', { parentUnit: 'a' })], edges: [] };
    const l = layoutNetwork(g);
    expect(l.nodes.filter((n) => n.type === 'unit')).toHaveLength(2);
    expect(boxOverlaps(l)).toEqual([]);
  });
});

describe('apps', () => {
  const graph = {
    nodes: [
      app('research'),
      agent('planner', { memberOf: ['research'], entryOf: ['research'] }),
      agent('researcher', { memberOf: ['research'] }),
      agent('writer', { memberOf: ['research'] }),
      agent('idle', { memberOf: ['research'] })
    ],
    edges: [
      { app: 'research', from: 'planner', to: 'researcher', fanOut: true, depth: 1 },
      { app: 'research', from: 'planner', to: 'writer', fanOut: false, depth: 1 }
    ]
  };

  it('lays members out in columns by call distance from the entry, the entry marked', () => {
    const l = layoutNetwork(graph);
    const planner = byId(l, 'Agent/planner');
    const researcher = byId(l, 'Agent/researcher');
    const writer = byId(l, 'Agent/writer');
    const idle = byId(l, 'Agent/idle');
    expect(planner.data.entry).toBe(true);
    expect(researcher.x).toBeGreaterThan(planner.x + planner.w);
    expect(writer.x).toBe(researcher.x);
    expect(idle.x).toBeGreaterThan(researcher.x);
    for (const a of [planner, researcher, writer, idle]) expect(inside(a, byId(l, 'AgenticApp/research'))).toBe(true);
    const calls = l.edges.filter((e) => e.kind === 'Call');
    expect(calls.map((e) => [e.target, e.fanOut])).toEqual([['Agent/researcher', true], ['Agent/writer', false]]);
    for (const e of calls) expect([e.sourceHandle, e.targetHandle]).toEqual(['right', 'left']);
  });

  it('keeps an agent that is also in a unit in its unit, and names it on the app', () => {
    const g = {
      nodes: [org('o'), unit('o', 'u', { lead: 'planner' }), app('research'), agent('planner', { memberOf: ['research'], entryOf: ['research'], unitOf: ['o/u'] }), agent('writer', { memberOf: ['research'] })],
      edges: [{ app: 'research', from: 'planner', to: 'writer', fanOut: false, depth: 1 }]
    };
    const l = layoutNetwork(g);
    expect(l.nodes.filter((n) => n.id === 'Agent/planner')).toHaveLength(1);
    expect(inside(byId(l, 'Agent/planner'), byId(l, 'OrgUnit/o/u'))).toBe(true);
    expect(byId(l, 'AgenticApp/research').data.elsewhere).toEqual(['planner']);
    expect(l.edges.find((e) => e.kind === 'Call')).toMatchObject({ source: 'Agent/planner', target: 'Agent/writer' });
  });

  it('lays out an app with no calls as a grid, the entry first', () => {
    const g = { nodes: [app('a'), agent('x', { memberOf: ['a'] }), agent('y', { memberOf: ['a'], entryOf: ['a'] }), agent('z', { memberOf: ['a'] })], edges: [] };
    const l = layoutNetwork(g);
    const y = byId(l, 'Agent/y');
    expect(y.data.entry).toBe(true);
    expect(l.nodes.filter((n) => n.type === 'agent').every((n) => n.y >= y.y && (n.y > y.y || n.x >= y.x))).toBe(true);
    expect(cardOverlaps(l)).toEqual([]);
  });
});

describe('pipelines', () => {
  const graph = {
    nodes: [{ key: 'Pipeline/notes', kind: 'Pipeline', name: 'notes', inDraft: true, entryOf: [], memberOf: [], capabilities: [], unitOf: [] }, agent('writer'), agent('editor')],
    edges: [
      { kind: 'Stage', pipeline: 'notes', from: 'writer', to: 'editor', index: 2, requiresReview: false, app: '', fanOut: false, depth: 0 },
      { kind: 'Stage', pipeline: 'notes', from: 'notes', to: 'writer', index: 1, requiresReview: true, app: '', fanOut: false, depth: 0 }
    ]
  };

  it('draws a lane left to right: the pipeline, then each stage in order, review gates marked', () => {
    const l = layoutNetwork(graph);
    const p = byId(l, 'Pipeline/notes');
    const s1 = byId(l, 'stage:notes:1');
    const s2 = byId(l, 'stage:notes:2');
    expect(s1.x).toBeGreaterThan(p.x + p.w);
    expect(s2.x).toBeGreaterThan(s1.x + s1.w);
    expect(s1.y).toBe(s2.y);
    expect(s1.data).toMatchObject({ agent: 'writer', index: 1, requiresReview: true });
    expect(s2.data.requiresReview).toBe(false);
    expect(l.edges.filter((e) => e.kind === 'Stage').map((e) => `${e.source}>${e.target}`)).toEqual(['Pipeline/notes>stage:notes:1', 'stage:notes:1>stage:notes:2']);
    // Agents only in a pipeline are drawn by their stages, not again on their own.
    expect(l.nodes.filter((n) => n.type === 'agent')).toEqual([]);
    expect(l.counts).toMatchObject({ Pipeline: 1, Agent: 2 });
  });

  it('draws a pipeline with no stages as the pipeline alone', () => {
    const l = layoutNetwork({ nodes: [graph.nodes[0]], edges: [] });
    expect(l.nodes.map((n) => n.type)).toEqual(['lane', 'pipeline']);
  });
});

describe('the rest', () => {
  it('draws nothing for an empty or missing graph', () => {
    expect(layoutNetwork(null)).toMatchObject({ nodes: [], edges: [], width: 0, height: 0 });
    expect(layoutNetwork({ nodes: [], edges: [] }).nodes).toEqual([]);
  });

  it('puts agents in nothing into one box, and gives a keeper of an unknown agent a card', () => {
    const g = { nodes: [agent('a'), agent('b'), { key: 'Mandate/k', kind: 'Keeper', name: 'k', agent: 'ghost', inDraft: true, entryOf: [], memberOf: [], capabilities: [], unitOf: [] }], edges: [{ kind: 'Keeps', from: 'k', to: 'ghost' }] };
    const l = layoutNetwork(g);
    const group = l.nodes.find((n) => n.type === 'group');
    expect(group.data.agents).toBe(3);
    for (const id of ['Agent/a', 'Agent/b', 'Agent/ghost']) expect(inside(byId(l, id), group)).toBe(true);
    expect(byId(l, 'Agent/ghost').data.node).toMatchObject({ synthetic: true, inDraft: false });
  });

  it('mirrors every box and flips call sides in a right-to-left layout', () => {
    const g = { nodes: [app('a'), agent('x', { memberOf: ['a'], entryOf: ['a'] }), agent('y', { memberOf: ['a'] })], edges: [{ app: 'a', from: 'x', to: 'y', fanOut: true }] };
    const ltr = layoutNetwork(g);
    const rtl = layoutNetwork(g, { rtl: true });
    for (const n of ltr.nodes) expect(byId(rtl, n.id).x).toBeCloseTo(ltr.width - n.x - n.w);
    expect(byId(rtl, 'Agent/x').x).toBeGreaterThan(byId(rtl, 'Agent/y').x);
    expect(rtl.edges.find((e) => e.kind === 'Call')).toMatchObject({ sourceHandle: 'left', targetHandle: 'right' });
  });

  it('keeps 40 agents readable: no overlaps, each agent once, rows no wider than the limit', () => {
    const nodes = [org('big')];
    const edges = [];
    nodes.push(unit('big', 'ceo', { lead: 'ceo' }), agent('ceo', { unitOf: ['big/ceo'] }));
    for (let u = 0; u < 6; u += 1) {
      nodes.push(unit('big', `u${u}`, { parentUnit: 'ceo', lead: `u${u}-lead` }));
      for (let a = 0; a < 4; a += 1) nodes.push(agent(a === 0 ? `u${u}-lead` : `u${u}-m${a}`, { unitOf: [`big/u${u}`] }));
      if (u > 0) edges.push({ kind: 'Peer', organization: 'big', from: `u${u - 1}`, to: `u${u}` });
    }
    nodes.push(app('desk'));
    for (let a = 0; a < 8; a += 1) nodes.push(agent(`desk-${a}`, { memberOf: ['desk'], entryOf: a === 0 ? ['desk'] : [] }));
    for (let a = 1; a < 8; a += 1) edges.push({ app: 'desk', from: a < 4 ? 'desk-0' : 'desk-1', to: `desk-${a}`, fanOut: a % 2 === 0 });
    for (let a = 0; a < 7; a += 1) nodes.push(agent(`solo-${a}`));
    for (let k = 0; k < 6; k += 1) nodes.push({ key: `Mandate/k${k}`, kind: 'Keeper', name: `k${k}`, agent: `u${k}-lead`, inDraft: true, entryOf: [], memberOf: [], capabilities: [], unitOf: [] });
    const l = layoutNetwork({ nodes, edges });
    const agents = l.nodes.filter((n) => n.type === 'agent');
    expect(agents.length).toBeGreaterThanOrEqual(40);
    expect(new Set(agents.map((n) => n.id)).size).toBe(agents.length);
    expect(cardOverlaps(l)).toEqual([]);
    expect(boxOverlaps(l)).toEqual([]);
    for (const n of l.nodes.filter((x) => x.type === 'unit')) for (const a of agents.filter((x) => x.data.unit === n.data.unit)) expect(inside(a, n)).toBe(true);
    // Every row fits the limit, so the diagram fits a wide screen at a readable zoom (cards stay 208 by 58).
    const blocks = l.nodes.filter((n) => ['organization', 'app', 'lane', 'group'].includes(n.type));
    for (const b of blocks) expect(b.x).toBeLessThan(NETWORK_GEOMETRY.maxRowWidth);
    expect(l.width / l.height).toBeLessThan(4);
    expect(l.edges.filter((e) => e.kind === 'Peer')).toHaveLength(5);
    expect(peerCrossings(l)).toEqual([]);
    expect(peerCrossings(layoutNetwork(bigGraph()))).toEqual([]);
    expect(l.counts).toMatchObject({ Organization: 1, OrgUnit: 7, AgenticApp: 1, Keeper: 6 });
  });
});

describe('Build templates', () => {
  it('each lays out with no overlapping cards and every card inside its box', () => {
    for (const template of BUILD_TEMPLATES.filter((x) => x.manifest)) {
      const graph = graphFromManifest(template.manifest);
      const l = layoutNetwork(graph);
      expect(l.nodes.length, template.id).toBeGreaterThan(0);
      expect(cardOverlaps(l), template.id).toEqual([]);
      expect(boxOverlaps(l), template.id).toEqual([]);
      expect(peerCrossings(l), template.id).toEqual([]);
      const boxes = l.nodes.filter((n) => ['unit', 'app', 'group', 'lane'].includes(n.type));
      for (const card of l.nodes.filter((n) => CARD_TYPES.includes(n.type))) expect(boxes.some((b) => inside(card, b)), `${template.id} ${card.id}`).toBe(true);
    }
  });

  it('outlines an organization template as units with leads, members, keepers, and peer lines', () => {
    const sre = BUILD_TEMPLATES.find((x) => x.id === 'siteReliability');
    const outline = networkOutline(graphFromManifest(sre.manifest));
    const [o] = outline.organizations;
    expect(o.name).toBe('site-reliability-org');
    expect(o.units.find((u) => u.name === 'reliability')).toMatchObject({ parent: null, lead: 'reliability-lead', members: ['memory-curator'] });
    expect(o.units.filter((u) => u.parent === 'reliability').map((u) => u.name).sort()).toEqual(['dependencies', 'latency', 'uptime']);
    expect(o.peers).toHaveLength(2);
    expect(outline.keepers).toHaveLength(5);
    const research = networkOutline(graphFromManifest(BUILD_TEMPLATES.find((x) => x.id === 'researchOverview').manifest));
    expect(research.apps[0]).toMatchObject({ name: 'research-overview', entry: 'research-orchestrator' });
    expect(research.apps[0].calls).toContainEqual({ from: 'research-orchestrator', to: 'research-researcher', fanOut: true });
  });
});
