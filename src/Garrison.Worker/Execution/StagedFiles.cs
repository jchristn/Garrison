namespace Garrison.Worker.Execution
{
    using System;
    using System.IO;
    using System.Net.Http;
    using System.Security.Cryptography;
    using System.Threading;
    using System.Threading.Tasks;
    using Garrison.Core.Compilation;

    /// <summary>
    /// Worker-local staging for large run inputs and outputs (asset files, file space files, checkpoint and prepared
    /// workspace archives). Content streams between the network and owner-only files under the staging root, hashed
    /// incrementally and bounded while it streams, so one large run never holds whole blobs in worker memory. The
    /// staging root holds one directory per run, named after the run; a directory no live run owns is swept.
    /// Thread-safe.
    /// </summary>
    public static class StagedFiles
    {
        #region Public-Members

        /// <summary>
        /// Copy buffer size in bytes. Default 81920.
        /// </summary>
        public static readonly int BufferBytes = 81920;

        #endregion

        #region Public-Methods

        /// <summary>
        /// The staging directory of one run: &lt;stagingRoot&gt;/&lt;runId&gt;. Not created.
        /// </summary>
        /// <param name="stagingRoot">Staging root.</param>
        /// <param name="runId">Run identifier.</param>
        /// <returns>Absolute path.</returns>
        /// <exception cref="ArgumentNullException">Thrown when stagingRoot is null.</exception>
        /// <exception cref="ArgumentException">Thrown when the run identifier contains path characters.</exception>
        public static string RunDirectory(string stagingRoot, string runId)
        {
            if (stagingRoot == null) throw new ArgumentNullException(nameof(stagingRoot));
            CheckRunId(runId);
            return Path.Combine(Path.GetFullPath(stagingRoot), runId);
        }

        /// <summary>
        /// A new unique file path in a directory, creating the directory with owner-only permissions. The file is not
        /// created.
        /// </summary>
        /// <param name="directory">Directory.</param>
        /// <param name="prefix">File name prefix, for example the run identifier followed by a dot and a purpose.</param>
        /// <param name="extension">Extension including the dot, for example .zip.</param>
        /// <returns>Absolute path.</returns>
        /// <exception cref="ArgumentNullException">Thrown when an argument is null.</exception>
        public static string NewPath(string directory, string prefix, string extension)
        {
            if (directory == null) throw new ArgumentNullException(nameof(directory));
            if (prefix == null) throw new ArgumentNullException(nameof(prefix));
            if (extension == null) throw new ArgumentNullException(nameof(extension));
            CreateDirectory(directory);
            return Path.Combine(Path.GetFullPath(directory), prefix + Guid.NewGuid().ToString("N") + extension);
        }

        /// <summary>
        /// Create a directory with owner-only Unix permissions.
        /// </summary>
        /// <param name="directory">Directory.</param>
        /// <exception cref="ArgumentNullException">Thrown when directory is null.</exception>
        public static void CreateDirectory(string directory)
        {
            if (directory == null) throw new ArgumentNullException(nameof(directory));
            if (OperatingSystem.IsWindows()) Directory.CreateDirectory(directory);
            else Directory.CreateDirectory(directory, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
        }

        /// <summary>
        /// Open a new owner-only file for writing. Fails when the path exists.
        /// </summary>
        /// <param name="path">File path.</param>
        /// <returns>Write stream.</returns>
        /// <exception cref="ArgumentNullException">Thrown when path is null.</exception>
        /// <exception cref="IOException">Thrown when the file exists or cannot be created.</exception>
        public static FileStream Create(string path)
        {
            if (path == null) throw new ArgumentNullException(nameof(path));
            FileStreamOptions options = new FileStreamOptions();
            options.Mode = FileMode.CreateNew;
            options.Access = FileAccess.ReadWrite;
            options.Share = FileShare.None;
            options.Options = FileOptions.Asynchronous;
            options.BufferSize = 16384;
            if (!OperatingSystem.IsWindows()) options.UnixCreateMode = UnixFileMode.UserRead | UnixFileMode.UserWrite;
            return new FileStream(path, options);
        }

        /// <summary>
        /// Stream a URL into a new file, hashing it as it arrives and stopping at the limit. A partial file is deleted
        /// when the download fails.
        /// </summary>
        /// <param name="client">HTTP client.</param>
        /// <param name="url">Download URL.</param>
        /// <param name="destination">New file path; must not exist.</param>
        /// <param name="maxBytes">Most bytes accepted. Minimum 0.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>The downloaded file with its length and SHA-256.</returns>
        /// <exception cref="ArgumentNullException">Thrown when an argument is null.</exception>
        /// <exception cref="HttpRequestException">Thrown when the response is not a success; StatusCode carries the code.</exception>
        /// <exception cref="TransferLimitExceededException">Thrown when the declared or streamed length passes maxBytes.</exception>
        public static async Task<StagedDownload> DownloadAsync(HttpClient client, string url, string destination, long maxBytes, CancellationToken token)
        {
            if (client == null) throw new ArgumentNullException(nameof(client));
            if (url == null) throw new ArgumentNullException(nameof(url));
            if (destination == null) throw new ArgumentNullException(nameof(destination));
            long limit = Math.Max(0, maxBytes);
            using (HttpResponseMessage response = await client.GetAsync(url, HttpCompletionOption.ResponseHeadersRead, token).ConfigureAwait(false))
            {
                if (!response.IsSuccessStatusCode) throw new HttpRequestException("The download answered HTTP " + (int)response.StatusCode + ".", null, response.StatusCode);
                if (response.Content.Headers.ContentLength > limit) throw new TransferLimitExceededException("The download declares " + response.Content.Headers.ContentLength + " bytes, over the limit of " + limit + " bytes.", limit);
                try
                {
                    using (Stream source = await response.Content.ReadAsStreamAsync(token).ConfigureAwait(false))
                    using (FileStream output = Create(destination))
                    using (IncrementalHash hash = IncrementalHash.CreateHash(HashAlgorithmName.SHA256))
                    {
                        byte[] buffer = new byte[BufferBytes];
                        long total = 0;
                        while (true)
                        {
                            int read = await source.ReadAsync(buffer, token).ConfigureAwait(false);
                            if (read == 0) break;
                            total += read;
                            if (total > limit) throw new TransferLimitExceededException("The download passed the limit of " + limit + " bytes.", limit);
                            hash.AppendData(buffer, 0, read);
                            await output.WriteAsync(buffer.AsMemory(0, read), token).ConfigureAwait(false);
                        }
                        await output.FlushAsync(token).ConfigureAwait(false);
                        StagedDownload result = new StagedDownload();
                        result.Path = destination;
                        result.Length = total;
                        result.Sha256 = Convert.ToHexString(hash.GetHashAndReset()).ToLowerInvariant();
                        return result;
                    }
                }
                catch (Exception)
                {
                    TryDelete(destination);
                    throw;
                }
            }
        }

        /// <summary>
        /// Lowercase hexadecimal SHA-256 of a stream read to its end in chunks.
        /// </summary>
        /// <param name="source">Readable stream.</param>
        /// <param name="maxBytes">Most bytes read before the stream is refused. Minimum 0.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>Hash.</returns>
        /// <exception cref="ArgumentNullException">Thrown when source is null.</exception>
        /// <exception cref="TransferLimitExceededException">Thrown when the stream holds more than maxBytes.</exception>
        public static async Task<string> Sha256Async(Stream source, long maxBytes, CancellationToken token)
        {
            if (source == null) throw new ArgumentNullException(nameof(source));
            long limit = Math.Max(0, maxBytes);
            using (IncrementalHash hash = IncrementalHash.CreateHash(HashAlgorithmName.SHA256))
            {
                byte[] buffer = new byte[BufferBytes];
                long total = 0;
                while (true)
                {
                    int read = await source.ReadAsync(buffer, token).ConfigureAwait(false);
                    if (read == 0) break;
                    total += read;
                    if (total > limit) throw new TransferLimitExceededException("The file passed the limit of " + limit + " bytes.", limit);
                    hash.AppendData(buffer, 0, read);
                }
                return Convert.ToHexString(hash.GetHashAndReset()).ToLowerInvariant();
            }
        }

        /// <summary>
        /// Turn every staged file of a spec back into inline base64 content, for an executor that ships the spec to
        /// another process (the Kubernetes run pod envelope). Clears each file's local path.
        /// </summary>
        /// <param name="spec">Execution spec; changed in place.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>Task.</returns>
        /// <exception cref="ArgumentNullException">Thrown when spec is null.</exception>
        public static async Task InlineAsync(ExecutionSpec spec, CancellationToken token)
        {
            if (spec == null) throw new ArgumentNullException(nameof(spec));
            foreach (ExecutionFile file in spec.Files)
            {
                token.ThrowIfCancellationRequested();
                if (String.IsNullOrEmpty(file.LocalPath)) continue;
                byte[] content = await File.ReadAllBytesAsync(file.LocalPath, token).ConfigureAwait(false);
                file.ContentBase64 = Convert.ToBase64String(content);
                file.LocalPath = null;
            }
        }

        /// <summary>
        /// Delete a file or directory, ignoring a missing path and reporting nothing on failure.
        /// </summary>
        /// <param name="path">Path, or null.</param>
        /// <returns>True when nothing is left at the path.</returns>
        public static bool TryDelete(string? path)
        {
            if (String.IsNullOrEmpty(path)) return true;
            try
            {
                if (Directory.Exists(path) && !SafePaths.IsLink(path)) Directory.Delete(path, true);
                else if (File.Exists(path) || SafePaths.IsLink(path)) File.Delete(path);
                return true;
            }
            catch (Exception e) when (e is IOException || e is UnauthorizedAccessException)
            {
                return false;
            }
        }

        #endregion

        #region Private-Methods

        private static void CheckRunId(string runId)
        {
            if (String.IsNullOrEmpty(runId) || runId.IndexOfAny(Path.GetInvalidFileNameChars()) >= 0 || runId.Contains("..", StringComparison.Ordinal))
            {
                throw new ArgumentException("Run identifier '" + runId + "' is not a safe staging name.", nameof(runId));
            }
        }

        #endregion
    }
}
