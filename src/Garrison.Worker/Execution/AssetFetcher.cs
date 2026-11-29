namespace Garrison.Worker.Execution
{
    using System;
    using System.Collections.Generic;
    using System.Net.Http;
    using System.Threading;
    using System.Threading.Tasks;
    using Garrison.Core.Compilation;
    using Garrison.Core.Enums;

    /// <summary>
    /// Downloads a run's agent asset files before launch (AD2.4), checks each against its SHA-256, and turns them into
    /// workspace files of the spec, so both the Process and the KubernetesJob executor write them like any other file.
    /// Files stream to the run's staging directory and are referenced by path; the KubernetesJob executor inlines them
    /// into the pod envelope. Download URLs are removed from the spec afterwards, so a run pod receives bytes and never a
    /// URL or a credential (D-033). Thread-safe.
    /// </summary>
    public static class AssetFetcher
    {
        #region Public-Members

        /// <summary>
        /// Most bytes of one asset file the worker accepts. Default 268435456 (256 MiB), the server's upper bound.
        /// </summary>
        public static readonly long MaxFileBytes = 268435456L;

        #endregion

        #region Public-Methods

        /// <summary>
        /// Download and verify every asset file and add it to the spec's workspace files. Each file streams to a new file
        /// in the staging directory, hashed and bounded by <see cref="MaxFileBytes"/> as it arrives, and the spec refers to
        /// the staged file by path, so no asset sits whole in worker memory. The caller deletes the staging directory once
        /// the run's executor is done with the spec.
        /// </summary>
        /// <param name="spec">Execution spec; changed in place.</param>
        /// <param name="stagingDirectory">Worker-owned directory for this run's staged files; created when needed.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>Null on success, or a message naming the file that failed.</returns>
        /// <exception cref="ArgumentNullException">Thrown when spec or stagingDirectory is null.</exception>
        public static async Task<string?> MaterializeAsync(ExecutionSpec spec, string stagingDirectory, CancellationToken token)
        {
            if (spec == null) throw new ArgumentNullException(nameof(spec));
            if (stagingDirectory == null) throw new ArgumentNullException(nameof(stagingDirectory));
            if (spec.AssetFiles.Count == 0) return null;
            List<ExecutionFile> files = new List<ExecutionFile>();
            using (HttpClient client = new HttpClient { Timeout = TimeSpan.FromSeconds(Math.Max(30, spec.Artifacts?.TimeoutSeconds ?? 30)) })
            {
                foreach (ExecutionAssetFile asset in spec.AssetFiles)
                {
                    token.ThrowIfCancellationRequested();
                    if (String.IsNullOrEmpty(asset.DownloadUrl)) return "Asset file " + asset.Path + " of " + asset.AssetName + " has no download URL.";
                    StagedDownload staged;
                    try
                    {
                        string destination = StagedFiles.NewPath(stagingDirectory, "asset-", ".bin");
                        staged = await StagedFiles.DownloadAsync(client, asset.DownloadUrl, destination, MaxFileBytes, token).ConfigureAwait(false);
                    }
                    catch (HttpRequestException e) when (e.StatusCode.HasValue)
                    {
                        return "Asset file " + asset.Path + " of " + asset.AssetName + " could not be downloaded (HTTP " + (int)e.StatusCode.Value + ").";
                    }
                    catch (HttpRequestException e)
                    {
                        return "Asset file " + asset.Path + " of " + asset.AssetName + " could not be downloaded: " + e.Message;
                    }
                    catch (TransferLimitExceededException)
                    {
                        return "Asset file " + asset.Path + " of " + asset.AssetName + " is larger than the worker accepts.";
                    }
                    if (!String.Equals(staged.Sha256, asset.Sha256, StringComparison.Ordinal))
                    {
                        StagedFiles.TryDelete(staged.Path);
                        return "Asset file " + asset.Path + " of " + asset.AssetName + " version " + asset.Version + " does not match its recorded SHA-256.";
                    }
                    ExecutionFile file = new ExecutionFile();
                    file.BaseDirectory = FileBaseDirectoryEnum.Workspace;
                    file.Path = asset.Path;
                    file.LocalPath = staged.Path;
                    files.Add(file);
                }
            }
            spec.Files.AddRange(files);
            foreach (ExecutionAssetFile asset in spec.AssetFiles) asset.DownloadUrl = null;
            return null;
        }

        #endregion
    }
}
