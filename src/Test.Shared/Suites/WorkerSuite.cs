namespace Test.Shared.Suites
{
    using System;
    using System.Collections.Generic;
    using System.Diagnostics;
    using System.Globalization;
    using System.IO;
    using System.IO.Compression;
    using System.Linq;
    using System.Net.Http;
    using System.Security.Cryptography;
    using System.Text;
    using System.Threading;
    using System.Threading.Tasks;
    using Garrison.Core.Compilation;
    using Garrison.Core.Enums;
    using Garrison.Core.Models;
    using Garrison.Core.Protocol;
    using Garrison.Core.Serialization;
    using Garrison.Harnesses.Probing;
    using Garrison.Worker.Execution;
    using Garrison.Worker.Hosting;
    using Garrison.Worker.Reporting;
    using Garrison.Worker.Settings;
    using SyslogLogging;
    using Test.Shared.Infrastructure;
    using Touchstone.Core;

    /// <summary>
    /// Worker suites: the process executor end to end with the fake harness, and the worker host's protocol loops
    /// against an in-process fake control plane.
    /// </summary>
    public static class WorkerSuite
    {
        #region Public-Methods

        /// <summary>
        /// Build the suites.
        /// </summary>
        /// <returns>Suites.</returns>
        public static List<TestSuiteDescriptor> Build()
        {
            List<TestCaseDescriptor> executor = new List<TestCaseDescriptor>
            {
                new TestCaseDescriptor("worker-executor", "mux-named-endpoint", "Mux resolves only the selected worker-owned endpoint into private run configuration", MuxNamedEndpointAsync),
                new TestCaseDescriptor("worker-executor", "git-mirror-cache", "Git mirror cache refreshes real git refs and produces independent byte-identical clones", GitMirrorCacheAsync),
                new TestCaseDescriptor("worker-executor", "portable-snapshot", "Workspace snapshots round-trip all session directories and reject traversal, links, and decompression bombs", SnapshotAsync),
                new TestCaseDescriptor("worker-executor", "success-claude", "Executor: fake harness success in Claude format", ct => FormatSuccessAsync("claude", OutputParserEnum.ClaudeStreamJson, ct)),
                new TestCaseDescriptor("worker-executor", "success-codex", "Executor: fake harness success in Codex format", ct => FormatSuccessAsync("codex", OutputParserEnum.CodexJsonl, ct)),
                new TestCaseDescriptor("worker-executor", "success-plain", "Executor: fake harness success in plain format", ct => FormatSuccessAsync("plain", OutputParserEnum.PlainText, ct)),
                new TestCaseDescriptor("worker-executor", "codex-app-server-stream", "Executor: Codex app-server delivery streams deltas with real TTFT and streaming time, then closes stdin", AppServerStreamAsync),
                new TestCaseDescriptor("worker-executor", "codex-app-server-login-schema", "Executor: Codex app-server delivery logs in with the API key from the environment and sends the output schema; the key is scrubbed", AppServerLoginSchemaAsync),
                new TestCaseDescriptor("worker-executor", "codex-app-server-approval", "Executor: Codex app-server approval requests are declined and reported", AppServerApprovalAsync),
                new TestCaseDescriptor("worker-executor", "codex-app-server-failures", "Executor: Codex app-server failed turn, unknown resume thread, and a hung turn hitting the deadline", AppServerFailuresAsync),
                new TestCaseDescriptor("worker-executor", "failed-checkpoint-marker", "Executor: a failed harness with a session and checkpoint marker remains failed", FailedCheckpointMarkerAsync),
                new TestCaseDescriptor("worker-executor", "failure", "Executor: harness failure maps to HarnessFailed", FailureAsync),
                new TestCaseDescriptor("worker-executor", "fake-exit-code", "Executor: the fake harness's --exit-code other than 0 fails the run under the FinalEvent success policy", FakeExitCodeAsync),
                new TestCaseDescriptor("worker-executor", "not-installed", "Executor: missing executable maps to NotInstalled", NotInstalledAsync),
                new TestCaseDescriptor("worker-executor", "timeout", "Executor: deadline kills a hung harness", TimeoutAsync),
                new TestCaseDescriptor("worker-executor", "output-limit", "Executor: stdout limit kills the harness", OutputLimitAsync),
                new TestCaseDescriptor("worker-executor", "cancellation", "Executor: cancellation stops the harness", CancellationAsync),
                new TestCaseDescriptor("worker-executor", "placeholders", "Executor: worker-side placeholders resolve in args, files, stdin, and result file", PlaceholdersAsync),
                new TestCaseDescriptor("worker-executor", "path-traversal", "Executor: files escaping their base directory are rejected", PathTraversalAsync),
                new TestCaseDescriptor("worker-executor", "scrubbing", "Executor: secret values are scrubbed from stderr, result, and events", ScrubbingAsync),
                new TestCaseDescriptor("worker-executor", "environment", "Executor: environment starts empty plus allowlist and spec values; HOME is isolated", EnvironmentAsync),
                new TestCaseDescriptor("worker-executor", "private-directories", "Executor: run and conversation directories are owner-only on creation and reuse", PrivateDirectoriesAsync),
                new TestCaseDescriptor("worker-executor", "retention", "Executor: workspace retention policies and secret directory cleanup", RetentionAsync),
                new TestCaseDescriptor("worker-executor", "run-directory-sweep", "Executor: the sweep removes leftover HOME and config at once and kept run directories after the retention, never an active run's", RunDirectorySweepAsync),
                new TestCaseDescriptor("worker-executor", "git-mirror-refs", "Git mirrors hold only branches and tags, never pull request refs, and keep no repository URL in their config", GitMirrorRefsAsync),
                new TestCaseDescriptor("worker-executor", "git-mirror-refresh-window", "Git mirror refresh is skipped within GitCacheRefreshSeconds, yet the clone still reaches the repository with the run's own transport", GitMirrorRefreshWindowAsync),
                new TestCaseDescriptor("worker-executor", "git-mirror-failure-backoff", "A failed git mirror is not tried again for GitCacheFailureBackoffSeconds; runs clone normally meanwhile", GitMirrorFailureBackoffAsync),
                new TestCaseDescriptor("worker-executor", "git-mirror-eviction", "Git mirror cache evicts idle mirrors, then least recently used ones over the size limit, sparing recently used ones", GitMirrorEvictionAsync),
                new TestCaseDescriptor("worker-executor", "tool-call-count", "Executor: tool call events are counted", ToolCallCountAsync),
                new TestCaseDescriptor("worker-executor", "paced-events", "Executor: the fake harness load mode streams a deterministic number of paced events over its duration", PacedEventsAsync),
                new TestCaseDescriptor("worker-executor", "timing-without-output", "Executor: timing on a killed harness and on a harness that never started", TimingOnFailureAsync),
                new TestCaseDescriptor("worker-executor", "mcp-preflight", "Executor: unreachable required MCP server fails before launch", McpPreflightAsync),
                new TestCaseDescriptor("worker-executor", "staged-download", "Staged downloads hash as they stream, stop at the size limit with or without a declared length, and refuse a tampered asset", StagedDownloadAsync),
                new TestCaseDescriptor("worker-executor", "staged-files", "A staged file streams into the workspace, never serializes its local path, inlines for a run pod, and is swept when no run owns it", StagedFilesMaterializeAsync),
                new TestCaseDescriptor("worker-executor", "file-space-write-back", "File space changes hold no content; the write-back reads and uploads one file at a time and refuses a file that grew past the limit", FileSpaceWriteBackAsync),
                new TestCaseDescriptor("worker-executor", "prepared-capture", "Prepared workspace capture is skipped with no archive transport, abandoned at the upload limit, and skipped on the next run for that cache key", PreparedCaptureAsync),
                new TestCaseDescriptor("worker-executor", "mux-probe-version", "Probe: Mux 1.3.0 --version output (\"mux v1.3.0\") reports version 1.3.0", MuxProbeVersionAsync)
            };

            List<TestCaseDescriptor> host = new List<TestCaseDescriptor>
            {
                new TestCaseDescriptor("worker-host", "lease-execute-complete", "Host: registers, leases, executes, ships ordered events, completes", HostRoundTripAsync),
                new TestCaseDescriptor("worker-host", "event-buffer-replay", "Host: events survive control-plane failures and replay with original sequences", HostBufferReplayAsync),
                new TestCaseDescriptor("worker-host", "cancel-from-heartbeat", "Host: heartbeat cancellation stops the run and reports Cancelled", HostCancelAsync),
                new TestCaseDescriptor("worker-host", "stale-lease", "Host: a 409 stale lease kills the harness and skips completion", HostStaleAsync),
                new TestCaseDescriptor("worker-host", "sdk-token-refresh", "SDK-backed node transport reauthenticates once after 401 and preserves event delivery", SdkTokenRefreshAsync),
                new TestCaseDescriptor("worker-host", "disk-space-gate", "Disk gate closes below MinFreeDiskBytes, logs each change once, reopens when space returns, and stops the host leasing", DiskSpaceGateAsync),
                new TestCaseDescriptor("worker-host", "settings-environment", "Settings: GARRISON_WORKER_* overrides and clamping", SettingsAsync)
            };

            return new List<TestSuiteDescriptor>
            {
                new TestSuiteDescriptor("worker-executor", "Worker process executor", executor),
                new TestSuiteDescriptor("worker-host", "Worker host protocol loops", host)
            };
        }

        #endregion

        #region Private-Methods

        private static async Task GitMirrorCacheAsync(CancellationToken token)
        {
            if (OperatingSystem.IsWindows()) return;
            await using (LocalGitFixture fixture = await LocalGitFixture.CreateAsync(token).ConfigureAwait(false))
            {
                WorkspacePreparer preparer = new WorkspacePreparer { GitCacheRoot = Path.Combine(fixture.Root, "cache") };
                ExecutionWorkspace workspace = new ExecutionWorkspace { Kind = WorkspaceKindEnum.GitRepository, GitUrl = fixture.Url, GitRef = "main", GitDepth = 0, GitPassword = "token-one" };
                RunDirectories first = new RunDirectories(fixture.Root, "first");
                first.Create();
                await preparer.PrepareAsync(workspace, first, fixture.Environment, "ten_one", token).ConfigureAwait(false);
                if (workspace.MirrorCacheHit) throw new TestAssertionException("Cold clone falsely reported a hit.");
                RunDirectories second = new RunDirectories(fixture.Root, "second");
                second.Create();
                workspace.GitPassword = "token-two";
                await preparer.PrepareAsync(workspace, second, fixture.Environment, "ten_one", token).ConfigureAwait(false);
                if (!workspace.MirrorCacheHit) throw new TestAssertionException("Warm clone with a rotated token did not reuse its mirror.");
                RunDirectories third = new RunDirectories(fixture.Root, "third");
                third.Create();
                await preparer.PrepareAsync(workspace, third, fixture.Environment, "ten_two", token).ConfigureAwait(false);
                if (workspace.MirrorCacheHit) throw new TestAssertionException("Another tenant reused the first tenant's mirror.");
                string expected = await File.ReadAllTextAsync(Path.Combine(first.Workspace, "payload.txt"), token).ConfigureAwait(false);
                if (await File.ReadAllTextAsync(Path.Combine(second.Workspace, "payload.txt"), token).ConfigureAwait(false) != expected) throw new TestAssertionException("Cached workspace differs from a fresh clone.");
                Directory.Delete(preparer.GitCacheRoot!, true);
                if (File.Exists(Path.Combine(second.Workspace, ".git", "objects", "info", "alternates"))) throw new TestAssertionException("Run depends on mutable shared mirror objects.");
                await File.WriteAllTextAsync(Path.Combine(first.Workspace, "payload.txt"), "mutated", token).ConfigureAwait(false);
                if (await File.ReadAllTextAsync(Path.Combine(second.Workspace, "payload.txt"), token).ConfigureAwait(false) != expected) throw new TestAssertionException("Independent clone was mutated by another run.");
            }
        }

        private static async Task SnapshotAsync(CancellationToken token)
        {
            string root = Path.Combine(Path.GetTempPath(), "garrison-snapshot-" + Guid.NewGuid().ToString("N"));
            try
            {
                RunDirectories original = new RunDirectories(root, "original");
                original.Create();
                await File.WriteAllTextAsync(Path.Combine(original.Workspace, "completed-tool.txt"), "do not replay", token).ConfigureAwait(false);
                Directory.CreateDirectory(Path.Combine(original.Home, ".codex"));
                await File.WriteAllTextAsync(Path.Combine(original.Home, ".codex", "session.jsonl"), "recorded-session", token).ConfigureAwait(false);
                await File.WriteAllTextAsync(Path.Combine(original.Config, "settings"), "settings", token).ConfigureAwait(false);
                WorkspaceSnapshot snapshots = new WorkspaceSnapshot();
                using (MemoryStream archive = new MemoryStream())
                {
                    long captured = await snapshots.CaptureAsync(original, archive, token).ConfigureAwait(false);
                    Directory.Delete(original.Root, true); // Original worker can be lost before restoration.
                    archive.Position = 0;
                    RunDirectories restored = new RunDirectories(root, "other-node");
                    long bytes = await snapshots.RestoreAsync(archive, restored, token).ConfigureAwait(false);
                    if (bytes != captured || await File.ReadAllTextAsync(Path.Combine(restored.Workspace, "completed-tool.txt"), token).ConfigureAwait(false) != "do not replay"
                        || await File.ReadAllTextAsync(Path.Combine(restored.Home, ".codex", "session.jsonl"), token).ConfigureAwait(false) != "recorded-session") throw new TestAssertionException("Snapshot lost workspace or session content.");
                }
                RunDirectories portable = new RunDirectories(root, "portable-session");
                portable.Create();
                string oldProject = Path.Combine(portable.Home, ".claude", "projects", "-old-worker-root");
                Directory.CreateDirectory(oldProject);
                const string recordedSession = "{\"type\":\"user\",\"sessionId\":\"recorded-session\",\"cwd\":\"/old/worker/root\",\"message\":{\"role\":\"user\",\"content\":\"completed history\"}}\n";
                await File.WriteAllTextAsync(Path.Combine(oldProject, "recorded-session.jsonl"), recordedSession, token).ConfigureAwait(false);
                await File.WriteAllTextAsync(Path.Combine(portable.Config, "continuation-manifest.json"), Garrison.Core.Serialization.Serializer.Serialize(new SessionSnapshotManifest { WorkspacePath = "/old/worker/root", SessionFormat = "claude-project-jsonl-v1", SessionId = "recorded-session" }), token).ConfigureAwait(false);
                await SessionSnapshotPaths.RestoreAsync(portable, HarnessTypeEnum.ClaudeCode, "claude-project-jsonl-v1", "recorded-session", token).ConfigureAwait(false);
                string relocated = Path.Combine(portable.Home, ".claude", "projects", System.Text.RegularExpressions.Regex.Replace(portable.Workspace, "[^a-zA-Z0-9]", "-"), "recorded-session.jsonl");
                if (await File.ReadAllTextAsync(relocated, token).ConfigureAwait(false) != recordedSession) throw new TestAssertionException("Claude session history was changed or not relocated for the new workspace.");
                bool incompatible = false;
                try { await SessionSnapshotPaths.RestoreAsync(portable, HarnessTypeEnum.ClaudeCode, "different-format", "recorded-session", token).ConfigureAwait(false); }
                catch (IOException) { incompatible = true; }
                if (!incompatible) throw new TestAssertionException("Incompatible pinned session format was accepted.");
                foreach (string malicious in new[] { "work/../../outside", "home/../outside", "/absolute", "config/link" })
                {
                    using (MemoryStream archive = new MemoryStream())
                    {
                        using (ZipArchive zip = new ZipArchive(archive, ZipArchiveMode.Create, true))
                        {
                            ZipArchiveEntry entry = zip.CreateEntry(malicious);
                            if (malicious == "config/link") entry.ExternalAttributes = 0xa1ff << 16;
                            using (Stream stream = entry.Open()) await stream.WriteAsync(new byte[] { 1 }, token).ConfigureAwait(false);
                        }
                        archive.Position = 0;
                        RunDirectories destination = new RunDirectories(root, "unsafe");
                        bool refused = false;
                        try { await snapshots.RestoreAsync(archive, destination, token).ConfigureAwait(false); }
                        catch (Exception ex) when (ex is IOException || ex is UnauthorizedAccessException) { refused = true; }
                        if (!refused || Directory.Exists(destination.Root)) throw new TestAssertionException("Unsafe snapshot was restored or left a partial destination.");
                    }
                }
                using (MemoryStream archive = new MemoryStream())
                {
                    using (ZipArchive zip = new ZipArchive(archive, ZipArchiveMode.Create, true))
                    {
                        using (Stream stream = zip.CreateEntry("work/bomb").Open()) await stream.WriteAsync(new byte[2048], token).ConfigureAwait(false);
                    }
                    snapshots.MaxBytes = 1024;
                    archive.Position = 0;
                    bool refused = false;
                    try { await snapshots.RestoreAsync(archive, new RunDirectories(root, "large"), token).ConfigureAwait(false); }
                    catch (IOException) { refused = true; }
                    if (!refused) throw new TestAssertionException("Uncompressed size bound was ignored.");
                }
                if (!OperatingSystem.IsWindows())
                {
                    original.Create();
                    Garrison.Harnesses.Execution.ProcessRunRequest fifoRequest = new Garrison.Harnesses.Execution.ProcessRunRequest { Executable = "mkfifo", Arguments = new List<string> { Path.Combine(original.Workspace, "fifo") }, WorkingDirectory = root, Environment = new Dictionary<string, string> { ["PATH"] = Environment.GetEnvironmentVariable("PATH") ?? "/usr/bin:/bin" }, TimeoutSeconds = 5 };
                    Garrison.Harnesses.Execution.ProcessRunResult fifo = await new Garrison.Harnesses.Execution.ProcessRunner().RunAsync(fifoRequest, null, null, token).ConfigureAwait(false);
                    if (fifo.ExitCode == 0)
                    {
                        using (MemoryStream archive = new MemoryStream())
                        {
                            bool refused = false;
                            try { await snapshots.CaptureAsync(original, archive, token).ConfigureAwait(false); }
                            catch (IOException) { refused = true; }
                            if (!refused) throw new TestAssertionException("Snapshot accepted a FIFO instead of refusing it immediately.");
                        }
                        File.Delete(Path.Combine(original.Workspace, "fifo"));
                    }
                    File.CreateSymbolicLink(Path.Combine(original.Workspace, "link"), "/etc/passwd");
                    using (MemoryStream archive = new MemoryStream())
                    {
                        bool refused = false;
                        try { await snapshots.CaptureAsync(original, archive, token).ConfigureAwait(false); }
                        catch (IOException) { refused = true; }
                        if (!refused) throw new TestAssertionException("Snapshot followed a filesystem link.");
                    }
                }
            }
            finally { if (Directory.Exists(root)) Directory.Delete(root, true); }
        }

        private static async Task StagedDownloadAsync(CancellationToken token)
        {
            string root = Path.Combine(Path.GetTempPath(), "garrison-staged-" + Guid.NewGuid().ToString("N"));
            StagedFiles.CreateDirectory(root);
            try
            {
                using (StaticBlobServer server = new StaticBlobServer())
                using (HttpClient client = new HttpClient { Timeout = TimeSpan.FromSeconds(30) })
                {
                    byte[] content = RandomNumberGenerator.GetBytes(300000);
                    string expected = Convert.ToHexString(SHA256.HashData(content)).ToLowerInvariant();
                    string blob = server.Add("/blob", content);

                    StagedDownload staged = await StagedFiles.DownloadAsync(client, blob, Path.Combine(root, "blob.bin"), content.Length, token).ConfigureAwait(false);
                    Assert.Equal(expected, staged.Sha256, "The hash is computed while the download streams");
                    Assert.Equal((long)content.Length, staged.Length, "Length of the staged file");
                    byte[] stagedBytes = await File.ReadAllBytesAsync(staged.Path, token).ConfigureAwait(false);
                    Assert.True(content.SequenceEqual(stagedBytes), "The staged file holds the exact bytes");
                    if (!OperatingSystem.IsWindows()) Assert.Equal(UnixFileMode.UserRead | UnixFileMode.UserWrite, File.GetUnixFileMode(staged.Path), "The staged file is owner-only");

                    string declared = Path.Combine(root, "declared.bin");
                    bool refused = false;
                    try { await StagedFiles.DownloadAsync(client, blob, declared, content.Length - 1, token).ConfigureAwait(false); }
                    catch (TransferLimitExceededException) { refused = true; }
                    Assert.True(refused && !File.Exists(declared), "A declared length over the limit is refused before any byte is written");

                    // No Content-Length: the limit can only be enforced while the bytes stream.
                    long limit = 1024 * 1024;
                    string generated = server.AddGenerated("/endless", 512L * 1024 * 1024);
                    string partial = Path.Combine(root, "partial.bin");
                    refused = false;
                    try { await StagedFiles.DownloadAsync(client, generated, partial, limit, token).ConfigureAwait(false); }
                    catch (TransferLimitExceededException) { refused = true; }
                    Assert.True(refused, "An undeclared length is refused once the streamed bytes pass the limit");
                    Assert.True(!File.Exists(partial), "The partial file is deleted");
                    Assert.True(server.GeneratedBytesSent < 64L * 1024 * 1024, "The download stopped near the limit instead of reading the whole body (" + server.GeneratedBytesSent + " bytes sent)");

                    bool missing = false;
                    try { await StagedFiles.DownloadAsync(client, server.BaseUrl + "/missing", Path.Combine(root, "missing.bin"), limit, token).ConfigureAwait(false); }
                    catch (HttpRequestException e) when (e.StatusCode == System.Net.HttpStatusCode.NotFound) { missing = true; }
                    Assert.True(missing, "A failed status carries its code");

                    // Asset files: a matching hash stages the file by path; a tampered one fails and leaves nothing.
                    ExecutionSpec spec = new ExecutionSpec();
                    spec.AssetFiles.Add(new ExecutionAssetFile { AssetName = "notes", Path = "assets/notes.bin", Sha256 = expected, DownloadUrl = blob, Version = 1 });
                    string staging = Path.Combine(root, "assets");
                    Assert.True(await AssetFetcher.MaterializeAsync(spec, staging, token).ConfigureAwait(false) == null, "A verified asset is accepted");
                    ExecutionFile file = spec.Files.Single();
                    Assert.True(file.ContentBase64 == null && file.LocalPath != null && File.Exists(file.LocalPath), "The asset is referenced on disk, not held as base64 in the spec");
                    Assert.True(spec.AssetFiles.All(a => a.DownloadUrl == null), "Download URLs are cleared");

                    ExecutionSpec tampered = new ExecutionSpec();
                    tampered.AssetFiles.Add(new ExecutionAssetFile { AssetName = "notes", Path = "assets/notes.bin", Sha256 = new string('0', 64), DownloadUrl = blob, Version = 2 });
                    string tamperedStaging = Path.Combine(root, "tampered");
                    string? failure = await AssetFetcher.MaterializeAsync(tampered, tamperedStaging, token).ConfigureAwait(false);
                    Assert.True(failure != null && failure.Contains("SHA-256", StringComparison.Ordinal), "A streamed asset with the wrong hash is refused: " + failure);
                    Assert.True(tampered.Files.Count == 0 && !Directory.EnumerateFiles(tamperedStaging).Any(), "A refused asset leaves no staged file");

                    // File space files are bounded by the space's per-file limit while they stream.
                    ExecutionSpec space = new ExecutionSpec();
                    space.FileSpace = new ExecutionFileSpace { FileSpaceId = "cfs_test", MountPath = "files", MaxFileBytes = 1024 };
                    space.FileSpace.Files.Add(new ExecutionFileSpaceFile { Path = "big.bin", Version = 1, Sha256 = expected, DownloadUrl = blob });
                    failure = await FileSpaceSync.DownloadAsync(space, Path.Combine(root, "space"), token).ConfigureAwait(false);
                    Assert.True(failure != null && failure.Contains("limit", StringComparison.Ordinal), "A file space file over the per-file limit is refused: " + failure);
                }
            }
            finally
            {
                if (Directory.Exists(root)) Directory.Delete(root, true);
            }
        }

        private static async Task StagedFilesMaterializeAsync(CancellationToken token)
        {
            string root = Path.Combine(Path.GetTempPath(), "garrison-staged-files-" + Guid.NewGuid().ToString("N"));
            try
            {
                RunDirectories directories = new RunDirectories(root, "run_materialize");
                directories.Create();
                string stagedPath = StagedFiles.NewPath(Path.Combine(root, "staging"), "asset-", ".bin");
                byte[] content = RandomNumberGenerator.GetBytes(4096);
                await File.WriteAllBytesAsync(stagedPath, content, token).ConfigureAwait(false);
                ExecutionFile file = new ExecutionFile { BaseDirectory = FileBaseDirectoryEnum.Workspace, Path = "assets/a.bin", LocalPath = stagedPath };
                string written = await FileMaterializer.WriteAsync(file, directories, token).ConfigureAwait(false);
                byte[] writtenBytes = await File.ReadAllBytesAsync(written, token).ConfigureAwait(false);
                Assert.True(content.SequenceEqual(writtenBytes), "A staged file streams into the workspace");

                ExecutionSpec spec = new ExecutionSpec();
                spec.Files.Add(file);
                Assert.True(!Serializer.Serialize(spec).Contains(stagedPath, StringComparison.Ordinal), "A staged file's local path never serializes");
                await StagedFiles.InlineAsync(spec, token).ConfigureAwait(false);
                Assert.True(file.LocalPath == null && file.ContentBase64 == Convert.ToBase64String(content), "A run pod envelope receives the staged bytes inline");

                // Staging left by a stopped worker goes in the sweep; a live run's staging stays.
                ExecutorOptions options = new ExecutorOptions();
                options.WorkRoot = root;
                ProcessRunExecutor executor = new ProcessRunExecutor(options);
                string gone = StagedFiles.RunDirectory(executor.StagingRoot, "run_gone");
                string live = StagedFiles.RunDirectory(executor.StagingRoot, "run_live");
                await File.WriteAllTextAsync(StagedFiles.NewPath(gone, "asset-", ".bin"), "left", token).ConfigureAwait(false);
                await File.WriteAllTextAsync(StagedFiles.NewPath(live, "asset-", ".bin"), "live", token).ConfigureAwait(false);
                executor.SweepRunDirectories(TimeSpan.FromHours(1), new HashSet<string>(new[] { "run_live" }, StringComparer.Ordinal));
                Assert.True(!Directory.Exists(gone) && Directory.Exists(live), "The sweep removes staging no live run owns and keeps a live run's");
            }
            finally
            {
                if (Directory.Exists(root)) Directory.Delete(root, true);
            }
        }

        private static async Task FileSpaceWriteBackAsync(CancellationToken token)
        {
            string workspace = Path.Combine(Path.GetTempPath(), "garrison-fs-writeback-" + Guid.NewGuid().ToString("N"));
            try
            {
                Directory.CreateDirectory(Path.Combine(workspace, "files"));
                for (int i = 0; i < 3; i++) await File.WriteAllTextAsync(Path.Combine(workspace, "files", "f" + i + ".txt"), "before " + i, token).ConfigureAwait(false);
                ExecutionFileSpace space = new ExecutionFileSpace { FileSpaceId = "cfs_test", MountPath = "files", MaxFileBytes = 1024 };
                List<string> warnings = new List<string>();
                List<FileSpaceChange> changes = await FileSpaceSync.ChangesAsync(workspace, space, warnings.Add, token).ConfigureAwait(false);
                Assert.Equal(3, changes.Count, "Three new files");
                Assert.Equal(Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes("before 0"))).ToLowerInvariant(), changes[0].Sha256, "The change records a streamed hash, not the content");

                // Content is read at upload time: a file rewritten after the scan uploads what is on disk, and a file that
                // grew past the limit is refused without stopping the others.
                await File.WriteAllTextAsync(Path.Combine(workspace, "files", "f1.txt"), "after 1", token).ConfigureAwait(false);
                await File.WriteAllBytesAsync(Path.Combine(workspace, "files", "f2.txt"), new byte[4096], token).ConfigureAwait(false);
                int inFlight = 0;
                int maxInFlight = 0;
                List<string> uploaded = new List<string>();
                RunAssignment assignment = new RunAssignment();
                assignment.Spec.FileSpace = space;
                assignment.FileUploader = async (path, baseVersion, content, ct) =>
                {
                    int now = Interlocked.Increment(ref inFlight);
                    maxInFlight = Math.Max(maxInFlight, now);
                    await Task.Delay(20, ct).ConfigureAwait(false);
                    uploaded.Add(path + "=" + Encoding.UTF8.GetString(content));
                    Interlocked.Decrement(ref inFlight);
                    return new FileSpaceUploadResult { RequestedPath = path, Path = path };
                };
                int saved = await FileSpaceSync.WriteBackAsync(assignment, changes, _ => { }, warnings.Add, token).ConfigureAwait(false);
                Assert.Equal(2, saved, "Two files saved");
                Assert.Equal(1, maxInFlight, "Files upload one at a time");
                Assert.Equal("f0.txt=before 0,f1.txt=after 1", String.Join(",", uploaded), "Each file is read when it uploads");
                Assert.True(warnings.Any(w => w.Contains("f2.txt", StringComparison.Ordinal)), "The file that grew past the limit is reported: " + String.Join(" | ", warnings));
            }
            finally
            {
                if (Directory.Exists(workspace)) Directory.Delete(workspace, true);
            }
        }

        private static RunAssignment PreparedAssignment(string cacheKey, string content)
        {
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "hello");
            assignment.Spec.Workspace.Kind = WorkspaceKindEnum.Seeded;
            assignment.Spec.Workspace.CacheKey = cacheKey;
            assignment.Spec.Workspace.Files.Add(new ExecutionWorkspaceFile { Path = "repo/data.txt", Content = content });
            assignment.Spec.Artifacts = new ExecutionArtifacts();
            return assignment;
        }

        private static async Task PreparedCaptureAsync(CancellationToken token)
        {
            ProcessRunExecutor executor = Executor();
            string large = Convert.ToBase64String(RandomNumberGenerator.GetBytes(768 * 1024));
            int limit = 64 * 1024;
            int uploads = 0;
            List<string> names = new List<string>();
            List<long> sizes = new List<long>();
            Func<string, byte[], CancellationToken, Task<Artifact>> uploader = (name, content, ct) =>
            {
                Interlocked.Increment(ref uploads);
                lock (names)
                {
                    names.Add(name);
                    sizes.Add(content.LongLength);
                }
                return Task.FromResult(new Artifact { Id = "art_prepared", Name = name });
            };

            // With no archive transport (as in a run pod) the capture would be thrown away, so it never starts.
            RunAssignment none = PreparedAssignment("key-none-" + Guid.NewGuid().ToString("N"), large);
            InMemoryRunReporter noneReporter = new InMemoryRunReporter();
            RunCompleteRequest noneComplete = await executor.ExecuteAsync(none, noneReporter, token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Succeeded, noneComplete.Status, "Run without a transport (" + noneComplete.ErrorMessage + ")");
            Assert.True(!noneReporter.Events().Any(e => e.Code != null && e.Code.StartsWith("WorkspaceCache", StringComparison.Ordinal)), "No capture and no cache warning without a transport");

            // Past the upload limit the capture stops, nothing uploads, and the key is remembered on this node.
            string key = "key-large-" + Guid.NewGuid().ToString("N");
            RunAssignment first = PreparedAssignment(key, large);
            first.Spec.Artifacts!.MaxFileBytes = limit;
            first.SnapshotUploader = uploader;
            InMemoryRunReporter firstReporter = new InMemoryRunReporter();
            RunCompleteRequest firstComplete = await executor.ExecuteAsync(first, firstReporter, token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Succeeded, firstComplete.Status, "Run with an oversized workspace still succeeds (" + firstComplete.ErrorMessage + ")");
            RunEventReport? unavailable = firstReporter.Events().FirstOrDefault(e => e.Code == "WorkspaceCacheUnavailable");
            Assert.True(unavailable != null && unavailable.Text != null && unavailable.Text.Contains("size limit", StringComparison.Ordinal), "The abandoned capture is reported: " + unavailable?.Text);
            Assert.Equal(0, uploads, "An oversized archive never uploads");
            Assert.True(executor.PreparedCacheRefusals.Contains(key), "The oversized key is remembered");

            RunAssignment second = PreparedAssignment(key, large);
            second.Spec.Artifacts!.MaxFileBytes = limit;
            second.SnapshotUploader = uploader;
            InMemoryRunReporter secondReporter = new InMemoryRunReporter();
            RunCompleteRequest secondComplete = await executor.ExecuteAsync(second, secondReporter, token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Succeeded, secondComplete.Status, "Second run (" + secondComplete.ErrorMessage + ")");
            Assert.True(secondReporter.Events().Any(e => e.Code == "WorkspaceCacheSkipped"), "The next run on this node skips the capture");
            Assert.True(!secondReporter.Events().Any(e => e.Code == "WorkspaceCacheUnavailable"), "The skipped capture is not attempted again");
            Assert.Equal(0, uploads, "Still nothing uploaded");

            // A workspace within the limit is captured and stored once.
            RunAssignment small = PreparedAssignment("key-small-" + Guid.NewGuid().ToString("N"), "small workspace");
            small.Spec.Artifacts!.MaxFileBytes = limit;
            small.SnapshotUploader = uploader;
            RunCompleteRequest smallComplete = await executor.ExecuteAsync(small, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Succeeded, smallComplete.Status, "Small run (" + smallComplete.ErrorMessage + ")");
            Assert.Equal(1, uploads, "A workspace within the limit is stored");
            Assert.True(names[0].StartsWith(".garrison/prepared-key-small-", StringComparison.Ordinal) && sizes[0] <= limit, "The stored archive is the prepared cache entry within the limit");

            // The limit holds while the archive is written: the file never grows past it.
            string root = Path.Combine(Path.GetTempPath(), "garrison-capture-limit-" + Guid.NewGuid().ToString("N"));
            try
            {
                RunDirectories directories = new RunDirectories(root, "run_capture");
                directories.Create();
                await File.WriteAllTextAsync(Path.Combine(directories.Workspace, "data.txt"), large, token).ConfigureAwait(false);
                string archivePath = Path.Combine(root, "archive.zip");
                bool stopped = false;
                using (FileStream file = StagedFiles.Create(archivePath))
                {
                    using (SizeLimitedStream limited = new SizeLimitedStream(file, limit))
                    {
                        try { await new WorkspaceSnapshot { IncludeSession = false }.CaptureAsync(directories, limited, token).ConfigureAwait(false); }
                        catch (IOException) when (limited.Exceeded) { stopped = true; }
                    }
                    Assert.True(stopped, "The capture stops at the limit");
                    Assert.True(file.Length <= limit, "The archive never grew past the limit (" + file.Length + " bytes)");
                }
            }
            finally
            {
                if (Directory.Exists(root)) Directory.Delete(root, true);
            }
        }

        private static string FakeHarnessDll()
        {
            string path = Path.Combine(AppContext.BaseDirectory, "garrison-fake-harness.dll");
            if (!File.Exists(path)) throw new TestAssertionException("garrison-fake-harness.dll not found next to the test runner at " + path + ". The test project must reference Garrison.FakeHarness.");
            return path;
        }

        private static string DotnetHost()
        {
            string? process = Environment.ProcessPath;
            if (!String.IsNullOrEmpty(process) && Path.GetFileNameWithoutExtension(process).Equals("dotnet", StringComparison.OrdinalIgnoreCase)) return process;
            return "dotnet";
        }

        private static string WorkRoot()
        {
            string root = Path.Combine(Path.GetTempPath(), "garrison-worker-tests");
            Directory.CreateDirectory(root);
            return root;
        }

        private static ProcessRunExecutor Executor()
        {
            ExecutorOptions options = new ExecutorOptions();
            options.WorkRoot = WorkRoot();
            options.EnvironmentAllowlist = new List<string> { "PATH", "DOTNET_ROOT", "TMPDIR", "LANG" };
            options.McpPreflightTimeoutMs = 3000;
            return new ProcessRunExecutor(options);
        }

        private static RunAssignment Assignment(string format, OutputParserEnum parser, string prompt, params string[] extraArguments)
        {
            ExecutionSpec spec = new ExecutionSpec();
            spec.RunId = "run_test_" + Guid.NewGuid().ToString("N").Substring(0, 12);
            spec.TenantId = "ten_test";
            spec.AgentName = "fake";
            spec.HarnessType = HarnessTypeEnum.Generic;
            spec.Executable = DotnetHost();
            spec.Arguments = new List<string> { FakeHarnessDll(), "--format", format };
            spec.Arguments.AddRange(extraArguments);
            spec.Stdin = prompt;
            spec.Parser = parser;
            spec.TimeoutSeconds = 60;
            spec.KillGraceSeconds = 1;

            RunAssignment assignment = new RunAssignment();
            assignment.RunId = spec.RunId;
            assignment.Epoch = 1;
            assignment.Spec = spec;
            return assignment;
        }

        private static void AssertSequences(List<RunEventReport> events)
        {
            for (int i = 0; i < events.Count; i++) Assert.Equal((long)(i + 1), events[i].Sequence, "Event sequence " + i);
        }

        private static async Task FormatSuccessAsync(string format, OutputParserEnum parser, CancellationToken token)
        {
            RunAssignment assignment = Assignment(format, parser, "hello garrison");
            InMemoryRunReporter reporter = new InMemoryRunReporter();
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, reporter, token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Succeeded, complete.Status, "Status (" + complete.ErrorMessage + ")");
            Assert.Equal(RunOutcomeEnum.Succeeded, complete.Outcome, "Outcome");
            Assert.Equal("Echo: hello garrison", complete.ResultText, "Result text");
            Assert.Equal(0, complete.ExitCode, "Exit code");
            Assert.True(reporter.Started && reporter.ProcessId.HasValue, "Start should be reported with a process id.");
            List<RunEventReport> events = reporter.Events();
            AssertSequences(events);
            Assert.True(events.Any(e => e.EventType == RunEventTypeEnum.Lifecycle), "Lifecycle events expected.");
            Assert.True(events.Any(e => e.EventType == RunEventTypeEnum.AssistantText), "Assistant text expected.");
            if (parser != OutputParserEnum.PlainText) Assert.True(complete.OutputTokens > 0, "Usage expected.");

            long ttft = complete.TimeToFirstTokenMs ?? -1;
            long streaming = complete.StreamingMs ?? -1;
            long execution = complete.ExecutionMs ?? -1;
            Assert.True(ttft > 0, "TTFT should be measured (was " + ttft + ").");
            Assert.True(streaming >= 0, "Streaming should be measured (was " + streaming + ").");
            Assert.True(execution >= ttft + streaming, "Execution (" + execution + ") covers TTFT (" + ttft + ") plus streaming (" + streaming + ").");
            Assert.True(complete.FirstTokenUtc.HasValue && complete.LastTokenUtc.HasValue && complete.LastTokenUtc.Value >= complete.FirstTokenUtc.Value, "First and last token times.");
            Assert.Equal(0, complete.ToolCallCount, "No tool calls");
            if (parser != OutputParserEnum.PlainText)
            {
                Assert.True(streaming >= 15, "The fake harness pauses after thinking, so streaming is measurable (was " + streaming + ").");
                Assert.Equal(2L, complete.ReasoningTokens, "Reasoning tokens reported by the fake harness");
            }
        }

        private static RunAssignment AppServerAssignment(string prompt, params string[] extraArguments)
        {
            RunAssignment assignment = Assignment("codex-app-server", OutputParserEnum.CodexAppServer, prompt, extraArguments);
            ExecutionSpec spec = assignment.Spec!;
            spec.HarnessType = HarnessTypeEnum.Codex;
            spec.AppServer = new ExecutionAppServer();
            return assignment;
        }

        private static async Task AppServerStreamAsync(CancellationToken token)
        {
            RunAssignment assignment = AppServerAssignment("hello streaming garrison world", "--delay-ms", "15", "--tool-calls", "1");
            InMemoryRunReporter reporter = new InMemoryRunReporter();
            Stopwatch elapsed = Stopwatch.StartNew();
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, reporter, token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Succeeded, complete.Status, "Status (" + complete.ErrorMessage + "; stderr " + complete.StderrTail + ")");
            Assert.Equal("Echo: hello streaming garrison world", complete.ResultText, "Result text");
            Assert.Equal(0, complete.ExitCode, "The app-server exits 0 once stdin closes");
            Assert.True(elapsed.Elapsed < TimeSpan.FromSeconds(30), "The run ends when the turn completes, not at the deadline");

            List<RunEventReport> events = reporter.Events();
            AssertSequences(events);
            List<RunEventReport> text = events.Where(e => e.EventType == RunEventTypeEnum.AssistantText).ToList();
            Assert.Equal(5, text.Count, "One AssistantText event per streamed delta");
            Assert.Equal("Echo: hello streaming garrison world", String.Concat(text.Select(e => e.Text)), "Deltas add up to the answer");
            Assert.True(events.Any(e => e.EventType == RunEventTypeEnum.Thinking), "Reasoning delta");
            Assert.True(events.Any(e => e.EventType == RunEventTypeEnum.Result), "Result");
            Assert.Equal(1, complete.ToolCallCount, "Command item counted as a tool call");

            Assert.True(!String.IsNullOrEmpty(complete.SessionId), "Thread id recorded as the session id");
            Assert.Equal("fake-app-server-model", complete.ServedModel, "Served model from thread/start");
            Assert.Equal(100L, complete.InputTokens, "Input tokens");
            Assert.Equal(40L, complete.CachedTokens, "Cached tokens");
            Assert.Equal(2L, complete.ReasoningTokens, "Reasoning tokens");
            Assert.Equal(7L, complete.OutputTokens, "Output tokens (five chunks plus two reasoning)");

            long ttft = complete.TimeToFirstTokenMs ?? -1;
            long streaming = complete.StreamingMs ?? -1;
            Assert.True(ttft > 0, "TTFT measured (was " + ttft + ")");
            Assert.True(streaming >= 60, "Streaming covers the pauses between deltas (was " + streaming + ")");
            Assert.True((complete.ExecutionMs ?? -1) >= ttft + streaming, "Execution covers TTFT plus streaming");
            Assert.True((complete.StderrTail ?? String.Empty).Contains("approval policy \"never\"", StringComparison.Ordinal), "Approval policy never sent on thread/start: " + complete.StderrTail);
        }

        private static async Task AppServerLoginSchemaAsync(CancellationToken token)
        {
            RunAssignment assignment = AppServerAssignment("structured please", "--answer", "{\"answer\":\"sk-fake-app-server-key-1234\"}");
            ExecutionSpec spec = assignment.Spec!;
            spec.Environment.Add(new ExecutionEnvironmentVariable { Name = "CODEX_API_KEY", Value = "sk-fake-app-server-key-1234", IsSecret = true });
            spec.AppServer!.OutputSchemaJson = "{\"type\":\"object\",\"properties\":{\"answer\":{\"type\":\"string\"}}}";
            InMemoryRunReporter reporter = new InMemoryRunReporter();
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, reporter, token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Succeeded, complete.Status, "Status (" + complete.ErrorMessage + ")");
            string stderr = complete.StderrTail ?? String.Empty;
            Assert.True(stderr.Contains("api key login", StringComparison.Ordinal), "Logged in with the API key: " + stderr);
            Assert.True(stderr.Contains("output schema received", StringComparison.Ordinal), "Output schema sent on turn/start: " + stderr);
            Assert.True((complete.ResultText ?? String.Empty).Contains("[REDACTED]", StringComparison.Ordinal), "Secret scrubbed from the result: " + complete.ResultText);
            Assert.True(reporter.Events().All(e => (e.Text ?? String.Empty).IndexOf("sk-fake-app-server-key-1234", StringComparison.Ordinal) < 0), "Secret scrubbed from events");
        }

        private static async Task AppServerApprovalAsync(CancellationToken token)
        {
            RunAssignment assignment = AppServerAssignment("needs approval", "--request-approval");
            InMemoryRunReporter reporter = new InMemoryRunReporter();
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, reporter, token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Succeeded, complete.Status, "Status (" + complete.ErrorMessage + ")");
            Assert.True((complete.StderrTail ?? String.Empty).Contains("approval answered \"decline\"", StringComparison.Ordinal), "Approval declined: " + complete.StderrTail);
            List<RunEventReport> events = reporter.Events();
            Assert.True(events.Any(e => e.EventType == RunEventTypeEnum.Warning && (e.Text ?? String.Empty).Contains("requestApproval", StringComparison.Ordinal)), "The approval request is visible");
            Assert.True(events.Any(e => e.EventType == RunEventTypeEnum.ToolResult && e.ToolCallId == "call_approval" && e.Success == false), "The declined command failed");
        }

        private static async Task AppServerFailuresAsync(CancellationToken token)
        {
            RunCompleteRequest failed = await Executor().ExecuteAsync(AppServerAssignment("fail please", "--fail"), new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Failed, failed.Status, "Failed turn status");
            Assert.Equal(RunOutcomeEnum.HarnessFailed, failed.Outcome, "Failed turn outcome");
            Assert.Equal("Fake failure.", failed.ErrorMessage, "Failed turn message");

            RunAssignment resume = AppServerAssignment("resume me");
            resume.Spec!.AppServer!.ResumeThreadId = "thr-does-not-exist";
            RunCompleteRequest missing = await Executor().ExecuteAsync(resume, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Failed, missing.Status, "Unknown thread status");
            Assert.True((missing.ErrorMessage ?? String.Empty).Contains("no rollout found", StringComparison.Ordinal), "Unknown thread message: " + missing.ErrorMessage);

            RunAssignment hang = AppServerAssignment("hang", "--hang");
            hang.Spec!.TimeoutSeconds = 3;
            Stopwatch elapsed = Stopwatch.StartNew();
            RunCompleteRequest timedOut = await Executor().ExecuteAsync(hang, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.TimedOut, timedOut.Status, "Hung turn status");
            Assert.True(elapsed.Elapsed < TimeSpan.FromSeconds(20), "The driver does not outlive the deadline (took " + elapsed.Elapsed + ")");
        }

        private static async Task ToolCallCountAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "count my tools", "--tool-calls", "3");
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Succeeded, complete.Status, "Status (" + complete.ErrorMessage + ")");
            Assert.Equal(3, complete.ToolCallCount, "Tool calls counted by the worker");
            Assert.True(complete.ExecutionMs.HasValue, "Execution measured");
        }

        private static async Task PacedEventsAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "paced", "--events-per-second", "20", "--duration-ms", "500");
            InMemoryRunReporter reporter = new InMemoryRunReporter();
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, reporter, token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Succeeded, complete.Status, "Status (" + complete.ErrorMessage + ")");
            Assert.Equal("Echo: paced", complete.ResultText, "The paced stream does not change the result");
            List<string> paced = reporter.Events().Where(e => e.EventType == RunEventTypeEnum.AssistantText && e.Text != null && e.Text.StartsWith("event ", StringComparison.Ordinal)).Select(e => e.Text!.Trim()).ToList();
            Assert.Equal(10, paced.Count, "20 events per second for 500 ms is 10 events");
            for (int i = 0; i < paced.Count; i++) Assert.Equal("event " + (i + 1).ToString("D6", CultureInfo.InvariantCulture), paced[i], "Event " + (i + 1) + " content and order");
            Assert.True((complete.ExecutionMs ?? 0) >= 450, "Execution covers the stream duration (was " + complete.ExecutionMs + ").");

            RunAssignment waitOnly = Assignment("plain", OutputParserEnum.PlainText, "wait", "--duration-ms", "300");
            InMemoryRunReporter waitReporter = new InMemoryRunReporter();
            RunCompleteRequest waited = await Executor().ExecuteAsync(waitOnly, waitReporter, token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Succeeded, waited.Status, "Status without a rate (" + waited.ErrorMessage + ")");
            Assert.True((waited.ExecutionMs ?? 0) >= 250, "A duration without a rate only waits (was " + waited.ExecutionMs + ").");
            Assert.True(!waitReporter.Events().Any(e => e.Text != null && e.Text.StartsWith("event ", StringComparison.Ordinal)), "No paced events without a rate");
        }

        private static async Task TimingOnFailureAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x", "--hang");
            assignment.Spec.TimeoutSeconds = 2;
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.TimedOut, complete.Status, "Status");
            Assert.True(complete.TimeToFirstTokenMs == null, "A harness that never produced model output has no TTFT.");
            Assert.True((complete.ExecutionMs ?? 0) >= 1500, "Execution covers the time until the harness was killed (was " + complete.ExecutionMs + ").");

            RunAssignment missing = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x");
            missing.Spec.Executable = "garrison-executable-that-does-not-exist";
            RunCompleteRequest notInstalled = await Executor().ExecuteAsync(missing, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.True(notInstalled.ExecutionMs == null && notInstalled.TimeToFirstTokenMs == null, "No timing when the process never started.");
        }

        private static async Task FailedCheckpointMarkerAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x", "--fail", "--answer", "GARRISON_CONTINUATION_WAIT");
            assignment.Spec.Continuation = new ExecutionContinuation { SessionFormat = "garrison-fake-session-v1" };
            InMemoryRunReporter reporter = new InMemoryRunReporter();
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, reporter, token).ConfigureAwait(false);
            Assert.True(!String.IsNullOrEmpty(complete.SessionId), "Failed harness still reported its session");
            Assert.True((complete.ResultText ?? String.Empty).Contains("GARRISON_CONTINUATION_WAIT", StringComparison.Ordinal), "Failed harness emitted the checkpoint marker");
            Assert.Equal(RunStatusEnum.Failed, complete.Status, "Marker must not promote a failed harness to Suspended");
            Assert.Equal(RunOutcomeEnum.HarnessFailed, complete.Outcome, "Original failure outcome retained");
            Assert.Equal(1, complete.ExitCode, "Original failure exit code retained");
            Assert.True(complete.SnapshotArtifactId == null, "Failed execution must not upload a checkpoint");
        }

        private static async Task FailureAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x", "--fail");
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Failed, complete.Status, "Status");
            Assert.Equal(RunOutcomeEnum.HarnessFailed, complete.Outcome, "Outcome");
            Assert.Equal(1, complete.ExitCode, "Exit code");
        }

        private static async Task FakeExitCodeAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x", "--exit-code", "3");
            assignment.Spec.SuccessPolicy = SuccessPolicyEnum.FinalEvent;
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Failed, complete.Status, "Status");
            Assert.Equal(RunOutcomeEnum.HarnessFailed, complete.Outcome, "Outcome");
            Assert.Equal(3, complete.ExitCode, "Exit code");

            RunAssignment zero = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x", "--exit-code", "0");
            RunCompleteRequest succeeded = await Executor().ExecuteAsync(zero, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.Succeeded, succeeded.Status, "Exit code 0 still succeeds");
        }

        private static async Task NotInstalledAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x");
            assignment.Spec.Executable = "garrison-executable-that-does-not-exist";
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunOutcomeEnum.NotInstalled, complete.Outcome, "Outcome");
        }

        private static async Task TimeoutAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x", "--hang");
            assignment.Spec.TimeoutSeconds = 2;
            Stopwatch watch = Stopwatch.StartNew();
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunStatusEnum.TimedOut, complete.Status, "Status");
            Assert.True(watch.Elapsed.TotalSeconds < 20, "Timeout should be enforced promptly (took " + watch.Elapsed.TotalSeconds + "s).");
        }

        private static async Task OutputLimitAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("plain", OutputParserEnum.PlainText, "x", "--large-output", "5000");
            assignment.Spec.MaxOutputBytes = 20000;
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunOutcomeEnum.OutputLimitExceeded, complete.Outcome, "Outcome");
        }

        private static async Task CancellationAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x", "--hang");
            using (CancellationTokenSource cancel = new CancellationTokenSource(TimeSpan.FromSeconds(2)))
            {
                RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, new InMemoryRunReporter(), cancel.Token).ConfigureAwait(false);
                Assert.Equal(RunStatusEnum.Cancelled, complete.Status, "Status");
                Assert.Equal(RunOutcomeEnum.Cancelled, complete.Outcome, "Outcome");
            }
        }

        private static async Task PlaceholdersAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("mux", OutputParserEnum.MuxJsonl, "$GARRISON_HOME_DIR", "--output-last-message", "$GARRISON_CONFIG_DIR/out/last.txt");
            assignment.Spec.ResultSource = ResultSourceEnum.LastMessageFile;
            assignment.Spec.ResultFileName = "$GARRISON_CONFIG_DIR/out/last.txt";
            assignment.Spec.Workspace.Retention = WorkspaceRetentionEnum.Keep;
            ExecutionFile file = new ExecutionFile();
            file.BaseDirectory = FileBaseDirectoryEnum.Workspace;
            file.Path = "notes/check.txt";
            file.Content = "workspace=$GARRISON_WORKSPACE_DIR";
            assignment.Spec.Files.Add(file);

            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, new InMemoryRunReporter(), token).ConfigureAwait(false);
            RunDirectories directories = new RunDirectories(WorkRoot(), assignment.RunId);
            Assert.Equal(RunStatusEnum.Succeeded, complete.Status, "Status (" + complete.ErrorMessage + ")");
            Assert.Equal("Echo: " + directories.Home, complete.ResultText, "Stdin placeholder resolved and result read from the LastMessageFile");
            Assert.Equal("workspace=" + directories.Workspace, File.ReadAllText(Path.Combine(directories.Workspace, "notes", "check.txt")), "File content placeholder");
            Directory.Delete(directories.Root, true);
        }

        private static async Task PathTraversalAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x");
            ExecutionFile file = new ExecutionFile();
            file.BaseDirectory = FileBaseDirectoryEnum.Config;
            file.Path = "../../escaped-" + assignment.RunId + ".txt";
            file.Content = "nope";
            assignment.Spec.Files.Add(file);
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.Equal(RunOutcomeEnum.WorkspaceFailed, complete.Outcome, "Outcome");
            Assert.True(!File.Exists(Path.Combine(WorkRoot(), "escaped-" + assignment.RunId + ".txt")), "Escaped file must not be written.");
        }

        private static async Task ScrubbingAsync(CancellationToken token)
        {
            string secret = "sk-garrison-test-secret-98765";
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "prompt with " + secret, "--fail", "--stderr", "auth token " + secret);
            ExecutionEnvironmentVariable variable = new ExecutionEnvironmentVariable();
            variable.Name = "FAKE_API_KEY";
            variable.Value = secret;
            variable.IsSecret = true;
            assignment.Spec.Environment.Add(variable);
            InMemoryRunReporter reporter = new InMemoryRunReporter();
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, reporter, token).ConfigureAwait(false);
            Assert.True(!(complete.StderrTail ?? String.Empty).Contains(secret), "Stderr tail must be scrubbed.");
            Assert.True((complete.StderrTail ?? String.Empty).Contains("[REDACTED]"), "Stderr tail should show the redaction.");
            Assert.True(!(complete.ResultText ?? String.Empty).Contains(secret), "Result text must be scrubbed.");
            Assert.True(!reporter.Events().Any(e => (e.Text ?? String.Empty).Contains(secret) || (e.RawEventJson ?? String.Empty).Contains(secret)), "Events must be scrubbed.");
        }

        private static async Task EnvironmentAsync(CancellationToken token)
        {
            Environment.SetEnvironmentVariable("GARRISON_TEST_LEAK", "leaked");
            try
            {
                RunAssignment assignment = Assignment("plain", OutputParserEnum.PlainText, String.Empty);
                assignment.Spec.Executable = "/usr/bin/env";
                assignment.Spec.Arguments = new List<string>();
                assignment.Spec.IsolateHome = true;
                ExecutionEnvironmentVariable variable = new ExecutionEnvironmentVariable();
                variable.Name = "SPEC_VALUE";
                variable.Value = "home=$GARRISON_HOME_DIR";
                assignment.Spec.Environment.Add(variable);
                if (!File.Exists("/usr/bin/env")) return;

                RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, new InMemoryRunReporter(), token).ConfigureAwait(false);
                string output = complete.ResultText ?? String.Empty;
                RunDirectories directories = new RunDirectories(WorkRoot(), assignment.RunId);
                Assert.True(!output.Contains("GARRISON_TEST_LEAK"), "Non-allowlisted variables must not leak.");
                Assert.True(output.Contains("SPEC_VALUE=home=" + directories.Home), "Spec values with placeholders must be set.");
                Assert.True(output.Contains("HOME=" + directories.Home), "HOME must be isolated.");
                Assert.True(output.Contains("CODEX_HOME=" + Path.Combine(directories.Home, ".codex")), "CODEX_HOME must be isolated.");
                Assert.True(output.Contains("GARRISON_RUN_ID=" + assignment.RunId), "Run id must be exported.");
                Assert.True(!output.Contains("CLAUDE_CONFIG_DIR"), "CLAUDE_CONFIG_DIR is not set by default.");
            }
            finally
            {
                Environment.SetEnvironmentVariable("GARRISON_TEST_LEAK", null);
            }
        }

        private static Task PrivateDirectoriesAsync(CancellationToken token)
        {
            token.ThrowIfCancellationRequested();
            if (OperatingSystem.IsWindows()) return Task.CompletedTask;
            foreach (string parent in new[] { WorkRoot(), RunDirectories.ConversationsRoot(WorkRoot()) })
            {
                RunDirectories directories = new RunDirectories(parent, "private-" + Guid.NewGuid().ToString("N"));
                try
                {
                    directories.Create();
                    string[] paths = new[] { directories.Root, directories.Workspace, directories.Home, directories.Config };
                    UnixFileMode expected = UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute;
                    foreach (string path in paths)
                    {
                        Assert.Equal(expected, File.GetUnixFileMode(path), "Private fresh directory");
                        File.SetUnixFileMode(path, expected | UnixFileMode.GroupRead | UnixFileMode.GroupExecute | UnixFileMode.OtherRead);
                    }
                    directories.Create();
                    foreach (string path in paths) Assert.Equal(expected, File.GetUnixFileMode(path), "Reused directory tightened");
                }
                finally { if (Directory.Exists(directories.Root)) Directory.Delete(directories.Root, true); }
            }
            return Task.CompletedTask;
        }

        private static async Task RetentionAsync(CancellationToken token)
        {
            RunAssignment kept = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x", "--fail");
            kept.Spec.Workspace.Retention = WorkspaceRetentionEnum.KeepOnFailure;
            ExecutionWorkspaceFile seeded = new ExecutionWorkspaceFile();
            seeded.Path = "seed/readme.md";
            seeded.Content = "seeded";
            kept.Spec.Workspace.Kind = WorkspaceKindEnum.Seeded;
            kept.Spec.Workspace.Files.Add(seeded);
            await Executor().ExecuteAsync(kept, new InMemoryRunReporter(), token).ConfigureAwait(false);
            RunDirectories keptDirs = new RunDirectories(WorkRoot(), kept.RunId);
            Assert.Equal("seeded", File.ReadAllText(Path.Combine(keptDirs.Workspace, "seed", "readme.md")), "Seeded file kept on failure");
            Assert.True(!Directory.Exists(keptDirs.Config) && !Directory.Exists(keptDirs.Home), "Config and home are always removed.");
            Directory.Delete(keptDirs.Root, true);

            RunAssignment deleted = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x");
            deleted.Spec.Workspace.Retention = WorkspaceRetentionEnum.KeepOnFailure;
            await Executor().ExecuteAsync(deleted, new InMemoryRunReporter(), token).ConfigureAwait(false);
            Assert.True(!Directory.Exists(new RunDirectories(WorkRoot(), deleted.RunId).Root), "Successful run workspace removed under KeepOnFailure.");
        }

        private static Task RunDirectorySweepAsync(CancellationToken token)
        {
            string root = Path.Combine(Path.GetTempPath(), "garrison-sweep-tests", Guid.NewGuid().ToString("N"));
            try
            {
                ExecutorOptions options = new ExecutorOptions();
                options.WorkRoot = root;
                ProcessRunExecutor executor = new ProcessRunExecutor(options);
                DateTime old = DateTime.UtcNow.AddHours(-100);
                DateTime recent = DateTime.UtcNow.AddHours(-1);
                foreach (string name in new[] { "run_old", "run_kept", "run_active" })
                {
                    RunDirectories directories = new RunDirectories(root, name);
                    directories.Create();
                    File.WriteAllText(Path.Combine(directories.Config, "mcp.json"), "run token");
                    File.WriteAllText(Path.Combine(directories.Workspace, "result.txt"), "work");
                }
                Directory.CreateDirectory(Path.Combine(root, "conversations"));
                Directory.CreateDirectory(Path.Combine(root, "other"));
                Directory.SetLastWriteTimeUtc(Path.Combine(root, "run_old"), old);
                Directory.SetLastWriteTimeUtc(Path.Combine(root, "run_active"), old);
                Directory.SetLastWriteTimeUtc(Path.Combine(root, "run_kept"), recent);
                Directory.SetLastWriteTimeUtc(Path.Combine(root, "other"), old);

                int deleted = executor.SweepRunDirectories(TimeSpan.FromHours(72), new HashSet<string>(StringComparer.Ordinal) { "run_active" });
                Assert.Equal(1, deleted, "One run directory past the retention removed");
                Assert.True(!Directory.Exists(Path.Combine(root, "run_old")), "Old leftover run removed");
                RunDirectories kept = new RunDirectories(root, "run_kept");
                Assert.True(File.Exists(Path.Combine(kept.Workspace, "result.txt")), "A recent kept work directory stays");
                Assert.True(!Directory.Exists(kept.Config) && !Directory.Exists(kept.Home), "Leftover HOME and config are removed at once");
                Assert.True(Math.Abs((Directory.GetLastWriteTimeUtc(kept.Root) - recent).TotalSeconds) < 5, "Scrubbing keeps the retention clock");
                RunDirectories active = new RunDirectories(root, "run_active");
                Assert.True(File.Exists(Path.Combine(active.Config, "mcp.json")), "An active run is never touched");
                Assert.True(Directory.Exists(Path.Combine(root, "conversations")) && Directory.Exists(Path.Combine(root, "other")), "Only run directories are swept");

                Directory.SetLastWriteTimeUtc(kept.Root, old);
                Assert.Equal(0, executor.SweepRunDirectories(TimeSpan.Zero, new HashSet<string>(StringComparer.Ordinal) { "run_active" }), "Retention 0 keeps work directories");
                Assert.True(File.Exists(Path.Combine(kept.Workspace, "result.txt")), "Retention 0 kept the work directory");
            }
            finally
            {
                if (Directory.Exists(root)) Directory.Delete(root, true);
            }
            return Task.CompletedTask;
        }

        private static string[] Mirrors(string cacheRoot)
        {
            return Directory.Exists(cacheRoot) ? Directory.GetDirectories(cacheRoot, "*.git") : new string[0];
        }

        private static Dictionary<string, string> BrokenTransport(LocalGitFixture fixture)
        {
            // Every connection to the repository fails, the way a revoked credential or an unreachable host does.
            Dictionary<string, string> environment = new Dictionary<string, string>(fixture.Environment);
            environment["GIT_SSH_COMMAND"] = "false";
            return environment;
        }

        private static async Task GitMirrorRefsAsync(CancellationToken token)
        {
            if (OperatingSystem.IsWindows()) return;
            await using (LocalGitFixture fixture = await LocalGitFixture.CreateAsync(token).ConfigureAwait(false))
            {
                await fixture.CreateRefAsync("refs/pull/1/head", token).ConfigureAwait(false);
                await fixture.CreateRefAsync("refs/tags/v1", token).ConfigureAwait(false);
                await fixture.CreateRefAsync("refs/heads/feature", token).ConfigureAwait(false);
                WorkspacePreparer preparer = new WorkspacePreparer { GitCacheRoot = Path.Combine(fixture.Root, "cache") };
                ExecutionWorkspace workspace = new ExecutionWorkspace { Kind = WorkspaceKindEnum.GitRepository, GitUrl = fixture.Url, GitRef = "main", GitDepth = 1 };
                RunDirectories run = new RunDirectories(fixture.Root, "refs");
                run.Create();
                await preparer.PrepareAsync(workspace, run, fixture.Environment, "ten_refs", token).ConfigureAwait(false);
                string[] mirrors = Mirrors(preparer.GitCacheRoot!);
                Assert.Equal(1, mirrors.Length, "One mirror created");
                string mirror = mirrors[0];
                Assert.True(await fixture.GitSucceedsAsync(new[] { "-C", mirror, "rev-parse", "--verify", "--quiet", "refs/heads/main" }, token).ConfigureAwait(false), "The mirror has the main branch");
                Assert.True(await fixture.GitSucceedsAsync(new[] { "-C", mirror, "rev-parse", "--verify", "--quiet", "refs/heads/feature" }, token).ConfigureAwait(false), "The mirror has other branches");
                Assert.True(await fixture.GitSucceedsAsync(new[] { "-C", mirror, "rev-parse", "--verify", "--quiet", "refs/tags/v1" }, token).ConfigureAwait(false), "The mirror has tags");
                Assert.True(!await fixture.GitSucceedsAsync(new[] { "-C", mirror, "rev-parse", "--verify", "--quiet", "refs/pull/1/head" }, token).ConfigureAwait(false), "The mirror must not hold pull request refs");
                Assert.True(!await fixture.GitSucceedsAsync(new[] { "-C", mirror, "config", "--get-regexp", "^remote\\." }, token).ConfigureAwait(false), "The mirror config names no remote");
                Assert.True(!File.Exists(Path.Combine(run.Workspace, ".git", "objects", "info", "alternates")), "The clone is dissociated from the mirror");
                Assert.Equal("immutable payload\n", await File.ReadAllTextAsync(Path.Combine(run.Workspace, "payload.txt"), token).ConfigureAwait(false), "Clone content");
            }
        }

        private static async Task GitMirrorRefreshWindowAsync(CancellationToken token)
        {
            if (OperatingSystem.IsWindows()) return;
            await using (LocalGitFixture fixture = await LocalGitFixture.CreateAsync(token).ConfigureAwait(false))
            {
                string cache = Path.Combine(fixture.Root, "cache");
                WorkspacePreparer windowed = new WorkspacePreparer { GitCacheRoot = cache, GitCacheRefreshSeconds = 60 };
                ExecutionWorkspace workspace = new ExecutionWorkspace { Kind = WorkspaceKindEnum.GitRepository, GitUrl = fixture.Url, GitRef = "main", GitPassword = "token-one" };
                RunDirectories first = new RunDirectories(fixture.Root, "first");
                first.Create();
                await windowed.PrepareAsync(workspace, first, fixture.Environment, "ten_window", token).ConfigureAwait(false);
                string mirror = Mirrors(cache).Single();

                // Within the window the mirror is not fetched into, but the clone still reaches the repository and gets
                // the newer commit itself.
                string newer = await fixture.CommitAsync("second payload\n", token).ConfigureAwait(false);
                RunDirectories second = new RunDirectories(fixture.Root, "second");
                second.Create();
                workspace.GitPassword = "token-two";
                await windowed.PrepareAsync(workspace, second, fixture.Environment, "ten_window", token).ConfigureAwait(false);
                Assert.True(workspace.MirrorCacheHit, "A recently refreshed mirror is used");
                Assert.True(!await fixture.GitSucceedsAsync(new[] { "-C", mirror, "cat-file", "-e", newer + "^{commit}" }, token).ConfigureAwait(false), "The refresh was skipped within the window");
                Assert.Equal("second payload\n", await File.ReadAllTextAsync(Path.Combine(second.Workspace, "payload.txt"), token).ConfigureAwait(false), "The clone fetched the newer commit from the repository");

                // A run that cannot reach the repository gets no workspace even though the warm mirror skipped its refresh.
                RunDirectories refused = new RunDirectories(fixture.Root, "refused");
                refused.Create();
                bool failed = false;
                try { await windowed.PrepareAsync(workspace, refused, BrokenTransport(fixture), "ten_window", token).ConfigureAwait(false); }
                catch (InvalidOperationException) { failed = true; }
                Assert.True(failed, "A run whose transport or credential fails must not get a workspace from the warm mirror");
                Assert.True(!File.Exists(Path.Combine(refused.Workspace, "payload.txt")), "No repository content reached the refused run");

                // With a window of 0 every clone refreshes the mirror first.
                WorkspacePreparer always = new WorkspacePreparer { GitCacheRoot = cache, GitCacheRefreshSeconds = 0 };
                RunDirectories third = new RunDirectories(fixture.Root, "third");
                third.Create();
                await always.PrepareAsync(workspace, third, fixture.Environment, "ten_window", token).ConfigureAwait(false);
                Assert.True(workspace.MirrorCacheHit, "The refreshed mirror is a hit");
                Assert.True(await fixture.GitSucceedsAsync(new[] { "-C", mirror, "cat-file", "-e", newer + "^{commit}" }, token).ConfigureAwait(false), "GitCacheRefreshSeconds 0 refreshes before the clone");
            }
        }

        private static async Task GitMirrorFailureBackoffAsync(CancellationToken token)
        {
            if (OperatingSystem.IsWindows()) return;
            await using (LocalGitFixture fixture = await LocalGitFixture.CreateAsync(token).ConfigureAwait(false))
            {
                string cache = Path.Combine(fixture.Root, "cache");
                WorkspacePreparer preparer = new WorkspacePreparer { GitCacheRoot = cache, GitCacheFailureBackoffSeconds = 1800 };
                ExecutionWorkspace workspace = new ExecutionWorkspace { Kind = WorkspaceKindEnum.GitRepository, GitUrl = fixture.Url, GitRef = "main" };
                RunDirectories broken = new RunDirectories(fixture.Root, "broken");
                broken.Create();
                bool failed = false;
                try { await preparer.PrepareAsync(workspace, broken, BrokenTransport(fixture), "ten_backoff", token).ConfigureAwait(false); }
                catch (InvalidOperationException) { failed = true; }
                Assert.True(failed, "The clone fails while the repository is unreachable");
                Assert.Equal(0, Mirrors(cache).Length, "A failed mirror is removed");

                // The repository is back, but the key is backed off: the run clones normally and no mirror is attempted.
                RunDirectories next = new RunDirectories(fixture.Root, "next");
                next.Create();
                await preparer.PrepareAsync(workspace, next, fixture.Environment, "ten_backoff", token).ConfigureAwait(false);
                Assert.True(!workspace.MirrorCacheHit, "No mirror hit during the backoff");
                Assert.Equal(0, Mirrors(cache).Length, "No mirror is created during the backoff");
                Assert.Equal("immutable payload\n", await File.ReadAllTextAsync(Path.Combine(next.Workspace, "payload.txt"), token).ConfigureAwait(false), "The normal clone worked");

                // Another tenant's key is not backed off.
                RunDirectories other = new RunDirectories(fixture.Root, "other");
                other.Create();
                await preparer.PrepareAsync(workspace, other, fixture.Environment, "ten_backoff_other", token).ConfigureAwait(false);
                Assert.Equal(1, Mirrors(cache).Length, "A different key still builds its mirror");

                // Once the backoff has passed (0 here) the key is tried again.
                WorkspacePreparer retry = new WorkspacePreparer { GitCacheRoot = cache, GitCacheFailureBackoffSeconds = 0 };
                RunDirectories retried = new RunDirectories(fixture.Root, "retried");
                retried.Create();
                await retry.PrepareAsync(workspace, retried, fixture.Environment, "ten_backoff", token).ConfigureAwait(false);
                Assert.Equal(2, Mirrors(cache).Length, "After the backoff the mirror is created");
            }
        }

        private static async Task DiskSpaceGateAsync(CancellationToken token)
        {
            string root = Path.Combine(Path.GetTempPath(), "garrison-disk-gate-" + Guid.NewGuid().ToString("N"));
            try
            {
                Directory.CreateDirectory(root);
                List<string> warnings = new List<string>();
                List<string> infos = new List<string>();

                // A real DriveInfo reading against a floor no disk can meet; the directory need not exist yet.
                DiskSpaceGate huge = new DiskSpaceGate(Path.Combine(root, "not-yet", "work"), Int64.MaxValue, m => warnings.Add(m), m => infos.Add(m));
                huge.CacheMilliseconds = 0;
                Assert.True(!huge.Check(), "A floor above the free space closes the gate");
                Assert.True(!huge.Check(), "The gate stays closed");
                Assert.True(huge.LastFreeBytes > 0, "The free space was read from the volume");
                Assert.Equal(1, warnings.Count, "Closing is logged once, not on every check");

                DiskSpaceGate off = new DiskSpaceGate(root, 0);
                Assert.True(off.Check(), "MinFreeDiskBytes 0 disables the check");

                warnings.Clear();
                long free = 100;
                DiskSpaceGate probed = new DiskSpaceGate(root, 1000, m => warnings.Add(m), m => infos.Add(m));
                probed.CacheMilliseconds = 0;
                probed.FreeBytesProbe = path => free;
                Assert.True(!probed.Check(), "Below the floor");
                free = 5000;
                Assert.True(probed.Check(), "Space returned");
                Assert.True(probed.Check(), "Still open");
                Assert.Equal(1, warnings.Count, "One warning for the close");
                Assert.Equal(1, infos.Count, "One message for the reopen");
                probed.FreeBytesProbe = path => throw new IOException("device error");
                Assert.True(!probed.Check(), "A volume whose free space cannot be read closes the gate");

                DiskSpaceGate cached = new DiskSpaceGate(root, 1000);
                cached.CacheMilliseconds = 60000;
                free = 5000;
                cached.FreeBytesProbe = path => free;
                Assert.True(cached.Check(), "Open");
                free = 1;
                Assert.True(cached.Check(), "A reading is reused within CacheMilliseconds");

                // The host leases nothing and reports not-ready while the gate is closed.
                using (FakeNodeServer server = new FakeNodeServer())
                {
                    WorkerSettings settings = HostSettings(server);
                    settings.MinFreeDiskBytes = Int64.MaxValue;
                    await using (WorkerHost host = new WorkerHost(settings, Quiet(settings)))
                    {
                        await host.StartAsync(false).ConfigureAwait(false);
                        RunAssignment assignment = Assignment("codex", OutputParserEnum.CodexJsonl, "never leased");
                        server.Pending.Enqueue(assignment);
                        DateTime deadline = DateTime.UtcNow.AddSeconds(20);
                        while (!host.Registered && DateTime.UtcNow < deadline) await Task.Delay(50, token).ConfigureAwait(false);
                        Assert.True(host.Registered, "The host registers");
                        await Task.Delay(2500, token).ConfigureAwait(false);
                        Assert.Equal(1, server.Pending.Count, "No run is leased below the disk floor");
                        Assert.True(!server.Started.ContainsKey(assignment.RunId), "No run started");
                        WorkerHealth health = host.Health();
                        Assert.True(health.LowDisk, "Health reports the low disk");
                        Assert.True(!health.Ready, "Health is not ready below the disk floor");
                        Assert.Equal("not-ready", health.Status, "Status");
                        Assert.True(health.FreeDiskBytes != null && health.FreeDiskBytes > 0, "Health reports the free space");
                        server.Pending.TryDequeue(out RunAssignment? _);
                    }
                }
            }
            finally
            {
                if (Directory.Exists(root)) Directory.Delete(root, true);
            }
        }

        private static Task GitMirrorEvictionAsync(CancellationToken token)
        {
            string root = Path.Combine(Path.GetTempPath(), "garrison-mirror-tests", Guid.NewGuid().ToString("N"));
            try
            {
                Dictionary<string, DateTime> mirrors = new Dictionary<string, DateTime>(StringComparer.Ordinal)
                {
                    { "idle.git", DateTime.UtcNow.AddHours(-200) },
                    { "older.git", DateTime.UtcNow.AddHours(-5) },
                    { "old.git", DateTime.UtcNow.AddHours(-3) },
                    { "fresh.git", DateTime.UtcNow.AddMinutes(-10) }
                };
                foreach (KeyValuePair<string, DateTime> mirror in mirrors)
                {
                    string directory = Path.Combine(root, mirror.Key);
                    Directory.CreateDirectory(Path.Combine(directory, "objects"));
                    File.WriteAllBytes(Path.Combine(directory, "objects", "pack"), new byte[1000]);
                    Directory.SetLastWriteTimeUtc(directory, mirror.Value);
                }
                Directory.CreateDirectory(Path.Combine(root, "not-a-mirror"));

                Assert.Equal(0, WorkspacePreparer.SweepMirrors(Path.Combine(root, "missing"), TimeSpan.FromHours(1), 1, null), "A missing cache evicts nothing");
                Assert.Equal(0, WorkspacePreparer.SweepMirrors(root, TimeSpan.Zero, 0, null), "Both limits off evicts nothing");

                // 4000 bytes against a 500 byte limit: idle goes by age, then older and old by size, oldest first. Fresh keeps
                // the cache over the limit but stays, because it was used in the last two hours.
                int deleted = WorkspacePreparer.SweepMirrors(root, TimeSpan.FromHours(168), 500, null);
                Assert.Equal(3, deleted, "Idle and least recently used mirrors evicted");
                Assert.True(Directory.Exists(Path.Combine(root, "fresh.git")), "A recently used mirror is spared even over the limit");
                Assert.True(Directory.Exists(Path.Combine(root, "not-a-mirror")), "Only mirrors are evicted");
            }
            finally
            {
                if (Directory.Exists(root)) Directory.Delete(root, true);
            }
            return Task.CompletedTask;
        }

        private static async Task McpPreflightAsync(CancellationToken token)
        {
            RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x");
            ExecutionMcpCheck check = new ExecutionMcpCheck();
            check.Name = "garrison";
            check.Url = "http://127.0.0.1:" + TestServerHost.FreePort();
            check.RequiredTools.Add("garrison_invoke_agent");
            assignment.Spec.McpPreflight.Add(check);
            InMemoryRunReporter reporter = new InMemoryRunReporter();
            RunCompleteRequest complete = await Executor().ExecuteAsync(assignment, reporter, token).ConfigureAwait(false);
            Assert.Equal(RunOutcomeEnum.McpPreflightFailed, complete.Outcome, "Outcome");
            Assert.True(!reporter.Started, "The harness must not launch after a failed pre-flight.");
        }

        private static async Task SdkTokenRefreshAsync(CancellationToken token)
        {
            using FakeNodeServer server = new FakeNodeServer();
            using Garrison.Worker.Protocol.NodeProtocolClient client = new Garrison.Worker.Protocol.NodeProtocolClient(server.BaseUrl, "node-access", "node-secret");
            server.RejectNextEventToken();
            await client.EventsAsync("run-auth", new RunEventsRequest { NodeId = "node", Epoch = 1, Events = new List<RunEventReport> { new RunEventReport { Sequence = 1, Text = "preserved" } } }, token).ConfigureAwait(false);
            Assert.Equal(2, server.TokenCalls, "Initial authentication plus one refresh");
            Assert.Equal(1, server.Events.Count, "Only the accepted delivery is recorded");
            Assert.Equal("preserved", server.Events.Single().Text, "Payload survives retry");
        }

        private static WorkerSettings HostSettings(FakeNodeServer server)
        {
            WorkerSettings settings = new WorkerSettings();
            settings.Telemetry.Enabled = false;
            settings.ServerUrl = server.BaseUrl;
            settings.NodeName = "test-worker-" + Guid.NewGuid().ToString("N").Substring(0, 6);
            settings.WorkRoot = WorkRoot();
            settings.MaxConcurrentRuns = 2;
            settings.EventFlushIntervalMs = 50;
            settings.CompletionRetrySeconds = 30;
            settings.DrainTimeoutSeconds = 5;
            settings.ProbeIntervalSeconds = 0;
            settings.EnvironmentAllowlist = new List<string> { "PATH", "DOTNET_ROOT", "TMPDIR" };
            HarnessProbeSettings probe = new HarnessProbeSettings();
            probe.HarnessType = HarnessTypeEnum.Generic;
            probe.Executable = DotnetHost();
            probe.Arguments = new List<string> { FakeHarnessDll(), "--version" };
            probe.Label = "fake";
            settings.Probes = new List<HarnessProbeSettings> { probe };
            settings.Logging.ConsoleLogging = Environment.GetEnvironmentVariable("GARRISON_TEST_LOGS") == "true";
            return settings;
        }

        private static async Task MuxNamedEndpointAsync(CancellationToken token)
        {
            string root = Path.Combine(Path.GetTempPath(), "garrison-mux-endpoint-" + Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(root);
            try
            {
                await File.WriteAllTextAsync(Path.Combine(root, "endpoints.json"), Serializer.Serialize(new { endpoints = new[] {
                    new { name = "local", adapterType = "ollama", baseUrl = "http://127.0.0.1:11434", model = "configured-model", apiKey = "test-endpoint-credential" },
                    new { name = "other", adapterType = "openai", baseUrl = "http://127.0.0.1:9999", model = "other-model", apiKey = "${UNUSED_ENDPOINT_SECRET}" }
                } }), token).ConfigureAwait(false);
                ExecutionSpec spec = new ExecutionSpec { HarnessType = HarnessTypeEnum.Mux, Arguments = new List<string> { "--print", "-e", "local" } };
                Dictionary<string, string> environment = new Dictionary<string, string>();
                List<string> secrets = await MuxEndpointPreparer.PrepareAsync(spec, root, environment, token).ConfigureAwait(false);
                ExecutionFile file = spec.Files.Single();
                Assert.True(file.IsSecret && file.Mode == "600", "Worker endpoint configuration is private");
                Assert.True(file.Content.Contains("configured-model", StringComparison.Ordinal) && !file.Content.Contains("other-model", StringComparison.Ordinal), "Only the selected endpoint is copied, preserving its model");
                Assert.True(secrets.Contains("test-endpoint-credential") && environment.Count == 0, "Endpoint credential joins output redaction; unused endpoint variables are not loaded");
                ExecutionSpec missing = new ExecutionSpec { HarnessType = HarnessTypeEnum.Mux, Arguments = new List<string> { "-e", "missing" } };
                bool rejected = false;
                try { await MuxEndpointPreparer.PrepareAsync(missing, root, environment, token).ConfigureAwait(false); }
                catch (InvalidOperationException e) { rejected = e.Message.Contains("missing", StringComparison.Ordinal) && e.Message.Contains("not configured", StringComparison.Ordinal); }
                Assert.True(rejected, "An unknown endpoint names the missing configuration instead of synthesizing a URL");
                environment["UNUSED_ENDPOINT_SECRET"] = "resolved-endpoint-credential";
                ExecutionSpec referenced = new ExecutionSpec { HarnessType = HarnessTypeEnum.Mux, Arguments = new List<string> { "-e", "other" } };
                List<string> referencedSecrets = await MuxEndpointPreparer.PrepareAsync(referenced, root, environment, token).ConfigureAwait(false);
                Assert.True(referencedSecrets.Contains("resolved-endpoint-credential"), "Selected endpoint environment credentials join output redaction");
                Assert.True(!referenced.Files.Single().Content.Contains("configured-model", StringComparison.Ordinal), "Another endpoint never inherits the first endpoint's configuration");
            }
            finally { Directory.Delete(root, true); }
        }

        private static async Task MuxProbeVersionAsync(CancellationToken token)
        {
            HarnessProbeSettings mux = WorkerSettings.DefaultProbes().Single(p => p.HarnessType == HarnessTypeEnum.Mux);
            Assert.Equal("mux", mux.Executable, "Default Mux probe executable");
            Assert.Equal("--version", mux.Arguments.Single(), "Default Mux probe argument");
            if (OperatingSystem.IsWindows()) return;

            // Mux 1.3.0 prints "mux v1.3.0"; the probe must report the bare version.
            HarnessProbe probe = new HarnessProbe();
            NodeCapabilityReport report = await probe.ProbeAsync(HarnessTypeEnum.Mux, "/bin/sh", new List<string> { "-c", "echo mux v1.3.0" }, new Dictionary<string, string>(), token).ConfigureAwait(false);
            Assert.True(report.Available, "Probe available: " + report.Detail);
            Assert.Equal("1.3.0", report.Version, "Probe version");
        }

        private static LoggingModule Quiet(WorkerSettings settings)
        {
            LoggingModule logging = new LoggingModule();
            logging.Settings.EnableConsole = settings.Logging.ConsoleLogging;
            return logging;
        }

        private static async Task HostRoundTripAsync(CancellationToken token)
        {
            using (FakeNodeServer server = new FakeNodeServer())
            {
                WorkerSettings settings = HostSettings(server);
                await using (WorkerHost host = new WorkerHost(settings, Quiet(settings)))
                {
                    await host.StartAsync(false).ConfigureAwait(false);
                    RunAssignment assignment = Assignment("codex", OutputParserEnum.CodexJsonl, "round trip", "--delay-ms", "10");
                    server.Pending.Enqueue(assignment);

                    RunCompleteRequest complete = await server.WaitForCompletionAsync(assignment.RunId, TimeSpan.FromSeconds(60)).ConfigureAwait(false);
                    Assert.Equal(RunStatusEnum.Succeeded, complete.Status, "Status (" + complete.ErrorMessage + ")");
                    Assert.Equal("nod_fake", complete.NodeId, "Node id");
                    Assert.Equal(1L, complete.Epoch, "Epoch");
                    Assert.Equal("Echo: round trip", complete.ResultText, "Result");
                    Assert.True(server.Started.ContainsKey(assignment.RunId), "Started report expected.");

                    NodeRegisterRequest registration = Assert.NotNull(server.Registrations.FirstOrDefault(), "Registration");
                    Assert.True(registration.Capabilities.Any(c => c.Available && c.Version == "1.0.0"), "Fake harness capability reported.");
                    Assert.Equal("true", registration.Labels.GetValueOrDefault("garrison.io/harness-fake"), "Capability label");

                    List<RunEventReport> events = server.Events.ToList();
                    AssertSequences(events);
                    Assert.True(events.Any(e => e.EventType == RunEventTypeEnum.Result), "Result event delivered before completion.");
                    Assert.True(host.Health().Ready, "Host should be ready.");
                }
            }
        }

        private static async Task HostBufferReplayAsync(CancellationToken token)
        {
            using (FakeNodeServer server = new FakeNodeServer())
            {
                server.FailNextEventCalls(3);
                WorkerSettings settings = HostSettings(server);
                await using (WorkerHost host = new WorkerHost(settings, Quiet(settings)))
                {
                    await host.StartAsync(false).ConfigureAwait(false);
                    RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "buffered events", "--delay-ms", "20");
                    server.Pending.Enqueue(assignment);
                    RunCompleteRequest complete = await server.WaitForCompletionAsync(assignment.RunId, TimeSpan.FromSeconds(90)).ConfigureAwait(false);
                    Assert.Equal(RunStatusEnum.Succeeded, complete.Status, "Status");
                    List<RunEventReport> events = server.Events.ToList();
                    AssertSequences(events);
                    Assert.Equal(events.Count, events.Select(e => e.Sequence).Distinct().Count(), "No duplicates");
                }
            }
        }

        private static async Task HostCancelAsync(CancellationToken token)
        {
            using (FakeNodeServer server = new FakeNodeServer())
            {
                WorkerSettings settings = HostSettings(server);
                await using (WorkerHost host = new WorkerHost(settings, Quiet(settings)))
                {
                    await host.StartAsync(false).ConfigureAwait(false);
                    RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x", "--hang");
                    server.Pending.Enqueue(assignment);
                    DateTime deadline = DateTime.UtcNow.AddSeconds(30);
                    while (!server.Started.ContainsKey(assignment.RunId) && DateTime.UtcNow < deadline) await Task.Delay(100, token).ConfigureAwait(false);
                    server.CancelRequests.Enqueue(assignment.RunId);
                    RunCompleteRequest complete = await server.WaitForCompletionAsync(assignment.RunId, TimeSpan.FromSeconds(30)).ConfigureAwait(false);
                    Assert.Equal(RunStatusEnum.Cancelled, complete.Status, "Status");
                }
            }
        }

        private static async Task HostStaleAsync(CancellationToken token)
        {
            using (FakeNodeServer server = new FakeNodeServer())
            {
                WorkerSettings settings = HostSettings(server);
                await using (WorkerHost host = new WorkerHost(settings, Quiet(settings)))
                {
                    await host.StartAsync(false).ConfigureAwait(false);
                    RunAssignment assignment = Assignment("claude", OutputParserEnum.ClaudeStreamJson, "x", "--hang");
                    server.StaleRuns[assignment.RunId] = true;
                    server.Pending.Enqueue(assignment);
                    DateTime deadline = DateTime.UtcNow.AddSeconds(30);
                    while (host.CompletedRuns == 0 && DateTime.UtcNow < deadline) await Task.Delay(100, token).ConfigureAwait(false);
                    Assert.Equal(1L, host.CompletedRuns, "The stale run should end promptly.");
                    Assert.True(!server.Completions.ContainsKey(assignment.RunId), "No completion is reported for a stale lease.");
                }
            }
        }

        private static Task SettingsAsync(CancellationToken token)
        {
            Environment.SetEnvironmentVariable("GARRISON_WORKER_MAX_CONCURRENT_RUNS", "9999");
            Environment.SetEnvironmentVariable("GARRISON_WORKER_LABELS", "zone=a, gpu = true");
            Environment.SetEnvironmentVariable("GARRISON_WORKER_NODE_NAME", "post-7");
            Environment.SetEnvironmentVariable("GARRISON_WORKER_CONTAINERIZED", "true");
            Environment.SetEnvironmentVariable("GARRISON_WORKER_MIN_FREE_DISK_BYTES", "1048576");
            Environment.SetEnvironmentVariable("GARRISON_WORKER_GIT_CACHE_REFRESH_SECONDS", "99999");
            Environment.SetEnvironmentVariable("GARRISON_WORKER_GIT_CACHE_FAILURE_BACKOFF_SECONDS", "120");
            Environment.SetEnvironmentVariable("GARRISON_WORKER_GIT_CACHE_TIMEOUT_SECONDS", "1");
            try
            {
                WorkerSettings defaults = new WorkerSettings();
                Assert.Equal(2147483648L, defaults.MinFreeDiskBytes, "Default disk floor is 2 GiB");
                Assert.Equal(60, defaults.GitCacheRefreshSeconds, "Default refresh window");
                Assert.Equal(1800, defaults.GitCacheFailureBackoffSeconds, "Default failure backoff");
                Assert.Equal(600, defaults.GitCacheTimeoutSeconds, "Default mirror timeout");
                defaults.MinFreeDiskBytes = -5;
                Assert.Equal(0L, defaults.MinFreeDiskBytes, "Negative disk floor clamps to 0");
                Assert.True(!new WorkerSettings().Containerized, "A worker is not containerized unless it says so (G-29)");
                WorkerSettings settings = new WorkerSettings();
            settings.Telemetry.Enabled = false;
                settings.Telemetry.Enabled = false;
                settings.ApplyEnvironment();
                Assert.Equal(256, settings.MaxConcurrentRuns, "Clamped capacity");
                Assert.Equal("a", settings.Labels["zone"], "Label zone");
                Assert.Equal("true", settings.Labels["gpu"], "Label gpu");
                Assert.Equal("default", settings.Labels["garrison.io/pool"], "Default label kept");
                Assert.Equal("post-7", settings.EffectiveNodeName, "Node name");
                Assert.True(settings.Containerized, "GARRISON_WORKER_CONTAINERIZED sets Containerized");
                Assert.Equal("http://127.0.0.1:8700", settings.ServerUrl, "Default server URL uses 127.0.0.1");
                Assert.Equal(1048576L, settings.MinFreeDiskBytes, "GARRISON_WORKER_MIN_FREE_DISK_BYTES");
                Assert.Equal(3600, settings.GitCacheRefreshSeconds, "Refresh window clamps to 3600");
                Assert.Equal(120, settings.GitCacheFailureBackoffSeconds, "GARRISON_WORKER_GIT_CACHE_FAILURE_BACKOFF_SECONDS");
                Assert.Equal(10, settings.GitCacheTimeoutSeconds, "Mirror timeout clamps to 10");
            }
            finally
            {
                Environment.SetEnvironmentVariable("GARRISON_WORKER_MAX_CONCURRENT_RUNS", null);
                Environment.SetEnvironmentVariable("GARRISON_WORKER_LABELS", null);
                Environment.SetEnvironmentVariable("GARRISON_WORKER_NODE_NAME", null);
                Environment.SetEnvironmentVariable("GARRISON_WORKER_CONTAINERIZED", null);
                Environment.SetEnvironmentVariable("GARRISON_WORKER_MIN_FREE_DISK_BYTES", null);
                Environment.SetEnvironmentVariable("GARRISON_WORKER_GIT_CACHE_REFRESH_SECONDS", null);
                Environment.SetEnvironmentVariable("GARRISON_WORKER_GIT_CACHE_FAILURE_BACKOFF_SECONDS", null);
                Environment.SetEnvironmentVariable("GARRISON_WORKER_GIT_CACHE_TIMEOUT_SECONDS", null);
            }
            return Task.CompletedTask;
        }

        #endregion
    }
}
