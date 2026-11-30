/**
 * Garrison SDK for JavaScript and TypeScript (Node 18+ and browsers).
 *
 * Responses are plain objects with the server's camelCase field names. The interfaces below type the most
 * commonly used fields; every object may carry additional fields documented in REST_API.md.
 */

import { AppGatewayClient, DEFAULT_BASE_URL, TERMINAL_STATUSES } from "./gateway.js";
import type { AppGatewayClientOptions } from "./gateway.js";
import { GarrisonError } from "./errors.js";
import { queryString, readServerSentEvents, seg } from "./http.js";

export * from "./gateway.js";

export type Json = Record<string, any>;

export interface EnumerationResult<T> {
  success: boolean;
  maxResults: number;
  skip: number;
  totalRecords: number;
  recordsRemaining: number;
  endOfResults: boolean;
  timestampUtc: string;
  objects: T[];
}

export interface EnumerationQuery {
  maxResults?: number;
  skip?: number;
  ordering?: "CreatedDescending" | "CreatedAscending" | "NameAscending" | "NameDescending";
  search?: string;
  activeOnly?: boolean;
  includeBuiltIn?: boolean;
}

export interface TokenResponse { token: string; expiresUtc: string; tenantId?: string; sessionId: string; principalType: string; }

/** Control-plane replica status. */
export type ControlNodeStatus = "Starting" | "Ready" | "Draining" | "Offline";

/** A control-plane replica (control node). isLeader and leaderEpoch come from the coordination lease. */
export interface ControlNode extends Json {
  id: string;
  name: string;
  hostname?: string;
  address?: string;
  version?: string;
  schemaVersion: number;
  backplane?: string;
  status: ControlNodeStatus;
  startedUtc: string;
  lastHeartbeatUtc: string;
  activeRequests: number;
  openStreams: number;
  heldLongPolls: number;
  isLeader: boolean;
  /** Present on the leader only. */
  leaderEpoch?: number;
  /** Node ID of the replica that answered; present on single-record reads. */
  respondingNodeId?: string;
}

/** A page of control nodes, with the node ID of the replica that answered. */
export interface ControlNodeListResponse extends EnumerationResult<ControlNode> {
  respondingNodeId: string;
}

/** Warning codes in FieldWarning.code. ValueClamped: the value was outside its allowed range and the nearest allowed value was stored. */
export type FieldWarningCode = "ValueClamped";

/**
 * A request field that was accepted but not stored as given (I-08), for example a number outside its range that was
 * clamped. Returned in the warnings array of create and update responses for agents, deployments, harness profiles,
 * MCP servers, and workspace templates, and on manifest apply items. Never stored on the resource itself.
 */
export interface FieldWarning {
  /** Field name as the REST API spells it, for example maxAttempts. */
  field: string;
  /** Stable machine code, for example ValueClamped. Treat unknown codes as informational. */
  code: FieldWarningCode | string;
  /** The value the caller sent, as text; null or absent when there was none. */
  given?: string | null;
  /** The value stored instead, as text; null or absent when nothing was stored. */
  stored?: string | null;
  /** Human-readable explanation naming the field, the given value, the allowed range, and the stored value. */
  message: string;
}

/** Present only on create and update responses, and only when a value was not stored as given; reads never carry it. */
export interface WithWarnings {
  warnings?: FieldWarning[];
}

export interface Agent extends Json, WithWarnings {
  remoteProtocol?: "A2A" | "Mcp" | null;
  remoteEndpointUrl?: string | null;
  remoteCredentialSecretId?: string | null;
  registrationTtlSeconds?: number;
  lastRegisteredUtc?: string | null;
  mcpToolName?: string | null;

  id: string; tenantId: string; name: string; displayName?: string; description?: string; kind?: string;
  delegationMode?: string; skills?: Json[]; tags?: string[];
  /** "Text" (default) or "Structured"; the A2A card advertises application/json for Structured or schema agents. */
  inputMode?: "Text" | "Structured";
  /**
   * JSON Schema document (a JSON value, usually an object) for the input, or null when none. When set, every invocation's
   * input must be a JSON document that matches it; otherwise the server answers 400 with fieldCodes "input" (InputNotJson)
   * or "input.<path>" (InputSchemaViolation). Saving a value that is not a valid JSON Schema fails with field code
   * InvalidJsonSchema on inputSchema.
   */
  inputSchema?: unknown;
  /** JSON Schema document (a JSON value, usually an object) the final output is validated against, or null when none. */
  outputSchema?: unknown;
  /** Read-only: newest published revision (arv_ identifier), or null when none was published. */
  latestPublishedRevisionId?: string | null;
  /** Read-only: the single open draft revision, or null when there is none. */
  draftRevisionId?: string | null;
}

/** Agent revision lifecycle state. */
export type AgentRevisionState = "Draft" | "Published";
/** How one field differs between two revisions. */
export type RevisionChangeType = "Changed" | "Added" | "Removed";
/** Promotion record kind. */
export type PromotionKind = "Promote" | "Rollback";
/** Promotion record outcome; RolledBack once a later rollback reversed it. */
export type PromotionOutcome = "Applied" | "RolledBack";
/** What a promotion record covers: Organization when organizationId is set, App when appId is set, otherwise Agent. */
export type PromotionSubjectKind = "Agent" | "App" | "Organization";
export const PROMOTION_SUBJECT_KINDS: readonly PromotionSubjectKind[] = ["Agent", "App", "Organization"] as const;

/** A prompt template pinned by a revision. pinnedVersion null follows the latest template version. */
export interface AgentRevisionPromptPin { role: string; templateId: string; pinnedVersion: number | null; }

/** An agent asset pinned by a revision. version null (or omitted) follows the asset's current version. */
export interface AgentRevisionAssetPin { assetId: string; version?: number | null; }

/** Kind of agent asset. SystemPrompt assets require promptTemplateId. */
export type AgentAssetKind = "SystemPrompt" | "Skill" | "ReferenceFile" | "DocumentTemplate";
export const AGENT_ASSET_KINDS: readonly AgentAssetKind[] = ["SystemPrompt", "Skill", "ReferenceFile", "DocumentTemplate"];

/** A versioned agent asset. artifactStoreId null stores files in the Garrison database; currentVersion 0 means none yet. */
export interface AgentAsset extends Json {
  id: string; tenantId: string; name: string; kind: AgentAssetKind; description?: string | null;
  promptTemplateId?: string | null; artifactStoreId?: string | null; currentVersion: number; tags?: string[];
  createdUtc: string; lastUpdateUtc: string;
}

/** A file in an asset version. sha256 is lowercase hex; contentBase64 is only present on upload. */
export interface AgentAssetFile {
  path: string; mediaType?: string | null; sizeBytes: number; sha256: string; storageKey?: string | null; contentBase64?: string | null;
}

/** An immutable version of an agent asset. */
export interface AgentAssetVersion extends Json {
  id: string; tenantId: string; assetId: string; number: number; totalBytes: number;
  authorName?: string | null; changeNote?: string | null; files: AgentAssetFile[]; createdUtc: string;
}

/** Owner of a file space: a conversation, or a run whose file space is used. */
export type FileSpaceOwner = "conversations" | "runs";

/** A file in a conversation file space. sha256 is lowercase hex; deleted files appear only with includeDeleted. */
export interface ConversationFile extends Json {
  id: string; tenantId: string; fileSpaceId: string; path: string; currentVersion: number; sizeBytes: number;
  sha256?: string | null; mediaType?: string | null; deleted: boolean; createdUtc: string; lastUpdateUtc: string;
}

/** An immutable version of a conversation file. runId is null for API writes. */
export interface ConversationFileVersion extends Json {
  id: string; tenantId: string; fileId: string; number: number; sizeBytes: number; sha256?: string | null;
  mediaType?: string | null; runId?: string | null; leaseEpoch: number; writtenBy?: string | null; storageKey?: string | null; createdUtc: string;
}

/** Files in a conversation or run file space. fileSpaceId is null until the space exists. */
export interface FileSpaceListing extends Json { fileSpaceId?: string | null; fileCount: number; totalBytes: number; files: ConversationFile[]; }

/** Result of a file space write. conflict is true when baseVersion was stale; path is then the conflict name. */
export interface FileSpaceUploadResult extends Json { requestedPath: string; path: string; version: number; conflict: boolean; sha256?: string | null; }

/** A short-lived download-only URL; fetching it needs no credentials. */
export interface FileDownloadUrl extends Json { url: string; expiresUtc: string; }

/** Options for a file space write. baseVersion 0 means the file must not exist yet; omit it to overwrite unconditionally. */
export interface FileSpaceWriteOptions { baseVersion?: number; mediaType?: string; }

/** Kinds of capability catalog entries. */
export const CAPABILITY_KINDS = ["Agent", "McpTool", "HarnessBuiltIn"] as const;
/** One of {@link CAPABILITY_KINDS}. */
export type CapabilityKind = typeof CAPABILITY_KINDS[number];
/** Derived descriptors follow their source; Manual ones are written through the API. */
export type CapabilityOrigin = "Derived" | "Manual";
/** Unknown until enough runs finish, then Known. */
export type CapabilityHintStatus = "Unknown" | "Known";

/** A node label a run needs when its agent uses a capability, for example garrison.io/tool-pandoc=true. */
export interface CapabilityRequirement { key: string; value: string; }

/** Cost and latency hints from recent finished runs. Every value is null while status is Unknown. */
export interface CapabilityHints {
  status: CapabilityHintStatus; sampleSize: number; medianDurationMs?: number | null; p90DurationMs?: number | null;
  meanCostUsd?: number | null; windowDays: number; computedUtc?: string | null;
}

/**
 * One capability catalog entry: an agent, an MCP tool, or a harness built-in. tenantId is null for descriptors every
 * tenant shares. inputSchema and outputSchema are JSON Schema documents as JSON values (usually objects), null when none.
 */
/** The unit, title, and mandate summary of an Agent capability whose agent holds a position in a live organization. */
export interface CapabilityOrgPlacement {
  organizationId: string; organizationName: string; unitId: string; unitName: string; isLead: boolean;
  title?: string | null; mandateName?: string | null; mandateSummary?: string | null;
}

export interface CapabilityDescriptor extends Json {
  id: string; tenantId?: string | null; name: string; kind: CapabilityKind; origin: CapabilityOrigin; sourceKey: string;
  sourceAgentId?: string | null; sourceRevisionId?: string | null; sourceMcpServerId?: string | null; sourceToolName?: string | null;
  sourceHarnessProfileId?: string | null; sourceHarnessType?: string | null; summary?: string | null;
  inputSchema?: unknown; outputSchema?: unknown; tags: string[]; requirements: CapabilityRequirement[];
  hints: CapabilityHints; refreshWarning?: string | null;
  /** Set for an Agent capability whose agent holds a position in a live organization. */
  org?: CapabilityOrgPlacement | null;
  lastRefreshedUtc?: string | null; createdUtc: string; lastUpdateUtc: string;
}

/**
 * Who may use an agentic app's chat UI. TenantUsers: any active user of the app's tenant. AppUsers (the default): tenant
 * users holding the built-in {@link APP_USER_ROLE} role on the app. Anonymous: anyone with the URL, but only when
 * anonymousEnabled is also true; signed-in users still work.
 */
export const APP_AUTH_MODES = ["TenantUsers", "AppUsers", "Anonymous"] as const;
/** One of {@link APP_AUTH_MODES}. */
export type AppAuthMode = typeof APP_AUTH_MODES[number];
/** Typefaces of an app's chat UI (AppFontEnum). */
export const APP_FONTS = ["System", "Sans", "Serif", "Rounded", "Mono"] as const;
export type AppFont = typeof APP_FONTS[number];
/** The theme an app's chat UI opens in (AppThemeDefaultEnum). Default System. */
export const APP_THEME_DEFAULTS = ["System", "Light", "Dark"] as const;
export type AppThemeDefault = typeof APP_THEME_DEFAULTS[number];
/** Corner styles of an app's chat UI (AppCornerStyleEnum). Default Rounded. */
export const APP_CORNER_STYLES = ["Sharp", "Rounded", "Pill"] as const;
export type AppCornerStyle = typeof APP_CORNER_STYLES[number];
/** Spacing of an app's chat UI (AppDensityEnum). Default Comfortable. */
export const APP_DENSITIES = ["Compact", "Comfortable"] as const;
export type AppDensity = typeof APP_DENSITIES[number];
/**
 * Appearance fields shared by an app and its public info. Every color is #rgb or #rrggbb; a dark color left null is
 * derived from its light color by the app page. starterPrompts holds at most 4, each 1 to 200 characters.
 */
export interface AppAppearance {
  subtitle?: string | null; welcomeTitle?: string | null; composerPlaceholder?: string | null; agentDisplayName?: string | null;
  paletteId?: string | null; darkPrimaryColor?: string | null; darkAccentColor?: string | null; darkBackgroundColor?: string | null;
  darkHeaderColor?: string | null; darkAgentBubbleColor?: string | null; darkConversationListColor?: string | null;
  darkComposerColor?: string | null; darkFilesColor?: string | null; themeDefault?: AppThemeDefault; allowThemeSwitch?: boolean;
  cornerStyle?: AppCornerStyle; density?: AppDensity; showFilesPanel?: boolean; showLanguagePicker?: boolean; showPoweredBy?: boolean;
  starterPrompts?: string[];
}
/**
 * Built-in role that lets a user use one agentic app's chat UI. Assign it with resource scope on the app identifier; it
 * grants nothing in the management API.
 */
export const APP_USER_ROLE = "AppUser";
/** Resource type name of agentic apps in permissions and the operation scope map. */
export const APP_RESOURCE_TYPE = "AgenticApp";

/** One agent in an agentic app. agentId accepts an agent name on create and update; agentName is filled in on read. */
export interface AgenticAppMember { agentId: string; agentName?: string | null; role?: string | null; }

/**
 * A call one member may make to another (a name is accepted for either end on create and update). fanOutAllowed
 * (default true) lets the caller reach the callee through garrison_fan_out.
 */
export interface AgenticAppEdge { callerAgentId: string; calleeAgentId: string; fanOutAllowed?: boolean; }

/** The entry deployment the app uses in one environment (deploymentId null when none is assigned). */
export interface AgenticAppEnvironment { environment: string; deploymentId?: string | null; }

/**
 * A group of agents behind one chat UI at /apps/{slug}/. id has the prefix app_. name is unique in the tenant (1 to 64
 * lowercase letters, digits, and hyphens); slug is unique across the cluster (409 AppSlugTaken) and defaults to the
 * name. entryAgentId (a name is accepted on write) talks to end users. liveEnvironment (default dev) is the environment
 * the app UI uses. The server checks that the entry agent is a member, edges connect members, every member is reachable
 * from the entry agent, and the edges have no cycle.
 */
export interface AgenticApp extends Json, AppAppearance {
  id: string; tenantId: string; name: string; slug: string; description?: string | null; entryAgentId: string;
  liveEnvironment: string; authMode: AppAuthMode; anonymousEnabled: boolean; showOperatorDetail: boolean;
  displayName?: string | null; logoAssetId?: string | null; primaryColor?: string | null; accentColor?: string | null; welcomeText?: string | null;
  backgroundColor?: string | null; headerColor?: string | null; agentBubbleColor?: string | null; conversationListColor?: string | null;
  composerColor?: string | null; filesColor?: string | null; fontFamily?: AppFont | null; faviconAssetId?: string | null;
  /** An image asset shown beside the agent's messages, or null; an unknown asset is 400 UnknownAsset. */
  agentAvatarAssetId?: string | null;
  members: AgenticAppMember[]; edges: AgenticAppEdge[]; environments: AgenticAppEnvironment[];
  latestPublishedRevisionId?: string | null; active: boolean; createdUtc: string; lastUpdateUtc: string;
}

/** One member of an app revision with the published agent revision it pins. */
export interface AppRevisionMember { agentId: string; agentName?: string | null; agentRevisionId: string; agentRevisionNumber?: number | null; }

/** An app revision: every member's published agent revision pinned, with a copy of the edges. id has the prefix apv_. */
export interface AppRevision extends Json {
  id: string; tenantId: string; appId: string; number: number; state: AgentRevisionState;
  members: AppRevisionMember[]; edges: AgenticAppEdge[]; authorName?: string | null; changeNote?: string | null;
  publishedByName?: string | null; publishedUtc?: string | null; createdUtc: string;
}

/**
 * One member's delegation policy derived from the app graph (desired*) next to its latest published revision's
 * (published*, absent when it has none). desiredMode is AllowList, or None for a member that calls nobody. drift marks a
 * difference. After an apply, draftRevisionNumber names the draft written, or skippedReason (for example DraftConflict)
 * says why the member was left alone.
 */
export interface AppDelegationMember {
  agentId: string; agentName: string; desiredMode: string; desiredAllowList: string[]; desiredMaxDepth: number;
  publishedMode?: string | null; publishedAllowList: string[]; publishedMaxDepth?: number | null; drift: boolean;
  draftRevisionNumber?: number | null; skippedReason?: string | null;
}

/** Each member's delegation policy derived from the app graph. applied is true on the answer to an apply. */
export interface AppDelegationPlan { appId: string; applied: boolean; members: AppDelegationMember[]; }

/** Body of an app promotion. appRevision is an identifier or number (default the latest published app revision). */
export interface AppPromotionRequest {
  sourceEnvironment: string; targetEnvironment?: string; appRevision?: string | number; allowSkip?: boolean; note?: string;
}

/** Draft states. Open is editable; PendingApproval is frozen while its DraftApply approval waits; Applied and Discarded are final. */
export const STUDIO_DRAFT_STATUSES = ["Open", "PendingApproval", "Applied", "Discarded"] as const;
/** One of {@link STUDIO_DRAFT_STATUSES}. */
export type StudioDraftStatus = typeof STUDIO_DRAFT_STATUSES[number];
/** What a draft item does on apply: Upsert creates or updates the resource, Delete deletes it (Agent, Deployment, Pipeline, AgenticApp only). */
export const STUDIO_DRAFT_OPERATIONS = ["Upsert", "Delete"] as const;
/** One of {@link STUDIO_DRAFT_OPERATIONS}. */
export type StudioDraftOperation = typeof STUDIO_DRAFT_OPERATIONS[number];
/** Graph operations on a draft's apps. MoveNode changes only the canvas layout. */
export const STUDIO_GRAPH_OPERATIONS = ["AddMember", "RemoveMember", "Connect", "Disconnect", "SetEntry", "MoveNode"] as const;
/** One of {@link STUDIO_GRAPH_OPERATIONS}. */
export type StudioGraphOperation = typeof STUDIO_GRAPH_OPERATIONS[number];
/**
 * What a deployment's run tokens may do in the management plane. Drafts lets the agent architect edit studio drafts for
 * the person it works for, never apply them. OrgSubtree gives an agent that leads an org unit executive authority: studio
 * drafts limited to the units below it, applied at once only when change rules cover every change.
 */
export const MANAGEMENT_ACCESS_LEVELS = ["None", "Drafts", "OrgSubtree"] as const;
/** One of {@link MANAGEMENT_ACCESS_LEVELS}. */
export type ManagementAccess = typeof MANAGEMENT_ACCESS_LEVELS[number];
/** Resource type name of studio drafts in permissions and the operation scope map. */
export const STUDIO_DRAFT_RESOURCE_TYPE = "StudioDraft";

/**
 * One manifest document in a draft, keyed by kind and name. document is the manifest YAML as written (empty for a
 * Delete). baseHash is the hash of the live document the item started from, or null when the resource did not exist.
 */
export interface StudioDraftItem { kind: string; name: string; operation: StudioDraftOperation; document: string; baseHash?: string | null; lastUpdateUtc: string; }

/** A node position on the draft canvas. nodeKey is kind/name, for example Agent/researcher. */
export interface StudioDraftNode { nodeKey: string; x: number; y: number; }

/**
 * A studio draft: manifest documents edited before anything changes in live configuration. id has the prefix sdr_.
 * version rises by one on every change, and every change names the version the caller read (409 DraftVersionConflict
 * otherwise). approvalId names the DraftApply approval while one exists; manifestApplyId the apply record once Applied.
 */
export interface StudioDraft extends Json {
  id: string; tenantId: string; title: string; ownerUserId?: string | null; ownerName?: string | null;
  conversationId?: string | null; targetApp?: string | null; version: number; status: StudioDraftStatus;
  approvalId?: string | null; publishOnApply: boolean; manifestApplyId?: string | null;
  /** The run that created the draft, or null for a draft a person started. */
  originRunId?: string | null;
  /** Set on an executive's draft (an OrgSubtree run): the organization, the unit the executive leads, and its agent. */
  organizationId?: string | null; executiveUnitId?: string | null; executiveAgentId?: string | null;
  items: StudioDraftItem[]; layout: StudioDraftNode[]; createdUtc: string; lastUpdateUtc: string;
}

/** Options for {@link StudioDrafts.list}. mine lists only your own drafts. */
export interface StudioDraftListQuery extends EnumerationQuery { mine?: boolean; }

/**
 * Body of {@link StudioDrafts.create}. fromApp (identifier or name) exports an app and everything it references into the
 * draft. manifest (multi-document YAML or JSON) seeds the draft with one item per document in the same call; it cannot be
 * combined with fromApp (400 ConflictingSeed), and a refused document (UnsupportedKind, SecretsNotAllowed,
 * InvalidDocument, DuplicateDocument) creates nothing. When the manifest holds exactly one AgenticApp, the draft targets
 * that app and the default title is its name.
 */
export interface StudioDraftCreateRequest { title?: string; fromApp?: string; manifest?: string | null; conversationId?: string; }

/**
 * One item of a draft diff. change is Create, Update (changes lists the fields), Delete, Unchanged, or Failed (message
 * and errorCode say why). stale is true when the live resource changed after the draft was based on it.
 */
export interface StudioDraftDiffItem { kind: string; name: string; change: string; changes: ManifestFieldChange[]; message?: string | null; errorCode?: string | null; stale: boolean; }

/** A hard limit an executive's draft item breaks: OutsideSubtree, SelfModification, ForbiddenKind, BudgetIncrease, or AuthorityChange. No change rule lifts it. */
export interface ExecutiveRefusal { kind: string; name: string; code: string; message: string; }

/**
 * One change of an executive's draft with its classes and the change rule that covers it (ruleId, ruleName) or why none
 * does (reason). subject is what the change is about; count limits count distinct subjects.
 */
export interface ChangeRuleMatchItem {
  kind: string; name: string; detail?: string | null; subject: string; classes: ChangeClass[];
  ruleId?: string | null; ruleName?: string | null; reason?: string | null;
}

/**
 * A draft compared with live configuration. valid is true when nothing failed and nothing is stale. For an executive's
 * draft, refusals lists the hard limits it breaks, ruleMatches each change with its covering rule, and appliesByRule is
 * true when requesting apply would apply it at once under change rules.
 */
export interface StudioDraftDiff {
  draftId: string; version: number; valid: boolean; items: StudioDraftDiffItem[];
  refusals?: ExecutiveRefusal[]; ruleMatches?: ChangeRuleMatchItem[]; appliesByRule?: boolean;
}

/**
 * A node of a draft graph. kind is Agent, AgenticApp, Organization, OrgUnit, Pipeline, or Keeper (one per Mandate item);
 * key is "Agent/{name}", "AgenticApp/{name}", "Organization/{name}", "OrgUnit/{organization}/{unit}", "Pipeline/{name}",
 * or "Mandate/{name}" for a keeper. entryOf and memberOf name apps. capabilities lists, for an agent the draft holds, the
 * capabilities its document names (host tools such as pandoc). x and y are null until placed. An OrgUnit node carries
 * organization, parentUnit (null for the root), and lead; an Agent node lists the units it leads or works in as
 * organization/unit in unitOf. A Keeper node names the agent its mandate keeps in agent (null when it names none).
 */
export interface StudioGraphNode {
  key: string; kind: string; name: string; inDraft: boolean; deleted: boolean; entryOf: string[]; memberOf: string[]; capabilities: string[];
  x?: number | null; y?: number | null; organization?: string | null; parentUnit?: string | null; lead?: string | null; unitOf?: string[];
  agent?: string | null;
}

/**
 * An edge of a draft graph. kind is Call (the default; an app edge, app names the app and from and to name agents), Peer
 * (a peer line between two units of organization), Stage (one step of pipeline: for index 1, from is the pipeline name
 * and to stage 1's agent; otherwise from is the previous stage's agent and to the agent of stage index; requiresReview is
 * that stage's review flag), or Keeps (from is the Mandate name, to the agent it keeps). depth is, for a Call edge, the
 * delegation depth the edge needs: one plus the longest chain of calls below the called member (minimum 1); Peer, Stage,
 * and Keeps edges carry depth 0 and fanOut false. pipeline, index, and requiresReview are null except on Stage edges.
 */
export interface StudioGraphEdge {
  app: string; from: string; to: string; fanOut: boolean; depth: number; kind?: string; organization?: string | null;
  pipeline?: string | null; index?: number | null; requiresReview?: boolean | null;
}

/** A draft's apps as a graph, at the draft version it was drawn from. */
export interface StudioGraph { draftId: string; version: number; nodes: StudioGraphNode[]; edges: StudioGraphEdge[]; }

/**
 * One graph operation. version is the draft version you read. app defaults to the draft's target app. AddMember and
 * RemoveMember take agent (and role); Connect takes from, to, and fanOut; Disconnect takes from and to; SetEntry takes
 * agent; MoveNode takes nodeKey, x, and y.
 */
export interface StudioGraphOperationRequest {
  version: number; operation: StudioGraphOperation; app?: string; agent?: string; role?: string;
  from?: string; to?: string; fanOut?: boolean; nodeKey?: string; x?: number; y?: number;
}

/**
 * A prompt an architect deployment can use. Built-ins come first, then the tenant's clones of them (builtInKey set),
 * then other tenant System templates. deployments names the architect deployments that bind it.
 */
export interface ArchitectPromptEntry { id: string; name: string; description?: string | null; isBuiltIn: boolean; builtInKey?: string | null; currentVersion: number; isDefault: boolean; deployments: string[]; }

/** Paging and search for the architect prompt catalog. Its order is fixed (built-ins first), so there is no ordering. */
export interface ArchitectPromptListQuery { maxResults?: number; skip?: number; search?: string; }

/** Paging, ordering, search (part of the name), and activeOnly for the agent architect list. */
export interface ArchitectListQuery { maxResults?: number; skip?: number; ordering?: EnumerationQuery["ordering"]; search?: string; activeOnly?: boolean; }

/**
 * An agent architect: a tenant deployment that may edit studio drafts for the person it works for. id is the deployment
 * identifier; agentId is normally the built-in agent-architect. architectPromptVersion is null when it follows the
 * template's current version (architectPromptCurrentVersion).
 */
export interface Architect {
  /** Explicit provider HTTP configuration; credentials are secret references. */
  inferenceEndpoint?: InferenceEndpoint | null;
  id: string;
  tenantId: string;
  name: string;
  description?: string | null;
  agentId: string;
  agentName?: string | null;
  harnessProfileId: string;
  model?: string | null;
  /** Configured Mux endpoint name; uses the endpoint model and authentication. */
  endpointName?: string | null;
  active: boolean;
  architectPromptTemplateId: string;
  architectPromptName: string;
  architectPromptVersion?: number | null;
  architectPromptCurrentVersion: number;
  /** Identifier of the secret the architect's harness signs in with (bound under the alias "credential"); null when none. */
  credentialSecretId?: string | null;
  /** Name of the credential secret; null when none is bound. */
  credentialSecretName?: string | null;
  /** Kind of the credential secret, for example "AnthropicApiKey"; null when none is bound. */
  credentialSecretKind?: string | null;
  configVersion: number;
  isProtected: boolean;
  createdUtc: string;
  lastUpdateUtc: string;
}

/**
 * Create or change an agent architect. name and harnessProfileId are required; active defaults to true.
 * architectPromptTemplateId (System template identifier or name) omitted or null binds builtin/agent-architect on create
 * and keeps the current prompt on update; architectPromptVersion pins a version (1 or more), null follows the current one.
 */
export interface ArchitectRequest {
  /** Explicit provider HTTP configuration; credentials are secret references. */
  inferenceEndpoint?: InferenceEndpoint | null;
  name: string;
  description?: string | null;
  harnessProfileId: string;
  model?: string | null;
  /** Configured Mux endpoint name; uses the endpoint model and authentication. */
  endpointName?: string | null;
  active?: boolean;
  architectPromptTemplateId?: string | null;
  architectPromptVersion?: number | null;
  /**
   * Identifier or name of an active tenant secret the harness signs in with, bound under the alias "credential"
   * (400 InvalidCredentialSecret otherwise). Omitted or null binds none on create and keeps the current one on update;
   * an empty string on update removes it.
   */
  credentialSecretId?: string | null;
}

/** The prompt an architect deployment uses. architectPromptVersion is null when it follows the template's current version. */
export interface ArchitectPromptSelection { deploymentId: string; architectPromptTemplateId: string; architectPromptName: string; architectPromptVersion?: number | null; currentVersion: number; }

/** States of a fan-out group. Every state other than Running is final. */
export const FAN_OUT_GROUP_STATUSES = ["Running", "Joined", "TimedOut", "BudgetExceeded", "Cancelled"] as const;
/** One of {@link FAN_OUT_GROUP_STATUSES}. */
export type FanOutGroupStatus = typeof FAN_OUT_GROUP_STATUSES[number];
/**
 * Fan-out join policies. All joins when every member finished; Any when one member succeeded (or every member finished
 * without one succeeding); Quorum when quorum members succeeded (or the quorum can no longer be met).
 */
export const FAN_OUT_JOIN_POLICIES = ["All", "Any", "Quorum"] as const;
/** One of {@link FAN_OUT_JOIN_POLICIES}. */
export type FanOutJoinPolicy = typeof FAN_OUT_JOIN_POLICIES[number];

/**
 * One member of a fan-out group: a child run with its state and, once finished, its result. status is a run status and
 * outcome a run outcome (absent until it finishes). resultText is cut at the server's gather limit and resultTruncated
 * reports the cut. structuredOutput is the member's structured output as a JSON value, or null. filesWritten holds paths
 * the member wrote in the shared file space. tokens counts input plus output.
 */
export interface FanOutMember {
  label: string; agent: string; runId: string; status: RunStatus; outcome?: RunOutcome | null;
  resultText?: string | null; resultTruncated: boolean; structuredOutput?: unknown; errorMessage?: string | null;
  filesWritten: string[]; costUsd?: number | null; tokens: number;
}

/**
 * A group of child runs a run started with the garrison_fan_out MCP tool. fanOutGroupId has the prefix fog_. pending
 * lists labels of members still queued or running; failed lists those that failed, timed out, or were cancelled.
 * costUsd and tokens total the members; maxCostUsd and maxTokens are the budget (absent when unset). Times are ISO 8601
 * UTC. summary, continuationMarker, and continuationInstruction are what a harness sees through garrison_gather and are
 * normally absent here.
 */
export interface FanOutGroup {
  fanOutGroupId: string; parentRunId: string; status: FanOutGroupStatus; statusReason?: string | null;
  joinPolicy: FanOutJoinPolicy; quorum: number; total: number; finished: number; succeeded: number;
  pending: string[]; failed: string[]; members: FanOutMember[]; costUsd: number; tokens: number;
  maxCostUsd?: number | null; maxTokens?: number | null; deadlineUtc?: string | null; createdUtc: string; completedUtc?: string | null;
  summary?: string | null; continuationMarker?: string | null; continuationInstruction?: string | null;
}

/** Content of a manual capability descriptor for create and update. inputSchema and outputSchema are JSON Schema documents sent as JSON values. */
export interface CapabilityDescriptorInput extends Json {
  name: string; kind: CapabilityKind; summary?: string | null; inputSchema?: unknown; outputSchema?: unknown;
  tags?: string[]; requirements?: CapabilityRequirement[]; sourceAgentId?: string | null; sourceMcpServerId?: string | null; sourceToolName?: string | null;
}

/** Filters for capabilities.list. search matches the name or summary, ignoring case. */
export interface CapabilityListQuery { kind?: CapabilityKind; tag?: string; search?: string; }

/** Refresh outcome for one MCP server. error is set when its tool listing failed. */
export interface CapabilityServerRefresh { mcpServerId: string; mcpServerName: string; tools: number; removed: number; warned: number; error?: string | null; }

/** Result of capabilities.refresh: descriptors created, refreshed, or removed per source. */
export interface CapabilityRefreshResult { agents: number; harnessBuiltIns: number; hints: number; mcpServers: CapabilityServerRefresh[]; }

/** One file to upload. String content is UTF-8 encoded. */
export interface AgentAssetUpload { path: string; content: Uint8Array | string; mediaType?: string; }

/** Immutable (Published) or editable (Draft) snapshot of an agent's content. */
export interface AgentRevision extends Json {
  id: string; tenantId: string; agentId: string; number: number; state: AgentRevisionState; contentHash: string;
  displayName?: string | null; description?: string | null; inputMode?: "Text" | "Structured";
  /** JSON Schema documents as JSON values (usually objects), null when none. */
  inputSchema?: unknown; outputSchema?: unknown;
  delegationMode?: string; delegationMaxDepth?: number; delegationAllowRecursion?: boolean; delegationAllowList?: string[];
  promptPins?: AgentRevisionPromptPin[]; assetPins?: AgentRevisionAssetPin[]; capabilities?: string[]; tags?: string[];
  authorUserId?: string | null; authorName?: string | null; changeNote?: string | null;
  publishedByUserId?: string | null; publishedByName?: string | null; publishedUtc?: string | null;
  createdUtc: string; lastUpdateUtc: string;
}

/**
 * One differing field between two revisions. from and to are JSON values: objects for inputSchema and outputSchema,
 * strings for other fields, and null or absent on the side where the field is not set.
 */
export interface AgentRevisionChange { field: string; changeType: RevisionChangeType; from?: unknown; to?: unknown; }

/** Field-level comparison of two revisions of one agent. */
export interface AgentRevisionDiff {
  agentId: string; fromRevisionId: string; fromNumber: number; toRevisionId: string; toNumber: number;
  identical: boolean; changes: AgentRevisionChange[];
}

/** Body of a revision publish. */
export interface RevisionPublishRequest { changeNote?: string; }

/**
 * One named environment in the tenant's promotion order. evalGateSet names an approved eval set a promotion into this
 * environment must pass, scoring at least evalGateThreshold (0 to 1; 1 when a gate set is given without one), or null for no gate.
 */
export interface TenantEnvironment { name: string; description?: string | null; position: number; evalGateSet?: string | null; evalGateThreshold?: number | null; }

/** Ordered tenant environments. isDefault is true when the tenant uses the built-in dev, staging, prod list. */
export interface TenantEnvironmentList { environments: TenantEnvironment[]; isDefault?: boolean; }

/** Promote an agent revision from one environment to another. targetEnvironment defaults to the next environment in order. */
export interface PromotionRequest {
  agentId: string; sourceEnvironment: string; targetEnvironment?: string; agentRevisionId?: string; allowSkip?: boolean; note?: string;
}

/** Body of a promotion rollback. */
export interface PromotionRollbackRequest { note?: string; }

/** One deployment a promotion re-pinned. Null revision ids mean unpinned (follows the latest published revision). */
export interface PromotionItem {
  deploymentId: string; deploymentName: string; agentId: string; previousRevisionId: string | null; newRevisionId: string | null;
}

/** Audit record of a promotion or rollback. */
export interface PromotionRecord extends Json {
  id: string; tenantId: string; kind: PromotionKind; outcome: PromotionOutcome;
  agentId?: string | null; appId?: string | null; appRevisionId?: string | null; agentRevisionId?: string | null;
  /** Set for an organization publish or rollback. */
  organizationId?: string | null; orgRevisionId?: string | null;
  /** Read only. */
  subjectKind?: PromotionSubjectKind;
  sourceEnvironment?: string | null; targetEnvironment: string; skippedEnvironments?: boolean;
  rollbackOfId?: string | null; rolledBackById?: string | null;
  actorType?: string | null; actorId?: string | null; actorName?: string | null; note?: string | null;
  items: PromotionItem[]; createdUtc: string;
}

/** Field codes for input schema failures (GarrisonError.fieldCodes values). */
export const INPUT_SCHEMA_FIELD_CODES = ["InputNotJson", "InputSchemaViolation", "InvalidJsonSchema"] as const;

/** Transcript download formats. */
export type TranscriptFormat = "markdown" | "json";

/** Token, tool, cost, and duration totals of a transcript or one turn. */
export interface TranscriptUsage {
  inputTokens: number; outputTokens: number; cachedTokens: number; reasoningTokens: number; toolCallCount: number;
  costUsd?: number; costEstimated: boolean; durationMs?: number;
}

/**
 * One transcript event; Thinking appears only with includeThinking. Secrets read [REDACTED]. A ToolCall whose arguments
 * are JSON carries toolInput (an object) and omits text; a ToolResult whose output is a JSON object or array carries
 * toolOutput and omits text. Otherwise text holds the content.
 */
export interface TranscriptEntry {
  sequence: number; timestampUtc: string;
  type: "AssistantText" | "Thinking" | "ToolCall" | "ToolResult" | "Warning" | "Error" | "Lifecycle";
  text?: string; toolInput?: Json; toolOutput?: unknown; toolName?: string; toolCallId?: string; success?: boolean; code?: string; textTruncated: boolean;
}

/** An approval requested during a turn. input is set when the stored input is a JSON object; otherwise inputPreview. Only one is present. */
export interface TranscriptApproval {
  id: string; kind: string; toolName: string; summary?: string; input?: Json; inputPreview?: string; status: string; decision?: string;
  decisionSource?: string; decidedBy?: string; reason?: string; requestedUtc: string; decidedUtc?: string;
}

/** One run of a transcript (a conversation has one per turn). */
export interface TranscriptTurn {
  turn: number; runId: string; agentName: string; deploymentId: string; kind: string; status: string; outcome: string;
  callerName?: string; model?: string; input?: string; inputContentType?: string;
  createdUtc: string; startedUtc?: string; completedUtc?: string;
  entries: TranscriptEntry[]; approvals: TranscriptApproval[];
  result?: string; errorMessage?: string; usage: TranscriptUsage;
  /** Events the run recorded that are no longer stored (retention). */
  omittedEvents: number;
  truncated: boolean;
}

/** Run or conversation transcript, schema "garrison.transcript/v1". */
export interface Transcript {
  schema: string; kind: "Run" | "Conversation"; tenantId: string; runId?: string; conversationId?: string;
  agentName: string; title?: string; generatedUtc: string; includesThinking: boolean;
  truncated: boolean; truncationNote?: string; turnCount: number; usage: TranscriptUsage; turns: TranscriptTurn[];
}

/** Manifest bundle export selectors. With no kinds and no resources every tenant-owned resource is exported. */
export interface ManifestExportOptions {
  /** Whole kinds, for example ["Agent", "Pipeline"]. */
  kinds?: string[];
  /** Single records as "Kind/name", for example ["Agent/triage"]. */
  resources?: string[];
  /** Also export what the selection depends on. Default false. */
  followReferences?: boolean;
  /** Include referenced built-in prompt templates and harness profiles. Default false. */
  includeBuiltIn?: boolean;
}

/** How a worker executes a run: as a subprocess of the worker, or in its own Kubernetes Job (pod per run). */
export type RunExecutor = "Process" | "KubernetesJob" | "RemoteA2A" | "RemoteMcp";

/** Executors, in declaration order. */
export const RUN_EXECUTORS: readonly RunExecutor[] = ["Process", "KubernetesJob", "RemoteA2A", "RemoteMcp"] as const;
/** Deployment and run trustLevel values; Trusted is the default. */
export const TRUST_LEVELS: readonly TrustLevel[] = ["Trusted", "Untrusted"] as const;
/** Egress rule protocols; TCP is the default. */
export const EGRESS_PROTOCOLS: readonly EgressProtocol[] = ["TCP", "UDP"] as const;
/** Deployment and run effectPolicy values; AtMostOnce is the default for new deployments. */
export const EFFECT_POLICIES: readonly EffectPolicy[] = ["AtMostOnce", "AtLeastOnce", "Journaled"] as const;

/**
 * Requests and limits for the run pod of a KubernetesJob run, as Kubernetes quantities (for example "500m", "2",
 * "512Mi", "4Gi"). Null or absent values use the worker's defaults. Ignored for Process runs.
 */
export type ExecutorIsolation = "Process" | "Container" | "SandboxedRuntime";
export type ExecutorColdStart = "Immediate" | "Cold" | "Warm";
/** Optional executor requirements. Defaults make no advanced capability demand. */
export interface ExecutorRequirements {
  isolation?: ExecutorIsolation;
  egressControl?: boolean;
  filesystemSnapshot?: boolean;
  sessionContinuation?: boolean;
  crossNodeRestore?: boolean;
  coldStartClass?: ExecutorColdStart | null;
}
/** One worker-reported executor. Missing fields make no capability promise. */
export interface ExecutorCapabilities extends ExecutorRequirements { executor: RunExecutor; warmStart?: boolean; }

export interface RunPodResources {
  cpuRequest?: string | null; cpuLimit?: string | null; memoryRequest?: string | null; memoryLimit?: string | null;
  ephemeralStorageRequest?: string | null; ephemeralStorageLimit?: string | null;
}

/** Workspace kinds. PersistentVolume mounts a PersistentVolumeClaim at the workspace path (KubernetesJob runs only). */
export type WorkspaceKind = "Empty" | "GitRepository" | "Seeded" | "PersistentVolume";

/** Configuration for database, filesystem, or S3-compatible artifact storage. Credentials stay server-side. */
export interface ArtifactStore extends Json {
  id: string; tenantId: string; name: string; kind: "Database" | "Filesystem" | "S3";
  pathPrefix?: string | null; bucket?: string | null; endpoint?: string | null; region?: string;
  secretId?: string | null; forcePathStyle?: boolean; active?: boolean;
}
/** Metadata only; file bytes are downloaded separately. */
export interface Artifact extends Json {
  id: string; tenantId: string; runId: string; artifactStoreId: string; name: string; mediaType: string;
  sizeBytes: number; sha256: string; location: string; leaseEpoch: number; repairAttempt: number; createdUtc: string;
}
export interface ArtifactDownload { url: string; expiresUtc: string; }

export interface Deployment extends Json, WithWarnings {
  /** Explicit provider HTTP configuration; credentials are secret references. */
  inferenceEndpoint?: InferenceEndpoint | null;
  /** Workspace-relative directory where the conversation file space is mounted for runs. Default "files". */
  fileSpaceMountPath?: string;
  /** Opt in to durable suspension on resumable harnesses. */
  suspensionEnabled?: boolean;
  id: string; tenantId: string; agentId: string; name: string; harnessProfileId: string; model?: string;
  /** Pinned agent revision; null follows the latest published revision (or live agent content when none). */
  agentRevisionId?: string | null;
  /** Environment name, default "dev". */
  environment?: string;
  /** Executor; null uses the node pool's defaultExecutor, then Process. */
  executor?: RunExecutor | null;
  requiredCapabilities?: ExecutorRequirements;
  /** Trust level, default Trusted. Untrusted runs need at least Container isolation (an unset executor resolves to KubernetesJob). */
  trustLevel?: TrustLevel;
  /**
   * Egress allowlist, at most 64 rules; empty or omitted means no allowlist. With rules, run pods reach only DNS, the
   * Garrison MCP port, and the rules; an unset executor resolves to KubernetesJob, and a run no Ready worker can
   * enforce stays Queued with blockedReason NoIsolatingWorker.
   */
  egressRules?: DeploymentEgressRule[];
  /** Effect policy, default AtMostOnce: what happens to a run that was already Running when its worker was lost. AtMostOnce fails it with NodeLost, AtLeastOnce requeues it while attempts remain, Journaled requires a safe current-epoch checkpoint. */
  effectPolicy?: EffectPolicy;
  /** @deprecated Use effectPolicy. Read-only view: true only for AtLeastOnce. Still accepted on input (true AtLeastOnce, false AtMostOnce); sending it with a disagreeing effectPolicy is a 400 (EffectPolicyConflict), so omit it when you change effectPolicy. */
  retryOnNodeLoss?: boolean;
  /** Empty disables automatic artifact collection. */
  artifactGlobs?: string[];
  artifactStoreId?: string;
  /** Run pod requests and limits for KubernetesJob runs. */
  podResources?: RunPodResources;
  /** Permission approvals. Only Claude Code profiles and Codex profiles with CodexAppServer delivery accept true. Default false. */
  approvalsEnabled?: boolean;
  /** What happens to a request no rule matches. Default Allow. */
  approvalDefaultAction?: ApprovalRuleAction;
  /** Seconds a pending approval waits for a person (10 to 3600, default 300). */
  approvalTimeoutSeconds?: number;
  /** Decision applied when a pending approval expires: Allow approves it automatically, Deny blocks it. Default Allow. */
  approvalTimeoutDecision?: ApprovalDecision;
  /** Approval rules in display order (at most 500). Deny beats Ask, Ask beats Allow. */
  approvalRules?: DeploymentApprovalRule[];
  /** What the deployment's run tokens may do in the management plane. Default None; deployments of agent-architect always get Drafts. */
  managementAccess?: ManagementAccess;
  /** On create only: the architect prompt (template identifier or name) to bind as the System prompt. Omitted binds builtin/agent-architect. */
  architectPromptTemplateId?: string | null;
  /** On create only: the architect prompt version to pin, or null to follow its current version. */
  architectPromptVersion?: number | null;
}

/** State of a permission approval. Pending is the only state that can change. */
export type ApprovalStatus = "Pending" | "Approved" | "Denied" | "Expired" | "Cancelled";
/** What the harness is told. */
export type ApprovalDecision = "Allow" | "Deny";
/** Who or what decided an approval. */
export type ApprovalSource = "Rule" | "Default" | "User" | "Timeout" | "Cancelled" | "DurableResume";
/** Action of an approval rule or of the deployment default. */
export type ApprovalRuleAction = "Allow" | "Deny" | "Ask";
/** Where a request came from: a Claude Code tool call, a Codex command (evaluated as Bash), or a Codex file change (evaluated as Edit). */
/** DraftApply asks a person to apply a studio draft; it is not tied to a run. */
export type ApprovalKind = "Tool" | "Command" | "FileChange" | "DraftApply";

/** One approval rule of a deployment. pattern uses Claude Code rule syntax, for example Bash(git status:*) or mcp__github__*. */
export interface DeploymentApprovalRule extends Json {
  /** dar_ identifier, stable across updates; omit or leave empty for a new rule. */
  id?: string;
  deploymentId?: string;
  /** Default Ask. */
  action?: ApprovalRuleAction;
  pattern: string;
  /** Optional .NET regular expression over the tool input JSON. */
  inputPattern?: string | null;
  description?: string | null;
}

/** A permission request a harness relayed to Garrison and its decision. */
export interface Approval extends Json {
  id: string; tenantId: string; runId: string; rootRunId?: string | null; agentId: string; agentName: string; deploymentId: string;
  leaseEpoch: number; harnessType: string; kind: ApprovalKind; toolName: string; toolCallId?: string | null;
  /** The studio draft a DraftApply approval would apply, or null for tool approvals. */
  draftId?: string | null;
  /** Redacted tool input as an object, present when the stored input is a JSON object; otherwise inputPreview is set. */
  input?: Json | null;
  /** Redacted tool input text, at most 4000 characters, present only when the stored input is not a JSON object. */
  inputPreview?: string | null;
  /** One-line summary (command, URL, paths, or query), redacted, at most 500 characters. */
  summary?: string | null;
  /** A rule pattern that would cover this request, used when deciding with remember. */
  suggestedRule?: string | null;
  status: ApprovalStatus;
  /** Null while Pending. */
  decision?: ApprovalDecision | null;
  /** Null while Pending. */
  decisionSource?: ApprovalSource | null;
  ruleId?: string | null; rulePattern?: string | null; rememberedRuleId?: string | null;
  decidedBy?: string | null; decidedById?: string | null; reason?: string | null;
  timeoutDecision: ApprovalDecision;
  requestedUtc: string; decidedUtc?: string | null;
  /** Set on approvals waiting for a person. */
  expiresUtc?: string | null;
  /** Milliseconds between request and decision; null while Pending. */
  waitMs?: number | null;
  createdUtc: string; lastUpdateUtc: string;
}

/** Pipeline run status. Succeeded, Failed, Cancelled, and TimedOut are terminal. */
export type PipelineRunStatus = "Running" | "AwaitingReview" | "Cancelling" | "Succeeded" | "Failed" | "Cancelled" | "TimedOut";
/** Why a pipeline run ended (None while it is active). */
export type PipelineRunOutcome = "None" | "Succeeded" | "StageFailed" | "StageStartFailed" | "ReviewRejected" | "ReviewExpired" | "Cancelled" | "TimedOut" | "InternalError";
/** Status of one stage of a pipeline run. */
export type PipelineStageStatus = "Pending" | "Running" | "AwaitingReview" | "Succeeded" | "Failed" | "Cancelled";
/** Status of a pipeline stage review. */
export type PipelineReviewStatus = "Pending" | "Approved" | "ChangesRequested" | "Rejected" | "Expired" | "Cancelled";
/** A review decision. Also the action a stage applies when its review times out (Approve or Reject). */
export type PipelineReviewDecision = "Approve" | "RequestChanges" | "Reject";
/** Who decided a review: a person, the stage's review timeout, or cancellation of the pipeline run. */
export type PipelineReviewSource = "User" | "Timeout" | "Cancelled";
/** Terminal pipeline run statuses. */
export const PIPELINE_TERMINAL_STATUSES: readonly PipelineRunStatus[] = ["Succeeded", "Failed", "Cancelled", "TimedOut"] as const;

/** What starts a trigger. */
export type TriggerType = "Cron" | "Webhook";
/** What a trigger starts. EvalSet is a scheduled check: an eval run of an eval set against a deployment's recent inputs. */
export type TriggerTargetType = "Agent" | "Pipeline" | "EvalSet";
/** Why a trigger fired. */
export type TriggerFireSource = "Cron" | "Webhook" | "Manual";
/** Result of one trigger fire. */
export type TriggerFireOutcome = "Started" | "Failed" | "Skipped";
export const TRIGGER_TYPES: readonly TriggerType[] = ["Cron", "Webhook"] as const;
export const TRIGGER_FIRE_OUTCOMES: readonly TriggerFireOutcome[] = ["Started", "Failed", "Skipped"] as const;

/** A cron schedule or signed webhook that starts an agent run or a pipeline run. Fires run as the principal that last saved it. */
export interface Trigger extends Json {
  id?: string; tenantId?: string; name: string; description?: string | null;
  /** Cron or Webhook; cannot change after creation. */
  type: TriggerType;
  /** Agent (default), Pipeline, or EvalSet. */
  targetType?: TriggerTargetType;
  /** deploymentId is required for an EvalSet target: the deployment whose recent inputs the check replays. */
  agentId?: string | null; deploymentId?: string | null; pipelineId?: string | null;
  /** Eval set identifier or name for an EvalSet target. */
  evalSetId?: string | null;
  /** Judge agent identifier or name for the check's judge scorers, or null. */
  evalJudgeAgentId?: string | null;
  /** Recent inputs a check replays, 1 to 50, or null for the eval run default. */
  evalRecentInputCount?: number | null;
  /** Task prompt template that renders the run input; null uses builtin/trigger-input. */
  inputTemplateId?: string | null;
  priority?: number;
  /** Five-field cron expression (Cron triggers). */
  cronExpression?: string | null;
  /** IANA time zone of the cron expression. Default UTC. */
  timeZone?: string;
  active?: boolean;
  /** Webhook signing secret: present only in the create and rotateSecret responses. */
  signingSecret?: string | null;
  signingSecretLast4?: string | null; signingSecretRotatedUtc?: string | null;
  runAsType?: string; runAsId?: string | null; runAsName?: string | null;
  lastFireUtc?: string | null; lastFireOutcome?: TriggerFireOutcome | null; nextFireUtc?: string | null; fireCount?: number;
  createdUtc?: string; lastUpdateUtc?: string;
}

/** One fire of a trigger and the run or pipeline run it started. */
export interface TriggerFire extends Json {
  id: string; tenantId: string; triggerId: string; triggerName: string; source: TriggerFireSource;
  deliveryId?: string | null; scheduledUtc: string; firedUtc: string; outcome: TriggerFireOutcome;
  runId?: string | null; pipelineRunId?: string | null; errorCode?: string | null; errorMessage?: string | null;
  /** True when this answer repeats an earlier fire for the same webhook delivery identifier. */
  duplicate?: boolean;
  createdUtc: string;
}

/** Optional body of a manual fire; the payload reaches the input template as webhook.body. */
export interface TriggerFireRequest { body?: string; contentType?: string; }

/** Lifecycle status of a keeper (mandate). */
export type MandateStatus = "Draft" | "Active" | "Paused" | "Frozen" | "CapReached" | "Retired";
/** Whether a mandate revision is a draft or live. */
export type MandateRevisionState = "Draft" | "Published";
/** Who authored a mandate revision. */
export type MandateRevisionSource = "Human" | "Board" | "Executive" | "Architect";
/** How the interval between wakes changes: Fixed keeps minIntervalSeconds, Backoff grows it while ticks stay quiet. */
export type WakeMode = "Fixed" | "Backoff";
/** What started a keeper tick. */
export type WakeSource = "Timer" | "Manual" | "Message" | "EscalationAnswer" | "Webhook" | "Report";
/** How a keeper tick ended. */
export type TickOutcome = "Quiet" | "Acted" | "Attention" | "Escalated" | "Failed" | "Skipped" | "Unreported";
export const MANDATE_STATUSES: readonly MandateStatus[] = ["Draft", "Active", "Paused", "Frozen", "CapReached", "Retired"] as const;
export const MANDATE_REVISION_STATES: readonly MandateRevisionState[] = ["Draft", "Published"] as const;
export const MANDATE_REVISION_SOURCES: readonly MandateRevisionSource[] = ["Human", "Board", "Executive", "Architect"] as const;
export const WAKE_MODES: readonly WakeMode[] = ["Fixed", "Backoff"] as const;
export const WAKE_SOURCES: readonly WakeSource[] = ["Timer", "Manual", "Message", "EscalationAnswer", "Webhook", "Report"] as const;
export const TICK_OUTCOMES: readonly TickOutcome[] = ["Quiet", "Acted", "Attention", "Escalated", "Failed", "Skipped", "Unreported"] as const;

/** A value the server clamped to a cluster limit: the field, what was given, what was stored, and why. */
export interface MandateWarning extends Json { field: string; given?: string; stored?: string; message: string; code?: string; }

/** One signal a keeper watches, in display order. */
export interface MandateRevisionSignal extends Json { name: string; description?: string | null; order?: number; }

/** One version of a keeper's standing objective, signals, wake schedule, and budgets. Only a Published revision is live. */
export interface MandateRevision extends Json {
  id?: string; tenantId?: string; mandateId?: string; number?: number; state?: MandateRevisionState;
  objective: string; healthyDefinition?: string | null; autonomy?: string | null; escalationPolicy?: string | null; direction?: string | null;
  /** Default escalation target: where the keeper's escalations go when it names no target, and where timed-out ones are passed up. Null means the principal that saved the revision. */
  escalationTargetKind?: EscalationTargetKind | null;
  /** A user ID or email, role ID or name, or agent ID or name. Required with every kind except Manager. */
  escalationTargetId?: string | null;
  signals?: MandateRevisionSignal[];
  /** Fixed or Backoff. Default Backoff. */
  wakeMode?: WakeMode;
  /** Seconds between wakes (the floor under Backoff). Clamped to the cluster limits, which raises a warning. Default 900. */
  minIntervalSeconds?: number;
  /** Longest interval under Backoff. Default 86400. */
  maxIntervalSeconds?: number;
  backoffFactor?: number; jitterPercent?: number | null;
  budgetPerTickUsd?: number | null; budgetPerDayUsd?: number | null; maxTokensPerTick?: number | null;
  /** Hours between board briefs, 1 to 720, or null for none. Only the CEO (the root unit's lead) is asked for briefs. */
  briefIntervalHours?: number | null;
  source?: MandateRevisionSource; author?: string | null; changeNote?: string | null;
  createdUtc?: string; publishedUtc?: string | null;
  /** Present when values were clamped. */
  warnings?: MandateWarning[];
}

/** A keeper: a standing objective an agent works on a wake schedule. Ticks run as the principal that last saved it. */
export interface Mandate extends Json {
  id?: string; tenantId?: string; name: string; description?: string | null;
  agentId?: string; deploymentId?: string;
  status?: MandateStatus;
  currentRevisionId?: string | null; currentRevisionNumber?: number;
  /** The live revision. On create, an inline currentRevision is published as revision 1 and the mandate becomes Active. */
  currentRevision?: MandateRevision | null;
  nextWakeUtc?: string | null; pendingWakeSource?: WakeSource | null;
  currentIntervalSeconds?: number; consecutiveQuietTicks?: number;
  lastTickUtc?: string | null; lastTickOutcome?: TickOutcome | null;
  activeRunId?: string | null; activeTickId?: string | null; tickCount?: number;
  runAsType?: string; runAsId?: string | null; runAsName?: string | null; createdBy?: string | null;
  createdUtc?: string; lastUpdateUtc?: string;
  /** Present when values were clamped. */
  warnings?: MandateWarning[];
}

/** One wake of a keeper and the run it started. */
export interface MandateTick extends Json {
  id: string; tenantId: string; mandateId: string; revisionId?: string | null; revisionNumber?: number;
  wakeSource: WakeSource; scheduledUtc: string; startedUtc: string; finishedUtc?: string | null;
  runId?: string | null; outcome?: TickOutcome | null; reported?: boolean;
  requestedNextWakeSeconds?: number | null; appliedIntervalSeconds?: number | null; costUsd?: number | null;
  summary?: string | null; templateName?: string | null; templateVersion?: number;
  errorCode?: string | null; errorMessage?: string | null; createdUtc?: string;
}

/** Event a notification endpoint can subscribe to (Test is only sent by the test action). */
export type NotificationEvent = "RunSucceeded" | "RunFailed" | "RunCancelled" | "RunTimedOut" | "PipelineCompleted" | "PipelineFailed" | "ApprovalRequested" | "EscalationRaised" | "EscalationExpired" | "FreezeApplied" | "MandateCapReached" | "ReportUnhealthy" | "OrgProposalApplied" | "CanaryRolledBack" | "BoardBrief" | "OrgBudgetFrozen" | "Test";
export const NOTIFICATION_EVENTS: readonly NotificationEvent[] = ["RunSucceeded", "RunFailed", "RunCancelled", "RunTimedOut", "PipelineCompleted", "PipelineFailed", "ApprovalRequested", "EscalationRaised", "EscalationExpired", "FreezeApplied", "MandateCapReached", "ReportUnhealthy", "OrgProposalApplied", "CanaryRolledBack", "BoardBrief", "OrgBudgetFrozen", "Test"] as const;

/** Escalation status: Open until answered, timed out, cancelled, or withdrawn by the run that raised it. */
export type EscalationStatus = "Open" | "Answered" | "Expired" | "Cancelled" | "Withdrawn";
/** How urgent an escalation is. Default Warning. */
export type EscalationSeverity = "Info" | "Warning" | "Urgent";
/** NonBlocking lets the run continue; Blocking suspends it until the escalation is resolved. */
export type EscalationMode = "NonBlocking" | "Blocking";
/** Who an escalation is addressed to. Manager is the raising agent's manager in a live organization. */
export type EscalationTargetKind = "User" | "Role" | "Agent" | "Manager";
/** What happens when nobody answers in time. */
export type EscalationTimeoutAction = "UseDefaultAnswer" | "Cancel" | "EscalateUp";
/** What resolved an escalation. */
export type EscalationResolutionSource = "User" | "Agent" | "Timeout" | "Raiser" | "System";
export const ESCALATION_STATUSES: readonly EscalationStatus[] = ["Open", "Answered", "Expired", "Cancelled", "Withdrawn"] as const;
export const ESCALATION_SEVERITIES: readonly EscalationSeverity[] = ["Info", "Warning", "Urgent"] as const;
export const ESCALATION_MODES: readonly EscalationMode[] = ["NonBlocking", "Blocking"] as const;
export const ESCALATION_TARGET_KINDS: readonly EscalationTargetKind[] = ["User", "Role", "Agent", "Manager"] as const;
export const ESCALATION_TIMEOUT_ACTIONS: readonly EscalationTimeoutAction[] = ["UseDefaultAnswer", "Cancel", "EscalateUp"] as const;
export const ESCALATION_RESOLUTION_SOURCES: readonly EscalationResolutionSource[] = ["User", "Agent", "Timeout", "Raiser", "System"] as const;

/** One choice an escalation offers; an answer names it by key. */
export interface EscalationOption extends Json { key: string; label?: string | null; order?: number; }

/** A question a run raised for a person, a role, or another agent, and the answer once there is one. */
export interface Escalation extends Json {
  id: string; tenantId: string; raisingRunId?: string | null; leaseEpoch?: number;
  agentId?: string | null; agentName?: string | null; mandateId?: string | null; mandateTickId?: string | null;
  targetKind: EscalationTargetKind; targetId?: string | null; targetName?: string | null;
  severity: EscalationSeverity; mode: EscalationMode; status: EscalationStatus;
  question: string; context?: string | null; options: EscalationOption[]; defaultAnswer?: string | null;
  /** Timeout in seconds, from 60 to 2592000. */
  timeoutSeconds?: number; expiresUtc?: string | null; timeoutAction?: EscalationTimeoutAction;
  /** The escalation that timed out and was passed up to this one. */
  parentEscalationId?: string | null;
  /** The escalation this one was passed up to; answer that one instead. */
  escalatedToId?: string | null;
  routedRunId?: string | null; answerChoice?: string | null; answerText?: string | null;
  resolvedBy?: string | null; resolutionSource?: EscalationResolutionSource | null; resolvedUtc?: string | null;
  deliveredTickId?: string | null; createdUtc?: string; lastUpdateUtc?: string;
}

/** Filter for listing escalations; open ones come first, then the newest. */
export interface EscalationFilter {
  status?: EscalationStatus; severity?: EscalationSeverity; targetKind?: EscalationTargetKind; targetId?: string;
  agentId?: string; mandateId?: string; raisingRunId?: string; search?: string; maxResults?: number; skip?: number;
}

/** An answer: choice is one of the option keys when the escalation has options, otherwise text is required (at most 8000 characters). */
export interface EscalationAnswerRequest { choice?: string; text?: string; }
/** What a freeze stops. OrgUnit stops a unit's subtree, Organization a whole organization; TenantAutonomy is the kill switch. */
export type FreezeTargetKind = "Agent" | "Deployment" | "Mandate" | "App" | "OrgUnit" | "Organization" | "TenantAutonomy";
export const FREEZE_TARGET_KINDS: readonly FreezeTargetKind[] = ["Agent", "Deployment", "Mandate", "App", "OrgUnit", "Organization", "TenantAutonomy"] as const;

/** A freeze: while active, new runs in scope are refused with 409 Frozen and keepers in scope stop ticking. */
export interface Freeze extends Json {
  id: string; tenantId: string; targetKind: FreezeTargetKind;
  /** The frozen resource's identifier (on apply, an identifier or a name). */
  targetId: string; targetName?: string | null; reason?: string | null;
  /** True when applying it also cancelled the runs already in scope. */
  cancelActiveRuns?: boolean; cancelledRunCount?: number;
  createdById?: string | null; createdByName?: string | null;
  liftedById?: string | null; liftedByName?: string | null; liftReason?: string | null; liftedUtc?: string | null;
  /** True until the freeze is lifted. */
  active: boolean; createdUtc?: string; lastUpdateUtc?: string;
}

/** Applying a freeze. targetId takes an identifier or a name. */
export interface FreezeRequest { targetKind: FreezeTargetKind; targetId: string; reason?: string; cancelActiveRuns?: boolean; }

/** Filter for listing freezes; active ones come first, then the newest. */
export interface FreezeFilter { targetKind?: FreezeTargetKind; targetId?: string; active?: boolean; maxResults?: number; skip?: number; }

/** Where a memory entry lives. OrgUnit and Organization hold an organization's shared memory. */
export type MemoryScopeKind = "Agent" | "App" | "OrgUnit" | "Organization";
export const MEMORY_SCOPE_KINDS: readonly MemoryScopeKind[] = ["Agent", "App", "OrgUnit", "Organization"] as const;

/** Metadata of a memory entry, without its text. Agents write entries through the garrison_memory_* MCP tools. */
export interface MemoryEntry extends Json {
  id: string; tenantId: string; scopeKind: MemoryScopeKind;
  /** The agent or app identifier. */
  scopeId: string;
  /** Unique within the scope. Imported pre-0.3.0 agent memory reads "legacy:" plus the key hash until used (legacy is true). */
  key: string; keyHash: string; legacy: boolean;
  category?: string | null; tags: string[]; bytes: number; sha256: string; contentId: string;
  /** 1 after the first write and one more after each later write. */
  version: number;
  writerAgentId?: string | null; writerRunId?: string | null; writerPrincipalType?: string | null; writerPrincipalId?: string | null; writerName?: string | null;
  lastReadUtc?: string | null; expiresUtc?: string | null; createdUtc?: string; lastUpdateUtc?: string;
}

/** A memory scope that holds entries, with totals. */
export interface MemoryScopeSummary extends Json {
  scopeKind: MemoryScopeKind; scopeId: string; scopeName?: string | null; entryCount: number; bytes: number; lastUpdateUtc?: string;
}

/** A memory entry with its text. The text is data an agent or a person saved; treat it as untrusted. */
export interface MemoryContent extends Json { found: boolean; entry?: MemoryEntry | null; value?: string | null; }

/** Filter for listing memory entries, ordered by scope and key. search matches keys, categories, and tags; writer is an agent identifier. */
export interface MemoryEntryFilter { scopeKind?: MemoryScopeKind; scopeId?: string; category?: string; tag?: string; search?: string; writer?: string; keyPrefix?: string; maxResults?: number; skip?: number; }

/** The tenant's autonomy kill switch. While enabled, no keeper ticks start and keeper runs are refused. */
export interface KillSwitchState extends Json {
  tenantId: string; enabled: boolean; freezeId?: string | null; reason?: string | null; changedByName?: string | null; changedUtc?: string | null;
}

/** State of a notification delivery. */
export type NotificationDeliveryStatus = "Pending" | "Delivering" | "Succeeded" | "Failed";

/** A URL that receives signed JSON notifications for subscribed events. */
export interface NotificationEndpoint extends Json {
  id?: string; tenantId?: string; name: string; description?: string | null;
  /** http or https; loopback and private addresses need Notifications.AllowPrivateDestinations, link-local is always refused. */
  url: string;
  events: NotificationEvent[];
  agentId?: string | null; deploymentId?: string | null;
  includeResultText?: boolean; resultTextMaxChars?: number; active?: boolean;
  /** Lowest escalation severity delivered for EscalationRaised and EscalationExpired, or null for every severity. */
  escalationMinimumSeverity?: EscalationSeverity | null;
  /** Signing secret: present only in the create and rotateSecret responses. */
  signingSecret?: string | null;
  signingSecretLast4?: string | null; signingSecretRotatedUtc?: string | null;
  createdUtc?: string; lastUpdateUtc?: string;
}

/** One notification to one endpoint: the outbox entry and its delivery log record. payload is the event body as an object. */
export interface NotificationDelivery extends Json {
  id: string; tenantId: string; endpointId: string; event: NotificationEvent; subjectType: string; subjectId?: string | null;
  status: NotificationDeliveryStatus; attempts: number; maxAttempts: number; nextAttemptUtc?: string | null;
  lastStatusCode?: number | null; lastError?: string | null; lastAttemptUtc?: string | null; lastDurationMs: number;
  deliveredUtc?: string | null; payload: Json; createdUtc: string; lastUpdateUtc: string;
}

export const WEBHOOK_SIGNATURE_HEADER = "X-Garrison-Signature";
export const WEBHOOK_DELIVERY_HEADER = "X-Garrison-Delivery";
export const WEBHOOK_EVENT_HEADER = "X-Garrison-Event";

function webhookBytes(body: string | Uint8Array): Uint8Array {
  return typeof body === "string" ? new TextEncoder().encode(body) : body;
}

/**
 * Build the X-Garrison-Signature header value: t=<unix>,v1=<lowercase hex HMAC-SHA256 of "<t>." + raw body>, keyed with the
 * UTF-8 bytes of the signing secret. Senders of trigger webhooks use it.
 */
export async function signWebhook(secret: string, unixSeconds: number, body: string | Uint8Array): Promise<string> {
  if (!secret) throw new Error("secret is required");
  const crypto = await subtle();
  const t = Math.trunc(unixSeconds).toString();
  const prefix = new TextEncoder().encode(t + ".");
  const payload = webhookBytes(body);
  const message = new Uint8Array(prefix.length + payload.length);
  message.set(prefix, 0);
  message.set(payload, prefix.length);
  const key = await crypto.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return `t=${t},v1=${hex(await crypto.sign("HMAC", key, message))}`;
}

/**
 * Verify an X-Garrison-Signature header against the raw body: any v1 value may match (constant-time comparison) and the
 * timestamp must be within toleranceSeconds of now. Receivers of notifications use it.
 */
export async function verifyWebhook(header: string | null | undefined, secret: string, body: string | Uint8Array, toleranceSeconds = 300): Promise<boolean> {
  if (!header || !secret) return false;
  let timestamp: number | undefined;
  const candidates: string[] = [];
  for (const part of header.split(",")) {
    const item = part.trim();
    const equals = item.indexOf("=");
    if (equals <= 0) return false;
    const name = item.slice(0, equals).trim();
    const value = item.slice(equals + 1).trim();
    if (name === "t") {
      if (timestamp !== undefined || !/^\d+$/.test(value)) return false;
      timestamp = Number(value);
    } else if (name === "v1") {
      if (value.length !== 64) return false;
      candidates.push(value.toLowerCase());
    }
  }
  if (timestamp === undefined || candidates.length === 0) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > Math.max(1, toleranceSeconds)) return false;
  const expected = (await signWebhook(secret, timestamp, body)).split(",v1=")[1];
  let matched = false;
  for (const candidate of candidates) {
    let diff = 0;
    for (let i = 0; i < 64; i++) diff |= candidate.charCodeAt(i) ^ expected.charCodeAt(i);
    if (diff === 0) matched = true;
  }
  return matched;
}

/** A run parameter override applied to a pipeline stage's runs. */
export interface PipelineStageParameter extends Json { id?: string; stageId?: string; tenantId?: string; name: string; value: string; }

/** One ordered stage of a pipeline: an agent, optional deployment and handoff template pins, retries, and review settings. */
export interface PipelineStage extends Json {
  id?: string; pipelineId?: string; tenantId?: string;
  /** 1-based; assigned from the order of the stages list. */
  position?: number;
  name: string; description?: string | null;
  agentId: string;
  /** Null uses the agent's weighted deployment selection. */
  deploymentId?: string | null;
  /** PipelineStage template that renders the stage prompt; null uses the deployment binding, then builtin/pipeline-stage. */
  handoffTemplateId?: string | null;
  /** Pinned template version; null uses the current version. */
  handoffTemplateVersion?: number | null;
  /** Characters of each earlier output handed to this stage. Default 16000, 1000 to 200000. */
  outputCharLimit?: number;
  /** Attempts before the stage fails. Default 1, 1 to 5. */
  maxAttempts?: number;
  /** Advance to the next stage even when this stage fails. Default false. */
  continueOnFailure?: boolean;
  /** Wait for a person to review the stage's output. Default false. */
  requiresReview?: boolean;
  /** Seconds a review waits before reviewTimeoutAction applies; 0 (default) waits forever. */
  reviewTimeoutSeconds?: number;
  /** Approve or Reject (default) when the review times out. */
  reviewTimeoutAction?: PipelineReviewDecision;
  /** RequestChanges decisions allowed. Default 3, 0 to 10. */
  maxRevisions?: number;
  parameters?: PipelineStageParameter[];
}

/** Ordered agent stages with optional human review gates. */
export interface Pipeline extends Json {
  id: string; tenantId: string; name: string; description?: string | null;
  /** Increments on every update; pipeline runs keep the version they started with. */
  version: number;
  /** Overall limit including review waits; 0 means no limit. */
  maxDurationSeconds: number;
  active: boolean; isProtected: boolean; createdUtc: string; lastUpdateUtc: string;
  stages: PipelineStage[];
}

/** A parameter snapshot of a pipeline run stage. */
export interface PipelineRunStageParameter extends Json { id: string; runStageId: string; tenantId: string; name: string; value: string; }

/** A stage of a pipeline run: the stage definition snapshot at start plus its progress. */
export interface PipelineRunStage extends Json {
  id: string; pipelineRunId: string; tenantId: string; position: number; name: string; description?: string | null;
  agentId: string; agentName: string; deploymentId?: string | null;
  handoffTemplateId?: string | null; handoffTemplateVersion?: number | null;
  outputCharLimit: number; maxAttempts: number; continueOnFailure: boolean; requiresReview: boolean;
  reviewTimeoutSeconds: number; reviewTimeoutAction: PipelineReviewDecision; maxRevisions: number;
  status: PipelineStageStatus; executions: number; attempts: number; revisions: number;
  currentRunId?: string | null; lastRunId?: string | null; blockedReason?: string | null; nextAttemptUtc?: string | null;
  startedUtc?: string | null; completedUtc?: string | null;
  parameters: PipelineRunStageParameter[];
}

/** A stage run of a pipeline run, as listed in the pipeline run detail. */
export interface PipelineStageRunSummary extends Json {
  runId: string; position: number; execution: number; agentName: string;
  status: string; outcome?: string | null; errorMessage?: string | null; createdUtc: string; completedUtc?: string | null;
}

/** A human review gate on a pipeline stage execution. */
export interface PipelineReview extends Json {
  id: string; tenantId: string; pipelineRunId: string; pipelineId: string; pipelineName: string;
  runStageId: string; position: number; stageName: string;
  /** The stage run under review. */
  runId: string;
  execution: number;
  status: PipelineReviewStatus;
  decision?: PipelineReviewDecision | null;
  decisionSource?: PipelineReviewSource | null;
  comment?: string | null; decidedBy?: string | null; decidedById?: string | null;
  timeoutAction: PipelineReviewDecision;
  requestedUtc: string; expiresUtc?: string | null; decidedUtc?: string | null; createdUtc: string; lastUpdateUtc: string;
}

/** One execution of a pipeline. Detail reads carry stages, reviews, and stage run summaries. */
export interface PipelineRun extends Json {
  id: string; tenantId: string; pipelineId: string; pipelineName: string; pipelineVersion: number;
  status: PipelineRunStatus; outcome: PipelineRunOutcome;
  /** 1-based position of the current (or last) stage. */
  currentPosition: number;
  stageCount: number; inputText: string; inputContentType: string;
  callerType: string; callerId?: string | null; callerName?: string | null; idempotencyKey?: string | null;
  priority: number; finalRunId?: string | null; errorMessage?: string | null; deadlineUtc?: string | null;
  cancelRequested: boolean; startedUtc?: string | null; completedUtc?: string | null; createdUtc: string; lastUpdateUtc: string;
  /** Trigger that started this pipeline run, or null. */
  triggerId?: string | null;
  stages: PipelineRunStage[];
  reviews: PipelineReview[];
  runs: PipelineStageRunSummary[];
}

/** Start a pipeline. */
export interface PipelineStartRequest {
  /** The caller's input; every stage receives it as its task. */
  input: string;
  /** Default text/plain. */
  inputContentType?: string;
  /** Priority of the stage runs. Default 0. */
  priority?: number;
  /** Wait until the pipeline run ends or waits for a review. Default false. */
  wait?: boolean;
  /** Seconds to wait when wait is true. Default 60, at most 600. */
  waitSeconds?: number;
}

/** Options of pipelines.start that travel outside the request body. */
export interface PipelineStartOptions {
  /** Sent as the Idempotency-Key header: a repeated start with the same key and input returns the same pipeline run. */
  idempotencyKey?: string;
}

/** Render every stage prompt from sample input and sample stage outputs. */
export interface PipelinePreviewRequest {
  input?: string;
  /** Sample output of each earlier stage, by position (index 0 is stage 1). Missing entries use a placeholder. */
  sampleOutputs?: string[];
}

/** A rendered stage prompt (secrets redacted), or the error that prevented rendering it. */
export interface PipelinePreviewStage extends Json {
  position: number; stageName: string; agentName: string; deploymentId?: string | null; deploymentName?: string | null;
  success: boolean; prompt?: string | null; errorCode?: string | null; errorMessage?: string | null;
}

/** Pipeline preview result. */
export interface PipelinePreviewResponse extends Json { pipelineId: string; pipelineName: string; stages: PipelinePreviewStage[]; }

/** Pipeline run list filter. */
export interface PipelineRunFilter {
  pipelineId?: string; status?: PipelineRunStatus; callerId?: string; fromUtc?: string | Date; toUtc?: string | Date;
  maxResults?: number; skip?: number; ordering?: string;
}

/** Pipeline review list filter. */
export interface PipelineReviewFilter {
  status?: PipelineReviewStatus; pipelineRunId?: string; pipelineId?: string; runId?: string; decisionSource?: PipelineReviewSource;
  fromUtc?: string | Date; toUtc?: string | Date; maxResults?: number; skip?: number; ordering?: string;
}

/** A decision on a pending pipeline review. */
export interface PipelineReviewDecideRequest {
  decision: PipelineReviewDecision;
  /** At most 8000 characters. Required for RequestChanges (the feedback); Approve notes reach the next stage. */
  comment?: string;
}

/** Approval list filter. */
export interface ApprovalFilter {
  status?: ApprovalStatus; runId?: string; rootRunId?: string; agentId?: string; deploymentId?: string;
  decisionSource?: ApprovalSource; fromUtc?: string | Date; toUtc?: string | Date;
  maxResults?: number; skip?: number; ordering?: string;
}

/** A decision on a pending approval. */
export interface ApprovalDecideRequest {
  decision: ApprovalDecision;
  /** At most 4000 characters; shown to the harness when denying. */
  reason?: string;
  /** Also add a matching rule to the approval's deployment (needs Update on the deployment). Default false. */
  remember?: boolean;
  /** Pattern of the remembered rule; defaults to the approval's suggestedRule. */
  rulePattern?: string;
}

/** Tool input fields approval rules look at. Names follow Claude Code tool inputs (file_path, notebook_path). */
export interface ApprovalToolInput {
  command?: string; cwd?: string; url?: string; file_path?: string; notebook_path?: string; path?: string;
  paths?: string[]; pattern?: string; query?: string;
}

/** A sample tool call to evaluate against a deployment's approval rules. */
export interface ApprovalCheckRequest { toolName: string; input?: ApprovalToolInput; }

/** What a deployment's approval rules would do with a request. Nothing is recorded. */
export interface ApprovalCheckResponse {
  action: ApprovalRuleAction;
  /** Rule when a rule matched, Default when the deployment default applied. */
  source: "Rule" | "Default";
  ruleId?: string | null; rulePattern?: string | null; suggestedRule?: string | null;
  approvalsEnabled: boolean;
}

/** A node pool. defaultExecutor applies to deployments in the pool that set no executor (null means Process). */
export interface NodePool extends Json {
  id: string; name: string; description?: string | null; tenants?: string[]; defaultExecutor?: RunExecutor | null;
}

/** A worker node. executors lists what it can run (Process, and KubernetesJob when it can create Jobs). */
export interface WorkerNode extends Json {
  id: string; name: string; status: string; nodePoolId?: string | null; executors?: RunExecutor[]; executorCapabilities?: ExecutorCapabilities[];
  /** Whether the worker runs inside a container or pod (reported at registration). Default false. */
  containerized?: boolean;
}

/** A workspace template. persistentVolumeClaim names the claim for PersistentVolume workspaces. */
export interface WorkspaceTemplate extends Json, WithWarnings {
  id: string; tenantId: string; name: string; kind: WorkspaceKind; persistentVolumeClaim?: string | null;
}

/** The arguments a harness tool probe may pass (at most one; default "--version"). */
export const HARNESS_TOOL_PROBE_ARGUMENTS = ["--version", "-version", "-v", "-V", "version", "--help", "-h"] as const;
/** One of {@link HARNESS_TOOL_PROBE_ARGUMENTS}. */
export type HarnessToolProbeArgument = typeof HARNESS_TOOL_PROBE_ARGUMENTS[number];

/**
 * A tool a harness can use when its host has it installed, such as pandoc. Workers run the probe and report the tool as
 * the node label garrison.io/tool-{name}=true; each probe becomes a HarnessBuiltIn capability. name is 1 to 63 lowercase
 * letters, digits, dots, and hyphens; executable is a bare file name on the worker's PATH.
 */
export interface HarnessToolProbe { name: string; executable: string; arguments?: HarnessToolProbeArgument[]; description?: string | null; }

/**
 * A harness profile. toolProbes holds at most 32 probes with unique names. mcpToolNamePrefix is what the harness puts
 * before an MCP tool's name for the model ({server} for the server name); empty or null means plain names.
 */
export interface HarnessProfile extends Json, WithWarnings { runtimeConfiguration?: HarnessRuntimeConfiguration | null; id: string; name: string; harnessType: string; executable: string; sessionFormat?: string | null; mcpToolNamePrefix?: string | null; toolProbes?: HarnessToolProbe[]; }

/** An MCP server definition. */
export interface McpServer extends Json, WithWarnings {
  id: string; tenantId: string; name: string; transport: string; toolTimeoutSeconds?: number;
}

export type RunStatus = "Queued" | "Leased" | "Running" | "Cancelling" | "Succeeded" | "Failed" | "Cancelled" | "TimedOut" | "Rejected" | "Suspended";
export const RUN_STATUSES: readonly RunStatus[] = ["Queued", "Leased", "Running", "Cancelling", "Succeeded", "Failed", "Cancelled", "TimedOut", "Rejected", "Suspended"] as const;
export const QUEUE_FULL_ERROR = "QueueFull" as const;
/** Why a run was created. Playground runs try an agent's draft revision on an ephemeral deployment in the reserved "draft" environment. */
export type RunKind = "Invoke" | "Delegated" | "Test" | "Retry" | "Pipeline" | "Trigger" | "Playground" | "Keeper" | "Message" | "Eval" | "Shadow";
export const RUN_KINDS: readonly RunKind[] = ["Invoke", "Delegated", "Test", "Retry", "Pipeline", "Trigger", "Playground", "Keeper", "Message", "Eval", "Shadow"] as const;
/** The reserved environment playground deployments live in; users cannot create deployments in it. */
export const PLAYGROUND_ENVIRONMENT = "draft" as const;
/** How a run came in. The dashboard calls the REST API, so its runs are Rest; Dashboard is reserved. */
export type EntrySurface = "Rest" | "Mcp" | "A2a" | "App" | "Dashboard" | "Trigger" | "Keeper" | "Message" | "Escalation" | "Eval" | "Shadow" | "Internal";
export const ENTRY_SURFACES: readonly EntrySurface[] = ["Rest", "Mcp", "A2a", "App", "Dashboard", "Trigger", "Keeper", "Message", "Escalation", "Eval", "Shadow", "Internal"] as const;
/** What a step of an activity trail is. */
export type RunTrailNodeKind = "Caller" | "Trigger" | "KeeperTick" | "Run" | "Message" | "Report" | "Escalation" | "Approval" | "Effect" | "FanOutGroup" | "PipelineRun" | "Reply" | "Redacted";
export const RUN_TRAIL_NODE_KINDS: readonly RunTrailNodeKind[] = ["Caller", "Trigger", "KeeperTick", "Run", "Message", "Report", "Escalation", "Approval", "Effect", "FanOutGroup", "PipelineRun", "Reply", "Redacted"] as const;
/** How two steps of an activity trail are linked, from cause to effect. */
export type RunTrailEdgeKind = "Started" | "Spawned" | "FannedOut" | "Retried" | "Sent" | "Woke" | "Filed" | "Raised" | "Routed" | "Answered" | "Requested" | "Decided" | "Performed" | "Replied" | "Delivered" | "Shadowed";
export const RUN_TRAIL_EDGE_KINDS: readonly RunTrailEdgeKind[] = ["Started", "Spawned", "FannedOut", "Retried", "Sent", "Woke", "Filed", "Raised", "Routed", "Answered", "Requested", "Decided", "Performed", "Replied", "Delivered", "Shadowed"] as const;
/** Why a trail stopped short; None when it is complete. */
export type RunTrailTruncation = "None" | "NodeCap" | "HopCap" | "SpanCap";
export const RUN_TRAIL_TRUNCATIONS: readonly RunTrailTruncation[] = ["None", "NodeCap", "HopCap", "SpanCap"] as const;
/**
 * One step of an activity trail. The server leaves out properties that are null. lane is "caller" for Caller, Trigger,
 * and Reply steps and the agent identifier otherwise. A Redacted placeholder carries redactedKind, the kind of the step you
 * may not read. toolName names an Effect's tool, never its arguments.
 */
export interface RunTrailNode extends Json {
  id: string; kind: RunTrailNodeKind; state?: string | null; agentId?: string | null; agentName?: string | null;
  unitId?: string | null; unitName?: string | null; deploymentId?: string | null; startedUtc?: string | null; endedUtc?: string | null;
  durationMs?: number | null; inputTokens?: number | null; outputTokens?: number | null; costUsd?: number | null;
  runKind?: RunKind | null; isFocus: boolean; lane: string; callerType?: string | null; callerName?: string | null;
  toolName?: string | null; redactedKind?: RunTrailNodeKind | null;
  /** How the work came in, on the Caller node and on Run nodes that start a leg of the work. */
  entrySurface?: EntrySurface | null;
}
/** A link between two trail steps. */
export interface RunTrailEdge extends Json { fromId: string; toId: string; kind: RunTrailEdgeKind; atUtc: string; }
/**
 * A run's activity trail: every step from where the work started (originId) through the runs and records it reached,
 * back to the reply. focusRunId is the run asked about. No text an agent wrote is included.
 */
export interface RunTrail extends Json {
  originId: string; focusRunId: string; nodes: RunTrailNode[]; edges: RunTrailEdge[]; truncation: RunTrailTruncation;
  nodeCount: number; hopCount: number; generatedUtc: string;
}
export type EffectOperationState = "Authorized" | "Dispatched" | "Completed" | "Unknown";
export const EFFECT_OPERATION_STATES: readonly EffectOperationState[] = ["Authorized", "Dispatched", "Completed", "Unknown"] as const;
/** Read-only placement diagnostics; eligibility never reserves capacity. */
export interface NodePlacementResponse { nodeId: string; eligible: boolean; reasons: string[]; }
export interface RunPlacementResponse { runId: string; takenUtc: string; admissionRejection?: string | null; reasons: string[]; nodes: NodePlacementResponse[]; eligible: boolean; }
/** Exact completed-scope SQL attempts; shared polling and telemetry writes are excluded. */
export interface RunDatabaseUsage { tenantId: string; runId: string; operation: string; statements: number; reads: number; writes: number; errors: number; transactions: number; durationMicroseconds: number; }
export interface EffectOperation { id: string; tenantId: string; runId: string; leaseEpoch: number; tool: string; argumentDigest: string; state: EffectOperationState; resultReference?: string | null; createdUtc: string; }
export interface MasterKeyRotationResponse { keyVersion: number; scanned: number; rotated: number; conflicts: number; failed: number; }
export interface Tenant extends Json { id: string; name: string; schedulingWeight: number; requireUntrustedDeployments?: boolean; }
export interface TenantRequest extends Json { name?: string; schedulingWeight?: number; requireUntrustedDeployments?: boolean; }

export interface Run extends Json {
  id: string; tenantId: string; agentId: string; agentName: string; deploymentId: string; status: RunStatus; outcome: string;
  /** Agent revision the run executed, or null when it ran live agent content. */
  agentRevisionId?: string | null;
  /** Why the run was created. */
  kind?: RunKind;
  /** Executor the run needs, resolved when it was created. */
  executor?: RunExecutor;
  requiredCapabilities?: ExecutorRequirements;
  /** Deployment trust level when the run was admitted. */
  trustLevel?: TrustLevel;
  /** Deployment effect policy when the run was admitted; later deployment changes do not affect this run. */
  effectPolicy?: EffectPolicy;
  inputText?: string; resultText?: string; errorMessage?: string; inputTokens: number; outputTokens: number;
  costUsd?: number; createdUtc: string; startedUtc?: string; completedUtc?: string; depth: number; parentRunId?: string;
  cachedTokens?: number;
  /** Total reasoning tokens reported by the harness (0 when not reported). */
  reasoningTokens?: number;
  /** Number of tool calls the run made (0 when none). */
  toolCallCount?: number;
  /** UTC timestamp of the first model output event; absent when the run produced no output. */
  firstTokenUtc?: string | null;
  /** UTC timestamp of the last model output event; absent when the run produced no output. */
  lastTokenUtc?: string | null;
  /** Milliseconds from start to the first output event; absent when not measurable. */
  timeToFirstTokenMs?: number | null;
  /** Milliseconds between the first and last output events; absent when not measurable. */
  streamingMs?: number | null;
  /** Milliseconds from harness process start to exit; absent when not measurable. */
  executionMs?: number | null;
  /** Milliseconds from creation to start; absent when not measurable. */
  queueMs?: number | null;
  /** Milliseconds from queued to completed (server clock); absent when not measurable. */
  totalMs?: number | null;
  /**
   * Milliseconds the run spent waiting on child runs it started (delegation), measured from server timestamps of the
   * runs whose parentRunId is this run; absent when not measurable.
   */
  delegationWaitMs?: number | null;
  /** timeToFirstTokenMs minus the delegation wait that happened before the first token, never negative; absent when not measurable. */
  timeToFirstTokenExcludingDelegationMs?: number | null;
  /** Output tokens per second while streaming; always present, null when not measurable. */
  outputTokensPerSecond?: number | null;
  /** Model the harness reported serving the run; absent when the harness did not report one. */
  servedModel?: string | null;
  /**
   * W3C trace ID (32 lowercase hexadecimal characters) of the trace the run was created and compiled in, for finding
   * its spans in Tempo and its logs in Loki; null for runs created before trace IDs were recorded.
   */
  traceId?: string | null;
  /**
   * Computed by the server on read: why the queued run cannot be handed to any worker right now, or null when it is
   * not Queued or some Ready worker could run it.
   */
  blockedReason?: RunBlockedReason | null;
  /**
   * Whether the final output validated against the agent's output schema; null when the agent has no output schema or
   * nothing was validated.
   */
  outputSchemaValid?: boolean | null;
  /** The first few errors of the most recent failed schema validation, separated by "; "; null otherwise. */
  schemaValidationErrors?: string | null;
  /** Structured output repairs started for the run: 0 or 1. */
  repairAttempts?: number;
  /** Permission approvals of this run waiting for a person (read-only). */
  pendingApprovals?: number;
  /** True while pendingApprovals is above zero. The run stays Running. */
  awaitingApproval?: boolean;
  /** Total milliseconds spent waiting for approvals decided by a person or a timeout; null when it never waited. */
  approvalWaitMs?: number | null;
  /** Conversation this run is a turn of, or null for a run outside any conversation. */
  conversationId?: string | null;
  /** File space the run reads and writes (its conversation's space for a conversation turn), or null when it has none. */
  fileSpaceId?: string | null;
  /** Turn number within the conversation, starting at 1; 0 for runs outside a conversation. */
  conversationTurn?: number;
  /** Harness session this turn resumes on its affinity node, or null when the turn starts a new session. */
  resumeSessionId?: string | null;
  /** Node this turn prefers because it holds the conversation's directories, or null. */
  affinityNodeId?: string | null;
  /** End of the affinity wait (UTC); after it any capable node may claim the turn. Null when the run has no affinity. */
  affinityUntilUtc?: string | null;
  /** Why this turn started a fresh session from the transcript instead of resuming, or null. */
  conversationFallbackReason?: ConversationFallbackReason | null;
  /** Pipeline run this run is a stage of, or null for runs outside a pipeline. */
  pipelineRunId?: string | null;
  /** Position of the pipeline stage this run executes, starting at 1; 0 outside a pipeline. */
  pipelinePosition?: number;
  /** Execution number of the pipeline stage (retries, revisions, and resumes increase it); 0 outside a pipeline. */
  pipelineExecution?: number;
  /** Trigger that started this run (kind Trigger), or null. */
  triggerId?: string | null;
  /** Keeper (mandate) that started this run (kind Keeper), or null. */
  mandateId?: string | null;
  /** Keeper tick that started this run, or null. */
  mandateTickId?: string | null;
  /** Blocking escalation the run is waiting on, or null. */
  escalationId?: string | null;
  /** Fan-out group this run is a member of, or null when it was not started by garrison_fan_out. */
  fanOutGroupId?: string | null;
  /** The eval run this run answers a case of (kind Eval), or null. */
  evalRunId?: string | null;
  /** The shadow trial this run belongs to (kind Shadow), or null. */
  shadowTrialId?: string | null;
  /** The live run a shadow copy copies (kind Shadow), or null. */
  shadowOfRunId?: string | null;
  /** How the run came in, or null for runs created before the server recorded it. */
  entrySurface?: EntrySurface | null;
  /** Structured output of the run as a JSON value (any JSON type), or null when there is none. */
  structuredOutput?: unknown;
}

/**
 * Why a conversation turn started a fresh harness session seeded with the transcript of the earlier turns instead of
 * resuming the conversation's session (Run.conversationFallbackReason, Conversation.lastFallbackReason).
 */
export const CONVERSATION_FALLBACK_REASONS = [
  "AffinityNodeLost", "AffinityWaitExpired", "WorkspaceLost", "SessionMissing", "HarnessChanged", "ResumeUnsupported",
  "ExecutorWithoutState"
] as const;

/** One of {@link CONVERSATION_FALLBACK_REASONS}. */
export type ConversationFallbackReason = typeof CONVERSATION_FALLBACK_REASONS[number];

/**
 * A multi-turn conversation with one agent. Each turn is a run; a follow-up turn resumes the harness session the earlier
 * turns built. Turns are serialized: a turn sent while another is unfinished fails with 409 ConversationBusy.
 */
export interface Conversation extends Json {
  /** Identifier (prefix cnv_). */
  id: string;
  tenantId: string; agentId: string; agentName: string;
  /** Deployment every turn runs on, chosen for the first turn. Empty until the first turn is created. */
  deploymentId: string;
  harnessType: string;
  /** Client-supplied A2A context identifier the conversation was created for, or null. */
  contextId?: string | null;
  /** Agentic app whose chat UI started the conversation, or null. */
  appId?: string | null;
  /** Organization whose board started the conversation with its CEO, or null. */
  organizationId?: string | null;
  /** First line of the first turn's input (at most 200 characters), or null. */
  title?: string | null;
  callerType: string; callerId?: string | null; callerName?: string | null;
  /** Harness session the next turn resumes, or null before the first successful turn. */
  sessionId?: string | null;
  sessionHarnessProfileId?: string | null;
  /** Node holding the conversation's workspace and home directories, or null. */
  affinityNodeId?: string | null;
  affinityNodeName?: string | null;
  /** Run of the turn in progress (or the last one started); check busy to know whether it is unfinished. */
  activeRunId?: string | null;
  lastRunId?: string | null;
  /** Turns created (every run, whatever its outcome). */
  turnCount: number;
  /** Turns that fell back to the transcript instead of resuming. */
  fallbackCount: number;
  lastFallbackReason?: ConversationFallbackReason | null;
  lastFallbackUtc?: string | null;
  lastActivityUtc?: string | null;
  /** Computed on read: true while a turn is unfinished, so a new turn or a delete would get 409 ConversationBusy. */
  busy: boolean;
  active: boolean; isProtected: boolean; createdUtc: string; lastUpdateUtc: string;
}

/** Filters for GET /v1.0/api/tenants/{tenantId}/conversations. Every field is optional. */
export interface ConversationFilter {
  agentId?: string; contextId?: string; callerId?: string; search?: string;
  maxResults?: number; skip?: number; ordering?: string;
}

/**
 * Run outcome codes (Run.outcome). SchemaValidationFailed means the final output did not validate against the agent's
 * output schema, after the one repair attempt or at once when the harness cannot resume. PodFailed means the run pod of a
 * KubernetesJob run failed outside the harness (unschedulable, image pull, OOMKilled, evicted, or no completion).
 * ConversationStateLost means a conversation turn could not resume because its directories were gone on the affinity
 * node and the fallback requeue was not possible. AssetIntegrityFailed means a pinned agent asset file did not match its
 * recorded SHA-256 digest on the worker.
 */
export const RUN_OUTCOMES = [
  "None", "Succeeded", "HarnessFailed", "NotInstalled", "NotCredentialed", "McpPreflightFailed", "NodeLost",
  "OutputLimitExceeded", "SchemaValidationFailed", "TimedOut", "Cancelled", "StaleLease", "CompileFailed",
  "WorkspaceFailed", "Rejected", "NoCapableWorker", "InternalError",
  "RepetitionDetected", "NoProgress", "PodFailed", "ConversationStateLost", "AssetIntegrityFailed"
] as const;

/** One of {@link RUN_OUTCOMES}. */
export type RunOutcome = typeof RUN_OUTCOMES[number];

/**
 * Why a queued run cannot be handed to any worker right now. NoToolWorker: the run's agent uses a harness built-in
 * capability (such as pandoc) and no Ready worker that can run it reports that tool (node label garrison.io/tool-{name}=true).
 */
export type RunBlockedReason = "NoReadyWorker" | "NoCapableWorker" | "NoMatchingPool" | "NoIsolatingWorker" | "NoToolWorker";
/** Deployment and run trust level. Tenant requireUntrustedDeployments rejects Trusted deployments (TenantRequiresUntrusted). */
export type TrustLevel = "Trusted" | "Untrusted";
/** Protocol of a deployment egress rule. */
export type EgressProtocol = "TCP" | "UDP";

/**
 * One deployment egress allowlist rule. The server rejects an invalid CIDR (InvalidCidr), a port outside 1 to 65535
 * (PortOutOfRange), more than 64 rules (TooManyEgressRules), Process executor with rules (EgressRulesNeedKubernetesJob),
 * and Warm cold start with rules (EgressRulesNeedColdStart).
 */
export interface DeploymentEgressRule {
  /** Destination CIDR network address, for example "203.0.113.0/24" or "2001:db8::/32". Host names are not accepted. */
  cidr: string;
  /** Destination port, 1 to 65535; null or omitted allows every port. */
  port?: number | null;
  /** Protocol, default TCP. */
  protocol?: EgressProtocol;
}
/** Deployment and run effect policy: what happens to a started run whose worker was lost. Journaled requires a safe current-epoch checkpoint. */
export type EffectPolicy = "AtMostOnce" | "AtLeastOnce" | "Journaled";

/**
 * Health of a stored credential (Secret.status). NeedsReauthentication means the provider rejected a CodexAuthJson
 * login for good (refresh token reused, expired, or revoked): runs that bind it fail with outcome NotCredentialed and an
 * errorMessage starting "SecretNeedsReauthentication:" until the secret's value is replaced with a fresh login.
 */
export const SECRET_STATUSES = ["Ok", "NeedsReauthentication"] as const;

/** One of {@link SECRET_STATUSES}. */
export type SecretStatus = typeof SECRET_STATUSES[number];

/** Secret metadata. get and list never include the value; Secrets.reveal returns it to callers holding Admin on Secret. */
export interface Secret extends Json {
  brokerResource?: string | null; brokerAudience?: string | null;
  id: string; tenantId: string; name: string; description?: string; kind: string; valueLast4?: string;
  fingerprint?: string; keyVersion: number; expiresUtc?: string; rotatedUtc?: string; active: boolean; isProtected: boolean;
  /** Ok, or NeedsReauthentication when the stored login must be replaced. */
  status: SecretStatus;
  /** Why the secret is in its current status (the provider error), or absent when Ok. */
  statusMessage?: string;
  /** When the status left Ok, or absent. */
  statusUtc?: string;
  /** When the control plane last refreshed this Codex login itself, or absent. */
  refreshedUtc?: string;
  /** Expiry of the stored ChatGPT access token (CodexAuthJson only), or absent. */
  accessTokenExpiresUtc?: string;
  createdUtc: string; lastUpdateUtc: string;
}

/** Secrets.reveal result: the decrypted value of one secret. Show it briefly and never store it. */
export interface SecretReveal {
  id: string; name: string;
  /** Secret kind, for example GenericEnv or AnthropicApiKey. */
  kind: string;
  /** The decrypted value. */
  value: string;
  /** Last four characters of the value, or null when the server did not record them. */
  valueLast4?: string | null;
  /** When the server decrypted the value (ISO 8601, UTC). */
  revealedUtc: string;
}

/**
 * One run event. rawEvent is the harness's source line as an object, or rawEventText (a string) when that line is not
 * valid JSON. A ToolCall whose arguments are JSON carries toolInput (an object) and omits text; a ToolResult whose output
 * is a JSON object or array carries toolOutput and omits text. Otherwise text holds the content.
 */
export interface RunEvent extends Json {
  id: string; runId: string; sequence: number; eventType: string; timestampUtc: string; text?: string;
  toolInput?: Json; toolOutput?: unknown; rawEvent?: Json | null; rawEventText?: string | null;
  toolName?: string; toolCallId?: string; success?: boolean; inputTokens?: number; outputTokens?: number;
}

export interface RunStreamItem { name: string; data: string; event?: RunEvent; run?: Run; }

/**
 * Studio playground request. agentRevisionId defaults to the agent's open draft revision, else its latest published one
 * (agent route only). sourceDeploymentId names the deployment whose settings the playground copies; default the agent's
 * dev deployment, else its first one (agent route only). agent names the agent to run for a studio draft; default the
 * target app's entry agent. wait defaults to true; waitSeconds defaults to 120 and the server clamps it to 1 through 3600.
 */
export interface PlaygroundInvokeRequest {
  input: string; agent?: string; agentRevisionId?: string; sourceDeploymentId?: string; conversationId?: string;
  wait?: boolean; waitSeconds?: number;
}

/**
 * Compile preview options. agentRevisionId compiles with another revision of the agent, such as a draft (needs Read on
 * AgentRevision). environment compiles the same agent's deployment in that environment instead (400
 * NoDeploymentInEnvironment when there is none).
 */
export interface CompilePreviewOptions { agentRevisionId?: string; environment?: string; }

/** A compile preview with secret values redacted. deploymentId is the deployment compiled; agentRevisionId the revision used. */
export interface CompilePreviewResponse extends Json {
  spec: Json; commandLine: string; templateVersions: Json[]; deploymentId: string; agentRevisionId?: string | null;
}

export interface InvokeOptions {
  wait?: boolean; waitSeconds?: number; parameters?: Record<string, string>; deploymentId?: string; priority?: number;
  /** When waiting, cancel the run if the connection drops first (server default true). */
  cancelOnDisconnect?: boolean;
  /**
   * Continue this conversation: the run becomes its next turn. Rejects with GarrisonError 409 ConversationBusy while the
   * previous turn is unfinished (turns are refused, not queued) and 404 when the conversation does not exist.
   */
  conversationId?: string;
  /** Start a new conversation with this run as its first turn; the returned run's conversationId names it. */
  startConversation?: boolean;
  /** Input content type, for example "application/json" for a structured input. */
  inputContentType?: string;
}

export interface RunFilter {
  status?: string; agentId?: string; deploymentId?: string; harnessType?: string; nodeId?: string; parentRunId?: string;
  rootRunId?: string; outcome?: string; callerId?: string; fromUtc?: string | Date; toUtc?: string | Date;
  /** Only the turns of this conversation. */
  conversationId?: string;
  /** Only runs this trigger started. */
  triggerId?: string;
  /** Only runs this keeper (mandate) started. */
  mandateId?: string;
  /** Only runs of this kind (one of RUN_KINDS). */
  kind?: string;
  /** Runs whose agent name or caller name contains this text, ignoring case (at most 200 characters). */
  search?: string;
  /** True: runs that sent or received a message, started or were started by another run, or belong to a fan-out. False: the rest. */
  hasHops?: boolean;
  maxResults?: number; skip?: number; ordering?: string;
}

/** Bucket size for run analytics. */
export type AnalyticsInterval = "minute" | "hour" | "day" | "week" | "auto";

/** Series grouping for run analytics. harnessModel keys each series "Harness|model" and labels it "Harness / model". */
export type AnalyticsGroupBy = "none" | "agent" | "harness" | "model" | "harnessModel";

/** Query for GET /v1.0/api/tenants/{tenantId}/analytics/runs. Every field is optional. */
export interface RunAnalyticsQuery {
  /** Range start (ISO 8601 UTC). */
  from?: string | Date;
  /** Range end (ISO 8601 UTC); must be after from. */
  to?: string | Date;
  interval?: AnalyticsInterval;
  agentId?: string;
  harnessType?: string;
  deploymentId?: string;
  /** Only runs whose served model equals this value; "unknown" matches runs without a recorded model. */
  model?: string;
  groupBy?: AnalyticsGroupBy;
}

/** Aggregated run metrics for a bucket or for the whole range. Averages and percentiles are null without samples. */
export interface RunAnalyticsMetrics {
  runs: number; succeeded: number; failed: number; cancelled: number; timedOut: number;
  inputTokens: number; outputTokens: number; cachedTokens: number; reasoningTokens: number; toolCalls: number;
  costUsd: number;
  timeToFirstTokenMsAvg: number | null; timeToFirstTokenMsP50: number | null; timeToFirstTokenMsP95: number | null;
  /** Time to first token excluding time spent waiting on delegated child runs. */
  timeToFirstTokenExcludingDelegationMsAvg: number | null;
  timeToFirstTokenExcludingDelegationMsP50: number | null;
  timeToFirstTokenExcludingDelegationMsP95: number | null;
  /** Average time runs spent waiting on child runs they started. */
  delegationWaitMsAvg: number | null;
  streamingMsAvg: number | null; executionMsAvg: number | null; executionMsP95: number | null;
  queueMsAvg: number | null; outputTokensPerSecondAvg: number | null;
}

/** One time bucket of run metrics. */
export interface RunAnalyticsBucket extends RunAnalyticsMetrics {
  /** Bucket start (ISO 8601 UTC). */
  startUtc: string;
}

/** One series: "all" for groupBy none, an agent ID for agent, a harness type for harness, a served model (or "unknown") for model, "Harness|model" for harnessModel. */
export interface RunAnalyticsSeries {
  key: string;
  label: string;
  buckets: RunAnalyticsBucket[];
}

/** Response from the run analytics endpoint. */
export interface RunAnalytics {
  fromUtc: string;
  toUtc: string;
  /** minute, hour, day, week, or auto when the chosen bucket matches none of those. */
  interval: string;
  /** Authoritative bucket size in seconds. */
  bucketSeconds: number;
  /** True when the 100,000-run cap was hit. */
  truncated: boolean;
  totals: RunAnalyticsMetrics;
  series: RunAnalyticsSeries[];
}

/** Query for GET /v1.0/api/tenants/{tenantId}/analytics/runs/dimensions. Defaults to the last 24 hours. */
export interface RunAnalyticsDimensionsQuery {
  /** Range start (ISO 8601 UTC). */
  from?: string | Date;
  /** Range end (ISO 8601 UTC); must be after from. */
  to?: string | Date;
}

/** An agent with runs in the range. name falls back to the ID when the run did not record one. */
export interface RunAnalyticsAgentDimension { id: string; name: string; }

/** A deployment with runs in the range. name falls back to the ID when the deployment no longer exists. */
export interface RunAnalyticsDeploymentDimension { id: string; name: string; agentId: string; }

/** Distinct filter values among runs in a range. Lists are sorted by name. */
export interface RunAnalyticsDimensions {
  agents: RunAnalyticsAgentDimension[];
  /** Harness types, for example ClaudeCode or Generic. */
  harnesses: string[];
  deployments: RunAnalyticsDeploymentDimension[];
  /** Served models; "unknown" stands for runs without a recorded model. */
  models: string[];
  /** True when the 100,000-run cap was hit. */
  truncated: boolean;
}

/** One changed field of an Updated manifest item. Values are strings truncated to 200 characters; null when absent. */
export interface ManifestFieldChange {
  field: string;
  before?: string | null;
  after?: string | null;
}

/** Result for one manifest document. */
export interface ManifestApplyItem extends Json {
  position: number; kind: string; name: string;
  /** Created, Updated, Unchanged, Failed, or Validated. */
  result: string;
  resourceId?: string; message?: string;
  /** Stable code of a failed document, for example ManifestInvalid; absent otherwise. */
  errorCode?: string;
  /** Path of the field that failed, for example documents[1].spec.kind. */
  errorField?: string;
  /** Field-level changes for items that are (or, in a dry run, would be) Updated; empty or absent otherwise. */
  changes?: ManifestFieldChange[];
  /** Values in this document that were accepted but not stored as written (for example code ValueClamped); empty when there is nothing to report. */
  warnings?: FieldWarning[];
}

/** Result of a manifest apply or dry run. */
export interface ManifestApply extends Json {
  id: string; dryRun: boolean; failedCount: number;
  items: ManifestApplyItem[];
}

type AuthMode = "none" | "token" | "keys" | "signed" | "admin";

function hex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function subtle(): Promise<SubtleCrypto> {
  const g: any = globalThis as any;
  if (g.crypto?.subtle) return g.crypto.subtle;
  // Node 18 does not expose globalThis.crypto by default; the variable specifier keeps bundlers and tsc from resolving it.
  const moduleName = "node:crypto";
  const nodeCrypto: any = await import(moduleName);
  return nodeCrypto.webcrypto.subtle;
}

function randomHex(bytes: number): string {
  const g: any = globalThis as any;
  const array = new Uint8Array(bytes);
  if (g.crypto?.getRandomValues) g.crypto.getRandomValues(array);
  else for (let i = 0; i < bytes; i++) array[i] = Math.floor(Math.random() * 256);
  return Array.from(array).map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** HTTP transport: authentication, request signing, JSON, errors, and server-sent events. */
export class Transport {
  /** Optional cancellation for requests and streams, including interactive console Ctrl+C. */
  abortSignal?: AbortSignal;
  baseUrl: string;
  mode: AuthMode = "none";
  token?: string;
  accessKey?: string;
  secretKey?: string;
  adminApiKey?: string;
  tenantId?: string;

  constructor(baseUrl: string = DEFAULT_BASE_URL) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
  }

  tenantPath(suffix: string): string {
    if (!this.tenantId) throw new Error("Set tenantId on the client (or log in) before calling tenant-scoped APIs.");
    return `/v1.0/api/tenants/${seg(this.tenantId)}${suffix}`;
  }

  private async headers(method: string, path: string, query: string, body?: string | ArrayBuffer): Promise<Record<string, string>> {
    const headers: Record<string, string> = {};
    if (this.mode === "token" && this.token) headers["Authorization"] = `Bearer ${this.token}`;
    else if (this.mode === "keys") { headers["x-access-key"] = this.accessKey ?? ""; headers["x-secret-key"] = this.secretKey ?? ""; }
    else if (this.mode === "admin") { headers["x-api-key"] = this.adminApiKey ?? ""; if (this.tenantId) headers["x-tenant-id"] = this.tenantId; }
    else if (this.mode === "signed") {
      const crypto = await subtle();
      const encoder = new TextEncoder();
      const date = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
      const nonce = randomHex(16);
      const bodyHash = hex(await crypto.digest("SHA-256", typeof body === "string" ? encoder.encode(body) : (body ?? encoder.encode(""))));
      const canonical = [method.toUpperCase(), path, query, this.tenantId ?? "", date, nonce, bodyHash].join("\n");
      const key = await crypto.importKey("raw", encoder.encode(this.secretKey ?? ""), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
      const signature = hex(await crypto.sign("HMAC", key, encoder.encode(canonical)));
      headers["x-access-key"] = this.accessKey ?? "";
      headers["x-date"] = date;
      headers["x-nonce"] = nonce;
      headers["x-signature"] = signature;
      if (this.tenantId) headers["x-tenant-id"] = this.tenantId;
    }
    return headers;
  }

  private async send(method: string, path: string, params?: Record<string, any>, body?: unknown, contentType?: string, accept?: string, additionalHeaders?: Record<string, string>): Promise<Response> {
    const query = queryString(params);
    let text: string | ArrayBuffer | undefined;
    const extra: Record<string, string> = {};
    if (body !== undefined && body !== null) {
      text = body instanceof Uint8Array ? new Uint8Array(body).buffer : typeof body === "string" ? body : JSON.stringify(body);
      extra["Content-Type"] = body instanceof Uint8Array ? (contentType ?? "application/octet-stream") : typeof body === "string" ? (contentType ?? "application/json") : "application/json";
    }
    if (accept) extra["Accept"] = accept;
    if (additionalHeaders) Object.assign(extra, additionalHeaders);
    const headers = { ...extra, ...(await this.headers(method, path, query, text)) };
    const response = await fetch(this.baseUrl + path + (query ? `?${query}` : ""), { method, headers, body: text, signal: this.abortSignal });
    if (!response.ok) throw new GarrisonError(response.status, await response.text());
    return response;
  }

  /** Send a JSON request. additionalHeaders (for example Idempotency-Key) are sent as given. */
  async request<T = any>(method: string, path: string, params?: Record<string, any>, body?: unknown, contentType?: string, additionalHeaders?: Record<string, string>): Promise<T> {
    const response = await this.send(method, path, params, body, contentType, undefined, additionalHeaders);
    const text = await response.text();
    return (text ? JSON.parse(text) : undefined) as T;
  }

  async requestBytes(path: string, params?: Record<string, any>): Promise<Uint8Array> {
    return new Uint8Array(await (await this.send("GET", path, params)).arrayBuffer());
  }

  async requestText(method: string, path: string, params?: Record<string, any>, body?: unknown): Promise<string> {
    const response = await this.send(method, path, params, body);
    return response.text();
  }

  /** Yield server-sent events until the server closes the stream. */
  async *stream(path: string, params?: Record<string, any>): AsyncGenerator<{ event: string; id?: string; data: string }> {
    const response = await this.send("GET", path, params, undefined, undefined, "text/event-stream");
    if (!response.body) return;
    yield* readServerSentEvents(response.body);
  }
}

/** Standard list, get, create, update, delete for a tenant-scoped collection. */
export class Resource<T = Json> {
  protected readonly t: Transport;
  private readonly segment: string;

  constructor(transport: Transport, segment: string) {
    this.t = transport;
    this.segment = segment;
  }

  protected base(): string { return this.t.tenantPath(`/${this.segment}`); }
  protected item(id: string): string { return `${this.base()}/${seg(id)}`; }

  list(query?: EnumerationQuery): Promise<EnumerationResult<T>> { return this.t.request("GET", this.base(), query as any); }
  get(id: string): Promise<T> { return this.t.request("GET", this.item(id)); }
  create(body: Partial<T> | Json): Promise<T> { return this.t.request("POST", this.base(), undefined, body); }
  update(id: string, body: Partial<T> | Json): Promise<T> { return this.t.request("PUT", this.item(id), undefined, body); }
  delete(id: string): Promise<unknown> { return this.t.request("DELETE", this.item(id)); }
}

/** Collected files: metadata, binary transfers, and download-only links. */
export class Artifacts {
  constructor(private t: Transport) {}
  private base(): string { return this.t.tenantPath("/artifacts"); }
  private item(id: string): string { return `${this.base()}/${seg(id)}`; }
  list(query?: EnumerationQuery & { runId?: string; storeId?: string }): Promise<EnumerationResult<Artifact>> { return this.t.request("GET", this.base(), query as any); }
  get(id: string): Promise<Artifact> { return this.t.request("GET", this.item(id)); }
  download(id: string): Promise<Uint8Array> { return this.t.requestBytes(`${this.item(id)}/content`); }
  downloadUrl(id: string): Promise<ArtifactDownload> { return this.t.request("POST", `${this.item(id)}/download-url`); }
  delete(id: string): Promise<unknown> { return this.t.request("DELETE", this.item(id)); }
  /** Upload only for an active run/epoch and configured store/glob. */
  upload(runId: string, storeId: string, name: string, content: Uint8Array, epoch: number, repairAttempt = 0, mediaType = "application/octet-stream"): Promise<Artifact> {
    return this.t.request("POST", this.t.tenantPath(`/runs/${seg(runId)}/artifacts`), { storeId, name, epoch, repairAttempt, mediaType }, content, "application/octet-stream");
  }
}

/** Agent assets addressed by identifier or name; versions by number. delete fails with 409 AssetInUse while a revision pins the asset. */
export class AgentAssets extends Resource<AgentAsset> {
  /** List assets, optionally filtered by kind. */
  list(query?: EnumerationQuery & { kind?: AgentAssetKind }): Promise<EnumerationResult<AgentAsset>> { return this.t.request("GET", this.base(), query as any); }
  /** Versions of an asset, newest first (a plain array). */
  listVersions(asset: string): Promise<AgentAssetVersion[]> { return this.t.request("GET", this.item(asset) + "/versions"); }
  /** Read one version by number. */
  getVersion(asset: string, number: number): Promise<AgentAssetVersion> { return this.t.request("GET", this.item(asset) + `/versions/${number}`); }
  /** Upload a new version; content is base64-encoded here. Identical files return the current version. */
  uploadVersion(asset: string, files: AgentAssetUpload[], changeNote?: string): Promise<AgentAssetVersion> {
    const body = {
      changeNote,
      files: files.map((f) => ({ path: f.path, mediaType: f.mediaType, contentBase64: toBase64(typeof f.content === "string" ? new TextEncoder().encode(f.content) : f.content) })),
    };
    return this.t.request("POST", this.item(asset) + "/versions", undefined, body);
  }
  /** Upload a single-file version as raw bytes. */
  uploadRaw(asset: string, path: string, content: Uint8Array | string, mediaType?: string, changeNote?: string): Promise<AgentAssetVersion> {
    const bytes = typeof content === "string" ? new TextEncoder().encode(content) : content;
    return this.t.request("POST", this.item(asset) + "/versions", { path, mediaType, changeNote }, bytes, "application/octet-stream");
  }
  /** Download one file of a version as bytes. */
  downloadFile(asset: string, number: number, path: string): Promise<Uint8Array> {
    return this.t.requestBytes(this.item(asset) + `/versions/${number}/files`, { path });
  }
}

/**
 * Capability catalog: agents (from their latest published revision), MCP server tools, and harness built-ins, plus
 * manual descriptors. get takes an ID (cap_...) or a name. create, update, and delete work on manual descriptors only;
 * derived ones fail with 409 CapabilityDerived. create and update fail with 400 InvalidJsonSchema for a schema that is
 * not JSON Schema and 409 NameConflict for a duplicate manual name.
 */
export class Capabilities extends Resource<CapabilityDescriptor> {
  /** List descriptors (every match in one page), ordered by kind and name. */
  list(query?: CapabilityListQuery): Promise<EnumerationResult<CapabilityDescriptor>> { return this.t.request("GET", this.base(), query as any); }
  /** Create a manual descriptor (201). */
  create(body: CapabilityDescriptorInput): Promise<CapabilityDescriptor> { return this.t.request("POST", this.base(), undefined, body); }
  /** Replace a manual descriptor's content. */
  update(id: string, body: CapabilityDescriptorInput): Promise<CapabilityDescriptor> { return this.t.request("PUT", this.item(id), undefined, body); }
  /** Refresh derived descriptors now, or only one MCP server's tools (404 when it names no active server). */
  refresh(mcpServerId?: string): Promise<CapabilityRefreshResult> { return this.t.request("POST", this.base() + "/refresh", { mcpServerId }); }
}

/**
 * Agentic apps: groups of agents behind one chat UI. list, get (identifier or name), create, update, and delete need
 * Read, Create, Update, and Delete on AgenticApp. An agent that belongs to an app cannot be deleted (409 AgentInUse).
 * End users reach an app through {@link AppGatewayClient}.
 */
export class Apps extends Resource<AgenticApp> {
  /** Each member's delegation policy derived from the graph, with drift against its latest published revision. */
  delegation(id: string): Promise<AppDelegationPlan> { return this.t.request("GET", this.item(id) + "/delegation"); }
  /**
   * Write the graph's policy into a draft revision of each drifting member (nothing is published). A member whose open
   * draft already changes its delegation another way is skipped with skippedReason DraftConflict.
   */
  applyDelegation(id: string): Promise<AppDelegationPlan> { return this.t.request("POST", this.item(id) + "/delegation"); }
  /** The app's revisions, newest first. */
  async revisions(id: string): Promise<AppRevision[]> { return (await this.t.request("GET", this.item(id) + "/revisions")) ?? []; }
  /**
   * Take a draft app revision pinning every member's latest published revision and copying the edges. Rejects with 409
   * NoPublishedRevision when a member has none.
   */
  createRevision(id: string, changeNote?: string): Promise<AppRevision> {
    return this.t.request("POST", this.item(id) + "/revisions", undefined, changeNote ? { changeNote } : {});
  }
  /** Read an app revision by identifier (apv_) or number. */
  getRevision(id: string, revision: string | number): Promise<AppRevision> {
    return this.t.request("GET", `${this.item(id)}/revisions/${seg(String(revision))}`);
  }
  /** Publish a draft app revision (identifier or number). Rejects with 409 RevisionPublished when it already is. */
  publishRevision(id: string, revision: string | number): Promise<AppRevision> {
    return this.t.request("POST", `${this.item(id)}/revisions/${seg(String(revision))}/publish`);
  }
  /**
   * Promote a published app revision between environments: every member's pin moves to every deployment of that member
   * in the target environment together, under one promotion record (roll back with promotions.rollback). Rejects with
   * 409 NoTargetDeployments naming a member without a deployment there. Needs Execute on Promotion for the target.
   */
  promote(id: string, request: AppPromotionRequest): Promise<PromotionRecord> {
    const body = { ...request, appRevision: request.appRevision === undefined ? undefined : String(request.appRevision) };
    return this.t.request("POST", this.item(id) + "/promote", undefined, body);
  }
}

/**
 * Studio drafts: manifest documents designed before anything changes in live configuration, applied only after a person
 * approves the DraftApply approval {@link StudioDrafts.requestApply} creates (decide it with approvals.decide). Every
 * change names the draft version you read and rejects with 409 DraftVersionConflict when the draft moved on, or 409
 * DraftNotOpen when it is not Open. Also manages agent architects and reads and sets the prompt of architect deployments.
 */
export class StudioDrafts {
  constructor(private readonly t: Transport) {}
  private base(): string { return this.t.tenantPath("/studio/drafts"); }
  private item(id: string): string { return `${this.base()}/${seg(id)}`; }
  private architectItem(deploymentId: string): string { return this.t.tenantPath(`/studio/architects/${seg(deploymentId)}`); }
  /** List drafts, newest change first. mine lists only your own. */
  list(query: StudioDraftListQuery = {}): Promise<EnumerationResult<StudioDraft>> { return this.t.request("GET", this.base(), query as any); }
  /** Start a draft, empty, from an existing app (fromApp) with everything it references, or seeded from a manifest bundle (manifest). */
  create(request: StudioDraftCreateRequest = {}): Promise<StudioDraft> { return this.t.request("POST", this.base(), undefined, request); }
  /** Read a draft with its items and layout. */
  get(id: string): Promise<StudioDraft> { return this.t.request("GET", this.item(id)); }
  /** Discard a draft. A pending DraftApply approval is cancelled. */
  delete(id: string): Promise<unknown> { return this.t.request("DELETE", this.item(id)); }
  /**
   * Create or replace one item at the version you read. document is one manifest document whose kind and name match
   * (400 DocumentMismatch otherwise); operation Delete needs no document.
   */
  putItem(id: string, kind: string, name: string, version: number, document: string, operation?: StudioDraftOperation): Promise<StudioDraft> {
    return this.t.request("PUT", `${this.item(id)}/items/${seg(kind)}/${seg(name)}`, undefined, { version, operation, document });
  }
  /** Remove one item at the version you read. */
  removeItem(id: string, kind: string, name: string, version: number): Promise<StudioDraft> {
    return this.t.request("DELETE", `${this.item(id)}/items/${seg(kind)}/${seg(name)}`, { version });
  }
  /** Compare each item with live configuration (a manifest dry run). */
  diff(id: string): Promise<StudioDraftDiff> { return this.t.request("GET", this.item(id) + "/diff"); }
  /** Validate the draft; the same comparison as diff. */
  validate(id: string): Promise<StudioDraftDiff> { return this.t.request("POST", this.item(id) + "/validate"); }
  /**
   * Ask a person to approve applying the draft at the version you read. Returns the DraftApply approval and moves the
   * draft to PendingApproval. Rejects with 400 DraftStale, DraftInvalid, or DraftEmpty.
   */
  requestApply(id: string, version: number): Promise<Approval> { return this.t.request("POST", this.item(id) + "/request-apply", undefined, { version }); }
  /** The draft's apps as a graph of apps, agents, and call edges. */
  graph(id: string): Promise<StudioGraph> { return this.t.request("GET", this.item(id) + "/graph"); }
  /**
   * Draw a manifest bundle (multi-document YAML or JSON) as a graph without creating a draft or anything else. The graph
   * has the shape of {@link StudioDrafts.graph}, with draftId "" and version 0, and every node inDraft. Needs Read on
   * StudioDraft. Rejects with 400 ValidationFailed for field manifest (InvalidDocument, UnsupportedKind,
   * SecretsNotAllowed, DuplicateDocument).
   */
  previewGraph(manifest: string): Promise<StudioGraph> {
    if (!manifest) throw new TypeError("manifest is required");
    return this.t.request("POST", this.t.tenantPath("/studio/graph-preview"), undefined, { manifest });
  }
  /** Apply one graph operation; member and edge operations rewrite the draft's AgenticApp item. */
  graphOperation(id: string, request: StudioGraphOperationRequest): Promise<StudioGraph> {
    return this.t.request("POST", this.item(id) + "/graph-operations", undefined, request);
  }
  /**
   * Try the draft in the playground: its document for request.agent (default the target app's entry agent) becomes that
   * agent's draft revision, then runs on an ephemeral deployment in the draft environment. Live configuration does not
   * change. Needs Update on StudioDraft and on AgentRevision. Rejects with 400 AgentNotLive for an agent the draft creates.
   */
  playgroundInvoke(id: string, request: PlaygroundInvokeRequest): Promise<Run> {
    return this.t.request("POST", this.item(id) + "/playground/invoke", undefined, { wait: true, waitSeconds: 120, ...request });
  }
  /**
   * List agent architects: deployments of the built-in agent-architect and deployments granted managementAccess Drafts.
   * search matches part of the name. Needs Read on Deployment.
   */
  listArchitects(query: ArchitectListQuery = {}): Promise<EnumerationResult<Architect>> { return this.t.request("GET", this.t.tenantPath("/studio/architects"), query as any); }
  /** Read an agent architect by deployment identifier or name. Rejects with 404 when the deployment is not an architect. */
  getArchitect(deploymentId: string): Promise<Architect> { return this.t.request("GET", this.architectItem(deploymentId)); }
  /**
   * Create an agent architect: a deployment of the built-in agent-architect with draft access, bound to the chosen prompt
   * (builtin/agent-architect when none is named). Rejects with 400 (a missing name or harness profile,
   * InvalidArchitectPrompt) or 409 (NameConflict, ArchitectAgentMissing).
   */
  createArchitect(request: ArchitectRequest): Promise<Architect> { return this.t.request("POST", this.t.tenantPath("/studio/architects"), undefined, request); }
  /**
   * Change an architect's name, description, harness profile, model, active flag, and prompt. An omitted or null
   * architectPromptTemplateId keeps the current prompt; other deployment settings are kept.
   */
  updateArchitect(deploymentId: string, request: ArchitectRequest): Promise<Architect> { return this.t.request("PUT", this.architectItem(deploymentId), undefined, request); }
  /** Delete an agent architect (its deployment). Drafts are kept. */
  async deleteArchitect(deploymentId: string): Promise<void> { await this.t.request("DELETE", this.architectItem(deploymentId)); }
  /**
   * List architect prompts, one page at a time: built-ins first, then tenant clones of them, then other tenant System
   * templates. The order is fixed; search matches part of the name.
   */
  listArchitectPrompts(query: ArchitectPromptListQuery = {}): Promise<EnumerationResult<ArchitectPromptEntry>> {
    return this.t.request("GET", this.t.tenantPath("/studio/architect-prompts"), query as any);
  }
  /** The prompt an architect deployment (identifier or name) uses. */
  getArchitectPrompt(deploymentId: string): Promise<ArchitectPromptSelection> {
    return this.t.request("GET", this.t.tenantPath(`/studio/architects/${seg(deploymentId)}/prompt`));
  }
  /**
   * Choose the prompt an architect deployment uses (template identifier or name; version pins one, omitted follows the
   * current version). Takes effect on its next turn. Rejects with 400 NotAnArchitectDeployment or InvalidArchitectPrompt.
   */
  setArchitectPrompt(deploymentId: string, templateId: string, version?: number): Promise<ArchitectPromptSelection> {
    return this.t.request("PUT", this.t.tenantPath(`/studio/architects/${seg(deploymentId)}/prompt`), undefined, { architectPromptTemplateId: templateId, architectPromptVersion: version ?? null });
  }
}

/**
 * Fan-out groups: child runs a run started with the garrison_fan_out MCP tool. Groups are only created by runs, so this
 * client reads and cancels them. A group that does not exist or belongs to another tenant fails with 404.
 */
export class FanOutGroups {
  constructor(private readonly t: Transport) {}
  private item(groupId: string): string { return this.t.tenantPath(`/fan-out-groups/${seg(groupId)}`); }
  /** List the fan-out groups a run started, oldest first (404 when the run does not exist). */
  async listByRun(runId: string): Promise<FanOutGroup[]> {
    return (await this.t.request("GET", this.t.tenantPath(`/runs/${seg(runId)}/fan-out-groups`))) ?? [];
  }
  /** Read a fan-out group with its members' state and results. */
  get(groupId: string): Promise<FanOutGroup> { return this.t.request("GET", this.item(groupId)); }
  /** Cancel a fan-out group; members still running are cancelled. Returns the group as it stands afterwards. */
  cancel(groupId: string): Promise<FanOutGroup> { return this.t.request("POST", this.item(groupId) + "/cancel"); }
}

/**
 * Conversation file spaces: versioned files shared by a conversation's turns. Every method takes the owner
 * ("conversations" or "runs") and the conversation or run ID. Errors: 400 InvalidFilePath, 404,
 * 413 FileTooLarge / FileSpaceFull / TooManyFiles.
 */
export class FileSpaces {
  constructor(private readonly t: Transport) {}
  private files(owner: FileSpaceOwner, id: string): string {
    if (owner !== "conversations" && owner !== "runs") throw new Error(`owner must be "conversations" or "runs", got ${owner}`);
    return this.t.tenantPath(`/${owner}/${seg(id)}/files`);
  }
  /** List the files in the space. */
  list(owner: FileSpaceOwner, id: string, includeDeleted = false): Promise<FileSpaceListing> {
    return this.t.request("GET", this.files(owner, id), { includeDeleted: includeDeleted ? "true" : "false" });
  }
  /** Read a file's content as bytes (the current version unless version is given). */
  read(owner: FileSpaceOwner, id: string, path: string, version?: number): Promise<Uint8Array> {
    return this.t.requestBytes(this.files(owner, id) + "/content", { path, version });
  }
  /** Read a file's content decoded as UTF-8. */
  async readText(owner: FileSpaceOwner, id: string, path: string, version?: number): Promise<string> {
    return new TextDecoder().decode(await this.read(owner, id, path, version));
  }
  /** Versions of a file, newest first. */
  versions(owner: FileSpaceOwner, id: string, path: string): Promise<ConversationFileVersion[]> {
    return this.t.request("GET", this.files(owner, id) + "/versions", { path });
  }
  /** Write a file. String content is sent as text, bytes as base64. A stale baseVersion writes under a conflict name and returns conflict true. */
  write(owner: FileSpaceOwner, id: string, path: string, content: Uint8Array | string, options: FileSpaceWriteOptions = {}): Promise<FileSpaceUploadResult> {
    const body = typeof content === "string"
      ? { path, content, mediaType: options.mediaType, baseVersion: options.baseVersion }
      : { path, contentBase64: toBase64(content), mediaType: options.mediaType, baseVersion: options.baseVersion };
    return this.t.request("POST", this.files(owner, id), undefined, body);
  }
  /** Write a file as a raw application/octet-stream body (strings are UTF-8 encoded). */
  writeRaw(owner: FileSpaceOwner, id: string, path: string, content: Uint8Array | string, options: FileSpaceWriteOptions = {}): Promise<FileSpaceUploadResult> {
    const bytes = typeof content === "string" ? new TextEncoder().encode(content) : content;
    return this.t.request("POST", this.files(owner, id), { path, mediaType: options.mediaType, baseVersion: options.baseVersion }, bytes, "application/octet-stream");
  }
  /** Delete a file (204). */
  delete(owner: FileSpaceOwner, id: string, path: string): Promise<void> {
    return this.t.request("DELETE", this.files(owner, id), { path });
  }
  /** Issue a short-lived download-only URL that needs no credentials. */
  downloadUrl(owner: FileSpaceOwner, id: string, path: string, version?: number): Promise<FileDownloadUrl> {
    return this.t.request("POST", this.files(owner, id) + "/download-url", { path, version });
  }
}

const BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function toBase64(bytes: Uint8Array): string {
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const a = bytes[i], b = bytes[i + 1], c = bytes[i + 2];
    out += BASE64_ALPHABET[a >> 2] + BASE64_ALPHABET[((a & 3) << 4) | ((b ?? 0) >> 4)];
    out += b === undefined ? "=" : BASE64_ALPHABET[((b & 15) << 2) | ((c ?? 0) >> 6)];
    out += c === undefined ? "=" : BASE64_ALPHABET[c & 63];
  }
  return out;
}

/** Daily UTC quotas and accounting. Null limits are unlimited; zero disallows usage only when enforcement is enabled. */
export interface UsageQuota extends Json {
  /** False by default. Limits apply only when this and active are true. */
  enforcementEnabled?: boolean;
  id: string; tenantId: string; name: string; description?: string | null;
  /** Mandate counts every tick run of one keeper; a keeper's budgetPerDayUsd is tracked through it. OrgUnit counts the runs of a unit's subtree. */
  scope: "Tenant" | "Agent" | "Deployment" | "Mandate" | "OrgUnit"; resourceId: string;
  dailyRunLimit?: number | null; dailyTokenLimit?: number | null;
  dailyCostUsdLimit?: number | null; maxConcurrentRuns?: number | null;
  active: boolean; isProtected: boolean; createdUtc: string; lastUpdateUtc: string;
}
export interface UsageQuotaUsage extends Json {
  quotaId: string; windowStartUtc: string; windowEndUtc: string;
  runsUsed: number; tokensUsed: number; costUsd: number; unknownCostRuns: number; activeRuns: number; costAccountingComplete: boolean;
}
export class UsageQuotas extends Resource<UsageQuota> {
  usage(id: string): Promise<UsageQuotaUsage> { return this.t.request("GET", this.item(id) + "/usage"); }
}

export class Users extends Resource {
  permissions(id: string): Promise<Json> { return this.t.request("GET", this.item(id) + "/permissions"); }
}

export class Credentials extends Resource {
  /** create() returns { credential, accessKey, secretKey }; the secret is shown only once. */
  rotate(id: string): Promise<Json> { return this.t.request("POST", this.item(id) + "/rotate"); }
  permissions(id: string): Promise<Json> { return this.t.request("GET", this.item(id) + "/permissions"); }
}

export class Roles extends Resource {
  clone(id: string, name: string, description?: string): Promise<Json> { return this.t.request("POST", this.item(id) + "/clone", undefined, { name, description }); }
}

export class Agents extends Resource<Agent> {
  /** Invoke an agent by identifier or name. With wait (default true) the finished run returns when it completes in time. */
  invoke(agent: string, input: string, options: InvokeOptions = {}): Promise<Run> {
    return this.t.request("POST", this.item(agent) + "/invoke", undefined, {
      input, wait: options.wait ?? true, waitSeconds: options.waitSeconds ?? 60, parameters: options.parameters ?? {},
      deploymentId: options.deploymentId, priority: options.priority ?? 0, cancelOnDisconnect: options.cancelOnDisconnect,
      conversationId: options.conversationId, startConversation: options.startConversation,
      inputContentType: options.inputContentType,
    });
  }
  /**
   * Run an agent's revision (identifier or name) in the studio playground, on an ephemeral copy of one of its
   * deployments in the reserved draft environment. The run has kind Playground. Needs Execute on Agent.
   */
  playgroundInvoke(agent: string, request: PlaygroundInvokeRequest): Promise<Run> {
    return this.t.request("POST", this.item(agent) + "/playground/invoke", undefined, { wait: true, waitSeconds: 120, ...request });
  }
  card(id: string): Promise<Json> { return this.t.request("GET", this.item(id) + "/card"); }
  register(agent: Partial<Agent>): Promise<Agent> { return this.t.request("POST", this.base() + "/register", undefined, agent); }
  /** Revisions of an agent (identifier or name), newest first. */
  listRevisions(agent: string, query?: EnumerationQuery): Promise<EnumerationResult<AgentRevision>> {
    return this.t.request("GET", this.item(agent) + "/revisions", query as any);
  }
  /** Create or replace the agent's single open draft revision. */
  saveDraft(agent: string, content: Partial<AgentRevision> | Json): Promise<AgentRevision> {
    return this.t.request("POST", this.item(agent) + "/revisions", undefined, content);
  }
  /** Read a revision by arv_ identifier or number. */
  getRevision(agent: string, revision: string | number): Promise<AgentRevision> {
    return this.t.request("GET", this.item(agent) + `/revisions/${seg(String(revision))}`);
  }
  /** Delete a revision (identifier or number). */
  deleteRevision(agent: string, revision: string | number): Promise<unknown> {
    return this.t.request("DELETE", this.item(agent) + `/revisions/${seg(String(revision))}`);
  }
  /** Publish a draft revision. */
  publishRevision(agent: string, revision: string | number, request: RevisionPublishRequest = {}): Promise<AgentRevision> {
    return this.t.request("POST", this.item(agent) + `/revisions/${seg(String(revision))}/publish`, undefined, request);
  }
  /** Field-level diff between two revisions (identifiers or numbers). */
  diffRevisions(agent: string, from: string | number, to: string | number): Promise<AgentRevisionDiff> {
    return this.t.request("GET", this.item(agent) + "/revisions/diff", { from: String(from), to: String(to) });
  }
}

/** Ordered tenant environments used by promotion. */
export class Environments {
  constructor(private t: Transport) {}
  get(): Promise<TenantEnvironmentList> { return this.t.request("GET", this.t.tenantPath("/environments")); }
  /** Replace the tenant's environment list. */
  update(list: TenantEnvironmentList): Promise<TenantEnvironmentList> { return this.t.request("PUT", this.t.tenantPath("/environments"), undefined, list); }
}

/** Promote agent revisions between environments, and roll promotions back. */
export class Promotions {
  constructor(private t: Transport) {}
  private base(): string { return this.t.tenantPath("/promotions"); }
  list(filter: EnumerationQuery & { agentId?: string; appId?: string } = {}): Promise<EnumerationResult<PromotionRecord>> { return this.t.request("GET", this.base(), filter as any); }
  get(id: string): Promise<PromotionRecord> { return this.t.request("GET", `${this.base()}/${seg(id)}`); }
  promote(request: PromotionRequest): Promise<PromotionRecord> { return this.t.request("POST", this.base(), undefined, request); }
  rollback(id: string, request: PromotionRollbackRequest = {}): Promise<PromotionRecord> {
    return this.t.request("POST", `${this.base()}/${seg(id)}/rollback`, undefined, request);
  }
}

export class Deployments extends Resource<Deployment> {
  /** Compile the deployment with sample input; secret values are redacted. options select another agent revision or environment. */
  compilePreview(id: string, input = "Hello from the compile preview.", parameters: Record<string, string> = {}, options: CompilePreviewOptions = {}): Promise<CompilePreviewResponse> {
    return this.t.request("POST", this.item(id) + "/compile-preview", undefined, { input, parameters, agentRevisionId: options.agentRevisionId, environment: options.environment });
  }
  test(id: string, input: string, options: InvokeOptions = {}): Promise<Run> {
    return this.t.request("POST", this.item(id) + "/test", undefined, {
      input, wait: options.wait ?? true, waitSeconds: options.waitSeconds ?? 60,
      conversationId: options.conversationId, startConversation: options.startConversation,
    });
  }
}

export class HarnessProfiles extends Resource<HarnessProfile> {
  builtin(): Promise<HarnessProfile[]> { return this.t.request("GET", "/v1.0/api/harness-profiles/builtin"); }
  clone(id: string, name: string): Promise<HarnessProfile> { return this.t.request("POST", this.item(id) + "/clone", undefined, { name }); }
}

export class PromptTemplates extends Resource {
  versions(id: string): Promise<Json[]> { return this.t.request("GET", this.item(id) + "/versions"); }
  version(id: string, version: number): Promise<Json> { return this.t.request("GET", this.item(id) + `/versions/${version}`); }
  restore(id: string, version: number): Promise<Json> { return this.t.request("POST", this.item(id) + `/restore/${version}`); }
  clone(id: string, name: string): Promise<Json> { return this.t.request("POST", this.item(id) + "/clone", undefined, { name }); }
  reset(id: string): Promise<Json> { return this.t.request("POST", this.item(id) + "/reset"); }
  render(id: string, context?: Json, deploymentId?: string): Promise<Json> { return this.t.request("POST", this.item(id) + "/render", undefined, { context, deploymentId }); }
  renderContent(content: string, context?: Json): Promise<Json> { return this.t.request("POST", this.base() + "/render", undefined, { content, context }); }
}

export class McpServers extends Resource<McpServer> {
  test(id: string, nodeId?: string): Promise<Json> { return this.t.request("POST", this.item(id) + "/test", { nodeId }); }
}

export class Secrets extends Resource {
  setValue(id: string, value: string): Promise<Json> { return this.t.request("PUT", this.item(id) + "/value", undefined, { value }); }
  rotate(id: string, value: string): Promise<Json> { return this.t.request("POST", this.item(id) + "/rotate", undefined, { value }); }
  /**
   * Return the decrypted value of a secret. Needs Admin on Secret (SecretManager, TenantAdmin, or ResourceAdmin hold it;
   * others get 403), and every call writes a SecretRevealed audit record. Rejects with GarrisonError 404 for an unknown
   * secret, or 409 with code NotRevealable (LeaseBroker secret), NoValue (nothing stored), or ValueUnreadable (the
   * configured master keys cannot decrypt it).
   */
  reveal(id: string): Promise<SecretReveal> { return this.t.request("POST", this.item(id) + "/reveal"); }
}

export class Manifests {
  constructor(private readonly t: Transport) {}
  /** Apply YAML or JSON manifests (multi-document). */
  apply(content: string, options: { dryRun?: boolean; allowSecretValues?: boolean } = {}): Promise<ManifestApply> {
    const trimmed = content.trimStart();
    const contentType = trimmed.startsWith("{") || trimmed.startsWith("[") ? "application/json" : "application/yaml";
    return this.t.request("POST", this.t.tenantPath("/manifests/apply"), { dryRun: options.dryRun ?? false, allowSecretValues: options.allowSecretValues ? true : undefined }, content, contentType);
  }
  /**
   * Export a multi-document YAML bundle that apply accepts unchanged. Secret values are never exported; the leading Bundle
   * document lists requiredSecrets, requiredArtifactStores, and requiredBuiltIns. Rejects with GarrisonError 400
   * (fieldCodes UnknownKind, InvalidSelector) or 404 when a selected resource does not exist.
   */
  export(options: ManifestExportOptions = {}): Promise<string> {
    return this.t.requestText("GET", this.t.tenantPath("/manifests/export"), {
      kinds: options.kinds && options.kinds.length > 0 ? options.kinds.join(",") : undefined,
      resources: options.resources && options.resources.length > 0 ? options.resources.join(",") : undefined,
      followReferences: options.followReferences ? true : undefined,
      includeBuiltIn: options.includeBuiltIn ? true : undefined,
    });
  }
  applies(query?: EnumerationQuery): Promise<EnumerationResult<Json>> { return this.t.request("GET", this.t.tenantPath("/manifests/applies"), query as any); }
  getApply(id: string): Promise<Json> { return this.t.request("GET", this.t.tenantPath(`/manifests/applies/${seg(id)}`)); }
}

export class Runs {
  pollIntervalMs = 500;
  constructor(private readonly t: Transport) {}
  private p(suffix = ""): string { return this.t.tenantPath("/runs" + suffix); }

  create(request: { input: string; agentId?: string; agentName?: string; deploymentId?: string; parameters?: Record<string, string>; priority?: number; wait?: boolean; waitSeconds?: number; cancelOnDisconnect?: boolean; conversationId?: string; startConversation?: boolean }): Promise<Run> {
    return this.t.request("POST", this.p(), undefined, { parameters: {}, ...request });
  }
  get(id: string): Promise<Run> { return this.t.request("GET", this.p(`/${seg(id)}`)); }
  /** Explain current placement without leasing or reserving capacity. */
  placement(id: string): Promise<RunPlacementResponse> { return this.t.request("GET", this.p(`/${seg(id)}/placement`)); }
  /** Read database statement totals by completed run lifecycle operation. */
  databaseUsage(id: string): Promise<RunDatabaseUsage[]> { return this.t.request("GET", this.p(`/${seg(id)}/database-usage`)); }
  operations(id: string): Promise<EffectOperation[]> { return this.t.request("GET", this.p(`/${seg(id)}/operations`)); }
  /**
   * The run's activity trail: every step from where the work started through child runs, fan-out groups, retries,
   * messages, reports, escalations, approvals, and effects, back to the reply. includeEffects left out uses the
   * RunTrail.IncludeEffects cluster setting (default true). Steps you may not read come back as Redacted placeholders.
   * Needs Read on Run. Fails with 404 for an unknown run and 403 RunTokenTrailNotAllowed for a run token.
   */
  getRunTrail(id: string, options: { includeEffects?: boolean } = {}): Promise<RunTrail> {
    if (!id) throw new TypeError("id is required");
    const query = options.includeEffects === undefined ? undefined : { includeEffects: options.includeEffects ? "true" : "false" };
    return this.t.request("GET", this.p(`/${seg(id)}/trail`), query);
  }
  list(filter: RunFilter = {}): Promise<EnumerationResult<Run>> { return this.t.request("GET", this.p(), filter as any); }
  cancel(id: string): Promise<Run> { return this.t.request("POST", this.p(`/${seg(id)}/cancel`)); }
  retry(id: string): Promise<Run> { return this.t.request("POST", this.p(`/${seg(id)}/retry`)); }
  events(id: string, afterSequence = 0, limit = 500): Promise<{ runId: string; status: string; events: RunEvent[]; lastSequence: number; hasMore: boolean }> {
    return this.t.request("GET", this.p(`/${seg(id)}/events`), { afterSequence, limit });
  }
  /** Stream run events until the run finishes; the last item is run.completed carrying the final run. */
  async *stream(id: string, afterSequence = 0): AsyncGenerator<RunStreamItem> {
    for await (const message of this.t.stream(this.p(`/${seg(id)}/events/stream`), { afterSequence })) {
      const item: RunStreamItem = { name: message.event, data: message.data };
      if (message.event === "run.event") item.event = JSON.parse(message.data);
      else if (message.event === "run.completed") item.run = JSON.parse(message.data);
      yield item;
      if (message.event === "run.completed") return;
    }
  }
  children(id: string): Promise<EnumerationResult<Run>> { return this.t.request("GET", this.p(`/${seg(id)}/children`)); }
  /** A run's transcript as Markdown (secrets redacted). Rejects with GarrisonError 404 for an unknown run. */
  transcriptMarkdown(id: string, options: { includeThinking?: boolean } = {}): Promise<string> {
    return this.t.requestText("GET", this.p(`/${seg(id)}/transcript`), { format: "markdown", includeThinking: options.includeThinking ?? false });
  }
  /** A run's transcript as the typed JSON document. */
  transcript(id: string, options: { includeThinking?: boolean } = {}): Promise<Transcript> {
    return this.t.request("GET", this.p(`/${seg(id)}/transcript`), { format: "json", includeThinking: options.includeThinking ?? false });
  }
  delete(id: string): Promise<unknown> { return this.t.request("DELETE", this.p(`/${seg(id)}`)); }
  async waitForCompletion(id: string, timeoutMs = 300000): Promise<Run> {
    const deadline = Date.now() + timeoutMs;
    while (true) {
      const run = await this.get(id);
      if (TERMINAL_STATUSES.includes(run.status) || Date.now() >= deadline) return run;
      await new Promise((resolve) => setTimeout(resolve, this.pollIntervalMs));
    }
  }
}

/**
 * Multi-turn conversations. Start one with startConversation on agents.invoke, runs.create, or deployments.test, and
 * continue it with conversationId.
 */
export class Conversations {
  constructor(private readonly t: Transport) {}
  private p(suffix = ""): string { return this.t.tenantPath("/conversations" + suffix); }

  /** List conversations, optionally filtered by agent, A2A context, caller, or search text. */
  list(filter: ConversationFilter = {}): Promise<EnumerationResult<Conversation>> { return this.t.request("GET", this.p(), filter as any); }
  /** Read a conversation. Rejects with GarrisonError 404 when it does not exist. */
  get(id: string): Promise<Conversation> { return this.t.request("GET", this.p(`/${seg(id)}`)); }
  /** Delete a conversation (its runs are kept). Rejects with GarrisonError 409 ConversationBusy while a turn is unfinished. */
  delete(id: string): Promise<unknown> { return this.t.request("DELETE", this.p(`/${seg(id)}`)); }
  /** A conversation's turns (runs), oldest first. */
  listRuns(id: string, query: { maxResults?: number; skip?: number } = {}): Promise<EnumerationResult<Run>> {
    return this.t.request("GET", this.p(`/${seg(id)}/runs`), query as any);
  }
  /** A conversation's transcript (every turn, oldest first) as Markdown. */
  transcriptMarkdown(id: string, options: { includeThinking?: boolean } = {}): Promise<string> {
    return this.t.requestText("GET", this.p(`/${seg(id)}/transcript`), { format: "markdown", includeThinking: options.includeThinking ?? false });
  }
  /** A conversation's transcript (every turn, oldest first) as the typed JSON document. */
  transcript(id: string, options: { includeThinking?: boolean } = {}): Promise<Transcript> {
    return this.t.request("GET", this.p(`/${seg(id)}/transcript`), { format: "json", includeThinking: options.includeThinking ?? false });
  }
}

/** Permission approvals: list, read, decide, and approval check against a deployment's rules. */
export class Approvals {
  constructor(private readonly t: Transport) {}
  /** List approvals. For a pending count, pass { status: "Pending", maxResults: 1 } and read totalRecords. */
  list(filter: ApprovalFilter = {}): Promise<EnumerationResult<Approval>> { return this.t.request("GET", this.t.tenantPath("/approvals"), filter as any); }
  get(id: string): Promise<Approval> { return this.t.request("GET", this.t.tenantPath(`/approvals/${seg(id)}`)); }
  /** Decide a pending approval. Rejects with GarrisonError (409, ApprovalNotPending) when it was already decided. */
  decide(id: string, request: ApprovalDecideRequest): Promise<Approval> {
    return this.t.request("POST", this.t.tenantPath(`/approvals/${seg(id)}/decide`), undefined, request);
  }
  /** Evaluate a deployment's approval rules against a sample tool call without recording anything. */
  check(deploymentId: string, request: ApprovalCheckRequest): Promise<ApprovalCheckResponse> {
    return this.t.request("POST", this.t.tenantPath(`/deployments/${seg(deploymentId)}/approval-check`), undefined, request);
  }
}

/** Escalations: list, read, answer, and cancel the questions runs raise (runs raise and withdraw them over MCP). */
export class Escalations {
  constructor(private readonly t: Transport) {}
  /** List escalations, open first and then newest first. */
  list(filter: EscalationFilter = {}): Promise<EnumerationResult<Escalation>> { return this.t.request("GET", this.t.tenantPath("/escalations"), filter as any); }
  /** Read an escalation with its options and answer. */
  get(id: string): Promise<Escalation> { return this.t.request("GET", this.t.tenantPath(`/escalations/${seg(id)}`)); }
  /**
   * Answer an open escalation. A run blocked on it resumes and a keeper that raised it wakes. Rejects with GarrisonError 409
   * (EscalationNotOpen when it was already resolved, EscalatedUp when it was passed up to another escalation).
   */
  answer(id: string, request: EscalationAnswerRequest): Promise<Escalation> {
    return this.t.request("POST", this.t.tenantPath(`/escalations/${seg(id)}/answer`), undefined, request);
  }
  /** Cancel an open escalation. A run blocked on it is cancelled too. */
  cancel(id: string, reason?: string): Promise<Escalation> {
    return this.t.request("POST", this.t.tenantPath(`/escalations/${seg(id)}/cancel`), undefined, reason === undefined ? {} : { reason });
  }
}

/** Scoped memory: browse scopes and entries, read an entry's text, and delete entries. Reading needs Read on Memory; deleting needs Delete. */
export class Memory {
  constructor(private readonly t: Transport) {}
  /** Scopes that hold entries, with counts, bytes, the latest write, and each agent's or app's name. */
  listScopes(): Promise<MemoryScopeSummary[]> { return this.t.request("GET", this.t.tenantPath("/memory/scopes")); }
  /** List entries without their text. */
  list(filter: MemoryEntryFilter = {}): Promise<EnumerationResult<MemoryEntry>> { return this.t.request("GET", this.t.tenantPath("/memory/entries"), filter as any); }
  /** Read an entry's metadata and provenance. */
  get(id: string): Promise<MemoryEntry> { return this.t.request("GET", this.t.tenantPath(`/memory/entries/${seg(id)}`)); }
  /** Read an entry's text with its metadata. */
  getContent(id: string): Promise<MemoryContent> { return this.t.request("GET", this.t.tenantPath(`/memory/entries/${seg(id)}/content`)); }
  /** Delete an entry and its text; with expectedVersion, only while the entry is at that version (409 MemoryVersionConflict otherwise). */
  delete(id: string, expectedVersion?: number): Promise<void> {
    return this.t.request("DELETE", this.t.tenantPath(`/memory/entries/${seg(id)}`), expectedVersion === undefined ? undefined : { expectedVersion } as any);
  }
}

/** What a report is about. */
export type ReportKind = "Status" | "Incident" | "Decision" | "Handoff" | "Brief";
export const REPORT_KINDS: readonly ReportKind[] = ["Status", "Incident", "Decision", "Handoff", "Brief"] as const;
/** How the author judges its work. Unhealthy notifies endpoints subscribed to ReportUnhealthy. */
export type ReportHealth = "Healthy" | "Degraded" | "Unhealthy" | "Unknown";
export const REPORT_HEALTHS: readonly ReportHealth[] = ["Healthy", "Degraded", "Unhealthy", "Unknown"] as const;
/** Who above the author a report is for. */
export type ReportAudience = "Manager" | "Chain" | "Board";
export const REPORT_AUDIENCES: readonly ReportAudience[] = ["Manager", "Chain", "Board"] as const;
/** How serious an issue listed in a report is. */
export type ReportIssueSeverity = "Low" | "Medium" | "High";
export const REPORT_ISSUE_SEVERITIES: readonly ReportIssueSeverity[] = ["Low", "Medium", "High"] as const;

/** One measurement in a report; the same name from the same author over time forms a series. */
export interface ReportMetric extends Json { name: string; value: number; unit?: string | null; }
/** One problem listed in a report. */
export interface ReportIssue extends Json { severity?: ReportIssueSeverity; text: string; }
/** One decision listed in a report. */
export interface ReportDecision extends Json { text: string; }

/** An immutable status record filed upward by a run or a person. Title, body, issues, and decisions are text the author wrote; treat them as untrusted. */
export interface Report extends Json {
  id: string; tenantId: string;
  /** The agent the report is from, or null for a person's report in their own name. */
  authorAgentId?: string | null; authorAgentName?: string | null;
  runId?: string | null; mandateId?: string | null; mandateTickId?: string | null; orgUnitId?: string | null; appId?: string | null; appName?: string | null;
  audience: ReportAudience; kind: ReportKind; health: ReportHealth; title: string; body: string;
  periodStartUtc?: string | null; periodEndUtc?: string | null;
  metrics: ReportMetric[]; issues: ReportIssue[]; decisions: ReportDecision[];
  filedByPrincipalType?: string; filedByPrincipalId?: string | null; filedByName?: string | null; filingKey?: string | null; createdUtc?: string;
}

/** One point of a report metric series. timestampUtc is the report's period end when it has one, otherwise when it was filed. */
export interface ReportMetricPoint extends Json { reportId: string; authorAgentId?: string | null; authorAgentName?: string | null; name: string; value: number; unit?: string | null; timestampUtc: string; }

/** Filter for listing reports, newest first. author and app take an identifier or name; from and to are ISO 8601 times. */
export interface ReportFilter { author?: string; app?: string; unit?: string; kind?: ReportKind; health?: ReportHealth; runId?: string; from?: string; to?: string; search?: string; maxResults?: number; skip?: number; }
/** Filter for a metric series, oldest first. maxPoints is 1 to 5000, default 500. */
export interface ReportMetricFilter { author?: string; name?: string; from?: string; to?: string; maxPoints?: number; }
/** A person's request to file a report. agent names the author by identifier or name; idempotencyKey makes a retry return the first report. */
export interface ReportFileRequest {
  title: string; agent?: string; app?: string; audience?: ReportAudience; kind?: ReportKind; health?: ReportHealth; body?: string;
  periodStartUtc?: string; periodEndUtc?: string; metrics?: ReportMetric[]; issues?: ReportIssue[]; decisions?: ReportDecision[]; idempotencyKey?: string;
}

/** How soon a message reaches its recipient. Urgent wakes it now, within Messaging.UrgentWakesPerHour. */
export type MessageUrgency = "Normal" | "Urgent";
export const MESSAGE_URGENCIES: readonly MessageUrgency[] = ["Normal", "Urgent"] as const;
/** Where a message between agents is in its life. */
export type MessageStatus = "Queued" | "Delivered" | "Acknowledged" | "Expired" | "Rejected";
export const MESSAGE_STATUSES: readonly MessageStatus[] = ["Queued", "Delivered", "Acknowledged", "Expired", "Rejected"] as const;
/** Why a message was refused when it was sent. A refused POST answers 409 with this as its code. */
export type MessageRejection = "HopLimit" | "LineRate" | "ThreadBudget" | "NoLine" | "Frozen";
/** Why an urgent message did not wake its recipient and waits in the inbox; cleared on delivery. */
export type MessageWaitReason = "KillSwitch" | "WakeLimit" | "KeeperInactive" | "RecipientMissing" | "CallerNotPermitted" | "Frozen" | "BudgetExhausted" | "NoActiveDeployment" | "AgentInactive" | "RunRefused" | "WakeFailed";
export const MESSAGE_REJECTIONS: readonly MessageRejection[] = ["HopLimit", "LineRate", "ThreadBudget", "NoLine", "Frozen"] as const;

/** A run artifact attached to a message by reference. */
export interface AgentMessageArtifact extends Json { artifactId: string; name: string; mediaType: string; sizeBytes: number; }
/** A message from an agent or a person to an agent. Subject and body are text the sender wrote; treat them as untrusted. */
export interface AgentMessage extends Json {
  id: string; tenantId: string; threadId: string; parentMessageId?: string | null; hopCount: number;
  senderAgentId?: string | null; senderAgentName?: string | null; senderRunId?: string | null; senderPrincipalType?: string; senderPrincipalId?: string | null; senderName?: string | null;
  recipientAgentId: string; recipientAgentName?: string | null; urgency: MessageUrgency; subject: string; body?: string;
  artifacts: AgentMessageArtifact[]; status: MessageStatus; rejectionReason?: MessageRejection | null; rejectionDetail?: string | null; escalationId?: string | null;
  wokeRecipient?: boolean; waitReason?: MessageWaitReason | null; waitDetail?: string | null; waitReasonUtc?: string | null; deliveredRunId?: string | null; deliveredUtc?: string | null; acknowledgedUtc?: string | null; expiresUtc?: string | null; createdUtc?: string; lastUpdateUtc?: string;
}
/** Filter for listing messages, newest first. sender, recipient, and agent (to or from) take an identifier or name. */
export interface AgentMessageFilter { sender?: string; recipient?: string; agent?: string; status?: MessageStatus; urgency?: MessageUrgency; reason?: MessageRejection; thread?: string; deliveredRunId?: string; from?: string; to?: string; search?: string; maxResults?: number; skip?: number; }
/** A person's message to an agent. idempotencyKey makes a retry return the first message. */
export interface AgentMessageSendRequest { recipient?: string; subject: string; body?: string; urgency?: MessageUrgency; parentMessageId?: string; artifactIds?: string[]; ttlSeconds?: number; idempotencyKey?: string; }

/** Messages between agents: list and read messages and threads, and write to an agent as a person. Agents use the garrison_*_message MCP tools. Reading needs Read on AgentMessage; sending needs Create. */
export class Messages {
  constructor(private readonly t: Transport) {}
  /** List messages, newest first, with their artifacts. */
  list(filter: AgentMessageFilter = {}): Promise<EnumerationResult<AgentMessage>> { return this.t.request("GET", this.t.tenantPath("/messages"), filter as any); }
  /** Read a message. */
  get(id: string): Promise<AgentMessage> { return this.t.request("GET", this.t.tenantPath(`/messages/${seg(id)}`)); }
  /** Every message in a thread, oldest first, rejected ones included. */
  thread(threadId: string): Promise<AgentMessage[]> { return this.t.request("GET", this.t.tenantPath(`/message-threads/${seg(threadId)}`)); }
  /** Write to an agent. A refused message throws GarrisonError with status 409 and the rejection reason as its code. */
  send(request: AgentMessageSendRequest): Promise<AgentMessage> { return this.t.request("POST", this.t.tenantPath("/messages"), undefined, request); }
}

/** Lifecycle of an organization. The first publish makes a Draft organization Active. */
export type OrganizationStatus = "Draft" | "Active" | "Frozen" | "Retired";
export const ORGANIZATION_STATUSES: readonly OrganizationStatus[] = ["Draft", "Active", "Frozen", "Retired"] as const;
/** State of an organization revision. Publishing one supersedes the revision that was live. */
export type OrgRevisionState = "Draft" | "Published" | "Superseded";
export const ORG_REVISION_STATES: readonly OrgRevisionState[] = ["Draft", "Published", "Superseded"] as const;
/** Period an org unit budget covers. */
export type BudgetPeriod = "Day" | "Month";
export const BUDGET_PERIODS: readonly BudgetPeriod[] = ["Day", "Month"] as const;

/** A member of an org unit other than its lead. agentId and mandateId take an identifier or name in a request. */
export interface OrgUnitMember { agentId: string; agentName?: string | null; title?: string | null; mandateId?: string | null; }
/** A line to another unit of the same organization; it works in both directions. */
export interface OrgUnitPeerLine { peerUnitId: string; peerUnitName?: string | null; }
/** A cap on the spend of a unit's subtree, greater than 0 and at most 10,000,000, and at most the nearest ancestor's budget for the period. */
export interface OrgUnitBudget { period: BudgetPeriod; amountUsd: number; }
/** A unit of the working tree or of a revision's snapshot. In a request, parentUnitId, leadAgentId, leadMandateId, and appId take an identifier or name. */
export interface OrgUnit extends Json {
  id: string; tenantId: string; organizationId: string; parentUnitId?: string | null; name: string; description?: string | null;
  leadAgentId?: string | null; leadAgentName?: string | null; leadTitle?: string | null; leadMandateId?: string | null; appId?: string | null;
  members: OrgUnitMember[]; peerLines: OrgUnitPeerLine[]; budgets: OrgUnitBudget[]; createdUtc?: string; lastUpdateUtc?: string;
}
/** A tree of org units. units holds the working tree, root first, when one organization is read; null on lists. */
export interface Organization extends Json {
  id: string; tenantId: string; name: string; description?: string | null; mission?: string | null; status: OrganizationStatus;
  rootUnitId?: string | null; currentRevisionId?: string | null; currentRevisionNumber: number; createdBy?: string | null;
  /** How far past a unit budget, in percent (0 to 100, default 10), the subtree may spend before the budget guard freezes the unit. 0 freezes at the cap. */
  budgetFreezeMarginPercent?: number;
  /** Names of the secrets the organization's executives may bind to the workers below them, or ["*"] for every secret in the tenant. Saving a change needs Execute on each named secret; leaving it out of an update keeps the grants. */
  credentialGrants?: string[];
  /** Create and update responses only, for example SecretNotFound for a grant of a secret that does not exist yet. */
  warnings?: FieldWarning[];
  units?: OrgUnit[] | null; createdUtc?: string; lastUpdateUtc?: string;
}
/** What a rollback does with mandate ticks in flight: Finish (default) lets them complete without moving any mandate off the restored revisions; Cancel cancels their runs first. */
export type RollbackActiveTicks = "Finish" | "Cancel";
export const ROLLBACK_ACTIVE_TICKS: readonly RollbackActiveTicks[] = ["Finish", "Cancel"] as const;
/** Body of an organization rollback. note is at most 2000 characters. */
export interface OrgRollbackRequest { revisionId?: string; note?: string; activeTicks?: RollbackActiveTicks; }
/** What a cascade cancel of a unit stopped. */
export interface CascadeCancelResult extends Json {
  organizationId: string; unitId: string; unitName: string;
  runsCancelled: number; ticksCancelled: number; escalationsWithdrawn: number; messagesExpired: number;
  runIds: string[]; completedUtc: string;
}
/** The mandate revision an organization revision pins. */
export interface OrgRevisionMandate { mandateId: string; mandateName?: string | null; mandateRevisionId: string; mandateRevisionNumber?: number | null; }
/** A snapshot of an organization's tree. units and mandates are empty on lists. */
export interface OrgRevision extends Json {
  id: string; tenantId: string; organizationId: string; number: number; state: OrgRevisionState; note?: string | null;
  rollbackOfRevisionId?: string | null;
  /** For a revision recorded when an executive's draft was applied: the draft, and a draft holding the records as they were before, which a rollback past this revision applies. */
  draftId?: string | null; revertDraftId?: string | null;
  authorType?: string; authorId?: string | null; authorName?: string | null;
  units: OrgUnit[]; mandates: OrgRevisionMandate[]; publishedUtc?: string | null; createdUtc?: string;
}
/** A lead or member on the organization chart. */
export interface OrgChartMember {
  agentId: string; agentName?: string | null; title?: string | null; unitId: string; unitName?: string | null;
  mandateId?: string | null; mandateName?: string | null; mandateSummary?: string | null;
}
/** A unit on the organization chart. */
export interface OrgChartUnit {
  id: string; name: string; description?: string | null; parentUnitId?: string | null; depth: number; appId?: string | null;
  lead?: OrgChartMember | null; members: OrgChartMember[]; peerUnitIds: string[]; childUnitIds: string[]; budgets: OrgUnitBudget[];
}
/** The organization chart. source is Live (the live revision) or Working (the working tree before the first publish). */
export interface OrgChart extends Json {
  organizationId: string; name: string; mission?: string | null; revisionId?: string | null; revisionNumber: number;
  source: "Live" | "Working"; units: OrgChartUnit[];
}
/** Error is what publishing would refuse; Warning publishes but leaves the organization incomplete. */
export type OrganizationValidationSeverity = "Error" | "Warning";
export const ORGANIZATION_VALIDATION_SEVERITIES: readonly OrganizationValidationSeverity[] = ["Error", "Warning"] as const;
export type OrganizationValidationProblemCode = "UnitWithoutLead" | "AgentInTwoUnits" | "PeerLineToMissingUnit" | "BudgetOverParent" | "KeeperDeploymentMissing" | "UnitDetachedFromRoot" | "OneRoot" | "Cycle" | "UnitNameTaken" | "TooManyUnits" | "TooManyMembers" | "TooManyPeerLines" | "BudgetPeriodTaken" | "BudgetInvalid" | "AgentInactive" | "MandateMismatch" | "NoRootUnit";
export const ORGANIZATION_VALIDATION_PROBLEM_CODES: readonly OrganizationValidationProblemCode[] = ["UnitWithoutLead", "AgentInTwoUnits", "PeerLineToMissingUnit", "BudgetOverParent", "KeeperDeploymentMissing", "UnitDetachedFromRoot", "OneRoot", "Cycle", "UnitNameTaken", "TooManyUnits", "TooManyMembers", "TooManyPeerLines", "BudgetPeriodTaken", "BudgetInvalid", "AgentInactive", "MandateMismatch", "NoRootUnit"] as const;
/** One problem in an organization's working tree. unitId, agentId, and mandateId name what it is about, or are null. */
export interface OrganizationValidationProblem extends Json {
  code: OrganizationValidationProblemCode; severity: OrganizationValidationSeverity; unitId?: string | null; agentId?: string | null;
  mandateId?: string | null; message: string;
}
/** valid is true when no problem has severity Error. problems lists errors first. */
export interface OrganizationValidationResult extends Json { valid: boolean; problems: OrganizationValidationProblem[]; }
/** A unit's subtree spend in the current window of one period. amountUsd and fraction are null without a budget. */
export interface OrgUnitSpend extends Json {
  unitId: string; unitName: string; period: BudgetPeriod; amountUsd?: number | null; spentUsd: number; fraction?: number | null;
  exhausted: boolean; windowStartUtc: string; windowEndUtc: string;
}

/**
 * Organizations: trees of org units with a mission, per-unit budgets, and revisions. get, update, and delete take an
 * identifier or a name. Unit edits change the working tree; the chain of command, lines, and budgets follow the live
 * revision only, so publish a revision to make edits take effect. Reading needs Read on Organization; units, publishing,
 * and rollback need Update. A refused change fails with status 409 and a code such as OneRoot, Cycle, LeadsTwoUnits,
 * BudgetExceedsParent, or NothingToRollBack.
 */
export class Organizations extends Resource<Organization> {
  /** The units of the working tree, root first. */
  listUnits(organization: string): Promise<OrgUnit[]> { return this.t.request("GET", `${this.item(organization)}/units`); }
  /** Read a unit of the working tree by identifier or name. */
  getUnit(organization: string, unit: string): Promise<OrgUnit> { return this.t.request("GET", `${this.item(organization)}/units/${seg(unit)}`); }
  /** Add a unit. The first unit without a parent is the root; a second fails with 409 OneRoot. */
  createUnit(organization: string, unit: Partial<OrgUnit> | Json): Promise<OrgUnit> { return this.t.request("POST", `${this.item(organization)}/units`, undefined, unit); }
  /** Replace a unit of the working tree. */
  updateUnit(organization: string, unit: string, body: Partial<OrgUnit> | Json): Promise<OrgUnit> { return this.t.request("PUT", `${this.item(organization)}/units/${seg(unit)}`, undefined, body); }
  /** Remove a unit without children, with the peer lines that point at it. Fails with 409 UnitHasChildren otherwise. */
  deleteUnit(organization: string, unit: string): Promise<unknown> { return this.t.request("DELETE", `${this.item(organization)}/units/${seg(unit)}`); }
  /** The chart of the live revision, or of the working tree before the first publish. */
  chart(organization: string): Promise<OrgChart> { return this.t.request("GET", `${this.item(organization)}/chart`); }
  /** Revisions, newest first, without snapshots. */
  listRevisions(organization: string): Promise<OrgRevision[]> { return this.t.request("GET", `${this.item(organization)}/revisions`); }
  /** Read a revision with its snapshot. */
  getRevision(organization: string, revisionId: string): Promise<OrgRevision> { return this.t.request("GET", `${this.item(organization)}/revisions/${seg(revisionId)}`); }
  /** Snapshot the working tree as a Draft revision, pinning the current revision of every mandate it names. */
  createRevision(organization: string, note?: string): Promise<OrgRevision> { return this.t.request("POST", `${this.item(organization)}/revisions`, undefined, { note: note ?? null }); }
  /** Make a Draft revision live and write a promotion record with subject Organization. Fails with 409 RevisionPublished for a revision that is not a draft. */
  publish(organization: string, revisionId: string): Promise<OrgRevision> { return this.t.request("POST", `${this.item(organization)}/revisions/${seg(revisionId)}/publish`); }
  /** Return to an earlier live revision (revisionId, or the one live before the current one) by publishing a copy of its snapshot. activeTicks (Finish or Cancel) says what happens to ticks in flight. Fails with 409 NothingToRollBack or AlreadyLive. */
  rollback(organization: string, request: OrgRollbackRequest = {}): Promise<OrgRevision> { return this.t.request("POST", `${this.item(organization)}/rollback`, undefined, request); }
  /**
   * Cancel everything active in a unit's subtree of the live tree in one audited action: queued and running runs (running
   * runs go to Cancelling), in-flight ticks, open escalations its agents raised, and queued or undelivered messages to
   * them. Does not freeze the unit. reason is at most 1024 characters. Needs Execute on Organization. Fails with 404 for a
   * unit outside the organization and 409 OrganizationNotLive without a live revision.
   */
  cancelAll(orgId: string, unitId: string, request: { reason?: string | null } = {}): Promise<CascadeCancelResult> {
    if (request.reason && request.reason.length > 1024) throw new RangeError("reason must be at most 1024 characters");
    return this.t.request("POST", `${this.item(orgId)}/units/${seg(unitId)}/cancel-all`, undefined, { reason: request.reason ?? null });
  }
  /** Spend of each unit's subtree against its budgets in the current day and month windows. */
  spend(organization: string): Promise<OrgUnitSpend[]> { return this.t.request("GET", `${this.item(organization)}/spend`); }
  /** Validate the working tree without publishing it. Writes nothing. Needs Read on Organization. Fails with 404 for an unknown organization. */
  validateOrganization(organization: string): Promise<OrganizationValidationResult> { return this.t.request("POST", `${this.item(organization)}/validate`); }
  /** The organization's executive proposals, newest change first, without diffs. Needs Read on Organization. */
  listProposals(organization: string, query: { status?: StudioDraftStatus; maxResults?: number; skip?: number } = {}): Promise<EnumerationResult<OrgProposal>> {
    return this.t.request("GET", `${this.item(organization)}/proposals`, query as any);
  }
  /** Read a proposal. One not yet applied carries its diff, hard-limit refusals, and the change rule matching each change. */
  getProposal(organization: string, draftId: string): Promise<OrgProposal> { return this.t.request("GET", `${this.item(organization)}/proposals/${seg(draftId)}`); }
  /** Allow (apply, recorded as an org revision that a rollback undoes) or deny (back to the executive) a proposal waiting for approval. Needs Update on Approval. */
  decideProposal(organization: string, draftId: string, request: OrgProposalDecisionRequest): Promise<OrgProposal> {
    return this.t.request("POST", `${this.item(organization)}/proposals/${seg(draftId)}/decide`, undefined, request);
  }
}

/** Classes of executive change a change rule may pre-authorize. A change with no class always waits for a person. */
export type ChangeClass = "PromptRetune" | "WakeTuning" | "MandateTextEdit" | "AddWorker" | "RemoveWorker" | "ModelChange" | "DeploymentWeight" | "Restructure" | "CredentialBinding";
export const CHANGE_CLASSES: readonly ChangeClass[] = ["PromptRetune", "WakeTuning", "MandateTextEdit", "AddWorker", "RemoveWorker", "ModelChange", "DeploymentWeight", "Restructure", "CredentialBinding"] as const;
/** One class a change rule pre-authorizes. */
export interface ChangeRuleClass { class: ChangeClass; }
/**
 * A bound a change must stay within. class must be listed on the rule. name is count (any class); minIntervalSeconds,
 * maxIntervalSeconds, backoffFactor, or jitterPercent (WakeTuning); or weight (DeploymentWeight). Give minimum, maximum,
 * or both, zero or more.
 */
export interface ChangeRuleLimit { class: ChangeClass; name: string; minimum?: number | null; maximum?: number | null; }
/**
 * A person's pre-authorization of narrow classes of executive change for a unit's subtree. id has the prefix cru_. In a
 * request organizationId and unitId take an identifier or a name; organizationName and unitName are filled on read.
 * expiresUtc is null for no expiry and must be in the future when set.
 */
export interface ChangeRule extends Json {
  id: string; tenantId: string; organizationId: string; organizationName?: string | null; unitId: string; unitName?: string | null;
  name: string; description?: string | null; active: boolean; expiresUtc?: string | null;
  classes: ChangeRuleClass[]; limits: ChangeRuleLimit[];
  createdByType?: string; createdById?: string | null; createdByName?: string | null; updatedByName?: string | null;
  createdUtc?: string; lastUpdateUtc?: string;
}
/** Filter for {@link ChangeRules.list}. organization and unit take an identifier or a name; unit needs organization. */
export interface ChangeRuleFilter { organization?: string; unit?: string; activeOnly?: boolean; search?: string; maxResults?: number; skip?: number; }
/**
 * An executive's studio draft seen from its organization. decisionSource is Rule when change rules applied it, User
 * when a person did. ruleIds lists the rules that applied it. diff is filled only when one proposal is read and it is
 * not applied.
 */
export interface OrgProposal extends Json {
  draftId: string; title: string; status: StudioDraftStatus; version: number; organizationId: string;
  unitId: string; unitName?: string | null; agentId: string; agentName?: string | null; originRunId?: string | null; ownerName?: string | null;
  approvalId?: string | null; approvalStatus?: ApprovalStatus | null; decisionSource?: ApprovalSource | null;
  decidedBy?: string | null; reason?: string | null; ruleIds: string[]; diff?: StudioDraftDiff | null;
  createdUtc: string; lastUpdateUtc: string;
}
/** A person's decision on a proposal: allow applies it, deny sends it back to the executive. reason is at most 4000 characters. */
export interface OrgProposalDecisionRequest { allow: boolean; reason?: string | null; }

/**
 * Change rules: people pre-authorize narrow classes of executive change for a unit's subtree, so an executive's draft
 * whose every change a rule covers applies without a person. Read, Create, Update, and Delete on ChangeRule; run tokens
 * can never write a rule (403 RulesArePeopleOnly). A refused field fails with status 400 and a field code such as
 * UnknownLimit, ClassNotInRule, UnitNotFound, BoundRequired, MinimumAboveMaximum, or ExpiryInPast.
 */
export class ChangeRules {
  constructor(private readonly t: Transport) {}
  /** Change rules, newest first. */
  list(filter: ChangeRuleFilter = {}): Promise<EnumerationResult<ChangeRule>> { return this.t.request("GET", this.t.tenantPath("/change-rules"), filter as any); }
  /** Read a change rule. */
  get(id: string): Promise<ChangeRule> { return this.t.request("GET", this.t.tenantPath(`/change-rules/${seg(id)}`)); }
  /** Create a change rule. */
  create(rule: Partial<ChangeRule> | Json): Promise<ChangeRule> { return this.t.request("POST", this.t.tenantPath("/change-rules"), undefined, rule); }
  /** Replace a rule's unit, name, description, active flag, expiry, classes, and limits. Its organization does not change. */
  update(id: string, rule: Partial<ChangeRule> | Json): Promise<ChangeRule> { return this.t.request("PUT", this.t.tenantPath(`/change-rules/${seg(id)}`), undefined, rule); }
  /** Delete a change rule. */
  delete(id: string): Promise<unknown> { return this.t.request("DELETE", this.t.tenantPath(`/change-rules/${seg(id)}`)); }
}

/** State of an eval set version: Draft while being written, Approved (by a person) and immutable after. */
export type EvalSetState = "Draft" | "Approved";
export const EVAL_SET_STATES: readonly EvalSetState[] = ["Draft", "Approved"] as const;
/** Who wrote an eval set: a person (Human), an evaluator agent (Evaluator), or studio playground runs saved as cases (Playground). */
export type EvalSetOrigin = "Human" | "Evaluator" | "Playground";
export const EVAL_SET_ORIGINS: readonly EvalSetOrigin[] = ["Human", "Evaluator", "Playground"] as const;
/**
 * How a check scores a case's output. ExactMatch and Contains compare with the check's argument, or the case's expected
 * text when the argument is empty; JsonSchemaValid validates against the JSON Schema in the argument; Judge asks the
 * set's judge agent with the argument as criteria.
 */
export type EvalScorer = "ExactMatch" | "Contains" | "JsonSchemaValid" | "Judge";
export const EVAL_SCORERS: readonly EvalScorer[] = ["ExactMatch", "Contains", "JsonSchemaValid", "Judge"] as const;
/** Status of an eval run. Completed carries a score and passed; Failed carries failureReason. */
export type EvalRunStatus = "Pending" | "Running" | "Completed" | "Failed" | "Cancelled";
export const EVAL_RUN_STATUSES: readonly EvalRunStatus[] = ["Pending", "Running", "Completed", "Failed", "Cancelled"] as const;
/** What an eval run evaluates: an agent revision (on an ephemeral deployment) or a deployment as configured now. */
export type EvalRunTarget = "AgentRevision" | "Deployment";
export const EVAL_RUN_TARGETS: readonly EvalRunTarget[] = ["AgentRevision", "Deployment"] as const;
/** Where an eval run's inputs come from: the set's cases, or the target deployment's most recent finished runs. */
export type EvalRunInputMode = "Cases" | "RecentInputs";
export const EVAL_RUN_INPUT_MODES: readonly EvalRunInputMode[] = ["Cases", "RecentInputs"] as const;
/** Status of a shadow trial. */
export type ShadowTrialStatus = "Running" | "Completed" | "Stopped" | "Failed";
export const SHADOW_TRIAL_STATUSES: readonly ShadowTrialStatus[] = ["Running", "Completed", "Stopped", "Failed"] as const;
/** Status of a canary release. RolledBack means a threshold was crossed; Aborted means a person stopped it. */
export type CanaryStatus = "Running" | "Promoted" | "RolledBack" | "Aborted";
export const CANARY_STATUSES: readonly CanaryStatus[] = ["Running", "Promoted", "RolledBack", "Aborted"] as const;
/** What the current step of a running canary release waits for, in the order the step checks them. NextSweep: nothing holds it; the next maintenance pass advances, promotes, or rolls back. */
export type CanaryWait = "Runs" | "Minutes" | "EvalRun" | "NextSweep";
export const CANARY_WAITS: readonly CanaryWait[] = ["Runs", "Minutes", "EvalRun", "NextSweep"] as const;
/** Resource type name of eval sets in permissions and the operation scope map. */
export const EVAL_SET_RESOURCE_TYPE = "EvalSet";
/** Resource type name of eval runs in permissions and the operation scope map. */
export const EVAL_RUN_RESOURCE_TYPE = "EvalRun";
/** Resource type name of shadow trials in permissions and the operation scope map. */
export const SHADOW_TRIAL_RESOURCE_TYPE = "ShadowTrial";
/** Resource type name of canary releases in permissions and the operation scope map. */
export const CANARY_RELEASE_RESOURCE_TYPE = "CanaryRelease";

/** One check of an eval case. weight is 0 to 100 (default 1); out-of-range values are clamped with a warning. */
export interface EvalCaseCheck { scorer: EvalScorer; argument?: string | null; weight?: number; warnings?: FieldWarning[] | null; }
/** A file placed in the workspace for a case: inline contentText, or an agent asset (assetId, assetPath). */
export interface EvalCaseFile { path: string; mediaType?: string | null; contentText?: string | null; assetId?: string | null; assetPath?: string | null; }
/**
 * One case of an eval set version. id has the prefix evc_. order is assigned by the server. A hidden case is redacted to
 * its scorers for run tokens. A case with no checks is scored ExactMatch on expectedText, or by the judge when there is
 * no expected text.
 */
export interface EvalCase extends Json {
  id?: string; tenantId?: string; setId?: string; order?: number; name?: string | null; inputText: string; hidden?: boolean;
  expectedText?: string | null; checks?: EvalCaseCheck[]; files?: EvalCaseFile[]; sourceRunId?: string | null;
  warnings?: FieldWarning[] | null; createdUtc?: string; lastUpdateUtc?: string;
}
/**
 * One version of an eval set. id has the prefix evs_. A Draft can change; approving it (people only) makes it immutable,
 * and editing an approved version answers with its next version as a Draft. judgeAgent names the agent Judge checks use.
 */
export interface EvalSet extends Json {
  id: string; tenantId: string; name: string; description?: string | null; version: number; previousVersionId?: string | null;
  state: EvalSetState; origin: EvalSetOrigin; approvedById?: string | null; approvedByName?: string | null; approvedUtc?: string | null;
  authoringOrgUnitId?: string | null; authoredByType?: string; authoredById?: string | null; authoredByName?: string | null; authoredByAgentId?: string | null;
  judgeAgent?: string | null; tags: string[]; caseCount: number; createdUtc: string; lastUpdateUtc: string;
}
/** Body to create an eval set (name and optional cases) or edit one (description, judgeAgent, tags). A person's origin is Human or Playground. */
export interface EvalSetRequest { name?: string; description?: string | null; origin?: EvalSetOrigin; judgeAgent?: string | null; tags?: string[]; cases?: EvalCase[]; }
/** Filter for {@link EvalSets.list}. latestOnly keeps only the newest version of each name. */
export interface EvalSetFilter { state?: EvalSetState; origin?: EvalSetOrigin; tag?: string; latestOnly?: boolean; search?: string; maxResults?: number; skip?: number; }
/**
 * Body to start an eval run. setId takes an identifier or a name (a name runs its newest approved version, else its
 * newest version, unless setVersion is given). targetType Deployment needs deploymentId; AgentRevision needs agentId and optionally agentRevisionId (default
 * the agent's latest). threshold is 0 to 1; budgetUsd caps the run's cost (0 to 100000). recentInputCount is 1 to 1000 (default 20).
 */
export interface EvalRunRequest {
  setId: string; setVersion?: number | null; targetType?: EvalRunTarget | null; agentId?: string | null; agentRevisionId?: string | null;
  deploymentId?: string | null; studioDraftId?: string | null; inputMode?: EvalRunInputMode; recentInputCount?: number;
  threshold?: number | null; budgetUsd?: number | null;
}
/**
 * An eval run of one set version against a target. id has the prefix evr_. score (0 to 1) is the check-weighted mean of
 * the case scores and passed is score >= threshold, both set when the run completes.
 */
export interface EvalRun extends Json {
  id: string; tenantId: string; setId: string; setName: string; setVersion: number; targetType: EvalRunTarget;
  agentId?: string | null; agentRevisionId?: string | null; deploymentId?: string | null; studioDraftId?: string | null;
  status: EvalRunStatus; inputMode: EvalRunInputMode; recentInputCount: number; score?: number | null; threshold?: number | null;
  passed?: boolean | null; budgetUsd?: number | null; costUsd: number; totalCases: number; completedCases: number; passedCases: number;
  erroredCases: number; failureReason?: string | null; startedByType?: string; startedById?: string | null; startedByName?: string | null;
  /** Trigger with target EvalSet that started the run as a scheduled check, or null. */
  triggerId?: string | null;
  originRunId?: string | null; warnings?: FieldWarning[] | null; createdUtc: string; startedUtc?: string | null; completedUtc?: string | null; lastUpdateUtc: string;
}
/** Filter for {@link EvalRuns.list}. set takes an identifier or a name; revision is an agent revision identifier. */
export interface EvalRunFilter { set?: string; deployment?: string; revision?: string; status?: EvalRunStatus; maxResults?: number; skip?: number; }
/** One check's score on a case. judgeRunId is the judge's run for a Judge check; note explains the score. */
export interface EvalCaseCheckResult { scorer: EvalScorer; weight: number; score: number; passed: boolean; judgeRunId?: string | null; note?: string | null; }
/** One case's result in an eval run. id has the prefix evx_. runId is the Eval run that answered it. Run tokens see hidden cases as scores only. */
export interface EvalCaseResult extends Json {
  id: string; tenantId: string; evalRunId: string; caseId?: string | null; order: number; sourceRunId?: string | null; runId?: string | null;
  outputText?: string | null; score: number; passed: boolean; errorMessage?: string | null; costUsd: number;
  checkResults: EvalCaseCheckResult[]; createdUtc: string;
}
/**
 * A shadow trial copies samplePercent (1 to 100, default 10) of the source deployment's runs to the candidate as Shadow
 * runs that cannot act, and compares the answers. id has the prefix shd_. Both deployments belong to the same agent and
 * may be given by identifier or name. endsUtc must be in the future, or null to run until stopped.
 */
export interface ShadowTrial extends Json {
  id?: string; tenantId?: string; name?: string | null; agentId?: string | null; sourceDeploymentId: string; candidateDeploymentId: string;
  samplePercent?: number; endsUtc?: string | null; comparisonEvalSetId?: string | null; useJudge?: boolean; status?: ShadowTrialStatus;
  stopReason?: string | null; comparedCount?: number; agreedCount?: number; divergedCount?: number; candidateFailureCount?: number;
  createdByType?: string; createdById?: string | null; createdByName?: string | null; warnings?: FieldWarning[] | null;
  createdUtc?: string; completedUtc?: string | null; lastUpdateUtc?: string;
}
/** Filter for {@link ShadowTrials.list}. source and candidate are deployment identifiers. */
export interface ShadowTrialFilter { source?: string; candidate?: string; status?: ShadowTrialStatus; maxResults?: number; skip?: number; }
/**
 * One canary step: the candidate's share of traffic (weightPercent 1 to 100, rising, the last 100), held for at least
 * minimumRuns runs (0 to 1000000, default 20) and minimumMinutes (0 to 43200, default 10) before the next step.
 */
export interface CanaryReleaseStep { weightPercent: number; minimumRuns?: number; minimumMinutes?: number; warnings?: FieldWarning[] | null; }
/**
 * How far the current step of a running canary release has got, worked out when one release is read (never stored).
 * stepNumber counts from 1; finishedRuns and failedRuns count the candidate's real traffic since the step started;
 * errorRatePercent is null before any run finished; evalRunId, evalRunStatus, and evalScore describe the eval run that
 * decides the gate (null without a gate or before it starts). summary is one sentence from the server.
 */
export interface CanaryStepProgress {
  stepNumber: number; stepStartedUtc: string; evaluatedUtc: string; finishedRuns: number; failedRuns: number; minimumRuns: number;
  elapsedMinutes: number; minimumMinutes: number; errorRatePercent?: number | null; maxErrorRatePercent: number; evalGated: boolean;
  evalRunId?: string | null; evalRunStatus?: EvalRunStatus | null; evalScore?: number | null; waitingFor: CanaryWait; summary: string;
}
/**
 * A canary release moves an agent's traffic from the baseline deployment to the candidate in steps, rolling back when
 * the candidate's error rate passes maxErrorRatePercent (0 to 100, default 5) or its latest eval score on evalSetId
 * falls below minEvalScore (0 to 1; both or neither). id has the prefix cnr_. The initial weights are restored on abort
 * or rollback.
 */
export interface CanaryRelease extends Json {
  id?: string; tenantId?: string; agentId: string; candidateDeploymentId: string; baselineDeploymentId: string;
  baselineInitialWeight?: number; candidateInitialWeight?: number; steps: CanaryReleaseStep[]; currentStepIndex?: number;
  stepStartedUtc?: string | null; maxErrorRatePercent?: number; minEvalScore?: number | null; evalSetId?: string | null;
  status?: CanaryStatus; rollbackReason?: string | null; createdByType?: string; createdById?: string | null; createdByName?: string | null;
  /** The current step's progress: set on a running release read alone, null in lists and once it stops running. */
  progress?: CanaryStepProgress | null;
  warnings?: FieldWarning[] | null; createdUtc?: string; completedUtc?: string | null; lastUpdateUtc?: string;
}
/** Filter for {@link CanaryReleases.list}. agent is an agent identifier. */
export interface CanaryReleaseFilter { agent?: string; status?: CanaryStatus; maxResults?: number; skip?: number; }

/**
 * Eval sets: versioned sets of cases with scorers. Read, Create, Update, and Delete on EvalSet; approving is Update by a
 * person only. Sets and cases are addressed by identifier, and a set also by name (its newest version). Conflicts fail
 * with 409 and a code such as EvalSetExists, AlreadyApproved, EvalSetEmpty, or EvalSetImmutable.
 */
export class EvalSets {
  constructor(private readonly t: Transport) {}
  /** Eval set versions, newest first. */
  list(filter: EvalSetFilter = {}): Promise<EnumerationResult<EvalSet>> { return this.t.request("GET", this.t.tenantPath("/eval-sets"), filter as any); }
  /** Read a set version by identifier, or the newest version of a name. */
  get(id: string): Promise<EvalSet> { return this.t.request("GET", this.t.tenantPath(`/eval-sets/${seg(id)}`)); }
  /** Create version 1 of a set with its cases. */
  create(request: EvalSetRequest): Promise<EvalSet> { return this.t.request("POST", this.t.tenantPath("/eval-sets"), undefined, request); }
  /** Edit description, judgeAgent, and tags. An approved version answers with its next version, a Draft. */
  update(id: string, request: EvalSetRequest): Promise<EvalSet> { return this.t.request("PUT", this.t.tenantPath(`/eval-sets/${seg(id)}`), undefined, request); }
  /** Delete a draft version (approved versions are kept: 409 EvalSetImmutable). */
  delete(id: string): Promise<unknown> { return this.t.request("DELETE", this.t.tenantPath(`/eval-sets/${seg(id)}`)); }
  /** Approve a draft version so it can gate promotions. People only. */
  approve(id: string): Promise<EvalSet> { return this.t.request("POST", this.t.tenantPath(`/eval-sets/${seg(id)}/approve`)); }
  /** A set version's cases in order. */
  listCases(id: string): Promise<EvalCase[]> { return this.t.request("GET", this.t.tenantPath(`/eval-sets/${seg(id)}/cases`)); }
  /** Add a case at the end; on an approved version it lands on the next version. */
  createCase(id: string, item: EvalCase): Promise<EvalCase> { return this.t.request("POST", this.t.tenantPath(`/eval-sets/${seg(id)}/cases`), undefined, item); }
  /** Read a case. */
  getCase(id: string, caseId: string): Promise<EvalCase> { return this.t.request("GET", this.t.tenantPath(`/eval-sets/${seg(id)}/cases/${seg(caseId)}`)); }
  /** Replace a case; on an approved version the same case of the next version changes. */
  updateCase(id: string, caseId: string, item: EvalCase): Promise<EvalCase> { return this.t.request("PUT", this.t.tenantPath(`/eval-sets/${seg(id)}/cases/${seg(caseId)}`), undefined, item); }
  /** Remove a case; answers with the draft version it was removed from. */
  deleteCase(id: string, caseId: string): Promise<EvalSet> { return this.t.request("DELETE", this.t.tenantPath(`/eval-sets/${seg(id)}/cases/${seg(caseId)}`)); }
}

/**
 * Eval runs: run a set against a deployment or an agent revision as Eval runs. Read on EvalRun; starting and cancelling
 * need Execute on EvalRun, and starting also on the agent. A finished run cannot be cancelled (409 EvalRunFinished).
 */
export class EvalRuns {
  constructor(private readonly t: Transport) {}
  /** Eval runs, newest first. */
  list(filter: EvalRunFilter = {}): Promise<EnumerationResult<EvalRun>> { return this.t.request("GET", this.t.tenantPath("/eval-runs"), filter as any); }
  /** Start an eval run. */
  create(request: EvalRunRequest): Promise<EvalRun> { return this.t.request("POST", this.t.tenantPath("/eval-runs"), undefined, request); }
  /** Read an eval run with its score and counts. */
  get(id: string): Promise<EvalRun> { return this.t.request("GET", this.t.tenantPath(`/eval-runs/${seg(id)}`)); }
  /** The run's case results with per-check scores and notes. */
  results(id: string): Promise<EvalCaseResult[]> { return this.t.request("GET", this.t.tenantPath(`/eval-runs/${seg(id)}/results`)); }
  /** Cancel a pending or running eval run and its unfinished case runs. */
  cancel(id: string, reason?: string): Promise<EvalRun> { return this.t.request("POST", this.t.tenantPath(`/eval-runs/${seg(id)}/cancel`), undefined, { reason: reason ?? null }); }
}

/**
 * Shadow trials: copy a share of a deployment's inputs to a candidate deployment as Shadow runs and compare. Read,
 * Create, and Update on ShadowTrial; starting needs Execute on the agent. People only (403 PeopleOnly for a run token).
 * A second trial for the same pair fails with 409 ShadowTrialAlreadyRunning; stopping a stopped trial with 409 ShadowTrialNotRunning.
 */
export class ShadowTrials {
  constructor(private readonly t: Transport) {}
  /** Shadow trials, newest first. */
  list(filter: ShadowTrialFilter = {}): Promise<EnumerationResult<ShadowTrial>> { return this.t.request("GET", this.t.tenantPath("/shadow-trials"), filter as any); }
  /** Start a shadow trial. */
  create(trial: ShadowTrial): Promise<ShadowTrial> { return this.t.request("POST", this.t.tenantPath("/shadow-trials"), undefined, trial); }
  /** Read a shadow trial with its compared, agreed, diverged, and candidate failure counts. */
  get(id: string): Promise<ShadowTrial> { return this.t.request("GET", this.t.tenantPath(`/shadow-trials/${seg(id)}`)); }
  /** Stop a running trial; shadow runs already started finish and are still compared. */
  stop(id: string, reason?: string): Promise<ShadowTrial> { return this.t.request("POST", this.t.tenantPath(`/shadow-trials/${seg(id)}/stop`), undefined, { reason: reason ?? null }); }
}

/**
 * Canary releases: move an agent's traffic to a candidate deployment in weighted steps with automatic rollback. Read,
 * Create, and Update on CanaryRelease; starting needs Update on both deployments. People only. A refused step fails
 * with 400 and a field code such as NotIncreasing or LastStepNotFull; a busy deployment with 409 CanaryAlreadyRunning.
 */
export class CanaryReleases {
  constructor(private readonly t: Transport) {}
  /** Canary releases, newest first. */
  list(filter: CanaryReleaseFilter = {}): Promise<EnumerationResult<CanaryRelease>> { return this.t.request("GET", this.t.tenantPath("/canary-releases"), filter as any); }
  /** Start a canary release; the first step's weights apply at once. */
  create(release: CanaryRelease): Promise<CanaryRelease> { return this.t.request("POST", this.t.tenantPath("/canary-releases"), undefined, release); }
  /** Read a canary release with its current step and rollback reason. */
  get(id: string): Promise<CanaryRelease> { return this.t.request("GET", this.t.tenantPath(`/canary-releases/${seg(id)}`)); }
  /** Abort a running release; both deployments go back to their weights from before it. */
  abort(id: string, reason?: string): Promise<CanaryRelease> { return this.t.request("POST", this.t.tenantPath(`/canary-releases/${seg(id)}/abort`), undefined, { reason: reason ?? null }); }
}

/** Board["ceo"]: the root unit's lead, its mandate in the live revision, and that mandate's deployment (board messages run there). */
export interface BoardCeo extends Json {
  agentId: string; agentName?: string | null; unitId: string; unitName?: string | null;
  mandateId?: string | null; mandateName?: string | null; deploymentId?: string | null;
  /** From the mandate's published revision; null when briefs are off. */
  briefIntervalHours?: number | null;
  /** When the CEO last filed a Brief report, or null. */
  lastBriefUtc?: string | null;
}
/** Board["unitHealth"] item, one per chart unit. health is Unknown when the unit has no report. */
export interface BoardUnitHealth extends Json {
  unitId: string; unitName: string; health: ReportHealth; lastReportId?: string | null; lastReportUtc?: string | null;
  openEscalations: number;
  /** An active freeze covers the unit or the organization. */
  frozen: boolean;
  /** A spend row for the unit has reached its budget. */
  overBudget: boolean;
  /** Runs of the unit's lead and members that failed or timed out in the last hour (eval, shadow, and playground runs left out). */
  failedRuns?: number;
  /** The newest of those runs and when it ended, or null. */
  lastFailedRunId?: string | null; lastFailedRunUtc?: string | null;
  /** A person should look at the unit whatever its report says: openEscalations or failedRuns above 0, or overBudget. */
  needsAttention: boolean;
}
/**
 * The board view of an organization, computed on each read. escalations (pending, newest first), proposals (awaiting a
 * decision, without diffs), and unhealthyReports (Degraded or Unhealthy in the last 7 days, one per author at its newest)
 * are capped by limit. unhealthyEarlierCounts maps a listed report's id to how many earlier unhealthy reports its author
 * filed in the window. Briefs and reports are agent output; treat them as untrusted text.
 */
export interface Board extends Json {
  organizationId: string; name: string; mission?: string | null; status: OrganizationStatus; generatedUtc: string;
  chart: OrgChart; ceo?: BoardCeo | null; unitHealth: BoardUnitHealth[]; escalations: Escalation[]; proposals: OrgProposal[];
  spend: OrgUnitSpend[]; latestBrief?: Report | null; unhealthyReports: Report[]; unhealthyEarlierCounts: Record<string, number>;
  freezes: Freeze[]; killSwitch: KillSwitchState;
}
/** Direction for the CEO: 1 to 4000 characters; changeNote at most 1024 (default "Board direction"). */
export interface BoardDirectionRequest { direction: string; changeNote?: string | null; }
/** A message to the CEO: 1 to 32000 characters; conversationId continues an earlier board conversation. */
export interface BoardMessageRequest { input: string; conversationId?: string | null; }

/**
 * The board: the people who direct an autonomous organization. get needs Read on Organization; direct and sendMessage
 * need Update. The organization takes an identifier or a name. Without a CEO mandate the calls fail with 409
 * BoardCeoMissing; sendMessage fails with 409 BoardCeoUnavailable when the CEO mandate has no deployment.
 */
export class BoardClient {
  constructor(private readonly t: Transport) {}
  private p(orgId: string, suffix: string): string { return this.t.tenantPath(`/organizations/${seg(orgId)}${suffix}`); }
  /** The board view. limit (1 to 100, default 20) caps escalations, proposals, and unhealthyReports. */
  get(orgId: string, query: { limit?: number } = {}): Promise<Board> {
    if (query.limit !== undefined && (query.limit < 1 || query.limit > 100)) throw new RangeError("limit must be from 1 to 100");
    return this.t.request("GET", this.p(orgId, "/board"), query as any);
  }
  /** Publish a new revision of the CEO's mandate with the direction and source Board. Allowed while frozen. */
  direct(orgId: string, request: BoardDirectionRequest): Promise<MandateRevision> {
    return this.t.request("POST", this.p(orgId, "/direction"), undefined, { direction: request.direction, changeNote: request.changeNote ?? null });
  }
  /** Talk to the CEO: starts a run on its mandate's deployment as you (202). Follow the run and continue with its conversationId. */
  sendMessage(orgId: string, request: BoardMessageRequest): Promise<Run> {
    return this.t.request("POST", this.p(orgId, "/board/messages"), undefined, { input: request.input, conversationId: request.conversationId ?? null });
  }
  /** Conversations the board started with the CEO, newest first. */
  listConversations(orgId: string): Promise<EnumerationResult<Conversation>> { return this.t.request("GET", this.p(orgId, "/board/conversations")); }
}

/**
 * Metrics over runs created in the window by the agents in scope (eval, shadow, and playground runs left out).
 * successRate is succeeded / (succeeded + failed), 0 to 1, null with no finished runs; latency percentiles are over
 * finished runs; escalationRate is escalationsRaised / runs, null with no runs; evalScore is the mean score (0 to 1) of
 * completed eval runs on the scope's deployments, scheduled checks included. sampleRunIds holds at most 5 runs, newest
 * failures first.
 */
export interface PerformanceMetrics {
  runs: number; succeeded: number; failed: number; cancelled: number; successRate?: number | null; costUsd: number;
  latencyP50Ms?: number | null; latencyP95Ms?: number | null; latencyP99Ms?: number | null;
  escalationsRaised: number; escalationRate?: number | null; loopGuardRejections: number;
  evalScore?: number | null; evalRuns: number; sampleRunIds: string[];
}
/** OrgPerformance["units"] item: metrics over the unit's whole subtree. */
export interface OrgUnitPerformance {
  unitId: string; unitName: string; parentUnitId?: string | null; leadAgentId?: string | null; metrics: PerformanceMetrics;
}
/** OrgPerformance["agents"] item: one agent positioned in the live tree. */
export interface AgentPerformance {
  agentId: string; agentName?: string | null; unitId: string; unitName?: string | null; isLead: boolean; metrics: PerformanceMetrics;
}
/** OrgPerformance["checks"] item: a trigger with target EvalSet on a deployment in scope, with its newest eval run. */
export interface PerformanceCheck {
  triggerId: string; triggerName?: string | null; active: boolean; evalSetId: string; evalSetName?: string | null;
  deploymentId: string; agentId?: string | null; cronExpression?: string | null; nextFireUtc?: string | null;
  lastEvalRunId?: string | null; lastRunUtc?: string | null; lastStatus?: EvalRunStatus | null; lastScore?: number | null; lastPassed?: boolean | null;
}
/** An organization's performance over a window, computed on each read. */
export interface OrgPerformance extends Json {
  organizationId: string; name: string; fromUtc: string; toUtc: string; generatedUtc: string;
  units: OrgUnitPerformance[]; agents: AgentPerformance[]; checks: PerformanceCheck[];
}
/** Window and scope of a performance read. The default window is the last 7 days; the span is at most 90 days. */
export interface PerformanceQuery { fromUtc?: string | Date; toUtc?: string | Date; unitId?: string; }

/** Organization performance per unit and per agent over a window, with scheduled checks. Needs Read on Organization. */
export class PerformanceClient {
  constructor(private readonly t: Transport) {}
  /** Read an organization's performance. A span over 90 days fails with 400; a unitId outside the organization fails with 404. */
  get(orgId: string, query: PerformanceQuery = {}): Promise<OrgPerformance> {
    return this.t.request("GET", this.t.tenantPath(`/organizations/${seg(orgId)}/performance`), { fromUtc: query.fromUtc, toUtc: query.toUtc, unitId: query.unitId });
  }
}

/** Reports: list and read reports, chart a metric over time, and file a report as a person. Agents file through garrison_file_report. Reading needs Read on Report; filing needs Create. */
export class Reports {
  constructor(private readonly t: Transport) {}
  /** List reports, newest first, with their metrics, issues, and decisions. */
  list(filter: ReportFilter = {}): Promise<EnumerationResult<Report>> { return this.t.request("GET", this.t.tenantPath("/reports"), filter as any); }
  /** Read a report. */
  get(id: string): Promise<Report> { return this.t.request("GET", this.t.tenantPath(`/reports/${seg(id)}`)); }
  /** A metric series from reports, oldest first. */
  metricSeries(filter: ReportMetricFilter = {}): Promise<ReportMetricPoint[]> { return this.t.request("GET", this.t.tenantPath("/reports/metrics"), filter as any); }
  /** File a report in your own name or an agent's. Reports are immutable. */
  file(request: ReportFileRequest): Promise<Report> { return this.t.request("POST", this.t.tenantPath("/reports"), undefined, request); }
}

/** Freezes and the autonomy kill switch. Reading needs Read on Freeze; applying needs Create; lifting and the kill switch need Update. */
export class Freezes {
  constructor(private readonly t: Transport) {}
  /** List freezes, active first and then newest first. */
  list(filter: FreezeFilter = {}): Promise<EnumerationResult<Freeze>> { return this.t.request("GET", this.t.tenantPath("/freezes"), filter as any); }
  /** Read a freeze. */
  get(id: string): Promise<Freeze> { return this.t.request("GET", this.t.tenantPath(`/freezes/${seg(id)}`)); }
  /** Freeze an agent, deployment, mandate, or app. cancelActiveRuns also cancels the runs already in scope. */
  apply(request: FreezeRequest): Promise<Freeze> { return this.t.request("POST", this.t.tenantPath("/freezes"), undefined, request); }
  /** Lift an active freeze. A frozen keeper becomes Active again with its next wake spread over a short window. */
  lift(id: string, reason?: string): Promise<Freeze> {
    return this.t.request("POST", this.t.tenantPath(`/freezes/${seg(id)}/lift`), undefined, reason === undefined ? {} : { reason });
  }
  /** Read the autonomy kill switch. */
  getKillSwitch(): Promise<KillSwitchState> { return this.t.request("GET", this.t.tenantPath("/autonomy/kill-switch")); }
  /** Turn the autonomy kill switch on or off; ordinary invocations keep working while it is on. */
  setKillSwitch(enabled: boolean, reason?: string): Promise<KillSwitchState> {
    return this.t.request("PUT", this.t.tenantPath("/autonomy/kill-switch"), undefined, reason === undefined ? { enabled } : { enabled, reason });
  }
}

/** Pipeline definitions (by identifier or name), start, and prompt preview. */
export class Pipelines extends Resource<Pipeline> {
  /**
   * Start a pipeline. Needs Pipeline Execute and Agent Execute on every stage agent. Rejects with GarrisonError 409
   * (PipelineInactive, PipelineEmpty, or IdempotencyKeyConflict when the key was used with a different input).
   */
  start(id: string, request: PipelineStartRequest, options: PipelineStartOptions = {}): Promise<PipelineRun> {
    const headers = options.idempotencyKey ? { "Idempotency-Key": options.idempotencyKey } : undefined;
    return this.t.request("POST", this.item(id) + "/start", undefined, request, undefined, headers);
  }
  /** Render each stage prompt from sample input and sample earlier outputs, with secrets redacted. */
  preview(id: string, request: PipelinePreviewRequest = {}): Promise<PipelinePreviewResponse> {
    return this.t.request("POST", this.item(id) + "/preview", undefined, request);
  }
}

/**
 * Triggers: cron schedules and signed webhooks that start an agent run or a pipeline run. Create and update need Execute
 * on the target; the trigger runs as the caller. signingSecret is returned only by create and rotateSecret.
 */
export class Triggers extends Resource<Trigger> {
  /** List triggers; type narrows to Cron or Webhook. */
  list(query?: EnumerationQuery & { type?: TriggerType }): Promise<EnumerationResult<Trigger>> { return this.t.request("GET", this.base(), query as any); }
  /** Replace a webhook trigger's signing secret; the new one is in signingSecret of the response only. */
  rotateSecret(id: string): Promise<Trigger> { return this.t.request("POST", this.item(id) + "/rotate-secret"); }
  /** Fire a trigger now; the optional payload reaches the input template as webhook.body. */
  fire(id: string, request: TriggerFireRequest = {}): Promise<TriggerFire> { return this.t.request("POST", this.item(id) + "/fire", undefined, request); }
  /** List a trigger's fires, newest first. */
  listFires(id: string, filter: { outcome?: TriggerFireOutcome; maxResults?: number; skip?: number } = {}): Promise<EnumerationResult<TriggerFire>> {
    return this.t.request("GET", this.item(id) + "/fires", filter as any);
  }
  /**
   * Deliver a signed webhook to a Webhook trigger as an external sender would (signed with signWebhook at the current time).
   * A repeated deliveryId returns the earlier fire with duplicate true. Rejects with GarrisonError 401 InvalidSignature,
   * 409 TriggerInactive, or 413.
   */
  async deliverWebhook(id: string, signingSecret: string, body: string | Uint8Array, options: { contentType?: string; deliveryId?: string } = {}): Promise<TriggerFire> {
    const bytes = webhookBytes(body);
    const headers: Record<string, string> = { [WEBHOOK_SIGNATURE_HEADER]: await signWebhook(signingSecret, Math.floor(Date.now() / 1000), bytes) };
    if (options.deliveryId) headers[WEBHOOK_DELIVERY_HEADER] = options.deliveryId;
    return this.t.request("POST", this.item(id) + "/webhook", undefined, bytes, options.contentType ?? "application/json", headers);
  }
}

/**
 * Keepers (mandates): a standing objective an agent works on a wake schedule, versioned as revisions. Create and update need
 * Execute on the agent; the keeper runs as the caller. An inline currentRevision on create is published as revision 1 and the
 * mandate becomes Active. Create and revision responses may carry warnings when values were clamped to the cluster limits.
 */
export class Mandates extends Resource<Mandate> {
  /** List mandates; filter by status, agent, or deployment. */
  list(query?: EnumerationQuery & { status?: MandateStatus; agentId?: string; deploymentId?: string }): Promise<EnumerationResult<Mandate>> { return this.t.request("GET", this.base(), query as any); }
  /** Change a mandate's name, description, and deploymentId only; the agent cannot change and revisions are edited by drafting a new one. */
  update(id: string, body: Partial<Mandate> | Json): Promise<Mandate> { return super.update(id, body); }
  /** Delete a mandate with its revisions and tick history. Rejects with 409 MandateActive while a tick runs, unless force is true, which cancels the tick's run. */
  delete(id: string, options: { force?: boolean } = {}): Promise<unknown> { return this.t.request("DELETE", this.item(id), options as any); }
  /** List a mandate's revisions, newest first. */
  listRevisions(id: string): Promise<EnumerationResult<MandateRevision>> { return this.t.request("GET", this.item(id) + "/revisions"); }
  /** Read one revision of a mandate. */
  getRevision(id: string, revisionId: string): Promise<MandateRevision> { return this.t.request("GET", this.item(id) + `/revisions/${seg(revisionId)}`); }
  /** Draft a new revision (objective, signals, wake settings, budgets). It is not live until publishRevision. */
  createRevision(id: string, revision: MandateRevision | Json): Promise<MandateRevision> { return this.t.request("POST", this.item(id) + "/revisions", undefined, revision); }
  /** Publish a draft revision: it becomes current, backoff resets, and an Active mandate wakes now. Resolves with the mandate. */
  publishRevision(id: string, revisionId: string): Promise<Mandate> { return this.t.request("POST", this.item(id) + `/revisions/${seg(revisionId)}/publish`); }
  /** Pause a mandate: no further wakes until it is resumed. */
  pause(id: string): Promise<Mandate> { return this.t.request("POST", this.item(id) + "/pause"); }
  /** Resume a paused mandate: it wakes now with its interval reset. */
  resume(id: string): Promise<Mandate> { return this.t.request("POST", this.item(id) + "/resume"); }
  /** Wake an Active mandate now (after the running tick, if one is running). */
  wake(id: string): Promise<Mandate> { return this.t.request("POST", this.item(id) + "/wake"); }
  /** List a mandate's ticks, newest first. */
  listTicks(id: string, filter: { outcome?: TickOutcome; maxResults?: number; skip?: number } = {}): Promise<EnumerationResult<MandateTick>> {
    return this.t.request("GET", this.item(id) + "/ticks", filter as any);
  }
  /** Read one tick, authorized as Read on its mandate. */
  getTick(tickId: string): Promise<MandateTick> { return this.t.request("GET", this.t.tenantPath(`/mandate-ticks/${seg(tickId)}`)); }
}

/**
 * Notification endpoints: URLs that receive signed JSON notifications for run, pipeline, and approval events. Receivers check
 * each request with verifyWebhook and ignore repeated X-Garrison-Delivery values (delivery is at least once).
 */
export class NotificationEndpoints extends Resource<NotificationEndpoint> {
  /** Replace the signing secret; the new one is in signingSecret of the response only. */
  rotateSecret(id: string): Promise<NotificationEndpoint> { return this.t.request("POST", this.item(id) + "/rotate-secret"); }
  /** Send a test notification now; resolves with the delivery after its first attempt. */
  test(id: string): Promise<NotificationDelivery> { return this.t.request("POST", this.item(id) + "/test"); }
  /** List an endpoint's deliveries, newest first. */
  listDeliveries(id: string, filter: { status?: NotificationDeliveryStatus; maxResults?: number; skip?: number } = {}): Promise<EnumerationResult<NotificationDelivery>> {
    return this.t.request("GET", this.item(id) + "/deliveries", filter as any);
  }
  /** Read one delivery with its payload and last attempt. */
  getDelivery(id: string, deliveryId: string): Promise<NotificationDelivery> { return this.t.request("GET", this.item(id) + `/deliveries/${seg(deliveryId)}`); }
}

/** Pipeline runs: list, read (optionally waiting), cancel, resume, delete. */
export class PipelineRuns {
  pollIntervalMs = 500;
  constructor(private readonly t: Transport) {}
  private p(suffix = ""): string { return this.t.tenantPath("/pipeline-runs" + suffix); }
  list(filter: PipelineRunFilter = {}): Promise<EnumerationResult<PipelineRun>> { return this.t.request("GET", this.p(), filter as any); }
  /** Read a pipeline run with stages, stage runs, and reviews. waitSeconds (at most 600) waits until it ends or awaits a review. */
  get(id: string, waitSeconds?: number): Promise<PipelineRun> { return this.t.request("GET", this.p(`/${seg(id)}`), waitSeconds ? { waitSeconds } : undefined); }
  /** Cancel an active pipeline run. Rejects with GarrisonError 409 PipelineRunFinished when it already ended. */
  cancel(id: string): Promise<PipelineRun> { return this.t.request("POST", this.p(`/${seg(id)}/cancel`)); }
  /** Resume a Failed, TimedOut, or Cancelled pipeline run at its stopped stage. Rejects with 409 PipelineRunNotRetryable otherwise. */
  retry(id: string): Promise<PipelineRun> { return this.t.request("POST", this.p(`/${seg(id)}/retry`)); }
  /** Delete a finished pipeline run and its reviews. Rejects with 409 PipelineRunActive while it is active. */
  delete(id: string): Promise<unknown> { return this.t.request("DELETE", this.p(`/${seg(id)}`)); }
  /** Poll until the pipeline run is terminal (or awaiting review when untilReview is true) or the timeout passes. */
  async waitFor(id: string, timeoutMs = 300000, untilReview = false): Promise<PipelineRun> {
    const deadline = Date.now() + timeoutMs;
    while (true) {
      const run = await this.get(id);
      if (PIPELINE_TERMINAL_STATUSES.includes(run.status) || (untilReview && run.status === "AwaitingReview") || Date.now() >= deadline) return run;
      await new Promise((resolve) => setTimeout(resolve, this.pollIntervalMs));
    }
  }
}

/** Pipeline stage reviews (authorized as Approval Read and Update). */
export class PipelineReviews {
  constructor(private readonly t: Transport) {}
  private p(suffix = ""): string { return this.t.tenantPath("/pipeline-reviews" + suffix); }
  list(filter: PipelineReviewFilter = {}): Promise<EnumerationResult<PipelineReview>> { return this.t.request("GET", this.p(), filter as any); }
  get(id: string): Promise<PipelineReview> { return this.t.request("GET", this.p(`/${seg(id)}`)); }
  /**
   * Decide a pending review. Rejects with GarrisonError 400 (RequestChanges without a comment) or 409 (ReviewNotPending,
   * RevisionLimitReached).
   */
  decide(id: string, request: PipelineReviewDecideRequest): Promise<PipelineReview> {
    return this.t.request("POST", this.p(`/${seg(id)}/decide`), undefined, request);
  }
}

/** Tenant analytics. */
export class Analytics {
  constructor(private readonly t: Transport) {}
  /** Aggregate run metrics over time. Rejects with GarrisonError (400) when from is not before to, the range needs more than 400 buckets, or a parameter is invalid. */
  runs(query: RunAnalyticsQuery = {}): Promise<RunAnalytics> { return this.t.request("GET", this.t.tenantPath("/analytics/runs"), query as any); }
  /** Distinct agents, harnesses, deployments, and served models among runs in a range, for analytics filters. Rejects with GarrisonError (400) when from is not before to. */
  dimensions(query: RunAnalyticsDimensionsQuery = {}): Promise<RunAnalyticsDimensions> { return this.t.request("GET", this.t.tenantPath("/analytics/runs/dimensions"), query as any); }
}

/** Platform-level collection (tenants, nodes, node pools). */
export class GlobalResource<T = Json> {
  constructor(protected readonly t: Transport, protected readonly path: string) {}
  list(query?: EnumerationQuery): Promise<EnumerationResult<T>> { return this.t.request("GET", this.path, query as any); }
  get(id: string): Promise<T> { return this.t.request("GET", `${this.path}/${seg(id)}`); }
  create(body: Json): Promise<T> { return this.t.request("POST", this.path, undefined, body); }
  update(id: string, body: Json): Promise<T> { return this.t.request("PUT", `${this.path}/${seg(id)}`, undefined, body); }
  delete(id: string): Promise<unknown> { return this.t.request("DELETE", `${this.path}/${seg(id)}`); }
}

export class Nodes extends GlobalResource<WorkerNode> {
  cordon(id: string): Promise<Json> { return this.t.request("POST", `${this.path}/${seg(id)}/cordon`); }
  uncordon(id: string): Promise<Json> { return this.t.request("POST", `${this.path}/${seg(id)}/uncordon`); }
  drain(id: string): Promise<Json> { return this.t.request("POST", `${this.path}/${seg(id)}/drain`); }
}

/** Control-plane replicas (control nodes). Read-only: each replica maintains its own record. */
export class ControlNodes {
  constructor(private readonly t: Transport) {}
  list(query?: EnumerationQuery): Promise<ControlNodeListResponse> { return this.t.request("GET", "/v1.0/api/control-nodes", query as any); }
  get(id: string): Promise<ControlNode> { return this.t.request("GET", `/v1.0/api/control-nodes/${seg(id)}`); }
}

export class RequestHistory {
  constructor(private readonly t: Transport) {}
  list(filter: Json = {}): Promise<Json> { return this.t.request("GET", "/v1.0/api/request-history", filter); }
  summary(fromUtc: string | Date, toUtc: string | Date, bucketMinutes = 15): Promise<Json> { return this.t.request("GET", "/v1.0/api/request-history/summary", { fromUtc, toUtc, bucketMinutes }); }
  get(id: string): Promise<Json> { return this.t.request("GET", `/v1.0/api/request-history/${seg(id)}`); }
  delete(id: string): Promise<unknown> { return this.t.request("DELETE", `/v1.0/api/request-history/${seg(id)}`); }
  deleteMany(filter: Json = {}): Promise<Json> { return this.t.request("DELETE", "/v1.0/api/request-history", filter); }
}

export class Audit {
  constructor(private readonly t: Transport) {}
  list(filter: Json = {}): Promise<Json> { return this.t.request("GET", this.t.tenantPath("/audit"), filter); }
  get(id: string): Promise<Json> { return this.t.request("GET", this.t.tenantPath(`/audit/${seg(id)}`)); }
  delete(id: string): Promise<unknown> { return this.t.request("DELETE", this.t.tenantPath(`/audit/${seg(id)}`)); }
  deleteMany(filter: Json = {}): Promise<Json> { return this.t.request("DELETE", this.t.tenantPath("/audit"), filter); }
}

export class Settings {
  constructor(private readonly t: Transport) {}
  get(): Promise<Json> { return this.t.request("GET", "/v1.0/api/settings"); }
  update(values: { path: string; value?: string | null }[]): Promise<Json> { return this.t.request("PUT", "/v1.0/api/settings", undefined, { values }); }
  restart(): Promise<Json> { return this.t.request("POST", "/v1.0/api/settings/restart"); }
  rotateMasterKey(): Promise<MasterKeyRotationResponse> { return this.t.request("POST", "/v1.0/api/settings/keys/rotate"); }
  testDatabase(): Promise<Json> { return this.t.request("POST", "/v1.0/api/settings/database/test"); }
}

/** Operator-configured USD rates for an exact tenant, harness, and served model. */
export interface ModelPrice extends Json {
  id: string; tenantId: string; name: string; model: string; harnessType: string;
  description?: string | null;
  inputUsdPerMillion: number; outputUsdPerMillion: number;
  cachedInputUsdPerMillion?: number | null; reasoningUsdPerMillion?: number | null;
  /** True when cached tokens are a subset of inputTokens; false for Claude Code cache reads. */
  inputIncludesCachedTokens: boolean;
  /** True when reasoning tokens are a subset of outputTokens. */
  outputIncludesReasoningTokens: boolean;
  active: boolean; isProtected: boolean; createdUtc: string; lastUpdateUtc: string;
}

/** Garrison API client. Authenticate, then use the module properties. */
export class GarrisonClient {
  readonly transport: Transport;
  readonly tenants: GlobalResource;
  readonly users: Users;
  readonly credentials: Credentials;
  readonly roles: Roles;
  readonly permissions: Resource;
  readonly rolePermissions: Resource;
  readonly userRoleAssignments: Resource;
  readonly credentialScopeAssignments: Resource;
  readonly agents: Agents;
  readonly deployments: Deployments;
  readonly environments: Environments;
  readonly promotions: Promotions;
  readonly agentAssets: AgentAssets;
  /** Conversation file spaces, addressed by conversation or run. */
  readonly fileSpaces: FileSpaces;
  /** Capability catalog: agents, MCP tools, and harness built-ins. */
  readonly capabilities: Capabilities;
  /** Fan-out groups: read and cancel the groups of child runs a run started with garrison_fan_out. */
  readonly fanOutGroups: FanOutGroups;
  /** Agentic apps: definitions, delegation plans, app revisions, and promotion. */
  readonly apps: Apps;
  /** Studio drafts, agent architects, and architect prompts. */
  readonly studioDrafts: StudioDrafts;
  readonly harnessProfiles: HarnessProfiles;
  readonly promptTemplates: PromptTemplates;
  readonly mcpServers: McpServers;
  readonly secrets: Secrets;
  readonly workspaceTemplates: Resource<WorkspaceTemplate>;
  readonly artifactStores: Resource<ArtifactStore>;
  readonly artifacts: Artifacts;
  readonly modelPrices: Resource<ModelPrice>;
  readonly usageQuotas: UsageQuotas;
  readonly manifests: Manifests;
  readonly runs: Runs;
  readonly conversations: Conversations;
  readonly approvals: Approvals;
  readonly pipelines: Pipelines;
  readonly pipelineRuns: PipelineRuns;
  readonly pipelineReviews: PipelineReviews;
  readonly triggers: Triggers;
  readonly mandates: Mandates;
  readonly escalations: Escalations;
  readonly freezes: Freezes;
  readonly memory: Memory;
  readonly reports: Reports;
  readonly messages: Messages;
  readonly organizations: Organizations;
  readonly changeRules: ChangeRules;
  readonly evalSets: EvalSets;
  readonly evalRuns: EvalRuns;
  readonly shadowTrials: ShadowTrials;
  readonly canaryReleases: CanaryReleases;
  readonly board: BoardClient;
  readonly performance: PerformanceClient;
  readonly notificationEndpoints: NotificationEndpoints;
  readonly analytics: Analytics;
  readonly nodes: Nodes;
  readonly controlNodes: ControlNodes;
  readonly nodePools: GlobalResource;
  readonly requestHistory: RequestHistory;
  readonly audit: Audit;
  readonly settings: Settings;

  constructor(baseUrl: string = DEFAULT_BASE_URL) {
    const t = (this.transport = new Transport(baseUrl));
    this.tenants = new GlobalResource(t, "/v1.0/api/tenants");
    this.users = new Users(t, "users");
    this.credentials = new Credentials(t, "credentials");
    this.roles = new Roles(t, "roles");
    this.permissions = new Resource(t, "permissions");
    this.rolePermissions = new Resource(t, "role-permissions");
    this.userRoleAssignments = new Resource(t, "user-role-assignments");
    this.credentialScopeAssignments = new Resource(t, "credential-scope-assignments");
    this.agents = new Agents(t, "agents");
    this.deployments = new Deployments(t, "deployments");
    this.environments = new Environments(t);
    this.promotions = new Promotions(t);
    this.agentAssets = new AgentAssets(t, "agent-assets");
    this.fileSpaces = new FileSpaces(t);
    this.capabilities = new Capabilities(t, "capabilities");
    this.fanOutGroups = new FanOutGroups(t);
    this.apps = new Apps(t, "apps");
    this.studioDrafts = new StudioDrafts(t);
    this.harnessProfiles = new HarnessProfiles(t, "harness-profiles");
    this.promptTemplates = new PromptTemplates(t, "prompt-templates");
    this.mcpServers = new McpServers(t, "mcp-servers");
    this.secrets = new Secrets(t, "secrets");
    this.workspaceTemplates = new Resource<WorkspaceTemplate>(t, "workspace-templates");
    this.artifactStores = new Resource<ArtifactStore>(t, "artifact-stores");
    this.artifacts = new Artifacts(t);
    this.modelPrices = new Resource<ModelPrice>(t, "model-prices");
    this.usageQuotas = new UsageQuotas(t, "usage-quotas");
    this.manifests = new Manifests(t);
    this.runs = new Runs(t);
    this.conversations = new Conversations(t);
    this.approvals = new Approvals(t);
    this.pipelines = new Pipelines(t, "pipelines");
    this.pipelineRuns = new PipelineRuns(t);
    this.pipelineReviews = new PipelineReviews(t);
    this.triggers = new Triggers(t, "triggers");
    this.mandates = new Mandates(t, "mandates");
    this.escalations = new Escalations(t);
    this.freezes = new Freezes(t);
    this.memory = new Memory(t);
    this.reports = new Reports(t);
    this.messages = new Messages(t);
    this.organizations = new Organizations(t, "organizations");
    this.changeRules = new ChangeRules(t);
    this.evalSets = new EvalSets(t);
    this.evalRuns = new EvalRuns(t);
    this.shadowTrials = new ShadowTrials(t);
    this.canaryReleases = new CanaryReleases(t);
    this.board = new BoardClient(t);
    this.performance = new PerformanceClient(t);
    this.notificationEndpoints = new NotificationEndpoints(t, "notification-endpoints");
    this.analytics = new Analytics(t);
    this.nodes = new Nodes(t, "/v1.0/api/nodes");
    this.controlNodes = new ControlNodes(t);
    this.nodePools = new GlobalResource(t, "/v1.0/api/node-pools");
    this.requestHistory = new RequestHistory(t);
    this.audit = new Audit(t);
    this.settings = new Settings(t);
  }

  get tenantId(): string | undefined { return this.transport.tenantId; }
  set tenantId(value: string | undefined) { this.transport.tenantId = value; }

  /**
   * An end-user gateway client for the app with this slug, on the same server. It starts with no session and never
   * sends this client's management credentials.
   */
  appGateway(slug: string, options?: Omit<AppGatewayClientOptions, "slug" | "baseUrl">): AppGatewayClient { return new AppGatewayClient(this.transport.baseUrl, slug, options); }

  private async issue(body: Json): Promise<TokenResponse> {
    const previous = this.transport.mode;
    this.transport.mode = "none";
    try {
      const issued = await this.transport.request<TokenResponse>("POST", "/v1.0/token", undefined, body);
      this.useToken(issued.token, issued.tenantId);
      return issued;
    } catch (e) {
      this.transport.mode = previous;
      throw e;
    }
  }

  login(email: string, password: string, tenantId?: string): Promise<TokenResponse> { return this.issue({ email, password, tenantId }); }
  loginWithKeys(accessKey: string, secretKey: string): Promise<TokenResponse> { return this.issue({ accessKey, secretKey }); }
  useToken(token: string, tenantId?: string): void { Object.assign(this.transport, { mode: "token", token, tenantId }); }
  useAccessKey(accessKey: string, secretKey: string, tenantId: string): void { Object.assign(this.transport, { mode: "keys", accessKey, secretKey, tenantId }); }
  useSignedRequests(accessKey: string, secretKey: string, tenantId: string): void { Object.assign(this.transport, { mode: "signed", accessKey, secretKey, tenantId }); }
  useAdminApiKey(adminApiKey: string, tenantId?: string): void { Object.assign(this.transport, { mode: "admin", adminApiKey, tenantId }); }

  tokenDetails(): Promise<Json> { return this.transport.request("GET", "/v1.0/token/details"); }
  async refresh(): Promise<TokenResponse> {
    const issued = await this.transport.request<TokenResponse>("POST", "/v1.0/token/refresh");
    this.useToken(issued.token, issued.tenantId ?? this.tenantId);
    return issued;
  }
  async logout(): Promise<void> { await this.transport.request("DELETE", "/v1.0/token"); this.transport.mode = "none"; this.transport.token = undefined; }
  health(): Promise<Json> { return this.transport.request("GET", "/v1.0/api/health"); }
  serverInfo(): Promise<Json> { return this.transport.request("GET", "/v1.0/api/server-info"); }
  overview(): Promise<Json> { return this.transport.request("GET", this.transport.tenantPath("/overview")); }
  queueSummary(): Promise<Json[]> { return this.transport.request("GET", this.transport.tenantPath("/queue/summary")); }
}

export default GarrisonClient;

/** Wire protocol and authentication are independent; values are referenced through encrypted tenant secrets. */
export interface InferenceCredential { name: string; location: 'Header' | 'QueryString'; secretId: string; }
export interface InferenceEndpoint {
  protocol: 'OpenAiCompatible' | 'Ollama';
  baseUrl: string;
  authenticationType: 'None' | 'BearerToken' | 'ApiKey' | 'Headers' | 'QueryString' | 'Basic';
  credentials: InferenceCredential[];
}

/** Reusable connection settings owned by a saved harness profile. */
export interface HarnessRuntimeConfiguration { model?: string | null; endpointName?: string | null; credentialSecretId?: string | null; inferenceEndpoint?: InferenceEndpoint | null; }
