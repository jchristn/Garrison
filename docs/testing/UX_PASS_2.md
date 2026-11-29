# UX pass 2

Simulated users on a fresh instance, phase LP6 in `LEARNABILITY_PLAN.md`. The pass follows `~/Code/Agents/requirements/SIMULATED_USER_TESTING.md`: stand the product up from the docs as written, use it as a particular person would, record what goes wrong with evidence, and change nothing. This file holds the Docker Compose half of LP6.1 and the first-time evaluator journey from LP6.2. The minikube half is in [ux-pass-2-minikube.md](ux-pass-2-minikube.md). Findings are numbered `UXP2-nnn` and listed in [ux-pass-2-findings-compose.md](ux-pass-2-findings-compose.md).

## Environment

| | |
|---|---|
| Commit | `eaedd04a` on `feature/autonomous-agents` (contains `25a03ee7`). The worktree started on `main` (`4c64be5e`) and was reset to `feature/autonomous-agents` before anything else ran |
| Working tree | Clean. `update.sh` created `docker/.env`, which git ignores |
| Host | macOS 26.6 (build 25G72), Darwin 25.6.0, arm64 |
| Docker | Engine 29.9.3, client 29.9.3, Compose v5.7.0 |
| Node and Playwright | Node 24.21.0, Playwright 1.64.0 (Chromium), from the worktree's `dashboard/` after `npm install` |
| `COMPOSE_PROJECT_NAME` | `garrison-usertest`, exported for every compose and update command (see Deviations) |
| Server image | `jchristn77/garrison-server:v0.3.0`, `sha256:a83131ef601e6abbef1114d4cd04cd3ed4b1643637823640e8df8e09afee9824`, built 01:42:06Z |
| Worker image | `jchristn77/garrison-worker:v0.3.0`, `sha256:499cac25148a13a17bb3a2e969fee8ed41a74e364029f3056d34157a7448e206`, built 01:42:35Z |
| Dashboard image | `jchristn77/garrison-dashboard:v0.3.0`, `sha256:298a70a256aed86142d1dcd1b08f00c5ab5ff3292905a816d91c2c9fef89f875`, built 01:41:41Z |
| Third-party images | `postgres:17`, `curlimages/curl:8.10.1`, `prom/prometheus:v3.5.4`, `grafana/loki:3.5.5`, `grafana/tempo:2.6.1`, `grafana/alloy:v1.5.0`, `grafana/grafana-oss:13.0.2` |
| Ports (all on 127.0.0.1) | Dashboard 8080, REST and A2A 8700, MCP 8701, Postgres 5433, Grafana 3000, Prometheus 9090, Loki 3100, Tempo 3200. All defaults |
| Server health | `{"status":"healthy","version":"0.3.0","database":"ok","schemaVersion":65,"backplane":"PostgresNotify"}` |
| Harness credentials | None. Bootstrap created the three sample agent records and skipped their deployments |
| Settings changed from defaults | None. `.env` holds only generated values and the `.env.example` defaults |
| Browser | 1366x768, English, light theme. Each Playwright step relaunched Chromium on one persistent profile, so sign-in carried between steps |

All dates in this file are UTC on 2026-11-29. The dashboard shows Pacific time (5:45 PM on Nov 28 is 01:45Z).

### Deviations from the docs

- `COMPOSE_PROJECT_NAME=garrison-usertest` was exported for every command so the stack got fresh volumes and never touched the user's `garrison` project. The user's own stack had been stopped and its containers removed, so the fixed container names in `compose.yaml` did not collide. Its `garrison_*` volumes still existed, and that is what tripped `update.sh` (UXP2-001).
- To get past UXP2-001 without deleting anything, `docker/env-secrets.sh --fresh` was run once. DOCKER.md line 20 says the script can be run on its own. `--fresh` is described only in the script's header comment.
- `update.sh` builds and tags `jchristn77/garrison-{server,worker,dashboard}:v0.3.0` locally. Those tags now point at this build on the host, replacing whatever local images had the same tags. Nothing was pushed.

## LP6.1 Compose

### Timeline

| Time (UTC) | Elapsed | Event |
|---|---|---|
| 01:39:29 | 0:00 | Clean checkout: worktree reset to `feature/autonomous-agents` |
| 01:39:30 to 01:40:15 | | Read `README.md` (Studio quickstart, Getting started, Docker Compose) and `docs/DOCKER.md` |
| 01:40:17 | 0:48 | `cd docker && ./update.sh` |
| 01:40:18 | 0:49 | `update.sh` stops: "These values are missing ... and existing data depends on them" (UXP2-001) |
| 01:40:46 | 1:17 | Workaround: `./env-secrets.sh --fresh`, which generated the eight missing values |
| 01:40:53 | 1:24 | `./update.sh` again |
| 01:43:46 | 4:17 | `update.sh` exits 0. Build and start took 2 min 53 s |
| 01:43:55 | 4:26 | **Stack healthy**: `/v1.0/api/health` healthy, every service up, bootstrap `Exited (0)`, both workers report Claude Code, Codex, Mux, and the fake harness available |
| 01:44:01 | 4:32 | Dashboard sign-in page loads at http://127.0.0.1:8080 |
| 01:44:15 | 4:46 | **First sign-in** as `admin@garrison` / `password`. Lands on Home. No setup wizard appears (UXP2-002) |
| 01:44:37 | 5:08 | Setup wizard opened from the pencil icon at the foot of the sidebar |
| 01:45:57 | 6:28 | **First run**: the wizard's Test run step, "Run it". The run page opens with the run already Succeeded (66 ms) |
| 01:46:18 | 6:49 | **First trail**: Trail tab on that run |
| 01:47:08 | 7:39 | Learn page |
| 01:47:25 to 01:47:38 | | Run an agent tour, six steps, finished |

**Time to first trail: 6 minutes 49 seconds** from the clean checkout. About 4 minutes 30 seconds of that was getting the stack up, and 30 seconds was lost to UXP2-001.

That number flatters the product in two ways. First, the Docker build cache on this host already held the base images and several layers from earlier builds, so the image build took under three minutes. DOCKER.md and the worker build's own log line say a first build takes several minutes, and on a machine that has never built Garrison it will. Second, an agent driving Playwright reads and clicks faster than a person. A first-time evaluator who reads each wizard step and the Learn page will take longer between sign-in and the first trail, though the path itself has few steps.

### What the docs got right

- The README's Docker Compose section and DOCKER.md agree on the command (`./update.sh` from `docker/`), the URLs, and the sign-in (`admin@garrison` / `password` in tenant `default`). `update.sh` prints the same URLs and credentials at the end.
- `update.sh`'s port precheck ran, every port bound to 127.0.0.1, and `env-secrets.sh` wrote `GARRISON_ADMIN_PASSWORD=password` exactly as DOCKER.md line 20 says.
- The README's "shortest possible check" (lines 240 to 243) worked as written once a password was substituted: both workers `Ready`, one control node `Ready leader=true`.
- DOCKER.md's health commands (lines 120 to 123) worked as written and returned what the comments say.
- The README (line 194) tells a first-timer with no credentials to use the fake harness or the `echo` agent. The setup wizard's sample agent is exactly that, so the no-credentials path works without leaving the dashboard.

## First-time evaluator journey

The persona knows only the README and wants to see Garrison work quickly. After the stack was up, everything below used only the dashboard and the docs.

| Step | Result | Findings |
|---|---|---|
| Sign in | Worked first time. The sign-in page fills in tenant and email and shows the default credentials under the form | UXP2-016 |
| Setup wizard | Not offered. Found as an unlabeled pencil icon at the foot of the sidebar; its tooltip names it | UXP2-002, UXP2-003 |
| Wizard 1, Welcome | Says "This tenant has no agents yet" while Home shows 4 agents | UXP2-003 |
| Wizard 2, Credential | Skipped. The how-to-get-a-key help is good | UXP2-009 |
| Wizard 3, Agent Studio | Skipped. With no connection saved, the step can only say "Configure a saved connection first" | UXP2-005 |
| Wizard 4, Sample agent | Applied the `echo-agent` manifest on the fake harness | |
| Wizard 5, First keeper | Created `first-keeper` (15 minute interval). Its first tick ran at once and succeeded | UXP2-013 |
| Wizard 6, Test run | "Run it" opened the run page with the run Succeeded. The step also offers Open Learn and the Run an agent tour, which is the right hand-off | UXP2-011, UXP2-012 |
| First trail | Trail tab shows the request, the run, and the reply, with a summary strip and Sequence, Graph, and List views | UXP2-006, UXP2-007, UXP2-008, UXP2-010 |
| Learn page | Seven diagrams, each with its tour button, plus a glossary. Clear and well ordered | UXP2-009, UXP2-018 |
| Run an agent tour | Six steps: Connections, Agents, Deployments, Invoke, the run, the Trail tab. Every step pointed at something real, and step 5 opened the run from the wizard | UXP2-005, UXP2-017 |

The Playwright driver relaunched Chromium for each step, and each relaunch reopened the wizard from its first step. The sample manifest and the keeper were each created by the first pass that reached them. Later passes saw "Unchanged" on the Test run step's summary. A person going through once would see "Created". That "Unchanged" is caused by the test driver, so it is not a finding.

Screenshots, all under [`ux-pass-2/`](ux-pass-2/):

| File | What it shows |
|---|---|
| `01-signin-page.png` | Sign-in page on first load |
| `02-first-screen-after-signin.png` | Home after the first sign-in, with no wizard |
| `03-setup-wizard-step1.png` to `08-wizard-test-run.png` | The six wizard steps |
| `09-first-run-page.png` | The first run's page |
| `10-first-trail-sequence.png`, `13-first-trail-sequence-scrolled.png` | Trail tab as first shown, then scrolled to the lanes |
| `11-first-trail-graph.png`, `14-first-trail-graph-scrolled.png` | Graph view |
| `11-first-trail-list.png`, `12-first-trail-step-drawer.png` | List view and the step drawer |
| `15-trail-step-link-reload.png` | The step URL reloaded, landing on Transcript |
| `16-sidebar-footer-hover-learn.png` | Tooltip on the Learn icon |
| `17-learn-top.png`, `18-learn-full.png` | Learn page |
| `19-tour-run-agent-step01.png` to `19-tour-run-agent-after-finish.png` | Run an agent tour |
| `20-connections-full.png`, `21-agents-list.png`, `22-autonomy-keepers.png`, `23-runs-list.png` | Pages the evaluator checked afterwards |

Not covered in this half: dark theme (the attempt to switch it in the driver failed, see UXP2-019), the 390 px width, keyboard-only navigation, other languages, and the rest of the dashboard. LP6.3 reruns `capture.mjs` across every route and covers those.

## Findings

19 findings: 0 High, 6 Medium, 13 Low. Full write-ups are in [ux-pass-2-findings-compose.md](ux-pass-2-findings-compose.md).

| ID | Severity | Summary |
|---|---|---|
| UXP2-001 | Medium | `update.sh` refuses a clean checkout whenever any `garrison_*` volume exists, whatever the Compose project, and its suggested fix is a factory reset |
| UXP2-002 | Medium | The setup wizard never opens by itself on Compose, because bootstrap seeds three agents, and its only entry is an unlabeled icon |
| UXP2-004 | Medium | No doc sends a first-timer to the setup wizard, the Learn page, or the tours |
| UXP2-005 | Medium | Connections says "No connections yet" right after a run on the fake harness connection succeeded |
| UXP2-006 | Medium | Trail links lose the tab: a shared or reloaded step link opens Transcript, not Trail |
| UXP2-007 | Medium | Graph view draws a three-step trail with about 5 px text (UXP1-V001 is still there) |
| UXP2-003 | Low | Wizard Welcome says "This tenant has no agents yet" while Home shows 4 |
| UXP2-008 | Low | At 768 px tall the trail's lanes are below the fold, under a "This run started nothing else" headline |
| UXP2-009 | Low | "Credential" means a harness secret in the wizard and an access key on Learn |
| UXP2-010 | Low | One run shows four durations: 66 ms, 70 ms, 115 ms, and 122 ms |
| UXP2-011 | Low | The wizard says the fake harness costs nothing, and the run costs $0.0001 |
| UXP2-012 | Low | A fake-harness run shows harness "Generic" |
| UXP2-013 | Low | The first keeper's last tick says "Not reported" with no explanation |
| UXP2-014 | Low | Bootstrap on Compose says to set credentials "in garrison-harness-credentials", a Kubernetes secret name |
| UXP2-015 | Low | DOCKER.md's healthy-stack sample and `update.sh`'s summary leave out the observability services that start by default |
| UXP2-016 | Low | Nothing prompts the administrator to change the default password the docs say to change |
| UXP2-017 | Low | The Run an agent tour ends beside the Trail tab without opening it |
| UXP2-018 | Low | Learn diagram labels read "one.. Opens", and copied text runs words together |
| UXP2-019 | Low | The dashboard opened light on a browser that prefers dark (Question) |

## Persona journeys (LP6.2)

The designer, operator, restricted viewer, and careless user journeys ran in their own tenant, `journeys`, on the same stack. The coverage matrix and 29 findings (UXP2-101 to UXP2-129: 2 High, 11 Medium, 16 Low) are in [ux-pass-2-findings-journeys.md](ux-pass-2-findings-journeys.md). The first-time evaluator journey is above.

## Whole-dashboard recheck (LP6.3)

`seed.mjs` filled the `default` tenant (15 of 15 steps) and `capture.mjs` took 3,999 shots of 6,648 cells, the rest skipped with reasons and none failed. The recheck lists the UX pass 1 fixes that held and 18 findings (UXP2-201 to UXP2-218: 5 Medium, 13 Low), eight of them partial regressions of UXP1 fixes, in [ux-pass-2-recheck.md](ux-pass-2-recheck.md).

## Triage (LP6.4)

On 2026-11-28 the user decided to fix all 75 findings (4 High, 24 Medium, 47 Low) before release, and left the six findings that are product questions to the coordinator's judgment. Nothing is deferred or declined. The answers to the six:

| Finding | Decision | Why |
|---|---|---|
| UXP2-019 | With no saved choice, the dashboard follows the browser's `prefers-color-scheme`. A choice the person makes still wins. | The person already told the browser what they want; light is only right when they have not. |
| UXP2-108 | New keeper stays available on a position that has one, labelled Add another keeper, with the existing keepers listed above it. | An agent may hold several mandates, so hiding the action would remove a real capability; the label stops it reading as a duplicate. |
| UXP2-115 | A unit needs attention when one of its runs failed or timed out in the last hour, as well as for open escalations and spent budgets. | The board is where an operator looks first; a timeout that just happened is exactly what they need to see. |
| UXP2-116 | The Reply node keeps its own status, and the trail summary and the node both say when work it started failed further along. | The reply did succeed; hiding that would be wrong, but so is letting it read as the outcome of the request. |
| UXP2-124 | A tour remembers its step for the person, and the next visit offers to resume it or start over. | Closing a tab by accident should not cost the walk; offering, not forcing, keeps a deliberate close respected. |
| UXP2-K06 | Test whether minikube's network plugin blocks traffic outside an allowlist, and make `KUBERNETES.md` say what was observed. | The doc and the worker disagree, and only a test settles which one is right. |

The fixes are grouped by area, each recorded with before and after evidence in a `ux-pass-2-fixes-<area>.md` file next to this one.

## Instance left running

The stack is **still running** on purpose. Later LP6 journeys and the LP6.3 capture run use it.

| | |
|---|---|
| Dashboard | http://127.0.0.1:8080 |
| REST and A2A | http://127.0.0.1:8700 |
| MCP | http://127.0.0.1:8701/mcp |
| Grafana, Prometheus, Loki, Tempo | http://127.0.0.1:3000, :9090, :3100, :3200 |
| Sign-in | tenant `default`, `admin@garrison`, password `password` (unchanged) |
| Administrator API key, Grafana password | `GARRISON_ADMIN_API_KEY` and `GARRISON_GRAFANA_PASSWORD` in the worktree's `docker/.env` |
| Compose project | `garrison-usertest` |

State on the instance: the bootstrap sample agents (`claude-helper`, `codex-coder`, `mux-helper`, no deployments), the seeded `agent-architect`, `echo-agent` with deployment `echo-agent-default` (fake harness), the keeper `first-keeper` (Active, every 15 minutes, so it keeps adding Keeper tick runs), and the first run `run_mx16gug7_9hpq4Z0q4HNaUDpyFTO`. No password, setting, or secret was changed.

To tear it down from the worktree's `docker/` directory:

```bash
COMPOSE_PROJECT_NAME=garrison-usertest docker compose -f compose.yaml --profile observability down -v
```

That command is safe because it targets only the `garrison-usertest` project and its nine `garrison-usertest_*` volumes. A volume named plain `garrison-usertest` (no underscore) also exists on the host. It is not part of this Compose project and is most likely the minikube half's profile volume, so leave it to that half. Never run `down -v` without the project name from this directory, since `compose.yaml` names the project `garrison` and that would remove the user's own volumes.
