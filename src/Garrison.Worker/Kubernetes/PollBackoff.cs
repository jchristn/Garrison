namespace Garrison.Worker.Kubernetes
{
    using System;

    /// <summary>
    /// Exponential polling interval: the first <see cref="Next"/> returns the initial interval, and each later call
    /// doubles it up to the maximum. Used by the KubernetesJob executor while a run pod is pending and by runs waiting
    /// for a warm pod, so a slow start costs a few Kubernetes API reads instead of one every interval. Not thread-safe;
    /// each waiter owns one.
    /// </summary>
    public class PollBackoff
    {
        #region Public-Members

        /// <summary>
        /// First interval in milliseconds. At least 1.
        /// </summary>
        public int InitialMs
        {
            get
            {
                return _InitialMs;
            }
        }

        /// <summary>
        /// Longest interval in milliseconds. At least <see cref="InitialMs"/>.
        /// </summary>
        public int MaxMs
        {
            get
            {
                return _MaxMs;
            }
        }

        #endregion

        #region Private-Members

        private readonly int _InitialMs;
        private readonly int _MaxMs;
        private int _Current = 0;

        #endregion

        #region Constructors-and-Factories

        /// <summary>
        /// Instantiate.
        /// </summary>
        /// <param name="initialMs">First interval in milliseconds; values below 1 count as 1.</param>
        /// <param name="maxMs">Longest interval in milliseconds; values below the initial interval count as the initial interval.</param>
        public PollBackoff(int initialMs, int maxMs)
        {
            _InitialMs = Math.Max(1, initialMs);
            _MaxMs = Math.Max(_InitialMs, maxMs);
        }

        #endregion

        #region Public-Methods

        /// <summary>
        /// The next interval: the initial interval first, then double the previous one, never more than the maximum.
        /// </summary>
        /// <returns>Interval.</returns>
        public TimeSpan Next()
        {
            _Current = _Current == 0 ? _InitialMs : (int)Math.Min((long)_Current * 2L, _MaxMs);
            return TimeSpan.FromMilliseconds(_Current);
        }

        /// <summary>
        /// Start again from the initial interval.
        /// </summary>
        public void Reset()
        {
            _Current = 0;
        }

        #endregion
    }
}
