import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Background, Controls, Handle, MarkerType, MiniMap, Position, ReactFlow, ReactFlowProvider } from '@xyflow/react';
import '@xyflow/react/dist/base.css';
import { isRtl } from '../../utils/direction';
import { graphFitWindow, graphFocusIds, graphLayers, stateTone } from '../../utils/trailLayout';
import { ToneIcon, edgeLabel, stepAriaLabel, stepDetail, stepTitle } from './trailParts';

/** Graph geometry: the width of a layer column, the height of a slot, and the size of a node card. */
export const TRAIL_GRAPH_GEOMETRY = { layerWidth: 268, slotHeight: 96, nodeWidth: 176 };

/**
 * The zoom the graph opens at (UXP1-V001): it fits the steps around the focus run, never below 0.8 so card text stays
 * about 11 pixels or more, and never above 1. A larger trail opens on its focus and the rest is a pan away.
 */
export const TRAIL_GRAPH_FIT = { minZoom: 0.8, maxZoom: 1, padding: 0.15 };

/** Above this many steps the graph shows a minimap (LP2.4). */
export const TRAIL_MINIMAP_THRESHOLD = 25;

const TrailGraphNode = memo(function TrailGraphNode({ data, selected }) {
  const { node, title, detail, who, rtl } = data;
  const tone = stateTone(node.state);
  const redacted = node.kind === 'Redacted';
  const cls = ['trail-card', `tone-${tone}`, node.isFocus && 'is-focus', selected && 'is-selected', redacted && 'is-redacted'].filter(Boolean).join(' ');
  return (
    <div className={cls} data-testid="trail-graph-node" data-step-id={node.id}>
      <Handle type="target" position={rtl ? Position.Right : Position.Left} isConnectable={false} />
      <div className="trail-card-title" title={title}>
        {title}
      </div>
      {!redacted && who && (
        <div className="trail-card-who" title={who}>
          {who}
        </div>
      )}
      {!redacted && detail && (
        <div className="trail-card-detail">
          <ToneIcon tone={tone} /> <span>{detail}</span>
        </div>
      )}
      <Handle type="source" position={rtl ? Position.Left : Position.Right} isConnectable={false} />
    </div>
  );
});

const NODE_TYPES = { step: TrailGraphNode };

/** React Flow nodes and edges for a trail: time-layered columns from the origin, mirrored in right-to-left layouts. */
export function trailToFlow(t, trail, { rtl = false, selectedId = null, lng = 'en' } = {}) {
  const g = TRAIL_GRAPH_GEOMETRY;
  const layers = graphLayers(trail);
  const maxLayer = Math.max(0, ...layers.map((l) => l.layer));
  const at = new Map(layers.map((l) => [l.id, l]));
  const nodes = (trail?.nodes || []).map((node) => {
    const l = at.get(node.id) || { layer: 0, slot: 0 };
    const column = rtl ? maxLayer - l.layer : l.layer;
    return {
      id: node.id,
      type: 'step',
      position: { x: column * g.layerWidth, y: l.slot * g.slotHeight },
      selected: node.id === selectedId,
      draggable: false,
      connectable: false,
      ariaLabel: stepAriaLabel(t, node, lng),
      data: { node, title: stepTitle(t, node), detail: stepDetail(t, node, lng), who: node.agentName || node.callerName || '', rtl }
    };
  });
  const ids = new Set(nodes.map((n) => n.id));
  const edges = (trail?.edges || [])
    .filter((e) => ids.has(e.fromId) && ids.has(e.toId))
    .map((e, i) => ({
      id: `${e.fromId}>${e.toId}>${e.kind}>${i}`,
      source: e.fromId,
      target: e.toId,
      label: edgeLabel(t, e.kind),
      labelShowBg: true,
      labelBgPadding: [4, 2],
      labelBgBorderRadius: 3,
      className: `trail-graph-edge kind-${e.kind}`,
      markerEnd: { type: MarkerType.ArrowClosed },
      focusable: false
    }));
  return { nodes, edges };
}

/**
 * Keys that turn the scroll wheel into zoom on the graph (UXP2-007). Without one the wheel scrolls the page, so a
 * reader scrolling down past the graph does not shrink it to unreadable text on the way.
 */
export const TRAIL_GRAPH_ZOOM_KEYS = ['Meta', 'Control'];

function TrailGraphCanvas({ trail, selectedId, onSelect, onOpen }) {
  const { t, i18n } = useTranslation();
  const rtl = isRtl();
  const frameRef = useRef(null);
  // null until measured; 0 when the canvas has no layout width (a test DOM), which keeps the default window.
  const [canvasWidth, setCanvasWidth] = useState(null);
  // The canvas is measured before React Flow fits its first view, so the view opens on as many layers as fit at a
  // readable zoom, starting one layer behind the focus run (UXP2-210).
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    setCanvasWidth(el.clientWidth || 0);
  }, []);
  const flow = useMemo(() => trailToFlow(t, trail, { rtl, selectedId, lng: i18n.language }), [t, trail, rtl, selectedId, i18n.language]);
  const big = flow.nodes.length > TRAIL_MINIMAP_THRESHOLD;
  const fitIds = useMemo(() => graphFocusIds(trail, graphFitWindow(canvasWidth, { ...TRAIL_GRAPH_GEOMETRY, minZoom: TRAIL_GRAPH_FIT.minZoom, padding: TRAIL_GRAPH_FIT.padding })), [trail, canvasWidth]);
  const fitViewOptions = useMemo(() => ({ ...TRAIL_GRAPH_FIT, nodes: fitIds.map((id) => ({ id })) }), [fitIds]);
  return (
    <div
      ref={frameRef}
      className="trail-graph"
      data-testid="trail-graph"
      role="group"
      aria-label={t('trail.graphLabel', { steps: flow.nodes.length })}
      onKeyDown={(e) => {
        if (e.key !== 'Enter') return;
        const id = e.target?.closest?.('.react-flow__node')?.getAttribute('data-id');
        if (!id) return;
        e.preventDefault();
        onSelect?.(id);
        onOpen?.(id);
      }}
    >
      {canvasWidth !== null && (
      <ReactFlow
        nodes={flow.nodes}
        edges={flow.edges}
        nodeTypes={NODE_TYPES}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable
        fitView
        fitViewOptions={fitViewOptions}
        minZoom={0.2}
        maxZoom={2}
        zoomOnScroll={false}
        zoomActivationKeyCode={TRAIL_GRAPH_ZOOM_KEYS}
        preventScrolling={false}
        proOptions={{ hideAttribution: true }}
        onNodeClick={(_e, node) => {
          onSelect?.(node.id);
          onOpen?.(node.id);
        }}
        onNodesChange={() => {}}
      >
        <Background gap={24} />
        <Controls showInteractive={false} />
        {big && <MiniMap pannable zoomable className="trail-graph-minimap" nodeClassName={(n) => `trail-minimap-node tone-${stateTone(n.data?.node?.state)}`} data-testid="trail-graph-minimap" />}
      </ReactFlow>
      )}
    </div>
  );
}

/**
 * The graph view of an activity trail (LP2.4) on React Flow: each step one layer after what caused it, edges labeled
 * with their kind, cards styled like the sequence view's steps (state as an icon and a label). It opens on the focus
 * run at a readable zoom (TRAIL_GRAPH_FIT) and a minimap appears above 25 steps. React Flow's own keyboard support moves between nodes; Enter on a focused node opens the drawer.
 * The wheel scrolls the page; the zoom buttons, a pinch, or the wheel with Ctrl or Command held zoom the graph.
 */
export default function TrailGraph(props) {
  const { t } = useTranslation();
  return (
    <ReactFlowProvider>
      <p className="text-muted trail-graph-hint" data-testid="trail-graph-hint">
        {t('trail.graphHint')}
      </p>
      <TrailGraphCanvas {...props} />
    </ReactFlowProvider>
  );
}
