namespace Garrison.Worker.Execution
{
    using System;

    /// <summary>
    /// A file the worker downloaded to local disk while hashing it, so the content never sits whole in memory.
    /// </summary>
    public class StagedDownload
    {
        /// <summary>
        /// Absolute path of the downloaded file.
        /// </summary>
        public string Path { get; set; } = String.Empty;

        /// <summary>
        /// Bytes written.
        /// </summary>
        public long Length { get; set; } = 0;

        /// <summary>
        /// Lowercase hexadecimal SHA-256 of the bytes written.
        /// </summary>
        public string Sha256 { get; set; } = String.Empty;
    }
}
