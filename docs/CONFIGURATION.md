# Configuration

Garrison has three layers of configuration, and it helps to know which one a value lives in before you go looking for it.

| Layer | Where it lives | Scope | How it changes |
|---|---|---|---|
| Node settings | A JSON file per process, overridden by environment variables | One control-plane or worker process | Edit the file or the environment, or use the settings API for the control plane; most need a restart |
| Cluster settings | The database | Every control-plane replica | Settings API or dashboard; applied live on every replica, at once through the event backplane and within about three seconds at worst |
| Tenant configuration | The database | One tenant | REST, manifests, or dashboard: harness profiles, prompt templates, MCP servers, secrets, workspaces, artifact stores, agents, deployments |

This page covers the first two. Tenant configuration is covered in `docs/HARNESSES.md`, `docs/PROMPTS.md`, `docs/MANIFESTS.md`, and `REST_API.md`.

## Precedence

For node settings, an environment variable wins over the settings file, and the file wins over the built-in default. When a value comes from the environment, the settings API reports its source as `Environment` and refuses to edit it, because the next restart would undo the change. If `Cluster.SettingsFileReadOnly` is true (typical when the file is a Kubernetes ConfigMap), the source is reported as `ConfigMap` and file settings cannot be edited through the API at all.

Cluster settings have a built-in default and an optional stored value. A stored value applies to every replica.

## Control-plane settings file

The server reads `garrison.json` from its working directory, or the path in `GARRISON_SETTINGS_FILE`. Property names in the file are PascalCase and match the paths below.

```json
{
  "Rest": { "Hostname": "*", "Port": 8700, "Ssl": false, "PublicBaseUrl": "http://garrison-server:8700", "ExternalBaseUrl": "https://garrison.example.com" },
  "Mcp": { "Enable": true, "Hostname": "*", "Port": 8701, "Path": "/mcp", "PublicUrl": "http://garrison-server:8701" },
  "Database": { "Type": "Postgresql", "Host": "postgres", "Port": 5432, "DatabaseName": "garrison", "Username": "garrison" },
  "Auth": { "TokenLifetimeMinutes": 480 },
  "Logging": { "ConsoleLogging": true, "MinimumSeverity": 1 },
  "Telemetry": { "PrometheusEnable": true }
}
```

Keep secrets (`Auth.SigningKey`, `Auth.AdminApiKey`, `Security.*` keys, `Database.Password`) out of the file in shared environments and supply them through environment variables backed by Kubernetes secrets.

### Rest

| Path | Default | Applies | Meaning |
|---|---|---|---|
| `Rest.Hostname` | `*` | Restart | Bind address; `*` means every interface |
| `Rest.Port` | `8700` | Restart | REST, A2A, and WebSocket port. Environment: `GARRISON_REST_PORT` |
| `Rest.Ssl` | `false` | Restart | Serve TLS on the listener. Usually TLS ends at the ingress instead |
| `Rest.PublicBaseUrl` | none | Restart | Internal URL handed to runs (the `garrison.apiUrl` template variable) so harnesses on workers can call back, for example `http://garrison-server:8700`. Never shown in A2A agent cards. Defaults to the bind address (`http://127.0.0.1:<port>` when bound to every interface). The name is kept for compatibility. Environment: `GARRISON_PUBLIC_BASE_URL` |
| `Rest.ExternalBaseUrl` | none | Live | External URL that people and clients outside the cluster use, for example `https://garrison.example.com`. Used in A2A agent cards and server info. When unset, Garrison uses the scheme (`X-Forwarded-Proto` when present) and `Host` header of each request. Environment: `GARRISON_EXTERNAL_BASE_URL` |
| `Rest.LivenessPort` | `8702` | Restart | Separate liveness port, 0 to 65535 (0 turns it off). It answers only `GET /v1.0/api/health/live`, from its own thread, from the moment the process starts, without the database or the REST request queue, so liveness probes keep passing under overload. Must differ from `Rest.Port` and `Mcp.Port`. Environment: `GARRISON_LIVENESS_PORT` |
| `Rest.MaxRequestBodyBytes` | `134217728` | Restart | Largest request body in bytes (128 MiB), 0 to 2147483647 (0 turns the check off). A request whose Content-Length is larger is refused with 413 before its body is read; a chunked body is read chunk by chunk and refused with 413 as soon as it passes the limit. Keep it at least as large as the explicitly configured artifact/checkpoint file limit; the default 16 MiB file limit fits, but a raised cap can exceed this REST ceiling. Environment: `GARRISON_REST_MAX_REQUEST_BODY_BYTES` |
| `Rest.DatabaseRetryAfterSeconds` | `2` | Live | Seconds in the `Retry-After` header of `503 DatabaseBusy` and `503 DatabaseUnavailable` answers, 1 to 300 |

Garrison keeps two REST URLs because they answer different questions. `Rest.PublicBaseUrl` (with `Mcp.PublicUrl`) is where workers inside the cluster or Compose network reach the server, so it is usually a service name. `Rest.ExternalBaseUrl` is what an A2A agent card fetched from outside should advertise, so it is usually your ingress host. Earlier builds used `Rest.PublicBaseUrl` for both, so cards fetched from outside showed the internal host.

### Mcp

| Path | Default | Applies | Meaning |
|---|---|---|---|
| `Mcp.Enable` | `true` | Restart | Run the MCP listener |
| `Mcp.Hostname` | `*` | Restart | Bind address |
| `Mcp.Port` | `8701` | Restart | MCP port. Environment: `GARRISON_MCP_PORT` |
| `Mcp.Path` | `/mcp` | Restart | MCP endpoint path |
| `Mcp.ExternalUrl` | none | Live | MCP base URL (no path) that people and clients outside the cluster use, shown in server info, for example `https://garrison.example.com` when your ingress routes `/mcp`. When unset, Garrison takes the scheme and host of the external REST URL (`Rest.ExternalBaseUrl`, else the request) and uses `Mcp.Port`. Never handed to runs. Environment: `GARRISON_MCP_EXTERNAL_URL` |
| `Mcp.PublicUrl` | none | Restart | Base URL (no path) that harnesses on workers use to reach MCP for delegation. Defaults to `http://127.0.0.1:<port>`, which only works when the worker shares the host. Environment: `GARRISON_MCP_PUBLIC_URL` |
| `Mcp.MaxMessageSize` | `16777216` | Restart | Largest MCP message in bytes, 65536 to 268435456 |
| `Mcp.MaxToolWaitSeconds` | `90` | Live | Longest a synchronous MCP invoke or A2A `SendMessage` waits, 1 to 600 |
| `Mcp.ToolCallsPerSecond` | `100` | Restart | MCP `tools/call` requests one client may make per second, 0 to 1000000 (0 turns the limit off). A client is one principal at one address: each run token is its own principal, so every run has its own budget, while the sessions of one API key or user share one. A call over the limit returns a tool error the model can back off from |
| `Mcp.SessionIdleTimeoutSeconds` | `3600` | Live | Idle time after which an MCP session expires on every replica, 60 to 604800 |
| `Mcp.InternalPort` | `0` | Restart | Loopback port of the internal Voltaic endpoint. Garrison serves `Mcp.Port` itself and relays to this port so that MCP sessions work on every replica (see `docs/SCALING.md`). 0 picks a free port at startup; set it only if something on the host needs a fixed port |

### Database

Garrison supports Sqlite and PostgreSQL. Sqlite is fine for one control-plane replica; more than one needs PostgreSQL.

| Path | Default | Meaning |
|---|---|---|
| `Database.Type` | `Sqlite` | `Sqlite` or `Postgresql`. Environment: `GARRISON_DB_TYPE` |
| `Database.Filename` | `data/garrison.db` | Sqlite file. Environment: `GARRISON_DB_FILENAME` |
| `Database.Host` | `127.0.0.1` | PostgreSQL host. Environment: `GARRISON_DB_HOST` |
| `Database.Port` | `5432` | PostgreSQL port. Environment: `GARRISON_DB_PORT` |
| `Database.DatabaseName` | `garrison` | Database name. Environment: `GARRISON_DB_DATABASE` |
| `Database.Username` | `postgres` | User. Environment: `GARRISON_DB_USERNAME` |
| `Database.Password` | none | Password. Environment: `GARRISON_DB_PASSWORD` |
| `Database.Schema` | none | PostgreSQL schema. Environment: `GARRISON_DB_SCHEMA` |
| `Database.TablePrefix` | none | Prefix for every table name |
| `Database.ManageSchema` | `true` | Create and migrate tables at startup. When false, Garrison only checks that they exist, for environments where a DBA runs migrations |
| `Database.MaxPoolSize` | `100` | Most pooled connections per replica, 1 to 1000. The shipped `garrison.json` files (Kubernetes, Helm, Docker Compose) set 40, and the production overlay and Helm production values set 20 through the environment. Environment: `GARRISON_DB_MAX_POOL_SIZE` |
| `Database.MinPoolSize` | `0` | Connections each replica keeps open while idle (PostgreSQL), 0 to 1000. Environment: `GARRISON_DB_MIN_POOL_SIZE` |
| `Database.ConnectionTimeoutSeconds` | `15` | How long to wait for a pooled connection before failing (PostgreSQL), 1 to 600. Environment: `GARRISON_DB_CONNECTION_TIMEOUT` |
| `Database.CommandTimeoutSeconds` | `30` | How long one command may run (PostgreSQL), 0 (no limit) to 3600. Environment: `GARRISON_DB_COMMAND_TIMEOUT` |
| `Database.ConnectionIdleLifetimeSeconds` | `300` | How long an idle pooled connection is kept (PostgreSQL), 1 to 3600 |
| `Database.AdditionalOptions` | none | Appended verbatim to the provider connection string, for example `SSL Mode=Require` |

All database settings need a restart. Size the pool so that `max_connections >= maxReplicas x (Database.MaxPoolSize + 2) + 13`: the 2 are the listen connection for the PostgreSQL backplane and the short-lived startup lock connection, and the 13 are PostgreSQL's reserved connections plus room for the bootstrap Job and operators. `docs/SCALING.md` has the table for each shipped configuration. When the pool is exhausted anyway, requests answer `503 DatabaseBusy` with `Retry-After` instead of failing with a 500.

### Auth

| Path | Default | Applies | Meaning |
|---|---|---|---|
| `Auth.Issuer` | `garrison` | Restart | Token issuer name |
| `Auth.SigningKey` | public placeholder | Restart | Key for session tokens, and with the master key for artifact download tickets. Use at least 32 random characters. Changing it invalidates every token. The server refuses to start with the placeholder (see `Security.AllowInsecureDefaults`). Environment: `GARRISON_AUTH_SIGNING_KEY` |
| `Auth.TokenLifetimeMinutes` | `480` | Restart | Session token lifetime, 1 to 10080 |
| `Auth.AdminApiKey` | `garrisonadmin` (public) | Live | System administrator key for `x-api-key`. The server refuses to start with the public default or an empty value (see `Security.AllowInsecureDefaults`). Environment: `GARRISON_ADMIN_API_KEY` |
| `Auth.SignedRequestSkewSeconds` | `300` | Live | Allowed clock difference for signed requests, 10 to 3600 |
| `Auth.RateLimitPerMinute` | `60` | Live | Token requests allowed per source address per minute, and separately failed administrator API key, secret key, and signature attempts per source address per minute; counted in the database across all replicas. Beyond it the address gets 429 `RateLimited` until the minute ends |
| `Auth.PasswordHashIterations` | `600000` | Live | PBKDF2-HMAC-SHA256 iterations for new password hashes, 10000 to 10000000. Existing hashes with fewer iterations, and legacy SHA-256 hashes, are rehashed at the next successful sign-in. Values below the default are for tests |

### Security

These seed the first boot and protect stored secrets.

The defaults below are public. The server refuses to start while `Security.MasterKey`, `Auth.SigningKey`, `Auth.AdminApiKey`, `Security.DefaultSecretKey`, or `Security.NodeSecretKey` is empty or equal to its default, or `Security.AdminPassword` is empty, and names the environment variables to set. The administrator password `password` is allowed: every install signs in as `admin@garrison` / `password` until someone changes it. Docker Compose and Kubernetes generate real values for the keys (`docker/env-secrets.sh`, `k8s/scripts/generate-secrets.sh`). For local development only, set `GARRISON_ALLOW_INSECURE_DEFAULTS=true`.

| Path | Default | Meaning |
|---|---|---|
| `Security.AllowInsecureDefaults` | `false` | Development mode: start even with empty or public default keys and credentials, with a warning. Never set it on a server anyone else can reach. Environment: `GARRISON_ALLOW_INSECURE_DEFAULTS` |
| `Security.MasterKey` | public placeholder | Key that encrypts stored secrets: base64 of 32 random bytes (`openssl rand -base64 32`). Any other value is hashed with SHA-256 and logged as weak. Losing it makes every secret unreadable. Environment: `GARRISON_MASTER_KEY` |
| `Security.MasterKeyVersion` | `1` | Version written with each encrypted value, 1 to 255. A value written under another version is refused with a clear error |
| `Security.AdminEmail` | `admin@garrison` | Email of the seeded administrator (first start only). Environment: `GARRISON_ADMIN_EMAIL` |
| `Security.AdminPassword` | `password` | Password of the seeded `admin@garrison` (first start only; change it after signing in). Environment: `GARRISON_ADMIN_PASSWORD` |
| `Security.DefaultAccessKey`, `Security.DefaultSecretKey` | `access_garrison_default`, `secret_garrison_default_change_me` | Seeded administrator credential. Environment: `GARRISON_DEFAULT_ACCESS_KEY`, `GARRISON_DEFAULT_SECRET_KEY` |
| `Security.NodeAccessKey`, `Security.NodeSecretKey` | `access_garrison_node`, `secret_garrison_node_change_me` | Seeded worker credential. Environment: `GARRISON_NODE_ACCESS_KEY`, `GARRISON_NODE_SECRET_KEY` |

Seeding happens only when the records do not exist yet. Changing these values later does not change existing users or credentials, and a restart never resets a secret rotated through the API; rotate those through the API.

### Logging, request history, telemetry, cluster

| Path | Default | Applies | Meaning |
|---|---|---|---|
| `Logging.ConsoleLogging` | `true` | Restart | Log to the console |
| `Logging.FileLogging` | `false` | Restart | Log to a file |
| `Logging.LogDirectory` | `logs/` | Restart | Log directory |
| `Logging.LogFilename` | `garrison.log` | Restart | Log file name |
| `Logging.MinimumSeverity` | `1` | Live | 0 (debug) to 7 (emergency) |
| `RequestHistory.MaxRequestBodyBytes` | `65536` | Live | Request body bytes captured per request, 0 to 1048576 |
| `RequestHistory.MaxResponseBodyBytes` | `65536` | Live | Response body bytes captured per request, 0 to 1048576 |
| `Telemetry.Enabled` | `true` | Restart | Collect metrics. Environment: `GARRISON_TELEMETRY_ENABLE` |
| `Telemetry.ServiceName` | `garrison-server` | Restart | Service name on exported metrics |
| `Telemetry.PrometheusEnable` | `true` | Restart | Serve a Prometheus scrape endpoint |
| `Telemetry.PrometheusHostname`, `Telemetry.PrometheusPort`, `Telemetry.PrometheusPath` | `*`, `9464`, `/metrics` | Restart | Where it is served. The listener answers only requests addressed to the hostname it binds; `*` binds the machine host name. Kubernetes sets the pod IP. Environment: `GARRISON_PROMETHEUS_HOSTNAME` |
| `Telemetry.OtlpEnable` | `false` | Restart | Export over OTLP. Environment: `GARRISON_OTLP_ENABLE` |
| `Telemetry.OtlpEndpoint` | `http://127.0.0.1:4317` | Restart | OTLP collector (gRPC). Environment: `GARRISON_OTLP_ENDPOINT` |
| `Telemetry.ServeMetricsOnServicePort` | `false` | Live | Also serve `GET /metrics` on the REST port, without authentication, relayed from the Prometheus listener. Off by default because the endpoint is anonymous and labels series with tenants and agents (SR-20); scrape the metrics listener instead (see `docs/TELEMETRY.md`) |
| `Telemetry.MaxLabelValues` | `200` | Restart | Distinct values each metric label (tenant, agent, deployment, model, and so on) may take before new values are reported as `other`; 10 to 10000. Environment: `GARRISON_TELEMETRY_MAX_LABEL_VALUES` |
| `Telemetry.Exemplars` | `true` | Restart | Attach the current trace to duration histogram samples, so Grafana can jump from a panel to the trace (sets `OTEL_METRICS_EXEMPLAR_FILTER=trace_based` unless it is set) |
| `Cluster.ExpectedReplicas` | `1` | Restart | Control-plane replicas you intend to run. Above 1, Garrison refuses to start on Sqlite. Environment: `GARRISON_EXPECTED_REPLICAS` |
| `Cluster.SettingsFileReadOnly` | `false` | Restart | The file is managed outside Garrison. The Settings page then marks file values as coming from a ConfigMap when the server runs in a Kubernetes pod, and from a read-only settings file anywhere else (Docker Compose). Environment: `GARRISON_SETTINGS_READONLY` |
| `Cluster.SettingsFileHint` | none | Restart | Where a person changes the read-only settings file, shown on the Settings page; Docker Compose sets `docker/server/garrison.json`. Environment: `GARRISON_SETTINGS_FILE_HINT` |
| `Cluster.Backplane` | `Auto` | Restart | How replicas tell each other about run changes, new work, and cache invalidations: `Auto` (PostgreSQL LISTEN/NOTIFY on PostgreSQL, `Local` on Sqlite), `Local` (none), `Polling` (a table every replica polls; works on both providers), or `PostgresNotify`. Environment: `GARRISON_BACKPLANE` |
| `Cluster.BackplanePollMs` | `250` | Restart | Poll interval of the `Polling` backplane, 50 to 10000 |
| `Archive.Directory` | none | Restart | Directory that receives JSON Lines archives of runs and events before retention deletes them; empty deletes without archiving. With several replicas, mount one shared volume at this path in each. Environment: `GARRISON_ARCHIVE_DIRECTORY` |
| `NodeId` | the host name | Restart | This replica's identifier in logs and leader election. Environment: `GARRISON_NODE_ID` |

`RequestHistory.Enabled` and `RequestHistory.RetentionDays` can be set in the file, but only as the starting values of the cluster settings of the same name.

### Codex

How the control plane refreshes ChatGPT logins stored in `CodexAuthJson` secrets (G-22; see `docs/HARNESSES.md`, ChatGPT logins). Every value applies live.

| Path | Default | Applies | Meaning |
|---|---|---|---|
| `Codex.RefreshBeforeExpirySeconds` | `86400` | Live | Refresh a login when its access token expires within this many seconds, 300 to 2592000. For a token that lives less than twice this long, half its lifetime is used instead. Keep it above `Runtime.MaxRunSeconds` so that the token a run receives outlives the run. Environment: `GARRISON_CODEX_REFRESH_BEFORE_EXPIRY_SECONDS` |
| `Codex.RefreshCheckIntervalSeconds` | `900` | Live | How often the leader checks every active `CodexAuthJson` secret and refreshes the ones near expiry, so idle logins do not lapse, 0 to 86400. `0` turns the background check off; runs still refresh the logins they use |
| `Codex.RefreshTimeoutSeconds` | `15` | Live | Longest one refresh request may take, 5 to 300. The refresh happens while a run is handed to a worker, and a run waiting on another replica's refresh waits up to this plus 5 seconds, so keep it well below `Scheduling.LeaseDurationMs` |
| `Codex.TokenEndpoint` | `https://auth.openai.com/oauth/token` | Live | OAuth token endpoint, the one the Codex CLI uses. Empty restores the default. Environment: `GARRISON_CODEX_TOKEN_ENDPOINT` |
| `Codex.ClientId` | `app_EMoamEEZ73f0CkXaXp7hrann` | Live | OAuth client identifier sent with each refresh, the Codex CLI's client. It must match the client the login was issued to. Empty restores the default. Environment: `GARRISON_CODEX_CLIENT_ID` |

## Cluster settings

These are stored in the database and shared by every replica. Changes apply without a restart.

| Key | Default | Range | Meaning |
|---|---|---|---|
| `Scheduling.LeaseDurationMs` | `30000` | 5000 to 600000 | How long a worker holds a run between heartbeats |
| `Scheduling.LeaseWaitMs` | `20000` | 0 to 60000 | Longest a lease long poll waits for work |
| `Scheduling.NodeHeartbeatTimeoutMs` | `20000` | 5000 to 600000 | Silence after which a node is marked lost |
| `Scheduling.EventPollMs` | `250` | 50 to 10000 | How often streaming subscribers check for new events |
| `Scheduling.MaxSynchronousWaiters` | `256` | 1 to 768 | Shared per-replica budget for run and pipeline synchronous waits. Excess external invocations return the accepted run immediately (202 for agent invocation, existing 201 for pipeline creation), and clients poll that ID. Resident synchronous delegations reserve budget before creating a child and fail with `DelegationCapacityExhausted` (REST 429 with Retry-After) when full; no child or handshake is created. Leaves room under Watson's 1024 concurrent-request cap for worker lifecycle requests; this does not budget SSE or other long-lived transports |
| `Scheduling.InvocationWaitPollMs` | `5000` | 250 to 60000 | How often a synchronous invocation (`invoke?wait=true`, MCP `garrison_invoke_agent`, blocking A2A `message/send`) re-reads its run if no completion signal has arrived. Waiters wake as soon as their run finishes on any replica, so this is only a safety net; event batches do not wake them |
| `Scheduling.QueueWakeFanout` | `1` | 0 to 64 | Waiting lease long polls each replica wakes for a queued run, among the polls whose node could take it (harness, node pool, child reserve). A poll that cannot take the run hands it to the next one, and when every poll on the queuing replica tried, the other replicas wake theirs at once. `0` wakes every matching poll on every replica (the behavior before P10.24). See `docs/SCALING.md`, "Control-plane tuning (P10.24)" |
| `Scheduling.RemoteWakeDelayMs` | `250` | 0 to 10000 | How long other replicas hold their wakeup for a run whose replica already woke one of its own polls. The hold ends early when the run is claimed (nothing more is woken) or when that replica runs out of polls that could take it (one poll is woken at once). `0` wakes one poll on every replica at once |
| `Scheduling.NodeAutoCordonFailures` | `5` | 0 to 1000 | Runs in a row on one node that end with outcome `WorkspaceFailed` or `InternalError` before the control plane cordons that node, so a node that cannot set up workspaces (a full disk, a broken mount) stops draining the queue into failures. The cordon writes a `NodeStatusChanged` audit record and sets the node's `statusReason`. Any other finished run except a cancelled one resets the count (`consecutiveRunFailures` on the node), and so does uncordoning it. Only a `Ready` node is cordoned. `0` turns the automatic cordon off |
| `Scheduling.NodeAutoCordonDistinctDeployments` | `true` | | When true, the failures that cordon a node must include runs of more than one deployment. A deployment whose repository cannot be cloned fails on every node, and without this rule it would cordon them all. The cost is that a cluster running a single deployment never cordons a node automatically; set this to false there. A full disk is still caught on the worker by `MinFreeDiskBytes`, which stops leasing whatever this setting says |
| `Scheduling.PauseGraceMs` | `5000` | 1000 to 600000 | Pause tolerance. When a leader maintenance tick comes more than the maintenance interval (2 seconds) plus this long after the previous one, or a pass stalls this long between two steps, the leader treats it as a pause (host sleep, frozen VM, clock jump). It then expires no leases, enforces no deadlines, marks no node `Lost` and no control node `Offline`, and fails no blocked run until one heartbeat window (the larger of the worker and control-plane heartbeat intervals) plus this grace has passed since the resume: 10 seconds with the defaults. Keep it above your slowest maintenance query. See `docs/SCALING.md`, "Pauses" |
| `Runs.DefaultTimeoutSeconds` | `1800` | 5 to 86400 | Run deadline when neither the deployment nor the profile sets one |
| `Runs.MaxDelegationDepth` | `3` | 0 to 10 | Deepest allowed chain of agents calling agents |
| `Delegation.MaxFanOutWidth` | `8` | 1 to 64 | Most members one `garrison_fan_out` call may start; a wider call starts nothing (`FanOutTooWide`) |
| `Delegation.GatherResultCharLimit` | `16000` | 256 to 1000000 | Longest result text `garrison_gather` returns per member; longer results are cut and marked `resultTruncated` |
| `Runs.DelegationChildQueueDepth` | `100` | 1 to 100000 | Most queued delegated runs whose parent waits on them, across the cluster. A run that starts waiting on another delegated run beyond this fails at once with `DelegationCapacityExhausted`. See `docs/SCALING.md`, "Delegation capacity" |
| `Runs.DelegationRetryAfterSeconds` | `5` | 1 to 300 | Seconds in the `Retry-After` header of a REST `DelegationCapacityExhausted` (429) answer |
| `Runs.RetentionDays` | `30` | 1 to 3650 | How long finished runs are kept |
| `Runs.EventRetentionDays` | `14` | 1 to 3650 | How long run events are kept. With `Archive.Directory` set, removed runs and events are archived first (see `docs/SCALING.md`) |
| `Runtime.MaxRunSeconds` | `3600` | 60 to 604800 | Cap on every run's deadline. A run's timeout (deployment `timeoutSeconds`, a per-run `timeoutSeconds` override, or the profile default) is lowered to this when it is larger, and the leader times out any run that started longer ago than this plus the deadline grace |
| `Runtime.RepetitionGuard` | `true` | | Default run guard for deployments that leave `repetitionGuard` null: the worker stops a run with outcome `RepetitionDetected` when its last 2,000 characters of assistant text are one unit of 1 to 64 characters repeated at least 30 times, or its last 1,000 characters contain no letter or digit |
| `Runtime.MaxAssistantChars` | `200000` | 0 to 100000000 | Default for deployments that leave `maxAssistantChars` null: characters of assistant text after which the worker stops a run with outcome `OutputLimitExceeded`. `0` is unlimited |
| `Runtime.NoProgressSeconds` | `300` | 0 to 86400 | Default for deployments that leave `noProgressSeconds` null: seconds without assistant text, thinking, a tool call, or a tool result, while no tool call is open, after which the worker stops a run with outcome `NoProgress`. `0` turns the guard off |
| `Runtime.FailBlockedAfterSeconds` | `0` | 0 to 604800 | How long a queued run may wait while no Ready worker can run it (its `blockedReason` is not null) before the leader fails it with outcome `NoCapableWorker`. The clock starts when the leader first sees the run blocked. `0` means wait forever |
| `Runtime.ConversationAffinityWaitMs` | `30000` | 0 to 600000 | How long a conversation turn waits for the node that holds the conversation's harness session. Other nodes leave the turn queued for this long while that node is Ready, then take it and start a fresh session seeded with the transcript (a fallback). They take it at once when the node is not Ready. `0` never waits |
| `Runtime.ConversationTranscriptTurns` | `20` | 1 to 200 | Most earlier turns repeated to a fallback turn; the newest are kept |
| `Runtime.ConversationTranscriptChars` | `4000` | 200 to 200000 | Most characters of each earlier input and answer repeated to a fallback turn; longer ones are cut and marked |
| `Runtime.PipelineSweepIntervalMs` | `5000` | 500 to 600000 | How often the leader sweeps pipeline runs: it advances pipeline runs whose stage finished without a completion hook (for example on a replica that stopped), links stage runs that were claimed but not linked, retries stage starts refused for a transient reason (such as `QuotaExceeded`), applies stage review timeouts and pipeline deadlines, and cancels stage runs left under finished pipeline runs |
| `Runtime.ContinuationSweepIntervalMs` | `60000` | 1000 to 3600000 | How often the leader runs its safety sweep over suspended runs. A suspended run resumes as soon as what it waits on finishes: a child run (on any path, including cancellation and timeout), an approval, a Blocking escalation, or a fan-out group. The sweep only catches a resume whose signal was lost, for example when a replica stopped in between, or a delegation wait record that expired |
| `Runtime.ContinuationSweepBatchSize` | `500` | 1 to 10000 | Most suspended runs one safety sweep rechecks. Each sweep continues in identifier order after the last run the previous one checked and starts over after the end, so every suspended run is reached over successive sweeps however many there are |
| `Runtime.InternalArtifactCleanupIntervalMs` | `300000` | 10000 to 86400000 | How often the leader deletes internal (`.garrison/`) artifacts that are no longer needed: the session checkpoint of a finished run, and internal artifacts whose run was removed by retention |
| `Runtime.PipelineMaxStages` | `20` | 1 to 100 | Most stages a pipeline may have; creating or updating a pipeline (REST or a `Pipeline` manifest) with more fails validation |
| `Triggers.WebhookMaxBodyBytes` | `262144` | 1024 to 1048576 | Largest trigger webhook body in bytes. A larger delivery answers 413 before its signature is checked. Also caps the payload of a manual fire |
| `Triggers.WebhookToleranceSeconds` | `300` | 30 to 3600 | Largest difference between a webhook's signature timestamp and the server clock, in either direction. Anything outside it answers 401, so a captured delivery cannot be replayed later. Keep server clocks in sync |
| `Triggers.CronMaxLatenessSeconds` | `3600` | 0 to 604800 | Cron catch-up bound. Occurrences missed while no replica could fire them collapse into one fire for the latest one; when that occurrence is older than this, it is recorded as a `Skipped` fire (`MissedSchedule`) and nothing runs. `0` always fires once. See `docs/TRIGGERS.md` |
| `Triggers.FireRetentionDays` | `30` | 1 to 3650 | How long trigger fire history is kept |
| `Autonomy.SchedulerSweepSeconds` | `5` | 1 to 60 | How often the leader replica looks for keepers whose wake is due and finishes ticks whose run ended. A wake starts within this many seconds of being due. See `docs/KEEPERS.md` |
| `Autonomy.MinIntervalSeconds` | `60` | 10 to 86400 | Floor for every mandate revision's minimum interval. A revision saved with a smaller one is raised to it, and the response lists a `ValueClamped` warning. Raising it does not change revisions already saved |
| `Autonomy.MaxIntervalSeconds` | `604800` | 60 to 2592000 | Ceiling for every revision's maximum interval (7 days by default). A larger one is lowered to it with a warning |
| `Autonomy.DefaultJitterPercent` | `10` | 0 to 50 | Random delay added to a keeper's timer wakes, up to this percent of the interval, when its revision sets no `jitterPercent`. Spreads wakes so many keepers do not start at once |
| `Autonomy.MaxDueClaimsPerSweep` | `2500` | 1 to 10000 | Most due keepers the leader starts ticks for in one sweep; the rest start on the next sweep. With `Autonomy.SchedulerSweepSeconds` it caps the wake rate at about this many per sweep interval (500 per second with the defaults). Keep it at or above the number of keepers that come due within one sweep interval, or the backlog grows. It also bounds how many ended ticks one sweep finishes. See "Keeper scheduler throughput" in `docs/KEEPERS.md` |
| `Autonomy.SchedulerSweepConcurrency` | `32` | 1 to 64 | How many due keepers one sweep starts at the same time. Each start claims its mandate with its own compare-and-set, so the order inside a sweep does not matter. `1` starts them one after another. Higher values drain a large batch sooner, mostly on PostgreSQL, where each start is a few dozen round trips; on Sqlite every write still takes its turn on the one write lock. Each concurrent start holds a database connection, so keep it well below `Database.MaxPoolSize` |
| `Autonomy.TickHistoryRetentionDays` | `30` | 1 to 3650 | How long finished keeper tick history is kept. The runs of those ticks follow the normal run retention |
| `Autonomy.TickInputRecentTicks` | `5` | 0 to 100 | Most recent tick summaries included, newest first, in a tick's input. `0` leaves them out; the keeper can still call `garrison_keeper_context` |
| `Escalations.DefaultTimeoutSeconds` | `86400` | 60 to 2592000 | Timeout of an escalation raised without one. When it passes, the escalation's timeout action runs: answer with its default answer, cancel it, or pass it up. See `docs/ESCALATIONS.md` |
| `Escalations.MaxQuestionBytes` | `8192` | 256 to 65536 | Most UTF-8 bytes in an escalation's question and context together. Longer escalations are refused |
| `Memory.Scoped.Enabled` | `true` | | Whether the shared memory scopes (App, OrgUnit, and Organization) may be used. Off leaves only each agent's private Agent scope. Memory itself is turned on by `AgentMemory.Enabled` |
| `Memory.Scoped.MaxValueBytes` | `65536` | 1 to 1048576 | Most UTF-8 bytes in one memory entry. `AgentMemory.MaxValueBytes` bounds what the content store accepts, so the smaller of the two applies |
| `Memory.Scoped.MaxEntriesPerScope` | `10000` | 10 to 1000000 | Most entries one memory scope may hold. A new key in a full scope is refused with `MemoryScopeFull`; replacing an existing key is always allowed |
| `Reports.MaxBodyBytes` | `32768` | 256 to 262144 | Most UTF-8 bytes in a report body. A larger body is refused with a validation error |
| `Reports.DigestMaxReports` | `20` | 0 to 200 | Most subordinate reports a keeper tick's input carries through `report-digest`, the newest ones. 0 leaves them out; keepers can still list them with `garrison_list_reports` |
| `RunTrail.MaxNodes` | `500` | 10 to 5000 | Most steps in one activity trail (`GET .../runs/{id}/trail`). A trail that reaches it stops and says `truncation: NodeCap` |
| `RunTrail.MaxMessageHops` | `12` | 0 to 50 | Most message hops a trail follows, back to where the work started and forward from it. `0` follows no message. Reaching it says `truncation: HopCap` |
| `RunTrail.MaxSpanHours` | `72` | 1 to 720 | Most hours after the start of the work a step may begin and still be in the trail. Later steps are left out with `truncation: SpanCap` |
| `RunTrail.IncludeEffects` | `true` | | Whether trails show each run's effect journal entries when the request does not say. The `includeEffects` query parameter overrides it |
| `Messaging.MaxHops` | `8` | 1 to 64 | Most agent-to-agent hops a message may travel. A message that would travel more is rejected with `HopLimit` |
| `Messaging.LineRatePerMinute` | `30` | 1 to 6000 | Most messages one sender may send one recipient in any 60 seconds. More are rejected with `LineRate`. Counted in the database, so the limit holds across replicas |
| `Messaging.ThreadBudget` | `200` | 2 to 100000 | Most messages one thread may hold. More are rejected with `ThreadBudget` |
| `Messaging.UrgentWakesPerHour` | `12` | 0 to 3600 | Most urgent wakes per recipient agent in any hour. Above it, and at 0, urgent mail waits like normal mail |
| `Messaging.MaxMessagesPerDelivery` | `50` | 1 to 500 | Most messages one run receives in its input or from one `garrison_read_inbox` call, oldest first. The rest stay queued |
| `Messaging.MaxBodyBytes` | `16384` | 256 to 262144 | Most UTF-8 bytes in a message body. A larger body is refused with a validation error |
| `Evaluation.MaxConcurrentCases` | `4` | 1 to 64 | Most cases of one eval run that run at the same time; the rest wait for a free slot |
| `Evaluation.MaxCasesPerSet` | `500` | 1 to 10000 | Most cases one eval set version may hold. Adding a case to a full set is refused |
| `Notifications.AllowPrivateDestinations` | `false` | | Let notification endpoints deliver to loopback and private addresses (127.0.0.0/8, 10/8, 172.16/12, 192.168/16, 100.64/10, ::1, fc00::/7). Off by default to prevent server-side request forgery. Link-local addresses (169.254.0.0/16, which includes cloud metadata services, and fe80::/10), multicast, and reserved addresses stay refused either way. See `docs/NOTIFICATIONS.md` |
| `Notifications.MaxAttempts` | `8` | 1 to 20 | Most delivery attempts for one notification before it is marked `Failed`. Read when the notification is queued |
| `Notifications.InitialBackoffSeconds` | `10` | 1 to 3600 | Delay before the second attempt; each later delay doubles |
| `Notifications.MaxBackoffSeconds` | `3600` | 1 to 86400 | Longest delay between two attempts |
| `Notifications.TimeoutSeconds` | `10` | 1 to 60 | How long one attempt may take, connecting included. A timeout is retried |
| `Notifications.DispatchIntervalMs` | `1000` | 100 to 60000 | How often each replica looks for notifications due to be sent |
| `Notifications.SweepOverlapSeconds` | `30` | 0 to 600 | How much already-scanned history the leader's notification sweep reads again on every pass, so an event written late by a slow replica or a skewed clock is not missed. Events already queued are not queued twice |
| `Notifications.DeliveryRetentionDays` | `14` | 1 to 3650 | How long finished deliveries (`Succeeded` or `Failed`) stay in the delivery log |
| `Transcripts.MaxBytes` | `4194304` | 65536 to 67108864 | Largest run or conversation transcript in bytes. Events past the cap are left out and the transcript is marked truncated. See `docs/TRANSCRIPTS.md` |
| `Transcripts.ToolTextMaxChars` | `2000` | 100 to 100000 | Characters of each tool call's arguments and each tool result kept in a transcript; longer text is cut and marked `textTruncated` |
| `Transcripts.MaxTurns` | `200` | 1 to 1000 | Most turns a conversation transcript includes, oldest first; the rest are left out and the transcript is marked truncated |
| `ControlPlane.HeartbeatIntervalMs` | `5000` | 1000 to 60000 | How often each control-plane replica heartbeats its row in `control_nodes` (status, activity counters) |
| `ControlPlane.OfflineAfterMs` | `30000` | 5000 to 600000 | Silence after which the leader marks a control-plane replica `Offline`. Keep it several heartbeat intervals long |
| `ControlPlane.OfflineRetentionHours` | `24` | 1 to 8760 | How long an `Offline` control-plane replica stays listed (counted from its last heartbeat) before the leader deletes its row |
| `Audit.RetentionDays` | `365` | 1 to 3650 | How long audit records are kept |
| `Auth.CacheSeconds` | `5` | 0 to 60 | How long each replica caches the user and credential sessions, tenants, users, and credentials it reads to authenticate requests. Logging out, and any change through the API to tenants, users, credentials, roles, permissions, or assignments, drops the cached records on every replica at once through the backplane; this is the longest a change made any other way (or a missed backplane message) can go unnoticed. A credential's `lastUsedUtc` is written at most once per this interval per replica. `0` turns the cache off |
| `RequestHistory.Enabled` | `true` | | Capture HTTP requests |
| `RequestHistory.CaptureNodeProtocol` | `false` | | Also capture successful worker node protocol calls (`/v1.0/api/node/...`: lease, watch, heartbeat, events, started, complete). Each run makes dozens of them, so they are left out by default; failed node calls are captured either way, and calls a worker abandoned (its cancellation watch) are not failures |
| `RequestHistory.RetentionDays` | `30` | 1 to 3650 | How long captured requests are kept |

### Observability

These cluster settings tell Garrison where Grafana, Prometheus, Loki, and Tempo are. They are empty (not configured) by default, accept only absolute `http` or `https` URLs (a trailing slash is removed), and apply live. Each has an environment variable; when the variable is set on the server it wins, the setting shows source `Environment`, and the settings API refuses to change it.

| Key | Environment variable | Meaning |
|---|---|---|
| `Observability.GrafanaUrl` | `GARRISON_GRAFANA_URL` | Grafana URL as a browser reaches it. Enables the Grafana card and every deep link (trace, logs, dashboards) |
| `Observability.PrometheusUrl` | `GARRISON_PROMETHEUS_URL` | Prometheus URL as a browser reaches it |
| `Observability.LokiUrl` | `GARRISON_LOKI_URL` | Loki URL as a browser reaches it |
| `Observability.TempoUrl` | `GARRISON_TEMPO_URL` | Tempo URL as a browser reaches it |
| `Observability.GrafanaInternalUrl` | `GARRISON_GRAFANA_INTERNAL_URL` | URL the server uses to check Grafana, for example `http://garrison-grafana:3000`. Empty uses `Observability.GrafanaUrl` |
| `Observability.PrometheusInternalUrl` | `GARRISON_PROMETHEUS_INTERNAL_URL` | URL the server uses to check Prometheus. Empty uses `Observability.PrometheusUrl` |
| `Observability.LokiInternalUrl` | `GARRISON_LOKI_INTERNAL_URL` | URL the server uses to check Loki. Empty uses `Observability.LokiUrl` |
| `Observability.TempoInternalUrl` | `GARRISON_TEMPO_INTERNAL_URL` | URL the server uses to check Tempo. Empty uses `Observability.TempoUrl` |

A service counts as configured when its browser URL is set. The browser URLs appear in `GET /v1.0/api/server-info`, and `GET /v1.0/api/observability/status` reports whether each one answers (see `docs/TELEMETRY.md`).

## The settings API

`GET /v1.0/api/settings` returns every node and cluster setting with its value, description, type, whether it is a secret (secrets show `********` and `isSet`), its source (`File`, `Environment`, `ConfigMap`, or `Database`), its `applyMode` (`Live` or `RestartRequired`), and whether it is editable. The response also says which file was loaded, whether it is writable, and whether a restart is pending.

```bash
curl -s -X PUT http://127.0.0.1:8700/v1.0/api/settings \
  -H "x-api-key: $GARRISON_ADMIN_API_KEY" -H "Content-Type: application/json" \
  -d '{"values":[{"path":"Runs.MaxDelegationDepth","value":"2"},{"path":"Logging.MinimumSeverity","value":"0"}]}'
```

The whole request is validated first, and any rejected value fails it with 400 and per-field messages. File settings are written back to the settings file; on a multi-replica cluster each replica has its own file, so prefer environment variables or a ConfigMap for those. `POST /v1.0/api/settings/restart` exits the process so Kubernetes (or your supervisor) starts it again. Every settings route needs a system administrator.

## Worker settings file

The worker reads `garrison-worker.json` from its working directory, or the path in `GARRISON_WORKER_SETTINGS_FILE`, and writes a default file there if none exists.

| Property | Default | Meaning |
|---|---|---|
| `ServerUrl` | `http://127.0.0.1:8700` | Control-plane REST URL. Environment: `GARRISON_WORKER_SERVER_URL` |
| `NodeName` | `HOSTNAME`, then the machine name | Must be unique; in Kubernetes it is the pod name. Environment: `GARRISON_WORKER_NODE_NAME` |
| `AccessKey`, `SecretKey` | the seeded node credential | Credential with the NodeAgent role. Environment: `GARRISON_WORKER_ACCESS_KEY`, `GARRISON_WORKER_SECRET_KEY` |
| `Labels` | `garrison.io/pool=default` | Labels matched by deployment node selectors. Environment: `GARRISON_WORKER_LABELS` as `key=value,key=value`, added to the file's labels |
| `NodePool` | the default pool | Pool name. Environment: `GARRISON_WORKER_NODE_POOL` |
| `MaxConcurrentRuns` | `4` | Runs at once, 1 to 256. Environment: `GARRISON_WORKER_MAX_CONCURRENT_RUNS` |
| `ChildReserveSlots` | `2` | Child reserve, 0 to 64: extra slots that only a delegated run whose parent waits on it may use. One opens for each of this worker's runs that is waiting on a child, so waiting parents lend their slots to children. The worker runs at most `MaxConcurrentRuns` plus this many processes; size its memory for that. `0` turns lending off, and then at most `MaxConcurrentRuns - 1` runs may wait at once. Environment: `GARRISON_WORKER_CHILD_RESERVE_SLOTS` |
| `MaxResidentWaiters` | `0` | Most runs on this worker that may wait on a delegated run at once while keeping their process, 0 to 1024; `0` means `MaxConcurrentRuns`. The control plane also never lets more than `MaxConcurrentRuns + ChildReserveSlots - 1` wait. A delegation beyond it fails at once with `DelegationCapacityExhausted`. Environment: `GARRISON_WORKER_MAX_RESIDENT_WAITERS` |
| `Containerized` | `false` | Whether this worker runs inside a container or pod. Reported at registration and exposed to harness profiles as `executor.containerized`; the built-in Codex profiles then default their sandbox to `danger-full-access`, because Codex's bubblewrap sandbox cannot work in a container (G-29, `docs/HARNESSES.md`). The worker image sets it to `true`; leave it `false` for a worker run directly on a host. Environment: `GARRISON_WORKER_CONTAINERIZED` |
| `McpTestsEnabled` | `false` | Whether this worker runs stdio MCP server diagnostics (`POST .../mcp-servers/{id}/test?nodeId=`). A diagnostic starts the MCP server's configured command as a child of the worker process, outside any run pod, where it can read the node credential and, on a KubernetesJob worker, the service account token. Turn it on only for Process workers whose host you accept as the boundary for tenant-configured commands. While `false` the worker does not advertise `supportsMcpTests`, is not offered for diagnostics, and refuses any it is sent (SR-04). Environment: `GARRISON_WORKER_MCP_TESTS_ENABLED` |
| `ToolProbesEnabled` | `true` | Whether this worker runs the tool probes the control plane sends (AD4.4) and reports the tools it finds as node labels `garrison.io/tool-{name}=true`. A probe is a bare executable on the `PATH` with one version or help flag, so it can report a tool but do nothing else. When `false` the worker reports no tool labels; set them by hand in `Labels` instead. Environment: `GARRISON_WORKER_TOOL_PROBES_ENABLED` |
| `WorkRoot` | `workspaces` | Root of per-run workspace, home, and config directories. Conversation turns use `<WorkRoot>/conversations/<conversationId>/` instead, kept between turns. Environment: `GARRISON_WORKER_WORK_ROOT` |
| `ConversationRetentionHours` | `24` | Hours a conversation's directories may go unused before the worker deletes them, 0 to 8760; `0` keeps them until the work root is emptied. The next turn of a removed conversation starts a fresh session seeded with the transcript. Environment: `GARRISON_WORKER_CONVERSATION_RETENTION_HOURS` |
| `ConversationSweepIntervalSeconds` | `600` | How often the worker sweeps its work root, 10 to 86400: unused conversation directories, leftover run directories, and git mirror eviction |
| `WorkspaceRetentionHours` | `72` | Hours a run directory left under the work root may stay, 0 to 8760: the work directory of a `Keep` or `KeepOnFailure` workspace, or what a run left when the worker stopped mid-run. A leftover run's `HOME` and config directories go at the next sweep whatever this value, since they can hold credentials and run tokens, and so do the staged downloads and archives it left under `<WorkRoot>/.staging`. `0` keeps work directories until the work root is emptied. The worker sweeps run directories only while it holds `<WorkRoot>/.worker.lock`, so give each worker its own work root. Environment: `GARRISON_WORKER_WORKSPACE_RETENTION_HOURS` |
| `GitCacheEnabled` | `true` | Private per-node git mirrors under `<WorkRoot>/.git-cache`, so repeated clones of a repository fetch only what changed. Environment: `GARRISON_WORKER_GIT_CACHE_ENABLED` |
| `GitCacheIdleHours` | `168` | Hours a git mirror may go unused before the worker evicts it, 0 to 8760; `0` never evicts by age. Environment: `GARRISON_WORKER_GIT_CACHE_IDLE_HOURS` |
| `GitCacheMaxBytes` | `21474836480` (20 GiB) | Largest size of the git mirror cache. Above it the least recently used mirrors go, but never one used in the last two hours. `0` means no limit. Environment: `GARRISON_WORKER_GIT_CACHE_MAX_BYTES` |
| `GitCacheRefreshSeconds` | `60` | Seconds after a mirror refresh during which later runs of the same repository clone from the mirror without fetching into it again, 0 to 3600, so concurrent runs of one repository do not queue behind each other's fetches. The clone still connects to the repository with the run's own credential and fetches anything newer than the mirror, so a credential without access gets no workspace. `0` refreshes before every clone. Environment: `GARRISON_WORKER_GIT_CACHE_REFRESH_SECONDS` |
| `GitCacheFailureBackoffSeconds` | `1800` | Seconds the worker skips the mirror for a repository after creating its mirror failed or a refresh timed out, 0 to 86400. Runs of that repository clone normally in the meantime, so a repository too large to mirror costs one attempt per period instead of one per run. `0` tries again on every run. Environment: `GARRISON_WORKER_GIT_CACHE_FAILURE_BACKOFF_SECONDS` |
| `GitCacheTimeoutSeconds` | `600` | Timeout for creating or refreshing a mirror, 10 to 7200, separate from the clone itself. When it passes the run clones normally. Environment: `GARRISON_WORKER_GIT_CACHE_TIMEOUT_SECONDS` |
| `MinFreeDiskBytes` | `2147483648` (2 GiB) | Free space the work root's volume must keep for the worker to lease runs. Below it the worker asks for no work, logs one warning, and `GET /health/ready` answers 503 with `lowDisk: true`, until space returns and leasing resumes on its own. Runs already executing continue. Checked before each lease request, reading the volume at most every five seconds. `0` disables the check. Environment: `GARRISON_WORKER_MIN_FREE_DISK_BYTES` |
| `HealthHostname`, `HealthPort` | `*`, `8710` | Health listener. Environment: `GARRISON_WORKER_HEALTH_PORT` |
| `HeartbeatIntervalMs` | `5000` | Heartbeat interval; the server can override it at registration |
| `PauseGraceMs` | `5000` | Pause tolerance, 1000 to 600000. When the heartbeat loop finds that more than its sleep plus this long passed (host sleep, frozen container, clock jump), it logs a Warning (`event=worker.pause`) and heartbeats at once, which renews every lease it holds |
| `LeaseWaitMs` | `20000` | Lease long-poll wait; the server can override it at registration |
| `MaxLeaseBatch` | `0` | Most runs one lease request may take, 0 to 64. Each request asks for as many runs as the worker has free slots, so a burst of queued work fills the worker in one round trip. `0` means no limit beyond the free slots (the control plane caps one lease at 64); `1` leases one run per request. Environment: `GARRISON_WORKER_MAX_LEASE_BATCH` |
| `EventFlushIntervalMs` | `250` | How often buffered events are sent |
| `EventTextCoalesceMaxChars` | `2048` | Merge consecutive `AssistantText` or `Thinking` deltas within one flush window, up to this character count (0 to 1048576); `0` disables merging. Larger individual events remain intact. Environment: `GARRISON_WORKER_EVENT_TEXT_COALESCE_MAX_CHARS` |
| `EventBatchSize` | `100` | Stored events per batch after text merging |
| `MaxBufferedEvents` | `20000` | Events kept per run while the control plane is unreachable; beyond this the oldest text events are dropped |
| `DrainTimeoutSeconds` | `900` | On shutdown, how long to let running runs finish before cancelling them |
| `CompletionRetrySeconds` | `600` | How long to keep retrying a completion report |
| `ProbeIntervalSeconds` | `600` | How often to re-check which harnesses are installed; 0 disables it |
| `McpPreflightTimeoutMs` | `20000` | Per-server MCP pre-flight timeout |
| `EnvironmentAllowlist` | `PATH`, `LANG`, `LC_ALL`, `TZ`, `USER`, temp directories, `DOTNET_ROOT`, certificate and proxy variables, and Windows system variables | Variables copied from the worker's own environment into each harness. Everything else starts empty |
| `Probes` | `claude`, `codex`, `mux`, `gemini`, `opencode`, `pi`, `garrison-fake-harness`, `garrison-provider-api`, each with `--version` | Harness checks run at startup. An available harness adds the label `garrison.io/harness-<label>=true` |
| `Kubernetes` | disabled | The KubernetesJob (pod-per-run) executor: `Enabled`, `RunNamespace`, `RunImage`, `ImagePullPolicy`, `ImagePullSecrets`, `ServiceAccountName`, `RuntimeClassName`, `NodeSelector`, `PodLabels`, `JobTtlSeconds`, `KeepFinishedJobs`, `MaxSecretSpecBytes`, `PendingTimeoutSeconds`, `DefaultResources`, `RunAsUser`, `RunAsGroup`, `EmptyDirSizeLimit`, `EgressCanary`, `ReconcileIntervalSeconds`, and more. Environment: `GARRISON_WORKER_KUBERNETES_ENABLED` and `GARRISON_WORKER_RUN_*`. Every field is described in `docs/KUBERNETES.md`, "Pod-per-run executor" |
| `Logging.ConsoleLogging`, `Logging.MinimumSeverity` | `true`, `1` | Logging |
| `Telemetry` | service `garrison-worker`, Prometheus on `*:9465/metrics`, OTLP off, `/metrics` not served on the health port | Same fields as the server's `Telemetry` block; `ServeMetricsOnServicePort` (default `false`) applies to the health listener. Environment: `GARRISON_WORKER_TELEMETRY_ENABLE`, `GARRISON_WORKER_PROMETHEUS_PORT`, `GARRISON_WORKER_PROMETHEUS_HOSTNAME`, `GARRISON_WORKER_OTLP_ENABLE`, `GARRISON_WORKER_OTLP_ENDPOINT`, `GARRISON_WORKER_TELEMETRY_MAX_LABEL_VALUES` |

The environment allowlist is a security boundary: credentials in the worker's environment never reach a harness unless you add them here. The supported way to give a harness a key is a Garrison secret mapped in the harness profile or deployment (see `docs/HARNESSES.md`).

## Dashboard

The dashboard image reads three variables at startup: `GARRISON_API_UPSTREAM`, where nginx proxies `/v1.0` and `/openapi.json` (default `http://garrison-server:8700`), `GARRISON_API_URL`, the API URL the browser should call directly (empty means the same origin, through the proxy), and `GARRISON_CSP_CONNECT_SRC`, extra space-separated origins the browser may call (default none). Every response carries a Content-Security-Policy whose `connect-src` allows only the dashboard's own origin, the origin of `GARRISON_API_URL` (and its `ws`/`wss` form), and `GARRISON_CSP_CONNECT_SRC`, (see `docs/SECURITY.md`, "Dashboard"). The sign-in page has no server field by default: the console uses `GARRISON_API_URL`, or its own origin when that is empty. A non-empty `GARRISON_CSP_CONNECT_SRC` also writes `allowCustomServer: true` into `/config.js`, which adds a "Use a different server" link that opens a Server URL field; the URL typed there must be one of the allowed origins. A development build (`npm run dev`) always has the link. For local development, `npm run dev` proxies to `http://127.0.0.1:8700`.

## Operator model prices

Use Operations > Model Prices or the tenant `/model-prices` API to supply USD rates per million tokens. The table starts empty. Entries match a harness and exact, case-sensitive served model; no provider aliases or prices are supplied automatically. Reported cost, including zero, takes precedence. Unknown or inactive prices keep missing cost unknown.

Both token inclusion flags default to true. Disable input inclusion for Claude Code because its parser reports cache reads separately. Empty cache/reasoning rates use input/output rates; zero is free. Included subtotals are deducted before applying their own rates. Completion stores the estimate once; later edits do not change historical run costs. See [REST API](../REST_API.md#model-prices) for fields and permissions.

## Daily usage quotas

Operations > Usage Quotas sets run, token, known-cost, and active-concurrency limits for a tenant, agent, deployment, or keeper. Each scope/target has one entry. Limits start unlimited; zero disallows usage. Administrators manage limits, and read roles can inspect Daily usage.

Windows reset at midnight UTC. Run counts use admission day; tokens and cost use completion day. Active concurrency spans days. Deleted and archived runs remain in the accounting ledger. Missing cost leaves admissions open and appears as incomplete accounting; known cost still enforces the configured limit.

The compiler lowers `deployment.maxBudgetUsd` to the remaining known allowance. Built-in Claude Code passes it to its CLI; other profiles must support and render that value. In-flight runs can overshoot completed-usage limits. See [REST API](../REST_API.md#usage-quotas) for fields, ranges, permissions, and error handling.

Quota enforcement is optional and off by default: set `enforcementEnabled: true` on an active Usage Quota to enforce its limits. Otherwise it only reports usage and never alters admission, claims, or harness budgets. Existing quotas upgrade to monitoring-only in migration 16. Delegation-tree budgeting is outside the current scope.

A quota can also target one keeper with scope `Mandate`, which counts that keeper's tick runs. A keeper's own `budgetPerDayUsd` is enforced over the same accounting whether or not such a quota exists, and does not need `enforcementEnabled`. See [Brakes](BRAKES.md#spend-caps).

## Brakes

Freezes, keeper spend caps, and the autonomy kill switch have no settings. They are turned on per target through the API, the dashboard, or MCP. A replica trusts its cached list of a tenant's active freezes for 30 seconds when no backplane message arrives, a lifted keeper freeze spreads the keeper's next wake over up to 60 seconds, a capped keeper resumes up to 5 minutes after the next UTC midnight, and one freeze cancels at most 10000 runs. See [Brakes](BRAKES.md).

## Deployment trust level and the tenant Untrusted policy

Each deployment has a `trustLevel`: `Trusted` (default) or `Untrusted`. Untrusted runs need an executor with at least Container isolation (today, `KubernetesJob`), and wait in the queue with `blockedReason: NoIsolatingWorker` until a worker can provide it. There is no cluster setting for this; it is per deployment.

Tenants have one related setting, `requireUntrustedDeployments` (default `false`). It is a field on the tenant record, not a cluster setting: set it with `PUT /v1.0/api/tenants/{tenantId}` (`{"requireUntrustedDeployments": true}`, which needs Update on `Tenant`) or the Require Untrusted deployments checkbox on Administration > Tenants. While it is on:

- creating or updating a `Trusted` deployment in the tenant is rejected with 400 and the field code `TenantRequiresUntrusted` on `trustLevel`, over REST, MCP, and manifest apply;
- existing `Trusted` deployments are not rewritten. They keep running as configured, the Deployments list flags them, and their next configuration update must set `Untrusted`.

Each change is audited on the tenant. See [Security](SECURITY.md#deployment-trust-level) for the trust model.

## Deployment egress allowlists

Each deployment can list `egressRules` (CIDR, optional port, `TCP` or `UDP`; at most 64). There is no cluster setting for them; they are per deployment. Runs of a deployment with rules need a worker that enforces them and wait with `blockedReason: NoIsolatingWorker` until one is Ready. Enforcement is a worker setting:

| Worker setting | Environment | Default | Meaning |
|---|---|---|---|
| `Kubernetes.EgressAllowlists` | `GARRISON_WORKER_RUN_EGRESS_ALLOWLISTS` | `false` (`true` in the Kubernetes manifests and Helm) | Create a NetworkPolicy per allowlisted run and report the `EgressControl` capability. Also needs `Kubernetes.EgressCanary` and NetworkPolicy RBAC |
| `Kubernetes.ServerMcpPort` | `GARRISON_WORKER_RUN_SERVER_MCP_PORT` | `8701` | MCP port allowlisted run pods may reach on the server pods (1 to 65535) |
| `Kubernetes.ServerNamespace` | `GARRISON_WORKER_SERVER_NAMESPACE` | the worker's namespace | Server namespace for that rule when runs live elsewhere |

The code default is off because allowlists are only enforced with the split run NetworkPolicies the manifests ship (`garrison-run` and `garrison-run-default-egress`). See [Security](SECURITY.md#egress-allowlists) and [Kubernetes](KUBERNETES.md).

## Artifact collection

Deployments may set `artifactStoreId` and explicit `artifactGlobs`, for example `["reports/**/*.json"]`. Empty globs disable collection. See [Run artifacts](ARTIFACTS.md) for filesystem/S3 configuration, limits, downloads, and API examples.

## Optional coordination provider

`Leases.Provider` defaults to `Database`. Selecting `Clutch` adds an external coordination gate for leadership and credential refresh, with durable database fencing retained. Configure all replicas consistently and restart them. See [Clutch leases](CLUTCH_LEASES.md) for settings, environment overrides, failure behavior, and the temporary-service verification command.

## Optional agent memory

`AgentMemory.Enabled` defaults to false. `RootDirectory` defaults to `data/agent-memory`; `MaxValueBytes` defaults to 65536 UTF-8 bytes (1 to 1048576). Environment overrides are `GARRISON_AGENT_MEMORY_ENABLE`, `GARRISON_AGENT_MEMORY_ROOT`, and `GARRISON_AGENT_MEMORY_MAX_VALUE_BYTES`. Multiple replicas need a shared persistent root or a shared-store implementation of `IScopedMemoryStore`. The cluster settings `Memory.Scoped.*` above bound entries and scopes. Fixed timings: read times are written in batches every 30 seconds per replica, the leader sweeps expired entries every 30 seconds, and it removes unreferenced memory text hourly once it is 10 minutes old. See [agent memory](AGENT_MEMORY.md) for scopes, tools, and provider replacement.

### Agent asset limits

| Setting | Default | Range | Environment |
|---|---|---|---|
| `Assets.MaxFileBytes` | 16777216 (16 MiB) | 1024 to 268435456 | `GARRISON_ASSETS_MAX_FILE_BYTES` |
| `Assets.MaxVersionBytes` | 67108864 (64 MiB) | 1024 to 1073741824 | `GARRISON_ASSETS_MAX_VERSION_BYTES` |
| `Assets.MaxFilesPerVersion` | 200 | 1 to 1000 | `GARRISON_ASSETS_MAX_FILES_PER_VERSION` |
| `Assets.AllowMacroFormats` | false | | `GARRISON_ASSETS_ALLOW_MACRO_FORMATS` |
| `Assets.MaxKubernetesJobInputBytes` | 16777216 (16 MiB) | 1024 to 67108864 | `GARRISON_ASSETS_MAX_KUBERNETES_JOB_INPUT_BYTES` |

An asset upload over a limit answers 413 naming the setting. `Assets.MaxKubernetesJobInputBytes` bounds the files (asset, file space, eval case, and harness files, counted as base64) of one KubernetesJob run, which a run pod receives inside its input; a run over it fails at lease with `RunInputTooLarge` (see [KUBERNETES.md](KUBERNETES.md), "Input size"). Files kept in an external artifact store are also bounded by `Artifacts.MaxFileBytes` when they are read back. See [ASSETS.md](ASSETS.md).

### Agentic app UI

| Setting | Default | Range | Environment |
|---|---|---|---|
| `Apps.SessionMinutes` | 480 | 5 to 10080 | `GARRISON_APPS_SESSION_MINUTES` |
| `Apps.AnonymousSessionMinutes` | 60 | 5 to 1440 | `GARRISON_APPS_ANONYMOUS_SESSION_MINUTES` |
| `Apps.MessagesPerMinute` | 30 | 1 to 1000 | `GARRISON_APPS_MESSAGES_PER_MINUTE` |

App sessions are kept a day after they expire and then removed. See [APPS.md](APPS.md).

### Capability catalog

| Setting | Default | Range | Environment |
|---|---|---|---|
| `Capabilities.SweepSeconds` | 300 | 30 to 86400 | `GARRISON_CAPABILITIES_SWEEP_SECONDS` |
| `Capabilities.McpRefreshSeconds` | 3600 | 60 to 604800 | `GARRISON_CAPABILITIES_MCP_REFRESH_SECONDS` |
| `Capabilities.McpTimeoutMs` | 15000 | 1000 to 120000 | `GARRISON_CAPABILITIES_MCP_TIMEOUT_MS` |
| `Capabilities.HintWindowDays` | 14 | 1 to 365 | `GARRISON_CAPABILITIES_HINT_WINDOW_DAYS` |
| `Capabilities.HintMinimumSamples` | 5 | 1 to 1000 | `GARRISON_CAPABILITIES_HINT_MINIMUM_SAMPLES` |
| `Capabilities.HintMaxSamples` | 1000 | 10 to 100000 | `GARRISON_CAPABILITIES_HINT_MAX_SAMPLES` |

The leader refreshes the catalog every `SweepSeconds`: Agent descriptors, harness built-ins, HTTP MCP servers whose tool list is older than `McpRefreshSeconds`, and hints. Stdio MCP servers are listed only on request. See [CAPABILITIES.md](CAPABILITIES.md).

### Conversation file space limits

| Setting | Default | Range | Environment |
|---|---|---|---|
| `FileSpaces.MaxFileBytes` | 33554432 (32 MiB) | 1024 to 268435456 | `GARRISON_FILESPACES_MAX_FILE_BYTES` |
| `FileSpaces.MaxTotalBytes` | 268435456 (256 MiB) | 1048576 to 10737418240 | `GARRISON_FILESPACES_MAX_TOTAL_BYTES` |
| `FileSpaces.MaxFiles` | 1000 | 1 to 100000 | `GARRISON_FILESPACES_MAX_FILES` |

Totals count current, undeleted files. A write over a limit answers 413 naming the setting; a run's write-back over a limit becomes a warning event on the run. Runs on the KubernetesJob executor are also held to 6 MiB per file, the most a pod can relay in one line. A deployment's `fileSpaceMountPath` (default `files`) sets the workspace folder the space is synced into. See [FILE_SPACES.md](FILE_SPACES.md).

### Artifact and continuation byte limits

`Artifacts.MaxFileBytes` defaults to 16777216 (16 MiB) and accepts 1024 through 268435456 (256 MiB). Environment: `GARRISON_ARTIFACT_MAX_FILE_BYTES`. This node-local setting is copied into new execution assignments at startup; restart control-plane replicas after changing it. The cap applies to compressed continuation archives and ordinary artifact files. For a 96 MiB archive allowance set 100663296, with REST/proxy body ceilings at least that high. The default REST ceiling is 128 MiB; it does not automatically increase when the artifact cap increases. Normal collection has an additional MaxTotalBytes aggregate limit; snapshot extraction separately enforces 256 MiB uncompressed and 100000 entries. See [continuation size policy](CONTINUATION.md#archive-size-policy) for retention, fidelity and buffering implications.


## Saved runtime connections (v0.2.0)

Configure harness access once in Connections. Tenant harness profiles own `runtimeConfiguration` (model, Mux endpoint name, CLI credential reference, or typed HTTP inference configuration). Architects, deployments, and Agent Wizard reference the saved `harnessProfileId`; the wizard can also reuse an existing architect directly. Shared edits take effect on each consumer's next run. See [shared connections, API contracts, migration, permissions, and manifests](RUNTIME_CONNECTIONS.md).
