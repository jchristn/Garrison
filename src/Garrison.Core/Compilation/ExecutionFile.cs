namespace Garrison.Core.Compilation
{
    using System;
    using System.Collections.Generic;
    using System.Text.Json.Serialization;
    using Garrison.Core.Enums;

    /// <summary>
    /// Resolved file materialized before launch.
    /// </summary>
    public class ExecutionFile
    {
        /// <summary>
        /// Base directory.
        /// </summary>
        public FileBaseDirectoryEnum BaseDirectory { get; set; } = FileBaseDirectoryEnum.Config;

        /// <summary>
        /// Path relative to the base directory. Must not escape it.
        /// </summary>
        public string Path { get; set; } = String.Empty;

        /// <summary>
        /// Content.
        /// </summary>
        public string Content { get; set; } = String.Empty;

        /// <summary>
        /// Binary content as base64 (AD2.4, asset files). When set, it is written instead of <see cref="Content"/> and
        /// placeholders are not resolved in it.
        /// </summary>
        public string? ContentBase64 { get; set; } = null;

        /// <summary>
        /// Worker-local file that holds the content, set by the worker after it streams a large download (an asset or
        /// file space file) to disk. When set, it is copied into place instead of <see cref="ContentBase64"/> and
        /// <see cref="Content"/>, so the bytes never sit in worker memory. Never serialized: an executor that ships the
        /// spec elsewhere inlines the file first. Null by default.
        /// </summary>
        [JsonIgnore]
        public string? LocalPath { get; set; } = null;

        /// <summary>
        /// Optional octal mode, for example 600.
        /// </summary>
        public string? Mode { get; set; } = null;

        /// <summary>
        /// Whether the content is secret.
        /// </summary>
        public bool IsSecret { get; set; } = false;
    }
}
