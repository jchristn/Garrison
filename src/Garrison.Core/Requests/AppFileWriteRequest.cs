namespace Garrison.Core.Requests
{
    using System;

    /// <summary>
    /// Save a text file of a conversation from the app chat (PUT /v1.0/apps/{slug}/conversations/{id}/files/content).
    /// Only text files can be written this way: Markdown, plain text, JSON, YAML, CSV, source code, and the like.
    /// </summary>
    public class AppFileWriteRequest
    {
        /// <summary>
        /// Path inside the conversation's file space, relative with forward slashes. Required.
        /// </summary>
        public string Path { get; set; } = String.Empty;

        /// <summary>
        /// The whole new content as text, stored as UTF-8. Required; an empty string empties the file.
        /// </summary>
        public string? Content { get; set; } = null;

        /// <summary>
        /// The version the editor started from (0 for a new file). When the file's current version differs, nothing is
        /// written and the answer is 409 FileChanged. Null overwrites whatever is there.
        /// </summary>
        public int? BaseVersion { get; set; } = null;
    }
}
