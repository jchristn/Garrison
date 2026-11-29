namespace Test.Shared.Suites
{
    using System;
    using System.Collections.Generic;
    using System.Linq;
    using System.Net.Http;
    using System.Threading;
    using System.Threading.Tasks;
    using Garrison.Core.Database;
    using Garrison.Core.Enums;
    using Garrison.Core.Models;
    using Garrison.Core.Protocol;
    using Garrison.Core.Requests;
    using Garrison.Core.Responses;
    using Garrison.Server.Runtime;
    using Test.Shared.Infrastructure;
    using Touchstone.Core;

    /// <summary>
    /// Control-plane database load: suspended runs resume on their events instead of a 2 second poll, the slow safety
    /// sweep walks every suspended run with a cursor, a node whose runs keep failing at workspace setup is cordoned
    /// automatically (and the streak resets on success), and one heartbeat renews every lease of a node in one statement.
    /// </summary>
    public static class ControlPlaneLoadSuite
    {
        #region Public-Methods

        /// <summary>
        /// Build the suites.
        /// </summary>
        /// <returns>Suites.</returns>
        public static List<TestSuiteDescriptor> Build()
        {
            List<TestSuiteDescriptor> suites = new List<TestSuiteDescriptor>();
            foreach (DatabaseTypeEnum provider in TestEnvironment.Providers())
            {
                string id = "cp-load-" + provider.ToString().ToLowerInvariant();
                string suffix = " (" + provider + ")";
                List<TestCaseDescriptor> cases = new List<TestCaseDescriptor>();
                cases.Add(new TestCaseDescriptor(id, "resume-on-event", "A suspended parent resumes as soon as its child finishes (worker report or cancellation), with no safety sweep; a parent with another unfinished child stays suspended" + suffix, ct => ResumeOnEventAsync(provider, ct)));
                cases.Add(new TestCaseDescriptor(id, "sweep-cursor", "The safety sweep walks suspended runs by cursor, reaching ready runs beyond a first batch of blocked ones, and records no run database usage for read-only checks" + suffix, ct => SweepCursorAsync(provider, ct)));
                cases.Add(new TestCaseDescriptor(id, "auto-cordon", "A node is cordoned once after N runs in a row end WorkspaceFailed or InternalError across deployments, with a reason and one audit record; success resets the streak; one deployment alone, cancellations, and 0 do not cordon; uncordon resets" + suffix, ct => AutoCordonAsync(provider, ct)));
                cases.Add(new TestCaseDescriptor(id, "batched-lease-renewal", "One heartbeat renews every active lease of a node (450 runs, past one statement's parameter chunk), reports wrong-epoch and foreign leases lost, and returns cancellations from the same read" + suffix, ct => BatchedLeaseRenewalAsync(provider, ct)));
                suites.Add(new TestSuiteDescriptor(id, "Control-plane database load" + suffix, cases));
            }
            return suites;
        }

        #endregion

        #region Private-Methods

        private static async Task ResumeOnEventAsync(DatabaseTypeEnum provider, CancellationToken token)
        {
            await using (TestServerHost host = await TestServerHost.StartAsync(provider, token: token).ConfigureAwait(false))
            {
                // No safety sweep: only the events can resume these parents.
                host.Server.Context.Get<MaintenanceService>().Continuations = null;
                DatabaseDriverBase database = host.Server.Context.Database;
                Node node = await database.Nodes.CreateAsync(new Node { Name = "load-resume-" + Guid.NewGuid().ToString("N").Substring(0, 8) }, token).ConfigureAwait(false);

                Run reported = await SuspendedAsync(database, host.TenantId, null, token).ConfigureAwait(false);
                Run child = await LeasedAsync(database, host.TenantId, node.Id, "dep_load_a", reported.Id, token).ConfigureAwait(false);
                await CompleteAsync(host, child, node.Id, RunStatusEnum.Succeeded, RunOutcomeEnum.Succeeded, token).ConfigureAwait(false);
                Assert.Equal(RunStatusEnum.Queued, (await database.Runs.ReadAsync(host.TenantId, reported.Id, token).ConfigureAwait(false))!.Status, "The parent resumed when its child's worker reported");

                Run cancelled = await SuspendedAsync(database, host.TenantId, null, token).ConfigureAwait(false);
                Run queuedChild = await database.Runs.CreateAsync(new Run { TenantId = host.TenantId, AgentId = "agt_load", AgentName = "load", DeploymentId = "dep_load_a", ParentRunId = cancelled.Id, Status = RunStatusEnum.Queued }, token).ConfigureAwait(false);
                await host.Server.Context.Get<RunService>().CancelAsync(queuedChild, token).ConfigureAwait(false);
                Assert.Equal(RunStatusEnum.Queued, (await database.Runs.ReadAsync(host.TenantId, cancelled.Id, token).ConfigureAwait(false))!.Status, "The parent resumed when its queued child was cancelled");

                Run waiting = await SuspendedAsync(database, host.TenantId, null, token).ConfigureAwait(false);
                Run first = await LeasedAsync(database, host.TenantId, node.Id, "dep_load_a", waiting.Id, token).ConfigureAwait(false);
                await LeasedAsync(database, host.TenantId, node.Id, "dep_load_a", waiting.Id, token).ConfigureAwait(false);
                await CompleteAsync(host, first, node.Id, RunStatusEnum.Succeeded, RunOutcomeEnum.Succeeded, token).ConfigureAwait(false);
                Assert.Equal(RunStatusEnum.Suspended, (await database.Runs.ReadAsync(host.TenantId, waiting.Id, token).ConfigureAwait(false))!.Status, "A parent with an unfinished child stays suspended");
            }
        }

        private static async Task SweepCursorAsync(DatabaseTypeEnum provider, CancellationToken token)
        {
            await using (TestServerHost host = await TestServerHost.StartAsync(provider, token: token).ConfigureAwait(false))
            {
                host.Server.Context.Get<MaintenanceService>().Continuations = null;
                DatabaseDriverBase database = host.Server.Context.Database;
                ContinuationService continuations = host.Server.Context.Get<ContinuationService>();
                continuations.SweepBatchSize = 3;
                Node node = await database.Nodes.CreateAsync(new Node { Name = "load-sweep-" + Guid.NewGuid().ToString("N").Substring(0, 8) }, token).ConfigureAwait(false);

                // Identifiers sort the three blocked parents first, as the oldest rows did before.
                List<Run> blocked = new List<Run>();
                for (int i = 0; i < 3; i++)
                {
                    Run parent = await SuspendedAsync(database, host.TenantId, "run_sweep_a" + i, token).ConfigureAwait(false);
                    await LeasedAsync(database, host.TenantId, node.Id, "dep_load_a", parent.Id, token).ConfigureAwait(false);
                    blocked.Add(parent);
                }
                List<Run> ready = new List<Run>();
                for (int i = 0; i < 4; i++) ready.Add(await SuspendedAsync(database, host.TenantId, "run_sweep_b" + i, token).ConfigureAwait(false));

                Assert.Equal(0, await continuations.SweepSuspendedAsync(token).ConfigureAwait(false), "The first batch holds only blocked parents");
                Assert.Equal(3, await continuations.SweepSuspendedAsync(token).ConfigureAwait(false), "The second batch continues after the first and resumes three ready runs");
                Assert.Equal(1, await continuations.SweepSuspendedAsync(token).ConfigureAwait(false), "The third batch reaches the last ready run");
                foreach (Run run in ready) Assert.Equal(RunStatusEnum.Queued, (await database.Runs.ReadAsync(host.TenantId, run.Id, token).ConfigureAwait(false))!.Status, "Ready run " + run.Id + " resumed");
                Assert.Equal(0, await continuations.SweepSuspendedAsync(token).ConfigureAwait(false), "After wrapping, the sweep starts over at the blocked parents");
                foreach (Run run in blocked)
                {
                    Assert.Equal(RunStatusEnum.Suspended, (await database.Runs.ReadAsync(host.TenantId, run.Id, token).ConfigureAwait(false))!.Status, "Blocked run " + run.Id + " stays suspended");
                    List<RunDatabaseUsage> usage = await database.RunDatabaseUsage.ListAsync(host.TenantId, run.Id, token).ConfigureAwait(false);
                    Assert.True(!usage.Any(u => u.Operation == "continuation_resume"), "Read-only resume checks record no run database usage for " + run.Id);
                }
                Assert.True((await database.RunDatabaseUsage.ListAsync(host.TenantId, ready[0].Id, token).ConfigureAwait(false)).Any(u => u.Operation == "continuation_resume"), "A requeue that happened is still measured");

                // The full pass used by tests and single calls walks every batch from the start.
                Run late = await SuspendedAsync(database, host.TenantId, "run_sweep_c0", token).ConfigureAwait(false);
                Assert.True(await continuations.SweepAsync(token).ConfigureAwait(false), "A full sweep resumes a run beyond several batches");
                Assert.Equal(RunStatusEnum.Queued, (await database.Runs.ReadAsync(host.TenantId, late.Id, token).ConfigureAwait(false))!.Status, "Late run resumed");
            }
        }

        private static async Task AutoCordonAsync(DatabaseTypeEnum provider, CancellationToken token)
        {
            await using (TestServerHost host = await TestServerHost.StartAsync(provider, token: token).ConfigureAwait(false))
            {
                DatabaseDriverBase database = host.Server.Context.Database;
                RuntimeOptions options = host.Server.Context.Get<RuntimeOptions>();
                options.NodeAutoCordonFailures = 3;
                options.NodeAutoCordonDistinctDeployments = true;

                // One deployment alone never cordons; a second deployment in the same streak does.
                Node single = await NodeAsync(database, "single", token).ConfigureAwait(false);
                for (int i = 0; i < 4; i++) await FailAsync(host, single.Id, "dep_load_a", RunOutcomeEnum.WorkspaceFailed, token).ConfigureAwait(false);
                Node read = (await database.Nodes.ReadAsync(single.Id, token).ConfigureAwait(false))!;
                Assert.True(read.Status == NodeStatusEnum.Ready && read.ConsecutiveRunFailures == 4, "One misconfigured deployment does not cordon the node: " + read.Status + " " + read.ConsecutiveRunFailures);
                await FailAsync(host, single.Id, "dep_load_b", RunOutcomeEnum.InternalError, token).ConfigureAwait(false);
                read = (await database.Nodes.ReadAsync(single.Id, token).ConfigureAwait(false))!;
                Assert.Equal(NodeStatusEnum.Cordoned, read.Status, "A second deployment in the streak cordons the node");
                Assert.True(!String.IsNullOrEmpty(read.StatusReason) && read.StatusReason!.Contains("WorkspaceFailed", StringComparison.Ordinal), "The node says why: " + read.StatusReason);
                Assert.Equal(1, await AuditCountAsync(database, single.Id, token).ConfigureAwait(false), "One audit record names the automatic cordon");

                // A success resets the streak; a cancelled run leaves it alone.
                Node flaky = await NodeAsync(database, "flaky", token).ConfigureAwait(false);
                await FailAsync(host, flaky.Id, "dep_load_a", RunOutcomeEnum.WorkspaceFailed, token).ConfigureAwait(false);
                await FailAsync(host, flaky.Id, "dep_load_b", RunOutcomeEnum.WorkspaceFailed, token).ConfigureAwait(false);
                await FinishAsync(host, flaky.Id, "dep_load_a", RunStatusEnum.Succeeded, RunOutcomeEnum.Succeeded, token).ConfigureAwait(false);
                Assert.Equal(0, (await database.Nodes.ReadAsync(flaky.Id, token).ConfigureAwait(false))!.ConsecutiveRunFailures, "A successful run resets the streak");
                await FailAsync(host, flaky.Id, "dep_load_a", RunOutcomeEnum.WorkspaceFailed, token).ConfigureAwait(false);
                await FailAsync(host, flaky.Id, "dep_load_b", RunOutcomeEnum.WorkspaceFailed, token).ConfigureAwait(false);
                await FinishAsync(host, flaky.Id, "dep_load_a", RunStatusEnum.Cancelled, RunOutcomeEnum.Cancelled, token).ConfigureAwait(false);
                read = (await database.Nodes.ReadAsync(flaky.Id, token).ConfigureAwait(false))!;
                Assert.True(read.Status == NodeStatusEnum.Ready && read.ConsecutiveRunFailures == 2, "A cancelled run neither counts nor resets: " + read.ConsecutiveRunFailures);
                await FailAsync(host, flaky.Id, "dep_load_a", RunOutcomeEnum.WorkspaceFailed, token).ConfigureAwait(false);
                Assert.Equal(NodeStatusEnum.Cordoned, (await database.Nodes.ReadAsync(flaky.Id, token).ConfigureAwait(false))!.Status, "Three failures in a row after the reset cordon the node");

                // Uncordoning starts a fresh streak and clears the reason.
                Node uncordoned = await HttpTestHelpers.SendAsync<Node>(host.AdminClient, HttpMethod.Post, "/v1.0/api/nodes/" + flaky.Id + "/uncordon", null, 200, token).ConfigureAwait(false);
                Assert.True(uncordoned.Status == NodeStatusEnum.Ready && uncordoned.ConsecutiveRunFailures == 0 && uncordoned.StatusReason == null, "Uncordon answers a Ready node with no streak");
                read = (await database.Nodes.ReadAsync(flaky.Id, token).ConfigureAwait(false))!;
                Assert.True(read.Status == NodeStatusEnum.Ready && read.ConsecutiveRunFailures == 0 && read.StatusReason == null, "Uncordon reset the stored streak and reason");
                await FailAsync(host, flaky.Id, "dep_load_b", RunOutcomeEnum.WorkspaceFailed, token).ConfigureAwait(false);
                Assert.Equal(NodeStatusEnum.Ready, (await database.Nodes.ReadAsync(flaky.Id, token).ConfigureAwait(false))!.Status, "One failure after uncordon does not cordon again");

                // Concurrent completions cordon once.
                Node busy = await NodeAsync(database, "busy", token).ConfigureAwait(false);
                List<Run> runs = new List<Run>();
                for (int i = 0; i < 8; i++) runs.Add(await LeasedAsync(database, host.TenantId, busy.Id, i % 2 == 0 ? "dep_load_a" : "dep_load_b", null, token).ConfigureAwait(false));
                await Task.WhenAll(runs.Select(r => CompleteAsync(host, r, busy.Id, RunStatusEnum.Failed, RunOutcomeEnum.WorkspaceFailed, token))).ConfigureAwait(false);
                read = (await database.Nodes.ReadAsync(busy.Id, token).ConfigureAwait(false))!;
                Assert.True(read.Status == NodeStatusEnum.Cordoned && read.ConsecutiveRunFailures == 8, "Concurrent failures are all counted and cordon the node: " + read.Status + " " + read.ConsecutiveRunFailures);
                Assert.Equal(1, await AuditCountAsync(database, busy.Id, token).ConfigureAwait(false), "Concurrent completions write one automatic cordon audit record");

                // Without the deployment rule one deployment is enough; 0 turns the guard off.
                options.NodeAutoCordonDistinctDeployments = false;
                Node strict = await NodeAsync(database, "strict", token).ConfigureAwait(false);
                for (int i = 0; i < 3; i++) await FailAsync(host, strict.Id, "dep_load_a", RunOutcomeEnum.InternalError, token).ConfigureAwait(false);
                Assert.Equal(NodeStatusEnum.Cordoned, (await database.Nodes.ReadAsync(strict.Id, token).ConfigureAwait(false))!.Status, "NodeAutoCordonDistinctDeployments false cordons on one deployment");
                options.NodeAutoCordonFailures = 0;
                Node off = await NodeAsync(database, "off", token).ConfigureAwait(false);
                for (int i = 0; i < 5; i++) await FailAsync(host, off.Id, i % 2 == 0 ? "dep_load_a" : "dep_load_b", RunOutcomeEnum.WorkspaceFailed, token).ConfigureAwait(false);
                read = (await database.Nodes.ReadAsync(off.Id, token).ConfigureAwait(false))!;
                Assert.True(read.Status == NodeStatusEnum.Ready && read.ConsecutiveRunFailures == 5, "NodeAutoCordonFailures 0 counts but never cordons");
            }
        }

        private static async Task BatchedLeaseRenewalAsync(DatabaseTypeEnum provider, CancellationToken token)
        {
            await using (TestServerHost host = await TestServerHost.StartAsync(provider, token: token).ConfigureAwait(false))
            {
                DatabaseDriverBase database = host.Server.Context.Database;
                NodeService nodes = host.Server.Context.Get<NodeService>();
                RuntimeOptions options = host.Server.Context.Get<RuntimeOptions>();
                // Longer than the two minute leases the runs start with, so a renewed lease is easy to tell apart.
                options.LeaseDurationMs = 600000;
                Node node = await NodeAsync(database, "lease", token).ConfigureAwait(false);
                Node other = await NodeAsync(database, "lease-other", token).ConfigureAwait(false);

                List<Run> held = new List<Run>();
                for (int i = 0; i < 450; i++) held.Add(await LeasedAsync(database, host.TenantId, node.Id, "dep_load_a", null, token).ConfigureAwait(false));
                Run cancelling = held[7];
                cancelling.Status = RunStatusEnum.Cancelling;
                cancelling.CancelRequested = true;
                await database.Runs.UpdateAsync(cancelling, token).ConfigureAwait(false);
                Run foreign = await LeasedAsync(database, host.TenantId, other.Id, "dep_load_a", null, token).ConfigureAwait(false);

                NodeHeartbeatRequest request = new NodeHeartbeatRequest { NodeId = node.Id };
                foreach (Run run in held) request.ActiveRuns.Add(new NodeRunLease { RunId = run.Id, Epoch = run.LeaseEpoch });
                request.ActiveRuns.Add(new NodeRunLease { RunId = held[3].Id, Epoch = held[3].LeaseEpoch + 1 });
                request.ActiveRuns.Add(new NodeRunLease { RunId = foreign.Id, Epoch = foreign.LeaseEpoch });
                DateTime before = DateTime.UtcNow;
                NodeHeartbeatResponse response = await nodes.HeartbeatAsync(node, request, token).ConfigureAwait(false);

                Assert.Equal(2, response.LostRunIds.Count, "Only the wrong-epoch and foreign leases are lost: " + String.Join(",", response.LostRunIds));
                Assert.True(response.LostRunIds.Contains(foreign.Id) && response.LostRunIds.Contains(held[3].Id), "Lost leases are named");
                Assert.True(response.CancelRunIds.Count == 1 && response.CancelRunIds[0] == cancelling.Id, "The cancelling run is reported from the same read");
                DateTime floor = before.AddMilliseconds(options.LeaseDurationMs - 5000);
                List<RunLeaseState> states = await database.Runs.ListLeaseStatesByNodeAsync(node.Id, token).ConfigureAwait(false);
                Assert.Equal(450, states.Count, "Every run is still held");
                Assert.True(states.All(s => s.LeaseExpiresUtc.HasValue && s.LeaseExpiresUtc.Value > floor), "Every active lease was renewed, past one chunk of bind parameters");
                Run foreignRead = (await database.Runs.ReadAsync(host.TenantId, foreign.Id, token).ConfigureAwait(false))!;
                Assert.True(foreignRead.LeaseExpiresUtc!.Value < floor, "Another node's lease is untouched");
                Assert.Equal(0, await database.Runs.ExtendLeasesAsync(node.Id, new List<RunLeaseState>(), DateTime.UtcNow, token).ConfigureAwait(false), "An empty batch writes nothing");
            }
        }

        private static async Task<Node> NodeAsync(DatabaseDriverBase database, string name, CancellationToken token)
        {
            return await database.Nodes.CreateAsync(new Node { Name = "load-" + name + "-" + Guid.NewGuid().ToString("N").Substring(0, 8) }, token).ConfigureAwait(false);
        }

        private static async Task<Run> SuspendedAsync(DatabaseDriverBase database, string tenantId, string? id, CancellationToken token)
        {
            Run run = new Run { TenantId = tenantId, AgentId = "agt_load", AgentName = "load", DeploymentId = "dep_load_a", Status = RunStatusEnum.Suspended };
            if (id != null) run.Id = id;
            return await database.Runs.CreateAsync(run, token).ConfigureAwait(false);
        }

        private static async Task<Run> LeasedAsync(DatabaseDriverBase database, string tenantId, string nodeId, string deploymentId, string? parentRunId, CancellationToken token)
        {
            Run run = new Run
            {
                TenantId = tenantId,
                AgentId = "agt_load",
                AgentName = "load",
                DeploymentId = deploymentId,
                ParentRunId = parentRunId,
                Status = RunStatusEnum.Running,
                LeaseNodeId = nodeId,
                LeaseEpoch = 1,
                LeasedUtc = DateTime.UtcNow.AddSeconds(-1),
                LeaseExpiresUtc = DateTime.UtcNow.AddMinutes(2)
            };
            return await database.Runs.CreateAsync(run, token).ConfigureAwait(false);
        }

        private static async Task CompleteAsync(TestServerHost host, Run run, string nodeId, RunStatusEnum status, RunOutcomeEnum outcome, CancellationToken token)
        {
            RunCompleteRequest request = new RunCompleteRequest { NodeId = nodeId, Epoch = run.LeaseEpoch, Status = status, Outcome = outcome, CompletedUtc = DateTime.UtcNow };
            if (status != RunStatusEnum.Succeeded) request.ErrorMessage = "Workspace preparation failed: no space left on device";
            await host.Server.Context.Get<RunEventService>().CompleteAsync(run.Id, request, token).ConfigureAwait(false);
        }

        private static async Task FinishAsync(TestServerHost host, string nodeId, string deploymentId, RunStatusEnum status, RunOutcomeEnum outcome, CancellationToken token)
        {
            Run run = await LeasedAsync(host.Server.Context.Database, host.TenantId, nodeId, deploymentId, null, token).ConfigureAwait(false);
            if (status == RunStatusEnum.Cancelled)
            {
                run.CancelRequested = true;
                await host.Server.Context.Database.Runs.UpdateAsync(run, token).ConfigureAwait(false);
            }
            await CompleteAsync(host, run, nodeId, status, outcome, token).ConfigureAwait(false);
        }

        private static Task FailAsync(TestServerHost host, string nodeId, string deploymentId, RunOutcomeEnum outcome, CancellationToken token)
        {
            return FinishAsync(host, nodeId, deploymentId, RunStatusEnum.Failed, outcome, token);
        }

        private static async Task<int> AuditCountAsync(DatabaseDriverBase database, string nodeId, CancellationToken token)
        {
            AuditPage page = await database.Audit.EnumerateAsync(new AuditFilter { EventType = AuditEventTypeEnum.NodeStatusChanged, PageSize = 1000 }, token).ConfigureAwait(false);
            return page.Objects.Count(r => r.ResourceId == nodeId && (r.Description ?? String.Empty).Contains("automatically", StringComparison.Ordinal));
        }

        #endregion
    }
}
