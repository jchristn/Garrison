# UX pass 2 fixes: the trail and the Runs pages (LP6.5)

These are the fixes for the trail and runs findings of UX pass 2, from the Compose half
(`ux-pass-2-findings-compose.md`), the minikube half (`ux-pass-2-minikube.md`), the journeys
(`ux-pass-2-findings-journeys.md`), and the recheck (`ux-pass-2-recheck.md`). Before images are the evidence named in
each finding. After images sit in `ux-pass-2/` and were captured from a server and worker built from this branch and
filled by `tests/audit/seed.mjs` (REST 19500, MCP 19501, worker 19510, dashboard dev server 19505), with the same
sign-in at the viewport and locale each finding names.

The first live checks ran against a seed folder whose build could have been shared with other fix agents. The server,
worker, and fake harness were then rebuilt from this branch into a folder of their own and every finding below was
checked again on that build; the numbers in this record come from the second run. No server code changed for these
findings, so both builds served the same API.

| ID | What changed | Commit | Before | After | Status |
|---|---|---|---|---|---|
| UXP2-006 | Choosing a run tab writes `?tab=` (Transcript, the default, removes it), leaving the Trail drops `step`, and leaving Child runs drops `group`. Selecting a step writes `tab=trail` with `step`, and a link with only `?step=` opens the Trail tab. Live: after clicking Trail the URL is `...?tab=trail`; after a step `...?tab=trail&step=run_...`; that URL loaded in a new browser opens Trail with the drawer on that step, and the URL without `tab` opens Trail too. | 25003fb2 | `15-trail-step-link-reload.png` | `fix-UXP2-006-after.png` | Fixed |
| UXP2-007 | The 5 px text came from the mouse wheel: React Flow zoomed the graph to 0.2 while the reader scrolled the page past it. The plain wheel now scrolls the page (`zoomOnScroll` off, `preventScrolling` off); Ctrl or Command with the wheel, a pinch, or the buttons zoom, and a line above the canvas says so. Live at 1366x768: after five wheel turns over the canvas the view is still `scale(1)` and the page has scrolled. | 25003fb2 | `14-first-trail-graph-scrolled.png` | `fix-UXP2-007-after.png` | Fixed |
| UXP2-210 | The graph measures its canvas before fitting and opens on as many layers as fit at zoom 0.8 (`graphFitWindow`), always keeping the layer behind the focus run and dropping later layers first. Live at 768x1024 on the chain origin: zoom 0.84, the Request card at x 45 to 192 of a 686 px canvas. | 25003fb2 | `recheck-210-trail-graph-768.png` | `fix-UXP2-210-after.png` | Fixed |
| UXP2-008 | Choosing Trail scrolls the tab bar to the top of the content, and "This run started nothing else" is a small caption under the steps instead of an empty-state headline above them. Live at 1366x768: after one click the first step is at y 354 and the whole three-step trail is on the first screen. | 25003fb2 | `10-first-trail-sequence.png` | `fix-UXP2-008-after.png` | Fixed |
| UXP2-117 | The run page's tab bar stuck at 56 px inside the content area, which is itself the scroll container below the top bar, so it sat 80 px down with scrolled content showing above it; it now sticks flush to the top and covers the content padding. Lane names are drawn again in a sticky header at the top of the sequence canvas, and the canvas height fits the screen below the summary, so the steps scroll inside it. The step drawer sticks just below the tab bar. Live on the fan-out trail at 1366x768: tab bar bottom at 118, summary at 192, canvas bottom at 730; scrolled to the failed retry, the lane names are 1 px from the canvas top. | 25003fb2 | `journey-operator-07-trail-failing-step.png` | `fix-UXP2-117-after.png` | Fixed |
| UXP2-116 | As decided in triage, the Reply keeps its own state. When it succeeded and work its run started failed later, the step reads "Succeeded · 2 later steps failed" (sequence, graph, and list, and its accessible name), and the Failures count has "after the reply succeeded" under it with a tooltip. Export JSON still saves the server's trail unchanged. | 25003fb2 | `journey-operator-07-trail-failing-step.png` | `fix-UXP2-116-after.png` | Fixed |
| UXP2-216 | Failures no longer counts the Reply step, which repeats the state of the run that answered; the tooltip says so. Live: the failed invoke's trail reads Failures 1. | 25003fb2 | `recheck-216-failed-trail-failures.png` | `fix-UXP2-216-after.png` | Fixed |
| UXP2-010 | Each run-level duration says what it spans. The run page's Run time reads "132 ms running, 199 ms in all" with a tooltip (harness time, and queued to finished), the Timing row reads "(199 ms in all, $0.0001)", and the trail summary's Duration is now "Start to finish". A step's own duration in the trail (start to end of that step) is unchanged and explained by the drawer's Duration tooltip. | 25003fb2 | `09-first-run-page.png`, `13-first-trail-sequence-scrolled.png` | `fix-UXP2-010-after.png` | Fixed |
| UXP2-K08 | The same change: the summary figure is labelled running time and shows the total beside it, so a pod-per-run run's pod start shows in "in all" instead of hiding behind the execution time. Checked on the Process executor; no Kubernetes cluster was used here. | 25003fb2 | `minikube-05-first-trail.png`, `minikube-08-isolated-run.png` | `fix-UXP2-010-after.png` | Fixed (KubernetesJob not rechecked live) |
| UXP2-011 | Decision: the fake harness keeps reporting $0.0001, and the claim changes. Its purpose (its README) is to exercise the worker's parsers and accounting without spending tokens; the brake suite relies on a non-zero cost to test keeper budgets and spend caps, so a zero would leave cost tracking untested on a fake install. The wizard's keeper step now says the fake harness spends no money and that the $0.0001 each run shows is a stand-in, so cost tracking and budgets have something to count. The tour sample offer made the same claim and was changed the same way (one string, tours area). The fake harness README says why it reports the figure. | 25003fb2, 87c80f4f | `07-wizard-first-keeper.png` | none: copy only, checked in all nine catalogs and by `i18nKeys` | Fixed |
| UXP2-012 | The Harness field shows the connection the deployment uses beside the harness type ("builtin/fake Generic", the type with its tooltip), read from the deployment's harness profile; the type alone shows when that read fails. The Runs Harness filter labels Generic "Generic (fake harness and custom connections)". | 25003fb2 | `09-first-run-page.png`, `23-runs-list.png` | `fix-UXP2-012-after.png` | Fixed |
| UXP2-K07 | A new Executor field in the run summary (Process, Kubernetes Job, Remote A2A, Remote MCP, with the executor's tooltip). The "Process executor: trusted only" note is an information banner on a trusted run and stays a warning on any other. Live: a fake-harness run reads Executor Process with the note in the info style. | 25003fb2 | `minikube-04-run-detail.png`, `minikube-08-isolated-run.png` | `fix-UXP2-K07-after.png` | Fixed (KubernetesJob not rechecked live) |
| UXP2-201 | The Caller cell is cut to one line with an ellipsis (`TruncateText`), and a cut caller has its full text as the tooltip. It may take 16rem above 1440 px, 12rem from 1366 to 1440, and 7rem below 1366. This does not depend on how callers are named (UXP2-202 changes that). `tableWidths.mjs` on the Runs list: 0 overflows at 1366x768 and 1280x800 in en, de, and ja; on the eval runs (`?kind=Eval`, the long `eval:evr_...` callers) 986/986 at 1280 en and 1072/1072 at 1366 de. | 25003fb2 | `recheck-201-runs-1280-en.png` | `fix-UXP2-201-after.png` | Fixed. 1280 de fits with 1 px to spare on the seeded first page, so a much longer status badge could still tip it; 1366 and wider has 7 to 53 px |
| UXP2-215 | Agent name columns (`agentName`) stay on one line in every table, as do the Escalations agent column and the Keepers name column, and a run kind label ("Pipeline stage", "Shadow copy") with its hop link on its own line. Live: no Runs agent cell on two lines at 1366, `uptime-keeper` on one line on Escalations at 1280, and no keeper name on two lines at 390 de. | 25003fb2 | `recheck-215-runs-agent-wrap.png`, `recheck-207-escalations-search.png` | `fix-UXP2-215-after.png` | Fixed |
| UXP2-218 | Chrome sizes a column for every hyphenation point but breaks a heading only where `hyphenate-limit-chars` allows, so a long German heading spilled. A heading that still does not fit now breaks at its column edge (`overflow-wrap: break-word`), and below 768 px headings are not hyphenated, so the column takes the whole word and the table scrolls. Live: no heading spills on Conversations and Canary releases at 768 de or on Nodes and Conversations at 390 de. At 768 a heading such as "AFFINITÄTSKNOTEN" can still break inside the word without a hyphen. | 25003fb2 | `recheck-218-de-header-overlap.png` | `fix-UXP2-218-after.png` | Fixed |

## Changes outside this area

- `escalationConfigs.jsx` and `keeperConfigs.jsx` (autonomy forms): one `nowrap: true` each on the agent and keeper name
  columns (UXP2-215).
- `tours.sample.fake` in the nine catalogs (tours): the same cost wording as the wizard (UXP2-011).
- `wizard.keeper.body` in the nine catalogs (first-run wizard): the cost sentence only (UXP2-011).
- `DataTable.jsx` and the shared table CSS: `agentName` joins the one-line keys, and the header rules for UXP2-218
  apply to every table.

## Tests

- `npm run lint` and `npm run build` in `dashboard/`.
- `npx vitest run` on `runTrail`, `trailLayout`, `runTrailApi`, `runsTrailFixes`, `tableColumnBudget`, `tablePrefs`,
  `tableStates`, `i18nKeys`, `i18n`, `tooltips`, `keepers`, `escalations`, and `processIsolation`: 242 tests pass.
  New tests cover the reply not counted as a failure, later failures on the reply and in the summary, the graph's
  opening window, the step link naming the Trail tab, the one-run caption under the steps, and the Caller cut,
  agent name width class, and Generic filter label on the Runs list.
- `tests/audit/tableWidths.mjs` on every page at 1366x768 in en and de (0 overflows each, on the first build) and on
  the Runs list at 1366x768 and 1280x800 in en, de, and ja (0 overflows each, on the rebuilt server).
- `tests/e2e/trail.spec.js` now also expects `tab=trail` in a step link; the e2e suite was not run here.
- `scripts/check-em-dash.sh` and `scripts/check-csharp-style.sh`. No C# changed, so there was no `dotnet build` or
  Touchstone run.
