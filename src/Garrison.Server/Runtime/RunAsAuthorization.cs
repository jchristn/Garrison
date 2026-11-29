namespace Garrison.Server.Runtime
{
    using System;
    using System.Threading;
    using System.Threading.Tasks;
    using Garrison.Core.Database;
    using Garrison.Core.Enums;
    using Garrison.Core.Models;
    using Garrison.Core.Security;
    using Garrison.Server.Services;

    /// <summary>
    /// Checks that a stored run-as principal (a user, a credential, or an administrator) may still run an agent before a
    /// background start such as a keeper tick (AA1.5). A deactivated or deleted principal, or one that lost Agent Execute,
    /// is refused with a message that says how to fix it. A system administrator, whose user lives in their own tenant,
    /// may run agents in every tenant, as their requests may. Thread-safe.
    /// </summary>
    public class RunAsAuthorization
    {
        #region Private-Members

        private readonly DatabaseDriverBase _Database;
        private readonly AuthorizationService _Authorization;

        #endregion

        #region Constructors-and-Factories

        /// <summary>
        /// Instantiate.
        /// </summary>
        /// <param name="database">Database.</param>
        /// <param name="authorization">Authorization service.</param>
        /// <exception cref="ArgumentNullException">Thrown when an argument is null.</exception>
        public RunAsAuthorization(DatabaseDriverBase database, AuthorizationService authorization)
        {
            _Database = database ?? throw new ArgumentNullException(nameof(database));
            _Authorization = authorization ?? throw new ArgumentNullException(nameof(authorization));
        }

        #endregion

        #region Public-Methods

        /// <summary>
        /// Check a principal against an agent.
        /// </summary>
        /// <param name="tenantId">Tenant identifier.</param>
        /// <param name="runAsType">Principal type.</param>
        /// <param name="runAsId">User or credential identifier, or null for an administrator.</param>
        /// <param name="runAsName">Display name for messages, or null.</param>
        /// <param name="agentId">Agent to run.</param>
        /// <param name="what">Owner description for messages, for example "Mandate gerbil-keeper".</param>
        /// <param name="token">Cancellation token.</param>
        /// <param name="remedy">What the person can do about a missing principal, appended to that reason. Null uses
        /// "Save it again to run as yourself.", which suits a saved keeper or trigger.</param>
        /// <returns>Null when permitted, otherwise the reason.</returns>
        /// <exception cref="ArgumentNullException">Thrown when tenantId, agentId, or what is null or empty.</exception>
        public async Task<string?> DeniedAsync(string tenantId, PrincipalTypeEnum runAsType, string? runAsId, string? runAsName, string agentId, string what, CancellationToken token = default, string? remedy = null)
        {
            string fix = String.IsNullOrWhiteSpace(remedy) ? "Save it again to run as yourself." : remedy.Trim();
            if (String.IsNullOrEmpty(tenantId)) throw new ArgumentNullException(nameof(tenantId));
            if (String.IsNullOrEmpty(agentId)) throw new ArgumentNullException(nameof(agentId));
            if (String.IsNullOrEmpty(what)) throw new ArgumentNullException(nameof(what));
            if (runAsType == PrincipalTypeEnum.Administrator) return null;
            if (String.IsNullOrEmpty(runAsId)) return what + " has no run-as principal. " + fix;
            string who = runAsName ?? runAsId;

            RequestContext origin = new RequestContext();
            origin.IsAuthenticated = true;
            origin.TenantId = tenantId;
            if (runAsType == PrincipalTypeEnum.Credential)
            {
                Credential? credential = await _Database.Credentials.ReadAsync(tenantId, runAsId, token).ConfigureAwait(false);
                if (credential == null && await IsSystemAdministratorCredentialAsync(runAsId, token).ConfigureAwait(false)) return null;
                if (credential == null || !credential.Active) return what + " runs as access key " + who + ", which is missing or inactive in this tenant. " + fix;
                User? owner = await _Database.Users.ReadAsync(tenantId, credential.UserId, token).ConfigureAwait(false);
                origin.PrincipalType = PrincipalTypeEnum.Credential;
                origin.CredentialId = credential.Id;
                origin.UserId = credential.UserId;
                origin.IsAdmin = owner != null && owner.IsAdmin;
                origin.IsTenantAdmin = owner != null && owner.IsTenantAdmin;
            }
            else
            {
                User? user = await _Database.Users.ReadAsync(tenantId, runAsId, token).ConfigureAwait(false);
                if (user == null && await IsSystemAdministratorAsync(runAsId, token).ConfigureAwait(false)) return null;
                if (user == null || !user.Active) return what + " runs as user " + who + ", who is missing or inactive in this tenant. " + fix;
                origin.PrincipalType = PrincipalTypeEnum.User;
                origin.UserId = user.Id;
                origin.IsAdmin = user.IsAdmin;
                origin.IsTenantAdmin = user.IsTenantAdmin;
            }

            AuthorizationDecision decision = await _Authorization.EvaluateAsync(origin, tenantId, ResourceTypeEnum.Agent, OperationTypeEnum.Execute, agentId, token).ConfigureAwait(false);
            if (!decision.Permitted) return what + " runs as " + (runAsName ?? runAsId) + ", who may no longer run agent " + agentId + ": " + decision.Reason;
            return null;
        }

        #endregion

        #region Private-Methods

        // UXP2-111: a system administrator works in every tenant, but their user record lives in their own. A request they
        // make in another tenant records them as its caller, so the wake it causes must recognise them there too, the way
        // the request itself was authorized. The cross-tenant read answers only whether that ID is an active system
        // administrator; any other user or access key from another tenant is still refused.
        private async Task<bool> IsSystemAdministratorAsync(string userId, CancellationToken token)
        {
            User? user = await _Database.Users.ReadAsync(userId, token).ConfigureAwait(false);
            return user != null && user.Active && user.IsAdmin;
        }

        private async Task<bool> IsSystemAdministratorCredentialAsync(string credentialId, CancellationToken token)
        {
            Credential? credential = await _Database.Credentials.ReadAsync(credentialId, token).ConfigureAwait(false);
            if (credential == null || !credential.Active || String.IsNullOrEmpty(credential.UserId)) return false;
            return await IsSystemAdministratorAsync(credential.UserId, token).ConfigureAwait(false);
        }

        #endregion
    }
}
