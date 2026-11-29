namespace Garrison.Worker.Execution
{
    using System;
    using System.IO;
    using System.Threading;
    using System.Threading.Tasks;
    using Garrison.Core.Enums;
    using Garrison.Core.Protocol;

    /// <summary>
    /// Chooses the executor for each run from its execution spec (plan D-033): Process specs go to the process
    /// executor, KubernetesJob specs to the Kubernetes Job executor. A KubernetesJob spec on a worker without that
    /// executor fails with outcome NoCapableWorker instead of silently running as a subprocess. Asset and file space
    /// downloads stream to a per-run staging directory under <see cref="StagingRoot"/>, removed when the executor
    /// returns. Thread-safe.
    /// </summary>
    public class RoutingRunExecutor : IRunExecutor
    {
        #region Public-Members

        /// <summary>
        /// Root of the per-run staging directories for downloaded asset and file space files. Defaults to the process
        /// executor's staging root (&lt;WorkRoot&gt;/.staging) when the process executor is a
        /// <see cref="ProcessRunExecutor"/>, otherwise to a garrison-staging directory under the system temporary
        /// directory. Never null.
        /// </summary>
        /// <exception cref="ArgumentNullException">Thrown when set to null.</exception>
        public string StagingRoot
        {
            get
            {
                return _StagingRoot;
            }
            set
            {
                if (String.IsNullOrEmpty(value)) throw new ArgumentNullException(nameof(StagingRoot));
                _StagingRoot = value;
            }
        }

        #endregion

        #region Private-Members

        private string _StagingRoot;

        private readonly IRunExecutor _Process;
        private readonly IRunExecutor? _KubernetesJob;
        private readonly IRunExecutor _Remote;

        #endregion

        #region Constructors-and-Factories

        /// <summary>
        /// Instantiate.
        /// </summary>
        /// <param name="process">Process executor.</param>
        /// <param name="kubernetesJob">Kubernetes Job executor, or null when the worker has none.</param>
        /// <param name="remote">Remote A2A/MCP executor; null uses the built-in implementation.</param>
        /// <exception cref="ArgumentNullException">Thrown when process is null.</exception>
        public RoutingRunExecutor(IRunExecutor process, IRunExecutor? kubernetesJob, IRunExecutor? remote = null)
        {
            _Process = process ?? throw new ArgumentNullException(nameof(process));
            _KubernetesJob = kubernetesJob;
            _Remote = remote ?? new RemoteRunExecutor();
            _StagingRoot = process is ProcessRunExecutor local ? local.StagingRoot : Path.Combine(Path.GetTempPath(), "garrison-staging");
        }

        #endregion

        #region Public-Methods

        /// <inheritdoc />
        public async Task<RunCompleteRequest> ExecuteAsync(RunAssignment assignment, IRunReporter reporter, CancellationToken token)
        {
            if (assignment == null) throw new ArgumentNullException(nameof(assignment));
            if (assignment.Spec != null && assignment.Spec.Executor == RunExecutorEnum.KubernetesJob && _KubernetesJob is IRunInputCheck check)
            {
                // A run pod receives its files inside its input; when the recorded sizes already show they cannot fit,
                // fail now rather than after downloading every file.
                string? refusal = check.CheckInput(assignment);
                if (refusal != null)
                {
                    RunCompleteRequest tooLarge = new RunCompleteRequest();
                    tooLarge.Status = RunStatusEnum.Failed;
                    tooLarge.Outcome = RunOutcomeEnum.PodFailed;
                    tooLarge.ErrorMessage = refusal;
                    tooLarge.CompletedUtc = DateTime.UtcNow;
                    return tooLarge;
                }
            }
            bool stages = assignment.Spec != null && (assignment.Spec.AssetFiles.Count > 0 || (assignment.Spec.FileSpace != null && assignment.Spec.FileSpace.Files.Count > 0));
            if (!stages) return await DispatchAsync(assignment, reporter, token).ConfigureAwait(false);
            string staging = StagedFiles.RunDirectory(_StagingRoot, assignment.RunId);
            try
            {
                return await StageAndDispatchAsync(assignment, staging, reporter, token).ConfigureAwait(false);
            }
            finally
            {
                // Every executor has copied or inlined the staged files by the time it returns.
                StagedFiles.TryDelete(staging);
            }
        }

        /// <inheritdoc />
        public void Release(RunAssignment assignment, bool succeeded)
        {
            if (assignment == null) throw new ArgumentNullException(nameof(assignment));
            RunExecutorEnum executor = assignment.Spec?.Executor ?? RunExecutorEnum.Process;
            if (executor == RunExecutorEnum.KubernetesJob) _KubernetesJob?.Release(assignment, succeeded);
            else if (executor == RunExecutorEnum.RemoteA2A || executor == RunExecutorEnum.RemoteMcp) _Remote.Release(assignment, succeeded);
            else _Process.Release(assignment, succeeded);
        }

        #endregion

        #region Private-Methods

        private async Task<RunCompleteRequest> StageAndDispatchAsync(RunAssignment assignment, string staging, IRunReporter reporter, CancellationToken token)
        {
            if (assignment.Spec != null && assignment.Spec.AssetFiles.Count > 0)
            {
                // AD2.4: assets are fetched and verified here, before either executor starts, so a tampered or missing
                // file never reaches the harness.
                string? failure = await AssetFetcher.MaterializeAsync(assignment.Spec, staging, token).ConfigureAwait(false);
                if (failure != null)
                {
                    RunCompleteRequest integrity = new RunCompleteRequest();
                    integrity.Status = RunStatusEnum.Failed;
                    integrity.Outcome = RunOutcomeEnum.AssetIntegrityFailed;
                    integrity.ErrorMessage = failure;
                    integrity.CompletedUtc = DateTime.UtcNow;
                    return integrity;
                }
            }
            if (assignment.Spec != null && assignment.Spec.FileSpace != null && assignment.Spec.FileSpace.Files.Count > 0)
            {
                // AD3.3: the conversation file space is synced in the same way, before either executor starts.
                string? failure = await FileSpaceSync.DownloadAsync(assignment.Spec, staging, token).ConfigureAwait(false);
                if (failure != null)
                {
                    RunCompleteRequest unavailable = new RunCompleteRequest();
                    unavailable.Status = RunStatusEnum.Failed;
                    unavailable.Outcome = RunOutcomeEnum.WorkspaceFailed;
                    unavailable.ErrorMessage = failure;
                    unavailable.CompletedUtc = DateTime.UtcNow;
                    return unavailable;
                }
            }
            return await DispatchAsync(assignment, reporter, token).ConfigureAwait(false);
        }

        private Task<RunCompleteRequest> DispatchAsync(RunAssignment assignment, IRunReporter reporter, CancellationToken token)
        {
            RunExecutorEnum executor = assignment.Spec?.Executor ?? RunExecutorEnum.Process;
            if (executor == RunExecutorEnum.Process && assignment.Spec != null && assignment.Spec.EgressRules.Count > 0)
            {
                // P11.15 (D-052), defense in depth: the control plane never leases an allowlisted run to Process, but if
                // one arrives, fail it rather than run it with the worker's unrestricted network.
                RunCompleteRequest refused = new RunCompleteRequest();
                refused.Status = RunStatusEnum.Failed;
                refused.Outcome = RunOutcomeEnum.NoCapableWorker;
                refused.ErrorMessage = "This run's deployment has an egress allowlist, which only the KubernetesJob executor enforces; the Process executor refused to run it so the allowlist is never bypassed.";
                refused.CompletedUtc = DateTime.UtcNow;
                return Task.FromResult(refused);
            }
            if (executor == RunExecutorEnum.RemoteA2A || executor == RunExecutorEnum.RemoteMcp) return _Remote.ExecuteAsync(assignment, reporter, token);
            if (executor == RunExecutorEnum.Process) return _Process.ExecuteAsync(assignment, reporter, token);
            if (executor == RunExecutorEnum.KubernetesJob && _KubernetesJob != null) return _KubernetesJob.ExecuteAsync(assignment, reporter, token);

            RunCompleteRequest complete = new RunCompleteRequest();
            complete.Status = RunStatusEnum.Failed;
            complete.Outcome = RunOutcomeEnum.NoCapableWorker;
            complete.ErrorMessage = "This worker has no " + executor + " executor; the run was leased to it by mistake. Enable Kubernetes.Enabled on workers that should run it.";
            complete.CompletedUtc = DateTime.UtcNow;
            return Task.FromResult(complete);
        }


        #endregion
    }
}
