import { memo } from 'react';
import { BaseEdge, Handle, Position } from '@xyflow/react';
import { BotIcon, BuildingIcon, OrganizationIcon, UsersIcon, WakeIcon, ShieldCheckIcon, BoxIcon } from '../Icons';

// The node types of the network diagram (BH-007). Each kind has its own shape: agent cards are rounded rectangles with a
// kind stripe, keepers small pills, pipelines chevrons, stages numbered cards, and organizations, units, and apps
// boxes that hold cards. Colors come from CSS classes over the theme tokens (index.css, "Network diagram").

const SIDES = [
  ['top', Position.Top],
  ['bottom', Position.Bottom],
  ['left', Position.Left],
  ['right', Position.Right]
];

/** A source and a target handle on every side, hidden: the layout picks the side of each edge. */
function Handles() {
  return SIDES.map(([id, position]) => [
    <Handle key={`s-${id}`} id={id} type="source" position={position} isConnectable={false} className="network-handle" />,
    <Handle key={`t-${id}`} id={id} type="target" position={position} isConnectable={false} className="network-handle" />
  ]);
}

function stateClass(node) {
  if (!node) return '';
  if (node.deleted) return ' is-deleted';
  if (!node.inDraft) return ' is-live';
  return '';
}

/** A chip on a card: Entry, Lead, Review, Live, Removed. */
function Chip({ tone, children }) {
  return <span className={`network-chip tone-${tone}`}>{children}</span>;
}

const AgentNode = memo(function AgentNode({ data, selected }) {
  const { node, labels } = data;
  return (
    <div className={`network-card kind-agent${data.entry ? ' is-entry' : ''}${data.lead ? ' is-lead' : ''}${selected ? ' is-selected' : ''}${stateClass(node)}`} data-network-node={node.key}>
      <Handles />
      <span className="network-card-icon" aria-hidden="true">
        <BotIcon size={16} />
      </span>
      <span className="network-card-text">
        <span className="network-card-name">{node.name}</span>
        <span className="network-card-meta">
          {data.entry && <Chip tone="entry">{labels.entry}</Chip>}
          {data.lead && <Chip tone="lead">{labels.lead}</Chip>}
          {node.deleted ? <Chip tone="deleted">{labels.deleted}</Chip> : !node.inDraft ? <Chip tone="live">{labels.live}</Chip> : null}
          {!data.entry && !data.lead && node.inDraft && !node.deleted && <span className="network-card-kind">{labels.kind}</span>}
        </span>
      </span>
    </div>
  );
});

const StageNode = memo(function StageNode({ data, selected }) {
  const { labels } = data;
  return (
    <div className={`network-card kind-stage${data.requiresReview ? ' has-review' : ''}${selected ? ' is-selected' : ''}${stateClass(data.node)}`} data-network-node={`stage:${data.pipeline}:${data.index}`}>
      <Handles />
      <span className="network-stage-index" aria-hidden="true">
        {data.indexLabel}
      </span>
      <span className="network-card-text">
        <span className="network-card-name">{data.agent}</span>
        <span className="network-card-meta">
          {data.requiresReview ? (
            <Chip tone="review">
              <ShieldCheckIcon size={11} /> {labels.review}
            </Chip>
          ) : (
            <span className="network-card-kind">{labels.kind}</span>
          )}
        </span>
      </span>
    </div>
  );
});

const PipelineNode = memo(function PipelineNode({ data, selected }) {
  const { node, labels } = data;
  return (
    <div className={`network-pipeline${selected ? ' is-selected' : ''}${stateClass(node)}`} data-network-node={node.key}>
      <Handles />
      <span className="network-card-text">
        <span className="network-card-name">{node.name}</span>
        <span className="network-card-kind">{labels.kind}</span>
      </span>
    </div>
  );
});

const KeeperNode = memo(function KeeperNode({ data, selected }) {
  const { node } = data;
  return (
    <div className={`network-keeper${selected ? ' is-selected' : ''}${stateClass(node)}`} data-network-node={node.key}>
      <Handles />
      <WakeIcon size={12} />
      <span className="network-keeper-name">{node.name}</span>
    </div>
  );
});

const BOX_ICONS = { organization: OrganizationIcon, unit: UsersIcon, app: BoxIcon, group: BuildingIcon };

const BoxNode = memo(function BoxNode({ data, selected, type }) {
  const { labels } = data;
  const Icon = BOX_ICONS[type];
  return (
    <div className={`network-box kind-${type}${selected ? ' is-selected' : ''}${stateClass(data.node)}`} data-network-node={data.node?.key || type}>
      <Handles />
      {type !== 'lane' && (
        <div className="network-box-header">
          {Icon && (
            <span className="network-box-icon" aria-hidden="true">
              <Icon size={14} />
            </span>
          )}
          <span className="network-box-title">{data.title}</span>
          <span className="network-box-kind">{labels.kind}</span>
        </div>
      )}
      {data.note && <div className="network-box-note">{data.note}</div>}
    </div>
  );
});

/** React Flow node types by layout type. */
export const NETWORK_NODE_TYPES = {
  agent: AgentNode,
  stage: StageNode,
  pipeline: PipelineNode,
  keeper: KeeperNode,
  organization: BoxNode,
  unit: BoxNode,
  app: BoxNode,
  group: BoxNode,
  lane: BoxNode
};

/** A peer line along the path the layout routed (`data.points`), so it runs around units instead of through them. */
function PeerEdge({ id, data, markerEnd, style }) {
  const points = data?.points || [];
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y}`).join(' ');
  return path ? <BaseEdge id={id} path={path} markerEnd={markerEnd} style={style} /> : null;
}

/** React Flow edge types by layout edge kind. */
export const NETWORK_EDGE_TYPES = { peer: PeerEdge };
