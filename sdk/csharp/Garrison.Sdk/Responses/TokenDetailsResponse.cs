namespace Garrison.Sdk.Responses
{
    using System;
    using System.Collections.Generic;
    using Garrison.Sdk.Enums;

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
        /// Display name of the principal's tenant. Null when the tenant cannot be read.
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
        /// administrator. Always false for access keys and run tokens.
        /// </summary>
        public bool PasswordIsDefault { get; set; } = false;

        /// <summary>
        /// Names of the roles a signed-in user holds in the tenant, sorted. Empty for access keys and run tokens.
        /// </summary>
        public List<string> RoleNames { get; set; } = new List<string>();
    }
}
