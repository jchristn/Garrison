import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import ActivityChart from '../components/ActivityChart';
import KpiCard from '../components/KpiCard';
import ExternalServicesCard from '../components/ExternalServicesCard';
import HomeAutonomyCard from '../components/HomeAutonomyCard';
import HomeEscalationsCard from '../components/HomeEscalationsCard';
import GrafanaLink from '../components/GrafanaLink';
import { useGrafana } from '../hooks/useServerInfo';
import { dashboardUrl } from '../utils/grafana';
import { Badge } from '../components/StatusBadge';
import { EmptyNote, EmptyState } from '../components/States';
import { SendIcon, BotIcon, FileCodeIcon, PlayIcon, ListIcon, CpuIcon, ChartIcon } from '../components/Icons';
import { RunStatus } from './runConfigs';
import { ControlNodeStatus, LeaderBadge, HeartbeatAge } from '../components/ControlNodeBadges';
import { isHeartbeatStale } from '../utils/controlNodes';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { ARCHITECT_AGENT_NAME, BUILT_IN_AGENT_NAMES, requestRangeToParams, nodeStatusTone } from '../utils/constants';
import { tenantAgentSummary } from '../utils/tours';
import { pathFor } from '../config/navConfig';
import { formatNumber, formatRelativeTime, formatTime } from '../i18n/formatters';
import { overviewKpis } from '../utils/overview';
import { tip } from '../components/Tooltip';
import { BlockedRunsBanner } from '../components/BlockedRun';
import { enumTip } from '../utils/tips';
import HomeLearnCard from '../components/tours/HomeLearnCard';
import DefaultPasswordNotice from '../components/DefaultPasswordNotice';
import { isMissingEndpoint } from '../utils/errors';

/** Why a node list could not be read: 'denied' (403), 'missing' (a server without the route), or 'failed'. */
function nodeListReason(e) {
  if (e?.status === 403) return 'denied';
  if (isMissingEndpoint(e)) return 'missing';
  return 'failed';
}

/** Build the overview from list endpoints when /overview is unavailable. */
async function fallbackOverview(apiClient, tenantId) {
  const settle = (p) => p.then((v) => v).catch(() => null);
  const [agents, deployments, runs, failures, nodes, controlNodes] = await Promise.all([
    settle(apiClient.listAgents(tenantId, { pageNumber: 1, pageSize: 1 })),
    settle(apiClient.listDeployments(tenantId, { pageNumber: 1, pageSize: 1 })),
    settle(apiClient.listRuns(tenantId, { pageNumber: 1, pageSize: 250 })),
    settle(apiClient.listRuns(tenantId, { pageNumber: 1, pageSize: 5, status: 'Failed' })),
    settle(apiClient.listNodes({ pageNumber: 1, pageSize: 250 })),
    settle(apiClient.listControlNodes({ pageNumber: 1, pageSize: 100 }))
  ]);
  const runsByStatus = {};
  for (const r of runs?.items || []) runsByStatus[r.status] = (runsByStatus[r.status] || 0) + 1;
  const nodesByStatus = {};
  for (const n of nodes?.items || []) nodesByStatus[n.status] = (nodesByStatus[n.status] || 0) + 1;
  const controlNodesByStatus = {};
  for (const n of controlNodes?.items || []) controlNodesByStatus[n.status] = (controlNodesByStatus[n.status] || 0) + 1;
  return {
    agents: agents?.totalCount ?? null,
    deployments: deployments?.totalCount ?? null,
    runsByStatus: runs ? runsByStatus : null,
    nodesByStatus: nodes ? nodesByStatus : null,
    nodes: nodes ? nodes.items || [] : null,
    controlNodesByStatus: controlNodes ? controlNodesByStatus : null,
    leaderNodeId: (controlNodes?.items || []).find((n) => n.isLeader)?.id || null,
    recentFailures: failures?.items || [],
    partial: [agents, deployments, runs, nodes].some((x) => x === null)
  };
}

/** Command center: KPIs, activity, control-plane and worker node health, recent failures, common workflows, external tools. */
export default function HomeView() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { apiClient } = useAuth();
  const { tenantId, setWizardOpen } = useApp();
  const [overview, setOverview] = useState(null);
  const [reqRange, setReqRange] = useState('day');
  const [reqSummary, setReqSummary] = useState(null);
  const [reqLoading, setReqLoading] = useState(false);
  const [loadedAt, setLoadedAt] = useState(null);
  const grafana = useGrafana();

  const loadOverview = useCallback(async () => {
    if (!apiClient) return;
    let data;
    // Control-plane replicas for the Nodes panel (P10.19). null when the server does not list them or the caller
    // may not read nodes; the panel then says so instead of showing an empty list.
    // UXP2-126: why a list is missing (denied, or a server without the route) is kept, so the panel can say which.
    let controlNodesReason = null;
    let nodesReason = null;
    const controlNodes = apiClient.listControlNodes({ pageNumber: 1, pageSize: 100 }).then(
      (r) => r.items || [],
      (e) => {
        controlNodesReason = nodeListReason(e);
        return null;
      }
    );
    try {
      data = await apiClient.getOverview(tenantId);
      if (!data?.nodes) {
        const nodes = await apiClient.listNodes({ pageNumber: 1, pageSize: 250 }).catch((e) => {
          nodesReason = nodeListReason(e);
          return null;
        });
        data = { ...data, nodes: nodes ? nodes.items || [] : null };
      }
    } catch {
      data = await fallbackOverview(apiClient, tenantId);
    }
    data = { ...data, controlNodes: await controlNodes, controlNodesReason, nodesReason };
    setOverview(data);
    setLoadedAt(new Date().toISOString());
  }, [apiClient, tenantId]);

  const loadRequests = useCallback(() => {
    if (!apiClient) return;
    setReqLoading(true);
    apiClient
      // UXP1-S018: the selected tenant's requests. Without tenantId a system administrator sees every tenant's.
      .getRequestHistorySummary({ ...requestRangeToParams(reqRange), tenantId })
      .then(setReqSummary)
      .catch(() => setReqSummary(null))
      .finally(() => setReqLoading(false));
  }, [apiClient, reqRange, tenantId]);

  useEffect(() => {
    loadOverview();
    const id = setInterval(loadOverview, 30000);
    return () => clearInterval(id);
  }, [loadOverview]);
  useEffect(loadRequests, [loadRequests]);

  const kpis = overviewKpis(overview);
  const val = (v) => (v === null || v === undefined ? '-' : formatNumber(v));
  // The seeded agent architect (AD7.6) does not make a tenant non-empty: with one agent, check whether it is that one.
  const [onlyArchitect, setOnlyArchitect] = useState(false);
  const agentCount = overview ? overview.agents : null;
  // UXP2-002: the first-run card also shows when the only agents are the ones the install made (the architect and the
  // bootstrap samples), since none of them is the tenant's own.
  const [noOwnAgents, setNoOwnAgents] = useState(false);
  useEffect(() => {
    if (!apiClient || agentCount === null || agentCount < 1 || agentCount > BUILT_IN_AGENT_NAMES.length) {
      setOnlyArchitect(false);
      setNoOwnAgents(false);
      return undefined;
    }
    let active = true;
    apiClient
      .listAgents(tenantId, { pageNumber: 1, pageSize: BUILT_IN_AGENT_NAMES.length + 1 })
      .then((r) => {
        if (!active) return;
        setOnlyArchitect(agentCount === 1 && (r.items || []).every((a) => a?.name === ARCHITECT_AGENT_NAME));
        setNoOwnAgents(!tenantAgentSummary(r).own);
      })
      .catch(() => {
        if (!active) return;
        setOnlyArchitect(false);
        setNoOwnAgents(false);
      });
    return () => {
      active = false;
    };
  }, [apiClient, tenantId, agentCount]);
  const noAgents = overview && (overview.agents === 0 || onlyArchitect || noOwnAgents);

  return (
    <div>
      <PageHeader
        hubKey="home"
        title={t('views.home.title')}
        subtitle={t('views.home.subtitle')}
        actions={loadedAt && <span className="text-muted">{t('views.home.lastLoaded', { time: formatTime(loadedAt, i18n.language, { timeStyle: 'medium' }) })}</span>}
      />

      <DefaultPasswordNotice />
      {overview?.partial && <div className="warning-banner">{t('views.home.partial')}</div>}
      <BlockedRunsBanner count={Number(overview?.blockedRuns) || 0} />
      {/* UXP1-S011: one first-run card. A tenant with no agents of its own gets setup as the one primary action, with the
          agent wizard and Learn beside it; the Learn card only shows once the tenant has agents. */}
      {noAgents ? (
        <div className="callout" data-testid="setup-callout">
          <div>
            <strong>{t('views.home.getStartedTitle')}</strong>
            <p className="text-muted">{t('views.home.getStartedBody')}</p>
          </div>
          <div className="flex gap-sm flex-wrap">
            <button type="button" className="button-ghost" onClick={() => navigate(pathFor('learn'))} data-testid="setup-callout-learn" {...tip(t('tips.tours.homeCardOpen'))}>
              {t('tours.homeCard.open')}
            </button>
            <button type="button" className="button-secondary" onClick={() => navigate(pathFor('agentWizard', 'new'))} data-testid="setup-callout-studio" {...tip(t('tips.views.home.openStudio'))}>
              {t('views.home.openStudio')}
            </button>
            <button type="button" className="button-primary" onClick={() => setWizardOpen(true)} data-testid="setup-callout-run" {...tip(t('tips.nav.setup'))}>
              {t('views.home.runSetup')}
            </button>
          </div>
        </div>
      ) : (
        <HomeLearnCard />
      )}

      <div className="kpi-grid" data-tour="kpis">
        {/* UXP1-S011: the built-in agent architect is not an agent of the tenant's own, so it does not count here. */}
        <KpiCard label={t('views.home.kpis.agents')} tip={t('tips.views.home.kpis.agents')} value={val(onlyArchitect ? 0 : kpis.agents)} note={onlyArchitect ? t('views.home.kpis.architectOnly') : undefined} onClick={() => navigate(pathFor('agents'))} testId="kpi-agents" />
        <KpiCard label={t('views.home.kpis.deployments')} tip={t('tips.views.home.kpis.deployments')} value={val(kpis.deployments)} onClick={() => navigate(pathFor('deployments'))} testId="kpi-deployments" />
        <KpiCard label={t('views.home.kpis.activeRuns')} tip={t('tips.views.home.kpis.activeRuns')} value={val(kpis.active)} onClick={() => navigate(pathFor('runs', null, { status: 'Running' }))} tone="info" testId="kpi-active" />
        <KpiCard label={t('views.home.kpis.queued')} tip={t('tips.views.home.kpis.queued')} value={val(kpis.queued)} onClick={() => navigate(pathFor('queue'))} testId="kpi-queued" />
        <KpiCard label={t('views.home.kpis.succeeded')} tip={t('tips.views.home.kpis.succeeded')} value={val(kpis.succeeded)} note={t('views.home.kpis.last24h')} onClick={() => navigate(pathFor('runs', null, { status: 'Succeeded' }))} tone="success" testId="kpi-succeeded" />
        <KpiCard
          label={t('views.home.kpis.failed')}
          tip={t('tips.views.home.kpis.failed')}
          value={val(kpis.failed)}
          note={kpis.timedOut ? t('views.home.kpis.last24hTimedOut', { count: kpis.timedOut }) : t('views.home.kpis.last24h')}
          onClick={() => navigate(pathFor('runs', null, { status: kpis.timedOut && kpis.failed === kpis.timedOut ? 'TimedOut' : 'Failed' }))}
          tone={kpis.failed ? 'danger' : undefined}
          testId="kpi-failed"
        />
        <KpiCard
          label={t('views.home.kpis.nodes')}
          tip={t('tips.views.home.kpis.nodes')}
          value={kpis.nodesTotal === null ? '-' : `${formatNumber(kpis.nodesReady)} / ${formatNumber(kpis.nodesTotal)}`}
          note={t('views.home.kpis.nodesNote')}
          onClick={() => navigate(pathFor('nodes'))}
          tone={kpis.nodesLost ? 'warning' : undefined}
          testId="kpi-nodes"
        />
        <KpiCard
          label={t('views.home.kpis.controlNodes')}
          tip={kpis.leaderNodeId ? t('tips.views.home.kpis.controlNodes', { leader: kpis.leaderNodeId }) : t('tips.views.home.kpis.controlNodesNoLeader')}
          value={kpis.controlTotal === null ? '-' : `${formatNumber(kpis.controlReady)} / ${formatNumber(kpis.controlTotal)}`}
          note={t('views.home.kpis.nodesNote')}
          onClick={() => navigate(pathFor('controlNodes'))}
          tone={kpis.controlTotal ? (kpis.controlReady === 0 ? 'danger' : kpis.leaderNodeId ? undefined : 'warning') : undefined}
          testId="kpi-control-nodes"
        />
      </div>
      {grafana && (
        <div className="grafana-links">
          <GrafanaLink href={dashboardUrl(grafana, 'overview')} label={t('views.home.kpisGrafana')} tipText={t('tips.views.home.kpisGrafana')} testId="kpis-grafana" />
        </div>
      )}

      <div className="home-chart">
        <ActivityChart
          summary={reqSummary}
          rangeId={reqRange}
          onRangeChange={setReqRange}
          onRefresh={loadRequests}
          loading={reqLoading}
          title={t('views.home.requestActivity')}
          onBucketClick={(b) => navigate(pathFor('requests', null, { fromUtc: b.bucketStartUtc, toUtc: b.bucketEndUtc }))}
        />
      </div>

      <div className="page-stack">
      <div className="home-grid">
        <section className="panel" aria-labelledby="nodes-title" data-testid="home-nodes">
          <h2 id="nodes-title" className="section-title">
            {t('views.home.nodesTitle')}
          </h2>
          <div className="node-section" data-testid="home-control-nodes">
            <div className="node-section-head">
              <h3 className="node-section-title">{t('views.home.controlPlaneSection')}</h3>
              <a href={pathFor('controlNodes')} className="button-ghost button-sm" {...tip(t('tips.views.home.openControlPlane'))} onClick={(e) => { e.preventDefault(); navigate(pathFor('controlNodes')); }}>
                {t('views.home.openControlPlane')}
              </a>
            </div>
            {!overview ? null : overview.controlNodes === null ? (
              <EmptyNote>{overview.controlNodesReason === 'denied' ? t('views.home.controlNodesDenied', { ready: val(kpis.controlReady), total: val(kpis.controlTotal) }) : overview.controlNodesReason === 'missing' ? t('views.home.controlNodesMissing') : t('views.home.controlNodesUnavailable')}</EmptyNote>
            ) : (overview?.controlNodes || []).length === 0 ? (
              <EmptyNote>{t('views.home.noControlNodes')}</EmptyNote>
            ) : (
              <ul className="node-list">
                {[...overview.controlNodes].sort((x, y) => Number(!!y.isLeader) - Number(!!x.isLeader) || String(x.name).localeCompare(String(y.name))).slice(0, 8).map((n) => (
                  <li key={n.id}>
                    <span className={`health-dot ${n.status === 'Ready' && !isHeartbeatStale(n) ? 'healthy' : n.status === 'Offline' ? 'unhealthy' : 'unknown'}`} aria-hidden="true" />
                    <strong>{n.name}</strong>
                    <ControlNodeStatus status={n.status} t={t} />
                    <LeaderBadge node={n} t={t} />
                    <span className="text-muted node-meta">
                      <HeartbeatAge node={n} t={t} lng={i18n.language} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="node-section" data-testid="home-worker-nodes">
            <div className="node-section-head">
              <h3 className="node-section-title">{t('views.home.workersSection')}</h3>
              <a href={pathFor('nodes')} className="button-ghost button-sm" {...tip(t('tips.views.home.openWorkers'))} onClick={(e) => { e.preventDefault(); navigate(pathFor('nodes')); }}>
                {t('views.home.openWorkers')}
              </a>
            </div>
            {!overview ? null : overview.nodes === null ? (
              <EmptyNote>{overview.nodesReason === 'denied' ? t('views.home.workerNodesDenied', { ready: val(kpis.nodesReady), total: val(kpis.nodesTotal) }) : t('views.home.workerNodesUnavailable', { ready: val(kpis.nodesReady), total: val(kpis.nodesTotal) })}</EmptyNote>
            ) : overview.nodes.length === 0 && kpis.nodesTotal ? (
              <EmptyNote>{t('views.home.workerNodesUnavailable', { ready: val(kpis.nodesReady), total: val(kpis.nodesTotal) })}</EmptyNote>
            ) : overview.nodes.length === 0 ? (
              <EmptyState title={t('views.home.noNodesTitle')} body={t('views.home.noNodesBody')} />
            ) : (
              <ul className="node-list">
                {(overview?.nodes || []).slice(0, 8).map((n) => (
                  <li key={n.id}>
                    <span className={`health-dot ${n.status === 'Ready' ? 'healthy' : n.status === 'Lost' || n.status === 'Offline' ? 'unhealthy' : 'unknown'}`} aria-hidden="true" />
                    <strong>{n.name}</strong>
                    <Badge tone={nodeStatusTone(n.status)} tip={enumTip(t, 'nodeStatus', n.status)}>{t(`enums.nodeStatus.${n.status}`, { defaultValue: n.status })}</Badge>
                    <span className="text-muted node-meta">
                      {t('views.home.nodeLoad', { active: n.activeRuns ?? 0, max: n.maxConcurrentRuns ?? 0 })}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="panel" aria-labelledby="failures-title">
          <h2 id="failures-title" className="section-title">
            {t('views.home.recentFailures')}
          </h2>
          {(overview?.recentFailures || []).length === 0 ? (
            <EmptyNote>{t('views.home.noFailures')}</EmptyNote>
          ) : (
            <ul className="plain-list failure-list">
              {overview.recentFailures.map((r) => (
                <li key={r.id}>
                  <a href={pathFor('runs', r.id)} {...tip(t('tips.views.home.openFailure'))} onClick={(e) => { e.preventDefault(); navigate(pathFor('runs', r.id)); }}>
                    <strong>{r.agentName}</strong>
                  </a>{' '}
                  <RunStatus status={r.status} t={t} /> <span className="text-muted">{r.outcome && t(`enums.runOutcome.${r.outcome}`, { defaultValue: r.outcome })}</span>{' '}
                  <span className="text-muted">{formatRelativeTime(r.createdUtc, i18n.language)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <HomeEscalationsCard />
      <HomeAutonomyCard />

      <section className="panel" aria-labelledby="cta-title">
        <h2 id="cta-title" className="section-title">
          {t('views.home.cta.title')}
        </h2>
        <div className="cta-grid">
          <button type="button" className="cta-card" onClick={() => navigate(pathFor('invoke'))} {...tip(t('tips.views.home.cta.invoke'))}>
            <SendIcon /> <span>{t('views.home.cta.invoke')}</span>
          </button>
          <button type="button" className="cta-card" onClick={() => navigate(pathFor('agents'))} {...tip(t('tips.views.home.cta.addAgent'))}>
            <BotIcon /> <span>{t('views.home.cta.addAgent')}</span>
          </button>
          <button type="button" className="cta-card" onClick={() => navigate(pathFor('manifests'))} {...tip(t('tips.views.home.cta.applyManifest'))}>
            <FileCodeIcon /> <span>{t('views.home.cta.applyManifest')}</span>
          </button>
          <button type="button" className="cta-card" onClick={() => navigate(pathFor('runs'))} {...tip(t('tips.views.home.cta.inspectRuns'))}>
            <ListIcon /> <span>{t('views.home.cta.inspectRuns')}</span>
          </button>
          <button type="button" className="cta-card" onClick={() => navigate(pathFor('nodes'))} {...tip(t('tips.views.home.cta.nodes'))}>
            <CpuIcon /> <span>{t('views.home.cta.nodes')}</span>
          </button>
          <button type="button" className="cta-card" onClick={() => navigate(pathFor('explorer'))} {...tip(t('tips.views.home.cta.apiExplorer'))}>
            <PlayIcon /> <span>{t('views.home.cta.apiExplorer')}</span>
          </button>
          <button type="button" className="cta-card" onClick={() => navigate(pathFor('analytics'))} {...tip(t('tips.views.home.cta.analytics'))}>
            <ChartIcon /> <span>{t('views.home.cta.analytics')}</span>
          </button>
        </div>
      </section>

      <ExternalServicesCard />
      </div>
    </div>
  );
}
