# UX pass 2 fixes: deploy, scripts, docs, and the fake harness (LP6.5)

These are the fixes for the deployment, script, documentation, and fake harness findings of UX pass 2: the minikube half (`ux-pass-2-minikube.md`), the Compose half (`ux-pass-2-findings-compose.md`), and one finding each from the journeys (`ux-pass-2-findings-journeys.md`) and the recheck (`ux-pass-2-recheck.md`). Most of them live in scripts and docs, so their evidence is terminal output, recorded below each table. The three after images sit in `ux-pass-2/`.

| ID | What changed | Commit | After evidence | Status |
|---|---|---|---|---|
| UXP2-K01 | `deploy-minikube.sh` builds the dashboard image from a staged copy of `dashboard/`, `app-ui/`, and `sdk/js/` with `dashboard/Dockerfile.dockerignore` as its `.dockerignore`, because `minikube image build` reads the root `.dockerignore`, which leaves out `sdk/js`. `deploy-minikube.bat` stages the same three folders with `robocopy`. | 2be9f179 | Deploy log, and `fix-UXP2-K01-after.png`: the sign-in page served by the dashboard image the script built in the `garrison-usertest` profile | Fixed |
| UXP2-K02 | Each image build goes through `build_image`: the build output goes to a log, and the script stops before generating secrets or applying anything when the build exits non-zero, when the log has `error:` or `failed to solve`, or when the image is not in `minikube image ls` afterwards. The message names the image, the last error line, and the log path. The log check is what catches a failed build while an older image with the same tag is still in the store. | 2be9f179 | Probe log below | Fixed |
| UXP2-K03 | `MINIKUBE_PROFILE` is documented in the script header and `KUBERNETES.md` and passed to every `minikube` call as `-p`. The script and the doc say that starting a profile switches the kubectl context. The script ends with the `minikube stop` line, and "Factory reset and removal" covers `factory-reset.sh minikube`, `minikube stop`, and `minikube delete`. The README's Kubernetes block shows the profile. | 2be9f179, 4e6e9d94 | Deploy log below (`-p garrison-usertest` throughout, closing stop line) | Fixed |
| UXP2-K05 | The quick start's sign-in block has two commented-out lines, one for Docker Compose and one for Kubernetes or a source build, so nothing runs by default and nothing reads `docker/.env` on Kubernetes. | 4e6e9d94 | `docs/QUICKSTART.md` | Fixed |
| UXP2-K06 | Tested on the `garrison-usertest` profile (minikube 1.39.0, kindnet `v20260820-69b56db7`): kindnet enforces egress NetworkPolicy, including `ipBlock` and port rules. `KUBERNETES.md` now says what was observed, that older minikube releases shipped a kindnet without NetworkPolicy, and that the worker's egress canary is what decides on any cluster. The quick start's isolated section points to the same check. | 4e6e9d94 | Probe results below | Fixed |
| UXP2-K09 | After the rollout, the script tries the dashboard's NodePort with a 5 second `curl`. When it does not answer, it prints the `port-forward.sh` command (and the port variables for other ports) instead of the NodePort URLs. `deploy-minikube.bat` prints the port-forward hint before the NodePort URLs. | 2be9f179, 4e6e9d94 | Deploy log below | Fixed |
| UXP2-001 | `env-secrets.sh` and `env-secrets.ps1` resolve the Compose project the way Compose does (`docker compose config --no-interpolate`: shell, then `.env`, then `compose.yaml`) and check only `<project>_garrison-postgres-data` and `<project>_garrison-grafana-data`. When `.env` was created in the same run and the project does have data, the message says the volumes belong to an earlier stack and offers three ways out: copy that stack's values, use a new `COMPOSE_PROJECT_NAME`, or reset with the same project name. `DOCKER.md` says what a second project name does and does not support, given the fixed container names. | d468c72c, 4e6e9d94 | Dry runs below | Fixed |
| UXP2-004 | `README.md` has a "Your first run" section (setup wizard, the `echo-agent` sample on the fake harness, Run it, the Trail tab, Learn and the Run an agent tour), linked from the Docker Compose section. `DOCKER.md` has the same steps under "Your first run in the dashboard", and `QUICKSTART.md` sends a newcomer there first. | 4e6e9d94 | The three docs | Fixed |
| UXP2-014 | `bootstrap.sh` names where credentials go from `GARRISON_CREDENTIALS_SOURCE` (default: the `garrison-harness-credentials` Secret) and the Codex variable from `GARRISON_CODEX_AUTH_VARIABLE`. Compose sets them to `docker/.env` and `CODEX_AUTH_JSON_FILE`. The Helm chart's copy of the script is kept identical. | d468c72c, b4c198f9 | Bootstrap output below | Fixed |
| UXP2-015 | `DOCKER.md`'s healthy-stack sample lists all eleven containers, and says that `garrison-alloy` has no health check and `garrison-grafana` shows `health: starting` for a while. `update.sh` and `update.bat` list Grafana (with where its password is), Prometheus, Loki, and Tempo whenever they run, which is by default, and end with the first-run hint. | d468c72c, 4e6e9d94 | `DOCKER.md`; `docker compose ps -a` of the running `garrison-usertest` stack matched the new sample | Fixed |
| UXP2-112 | In the fake harness, an `--exit-code` other than 0 also reports a failure in the final event (`FakeOptions.ReportsFailure`, used by the stream emitter and the app-server mode), so a run fails under the built-in profile's `FinalEvent` success policy. `HARNESSES.md` lists the existing `fail` parameter and says what `exitCode` does. New Touchstone case `worker-executor/fake-exit-code`. | 38da0109 | `fix-UXP2-112-after.png`: a run with `exitCode: "3"` is Failed, Harness failed, exit code 3 | Fixed |
| UXP2-204 | New setting `Mcp.ExternalUrl` (`GARRISON_MCP_EXTERNAL_URL`, live, Settings label "External MCP URL" in every locale). Server info shows it, and without it the scheme and host of the external REST URL with the MCP port; never the internal `Mcp.PublicUrl`. Compose sets it to `http://127.0.0.1:<GARRISON_MCP_PORT>`; the production overlay and `values-production.yaml` set it to the Ingress host (Helm `server.mcpExternalUrl`). The dashboard's nginx passes `$http_host`, so URLs built from a request through the dashboard keep the port; before, a port-forwarded dashboard showed REST, A2A, and OpenAPI as `http://127.0.0.1` with no port. `ConfigurationSuite` external-urls checks the derived and the configured MCP URL. | b4c198f9, 4e6e9d94 | `fix-UXP2-204-after.png`: About on the minikube install through `port-forward.sh` on 18070, 18071, and 18080 | Fixed |

## Evidence

### UXP2-K01, K03, K09: deploy on the `garrison-usertest` profile

The profile was started with `minikube start -p garrison-usertest` (kubectl had no current context before, and was put back that way afterwards). `MINIKUBE_PROFILE=garrison-usertest k8s/scripts/deploy-minikube.sh` from this worktree, exit 0. The script's own lines:

```text
[garrison] building images into minikube (tag v0.3.0)
[garrison] building jchristn77/garrison-server:v0.3.0
[garrison] building jchristn77/garrison-worker:v0.3.0
[garrison] building jchristn77/garrison-dashboard:v0.3.0
[garrison] secret garrison-secrets exists; keeping it (use --force to rotate)
...
[garrison] applying overlays/minikube
[garrison] waiting for rollout
[garrison] sign in to tenant default as admin@garrison with GARRISON_ADMIN_PASSWORD (default: password)
[garrison] the NodePorts on 192.168.49.2 are not reachable from this machine (usual with the Docker driver on macOS and Windows).
[garrison] reach Garrison through a port-forward instead:
[garrison]   k8s/scripts/port-forward.sh     # dashboard http://127.0.0.1:8080, REST http://127.0.0.1:8700, MCP http://127.0.0.1:8701/mcp
[garrison]   other ports: REST_PORT=18070 MCP_PORT=18071 DASHBOARD_PORT=18080 k8s/scripts/port-forward.sh
[garrison] stop the cluster with: minikube -p garrison-usertest stop   (remove it with delete; docs/KUBERNETES.md)
```

The dashboard build ended `#28 naming to docker.io/jchristn77/garrison-dashboard:v0.3.0 done`. After a rollout restart, every pod was Ready and the dashboard answered through the port-forward (`fix-UXP2-K01-after.png`).

The first run of the new script failed at `kubectl apply` with `The Job "garrison-bootstrap" is invalid: ... field is immutable`, because this change edits the bootstrap script, and the finished Job from the earlier deploy was still kept (its `ttlSecondsAfterFinished` is a day). That would hit anyone who re-runs a deploy after upgrading, so the deploy and update scripts (`.sh` and `.bat`) now delete a finished bootstrap Job before applying; it is idempotent and runs again. The second run above is with that change.

### UXP2-K02: a failed build stops the deploy

A copy of the script with the server and worker builds skipped and the dashboard built the old way (root context) ran against the same profile, which already held a `garrison-dashboard:v0.3.0` image. Exit 1, nothing applied:

```text
error: failed to solve: failed to compute cache key: failed to calculate checksum of ref ...: "/sdk/js": not found
[garrison] error: the build of jchristn77/garrison-dashboard:v0.3.0 failed: error: failed to solve: ... "/sdk/js": not found (log: .../garrison-build.ZKYv9N); nothing was applied
```

### UXP2-K06: does kindnet enforce an allowlist?

In a throwaway namespace on the profile: a `curlimages/curl` probe pod and two `busybox httpd` targets with services. Probes are `curl -m 5` from the probe pod.

```text
== without a policy
allowlisted: target-allowed 8080             http://target-allowed:8080/   CONNECTED (HTTP 200)
not allowlisted: target-blocked 8080         http://target-blocked:8080/   CONNECTED (HTTP 200)
not allowlisted: internet (example.com)      http://example.com/           CONNECTED (HTTP 200)
== with an egress policy allowing DNS and target-allowed:8080 only
allowlisted: target-allowed 8080             http://target-allowed:8080/   CONNECTED (HTTP 200)
not allowlisted: target-blocked 8080         http://target-blocked:8080/   BLOCKED (curl exit 28)
not allowlisted: internet (example.com)      http://example.com/           BLOCKED (curl exit 28)
== plus a policy with ipBlock 172.66.147.243/32 port 80 (example.com)
http://172.66.147.243/  (port 80)    200
https://172.66.147.243/ (port 443)   BLOCKED (curl exit 28)
```

The worker log said `egress allowlists available: enforced in namespace garrison`. The namespace was deleted afterwards. This tested NetworkPolicy enforcement directly; the full red-team script (`k8s/tests/isolation-test.sh`) builds its own k3d cluster, so it was not run here.

### UXP2-001: dry runs of `env-secrets.sh`

No `up`, nothing on the default ports. The host had volumes for projects `garrison` and `garrison-usertest`. Each run started without a `docker/.env` in this worktree, and the file was removed afterwards.

- Before the fix, `COMPOSE_PROJECT_NAME=uxp2-throwaway`: stopped with "These values are missing ... existing data depends on them" (the `garrison_*` volumes), exit 1.
- After, `COMPOSE_PROJECT_NAME=uxp2-throwaway`: generated all ten values, exit 0.
- After, `COMPOSE_PROJECT_NAME=uxp2-throwaway2` set inside `.env` instead of the shell: generated all ten values, exit 0.
- After, no project name (resolves to `garrison`, which has volumes): "The Compose project garrison already has data volumes (garrison_garrison-postgres-data and others) from an earlier stack, but .../docker/.env was created just now ..." with the three choices, exit 1. Run again with that `.env` in place: the plain message, now naming project `garrison`, exit 1.
- `env-secrets.ps1` under `pwsh` gave the same results for the `garrison` and `uxp2-throwaway` cases.

### UXP2-014: bootstrap message

`bootstrap.sh` against the source-built server on 127.0.0.1:19700, once with the Compose variables and once without:

```text
[bootstrap] skipping claude-helper deployment: set CLAUDE_CODE_OAUTH_TOKEN or ANTHROPIC_API_KEY in docker/.env
[bootstrap] skipping codex-coder deployment: set OPENAI_API_KEY or CODEX_AUTH_JSON_FILE in docker/.env
---
[bootstrap] skipping claude-helper deployment: set CLAUDE_CODE_OAUTH_TOKEN or ANTHROPIC_API_KEY in the garrison-harness-credentials Secret
[bootstrap] skipping codex-coder deployment: set OPENAI_API_KEY or CODEX_AUTH_JSON in the garrison-harness-credentials Secret
```

`docker compose -p uxp2-throwaway config` (placeholders for the keys, `GARRISON_MCP_PORT=9701`) renders `GARRISON_CREDENTIALS_SOURCE: docker/.env`, `GARRISON_CODEX_AUTH_VARIABLE: CODEX_AUTH_JSON_FILE`, and `GARRISON_MCP_EXTERNAL_URL: http://127.0.0.1:9701`.

### UXP2-204: server info

On the minikube install (server built from this worktree, `GARRISON_MCP_PUBLIC_URL` the in-cluster service name), through `port-forward.sh` on 18070, 18071, and 18080:

- Default, no `GARRISON_MCP_EXTERNAL_URL`: `{"restUrl":"http://127.0.0.1:18080","mcpUrl":"http://127.0.0.1:8701/mcp"}`. The internal URL no longer appears. 8701 is right for the default port-forward; with other local ports, set `GARRISON_MCP_EXTERNAL_URL`.
- With `GARRISON_MCP_EXTERNAL_URL=http://127.0.0.1:18071`: `mcpUrl` `http://127.0.0.1:18071/mcp`, and an MCP `initialize` sent there from the host answered HTTP 200 (`fix-UXP2-204-after.png`). The variable was removed afterwards.
- Through the dashboard, REST, A2A, and OpenAPI now show `http://127.0.0.1:18080`; `/v1.0/api/health` and `/openapi.json` both answered 200 there.
- Helm renders `GARRISON_MCP_EXTERNAL_URL` only when `server.mcpExternalUrl` is set (production values: `https://garrison.example.com`); `kubectl kustomize k8s/overlays/production` has it.

### UXP2-112: exit code on the fake harness

On the source-built server, an agent with deployment parameters `format: claude, exitCode: "3"` on `builtin/fake`: `{"status":"Failed","outcome":"HarnessFailed","exitCode":3}` (run `run_mx1a7xrb_JhYnFk1pF64RXd98stD`, `fix-UXP2-112-after.png`). With `exitCode: "0"` the Touchstone case still succeeds.

## Checks

- `dotnet build src/Garrison.sln`: 0 warnings, 0 errors.
- Touchstone: `configuration-`, `identity-`, `observability`, `worker-executor`, `findings-`, and `security-sqlite` suites: 95 of 95 pass, including the new `worker-executor/fake-exit-code` case and the extended `external-urls` cases.
- Dashboard vitest: `i18n`, `i18nKeys`, `tooltips`, `serverUrl`, 102 of 102.
- `shellcheck -S warning` on the changed shell scripts: clean apart from the existing `REPO_DIR appears unused` note on the sourced `common.sh`.
- `scripts/check-em-dash.sh`, `scripts/check-csharp-style.sh`, `scripts/check-version.sh` pass.
- The `.bat` and `.ps1` changes: `env-secrets.ps1` ran under `pwsh` on macOS; the batch files were not run (no Windows host).
