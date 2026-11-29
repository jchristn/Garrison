namespace Garrison.Worker.Execution
{
    using System;

    /// <summary>
    /// One git mirror in a worker's cache, as the cache sweep sees it. Not thread-safe.
    /// </summary>
    internal class MirrorEntry
    {
        #region Public-Members

        /// <summary>
        /// Absolute path of the mirror directory.
        /// </summary>
        public string FullPath { get; set; } = String.Empty;

        /// <summary>
        /// When a run last refreshed or cloned from the mirror (the directory's last write time), UTC.
        /// </summary>
        public DateTime LastUsedUtc { get; set; } = DateTime.MinValue;

        /// <summary>
        /// Size of the mirror on disk in bytes. Zero when the sweep does not need sizes.
        /// </summary>
        public long Bytes { get; set; } = 0;

        #endregion
    }
}
