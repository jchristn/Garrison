namespace Garrison.Worker.Execution
{
    using System;
    using System.Collections.Concurrent;
    using System.Collections.Generic;
    using System.IO;
    using System.Runtime.InteropServices;
    using System.Security.Cryptography;
    using System.Text;
    using System.Threading;
    using System.Threading.Tasks;
    using Garrison.Core.Compilation;
    using Garrison.Core.Enums;
    using Garrison.Core.Services;
    using Garrison.Harnesses.Execution;

    /// <summary>
    /// Prepares a run workspace: empty, seeded files, or a shallow git clone. Git credentials are passed through an
    /// askpass script in the config directory and environment variables, never written into the workspace.
    /// Thread-safe.
    /// </summary>
    public class WorkspacePreparer
    {
        #region Public-Members

        /// <summary>
        /// Git clone timeout in seconds. Minimum 10, maximum 7200, default 600.
        /// </summary>
        public int GitTimeoutSeconds
        {
            get
            {
                return _GitTimeoutSeconds;
            }
            set
            {
                _GitTimeoutSeconds = Math.Clamp(value, 10, 7200);
            }
        }

        /// <summary>
        /// Optional private node-local mirror root. Null disables caching. Mirrors are isolated by tenant, repository,
        /// and git username. A mirror holds only branches and tags (refs/heads and refs/tags), never pull request or other
        /// refs. Every workspace clone talks to the repository with the run's own credential and uses the mirror only as a
        /// dissociated object reference, so a credential without access gets no workspace even when the mirror is warm.
        /// </summary>
        public string? GitCacheRoot { get; set; } = null;

        /// <summary>
        /// Seconds after a successful mirror refresh during which a clone uses the mirror without refreshing it again,
        /// so concurrent runs of one repository do not queue behind each other's fetches. The clone itself still contacts
        /// the repository with the run's credential and fetches anything newer than the mirror. 0 refreshes before every
        /// clone. Minimum 0, maximum 3600, default 60.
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
        /// Seconds a mirror key is skipped after its mirror could not be created or a refresh timed out; runs of that
        /// repository clone normally meanwhile. 0 retries on every run. Minimum 0, maximum 86400, default 1800.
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
        /// Timeout in seconds for creating or refreshing a mirror, separate from <see cref="GitTimeoutSeconds"/>. When it
        /// passes the run clones normally. Minimum 10, maximum 7200, default 600.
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

        #endregion

        #region Private-Members

        private static readonly ConcurrentDictionary<string, SemaphoreSlim> _CacheLocks = new ConcurrentDictionary<string, SemaphoreSlim>(StringComparer.Ordinal);
        private readonly ProcessRunner _Runner = new ProcessRunner();
        private static readonly ConcurrentDictionary<string, DateTime> _MirrorRefreshedUtc = new ConcurrentDictionary<string, DateTime>(StringComparer.Ordinal);
        private static readonly ConcurrentDictionary<string, DateTime> _MirrorFailedUtc = new ConcurrentDictionary<string, DateTime>(StringComparer.Ordinal);
        private int _GitTimeoutSeconds = 600;
        private int _GitCacheRefreshSeconds = 60;
        private int _GitCacheFailureBackoffSeconds = 1800;
        private int _GitCacheTimeoutSeconds = 600;

        #endregion

        #region Public-Methods

        /// <summary>
        /// Prepare the workspace.
        /// </summary>
        /// <param name="workspace">Workspace instructions.</param>
        /// <param name="directories">Run directories (created).</param>
        /// <param name="baseEnvironment">Base environment for git.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>Task.</returns>
        /// <exception cref="InvalidOperationException">Thrown when the git clone fails or the repository URL or reference is not allowed.</exception>
        /// <exception cref="UnauthorizedAccessException">Thrown when a seeded file's path escapes the workspace or a directory on the way is a filesystem link.</exception>
        public Task PrepareAsync(ExecutionWorkspace workspace, RunDirectories directories, Dictionary<string, string> baseEnvironment, CancellationToken token)
        {
            return PrepareAsync(workspace, directories, baseEnvironment, String.Empty, token);
        }

        /// <summary>
        /// Prepare the workspace for a run of a tenant. The tenant scopes the git mirror cache: tenants never share a mirror.
        /// </summary>
        /// <param name="workspace">Workspace instructions.</param>
        /// <param name="directories">Run directories (created).</param>
        /// <param name="baseEnvironment">Base environment for git.</param>
        /// <param name="tenantId">Tenant the run belongs to. Empty is allowed and forms its own cache scope.</param>
        /// <param name="token">Cancellation token.</param>
        /// <returns>Task.</returns>
        /// <exception cref="InvalidOperationException">Thrown when the git clone fails or the repository URL or reference is not allowed.</exception>
        /// <exception cref="UnauthorizedAccessException">Thrown when a seeded file's path escapes the workspace or a directory on the way is a filesystem link.</exception>
        public Task PrepareAsync(ExecutionWorkspace workspace, RunDirectories directories, Dictionary<string, string> baseEnvironment, string tenantId, CancellationToken token)
        {
            return Garrison.Core.Telemetry.ApplicationOperation.MeasureAsync("workspace", "prepare", ct => PrepareCoreAsync(workspace, directories, baseEnvironment, tenantId ?? String.Empty, ct), token);
        }

        /// <summary>
        /// Evict git mirrors from a cache root: first every mirror unused for longer than the idle limit, then the least
        /// recently used mirrors until the cache fits the size limit. A mirror being refreshed is skipped, and the size
        /// limit never evicts a mirror used in the last two hours (the longest a clone from it can take), so the cache may
        /// sit above the limit until those age. Runs already cloned are unaffected, because clones dissociate from the
        /// mirror.
        /// </summary>
        /// <param name="cacheRoot">Cache root, for example &lt;WorkRoot&gt;/.git-cache. A missing root evicts nothing.</param>
        /// <param name="maxIdle">How long a mirror may go unused. Zero or less disables eviction by age.</param>
        /// <param name="maxBytes">Largest total size of the cache in bytes. Zero or less disables eviction by size.</param>
        /// <param name="log">Optional log callback.</param>
        /// <returns>Number of mirrors deleted.</returns>
        /// <exception cref="ArgumentNullException">Thrown when cacheRoot is null.</exception>
        public static int SweepMirrors(string cacheRoot, TimeSpan maxIdle, long maxBytes, Action<string>? log)
        {
            if (cacheRoot == null) throw new ArgumentNullException(nameof(cacheRoot));
            string root = Path.GetFullPath(cacheRoot);
            if (!Directory.Exists(root) || SafePaths.IsLink(root)) return 0;
            List<MirrorEntry> mirrors = new List<MirrorEntry>();
            foreach (string directory in Directory.GetDirectories(root, "*.git"))
            {
                if (SafePaths.IsLink(directory)) continue;
                mirrors.Add(new MirrorEntry { FullPath = directory, LastUsedUtc = Directory.GetLastWriteTimeUtc(directory), Bytes = maxBytes > 0 ? DirectoryBytes(directory) : 0 });
            }
            mirrors.Sort((a, b) => a.LastUsedUtc.CompareTo(b.LastUsedUtc));
            long total = 0;
            foreach (MirrorEntry mirror in mirrors) total += mirror.Bytes;
            DateTime cutoff = DateTime.UtcNow - maxIdle;
            int deleted = 0;
            foreach (MirrorEntry mirror in mirrors)
            {
                bool idle = maxIdle > TimeSpan.Zero && mirror.LastUsedUtc < cutoff;
                bool oversize = maxBytes > 0 && total > maxBytes && mirror.LastUsedUtc < DateTime.UtcNow.AddHours(-2);
                if (!idle && !oversize) continue;
                SemaphoreSlim gate = _CacheLocks.GetOrAdd(mirror.FullPath, _ => new SemaphoreSlim(1, 1));
                if (!gate.Wait(0)) continue;
                try
                {
                    Directory.Delete(mirror.FullPath, true);
                    _MirrorRefreshedUtc.TryRemove(mirror.FullPath, out DateTime _);
                    total -= mirror.Bytes;
                    deleted++;
                    log?.Invoke("evicted git mirror " + System.IO.Path.GetFileName(mirror.FullPath) + " (" + (idle ? "unused since " + mirror.LastUsedUtc.ToString("o") : "cache over " + maxBytes + " bytes") + ")");
                }
                catch (Exception e) when (e is IOException || e is UnauthorizedAccessException)
                {
                    log?.Invoke("evicting git mirror " + System.IO.Path.GetFileName(mirror.FullPath) + " failed: " + e.Message);
                }
                finally { gate.Release(); }
            }
            return deleted;
        }

        #endregion

        #region Private-Methods

        private async Task PrepareCoreAsync(ExecutionWorkspace workspace, RunDirectories directories, Dictionary<string, string> baseEnvironment, string tenantId, CancellationToken token)
        {
            if (workspace == null) throw new ArgumentNullException(nameof(workspace));
            if (directories == null) throw new ArgumentNullException(nameof(directories));

            if (workspace.Kind == WorkspaceKindEnum.GitRepository)
            {
                await CloneAsync(workspace, directories, baseEnvironment, tenantId, token).ConfigureAwait(false);
            }

            foreach (ExecutionWorkspaceFile file in workspace.Files)
            {
                // Conversation turns reuse the workspace the previous harness controlled: never write through its links (SR-24).
                string path = SafePaths.PrepareWrite(directories.Workspace, file.Path);
                await File.WriteAllTextAsync(path, file.Content ?? String.Empty, new UTF8Encoding(false), token).ConfigureAwait(false);
            }
        }

        private Task CloneAsync(ExecutionWorkspace workspace, RunDirectories directories, Dictionary<string, string> baseEnvironment, string tenantId, CancellationToken token)
        {
            return Garrison.Core.Telemetry.ApplicationOperation.MeasureAsync("workspace", "git-clone", ct => CloneCoreAsync(workspace, directories, baseEnvironment, tenantId, ct), token);
        }

        private async Task CloneCoreAsync(ExecutionWorkspace workspace, RunDirectories directories, Dictionary<string, string> baseEnvironment, string tenantId, CancellationToken token)
        {
            if (String.IsNullOrEmpty(workspace.GitUrl)) throw new InvalidOperationException("GitRepository workspace has no GitUrl.");
            // SR-22: the control plane validates these too; a worker never hands git a local path, another transport, or
            // an argument that reads as an option.
            if (!ConfigurationValidator.IsAllowedGitUrl(workspace.GitUrl)) throw new InvalidOperationException("The repository URL must be https://, ssh://, or user@host:path.");
            if (!String.IsNullOrEmpty(workspace.GitRef) && !ConfigurationValidator.IsAllowedGitRef(workspace.GitRef)) throw new InvalidOperationException("The git reference is not allowed.");

            Dictionary<string, string> environment = new Dictionary<string, string>(baseEnvironment);
            environment["GIT_TERMINAL_PROMPT"] = "0";
            environment["GIT_ALLOW_PROTOCOL"] = "https:ssh";
            environment["GIT_PROTOCOL_FROM_USER"] = "0";
            environment["HOME"] = directories.Home;
            if (!String.IsNullOrEmpty(workspace.GitPassword))
            {
                string askpass = Path.Combine(directories.Config, RuntimeInformation.IsOSPlatform(OSPlatform.Windows) ? "git-askpass.cmd" : "git-askpass.sh");
                string script = RuntimeInformation.IsOSPlatform(OSPlatform.Windows)
                    ? "@echo off\r\necho %1 | findstr /i username >nul && (echo %GARRISON_GIT_USERNAME%) || (echo %GARRISON_GIT_PASSWORD%)\r\n"
                    : "#!/bin/sh\ncase \"$1\" in\n  *sername*) printf '%s\\n' \"$GARRISON_GIT_USERNAME\" ;;\n  *) printf '%s\\n' \"$GARRISON_GIT_PASSWORD\" ;;\nesac\n";
                await File.WriteAllTextAsync(askpass, script, token).ConfigureAwait(false);
                if (!RuntimeInformation.IsOSPlatform(OSPlatform.Windows)) File.SetUnixFileMode(askpass, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
                environment["GIT_ASKPASS"] = askpass;
                environment["GARRISON_GIT_USERNAME"] = String.IsNullOrEmpty(workspace.GitUsername) ? "x-access-token" : workspace.GitUsername;
                environment["GARRISON_GIT_PASSWORD"] = workspace.GitPassword;
            }

            workspace.MirrorCacheHit = false;
            string? mirror = await PrepareMirrorAsync(workspace, directories, environment, tenantId, token).ConfigureAwait(false);
            List<string> arguments = new List<string> { "clone" };
            if (mirror != null)
            {
                arguments.Add("--reference-if-able");
                arguments.Add(mirror);
                arguments.Add("--dissociate");
            }
            if (workspace.GitDepth > 0)
            {
                arguments.Add("--depth");
                arguments.Add(workspace.GitDepth.ToString(System.Globalization.CultureInfo.InvariantCulture));
            }
            if (!String.IsNullOrEmpty(workspace.GitRef))
            {
                arguments.Add("--branch");
                arguments.Add(workspace.GitRef);
            }
            arguments.Add("--");
            arguments.Add(workspace.GitUrl);
            arguments.Add(directories.Workspace);

            if (Directory.Exists(directories.Workspace) && Directory.GetFileSystemEntries(directories.Workspace).Length == 0) Directory.Delete(directories.Workspace);

            ProcessRunResult result = await RunGitAsync(arguments, directories.Root, environment, token).ConfigureAwait(false);
            if (result.ExitCode == 0) return;

            if (!String.IsNullOrEmpty(workspace.GitRef))
            {
                if (Directory.Exists(directories.Workspace)) Directory.Delete(directories.Workspace, true);
                List<string> full = new List<string> { "clone", "--", workspace.GitUrl, directories.Workspace };
                ProcessRunResult fallback = await RunGitAsync(full, directories.Root, environment, token).ConfigureAwait(false);
                if (fallback.ExitCode == 0)
                {
                    ProcessRunResult checkout = await RunGitAsync(new List<string> { "-C", directories.Workspace, "checkout", "--end-of-options", workspace.GitRef, "--" }, directories.Root, environment, token).ConfigureAwait(false);
                    if (checkout.ExitCode == 0) return;
                    throw new InvalidOperationException("git checkout " + workspace.GitRef + " failed: " + LastLine(checkout.StderrTail));
                }
                result = fallback;
            }

            Directory.CreateDirectory(directories.Workspace);
            throw new InvalidOperationException(result.NotInstalled ? "git is not installed." : "git clone failed: " + LastLine(result.StderrTail));
        }

        private Task<string?> PrepareMirrorAsync(ExecutionWorkspace workspace, RunDirectories directories, Dictionary<string, string> environment, string tenantId, CancellationToken token)
        {
            return Garrison.Core.Telemetry.ApplicationOperation.MeasureAsync("workspace", "git-mirror", ct => PrepareMirrorCoreAsync(workspace, directories, environment, tenantId, ct), token);
        }

        private async Task<string?> PrepareMirrorCoreAsync(ExecutionWorkspace workspace, RunDirectories directories, Dictionary<string, string> environment, string tenantId, CancellationToken token)
        {
            if (String.IsNullOrWhiteSpace(GitCacheRoot)) return null;
            // The key is the tenant, repository, and username, not the password: a rotated or short-lived token reuses the
            // mirror instead of cloning a new one each time. "mirror-v2" marks the branches-and-tags layout, so mirrors made
            // by clone --mirror (with every ref, pull requests included) are never reused and age out by eviction.
            string identity = "mirror-v2\n" + tenantId + "\n" + workspace.GitUrl + "\n" + workspace.GitUsername;
            string key = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(identity))).ToLowerInvariant();
            string root = Path.GetFullPath(GitCacheRoot);
            if (SafePaths.IsLink(root)) throw new IOException("Git cache root is a filesystem link.");
            if (OperatingSystem.IsWindows()) Directory.CreateDirectory(root);
            else Directory.CreateDirectory(root, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            string mirror = Path.Combine(root, key + ".git");

            // A repository whose mirror just failed (too large for GitCacheTimeoutSeconds, unreachable) clones normally
            // until the backoff passes, instead of every run spending the mirror timeout first.
            if (_MirrorFailedUtc.TryGetValue(mirror, out DateTime failed))
            {
                if (_GitCacheFailureBackoffSeconds > 0 && DateTime.UtcNow < failed.AddSeconds(_GitCacheFailureBackoffSeconds)) return null;
                _MirrorFailedUtc.TryRemove(mirror, out DateTime _);
            }

            SemaphoreSlim gate = _CacheLocks.GetOrAdd(mirror, _ => new SemaphoreSlim(1, 1));
            await gate.WaitAsync(token).ConfigureAwait(false);
            try
            {
                if (SafePaths.IsLink(mirror)) throw new IOException("Git mirror is a filesystem link.");
                bool existing = Directory.Exists(mirror);

                // Skipping a recent refresh is safe for access: the workspace clone still authenticates to the repository
                // with this run's credential, and only refs the repository gives that credential are checked out. The
                // mirror only supplies objects the clone would otherwise download, and the clone dissociates from it.
                if (existing
                    && _GitCacheRefreshSeconds > 0
                    && _MirrorRefreshedUtc.TryGetValue(mirror, out DateTime refreshed)
                    && DateTime.UtcNow < refreshed.AddSeconds(_GitCacheRefreshSeconds))
                {
                    workspace.MirrorCacheHit = true;
                    Directory.SetLastWriteTimeUtc(mirror, DateTime.UtcNow);
                    return mirror;
                }

                if (!existing)
                {
                    // A bare repository, not clone --mirror: the mirror keeps only branches and tags, so a host's pull
                    // request refs (refs/pull/*) and other refs never enter it. The URL is passed on each fetch and never
                    // written into the mirror's config.
                    ProcessRunResult init = await RunGitAsync(new List<string> { "init", "--bare", "--quiet", "--", mirror }, directories.Root, environment, _GitCacheTimeoutSeconds, token).ConfigureAwait(false);
                    if (init.ExitCode != 0)
                    {
                        DeleteFailedMirror(mirror);
                        return null;
                    }
                }

                List<string> fetch = new List<string> { "-C", mirror, "fetch", "--prune", "--quiet", "--", workspace.GitUrl!, "+refs/heads/*:refs/heads/*", "+refs/tags/*:refs/tags/*" };
                ProcessRunResult result = await RunGitAsync(fetch, directories.Root, environment, _GitCacheTimeoutSeconds, token).ConfigureAwait(false);
                if (result.ExitCode != 0)
                {
                    // An unavailable cache never prevents a normal clone. A failed creation is removed and backed off. A
                    // failed refresh keeps the mirror, since this run's credential may simply lack access, but a timed out
                    // refresh is backed off so later runs do not each wait for it.
                    if (!existing) DeleteFailedMirror(mirror);
                    else if (result.TimedOut) _MirrorFailedUtc[mirror] = DateTime.UtcNow;
                    return null;
                }
                _MirrorRefreshedUtc[mirror] = DateTime.UtcNow;
                workspace.MirrorCacheHit = existing;
                Directory.SetLastWriteTimeUtc(mirror, DateTime.UtcNow);
                return mirror;
            }
            finally { gate.Release(); }
        }

        private static void DeleteFailedMirror(string mirror)
        {
            _MirrorFailedUtc[mirror] = DateTime.UtcNow;
            _MirrorRefreshedUtc.TryRemove(mirror, out DateTime _);
            try
            {
                if (Directory.Exists(mirror)) Directory.Delete(mirror, true);
            }
            catch (Exception e) when (e is IOException || e is UnauthorizedAccessException)
            {
                // A partial mirror left here is replaced when the backoff passes and creation is tried again.
            }
        }

        private Task<ProcessRunResult> RunGitAsync(List<string> arguments, string workingDirectory, Dictionary<string, string> environment, CancellationToken token)
        {
            return RunGitAsync(arguments, workingDirectory, environment, _GitTimeoutSeconds, token);
        }

        private async Task<ProcessRunResult> RunGitAsync(List<string> arguments, string workingDirectory, Dictionary<string, string> environment, int timeoutSeconds, CancellationToken token)
        {
            ProcessRunRequest request = new ProcessRunRequest();
            request.Executable = "git";
            request.Arguments = arguments;
            request.WorkingDirectory = workingDirectory;
            request.Environment = environment;
            request.TimeoutSeconds = timeoutSeconds;
            request.KillGraceSeconds = 2;
            request.StderrTailBytes = 4000;
            return await _Runner.RunAsync(request, null, null, token).ConfigureAwait(false);
        }

        private static long DirectoryBytes(string directory)
        {
            long total = 0;
            try
            {
                foreach (FileInfo file in new DirectoryInfo(directory).EnumerateFiles("*", new EnumerationOptions { RecurseSubdirectories = true, AttributesToSkip = FileAttributes.ReparsePoint, IgnoreInaccessible = true }))
                {
                    total += file.Length;
                }
            }
            catch (Exception e) when (e is IOException || e is UnauthorizedAccessException)
            {
            }
            return total;
        }

        private static string LastLine(string? text)
        {
            if (String.IsNullOrWhiteSpace(text)) return "no output";
            string[] lines = text.Split('\n', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
            return lines.Length == 0 ? "no output" : lines[lines.Length - 1];
        }

        #endregion
    }
}
