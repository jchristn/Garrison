namespace Garrison.Core.Models
{
    using System;
    using System.Collections.Generic;
    using System.Linq;
    using Garrison.Core.Enums;
    using Garrison.Core.Helpers;

    /// <summary>
    /// A tree of org units in one tenant (AA7, AA-021): a mission, a root unit led by the CEO agent, per-unit budgets, and
    /// revisions. People edit the working tree through the unit routes; publishing a revision makes a snapshot of it live,
    /// and the chain of command, lines, and budgets follow the live revision only. Not thread-safe.
    /// </summary>
    public class Organization
    {
        #region Public-Members

        /// <summary>
        /// The credential grant that covers every secret in the tenant.
        /// </summary>
        public static readonly string AllSecretsGrant = "*";

        /// <summary>
        /// Identifier (prefix org_).
        /// </summary>
        public string Id
        {
            get
            {
                return _Id;
            }
            set
            {
                _Id = String.IsNullOrWhiteSpace(value) ? IdGenerator.NewOrganizationId() : value;
            }
        }

        /// <summary>
        /// Tenant identifier.
        /// </summary>
        public string TenantId
        {
            get
            {
                return _TenantId;
            }
            set
            {
                _TenantId = value ?? String.Empty;
            }
        }

        /// <summary>
        /// Name, 1 to 128 characters, unique in the tenant.
        /// </summary>
        public string Name
        {
            get
            {
                return _Name;
            }
            set
            {
                _Name = value ?? String.Empty;
            }
        }

        /// <summary>
        /// Description for people, at most 2000 characters, or null.
        /// </summary>
        public string? Description { get; set; } = null;

        /// <summary>
        /// What the organization exists to accomplish, at most 8000 characters, or null. Shown to member runs through
        /// builtin/org-context.
        /// </summary>
        public string? Mission { get; set; } = null;

        /// <summary>
        /// How far past a unit's budget its subtree may spend before the budget guard freezes the unit (AA11.5), in percent
        /// of the budget: the unit is frozen when its spend in a window reaches amountUsd * (1 + margin / 100). Default 10,
        /// minimum 0 (freeze at the budget), maximum 100. The organization routes, MCP tools, and manifests refuse values
        /// outside the range with 400.
        /// </summary>
        public int BudgetFreezeMarginPercent { get; set; } = 10;

        /// <summary>
        /// Lifecycle status. Default Draft; the first publish makes it Active.
        /// </summary>
        public OrganizationStatusEnum Status { get; set; } = OrganizationStatusEnum.Draft;

        /// <summary>
        /// Root unit of the working tree, or null before the first unit exists. Set by the server.
        /// </summary>
        public string? RootUnitId { get; set; } = null;

        /// <summary>
        /// Live (published) revision, or null before the first publish. Set by the server.
        /// </summary>
        public string? CurrentRevisionId { get; set; } = null;

        /// <summary>
        /// Number of the live revision, or 0 before the first publish. Set by the server.
        /// </summary>
        public int CurrentRevisionNumber
        {
            get
            {
                return _CurrentRevisionNumber;
            }
            set
            {
                _CurrentRevisionNumber = Math.Max(0, value);
            }
        }

        /// <summary>
        /// Name of the person or credential that created it.
        /// </summary>
        public string? CreatedBy { get; set; } = null;

        /// <summary>
        /// Secrets the board lets the organization's executives bind to the workers below them (credential grants): secret
        /// names, or the single entry "*" for every secret in the tenant. Empty means executives may bind none, which keeps
        /// every secret and credential reference in their drafts refused. Board-owned: an executive's draft can never change
        /// it, and saving it needs Execute on each named secret ("*" needs Execute on Secret across the tenant). Reads
        /// always return a list (empty when there are none); in a create or update body, null leaves the grants as they are.
        /// </summary>
        public List<string>? CredentialGrants { get; set; } = null;

        /// <summary>
        /// Warnings about the request that created or updated this record, for example a credential grant that names a
        /// secret that does not exist yet (code SecretNotFound). Present only on create and update responses when there is
        /// something to report; null and omitted otherwise, including on reads. Read-only: ignored in request bodies, and
        /// never stored.
        /// </summary>
        public List<FieldWarning>? Warnings
        {
            get
            {
                return _Warnings.Count > 0 ? _Warnings : null;
            }
        }

        /// <summary>
        /// Units of the working tree, filled in when one organization is read, root first; null on lists.
        /// </summary>
        public List<OrgUnit>? Units { get; set; } = null;

        /// <summary>
        /// Creation timestamp (UTC).
        /// </summary>
        public DateTime CreatedUtc { get; set; } = DateTime.UtcNow;

        /// <summary>
        /// Last update timestamp (UTC).
        /// </summary>
        public DateTime LastUpdateUtc { get; set; } = DateTime.UtcNow;

        #endregion

        #region Private-Members

        private string _Id = IdGenerator.NewOrganizationId();
        private string _TenantId = String.Empty;
        private string _Name = String.Empty;
        private int _CurrentRevisionNumber = 0;
        private readonly List<FieldWarning> _Warnings = new List<FieldWarning>();

        #endregion

        #region Constructors-and-Factories

        /// <summary>
        /// Instantiate.
        /// </summary>
        public Organization()
        {
        }

        #endregion

        #region Public-Methods

        /// <summary>
        /// Record a warning for the create or update response.
        /// </summary>
        /// <param name="warning">Warning.</param>
        /// <exception cref="ArgumentNullException">Thrown when warning is null.</exception>
        public void AddWarning(FieldWarning warning)
        {
            if (warning == null) throw new ArgumentNullException(nameof(warning));
            _Warnings.Add(warning);
        }

        /// <summary>
        /// Whether the credential grants cover a secret: the grants hold its name (case-insensitive) or "*".
        /// </summary>
        /// <param name="secretName">Secret name.</param>
        /// <returns>True when granted.</returns>
        public bool GrantsSecret(string? secretName)
        {
            if (String.IsNullOrWhiteSpace(secretName) || CredentialGrants == null) return false;
            foreach (string grant in CredentialGrants)
            {
                if (grant == AllSecretsGrant || String.Equals(grant, secretName.Trim(), StringComparison.OrdinalIgnoreCase)) return true;
            }
            return false;
        }

        /// <summary>
        /// Normalize a list of credential grants: trimmed, blank entries and duplicates dropped (case-insensitive), sorted,
        /// and collapsed to the single entry "*" when it is present.
        /// </summary>
        /// <param name="grants">Grants, or null.</param>
        /// <returns>Normalized list, never null.</returns>
        public static List<string> NormalizeGrants(IEnumerable<string?>? grants)
        {
            List<string> output = new List<string>();
            if (grants == null) return output;
            foreach (string? grant in grants)
            {
                if (String.IsNullOrWhiteSpace(grant)) continue;
                string value = grant.Trim();
                if (value == AllSecretsGrant) return new List<string> { AllSecretsGrant };
                if (!output.Contains(value, StringComparer.OrdinalIgnoreCase)) output.Add(value);
            }
            output.Sort(StringComparer.OrdinalIgnoreCase);
            return output;
        }

        #endregion
    }
}
