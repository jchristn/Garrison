namespace Garrison.Worker.Execution
{
    using System;
    using Garrison.Core.Protocol;

    /// <summary>
    /// An executor that can tell, before the worker downloads a run's asset and file space files, that the run's input
    /// cannot reach the harness (for example a KubernetesJob run whose files are too large for the run pod's input).
    /// <see cref="RoutingRunExecutor"/> asks it first, so such a run fails at once instead of after the downloads.
    /// </summary>
    public interface IRunInputCheck
    {
        /// <summary>
        /// Check the run's input before any file is downloaded.
        /// </summary>
        /// <param name="assignment">Leased run, with download URLs still in its spec.</param>
        /// <returns>Null when the run may proceed, or a message saying why it cannot; the run then fails with outcome
        /// PodFailed and nothing is downloaded.</returns>
        /// <exception cref="ArgumentNullException">Thrown when assignment is null.</exception>
        string? CheckInput(RunAssignment assignment);
    }
}
