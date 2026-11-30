// The network diagram's layout (BH-007): a pure function from a StudioGraph (GET .../studio/drafts/{id}/graph or POST
// .../studio/graph-preview) to positioned boxes and edges. No React, no DOM, no dependency: a hand-written layered
// layout, unit tested in src/tests/networkLayout.test.js.
//
// What goes where:
// - Each organization is a box. Inside it, its units form a tree top-down by reporting line (parentUnit), one row per
//   depth, each parent centred over its children. A unit is a box holding its agents, lead first and marked. Reporting
//   lines run from a unit's bottom to each child's top; peer lines are dashed and routed above the units' row (or
//   through the organization's margin between rows), so they never cross a unit.
// - Agents in no unit cluster by app: each app is a box, its members in columns by call distance from the entry agent,
//   left to right, with call edges as arrows (fan-out labelled). An agent in several apps sits in the first; the call
//   edges of the others reach it there.
// - Each pipeline is a lane left to right: the pipeline, then one stage card per stage in order, review gates marked.
// - A keeper is a small badge under the card of the agent it keeps, joined to it.
// - Agents in no unit, no app, and no pipeline share one box.
// Blocks are packed in rows (organizations, then apps, pipelines, and the rest) no wider than `maxRowWidth`. In a
// right-to-left layout every x is mirrored and edges leave from the other side.

/** Node kinds the graph carries and the diagram draws. */
export const NETWORK_NODE_KINDS = ['Organization', 'OrgUnit', 'AgenticApp', 'Agent', 'Pipeline', 'Keeper'];

/** Edge kinds the diagram draws. `Report` is derived from parentUnit; the others come from the graph. */
export const NETWORK_EDGE_KINDS = ['Report', 'Peer', 'Call', 'Stage', 'Keeps'];

/**
 * Geometry in diagram pixels. Cards are wide enough for a 24 character name at 13 px. `unitColumns` is the most agents
 * side by side in a unit (units of up to four agents stack in one column, so a wide chart stays readable when fitted),
 * `groupColumns` the same for the box of agents on their own, and `maxRowWidth` the widest row of blocks before the
 * next block wraps to a new row.
 */
export const NETWORK_GEOMETRY = {
  cardWidth: 208,
  cardHeight: 58,
  keeperWidth: 160,
  keeperHeight: 28,
  keeperGap: 8,
  pipelineWidth: 160,
  cardGap: 14,
  layerGap: 88,
  groupPadding: 16,
  groupHeader: 34,
  orgPadding: 22,
  orgHeader: 44,
  levelGap: 48,
  peerBand: 12,
  siblingGap: 28,
  blockGap: 56,
  unitColumns: 2,
  groupColumns: 4,
  emptyWidth: 220,
  emptyHeight: 36,
  maxRowWidth: 1500
};

/** Stacking order: boxes under edges under cards. */
export const NETWORK_Z = { organization: 0, lane: 0, group: 0, unit: 1, app: 1, edge: 2, card: 3 };

const agentKey = (name) => `Agent/${name}`;
const unitShort = (unitName) => String(unitName || '').split('/').slice(1).join('/') || String(unitName || '');

/** Split an OrgUnit node name ("org/unit") into its organization and unit, preferring the node's own organization. */
export function unitParts(node) {
  const name = String(node?.name || '');
  const organization = node?.organization || name.split('/')[0];
  const unit = name.startsWith(`${organization}/`) ? name.slice(organization.length + 1) : unitShort(name);
  return { organization, unit };
}

/** Resolve an edge endpoint to a node key: a key as sent ("Mandate/x"), else the name under each kind in order. */
function resolve(index, value, kinds) {
  if (!value) return null;
  if (index.has(value)) return value;
  for (const kind of kinds) {
    if (index.has(`${kind}/${value}`)) return `${kind}/${value}`;
  }
  return null;
}

function list(value) {
  return Array.isArray(value) ? value.filter((x) => typeof x === 'string' && x) : [];
}

/**
 * The path of a peer line between two units, as points in diagram coordinates. It never crosses a unit: it leaves the
 * top of one unit, runs along the empty band just above that unit's row, and drops into the top of the other. Units in
 * different rows are joined through the organization's inner margin beside the chart, which no unit occupies. The
 * band sits nearer the units than reporting lines run, so the two kinds of line stay apart.
 */
function peerRoute(a, b, org, g) {
  const band = (u) => u.y - g.peerBand;
  const leftToRight = a.x + a.w / 2 <= b.x + b.w / 2;
  const ax = a.x + a.w * (leftToRight ? 0.75 : 0.25);
  const bx = b.x + b.w * (leftToRight ? 0.25 : 0.75);
  if (a.y === b.y) return [{ x: ax, y: a.y }, { x: ax, y: band(a) }, { x: bx, y: band(b) }, { x: bx, y: b.y }];
  const gutter = org ? org.x + g.orgPadding / 2 : Math.min(a.x, b.x) - g.siblingGap / 2;
  return [{ x: ax, y: a.y }, { x: ax, y: band(a) }, { x: gutter, y: band(a) }, { x: gutter, y: band(b) }, { x: bx, y: band(b) }, { x: bx, y: b.y }];
}

/** Lay agent slots (a card plus its keeper badges) out in a grid of `columns`; answers the slots and the grid size. */
function gridSlots(slots, columns, g) {
  const cols = Math.max(1, Math.min(columns, slots.length));
  const rows = [];
  for (let i = 0; i < slots.length; i += cols) rows.push(slots.slice(i, i + cols));
  let y = 0;
  const placed = [];
  for (const row of rows) {
    const height = Math.max(...row.map((s) => s.h));
    row.forEach((slot, i) => placed.push({ slot, x: i * (g.cardWidth + g.cardGap), y }));
    y += height + g.cardGap;
  }
  return { placed, width: slots.length ? cols * g.cardWidth + (cols - 1) * g.cardGap : 0, height: slots.length ? y - g.cardGap : 0 };
}

/**
 * Lay a StudioGraph out. Options: `rtl` mirrors the layout; `geometry` overrides NETWORK_GEOMETRY fields.
 *
 * Answers { nodes, edges, width, height, counts }:
 * - nodes: { id, type, key, x, y, w, h, z, data }. `type` is organization, unit, app, lane (a pipeline's background),
 *   group (agents on their own), agent, pipeline, stage, or keeper. `key` is the graph node it draws (null for a lane
 *   or the group). `data.node` is that graph node; agent cards also carry `lead`, `entry`, and `keepers`, stage cards
 *   `pipeline`, `index`, `agent`, and `requiresReview`.
 * - edges: { id, kind, source, target, sourceHandle, targetHandle, fanOut, requiresReview, index }, with handles
 *   'top', 'bottom', 'left', or 'right' on the node's physical sides. A peer line also carries `points`, its routed path
 *   in diagram coordinates, which the diagram draws as is.
 * - counts: how many of each graph node kind the diagram drew.
 */
export function layoutNetwork(graph, { rtl = false, geometry } = {}) {
  const g = { ...NETWORK_GEOMETRY, ...(geometry || {}) };
  const source = (graph?.nodes || []).filter((n) => n && typeof n.key === 'string' && n.key);
  const index = new Map(source.map((n) => [n.key, n]));
  const graphEdges = (graph?.edges || []).filter((e) => e && e.from && e.to);

  // An endpoint the graph names but does not list (an agent a keeper or a stage refers to) still gets a card.
  const ensureAgent = (name) => {
    const key = agentKey(name);
    if (!index.has(key)) index.set(key, { key, kind: 'Agent', name, inDraft: false, deleted: false, entryOf: [], memberOf: [], capabilities: [], unitOf: [], synthetic: true });
    return key;
  };

  const ofKind = (kind) => [...index.values()].filter((n) => n.kind === kind);
  const byName = (a, b) => String(a.name).localeCompare(String(b.name));
  const organizations = ofKind('Organization').sort(byName);
  const units = ofKind('OrgUnit');
  const apps = ofKind('AgenticApp').sort(byName);
  const pipelines = ofKind('Pipeline').sort(byName);
  const keepers = ofKind('Keeper').sort(byName);

  // Keepers by the agent they keep: the node's agent field, else a Keeps edge.
  const keepersOf = new Map();
  for (const keeper of keepers) {
    const edge = graphEdges.find((e) => e.kind === 'Keeps' && resolve(index, e.from, ['Mandate', 'Keeper']) === keeper.key);
    const agentName = keeper.agent || edge?.to || null;
    if (!agentName) continue;
    const key = resolve(index, agentName, ['Agent']) || ensureAgent(agentName);
    if (!keepersOf.has(key)) keepersOf.set(key, []);
    keepersOf.get(key).push(keeper);
  }

  // Stages per pipeline, from Stage edges in index order.
  const stagesOf = new Map();
  for (const pipeline of pipelines) {
    const stages = graphEdges
      .filter((e) => e.kind === 'Stage' && (e.pipeline === pipeline.name || (!e.pipeline && resolve(index, e.from, ['Pipeline']) === pipeline.key)))
      .map((e, i) => ({ edge: e, index: Number.isFinite(e.index) ? e.index : i + 1 }))
      .sort((a, b) => a.index - b.index);
    stagesOf.set(pipeline.key, stages.map((s) => ({ index: s.index, agent: s.edge.to, requiresReview: !!s.edge.requiresReview })));
    for (const s of stages) ensureAgent(s.edge.to);
  }

  // Each agent's home: its first unit, else its first app in the graph, else none.
  const unitKeys = new Set(units.map((u) => u.key));
  const appNames = new Set(apps.map((a) => a.name));
  const inPipeline = new Set([...stagesOf.values()].flat().map((s) => agentKey(s.agent)));
  const homeOf = new Map();
  for (const agent of ofKind('Agent').sort(byName)) {
    const unit = list(agent.unitOf).find((u) => unitKeys.has(`OrgUnit/${u}`));
    if (unit) homeOf.set(agent.key, { type: 'unit', key: `OrgUnit/${unit}` });
    else {
      const app = list(agent.memberOf).find((a) => appNames.has(a));
      if (app) homeOf.set(agent.key, { type: 'app', key: `AgenticApp/${app}` });
      else if (!inPipeline.has(agent.key) || keepersOf.has(agent.key)) homeOf.set(agent.key, { type: 'group', key: null });
    }
  }
  const membersOf = (type, key) => [...homeOf.entries()].filter(([, h]) => h.type === type && h.key === key).map(([k]) => index.get(k));

  const nodes = [];
  const edges = [];
  const slotOf = (agent) => {
    const kept = keepersOf.get(agent.key) || [];
    return { agent, keepers: kept, h: g.cardHeight + kept.length * (g.keeperHeight + g.keeperGap) };
  };
  // Place one agent slot at (x, y): the card and its keeper badges below it, each badge joined to the card.
  const placeSlot = (slot, x, y, extra) => {
    nodes.push({ id: slot.agent.key, type: 'agent', key: slot.agent.key, x, y, w: g.cardWidth, h: g.cardHeight, z: NETWORK_Z.card, data: { node: slot.agent, keepers: slot.keepers.map((k) => k.name), ...extra } });
    slot.keepers.forEach((keeper, i) => {
      const ky = y + g.cardHeight + g.keeperGap + i * (g.keeperHeight + g.keeperGap);
      nodes.push({ id: keeper.key, type: 'keeper', key: keeper.key, x: x + (g.cardWidth - g.keeperWidth) / 2, y: ky, w: g.keeperWidth, h: g.keeperHeight, z: NETWORK_Z.card, data: { node: keeper, agent: slot.agent.name } });
      edges.push({ id: `keeps:${keeper.key}`, kind: 'Keeps', source: keeper.key, target: slot.agent.key, sourceHandle: 'top', targetHandle: 'bottom' });
    });
  };

  const blocks = [];

  // Organizations: unit trees, top-down.
  for (const org of organizations) {
    const own = units.filter((u) => unitParts(u).organization === org.name);
    const byUnitName = new Map(own.map((u) => [unitParts(u).unit, u]));
    const children = new Map();
    const roots = [];
    for (const unit of own.sort((a, b) => unitParts(a).unit.localeCompare(unitParts(b).unit))) {
      const parent = unit.parentUnit && byUnitName.has(unit.parentUnit) ? unit.parentUnit : null;
      if (!parent) roots.push(unit);
      else {
        if (!children.has(parent)) children.set(parent, []);
        children.get(parent).push(unit);
      }
    }
    // Unit boxes: header, then the agents (lead first) in a grid.
    const box = new Map();
    for (const unit of own) {
      const members = membersOf('unit', unit.key).sort((a, b) => (a.name === unit.lead ? -1 : b.name === unit.lead ? 1 : byName(a, b)));
      const slots = members.map(slotOf);
      const cols = Math.min(g.unitColumns, Math.max(1, Math.ceil(slots.length / 4)));
      const grid = gridSlots(slots, cols, g);
      const innerW = slots.length ? grid.width : g.emptyWidth;
      const innerH = slots.length ? grid.height : g.emptyHeight;
      box.set(unit.key, { unit, grid, w: innerW + g.groupPadding * 2, h: g.groupHeader + innerH + g.groupPadding, empty: !slots.length });
    }
    // Depth of each unit and the tallest box per depth, so a row of siblings lines up.
    const depthOf = new Map();
    const rowHeight = [];
    const visit = (unit, depth, seen) => {
      if (seen.has(unit.key)) return;
      seen.add(unit.key);
      depthOf.set(unit.key, depth);
      rowHeight[depth] = Math.max(rowHeight[depth] || 0, box.get(unit.key).h);
      for (const child of children.get(unitParts(unit).unit) || []) visit(child, depth + 1, seen);
    };
    const seen = new Set();
    roots.forEach((r) => visit(r, 0, seen));
    // A unit whose parent chain loops is drawn as a root.
    for (const unit of own) if (!seen.has(unit.key)) { roots.push(unit); visit(unit, 0, seen); }
    const rowTop = [];
    rowHeight.forEach((h, d) => { rowTop[d] = d === 0 ? 0 : rowTop[d - 1] + rowHeight[d - 1] + g.levelGap; });
    const widthMemo = new Map();
    const subtreeWidth = (unit) => {
      if (widthMemo.has(unit.key)) return widthMemo.get(unit.key);
      const kids = (children.get(unitParts(unit).unit) || []).filter((k) => depthOf.get(k.key) === depthOf.get(unit.key) + 1);
      const kidsWidth = kids.reduce((sum, k) => sum + subtreeWidth(k), 0) + Math.max(0, kids.length - 1) * g.siblingGap;
      const w = Math.max(box.get(unit.key).w, kidsWidth);
      widthMemo.set(unit.key, w);
      return w;
    };
    const placed = [];
    const place = (unit, left) => {
      const b = box.get(unit.key);
      const width = subtreeWidth(unit);
      const x = left + (width - b.w) / 2;
      const y = rowTop[depthOf.get(unit.key)];
      placed.push({ b, x, y });
      const kids = (children.get(unitParts(unit).unit) || []).filter((k) => depthOf.get(k.key) === depthOf.get(unit.key) + 1);
      const kidsWidth = kids.reduce((sum, k) => sum + subtreeWidth(k), 0) + Math.max(0, kids.length - 1) * g.siblingGap;
      let cursor = left + (width - kidsWidth) / 2;
      for (const kid of kids) {
        place(kid, cursor);
        cursor += subtreeWidth(kid) + g.siblingGap;
        edges.push({ id: `report:${unit.key}>${kid.key}`, kind: 'Report', source: unit.key, target: kid.key, sourceHandle: 'bottom', targetHandle: 'top' });
      }
    };
    let cursor = 0;
    for (const root of roots) {
      place(root, cursor);
      cursor += subtreeWidth(root) + g.siblingGap;
    }
    const treeW = roots.length ? cursor - g.siblingGap : g.emptyWidth;
    const treeH = rowHeight.length ? rowTop[rowHeight.length - 1] + rowHeight[rowHeight.length - 1] : g.emptyHeight;
    const blockNodes = [];
    const ox = g.orgPadding;
    const oy = g.orgHeader;
    blockNodes.push({ id: org.key, type: 'organization', key: org.key, x: 0, y: 0, w: treeW + g.orgPadding * 2, h: oy + treeH + g.orgPadding, z: NETWORK_Z.organization, data: { node: org, units: own.length, empty: !own.length } });
    const before = nodes.length;
    for (const { b, x, y } of placed) {
      blockNodes.push({ id: b.unit.key, type: 'unit', key: b.unit.key, x: ox + x, y: oy + y, w: b.w, h: b.h, z: NETWORK_Z.unit, data: { node: b.unit, unit: unitParts(b.unit).unit, organization: org.name, empty: b.empty } });
      for (const p of b.grid.placed) placeSlot(p.slot, ox + x + g.groupPadding + p.x, oy + y + g.groupHeader + p.y, { lead: p.slot.agent.name === b.unit.lead, unit: unitParts(b.unit).unit });
    }
    blockNodes.push(...nodes.splice(before));
    // Peer lines between units of this organization, once per pair.
    const pairs = new Set();
    for (const e of graphEdges.filter((x) => x.kind === 'Peer' && (!x.organization || x.organization === org.name))) {
      const a = byUnitName.get(e.from);
      const b = byUnitName.get(e.to);
      if (!a || !b || a === b) continue;
      const pair = [a.key, b.key].sort().join('|');
      if (pairs.has(pair)) continue;
      pairs.add(pair);
      edges.push({ id: `peer:${pair}`, kind: 'Peer', source: a.key, target: b.key, sourceHandle: null, targetHandle: null });
    }
    blocks.push({ nodes: blockNodes, w: treeW + g.orgPadding * 2, h: oy + treeH + g.orgPadding });
  }

  // Apps: members homed here, in columns by call distance from the entry.
  for (const app of apps) {
    const members = membersOf('app', app.key).sort(byName);
    const names = new Set(members.map((m) => m.name));
    const calls = graphEdges.filter((e) => (e.kind || 'Call') === 'Call' && e.app === app.name);
    const inside = calls.filter((e) => names.has(e.from) && names.has(e.to));
    const entry = members.find((m) => list(m.entryOf).includes(app.name)) || null;
    const layer = new Map();
    if (entry) {
      layer.set(entry.name, 0);
      const queue = [entry.name];
      while (queue.length) {
        const at = queue.shift();
        for (const e of inside.filter((x) => x.from === at)) {
          if (!layer.has(e.to)) {
            layer.set(e.to, layer.get(at) + 1);
            queue.push(e.to);
          }
        }
      }
    }
    const reached = Math.max(-1, ...layer.values());
    const blockNodes = [];
    let innerW;
    let innerH;
    const before = nodes.length;
    if (!inside.length) {
      // No calls among these members: a grid, the entry first.
      const ordered = entry ? [entry, ...members.filter((m) => m !== entry)] : members;
      const grid = gridSlots(ordered.map(slotOf), Math.min(g.groupColumns, Math.max(1, Math.ceil(ordered.length / 2))), g);
      for (const p of grid.placed) placeSlot(p.slot, g.groupPadding + p.x, g.groupHeader + p.y, { entry: p.slot.agent === entry });
      innerW = grid.width;
      innerH = grid.height;
    } else {
      for (const m of members) if (!layer.has(m.name)) layer.set(m.name, reached + 1);
      const columns = [];
      for (const m of members) {
        const l = layer.get(m.name);
        if (!columns[l]) columns[l] = [];
        columns[l].push(slotOf(m));
      }
      const filled = columns.filter(Boolean);
      const heights = filled.map((col) => col.reduce((sum, s) => sum + s.h, 0) + (col.length - 1) * g.cardGap);
      innerH = Math.max(...heights);
      filled.forEach((col, ci) => {
        let y = (innerH - heights[ci]) / 2;
        for (const slot of col) {
          placeSlot(slot, g.groupPadding + ci * (g.cardWidth + g.layerGap), g.groupHeader + y, { entry: slot.agent === entry });
          y += slot.h + g.cardGap;
        }
      });
      innerW = filled.length * g.cardWidth + (filled.length - 1) * g.layerGap;
    }
    const elsewhere = [...new Set(calls.flatMap((e) => [e.from, e.to]))].filter((n) => !names.has(n)).sort();
    const empty = !members.length;
    const w = (empty ? g.emptyWidth : innerW) + g.groupPadding * 2;
    const h = g.groupHeader + (empty ? g.emptyHeight : innerH) + g.groupPadding;
    blockNodes.push({ id: app.key, type: 'app', key: app.key, x: 0, y: 0, w, h, z: NETWORK_Z.app, data: { node: app, members: members.length, elsewhere, empty } });
    blockNodes.push(...nodes.splice(before));
    blocks.push({ nodes: blockNodes, w, h });
  }

  // Pipelines: lanes left to right.
  for (const pipeline of pipelines) {
    const stages = stagesOf.get(pipeline.key) || [];
    const pad = g.groupPadding;
    const blockNodes = [];
    const w = pad * 2 + g.pipelineWidth + stages.length * (g.layerGap + g.cardWidth);
    const h = pad * 2 + g.cardHeight;
    blockNodes.push({ id: `lane:${pipeline.key}`, type: 'lane', key: null, x: 0, y: 0, w, h, z: NETWORK_Z.lane, data: { pipeline: pipeline.name } });
    blockNodes.push({ id: pipeline.key, type: 'pipeline', key: pipeline.key, x: pad, y: pad, w: g.pipelineWidth, h: g.cardHeight, z: NETWORK_Z.card, data: { node: pipeline, stages: stages.length } });
    let previous = pipeline.key;
    stages.forEach((stage, i) => {
      const id = `stage:${pipeline.name}:${stage.index}`;
      const agent = index.get(resolve(index, stage.agent, ['Agent']) || agentKey(stage.agent));
      blockNodes.push({ id, type: 'stage', key: agent?.key || agentKey(stage.agent), x: pad + g.pipelineWidth + g.layerGap + i * (g.cardWidth + g.layerGap), y: pad, w: g.cardWidth, h: g.cardHeight, z: NETWORK_Z.card, data: { node: agent, pipeline: pipeline.name, index: stage.index, agent: stage.agent, requiresReview: stage.requiresReview } });
      edges.push({ id: `stage:${pipeline.name}:${stage.index}:in`, kind: 'Stage', source: previous, target: id, sourceHandle: 'right', targetHandle: 'left', index: stage.index, requiresReview: stage.requiresReview });
      previous = id;
    });
    blocks.push({ nodes: blockNodes, w, h });
  }

  // Agents on their own.
  const loose = membersOf('group', null).sort(byName);
  if (loose.length) {
    const before = nodes.length;
    const grid = gridSlots(loose.map(slotOf), g.groupColumns, g);
    for (const p of grid.placed) placeSlot(p.slot, g.groupPadding + p.x, g.groupHeader + p.y, {});
    const w = grid.width + g.groupPadding * 2;
    const h = g.groupHeader + grid.height + g.groupPadding;
    blocks.push({ nodes: [{ id: 'group:agents', type: 'group', key: null, x: 0, y: 0, w, h, z: NETWORK_Z.group, data: { agents: loose.length } }, ...nodes.splice(before)], w, h });
  }

  // Pack the blocks in rows.
  let x = 0;
  let y = 0;
  let rowH = 0;
  let width = 0;
  for (const block of blocks) {
    if (x > 0 && x + block.w > g.maxRowWidth) {
      x = 0;
      y += rowH + g.blockGap;
      rowH = 0;
    }
    for (const n of block.nodes) nodes.push({ ...n, x: n.x + x, y: n.y + y });
    x += block.w + g.blockGap;
    rowH = Math.max(rowH, block.h);
    width = Math.max(width, x - g.blockGap);
  }
  const height = blocks.length ? y + rowH : 0;

  if (rtl) for (const n of nodes) n.x = width - n.x - n.w;

  // Call edges between any two drawn agent cards (across boxes too), once per app and pair.
  const drawn = new Set(nodes.filter((n) => n.type === 'agent').map((n) => n.id));
  const seenCalls = new Set();
  for (const e of graphEdges.filter((x) => (x.kind || 'Call') === 'Call')) {
    const from = agentKey(e.from);
    const to = agentKey(e.to);
    const id = `call:${e.app || ''}:${from}>${to}`;
    if (!drawn.has(from) || !drawn.has(to) || from === to || seenCalls.has(id)) continue;
    seenCalls.add(id);
    edges.push({ id, kind: 'Call', source: from, target: to, sourceHandle: 'right', targetHandle: 'left', fanOut: e.fanOut !== false, app: e.app || null });
  }

  // Sides: calls and stages leave from the end side; peer lines get a routed path that keeps clear of every unit.
  const at = new Map(nodes.map((n) => [n.id, n]));
  const swap = (side) => (side === 'right' ? 'left' : side === 'left' ? 'right' : side);
  for (const e of edges) {
    if (e.kind === 'Peer') {
      const a = at.get(e.source);
      const b = at.get(e.target);
      const org = at.get(`Organization/${a.data.organization}`);
      e.sourceHandle = 'top';
      e.targetHandle = 'top';
      e.points = peerRoute(a, b, org, g);
    } else if (rtl && (e.kind === 'Call' || e.kind === 'Stage')) {
      e.sourceHandle = swap(e.sourceHandle);
      e.targetHandle = swap(e.targetHandle);
    }
  }

  const counts = Object.fromEntries(NETWORK_NODE_KINDS.map((k) => [k, 0]));
  const counted = new Set();
  for (const n of nodes) {
    const node = n.data?.node;
    if (!node || counted.has(node.key) || n.type === 'stage') continue;
    counted.add(node.key);
    if (counts[node.kind] !== undefined) counts[node.kind] += 1;
  }
  for (const n of nodes) if (n.type === 'stage' && n.data.node && !counted.has(n.data.node.key)) { counted.add(n.data.node.key); counts.Agent += 1; }

  return { nodes, edges, width, height, counts };
}

/**
 * The same graph as nested sections for the list view and the diagram's text description: organizations with their
 * units (lead and members), apps with members and calls, pipelines with stages in order, keepers, and agents on their own.
 */
export function networkOutline(graph) {
  const layout = layoutNetwork(graph);
  const nodes = layout.nodes;
  const units = nodes.filter((n) => n.type === 'unit');
  const agentsIn = (box) => nodes.filter((n) => n.type === 'agent' && n.x >= box.x && n.y >= box.y && n.x + n.w <= box.x + box.w && n.y + n.h <= box.y + box.h);
  const unitView = (u) => {
    const agents = agentsIn(u);
    const lead = agents.find((a) => a.data.lead) || null;
    return {
      key: u.key,
      name: u.data.unit,
      parent: u.data.node.parentUnit || null,
      lead: lead ? lead.data.node.name : null,
      members: agents.filter((a) => !a.data.lead).map((a) => a.data.node.name),
      keepers: agents.flatMap((a) => a.data.keepers)
    };
  };
  const organizations = nodes
    .filter((n) => n.type === 'organization')
    .map((o) => ({ key: o.key, name: o.data.node.name, units: units.filter((u) => u.data.organization === o.data.node.name).map(unitView) }));
  for (const o of organizations) {
    o.peers = layout.edges
      .filter((e) => e.kind === 'Peer' && o.units.some((u) => u.key === e.source))
      .map((e) => ({ from: units.find((u) => u.key === e.source)?.data.unit, to: units.find((u) => u.key === e.target)?.data.unit }));
  }
  const apps = nodes
    .filter((n) => n.type === 'app')
    .map((a) => {
      const agents = agentsIn(a);
      return {
        key: a.key,
        name: a.data.node.name,
        entry: agents.find((x) => x.data.entry)?.data.node.name || null,
        members: agents.map((x) => x.data.node.name),
        elsewhere: a.data.elsewhere,
        calls: layout.edges.filter((e) => e.kind === 'Call' && e.app === a.data.node.name).map((e) => ({ from: e.source.slice(6), to: e.target.slice(6), fanOut: e.fanOut }))
      };
    });
  const pipelines = nodes
    .filter((n) => n.type === 'pipeline')
    .map((p) => ({
      key: p.key,
      name: p.data.node.name,
      stages: nodes.filter((s) => s.type === 'stage' && s.data.pipeline === p.data.node.name).sort((a, b) => a.data.index - b.data.index).map((s) => ({ index: s.data.index, agent: s.data.agent, requiresReview: s.data.requiresReview }))
    }));
  const keepers = nodes.filter((n) => n.type === 'keeper').map((k) => ({ key: k.key, name: k.data.node.name, agent: k.data.agent }));
  const group = nodes.find((n) => n.type === 'group');
  const loose = group ? agentsIn(group).map((a) => a.data.node.name) : [];
  return { organizations, apps, pipelines, keepers, agents: loose, counts: layout.counts };
}
