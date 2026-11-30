// Mocks for Build (BH-001 to BH-010): a stand-in for StudioService.Graph that draws a StudioGraph from a manifest the way
// the server does (agents, apps and their call edges, organizations and units with leads, members, and peer lines,
// pipelines with stage edges, and keepers with keeps edges), the graph-preview route, and the seeded draft create.
// Shared by the Vitest suites and the Playwright specs, so both see the server's graph shape.

import { parseAllDocuments } from 'yaml';

const json = (status, body) => ({ status, contentType: 'application/json', body: JSON.stringify(body) });

/** The documents of a multi-document manifest as plain objects (empty documents skipped). */
export function manifestDocuments(text) {
  return parseAllDocuments(String(text || ''))
    .map((d) => d.toJS() || null)
    .filter((d) => d && d.kind && d.metadata?.name);
}

/** A StudioGraph for a manifest, every node in the draft, as POST /studio/graph-preview answers it. */
export function graphFromManifest(text, { draftId = '', version = 0 } = {}) {
  const docs = manifestDocuments(text);
  const nodes = new Map();
  const edges = [];
  const node = (kind, name, key = `${kind}/${name}`) => {
    if (!nodes.has(key)) nodes.set(key, { key, kind, name, inDraft: false, deleted: false, entryOf: [], memberOf: [], capabilities: [], unitOf: [] });
    return nodes.get(key);
  };
  for (const d of docs.filter((x) => x.kind === 'Agent' || x.kind === 'AgenticApp')) {
    const n = node(d.kind, d.metadata.name);
    n.inDraft = true;
    if (d.metadata.description) n.description = d.metadata.description;
    if (d.kind === 'Agent' && Array.isArray(d.spec?.capabilities)) n.capabilities = d.spec.capabilities.map(String);
  }
  for (const app of docs.filter((x) => x.kind === 'AgenticApp')) {
    const spec = app.spec || {};
    const below = (agent, seen) => {
      if (seen.has(agent)) return 0;
      seen.add(agent);
      const next = (spec.edges || []).filter((e) => e.from === agent).map((e) => 1 + below(e.to, seen));
      return next.length ? Math.max(...next) : 0;
    };
    for (const m of spec.members || []) {
      const a = node('Agent', m.agent);
      a.inDraft = true;
      if (!a.memberOf.includes(app.metadata.name)) a.memberOf.push(app.metadata.name);
      if (m.agent === spec.entry && !a.entryOf.includes(app.metadata.name)) a.entryOf.push(app.metadata.name);
    }
    for (const e of spec.edges || []) edges.push({ kind: 'Call', app: app.metadata.name, from: e.from, to: e.to, fanOut: e.fanOut ?? true, depth: 1 + below(e.to, new Set()) });
  }
  for (const org of docs.filter((x) => x.kind === 'Organization')) {
    const o = node('Organization', org.metadata.name);
    o.inDraft = true;
    if (org.spec?.description) o.description = org.spec.description;
    const walk = (units, parent) => {
      for (const u of units || []) {
        if (!u?.name) continue;
        const unit = node('OrgUnit', `${org.metadata.name}/${u.name}`);
        unit.inDraft = true;
        unit.organization = org.metadata.name;
        if (parent) unit.parentUnit = parent;
        if (u.lead) unit.lead = u.lead;
        if (u.description) unit.description = u.description;
        for (const agent of [u.lead, ...(u.members || []).map((m) => m.agent)].filter(Boolean)) {
          const a = node('Agent', agent);
          a.inDraft = true;
          const position = `${org.metadata.name}/${u.name}`;
          if (!a.unitOf.includes(position)) a.unitOf.push(position);
        }
        for (const peer of u.peers || []) edges.push({ kind: 'Peer', organization: org.metadata.name, from: u.name, to: peer, fanOut: false, depth: 0 });
        walk(u.units, u.name);
      }
    };
    walk(org.spec?.units, null);
  }
  for (const p of docs.filter((x) => x.kind === 'Pipeline')) {
    const n = node('Pipeline', p.metadata.name);
    n.inDraft = true;
    if (p.metadata.description) n.description = p.metadata.description;
    let from = p.metadata.name;
    (p.spec?.stages || []).filter((s) => s.agent).forEach((s, i) => {
      node('Agent', s.agent).inDraft = true;
      edges.push({ kind: 'Stage', app: '', pipeline: p.metadata.name, from, to: s.agent, index: i + 1, requiresReview: !!s.requiresReview, fanOut: false, depth: 0 });
      from = s.agent;
    });
  }
  for (const m of docs.filter((x) => x.kind === 'Mandate')) {
    const k = node('Keeper', m.metadata.name, `Mandate/${m.metadata.name}`);
    k.inDraft = true;
    if (m.metadata.description) k.description = m.metadata.description;
    if (m.spec?.agent) {
      k.agent = m.spec.agent;
      node('Agent', m.spec.agent).inDraft = true;
      edges.push({ kind: 'Keeps', app: '', from: m.metadata.name, to: m.spec.agent, fanOut: false, depth: 0 });
    }
  }
  const order = { Organization: 0, OrgUnit: 1, AgenticApp: 2, Pipeline: 3, Agent: 4, Keeper: 5 };
  return { draftId, version, nodes: [...nodes.values()].sort((a, b) => order[a.kind] - order[b.kind] || a.name.localeCompare(b.name)), edges };
}

/** The draft POST /studio/drafts creates from a seed manifest: one Upsert item per document, the graph alongside. */
export function seededDraft(body, id = 'drf_0200') {
  const docs = manifestDocuments(body?.manifest);
  const apps = docs.filter((d) => d.kind === 'AgenticApp');
  const now = new Date().toISOString();
  return {
    id,
    tenantId: 'default',
    title: body?.title || (apps.length === 1 ? apps[0].metadata.name : 'Untitled draft'),
    status: 'Open',
    version: 1,
    ownerUserId: 'usr_0001',
    ownerName: 'admin',
    targetApp: apps.length === 1 ? apps[0].metadata.name : null,
    items: docs.map((d) => ({ kind: d.kind, name: d.metadata.name, operation: 'Upsert', document: '', baseHash: null })),
    layout: [],
    createdUtc: now,
    lastUpdateUtc: now
  };
}

/**
 * Install the Build routes on a Playwright page (after installMocks, so these run first): graph-preview answers the
 * graph of the posted manifest, POST /studio/drafts with a manifest creates a seeded draft, and that draft's GET,
 * graph, and diff answer from it. Returns the state, so a spec can assert what was sent.
 */
export async function installBuildMocks(page) {
  const state = { previews: [], created: [], drafts: new Map() };
  await page.route(/\/v1\.0\/api\/tenants\/[^/]+\/studio\/(graph-preview|drafts)(\/.*)?(\?.*)?$/, async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const parts = url.pathname.split('/studio/')[1].split('/');
    const method = request.method();
    if (parts[0] === 'graph-preview' && method === 'POST') {
      const body = request.postDataJSON() || {};
      state.previews.push(body.manifest || '');
      if (/^kind:\s*Secret\b/m.test(body.manifest || '')) return route.fulfill(json(400, { code: 'ValidationFailed', message: 'Secret documents are not allowed.', fieldErrors: [{ field: 'manifest', code: 'SecretsNotAllowed' }] }));
      return route.fulfill(json(200, graphFromManifest(body.manifest)));
    }
    if (parts[0] === 'drafts' && parts.length === 1 && method === 'POST') {
      const body = request.postDataJSON() || {};
      if (!body.manifest) return route.fallback();
      const draft = seededDraft(body, `drf_02${String(state.created.length).padStart(2, '0')}`);
      state.created.push(body);
      state.drafts.set(draft.id, { draft, manifest: body.manifest });
      return route.fulfill(json(201, draft));
    }
    const seeded = parts[0] === 'drafts' && state.drafts.get(parts[1]);
    if (seeded && method === 'GET') {
      if (parts.length === 2) return route.fulfill(json(200, seeded.draft));
      if (parts[2] === 'graph') return route.fulfill(json(200, graphFromManifest(seeded.manifest, { draftId: seeded.draft.id, version: seeded.draft.version })));
      if (parts[2] === 'diff') return route.fulfill(json(200, { draftId: seeded.draft.id, version: 1, valid: true, items: seeded.draft.items.map((i) => ({ kind: i.kind, name: i.name, change: 'Create', changes: [], stale: false })) }));
    }
    return route.fallback();
  });
  return state;
}

/**
 * A synthetic graph of 48 agents for readability checks: an organization of seven units (a chief and six teams of
 * four with peer lines between neighbours and a keeper on each team lead), an eight-agent app with fan-out calls, a
 * three-stage pipeline with a review gate, and seven agents on their own.
 */
export function bigGraph(draftId = 'drf_0400') {
  const base = { inDraft: true, deleted: false, entryOf: [], memberOf: [], capabilities: [], unitOf: [] };
  const agent = (name, extra = {}) => ({ ...base, key: `Agent/${name}`, kind: 'Agent', name, ...extra });
  const nodes = [{ ...base, key: 'Organization/platform-org', kind: 'Organization', name: 'platform-org', description: 'Runs the platform end to end' }];
  const edges = [];
  nodes.push({ ...base, key: 'OrgUnit/platform-org/office', kind: 'OrgUnit', name: 'platform-org/office', organization: 'platform-org', lead: 'chief' }, agent('chief', { unitOf: ['platform-org/office'] }));
  const teams = ['api', 'web', 'data', 'infra', 'security', 'support'];
  teams.forEach((team, u) => {
    nodes.push({ ...base, key: `OrgUnit/platform-org/${team}`, kind: 'OrgUnit', name: `platform-org/${team}`, organization: 'platform-org', parentUnit: 'office', lead: `${team}-lead` });
    nodes.push(agent(`${team}-lead`, { unitOf: [`platform-org/${team}`] }));
    for (let a = 1; a < 4; a += 1) nodes.push(agent(`${team}-${['builder', 'tester', 'reviewer'][a - 1]}`, { unitOf: [`platform-org/${team}`] }));
    if (u > 0) edges.push({ kind: 'Peer', organization: 'platform-org', from: teams[u - 1], to: team, fanOut: false, depth: 0 });
    nodes.push({ ...base, key: `Mandate/${team}-watch`, kind: 'Keeper', name: `${team}-watch`, agent: `${team}-lead` });
    edges.push({ kind: 'Keeps', app: '', from: `${team}-watch`, to: `${team}-lead`, fanOut: false, depth: 0 });
  });
  nodes.push({ ...base, key: 'AgenticApp/help-desk', kind: 'AgenticApp', name: 'help-desk' });
  const desk = ['desk-front', 'desk-router', 'desk-billing', 'desk-shipping', 'desk-returns', 'desk-search', 'desk-summary', 'desk-translate'];
  desk.forEach((name, i) => nodes.push(agent(name, { memberOf: ['help-desk'], entryOf: i === 0 ? ['help-desk'] : [] })));
  for (let i = 1; i < desk.length; i += 1) edges.push({ kind: 'Call', app: 'help-desk', from: i < 3 ? 'desk-front' : 'desk-router', to: desk[i], fanOut: i % 2 === 1, depth: 1 });
  nodes.push({ ...base, key: 'Pipeline/release-notes', kind: 'Pipeline', name: 'release-notes' });
  ['notes-drafter', 'notes-editor', 'notes-publisher'].forEach((name, i, all) => {
    nodes.push(agent(name));
    edges.push({ kind: 'Stage', app: '', pipeline: 'release-notes', from: i ? all[i - 1] : 'release-notes', to: name, index: i + 1, requiresReview: i === 1, fanOut: false, depth: 0 });
  });
  for (let i = 0; i < 7; i += 1) nodes.push(agent(`helper-${i + 1}`));
  return { draftId, version: 1, nodes, edges };
}
