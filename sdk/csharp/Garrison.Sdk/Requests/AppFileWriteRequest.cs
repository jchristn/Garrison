namespace Garrison.Sdk.Requests
{
    using System;

    /// <summary>
    /// Body of an app gateway text file save: the path, the whole new text, and the version it was read from. Not thread-safe.
    /// </summary>
    public class AppFileWriteRequest
    {
        /// <summary>
        /// Path inside the conversation's file space. Never null.
        /// </summary>
        public string Path
        {
            get
            {
                return _Path;
            }
            set
            {
                _Path = value ?? String.Empty;
            }
        }

        /// <summary>
        /// The whole new content as text. Never null; an empty string empties the file.
        /// </summary>
        public string Content
        {
            get
            {
                return _Content;
            }
            set
            {
                _Content = value ?? String.Empty;
            }
        }

        /// <summary>
        /// The version the text was read from (0 for a new file). When the file changed since, the server answers 409
        /// FileChanged and writes nothing. Null overwrites.
        /// </summary>
        public int? BaseVersion { get; set; } = null;

        private string _Path = String.Empty;
        private string _Content = String.Empty;
    }
}
