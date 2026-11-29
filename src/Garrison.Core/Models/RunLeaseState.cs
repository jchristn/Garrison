namespace Garrison.Core.Models
{
    using System;
    using Garrison.Core.Enums;

    /// <summary>
    /// The lease fields of one active run held by a node: what a heartbeat or a cancellation watch needs, without the
    /// rest of the run row. Not thread-safe; a plain value holder.
    /// </summary>
    public class RunLeaseState
    {
        /// <summary>
        /// Run identifier. Never null; empty by default.
        /// </summary>
        public string RunId
        {
            get
            {
                return _RunId;
            }
            set
            {
                _RunId = value ?? String.Empty;
            }
        }

        /// <summary>
        /// Fencing epoch of the lease. Default 0.
        /// </summary>
        public long LeaseEpoch { get; set; } = 0;

        /// <summary>
        /// Run status: Leased, Running, or Cancelling for a held run. Default Leased.
        /// </summary>
        public RunStatusEnum Status { get; set; } = RunStatusEnum.Leased;

        /// <summary>
        /// Whether cancellation was requested. Default false.
        /// </summary>
        public bool CancelRequested { get; set; } = false;

        /// <summary>
        /// Lease expiry (UTC), or null when not set.
        /// </summary>
        public DateTime? LeaseExpiresUtc { get; set; } = null;

        private string _RunId = String.Empty;
    }
}
