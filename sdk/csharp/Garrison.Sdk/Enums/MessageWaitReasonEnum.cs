namespace Garrison.Sdk.Enums
{
    /// <summary>
    /// Why an urgent message did not wake its recipient and waits in the inbox. Cleared when the message is delivered.
    /// </summary>
    public enum MessageWaitReasonEnum
    {
        /// <summary>
        /// The tenant's autonomy kill switch is on.
        /// </summary>
        KillSwitch,

        /// <summary>
        /// The recipient reached Messaging.UrgentWakesPerHour.
        /// </summary>
        WakeLimit,

        /// <summary>
        /// The recipient has keepers, but none is Active.
        /// </summary>
        KeeperInactive,

        /// <summary>
        /// The recipient agent was not found.
        /// </summary>
        RecipientMissing,

        /// <summary>
        /// The person or access key behind the send may not start a run of the recipient.
        /// </summary>
        CallerNotPermitted,

        /// <summary>
        /// The recipient, its deployment, or its app is frozen.
        /// </summary>
        Frozen,

        /// <summary>
        /// An organization unit budget caps the recipient.
        /// </summary>
        BudgetExhausted,

        /// <summary>
        /// The recipient has no active deployment with a weight above zero.
        /// </summary>
        NoActiveDeployment,

        /// <summary>
        /// The recipient agent is inactive.
        /// </summary>
        AgentInactive,

        /// <summary>
        /// The Message run was refused for another reason; the detail names it.
        /// </summary>
        RunRefused,

        /// <summary>
        /// The wake failed with an error; the detail names it.
        /// </summary>
        WakeFailed
    }
}
