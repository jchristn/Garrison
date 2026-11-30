import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MarkerType, MiniMap, ReactFlow, ReactFlowProvider, useReactFlow } from '@xyflow/react';
import '@xyflow/react/dist/base.css';
import { tip } from '../Tooltip';
import { EmptyNote } from '../States';
import { ListIcon, NetworkIcon, PlusIcon } from '../Icons';
import { isRtl } from '../../utils/direction';
import { formatNumber } from '../../i18n/formatters';
import { layoutNetwork } from '../../utils/networkLayout';
import { NETWORK_EDGE_TYPES, NETWORK_NODE_TYPES } from './networkNodes';
import NetworkLegend from './NetworkLegend';
import NetworkList from './NetworkList';
import NetworkSummary from './NetworkSummary';

/** Below this window width the diagram opens as its list, like the Learn diagrams. */
export const NETWORK_NARROW_WIDTH = 768;

/** Fit to view: the whole diagram in the frame, never above 1. */
export const NETWORK_FIT = { padding: 0.06, minZoom: 0.05, maxZoom: 1 };

/**
 * The lowest zoom the diagram opens at, so card names stay about 8 pixels tall. A diagram that would need less opens at
 * this zoom from its top start corner instead, with a minimap, and Fit shows the whole of it.
 */
export const NETWORK_READABLE_ZOOM = 0.62;

/** Above this many cards the diagram shows a minimap. */
export const NETWORK_MINIMAP_THRESHOLD = 25;

/** Inset of the opening view from the frame's edges, in pixels. */
const OPEN_INSET = 16;

/**
 * The viewport a diagram opens at in a frame of the given size: fitted and centred when that keeps the readable zoom,
 * else at the readable zoom from the top start corner (the top right in a right-to-left layout). Null when the frame
 * has no size yet (a test DOM), which leaves React Flow's own fit.
 */
export function openingViewport(layout, frameWidth, frameHeight, { rtl = false, readable = NETWORK_READABLE_ZOOM } = {}) {
  if (!frameWidth || !frameHeight || !layout?.width || !layout?.height) return null;
  const fit = Math.min((frameWidth - OPEN_INSET * 2) / layout.width, (frameHeight - OPEN_INSET * 2) / layout.height, 1);
  if (fit >= readable) return { x: (frameWidth - layout.width * fit) / 2, y: Math.max(OPEN_INSET, (frameHeight - layout.height * fit) / 2), zoom: fit };
  return { x: rtl ? frameWidth - OPEN_INSET - layout.width * readable : OPEN_INSET, y: OPEN_INSET, zoom: readable };
}

/** Keys that turn the scroll wheel into zoom; without one the wheel scrolls the page past the diagram. */
export const NETWORK_ZOOM_KEYS = ['Meta', 'Control'];

const EDGE_TYPES = { Report: 'smoothstep', Peer: 'peer', Call: 'default', Stage: 'straight', Keeps: 'straight' };

function startsNarrow() {
  try {
    return typeof window !== 'undefined' && window.innerWidth > 0 && window.innerWidth < NETWORK_NARROW_WIDTH;
  } catch {
    return false;
  }
}

/** One node's accessible name: its kind, its name, and what it is marked as. */
export function nodeAriaLabel(t, n) {
  const kind = t(`build.diagram.kinds.${n.type === 'stage' ? 'Stage' : n.data?.node?.kind || 'Agent'}`);
  if (n.type === 'stage') return t('build.diagram.aria.stage', { index: n.data.index, agent: n.data.agent, pipeline: n.data.pipeline }) + (n.data.requiresReview ? `, ${t('build.diagram.review')}` : '');
  if (n.type === 'group') return t('build.diagram.groupTitle');
  if (n.type === 'unit') return `${kind}: ${n.data.unit}`;
  const marks = [n.data.entry && t('build.diagram.entry'), n.data.lead && t('build.diagram.lead'), n.data.node?.deleted && t('build.diagram.deleted')].filter(Boolean);
  return `${kind}: ${n.data.node?.name || ''}${marks.length ? `, ${marks.join(', ')}` : ''}`;
}

/** React Flow nodes and edges for a layout, with translated titles, notes, and chips. */
export function networkToFlow(t, layout, { selectedId = null, lng = 'en' } = {}) {
  const labels = (kind) => ({
    kind: t(`build.diagram.kinds.${kind}`),
    entry: t('build.diagram.entry'),
    lead: t('build.diagram.lead'),
    live: t('build.diagram.live'),
    deleted: t('build.diagram.deleted'),
    review: t('build.diagram.review')
  });
  const nodes = layout.nodes.map((n) => {
    const kind = n.type === 'stage' ? 'Stage' : n.type === 'group' ? 'Agent' : n.data?.node?.kind || 'Agent';
    const data = { ...n.data, labels: labels(kind) };
    if (n.type === 'organization') {
      data.title = n.data.node.name;
      if (n.data.empty) data.note = t('build.diagram.noUnits');
    } else if (n.type === 'unit') {
      data.title = n.data.unit;
      if (n.data.empty) data.note = t('build.diagram.noAgents');
    } else if (n.type === 'app') {
      data.title = n.data.node.name;
      if (n.data.empty) data.note = n.data.elsewhere.length ? t('build.diagram.appElsewhere', { agents: n.data.elsewhere.join(', ') }) : t('build.diagram.noMembers');
    } else if (n.type === 'group') {
      data.title = t('build.diagram.groupTitle');
      data.labels.kind = formatNumber(n.data.agents, {}, lng);
    } else if (n.type === 'stage') {
      data.indexLabel = formatNumber(n.data.index, {}, lng);
    }
    const box = ['organization', 'unit', 'app', 'group', 'lane'].includes(n.type);
    return {
      id: n.id,
      type: n.type,
      position: { x: n.x, y: n.y },
      width: n.w,
      height: n.h,
      style: { width: n.w, height: n.h },
      zIndex: n.z,
      draggable: false,
      connectable: false,
      selectable: n.type !== 'lane',
      focusable: n.type !== 'lane',
      selected: n.id === selectedId,
      ariaLabel: n.type === 'lane' ? undefined : nodeAriaLabel(t, n),
      className: box ? 'network-flow-box' : 'network-flow-card',
      data
    };
  });
  const edges = layout.edges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    sourceHandle: e.sourceHandle,
    targetHandle: e.targetHandle,
    type: EDGE_TYPES[e.kind] || 'default',
    zIndex: 2,
    focusable: false,
    selectable: false,
    className: `network-edge kind-${e.kind}${e.kind === 'Call' && e.fanOut ? ' is-fan-out' : ''}`,
    markerEnd: e.kind === 'Call' || e.kind === 'Stage' ? { type: MarkerType.ArrowClosed, width: 16, height: 16, color: e.kind === 'Call' ? 'var(--network-call)' : 'var(--network-stage)' } : undefined,
    label: e.kind === 'Call' && e.fanOut ? t('build.diagram.fanOut') : undefined,
    labelShowBg: true,
    labelBgPadding: [4, 2],
    labelBgBorderRadius: 3,
    data: e.points ? { points: e.points } : undefined
  }));
  return { nodes, edges };
}

function Toolbar({ listView, onToggleList, testId }) {
  const { t } = useTranslation();
  const flow = useReactFlow();
  return (
    <div className="network-toolbar" role="toolbar" aria-label={t('build.diagram.toolbar')}>
      {!listView && (
        <>
          <button type="button" className="button-secondary button-sm" onClick={() => flow.fitView(NETWORK_FIT)} data-testid={`${testId}-fit`} {...tip(t('tips.build.diagram.fit'))}>
            {t('build.diagram.fit')}
          </button>
          <button type="button" className="button-secondary button-sm network-zoom" onClick={() => flow.zoomIn()} aria-label={t('build.diagram.zoomIn')} data-testid={`${testId}-zoom-in`} {...tip(t('tips.build.diagram.zoomIn'))}>
            <PlusIcon size={14} />
          </button>
          <button type="button" className="button-secondary button-sm network-zoom" onClick={() => flow.zoomOut()} aria-label={t('build.diagram.zoomOut')} data-testid={`${testId}-zoom-out`} {...tip(t('tips.build.diagram.zoomOut'))}>
            <span aria-hidden="true" className="network-minus" />
          </button>
        </>
      )}
      <button type="button" className="button-secondary button-sm" onClick={onToggleList} aria-pressed={listView} data-testid={`${testId}-toggle`} {...tip(t(listView ? 'tips.build.diagram.showDiagram' : 'tips.build.diagram.showList'))}>
        {listView ? <NetworkIcon size={14} /> : <ListIcon size={14} />} {t(listView ? 'build.diagram.showDiagram' : 'build.diagram.showList')}
      </button>
    </div>
  );
}

function DiagramBody({ graph, layout, height, testId, compact }) {
  const { t, i18n } = useTranslation();
  const [listView, setListView] = useState(startsNarrow);
  const [selectedId, setSelectedId] = useState(null);
  const flowApi = useReactFlow();
  const frameRef = useRef(null);
  const lng = i18n.language;
  const flow = useMemo(() => networkToFlow(t, layout, { selectedId, lng }), [t, layout, selectedId, lng]);
  const selected = selectedId ? layout.nodes.find((n) => n.id === selectedId) || null : null;

  // A new graph (another template, or a pushed change) opens a fresh view and drops a selection that is gone. The view
  // is set when React Flow is ready (onInit) and again whenever the layout or the list toggle changes.
  const rtl = isRtl();
  const applyView = useCallback(() => {
    const el = frameRef.current;
    const view = openingViewport(layout, el?.clientWidth || 0, el?.clientHeight || 0, { rtl });
    if (view && flowApi.setViewport) flowApi.setViewport(view);
    else flowApi.fitView({ ...NETWORK_FIT, minZoom: NETWORK_READABLE_ZOOM });
  }, [layout, flowApi, rtl]);
  useEffect(() => {
    setSelectedId((current) => (current && layout.nodes.some((n) => n.id === current) ? current : null));
    const id = setTimeout(applyView, 0);
    return () => clearTimeout(id);
  }, [layout, applyView, listView]);
  const big = layout.nodes.filter((n) => !['organization', 'unit', 'app', 'group', 'lane'].includes(n.type)).length > NETWORK_MINIMAP_THRESHOLD;

  const select = useCallback((id) => {
    const node = layout.nodes.find((n) => n.id === id);
    if (!node || node.type === 'lane') return;
    setSelectedId(id);
  }, [layout]);

  // What the diagram holds, kinds with none left out ("Agents: 5 · Organizations: 1 · Units: 4 · Keepers: 5").
  const description = ['Organization', 'OrgUnit', 'AgenticApp', 'Agent', 'Pipeline', 'Keeper']
    .filter((kind) => layout.counts[kind] > 0)
    .map((kind) => t(`build.diagram.counts.${kind}`, { value: formatNumber(layout.counts[kind], {}, lng) }))
    .join(' · ');

  return (
    <div className={`network-diagram${compact ? ' is-compact' : ''}`} data-testid={testId}>
      <div className="network-diagram-head">
        <p className="network-diagram-description text-muted" data-testid={`${testId}-description`}>
          {description}
        </p>
        <Toolbar listView={listView} onToggleList={() => setListView((v) => !v)} testId={testId} />
      </div>
      {listView ? (
        <NetworkList graph={graph} testId={`${testId}-list`} />
      ) : (
        <div
          ref={frameRef}
          className="network-frame"
          style={{ blockSize: height }}
          role="group"
          aria-label={`${t('build.diagram.label')}. ${description}`}
          aria-describedby={`${testId}-hint`}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && selectedId) {
              e.preventDefault();
              setSelectedId(null);
              return;
            }
            if (e.key !== 'Enter' && e.key !== ' ') return;
            const id = e.target?.closest?.('.react-flow__node')?.getAttribute('data-id');
            if (!id) return;
            e.preventDefault();
            select(id);
          }}
        >
          <ReactFlow
            nodes={flow.nodes}
            edges={flow.edges}
            nodeTypes={NETWORK_NODE_TYPES}
            edgeTypes={NETWORK_EDGE_TYPES}
            nodesDraggable={false}
            nodesConnectable={false}
            elementsSelectable
            elevateNodesOnSelect={false}
            elevateEdgesOnSelect={false}
            onInit={applyView}
            minZoom={0.2}
            maxZoom={2}
            zoomOnScroll={false}
            zoomActivationKeyCode={NETWORK_ZOOM_KEYS}
            preventScrolling={false}
            proOptions={{ hideAttribution: true }}
            onNodeClick={(_e, node) => select(node.id)}
            onPaneClick={() => setSelectedId(null)}
            onNodesChange={() => {}}
          >
            {big && <MiniMap pannable zoomable className="network-minimap" nodeClassName={(n) => `network-minimap-node type-${n.type}`} data-testid={`${testId}-minimap`} />}
          </ReactFlow>
          <p className="network-hint" id={`${testId}-hint`}>
            {t('build.diagram.hint')}
          </p>
          {selected && <NetworkSummary graph={graph} layout={layout} selected={selected} onClose={() => setSelectedId(null)} testId={`${testId}-summary`} />}
        </div>
      )}
      <NetworkLegend layout={layout} testId={`${testId}-legend`} />
    </div>
  );
}

/**
 * The network diagram (BH-007): a read-only picture of a StudioGraph on React Flow. Organizations are nested unit
 * boxes top-down by reporting line (lead marked, peer lines dashed), agents in no unit cluster by app (entry marked,
 * calls as arrows, fan-out labelled), pipelines run left to right as stage chains (review gates marked), and keepers
 * are badges joined to their agent. It fits to view, zooms with its buttons (or the wheel with Ctrl or Command held),
 * opens a side summary for a clicked or Enter-pressed node, and has a legend and a "Show as list" fallback, which is
 * the default below 768 pixels. Props: graph (StudioGraph), height (CSS block size of the canvas), testId, compact
 * (the gallery preview), and emptyText (shown when the graph has nothing to draw).
 */
export default function NetworkDiagram({ graph, height = 'clamp(420px, 62vh, 720px)', testId = 'network-diagram', compact = false, emptyText }) {
  const { t } = useTranslation();
  const rtl = isRtl();
  const layout = useMemo(() => layoutNetwork(graph, { rtl }), [graph, rtl]);
  if (!layout.nodes.length) {
    return (
      <div className="network-diagram is-empty" data-testid={testId}>
        <EmptyNote data-testid={`${testId}-empty`}>
          {emptyText || t('build.diagram.empty')}
        </EmptyNote>
      </div>
    );
  }
  return (
    <ReactFlowProvider>
      <DiagramBody graph={graph} layout={layout} height={height} testId={testId} compact={compact} />
    </ReactFlowProvider>
  );
}
