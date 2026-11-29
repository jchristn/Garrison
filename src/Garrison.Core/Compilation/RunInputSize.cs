namespace Garrison.Core.Compilation
{
    using System;
    using System.Globalization;
    using System.Text;
    using Garrison.Core.Enums;

    /// <summary>
    /// Lower bounds on how many bytes a run's files add to the input a KubernetesJob run pod receives. The worker
    /// embeds asset and file space files in the run pod's input as base64, so the files' recorded sizes tell, before
    /// anything is downloaded, whether that input can fit a Kubernetes Secret (cold Jobs) or the warm pod stdin limit.
    /// The bounds never overestimate: JSON escaping and the rest of the envelope only add to them. Thread-safe.
    /// </summary>
    public static class RunInputSize
    {
        #region Public-Members

        /// <summary>
        /// Most bytes of input a cold KubernetesJob run pod can receive: its spec Secret, which Kubernetes limits to
        /// 1 MiB. The worker keeps a margin for the Secret's own metadata. Default 1000000. This is the value the control
        /// plane uses for runs that require a cold pod; the worker's own limit is Kubernetes.MaxSecretSpecBytes.
        /// </summary>
        public static readonly long ColdSecretBytes = 1000000L;

        #endregion

        #region Public-Methods

        /// <summary>
        /// Length of the base64 text of a file of the given size.
        /// </summary>
        /// <param name="sizeBytes">File size in bytes; negative counts as 0.</param>
        /// <returns>Base64 length in characters (bytes, since base64 is ASCII).</returns>
        public static long Base64Length(long sizeBytes)
        {
            if (sizeBytes <= 0) return 0;
            return ((sizeBytes + 2) / 3) * 4;
        }

        /// <summary>
        /// Bytes the files still to be downloaded (asset files and file space files that carry a download URL) will
        /// add to the spec once the worker embeds them as base64.
        /// </summary>
        /// <param name="spec">Execution spec.</param>
        /// <returns>Bytes; 0 when nothing is pending.</returns>
        /// <exception cref="ArgumentNullException">Thrown when spec is null.</exception>
        public static long PendingDownloadBytes(ExecutionSpec spec)
        {
            if (spec == null) throw new ArgumentNullException(nameof(spec));
            long total = 0;
            foreach (ExecutionAssetFile asset in spec.AssetFiles)
            {
                if (!String.IsNullOrEmpty(asset.DownloadUrl)) total += Base64Length(asset.SizeBytes);
            }
            if (spec.FileSpace != null)
            {
                foreach (ExecutionFileSpaceFile file in spec.FileSpace.Files)
                {
                    if (!String.IsNullOrEmpty(file.DownloadUrl)) total += Base64Length(file.SizeBytes);
                }
            }
            return total;
        }

        /// <summary>
        /// UTF-8 bytes of the download URLs still in the spec. The worker clears them once the files are embedded, so
        /// they leave the serialized spec as the files enter it.
        /// </summary>
        /// <param name="spec">Execution spec.</param>
        /// <returns>Bytes.</returns>
        /// <exception cref="ArgumentNullException">Thrown when spec is null.</exception>
        public static long PendingUrlBytes(ExecutionSpec spec)
        {
            if (spec == null) throw new ArgumentNullException(nameof(spec));
            long total = 0;
            foreach (ExecutionAssetFile asset in spec.AssetFiles)
            {
                if (!String.IsNullOrEmpty(asset.DownloadUrl)) total += Encoding.UTF8.GetByteCount(asset.DownloadUrl);
            }
            if (spec.FileSpace != null)
            {
                foreach (ExecutionFileSpaceFile file in spec.FileSpace.Files)
                {
                    if (!String.IsNullOrEmpty(file.DownloadUrl)) total += Encoding.UTF8.GetByteCount(file.DownloadUrl);
                }
            }
            return total;
        }

        /// <summary>
        /// Bytes of the files the spec already carries inline (rendered harness files, eval case text files, and files
        /// already downloaded), as they appear in the spec.
        /// </summary>
        /// <param name="spec">Execution spec.</param>
        /// <returns>Bytes.</returns>
        /// <exception cref="ArgumentNullException">Thrown when spec is null.</exception>
        public static long InlineFileBytes(ExecutionSpec spec)
        {
            if (spec == null) throw new ArgumentNullException(nameof(spec));
            long total = 0;
            foreach (ExecutionFile file in spec.Files)
            {
                if (file.ContentBase64 != null) total += file.ContentBase64.Length;
                else if (!String.IsNullOrEmpty(file.Content)) total += Encoding.UTF8.GetByteCount(file.Content);
            }
            return total;
        }

        /// <summary>
        /// Lower bound on the file bytes of the run pod input: inline files plus pending downloads.
        /// </summary>
        /// <param name="spec">Execution spec.</param>
        /// <returns>Bytes.</returns>
        /// <exception cref="ArgumentNullException">Thrown when spec is null.</exception>
        public static long MinimumFileBytes(ExecutionSpec spec)
        {
            return InlineFileBytes(spec) + PendingDownloadBytes(spec);
        }

        /// <summary>
        /// Refuse a KubernetesJob run whose files cannot fit the run pod's input, before any worker downloads them. Runs
        /// of other executors, and runs that fit, pass. The limit is <paramref name="maxBytes"/>, or
        /// <see cref="ColdSecretBytes"/> when the run requires a cold pod.
        /// </summary>
        /// <param name="spec">Execution spec, with download URLs applied.</param>
        /// <param name="maxBytes">Most file bytes a KubernetesJob run may carry (Assets.MaxKubernetesJobInputBytes).</param>
        /// <exception cref="ArgumentNullException">Thrown when spec is null.</exception>
        /// <exception cref="CompilationException">Thrown with code RunInputTooLarge when the files exceed the limit.</exception>
        public static void CheckKubernetesJob(ExecutionSpec spec, long maxBytes)
        {
            if (spec == null) throw new ArgumentNullException(nameof(spec));
            if (spec.Executor != RunExecutorEnum.KubernetesJob) return;
            bool cold = spec.RequiredCapabilities?.ColdStartClass == ExecutorColdStartEnum.Cold;
            long limit = cold ? Math.Min(maxBytes, ColdSecretBytes) : maxBytes;
            long bytes = MinimumFileBytes(spec);
            if (bytes <= limit) return;
            string setting = cold ? "a cold pod's spec Secret, which Kubernetes limits to about 1 MB" : "Assets.MaxKubernetesJobInputBytes (" + Describe(limit) + ")";
            throw new CompilationException("RunInputTooLarge", "This KubernetesJob run carries at least " + Describe(bytes) + " of files (asset, file space, eval case, and harness files, as the base64 a run pod receives), more than "
                + setting + ". Reduce the files the agent's assets or the conversation's file space hold, or run the deployment with the Process executor.");
        }

        /// <summary>
        /// A size in bytes for a message, such as "1.4 MB" or "980 KB" (decimal units, as Kubernetes documents its
        /// Secret limit).
        /// </summary>
        /// <param name="bytes">Bytes.</param>
        /// <returns>Text.</returns>
        public static string Describe(long bytes)
        {
            if (bytes >= 1000000) return (bytes / 1000000.0).ToString("0.0", CultureInfo.InvariantCulture) + " MB";
            if (bytes >= 1000) return (bytes / 1000).ToString(CultureInfo.InvariantCulture) + " KB";
            return bytes.ToString(CultureInfo.InvariantCulture) + " bytes";
        }

        #endregion
    }
}
