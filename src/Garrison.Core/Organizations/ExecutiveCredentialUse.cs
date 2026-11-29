namespace Garrison.Core.Organizations
{
    using System;

    /// <summary>
    /// A secret an executive's draft binds to a worker below it under the organization's credential grants: the item and
    /// the secret's name, never its value. Recorded in the audit log when the draft applies. Not thread-safe.
    /// </summary>
    public class ExecutiveCredentialUse
    {
        #region Public-Members

        /// <summary>
        /// Manifest kind of the item that binds the secret (Deployment, Agent, or AgentAsset).
        /// </summary>
        public string Kind { get; set; } = String.Empty;

        /// <summary>
        /// Name of the item.
        /// </summary>
        public string Name { get; set; } = String.Empty;

        /// <summary>
        /// Name of the granted secret.
        /// </summary>
        public string SecretName { get; set; } = String.Empty;

        #endregion
    }
}
