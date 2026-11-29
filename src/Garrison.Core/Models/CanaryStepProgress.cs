namespace Garrison.Core.Models
{
    using System;
    using Garrison.Core.Enums;

    /// <summary>
    /// How far the current step of a running canary release has got (UXP2-205): the candidate's finished and failed runs
    /// since the step started against the step's minimum, the minutes against the minimum, the error rate against the
    /// limit, and the eval gate's state. Worked out when the release is read; never stored. Not thread-safe.
    /// </summary>
    public class CanaryStepProgress
    {
        #region Public-Members

        /// <summary>
        /// The current step, counting from 1.
        /// </summary>
        public int StepNumber { get; set; } = 1;

        /// <summary>
        /// When the current step started (UTC).
        /// </summary>
        public DateTime StepStartedUtc { get; set; } = DateTime.UtcNow;

        /// <summary>
        /// When the progress was worked out (UTC).
        /// </summary>
        public DateTime EvaluatedUtc { get; set; } = DateTime.UtcNow;

        /// <summary>
        /// Candidate runs that finished in the step (succeeded, failed, or timed out). Shadow and eval runs, and cancelled
        /// or rejected runs, are not counted. Minimum 0.
        /// </summary>
        public long FinishedRuns
        {
            get
            {
                return _FinishedRuns;
            }
            set
            {
                _FinishedRuns = Math.Max(0, value);
            }
        }

        /// <summary>
        /// Of those, runs that failed or timed out. Minimum 0.
        /// </summary>
        public long FailedRuns
        {
            get
            {
                return _FailedRuns;
            }
            set
            {
                _FailedRuns = Math.Max(0, value);
            }
        }

        /// <summary>
        /// Finished runs the step needs before it can advance (the step's minimumRuns).
        /// </summary>
        public int MinimumRuns { get; set; } = 0;

        /// <summary>
        /// Minutes since the step started, rounded down to two decimals. Minimum 0.
        /// </summary>
        public double ElapsedMinutes
        {
            get
            {
                return _ElapsedMinutes;
            }
            set
            {
                _ElapsedMinutes = Double.IsNaN(value) ? 0 : Math.Max(0, Math.Floor(value * 100) / 100);
            }
        }

        /// <summary>
        /// Minutes the step lasts at least (the step's minimumMinutes).
        /// </summary>
        public int MinimumMinutes { get; set; } = 0;

        /// <summary>
        /// Percent of the finished runs that failed or timed out, from 0 to 100, or null before any run finished.
        /// </summary>
        public double? ErrorRatePercent { get; set; } = null;

        /// <summary>
        /// The release's error rate limit in percent (maxErrorRatePercent). Once the step has its minimum runs, a rate
        /// above this rolls the release back.
        /// </summary>
        public double MaxErrorRatePercent { get; set; } = 5;

        /// <summary>
        /// True when the release has an eval gate (minEvalScore with evalSetId).
        /// </summary>
        public bool EvalGated { get; set; } = false;

        /// <summary>
        /// The eval run that decides the step's gate: the newest completed one with a score, else the oldest pending or
        /// running one, else the newest that ended without a score. Null without a gate or before the step's eval run
        /// starts (the maintenance pass starts it once the step's minimums are met).
        /// </summary>
        public string? EvalRunId { get; set; } = null;

        /// <summary>
        /// Status of <see cref="EvalRunId"/>, or null.
        /// </summary>
        public EvalRunStatusEnum? EvalRunStatus { get; set; } = null;

        /// <summary>
        /// Score of <see cref="EvalRunId"/> from 0 to 1, or null until it completes.
        /// </summary>
        public double? EvalScore { get; set; } = null;

        /// <summary>
        /// What the step is waiting for.
        /// </summary>
        public CanaryWaitEnum WaitingFor { get; set; } = CanaryWaitEnum.Runs;

        /// <summary>
        /// The step's state in one sentence: what it waits for, or what the next maintenance pass will do. Never null.
        /// </summary>
        public string Summary
        {
            get
            {
                return _Summary;
            }
            set
            {
                _Summary = value ?? String.Empty;
            }
        }

        #endregion

        #region Private-Members

        private long _FinishedRuns = 0;
        private long _FailedRuns = 0;
        private double _ElapsedMinutes = 0;
        private string _Summary = String.Empty;

        #endregion
    }
}
