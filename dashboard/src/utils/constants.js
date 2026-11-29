// Application-wide constants for the Garrison dashboard.

export const APP_VERSION = '0.3.0';

export const STORAGE_KEYS = {
  serverUrl: 'garrison_server_url',
  token: 'garrison_token',
  tenant: 'garrison_tenant',
  theme: 'garrison_theme',
  locale: 'garrison.locale',
  pageSize: 'garrison_page_size',
  columns: 'garrison_columns',
  apiExplorerHistory: 'garrison_api_explorer_history',
  setupDismissed: 'garrison_setup_dismissed',
  tourDone: 'garrison_tour_done',
  sidebarCollapsed: 'garrison_sidebar_collapsed',
  explainers: 'garrison_explainers_hidden',
  invokeStopOnLeave: 'garrison_invoke_stop_on_leave',
  // LP4.5 and LP4.8: per user (the key is followed by :<tenant>:<principal>), see utils/tours.js userStorageKey.
  toursDone: 'garrison_tours_done',
  setupSkipped: 'garrison_setup_skipped',
  learnCardDismissed: 'garrison_learn_card_dismissed',
  // UXP2-002: the setup wizard opened by itself for this person in this tenant (per user, like setupSkipped).
  setupOffered: 'garrison_setup_offered',
  // UXP2-124: the tour this person was in the middle of, and its step (per user).
  tourProgress: 'garrison_tour_progress',
  // UXP2-016: per user (followed by :<principal>), the dismissed "change the default password" notice.
  defaultPasswordDismissed: 'garrison_default_password_dismissed'
};

/** Window event the Tenants page sends after it adds, renames, or removes a tenant (UXP2-128). */
export const TENANTS_CHANGED_EVENT = 'garrison:tenants-changed';

/**
 * Guided tours (LP4.5). How long a step waits for its target to appear after the engine navigates, in milliseconds,
 * before the step is skipped with a note. Default 3000; values below 250 are treated as 250.
 */
export const TOUR_TARGET_TIMEOUT_MS = 3000;

/** How often a tour step looks for its target while it waits, in milliseconds. Default 100. */
export const TOUR_TARGET_POLL_MS = 100;

export const GITHUB_URL = 'https://github.com/jchristn/Garrison';

/** The product website (AD12.12). */
export const WEBSITE_URL = 'https://usegarrison.ai';

/** The documentation index in the repository. */
export const DOCS_URL = `${GITHUB_URL}/blob/main/docs/README.md`;

/** The Agent Studio guide in the repository. */
export const STUDIO_DOCS_URL = `${GITHUB_URL}/blob/main/docs/STUDIO.md`;

/**
 * The protected agent every tenant has; its deployments are agent architects (AD7.6). Kept here, outside the studio
 * chunk, so the first-run check and the setup wizard can name it without loading the studio.
 */
export const ARCHITECT_AGENT_NAME = 'agent-architect';

/**
 * Agents a tenant has without anyone making them (UXP2-002, UXP2-K04): the agent architect seeded in every tenant, the
 * sample agents the Docker Compose and Kubernetes bootstrap applies (k8s/base/manifests/agents.yaml), and the agent the
 * Kubernetes smoke test applies. A tenant whose agents are all in this list has none of its own, so the setup wizard
 * offers itself.
 */
export const BUILT_IN_AGENT_NAMES = [ARCHITECT_AGENT_NAME, 'claude-helper', 'codex-coder', 'mux-helper', 'smoke-echo'];

/**
 * The server the console talks to by default: window.GARRISON_CONFIG.apiUrl from /config.js when the operator set
 * GARRISON_API_URL, else the page's own origin (nginx or the Vite dev server proxies /v1.0). The 127.0.0.1:8700
 * fallback is only for contexts without an http origin, such as unit tests.
 */
export function defaultServerUrl() {
  const configured = typeof window !== 'undefined' ? window.GARRISON_CONFIG?.apiUrl : '';
  if (configured) return String(configured).replace(/\/$/, '');
  if (typeof window !== 'undefined' && window.location?.origin && window.location.origin.startsWith('http')) {
    return window.location.origin;
  }
  return 'http://127.0.0.1:8700';
}

/**
 * Whether the sign-in page may offer "Use a different server". Always in a development build; in the shipped image
 * only when the operator allowed extra origins with GARRISON_CSP_CONNECT_SRC, which makes the entrypoint write
 * allowCustomServer: true into /config.js. Without it the Content-Security-Policy would block any other origin anyway.
 * The dev argument exists so tests can check the production behavior.
 */
export function customServerAllowed(dev = import.meta.env.DEV) {
  if (dev) return true;
  return typeof window !== 'undefined' && window.GARRISON_CONFIG?.allowCustomServer === true;
}

/** True for an absolute http or https URL. */
export function isHttpUrl(value) {
  try {
    const u = new URL(String(value || ''));
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * The server URL remembered from an earlier sign-in, or '' when there is none. A remembered value counts only while
 * the override is available; otherwise the stale entry is removed so nothing can reuse it.
 */
export function storedServerUrl(dev = import.meta.env.DEV) {
  let saved = '';
  try {
    saved = localStorage.getItem(STORAGE_KEYS.serverUrl) || '';
  } catch {
    return '';
  }
  if (!saved) return '';
  if (!customServerAllowed(dev) || !isHttpUrl(saved)) {
    try {
      localStorage.removeItem(STORAGE_KEYS.serverUrl);
    } catch {
      // Storage unavailable: nothing to clean up.
    }
    return '';
  }
  return saved.replace(/\/$/, '');
}

/** The server to use: a remembered override when the override is available, else defaultServerUrl(). */
export function resolveServerUrl(dev = import.meta.env.DEV) {
  return storedServerUrl(dev) || defaultServerUrl();
}

// Development defaults pre-filled into the login form.
export const DEV_DEFAULTS = {
  tenantId: 'default',
  email: 'admin@garrison',
  accessKey: 'access_garrison_default'
};

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100, 250, 500, 1000];
export const DEFAULT_PAGE_SIZE = 25;

// Auto-refresh interval options, in seconds. 0 disables.
export const AUTO_REFRESH_OPTIONS = [0, 5, 15, 30, 60, 120, 300];
export const DEFAULT_AUTO_REFRESH = 15;

export const HTTP_METHODS = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD'];

// Enumerations mirrored from Garrison.Core.Enums (string values on the wire).
export const ENUMS = {
  harnessType: ['ClaudeCode', 'Codex', 'Mux', 'GeminiCli', 'Generic', 'ProviderApi', 'OpenCode', 'Pi'],
  promptDelivery: ['Stdin', 'Argument', 'File', 'CodexAppServer'],
  systemPromptDelivery: ['File', 'Argument', 'Environment', 'PrependToPrompt', 'None'],
  mcpConfigFormat: ['None', 'ClaudeJson', 'CodexToml', 'MuxJson', 'GeminiSettings', 'OpenCodeJson', 'PiJson'],
  outputParser: ['ClaudeStreamJson', 'CodexJsonl', 'CodexAppServer', 'MuxJsonl', 'GeminiStreamJson', 'GenericJsonl', 'PlainText', 'ProviderApiJsonl', 'OpenCodeJsonl', 'PiJsonl'],
  resultSource: ['ParserFinalEvent', 'LastMessageFile', 'Stdout'],
  successPolicy: ['FinalEvent', 'ExitCode', 'FinalEventAndExitCode'],
  fileBaseDirectory: ['Config', 'Workspace', 'Home'],
  promptTemplateKind: ['System', 'Task', 'Fragment', 'ToolDescription', 'ConfigFile', 'Other'],
  mcpTransport: ['Http', 'Stdio'],
  secretKind: ['AnthropicApiKey', 'ClaudeCodeOAuthToken', 'OpenAiApiKey', 'CodexAuthJson', 'GeminiApiKey', 'GenericEnv', 'GenericFile', 'BearerToken', 'BasicAuth', 'GitCredential'],
  secretStatus: ['Ok', 'NeedsReauthentication'],
  workspaceKind: ['Empty', 'GitRepository', 'Seeded', 'PersistentVolume'],
  runExecutor: ['Process', 'KubernetesJob', 'RemoteA2A', 'RemoteMcp'],
  workspaceRetention: ['Delete', 'Keep', 'KeepOnFailure'],
  artifactStoreKind: ['Database', 'Filesystem', 'S3'],
  agentKind: ['Hosted', 'Remote'],
  agentInputMode: ['Text', 'Structured'],
  delegationMode: ['None', 'AllowList', 'Any'],
  remoteProtocol: ['A2A', 'Mcp'],
  resourceBindingKind: ['McpServer', 'Secret'],
  argumentOverrideOperation: ['Append', 'Prepend', 'Remove', 'Replace'],
  runOverrideValidation: ['Any', 'Enum', 'Regex', 'IntegerRange'],
  nodeStatus: ['Ready', 'Draining', 'Cordoned', 'Lost', 'Offline'],
  controlNodeStatus: ['Starting', 'Ready', 'Draining', 'Offline'],
  backplane: ['Local', 'Polling', 'PostgresNotify'],
  runStatus: ['Pending', 'Queued', 'Leased', 'Running', 'Cancelling', 'Succeeded', 'Failed', 'Cancelled', 'TimedOut', 'Rejected', 'Suspended'],
  runOutcome: ['None', 'Succeeded', 'HarnessFailed', 'NotInstalled', 'NotCredentialed', 'McpPreflightFailed', 'NodeLost', 'OutputLimitExceeded', 'SchemaValidationFailed', 'TimedOut', 'Cancelled', 'StaleLease', 'CompileFailed', 'WorkspaceFailed', 'Rejected', 'InternalError', 'NoCapableWorker', 'RepetitionDetected', 'NoProgress', 'PodFailed', 'ConversationStateLost', 'AssetIntegrityFailed'],
  runBlockedReason: ['NoReadyWorker', 'NoCapableWorker', 'NoMatchingPool', 'NoIsolatingWorker', 'NoToolWorker'],
  // Deployment and run trust level (P11.14): Untrusted runs need at least Container isolation.
  trustLevel: ['Trusted', 'Untrusted'],
  // Deployment and run effect policy (P12.29): what happens to a started run whose worker is lost.
  effectPolicy: ['AtMostOnce', 'AtLeastOnce', 'Journaled'],
  conversationFallbackReason: ['AffinityNodeLost', 'AffinityWaitExpired', 'WorkspaceLost', 'SessionMissing', 'HarnessChanged', 'ResumeUnsupported', 'ExecutorWithoutState'],
  runEventType: ['Lifecycle', 'AssistantText', 'Thinking', 'ToolCall', 'ToolResult', 'Usage', 'Progress', 'Warning', 'Error', 'Stdout', 'Stderr', 'Result'],
  permissionType: ['Permit', 'Deny'],
  resourceScope: ['Tenant', 'Resource'],
  usageQuotaScope: ['Tenant', 'Agent', 'Deployment'],
  resourceType: ['All', 'Account', 'Tenant', 'Admin', 'User', 'Credential', 'Session', 'Role', 'Permission', 'Assignment', 'Audit', 'RequestHistory', 'Settings', 'HarnessProfile', 'PromptTemplate', 'Agent', 'Deployment', 'McpServer', 'Secret', 'Workspace', 'ArtifactStore', 'ModelPrice', 'UsageQuota', 'Run', 'Node', 'NodePool', 'Manifest', 'Conversation', 'Approval', 'Artifact', 'Pipeline', 'PipelineRun', 'Trigger', 'NotificationEndpoint', 'AgentRevision', 'Promotion', 'AgentAsset', 'ConversationFileSpace', 'Capability', 'FanOutGroup', 'AgenticApp', 'StudioDraft', 'Mandate', 'Escalation', 'Freeze', 'Memory', 'Report', 'AgentMessage', 'Organization', 'ChangeRule', 'EvalSet', 'EvalRun', 'ShadowTrial', 'CanaryRelease'],
  // Agent revisions and promotions (AD1).
  agentRevisionState: ['Draft', 'Published'],
  promotionKind: ['Promote', 'Rollback'],
  promotionOutcome: ['Applied', 'RolledBack'],
  revisionChangeType: ['Changed', 'Added', 'Removed'],
  // Agent assets (AD2).
  agentAssetKind: ['SystemPrompt', 'Skill', 'ReferenceFile', 'DocumentTemplate'],
  // Capability catalog (AD4).
  capabilityKind: ['Agent', 'McpTool', 'HarnessBuiltIn'],
  capabilityOrigin: ['Derived', 'Manual'],
  capabilityHintStatus: ['Unknown', 'Known'],
  // Agentic apps (AD6): who may use an app's chat UI.
  appAuthMode: ['TenantUsers', 'AppUsers', 'Anonymous'],
  // Agent studio (AD7): draft statuses, item operations, and what applying an item would do.
  studioDraftStatus: ['Open', 'PendingApproval', 'Applied', 'Discarded'],
  studioDraftOperation: ['Upsert', 'Delete'],
  studioDiffChange: ['Create', 'Update', 'Delete', 'Unchanged', 'Failed'],
  // Fan-out groups (AD5): child runs started together and joined under a policy, a budget, and a deadline.
  fanOutGroupStatus: ['Running', 'Joined', 'TimedOut', 'BudgetExceeded', 'Cancelled'],
  fanOutJoinPolicy: ['All', 'Any', 'Quorum'],
  operationType: ['All', 'Create', 'Read', 'Write', 'Update', 'Delete', 'Execute', 'Admin'],
  auditEventType: ['AuthSuccess', 'AuthFailure', 'SessionIssued', 'SessionRevoked', 'CredentialCreated', 'CredentialRotated', 'CredentialUsed', 'AuthorizationDenied', 'AuthorizationBypass', 'RoleChanged', 'PermissionChanged', 'AssignmentChanged', 'ConfigurationChanged', 'SecretChanged', 'SecretRevealed', 'SettingsChanged', 'RestartRequested', 'ManifestApplied', 'NodeRegistered', 'NodeStatusChanged', 'RunCancelled', 'ConversationDeleted', 'ApprovalDecided', 'PipelineReviewDecided', 'PipelineRunCancelled', 'SigningSecretRotated', 'QueueFull', 'FreezeApplied', 'FreezeLifted', 'KillSwitchChanged', 'BoardDirectionGiven', 'OrgBudgetFrozen', 'UnitCascadeCancelled', 'MandatePaused', 'MandateResumed', 'MandateWoken', 'MandateDeleted', 'EscalationAnswered', 'EscalationCancelled'],
  // Permission approvals (P12.3).
  approvalStatus: ['Pending', 'Approved', 'Denied', 'Expired', 'Cancelled'],
  approvalDecision: ['Allow', 'Deny'],
  approvalSource: ['Rule', 'Default', 'User', 'Timeout', 'Cancelled', 'DurableResume'],
  approvalRuleAction: ['Allow', 'Deny', 'Ask'],
  approvalKind: ['Tool', 'Command', 'FileChange', 'DraftApply'],
  // Pipelines (P12.9): ordered agent stages with optional review gates.
  pipelineRunStatus: ['Running', 'AwaitingReview', 'Cancelling', 'Succeeded', 'Failed', 'Cancelled', 'TimedOut'],
  pipelineRunOutcome: ['None', 'Succeeded', 'StageFailed', 'StageStartFailed', 'ReviewRejected', 'ReviewExpired', 'Cancelled', 'TimedOut', 'InternalError'],
  pipelineStageStatus: ['Pending', 'Running', 'AwaitingReview', 'Succeeded', 'Failed', 'Cancelled'],
  pipelineReviewStatus: ['Pending', 'Approved', 'ChangesRequested', 'Rejected', 'Expired', 'Cancelled'],
  pipelineReviewDecision: ['Approve', 'RequestChanges', 'Reject'],
  pipelineReviewSource: ['User', 'Timeout', 'Cancelled'],
  // Triggers (P12.5): cron schedules and signed webhooks that start runs or pipeline runs.
  triggerType: ['Cron', 'Webhook'],
  // AA11.3: EvalSet schedules eval runs against a deployment's recent inputs (a check agents cannot grade).
  triggerTargetType: ['Agent', 'Pipeline', 'EvalSet'],
  triggerFireSource: ['Cron', 'Webhook', 'Manual'],
  triggerFireOutcome: ['Started', 'Failed', 'Skipped'],
  // Notifications (P12.14): outbound signed webhooks about runs, pipeline runs, and approvals.
  notificationEvent: ['RunSucceeded', 'RunFailed', 'RunCancelled', 'RunTimedOut', 'PipelineCompleted', 'PipelineFailed', 'ApprovalRequested', 'EscalationRaised', 'EscalationExpired', 'FreezeApplied', 'MandateCapReached', 'ReportUnhealthy', 'OrgProposalApplied', 'CanaryRolledBack', 'BoardBrief', 'OrgBudgetFrozen', 'Test'],
  notificationDeliveryStatus: ['Pending', 'Delivering', 'Succeeded', 'Failed'],
  runKind: ['Invoke', 'Delegated', 'Test', 'Retry', 'Pipeline', 'Trigger', 'Keeper', 'Message', 'Eval', 'Shadow'],
  // Keepers (AA1): mandates an agent keeps on a wake schedule, their revisions, and their ticks.
  mandateStatus: ['Draft', 'Active', 'Paused', 'Frozen', 'CapReached', 'Retired'],
  mandateRevisionState: ['Draft', 'Published'],
  mandateRevisionSource: ['Human', 'Board', 'Executive', 'Architect'],
  wakeMode: ['Fixed', 'Backoff'],
  wakeSource: ['Timer', 'Manual', 'Message', 'EscalationAnswer', 'Webhook', 'Report'],
  tickOutcome: ['Quiet', 'Acted', 'Attention', 'Escalated', 'Failed', 'Skipped', 'Unreported'],
  // Escalations (AA2): questions runs raise for a person, a role, or another agent.
  escalationStatus: ['Open', 'Answered', 'Expired', 'Cancelled', 'Withdrawn'],
  escalationSeverity: ['Info', 'Warning', 'Urgent'],
  escalationMode: ['NonBlocking', 'Blocking'],
  escalationTargetKind: ['User', 'Role', 'Agent', 'Manager'],
  escalationTimeoutAction: ['UseDefaultAnswer', 'Cancel', 'EscalateUp'],
  escalationResolutionSource: ['User', 'Agent', 'Timeout', 'Raiser', 'System'],
  // Brakes (AA3): what a freeze stops. TenantAutonomy is the kill switch; OrgUnit and Organization arrive with
  // organizations (AA7) and are refused until then.
  freezeTargetKind: ['Agent', 'Deployment', 'Mandate', 'App', 'OrgUnit', 'Organization', 'TenantAutonomy'],
  // Scoped memory (AA4): where an entry lives. OrgUnit and Organization hold entries once organizations exist (AA7).
  memoryScopeKind: ['Agent', 'App', 'OrgUnit', 'Organization'],
  // Reports (AA5): what runs and people file upward, how things stand, and who should read them.
  reportKind: ['Status', 'Incident', 'Decision', 'Handoff', 'Brief'],
  reportHealth: ['Healthy', 'Degraded', 'Unhealthy', 'Unknown'],
  reportAudience: ['Manager', 'Chain', 'Board'],
  reportIssueSeverity: ['Low', 'Medium', 'High'],
  // Messages between agents (AA6): where a message is in its life, how urgent it is, and why loop guards refused one.
  messageStatus: ['Queued', 'Delivered', 'Acknowledged', 'Expired', 'Rejected'],
  messageUrgency: ['Normal', 'Urgent'],
  messageRejection: ['HopLimit', 'LineRate', 'ThreadBudget', 'NoLine', 'Frozen'],
  // Organizations (AA7): an organization's life, the windows a unit budget covers, and where an org revision stands.
  organizationStatus: ['Draft', 'Active', 'Frozen', 'Retired'],
  budgetPeriod: ['Day', 'Month'],
  orgRevisionState: ['Draft', 'Published', 'Superseded'],
  // Executive authority (AA8): what a deployment's run token may manage (OrgSubtree makes the agent leading a unit an
  // executive over the units below it), and the classes of change a person's change rule can pre-approve.
  managementAccess: ['None', 'Drafts', 'OrgSubtree'],
  changeClass: ['PromptRetune', 'WakeTuning', 'MandateTextEdit', 'AddWorker', 'RemoveWorker', 'ModelChange', 'DeploymentWeight', 'Restructure', 'CredentialBinding'],
  // Evaluation, shadow trials, and canary releases (AA9): eval set states and origins, case scorers, eval run status,
  // target, and input mode, shadow trial status, and canary release status.
  evalSetState: ['Draft', 'Approved'],
  evalSetOrigin: ['Human', 'Evaluator', 'Playground'],
  evalScorer: ['ExactMatch', 'Contains', 'JsonSchemaValid', 'Judge'],
  evalRunStatus: ['Pending', 'Running', 'Completed', 'Failed', 'Cancelled'],
  // AA11.6: what an organization rollback does with keeper ticks in flight.
  rollbackActiveTicks: ['Finish', 'Cancel'],
  evalRunTarget: ['AgentRevision', 'Deployment'],
  evalRunInputMode: ['Cases', 'RecentInputs'],
  shadowTrialStatus: ['Running', 'Completed', 'Stopped', 'Failed'],
  canaryStatus: ['Running', 'Promoted', 'RolledBack', 'Aborted'],
  credentialAuthMode: ['DirectHeader', 'SignedRequest', 'SessionExchange', 'Hybrid'],
  principalType: ['Administrator', 'User', 'Credential', 'Run']
};

export const TERMINAL_RUN_STATUSES = ['Succeeded', 'Failed', 'Cancelled', 'TimedOut', 'Rejected'];

/** Semantic tone for a run status pill. */
export function runStatusTone(status) {
  switch (status) {
    case 'Succeeded':
      return 'success';
    case 'Failed':
    case 'TimedOut':
    case 'Rejected':
      return 'danger';
    case 'Cancelled':
    case 'Cancelling':
      return 'warning';
    case 'Running':
    case 'Leased':
      return 'info';
    default:
      return 'neutral';
  }
}

/** Semantic tone for an approval status pill: Pending needs a person, Approved and Denied are final verdicts. */
export function approvalStatusTone(status) {
  switch (status) {
    case 'Pending':
      return 'warning';
    case 'Approved':
      return 'success';
    case 'Denied':
      return 'danger';
    default:
      return 'neutral';
  }
}

/** Semantic tone for an approval decision or rule action pill (Allow, Deny, Ask). */
export function approvalActionTone(action) {
  switch (action) {
    case 'Allow':
      return 'success';
    case 'Deny':
      return 'danger';
    case 'Ask':
      return 'warning';
    default:
      return 'neutral';
  }
}

/** Approval timeout range in seconds (deployment approvalTimeoutSeconds), and the server default. */
export const APPROVAL_TIMEOUT = { min: 10, max: 3600, default: 300 };

/** How often the sidebar badge re-reads the pending approval count, in milliseconds, when no live push arrives. */
export const APPROVAL_POLL_MS = 30000;

/** Pipeline run statuses after which nothing changes unless someone retries the run (P12.9). */
export const TERMINAL_PIPELINE_RUN_STATUSES = ['Succeeded', 'Failed', 'Cancelled', 'TimedOut'];

/** Pipeline run statuses POST pipeline-runs/{id}/retry accepts: it resumes at the stage where the run stopped. */
export const RETRYABLE_PIPELINE_RUN_STATUSES = ['Failed', 'TimedOut', 'Cancelled'];

/**
 * Pipeline definition ranges, matching the server's validation (P12.9). Durations are seconds; 0 means no limit for
 * maxDurationSeconds and wait indefinitely for reviewTimeoutSeconds. maxStages is the default of the cluster setting
 * Runtime.PipelineMaxStages; the server enforces the configured value.
 */
export const PIPELINE_LIMITS = {
  maxDurationSeconds: { min: 0, max: 2592000, default: 0 },
  outputCharLimit: { min: 1000, max: 200000, default: 16000 },
  maxAttempts: { min: 1, max: 5, default: 1 },
  reviewTimeoutSeconds: { min: 0, max: 2592000, default: 0 },
  maxRevisions: { min: 0, max: 10, default: 3 },
  maxStages: 20,
  commentMax: 8000
};

/** How often (ms) a pipeline run page re-reads the run while it is unfinished and no live push arrives. */
export const PIPELINE_RUN_POLL_MS = 3000;

/** How often a keeper's page re-reads it when the live mandate channel is unavailable (AA1.16). */
export const KEEPER_POLL_MS = 10000;

/** Semantic tone for a pipeline run status pill. */
export function pipelineRunStatusTone(status) {
  switch (status) {
    case 'Succeeded':
      return 'success';
    case 'Failed':
    case 'TimedOut':
      return 'danger';
    case 'Cancelled':
    case 'Cancelling':
    case 'AwaitingReview':
      return 'warning';
    case 'Running':
      return 'info';
    default:
      return 'neutral';
  }
}

/** Semantic tone for a pipeline stage status pill. */
export function pipelineStageStatusTone(status) {
  switch (status) {
    case 'Succeeded':
      return 'success';
    case 'Failed':
      return 'danger';
    case 'Cancelled':
    case 'AwaitingReview':
      return 'warning';
    case 'Running':
      return 'info';
    default:
      return 'neutral';
  }
}

/** Semantic tone for a pipeline review status pill: Pending needs a person. */
export function pipelineReviewStatusTone(status) {
  switch (status) {
    case 'Pending':
    case 'ChangesRequested':
      return 'warning';
    case 'Approved':
      return 'success';
    case 'Rejected':
      return 'danger';
    default:
      return 'neutral';
  }
}

/** Semantic tone for a pipeline review decision pill. */
export function pipelineReviewDecisionTone(decision) {
  switch (decision) {
    case 'Approve':
      return 'success';
    case 'Reject':
      return 'danger';
    case 'RequestChanges':
      return 'warning';
    default:
      return 'neutral';
  }
}

/** Events a notification endpoint can subscribe to (Test is only sent by the test action). */
export const SUBSCRIBABLE_NOTIFICATION_EVENTS = ['RunSucceeded', 'RunFailed', 'RunCancelled', 'RunTimedOut', 'PipelineCompleted', 'PipelineFailed', 'ApprovalRequested', 'EscalationRaised', 'EscalationExpired', 'FreezeApplied', 'MandateCapReached', 'ReportUnhealthy', 'OrgProposalApplied', 'CanaryRolledBack', 'BoardBrief', 'OrgBudgetFrozen'];

/**
 * Escalation targets a person can pick for a keeper's default (AA2): Manager needs an organization (AA7) and is refused
 * until then, so the dashboard leaves it out.
 */
export const ESCALATION_TARGET_KINDS = ['User', 'Role', 'Agent'];

/** Escalation answer bounds, mirroring the server (AA2): the free-text answer holds at most 8000 characters. */
export const ESCALATION_LIMITS = { answerMax: 8000, reasonMax: 8000 };

/** Targets a person can freeze from the dashboard (AA3): the kill switch has its own control. */
export const FREEZE_TARGET_KINDS = ['Agent', 'Deployment', 'Mandate', 'App', 'OrgUnit', 'Organization'];

/** Freeze bounds, mirroring the server (AA3): a freeze, lift, or kill switch reason holds at most 2000 characters. */
export const FREEZE_LIMITS = { reasonMax: 2000 };

/**
 * Report bounds, mirroring the server (AA5): a title holds 1 to 256 characters, and the body at most 32768 UTF-8 bytes
 * by default (Reports.MaxBodyBytes on the server may differ; the server has the last word). The metric series reads
 * up to 500 points by default (the server allows 1 to 5000).
 */
export const REPORT_LIMITS = { titleMax: 256, bodyMaxBytes: 32768, metricPoints: 500 };

/** Semantic tone for a report health pill. */
export function reportHealthTone(health) {
  switch (health) {
    case 'Healthy':
      return 'success';
    case 'Degraded':
      return 'warning';
    case 'Unhealthy':
      return 'danger';
    default:
      return 'neutral';
  }
}

/** Semantic tone for a report issue severity pill. */
export function reportIssueSeverityTone(severity) {
  switch (severity) {
    case 'High':
      return 'danger';
    case 'Medium':
      return 'warning';
    default:
      return 'info';
  }
}

/**
 * Message bounds, mirroring the server (AA6): a subject holds 1 to 256 characters, the body at most 16384 UTF-8 bytes
 * by default (Messaging.MaxBodyBytes on the server may differ; the server has the last word), and a time to live is 1
 * to 31536000 seconds (one year).
 */
export const MESSAGE_LIMITS = { subjectMax: 256, bodyMaxBytes: 16384, ttlMin: 1, ttlMax: 31536000 };

/** Semantic tone for a message status pill. */
export function messageStatusTone(status) {
  switch (status) {
    case 'Delivered':
      return 'info';
    case 'Acknowledged':
      return 'success';
    case 'Expired':
      return 'warning';
    case 'Rejected':
      return 'danger';
    default:
      return 'neutral';
  }
}

/** Semantic tone for an organization status pill. */
export function organizationStatusTone(status) {
  switch (status) {
    case 'Active':
      return 'success';
    case 'Frozen':
      return 'info';
    case 'Retired':
      return 'warning';
    default:
      return 'neutral';
  }
}

/** Semantic tone for an org revision state pill. */
export function orgRevisionStateTone(state) {
  switch (state) {
    case 'Published':
      return 'success';
    case 'Draft':
      return 'info';
    default:
      return 'neutral';
  }
}

/**
 * Organization bounds, mirroring the server (AA7): an organization or unit name holds 1 to 128 characters, a
 * description at most 2000, a mission at most 8000, a lead or member title at most 128, and a revision note at most
 * 2000. A unit budget is a positive amount in US dollars. The budget freeze margin (AA11.5) is 0 to 100 percent, default
 * 10: a subtree is frozen when its spend reaches the budget plus that margin. A cascade cancel reason holds at most 1024.
 */
export const ORGANIZATION_LIMITS = { nameMax: 128, descriptionMax: 2000, missionMax: 8000, titleMax: 128, noteMax: 2000, budgetFreezeMargin: { min: 0, max: 100, default: 10 }, cascadeReasonMax: 1024 };

/**
 * Performance window bounds (AA11.1): the default window is the last 7 days, and a custom window spans at most 90 days.
 */
export const PERFORMANCE_LIMITS = { defaultWindow: '7d', maxSpanDays: 90 };

/**
 * Change rule bounds, mirroring the server (AA8): a name holds 1 to 128 characters, a description at most 2000, and a
 * rule has at most 32 limits. Limit bounds are zero or more.
 */
export const CHANGE_RULE_LIMITS = { nameMax: 128, descriptionMax: 2000, limitsMax: 32 };

/**
 * The limit names each change class accepts (AA8, ChangeRuleMatcher.KnownLimitNames): count (how many changes of the
 * class one proposal may hold) for every class, the wake schedule values for WakeTuning, and weight for
 * DeploymentWeight.
 */
export const CHANGE_RULE_LIMIT_NAMES = {
  PromptRetune: ['count'],
  WakeTuning: ['count', 'minIntervalSeconds', 'maxIntervalSeconds', 'backoffFactor', 'jitterPercent'],
  MandateTextEdit: ['count'],
  AddWorker: ['count'],
  RemoveWorker: ['count'],
  ModelChange: ['count'],
  DeploymentWeight: ['count', 'weight'],
  Restructure: ['count'],
  CredentialBinding: ['count']
};

/**
 * Evaluation bounds, mirroring the server (AA9): a set name holds 1 to 128 characters, a description at most 2000, a
 * judge agent name at most 128, a tag at most 64, a case name at most 256; a check weight is 0 to 100 (default 1); a
 * threshold and a score are 0 to 1; a budget is 0 to 100000 USD; recent inputs are 1 to 1000 (default 20). A shadow
 * trial samples 1 to 100 percent (default 10) and its name holds at most 128 characters. A canary release has 1 to 20
 * steps of 1 to 100 percent (strictly increasing, the last 100), 0 to 1000000 minimum runs (default 20), and 0 to 43200
 * minimum minutes (default 10), with a maximum error rate of 0 to 100 percent (default 5). Reasons hold at most 2000.
 */
export const EVAL_LIMITS = {
  nameMax: 128,
  descriptionMax: 2000,
  judgeAgentMax: 128,
  tagMax: 64,
  caseNameMax: 256,
  weightMax: 100,
  budgetMax: 100000,
  recentInputsMax: 1000,
  recentInputsDefault: 20,
  samplePercentDefault: 10,
  stepsMax: 20,
  minimumRunsMax: 1000000,
  minimumRunsDefault: 20,
  minimumMinutesMax: 43200,
  minimumMinutesDefault: 10,
  maxErrorRateDefault: 5,
  reasonMax: 2000
};

/** Semantic tone for a message urgency pill. */
export function messageUrgencyTone(urgency) {
  return urgency === 'Urgent' ? 'danger' : 'neutral';
}

/** Trigger and notification endpoint ranges, matching the server's validation (P12.5, P12.14). */
export const TRIGGER_LIMITS = {
  priority: { min: -100, max: 100, default: 0 },
  resultTextMaxChars: { min: 1, max: 16000, default: 1000 },
  descriptionMax: 4000,
  // AA11.3: recent inputs an EvalSet trigger's eval run replays, 1 to 50 (default 20, the eval run default).
  evalRecentInputCount: { min: 1, max: 50, default: 20 }
};

/**
 * Keeper (mandate) bounds, mirroring the server (AA1): names follow the trigger rule, text fields hold at most 8000
 * characters, a revision has at most 50 signals, intervals run from 10 seconds to 30 days (the cluster settings
 * Autonomy.MinIntervalSeconds and Autonomy.MaxIntervalSeconds narrow that further), backoff factor from 1 to 10, and
 * jitter from 0 to 50 percent.
 */
export const MANDATE_LIMITS = {
  descriptionMax: 4000,
  textMax: 8000,
  changeNoteMax: 1024,
  signalsMax: 50,
  signalNameMax: 128,
  signalDescriptionMax: 2000,
  interval: { min: 10, max: 2592000 },
  minIntervalDefault: 900,
  maxIntervalDefault: 86400,
  backoffFactor: { min: 1, max: 10, default: 2 },
  jitterPercent: { min: 0, max: 50 },
  budgetUsd: { min: 0, max: 1000000 },
  maxTokensPerTick: { min: 0, max: 100000000 }
};

/** Semantic tone for a mandate status pill. */
export function mandateStatusTone(status) {
  switch (status) {
    case 'Active':
      return 'success';
    case 'Paused':
    case 'Draft':
      return 'neutral';
    case 'Frozen':
    case 'CapReached':
      return 'warning';
    case 'Retired':
      return 'neutral';
    default:
      return 'neutral';
  }
}

/** Semantic tone for a keeper tick outcome pill. */
export function tickOutcomeTone(outcome) {
  switch (outcome) {
    case 'Quiet':
      return 'neutral';
    case 'Acted':
      return 'success';
    case 'Attention':
    case 'Escalated':
    case 'Unreported':
      return 'warning';
    case 'Failed':
      return 'danger';
    case 'Skipped':
      return 'info';
    default:
      return 'neutral';
  }
}

/** Semantic tone for an escalation status pill. */
export function escalationStatusTone(status) {
  switch (status) {
    case 'Open':
      return 'warning';
    case 'Answered':
      return 'success';
    case 'Expired':
      return 'danger';
    default:
      return 'neutral';
  }
}

/** Semantic tone for an escalation severity pill. */
export function escalationSeverityTone(severity) {
  switch (severity) {
    case 'Urgent':
      return 'danger';
    case 'Warning':
      return 'warning';
    default:
      return 'info';
  }
}

/** Semantic tone for a trigger fire outcome pill. */
export function triggerFireOutcomeTone(outcome) {
  switch (outcome) {
    case 'Started':
      return 'success';
    case 'Failed':
      return 'danger';
    case 'Skipped':
      return 'warning';
    default:
      return 'neutral';
  }
}

/** Semantic tone for a notification delivery status pill. */
export function notificationDeliveryStatusTone(status) {
  switch (status) {
    case 'Succeeded':
      return 'success';
    case 'Failed':
      return 'danger';
    case 'Delivering':
      return 'info';
    case 'Pending':
      return 'warning';
    default:
      return 'neutral';
  }
}

/** Semantic tone for a node status pill. */
export function nodeStatusTone(status) {
  switch (status) {
    case 'Ready':
      return 'success';
    case 'Draining':
    case 'Cordoned':
      return 'warning';
    case 'Lost':
    case 'Offline':
      return 'danger';
    default:
      return 'neutral';
  }
}

/** Semantic tone for a control node (control-plane replica) status pill. */
export function controlNodeStatusTone(status) {
  switch (status) {
    case 'Ready':
      return 'success';
    case 'Starting':
      return 'info';
    case 'Draining':
      return 'warning';
    case 'Offline':
      return 'danger';
    default:
      return 'neutral';
  }
}

/**
 * Chart range presets. Bucket sizes and counts are exact: Last Hour 60 x 1 minute, Last Day 96 x 15 minutes,
 * Last Week 84 x 2 hours, Last Month 120 x 6 hours.
 */
export const REQUEST_RANGES = {
  hour: { id: 'hour', bucketMinutes: 1, bucketCount: 60, windowMs: 60 * 60 * 1000 },
  day: { id: 'day', bucketMinutes: 15, bucketCount: 96, windowMs: 24 * 60 * 60 * 1000 },
  week: { id: 'week', bucketMinutes: 120, bucketCount: 84, windowMs: 7 * 24 * 60 * 60 * 1000 },
  month: { id: 'month', bucketMinutes: 360, bucketCount: 120, windowMs: 30 * 24 * 60 * 60 * 1000 }
};

/** Compute { fromUtc, toUtc, bucketMinutes } for a chart range preset. */
export function requestRangeToParams(rangeId, now = new Date()) {
  const range = REQUEST_RANGES[rangeId] || REQUEST_RANGES.day;
  const from = new Date(now.getTime() - range.windowMs);
  return { fromUtc: from.toISOString(), toUtc: now.toISOString(), bucketMinutes: range.bucketMinutes };
}

/** Sample manifest applied by the setup wizard: a fake-harness agent that needs no credentials. */
export const SAMPLE_MANIFEST = `apiVersion: garrison/v1
kind: Agent
metadata:
  name: echo-agent
spec:
  displayName: Echo Agent
  description: Sample agent backed by the built-in fake harness. Echoes its input.
  exposure: { a2a: true, mcpTool: false }
---
apiVersion: garrison/v1
kind: Deployment
metadata:
  name: echo-agent-default
spec:
  agent: echo-agent
  harnessProfile: builtin/fake
  timeoutSeconds: 120
`;
