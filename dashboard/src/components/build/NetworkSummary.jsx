import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { tip } from '../Tooltip';
import { XIcon } from '../Icons';
import { formatList, formatNumber } from '../../i18n/formatters';

/**
 * The facts the side summary shows for one laid-out node: [{ label key, value }] rows, from the graph only. An agent
 * lists its units (lead marked), apps (entry marked), pipeline stages, keepers, and capabilities; a unit its
 * organization, manager, lead, and members; an app its entry and members; a pipeline its stages; a keeper its agent;
 * a stage its pipeline, position, agent, and review gate.
 */
export function summaryRows(t, graph, layout, selected, lng = 'en') {
  const node = selected.data?.node || null;
  const rows = [];
  const join = (values) => (values.length ? formatList(values, lng) : null);
  const add = (key, value) => {
    if (value !== null && value !== undefined && value !== '') rows.push({ key, value: String(value) });
  };
  const status = node ? (node.deleted ? t('build.diagram.status.deleted') : node.inDraft ? t('build.diagram.status.inDraft') : t('build.diagram.status.live')) : null;
  if (selected.type === 'stage') {
    add('pipeline', selected.data.pipeline);
    add('stage', formatNumber(selected.data.index, {}, lng));
    add('agent', selected.data.agent);
    add('review', selected.data.requiresReview ? t('build.diagram.summary.reviewYes') : t('build.diagram.summary.reviewNo'));
    return rows;
  }
  if (selected.type === 'group') {
    add('agents', formatNumber(selected.data.agents, {}, lng));
    return rows;
  }
  add('status', status);
  if (!node) return rows;
  if (node.kind === 'Agent') {
    const units = (node.unitOf || []).map((u) => {
      const unit = (graph?.nodes || []).find((n) => n.key === `OrgUnit/${u}`);
      const name = unit?.organization && u.startsWith(`${unit.organization}/`) ? u.slice(unit.organization.length + 1) : u;
      return unit?.lead === node.name ? t('build.diagram.summary.leads', { unit: name }) : name;
    });
    add('units', join(units));
    add('apps', join((node.memberOf || []).map((a) => ((node.entryOf || []).includes(a) ? t('build.diagram.summary.entryOf', { app: a }) : a))));
    const stages = layout.nodes.filter((n) => n.type === 'stage' && n.data.agent === node.name).map((n) => t('build.diagram.summary.stageOf', { pipeline: n.data.pipeline, index: formatNumber(n.data.index, {}, lng) }));
    add('pipelines', join(stages));
    add('keepers', join(selected.data.keepers || []));
    add('capabilities', join(node.capabilities || []));
  } else if (node.kind === 'OrgUnit') {
    add('organization', node.organization);
    add('reportsTo', node.parentUnit || t('build.diagram.summary.topUnit'));
    add('lead', node.lead || t('build.diagram.summary.noLead'));
    const members = (graph?.nodes || []).filter((n) => n.kind === 'Agent' && (n.unitOf || []).includes(node.name) && n.name !== node.lead).map((n) => n.name);
    add('members', join(members));
  } else if (node.kind === 'Organization') {
    add('units', formatNumber(selected.data.units || 0, {}, lng));
  } else if (node.kind === 'AgenticApp') {
    const members = (graph?.nodes || []).filter((n) => n.kind === 'Agent' && (n.memberOf || []).includes(node.name));
    add('entry', members.find((n) => (n.entryOf || []).includes(node.name))?.name || null);
    add('members', join(members.map((n) => n.name)));
  } else if (node.kind === 'Pipeline') {
    const stages = layout.nodes.filter((n) => n.type === 'stage' && n.data.pipeline === node.name).sort((a, b) => a.data.index - b.data.index);
    add('stages', join(stages.map((s) => s.data.agent)));
  } else if (node.kind === 'Keeper') {
    add('agent', node.agent || selected.data.agent);
  }
  return rows;
}

/**
 * The side summary of a selected node (BH-007): its kind and name, its description when the graph carries one, and its
 * memberships. Escape (on the diagram) or the close button dismisses it; it takes focus when it opens so a keyboard user
 * lands on it.
 */
export default function NetworkSummary({ graph, layout, selected, onClose, testId = 'network-summary' }) {
  const { t, i18n } = useTranslation();
  const ref = useRef(null);
  const node = selected.data?.node || null;
  const kind = selected.type === 'stage' ? 'Stage' : selected.type === 'group' ? 'Group' : node?.kind || 'Agent';
  const name = selected.type === 'stage' ? selected.data.agent : selected.type === 'group' ? t('build.diagram.groupTitle') : selected.type === 'unit' ? selected.data.unit : node?.name || '';
  const rows = summaryRows(t, graph, layout, selected, i18n.language);

  useEffect(() => {
    ref.current?.focus?.();
  }, [selected.id]);

  return (
    <aside className="network-summary" aria-label={t('build.diagram.summary.label', { name })} data-testid={testId} data-selected={selected.id} tabIndex={-1} ref={ref}>
      <div className="network-summary-head">
        <div>
          <div className="network-summary-kind">{t(`build.diagram.kinds.${kind}`)}</div>
          <div className="network-summary-name">{name}</div>
        </div>
        <button type="button" className="icon-button" onClick={onClose} aria-label={t('build.diagram.summary.close')} data-testid={`${testId}-close`} {...tip(t('tips.build.diagram.closeSummary'))}>
          <XIcon size={16} />
        </button>
      </div>
      {node?.description && <p className="network-summary-description">{node.description}</p>}
      {rows.length > 0 && (
        <dl className="network-summary-rows">
          {rows.map((row) => (
            <div key={row.key} className="network-summary-row" data-row={row.key}>
              <dt>{t(`build.diagram.summary.rows.${row.key}`)}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </aside>
  );
}
