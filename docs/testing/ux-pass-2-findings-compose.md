# UX pass 2: Compose stand-up and first-time evaluator findings (LP6.1, LP6.2)

Findings from the Docker Compose half of LP6.1 and the first-time evaluator journey. [UX_PASS_2.md](UX_PASS_2.md) has the environment, the timeline, and the journey. Nothing was fixed during the pass. Each finding waits for a decision in LP6.4.

Severity:

- **High:** a user gets stuck or is misled.
- **Medium:** confusing, but the user recovers.
- **Low:** wording or polish.

Unless a finding says otherwise, the viewport is 1366x768, the theme is light, the language is English, and the persona is the **first-time evaluator**: someone who knows only the README and wants to see Garrison work in fifteen minutes. Screenshots are under [`ux-pass-2/`](ux-pass-2/). Each finding names its oracle (what says the behavior is wrong) and its category (Defect, Documentation, Friction, Gap, or Question), as `SIMULATED_USER_TESTING.md` asks.

## Medium

### UXP2-001 (Medium): `update.sh` refuses a clean checkout whenever any `garrison_*` volume exists, and its suggested fix is a factory reset

- **Route or doc:** `docker/update.sh` and `docker/env-secrets.sh` (lines 45 to 46, 63 to 64); `docs/DOCKER.md` lines 20 and 38 to 40; `README.md` line 202.
- **Persona:** first-time evaluator who has run Garrison on this machine before, or who uses a Compose project name.
- **Viewport, theme:** terminal.
- **Category, oracle:** Defect. Oracle: Compose's own project scoping, and DOCKER.md line 20 ("creates `.env` ... then appends a random value for each of these that is missing").
- **Steps:** on a clean checkout with no `docker/.env`, `export COMPOSE_PROJECT_NAME=garrison-usertest; cd docker; ./update.sh`. The host has volumes from another stack named `garrison_garrison-postgres-data` and `garrison_garrison-grafana-data`.
- **Expected:** the project `garrison-usertest` has no volumes, so `env-secrets.sh` generates every key and password and the build starts.
- **Actual:** `env-secrets.sh` checks for volumes with the hard-coded prefix `garrison_`, finds the other project's, and stops before the build:

  ```text
  These values are missing from .../docker/.env, and existing data depends on them, so they were not generated:
    GARRISON_DB_PASSWORD: the password the Postgres volume was created with (stacks created before keys were required used: garrison)
    GARRISON_MASTER_KEY: ...
    ...
  Add them to .../docker/.env and run this again, or run factory/reset.sh to delete all data and start over with new values.
  exit 1
  ```

  It had already written a partial `.env` (with `GARRISON_AUTH_SIGNING_KEY` and `GARRISON_ADMIN_API_KEY` but no database password). The two ways out it offers are both wrong for this person. Copying values from another stack's `.env` binds the new stack to the old one's secrets. `factory/reset.sh` honors the project name, so in this case it would only delete the empty `garrison-usertest` project, but someone who unsets the project name to follow the message would delete their other stack's data. The same thing happens to an evaluator with no project name who cloned the repository a second time: the message tells them to add values they never had to a `.env` they just created.
- **Workaround used:** `./env-secrets.sh --fresh`, then `./update.sh`. `--fresh` is described only in the script's header comment.
- **Evidence:** first `update.sh` output in the timeline (UX_PASS_2.md, 01:40:18); `docker volume ls` showed the `garrison_*` volumes from the user's stopped stack.
- **Suggestion:** derive the prefix from the resolved project name (`docker compose config --format json | jq -r .name`), and when `.env` was created in this same run, say that the volumes belong to an earlier stack rather than to this one. DOCKER.md line 186 should also say plainly whether a second project name is supported, since the fixed `container_name`s mean it is not.

### UXP2-002 (Medium): the setup wizard never opens by itself on Compose, and its only entry is an unlabeled icon

- **Route or doc:** Home (`/dashboard/home`) after the first sign-in; the sidebar footer.
- **Persona:** first-time evaluator.
- **Category, oracle:** Friction. Oracle: LP6.2's evaluator journey (wizard first), and the wizard's own welcome text, which is written for a new tenant.
- **Steps:** stand up the stack with `./update.sh`, sign in for the first time in a fresh browser profile, wait on Home.
- **Expected:** a brand-new install offers the setup wizard, since that is the dashboard's first-run path to a working agent with no credentials.
- **Actual:** Home appears with no wizard. The dashboard offers the wizard only when the tenant has no agents besides `agent-architect` (`dashboard/src/components/Dashboard.jsx` lines 192 to 204), and the Compose and Kubernetes bootstrap always creates `claude-helper`, `codex-coder`, and `mux-helper`. So on the two documented install paths the wizard is never offered. The only ways in are three icon-only buttons at the bottom of the sidebar (pencil, question mark, page) with screen-reader labels "Setup wizard", "Guided tour", and "Learn". Their tooltips are good, but nothing on Home points at them. The Home "Common tasks" list (Invoke an agent, Add an agent, Apply a manifest, ...) does not mention them either. A first-timer who clicks Invoke an agent finds three sample agents with no deployment that cannot run.
- **Evidence:** `02-first-screen-after-signin.png` (no dialog; on the next visit the driver waited 4 s on Home and logged `dialogs open after 4s on Home: 0`), `16-sidebar-footer-hover-learn.png`.
- **Suggestion:** treat "only bootstrap samples and the architect" as empty, or offer the wizard once per user on first sign-in. Add "Set up Garrison" and "Learn" to Common tasks on Home.

### UXP2-004 (Medium): no doc sends a first-timer to the setup wizard, the Learn page, or the tours

- **Route or doc:** `README.md` lines 190 to 248 (Getting started, Your first agents), `docs/DOCKER.md` line 126, `docs/QUICKSTART.md` lines 1 to 45.
- **Persona:** first-time evaluator.
- **Category, oracle:** Documentation. Oracle: LP6.2's evaluator journey, and `SIMULATED_USER_TESTING.md`'s first-run question "Is it clear what to do next?"
- **Expected:** after "open http://127.0.0.1:8080 and sign in", the docs say what to do in the dashboard first: open the setup wizard (or Learn), run the sample agent, open its Trail.
- **Actual:** README line 205 says to sign in and change the password, then sends the reader to DOCKER.md. DOCKER.md line 126 says Invoke runs "sample agents that have a configured deployment and usable provider credentials", which on a no-credentials stack is none of them. The next doc, QUICKSTART.md, starts with storing Claude and Codex credentials over `curl` and budgets fifteen minutes "once the stack is up". The setup wizard appears in the docs only in passing (README line 41 mentions it creating an architect; ARCHITECT.md, ORGANIZATIONS.md, I18N.md). The "Run an agent" tour is in no doc. Learn appears in README line 106 and `docs/README.md` line 19, and neither says it is a good first stop.
- **Evidence:** `grep -rn -i "setup wizard" README.md docs/*.md` returns no first-run instruction; `grep -rn "Run an agent" docs/*.md` finds only QUICKSTART's "Run an agent isolated (Kubernetes)".
- **Suggestion:** add three lines after the sign-in sentence in README and DOCKER.md: open the setup wizard from the sidebar, apply the sample agent, run it, and open its Trail tab; Learn explains what you just saw.

### UXP2-005 (Medium): Connections says "No connections yet" right after a fake-harness run succeeded

- **Route or doc:** Connections (`/dashboard/connections`); setup wizard step 3 (Agent Studio); Run an agent tour step 1.
- **Persona:** first-time evaluator.
- **Category, oracle:** Friction. Oracle: the product contradicts itself. The page's own note says "Built-in connections are read-only. Clone one to change it", the run page shows the run used harness `builtin/fake`, and the tour says a connection is what "every deployment can use".
- **Steps:** complete the setup wizard with the sample agent and Run it. Then take the Run an agent tour, or open Connections.
- **Expected:** the built-in connections, at least the fake harness the sample used, are listed, or the empty state says that built-in connections exist and where to see them.
- **Actual:** the list shows "No connections yet. A connection tells Garrison which harness or model endpoint runs an agent ... Add one, then choose it for an architect or a deployment." Step 1 of the Run an agent tour lands on that empty page and explains that a connection is what runs an agent, a minute after the evaluator ran one without creating a connection. The wizard's Agent Studio step has the same gap: "Configure a saved connection first", with nothing to pick.
- **Evidence:** `19-tour-run-agent-step01.png`, `20-connections-full.png`, `05-wizard-agent-studio.png`, `09-first-run-page.png`.
- **Suggestion:** list built-in connections in a read-only section, or change the empty state to "Only built-in connections so far. The sample agent uses `builtin/fake`."

### UXP2-006 (Medium): a shared or reloaded trail step link opens the Transcript tab

- **Route or doc:** Run detail Trail tab (`/dashboard/runs/{id}`); `docs/TRAILS.md` line 74.
- **Persona:** first-time evaluator, operator.
- **Category, oracle:** Defect. Oracle: TRAILS.md line 74, "The URL has the form `/runs/{id}?tab=trail&step={nodeId}`, so a link to a step can be shared."
- **Steps:** open the first run, click the Trail tab, switch to List, click the first row. Copy the URL and load it in the same browser.
- **Expected:** clicking Trail adds `tab=trail`, and selecting a step adds `step=`. The copied URL reopens the Trail tab with that step selected.
- **Actual:** clicking the Trail tab leaves the URL as `/dashboard/runs/run_mx16gug7_9hpq4Z0q4HNaUDpyFTO`. Selecting a step writes `?step=usr_mx16dr69_oiab3tMcMaj2QRJ5h53` with no `tab`. Loading that URL selects the Transcript tab and shows no trail. Loading `?tab=trail` by hand does open Trail, so the reader works and the writer is what drops the tab.
- **Evidence:** run log for step 06 (`URL after clicking Trail tab: .../runs/run_mx16gug7_9hpq4Z0q4HNaUDpyFTO`, `?tab=trail selected tab: ["Trail"]`, `?step= selected tab: ["Transcript"]`); `12-first-trail-step-drawer.png`, `15-trail-step-link-reload.png`.
- **Suggestion:** write `tab=trail` when the Trail tab is chosen and keep it when `step` is set, or have `step` imply the Trail tab.

### UXP2-007 (Medium): the Graph view draws a three-step trail with about 5 px text

- **Route or doc:** Run detail, Trail tab, Graph.
- **Persona:** first-time evaluator.
- **Category, oracle:** Defect (carried over). Oracle: UXP1-V001 in `ux-pass-1-visual.md`, which asked that node text be about 11 px or more at first render.
- **Steps:** on the first run's Trail tab, choose Graph and scroll to the canvas.
- **Expected:** three nodes readable at first render.
- **Actual:** the request, run, and reply nodes sit in a thin strip in the upper left of a roughly 1040x550 canvas, and their text is about 5 px: "Succeeded · 70 ms" cannot be read without zooming. The rest of the canvas is empty. This is the smallest trail the product can make, so UXP1-V001 is not fixed in this build, or has come back.
- **Evidence:** `14-first-trail-graph-scrolled.png`.
- **Suggestion:** as UXP1-V001 suggested, clamp fit-to-view to a minimum zoom near 0.8 and center small trails.

## Low

### UXP2-003 (Low): the wizard says "This tenant has no agents yet" while Home shows 4

- **Route or doc:** Setup wizard step 1 (Welcome).
- **Category, oracle:** Defect (copy). Oracle: Home's Agents card in the same view.
- **Expected:** the welcome reflects the tenant: for example "Garrison created three sample agents, but none can run without a credential."
- **Actual:** "This tenant has no agents yet. In a few steps you will: ..." over a Home page whose Agents card reads 4.
- **Evidence:** `03-setup-wizard-step1.png`.

### UXP2-008 (Low): at 768 px tall the trail's lanes start below the fold, under "This run started nothing else"

- **Route or doc:** Run detail, Trail tab.
- **Category, oracle:** Friction. Oracle: the simulated user's expectation.
- **Expected:** choosing the Trail tab shows the trail.
- **Actual:** the run header, the trusted-executor banner, the detail grid, and the timing row take the first 560 px. After the click, the visible part of the tab is the view switch, the summary strip, and a bold headline "This run started nothing else". The three steps are below it and need a scroll. For a first trail, the headline reads as if there is nothing to see, when the trail does have three steps and that is the point.
- **Evidence:** `10-first-trail-sequence.png` (as first shown), `13-first-trail-sequence-scrolled.png`.
- **Suggestion:** scroll the tab into view on selection, and make the single-run note a small caption under the lanes rather than an empty-state headline above them.

### UXP2-009 (Low): "Credential" means a harness secret in the wizard and an access key on Learn

- **Route or doc:** Setup wizard step 2 "Credential"; Learn, "The runtime" diagram.
- **Category, oracle:** Friction (terms). Oracle: the Learn glossary and the Learn diagram.
- **Actual:** wizard step 2 is titled Credential and stores an Anthropic or OpenAI key as a secret. Ninety seconds later, Learn's first diagram has a box "Credential: An access key owned by a user. Callers and worker nodes sign in with one", which links to Access, Credentials. An evaluator who just "added a credential" in the wizard will look for it in the wrong place.
- **Evidence:** `04-wizard-credential.png`, `17-learn-top.png`.
- **Suggestion:** call the wizard step "Model key" or "Harness secret" and say it is saved under Configuration, Secrets.

### UXP2-010 (Low): one run shows four different durations

- **Route or doc:** Run detail and its Trail tab.
- **Category, oracle:** Question. Oracle: one record shown in four places.
- **Actual:** for `run_mx16gug7_9hpq4Z0q4HNaUDpyFTO` the detail grid says Duration 66 ms, the Trail's Run node says 70 ms, the Trail summary says Duration 115 ms, and the collapsed row says "Timing, tokens, and cost (122 ms, $0.0001)". Each probably measures something different (harness time, run start to end, request to reply, queue plus run), but nothing on screen says which is which.
- **Evidence:** `09-first-run-page.png`, `13-first-trail-sequence-scrolled.png`.
- **Suggestion:** give each a label that says what it spans (for example "Request to reply" on the trail summary) or a tooltip.

### UXP2-011 (Low): the wizard says the fake harness costs nothing, and the run costs $0.0001

- **Route or doc:** Setup wizard step 5; run detail; Trail summary.
- **Category, oracle:** Defect (copy or data). Oracle: the wizard's own text, "It uses the fake harness, so it costs nothing", and README line 263 ("Deterministic").
- **Actual:** the first run and every keeper tick report Cost $0.0001. Over a day the 15-minute keeper adds up to a visible, made-up spend on Home and Analytics.
- **Evidence:** `07-wizard-first-keeper.png`, `09-first-run-page.png`, `23-runs-list.png`.
- **Suggestion:** have the fake harness report zero cost by default, or change the wizard text.

### UXP2-012 (Low): a fake-harness run shows harness "Generic"

- **Route or doc:** Run detail (Harness field); Runs list Harness filter.
- **Category, oracle:** Friction (terms). Oracle: README harness table and the wizard, which both say fake harness or `builtin/fake`.
- **Actual:** the run page says Harness "Generic", and the Runs Harness filter has no "Fake" entry. The worker log also lists it as `harness Generic (garrison-fake-harness)`. A first-timer looking for their fake-harness run finds no fake harness.
- **Evidence:** `09-first-run-page.png`, `23-runs-list.png`.

### UXP2-013 (Low): the first keeper's last tick says "Not reported"

- **Route or doc:** Autonomy, Keepers.
- **Category, oracle:** Question. Oracle: the Keepers page note, which says the keeper "reports a short outcome each time".
- **Actual:** two minutes after the wizard created `first-keeper`, its first tick run had Succeeded, and the list shows Last tick "2 minutes ago / Not reported". Nothing says whether that is expected for the fake harness, or what a keeper must do to report.
- **Evidence:** `22-autonomy-keepers.png`, `23-runs-list.png` (the Keeper tick run, Succeeded).
- **Suggestion:** explain it on hover ("The run ended without calling `garrison_report_tick`"), or have the sample keeper's fake run report Quiet so the first keeper looks the way the docs describe.

### UXP2-014 (Low): Compose bootstrap says to set credentials "in garrison-harness-credentials"

- **Route or doc:** `docker compose logs garrison-bootstrap`; `docs/DOCKER.md` lines 75 to 96 and 121.
- **Persona:** first-time evaluator reading the logs DOCKER.md line 121 points to.
- **Category, oracle:** Documentation (log text). Oracle: DOCKER.md line 77, which says to set the variables in `.env`.
- **Actual:** `[bootstrap] skipping claude-helper deployment: set CLAUDE_CODE_OAUTH_TOKEN or ANTHROPIC_API_KEY in garrison-harness-credentials`. That is the Kubernetes Secret name. On Compose there is no such thing.
- **Evidence:** bootstrap log in the session at 01:43:55.

### UXP2-015 (Low): the healthy-stack sample and `update.sh`'s summary leave out the observability services

- **Route or doc:** `docs/DOCKER.md` lines 105 to 115; `docker/update.sh` lines 104 to 111.
- **Category, oracle:** Documentation. Oracle: DOCKER.md line 141, "The default Compose stack includes Prometheus, Loki, Tempo, Grafana ... and Grafana Alloy".
- **Actual:** `docker compose ps -a` lists eleven containers. The DOCKER.md sample shows six, so a reader cannot tell whether `garrison-alloy` (no health check, just "Up") and `garrison-grafana` ("health: starting" for a while) are healthy. `update.sh` prints Grafana and Prometheus URLs only with `--observability`, though they start without it, and it never prints the Grafana password hint.
- **Evidence:** `[4/4] Container status` in the `update.sh` output.

### UXP2-016 (Low): nothing prompts the administrator to change the default password

- **Route or doc:** Sign-in page; Home after the first sign-in; `README.md` line 192 and 205, `docs/DOCKER.md` line 20.
- **Category, oracle:** Question. Oracle: the docs, which say to change it after the first sign-in.
- **Actual:** the sign-in page prints "Default credentials: admin@garrison / password in tenant default." under the form, and after signing in with them nothing suggests changing the password or says where to do it. This is a local-only stack, so the risk is small, but the docs make it a step and the product does not.
- **Evidence:** `01-signin-page.png`, `02-first-screen-after-signin.png`.

### UXP2-017 (Low): the Run an agent tour ends beside the Trail tab without opening it

- **Route or doc:** Run an agent tour, step 6.
- **Category, oracle:** Friction. Oracle: LP6.2's journey, which ends at the first trail.
- **Actual:** step 6 highlights the Trail tab while the Transcript tab is still selected. Done closes the tour and leaves Transcript open. The tour then refers the reader to a second tour (Follow a request) instead of showing the trail of the run it just pointed at.
- **Evidence:** `19-tour-run-agent-step06.png`, `19-tour-run-agent-after-finish.png`.
- **Suggestion:** select the Trail tab on step 6 so the tour ends on the trail.

### UXP2-018 (Low): Learn diagram labels read "one.. Opens", and copied text runs words together

- **Route or doc:** Learn, every diagram box.
- **Category, oracle:** Defect (copy, accessibility). Oracle: the box text itself.
- **Actual:** each box's accessible name is built as "{title}. {description}. Opens {page}.", and since descriptions end with a period, a screen reader hears "...sign in with one.. Opens Credentials." Separately, the wrapped description lines are SVG `tspan`s with no space between them, so selecting or copying the text gives "owned by auser. Callers and worker nodessign in with one."
- **Evidence:** run log for step 11 (accessible name and `tspan` contents); `18-learn-full.png`.

### UXP2-019 (Low): the dashboard opened in light theme on a browser that prefers dark

- **Route or doc:** any page, fresh browser profile.
- **Category, oracle:** Question. Oracle: convention (`prefers-color-scheme`).
- **Actual:** a fresh Chromium profile with `colorScheme: dark` signed in and the run page rendered light. The theme toggle exists in the header. This pass did not check whether light-by-default is intended, and the driver's attempt to switch themes missed the button, so no dark captures were kept. LP6.3 covers dark theme.
