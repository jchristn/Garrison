import { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import RunTimeline from '../components/RunTimeline';
import ArtifactsView from './ArtifactsView';
import CodeBlock from '../components/CodeBlock';
import MarkdownView from '../components/MarkdownView';
import CopyableId from '../components/CopyableId';
import ConfirmModal from '../components/ConfirmModal';
import JsonViewerModal from '../components/JsonViewerModal';
import Tabs from '../components/Tabs';
import { LoadingState, ErrorBanner, EmptyNote, EmptyState } from '../components/States';
import { StopIcon, RetryIcon, CodeIcon } from '../components/Icons';
import { RunStatus, TurnSession } from './runConfigs';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { TERMINAL_RUN_STATUSES, ENUMS } from '../utils/constants';
import { pathFor, TAB_PARAM } from '../config/navConfig';
import { errorMessage } from '../utils/errors';
import { loadCallerPermissions } from '../utils/apps';
import { deniedProps, permissionDenied } from '../utils/permissions';
import { formatDateTime, formatNumber } from '../i18n/formatters';
import { runTelemetry, formatMs, formatUsd } from '../utils/telemetry';
import RunTelemetryPanel from '../components/RunTelemetryPanel';
import ExportMenu from '../components/ExportMenu';
import TranscriptExportMenu from '../components/TranscriptExportMenu';
import { exportFileName, toCsv } from '../utils/exporters';
import { tip } from '../components/Tooltip';
import { BlockedBadge, BlockedRunNotice } from '../components/BlockedRun';
import { enumTip } from '../utils/tips';
import NamedId from '../components/NamedId';
import { translateServerText } from '../utils/serverText';
import { enumLabel } from '../utils/enums';
import GrafanaLink from '../components/GrafanaLink';
import { useGrafana } from '../hooks/useServerInfo';
import { traceUrl, logsUrl } from '../utils/grafana';
import RunGuardNotice from '../components/RunGuardNotice';
import { guardOutcome } from '../utils/runGuards';
import RunApprovals from '../components/RunApprovals';
import ApprovalDecideModal from '../components/ApprovalDecideModal';
import { AwaitingApprovalBadge } from '../components/ApprovalBadges';
import { errorDetail } from '../utils/errors';
import RunChildrenTree from '../components/RunChildrenTree';
import { jsonToText } from '../utils/jsonFields';
import RunTrailPanel from '../components/trail/RunTrailPanel';
import { resultSegments } from '../utils/runResult';
import StudioLink from '../components/studio/StudioLink';
import RunCaller from '../components/RunCaller';
import { callerEvalRunId, evalRunLabel } from '../utils/runCaller';

/** Run outcomes that are not failures: nothing happened yet, it succeeded, or someone cancelled it. */
const NOT_FAILED_OUTCOMES = ['None', 'Succeeded', 'Cancelled'];

/** True when a finished run failed, by its status or its outcome. Guard outcomes have their own notice. */
function runHasFailed(run) {
  if (!run || guardOutcome(run)) return false;
  if (['Failed', 'TimedOut'].includes(run.status)) return true;
  return TERMINAL_RUN_STATUSES.includes(run.status) && !!run.outcome && !NOT_FAILED_OUTCOMES.includes(run.outcome);
}

/** The last event of a type in a transcript, or null. */
function lastEvent(events, type) {
  for (let i = events.length - 1; i >= 0; i -= 1) if (events[i]?.eventType === type) return events[i];
  return null;
}

/**
 * Why a run failed (UXP1-S006), near the top of the page: the outcome and what it means, the last Error event of the
 * transcript (or the error the server recorded), how the harness exited, whether stderr holds anything, and the next
 * steps (the error in the transcript, Stderr, the deployment). Everything shown comes from the run and its events.
 */
function RunFailureSummary({ run, events, t, onShowError, onShowStderr, navigate, deploymentDenied }) {
  const outcome = run.outcome && run.outcome !== 'None' ? run.outcome : null;
  const error = lastEvent(events, 'Error');
  const exited = [...events].reverse().find((e) => e?.code === 'HarnessExited') || null;
  const stderr = (run.stderrTail || '').trim();
  const stderrLines = stderr ? stderr.split('\n').length : 0;
  // UXP2-120: a reader who may not read deployments gets no link to a list that would refuse them.
  const deploymentHref = run.deploymentId && !deploymentDenied ? pathFor('deployments', null, { search: run.deploymentName || run.deploymentId }) : null;
  return (
    <section className="run-failure" role="region" aria-labelledby="run-failure-title" data-testid="run-failure">
      <h2 id="run-failure-title" className="run-failure-title">
        {outcome ? t('views.runDetail.failure.titleOutcome', { outcome: enumLabel(t, 'runOutcome', outcome) }) : t('views.runDetail.failure.title')}
      </h2>
      {outcome && <p className="run-failure-meaning" data-testid="run-failure-meaning">{enumTip(t, 'runOutcome', outcome)}</p>}
      {error?.text ? (
        <div className="run-failure-error">
          <div className="run-failure-label" {...tip(t('tips.views.runDetail.failure.errorEvent'))}>
            {t('views.runDetail.failure.errorEvent', { sequence: error.sequence })}
          </div>
          <pre data-testid="run-failure-error">{translateServerText(t, error.text)}</pre>
        </div>
      ) : run.errorMessage ? (
        <div className="run-failure-error">
          <div className="run-failure-label" {...tip(t('tips.views.runDetail.failure.serverError'))}>
            {t('views.runDetail.failure.serverError')}
          </div>
          <pre data-testid="run-failure-error">{translateServerText(t, run.errorMessage)}</pre>
        </div>
      ) : (
        <p className="text-muted" data-testid="run-failure-no-error">{t('views.runDetail.failure.noError')}</p>
      )}
      <ul className="run-failure-facts">
        {exited?.text && <li data-testid="run-failure-exit">{translateServerText(t, exited.text)}</li>}
        {!exited && run.exitCode != null && <li data-testid="run-failure-exit">{t('views.runDetail.failure.exitCode', { code: run.exitCode })}</li>}
        <li data-testid="run-failure-stderr">{stderrLines ? t('views.runDetail.failure.stderrLines', { count: stderrLines }) : t('views.runDetail.failure.noStderr')}</li>
      </ul>
      <div className="run-failure-actions">
        {error && (
          <button type="button" className="button-secondary button-sm" onClick={onShowError} data-testid="run-failure-show-error" {...tip(t('tips.views.runDetail.failure.showError'))}>
            {t('views.runDetail.failure.showError')}
          </button>
        )}
        {stderrLines > 0 && (
          <button type="button" className="button-secondary button-sm" onClick={onShowStderr} data-testid="run-failure-show-stderr" {...tip(t('tips.views.runDetail.failure.showStderr'))}>
            {t('views.runDetail.failure.showStderr')}
          </button>
        )}
        {deploymentHref && (
          <a
            href={deploymentHref}
            className="button-secondary button-sm"
            data-testid="run-failure-deployment"
            {...tip(t('tips.views.runDetail.failure.openDeployment'))}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              navigate(deploymentHref);
            }}
          >
            {t('views.runDetail.failure.openDeployment')}
          </a>
        )}
      </div>
    </section>
  );
}

/**
 * The Result tab's text (UXP1-V037). A result that is or carries JSON shows the JSON pretty-printed in mono blocks
 * between the prose lines, with a switch to the raw text; any other result keeps the Markdown view.
 */
function RunResult({ text, emptyText, t }) {
  const segments = resultSegments(text);
  const [raw, setRaw] = useState(false);
  if (!segments) return <MarkdownView text={text} rawToggle testId="run-result" emptyText={emptyText} />;
  return (
    <div className="run-result-json" data-testid="run-result" data-format="json">
      <div className="run-result-toolbar">
        <button type="button" className="button-secondary button-sm" aria-pressed={raw} onClick={() => setRaw((v) => !v)} data-testid="run-result-raw-toggle" {...tip(t('tips.views.runDetail.resultRaw'))}>
          {raw ? t('views.runDetail.resultFormatted') : t('views.runDetail.resultRaw')}
        </button>
      </div>
      {raw ? (
        <CodeBlock value={text} wrap />
      ) : (
        segments.map((seg, i) =>
          seg.type === 'json' ? (
            <CodeBlock key={i} value={seg.text} prettyJson />
          ) : (
            <p key={i} className="run-result-prose">
              {seg.text}
            </p>
          )
        )
      )}
    </div>
  );
}

/** Where the telemetry disclosure remembers whether it is open (UXP1-V010). */
const TELEMETRY_OPEN_KEY = 'garrison.runDetail.telemetryOpen';

function readTelemetryOpen() {
  try {
    return window.localStorage.getItem(TELEMETRY_OPEN_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Tabs of the page; `?tab=children&group={fanOutGroupId}` opens the run tree at one fan-out group (AD5.8), and
 * `?tab=trail&step={nodeId}` opens the activity trail with one step selected (LP2.7).
 */
const TAB_KEYS = ['artifacts', 'transcript', 'result', 'input', 'stderr', 'children', 'approvals', 'trail'];

function Detail({ label, tip: tipText, children }) {
  return (
    <div className="detail-item">
      <div className="detail-item-label" {...tip(tipText)}>
        {label}
      </div>
      <div className="detail-item-value">{children ?? '-'}</div>
    </div>
  );
}

/** The template versions a run was compiled with (M1-23), each linking to its template's page. */
function TemplateVersionLinks({ versions, t, navigate, list = false }) {
  const links = versions.map((v) => (
    <a
      key={`${v.templateId}-${v.version}`}
      href={pathFor('promptTemplates', v.templateId)}
      data-testid="run-template-link"
      {...tip(t('tips.views.runDetail.openTemplate', { name: v.templateName || v.templateId, version: v.version }))}
      onClick={(e) => {
        e.preventDefault();
        navigate(pathFor('promptTemplates', v.templateId));
      }}
    >
      <code>{v.templateName || v.templateId}</code> v{v.version}
    </a>
  ));
  if (list) return <ul className="plain-list">{links.map((l) => <li key={l.key}>{l}</li>)}</ul>;
  return <span className="template-version-links">{links}</span>;
}

/** The message ID a message-woken run names as its caller (`message:amg_...`), or null. */
function callerMessageId(run) {
  const name = run?.callerName || '';
  return name.startsWith('message:') ? name.slice(8) : null;
}

/** Run detail: live transcript (SSE with polling fallback), outcome, result, stderr, children, cancel and retry. */
export default function RunDetailView({ recordId }) {
  const { t, i18n } = useTranslation();
  const { apiClient, principal } = useAuth();
  const { tenantId } = useApp();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [callerPermissions, setCallerPermissions] = useState(null);
  // A step link (?step=) opens the Trail tab even when the link lost its ?tab= (UXP2-006).
  const requestedTab = searchParams.get(TAB_PARAM) || (searchParams.get('step') ? 'trail' : null);
  const highlightGroup = searchParams.get('group');
  const [run, setRun] = useState(null);
  const [events, setEvents] = useState([]);
  const [children, setChildren] = useState([]);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState(TAB_KEYS.includes(requestedTab) ? requestedTab : 'transcript');
  const [filter, setFilter] = useState('all');
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [jsonOpen, setJsonOpen] = useState(false);
  const [live, setLive] = useState(false);
  const [deployment, setDeployment] = useState(null);
  const [agentState, setAgentState] = useState(null);
  const [approvals, setApprovals] = useState([]);
  const [approvalsLoading, setApprovalsLoading] = useState(false);
  const [approvalsError, setApprovalsError] = useState(null);
  const [deciding, setDeciding] = useState(null);
  const [related, setRelated] = useState({});
  const lastSeq = useRef(0);
  const grafana = useGrafana();
  const [telemetryOpen, setTelemetryOpen] = useState(readTelemetryOpen);
  const tabsRef = useRef(null);
  const scrolledToTab = useRef(false);
  // The tab the page was opened on, for the one-time scroll below; later tab changes write the URL but do not scroll.
  const openedOnTab = useRef(requestedTab);

  const loadRun = useCallback(() => {
    if (!apiClient || !recordId) return Promise.resolve(null);
    return apiClient
      .getRun(tenantId, recordId)
      .then((r) => {
        setRun(r);
        setError(null);
        return r;
      })
      .catch((e) => {
        setError(e);
        return null;
      });
  }, [apiClient, tenantId, recordId]);

  const appendEvents = useCallback((incoming) => {
    const list = (Array.isArray(incoming) ? incoming : [incoming]).filter((e) => e && typeof e === 'object' && e.sequence > lastSeq.current);
    if (list.length === 0) return;
    lastSeq.current = Math.max(lastSeq.current, ...list.map((e) => e.sequence));
    setEvents((prev) => [...prev, ...list].sort((a, b) => a.sequence - b.sequence));
  }, []);

  const pollEvents = useCallback(async () => {
    if (!apiClient || !recordId) return;
    try {
      // Page through every stored event; long runs can have more than one page.
      for (let page = 0; page < 200; page += 1) {
        const r = await apiClient.listRunEvents(tenantId, recordId, lastSeq.current, 500);
        appendEvents(r.items || []);
        if (!r.hasMore || !(r.items || []).length) break;
      }
    } catch {
      // Polling is best-effort; the next poll or the live stream catches up.
    }
  }, [apiClient, tenantId, recordId, appendEvents]);

  useEffect(() => {
    lastSeq.current = 0;
    setEvents([]);
    loadRun();
    pollEvents();
    apiClient
      ?.listRunChildren(tenantId, recordId)
      .then((r) => setChildren(r.items || []))
      .catch(() => setChildren([]));
  }, [apiClient, tenantId, recordId, loadRun, pollEvents]);

  // A link with ?tab= (a member run's link to its fan-out group) opens that tab, also when the page is already shown.
  useEffect(() => {
    if (TAB_KEYS.includes(requestedTab)) setTab(requestedTab);
  }, [requestedTab, recordId]);

  const terminal = run && TERMINAL_RUN_STATUSES.includes(run.status);

  // A link that names a tab (?tab=trail, a tour step) brings the tab bar to the top of the screen once, so the chosen
  // tab's content starts on the first screen (UXP1-V010).
  const runLoaded = !!run;
  useEffect(() => {
    const opened = openedOnTab.current;
    if (!runLoaded || scrolledToTab.current || !opened || opened === 'transcript' || !TAB_KEYS.includes(opened)) return;
    scrolledToTab.current = true;
    const el = tabsRef.current;
    if (el && typeof el.scrollIntoView === 'function') requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  }, [runLoaded]);

  // Choosing a tab writes it to the URL (UXP2-006), so a reload or a copied link opens the same tab; leaving the trail
  // drops its step, and leaving the run tree drops its group. Choosing Trail brings the tab bar to the top of the
  // screen, so the trail itself is on the first screen and not below the run summary (UXP2-008).
  const chooseTab = useCallback(
    (id) => {
      setTab(id);
      const next = new URLSearchParams(searchParams);
      if (id === 'transcript') next.delete(TAB_PARAM);
      else next.set(TAB_PARAM, id);
      if (id !== 'trail') next.delete('step');
      if (id !== 'children') next.delete('group');
      if (next.toString() !== searchParams.toString()) setSearchParams(next, { replace: true });
      if (id === 'trail') {
        const el = tabsRef.current;
        if (el && typeof el.scrollIntoView === 'function') requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
      }
    },
    [searchParams, setSearchParams]
  );

  // Permission approvals of this run (P12.3), reloaded whenever the run's pending count or status changes.
  const loadApprovals = useCallback(() => {
    if (!apiClient || !recordId) return;
    setApprovalsLoading(true);
    apiClient
      .listApprovals(tenantId, { runId: recordId, pageNumber: 1, pageSize: 100 })
      .then((r) => {
        setApprovals(r.items || []);
        setApprovalsError(null);
      })
      .catch((e) => setApprovalsError(`${errorMessage(t, e)} ${errorDetail(t, e)}`.trim()))
      .finally(() => setApprovalsLoading(false));
  }, [apiClient, tenantId, recordId, t]);
  const pendingApprovals = run?.pendingApprovals ?? 0;
  const runStatus = run?.status;
  useEffect(() => {
    if (runStatus) loadApprovals();
  }, [loadApprovals, pendingApprovals, runStatus]);

  // Names for the deployment and agent (M1-20), and whether the agent still exists so Retry can explain itself (M1-22).
  const deploymentId = run?.deploymentId;
  const agentId = run?.agentId;
  useEffect(() => {
    if (!apiClient || !deploymentId) return;
    apiClient
      .getDeployment(tenantId, deploymentId)
      .then((d) => setDeployment({ name: d?.name, deleted: false, harnessProfileId: d?.harnessProfileId || null }))
      .catch((e) => setDeployment({ name: null, deleted: e?.status === 404, denied: e?.status === 403 }));
  }, [apiClient, tenantId, deploymentId]);
  // The connection (harness profile) the run's deployment uses, so the Harness field names it: a fake-harness run reads
  // "builtin/fake", not only its harness type "Generic" (UXP2-012). The type alone shows when the read fails.
  const harnessProfileId = deployment?.harnessProfileId || null;
  useEffect(() => {
    if (!apiClient || !harnessProfileId || typeof apiClient.getHarnessProfile !== 'function') return;
    apiClient
      .getHarnessProfile(tenantId, harnessProfileId)
      .then((h) => setRelated((prev) => ({ ...prev, harnessProfileName: h?.name || null })))
      .catch(() => {});
  }, [apiClient, tenantId, harnessProfileId]);
  // UXP2-120: Retry needs Create on Run. A reader without it sees the button disabled with the permission named.
  useEffect(() => {
    let live = true;
    loadCallerPermissions(apiClient, tenantId, principal).then((p) => live && setCallerPermissions(p));
    return () => {
      live = false;
    };
  }, [apiClient, tenantId, principal]);
  const retryDenied = permissionDenied(t, callerPermissions, 'Run', 'Create', { resourceId: recordId });
  useEffect(() => {
    if (!apiClient || !agentId) return;
    apiClient
      .getAgent(tenantId, agentId)
      .then((a) => setAgentState({ exists: true, name: a?.name }))
      .catch((e) => setAgentState({ exists: e?.status !== 404 }));
  }, [apiClient, tenantId, agentId]);
  // Names of the keeper, the waking message, and the shadow trial (UXP1-S004): one read each, the ID when it fails.
  const mandateId = run?.mandateId;
  const messageId = callerMessageId(run);
  const shadowTrialId = run?.shadowTrialId;
  useEffect(() => {
    if (!apiClient || !mandateId) return;
    apiClient
      .getMandate(tenantId, mandateId)
      .then((m) => setRelated((prev) => ({ ...prev, keeperName: m?.name || null })))
      .catch(() => {});
  }, [apiClient, tenantId, mandateId]);
  useEffect(() => {
    if (!apiClient || !messageId) return;
    apiClient
      .getMessage(tenantId, messageId)
      .then((m) => setRelated((prev) => ({ ...prev, message: m || null })))
      .catch(() => {});
  }, [apiClient, tenantId, messageId]);
  // UXP2-202: an eval case names its eval run as the caller; its set and version make the caller readable.
  const evalRunId = callerEvalRunId(run);
  useEffect(() => {
    if (!apiClient || !evalRunId || typeof apiClient.getEvalRun !== 'function') return;
    apiClient
      .getEvalRun(tenantId, evalRunId)
      .then((x) => setRelated((prev) => ({ ...prev, evalRun: x || null })))
      .catch(() => {});
  }, [apiClient, tenantId, evalRunId]);
  useEffect(() => {
    if (!apiClient || !shadowTrialId || typeof apiClient.getShadowTrial !== 'function') return;
    apiClient
      .getShadowTrial(tenantId, shadowTrialId)
      .then((x) => setRelated((prev) => ({ ...prev, shadowTrialName: x?.name || null })))
      .catch(() => {});
  }, [apiClient, tenantId, shadowTrialId]);
  const agentMissing = agentState?.exists === false;
  // The server refuses to retry a run whose agent or deployment was deleted (409 AgentDeleted, DeploymentDeleted).
  const retryBlocked = agentMissing ? t('views.runDetail.agentDeleted', { agent: run?.agentName }) : deployment?.deleted ? t('views.runDetail.deploymentDeleted', { agent: run?.agentName }) : null;

  // Live stream while the run is active; fall back to polling when SSE is unavailable.
  useEffect(() => {
    if (!apiClient || !run || terminal) return undefined;
    let fallback = null;
    const controller = apiClient.streamRunEvents(
      tenantId,
      recordId,
      lastSeq.current,
      (data) => {
        setLive(true);
        appendEvents(data);
      },
      () => {
        setLive(false);
        fallback = setInterval(() => {
          pollEvents();
          loadRun();
        }, 2000);
      }
    );
    const statusTimer = setInterval(loadRun, 3000);
    return () => {
      controller.abort();
      clearInterval(statusTimer);
      if (fallback) clearInterval(fallback);
      setLive(false);
    };
  }, [apiClient, tenantId, recordId, run?.status, terminal, appendEvents, pollEvents, loadRun]); // eslint-disable-line react-hooks/exhaustive-deps

  const cancel = async () => {
    try {
      await apiClient.cancelRun(tenantId, recordId);
      addToast({ type: 'success', message: t('resources.runs.toasts.cancelRequested') });
      setConfirmCancel(false);
      loadRun();
    } catch (e) {
      addToast({ type: 'error', message: errorMessage(t, e) });
      setConfirmCancel(false);
    }
  };

  const retry = async () => {
    if (retryBlocked || retryDenied) return;
    try {
      const next = await apiClient.retryRun(tenantId, recordId);
      addToast({ type: 'success', message: t('resources.runs.toasts.retried') });
      if (next?.id) navigate(pathFor('runs', next.id));
    } catch (e) {
      addToast({ type: 'error', message: `${errorMessage(t, e)} ${errorDetail(t, e)}`.trim() });
    }
  };

  if (error && !run) {
    return (
      <div>
        <PageHeader title={t('views.runDetail.title')} />
        <ErrorBanner message={errorMessage(t, error)} onRetry={loadRun} />
        <EmptyState title={t('views.runDetail.notFoundTitle')} body={t('views.runDetail.notFoundBody')} />
      </div>
    );
  }
  if (!run) return <LoadingState />;
  const tel = runTelemetry(run);
  const na = t('common.generic.notAvailable');
  const deploymentName = run.deploymentName || deployment?.name || null;
  // The header names the agent as a link (UXP1-S004); the sentence around the name comes from the catalog.
  const titleText = t('views.runDetail.titleWithAgent', { agent: run.agentName });
  const titleParts = t('views.runDetail.titleWithAgent', { agent: '\u0000' }).split('\u0000');
  const title =
    run.agentId && titleParts.length === 2 ? (
      <>
        {titleParts[0]}
        <StudioLink to={pathFor('agents', run.agentId)} testId="run-agent-link" className="page-header-title-link" tipText={t('tips.links.openAgent')}>
          {run.agentName || run.agentId}
        </StudioLink>
        {titleParts[1]}
      </>
    ) : (
      titleText
    );

  return (
    <div>
      <PageHeader
        tour="run-header"
        title={title}
        documentTitle={titleText}
        subtitle={
          <span className="inline-meta">
            <CopyableId value={run.id} max={40} /> <RunStatus status={run.status} t={t} /> <BlockedBadge run={run} t={t} /> <AwaitingApprovalBadge run={run} t={t} /> {live && <span className="pill pill-info" {...tip(t('tips.views.runDetail.live'))}>{t('topbar.live')}</span>}
          </span>
        }
        actions={
          <>
            <GrafanaLink size="md" href={traceUrl(grafana, run)} label={t('views.runDetail.viewTrace')} tipText={t('tips.views.runDetail.viewTrace')} testId="run-view-trace" />
            <GrafanaLink size="md" href={logsUrl(grafana, run)} label={t('views.runDetail.viewLogs')} tipText={t('tips.views.runDetail.viewLogs')} testId="run-view-logs" />
            <button type="button" className="button-secondary" onClick={() => setJsonOpen(true)} {...tip(t('tips.views.runDetail.viewJson'))}>
              <CodeIcon /> {t('common.actions.viewJson')}
            </button>
            <TranscriptExportMenu id={run.id} load={(format, thinking) => apiClient.runTranscript(tenantId, run.id, format, thinking)} testId="run-transcript-export" />
            {!terminal && (
              <button type="button" className="button-danger" onClick={() => setConfirmCancel(true)} {...tip(t('tips.resources.runs.actions.cancel'))}>
                <StopIcon size={14} /> {t('resources.runs.actions.cancel')}
              </button>
            )}
            {terminal && (
              <button type="button" className="button-secondary" onClick={retry} disabled={!!retryBlocked} data-testid="run-retry" {...deniedProps(!retryBlocked && retryDenied)} {...tip(retryBlocked || retryDenied || t('tips.resources.runs.actions.retry'))}>
                <RetryIcon size={14} /> {t('resources.runs.actions.retry')}
              </button>
            )}
          </>
        }
      />

      <BlockedRunNotice run={run} />
      {/* UXP2-K07: a trusted run on the Process executor is how a fake-harness run normally works, so the note is neutral
          there; it stays a warning for any run not marked trusted. */}
      {run.executor === 'Process' && (
        <div className={(run.trustLevel || 'Trusted') === 'Trusted' ? 'info-banner' : 'warning-banner'} role="status" data-testid="process-trusted-only">
          {t('processSecurity.trustedOnly')}
        </div>
      )}
      {run.awaitingApproval && (
        <div className="warning-banner" role="status" data-testid="awaiting-approval">
          <span>{t('views.runDetail.awaitingApproval', { count: run.pendingApprovals || 1 })}</span>
          <button type="button" className="button-secondary button-sm" onClick={() => chooseTab('approvals')} {...tip(t('tips.views.runDetail.reviewApprovals'))}>
            {t('views.runDetail.reviewApprovals')}
          </button>
        </div>
      )}
      <RunGuardNotice run={run} detailed deploymentName={run.deploymentName || deployment?.name || null} />
      {retryBlocked && terminal && (
        <div className="info-banner" role="note" data-testid="agent-deleted">
          {retryBlocked}
        </div>
      )}

      {runHasFailed(run) && (
        <RunFailureSummary
          run={run}
          events={events}
          t={t}
          navigate={navigate}
          deploymentDenied={!!deployment?.denied}
          onShowError={() => {
            setFilter('Error');
            chooseTab('transcript');
            requestAnimationFrame(() => tabsRef.current?.scrollIntoView?.({ block: 'start' }));
          }}
          onShowStderr={() => {
            chooseTab('stderr');
            requestAnimationFrame(() => tabsRef.current?.scrollIntoView?.({ block: 'start' }));
          }}
        />
      )}

      <div className="panel detail-grid run-summary">
        <Detail label={t('resources.runs.columns.outcome')} tip={t('tips.resources.runs.outcome')}>
          {run.outcome && run.outcome !== 'None' ? <span {...tip(enumTip(t, 'runOutcome', run.outcome))}>{t(`enums.runOutcome.${run.outcome}`, { defaultValue: run.outcome })}</span> : '-'}
        </Detail>
        <Detail label={t('resources.runs.columns.harnessType')} tip={t('tips.resources.runs.harnessType')}>
          {related.harnessProfileName ? (
            <span className="inline-meta" data-testid="run-harness">
              <span>{related.harnessProfileName}</span>
              <span className="text-muted" {...tip(enumTip(t, 'harnessType', run.harnessType))}>
                {enumLabel(t, 'harnessType', run.harnessType)}
              </span>
            </span>
          ) : (
            <span data-testid="run-harness">{enumLabel(t, 'harnessType', run.harnessType)}</span>
          )}
        </Detail>
        {/* UXP2-K07: where the run ran, so a pod-per-run (KubernetesJob) run says so, not only the Process warning. */}
        <Detail label={t('resources.deployments.columns.executor')} tip={t('tips.views.runDetail.executor')}>
          <span data-testid="run-executor" {...tip(enumTip(t, 'runExecutor', run.executor || 'Process'))}>
            {enumLabel(t, 'runExecutor', run.executor || 'Process')}
          </span>
        </Detail>
        <Detail label={t('views.runDetail.trustLevel')} tip={t('tips.views.runDetail.trustLevel')}>
          <span data-testid="run-trust-level">{enumLabel(t, 'trustLevel', run.trustLevel || 'Trusted')}</span>
        </Detail>
        <Detail label={t('views.runDetail.effectPolicy')} tip={t('tips.views.runDetail.effectPolicy')}>
          <span data-testid="run-effect-policy" {...tip(enumTip(t, 'effectPolicy', run.effectPolicy || 'AtMostOnce'))}>{enumLabel(t, 'effectPolicy', run.effectPolicy || 'AtMostOnce')}</span>
        </Detail>
        <Detail label={t('resources.runs.columns.leaseNodeName')} tip={t('tips.resources.runs.leaseNodeName')}>
          {run.leaseNodeName ? (
            <StudioLink to={pathFor('nodes', null, { search: run.leaseNodeName })} testId="run-node-link" tipText={t('tips.links.openNode')}>
              {run.leaseNodeName}
            </StudioLink>
          ) : null}
        </Detail>
        <Detail label={t('views.runDetail.deployment')} tip={t('tips.views.runDetail.deployment')}>
          {run.deploymentId ? (
            deploymentName && !deployment?.deleted && !deployment?.denied ? (
              <StudioLink to={pathFor('deployments', null, { search: deploymentName })} testId="run-deployment-link" tipText={t('tips.links.openDeployment')}>
                {deploymentName}
              </StudioLink>
            ) : (
              <NamedId id={run.deploymentId} name={deploymentName || (deployment?.deleted ? run.deploymentId : null)} deleted={!!deployment?.deleted} />
            )
          ) : (
            '-'
          )}
        </Detail>
        <Detail label={t('views.runDetail.templatesUsed')} tip={t('tips.views.runDetail.templatesUsed')}>
          {(run.templateVersions || []).length ? (
            // A count that opens to the list, so a long list of template names does not push the tabs down (UXP1-V010).
            <details className="run-templates" data-testid="run-templates">
              <summary {...tip(t('tips.views.runDetail.templatesCount'))}>{t('views.runDetail.templatesCount', { count: run.templateVersions.length })}</summary>
              <TemplateVersionLinks versions={run.templateVersions} t={t} navigate={navigate} list />
            </details>
          ) : (
            '-'
          )}
        </Detail>
        <Detail label={t('views.runDetail.model')} tip={t('tips.views.runDetail.model')}>{run.servedModel || '-'}</Detail>
        {/* UXP2-010, UXP2-K08: one duration figure says what it spans: the harness's running time and the whole time
            from queued to finished, which includes waiting for a worker and starting a process or pod. */}
        <Detail label={t('views.runDetail.runTime')} tip={t('tips.views.runDetail.runTime')}>
          <span data-testid="run-time">
            {tel.totalMs !== null && tel.totalMs !== undefined && tel.executionMs !== null && tel.executionMs !== undefined
              ? t('views.runDetail.runTimeValue', { running: formatMs(tel.executionMs, i18n.language, na), total: formatMs(tel.totalMs, i18n.language, na) })
              : formatMs(tel.executionMs ?? tel.totalMs, i18n.language, na)}
          </span>
        </Detail>
        <Detail label={t('views.runDetail.tokensLabel')} tip={t('tips.views.runDetail.tokens')}>{t('views.runDetail.tokens', { input: formatNumber(run.inputTokens || 0), output: formatNumber(run.outputTokens || 0) })}</Detail>
        <Detail label={t('resources.runs.columns.costUsd')} tip={t('tips.telemetry.costUsd')}>{`${formatUsd(tel.costUsd, i18n.language, na)}${tel.costUsd !== null && run.costEstimated ? ` (${t('views.runDetail.estimated')})` : ''}`}</Detail>
        <Detail label={t('views.runDetail.caller')} tip={t('tips.views.runDetail.caller')}>
          <RunCaller run={run} message={related.message} keeperName={related.keeperName} evalRunLabel={evalRunLabel(t, related.evalRun)} />
        </Detail>
        <Detail label={t('resources.runs.columns.depth')} tip={t('tips.resources.runs.depth')}>{run.depth ?? 0}</Detail>
        <Detail label={t('views.runDetail.parent')} tip={t('tips.views.runDetail.parent')}>
          {run.parentRunId ? (
            <a
              href={pathFor('runs', run.parentRunId)}
              {...tip(t('tips.views.runDetail.openParent'))}
              onClick={(e) => {
                e.preventDefault();
                navigate(pathFor('runs', run.parentRunId));
              }}
            >
              {run.parentRunId}
            </a>
          ) : (
            '-'
          )}
        </Detail>
        {run.fanOutGroupId && (
          <Detail label={t('views.runDetail.fanOutGroup')} tip={t('tips.views.runDetail.fanOutGroup')}>
            {run.parentRunId ? (
              <a
                href={pathFor('runs', run.parentRunId, { tab: 'children', group: run.fanOutGroupId })}
                data-testid="run-fan-out-link"
                {...tip(t('tips.views.runDetail.openFanOutGroup'))}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(pathFor('runs', run.parentRunId, { tab: 'children', group: run.fanOutGroupId }));
                }}
              >
                <code>{run.fanOutGroupId}</code>
              </a>
            ) : (
              <CopyableId value={run.fanOutGroupId} max={40} />
            )}
          </Detail>
        )}
        {run.conversationId && (
          <>
            <Detail label={t('views.runDetail.conversation')} tip={t('tips.views.runDetail.conversation')}>
              <span className="inline-meta">
                <a
                  href={pathFor('conversations', run.conversationId)}
                  data-testid="run-conversation-link"
                  {...tip(t('tips.views.runDetail.openConversation'))}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(pathFor('conversations', run.conversationId));
                  }}
                >
                  <code>{run.conversationId}</code>
                </a>
                <span className="text-muted">{t('resources.runs.turn', { turn: formatNumber(run.conversationTurn ?? 0) })}</span>
              </span>
            </Detail>
            <Detail label={t('views.runDetail.conversationSession')} tip={t('tips.views.runDetail.conversationSession')}>
              <TurnSession run={run} t={t} />
            </Detail>
            {run.resumeSessionId && (
              <Detail label={t('views.runDetail.resumeSessionId')} tip={t('tips.views.runDetail.resumeSessionId')}>
                <CopyableId value={run.resumeSessionId} max={40} />
              </Detail>
            )}
            {run.affinityNodeId && (
              <Detail label={t('views.runDetail.affinityNode')} tip={t('tips.views.runDetail.affinityNode')}>
                <span className="inline-meta">
                  <CopyableId value={run.affinityNodeId} max={30} />
                  {run.affinityUntilUtc && <span className="text-muted">{t('views.runDetail.affinityUntil', { time: formatDateTime(run.affinityUntilUtc, i18n.language) })}</span>}
                </span>
              </Detail>
            )}
          </>
        )}
        {run.pipelineRunId && (
          <Detail label={t('views.runDetail.pipelineRun')} tip={t('tips.views.runDetail.pipelineRun')}>
            <span className="inline-meta">
              <a
                href={pathFor('pipelineRuns', run.pipelineRunId)}
                data-testid="run-pipeline-link"
                {...tip(t('tips.views.runDetail.openPipelineRun'))}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(pathFor('pipelineRuns', run.pipelineRunId));
                }}
              >
                <code>{run.pipelineRunId}</code>
              </a>
              <span className="text-muted">{t('resources.runs.pipelineStage', { position: run.pipelinePosition ?? 0, execution: run.pipelineExecution ?? 0 })}</span>
            </span>
          </Detail>
        )}
        {/* UXP1-S023: the file space ID (cfs_...) stays in View JSON; the page keeps only the way to the files. */}
        {run.fileSpaceId && run.conversationId && (
          <Detail label={t('views.runDetail.fileSpace')} tip={t('tips.views.runDetail.fileSpace')}>
            <span className="inline-meta" data-testid="run-file-space">
              {run.conversationId && (
                <a
                  href={pathFor('conversations', run.conversationId, { tab: 'files' })}
                  data-testid="run-file-space-link"
                  {...tip(t('tips.views.runDetail.openFiles'))}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(pathFor('conversations', run.conversationId, { tab: 'files' }));
                  }}
                >
                  {t('views.runDetail.openFiles')}
                </a>
              )}
            </span>
          </Detail>
        )}
        {run.triggerId && (
          <Detail label={t('views.runDetail.trigger')} tip={t('tips.views.runDetail.trigger')}>
            <span className="inline-meta">
              <a
                href={pathFor('triggers', null, { fires: run.triggerId })}
                data-testid="run-trigger-link"
                {...tip(t('tips.views.runDetail.openTrigger'))}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(pathFor('triggers', null, { fires: run.triggerId }));
                }}
              >
                <code>{run.triggerId}</code>
              </a>
              <span className="text-muted">{enumLabel(t, 'runKind', run.kind || 'Trigger')}</span>
            </span>
          </Detail>
        )}
        {run.mandateId && (
          <Detail label={t('views.runDetail.keeper')} tip={t('tips.views.runDetail.keeper')}>
            <a
              href={pathFor('keepers', run.mandateId)}
              data-testid="run-keeper-link"
              {...tip(t('tips.views.runDetail.openKeeper'))}
              onClick={(e) => {
                e.preventDefault();
                navigate(pathFor('keepers', run.mandateId));
              }}
            >
              {related.keeperName || <code>{run.mandateId}</code>}
            </a>
          </Detail>
        )}
        {run.shadowOfRunId && (
          <Detail label={t('links.shadowOf')} tip={t('tips.links.shadowOf')}>
            <StudioLink to={pathFor('runs', run.shadowOfRunId)} testId="run-shadow-of-link" tipText={t('tips.links.openShadowSource')}>
              <code>{run.shadowOfRunId}</code>
            </StudioLink>
          </Detail>
        )}
        {run.shadowTrialId && (
          <Detail label={t('resources.shadowTrials.view')} tip={t('tips.links.shadowTrial')}>
            <StudioLink to={pathFor('shadowTrials', run.shadowTrialId)} testId="run-shadow-trial-link" tipText={t('tips.links.openShadowTrial')}>
              {related.shadowTrialName || <code>{run.shadowTrialId}</code>}
            </StudioLink>
          </Detail>
        )}
        <Detail label={t('views.runDetail.attempt')} tip={t('tips.views.runDetail.attempt')}>{`${run.attempt ?? 1} / ${run.maxAttempts ?? 1}`}</Detail>
        {run.outputSchemaValid != null && (
          <Detail label={t('views.runDetail.outputSchema')} tip={t('tips.views.runDetail.outputSchema')}>
            {t(`views.runDetail.outputSchemaStates.${run.outputSchemaValid ? 'valid' : 'invalid'}${run.repairAttempts > 0 ? 'AfterRepair' : ''}`)}
          </Detail>
        )}
        <Detail label={t('resources.runs.columns.createdUtc')} tip={t('tips.views.runDetail.created')}>{formatDateTime(run.createdUtc, i18n.language)}</Detail>
        <Detail label={t('views.runDetail.started')} tip={t('tips.views.runDetail.started')}>{run.startedUtc ? formatDateTime(run.startedUtc, i18n.language) : '-'}</Detail>
        <Detail label={t('views.runDetail.completed')} tip={t('tips.views.runDetail.completed')}>{run.completedUtc ? formatDateTime(run.completedUtc, i18n.language) : '-'}</Detail>
        <Detail label={t('views.runDetail.exitCode')} tip={t('tips.views.runDetail.exitCode')}>{run.exitCode}</Detail>
        <Detail label={t('views.runDetail.traceId')} tip={t('tips.views.runDetail.traceId')}>{run.traceId ? <span data-testid="run-trace-id"><CopyableId value={run.traceId} max={40} /></span> : null}</Detail>
      </div>

      <details
        className="run-telemetry-disclosure"
        open={telemetryOpen}
        onToggle={(e) => {
          const open = e.currentTarget.open;
          setTelemetryOpen(open);
          try {
            window.localStorage.setItem(TELEMETRY_OPEN_KEY, open ? '1' : '0');
          } catch {
            // The choice is a convenience; without storage the disclosure starts closed next time.
          }
        }}
      >
        <summary data-testid="run-telemetry-toggle" {...tip(t('tips.views.runDetail.telemetryToggle'))}>
          {tel.totalMs !== null && tel.totalMs !== undefined
            ? t('views.runDetail.telemetryToggleTotal', { total: formatMs(tel.totalMs, i18n.language, na), cost: formatUsd(tel.costUsd, i18n.language, na) })
            : t('views.runDetail.telemetryToggle', { duration: formatMs(tel.executionMs, i18n.language, na), cost: formatUsd(tel.costUsd, i18n.language, na) })}
        </summary>
        <RunTelemetryPanel run={run} />
      </details>

      {run.errorMessage && !guardOutcome(run) && !runHasFailed(run) && <div className="error-banner">{translateServerText(t, run.errorMessage)}</div>}

      <div className="run-detail-tabs" ref={tabsRef} data-testid="run-detail-tabs">
      <Tabs
        label={t('views.runDetail.title')}
        active={tab}
        onChange={chooseTab}
        tabs={[
          { id: 'artifacts', label: t('nav.items.artifacts.label'), tip: t('nav.items.artifacts.tip') },
          { id: 'transcript', label: t('views.runDetail.transcript'), tip: t('tips.views.runDetail.tabs.transcript') },
          { id: 'result', label: t('views.runDetail.result'), tip: t('tips.views.runDetail.tabs.result') },
          { id: 'input', label: t('views.runDetail.input'), tip: t('tips.views.runDetail.tabs.input') },
          { id: 'stderr', label: t('views.runDetail.stderr'), tip: t('tips.views.runDetail.tabs.stderr') },
          { id: 'children', label: t('views.runDetail.children', { count: children.length }), tip: t('tips.views.runDetail.tabs.children') },
          { id: 'approvals', label: t('views.runDetail.approvals', { count: approvals.length }), tip: t('tips.views.runDetail.tabs.approvals') },
          { id: 'trail', label: t('trail.tab'), tip: t('tips.trail.tab'), tour: 'run-tab-trail' }
        ]}
      />
      </div>

      {/* Opened on a named tab, the panel is at least a screen tall, so the tab bar can scroll to the top (UXP1-V010). */}
      <div className={(openedOnTab.current && openedOnTab.current !== 'transcript') || tab === 'trail' ? 'panel run-tab-panel-tall' : 'panel'}>
        {tab === 'artifacts' && <ArtifactsView runId={recordId} />}
        {tab === 'transcript' && (
          <>
            <div className="timeline-toolbar">
              <label className="filter-select" {...tip(t('tips.views.runDetail.eventFilter'))}>
                <span>{t('views.runDetail.eventFilter')}</span>
                <select value={filter} onChange={(e) => setFilter(e.target.value)} {...tip(t('tips.views.runDetail.eventFilter'))}>
                  <option value="all">{t('common.generic.all')}</option>
                  {ENUMS.runEventType.map((ty) => (
                    <option key={ty} value={ty}>
                      {t(`enums.runEventType.${ty}`, { defaultValue: ty })}
                    </option>
                  ))}
                </select>
              </label>
              <span className="text-muted">{t('views.runDetail.eventCount', { count: events.length })}</span>
              {events.length > 0 && (
                <ExportMenu
                  title={t('views.runDetail.transcript')}
                  testId="export-transcript"
                  fileName={(ext) => exportFileName('run-transcript', run.id, { filter: filter === 'all' ? '' : filter }, ext)}
                  csv={() =>
                    toCsv(
                      ['sequence', 'timestamp_utc', 'event_type', 'tool_name', 'success', 'input_tokens', 'output_tokens', 'text'],
                      events.filter((e) => filter === 'all' || e.eventType === filter).map((e) => [e.sequence, e.timestampUtc ? new Date(e.timestampUtc).toISOString() : null, e.eventType, e.toolName, e.success, e.inputTokens, e.outputTokens, e.text ?? jsonToText(e.toolInput ?? e.toolOutput ?? null)])
                    )
                  }
                  json={() => JSON.stringify({ runId: run.id, agent: run.agentName, filter, exportedUtc: new Date().toISOString(), events: events.filter((e) => filter === 'all' || e.eventType === filter) }, null, 2)}
                />
              )}
            </div>
            <RunTimeline events={events} filter={filter} />
          </>
        )}
        {tab === 'result' && (
          <div className="flex-col gap-md">
            <RunResult text={run.resultText} t={t} emptyText={terminal ? t('views.runDetail.noResult') : t('views.runDetail.pending')} />
            {run.structuredOutput !== undefined && run.structuredOutput !== null && (
              <>
                <h3 className="section-title">{t('views.runDetail.structuredOutput')}</h3>
                <CodeBlock value={jsonToText(run.structuredOutput)} prettyJson />
              </>
            )}
          </div>
        )}
        {tab === 'input' && (
          <div className="flex-col gap-md">
            <CodeBlock value={run.inputText} />
            {(run.parameters || []).length > 0 && <CodeBlock value={Object.fromEntries((run.parameters || []).map((p) => [p.name, p.value]))} prettyJson />}
            {(run.templateVersions || []).length > 0 && (
              <>
                <h3 className="section-title">{t('views.runDetail.templateVersions')}</h3>
                <TemplateVersionLinks versions={run.templateVersions} t={t} navigate={navigate} list />
              </>
            )}
          </div>
        )}
        {tab === 'stderr' && (run.stderrTail ? <CodeBlock value={run.stderrTail} /> : <EmptyNote data-testid="run-stderr-empty">{t('views.runDetail.noStderr')}</EmptyNote>)}
        {tab === 'children' && <RunChildrenTree runId={recordId} items={children} highlightGroup={highlightGroup} />}
        {tab === 'trail' && <RunTrailPanel runId={recordId} />}
        {tab === 'approvals' && <RunApprovals approvals={approvals} loading={approvalsLoading} error={approvalsError} onDecide={(approval, decision) => setDeciding({ approval, decision })} />}
      </div>

      {deciding && (
        <ApprovalDecideModal
          approval={deciding.approval}
          initialDecision={deciding.decision}
          onClose={() => setDeciding(null)}
          onDecided={() => {
            setDeciding(null);
            loadApprovals();
            loadRun();
          }}
        />
      )}
      <ConfirmModal open={confirmCancel} danger title={t('resources.runs.actions.cancel')} message={t('views.runDetail.confirmCancel')} confirmLabel={t('resources.runs.actions.cancel')} confirmTip={t('tips.resources.runs.actions.cancel')} onConfirm={cancel} onCancel={() => setConfirmCancel(false)} />
      <JsonViewerModal open={jsonOpen} value={run} onClose={() => setJsonOpen(false)} />
    </div>
  );
}
