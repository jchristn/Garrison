# UX pass 2

Simulated users on a fresh instance, phase LP6 in `archive/LEARNABILITY_PLAN.md`. The pass follows `~/Code/Agents/requirements/SIMULATED_USER_TESTING.md`: stand the product up from the docs as written, use it as a particular person would, record what goes wrong with evidence, and change nothing. This file holds the Docker Compose half of LP6.1 and the first-time evaluator journey from LP6.2. The minikube half is in [ux-pass-2-minikube.md](ux-pass-2-minikube.md). Findings are numbered `UXP2-nnn` and listed in [ux-pass-2-findings-compose.md](ux-pass-2-findings-compose.md).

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

## Fix and verify (LP6.5)

Every one of the 75 findings was fixed on its own branch, recorded in one of six fix records next to this file, and merged into `feature/autonomous-agents`. This pass reran each finding's original steps on a freshly stood-up instance built from the merged branch, at the viewport, theme, and locale the finding names, and changed no product code. A finding counts as Verified only when the steps that reproduced it no longer do.

### Instance

| | |
|---|---|
| Commit | `c52a3d56` on `feature/autonomous-agents` (the worktree was reset from `main` to it before anything ran). Working tree clean apart from the verification images and this section |
| Stack | A fresh Docker Compose project `garrison-usertest` built from `c52a3d56`, started at 03:52Z on 2026-11-29 with new volumes. Server image `sha256:a9c7f993e38d`, worker `sha256:773e3fe0e550`, dashboard `sha256:9ba1b8bc0abf`, `postgres:17`, the observability services as in Environment above |
| Health | `{"status":"healthy","version":"0.3.0","database":"ok","schemaVersion":65,"backplane":"PostgresNotify"}`, both workers and the bootstrap Job as expected (bootstrap `Exited (0)`) |
| Ports | Dashboard http://127.0.0.1:8080, REST 8700, MCP 8701/mcp |
| Browser | Playwright 1.64.0 Chromium, one browser per script, 1366x768 light English unless a row says otherwise |
| Order | The first-run findings (UXP2-002, 003, 016, 019) were checked at the very first sign-in, before anything else touched the tenant. Then the setup wizard was walked as a first-time evaluator (sample agent, `first-keeper`, Run it), then `dashboard/tests/audit/seed.mjs --no-start --no-build --no-vite --rest-port 8700 --mcp-port 8701` filled `default` (15 of 15 steps, 46 s), then the recheck findings. The journey findings ran in a new tenant `journeys`, created from Access, Tenants as in LP6.2, with `designer@journeys` (Editor), `operator@journeys` (AgentOperator), `viewer@journeys` (Viewer), and `support@journeys` (a custom `SupportViewer` role built in the new role permissions panel) |
| Minikube | Not run. UXP2-K01, K02, K03, K06, and K09 need a cluster; they were checked by reading the scripts and docs and by dry runs that need none, and the live run on the `garrison-usertest` minikube profile is in [ux-pass-2-fixes-ops.md](ux-pass-2-fixes-ops.md) |

Verification images are `ux-pass-2/verify-UXP2-<id>.png`, one per finding with a visible result. Findings whose result is terminal output or document text have none.

### Results

| Finding | Fix record | Status | Evidence |
|---|---|---|---|
| UXP2-001 | ops | Verified | Dry run of `env-secrets.sh` in this worktree with no `.env`: `COMPOSE_PROJECT_NAME=uxp2-verify-throwaway` generated all ten values, exit 0; with no project name (project `garrison`, whose volumes exist) it named the earlier stack's volumes and offered the three choices, exit 1. `.env` removed after each. `DOCKER.md` line 204 says what a second project name supports. No `up` was run |
| UXP2-002 | learning | Verified | Fresh profile, first sign-in to the fresh stack (3 bootstrap samples and the architect): the wizard opened by itself on Home; a reload did not open it again (`garrison_setup_offered:default:<user>` saved). Home shows "No agents of your own yet" with Run setup. The sidebar footer keeps Setup wizard, Guided tour, and Learn as labelled buttons at 1366x720 (and on two rows in German). `verify-UXP2-002.png` |
| UXP2-003 | learning | Verified | Welcome reads "Besides the agent architect, this tenant has 3 sample agents that came with the install, and none of your own yet." Home's Agents card reads 4. `verify-UXP2-003.png` |
| UXP2-004 | ops | Verified | `README.md` "Your first run" (line 235), `DOCKER.md` "Your first run in the dashboard" (line 135), and `QUICKSTART.md` line 16 send a newcomer to the setup wizard, the sample agent, its Trail tab, Learn, and the Run an agent tour. `update.sh` ends with the same hint. Text only |
| UXP2-005 | access | Partly verified | Connections lists the ten built-in connections, Origin Built-in, after a fake-harness run (`verify-UXP2-005.png`), and the Run an agent tour's step 1 lands on that list. Left: the setup wizard's Agent Studio step still offers an empty Connection list with "Configure a saved connection first." (its select has only "Choose a connection"); the access record handed that part to the wizard owner and no record fixed it |
| UXP2-006 | trail | Verified | Clicking Trail gave `...?tab=trail`; selecting a List row gave `...?tab=trail&step=usr_...`; that URL in a fresh context opened Trail with the drawer; the URL with only `?step=` opened Trail too. `verify-UXP2-006.png` |
| UXP2-007 | trail | Verified | First run's Graph at 1366x768: nodes 176x65 px with 12 px text at `scale(1)`; five wheel turns over the canvas left the view at `scale(1)` and scrolled the page (490 to 632). The line above the canvas explains Ctrl or Command. `verify-UXP2-007.png` |
| UXP2-008 | trail | Verified | After one click on Trail the tab bar sits at y 80 and the three steps at y 354 to 518, all on the first screen; "This run started nothing else" is a caption under the steps. `verify-UXP2-008.png` |
| UXP2-009 | learning | Verified | Wizard step 2 is titled Secret and says the key is saved on Configuration > Secrets and that Access > Credentials holds access keys for scripts. Learn's glossary has "Credential (access key)" and "Secret". `verify-UXP2-009.png` |
| UXP2-010 | trail | Verified | First run: Run time "140 ms running, 499 ms in all", Timing row "(499 ms in all, $0.0001)", trail summary "Start to finish 401 ms", run step "Succeeded · 170 ms" (the step's own span, with the drawer tooltip). Each says what it spans. `verify-UXP2-010.png` |
| UXP2-011 | trail | Verified | Wizard keeper step: "It uses the fake harness, so it spends no money: the $0.0001 each run shows is a stand-in cost the fake harness reports, so cost tracking and budgets have something to count." `verify-UXP2-011.png` |
| UXP2-012 | trail | Verified | Run page Harness reads "builtin/fake Generic"; the Runs Harness filter offers "Generic (fake harness and custom connections)". `verify-UXP2-012.png` |
| UXP2-013 | autonomy | Verified | `first-keeper` row: hovering Not reported shows "The tick's run ended without calling garrison_keeper_complete_tick ... the fake harness does not unless its script calls the tool." Keeper detail explains it under the field. The sample keeper still reports nothing, as the record says. `verify-UXP2-013.png` |
| UXP2-014 | ops | Verified | `docker logs garrison-bootstrap` on this stack: "set CLAUDE_CODE_OAUTH_TOKEN or ANTHROPIC_API_KEY in docker/.env" (and `CODEX_AUTH_JSON_FILE`, `MUX_BASE_URL` likewise). Text only |
| UXP2-015 | ops | Verified | `DOCKER.md` lines 100 to 124 list eleven containers and explain Alloy and Grafana; `docker ps -a` for project `garrison-usertest` lists the same eleven. `update.sh` prints Grafana (with the password hint), Prometheus, Loki, and Tempo whenever Grafana runs. Text only |
| UXP2-016 | access | Verified | First sign-in: Home shows "Change the default password. You signed in with the password the documentation publishes ..." with Not now and Change password. `verify-UXP2-016.png` |
| UXP2-017 | learning | Verified | Run an agent tour: step 6 opens `...?tab=trail` with Trail selected and says "This run's trail is open below"; after Done, Trail is still selected. `verify-UXP2-017.png` |
| UXP2-018 | learning | Verified | Accessible name "Credential. An access key owned by a user. Callers and worker nodes sign in with one. Opens Credentials."; no `aria-label` on Learn contains "..". Selecting the box's description gives "An access key owned by a user. Callers and worker nodes sign in with one." `verify-UXP2-018.png` (selection shown) |
| UXP2-019 | learning | Verified | Fresh dark-preferring profile with nothing saved: sign-in and Home render dark (body `rgb(11, 18, 32)`); a light-preferring profile renders light; on the dark profile, choosing light and reloading stays light (`garrison_theme=light`). `verify-UXP2-019.png` |
| UXP2-K01 | ops | Not checkable here | Needs minikube. Read `deploy-minikube.sh`: the dashboard image is built from a staged context. A dry run of `stage_dashboard_context` (no cluster) staged `dashboard/`, `app-ui/`, and `sdk/js/` with `Dockerfile.dockerignore` as `.dockerignore` (re-includes `sdk/js`). The live build is in the ops record |
| UXP2-K02 | ops | Not checkable here | Needs minikube. `build_image` was run with a stubbed `minikube`: a build log with `failed to solve` while exiting 0 stopped with "the build of jchristn77/garrison-dashboard:v0.3.0 failed ... nothing was applied", exit 1; an image missing from `image ls` stopped too; a clean build passed |
| UXP2-K03 | ops | Not checkable here | Needs minikube. Script header and `KUBERNETES.md` line 73 document `MINIKUBE_PROFILE` and the context switch; every call goes through `mk` with `-p`; the closing line prints `minikube -p <profile> stop`. `bash -n` passes |
| UXP2-K04 | learning | Partly verified | The rule was verified live on Compose (UXP2-002: three bootstrap samples count as built in). `smoke-echo` is in `BUILT_IN_AGENT_NAMES`; the five-agent Kubernetes case was not run here |
| UXP2-K05 | ops | Verified | `QUICKSTART.md` lines 38 and 39 are two commented-out alternatives (Compose, Kubernetes or source), so nothing runs by default. Text only |
| UXP2-K06 | ops | Not checkable here | Needs a minikube cluster. `KUBERNETES.md` line 368 now states the November 2026 observation (kindnet enforces egress policy, `ipBlock` and ports), that older kindnet did not, and that the worker's canary decides. The probe is in the ops record |
| UXP2-K07 | trail | Partly verified | Process run: an Executor field reads Process, and the trusted-only note is an info banner (`info-banner`). `verify-UXP2-K07.png`. Left: a KubernetesJob run was not seen (no cluster) |
| UXP2-K08 | trail | Partly verified | Same labelled durations as UXP2-010 on a Process run. Left: a pod-per-run run's "in all" figure was not seen (no cluster) |
| UXP2-K09 | ops | Not checkable here | Needs minikube. The script tries the NodePort with `curl -m 5` and prints the `port-forward.sh` command and port variables when it does not answer (lines 81 to 85). The live run is in the ops record |
| UXP2-101 | access | Verified | As `designer@journeys` (Editor) in the new tenant, Add deployment, Harness lists all ten built-ins labelled "(built-in)"; choosing `builtin/fake` shows the built-in note; `uptime-keeper-fake` saved. Connections lists 10 built-ins (Origin Built-in) and Add connection offers every type. `verify-UXP2-101.png` |
| UXP2-102 | designer | Verified | `latency` unit, Keepers, New keeper: notice "latency-keeper has no deployment yet ... Make one with New deployment"; Cancel and reopen kept name and objective ("This form holds what you typed last time. Start over"); New deployment opened with the agent filled in, saved `latency-keeper-fake`, and returned to the keeper form with it chosen and the notice gone. `verify-UXP2-102.png` |
| UXP2-103 | designer | Verified | Three agents made with New agent on a fresh organization appeared in the palette and in the Lead agent suggestions (datalist of 3) with no reload. `verify-UXP2-103.png` |
| UXP2-104 | autonomy | Verified | Rules tab, Add rule: Eval gate select and Gate score (disabled until a set is chosen) with the hold-back explanation. A gated rule was not saved: `journeys` has no eval set to pick. `verify-UXP2-104.png` |
| UXP2-105 | designer | Verified | New Blank organization at 1366x768: window scroll 0, Design tab bar at y 80, canvas top at y 284. `verify-UXP2-105.png` |
| UXP2-106 | designer | Partly verified | Chips no longer count up for long: after each tick on a 1-minute keeper they went "Next wake in 9 seconds" to "Next wake in 58 seconds" with no reload (4 ticks in a row). Left: from 04:15:58Z the chips stayed on "Waking now" for over 3 minutes while ticks ran at 04:16:47, 04:17:54, and 04:19:01 (the re-read is limited to once per 5 minutes), and the card briefly read "Next wake 5 seconds ago" before its 30 second refresh. `verify-UXP2-106.png` |
| UXP2-107 | designer | Verified | Publish changes listed "Lead keeper latency-watch"; dialog text contains no `mdt_`. `verify-UXP2-107.png` |
| UXP2-108 | designer | Verified | On a position with `latency-watch` attached the action reads Add another keeper, and the tab hint says a position carries one keeper at a time and an agent may have more. Saving a second keeper was not exercised. `verify-UXP2-108.png` |
| UXP2-109 | designer | Verified | Build a team step 1: "Each box is a unit, with its lead and members. A solid line runs down from a unit to each unit that reports to it. Dotted lines are peer lines". ORGANIZATIONS.md line 81 says the same. `verify-UXP2-109.png` |
| UXP2-110 | access | Verified | With one Failed and one TimedOut run, Home as `operator@journeys` reads "FAILED 2, Last 24 hours, 1 timed out", matching Recent failures. `verify-UXP2-110.png` |
| UXP2-111 | access | Verified | As `admin@garrison` switched to `journeys`, invoking `intake-agent` woke `triage-agent` (Message run Succeeded) and then `fixer-agent`; Messages shows both urgent messages Delivered. `verify-UXP2-111.png` |
| UXP2-112 | ops | Verified | `fixer-agent` on `builtin/fake` with `exitCode: "3"`: run `run_mx1bpgcc_0eYeJI8mftey3PwPddO` Failed, outcome HarnessFailed, exit 3, "Harness exited with code 3". `verify-UXP2-112.png` |
| UXP2-113 | designer | Verified | Chain origin trail, `intake` step drawer: unit link `?tab=design&unit=oun_...`; loading it opened `support-desk-org` with `intake` selected. `verify-UXP2-113.png` |
| UXP2-114 | autonomy | Verified | The step drawer has Freeze unit, which opens "Freeze Organization unit intake?". Freeze something offers Organization unit and Organization. The board lists a unit with a failed run with Freeze unit. `verify-UXP2-114.png` |
| UXP2-115 | autonomy | Verified | After one Failed run of `support-investigator` (a deployment on `builtin/fake` with `exitCode: "3"`, made for this check and then deactivated), the `support-desk-org` board read Needs attention (2) with "1 unit with a failed run: investigation, 1 run failed or timed out in the last hour", Open the newest, Freeze unit, and a FAILED RUNS (1 H) column. `verify-UXP2-115.png` |
| UXP2-116 | trail | Verified | Fan-out parent trail: "Reply to admin@garrison, Succeeded · 2 later steps failed", and Failures 2 "after the reply succeeded". `verify-UXP2-116.png` |
| UXP2-117 | trail | Verified | Fan-out trail at 1366x768: tab bar 81 to 118, summary at 197, canvas 298 to 730; after scrolling the canvas to its end the lane names (Caller, research-lead, research-member, research-flaky) stay at the canvas top and nothing covers the summary. `verify-UXP2-117.png` |
| UXP2-118 | access | Verified | Access, Roles: Add role `SupportViewer` opened its permissions panel ("This role grants nothing yet"); `read-runs-agents-orgs` (made on the Permissions tab) added from the panel and listed as Permit Read on Run, Agent, Organization; REST `role-permissions` shows the mapping. `verify-UXP2-118.png` |
| UXP2-119 | designer | Verified | As `viewer@journeys` the Design tab opens with "You can look at this design but not change it. You may not do this. It needs Update on Organization."; the palette hint reads "The tenant's agents, each with the unit it already sits in." `verify-UXP2-119.png` |
| UXP2-120 | access | Partly verified | As `support@journeys` (SupportViewer) Retry run is disabled, tooltip "You may not do this. It needs Create on Run."; the deployment is plain text, not a link. Left (as the fix record says): the hidden message step's drawer still reads "You do not have permission to read this Message" without naming Read on AgentMessage. `verify-UXP2-120.png` |
| UXP2-121 | designer | Verified | Fit view tooltip: "Zoom and pan so every unit of the organization is visible." `verify-UXP2-121.png` |
| UXP2-122 | access | Verified | Add unit led by `reliability-lead`: "Adding the unit did not go through. An agent leads at most one unit of an organization; reliability-lead already leads reliability." Second root: "... An organization has one root unit; reliability and root2 have no parent." Each rule stated once. `verify-UXP2-122.png` |
| UXP2-123 | designer | Verified | Remove unit `uptime` (lead keeper `uptime-watch` Active): dialog says "from the working tree of organization site-reliability ... Nothing changes live until you publish", lists `uptime-watch Active`, warns it keeps waking outside budgets, freezes, and chain of command, with "Pause the active keeper too" checked. Confirming paused it (REST status Paused). `verify-UXP2-123.png` |
| UXP2-124 | learning | Verified | Build a team to step 3, page closed, new page on Home offered "Continue the Build a team tour? You left it at step 3 of 5."; Resume reopened step 3 Keepers. `verify-UXP2-124.png` |
| UXP2-125 | designer | Verified | `latency` on Budget tab, 1.5 typed in Day; at 390x844 the list said "The unsaved budget for latency is kept." (scrollWidth 390); back at 1366x768 `latency` selected on Budget with 1.5 in Day. `verify-UXP2-125.png` |
| UXP2-126 | access | Verified | Home as Editor: "You may not list worker nodes: that needs Read on Node. The card above counts 2 of 2 ready." and the same for control-plane replicas. `verify-UXP2-126.png` |
| UXP2-127 | access | Verified | Top bar as `designer@journeys` reads "Tenant journeys" at 1366, and "journeys" at 390. `verify-UXP2-127.png` |
| UXP2-128 | access | Verified | Created `journeys` on Access, Tenants; switcher went from [Default] to [journeys, Default] with no reload. `verify-UXP2-128.png` (the select is native, so the image shows the table) |
| UXP2-129 | access | Verified | Create permission lists "Model price" and "Usage quota" in Title Case. `verify-UXP2-129.png` |
| UXP2-201 | trail | Verified | Runs list table width equals its frame at 1280x800 en, de, ja (986 of 986) and 1366x768 en, de (1072 of 1072), on the default list and `?kind=Eval`. `verify-UXP2-201.png` |
| UXP2-202 | autonomy | Verified | Callers read "Eval run docs-helper-checks v1" (link to `/dashboard/eval-runs/evr_...`) and "Keeper dependency-watch" (link to the keeper); no `eval:` or `keeper:` string on the page. `verify-UXP2-202.png` |
| UXP2-203 | access | Verified | Settings: "File settings come from /etc/garrison/garrison.json, which this server may not write. To change one, edit docker/server/garrison.json and restart the server." No ConfigMap text anywhere. `verify-UXP2-203.png` |
| UXP2-204 | ops | Verified | About lists REST `http://127.0.0.1:8700`, MCP `http://127.0.0.1:8701/mcp`, A2A and OpenAPI on 8700; `garrison-server:8701` does not appear. `verify-UXP2-204.png` |
| UXP2-205 | autonomy | Verified | Seeded canary: "Step 1 progress. Waiting for more candidate runs to finish in this step", finished runs 0 of 20, time in step 3 of 10 minutes, error rate with its limit, eval gate, each marked Not yet or Met. `verify-UXP2-205.png` |
| UXP2-206 | autonomy | Verified | Memory (off on Compose) warns and names `GARRISON_AGENT_MEMORY_ENABLE=true`, `GARRISON_AGENT_MEMORY_ROOT`, and `compose.agent-memory.yaml`; the empty state reads "Agent memory is off". `verify-UXP2-206.png` |
| UXP2-207 | autonomy | Verified | Placeholders: Escalations "Search questions", Messages "Search subjects", Reports "Search titles", Runs "Agent or caller"; Eval runs, Canary releases, Shadow trials, Users, Credentials, and Audit have no search box. `verify-UXP2-207.png` |
| UXP2-208 | designer | Verified | `site-reliability-org` Design tab at 1366x768: five keeper chips ("Next wake in 26 minutes", "Next wake tomorrow", ...) and none cut (scroll width equals client width). `verify-UXP2-208.png` |
| UXP2-209 | learning | Verified | Gaps between filter controls are 8 px everywhere on Runs, Escalations, Reports, and Messages at 1366 and 1280; each select fills its filter. `verify-UXP2-209.png` |
| UXP2-210 | trail | Verified | Chain origin Graph at 768x1024: zoom 0.84, Request node at x 44 to 191 of a 684 px canvas. `verify-UXP2-210.png` |
| UXP2-211 | learning | Verified | Organization and keeper detail at 1366 and 1280: all actions, Delete included, on one row; "Back to organizations" and "Back to keepers" above the title. `verify-UXP2-211.png` (1280) |
| UXP2-212 | learning | Verified | Analytics at 390x844 en light and de dark: the refresh button sits right of the range group (range wraps inside its group). `verify-UXP2-212.png` |
| UXP2-213 | learning | Verified | Analytics, de, Last day: charts drawn small with "Alle Daten in diesem Zeitraum liegen zwischen ... daher ist das Diagramm klein gezeichnet"; on Last hour the note is gone. `verify-UXP2-213.png` |
| UXP2-214 | designer | Verified | `?tab=design` at 1366x768: tab bar at y 80, canvas top at y 323, window not scrolled. `verify-UXP2-214.png` |
| UXP2-215 | trail | Verified | No hyphenated slug on two lines on Runs (1366 en), Escalations (1280 en), or Keepers (390 de); run kind labels are 20 px tall (one line). `verify-UXP2-215.png` |
| UXP2-216 | trail | Verified | Seeded failed invoke's trail: Failures 1. `verify-UXP2-216.png` |
| UXP2-217 | autonomy | Verified | Board and Performance both show the same organization list as links, no select and no Open board button. `verify-UXP2-217.png` |
| UXP2-218 | trail | Verified | German, no heading extends past its cell on Conversations and Canary releases at 768x1024 or on Nodes and Conversations at 390x844. `verify-UXP2-218.png` |

The fix record column names `ux-pass-2-fixes-<area>.md`.

### Counts

| Status | Findings |
|---|---|
| Verified | 64 |
| Partly verified | 6: UXP2-005, 106, 120, K04, K07, K08 |
| Not fixed | 0 |
| Not checkable here | 5: UXP2-K01, K02, K03, K06, K09 (need a minikube cluster) |

What is left on the six partly verified findings:

- **UXP2-005:** the setup wizard's Agent Studio step still offers an empty Connection list with "Configure a saved connection first." The Connections page and the tour are fixed.
- **UXP2-106:** after a tick the chips can sit on "Waking now" for minutes, because the keeper list is read again at most every 5 minutes, and a card briefly read "Next wake 5 seconds ago" before its 30 second refresh.
- **UXP2-120:** the hidden message step's drawer still does not name Read on AgentMessage (the fix record says so too).
- **UXP2-K04, K07, K08:** the Compose half is verified; the Kubernetes half (the smoke agent's wizard offer, a KubernetesJob run's Executor field and its "in all" time) needs a cluster.

### Noticed during verification

These are new and are not filed as UXP2 ids.

- **The Run an agent tour opens a keeper tick, not the evaluator's run.** Right after the wizard, step 5 opened `run_mx1b4ion_...`, a Keeper run of `first-keeper` made 34 seconds after the wizard's own run `run_mx1b3s4w_...`, because the tour picks the newest run and the wizard's keeper ticks at once. The tour's text still fits, but it is not the run the evaluator just made.
- **Add deployment hint:** on the Harness step, before a connection is chosen, the hint under the field still reads "Configure a saved connection first." while the same list holds the ten built-in connections. It goes once one is chosen.
- **Duplicate toast:** after Remove unit with "Pause the active keeper too", "Paused uptime-watch, the keeper in uptime." appeared twice.
- **Two wake texts side by side:** just after a 1-minute keeper was saved, the unit card said "Next wake just now" while the Keepers panel beside it said "Waking now" (`verify-UXP2-108.png`).
- **Role chip:** for the Editor the top bar's role chip reads "User", where the administrator's reads "System admin". Not wrong, but it does not name the role.

### Definition of Done

Checked against the Definition of Done in `SIMULATED_USER_TESTING.md`, for UX pass 2 as a whole.

| Item | State |
|---|---|
| Stood up from a clean state through every documented installation path, deviations recorded | Done in LP6.1: Compose (above) and minikube ([ux-pass-2-minikube.md](ux-pass-2-minikube.md)), deviations recorded. This verification stood up Compose again from `c52a3d56`; minikube was rerun by the ops fix (its record) and not again here |
| Environment recorded | Yes, above and in the Instance table of this section |
| Coverage matrix, every item covered or given a reason | Yes: [ux-pass-2-findings-journeys.md](ux-pass-2-findings-journeys.md) and [ux-pass-2-recheck.md](ux-pass-2-recheck.md) |
| Core journeys end to end by each relevant user, restricted users included | Yes in LP6.2; the journeys that pass through the changed code (first run, designer, operator, restricted viewer, careless user) were walked again here in `default` and `journeys` |
| Input, output, and behavior probes | Yes in LP6.2 and LP6.3 |
| Every documentation example and the Postman collection run as written | Partly. The first-run docs, `DOCKER.md` health commands, the quick start's sign-in block, and the changed scripts were run or dry-run; the Postman collection was not run in UX pass 2 |
| Every finding has id, severity, category, surface, user, oracle, steps, expected and actual, evidence | Yes, in the three findings files |
| User shown a summary and asked, decisions recorded | Yes: Triage (LP6.4) above. All 75 were addressed |
| Nothing fixed without approval, every approved fix verified on a fresh instance | Yes for 64. Six are partly verified and five need a cluster, listed above |
| Instance torn down, or the report says what was left and why | Left running on purpose for the coordinator, who tears it down (next section) |

### State left on the instance

The `garrison-usertest` stack is still running. Tenant `default` holds the bootstrap samples, the wizard's `echo-agent` and `first-keeper` (Active, every 15 minutes), the `seed.mjs` data, and a deactivated deployment `support-investigator-failing` (`builtin/fake`, `exitCode: "3"`) with its one Failed run, made for UXP2-115. Tenant `journeys` holds the four users (password `Journeys-pass-1`), the `SupportViewer` role with `read-runs-agents-orgs`, organizations `site-reliability` (working tree has `uptime` removed, unpublished) and `incident-desk`, their agents and deployments, the `autonomy-script` profile, and keepers `latency-watch` and `uptime-watch`, both Paused. The teardown command under "Instance left running" above removes all of it.
