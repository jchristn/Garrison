# UX pass 2: minikube stand-up (LP6.1, Kubernetes half)

A first-time evaluator who already uses minikube tried to get from a clean checkout to a first activity trail using only `README.md`, `docs/KUBERNETES.md`, `docs/QUICKSTART.md`, `docs/TRAILS.md`, the minikube overlay, and the scripts under `k8s/scripts`. Nothing in the product was changed during the pass. Findings are numbered `UXP2-K01` and up so they stay apart from the Docker Compose half (`UXP2-001` and up, in `UX_PASS_2.md`).

Severity follows `ux-pass-1-sense.md`:

- **High:** a user gets stuck or is misled.
- **Medium:** confusing, but the user recovers.
- **Low:** wording or polish.

The short version: Garrison reached a working trail in under seven minutes, but only because the evaluator knew to build the dashboard image by hand. Followed literally, `deploy-minikube.sh` cannot build the dashboard, says nothing useful about it, and leaves the dashboard pod in `ImagePullBackOff`. That is UXP2-K01 and UXP2-K02, and they are the two findings that matter.

## Environment

| Item | Value |
|---|---|
| Commit | `eaedd04a` on `feature/autonomous-agents` (the worktree started on `main` at `4c64be5e` and was reset to the branch head before anything ran); working tree clean |
| Host | macOS (Darwin 25.6.0), Apple silicon (arm64) |
| Docker | Docker Desktop, engine 29.9.3, 18 CPUs and 7.7 GiB of memory for the VM |
| minikube | v1.39.0 (`/opt/homebrew/bin/minikube`), Docker driver (chosen automatically), containerd 2.3.4, Kubernetes v1.37.0, CNI kindnet (`kindest/kindnetd:v20260820-69b56db7`) |
| kubectl | client v1.36.1, Kustomize v5.8.1 |
| Profile | `garrison-usertest`, 4 CPUs, 4 GB |
| kubectl context before the pass | none: `current-context` was unset and the kubeconfig held no contexts |
| Overlay | `k8s/overlays/minikube` (namespace `garrison`: one server, two workers, dashboard, Postgres 17, bootstrap Job) |
| Images | `jchristn77/garrison-server:v0.3.0` `sha256:4b8231ea2656...` (built in minikube); `jchristn77/garrison-worker:v0.3.0` `sha256:73995933deb0...` (built in minikube); `jchristn77/garrison-dashboard:v0.3.0` `sha256:f721a85e832d...` (built on the host with Docker Desktop's BuildKit to a tarball and loaded with `minikube image load`, see UXP2-K01); `postgres:17`, `busybox:1.36`, `curlimages/curl:8.10.1` pulled by the cluster |
| Host ports | REST 18070, MCP 18071, dashboard 18080, all on `127.0.0.1` through `k8s/scripts/port-forward.sh` |
| Credentials | none; no harness variables were set, so only fake-harness agents could run |
| Browser | Playwright Chromium from `dashboard/node_modules`, 1366x768, English, light theme |

### Deviations from the docs, and why

Each of these was forced by the shared machine, not by the docs, except where a finding says otherwise.

- **Profile.** The docs and `deploy-minikube.sh` only know minikube's default profile. The run used `MINIKUBE_PROFILE=garrison-usertest`, an environment variable minikube honors but no Garrison doc mentions (UXP2-K03).
- **Memory.** `MINIKUBE_MEMORY=4g` instead of the script's default `8g`. Docker Desktop here has 7.7 GiB and another agent's Compose stack shares it. `docs/KUBERNETES.md` line 83 already warns that 8 GB does not fit and suggests 6g; 4g was enough for the whole pass.
- **Ports.** `REST_PORT=18070 MCP_PORT=18071 DASHBOARD_PORT=18080 k8s/scripts/port-forward.sh`, the override that `docs/KUBERNETES.md` line 136 documents. It worked the first time. The defaults were free when checked later, so no collision was observed.
- **Dashboard image.** Built on the host with `docker buildx build --builder desktop-linux --platform linux/arm64 -f dashboard/Dockerfile --output type=docker,dest=<scratch>/dashboard.tar .` and loaded with `minikube -p garrison-usertest image load <tarball>`. No push, and the host's image store was left alone. This is the workaround for UXP2-K01, in the spirit of the `minikube image load` path at `docs/KUBERNETES.md` lines 73 to 79.
- **The `build-*.sh` scripts.** Never run, and no Kubernetes doc on the minikube path asks for them.
- **Credentials and quick start.** Step 1 of `docs/QUICKSTART.md` (store harness credentials) was skipped because the pass had none. Everything after that used the fake harness.

## Timeline

Wall-clock times are local (PST). The clean checkout is the moment the worktree was reset to `eaedd04a`.

| Time | Elapsed | Milestone |
|---|---|---|
| 17:39:46 | 0:00 | Clean checkout |
| 17:40:35 | 0:49 | `k8s/scripts/deploy-minikube.sh` started, after reading the README and the minikube section of `KUBERNETES.md` |
| 17:41:48 | 2:02 | **Cluster up** (`Done! kubectl is now configured to use "garrison-usertest"`) |
| 17:43:08 | 3:22 | Server image built inside minikube |
| 17:44:35 | 4:49 | Worker image built inside minikube |
| 17:44:37 | 4:51 | Dashboard image build failed (`"/sdk/js": not found`); the script carried on to secrets and `kubectl apply` |
| 17:44:52 | 5:06 | Dashboard pod in `ErrImagePull`: `docker.io/jchristn77/garrison-dashboard:v0.3.0: not found` |
| 17:45:06 to 17:45:24 | 5:20 to 5:38 | Workaround: dashboard image built on the host (cached layers, about 12 s) and loaded into the profile |
| 17:45:43 | 5:57 | **Pods ready**: every rollout done, bootstrap Job complete, script exited 0 |
| 17:45:51 | 6:05 | **First run**: `k8s/scripts/smoke-test.sh`, `smoke-echo` Succeeded in 244 ms (PASS at 17:45:53) |
| 17:46:00 | 6:14 | Port-forward up on 18070, 18071, 18080; `/v1.0/api/health` healthy, schema 65 |
| 17:46:11 | 6:25 | **First sign-in** to the dashboard as `admin@garrison` / `password` |
| 17:46:28 | 6:42 | **First trail**: Runs, the smoke run, Trail tab |
| 17:47:29 | 7:43 | First run started from the dashboard: setup wizard, sample manifest applied, Run it, `echo-agent` Succeeded |
| 17:48:09 | 8:23 | First isolated run: `docs/QUICKSTART.md` "Run an agent isolated (Kubernetes)", `echo` on the KubernetesJob executor in its own pod, Succeeded in 1.74 s |

**Time to first trail: 6 minutes 42 seconds** from the clean checkout, on a host with warm Docker caches. Nearly half of it was the in-cluster image build, and 30 seconds was the dashboard workaround.

Without the workaround the evaluator would not have reached a trail at all. The script would have waited 300 seconds for `deployment/garrison-dashboard`, timed out at about 17:49:40 with an error naming only the rollout, and left a stack whose API works but whose dashboard never starts.

## What went well

Three things are worth keeping exactly as they are. The smoke test is fast and unambiguous: one command, three seconds, a `PASS` line, and the full run JSON if it fails. The port-forward overrides worked first time, and the dashboard printed the server in use (`http://127.0.0.1:18080`) under the sign-in form, which settles any doubt about which stack the browser is talking to. And the isolated path in the quick start did what it promised: a run pod appeared, ran for two seconds, and was cleaned up, with no tuning.

The first trail itself is clear for a single run. The empty state ("This run started nothing else. It sent no messages, started no other runs, and filed nothing.") tells a newcomer that the trail is working and that this run just had nothing to follow (`minikube-05-first-trail.png`).

## Findings

### UXP2-K01 (High): `deploy-minikube.sh` cannot build the dashboard image

- **Doc or route:** `README.md` line 212 ("both build the images"), `docs/KUBERNETES.md` line 71 ("builds all three images straight into minikube's image store"), `k8s/scripts/deploy-minikube.sh` line 18.
- **Persona:** first-time evaluator.
- **Evidence:** deploy log excerpt below; pod events; `minikube-01-signin.png` only exists because of the workaround.
- **Expected:** the script builds the server, worker, and dashboard images into minikube and every pod starts, as the README and `KUBERNETES.md` say.
- **Actual:** the server and worker build. The dashboard build fails at its first `COPY`:

  ```text
  #8 [app-ui 3/8] COPY sdk/js/ /src/sdk/js/
  #8 ERROR: failed to calculate checksum of ref ...: "/sdk/js": not found
  error: failed to solve: failed to compute cache key: ...: "/sdk/js": not found
  ```

  The dashboard Deployment then tries Docker Hub, where the tag does not exist:

  ```text
  Failed to pull image "jchristn77/garrison-dashboard:v0.3.0": ... docker.io/jchristn77/garrison-dashboard:v0.3.0: not found
  ```

  The likely cause: `dashboard/Dockerfile` relies on `dashboard/Dockerfile.dockerignore`, which re-includes `sdk/js`. `minikube image build` (containerd runtime) sends the build context filtered by the root `.dockerignore` instead, and the root file excludes `sdk/js/` (line 42). The same Dockerfile builds fine with Docker Desktop's BuildKit, which reads the per-Dockerfile ignore file. The failure reproduces on demand: `minikube -p garrison-usertest image build -t usertest-probe/dashboard:probe -f dashboard/Dockerfile .` fails the same way.
- **Workaround used:** build on the host to a tarball and `minikube image load` it (see Deviations).
- **Suggestion:** make the minikube path build the dashboard with a context that includes `sdk/js`, or build on the host and `minikube image load`, and add the dashboard to whatever check verifies the minikube path. `KUBERNETES.md` line 81 says the path was verified on minikube 1.39.0; it was probably verified with `SKIP_BUILD=1` and images built elsewhere.

### UXP2-K02 (High): a failed image build does not stop the deploy, and the error is buried

- **Doc or route:** `k8s/scripts/deploy-minikube.sh` lines 14 to 25, `k8s/scripts/common.sh` line 3 (`set -euo pipefail`).
- **Persona:** first-time evaluator.
- **Evidence:** the probe build above printed `error: failed to solve` and exited 0 (`minikube image build exit=0`). In the real deploy the error was at line 948 of a 997-line log, inside the BuildKit output, followed straight away by `[garrison] created secret garrison-secrets` and `[garrison] applying overlays/minikube`.
- **Expected:** a build that fails stops the script with a message that names the image, before anything is applied.
- **Actual:** `minikube image build` returns 0 when the build fails, so `set -e` never fires. The script generates secrets, applies the overlay, and waits up to 300 seconds on a rollout that cannot succeed. The message a user finally sees is a rollout timeout for `deployment/garrison-dashboard`, which points at Kubernetes and not at the build. Worse, on a second deploy into a profile that still holds an older `garrison-dashboard:v0.3.0`, the failed build would go unnoticed and the cluster would run the old dashboard against the new server.
- **Suggestion:** check that each image exists in the minikube store after its build (`minikube image ls`), with a fresh tag or after removing the old one, and fail with the image name if it does not.

### UXP2-K03 (Medium): the docs and scripts assume minikube's default profile and never say how to leave the cluster

- **Doc or route:** `docs/KUBERNETES.md` lines 64 to 83 and 440 to 448, `k8s/scripts/deploy-minikube.sh` lines 9 to 12 and 27.
- **Persona:** first-time evaluator who already uses minikube, which is exactly who the README sends to this path ("minikube if you already use it", `README.md` line 209).
- **Evidence:** `minikube profile list` on this machine showed an existing default profile `minikube` whose container no longer exists. `MINIKUBE_PROFILE=garrison-usertest minikube profile` printed `garrison-usertest`, and the deploy log shows `MINIKUBE_PROFILE=garrison-usertest` picked up by `minikube start`.
- **Expected:** someone who already uses minikube can put Garrison in its own profile, knows that the deploy switches their kubectl context, and finds how to stop or remove the cluster afterwards.
- **Actual:** the script runs `minikube status`, `minikube start`, `minikube image build`, and `minikube ip` against whatever profile is active, which for most people is the one they already use for other work. Nothing mentions `-p` or `MINIKUBE_PROFILE`; the variable works only because minikube reads it. `minikube start` switches the current kubectl context, and no doc says so. "Factory reset and removal" covers K3S in Docker (`docker rm -f -v garrison-k3s`) but has no `minikube stop` or `minikube delete` line, and `factory-reset.sh` is only shown with `k3s`.
- **Suggestion:** document `MINIKUBE_PROFILE` next to `MINIKUBE_CPUS` and `MINIKUBE_MEMORY` (or accept a profile argument), say that the deploy switches the kubectl context, and add the minikube line to "Factory reset and removal".

### UXP2-K04 (Medium): on Kubernetes the setup wizard never offers itself, and when opened it says the tenant has no agents

- **Doc or route:** Home (`/dashboard/home`), Setup wizard dialog.
- **Persona:** first-time evaluator.
- **Evidence:** `minikube-02-first-screen.png` (first screen after sign-in: Home, no wizard, Agents 5), `minikube-06-wizard-1.png` (wizard opened from the sidebar: "This tenant has no agents yet"), `minikube-06-wizard-2.png` (after Skip setup, the "New here? Start with Learn" banner appears).
- **Expected:** a brand-new install offers the setup wizard on first sign-in, and the wizard's opening line is true.
- **Actual:** the first sign-in lands on Home with no wizard. The bootstrap Job creates `claude-helper`, `codex-coder`, and `mux-helper`, and the smoke test that the README asks for before signing in adds `smoke-echo`, so Home counts five agents. The auto-offer (`dashboard/src/components/Dashboard.jsx` lines 192 to 204) only fires when the agent architect is the only agent, so it never fires on a Kubernetes install. A user who finds "Setup wizard" in the sidebar anyway is told "This tenant has no agents yet" next to a card that says 5. The Learn banner only appeared after the wizard had been opened and skipped. Docker Compose seeds the same sample agents, so the Compose half may see the same thing.
- **Suggestion:** count the seeded sample agents (and the smoke agent) as "empty" for the auto-offer, or offer the wizard once per new install, and drop or reword the "no agents yet" line when agents exist.

### UXP2-K05 (Low): the quick start's password line breaks on Kubernetes when pasted as written

- **Doc or route:** `docs/QUICKSTART.md` lines 35 to 37.
- **Persona:** first-time evaluator.
- **Evidence:** pasting the block printed `grep: warning: docker/.env: No such file or directory`, left `GARRISON_ADMIN_PASSWORD` empty, and the token request then answered `401 {"code":"InvalidCredentials","message":"The tenant, email, or password is invalid."}`, so `echo ${TOKEN:0:12}` printed `null`.
- **Expected:** the sign-in block works on every runtime in the table above it, or shows the Kubernetes line separately.
- **Actual:** the comment says "Docker Compose; elsewhere use password", but the command under it still runs on Kubernetes and overwrites the variable with nothing. The paragraph after it does explain a `null` token, so the user recovers.
- **Suggestion:** split it into two commented-out alternatives, Compose and Kubernetes or source, so nothing runs by default.

### UXP2-K06 (Low): `KUBERNETES.md` says minikube's default network plugin cannot enforce egress allowlists, but on minikube 1.39 it does

- **Doc or route:** `docs/KUBERNETES.md` line 362; `docs/QUICKSTART.md` lines 109 to 132.
- **Persona:** first-time evaluator following the quick start's isolated path.
- **Evidence:** worker log `garrison-worker-0 Info [Worker] egress allowlists available: enforced in namespace garrison`; the quick start's `echo-fake` deployment with `trustLevel: Untrusted` and an `egressRules` entry ran as `executor: KubernetesJob` and Succeeded in 1.74 s; the pod watch showed `garrison-run-run-mx16jow2-...` go Pending, Running, Terminating within 2 seconds. The CNI was kindnet `v20260820-69b56db7`, started without `--cni`.
- **Expected:** one accurate statement of what minikube needs for allowlists.
- **Actual:** `KUBERNETES.md` says "minikube's default does not: start minikube with a policy-enforcing CNI (`--cni=calico` or `--cni=cilium`), or allowlisted runs stay queued and other Job runs fail the egress canary". On this minikube the canary passed and the allowlisted run did not queue. The quick start's isolated section does not mention the caveat at all, so the two documents disagree with each other and the first one disagrees with what happened. It is possible kindnet's enforcement is partial and the canary missed it; the pass did not test whether traffic outside the allowlist was really blocked, so treat this as a question as much as a documentation error.
- **Suggestion:** state which minikube versions ship a policy-enforcing kindnet, and confirm with the isolation red-team test (`k8s/tests/isolation-test.sh`) on minikube 1.39 before rewording.

### UXP2-K07 (Low): the run page does not say a run had its own pod

- **Doc or route:** run detail (`/dashboard/runs/{id}`).
- **Persona:** first-time evaluator on Kubernetes, checking the isolation the quick start just set up.
- **Evidence:** `minikube-04-run-detail.png` (Process run: a banner "Process executor: trusted only... Use KubernetesJob for untrusted inputs"), `minikube-08-isolated-run.png` (KubernetesJob run: Trust level Untrusted, no executor anywhere).
- **Expected:** the run summary names the executor either way, so the user can see that the pod-per-run path was used.
- **Actual:** the only place the executor shows is a warning banner on Process runs. A KubernetesJob run shows nothing, so the positive case is invisible in the dashboard and only `executor: "KubernetesJob"` in the REST response confirms it. On a Kubernetes install, the first two runs a newcomer makes (the smoke test and the wizard's sample agent) both carry the red Process warning, which reads like something is misconfigured.
- **Suggestion:** add an Executor field to the summary grid, and consider a neutral rather than warning tone for trusted fake-harness runs.

### UXP2-K08 (Low): one run shows four different durations with no labels to tell them apart

- **Doc or route:** run detail summary, the "Timing, tokens, and cost" row, and the Trail tab.
- **Persona:** first-time evaluator.
- **Evidence:** `minikube-05-first-trail.png` and `minikube-08-isolated-run.png`.
- **Expected:** one obvious duration, with any others labelled for what they measure.
- **Actual:** for the smoke run, Duration 73 ms in the summary, 244 ms in the Timing row, 199 ms in the trail strip, and "Succeeded · 88 ms" on the trail's run step. For the isolated run, 64 ms, 1.74 s, 1.7 s, and 1.65 s. They probably measure execution, total, trail span, and start-to-end; the page does not say, and on the isolated run the summary's 64 ms hides the pod start that made up almost all of the wait.
- **Suggestion:** label the summary figure (Execution) and the trail strip figure (Trail span), or show the total next to the execution time.

### UXP2-K09 (Low): the deploy script ends by printing three URLs that do not work on a Mac

- **Doc or route:** `k8s/scripts/deploy-minikube.sh` lines 27 to 35.
- **Persona:** first-time evaluator on macOS or Windows.
- **Evidence:** the script's last lines were `dashboard: http://192.168.49.2:30880`, `REST API: http://192.168.49.2:30870`, `MCP: http://192.168.49.2:30871/mcp`, then the caveat. `curl -m 5 http://192.168.49.2:30880/` timed out (exit 28).
- **Expected:** the script's closing lines tell a Docker-driver user the next command that works.
- **Actual:** the URLs come first and the caveat after them, and the docs (`KUBERNETES.md` line 83) explain it well, so this is only friction. The alternative the docs offer, `minikube service -n garrison garrison-dashboard`, picks its own host port, which is no help when the user needs to stay out of a port range. The script knows the driver (`minikube profile list -o json`) and could print the port-forward command instead.
- **Suggestion:** on the Docker driver on macOS and Windows, print the `port-forward.sh` line (with the port variables) instead of the NodePort URLs.

## Summary

| ID | Severity | One line |
|---|---|---|
| UXP2-K01 | High | `deploy-minikube.sh` cannot build the dashboard image (`/sdk/js` excluded from the minikube build context), so the dashboard pod never starts |
| UXP2-K02 | High | `minikube image build` exits 0 on failure, so the script applies the overlay anyway and the error surfaces as a rollout timeout |
| UXP2-K03 | Medium | No profile option, the kubectl context switch is undocumented, and there is no minikube teardown line |
| UXP2-K04 | Medium | The setup wizard never auto-opens on Kubernetes, and says "no agents yet" next to Agents 5 |
| UXP2-K05 | Low | Quick start's password line reads `docker/.env` and yields an empty password on Kubernetes |
| UXP2-K06 | Low | `KUBERNETES.md` says minikube's default CNI blocks allowlisted runs; on minikube 1.39 they ran |
| UXP2-K07 | Low | Run detail never names the executor; isolated runs look no different from trusted ones |
| UXP2-K08 | Low | Four unlabelled durations for one run |
| UXP2-K09 | Low | Deploy script prints unreachable NodePort URLs before the working instruction |

Two High, two Medium, five Low. Every finding waits for a decision in LP6.4; nothing has been fixed.

## State left behind

- The minikube profile `garrison-usertest` was stopped with `minikube stop -p garrison-usertest` and not deleted, so it can be restarted for verification with `minikube start -p garrison-usertest`. It holds the namespace `garrison` with the data from this pass: the `smoke-echo`, `echo-agent`, `planner`, `coder`, and `echo` agents, the two empty secrets the quick-start manifest declared, and three runs.
- `minikube stop` removed the `garrison-usertest` entry from the kubeconfig, and `kubectl config unset current-context` then left the kubeconfig as it was before the pass: no current context and no contexts. `minikube start -p garrison-usertest` adds the context back.
- The port-forward was stopped. The dashboard tarball, scripts, and logs stayed in the session scratch directory, which is not committed. The deploy log is not committed because it contains the generated Grafana password.
