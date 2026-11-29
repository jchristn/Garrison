namespace Garrison.Worker.Execution
{
    using System;
    using System.Collections.Generic;
    using System.Linq;

    /// <summary>
    /// Prepared workspace cache keys whose archive was too large to store, remembered for a while so later runs on this
    /// node skip the capture instead of zipping the workspace again only to throw it away. Bounded and expiring; held in
    /// memory only, so a restarted worker tries each key once more. Thread-safe.
    /// </summary>
    public class PreparedCacheRefusals
    {
        #region Public-Members

        /// <summary>
        /// Most keys remembered. When full, the oldest entry is forgotten. Default 1000; minimum 1, maximum 100000.
        /// </summary>
        public int Capacity
        {
            get
            {
                return _Capacity;
            }
            set
            {
                _Capacity = Math.Clamp(value, 1, 100000);
            }
        }

        /// <summary>
        /// How long a key is remembered. Default 6 hours; minimum 1 minute, maximum 7 days.
        /// </summary>
        public TimeSpan Expiry
        {
            get
            {
                return _Expiry;
            }
            set
            {
                long ticks = Math.Clamp(value.Ticks, TimeSpan.FromMinutes(1).Ticks, TimeSpan.FromDays(7).Ticks);
                _Expiry = TimeSpan.FromTicks(ticks);
            }
        }

        /// <summary>
        /// Number of keys remembered, including any that expired but were not yet removed.
        /// </summary>
        public int Count
        {
            get
            {
                lock (_Sync)
                {
                    return _Entries.Count;
                }
            }
        }

        #endregion

        #region Private-Members

        private readonly Dictionary<string, DateTime> _Entries = new Dictionary<string, DateTime>(StringComparer.Ordinal);
        private readonly object _Sync = new object();
        private int _Capacity = 1000;
        private TimeSpan _Expiry = TimeSpan.FromHours(6);

        #endregion

        #region Public-Methods

        /// <summary>
        /// Whether a key was refused and has not expired.
        /// </summary>
        /// <param name="key">Cache key; null is never refused.</param>
        /// <returns>True when capture should be skipped.</returns>
        public bool Contains(string? key)
        {
            if (String.IsNullOrEmpty(key)) return false;
            lock (_Sync)
            {
                return _Entries.TryGetValue(key, out DateTime added) && DateTime.UtcNow - added < _Expiry;
            }
        }

        /// <summary>
        /// Remember a key as too large, dropping expired entries and, when full, the oldest one.
        /// </summary>
        /// <param name="key">Cache key; null or empty is ignored.</param>
        public void Add(string? key)
        {
            if (String.IsNullOrEmpty(key)) return;
            lock (_Sync)
            {
                DateTime now = DateTime.UtcNow;
                foreach (string expired in _Entries.Where(e => now - e.Value >= _Expiry).Select(e => e.Key).ToList()) _Entries.Remove(expired);
                if (!_Entries.ContainsKey(key) && _Entries.Count >= _Capacity)
                {
                    string oldest = _Entries.OrderBy(e => e.Value).First().Key;
                    _Entries.Remove(oldest);
                }
                _Entries[key] = now;
            }
        }

        /// <summary>
        /// Forget a key, for example after the operator raised the artifact size limit.
        /// </summary>
        /// <param name="key">Cache key.</param>
        /// <returns>True when the key was remembered.</returns>
        public bool Remove(string? key)
        {
            if (String.IsNullOrEmpty(key)) return false;
            lock (_Sync)
            {
                return _Entries.Remove(key);
            }
        }

        #endregion
    }
}
