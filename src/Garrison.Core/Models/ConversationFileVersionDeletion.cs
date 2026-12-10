namespace Garrison.Core.Models
{
    using System;
    using System.Collections.Generic;

    /// <summary>
    /// The outcome of deleting older versions of a conversation file (AD3). The current version is never among them.
    /// </summary>
    public class ConversationFileVersionDeletion
    {
        #region Public-Members

        /// <summary>
        /// Path of the file.
        /// </summary>
        public string Path { get; set; } = String.Empty;

        /// <summary>
        /// Version numbers deleted, ascending.
        /// </summary>
        public List<int> Deleted
        {
            get
            {
                return _Deleted;
            }
            set
            {
                _Deleted = value ?? new List<int>();
            }
        }

        /// <summary>
        /// Version numbers asked for that did not exist (already deleted or never written), ascending.
        /// </summary>
        public List<int> Missing
        {
            get
            {
                return _Missing;
            }
            set
            {
                _Missing = value ?? new List<int>();
            }
        }

        /// <summary>
        /// The current version, which is kept.
        /// </summary>
        public int CurrentVersion { get; set; } = 0;

        /// <summary>
        /// Versions kept after the deletion, the current one included.
        /// </summary>
        public int VersionCount { get; set; } = 0;

        /// <summary>
        /// Bytes of stored content released: content still used by another version in the space is kept and not counted.
        /// </summary>
        public long FreedBytes { get; set; } = 0;

        /// <summary>
        /// Storage keys whose content no version in the space uses any more. The service removes them from an external
        /// artifact store; content held in the database is removed in the same transaction as the versions.
        /// </summary>
        public List<string> ReleasedStorageKeys
        {
            get
            {
                return _ReleasedStorageKeys;
            }
            set
            {
                _ReleasedStorageKeys = value ?? new List<string>();
            }
        }

        #endregion

        #region Private-Members

        private List<int> _Deleted = new List<int>();
        private List<int> _Missing = new List<int>();
        private List<string> _ReleasedStorageKeys = new List<string>();

        #endregion
    }
}
