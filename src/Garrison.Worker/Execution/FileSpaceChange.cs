namespace Garrison.Worker.Execution
{
    using System;

    /// <summary>
    /// A new or changed file under the file space mount path after a run (AD3.3). It names the file on disk rather than
    /// holding its bytes, so a run that changes many large files never holds them all in worker memory; the write-back
    /// reads and uploads them one at a time.
    /// </summary>
    public class FileSpaceChange
    {
        /// <summary>
        /// Path relative to the mount path.
        /// </summary>
        public string Path { get; set; } = String.Empty;

        /// <summary>
        /// Version the run started from, 0 for a new file.
        /// </summary>
        public int BaseVersion { get; set; } = 0;

        /// <summary>
        /// Absolute mount path directory the file was found under. The write-back refuses a file that no longer resolves
        /// inside it.
        /// </summary>
        public string Root { get; set; } = String.Empty;

        /// <summary>
        /// Absolute path of the file.
        /// </summary>
        public string FullPath { get; set; } = String.Empty;

        /// <summary>
        /// Length in bytes when the change was found.
        /// </summary>
        public long Length { get; set; } = 0;

        /// <summary>
        /// Lowercase hexadecimal SHA-256 when the change was found.
        /// </summary>
        public string Sha256 { get; set; } = String.Empty;
    }
}
