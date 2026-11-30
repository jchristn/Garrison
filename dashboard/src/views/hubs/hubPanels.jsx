import HomeView from '../HomeView';
import InvokeView from '../InvokeView';
import RunsView from '../RunsView';
import ArtifactsView from '../ArtifactsView';
import RunDetailView from '../RunDetailView';
import QueueView from '../QueueView';
import ConversationsView from '../ConversationsView';
import ConversationDetailView from '../ConversationDetailView';
import ApprovalsView from '../ApprovalsView';
import ApprovalDetailView from '../ApprovalDetailView';
import AnalyticsView from '../AnalyticsView';
import NodesView from '../NodesView';
import ControlNodesView from '../ControlNodesView';
import NodePoolsView from '../NodePoolsView';
import AgentsView from '../AgentsView';
import AgentDetailView from '../AgentDetailView';
import DeploymentsView from '../DeploymentsView';
import HarnessProfilesView from '../HarnessProfilesView';
import PromptTemplatesView from '../PromptTemplatesView';
import PromptTemplateEditorView from '../PromptTemplateEditorView';
import McpServersView from '../McpServersView';
import SecretsView from '../SecretsView';
import WorkspacesView from '../WorkspacesView';
import UsageQuotasView from '../UsageQuotasView';
import ModelPricesView from '../ModelPricesView';
import ArtifactStoresView from '../ArtifactStoresView';
import AgentAssetsView from '../AgentAssetsView';
import CapabilitiesView from '../CapabilitiesView';
import AppsView from '../AppsView';
import ArchitectsView from '../ArchitectsView';
import StudioView from '../StudioView';
import BuildNewView from '../BuildNewView';
import StudioDraftView from '../StudioDraftView';
import AgentWizardView from '../AgentWizardView';
import ManifestsView from '../ManifestsView';
import RequestHistoryView from '../RequestHistoryView';
import AuditView from '../AuditView';
import ApiExplorerView from '../ApiExplorerView';
import TenantsView from '../TenantsView';
import UsersView from '../UsersView';
import CredentialsView from '../CredentialsView';
import RolesView from '../RolesView';
import AssignmentsView from '../AssignmentsView';
import SettingsView from '../SettingsView';
import ServerInfoView from '../ServerInfoView';
import PipelinesView from '../PipelinesView';
import PipelineRunsView from '../PipelineRunsView';
import PipelineRunDetailView from '../PipelineRunDetailView';
import PipelineReviewsView from '../PipelineReviewsView';
import TriggersView from '../TriggersView';
import NotificationsView from '../NotificationsView';
import KeepersView from '../KeepersView';
import KeeperDetailView from '../KeeperDetailView';
import EscalationsView from '../EscalationsView';
import EscalationDetailView from '../EscalationDetailView';
import ReportsView from '../ReportsView';
import ReportDetailView from '../ReportDetailView';
import MessagesView from '../MessagesView';
import MessageThreadView from '../MessageThreadView';
import OrganizationsView from '../OrganizationsView';
import OrganizationDetailView from '../OrganizationDetailView';
import BoardView from '../BoardView';
import PerformanceView from '../PerformanceView';
import ChangeRulesView from '../ChangeRulesView';
import EvalSetsView from '../EvalSetsView';
import EvalSetDetailView from '../EvalSetDetailView';
import EvalRunsView from '../EvalRunsView';
import EvalRunDetailView from '../EvalRunDetailView';
import ShadowTrialsView from '../ShadowTrialsView';
import ShadowTrialDetailView from '../ShadowTrialDetailView';
import CanaryReleasesView from '../CanaryReleasesView';
import CanaryReleaseDetailView from '../CanaryReleaseDetailView';
import FreezesView from '../FreezesView';
import MemoryView from '../MemoryView';
import LearnView from '../LearnView';

/**
 * View components keyed by page id (see config/navConfig.js). Labels, ordering, hub membership,
 * and gating live in the nav config; this only maps ids to components.
 */
export const PAGE_VIEWS = {
  home: HomeView,
  invoke: InvokeView,
  runs: RunsView,
  artifacts: ArtifactsView,
  conversations: ConversationsView,
  pipelineRuns: PipelineRunsView,
  queue: QueueView,
  approvals: ApprovalsView,
  pipelineReviews: PipelineReviewsView,
  analytics: AnalyticsView,
  nodes: NodesView,
  controlNodes: ControlNodesView,
  nodePools: NodePoolsView,
  agents: AgentsView,
  deployments: DeploymentsView,
  pipelines: PipelinesView,
  triggers: TriggersView,
  keepers: KeepersView,
  escalations: EscalationsView,
  freezes: FreezesView,
  memory: MemoryView,
  reports: ReportsView,
  messages: MessagesView,
  organizations: OrganizationsView,
  board: BoardView,
  performance: PerformanceView,
  changeRules: ChangeRulesView,
  evaluations: EvalSetsView,
  evalRuns: EvalRunsView,
  shadowTrials: ShadowTrialsView,
  canaryReleases: CanaryReleasesView,
  harnessProfiles: HarnessProfilesView,
  promptTemplates: PromptTemplatesView,
  mcpServers: McpServersView,
  secrets: SecretsView,
  workspaces: WorkspacesView,
  artifactStores: ArtifactStoresView,
  agentAssets: AgentAssetsView,
  capabilities: CapabilitiesView,
  apps: AppsView,
  architects: ArchitectsView,
  buildNew: BuildNewView,
  studio: StudioView,
  modelPrices: ModelPricesView,
  usageQuotas: UsageQuotasView,
  notifications: NotificationsView,
  manifests: ManifestsView,
  requests: RequestHistoryView,
  audit: AuditView,
  explorer: ApiExplorerView,
  tenants: TenantsView,
  users: UsersView,
  credentials: CredentialsView,
  roles: RolesView,
  assignments: AssignmentsView,
  settings: SettingsView,
  serverInfo: ServerInfoView,
  learn: LearnView
};

/** Detail views for `/dashboard/<slug>/<id>`, keyed by page id (pages marked `detail: true`). */
export const DETAIL_VIEWS = {
  runs: RunDetailView,
  conversations: ConversationDetailView,
  pipelineRuns: PipelineRunDetailView,
  approvals: ApprovalDetailView,
  keepers: KeeperDetailView,
  escalations: EscalationDetailView,
  reports: ReportDetailView,
  messageThreads: MessageThreadView,
  organizations: OrganizationDetailView,
  board: BoardView,
  performance: PerformanceView,
  evaluations: EvalSetDetailView,
  evalRuns: EvalRunDetailView,
  shadowTrials: ShadowTrialDetailView,
  canaryReleases: CanaryReleaseDetailView,
  agents: AgentDetailView,
  promptTemplates: PromptTemplateEditorView,
  studio: StudioDraftView,
  agentWizard: AgentWizardView
};
