import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { findHub, hubBySlug, detailPageBySlug, pageBySlug, DASHBOARD_BASE } from '../config/navConfig';
import { allowed } from '../utils/principal';
import { BUILT_IN_AGENT_NAMES, STORAGE_KEYS, APPROVAL_POLL_MS } from '../utils/constants';
import { shouldOfferSetup, writeUserFlag } from '../utils/tours';
import { ApprovalsProvider } from '../context/ApprovalsContext';
import { EscalationsProvider } from '../context/EscalationsContext';
import { combinedPending } from '../utils/approvals';
import { notifyFreezesChanged } from '../utils/freezeEvents';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import SetupWizard from './SetupWizard';
import Tour from './Tour';
import { TourProvider } from '../context/TourContext';
import LegacyRedirect from './LegacyRedirect';
import { EmptyState } from './States';
import { useTranslation } from 'react-i18next';
import HubView from '../views/hubs/HubView';
import { tip } from './Tooltip';
import { PAGE_VIEWS, DETAIL_VIEWS } from '../views/hubs/hubPanels';

/**
 * Resolve /dashboard/:section[/:id] to what the main area renders: a hub (tabbed or standalone),
 * a detail view, a redirect for a pre-hub URL, or a redirect home for anything unknown.
 */
function resolveRoute(section, id, requestedTab) {
  if (id) {
    const page = detailPageBySlug(section);
    if (page && DETAIL_VIEWS[page.id]) return { kind: 'detail', page, View: DETAIL_VIEWS[page.id] };
  }
  if (section === 'platform-configuration') return { kind: 'redirect', to: `${DASHBOARD_BASE}/configuration`, tab: requestedTab };
  const hub = hubBySlug(section);
  if (hub && !id) {
    if (hub.tabs) return { kind: 'hub', hub };
    return { kind: 'page', page: hub.page, View: PAGE_VIEWS[hub.page.id] };
  }
  // A pre-hub URL (or a detail-style URL with an unknown record route) lands on its hub and tab.
  const legacy = pageBySlug(section);
  if (legacy) return { kind: 'redirect', to: `${DASHBOARD_BASE}/${findHub(legacy.hub).slug}`, tab: legacy.defaultTab ? null : legacy.tab };
  return { kind: 'redirect', to: `${DASHBOARD_BASE}/home` };
}

/** Authenticated shell: sidebar, topbar, and the routed view. */
export default function Dashboard() {
  const { t } = useTranslation();
  const { section = 'home', id } = useParams();
  const [routeParams] = useSearchParams();
  const { apiClient, principal } = useAuth();
  const { sidebarCollapsed, toggleSidebar, tenantId, setWizardOpen } = useApp();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [health, setHealth] = useState(null);
  const [live, setLive] = useState(false);
  const [pendingApprovals, setPendingApprovals] = useState(null);
  const [pendingReviews, setPendingReviews] = useState(null);
  const [openEscalations, setOpenEscalations] = useState(null);
  const approvalsReadable = useRef(true);
  const reviewsReadable = useRef(true);
  const escalationsReadable = useRef(true);
  const route = resolveRoute(section, id, routeParams.get('tab'));

  // Pending approvals (P12.3) and pipeline stage reviews (P12.9) for the one sidebar badge: polled, and pushed over the
  // WebSocket approvals channel (approvals.changed carries both counts) when the live connection is up. A 403 or 404
  // (no Approval Read permission, or a server without that route) hides that part of the count for good.
  const refreshApprovals = useCallback(() => {
    if (!apiClient || !tenantId) return;
    if (approvalsReadable.current) {
      apiClient
        .countPendingApprovals(tenantId)
        .then((count) => setPendingApprovals(count))
        .catch((e) => {
          if (e?.status === 403 || e?.status === 404) approvalsReadable.current = false;
          setPendingApprovals(null);
        });
    }
    if (reviewsReadable.current && typeof apiClient.countPendingPipelineReviews === 'function') {
      apiClient
        .countPendingPipelineReviews(tenantId)
        .then((count) => setPendingReviews(count))
        .catch((e) => {
          if (e?.status === 403 || e?.status === 404) reviewsReadable.current = false;
          setPendingReviews(null);
        });
    }
  }, [apiClient, tenantId]);

  useEffect(() => {
    approvalsReadable.current = true;
    reviewsReadable.current = true;
    refreshApprovals();
    const timer = setInterval(refreshApprovals, APPROVAL_POLL_MS);
    return () => clearInterval(timer);
  }, [refreshApprovals]);

  // Open escalations (AA2.13) for the Autonomy badge: polled with the approvals, and pushed over the escalations
  // channel (every message carries the open count). A 403 or 404 hides the badge for good.
  const refreshEscalations = useCallback(() => {
    if (!apiClient || !tenantId || !escalationsReadable.current || typeof apiClient.countOpenEscalations !== 'function') return;
    apiClient
      .countOpenEscalations(tenantId)
      .then((count) => setOpenEscalations(count))
      .catch((e) => {
        if (e?.status === 403 || e?.status === 404) escalationsReadable.current = false;
        setOpenEscalations(null);
      });
  }, [apiClient, tenantId]);

  useEffect(() => {
    escalationsReadable.current = true;
    refreshEscalations();
    const timer = setInterval(refreshEscalations, APPROVAL_POLL_MS);
    return () => clearInterval(timer);
  }, [refreshEscalations]);

  const escalations = useMemo(() => ({ open: openEscalations, refresh: refreshEscalations }), [openEscalations, refreshEscalations]);

  // UXP1-S018: the WebSocket pushes counts for the tenant the token signed in to. When a system administrator has
  // another tenant selected in the top bar, a push only triggers a re-read of the selected tenant's counts.
  const liveCounts = useRef({});
  liveCounts.current = { own: !principal?.tenantId || principal.tenantId === tenantId, refreshApprovals, refreshEscalations };

  const approvals = useMemo(
    () => ({ pending: combinedPending(pendingApprovals, pendingReviews), approvalsPending: pendingApprovals, reviewsPending: pendingReviews, refresh: refreshApprovals }),
    [pendingApprovals, pendingReviews, refreshApprovals]
  );

  useEffect(() => {
    if (!apiClient) return undefined;
    let active = true;
    const check = () =>
      apiClient
        .healthCheck()
        .then(() => active && setHealth(true))
        .catch(() => active && setHealth(false));
    check();
    const timer = setInterval(check, 30000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [apiClient]);

  // Live updates indicator: open the WebSocket when available, otherwise views poll.
  useEffect(() => {
    if (!apiClient || typeof WebSocket === 'undefined') return undefined;
    let ws;
    try {
      ws = new WebSocket(apiClient.webSocketUrl());
      ws.onopen = () => {
        setLive(true);
        try {
          ws.send(JSON.stringify({ type: 'subscribe', topics: ['runs', 'nodes'] }));
          // One channel per subscribe message; the server pushes approvals.changed whenever the pending set changes.
          ws.send(JSON.stringify({ type: 'subscribe', channel: 'approvals' }));
          ws.send(JSON.stringify({ type: 'subscribe', channel: 'escalations' }));
          // AA3.8: freezes and the kill switch; a caller without Read on Freeze gets an error message and nothing else.
          ws.send(JSON.stringify({ type: 'subscribe', channel: 'freezes' }));
        } catch {
          /* ignore */
        }
      };
      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          const counts = liveCounts.current;
          if (message?.type === 'approvals.changed') {
            if (!counts.own) counts.refreshApprovals?.();
            else {
              if (typeof message.pending === 'number') setPendingApprovals(message.pending);
              if (typeof message.reviewsPending === 'number' && reviewsReadable.current) setPendingReviews(message.reviewsPending);
            }
          }
          if (typeof message?.type === 'string' && message.type.startsWith('escalation') && escalationsReadable.current) {
            if (!counts.own) counts.refreshEscalations?.();
            else if (typeof message.open === 'number') setOpenEscalations(message.open);
          }
          // A freeze applied or lifted, or the kill switch changed, elsewhere: banners, lists, and controls reload.
          if (message?.type === 'freeze.applied' || message?.type === 'freeze.lifted' || message?.type === 'killswitch.changed') notifyFreezesChanged();
        } catch {
          /* not JSON */
        }
      };
      ws.onclose = () => setLive(false);
      ws.onerror = () => setLive(false);
    } catch {
      setLive(false);
    }
    return () => ws?.close();
  }, [apiClient]);

  // UXP2-002, UXP2-K04: offer the setup wizard once per person, on their first visit to a tenant with no agents of its
  // own. The agent architect is seeded in every tenant (AD7.6), and the Compose and Kubernetes bootstrap adds sample
  // agents (and the smoke test one more) that a person did not make, so those do not count (BUILT_IN_AGENT_NAMES).
  useEffect(() => {
    if (!apiClient || !tenantId || !principal) return;
    let cancelled = false;
    apiClient
      .listAgents(tenantId, { pageNumber: 1, pageSize: BUILT_IN_AGENT_NAMES.length + 1 })
      .then((r) => {
        if (cancelled || !shouldOfferSetup(r, principal, tenantId)) return;
        writeUserFlag(STORAGE_KEYS.setupOffered, principal, tenantId, true);
        setWizardOpen(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [apiClient, tenantId, principal, setWizardOpen]);

  if (route.kind === 'redirect') return <LegacyRedirect to={route.to} tab={route.tab} />;

  const permitted = route.kind === 'hub' || allowed(route.page.requires, principal);
  let content;
  if (!permitted) content = <EmptyState title={t('common.states.forbiddenTitle')} body={t('common.states.forbiddenBody')} />;
  else if (route.kind === 'hub') content = <HubView key={`${route.hub.key}-${tenantId}`} hubKey={route.hub.key} apiClient={apiClient} />;
  else {
    const View = route.View;
    content = <View key={`${route.page.id}-${id || ''}-${tenantId}`} recordId={id ? decodeURIComponent(id) : undefined} apiClient={apiClient} />;
  }

  const cls = ['dashboard'];
  if (sidebarCollapsed) cls.push('sidebar-collapsed');
  if (mobileNavOpen) cls.push('mobile-nav-open');

  return (
    <ApprovalsProvider value={approvals}>
      <EscalationsProvider value={escalations}>
        <TourProvider>
        <div className={cls.join(' ')}>
          <a className="skip-link" href="#main-content" {...tip(t('tips.nav.skipToContent'))}>
            {t('nav.skipToContent')}
          </a>
          <Sidebar onNavigateMobile={() => setMobileNavOpen(false)} />
          {mobileNavOpen && <div className="mobile-nav-scrim" onClick={() => setMobileNavOpen(false)} aria-hidden="true" />}
          <Topbar
            onToggleSidebar={() => {
              if (window.innerWidth <= 900) setMobileNavOpen((m) => !m);
              else toggleSidebar();
            }}
            health={health}
            live={live}
          />
          <main className="dashboard-content" id="main-content">
            {content}
          </main>
          <SetupWizard />
          <Tour />
        </div>
        </TourProvider>
      </EscalationsProvider>
    </ApprovalsProvider>
  );
}
