namespace Garrison.Core.Enums
{
    /// <summary>
    /// What the current step of a running canary release is waiting for (UXP2-205), in the order the step checks them.
    /// </summary>
    public enum CanaryWaitEnum
    {
        /// <summary>
        /// Fewer candidate runs have finished in the step than its minimum.
        /// </summary>
        Runs,

        /// <summary>
        /// The step has its runs but has not lasted its minimum minutes.
        /// </summary>
        Minutes,

        /// <summary>
        /// The step's minimums are met and the release's eval gate has no passing result yet: no eval run of the
        /// candidate in this step, or one still pending or running.
        /// </summary>
        EvalRun,

        /// <summary>
        /// Nothing holds the step: the next maintenance pass advances it, promotes the candidate, or rolls the release
        /// back (when the error rate is above the limit or the eval score below the minimum).
        /// </summary>
        NextSweep
    }
}
