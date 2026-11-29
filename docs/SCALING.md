# Scaling

Garrison has two halves that scale independently. Control-plane replicas ("Command") serve the API and decide which run goes where. Worker replicas ("Post") run harnesses. The control plane never connects to a worker; workers pull work. Worker and control-plane counts can be changed independently, but both still share database and transport limits; additional replicas do not guarantee proportional throughput.

This page explains what limits each half, how the pieces coordinate, and what to watch out for. `docs/KUBERNETES.md` has the commands.

## Workers

A worker runs up to `MaxConcurrentRuns` harnesses at once (4 by default). Total capacity is the sum over workers, and in practice it is bounded by memory: a Claude Code or Codex process with Node.js typically wants a few hundred megabytes, plus whatever the agent builds or runs in its workspace. Size the worker pod's memory for `MaxConcurrentRuns` simultaneous harnesses, and lower the concurrency rather than overcommitting.

To scale out, add replicas. A new worker registers under its pod name, reports the harnesses it found and its labels, and starts long-polling for work within seconds. To scale in, remove replicas: a worker that receives SIGTERM stops leasing, finishes its running harnesses for up to `DrainTimeoutSeconds` (900), reports, and exits. Kubernetes' `terminationGracePeriodSeconds` must be at least as long; both are 900 in the shipped manifests.

Use node pools and labels to separate kinds of work: a pool of Claude Code workers with API keys, a pool of Mux workers next to a GPU model server, a pool dedicated to one tenant. Each Helm `workerPools` entry is its own StatefulSet. Deployments pick workers with `nodePoolId` and `nodeSelector`, and the scheduler only leases a run to a worker that reports the run's harness type as available.

### Concurrency limits

| Limit | Where |
|---|---|
| Runs per worker | `MaxConcurrentRuns` in the worker settings, plus up to `ChildReserveSlots` delegated runs whose parents wait on them |
| Runs waiting on a child per worker | `MaxResidentWaiters` in the worker settings (0 means `MaxConcurrentRuns`), never more than `MaxConcurrentRuns + ChildReserveSlots - 1` |
| Runs per deployment | `maxConcurrentRuns` on the deployment (0 means unlimited) |
| Queued children of waiting runs | `Runs.DelegationChildQueueDepth` across the cluster (100) |
| Work per lease call | Up to 64 runs per lease request, bounded by the worker's free slots |
| Run pods (KubernetesJob) | What the cluster can schedule: each run pod requests 500m CPU, 1Gi memory, and 2Gi ephemeral storage unless its deployment sets `podResources` (`Kubernetes.DefaultResources` on the worker), and each idle warm pod holds the same requests |

The per-deployment limit is exact, however many replicas and workers claim at once. Claims for a deployment that has a limit are serialized in the database (a transaction-scoped PostgreSQL advisory lock; Sqlite has a single writer anyway), and the claiming `UPDATE` itself counts the deployment's `Leased`, `Running`, and `Cancelling` runs. A claim that would exceed the limit changes nothing and the run stays queued. When the run being claimed was delegated, its ancestors in the same deployment that are waiting on a descendant are left out of that count: otherwise a parent waiting on a child in its own deployment could hold the deployment's last slot forever.

### Delegation capacity

A resident run that delegates and waits keeps its harness process and slot. An opt-in compatible durable continuation instead checkpoints, enters `Suspended`, and releases both the lease and slot; see [continuation](CONTINUATION.md). The slot-lending rules below describe resident waits. Without a rule for this, a worker with N slots running N parents that each wait on a queued child would never start any child. Garrison prevents that with bounded slot lending:

1. **The wait is recorded first.** When a run calls another agent and waits (REST `wait: true`, MCP `garrison_invoke_agent` with a wait, A2A blocking or streaming messages), the control plane records the run as waiting on the child before it creates the child. The record is a row in `run_child_waits`; it stops counting as soon as the parent or the child finishes, and the leader deletes it.
2. **Waiting runs lend their slots to children.** Each worker keeps a child reserve of `ChildReserveSlots` extra slots (2 by default). One reserve slot opens for each of the worker's runs that is waiting on a child, and only a queued run whose parent waits on it may take it. The worker keeps a second lease long poll for the reserve, and the waiting parent's process still counts: a worker never has more than `MaxConcurrentRuns + ChildReserveSlots` processes.
3. **Waiting runs are capped.** A worker keeps at most `MaxResidentWaiters` runs waiting at once (0 means `MaxConcurrentRuns`), and the control plane never lets the waiting runs fill every regular and reserve slot (`MaxConcurrentRuns + ChildReserveSlots - 1` at most). This preserves execution capacity for children; placement, quotas, deadlines and child failures can still prevent a successful result.
4. **Beyond the bounds, the delegation fails fast.** A wait that would go over the worker's cap, or that would make more than `Runs.DelegationChildQueueDepth` waited children queue across the cluster, is refused at once with `DelegationCapacityExhausted` (REST 429 with `Retry-After`, the same code in MCP and A2A). Resident synchronous child calls also reserve replica `Scheduling.MaxSynchronousWaiters` capacity before admission and fail with the same typed error when that budget is full. Nothing is created, so the calling agent can retry or delegate without waiting. Explicit asynchronous delegation that does not follow its child is unaffected.
5. **Children go first.** The scheduler orders delegated runs ahead of new top-level work in every claim (a strict priority queue from QoSKit over the candidate window, with priority and age kept within each class), so a slot that frees up goes to a child before a new top-level run.

Fan-out (AD5) follows the same rules. Every member of a `garrison_fan_out` call is admitted through the wait handshake before it is created. A resident parent takes one waiter place for the whole group, because a parent that already waits takes no new place. A call whose members could never run fails with `DelegationCapacityExhausted` and leaves nothing running. With `suspensionEnabled`, `garrison_gather` checkpoints the parent instead of holding its slot, so even a one-slot worker runs every member and then resumes the parent. A group can start at most `Delegation.MaxFanOutWidth` members (default 8). Each member is a queued delegated run that counts toward `Runs.DelegationChildQueueDepth`. [FAN_OUT.md](FAN_OUT.md) describes groups, join policies, and budgets.

With `ChildReserveSlots` set to 0 there is no lending: at most `MaxConcurrentRuns - 1` runs per worker may wait, and a one-slot worker refuses resident synchronous delegation from its runs. Compatible durable checkpoint delegation can instead release that slot before the child executes. Size the worker's memory for `MaxConcurrentRuns + ChildReserveSlots` harnesses.

Node pools dedicated to tenants are enforced at claim time: a worker in a pool that lists tenants only receives those tenants' runs, and a run pinned to a pool only goes to that pool's workers. Both conditions are applied in the candidate query, so a dedicated worker never starves behind a backlog of runs it may not take.

## Control plane

Any replica can serve any request. Run events, run status, cluster settings, sessions, leases, signed-request nonces, rate limit counters, and MCP sessions live in the database, and streaming endpoints (SSE, WebSocket, A2A streaming) read from it, so a client can follow a run on a different replica from the one that created it, and a worker can long-poll any replica.

More than one replica needs PostgreSQL. Garrison refuses to start on Sqlite when `Cluster.ExpectedReplicas` is above 1, because Sqlite cannot be shared safely between processes on different hosts. Running several replicas on one Sqlite file is not supported, even on one host: the startup lock and the single-writer claim serialization only cover one process.

### How replicas coordinate

| Concern | Mechanism |
|---|---|
| Two workers want the same run | Claiming is one `UPDATE ... WHERE status = 'Queued'`. Exactly one succeeds; the loser moves on to the next candidate |
| A worker that was thought dead comes back | Each claim increments the run's fencing epoch. Every event, heartbeat, and completion carries the epoch, and a stale one is rejected with `StaleLease`, telling the worker to stop the harness |
| Deployment `maxConcurrentRuns` | Exact: claims for the deployment are serialized in the database and the claim counts active runs |
| Requeueing, deadlines, lost nodes, retention, cleanup of expired shared state | Done by one leader, elected through a database lease (15 seconds, renewed every pass). If the leader dies, another replica takes over within the lease time |
| Schema migrations and built-in seeding | Run under a database startup lock (a PostgreSQL session advisory lock on its own connection, released when the work ends or the process dies). The first replica migrates; the others wait, then find nothing to do. A row in `coordination_leases` cannot be used here, because that table is itself created by the migrations, and a session lock cannot outlive a crashed migrator |
| Settings | Cluster settings are in the database. A change publishes `SettingsChanged` on the backplane and every replica reloads at once; each also reloads every 3 seconds regardless |
| Permissions | Grant caches (15 seconds) and authentication caches (`Auth.CacheSeconds`, 5 seconds) are dropped on every replica when tenants, users, credentials, roles, permissions, or assignments change |
| Revocation | Sessions are database rows. Revoking a token drops it from every replica's authentication cache through `SessionRevoked`, so it stops working at once everywhere |
| New work | Queuing a run wakes one waiting long poll that could take it, on the replica that queued it; other replicas hold their own wakeup and drop it once the run is claimed (P10.24, "Targeted queue wakeups" below). Without a message, a long poll still re-checks every `LeasePollMs` (500 ms) |
| Run events | Event ingestion on any replica wakes that run's SSE and A2A streaming subscribers on every replica. Without a message, they re-read every `4 x Scheduling.EventPollMs` (1 second) |
| Run completion | A run finishing on any replica wakes its synchronous-invoke waiters on every replica. They ignore event batches, and without a message they re-read every `Scheduling.InvocationWaitPollMs` (5 seconds), so a backlog of waiting invocations costs about one read per waiter every 5 seconds instead of one per second plus one per event batch |
| Permission approvals | A harness call waiting on an approval is held by the replica that received it. A decision on any replica is a compare-and-set update of the `approvals` row and publishes `ApprovalChanged`, which wakes the waiter wherever it is; without a message the waiter re-reads the row every 2 seconds. The leader's sweep cancels approvals of runs that stopped and expires approvals nobody is waiting on any more |
| Signed-request replay | Nonces are stored in `request_nonces` until twice `Auth.SignedRequestSkewSeconds` has passed, so a captured request cannot be replayed on any replica |
| Token rate limit | `Auth.RateLimitPerMinute` is counted in `rate_limit_buckets`, so the limit is the same however many replicas run |
| MCP sessions | Session identifiers (`mcs_...`) name rows in `mcp_sessions`, so any replica serves any session (below) |
| Idempotent run creation | Creates with the same `Idempotency-Key` are serialized on the key in the database, so retries that reach two replicas at once create one run |

### The event backplane

Replicas tell each other about changes through a small backplane, chosen with `Cluster.Backplane` (`GARRISON_BACKPLANE`):

| Mode | How it works | When to use it |
|---|---|---|
| `Auto` (default) | `PostgresNotify` on PostgreSQL, `Local` on Sqlite | Almost always |
| `PostgresNotify` | Each replica keeps one unpooled `LISTEN` connection; publishing is `pg_notify` on a pooled connection. The channel name is derived from the database, schema, and table prefix, so separate installations sharing a server stay apart | PostgreSQL, lowest latency |
| `Polling` | Messages are rows in `backplane_messages`; each replica polls every `Cluster.BackplanePollMs` (250 ms). The leader deletes rows older than 5 minutes | Connection poolers that do not support `LISTEN` (for example PgBouncer in transaction mode) |
| `Local` | Nothing leaves the process | One replica |

Messages are hints, never the only path: run changes, new work, settings and permission invalidations, and MCP session closures. Every waiter re-reads the database on its own interval, so a dropped message costs latency and nothing else. Publishing never blocks a request; messages are coalesced (one per kind and subject) every 10 ms. After the `LISTEN` connection is re-established, or after the polling backplane recovers from a database error, each replica wakes every waiter and drops its caches, because messages may have been missed in between.

### MCP sessions across replicas

Voltaic, which implements MCP, keeps sessions in process memory, rejects a session identifier it did not issue, and has no hook for adopting one. So Garrison answers the public MCP port itself and relays each request to Voltaic on a loopback port (`Mcp.InternalPort`, a free port by default). On `initialize`, the relay stores the session in `mcp_sessions` (principal, requested protocol version, client name and version) and returns its own identifier. When a request names a session this replica has not seen (opened on another replica, or before a restart), the relay checks the row, confirms the caller is the same principal, replays the `initialize` handshake against its own Voltaic endpoint, and maps the two. A session expires after `Mcp.SessionIdleTimeoutSeconds` (3600) without use, and `DELETE` ends it on every replica. The relay authenticates each request once and passes the principal to Voltaic with a per-process secret, so a signed request's nonce is used once.

Two things do not carry across replicas: the client capabilities sent with `initialize` (Garrison never calls back into an MCP client, so it does not store them), and resumption of an SSE stream with `Last-Event-ID` (a client that moves to another replica opens a new stream). Neither affects Garrison's tools. MCP needs no session affinity, so the `sessionAffinity: ClientIP` workaround is unnecessary.

### In-memory state, replica by replica

Every piece of state a replica keeps in memory, and why it is safe with several replicas:

| State | Where | Treatment |
|---|---|---|
| Signed-request nonces | `request_nonces` table | Shared. One upsert per signed request; the leader deletes expired rows every minute |
| Token rate limit counters | `rate_limit_buckets` table | Shared. One upsert per token request, exact across replicas. Chosen over dividing the limit by the replica count, which goes wrong as soon as the autoscaler changes the count or the load balancer is uneven; token requests are rare enough for a database write |
| MCP sessions | Voltaic memory, keyed by `mcp_sessions` rows | Shared through the table and the relay above |
| Grant cache (`AuthorizationService`) | Per replica, 15 seconds | Invalidated on every replica through `PermissionsChanged`; the time to live bounds a lost message |
| Authentication cache (`AuthCache`: user and credential sessions, tenants, users, credentials) | Per replica, `Auth.CacheSeconds` (5 seconds) | Cleared on every replica with the grant cache (`PermissionsChanged`); a revoked session is dropped through `SessionRevoked`; the time to live bounds a lost message or a change made outside the API. Run-token sessions and failed lookups are never cached |
| Cluster settings cache | Per replica | Reloaded on `SettingsChanged` and every 3 seconds |
| Runtime options derived from settings | Per replica | Re-applied whenever the settings cache changes |
| Run signals (SSE, A2A streaming, synchronous REST and MCP invoke waits) | Per replica, one entry per watched run | Woken locally and through the backplane; an entry exists only while someone waits on it; waiters re-read the database every second regardless |
| Approval waits | Per replica, one entry per pending approval with a waiting harness call | Woken locally and through `ApprovalChanged`; re-read every 2 seconds regardless; a waiter lost with its replica is resolved by the leader's sweep (expiry plus 30 seconds) |
| Lease waiters (lease long polls) | Per replica, one entry per waiting long poll | Woken one at a time by targeted `QueueChanged` notices, handed on when a poll cannot take the run, all woken after a backplane resynchronization; long polls re-check every 500 ms regardless |
| WebSocket subscriptions | Per connection | Each connection polls the database about once a second, so it is correct on any replica |
| Blocked-run node snapshot | Per replica, 3 seconds | Read-only advice (`blockedReason`); a few seconds of staleness is acceptable |
| Blocked-run notices | Leader only | A new leader rebuilds them from the `RunBlocked` events already written, so notices are not repeated |
| Observability status | Per replica, 30 seconds, keyed by the settings | Per replica by design: it reports what this replica can reach |
| Run gauges (`garrison_runs_queued`, `garrison_runs_active`) | Per replica, refreshed every 10 seconds | Every replica reports the same cluster-wide counts; aggregate with `max`, not `sum` |
| Request history capture queue | Per replica, flushed to the database in the background | Entries not yet flushed are lost if the replica crashes; a graceful shutdown flushes them |
| Leader state | Per replica | By design; fenced by the lease epoch |
| Control node activity counters (open streams, held long polls, requests in flight) | Per replica | By design: each replica writes its own counters into its own `control_nodes` row on every heartbeat |
| Template parse cache | Per process, keyed by template text | Content-addressed, so never stale |
| MCP tool descriptions | Loaded at startup | They come from protected built-in templates that only change with a release, and every replica loads the same text |
| Operation scope map and routes | Per process | Identical on every replica |
| Harness profiles, prompt templates, agents, deployments, secrets | Not cached | The compiler reads them from the database for every claimed run |
| Settings file | Per replica | Node settings written through the settings API go to that replica's file. Use a ConfigMap and environment variables for clustered deployments |

REST, A2A, SSE, WebSocket, MCP, and node protocol traffic need no affinity.

### Startup, readiness, and shutdown

A starting replica first answers on its REST port with a small startup listener: `GET /v1.0/api/health/live` answers 200 and everything else 503 (`starting`) while it waits for the startup lock, migrates, and seeds. Then the real listener takes the port. Readiness (`GET /v1.0/api/health` or `/v1.0/api/health/ready`) answers 200 only when the database answers, its schema is at least the version this build needs, and the replica is not draining. Point the readiness probe at `/v1.0/api/health/ready` and the liveness probe at the separate liveness port, `http://127.0.0.1:8702/v1.0/api/health/live` (`Rest.LivenessPort`), so a long migration, a database outage, or overload never restarts a pod. The liveness port is served from its own thread from the moment the process starts: it never waits for the database, the REST listener's request queue, or the thread pool, so a saturated replica keeps answering it while readiness takes it out of rotation. The shipped manifests probe liveness every 10 seconds with a 10-second timeout and restart only after 6 failures in a row.

On SIGTERM a replica drains: readiness answers 503 (`draining`) at once, waiting lease long polls return empty so their workers re-poll another replica, SSE streams send `server.draining` and close (an `EventSource` reconnects elsewhere and resumes with `Last-Event-ID`), A2A streams, WebSockets, and synchronous waits end, and in-flight requests get up to 15 seconds. Then background work and the listeners stop. The whole sequence fits a 30-second termination grace period.

### Seeing the replicas: control nodes

Every replica keeps one row in `control_nodes` (migration 7) about itself, the way a worker keeps its row in `nodes`, so an operator can see the control plane next to the workers. `GET /v1.0/api/control-nodes` lists the rows (Read on `Node`, the same permission as worker nodes; see `REST_API.md`), and the overview adds `controlNodesByStatus` and `leaderNodeId`.

| Column | What it shows |
|---|---|
| `id`, `name` | The replica's node ID: `GARRISON_NODE_ID`, which the Kubernetes manifests set to the pod name, otherwise the host name |
| `hostname`, `address` | Where the replica runs: host name, and IP address with the REST port |
| `version`, `schemaVersion` | The server build, and the schema version it found at startup. During a rolling upgrade, old and new replicas show different versions side by side |
| `backplane` | `Local`, `Polling`, or `PostgresNotify`, after `Auto` is resolved |
| `status` | `Starting` from the moment the database is migrated until the listener serves; `Ready` while serving; `Draining` as soon as SIGTERM arrives; `Offline` after a clean exit, or when the leader finds the row silent for `ControlPlane.OfflineAfterMs` (30 seconds) |
| `startedUtc`, `lastHeartbeatUtc` | Process start (uptime) and the last heartbeat. Rows are heartbeated every `ControlPlane.HeartbeatIntervalMs` (5 seconds) |
| `activeRequests`, `openStreams`, `heldLongPolls` | At the last heartbeat: HTTP requests in flight, open SSE streams and WebSocket connections, and worker lease long polls being held. A replica that is about to drain with many open streams will push that many reconnects to the others |
| `isLeader`, `leaderEpoch` | Not stored: computed from the `garrison-leader` row in `coordination_leases` when the response is built, so exactly one row shows `isLeader` while a replica holds an unexpired lease, whichever replica answers |

Every response also carries `respondingNodeId`, the replica that answered, which makes it easy to see the load balancer spreading requests. The leader deletes rows that have been `Offline` for `ControlPlane.OfflineRetentionHours` (24), so pods replaced by a rollout disappear a day later. A heartbeat rewrites the whole row, so a replica the leader marked `Offline` during a long pause comes back as `Ready` on its next heartbeat. Prometheus gets the same picture as `garrison_control_nodes` by `status`; like the run gauges, every replica reports the cluster-wide counts.

### What limits a replica

Most control-plane work is small: authentication, authorization (role grants are cached briefly), and database reads and writes. The heavier parts are:

- **Compiling runs.** Each claimed run is compiled into an execution spec: templates rendered, secrets decrypted, a run token issued. Watch `garrison_compile_duration_seconds`.
- **Event ingestion.** Workers send events in batches (100 events or every 250 ms per run by default). Very chatty harnesses multiplied by many concurrent runs means many small database writes.
- **Streaming subscribers.** An SSE subscriber reads the database when the backplane says its run changed, and at least every `4 x Scheduling.EventPollMs` (1 second); a WebSocket subscriber polls about once a second. Hundreds of dashboards watching hundreds of runs add up; raise the poll interval if the database becomes the bottleneck.
- **Long polls.** Each worker holds one lease request open for up to `LeaseWaitMs` (20 seconds). That is one connection per worker per replica it happens to reach, which is cheap.

The production overlay's HPA scales the server between 2 and 10 replicas on CPU, and can also scale on request rate and active runs through Prometheus Adapter (`docs/KUBERNETES.md`, "Autoscaling"). `garrison_runs_queued` and `garrison_runs_active` are also exported by every replica as cluster-wide gauges; take the `max` across pods, not the sum.

## Database

PostgreSQL carries run coordination and durable fencing, so it is the component to size first. Optional [Clutch coordination](CLUTCH_LEASES.md) also gates leadership and Codex credential refresh; it does not remove database claims or fencing.

### Connections

Each replica opens at most `Database.MaxPoolSize` pooled connections (`GARRISON_DB_MAX_POOL_SIZE`; 100 when unset, 40 in every shipped configuration), plus one unpooled `LISTEN` connection for the `PostgresNotify` backplane and, briefly at startup, one for the startup lock. Size the pool against the most replicas that can run at once, which is the HPA's `maxReplicas` when autoscaling is on:

```
max_connections >= maxReplicas x (MaxPoolSize + 2) + 13
```

The 13 covers PostgreSQL's `superuser_reserved_connections` (3) and about 10 for the bootstrap Job, backups, migrations run by hand, and an operator's `psql`. Add whatever other clients share the server.

| Configuration | Replicas (most) | `MaxPoolSize` | Connections needed | `max_connections` |
|---|---|---|---|---|
| Kustomize base with `components/postgres`, Helm `database.mode: embedded` | 4 | 40 | 4 x 42 + 13 = 181 | 200 (set by the component and `database.embedded.maxConnections`) |
| `overlays/production` and `values-production.yaml` (external PostgreSQL, HPA up to 10) | 10 | 20 | 10 x 22 + 13 = 233 | at least 250 on your PostgreSQL |
| Docker Compose | 1 | 40 | 55 | 100 (PostgreSQL's default) |
| `k8s/tests` scale overlay | 3 to 5 | 40 | up to 223 | 300 |

The Helm chart checks the embedded case when it renders and refuses a combination that does not fit. Raise `max_connections` (each connection costs PostgreSQL a few megabytes) or lower the pool when you add replicas.

Most requests hold a connection for one query, so a pool of 20 to 50 per replica is usually plenty, and a smaller pool with `Database.ConnectionTimeoutSeconds` (15) fails fast instead of piling up waiters. When the pool is exhausted, or PostgreSQL itself is out of connection slots, requests answer `503 DatabaseBusy` with `Retry-After` (`Rest.DatabaseRetryAfterSeconds`, default 2), and when the database cannot be reached they answer `503 DatabaseUnavailable`; neither is ever a 500. Clients and SDK callers should retry these after the advertised delay. `Database.MinPoolSize` keeps warm connections, and `Database.CommandTimeoutSeconds` (30) bounds any single statement. Behind PgBouncer in transaction mode, use `Cluster.Backplane` `Polling`, because `LISTEN` needs a session.

### Read path

The busiest tables are runs and run events. Run lists filter by tenant with status, agent, or time and order by creation time; each of those has an index, as do delegation trees (`rootrunid`), the leader's scans of expired leases, deadlines, and finished runs, and event retention (`createdutc`). Events are read by run and sequence through the unique `(runid, sequence)` index, a page at a time (`limit` up to 5000, with `hasMore`). Run lists return run rows without their child rows (parameters, requirements, template versions); a single run read loads them. Claim candidates load only their label requirements, in one query per batch.

### Retention and archival

Retention keeps the tables bounded: finished runs are deleted after `Runs.RetentionDays` (30) with their events, and events after `Runs.EventRetentionDays` (14); request history and audit have their own retention. The leader runs retention once an hour. Lower these if the tables grow faster than you want.

Set `Archive.Directory` (`GARRISON_ARCHIVE_DIRECTORY`) to keep what retention removes. Before deleting, the leader appends each run, with its parameters, requirements, template versions, and events, as one line of `garrison-runs-yyyyMMdd.jsonl`, and each event of a still-retained run as one line of `garrison-events-yyyyMMdd.jsonl` (UTC dates). A record is deleted only after its line is written and flushed, so a full disk delays retention instead of losing data. Whichever replica leads writes the archive, so with several replicas mount one shared (ReadWriteMany) volume at the same path in each. Run/event retention archival writes directly to `Archive.Directory`; it does not route through the configured Database, Filesystem or S3 artifact stores. Copy these JSONL files to object storage with your usual tooling if required.

## Timing settings

All of these are cluster settings and apply live.

| Setting | Default | Effect of raising it | Effect of lowering it |
|---|---|---|---|
| `Scheduling.LeaseDurationMs` | 30000 | Fewer false "node lost" decisions on slow networks | A dead worker's runs are recovered sooner |
| `Scheduling.NodeHeartbeatTimeoutMs` | 20000 | Same, for whole nodes | Same |
| `Scheduling.LeaseWaitMs` | 20000 | Fewer lease requests from idle workers | Faster reaction when a replica's wake-up is missed |
| `Scheduling.EventPollMs` | 250 | Less database load from streams | Lower streaming latency |
| `Scheduling.InvocationWaitPollMs` | 5000 | Less database load from waiting invocations | A waiter whose completion signal was lost answers sooner |
| `ControlPlane.HeartbeatIntervalMs` | 5000 | Fewer control node writes | Fresher activity counters |
| `ControlPlane.OfflineAfterMs` | 30000 | Fewer false `Offline` rows on a slow database | A crashed replica shows `Offline` sooner |
| `Scheduling.PauseGraceMs` | 5000 | Fewer false pause detections on a slow database | Shorter pauses are caught (see "Pauses" below) |
| `Scheduling.QueueWakeFanout` | 1 | More polls race for each new run (lower latency only when many polls cannot take it) | 0 wakes every matching poll, as before P10.24 |
| `Scheduling.RemoteWakeDelayMs` | 250 | Fewer extra wakeups on other replicas when claims are slow | A run whose replica's polls all fail reaches other replicas sooner (the origin also republishes at once when it runs out of polls) |
| `Auth.CacheSeconds` | 5 | Fewer authentication reads | Changes made outside the API, or a missed backplane message, show sooner; 0 reads the database on every request |

Workers heartbeat every 5 seconds by default, and the server's registration response tells them the heartbeat interval and lease wait to use.

KubernetesJob workers also poll the Kubernetes API. These are worker settings, not cluster settings:

| Worker setting | Default | Effect of raising it | Effect of lowering it |
|---|---|---|---|
| `Kubernetes.PollIntervalMs` | 1000 | Fewer pod reads while a run pod starts | A started pod is noticed sooner |
| `Kubernetes.PollMaxIntervalMs` | 5000 | Fewer reads for pods that stay Pending for minutes | A slow-starting pod is noticed sooner |
| `Kubernetes.WarmPods.WaitInitialIntervalMs` | 250 | Fewer pod listings while runs wait for a warm pod | A freed warm pod is taken sooner |
| `Kubernetes.WarmPods.WaitMaxIntervalMs` | 5000 | Fewer listings during a long wait | Less delay after a long wait |

Each interval doubles after a check that finds nothing, and all runs waiting for a warm pod on one worker share one listing and one stock reconciliation per look, so a burst of waiting runs no longer multiplies the API load.

## Failure handling

| Failure | What happens |
|---|---|
| A worker crashes | Its leases stop being renewed. After the lease expires, the leader requeues a run that never started (still Leased) if it has attempts left; a run that started follows the effect policy it was admitted under: requeued under `AtLeastOnce` while attempts are left, and otherwise (`AtMostOnce`, the default, and `Journaled` when no accepted same-attempt recovery proof exists) failed with `NodeLost` |
| A worker loses the control plane | It keeps running its harnesses, buffers events (up to `MaxBufferedEvents` per run), and retries completion for up to `CompletionRetrySeconds`. When the server reports lease loss, the worker kills the harness. Stale reports cannot replace the persisted outcome, and Garrison-owned run credentials are fenced by lease expiry independently of worker notification. Whether another attempt is permitted follows the admitted effect policy |
| A control-plane replica crashes | Clients and workers retry against another replica. If it was the leader, another replica takes over maintenance within the leader lease |
| The database is unavailable | The control plane cannot accept or hand out work: API calls answer `503 DatabaseUnavailable` (JSON, with `Retry-After`), readiness answers 503, and liveness keeps answering 200. Workers keep running what they have and retry |
| A worker is partitioned after it claims a run | The worker asks the control plane to acknowledge the start before it launches the harness (the start gate). Without the acknowledgement it never launches; the lease expires and the leader requeues the run, which therefore runs once. A run whose start was acknowledged follows its `effectPolicy` when its lease expires: `NodeLost` under `AtMostOnce` (the default) and unproven `Journaled` work; `AtLeastOnce` permits another attempt, and `Journaled` requires the accepted coverage/checkpoint conditions described below, and the old attempt's run token stops working after lease expiry in every case. The policy is the one the run was admitted under, so changing the deployment mid-run does not change the outcome |
| A run hangs | The worker kills it at the deadline. If the worker cannot, the leader fails the run after the deadline plus a grace period |
| The host sleeps, or the container or VM is frozen | Every timestamp looks old on resume. The leader notices the gap, holds off for one heartbeat window, and judges nodes and runs only after they have had a chance to report (below) |

### Effect policies

A run that started may already have changed something outside Garrison (pushed a branch, posted a message, called a paid API) before its worker disappeared. Garrison cannot see which effects happened, so each deployment's `effectPolicy` decides whether a lost started run is tried again:

- `AtMostOnce`, the default for new deployments, fails the lost started run with `NodeLost` and does not automatically replay its prompt. This does not recall already dispatched effects or prevent an external provider from repeating work; the caller decides whether to retry (`POST .../runs/{id}/retry`).
- `AtLeastOnce` requeues the run while `maxAttempts` allows. Use it for read-only or idempotent work, where finishing matters more than a possible repeat.
- `Journaled` uses the implemented intent journal and accepted same-attempt coverage/checkpoint proof. `Dispatched` or `Unknown` operations block replay; completed effects require resumable execution state, and an empty journal does not establish coverage of arbitrary shell/network activity. Raw CLI work therefore normally fails conservatively with `NodeLost`. See [effect safety](effect-safety.md).

Runs keep the policy they were admitted under, so editing a deployment during an incident does not change what happens to runs already in flight. Deployments created before schema 24 kept their behaviour: `retryOnNodeLoss: true` became `AtLeastOnce` and `false` became `AtMostOnce`.

### Pauses

A laptop that sleeps with Docker running freezes every process in the Docker VM: the control plane, the workers, and PostgreSQL. When the VM resumes, the wall clock has jumped, so every heartbeat, lease, and control node row looks minutes old. Without protection, the leader's first pass would mark every worker `Lost`, every replica (itself included) `Offline`, and fail healthy runs with `NodeLost`; the workers would then see stale leases and kill their harnesses. This happened on 2026-10-10, and P3.16 is the fix.

The leader's maintenance loop compares the wall-clock time since its previous tick with the time it slept. A tick counts as a pause when the gap is longer than the maintenance interval (2 seconds) plus `Scheduling.PauseGraceMs` (5 seconds), so 7 seconds with the defaults. Two steps of one pass more than `Scheduling.PauseGraceMs` apart count too, which covers a pause that lands in the middle of a pass. Every replica watches, not only the leader, so a replica that wins the election just after a resume also waits. On a pause the leader:

1. Logs a Warning such as `maintenance paused for 178.0 s; giving nodes one heartbeat window (10000 ms) to report ...` with structured fields `event=maintenance.pause pausedMs=... resumedUtc=... deferUntilUtc=... detectedIn=tick|pass leader=true|false`, and counts it in `garrison.maintenance.pauses`.
2. Heartbeats its own control node row at once.
3. Expires no leases, enforces no deadlines (including the `Runtime.MaxRunSeconds` cap), marks no worker `Lost` and no control node `Offline`, and fails no blocked run until one heartbeat window plus the grace has passed since the resume: the larger of `HeartbeatIntervalMs` and `ControlPlane.HeartbeatIntervalMs` plus `Scheduling.PauseGraceMs`, so 10 seconds with the defaults. Another pause during the window starts a new one. Time spent paused does not count toward `Runtime.FailBlockedAfterSeconds`.
4. When the window ends, gives deadlines back. A run held across the pause whose worker re-confirmed the lease after the pause began (its lease now expires later than any renewal made before the pause could produce) gets its deadline, and its allowance under `Runtime.MaxRunSeconds`, moved by the paused time. A run whose worker did not re-confirm keeps its deadline and is enforced normally. The leader logs `event=maintenance.resume` with how many runs were extended and how many were not.
5. Evaluates normally. A worker that is really down (it stopped heartbeating and never came back) is marked `Lost` and its runs requeued or failed on the first pass after the window, so a real outage is detected at most one heartbeat window later than without a pause.

Separately, a leader whose own control node heartbeat is stale (older than `ControlPlane.HeartbeatIntervalMs` plus `Scheduling.PauseGraceMs`, or older than its last detected resume) marks nothing. It heartbeats itself first, and logs `event=maintenance.self_stale` once if it still cannot. A leader that just resumed therefore never judges others before it has re-heartbeated itself. Each replica's heartbeat loop also wakes once a second, notices a pause the same way, logs `event=controlnode.pause`, and heartbeats at once.

Workers do the same on their side. The heartbeat loop wakes once a second, and when more than its sleep plus the worker's `PauseGraceMs` (5 seconds) has passed it logs `worker was paused for N s; heartbeating and renewing M leases now` (`event=worker.pause`) and heartbeats immediately, which renews every lease it holds well inside the leader's window. If the control plane still answers that a lease is stale (the leader really did give the run away), the worker kills the harness as before, and the log line says it resumed from a pause (`event=worker.stale_after_pause`).

The rule assumes the pause is visible as a wall-clock jump. Pauses shorter than the threshold need no protection: with the defaults a node is only marked `Lost` after 20 seconds of silence, and a 7-second gap cannot get there on its own. Raise `Scheduling.PauseGraceMs` if your database is slow enough that one maintenance query takes more than 5 seconds, or every slow pass will be treated as a pause and real outages will be judged later.

## Scale and resilience tests

`k8s/tests` holds the tests that back the numbers on this page. They run against a throwaway k3d cluster with its own kubeconfig (`k8s/tests/.work/kubeconfig`), so they never touch your default kubeconfig or another cluster you have running, and the cluster's node container is capped (`NODE_MEMORY`, 4 GB by default) so it cannot starve other containers. Every worker runs only the fake harness, so the tests cost no tokens and measure Garrison rather than a model.

| Script | Plan item | What it does | Passes when |
|---|---|---|---|
| `cluster-up.sh` | | Creates k3d cluster `garrison-scale` (API on 127.0.0.1:6560, the server's NodePort on 127.0.0.1:18870) and imports the images. `BUILD=1` builds them from your checkout first, tagged `scaletest-local` | |
| `deploy.sh` | | `SERVERS` replicas on PostgreSQL, `WORKERS` workers with `WORKER_CONCURRENCY` slots each, small resource requests; waits for every worker to be Ready. Re-run to resize | |
| `loadtest.sh` | P10.13 | Starts `RUNS` runs at once and follows them to the end | Every run Succeeded |
| `rolling-upgrade-test.sh` | P10.8 | Starts the load, then restarts the server Deployment (or sets `UPGRADE_TAG`) once a third of the runs exist; `ROLL_WORKERS=1` rolls the workers too | Every run Succeeded and no run creation failed |
| `chaos-test.sh` | P10.14 | Starts the load, then kills a random server or worker pod every `CHAOS_INTERVAL` seconds for `CHAOS_DURATION` seconds (forcefully by default, like a crash) | No run is stuck: each one ends Succeeded, or Failed with `NodeLost` or `StaleLease` after its attempts ran out, within `TIMEOUT_SECONDS` |
| `run-all.sh` | | All of the above in order, then deletes the cluster unless `KEEP_CLUSTER=1` | All three pass |
| `cluster-down.sh` | | Deletes the cluster | |
| `local-dry-run.sh` | | The load generator against a local server (Sqlite) and worker processes, no Kubernetes; `RESTART_SERVER_AFTER=<seconds>` restarts the server mid-run | Every run Succeeded |

```bash
k8s/tests/cluster-up.sh            # or BUILD=1 k8s/tests/cluster-up.sh to test your working tree
k8s/tests/deploy.sh                # 3 servers, 4 workers x 4 slots
k8s/tests/loadtest.sh              # 300 runs of about 3 seconds
k8s/tests/rolling-upgrade-test.sh
k8s/tests/chaos-test.sh
k8s/tests/cluster-down.sh
```

The defaults (3 servers, 4 workers with 4 slots, 300 runs) fit a laptop whose Docker VM has about 8 GB that it shares with other containers. The plan's full test is 3 servers, 10 workers, and 1000 concurrent runs. On a machine with 16 GB or more for Docker:

```bash
NODE_MEMORY=12g AGENTS=2 k8s/tests/cluster-up.sh
SERVERS=3 WORKERS=10 k8s/tests/deploy.sh
RUNS=1000 TIMEOUT_SECONDS=1800 k8s/tests/loadtest.sh
RUNS=1000 TIMEOUT_SECONDS=1800 k8s/tests/rolling-upgrade-test.sh
RUNS=1000 TIMEOUT_SECONDS=1800 CHAOS_DURATION=300 k8s/tests/chaos-test.sh
```

`AGENTS=2` adds two k3d agent nodes so the spread and anti-affinity rules have somewhere to put replicas; each node gets `NODE_MEMORY`. `deploy.sh` and the three tests also run against another cluster: set `KUBECONFIG_FILE` and `CONTEXT` to reach it and `BASE_URL` to wherever this machine reaches the server's REST port (the test overlay exposes NodePort 30870). They never fall back to your current context.

The load generator (`k8s/tests/loadgen`, a C# console that uses the SDK) applies a `loadtest-echo` agent on the fake harness with `maxAttempts` 3 and `effectPolicy: AtLeastOnce` (`--effect-policy`), creates every run with an idempotency key (so a creation retried after a dropped connection never makes a duplicate), and follows the runs through the run list. It writes one CSV row per run under `k8s/tests/results/` with the server's timestamps, claim latency (queued to leased), attempt count, worker, and outcome, and appends one row per test to `k8s/tests/results/summary.csv` with claim latency percentiles, run time percentiles, throughput, failures by outcome, and the verdict. When a test fails, the script also saves pod listings, events, and server and worker logs next to the CSV.

### Measured results

Historical measurement on 2026-10-10 on a laptop: a k3d cluster capped at 4 GB in a Docker VM with 8 GB that also ran another Garrison cluster with the observability stack. 3 server replicas on PostgreSQL 17, 4 workers with 4 slots each (16 slots), fake harness.

| Test | Runs | Run length | Outcome | Claim latency p50 / p99 | Throughput |
|---|---|---|---|---|---|
| Scheduler overhead, no backlog | 16 | 3 s | 16 succeeded | 130 ms / 191 ms | 4.9 runs/s |
| Scheduler overhead, no backlog | 16 | 0.5 s | 16 succeeded | 39 ms / 107 ms | 22.7 runs/s |
| Load (P10.13) | 300 at once | 3 s | 300 succeeded | 28.3 s / 56.0 s (backlog) | 5.0 runs/s |
| Rolling upgrade (P10.8): all 3 servers restarted mid-load | 300 at once | 5 s | 300 succeeded, 0 failed, 0 creation errors | 46.1 s / 91.9 s (backlog) | 3.1 runs/s |
| Chaos (P10.14): 7 forced kills of server and worker pods, 15 s apart | 300 at once | 5 s | 300 succeeded, 0 stuck, 8 requeued after a worker died | 42.4 s / 92.8 s (backlog) | 3.1 runs/s |

With no backlog, the control plane adds about 40 to 190 ms between a run being queued and a worker leasing it, and runs finished 140 to 230 ms after their harness time. Under load, throughput sat at the slot limit (16 slots divided by the run length), so the workers, not the control plane, were the bottleneck: add workers or slots to go faster. That configuration did not establish the larger plan tier. Later local process-based 1,000/10,000-run measurements are recorded in [D062 validation](testing/D062_SCALE_RECOVERY.md); historical numbers here are not release capacity commitments.

Read claim latency with the backlog in mind. When `RUNS` is larger than the cluster's slots (`WORKERS` times `WORKER_CONCURRENCY`, 16 by default), most of a run's wait is its place in the queue, and the percentiles describe the backlog. For the scheduler's own overhead, run with `RUNS` at or below the slot count; for throughput, keep the backlog.

### Control plane load to failure (P14.15)

The numbers above stop at the worker slots. `benchmarks/scale.sh` measures the control plane itself: it runs several servers and workers as processes on one machine against PostgreSQL 17 in Docker, gives the workers far more slots than the offered load needs, and steps up the offered rate until a level breaks (error rate, claim or end-to-end latency, or a throughput plateau). Each run is the fake harness in its paced mode (`--events-per-second`, `--duration-ms`), so the event rate is set, not incidental. Per level it reports runs per second, events per second, claim and end-to-end latency, and, from the servers' metrics, event inserts, queue wakeups (notify versus fallback poll), lease renewals, waits on the per-deployment concurrency lock, and database statements per run. The tiers are 3 servers and 10 workers with 1,000 runs per level and with 10,000 runs per level; how to run them, and what each column means, is in `benchmarks/README.md` under "Control plane load to failure". Results from the first measurement are below.

Three server metrics exist for this test: `garrison_scheduler_queue_wakeups_total{source}` counts lease long polls woken by a queue notification or by the fallback poll interval, `garrison_lease_renewals_total{result}` counts leases extended by heartbeats (and the ones found gone), and `garrison_scheduler_deployment_lock_wait_seconds` times the wait for the per-deployment lock that every claim takes on PostgreSQL, whether or not the deployment sets `maxConcurrentRuns`.

#### Results, 2026-10-14

Measured on an Apple M5 Max (18 logical processors, 128 GB) at `e66b9a6`, PostgreSQL 17 in Docker (3 GB cap), servers and workers as host processes, each run 20 events per second for 1,000 ms (`benchmarks/results/20261014-1643*` and `20261014-1652*`).

| Stack | Slots | Offered | Runs/s | Events/s | Claim p95 | Lost claims per run | Wakeups per run | DB statements per run | Host load (1 min) | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 servers, 10 workers x 32 | 320 | 25/s | 25.1 | 666 | 58 ms | 7.3 | 17.8 | 524 | 18.4 | held |
| 3 servers, 10 workers x 32 | 320 | 50/s | 27.6 | 746 | 15.8 s | 5.5 | 10.5 | 393 | 29.9 | broke |
| 3 servers, 10 workers x 32 | 320 | 50/s, 10,000 runs | 24.1 | 670 | 210 s | | | 387 | | broke |
| 3 servers, 20 workers x 16 | 320 | 25/s | 16.0 | 433 | 22.8 s | 14.3 | 21.8 | 537 | 38.0 | broke |

At that historical revision and workload, the observed ceiling on this machine was about 25 to 28 runs per second, far below the 320 runs per second the slots allow: at the breaking level at most 56 of 320 slots were busy while 621 runs waited. More workers made it worse, not better (16 runs per second with 20 workers), and lost claims and wakeups per run grew with the number of lease long polls. Each new run wakes every waiting long poll on every replica, all of them race for the same candidates, one wins, and the rest retry. This historical thundering-herd finding motivated the implemented P10.24 targeted queue notifications described below. The per-deployment lock was cheap (0.7 to 0.8 ms mean wait) and event inserts kept up (about 1 ms per batch), so neither is the limit yet.

Two other costs stand out. Authentication lookups (tenants, credentials, users, auth sessions) account for about 75 statements per run, because every worker and client request re-reads them. And the host itself was saturated (load average 18 to 38 on 18 logical processors), since every fake harness launch is a .NET process; the numbers above are therefore a floor for the control plane, but the falling throughput as workers were added is consistent with claim contention. The shared-host experiment does not cleanly separate host CPU from control-plane contention. Request history wrote 14 header rows per run, all from the load generator's own create-run requests, confirming I-05 (58 to 91 before).

### Control-plane tuning (P10.24)

P14.15 found the thundering herd above, claims that queued behind each other, and about 75 authentication statements per run. P10.24 changes all three. The measured effect is under "Results after P10.24" at the end of this section.

**Targeted queue wakeups.** Every lease long poll registers with its replica's `LeaseWaiters` before its first claim pass, with what its node can take: harnesses, node pool, and whether it is a child reserve poll. Queuing a run builds a notice (run, harness, pool, delegated or not, affinity node) and wakes one sleeping poll that matches it, the affinity node's poll first, then regular polls before child reserve polls, asleep longest first. The notice travels to the other replicas as the subject of the `QueueChanged` message. When the queuing replica woke a poll of its own, the others hold the notice for `Scheduling.RemoteWakeDelayMs` (250 ms) and drop it when they see the run change (the claim publishes `RunChanged`); otherwise they wake one matching poll at once. So a run normally wakes one poll in the whole cluster instead of every poll on every replica.

Nothing may sleep through a run it could take, so three rules close the gaps:

1. A notice that arrives while every matching poll is in a claim pass is kept, and the first of those polls to finish looks again instead of sleeping. A poll registers before its first pass, and a run is committed before its notice is sent, so a poll that registers later always reads the run.
2. A poll that was woken for a run and did not take it reads the run; if it is still queued, the poll hands the notice to the next matching poll that has not had it. When every matching poll on the queuing replica has tried, that replica tells the others to wake one of theirs at once instead of waiting out the hold. A poll whose request ends while it holds a notice (a disconnect, a drain) hands it on too.
3. After the backplane reconnects (messages may have been lost), and for a `QueueChanged` message without a notice (from a replica that predates this change), every poll wakes. Every poll still re-checks the queue every `LeasePollMs` regardless.

`Scheduling.QueueWakeFanout` (default 1) is how many polls each replica wakes per run; 0 wakes every matching poll on every replica, which is the behavior before P10.24 and is useful for comparing the two. `garrison_scheduler_queue_wakeups_total` labels each wakeup `notify`, `handoff`, `pending`, `broadcast`, or `poll`.

**Claims that skip held rows.** On PostgreSQL the claim transaction now starts with `SELECT ... FOR UPDATE SKIP LOCKED` on the candidate run, before the tenant quota lock and the per-deployment lock. A claimer that reaches a run another claim holds skips it at once and tries its next candidate, instead of waiting for both advisory locks and then losing. Every check the claim made before is unchanged: executor capabilities and isolation (P11.18, P11.14), `maxConcurrentRuns` with the waiting-ancestor exclusion (P12.38), the child reserve, delegated runs first (D-036), conversation affinity, tenant quotas, and the fencing epoch. One case gets slower rather than faster: when the claim that holds a run fails for its own node (the run needs a capability the node lost between the candidate read and the claim), a node that skipped it finds it on its next pass or the fallback poll. Sqlite has a single writer and keeps its own path.

**Authentication cache.** Every request read its session, tenant, user, and credential (and wrote the credential's `lastUsedUtc`). Each replica now keeps these for `Auth.CacheSeconds` (default 5, 0 turns the cache off, at most 60). Run-token sessions are never cached, since the run's lease epoch is checked on every request anyway, and failed lookups are never cached, so a new user or credential works at once. Callers get copies of cached records. Invalidation is explicit: every change through the API to tenants, users, credentials (including rotation), roles, permissions, or assignments clears the cache on every replica through `PermissionsChanged`, and a logout drops its session everywhere through `SessionRevoked`, so these take effect within the backplane's delivery time (milliseconds with `PostgresNotify`, `Cluster.BackplanePollMs` with `Polling`). A read that started before an invalidation never stores its result. `Auth.CacheSeconds` is the bound for a change made outside the API (a direct database edit, a replica that missed a message). A credential's `lastUsedUtc` is now written at most once per `Auth.CacheSeconds` per replica. `garrison_auth_cache_lookups_total{entity,result}` counts hits and misses.

The scale report (`benchmarks/scale.sh`) adds wakeups per run, lost claims per run, authentication statements per run (tables `tenants`, `users`, `credentials`, `authsessions`), and authentication cache hits and misses to each level.


#### Results after P10.24, 2026-10-14

Same machine and stack as the P14.15 results (3 servers, 10 workers x 32 slots, PostgreSQL 17 in Docker, 20 events/s for 1,000 ms per run), at `ad17841` (`benchmarks/results/20261014-1930*`).

| | Before (P14.15) | After (P10.24) |
|---|---|---|
| Max sustained | 25.1 runs/s, 666 events/s | 49.9 runs/s, 1,268 events/s |
| Claim p95 at 25/s | 58 ms | 20 ms |
| Claim p95 at 50/s | 15.8 s (broke) | 38 ms (held) |
| Wakeups per run at 25/s | 17.8 | 1.0 |
| Lost claims per run at 25/s | 7.3 | 0.1 |
| Authentication statements per run | about 75 | about 4 (cache hits 60,000 to 244 misses) |
| Database statements per run at 25/s | 524 | 236 |
| Breaking level | 50/s | 100/s |

At 100/s the run still breaks with a plateau at about 50 runs/s, with 85 of 320 slots busy and 481 runs waiting, but the shape is different: polls almost never sleep (wakeups fall to near zero because every poll is already busy claiming), and the host is far past its capacity (one-minute load average 44.6 on 18 logical processors, since every fake run launches a .NET process). Two limits remain that this machine cannot separate: each worker's regular lease loop asks for one run per request (`MaxRuns = 1`), and host CPU. This was the interpretation before the batch-leasing experiment below; it is not a current statement that workers only lease one run.

#### Batch leasing and claim locks (G-30), 2026-10-14

Workers now lease every free slot per request (`MaxLeaseBatch`, G-30). Two claim-path locks were also narrowed: the tenant quota lock is taken only when an enforcing quota applies to the run (it serialized every admission and claim of a tenant even with quotas off), and the per-deployment claim lock only when the deployment has `maxConcurrentRuns` set. Same stack and tier as above; this machine was also building and testing other work during these runs, so treat the numbers as indicative.

| | P10.24 | Batch leasing | + tenant lock | + deployment lock |
|---|---|---|---|---|
| Max sustained | 49.9 runs/s | 49.9 runs/s | 49.9 runs/s | 49.9 runs/s |
| Throughput at 100/s offered | 49.9 runs/s | 48.1 runs/s | 58.2 runs/s | 54.0 runs/s |
| Claim p95 at 100/s | 9.3 s | 9.6 s | 6.2 s | 6.9 s |
| Peak busy slots at 100/s | 85 of 320 | 175 of 320 | not compared | 175 of 320 |
| Lease requests with runs at 100/s | 1,000 | 189 | not compared | 198 |
| Lost claims per run at 100/s | 3.6 | 8.5 | not compared | 8.1 |

Batch leasing works as intended (about 5 runs per lease request at 100/s, twice the busy slots), but the ceiling did not move. The leading suspect is now candidate collisions: every poll reads the same oldest candidates and claims them in order, so at 100/s each won claim costs about 8 lost ones. Those historical measurements suggested spreading polls across candidates or locking candidate batches as follow-ups. Current bounded tenant windows and claim locking are described above; this historical hypothesis is not an unimplemented-feature declaration.

## Event insertion microbenchmark (P10.22)

Event ingestion uses multi-row inserts with `(runid, sequence)` replay deduplication. All chunks share one transaction, so a late failure rolls back the whole batch. PostgreSQL chunks at 4,369 rows (15 parameters per row, protocol limit 65,535). SQLite uses two-row chunks with a reused prepared command, because large named-parameter statements measured slower than small ones; its conservative parameter budget remains 999. `AdoRunEventMethods.BatchRowLimit` can tune chunk size (1 to 5,000), with the parameter budget as a second cap. Single-event batches retain the original lightweight path.

Measured 2026-10-12 on Apple M5 Max, .NET 10.0.401, SQLite locally and PostgreSQL 17.11 in Docker. Each cell is the median of five rounds of 3,000 events; events carry 128-character assistant text and raw JSON. Setup/allocation and one warmup batch are excluded; transaction/connection cost is included. Baseline is `f947551` with the same microbenchmark harness copied in. These are direct database measurements, not a fleet capacity guarantee. Current load-to-failure characterization and scope are recorded in [D062 validation](testing/D062_SCALE_RECOVERY.md).

| Provider | Batch size | Before events/s | After events/s | Ratio |
|---|---:|---:|---:|---:|
| sqlite | 1 | 25,091 | 25,427 | 1.01x |
| sqlite | 10 | 74,825 | 84,976 | 1.14x |
| sqlite | 100 | 121,777 | 136,749 | 1.12x |
| postgresql | 1 | 1,640 | 1,656 | 1.01x |
| postgresql | 10 | 3,424 | 13,010 | 3.80x |
| postgresql | 100 | 3,901 | 43,760 | 11.22x |

Raw results and environment are local generated artifacts (ignored by Git): `benchmarks/results/20261012-event-inserts/{before.csv,after.csv,provenance.txt}`. The table above preserves the measured medians; this five-round microbenchmark does not establish statistical significance or a fleet throughput target. Reproduce the comparison with an available PostgreSQL test server:

```bash
GARRISON_TEST_PROVIDERS=sqlite,postgresql scripts/benchmark-event-inserts.sh f947551
```

For one revision, run `dotnet run --project src/Test.Automated -f net10.0 -- --event-insert-benchmark --providers sqlite,postgresql --benchmark-events 3000 --benchmark-rounds 5`. Provider connection overrides are the existing `GARRISON_TEST_PG_*` variables. The comparison script preserves CSV/build logs and removes its temporary baseline worktree.

## Text delta coalescing (P10.23)

Workers merge consecutive `AssistantText` or `Thinking` deltas inside `EventFlushIntervalMs`, up to `EventTextCoalesceMaxChars` (default 2048; environment `GARRISON_WORKER_EVENT_TEXT_COALESCE_MAX_CHARS`). Set the cap to `0` to compare uncoalesced storage. Other types, metadata changes, sequence advances, explicit flushes, and selected delivery batches seal the current group. Retries never change a previously sent payload. Individual events exceeding the cap remain intact.

The provider-backed fixture emits 1000 four-character deltas: the disabled baseline stores 1000 rows, and the default stores 2 (500x fewer), with identical concatenated text and original JSONL harness lines. This measures token-stream storage, not end-to-end throughput. Live streams still tail the same database at the existing cadence. Reproduce on SQLite/PostgreSQL:

```sh
dotnet run --project src/Test.Automated -f net10.0 -- --providers sqlite,postgresql --suites event-coalescing
```

### Measuring tenant fairness and burst behavior

Tenant fair-share scheduling uses each tenant's `schedulingWeight` and retains successful service history on each control-plane replica. Global fairness is approximate when several replicas claim concurrently. Queue depth limits provide admission back-pressure independently of daily quotas. See [tenant scheduling](TENANT_SCHEDULING.md) for the configuration and guarantees.

Use the benchmark `fairness` command for a finite 100x noisy-tenant experiment. It records queue p95 separately for each quiet tenant and compares against a supplied target, retaining individual runs and failures. Distribute both submissions and workers across replicas when evaluating aggregate fairness. A passing small sample is functional evidence, not a release latency guarantee.

The benchmark trace mode preserves scheduled offsets and measures latency from scheduled send time. D062 validated synthetic bursts, captured Garrison-service arrivals, and an official Azure Functions invocation-count sample. The Azure minute aggregates were compressed 60x into one-second bursts; unknown subminute timings were not reconstructed. Seeded timing sweeps vary one dimension at a time and retain exact arm order; optional stream probes exercise subscriber delivery. Server-wide database counter deltas remain background-inclusive estimates. The optional `--database-attribution true` report instead fetches exact completed instrumented scopes after the timed window, with observed/missing counts and a bounded global collection budget. Run on an isolated stack with other test/build jobs stopped before drawing tuning conclusions. Commands and caveats are in the [benchmark guide](../benchmarks/README.md).

### Explain a run's placement

`GET /v1.0/api/tenants/{tenantId}/runs/{id}/placement` uses the stored run's admitted requirements and the scheduler's shared placement, capability and session-affinity predicates. It requires Run Read, returns 404 when the run ID does not belong to the route tenant, and performs reads only. It never claims, compiles, issues credentials, updates a fencing epoch, or reserves capacity.

The response has `runId`, `takenUtc`, an optional `admissionRejection` from the shared start-time admission predicate, global `reasons`, and `nodes` containing `nodeId`, `eligible`, and per-node `reasons`. Global codes include `RunNotQueued`, `AdmissionRejected`, `DeploymentConcurrencyLimit`, `QuotaConcurrencyLimit`, `QuotaDailyTokenLimit`, and `QuotaDailyCostLimit`. Node codes include `NodeInactive`, `NodeNotReady`, `HarnessUnavailable`, `ExecutorCapabilitiesUnsatisfied`, `NodePoolMismatch`, `NodeSelectorMismatch`, `SessionAffinityWait`, and `NodeCapacityFull`. Nodes dedicated exclusively to other tenants are omitted. The endpoint does not return node labels, other tenants' runs, or quota values.

Capacity uses database active leases, including delegated reserve eligibility when a parent is actively waiting. The worker's local availability, request size, concurrent completions, queue priority, and other claimers can change what happens next. This is an advisory multi-read snapshot, not a promise that this run will be the next selected candidate. A run can be statically eligible while earlier work occupies the candidate window. Daily run admission limits are not rechecked at claim; daily token/cost and concurrent limits are.

SDK entry points are C# `Runs.GetPlacementAsync`, Python/JavaScript `runs.placement`, and Go `Runs.Placement`.


### Bounded synchronous waits

Run and pipeline waits share `Scheduling.MaxSynchronousWaiters` per replica (default 256, range 1 to 768). Admission to this wait budget never queues. For external callers, when the budget is full the work is accepted once and its current run object is returned immediately: HTTP 202 for an agent invocation and the existing HTTP 201 for pipeline creation. Clients poll the returned run ID; retrying the invocation creates new work unless the caller supplies its original idempotency key. External wait-slot exhaustion does not cancel or reject accepted work. Resident synchronous delegations reserve a budget slot before creating their child handshake or child run; when full, they fail fast with `DelegationCapacityExhausted` and create neither resource. An admitted child wait reuses that reservation and keeps its handshake until completion, timeout, cancellation or error, preserving child-reserve eligibility. Durable checkpoint waits remain unchanged. Slots are released on completion, timeout, cancellation, shutdown or exceptions. Tenant execution fairness is unchanged; no tenant can prevent another tenant's invocation from being accepted merely by holding wait slots.

This budget fixes a measured transport-capacity stall: Watson defaults to 1024 concurrent requests. A burst of 1020 synchronous invocations plus four worker long polls occupied that budget, delaying started/event/completion/heartbeat calls and causing workers to be marked Lost. In the paired SQLite follow-up, all 1020 runs succeeded, quiet-tenant queue p95 fell from approximately 26.7 seconds to 2.6 seconds, and no worker was marked Lost. The fixed run admitted 256 held waits and returned 764 accepted responses for polling, so it is not an experiment holding all 1020 requests until terminal. See [the profile and reports](../benchmarks/evidence/d061/sqlite-waiter-profile.json).

Monitor `garrison_synchronous_wait_admission_total{result="admitted|fallback|delegation_denied"}` and `garrison_synchronous_waiters`. This invocation budget does not cap SSE/watch clients or guarantee transport headroom against arbitrary numbers of other long-lived requests. Bound those clients at the ingress and scale replicas for their connection load.


### Run-scoped SQL diagnostics and current acceptance

`GET /v1.0/api/tenants/{tenantId}/runs/{id}/database-usage` requires Run Read and returns 404 when the run ID does not belong to the route tenant, with ordinary tenant authorization still enforced. It reports persisted statement/read/write/error/transaction counts and duration for completed instrumented lifecycle scopes. Nested scopes avoid duplicate attribution, and persistence of the usage counters is excluded from its own counts. It is not an estimate from global counters or a claim that every database cost is attributable: uninstrumented/background work, a crash before scope flush, or a failed best-effort telemetry flush can leave observations absent. Polling a still-active run may therefore return partial scope coverage.

Local D063 recovery acceptance covers every effect policy under leader loss plus a worker partition and under all three control-plane endpoints unavailable past lease expiry followed by fresh runtime recovery. Independent HTTP receipts and stale-worker healing checks passed all six cases. CI is optional. These tested boundaries, rather than an unrun physical-zone exercise, define the current local acceptance; see [recovery evidence](testing/D063_RECOVERY.md).

The shared-host larger-tier experiment completed all 10,000 runs but exceeded its measured queue/end-to-end latency budgets. A lower 1,000-run bracket at 15/s passed with claim p95 17 ms and end-to-end p95 1,138 ms. These are workload-specific observations, not production throughput guarantees or universal defaults. Current measurements and later counterbalanced timing/capture experiments are linked from [D062 validation](testing/D062_SCALE_RECOVERY.md).
