namespace Garrison.Core.Enums
{
    /// <summary>
    /// Classes of executive change a change rule may pre-authorize (AA8.5, AA-023). The classifier maps every change in
    /// an executive's draft to one or more classes; a change with no class always waits for a person.
    /// </summary>
    public enum ChangeClassEnum
    {
        /// <summary>
        /// Prompt material: a prompt template or agent asset used only inside the subtree, a deployment's prompt bindings
        /// or description, or an agent's display name, description, skills, tags, or pinned assets.
        /// </summary>
        PromptRetune,

        /// <summary>
        /// A mandate's wake mode, interval bounds, backoff factor, or jitter.
        /// </summary>
        WakeTuning,

        /// <summary>
        /// A mandate's objective, healthy definition, autonomy, escalation policy, direction, or signals.
        /// </summary>
        MandateTextEdit,

        /// <summary>
        /// A new worker: a new agent, its deployment and mandate, or an agent added to a unit below the executive.
        /// </summary>
        AddWorker,

        /// <summary>
        /// An agent removed from a unit below the executive. Live records are never deleted by an executive.
        /// </summary>
        RemoveWorker,

        /// <summary>
        /// A deployment's model, fallback model, effort, or inference endpoint.
        /// </summary>
        ModelChange,

        /// <summary>
        /// A deployment's routing weight.
        /// </summary>
        DeploymentWeight,

        /// <summary>
        /// The shape of the chart below the executive: a unit added, removed, or moved under another parent; peer lines
        /// added or removed; a unit's lead, lead title, lead mandate, or description changed; members' titles or mandates
        /// changed; or a unit budget lowered. A budget going up stays a hard limit that no rule lifts.
        /// </summary>
        Restructure,

        /// <summary>
        /// A secret or credential reference added, changed, or removed on an existing worker below the executive, such as a
        /// deployment's <c>resources.secrets</c>. The organization's credentialGrants must name every secret it binds; a
        /// new worker's bindings are part of AddWorker.
        /// </summary>
        CredentialBinding
    }
}
