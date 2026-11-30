// Single source of truth for dashboard navigation.
//
// The sidebar renders NAV_SECTIONS. Each section holds hubs (sidebar items). A hub is either a
// standalone page (`page`) or a tabbed page (`tabs`), where the active tab lives in `?tab=`.
// Every page that existed before the hubs keeps its slug: it is the tab key, the legacy URL
// `/dashboard/<slug>` replace-redirects to its hub and tab, and detail routes such as
// `/dashboard/runs/<id>` keep working.
//
// Fields:
//   section: { key (i18n nav.sections.<key>), items }
//   hub:     { key (i18n nav.hubs.<key>.label/.tip, data-nav), slug, icon (name in components/Icons),
//              page? (standalone page id), tabs? (array of pages) }
//   A hub with hidden: true is a route-only workspace opened by an action, omitted from the sidebar.
//   page:    { id (view id and i18n nav.items.<id>), slug (URL segment and tab key), requires?, detail?, hidden? }
//   A standalone page with `detail: true` also owns `/dashboard/<slug>/<id>` (for example an approval).
//   A tab with `hidden: true` is left out of its hub's tab bar unless the URL asks for it (?tab=<slug>).
//
// requires: undefined (everyone), 'admin' (system or tenant admin), 'systemAdmin'.
// Client-side gating is UX only; the server enforces authorization.
// This module is plain data (no JSX) so Node-based tests can import it.

export const DASHBOARD_BASE = '/dashboard';
export const TAB_PARAM = 'tab';

export const NAV_SECTIONS = [
  {
    key: 'operate',
    items: [
      { key: 'home', slug: 'home', icon: 'HomeIcon', page: { id: 'home', slug: 'home' } },
      // BH-001: one place to build an agent, a team of agents, or an organization. New is the template gallery
      // (?category= filters it); Drafts is the studio drafts list. A draft's workspace stays at /dashboard/studio/<id>,
      // and the legacy /dashboard/studio redirects to Build > Drafts. The agent wizard is a route-only tab of Build,
      // launched from the gallery's "Describe it to the architect" card.
      {
        key: 'build',
        slug: 'build',
        icon: 'BuildIcon',
        tabs: [
          { id: 'buildNew', slug: 'build' },
          { id: 'studio', slug: 'studio', detail: true },
          // The agent wizard: /dashboard/agent-wizard/new starts one, /dashboard/agent-wizard/<draftId> continues it.
          { id: 'agentWizard', slug: 'agent-wizard', detail: true, hidden: true }
        ]
      },
      { key: 'invoke', slug: 'invoke', icon: 'SendIcon', page: { id: 'invoke', slug: 'invoke' } },
      {
        key: 'agents',
        slug: 'agents',
        icon: 'BotIcon',
        tabs: [
          { id: 'agents', slug: 'agents', detail: true },
          // Agent architects: reusable deployments of agent-architect that any studio draft can use.
          { id: 'architects', slug: 'architects' },
          { id: 'deployments', slug: 'deployments' },
          // P12.9: ordered agent stages with optional review gates.
          { id: 'pipelines', slug: 'pipelines' },
          // P12.5: cron schedules and signed webhooks that start agent runs or pipeline runs.
          { id: 'triggers', slug: 'triggers' },
          // AD4.8: the capability catalog (agents, MCP tools, harness built-ins) with cost and latency hints.
          { id: 'capabilities', slug: 'capabilities' },
          // AD6.11: agentic apps, groups of agents behind one end-user chat UI at /apps/{slug}/.
          { id: 'apps', slug: 'apps' }
        ]
      },
      // AA1.16: autonomous agents, in the order they are set up. Keepers are mandates an agent keeps on a wake schedule;
      // /dashboard/keepers/<id> is one keeper's ticks and revisions. AA6.12: messages are mail between agents and from
      // people, with the ones loop guards refused; /dashboard/message-threads/<id> is one thread, oldest first (a hidden
      // tab, opened from a message). AA5.10: reports are what runs and people filed upward; /dashboard/reports/<id> is one
      // report. AA4.13: memory is what agents and people saved, by scope, with provenance and delete. AA2.13: escalations
      // are questions runs raise for a person, a role, or another agent; the sidebar badge counts the open ones. AA3.8:
      // freezes are brakes on agents, deployments, keepers, and apps, and the kill switch shows among them.
      {
        key: 'autonomy',
        slug: 'autonomy',
        icon: 'AutonomyIcon',
        tabs: [
          { id: 'keepers', slug: 'keepers', detail: true },
          { id: 'messages', slug: 'messages' },
          { id: 'messageThreads', slug: 'message-threads', detail: true, hidden: true },
          { id: 'reports', slug: 'reports', detail: true },
          { id: 'memory', slug: 'memory' },
          { id: 'escalations', slug: 'escalations', detail: true },
          { id: 'freezes', slug: 'freezes' }
        ]
      },
      // AA7.14: organizations are trees of units with leads, members, peer lines, and budgets; /dashboard/organizations/<id>
      // is one organization's chart, budgets, revisions, and proposals. AA10.7: the board of one organization
      // (/dashboard/board/<id>). AA11.7: an organization's performance by unit and agent (/dashboard/performance/<id>).
      // AA8.12: change rules are what people pre-approve for an organization's executives.
      {
        key: 'organizations',
        slug: 'organizations',
        icon: 'OrganizationIcon',
        tabs: [
          { id: 'organizations', slug: 'organizations', detail: true },
          { id: 'board', slug: 'board', detail: true },
          { id: 'performance', slug: 'performance', detail: true },
          { id: 'changeRules', slug: 'change-rules' }
        ]
      },
      // AA9.15: eval sets (/dashboard/evaluations/<id> is one set version with its cases, versions, and runs), eval runs
      // (/dashboard/eval-runs/<id> follows one run live, case by case), shadow trials, and canary releases.
      {
        key: 'evaluations',
        slug: 'evaluations',
        icon: 'EvaluationIcon',
        tabs: [
          { id: 'evaluations', slug: 'evaluations', detail: true },
          { id: 'evalRuns', slug: 'eval-runs', detail: true },
          { id: 'shadowTrials', slug: 'shadow-trials', detail: true },
          { id: 'canaryReleases', slug: 'canary-releases', detail: true }
        ]
      },
      {
        key: 'runs',
        slug: 'runs',
        icon: 'RunsIcon',
        tabs: [
          { id: 'runs', slug: 'runs', detail: true },
          { id: 'conversations', slug: 'conversations', detail: true },
          // P12.9: executions of pipelines; /dashboard/pipeline-runs/<id> is the stage timeline.
          { id: 'pipelineRuns', slug: 'pipeline-runs', detail: true },
          { id: 'queue', slug: 'queue' },
          { id: 'artifacts', slug: 'artifacts' }
        ]
      },
      // Permission approvals (P12.3) and pipeline stage reviews (P12.9): everything waiting for a person. The sidebar
      // badge counts both.
      {
        key: 'approvals',
        slug: 'approvals',
        icon: 'ShieldCheckIcon',
        tabs: [
          { id: 'approvals', slug: 'approvals', detail: true },
          { id: 'pipelineReviews', slug: 'pipeline-reviews' }
        ]
      },
      { key: 'analytics', slug: 'analytics', icon: 'ChartIcon', page: { id: 'analytics', slug: 'analytics' } }
    ]
  },
  {
    key: 'platform',
    items: [
      { key: 'connections', slug: 'connections', icon: 'FileCodeIcon', page: { id: 'harnessProfiles', slug: 'harness-profiles' } },
      {
        key: 'configuration', slug: 'configuration', icon: 'SettingsIcon',
        tabs: [
          { id: 'secrets', slug: 'secrets' },
          { id: 'promptTemplates', slug: 'prompt-templates', detail: true },
          { id: 'agentAssets', slug: 'agent-assets' },
          { id: 'mcpServers', slug: 'mcp-servers' },
          { id: 'workspaces', slug: 'workspaces' },
        ]
      },
      {
        key: 'operations', slug: 'operations', icon: 'ActivityIcon',
        tabs: [
          { id: 'artifactStores', slug: 'artifact-stores' },
          { id: 'modelPrices', slug: 'model-prices' },
          { id: 'usageQuotas', slug: 'usage-quotas' },
          { id: 'notifications', slug: 'notifications' }
        ]
      },
      // Import/export has its own workspace so its local tabs never nest beneath hub tabs.
      { key: 'manifests', slug: 'manifests', icon: 'FileCodeIcon', hidden: true, page: { id: 'manifests', slug: 'manifests' } },
      // LP4.3: the Learn page (diagrams, tours, glossary), opened from the sidebar's utility group next to Guided tour.
      { key: 'learn', slug: 'learn', icon: 'HelpIcon', hidden: true, page: { id: 'learn', slug: 'learn' } },
      {
        key: 'fleet',
        slug: 'fleet',
        icon: 'CpuIcon',
        tabs: [
          { id: 'nodes', slug: 'nodes' },
          { id: 'controlNodes', slug: 'control-plane' },
          { id: 'nodePools', slug: 'node-pools', requires: 'systemAdmin' }
        ]
      }
    ]
  },
  {
    key: 'administration',
    items: [
      {
        key: 'access',
        slug: 'access',
        icon: 'UsersIcon',
        tabs: [
          { id: 'tenants', slug: 'tenants', requires: 'systemAdmin' },
          { id: 'users', slug: 'users', requires: 'admin' },
          { id: 'credentials', slug: 'credentials', requires: 'admin' },
          { id: 'roles', slug: 'roles', requires: 'admin' },
          { id: 'assignments', slug: 'assignments', requires: 'admin' }
        ]
      },
      {
        key: 'monitoring',
        slug: 'monitoring',
        icon: 'ActivityIcon',
        tabs: [
          { id: 'requests', slug: 'requests' },
          { id: 'audit', slug: 'audit' },
          { id: 'explorer', slug: 'explorer' }
        ]
      },
      {
        key: 'system',
        slug: 'system',
        icon: 'SettingsIcon',
        tabs: [
          { id: 'settings', slug: 'settings', requires: 'admin' },
          { id: 'serverInfo', slug: 'server-info' }
        ]
      }
    ]
  }
];

/** Every workspace in navigation order, including route-only workspaces hidden from the sidebar. */
export const HUBS = NAV_SECTIONS.flatMap((section) => section.items.map((hub) => ({ ...hub, section: section.key })));

/** Every page (standalone page or hub tab) with its hub key and, for tabs, its tab key. */
export const PAGES = HUBS.flatMap((hub) =>
  hub.tabs
    ? hub.tabs.map((tab, index) => ({ ...tab, hub: hub.key, tab: tab.slug, defaultTab: index === 0 }))
    : [{ ...hub.page, hub: hub.key, tab: null, defaultTab: true }]
);

/** Find a hub by key. */
export function findHub(key) {
  return HUBS.find((hub) => hub.key === key) || null;
}

/** Find a hub by its URL slug. */
export function hubBySlug(slug) {
  return HUBS.find((hub) => hub.slug === slug) || null;
}

/** Find a page by id. */
export function findPage(id) {
  return PAGES.find((page) => page.id === id) || null;
}

/** Find a page by its (pre-hub) URL slug. */
export function pageBySlug(slug) {
  return PAGES.find((page) => page.slug === slug) || null;
}

/** Find the page that owns detail routes (`/dashboard/<slug>/<id>`) for a slug. */
export function detailPageBySlug(slug) {
  return PAGES.find((page) => page.detail && page.slug === slug) || null;
}

function withQuery(path, params) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params || {})) {
    if (value !== undefined && value !== null && value !== '') search.append(key, value);
  }
  const qs = search.toString();
  return qs ? `${path}?${qs}` : path;
}

/**
 * URL for a page id. With a record id, the detail route (`/dashboard/<slug>/<id>`); otherwise the
 * hub URL with `?tab=` (omitted for the hub's default tab). `query` adds extra parameters.
 */
export function pathFor(id, recordId, query) {
  const page = findPage(id);
  if (!page) return withQuery(`${DASHBOARD_BASE}/${id}`, query);
  if (recordId) return withQuery(`${DASHBOARD_BASE}/${page.slug}/${encodeURIComponent(recordId)}`, query);
  const hub = findHub(page.hub);
  const params = {};
  if (page.tab && !page.defaultTab) params[TAB_PARAM] = page.tab;
  return withQuery(`${DASHBOARD_BASE}/${hub.slug}`, { ...params, ...(query || {}) });
}

/** Pre-hub routes that redirect to a hub and tab. A tab whose slug is its hub's slug needs none. */
export const LEGACY_REDIRECTS = PAGES.filter((page) => page.slug !== findHub(page.hub).slug).map((page) => ({
  from: page.slug,
  to: `${DASHBOARD_BASE}/${findHub(page.hub).slug}`,
  tab: page.tab
}));

/** True when a hub owns the current pathname (its own URL, or a detail route of one of its tabs). */
export function hubIsActive(hub, pathname) {
  const slugs = [hub.slug, ...(hub.tabs || []).filter((tab) => tab.detail).map((tab) => tab.slug)];
  return slugs.some((slug) => {
    const base = `${DASHBOARD_BASE}/${slug}`;
    return pathname === base || pathname.startsWith(`${base}/`);
  });
}

/** The hub that owns a pathname, or null. */
export function hubForPath(pathname) {
  return HUBS.find((hub) => hubIsActive(hub, pathname)) || null;
}
