# UX pass 1

Design review of the whole dashboard, task LP5 in `archive/LEARNABILITY_PLAN.md`. This file holds the environment the screenshots came from and the reviewers' findings (`UXP1-nnn`).

## Environment

| | |
|---|---|
| Commit | `a7e7829d` (LP4.10), branch `feature/autonomous-agents` |
| Working tree | Clean apart from the two new audit scripts (`dashboard/tests/audit/seed.mjs`, `capture.mjs`). The tours work (LP4.5 to LP4.10) was committed before the capture started, so the shots include it. LP5 recaptures after any later dashboard change |
| Images | None. Server, worker, and fake harness were built from source (`dotnet build -f net10.0`, Debug) and the dashboard was served by the Vite dev server, not an image |
| OS | macOS 26.6 (Darwin 25.6.0, arm64) |
| Node | 24.21.0, Playwright 1.64.0 (Chromium headless shell) |
| .NET SDK | 10.0.403 |
| Server | REST `http://127.0.0.1:18950`, MCP `http://127.0.0.1:18951`, Sqlite |
| Worker | One worker, `uxpass-worker`, health port 18960, fake harness on its `PATH` |
| Dashboard | `http://127.0.0.1:18955` (Vite dev server proxying `/v1.0` to the server) |
| Sign-in | `admin@garrison` / `password` in tenant `default` (development mode) |

Settings changed from their defaults:

| Setting | Value | Default |
|---|---|---|
| `Security.AllowInsecureDefaults` (`GARRISON_ALLOW_INSECURE_DEFAULTS`) | `true` | `false` |
| `Rest.Port`, `Mcp.Port` | 18950, 18951 | 8700, 8701 |
| `Rest.LivenessPort` | 0 (off) | 8702 |
| `Mcp.PublicUrl` | `http://127.0.0.1:18951` | none |
| `Database.Filename` | a file in the scratch directory | `data/garrison.db` |
| `Telemetry.Enabled`, worker telemetry | off | on |
| `AgentMemory.Enabled` | `true`, root in the scratch directory | `false` |
| Worker `HealthPort` | 18960 | 8710 |
| Worker `MaxConcurrentRuns` | 8 | 4 |

No cluster setting was changed. Each capture context starts with cleared browser storage, the setup wizard and the old single tour marked done, the sidebar expanded, and the theme and locale under test.

## How it was captured

`seed.mjs` builds the server, worker, and fake harness into a scratch directory, starts them and the dashboard dev server detached, and seeds them through the REST API only: the gerbil example (played by `scripts/run-autonomy-example.sh`, ending with an escalation a person answered), the site-reliability organization with its first round of ticks, eval set, and change rules, a support-desk organization whose four agents wake each other by urgent mail (an invoke with a trail of three message hops), a fan-out with a failing member and its retry, plain invokes and a conversation, a person's report, a running canary release, two eval runs, a shadow trial, approvals, a pipeline run waiting on review, a studio draft, and an active and a lifted freeze. It writes the record IDs to `seed.json`. `capture.mjs` then signs in and screenshots every page in `navConfig.js`, the detail pages of the seeded records and each of their tabs, the Trail tab in its three views and with a step drawer open, row action menus and the dialogs they open, and forced loading, empty, and error states, at 1366x768, 1280x800, 768x1024, and 390x844, light and dark, in English and German, and in Japanese at 1366x768. The capture blocks every request that would change the server. It writes `coverage.json` (route by viewport by theme by locale, each cell captured or with a reason), `shots.json`, and `mechanical.json` (console errors, sideways scroll, and overflowing text, grouped by route).

The full run on 2026-11-27 took 32 minutes with four browser contexts and took 3,878 shots; three targeted recaptures (Secrets after a secret was seeded, two cells that lost a race with auto refresh, and the prompt template detail after its render preview was allowed through) brought the matrix to 3,994 captured cells and 2,654 skipped cells with reasons, out of 6,648 (277 routes by 24 combinations). Nothing failed.

```bash
cd dashboard
node tests/audit/seed.mjs --out "$SCRATCH/uxpass1"
node tests/audit/capture.mjs --out "$SCRATCH/uxpass1" --workers 4
# a targeted recapture, merged into the same coverage.json:
node tests/audit/capture.mjs --out "$SCRATCH/uxpass1" --routes 'detail-runs-*,trail-*' --viewports 1366x768 --locales en,de
```

## Visual review (LP5.2)

The visual findings are in [ux-pass-1-visual.md](ux-pass-1-visual.md), UXP1-V001 to V040.

## Sense-making review (LP5.3)

The sense-making findings are in [ux-pass-1-sense.md](ux-pass-1-sense.md), UXP1-S001 to S028, with the six tours walked.

## Triage (LP5.4)

The findings are in two files: [ux-pass-1-visual.md](ux-pass-1-visual.md) (UXP1-V001 to V040: 5 High, 20 Medium, 15 Low) and [ux-pass-1-sense.md](ux-pass-1-sense.md) (UXP1-S001 to S028: 3 High, 15 Medium, 10 Low).

On 2026-11-28 the user decided to fix every finding, all 68 including the Low ones, before UX pass 2. They also asked for a seventh guided tour, "Agents on their own", covering keepers, ticks, messages, memory, and escalations, to become the Autonomy hub's tour. That tour resolves UXP1-S009. Nothing is deferred or declined.

Each fix and its before and after evidence is recorded in a `ux-pass-1-fixes-<area>.md` file next to this one.

## Server changes and leftovers (LP5.5)

The five area records (`ux-pass-1-fixes-trail.md`, `-org.md`, `-tables.md`, `-pages.md`, `-learning.md`) left some work to the server or to another page's owner, and one finding, UXP1-S004, had no owner. This last round did that work. Server changes were checked live on a throwaway server built from source (REST 18800, MCP 18801, seeded with `seed.mjs`), since the seeded instance on 18950 runs an older build. After images are in `ux-pass-1/`.

| Finding | Change | Commit | After image | Status |
|---|---|---|---|---|
| UXP1-S001 | `GET .../runs` takes `kind`, `search` (agent or caller name, ignoring case, parameterized `LIKE` with wildcards escaped, at most 200 characters), and `hasHops` (messages sent or received, parent or child runs, fan-out members, so the origin run of a request shows too), in the shared ADO enumeration for Sqlite and Postgresql. The four SDK run filters carry them. The Runs page has its search box back (Agent or caller) and Run kind and Hops filters. | 2b97f843, 3f37908f | `fix-UXP1-S001-after-2.png` | Fixed |
| UXP1-S013 | Each board `unitHealth` row carries `needsAttention` (open escalations or a spent budget). The dashboard's Needs a person reads it and falls back to its own rule on an older server. SDKs model it. | 2b97f843, 3f37908f | `fix-UXP1-S013-after-2.png` | Fixed |
| UXP1-S016 | An empty tree, or one with no unit without a parent, answers `NoRootUnit` on validate, snapshot, and publish; `OneRoot` now means two roots. The dashboard translates it as a problem and as a 409, and the SDK code lists and harnesses use it. | 2b97f843, 3f37908f | `fix-UXP1-S016-after-2.png` | Fixed |
| UXP1-S004 | Run detail links the agent, deployment, node, keeper (by name), the message that woke it, and a shadow copy's live run and trial. Agent detail lists its keepers and organization units; keeper detail links its deployment and unit; chart and board keeper tags and unit names link; report detail names its unit; shadow trial and canary link their deployments, and the trial links its compared runs; the trail drawer links agent and unit. | 16475d4a | `fix-UXP1-S004-after.png` to `-after-4.png` | Fixed |
| UXP1-S007 | Connections' empty state says what a connection is and shows Add connection (the list part was done in 3fae8f91). | 16475d4a | `fix-UXP1-S007-after-2.png` | Fixed |
| UXP1-V008 | Stderr and Approvals on run detail show the same empty note as Child runs. | 3f37908f | `fix-UXP1-V008-after-2.png` | Fixed |
| UXP1-V013 | The board's per-unit Cancel everything in this unit sits in each card's menu, and the Brakes panel's destructive buttons are outlined. Verified, nothing left to change. | 461d23f0, e719c9e8 | `fix-UXP1-V013-after-2.png` | Fixed |
| UXP1-V016 | The runs list shows 14 characters of the run ID (full ID in the tooltip and copy button). `tableWidths.mjs` on the runs list: 0 overflows at 1366 and 1280 in English and German (minimum width 973 px in German at 1280, against 986 px of room). | 3f37908f | `fix-UXP1-V016-after-2.png` | Fixed |
| UXP1-V017 | Transcript tool names wrap at `__`, not inside a word. The run Approvals URL already fit at 1366 and 390. | 3f37908f | `fix-UXP1-V017-after-2.png` | Fixed |
| UXP1-V020 | The error banner has a close button in the banner's own text color, so it keeps the text's contrast in dark. The organization canvas minimap sets React Flow's minimap variables and is dark in dark. | 3f37908f | `fix-UXP1-V020-after-2.png` (minimap, 17 units), `fix-UXP1-V020-after-3.png` (banner) | Fixed |
| UXP1-V027 | Agent revisions use `RowActions`: Publish inline on a draft, Compare otherwise, the rest in the row menu with the same test IDs. The agent Recent runs tab is a table. Vitests and four e2e specs updated; e2e not run. | 3f37908f | `fix-UXP1-V027-after-2.png`, `fix-UXP1-V027-after-3.png` | Fixed |
| UXP1-V033 | Board unit cards drop their border inside the Chart panel, the tree carries the width limit so the root ends where its children do, and board links are no longer underlined. The canvas outline, the check notes, and the problem rows use the small body size. | 3f37908f, c44b27ae | `fix-UXP1-V033-after-2.png` | Fixed |
| UXP1-V035 | The designer's Japanese lead placeholder fits at 1366. The German canvas collapse label ("3 Einheiten darunter ausblenden") wraps inside its card instead of running 5 px past it. | c44b27ae | `fix-UXP1-V035-after-2.png` | Fixed |
| Tours at 390 | A tour step can have a phone target with its own text. Follow a request points at the trail's list note; Build a team points at the unit cards, Add unit, a card's keeper tag, and its budget bar. Walked with Playwright at 390x844 on the seeded instance: all seven tours reach their last step with no skipped step. | 3f37908f | `fix-UXP1-S010-390-after.png`, `fix-UXP1-S026-390-after.png` | Fixed |

Checks for this round: `dotnet build` with 0 warnings; Touchstone `run-trail`, `board`, `organizations`, and `db` suites on Sqlite and Postgresql, 119 of 119 passed; `scripts/run-sdk-harnesses.sh` passed in all four SDKs and the consoles; `scripts/check-api-docs.py` against the throwaway server found every route, tool, and channel documented; `check-em-dash.sh`, `check-csharp-style.sh`, and `check-version.sh` passed. In `dashboard/`, lint and build passed, and the targeted vitests passed (`i18nKeys`, `tooltips`, `tours`, `tableColumnBudget`, `tablePrefs`, `freezes`, and the suites of every touched component). Recaptured with `capture.mjs` against the throwaway server: 577 shots of the affected routes at 1366, 1280, and 390 in English and German, light and dark, none failed, with no sideways scroll and no console errors. The e2e suites were not run.

## Result

All 68 findings are fixed: UXP1-V001 to V040 and UXP1-S001 to S028, each with its change, commit, and after image in one of the five area records or in the table above. Nothing was deferred or declined. Two things stay as the browser decides them: native date inputs and the file picker's "No file chosen" follow the browser's language (UXP1-V035), and the e2e specs written or changed during LP5.5 were not run, under the targeted-tests rule. UX pass 2 (LP6) rechecks the whole dashboard on a fresh instance.

