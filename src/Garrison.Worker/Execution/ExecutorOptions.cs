namespace Garrison.Worker.Execution
{
    using System;
    using System.Collections.Generic;

    /// <summary>
    /// Options for <see cref="ProcessRunExecutor"/>.
    /// </summary>
    public class ExecutorOptions
    {
        #region Public-Members

        /// <summary>Optional private git mirror cache directory. Null disables caching.</summary>
        public string? GitCacheRoot { get; set; } = null;

        /// <summary>
        /// Seconds after a git mirror refresh during which clones skip refreshing it again. Minimum 0, maximum 3600,
        /// default 60; 0 refreshes before every clone. See <see cref="WorkspacePreparer.GitCacheRefreshSeconds"/>.
        /// </summary>
        public int GitCacheRefreshSeconds
        {
            get
            {
                return _GitCacheRefreshSeconds;
            }
            set
            {
                _GitCacheRefreshSeconds = Math.Clamp(value, 0, 3600);
            }
        }

        /// <summary>
        /// Seconds a repository skips the mirror cache after its mirror failed. Minimum 0, maximum 86400, default 1800; 0
        /// retries on every run. See <see cref="WorkspacePreparer.GitCacheFailureBackoffSeconds"/>.
        /// </summary>
        public int GitCacheFailureBackoffSeconds
        {
            get
            {
                return _GitCacheFailureBackoffSeconds;
            }
            set
            {
                _GitCacheFailureBackoffSeconds = Math.Clamp(value, 0, 86400);
            }
        }

        /// <summary>
        /// Timeout in seconds for creating or refreshing a git mirror. Minimum 10, maximum 7200, default 600.
        /// </summary>
        public int GitCacheTimeoutSeconds
        {
            get
            {
                return _GitCacheTimeoutSeconds;
            }
            set
            {
                _GitCacheTimeoutSeconds = Math.Clamp(value, 10, 7200);
            }
        }

        /// <summary>Worker-owned Mux configuration directory. Null uses the worker environment or ~/.mux; never supplied by a run.</summary>
        public string? MuxConfigDirectory { get; set; } = null;

        /// <summary>Root directory for per-run directories.</summary>
        public string WorkRoot { get; set; } = "workspaces";

        /// <summary>
        /// Variables copied from the worker environment into every harness process.
        /// </summary>
        public List<string> EnvironmentAllowlist { get; set; } = new List<string> { "PATH", "LANG", "TZ", "DOTNET_ROOT" };

        /// <summary>
        /// MCP pre-flight timeout per server in milliseconds. Minimum 1000, maximum 300000, default 20000.
        /// </summary>
        public int McpPreflightTimeoutMs
        {
            get
            {
                return _McpPreflightTimeoutMs;
            }
            set
            {
                _McpPreflightTimeoutMs = Math.Clamp(value, 1000, 300000);
            }
        }

        #endregion

        #region Private-Members

        private int _McpPreflightTimeoutMs = 20000;
        private int _GitCacheRefreshSeconds = 60;
        private int _GitCacheFailureBackoffSeconds = 1800;
        private int _GitCacheTimeoutSeconds = 600;

        #endregion
    }
}
