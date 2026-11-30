namespace Garrison.Sdk.Clients
{
    using System;
    using System.Collections.Generic;
    using System.Globalization;
    using System.Net.Http;
    using System.Threading;
    using System.Threading.Tasks;
    using Garrison.Sdk.Enumeration;
    using Garrison.Sdk.Enums;
    using Garrison.Sdk.Http;
    using Garrison.Sdk.Models;
    using Garrison.Sdk.Requests;
    using Garrison.Sdk.Responses;

    /// <summary>
    /// Studio drafts (AD7): manifest bundles designed before a person approves applying them, their app graph, the agent
    /// architects that design them, and the architect prompt of architect deployments. Every change to a draft names the
    /// draft version the caller read and fails with 409 DraftVersionConflict when the draft moved on, or 409 DraftNotOpen
    /// when it is not Open. Reading needs Read on
    /// StudioDraft, creating needs Create, editing and requesting an apply need Update, and discarding needs Delete. An
    /// apply request creates a DraftApply approval; decide it with <see cref="ApprovalsClient.DecideAsync"/>, which needs
    /// Create on Manifest. Thread-safe.
    /// </summary>
    public class StudioDraftsClient : ClientBase
    {
        #region Constructors-and-Factories

        /// <summary>
        /// Instantiate.
        /// </summary>
        /// <param name="transport">Transport.</param>
        public StudioDraftsClient(GarrisonTransport transport) : base(transport)
        {
        }

        #endregion

        #region Public-Methods

        /// <summary>
        /// List drafts, newest change first.
        /// </summary>
        /// <param name="mine">True for only the caller's own drafts. Default false.</param>
        /// <param name="query">Optional paging and search (title), or null.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>Page of drafts.</returns>
        public async Task<EnumerationResult<StudioDraft>> ListAsync(bool mine = false, EnumerationQuery? query = null, CancellationToken token = default)
        {
            Dictionary<string, string?> parameters = QueryBuilder.From(query);
            if (mine) parameters["mine"] = "true";
            return await Transport.SendAsync<EnumerationResult<StudioDraft>>(HttpMethod.Get, Base(), null, parameters, token: token).ConfigureAwait(false) ?? new EnumerationResult<StudioDraft>();
        }

        /// <summary>
        /// Start a draft, empty or from an existing app with everything it references.
        /// </summary>
        /// <param name="request">Title and optional app; null starts an empty draft with a generated title.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The draft, at version 1.</returns>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on a non-success status, including 404 for an unknown app.</exception>
        public async Task<StudioDraft> CreateAsync(StudioDraftCreateRequest? request = null, CancellationToken token = default)
        {
            return await Transport.SendAsync<StudioDraft>(HttpMethod.Post, Base(), request ?? new StudioDraftCreateRequest(), token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Read a draft with its items and layout.
        /// </summary>
        /// <param name="id">Draft identifier.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The draft.</returns>
        /// <exception cref="ArgumentNullException">Thrown when id is null or empty.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on a non-success status, including 404.</exception>
        public async Task<StudioDraft> GetAsync(string id, CancellationToken token = default)
        {
            return await Transport.SendAsync<StudioDraft>(HttpMethod.Get, DraftItem(id), token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Discard a draft. A pending DraftApply approval is cancelled.
        /// </summary>
        /// <param name="id">Draft identifier.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>Task.</returns>
        /// <exception cref="ArgumentNullException">Thrown when id is null or empty.</exception>
        /// <exception cref="GarrisonException">Thrown on a non-success status, including 404.</exception>
        public async Task DeleteAsync(string id, CancellationToken token = default)
        {
            await Transport.SendTextAsync(HttpMethod.Delete, DraftItem(id), token: token).ConfigureAwait(false);
        }

        /// <summary>
        /// Create or replace one item at the version the caller read.
        /// </summary>
        /// <param name="id">Draft identifier.</param>
        /// <param name="kind">Manifest kind, for example Agent or AgenticApp.</param>
        /// <param name="name">Resource name; must match the document's metadata.name.</param>
        /// <param name="version">The draft version the caller read. Minimum 1.</param>
        /// <param name="document">One manifest document (YAML or JSON); ignored for Delete.</param>
        /// <param name="operation">Upsert or Delete, or null for Upsert.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The draft after the change.</returns>
        /// <exception cref="ArgumentNullException">Thrown when id, kind, or name is null or empty.</exception>
        /// <exception cref="ArgumentOutOfRangeException">Thrown when version is below 1.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on 400 (UnsupportedKind, InvalidDocument, DocumentMismatch, DeleteNotSupported) or 409 (DraftVersionConflict, DraftNotOpen).</exception>
        public async Task<StudioDraft> PutItemAsync(string id, string kind, string name, int version, string? document, StudioDraftOperationEnum? operation = null, CancellationToken token = default)
        {
            StudioDraftItemRequest request = new StudioDraftItemRequest();
            request.Version = version;
            request.Document = document ?? String.Empty;
            request.Operation = operation;
            return await Transport.SendAsync<StudioDraft>(HttpMethod.Put, ItemPath(id, kind, name), request, token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Remove one item at the version the caller read.
        /// </summary>
        /// <param name="id">Draft identifier.</param>
        /// <param name="kind">Manifest kind.</param>
        /// <param name="name">Resource name.</param>
        /// <param name="version">The draft version the caller read. Minimum 1.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The draft after the change.</returns>
        /// <exception cref="ArgumentNullException">Thrown when id, kind, or name is null or empty.</exception>
        /// <exception cref="ArgumentOutOfRangeException">Thrown when version is below 1.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on a non-success status, including 404 for an unknown item and 409 DraftVersionConflict.</exception>
        public async Task<StudioDraft> RemoveItemAsync(string id, string kind, string name, int version, CancellationToken token = default)
        {
            if (version < 1) throw new ArgumentOutOfRangeException(nameof(version), "version is 1 or more.");
            Dictionary<string, string?> parameters = new Dictionary<string, string?>(StringComparer.Ordinal);
            parameters["version"] = version.ToString(CultureInfo.InvariantCulture);
            return await Transport.SendAsync<StudioDraft>(HttpMethod.Delete, ItemPath(id, kind, name), null, parameters, token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Compare each item with live configuration.
        /// </summary>
        /// <param name="id">Draft identifier.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The diff.</returns>
        /// <exception cref="ArgumentNullException">Thrown when id is null or empty.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on a non-success status, including 404.</exception>
        public async Task<StudioDraftDiff> DiffAsync(string id, CancellationToken token = default)
        {
            return await Transport.SendAsync<StudioDraftDiff>(HttpMethod.Get, DraftItem(id) + "/diff", token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Validate a draft by manifest dry run. Returns the same comparison as <see cref="DiffAsync"/>.
        /// </summary>
        /// <param name="id">Draft identifier.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The diff; Valid is true when nothing failed and nothing is stale.</returns>
        /// <exception cref="ArgumentNullException">Thrown when id is null or empty.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on a non-success status, including 404.</exception>
        public async Task<StudioDraftDiff> ValidateAsync(string id, CancellationToken token = default)
        {
            return await Transport.SendAsync<StudioDraftDiff>(HttpMethod.Post, DraftItem(id) + "/validate", token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Ask a person to approve applying the draft. Validates it, creates a DraftApply approval whose summary counts the
        /// creates, updates, and deletes, and moves the draft to PendingApproval. Nothing changes in live configuration until
        /// the approval is decided Allow.
        /// </summary>
        /// <param name="id">Draft identifier.</param>
        /// <param name="version">The draft version the caller read. Minimum 1.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The pending approval.</returns>
        /// <exception cref="ArgumentNullException">Thrown when id is null or empty.</exception>
        /// <exception cref="ArgumentOutOfRangeException">Thrown when version is below 1.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on 400 (DraftStale, DraftInvalid, DraftEmpty) or 409 (DraftVersionConflict, DraftNotOpen).</exception>
        public async Task<Approval> RequestApplyAsync(string id, int version, CancellationToken token = default)
        {
            StudioDraftVersionRequest request = new StudioDraftVersionRequest();
            request.Version = version;
            return await Transport.SendAsync<Approval>(HttpMethod.Post, DraftItem(id) + "/request-apply", request, token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Read the draft's apps as a graph of apps, agents, and call edges.
        /// </summary>
        /// <param name="id">Draft identifier.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The graph.</returns>
        /// <exception cref="ArgumentNullException">Thrown when id is null or empty.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on a non-success status, including 404.</exception>
        public async Task<StudioGraph> GetGraphAsync(string id, CancellationToken token = default)
        {
            return await Transport.SendAsync<StudioGraph>(HttpMethod.Get, DraftItem(id) + "/graph", token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Draw a manifest bundle as a graph without creating a draft or anything else. The graph has the same shape as
        /// <see cref="GetGraphAsync"/>, with an empty DraftId, Version 0, and every node InDraft. Needs Read on StudioDraft.
        /// </summary>
        /// <param name="manifest">Multi-document YAML or JSON manifest.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The graph.</returns>
        /// <exception cref="ArgumentNullException">Thrown when manifest is null or empty.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on 400 ValidationFailed for field manifest (InvalidDocument, UnsupportedKind, SecretsNotAllowed, DuplicateDocument).</exception>
        public async Task<StudioGraph> PreviewGraphAsync(string manifest, CancellationToken token = default)
        {
            if (String.IsNullOrEmpty(manifest)) throw new ArgumentNullException(nameof(manifest));
            StudioGraphPreviewRequest request = new StudioGraphPreviewRequest();
            request.Manifest = manifest;
            return await Transport.SendAsync<StudioGraph>(HttpMethod.Post, TenantPath("/studio/graph-preview"), request, token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Apply one graph operation. Member and edge operations rewrite the draft's AgenticApp item; MoveNode changes only the
        /// layout.
        /// </summary>
        /// <param name="id">Draft identifier.</param>
        /// <param name="request">Operation, the version read, and its fields.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The graph after the change.</returns>
        /// <exception cref="ArgumentNullException">Thrown when id is null or empty, or request is null.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on 400 (Required, NotAMember, SelfEdge, NoSuchEdge, AppDeleted) or 409 (DraftVersionConflict, DraftNotOpen).</exception>
        public async Task<StudioGraph> ApplyGraphOperationAsync(string id, StudioGraphOperationRequest request, CancellationToken token = default)
        {
            if (request == null) throw new ArgumentNullException(nameof(request));
            return await Transport.SendAsync<StudioGraph>(HttpMethod.Post, DraftItem(id) + "/graph-operations", request, token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Try a draft in the studio playground (AD9.1): the draft's document for the agent (default: the target app's entry
        /// agent) is written as that agent's draft revision, then run on an ephemeral deployment in the reserved draft
        /// environment. Live configuration does not change. Needs Update on StudioDraft and on AgentRevision.
        /// </summary>
        /// <param name="id">Draft identifier.</param>
        /// <param name="request">Input, optional agent, conversation, and wait settings.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The playground run.</returns>
        /// <exception cref="ArgumentNullException">Thrown when id is null or empty, or request is null.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on a non-success status, including 400 AgentNotLive for an agent the draft creates.</exception>
        public async Task<Run> PlaygroundInvokeAsync(string id, PlaygroundInvokeRequest request, CancellationToken token = default)
        {
            if (request == null) throw new ArgumentNullException(nameof(request));
            return await Transport.SendAsync<Run>(HttpMethod.Post, DraftItem(id) + "/playground/invoke", request, token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// List agent architects: tenant deployments that may edit studio drafts (deployments of the built-in agent-architect
        /// and deployments granted managementAccess Drafts), with their harness, model, and architect prompt. Needs Read on
        /// Deployment.
        /// </summary>
        /// <param name="query">Optional paging, ordering, search (part of the name), and activeOnly, or null.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>Page of architects; never null.</returns>
        /// <exception cref="GarrisonException">Thrown on a non-success status.</exception>
        public async Task<EnumerationResult<Architect>> ListArchitectsAsync(EnumerationQuery? query = null, CancellationToken token = default)
        {
            return await Transport.SendAsync<EnumerationResult<Architect>>(HttpMethod.Get, ArchitectsBase(), null, QueryBuilder.From(query), token: token).ConfigureAwait(false) ?? new EnumerationResult<Architect>();
        }

        /// <summary>
        /// Read an agent architect. Needs Read on Deployment.
        /// </summary>
        /// <param name="deploymentId">Deployment identifier or name.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The architect.</returns>
        /// <exception cref="ArgumentNullException">Thrown when deploymentId is null or empty.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on a non-success status, including 404 when the deployment is not an architect.</exception>
        public async Task<Architect> GetArchitectAsync(string deploymentId, CancellationToken token = default)
        {
            return await Transport.SendAsync<Architect>(HttpMethod.Get, ArchitectItem(deploymentId), token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Create an agent architect: a deployment of the built-in agent-architect with draft access, bound to the chosen
        /// architect prompt (builtin/agent-architect when none is named). Needs Create on Deployment.
        /// </summary>
        /// <param name="request">Name, harness profile, model, active flag, and prompt.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The architect.</returns>
        /// <exception cref="ArgumentNullException">Thrown when request is null.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on 400 (a missing name or harness profile, InvalidArchitectPrompt) or 409 (NameConflict, ArchitectAgentMissing).</exception>
        public async Task<Architect> CreateArchitectAsync(ArchitectRequest request, CancellationToken token = default)
        {
            if (request == null) throw new ArgumentNullException(nameof(request));
            return await Transport.SendAsync<Architect>(HttpMethod.Post, ArchitectsBase(), request, token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Change an agent architect's name, description, harness profile, model, active flag, and prompt. A null
        /// ArchitectPromptTemplateId keeps the current prompt; other deployment settings are kept. Needs Update on Deployment.
        /// </summary>
        /// <param name="deploymentId">Deployment identifier or name.</param>
        /// <param name="request">New fields.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The architect.</returns>
        /// <exception cref="ArgumentNullException">Thrown when deploymentId is null or empty, or request is null.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on 400 (a missing field, InvalidArchitectPrompt), 404, or 409 NameConflict.</exception>
        public async Task<Architect> UpdateArchitectAsync(string deploymentId, ArchitectRequest request, CancellationToken token = default)
        {
            if (request == null) throw new ArgumentNullException(nameof(request));
            return await Transport.SendAsync<Architect>(HttpMethod.Put, ArchitectItem(deploymentId), request, token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Delete an agent architect (its deployment). Drafts are kept. Needs Delete on Deployment.
        /// </summary>
        /// <param name="deploymentId">Deployment identifier or name.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>Task.</returns>
        /// <exception cref="ArgumentNullException">Thrown when deploymentId is null or empty.</exception>
        /// <exception cref="GarrisonException">Thrown on a non-success status, including 404.</exception>
        public async Task DeleteArchitectAsync(string deploymentId, CancellationToken token = default)
        {
            await Transport.SendTextAsync(HttpMethod.Delete, ArchitectItem(deploymentId), token: token).ConfigureAwait(false);
        }

        /// <summary>
        /// List architect prompts, one page at a time: the built-in ones first, then the tenant's clones of them, then the
        /// tenant's other System templates, each with the architect deployments that bind it. The order is fixed, so the
        /// query's ordering does not apply; search matches part of the template name. Needs Read on PromptTemplate.
        /// </summary>
        /// <param name="query">Optional paging (maxResults, skip) and search, or null.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>Page of entries; never null.</returns>
        /// <exception cref="GarrisonException">Thrown on a non-success status.</exception>
        public async Task<EnumerationResult<ArchitectPromptEntry>> ListArchitectPromptsAsync(EnumerationQuery? query = null, CancellationToken token = default)
        {
            return await Transport.SendAsync<EnumerationResult<ArchitectPromptEntry>>(HttpMethod.Get, TenantPath("/studio/architect-prompts"), null, QueryBuilder.From(query), token: token).ConfigureAwait(false) ?? new EnumerationResult<ArchitectPromptEntry>();
        }

        /// <summary>
        /// Read the prompt an architect deployment uses. Needs Read on Deployment.
        /// </summary>
        /// <param name="deploymentId">Deployment identifier or name.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The selection.</returns>
        /// <exception cref="ArgumentNullException">Thrown when deploymentId is null or empty.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on 400 NotAnArchitectDeployment or 404.</exception>
        public async Task<ArchitectPromptSelection> GetArchitectPromptAsync(string deploymentId, CancellationToken token = default)
        {
            return await Transport.SendAsync<ArchitectPromptSelection>(HttpMethod.Get, ArchitectPath(deploymentId), token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        /// <summary>
        /// Choose the prompt an architect deployment uses. It takes effect on the architect's next turn. Needs Update on
        /// Deployment; runs can never change it.
        /// </summary>
        /// <param name="deploymentId">Deployment identifier or name.</param>
        /// <param name="templateId">Identifier or name of a System template the tenant can read.</param>
        /// <param name="version">Version to pin, or null to follow the template's current version. Minimum 1.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The selection.</returns>
        /// <exception cref="ArgumentNullException">Thrown when deploymentId or templateId is null or empty.</exception>
        /// <exception cref="ArgumentOutOfRangeException">Thrown when version is below 1.</exception>
        /// <exception cref="InvalidOperationException">Thrown when the response is empty.</exception>
        /// <exception cref="GarrisonException">Thrown on 400 (NotAnArchitectDeployment, InvalidArchitectPrompt) or 404.</exception>
        public async Task<ArchitectPromptSelection> SetArchitectPromptAsync(string deploymentId, string templateId, int? version = null, CancellationToken token = default)
        {
            if (String.IsNullOrEmpty(templateId)) throw new ArgumentNullException(nameof(templateId));
            ArchitectPromptRequest request = new ArchitectPromptRequest();
            request.ArchitectPromptTemplateId = templateId;
            request.ArchitectPromptVersion = version;
            return await Transport.SendAsync<ArchitectPromptSelection>(HttpMethod.Put, ArchitectPath(deploymentId), request, token: token).ConfigureAwait(false) ?? throw new InvalidOperationException("Empty response.");
        }

        #endregion

        #region Private-Methods

        private string Base()
        {
            return TenantPath("/studio/drafts");
        }

        private string DraftItem(string id)
        {
            if (String.IsNullOrEmpty(id)) throw new ArgumentNullException(nameof(id));
            return Base() + "/" + Segment(id);
        }

        private string ItemPath(string id, string kind, string name)
        {
            if (String.IsNullOrEmpty(kind)) throw new ArgumentNullException(nameof(kind));
            if (String.IsNullOrEmpty(name)) throw new ArgumentNullException(nameof(name));
            return DraftItem(id) + "/items/" + Segment(kind) + "/" + Segment(name);
        }

        private string ArchitectsBase()
        {
            return TenantPath("/studio/architects");
        }

        private string ArchitectItem(string deploymentId)
        {
            if (String.IsNullOrEmpty(deploymentId)) throw new ArgumentNullException(nameof(deploymentId));
            return ArchitectsBase() + "/" + Segment(deploymentId);
        }

        private string ArchitectPath(string deploymentId)
        {
            return ArchitectItem(deploymentId) + "/prompt";
        }

        #endregion
    }
}
