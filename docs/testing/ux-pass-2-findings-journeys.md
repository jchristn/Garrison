# UX pass 2: persona journeys (LP6.2)

The LP6.2 journeys for the organization designer, the operator investigating a failure, the restricted viewer, and the careless user, run on the same Docker Compose instance as LP6.1 ([UX_PASS_2.md](UX_PASS_2.md) has the environment). Nothing was fixed during the pass. Each finding waits for a decision in LP6.4.

The journeys ran at commit `f8bcadfd` on `feature/autonomous-agents`, on 2026-11-29 between 01:53 and 02:27 UTC (the dashboard shows Pacific time, so 6:09 PM on Nov 28 is 02:09Z). Every journey used its own tenant, `journeys`, so nothing in `default` was read for a decision or changed. Chromium came from the worktree's Playwright 1.64.0, at 1366x768 in the light theme and English unless a finding says otherwise, with one browser profile per persona.

## Coverage

| Journey | Persona | Signed in as | Result |
|---|---|---|---|
| First run, wizard, Learn, Run an agent tour, first trail | First-time evaluator | `admin@garrison` in `default` | Covered by LP6.1. See [UX_PASS_2.md](UX_PASS_2.md) and UXP2-001 to UXP2-019 |
| Build the site reliability shape from Blank in the Design tab, add keepers and budgets, add a change rule, publish | Organization designer | `designer@journeys` (Editor) | Covered. Published as revision 1, but only after leaving the canvas to apply a manifest, because no form could make a deployment (UXP2-101). One of the example's two change rules cannot be written in the dashboard (UXP2-104) |
| A request into an organization fails two hops in; find it from Home, open the trail, find the failing step and its cause, freeze the unit | Operator | `operator@journeys` (AgentOperator) | Covered. Home to cause took four clicks. Cause to freeze took six pages (UXP2-114) |
| Trail with redacted steps, no canvas edits, clear reasons | Restricted viewer | `viewer@journeys` (Viewer), then `support@journeys` (a custom read-only role) | Covered. The built-in Viewer role reads every step, so no step was redacted for it. Redaction needed a custom role, and the dashboard cannot put permissions into one (UXP2-118), so the mapping was made over REST as the administrator |
| Drag members into loops, delete a unit with keepers, close the tab mid-tour, resize to 390 mid-canvas | Careless user | `designer@journeys` (Editor) | Covered. Loops are refused cleanly. Deleting a unit leaves its keeper running (UXP2-123) |

Not covered here: the dark theme, keyboard-only use of the canvas, and other languages. LP6.3 reruns `capture.mjs` across every route and covers those.

Three LP6.1 findings came up again and are not filed twice. A trail step link drops `tab=trail` (UXP2-006): the operator's step URL was `/runs/run_mx17az5y_ThpVvA4mhc0KEgH6oDr?step=run_mx17az5y_ThpVvA4mhc0KEgH6oDr`. Every keeper the designer made shows Last tick "Not reported", and Home counts all five as needing attention (UXP2-013). Learn's diagram text still runs words together ("wakesource", "Quiet,Acted", UXP2-018). UXP2-101 below is very likely the same root cause as UXP2-005, with a much larger effect on this persona.

## How each journey went

**Organization designer.** The designer read the example's README, chose New from template, then Blank, and named the organization `site-reliability`. The README assumes the five agents exist, so the designer made them with New agent in the canvas palette. The palette kept saying "This tenant has no agents yet" until a reload (UXP2-103), though typing a name into the lead field worked. Units, the root lead, the curator as a member (dragged from the palette), and both peer lines went in without trouble, and the live checks stayed at zero problems throughout. The keepers are where the journey stopped. The canvas keeper form wants a deployment, the agents had none, and no form in the dashboard could make one (UXP2-101, UXP2-102). The designer got past it by writing five Deployment documents on `builtin/fake` and applying them on Import / Export, then created the five keepers from the canvas with tick and day budgets. Unit budgets worked, including a clear `BudgetExceedsParent` message for 30 USD under a 10 USD parent. The "Keeper wake tuning" rule went in from the Rules tab with both interval limits. The "Dependency unit hires" rule could not, since the form has no eval gate (UXP2-104). Publish showed a diff and published revision 1.

**Operator.** The request needed a three-unit organization (`incident-desk`: desk, triage, database) whose leads pass an urgent message down the chain, with the database lead set to fail. The setup was done the way an operator would do it, by applying a manifest on Import / Export as the administrator. The `autonomy-script` profile was copied from the site reliability example, and the fixer ran on `builtin/fake` with a 10 second timeout and a 30 second delay. Two things went wrong in the setup and are filed. The administrator's own request never woke the second agent (UXP2-111), so the request was sent over REST as `designer@journeys`. The documented `exitCode` parameter did not make the fake fail (UXP2-112), hence the timeout. The operator then started on Home. The Failed card said 0 (UXP2-110), but Recent failures, below the API chart, listed `fixer-agent Timed out`. From there it was the run page, whose "Why this run failed" box is good, then the Trail tab, which showed three lanes, two message hops, and the failing step outlined in red, and then the step drawer with the cause ("Run exceeded its deadline of 10 seconds"). Freezing the unit was the hard part (UXP2-113, UXP2-114). Once frozen, a new request stopped at the frozen unit: the triage agent's message to the fixer came back `Rejected` with reason `Frozen`.

**Restricted viewer.** As the built-in Viewer, every trail step was readable. On the Design tab every editing control was disabled, with a tooltip naming the missing permission, and the Rules tab printed its reason inline. Drag and Delete did nothing and sent no request. To see redaction, the administrator built a support role that reads runs, agents, and organizations but not agent mail. With that role, both message steps became "Message (hidden)", a banner explained why, and the hidden step's drawer said "You do not have permission to read this Message". The run page was less careful than the trail (UXP2-120).

**Careless user.** Dragging the root lead onto a child's lead row, adding a member who already sits in another unit, making a second root, and moving a unit under one below it were all refused or impossible. The Reports to list leaves out a unit's own descendants, and Ctrl+Z put a moved unit back. The refusal texts say the same rule twice (UXP2-122). Removing a unit whose lead has a keeper went through without a word about the keeper (UXP2-123). Closing the tab on step 3 of the Build a team tour lost the tour entirely (UXP2-124). Resizing to 390 wide in the middle of a budget edit swapped the canvas for cards, with no horizontal overflow, but dropped the edit (UXP2-125).

## Findings

29 findings: 2 High, 11 Medium, 16 Low.

| ID | Severity | Persona | Summary |
|---|---|---|---|
| UXP2-101 | High | Designer | In a new tenant no dashboard form can make a deployment: the Connection list is empty and the built-in connections are hidden |
| UXP2-118 | High | Administrator (viewer setup) | The dashboard cannot put permissions into a custom role |
| UXP2-102 | Medium | Designer | The canvas keeper form offers an empty Deployment list with no way forward, and Cancel drops what was typed |
| UXP2-103 | Medium | Designer | Agents made with New agent do not appear in the palette or the lead list until a reload |
| UXP2-104 | Medium | Designer | The change rule form has no eval gate, so the example's hiring rule cannot be written in the dashboard |
| UXP2-109 | Medium | Designer, careless user | The tour and ORGANIZATIONS.md say units nest and lines are peer lines; the canvas draws reporting lines between separate boxes |
| UXP2-110 | Medium | Operator | Home's Failed card says 0 while Recent failures lists a timed-out run |
| UXP2-111 | Medium | Operator (setup) | A system administrator's request in another tenant never wakes the next agent, and nothing on screen says why |
| UXP2-113 | Medium | Operator | The step drawer's unit link opens the Design tab without selecting the unit |
| UXP2-114 | Medium | Operator | Freezing the unit behind a failing step takes six pages, and Freeze something has no Unit option |
| UXP2-123 | Medium | Careless user | Removing a unit whose lead has a keeper says nothing about it, and the keeper keeps waking outside the organization |
| UXP2-105 | Medium | Designer | At 1366x768 the Design canvas starts at the bottom edge of the screen |
| UXP2-120 | Medium | Restricted viewer | The run page offers Retry run to a read-only user and answers with a generic refusal |
| UXP2-106 | Low | Designer | Canvas keeper chips say "Next wake 58 seconds ago" after the tick ran |
| UXP2-107 | Low | Designer | The publish diff names keepers by mandate identifier |
| UXP2-108 | Low | Designer | New keeper is offered on a position that already has one (Question) |
| UXP2-112 | Low | Operator (setup) | The fake harness's documented `exitCode` parameter leaves the run Succeeded |
| UXP2-115 | Low | Operator | The board says nothing needs attention while a unit's run just timed out (Question) |
| UXP2-116 | Low | Operator | The trail's Reply node says Succeeded although the work failed two hops later (Question) |
| UXP2-117 | Low | Operator, viewer | The run page's sticky tabs cover the trail summary, and lane names scroll away |
| UXP2-119 | Low | Restricted viewer | The Design tab keeps its editing instructions for a read-only user, with reasons only on hover |
| UXP2-121 | Low | Restricted viewer | Fit view's tooltip talks about "every agent of the app" |
| UXP2-122 | Low | Careless user | Refusal messages state the same rule twice |
| UXP2-124 | Low | Careless user | Closing the tab mid-tour loses the tour, with no way to resume (Question) |
| UXP2-125 | Low | Careless user | Narrowing below 768 px mid-edit drops the selected unit and an unsaved budget |
| UXP2-126 | Low | Designer | Home shows Nodes ready 2 / 2 beside "No worker nodes registered" |
| UXP2-127 | Low | All tenant users | The header shows the tenant's identifier, not its name |
| UXP2-128 | Low | Administrator | The tenant switcher does not list a tenant created a moment ago |
| UXP2-129 | Low | Administrator | Two resource types in the permission form are lowercase |

Severity follows [ux-pass-2-findings-compose.md](ux-pass-2-findings-compose.md): High means a user gets stuck or is misled, Medium is confusing but recoverable, Low is wording or polish.

## High

### UXP2-101 (High): in a new tenant no dashboard form can make a deployment

- **Route or doc:** Agents, Deployments, Add deployment, step 2 Harness (`/dashboard/agents?tab=deployments`); Connections (`/dashboard/connections`), Add connection; the canvas keeper form.
- **Persona:** organization designer (Editor). Also seen as the system administrator in the same tenant.
- **Viewport, theme:** 1366x768, light.
- **Category, oracle:** Defect. Oracle: another surface. `GET /v1.0/api/tenants/ten_mx16s4vx_bOhBcqWfWPE4FNcQRMW/harness-profiles` as the same designer returns `totalRecords: 10`, every one `isBuiltIn: true`, including `builtin/fake`. The Connections page itself says "Built-in connections are read-only. Clone one to change it."
- **Steps:** in a new tenant, open Agents, Deployments, Add deployment. Fill Basics (name `uptime-keeper-fake`, agent `uptime-keeper`) and choose Next.
- **Expected:** the Connection list offers the built-in connections, at least `builtin/fake`, so the agent can run with no credentials.
- **Actual:** the Connection list is empty, with "Configure a saved connection first." under it. Connections says "No connections yet", and Add connection's Connection type list holds only "Custom harness". There is nothing to clone and nothing to choose. The designer cannot finish a deployment, so cannot finish a keeper (UXP2-102), so cannot finish the journey without leaving the forms. The way through was to write Deployment documents with `harnessProfile: builtin/fake` by hand and apply them on Import / Export, which only works if you already know the built-in's name from MANIFESTS.md. The same thing happened to the administrator, so it is not a permission problem.
- **Evidence:** `journey-designer-19-deployment-harness.png`, `journey-designer-20-connections.png`, `journey-designer-21-add-connection.png`, `journey-designer-17-keeper-no-deployment.png`.
- **Relation:** UXP2-005 (Connections says "No connections yet" in `default`) is probably the same cause. There it was confusing. Here it blocks the journey.
- **Suggestion:** list the built-in connections in the Connection picker and on Connections (read-only, with Clone), and seed Connection type from them.

### UXP2-118 (High): the dashboard cannot put permissions into a custom role

- **Route or doc:** Access, Roles, Add role and Edit role; Access, Roles, Permissions, Add permission; `docs/SECURITY.md` line 176.
- **Persona:** the administrator setting up the restricted viewer.
- **Category, oracle:** Gap. Oracle: the Roles page ("Roles group permissions. Built-in roles are read-only; clone one to customize." and "A role is a named bundle of permissions") and SECURITY.md line 176, which maps permissions to roles with `POST .../role-permissions`.
- **Steps:** Access, Roles, Add role `SupportViewer`. Permissions, Add permission `read-runs-agents-orgs` (Permit, Read, on Run, Agent, Organization). Then look for a way to put that permission in the role.
- **Expected:** the role's page or dialog lists its permissions and lets you add and remove them, or the permission form has a Role field.
- **Actual:** the role dialog has Name, Description, and Active. The permission dialog has no role. The row menu offers View, Edit, Duplicate, View JSON, and Delete. The dashboard's API client defines `createRolePermission`, and no page calls it. A custom role made in the dashboard therefore grants nothing, and a duplicated built-in role cannot be narrowed. The mapping for this journey was made with `POST /role-permissions` as the administrator.
- **Evidence:** `journey-viewer-06-admin-create-permission.png`, `journey-viewer-07-admin-role-detail.png`, `journey-viewer-08-admin-role-actions.png`; `grep -rn createRolePermission dashboard/src` finds only `utils/api.js`.
- **Suggestion:** a Permissions section on the role dialog, with add and remove.

## Medium

### UXP2-102 (Medium): the canvas keeper form offers an empty Deployment list with no way forward

- **Route or doc:** organization Design tab, unit panel, Keepers tab, New keeper.
- **Persona:** organization designer.
- **Category, oracle:** Friction. Oracle: ORGANIZATIONS.md line 96 ("create a new keeper with the keeper form (the agent is filled in, and the new keeper is attached to the position)").
- **Steps:** with a unit selected whose lead has no deployment, open Keepers, New keeper. Fill Name and Objective. Save.
- **Expected:** the form says the agent has no deployment yet and offers a way to make one, or does not offer New keeper until it can work.
- **Actual:** Deployment is an empty list. Save highlights it with "Choose the deployment its ticks run on." with nothing to choose. Cancel closes the form at once and loses the name and objective already typed.
- **Evidence:** `journey-designer-16-new-keeper-form.png`, `journey-designer-17-keeper-no-deployment.png`.

### UXP2-103 (Medium): agents made with New agent do not appear in the palette or the lead list until a reload

- **Route or doc:** organization Design tab, People palette, New agent; the Add unit bar's Lead agent field.
- **Persona:** organization designer.
- **Category, oracle:** Defect. Oracle: the product contradicts itself. The same Lead agent field accepts `reliability-lead` typed in full, so the agent exists.
- **Steps:** on a new organization's Design tab, choose New agent and save five agents. Look at the palette and the Lead agent suggestions.
- **Expected:** each new agent appears in the palette and can be dragged.
- **Actual:** the palette still says "This tenant has no agents yet." and the lead field's suggestion list is empty. After a reload all five are there.
- **Evidence:** `journey-designer-09-palette-empty-after-new-agents.png`, `journey-designer-10-palette-after-reload.png`.

### UXP2-104 (Medium): the change rule form has no eval gate

- **Route or doc:** Design tab, Rules tab, Add rule; `examples/autonomous/site-reliability-org/change-rules.json`; ORGANIZATIONS.md line 121 ("Add rules afterwards on the Rules tab"); EXECUTIVES.md lines 122 and 123.
- **Persona:** organization designer.
- **Category, oracle:** Gap. Oracle: the example README and EXECUTIVES.md, which define `gateEvalSet` and `gateThreshold` on a rule.
- **Steps:** select `dependencies`, Rules, Add rule, tick Add worker.
- **Expected:** fields for the eval set and threshold that hold the hire back, as in the example's "Dependency unit hires" rule.
- **Actual:** the form has classes, limits, In force, and Expires. Nothing mentions an eval set, before or after choosing Add worker, and nothing in the dashboard source writes `gateEvalSet`. A designer following the docs can add the wake tuning rule but not the hiring rule.
- **Evidence:** `journey-designer-31-add-worker-rule-no-gate.png`, `journey-designer-30-rule-saved.png` (the rule that did save).

### UXP2-109 (Medium): the tour and ORGANIZATIONS.md describe nested boxes and peer lines; the canvas draws reporting lines between separate boxes

- **Route or doc:** Build a team tour, step 1 "The canvas"; ORGANIZATIONS.md line 81 ("Units are drawn as boxes nested inside their parents, so the reporting lines are the nesting itself").
- **Persona:** organization designer, careless user.
- **Category, oracle:** Documentation, or Defect in the tour copy. Oracle: the canvas itself.
- **Expected:** the words match the picture.
- **Actual:** the tour says "Each box is a unit, with its lead and members at the top and the units that report to it inside. Lines between boxes are peer lines". On the canvas it sits over, `desk`, `triage`, and `database` are separate boxes in a column joined by solid lines, and those lines are reporting lines. The organization has no peer lines. Peer lines are the dotted ones between siblings. A designer who believes the tour reads the chart wrongly.
- **Evidence:** `journey-careless-09-tour-step1.png`, `journey-designer-14-peer-lines.png` (solid reporting lines and dotted peer lines together).

### UXP2-110 (Medium): Home's Failed card says 0 while Recent failures lists a timed-out run

- **Route or doc:** Home.
- **Persona:** operator.
- **Category, oracle:** Defect. Oracle: the product contradicts itself on one page.
- **Steps:** with one run Timed out in the last hour, open Home and reload it.
- **Expected:** Failed counts it, or the card says it counts only `Failed`.
- **Actual:** "FAILED 0, Last 24 hours". Below the API chart, out of view at 768 px tall, Recent failures says "fixer-agent Timed out, 38 seconds ago". An operator scanning the cards concludes nothing failed.
- **Evidence:** `journey-operator-02-home.png`, `journey-operator-03-home-recent-failures.png`.

### UXP2-111 (Medium): a system administrator's request in another tenant never wakes the next agent

- **Route or doc:** Invoke as `admin@garrison` with the tenant switcher on `journeys`; Autonomy, Messages.
- **Persona:** operator setting up the test (as the administrator); any administrator trying an organization in a tenant they created.
- **Category, oracle:** Defect, or at least a missing explanation. Oracle: MESSAGING.md line 69 (an urgent message to an agent with no keeper starts a `Message` run).
- **Steps:** as the system administrator, switch to `journeys` and invoke `intake-agent`, whose deployment sends an urgent message to `triage-agent`.
- **Expected:** the triage agent wakes, or the message says why it waits.
- **Actual:** the invoke succeeds and the tool result says `"status":"Queued","wokeRecipient":false`. Autonomy, Messages shows the message Queued with no rejection and no reason. The only explanation is a server log line, and it reads badly: `waits in the inbox: The user Message amg_mx178ucu_fiQnwbIfIEoGdc5hn0Z runs as is missing or inactive. Save it again to run as yourself.` The wake runs as the person behind the request, and the administrator's user belongs to `default`, not `journeys`. The same request sent by a `journeys` user woke both hops at once. The stuck message rode along on that later wake.
- **Evidence:** `journey-operator-00-admin-message-stuck-queued.png`; `docker logs garrison-server` at 02:07:43Z.
- **Suggestion:** show the reason on the message (a "waiting" note like the rejection column), and fix the log sentence.

### UXP2-113 (Medium): the step drawer's unit link opens the Design tab without selecting the unit

- **Route or doc:** Trail step drawer, Unit "database in incident-desk".
- **Persona:** operator.
- **Category, oracle:** Defect. Oracle: the same page selects a unit from `?unit=database`.
- **Steps:** open the failing step's drawer and click the unit.
- **Expected:** the organization opens with `database` selected.
- **Actual:** the link is `...?tab=design&unit=oun_mx178am4_ppNhlgUd5KdQvJf1frD`. The page opens at the top of the Design tab with nothing selected. With `unit=database` the unit is selected, so the page reads names and the link writes identifiers. The Design tab is also an odd landing for an operator, who cannot edit there.
- **Evidence:** `journey-operator-09-unit-link-design-tab.png`.

### UXP2-114 (Medium): freezing the unit behind a failing step takes six pages

- **Route or doc:** Trail step drawer; Autonomy, Freezes, Freeze something; Organizations, Board; `docs/BRAKES.md` lines 192 to 201.
- **Persona:** operator (AgentOperator).
- **Category, oracle:** Friction. Oracle: LP6.2's operator journey, and BRAKES.md, which lists `OrgUnit` as a freeze target.
- **Steps:** from the failing step, try to freeze its unit.
- **Expected:** a Freeze unit action next to the unit in the drawer or on the unit, or at least `Unit` in Freeze something.
- **Actual:** the drawer has no brake. Its unit link goes to the Design tab (UXP2-113), and the Chart tab has none either. Autonomy, Freezes says "Units and whole organizations are frozen from their board", and its Freeze something offers only Agent, Deployment, Keeper, and App. The path that worked was Organizations, Board tab, pick the organization, Open board, scroll to Brakes, choose the unit, Freeze unit, confirm. BRAKES.md's "Where it shows up" lists REST, MCP, WebSocket, notifications, metrics, and SDKs but not the dashboard, so the docs do not help.
- **Evidence:** `journey-operator-08-step-drawer.png`, `journey-operator-11-freezes-tab.png`, `journey-operator-12-freeze-something.png`, `journey-operator-13-board.png`, `journey-operator-15-freeze-unit-dialog.png`, `journey-operator-16-unit-frozen.png`.

### UXP2-123 (Medium): removing a unit whose lead has a keeper says nothing about the keeper

- **Route or doc:** Design tab, People, Remove unit; the Publish changes dialog; Autonomy, Keepers.
- **Persona:** careless user.
- **Category, oracle:** Friction. Oracle: `SIMULATED_USER_TESTING.md` ("destructive actions confirm first and say what they will destroy"), and BRAKES.md and ORGANIZATIONS.md, which tie unit budgets and freezes to positions in the live revision.
- **Steps:** select `uptime`, whose lead `uptime-keeper` has the active keeper `uptime-watch`. Remove unit, confirm, then Publish changes.
- **Expected:** the confirmation says the lead's keeper keeps running outside the organization, or offers to pause it. The publish checks warn.
- **Actual:** the confirmation reads "Remove unit uptime from organization site-reliability in this draft? Peer lines that name it go too." The publish diff lists the unit removed and a peer line changed, and the checks say "No problems found." After publish, `uptime-watch` is still Active and waking every 15 minutes, now outside the organization's budget, freezes, and chain of command. The confirmation also calls a live organization's working tree "this draft".
- **Evidence:** `journey-careless-06-remove-unit-with-keeper-confirm.png`, `journey-careless-07-after-remove-unit.png`, `journey-careless-08-publish-after-remove.png`.

### UXP2-105 (Medium): at 1366x768 the Design canvas starts at the bottom edge of the screen

- **Route or doc:** organization Design tab.
- **Persona:** organization designer.
- **Category, oracle:** Friction. Oracle: the simulated user's expectation. LP6.1's UXP2-008 is the same shape on the Trail tab.
- **Actual:** on a new organization the header, explainer, detail grid, tab strip, notice, and add-unit bar take the first 735 px, and the canvas starts at the bottom edge. Every canvas step in this journey began with a scroll, and the palette, the canvas, and the unit panel never fit on one screen together.
- **Evidence:** `journey-designer-04-blank-design-tab.png`, `journey-designer-08-root-added.png`.

### UXP2-120 (Medium): the run page offers Retry run to a read-only user and answers with a generic refusal

- **Route or doc:** run detail page (`/dashboard/runs/{id}`) as `support@journeys`.
- **Persona:** restricted viewer.
- **Category, oracle:** Friction. Oracle: the Design tab and the board, which disable such buttons and name the permission ("You may not do this. It needs Create on Freeze.").
- **Actual:** Retry run is enabled. Clicking it shows "You do not have permission for this action." twice, with no permission named. Open the deployment is a live link to a list that answers "Requires Read on Deployment". The hidden step's drawer likewise says the reader lacks permission without naming `Read` on `AgentMessage`.
- **Evidence:** `journey-viewer-12-support-retry-run.png`, `journey-viewer-13-support-open-deployment.png`, `journey-viewer-11-support-hidden-step-drawer.png`.

## Low

### UXP2-106 (Low): canvas keeper chips say "Next wake 58 seconds ago" after the tick ran

- **Route or doc:** Design tab, unit boxes and the Keepers tab.
- **Persona:** organization designer. **Category, oracle:** Defect. Oracle: Autonomy, Keepers, which said "in 13 minutes" at the same moment, and the Runs list, which showed the ticks Succeeded.
- **Actual:** after creating keepers, the canvas kept the first next-wake time and counted up from it ("Next wake 2 minutes ago") with Live updates on. A reload showed "in 13 minutes".
- **Evidence:** `journey-designer-27-keepers-root-next-wake-ago.png`, `journey-designer-34-autonomy-keepers.png`.

### UXP2-107 (Low): the publish diff names keepers by mandate identifier

- **Route or doc:** Publish changes dialog. **Persona:** organization designer. **Category, oracle:** Friction. Oracle: every other part of the page names keepers (`uptime-watch`).
- **Actual:** "Lead keeper mdt_mx173rfh_Jpxb6TSirRgH0KPqC71" and "memory-curator [mdt_mx174gez_gD0scTCrqfudhf48iOO]".
- **Evidence:** `journey-designer-32-publish-dialog.png`.

### UXP2-108 (Low): New keeper is offered on a position that already has one

- **Route or doc:** Design tab, Keepers tab. **Persona:** organization designer. **Category, oracle:** Question. Oracle: the tab's own text, "Each position in the unit can carry one."
- **Actual:** under `reliability-lead`, with `reliability-lead-brief` attached and Active, the tab still offers New keeper. Not clicked, so what it does to the attached keeper is unknown.
- **Evidence:** `journey-designer-24-keepers-attached.png`.

### UXP2-112 (Low): the fake harness's documented `exitCode` parameter leaves the run Succeeded

- **Route or doc:** `docs/HARNESSES.md` line 295; deployment parameter `exitCode: "3"` on `builtin/fake`.
- **Persona:** operator setting up a failing member. **Category, oracle:** Documentation. Oracle: HARNESSES.md lists `exitCode` among the parameters with no note.
- **Actual:** run `run_mx17aak4_bpM6U75nNvnn6eAhxlS` has `status: Succeeded`, `outcome: Succeeded`, `exitCode: 3`. The built-in fake's success policy follows the final event, and the CLI's `--fail` has no deployment parameter. The operator fell back to a timeout to get a failure.
- **Evidence:** `GET .../runs/run_mx17aak4_bpM6U75nNvnn6eAhxlS` in the session.
- **Suggestion:** document that `exitCode` alone does not fail the run, and add a `fail` parameter.

### UXP2-115 (Low): the board says nothing needs attention while a unit's run just timed out

- **Route or doc:** Board of `incident-desk`. **Persona:** operator. **Category, oracle:** Question. Oracle: the board's description ("what needs a decision").
- **Actual:** every unit's health is "Unknown" and "Needs attention (0): Nothing needs the board right now", a minute after the database unit's run timed out. The board reads reports and escalations only, so a failure that nobody reported never reaches it. That may be intended.
- **Evidence:** `journey-operator-14-board-incident-desk.png`.

### UXP2-116 (Low): the trail's Reply node says Succeeded although the work failed two hops later

- **Route or doc:** Trail, Sequence view. **Persona:** operator. **Category, oracle:** Question. Oracle: TRAILS.md line 39 (the Reply stands for the first run's terminal state).
- **Actual:** "Reply to designer@journeys, Succeeded" sits beside a red Failures 1. It is accurate by the docs, but the caller's lane reads as if their request succeeded.
- **Evidence:** `journey-operator-07-trail-failing-step.png`.

### UXP2-117 (Low): the run page's sticky tabs cover the trail summary, and lane names scroll away

- **Route or doc:** run detail, Trail tab. **Persona:** operator, restricted viewer. **Category, oracle:** Defect (layout).
- **Actual:** scrolled down to the failing step, the sticky Artifacts to Trail tab strip sits over the summary cards and over the redaction notice. The lane headers (agent and unit) scroll out of the inner trail pane, so the red step has no lane name in view.
- **Evidence:** `journey-operator-07-trail-failing-step.png`, `journey-viewer-10-support-trail-redacted.png`.

### UXP2-119 (Low): the Design tab keeps its editing instructions for a read-only user

- **Route or doc:** Design tab as `viewer@journeys`. **Persona:** restricted viewer. **Category, oracle:** Friction.
- **Actual:** every control is disabled with a good tooltip, but the page still says "Changes save to the working tree at once", "Drag an agent onto a unit to add it as a member", and "Select a unit to edit its members". Nothing says up front that the canvas is read-only for this user. Reasons show only on hover, so a touch user never sees them. The Rules tab is the exception and prints its reason inline.
- **Evidence:** `journey-viewer-01-design-tab-top.png`, `journey-viewer-02-design-unit-selected.png`, `journey-viewer-05-rules-tab.png`.

### UXP2-121 (Low): Fit view's tooltip talks about "every agent of the app"

- **Route or doc:** Design tab toolbar. **Persona:** restricted viewer. **Category, oracle:** Defect (copy).
- **Actual:** "Zoom and pan so every agent of the app is visible." on an organization's canvas.

### UXP2-122 (Low): refusal messages state the same rule twice

- **Route or doc:** Design tab toasts. **Persona:** careless user. **Category, oracle:** Defect (copy).
- **Actual:** "This agent already leads another unit. An agent leads at most one unit per organization. An agent leads at most one unit of an organization; reliability-lead already leads reliability." and "An organization has exactly one root unit, the one without a parent. An organization has one root unit; reliability and latency have no parent." The dashboard's sentence and the server's sentence are joined.
- **Evidence:** `journey-careless-01-drag-root-lead-onto-child.png`, `journey-careless-05-second-root.png`.

### UXP2-124 (Low): closing the tab mid-tour loses the tour

- **Route or doc:** Learn, Tour: Build a team. **Persona:** careless user. **Category, oracle:** Question.
- **Steps:** start the tour, go to step 3, close the tab, open the dashboard again in a new tab, then the URL the tour was on.
- **Actual:** no tour, no "resume" offer, and nothing on Learn marks it started. The URL still carries the tour's `unit=desk&panel=keepers`, so the page reopens on the Keepers tab with no explanation. Nothing about tours is kept in local or session storage.
- **Evidence:** `journey-careless-10-tour-step3-before-close.png`, `journey-careless-11-reopen-home-after-close.png`, `journey-careless-12-reopen-tour-url.png`, `journey-careless-13-learn-after-closed-tour.png`.

### UXP2-125 (Low): narrowing below 768 px mid-edit drops the selected unit and an unsaved budget

- **Route or doc:** Design tab. **Persona:** careless user. **Viewport:** 1366x768, then 390x844, then 1366x768. **Category, oracle:** Friction.
- **Actual:** with `latency` selected and `1.5` typed into its Day budget, narrowing the window swaps the canvas for the cards, as documented, and the page has no horizontal overflow. The selection and the typed value are gone, and widening again does not bring them back.
- **Evidence:** `journey-careless-14-before-resize.png`, `journey-careless-15-after-resize-390.png`, `journey-careless-16-back-to-1366.png`.

### UXP2-126 (Low): Home shows Nodes ready 2 / 2 beside "No worker nodes registered"

- **Route or doc:** Home as an Editor. **Persona:** organization designer. **Category, oracle:** Defect. Oracle: the same page.
- **Actual:** the cards say "NODES READY 2 / 2" and "CONTROL PLANE READY 1 / 1". The Nodes panel below says "Control nodes are not available: the server is older than this console, or you may not read nodes." and "No worker nodes registered. Start Garrison.Worker or scale the worker StatefulSet." The second is untrue, and the first guesses at a reason the console could know.
- **Evidence:** `journey-designer-35-home-nodes-contradiction.png`.

### UXP2-127 (Low): the header shows the tenant's identifier, not its name

- **Route or doc:** the top bar, for every user who is not a system administrator. **Category, oracle:** Friction.
- **Actual:** "Tenant ten_mx16s4vx_bOhBcqWfWPE4FNcQRMW" where the administrator sees "journeys". At 390 px it is cut to "ten_mx16s4vx_...".
- **Evidence:** `journey-designer-01-home-editor.png`, `journey-careless-15-after-resize-390.png`.

### UXP2-128 (Low): the tenant switcher does not list a tenant created a moment ago

- **Route or doc:** Access, Tenants, Add tenant; the header's Switch tenant list. **Persona:** administrator. **Category, oracle:** Defect.
- **Actual:** after saving `journeys`, the Tenants table listed it but Switch tenant still held only "Default". After a reload it held "journeys, Default".
- **Evidence:** driver log for the step (`Default | after reload: journeys,Default`).

### UXP2-129 (Low): two resource types in the permission form are lowercase

- **Route or doc:** Access, Permissions, Add permission. **Persona:** administrator. **Category, oracle:** Defect (copy).
- **Actual:** "model price" and "usage quota" among Title Case names such as "Agent revision" and "Prompt template". The built-in permission rows repeat them.
- **Evidence:** `journey-viewer-06-admin-create-permission.png`.

## What was left on the instance

Everything below is in the `journeys` tenant (`ten_mx16s4vx_bOhBcqWfWPE4FNcQRMW`). Nothing in `default` was created, changed, or deleted.

| Record | Details |
|---|---|
| Tenant | `journeys`, made by `admin@garrison` from Access, Tenants |
| Users | `designer@journeys` (Editor), `operator@journeys` (AgentOperator), `viewer@journeys` (Viewer), `support@journeys` (SupportViewer). All have password `Journeys-pass-1` and the TenantMember assignment Garrison adds |
| Custom role | `SupportViewer`, with the permission `read-runs-agents-orgs` (Permit Read on Run, Agent, Organization), mapped over REST |
| Organizations | `site-reliability` (revision 2: `reliability`, `latency`, `dependencies`; `uptime` removed by the careless user) and `incident-desk` (revision 1, with unit `database` frozen by `operator@journeys`) |
| Agents and deployments | `reliability-lead`, `uptime-keeper`, `latency-keeper`, `dependency-keeper`, `memory-curator` with `*-fake` deployments on `builtin/fake`; `intake-agent`, `triage-agent` on `autonomy-script`; `fixer-agent` on `builtin/fake` with a 10 second timeout |
| Harness profile | `autonomy-script`, copied from the site reliability example |
| Keepers | Five, all Active, four every 15 minutes and `memory-curation` daily. They keep adding Keeper tick runs, and `uptime-watch` now runs outside any organization (UXP2-123) |
| Change rule | `Keeper wake tuning` on `site-reliability` / `reliability` |
| Freeze | Organization unit `database` in `incident-desk` |

To remove all of it, delete the `journeys` tenant from Access, Tenants as the administrator, or tear down the stack as UX_PASS_2.md describes.
