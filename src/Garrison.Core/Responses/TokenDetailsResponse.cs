namespace Garrison.Core.Responses
{
    using System;
    using System.Collections.Generic;
    using Garrison.Core.Enums;

    /// <summary>
    /// Authenticated principal details.
    /// </summary>
    public class TokenDetailsResponse
    {
        /// <summary>
        /// Principal type.
        /// </summary>
        public PrincipalTypeEnum PrincipalType { get; set; } = PrincipalTypeEnum.User;

        /// <summary>
        /// Principal identifier.
        /// </summary>
        public string? PrincipalId { get; set; } = null;

        /// <summary>
        /// Principal display name.
        /// </summary>
        public string? PrincipalName { get; set; } = null;

        /// <summary>
        /// Tenant identifier.
        /// </summary>
        public string? TenantId { get; set; } = null;

        /// <summary>
        /// Display name of the tenant the principal belongs to, so a person who may not read tenants still sees its
        /// name rather than its ID (UXP2-127). Null when the tenant cannot be read.
        /// </summary>
        public string? TenantName { get; set; } = null;

        /// <summary>
        /// User identifier.
        /// </summary>
        public string? UserId { get; set; } = null;

        /// <summary>
        /// Credential identifier.
        /// </summary>
        public string? CredentialId { get; set; } = null;

        /// <summary>
        /// Run identifier for run tokens.
        /// </summary>
        public string? RunId { get; set; } = null;

        /// <summary>
        /// Session identifier.
        /// </summary>
        public string? SessionId { get; set; } = null;

        /// <summary>
        /// Authentication scheme.
        /// </summary>
        public AuthSchemeEnum? AuthScheme { get; set; } = null;

        /// <summary>
        /// Whether the principal is a system administrator.
        /// </summary>
        public bool IsAdmin { get; set; } = false;

        /// <summary>
        /// Whether the principal is a tenant administrator.
        /// </summary>
        public bool IsTenantAdmin { get; set; } = false;

        /// <summary>
        /// User email.
        /// </summary>
        public string? Email { get; set; } = null;

        /// <summary>
        /// User first name.
        /// </summary>
        public string? FirstName { get; set; } = null;

        /// <summary>
        /// User last name.
        /// </summary>
        public string? LastName { get; set; } = null;

        /// <summary>
        /// Token expiry (UTC).
        /// </summary>
        public DateTime? ExpiresUtc { get; set; } = null;

        /// <summary>
        /// True when the signed-in user's password is still the default the documentation publishes for the seeded
        /// administrator (UXP2-016), so the dashboard can ask them to change it. Always false for access keys and run
        /// tokens. Only this answer is returned, never the password or its hash.
        /// </summary>
        public bool PasswordIsDefault { get; set; } = false;

        /// <summary>
        /// Names of the roles a signed-in user holds in the tenant through active assignments, sorted, so the dashboard
        /// can show the person's role by name (for example Editor). Empty for access keys, run tokens, and a user with no
        /// assignment. Never null.
        /// </summary>
        public List<string> RoleNames
        {
            get
            {
                return _RoleNames;
            }
            set
            {
                _RoleNames = value ?? new List<string>();
            }
        }

        private List<string> _RoleNames = new List<string>();
    }
}
