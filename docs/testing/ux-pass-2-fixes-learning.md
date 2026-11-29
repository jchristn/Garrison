# UX pass 2 fixes: first run, tours, Learn, theme, and layout

Task LP6.5 in `archive/LEARNABILITY_PLAN.md`, for the findings in `ux-pass-2-findings-compose.md`, `ux-pass-2-minikube.md`, `ux-pass-2-findings-journeys.md`, and `ux-pass-2-recheck.md` that cover the setup wizard and first run, the tours, the Learn page, the theme, and page layout. The user approved fixing every finding (`UX_PASS_2.md`, Triage), and the coordinator answered the two product questions here: UXP2-019 follows `prefers-color-scheme` unless the person chose a theme, and UXP2-124 remembers a tour's step and offers to resume it or start over.

After images are in `ux-pass-2/`, captured with Playwright from a server built from this branch by `dashboard/tests/audit/seed.mjs` (REST 19600, MCP 19601, worker 19610, vite 19605) at 1366x768 in English and light theme unless the name says otherwise. To reproduce a fresh Compose or Kubernetes install, the server started with only the `secret` seed step, then got `k8s/base/manifests/agents.yaml` (the bootstrap samples) and `k8s/components/smoke-test/smoke.yaml` (the smoke agent) through the manifest apply route, the way `bootstrap.sh` and the smoke test apply them. The first-run captures were taken there, signed in as `admin@garrison` in a fresh browser profile. The `invokes`, `chain`, `sre`, and `gerbil` seed steps ran afterwards for the tour, layout, and Analytics captures.

## Decisions

| Question | Decision |
|---|---|
| When does the setup wizard open by itself (UXP2-002, UXP2-K04)? | Once per person per tenant, on their first visit, when the tenant has no agents of its own. Agents a person did not make do not count: the agent architect, the bootstrap samples `claude-helper`, `codex-coder`, and `mux-helper`, and the Kubernetes smoke agent `smoke-echo` (`BUILT_IN_AGENT_NAMES` in `utils/constants.js`). It is not offered again to someone who saw it, skipped it, or closed it, and never to an access key or run token. A second person in the same tenant still gets their own first offer. |
| What does "Credential" mean (UXP2-009)? | An access key, as on Access > Credentials and in the Learn diagram. What a harness signs in with is a Secret (Configuration > Secrets). Only English used one word for both; every other locale already had two words, so they keep theirs, and the wizard's secret step now uses each locale's word for Secret. |
| What survives a closed tab mid-tour (UXP2-124)? | The tour and step, saved per person while the tour runs. Done, Skip tour, and Escape are deliberate and forget it. On the next visit a small card in the corner offers Resume (at the saved step), Start over, or Not now (forgets it). |

## Findings

| ID | What changed | Commit | After image | Status |
|---|---|---|---|---|
| UXP2-002 | The wizard opens by itself on the first sign-in to a tenant whose agents are all built in (see Decisions), and once only. On the live server with the architect and the three bootstrap samples it opened after sign-in, and a reload did not open it again. Home shows its "No agents of your own yet" card for the same tenants (Run setup, the agent wizard, Learn). The sidebar footer keeps its Setup wizard, Guided tour, and Learn labels below 860 px of height, where it used to fold into unlabeled icons; it wraps onto two short rows, also in German. | 9d2170d7 | `fix-UXP2-002-after.png`, `fix-UXP2-002-sidebar-after.png` | Fixed |
| UXP2-K04 | Same change: `smoke-echo` counts as built in, so a Kubernetes install after its smoke test (five agents) still offers the wizard. Reproduced with the smoke manifest applied: the wizard opened, and its welcome counts four sample agents beside the architect, matching Home's 5. | 9d2170d7 | `fix-UXP2-002-after.png` | Fixed |
| UXP2-003 | The welcome reads the tenant's agents when the wizard opens: "Besides the agent architect, this tenant has 4 sample agents that came with the install, and none of your own yet", "Your agents stay as they are" when the tenant has its own, and the old line only when the architect is alone. | 9d2170d7 | `fix-UXP2-003-after.png` | Fixed |
| UXP2-009 | English labels for a harness secret say Secret: the wizard step and its tips, the architect's field, column, and studio notices, the agent wizard's model access step, and the artifact store field. The wizard's secret step says the key is saved on Configuration > Secrets and that Access > Credentials holds access keys for scripts (nine locales). The glossary gains "Credential (access key)" and "Secret", and Run token no longer calls itself a credential. `docs/ARCHITECT.md` follows. | 9d2170d7 | `fix-UXP2-009-after.png`, `fix-UXP2-009-glossary-after.png` | Fixed |
| UXP2-017 | The last step of Run an agent opens `/dashboard/runs/{run}?tab=trail`, so the trail shows under the card, and its text says the trail is open below. Live: the Trail tab was selected at step 6 and after Done. | 9d2170d7 | `fix-UXP2-017-after.png` | Fixed |
| UXP2-018 | A box's accessible name joins title and description as sentences without doubling the stop: "Credential. An access key owned by a user. Callers and worker nodes sign in with one. Opens Credentials." A wrapped line broken at a space keeps that space, so selecting the description gives "An access key owned by a user. Callers and worker nodes sign in with one." Breaks inside a word and between CJK characters add none. `scripts/export-diagrams.mjs` was rerun, so the docs SVGs copy cleanly too. | 9d2170d7 | `fix-UXP2-018-after.png` (selection shown) | Fixed |
| UXP2-019 | With no saved choice the theme follows `prefers-color-scheme`, and follows it again if it changes; the header button saves a choice that then wins. Live: a dark-scheme browser opened dark with nothing saved, a light one opened light, and choosing light on the dark browser stayed light after a reload. | 9d2170d7 | `fix-UXP2-019-after.png` (dark) | Fixed |
| UXP2-124 | Tours save their step per person (see Decisions). Live: Build a team to step 3, the tab closed, a new tab on Home offered "Continue the Build a team tour? You left it at step 3 of 5.", and Resume opened it at Keepers, step 3. | 9d2170d7 | `fix-UXP2-124-after.png`, `fix-UXP2-124-resumed-after.png` | Fixed |
| UXP2-209 | A select in a filter row fills its 140 px filter instead of leaving the rest of it empty. Measured live at 1366 and 1280: every gap on Runs, Escalations, Reports, and Messages is 8 px (Runs had 40 and 20 px gaps). | 3cbe34b8 | `fix-UXP2-209-runs-after.png`, `-escalations-`, `-reports-`, `-messages-after.png` | Fixed |
| UXP2-211 | Header actions keep their natural width: they share the title's row when they fit, and otherwise move to their own row together, right-aligned. Delete is never left alone. Keeper detail has "Back to keepers" and organization detail "Back to organizations" above the title (nine locales). | 3cbe34b8 | `fix-UXP2-211-org-1366-after.png`, `-org-1280-`, `-keeper-1366-`, `-keeper-1280-after.png` | Fixed |
| UXP2-212 | `RangeTabs` keeps its refresh button beside the range group on every page; the range buttons wrap inside their group. Measured at 390x844: the refresh button sits right of the group in en light and de dark. | 3cbe34b8 | `fix-UXP2-212-en-light-after.png`, `fix-UXP2-212-de-dark-after.png` | Fixed |
| UXP2-213 | A time series whose data sits within a tenth of its range (at least 3 buckets, on ranges of 12 or more) draws compact, as a single point already did, with a note naming the span: "All the data in this range falls between 19:15 and 19:45, so the chart is drawn small. Choose a shorter range to see its shape." Reproduced in German on Last day with runs in two 15-minute buckets; Last hour, where the same runs spread over 10 minutes, stays full height. | 3cbe34b8 | `fix-UXP2-213-day-after.png`, `fix-UXP2-213-hour-after.png` | Fixed |

## Changes outside this area

Kept small, for the agents fixing those areas:

- `views/HomeView.jsx`: the first-run card uses the same built-in agent test as the wizard (UXP2-002). The Agents count is unchanged.
- `views/OrganizationDetailView.jsx`: the back link only (UXP2-211).
- Architect and agent wizard strings in English say Secret (UXP2-009); no component changed.

## Verification

- Live checks above, with Playwright on the seeded server, and the Run an agent, Build a team, and resume flows walked to the end.
- vitest: the whole dashboard suite, 76 files and 1,104 tests, passes, including new cases in `tours.test.jsx` (built-in agents, the once-per-person offer, the welcome text, the trail step, saving and resuming a tour), `learn.test.jsx` (accessible names and copied text), and `uxPass2Learning.test.js` (theme and chart density).
- `npm run lint`, `npm run build`, and `scripts/check-em-dash.sh` pass.
- e2e specs updated, not run (port 4173 is shared): `tours/run-an-agent.spec.js` checks the trail tab at the end and adds a reload-and-resume case; `dashboard.spec.js`, `board.spec.js`, `studio.spec.js`, and `architects.spec.js` expect Secret.

## Follow-up after verification

| Item | What changed | Commit | After image | Status |
|---|---|---|---|---|
| Run an agent tour run | The tour opened the newest run, which right after the wizard is `first-keeper`'s tick. The wizard now remembers its test run per tenant, and the tour's `{run}` resolves to that run when it is among the newest 100, else to the newest run a person started (Invoke, Test, Retry, Playground, Pipeline), else the newest. Live: the tour opened the wizard's run while two keeper ticks were newer. | bfa3baac | `fix-UXP2-tour-run-after-2.png` | Fixed |
