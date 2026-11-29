namespace Garrison.Core.Enums
{
    /// <summary>
    /// Why an urgent message did not wake its recipient and waits in the inbox (UXP2-111). The latest reason is stored on
    /// the message with its time and cleared when the message is delivered or wakes its recipient. A queued message with no
    /// reason either is Normal (it waits for the recipient's next tick or garrison_read_inbox by design) or has not been
    /// refused a wake.
    /// </summary>
    public enum MessageWaitReasonEnum
    {
        /// <summary>
        /// The tenant's autonomy kill switch is on, so urgent mail waits like normal mail.
        /// </summary>
        KillSwitch,

        /// <summary>
        /// The recipient already had Messaging.UrgentWakesPerHour urgent wakes in the last hour, or the limit is 0.
        /// </summary>
        WakeLimit,

        /// <summary>
        /// The recipient has keepers, but none is Active, so no tick can be brought forward.
        /// </summary>
        KeeperInactive,

        /// <summary>
        /// The recipient agent was not found.
        /// </summary>
        RecipientMissing,

        /// <summary>
        /// The person or access key behind the send may not start a run of the recipient in this tenant.
        /// </summary>
        CallerNotPermitted,

        /// <summary>
        /// The recipient, its deployment, or its app is frozen, so the Message run was refused.
        /// </summary>
        Frozen,

        /// <summary>
        /// An organization unit budget caps the recipient, so the Message run was refused.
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
