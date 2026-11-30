import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { formatList } from '../../i18n/formatters';
import { networkOutline } from '../../utils/networkLayout';

function UnitItem({ unit, units, t, lng }) {
  const children = units.filter((u) => u.parent === unit.name);
  return (
    <li data-list-unit={unit.key}>
      <span className="network-list-name">{unit.name}</span>
      <span className="network-list-body">
        {' '}
        {unit.lead ? t('build.diagram.list.lead', { agent: unit.lead }) : t('build.diagram.summary.noLead')}
        {unit.members.length > 0 && `. ${t('build.diagram.list.members', { agents: formatList(unit.members, lng) })}`}
        {unit.keepers.length > 0 && `. ${t('build.diagram.list.keepers', { keepers: formatList(unit.keepers, lng) })}`}
      </span>
      {children.length > 0 && (
        <ul>
          {children.map((child) => (
            <UnitItem key={child.key} unit={child} units={units} t={t} lng={lng} />
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * The diagram as nested lists (BH-007), the text alternative to the picture: organizations with their unit trees,
 * apps with their members and calls, pipelines with their stages in order, keepers, and agents on their own.
 */
export default function NetworkList({ graph, testId = 'network-list' }) {
  const { t, i18n } = useTranslation();
  const lng = i18n.language;
  const outline = useMemo(() => networkOutline(graph), [graph]);
  return (
    <div className="network-list" data-testid={testId}>
      {outline.organizations.map((org) => (
        <section key={org.key} className="network-list-section" data-list-org={org.key}>
          <h4 className="network-list-heading">{t('build.diagram.list.organization', { name: org.name })}</h4>
          {org.units.length ? (
            <ul>
              {org.units
                .filter((u) => !u.parent || !org.units.some((p) => p.name === u.parent))
                .map((unit) => (
                  <UnitItem key={unit.key} unit={unit} units={org.units} t={t} lng={lng} />
                ))}
            </ul>
          ) : (
            <p className="text-muted">{t('build.diagram.noUnits')}</p>
          )}
          {org.peers.length > 0 && (
            <p className="network-list-body">{t('build.diagram.list.peers', { lines: formatList(org.peers.map((p) => `${p.from} ↔ ${p.to}`), lng) })}</p>
          )}
        </section>
      ))}
      {outline.apps.map((app) => (
        <section key={app.key} className="network-list-section" data-list-app={app.key}>
          <h4 className="network-list-heading">{t('build.diagram.list.app', { name: app.name })}</h4>
          <ul>
            {app.entry && <li>{t('build.diagram.list.entry', { agent: app.entry })}</li>}
            {app.members.length > 0 && <li>{t('build.diagram.list.members', { agents: formatList(app.members, lng) })}</li>}
            {app.elsewhere.length > 0 && <li>{t('build.diagram.appElsewhere', { agents: formatList(app.elsewhere, lng) })}</li>}
            {app.calls.map((call) => (
              <li key={`${call.from}>${call.to}`} data-list-call={`${call.from}>${call.to}`}>
                {t(call.fanOut ? 'build.diagram.list.fanOutCall' : 'build.diagram.list.call', { from: call.from, to: call.to })}
              </li>
            ))}
          </ul>
        </section>
      ))}
      {outline.pipelines.map((pipeline) => (
        <section key={pipeline.key} className="network-list-section" data-list-pipeline={pipeline.key}>
          <h4 className="network-list-heading">{t('build.diagram.list.pipeline', { name: pipeline.name })}</h4>
          {pipeline.stages.length ? (
            <ol>
              {pipeline.stages.map((stage) => (
                <li key={stage.index} data-list-stage={stage.index}>
                  {stage.agent}
                  {stage.requiresReview && <span className="network-list-body">{` (${t('build.diagram.review')})`}</span>}
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-muted">{t('build.diagram.list.noStages')}</p>
          )}
        </section>
      ))}
      {outline.keepers.length > 0 && (
        <section className="network-list-section" data-list-keepers="">
          <h4 className="network-list-heading">{t('build.diagram.list.keepersHeading')}</h4>
          <ul>
            {outline.keepers.map((k) => (
              <li key={k.key}>{t('build.diagram.list.keeps', { keeper: k.name, agent: k.agent })}</li>
            ))}
          </ul>
        </section>
      )}
      {outline.agents.length > 0 && (
        <section className="network-list-section" data-list-agents="">
          <h4 className="network-list-heading">{t('build.diagram.groupTitle')}</h4>
          <ul>
            {outline.agents.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
