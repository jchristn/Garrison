# UX pass 2: whole-dashboard look and sense recheck (LP6.3)

LP6.3 in `archive/LEARNABILITY_PLAN.md`. The whole dashboard was captured again on the fresh Compose instance from LP6.1 and every route was reviewed twice: does it look good, and does it make sense? The point of the pass is to see whether the 68 UX pass 1 fixes held, and whether a fix in one place moved a problem somewhere else. Nothing was fixed (LP-012). Findings that LP6.1 already recorded (UXP2-001 to 019 in [ux-pass-2-findings-compose.md](ux-pass-2-findings-compose.md), UXP2-K01 to K09 in [ux-pass-2-minikube.md](ux-pass-2-minikube.md)) are not filed again; where this pass saw them, it says so.

## Capture environment

| | |
|---|---|
| Commit | `f8bcadfd` on `feature/autonomous-agents` (worktree reset from `main`). No dashboard or server file changed between `eaedd04a`, the commit the images were built from, and `f8bcadfd` |
| Stack | The LP6.1 Docker Compose project `garrison-usertest`, left running as LP6.1 left it. Not restarted |
| Images (running containers) | server `sha256:a83131ef601e`, worker `sha256:499cac25148a`, dashboard `sha256:298a70a256ae`, the builds recorded in `UX_PASS_2.md` |
| Ports | Dashboard (nginx image, not the Vite dev server) http://127.0.0.1:8080, REST 8700, MCP 8701 |
| Database | Postgres 17 (`garrison-postgres`), backplane `PostgresNotify`, schema 65 |
| Workers | `garrison-worker-1` and `garrison-worker-2`, fake harness available |
| Tenant | `default`, signed in as `admin@garrison`. A persona-journey agent worked in tenant `journeys` at the same time and was left alone |
| Host | macOS 26.6 (Darwin 25.6.0, arm64), Node 24.21.0, Playwright 1.64.0 (Chromium headless shell) |
| Settings changed | None. Agent memory (`AgentMemory.Enabled`) is off, as Compose ships it |

### Seed

`node tests/audit/seed.mjs --no-start --rest-port 8700 --mcp-port 8701 --out <scratch>/uxp2` seeded the `default` tenant through the public REST API in 40 seconds. All 15 steps succeeded against the Compose build: gerbil, sre, invokes, chain (three message hops, 14 trail nodes), fanout, escalation, report, canary, eval, shadow, approvals, pipeline, studio, secret, freeze. The gerbil step passed 14 checks and warned twice: "the tick remembered last-seen-healthy" and "the instruction is in memory" were not met, because agent memory is off on Compose (see UXP2-206).

### Capture

`node tests/audit/capture.mjs --out <scratch>/uxp2 --dashboard http://127.0.0.1:8080 --api http://127.0.0.1:8700 --workers 4`, every route, tab, detail page, trail view, row menu and row-action dialog, at 1366x768, 1280x800, 768x1024, and 390x844, light and dark, English and German, plus Japanese at 1366x768, with forced loading, empty, and error states at 1366 and 390 in English and German.

The run took 31 minutes with four browser contexts. Of 6,648 cells (277 routes by 24 locale, theme, and viewport combinations):

| | Cells | Reason |
|---|---|---|
| Captured | 3,999 | |
| Skipped | 1,662 | Japanese is captured at 1366x768 only (LP5.1) |
| Skipped | 310 | Forced loading, empty, and error states are captured at 1366 and 390, in English and German only |
| Skipped | 598 | Row-menu items that navigate to a page ("View", "Open trail", "Open keeper") or open no dialog ("Copy ID", and "Retry run", "Pause", "Wake now", whose POST the capture blocks) |
| Skipped | 79 | The row menu has fewer than five items, so the fifth action slot does not exist |
| Failed | 0 | |

`mechanical.json` found no console errors and no page that scrolls sideways at any cell. It found three German table headings that spill out of their cells at 768 and 390 (UXP2-218), and nothing else.

`tests/audit/tableWidths.mjs` ran against the same dashboard with cleared column choices, over every hub tab and the detail pages (78 tables per run):

| Viewport | en | de | ja |
|---|---|---|---|
| 1920x1080 | 0 overflows | 0 overflows | 0 overflows |
| 1366x768 | 0 overflows | 1 overflow: Runs (1104 px needed, 1072 available) | 0 overflows |
| 1280x800 | 1 overflow: Runs (1073 of 986) | 1 overflow: Runs (1076 of 986) | 1 overflow: Runs |

Every overflow is the Runs list, and every one has the same cause (UXP2-201).

### How the review was done

- Every route was read at 1366 light English from contact sheets of the first 768 to 1,400 px, with suspect areas cropped to 1:1. Learn and Settings were read in full.
- 390 light and dark English, 768 light English, 1366 dark English, and 1366 and 1280 German were read for the routes UX pass 1 found problems on, plus the hubs, the trail, the designer, the board, and the forced states.
- Japanese at 1366 was read for the hubs, Learn, the trail, and the designer.
- Live, read-only checks on the instance (every request other than GET answered 409 before it left the browser): the list search boxes, the message row menu, the canary detail without a pointer over it, the Chart tab canvas, the agent wizard route, the analytics page, the Runs column widths at 1280 and 1366, the page height in dark theme, and the organization designer in Japanese.
- Nothing was written to the server after the seed.

Not covered: tours were not walked (LP6.2 owns them), and keyboard focus was not rechecked.

## UX pass 1 fixes verified as holding

Checked on this capture, at the cells named. "Holds" means the UX pass 1 expected result is what the screen shows now.

- **UXP1-V001** (trail Graph): the 14-node chain opens at about 11 px text with the focus run and its neighbors at 1366, light and dark. Small trails still open tiny (already filed as UXP2-007) and at 768 the caller node is off the canvas (UXP2-210).
- **UXP1-V003** (word breaks at 390): budgets, performance, roles, capabilities, change rules, and reports wrap between words and scroll sideways inside their frame.
- **UXP1-V004** (freeze details dialog): status, kind, target, target ID, reason, frozen by, and time, en and de, light and dark.
- **UXP1-V005** (prompt template Rendered pane): wraps inside its box at 768 and 1366.
- **UXP1-V007, V008, V029** (error, empty, loading states): every forced error shows the error with its status and Retry and no record count; empty lists show the product empty state with the page's create action (Invoke an agent, Freeze something, Create organization); loading hides the counts; organization detail keeps its header while loading and on error.
- **UXP1-V010** (run detail fold): telemetry is folded into "Timing, tokens, and cost", templates are a count.
- **UXP1-V012** (failed trail): the failed run keeps its red border and fill, with the selection as a separate ring.
- **UXP1-V013** (red buttons): destructive page buttons are outlined, including the board's per-unit cancel in Brakes.
- **UXP1-V014** (sidebar footer): at 1280x800 and 1366x768 the footer is one icon row and System is visible.
- **UXP1-V018, V032** (German KPI labels, KPI grids): Analytics in German wraps labels between words and keeps values aligned; Home is two rows of four.
- **UXP1-V020** (dark contrast): banners, dialogs, minimap, and card borders on the board and designer read well in dark.
- **UXP1-V021** (server info endpoints): one line each with copy. The value of one of them is wrong (UXP2-204), but the layout holds.
- **UXP1-V022** (explainers): open on first view, folded after.
- **UXP1-V024** (Home): red crosses beside recent failures, spaced panels.
- **UXP1-V036** (topbar at 768): tenant name readable, URL chip hidden.
- **UXP1-V037** (Result tab): JSON in mono blocks with "Show raw text".
- **UXP1-V038** (row menu): opens below its trigger, flips only near the bottom of the window.
- **UXP1-V040** (trail at 390): the note says the sequence view needs 768 px and the list shows the same steps.
- **UXP1-S001, S006, S007, S008, S012, S013, S015, S024**: the Runs search and Run kind and Hops filters work against the server; a failed run says why; Approvals says "Nothing in the default view" with Show all and links the waiting stage review; Invoke opens on an agent that can run; the board says "No report" and "Needs a person"; the Chart tab is read only with "Edit on the Design tab"; the reply step reads "Reply to admin@garrison (root run finished)".

Partly holding or regressed, each filed below: UXP1-V016 (UXP2-201), V017 (UXP2-215), V002 (UXP2-208), V025 (UXP2-209), V026 (UXP2-211), V030 (UXP2-212, UXP2-213), V001 at 768 (UXP2-210), V016 header hyphenation below 1100 px (UXP2-218), and S001 and S023 (UXP2-202).

## Findings

Severity as in UX pass 1:

- **High:** looks broken or unusable.
- **Medium:** clearly off; a reviewer would reject it.
- **Low:** polish.

Each finding names its oracle and category as `SIMULATED_USER_TESTING.md` asks. Screenshots are in [`ux-pass-2/`](ux-pass-2/), cropped from the capture or taken live from the same instance. Where a finding regressed a UX pass 1 fix, the UXP1 id is named.

Eighteen findings, UXP2-201 to 218: none High, 5 Medium, 13 Low. Eight undo part of a UX pass 1 fix (UXP2-201 and 218 for V016, 208 for V002, 209 for V025, 211 for V026, 212 and 213 for V030, 215 for V017), and one is a fix that did not reach a narrower screen (UXP2-210, V001 at 768). Three of the five Medium findings (UXP2-203, 204, 206) show only on the Compose stack, which UX pass 1 did not run on.

### UXP2-201 The Runs list scrolls sideways at 1280, and at 1366 in German

- **Severity:** Medium
- **Category, oracle:** Nonconformance. The recorded table-fit rule (default columns fit at 1366 and wider) and the UXP1-V016 fix record, which measured 0 overflows on the runs list at 1366 and 1280 in English and German.
- **Regressed:** UXP1-V016
- **Route:** `runs--runs` (`/dashboard/runs`)
- **Cells:** 1280x800 en, de, and ja; 1366x768 de. Theme does not change the widths. 1366 en fits with 10 px to spare.
- **Screenshot:** `ux-pass-2/recheck-201-runs-1280-en.png`
- **Expected:** The default columns fit at 1280 and 1366 in every locale.
- **Actual:**
  - The table needs 1073 px at 1280 en (986 available), 1076 px at 1280 de, and 1104 px at 1366 de (1072 available). At 1280 the Created column is cut to "CR" and "3 n" under the pinned row menu.
  - The cause is the Caller column, measured at 289 px. Eval case runs show their caller as `eval:evr_mx16rztz_aM8CQbegcK54HLmGafJ`, one 38-character token that cannot wrap, so the column takes its full width. Any tenant that has run an eval set recently has these rows on the first page.
- **Suggested fix:** Show a name for the caller (UXP2-202), and let the caller cell truncate with a tooltip like the run ID does.

### UXP2-202 Run callers show internal strings: `eval:evr_...` and `keeper:first-keeper`

- **Severity:** Low
- **Category, oracle:** Friction. UXP1-S001's fix, which made a message caller read "A message", and UXP1-S023 (internal names reach the screen).
- **Route:** `runs--runs`; the Caller field on run detail
- **Cells:** all cells
- **Screenshots:** `ux-pass-2/recheck-202-runs-callers.png`, `ux-pass-2/recheck-201-runs-1280-en.png`
- **Expected:** A caller a person can read and follow: "Eval run docs-helper-checks v1" linking to the eval run, "Keeper first-keeper" linking to the keeper.
- **Actual:** Eval case rows read `eval:evr_mx16rztz_aM8CQbegcK54HLmGafJ` and keeper ticks read `keeper:first-keeper` and `keeper:dependency-watch`, as plain text. Message hops were given a readable caller in UX pass 1; these two kinds were not.

### UXP2-203 Settings on Docker Compose says every field is "Managed by a Kubernetes ConfigMap"

- **Severity:** Medium
- **Category, oracle:** Defect (copy). The product contradicting its own deployment: this is the Compose stack, whose settings file is the read-only bind mount `docker/server/garrison.json` (`docker/compose.yaml` line 133).
- **Route:** `system--settings`
- **Cells:** all cells, every locale
- **Screenshot:** `ux-pass-2/recheck-203-settings-configmap.png`
- **Expected:** A field that comes from a read-only settings file says so, and on Compose says where that file is (for example "Read from the settings file, which is mounted read-only. Change `docker/server/garrison.json` and restart.").
- **Actual:** Nearly every field carries a "ConfigMap" chip and the line "Managed by a Kubernetes ConfigMap. Change it in your manifests." There is no ConfigMap and no manifest on Compose. An operator who wants to change a setting is sent looking for Kubernetes files that do not exist. The server reports the source as `ConfigMap` whenever the settings file is not writable (`settingsFileWritable: false` in `GET /v1.0/api/settings`), and the dashboard turns that into the Kubernetes sentence.

### UXP2-204 Server info offers an MCP endpoint that only works inside the Docker network

- **Severity:** Medium
- **Category, oracle:** Defect. `docs/DOCKER.md` line 185: runs get the internal URLs, while "A2A agent cards and server info advertise `GARRISON_EXTERNAL_BASE_URL` ... the address you use from the host."
- **Route:** `system--server-info` (About), Endpoints
- **Cells:** all cells
- **Screenshot:** `ux-pass-2/recheck-204-server-info-mcp.png`
- **Expected:** The MCP endpoint a person copies from this page works from the host: `http://127.0.0.1:8701/mcp`.
- **Actual:** REST, A2A, and OpenAPI show `http://127.0.0.1:8700/...`, and MCP shows `http://garrison-server:8701/mcp`, which is the in-network address runs use (`GARRISON_MCP_PUBLIC_URL`). Copied into an MCP client on the host it does not resolve. The copy button invites exactly that.

### UXP2-205 A canary release does not say how far its current step has got

- **Severity:** Medium
- **Category, oracle:** Gap. The dashboard Product Standard ("what is happening, is it healthy, what do I do next") and `docs/EVALS.md`, which says a step advances after its minimum runs and minutes, below the error-rate ceiling, and past the eval gate.
- **Route:** `detail-canary-releases-seeded`
- **Cells:** all cells; checked live at 1366 light
- **Screenshot:** `ux-pass-2/recheck-205-canary-detail.png`
- **Expected:** For the current step: runs so far against the minimum, minutes so far against the minimum, the candidate's error rate against the ceiling, and the eval gate's state, so the operator can tell why the release has not moved and when it will.
- **Actual:** The page shows "Step 1 of 3 at 10%", when the step started, and a table of the three steps with their minimums and Current or Waiting. Eleven minutes after the step started it still said Step 1, and nothing on the page says whether it is waiting on runs (the seed had sent it 6), on time, or on an eval. The release record from `GET .../canary-releases/{id}` carries no progress fields either, so the dashboard has nothing to show.

### UXP2-206 The Memory tab says "No memory yet" on a server where agent memory is turned off

- **Severity:** Medium
- **Category, oracle:** Friction. The product contradicting itself: the gerbil keeper's tick summary says "Recorded the instruction and kept watching", the Learn autonomy diagram and the Agents on their own tour present memory as part of every keeper, and `docs/AGENT_MEMORY.md` says `AgentMemory.Enabled` defaults to false.
- **Route:** `autonomy--memory`
- **Cells:** all cells
- **Screenshot:** `ux-pass-2/recheck-206-memory-empty.png`
- **Expected:** When agent memory is off, the Memory tab says so and how to turn it on (`GARRISON_AGENT_MEMORY_ENABLE=true` with a persistent root), instead of the normal empty state.
- **Actual:** "All scopes 0 entries, 0 B", then "No memory yet. Agents save memory with the garrison_memory tools while they run. Entries show here by scope once one is written." An operator who just watched the gerbil keeper record an on-call instruction (the seed played that scenario) has no way to learn from the dashboard that nothing could be written. Server info's feature flags (mcp, a2a, request-history, telemetry) do not mention memory either.

### UXP2-207 List search boxes all say "Search by name", but most search something else

- **Severity:** Low
- **Category, oracle:** Nonconformance. `DASHBOARD_STYLE_AND_USABILITY.md`, Backend Filtering and Sorting: "Text filters should have placeholders and accessible labels that identify the target field."
- **Route:** `autonomy--escalations`, `autonomy--messages`, `autonomy--reports`, `evaluations--eval-runs`, `evaluations--canary-releases`, and other lists that share the placeholder
- **Cells:** all cells; checked live at 1366 light
- **Screenshot:** `ux-pass-2/recheck-207-escalations-search.png`
- **Expected:** The placeholder names what is searched: "Question", "Subject", "Title".
- **Actual:** Escalations have no name. Typing `uptime` (the agent in the only row) returns nothing, because the search matches the question. On Messages, `triage` (a sender) returns nothing and `export` (a subject word) returns three rows. On Reports, `Outdated` matches titles. The search works; the placeholder sends people to type the wrong thing. The Runs box, which says "Agent or caller", is the model.

### UXP2-208 Designer cards still cut the keeper chip to "Next ..." on every unit

- **Severity:** Low
- **Category, oracle:** Nonconformance. UXP1-V002 listed "Lead names are cut ("Lead: uptime-keeper Next ...")"; the fix redrew the canvas as a tree but the chip is still cut.
- **Regressed:** UXP1-V002 (partly)
- **Route:** `detail-organizations-site-reliability--design`
- **Cells:** 1366 light and dark, 768 light, en
- **Screenshot:** `ux-pass-2/recheck-208-design-chips.png`
- **Expected:** The keeper chip on a card is readable, or drops to its own line.
- **Actual:** On all four cards the lead's keeper chip reads "Next ...", the member's reads "Next wake t...", and the dependencies card cuts its lead to "Lead: dependency-keeper...". The tree is otherwise clean, with readable text and visible lines.

### UXP2-209 Filter rows have uneven gaps between controls

- **Severity:** Low
- **Category, oracle:** Nonconformance. UXP1-V025 expected "a wrapping filter bar with one gap".
- **Regressed:** UXP1-V025 (partly)
- **Route:** `runs--runs`, `autonomy--reports`, `autonomy--escalations`, `autonomy--messages`
- **Cells:** 1366 and 1280, en and de
- **Screenshots:** `ux-pass-2/recheck-209-runs-filters.png`, `ux-pass-2/recheck-207-escalations-search.png`
- **Expected:** One gap between filters.
- **Actual:** The selects sit in a grid whose tracks are wider than some selects, so the gap after a short select (Status, Severity, Kind, Hops) is about 40 px while the others are 8 px. On Runs, Status and Outcome are 40 px apart and Hops and Harness 20 px.

### UXP2-210 At 768 the trail Graph opens with the request node outside the canvas

- **Severity:** Low
- **Category, oracle:** Nonconformance. The UXP1-V001 fix record: the graph opens "fitted to the focus run and its neighbors (one layer back, three on)".
- **Route:** `trail-graph` (Graph view of the chain origin's Trail tab)
- **Cells:** 768x1024 light en. At 1366 the request node shows.
- **Screenshot:** `ux-pass-2/recheck-210-trail-graph-768.png`
- **Expected:** The layer behind the focus run, the request that started it, is on the canvas.
- **Actual:** The canvas starts at the focus run. Only the end of the "started" edge shows at the left edge; the Request node is off screen until the user pans. The first-screen view is also mostly empty below the three rows of cards.

### UXP2-211 Detail headers: a lone Delete on a second row, and two detail pages without a back link

- **Severity:** Low
- **Category, oracle:** Nonconformance. UXP1-V026 expected one header: "back link above, then the title, ID, and badges, then actions on the right."
- **Regressed:** UXP1-V026 (partly)
- **Route:** `detail-organizations-*`, `detail-keepers-*`
- **Cells:** 1366 and 1280, en (the Japanese header fits on one row)
- **Screenshots:** `ux-pass-2/recheck-211-org-header.png`, `ux-pass-2/recheck-211-keeper-header.png`
- **Expected:** The actions wrap as a group, and every detail page has its back link.
- **Actual:**
  - Organization detail has six buttons on the first row (Board, Performance, View JSON, Edit details, Retire, Publish changes) and Delete alone on a second row under Publish changes. Keeper detail does the same with Delete under Wake now and Freeze.
  - Escalation, report, message thread, canary, shadow trial, and eval run detail have a back link above the title ("Back to escalations"). Keeper and organization detail have none.

### UXP2-212 On a phone, Analytics puts its refresh button alone under the range control

- **Severity:** Low
- **Category, oracle:** Nonconformance. The UXP1-V030 fix record: "The range buttons and their refresh button stay together on a phone."
- **Regressed:** UXP1-V030 (partly)
- **Route:** `analytics--analytics`
- **Cells:** 390x844, light and dark, en and de. Home's chart keeps its refresh button beside the range.
- **Screenshot:** `ux-pass-2/recheck-212-analytics-390-refresh.png`
- **Expected:** The refresh button stays beside the range buttons.
- **Actual:** Range wraps to two rows (Custom alone on the second), and the refresh icon sits on its own row below, left-aligned, with no label.

### UXP2-213 Analytics charts with two buckets of data fill their full height with nothing to read

- **Severity:** Low
- **Category, oracle:** Friction. UXP1-V030 expected "a compact plot or a note when data is sparse"; the fix covers exactly one data point.
- **Regressed:** UXP1-V030 (partly)
- **Route:** `analytics--analytics`, Last day
- **Cells:** de 1366 light, captured about 15 minutes after the en cells. In the en cells the same charts had one point and drew compact with the note.
- **Screenshot:** `ux-pass-2/recheck-213-analytics-de-sparse.png`
- **Expected:** A chart whose data sits in the last one or two buckets of a day is compact, or says the data covers only the last few minutes.
- **Actual:** Once a second bucket has data, Run outcomes and the timing charts go back to full height. The bars are a 4 px sliver at the right edge of a 400 px plot, and the time-to-first-token line is a near-vertical stroke at the edge.

### UXP2-214 The organization Design tab starts at the bottom of the first screen

- **Severity:** Low
- **Category, oracle:** Friction. The same problem UXP1-V010 fixed for run detail ("Expected: With a tab chosen, its content starts on the first screen, or at least the tab bar does").
- **Route:** `detail-organizations-*--design` (`?tab=design`, the target of "Edit on the Design tab" and the Build a team tour)
- **Cells:** 1366x768 en (capture) and ja (live)
- **Screenshot:** `ux-pass-2/recheck-214-design-first-screen.png`
- **Expected:** Opening the Design tab shows the canvas, or at least its toolbar, on the first screen.
- **Actual:** The header, the folded explainer, and the six-field summary come first. The tab bar is at about y 500 and the canvas at about y 675, so a 768 px window shows a 90 px strip of empty canvas. In Japanese the explainer opens on first view and the tab bar starts at y 658. Run detail solved the same thing with a sticky tab bar that scrolls to the top when a link names a tab; organization detail did not get it.

### UXP2-215 Agent names wrap at the hyphen while wider columns have room

- **Severity:** Low
- **Category, oracle:** Nonconformance. UXP1-V017 expected "Times, statuses, slugs, and IDs stay on one line ... The free-text column takes the slack."
- **Regressed:** UXP1-V017 (partly)
- **Route:** `runs--runs` (Agent, Run kind), `autonomy--escalations` (Agent)
- **Cells:** 1366 and 1280, en and de; 390 for the Keepers name
- **Screenshots:** `ux-pass-2/recheck-215-runs-agent-wrap.png`, `ux-pass-2/recheck-207-escalations-search.png`
- **Expected:** Agent names, which are slugs, stay on one line.
- **Actual:**
  - On Runs, `ticket-summarizer`, `release-checker`, and `invoice-extractor` break at the hyphen, and "Pipeline stage" and "Shadow copy" take two lines, while the Caller column beside them has about 200 px of empty space on most rows.
  - On Escalations, `uptime-keeper` breaks in two beside a Question column with room.
  - At 390 the Keepers list breaks `dependency-watch` before the hyphen, so the second line starts with "-watch" (en and de).

### UXP2-216 A trail with one failed run counts two failures

- **Severity:** Low
- **Category, oracle:** Question. The summary strip's own label against the trail: one run, which failed.
- **Route:** `detail-runs-failed--trail`
- **Cells:** all cells
- **Screenshot:** `ux-pass-2/recheck-216-failed-trail-failures.png`
- **Expected:** Failures 1, or a label that says what is counted (failed steps, including the reply).
- **Actual:** The strip reads Agents 1, Message hops 0, Failures 2, in red. The trail has three steps: the request, the run (Failed), and the reply (Failed, because the run failed). The reply is counted as a second failure, so a single failed invoke looks like two problems.

### UXP2-217 The Board and Performance tabs ask for an organization in two different ways

- **Severity:** Low
- **Category, oracle:** Convention. Two sibling tabs on the same hub doing the same job.
- **Route:** `organizations--board`, `organizations--performance`
- **Cells:** all cells
- **Screenshot:** none; visible in the capture at any cell
- **Expected:** One way to pick an organization on both tabs.
- **Actual:** Board shows "Pick an organization" with a select, an Open board button, and a list of links. Performance shows the same heading with only the list of links.

### UXP2-218 German column headings run into their neighbours at 768 and 390

- **Severity:** Low
- **Category, oracle:** Nonconformance. `DASHBOARD_STYLE_AND_USABILITY.md`, Responsive Behavior: "Prevent text clipping in ... table controls." `mechanical.json` flags each one.
- **Regressed:** UXP1-V016 (the fix let header words of 12 or more letters hyphenate; below 1100 px the hyphenated halves are still wider than the column)
- **Route:** `runs--conversations` ("AFFINITÄTSKNOTEN", 94 px in a 72 px cell), `evaluations--canary-releases` ("FEHLEROBERGRENZE", 95 in 71), `fleet--nodes` ("CONTAINERISIERT", 76 in 71, 390 only)
- **Cells:** de, light and dark, 768x1024 and 390x844
- **Screenshot:** `ux-pass-2/recheck-218-de-header-overlap.png`
- **Expected:** A heading stays inside its column; the table scrolls sideways if it must.
- **Actual:** On Conversations at 768, "TÄTSKNOTEN" runs under "NEUAUFBAUTEN" so the two headings overprint, and "LETZTE AKTIVITÄT" is cut at the frame. The column keeps its narrow width while the heading spills.

## Already filed, seen again

These showed in this capture and are not filed again: UXP2-005 (Connections lists only the three seeded connections, no built-ins), UXP2-007 (small trails open tiny in Graph), UXP2-008 ("This run started nothing else" above a one-run trail, seen on the failed run), UXP2-010 (four durations on one run), UXP2-011 (fake runs cost $0.0001, on every row of Runs), UXP2-012 (harness "Generic" on fake runs, also in the Connections Harness column), and UXP2-013 (first-keeper "Not reported", also counted in Home's "3 keepers need attention").

## Capture notes

These are artifacts of the capture, not product problems, and were checked live before being set aside:

- In dark theme, full-page shots of pages taller than the window have a white band below the content. Live, the app shell scrolls inside a 768 px document with a dark body, and the bottom of a long page is dark.
- The canary detail shot shows a column tooltip open. Live, with no pointer on the page, no tooltip opens.
- The message row menu shots show two "does not change the server" toasts. Live, opening the menu sends no write; the toasts come from the capture's click sequence.
- `agents--agent-wizard` shows the Agents list. The agent wizard is a detail route (`/dashboard/agent-wizard/new`), and `?tab=agent-wizard` is not a link the dashboard uses.
