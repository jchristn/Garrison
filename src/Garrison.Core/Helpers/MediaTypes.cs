namespace Garrison.Core.Helpers
{
    using System;
    using System.Collections.Generic;
    using System.IO;

    /// <summary>
    /// Media type guesses from file extensions, for asset and file space uploads that do not give one (AD2, AD3).
    /// Stateless and thread-safe.
    /// </summary>
    public static class MediaTypes
    {
        #region Private-Members

        private static readonly HashSet<string> _EditableExtensions = new HashSet<string>(StringComparer.Ordinal)
        {
            "md", "markdown", "mdx", "json", "jsonl", "ndjson", "geojson", "txt", "text", "log", "csv", "tsv", "yaml", "yml",
            "toml", "ini", "cfg", "conf", "env", "xml", "html", "htm", "css", "scss", "js", "mjs", "cjs", "jsx", "ts", "tsx",
            "py", "rb", "go", "rs", "java", "kt", "cs", "c", "h", "cpp", "hpp", "swift", "php", "sh", "bash", "zsh", "ps1",
            "bat", "sql", "graphql", "proto", "tex", "bib", "rst", "adoc", "srt", "vtt", "diff", "patch"
        };

        private static readonly HashSet<string> _BinaryExtensions = new HashSet<string>(StringComparer.Ordinal)
        {
            "pdf", "doc", "docx", "dotx", "xls", "xlsx", "ppt", "pptx", "odt", "ods", "odp", "rtf", "svg", "png", "jpg", "jpeg",
            "gif", "webp", "zip", "gz", "tgz", "tar", "7z", "rar", "exe", "dll", "so", "bin"
        };

        #endregion

        #region Public-Methods

        /// <summary>
        /// Guess a media type from a path's extension.
        /// </summary>
        /// <param name="path">Path.</param>
        /// <returns>Media type; application/octet-stream when the extension is unknown.</returns>
        public static string ForPath(string? path)
        {
            string extension = Path.GetExtension(path ?? String.Empty).ToLowerInvariant();
            switch (extension)
            {
                case ".md": return "text/markdown";
                case ".txt": return "text/plain";
                case ".json": return "application/json";
                case ".yaml":
                case ".yml": return "application/yaml";
                case ".html": return "text/html";
                case ".csv": return "text/csv";
                case ".py": return "text/x-python";
                case ".sh": return "text/x-shellscript";
                case ".docx": return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
                case ".dotx": return "application/vnd.openxmlformats-officedocument.wordprocessingml.template";
                case ".pdf": return "application/pdf";
                case ".png": return "image/png";
                case ".jpg":
                case ".jpeg": return "image/jpeg";
                default: return "application/octet-stream";
            }
        }

        /// <summary>
        /// Whether a media type is text that can be shown as a preview.
        /// </summary>
        /// <param name="mediaType">Media type.</param>
        /// <returns>True for text/*, JSON, and YAML.</returns>
        public static bool IsText(string? mediaType)
        {
            if (String.IsNullOrEmpty(mediaType)) return false;
            return mediaType.StartsWith("text/", StringComparison.OrdinalIgnoreCase) || mediaType == "application/json" || mediaType == "application/yaml";
        }

        /// <summary>
        /// Whether a file can be edited as text in the app chat: its media type is text, JSON, or YAML, or its
        /// extension names a text format (Markdown, CSV, logs, configuration, source code). Word, PDF, images, archives,
        /// and anything else are not.
        /// </summary>
        /// <param name="path">Path.</param>
        /// <param name="mediaType">Stored media type, or null.</param>
        /// <returns>True when the file may be edited as text.</returns>
        public static bool IsEditableText(string? path, string? mediaType)
        {
            string extension = Path.GetExtension(path ?? String.Empty).TrimStart('.').ToLowerInvariant();
            if (_EditableExtensions.Contains(extension)) return true;
            if (String.IsNullOrEmpty(extension) || _BinaryExtensions.Contains(extension)) return false;
            return IsText(mediaType) || IsText(ForPath(path));
        }

        #endregion
    }
}
