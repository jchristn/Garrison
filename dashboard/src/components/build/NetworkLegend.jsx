import { useTranslation } from 'react-i18next';

/** The legend entries a layout needs: only the shapes and lines it actually draws, in a fixed order. */
export function legendEntries(layout) {
  const types = new Set(layout.nodes.map((n) => n.type));
  const kinds = new Set(layout.edges.map((e) => e.kind));
  const agents = layout.nodes.filter((n) => n.type === 'agent');
  const shapes = [
    types.has('organization') && 'organization',
    types.has('unit') && 'unit',
    types.has('app') && 'app',
    (types.has('agent') || types.has('stage')) && 'agent',
    agents.some((n) => n.data.entry) && 'entry',
    agents.some((n) => n.data.lead) && 'lead',
    types.has('pipeline') && 'pipeline',
    types.has('stage') && 'stage',
    layout.nodes.some((n) => n.type === 'stage' && n.data.requiresReview) && 'review',
    types.has('keeper') && 'keeper',
    layout.nodes.some((n) => n.data?.node && !n.data.node.inDraft && !n.data.node.deleted) && 'live',
    layout.nodes.some((n) => n.data?.node?.deleted) && 'deleted'
  ].filter(Boolean);
  const lines = [
    kinds.has('Report') && 'Report',
    kinds.has('Peer') && 'Peer',
    layout.edges.some((e) => e.kind === 'Call' && !e.fanOut) && 'Call',
    layout.edges.some((e) => e.kind === 'Call' && e.fanOut) && 'FanOut',
    kinds.has('Stage') && 'Stage',
    kinds.has('Keeps') && 'Keeps'
  ].filter(Boolean);
  return { shapes, lines };
}

function Swatch({ shape }) {
  if (shape === 'entry') return <span className="network-legend-swatch network-card kind-agent is-entry" />;
  if (shape === 'lead') return <span className="network-legend-swatch network-card kind-agent is-lead" />;
  if (shape === 'agent') return <span className="network-legend-swatch network-card kind-agent" />;
  if (shape === 'stage') return <span className="network-legend-swatch network-card kind-stage" />;
  if (shape === 'review') return <span className="network-legend-swatch network-card kind-stage has-review" />;
  if (shape === 'pipeline') return <span className="network-legend-swatch network-pipeline" />;
  if (shape === 'keeper') return <span className="network-legend-swatch network-keeper" />;
  if (shape === 'live') return <span className="network-legend-swatch network-card kind-agent is-live" />;
  if (shape === 'deleted') return <span className="network-legend-swatch network-card kind-agent is-deleted" />;
  return <span className={`network-legend-swatch network-box kind-${shape}`} />;
}

function Line({ kind }) {
  const arrow = kind === 'Call' || kind === 'FanOut' || kind === 'Stage';
  return (
    <svg className={`network-legend-line kind-${kind === 'FanOut' ? 'Call' : kind}`} width="36" height="12" viewBox="0 0 36 12" aria-hidden="true">
      <line x1="2" y1="6" x2={arrow ? 28 : 34} y2="6" />
      {arrow && <polygon points="27,1.5 35,6 27,10.5" />}
    </svg>
  );
}

/** The diagram's legend (BH-007): one entry per shape and line kind on the current diagram. */
export default function NetworkLegend({ layout, testId = 'network-legend' }) {
  const { t } = useTranslation();
  const { shapes, lines } = legendEntries(layout);
  if (!shapes.length && !lines.length) return null;
  return (
    <div className="network-legend" data-testid={testId}>
      <span className="network-legend-title">{t('build.diagram.legend.title')}</span>
      <ul className="network-legend-items" aria-label={t('build.diagram.legend.title')}>
        {shapes.map((shape) => (
          <li key={shape} data-legend={shape}>
            <Swatch shape={shape} />
            {t(`build.diagram.legend.${shape}`)}
          </li>
        ))}
        {lines.map((kind) => (
          <li key={kind} data-legend={`line-${kind}`}>
            <Line kind={kind} />
            {t(`build.diagram.legend.lines.${kind}`)}
          </li>
        ))}
      </ul>
    </div>
  );
}
