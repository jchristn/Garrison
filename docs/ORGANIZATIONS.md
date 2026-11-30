# Organizations

An organization gives a group of agents a shape: who leads whom, who may talk to whom, what they share, and how much they may spend. It is a tree of units. Each unit has a lead agent, members, and optionally an app, peer lines to other units, and budgets. The lead of the root unit is the organization's CEO, and above the CEO sits the board: the people who run the organization ([BOARD.md](BOARD.md)).

Escalations, reports, memory, messaging, freezes, and budgets all read the same structure, so an agent's manager is the same agent whichever feature asks. Nothing in an organization takes effect until a person publishes a revision of it.

An organization has:

| Field | Meaning |
|---|---|
| `name` | 1 to 128 characters, unique in the tenant |
| `description` | For people, at most 2000 characters |
| `mission` | What the organization exists to do, at most 8000 characters. Member runs see it through `builtin/org-context` |
| `status` | `Draft` until the first publish, then `Active`. `Frozen` while an Organization freeze holds it. `Retired` when a person retires it |
| `budgetFreezeMarginPercent` | How far past a unit budget, in percent, a subtree may spend before the budget guard freezes the unit. 0 to 100, default 10; 0 freezes at the cap ([Budgets](#budgets)) |
| `credentialGrants` | Names of the secrets the organization's executives may bind to the workers below them, or `["*"]` for every secret in the tenant. Empty by default. Saving a change needs Execute on each named secret (`"*"`: on Secret across the tenant), fails with field code `SecretUseDenied` otherwise, and warns `SecretNotFound` for a name with no secret yet. Leaving it out of an update keeps it. Board-owned: no executive draft can change it ([Credential grants](EXECUTIVES.md#credential-grants)) |
| `rootUnitId` | The root unit of the working tree. Set by the server |
| `currentRevisionId`, `currentRevisionNumber` | The live revision, or none before the first publish. Set by the server |

Identifiers start with `org_` for organizations, `oun_` for units, and `orv_` for revisions. An organization lives in one tenant.

For a complete organization to apply and watch, see [examples/autonomous/site-reliability-org](../examples/autonomous/site-reliability-org/README.md): a reliability lead over three keepers and a memory curator, with peer lines, budgets, change rules, and an approved eval set.

The whole shape on one page: the board above the root unit, units joined by reporting and peer lines, and the working tree that goes live only when a revision is published, after which the chain of command reads it.

![The board oversees the root unit, whose lead is the CEO; units below are joined by reporting lines and peer lines; the working tree goes live when a revision is published, and the chain of command reads only the live revision](images/learn/organization.svg)

## Units

| Field | Meaning |
|---|---|
| `name` | 1 to 128 characters, unique in the organization, ignoring case |
| `description` | What the unit is responsible for, at most 2000 characters |
| `parentUnitId` | The unit above it. Leave it empty for the root; an organization has exactly one |
| `leadAgentId`, `leadTitle`, `leadMandateId` | The lead agent, its title (at most 128 characters), and its keeper. A unit may have no lead yet |
| `appId` | An agentic app the unit runs |
| `members` | Up to 200 other agents, each with `agentId`, an optional `title`, and an optional `mandateId` |
| `peerLines` | Up to 50 other units of the same organization, each as `peerUnitId` |
| `budgets` | At most one `Day` and one `Month` budget, each an `amountUsd` above 0 and at most 10,000,000 |

Requests may name agents, mandates, apps, and units instead of giving identifiers; Garrison stores the identifiers and fills in the names when it reads a unit back. A mandate must be a keeper of the agent it is listed with. Every lead and member must be an active agent. An agent holds one position per organization, as a lead or as a member, but it may hold positions in several organizations.

A peer line is stored on one unit and works in both directions. A budget caps the spend of the unit's whole subtree, the unit included (see [Budgets](#budgets)).

## The working tree and the live revision

People edit an organization's units through the unit routes, or replace them all at once with `garrison_update_organization`. Those edits change the working tree, which nothing reads at run time. To make a structure live, snapshot the working tree as a revision and publish it. The chain of command, message lines, memory scopes, freezes, and budgets read only the live revision of an organization whose status is `Active` or `Frozen` (AA-064). A `Draft` organization, a `Retired` one, and unpublished edits do not count.

The split exists so that a half-edited tree never routes mail or money. You can move three units, add a lead, and change a budget, look at the result, and publish it as one change that one rollback undoes.

The chart is the exception for people: `GET .../chart` shows the live revision, and before the first publish it shows the working tree, with `source` set to `Live` or `Working` so you can tell which.

### Validation

Every edit to the working tree is checked against the whole tree, and so is every snapshot and publish. A refusal is a 409 with one of these codes:

| Code | Rule |
|---|---|
| `OneRoot` | Two units without a parent |
| `NoRootUnit` | A snapshot or publish of an empty tree, or of a tree where every unit has a parent. Add the root unit first |
| `ParentNotFound` | The parent is not a unit of this organization |
| `Cycle` | A unit would sit below itself, or names itself as its parent |
| `UnitNameTaken` | Two units share a name, ignoring case |
| `LeadsTwoUnits` | An agent leads two units of the organization |
| `PositionTaken` | An agent is listed twice: as a lead and a member, or as a member of two units |
| `PeerNotFound` | A peer line points at the unit itself or outside the organization |
| `BudgetPeriodTaken` | A unit has two budgets for the same period |
| `BudgetInvalid` | A budget is 0 or less, or above 10,000,000 USD |
| `BudgetExceedsParent` | A budget is larger than the budget for the same period on the nearest unit above that has one |
| `TooManyUnits`, `TooManyMembers`, `TooManyPeerLines` | More than 500 units, 200 members in a unit, or 50 peer lines on a unit |
| `AgentInactive` | A lead or member is not active. Publishing checks again, so an agent deactivated after it joined the working tree blocks the publish until its unit changes |
| `MandateMismatch` | A mandate belongs to a different agent |
| `UnitHasChildren` | Deleting a unit that still has units below it |
| `NameConflict` | Another organization in the tenant has the name |
| `OrganizationRetired` | Editing, snapshotting, publishing, or rolling back a retired organization |
| `StatusNotSettable` | A status change other than to `Retired` (from `Draft` or `Active`) or from `Retired` back to `Active` |

Field errors (a name that is too long, an agent, mandate, or app that does not exist, a lead mandate without a lead) answer 400 `ValidationFailed` with the field. Deleting a unit also deletes the peer lines that point at it.

## Designing in the dashboard

The Design tab on an organization's page is a canvas over the working tree. Units are drawn as a tree of boxes, top down, with the root at the top. Each box shows the unit's lead and members, and a solid reporting line runs down from each unit to every unit that reports to it. Peer lines are dotted and run between the two units they join. Opening the Design tab brings its tab bar to the top of the window, so the canvas starts on the first screen. The canvas is the same one the studio uses for draft organizations ([STUDIO.md](STUDIO.md#organizations-on-the-canvas)). Here every change goes through the unit routes above, with the permissions they already need. Nothing on the Design tab is live. The page header's Publish button snapshots the working tree and publishes it exactly as before, and the pending-changes banner still says how far the tree has drifted from the live revision.

![The site reliability example on the Design tab, with the latency unit selected and its People tab open](images/organization-design-light.png)

The same view in the dark theme:

![The site reliability example on the Design tab in the dark theme](images/organization-design-dark.png)

Below 768 pixels the canvas has no room, so the Design tab falls back to the chart cards with their Edit, Add unit below, and Remove buttons. Those buttons write to the same working tree. The page keeps the selected unit, the panel tab, and any budget you typed and did not save, so widening the window again brings them back.

A person without Update on the organization, or anyone looking at a retired one, sees a notice at the top of the Design tab that says the design is read-only and why. The canvas, the palette, and the unit panel stay open for looking, and their hints stop telling you to drag or edit.

A link may name the unit to select by name or by its record ID (`?tab=design&unit=oun_...`), which is what the unit links on the trail and on agent and keeper pages write.

You add a unit from the toolbar: its name, its parent, and optionally a lead and the lead's title. Selecting a unit opens its panel, which has four tabs:

| Tab | What you can do there |
|---|---|
| People | Change the lead and its title, move the unit under another parent, add and remove members, start or remove peer lines, add a unit below, or remove the unit (after a confirmation that lists the keepers the unit's people carry; see below) |
| Keepers | See the keeper attached to each person's position and when it wakes next. Attach another of that agent's keepers, detach one, create a new keeper with the keeper form (the agent is filled in, and the new keeper is attached to the position), or open New revision to change the wake schedule. A position carries one keeper at a time. On a position that already has one, the action reads Add another keeper: it makes a second keeper for the agent and leaves the attached one in place, and the agent's other keepers are listed above it to attach instead. If the agent has no deployment yet, the keeper form says so and offers New deployment, which opens the deployment form and comes back to the keeper form with the new deployment chosen. Closing the keeper form keeps what you typed for the next time you open it, with Start over to clear it |
| Budget | Set or clear the Day and Month budgets. The tab shows what the subtree has spent in the current window, the most the budget may be (the budget of the nearest unit above with one for the same period), and how much of that the parent has left. A budget the server refuses with `BudgetExceedsParent` or `BudgetInvalid` stays in the field, with the server's reason under it |
| Rules | The [change rules](EXECUTIVES.md) that cover the unit, which are the rules set on it or on any unit above it. Add rule and Edit open the change rule form with the organization and unit filled in |

Change rules are written by people only, and the canvas keeps it that way: the Rules tab lists rules and opens the existing rule form, and nothing on the canvas or in a studio draft writes a rule. A caller signed in with a run token sees the tab read-only, with the reason in place of the buttons, because the rule routes answer 403 `RulesArePeopleOnly` to runs.

People are placed from the palette beside the canvas, which lists the tenant's agents with the unit each one already sits in. Drag an agent onto a unit box to add it as a member, or onto the box's lead row to make it the lead. A member who becomes the lead leaves the member list, because an agent holds one position per organization. From the keyboard, pick an agent in the palette and either choose a unit and a position in the bar that opens, or focus a unit on the canvas and press Enter for a member or L for the lead. New agent opens the agent form, and the new agent joins the selected unit when you save it.

Removing a unit does not stop the keepers its lead and members carry. A keeper belongs to its agent, not to the unit, so an active one would go on waking after the unit is gone, outside the organization's budgets, freezes, and chain of command. The Remove unit confirmation therefore lists those keepers and, for the active ones, offers Pause these keepers too, checked by default. Pausing uses the keeper's own Pause action, so it needs Execute on the keeper, the same as on its page. The Publish changes dialog makes the same check against the live revision: an active keeper that the live revision attaches to a position and the working tree no longer does is listed with a warning before you publish.

Undo and Redo sit in the toolbar, with Ctrl+Z and Ctrl+Shift+Z or Ctrl+Y (Cmd on a Mac). Undo sends the opposite change through the same routes rather than restoring a saved copy: a removed member is added again with its title, a moved unit goes back under its old parent, and a removed unit is rebuilt with its lead, members, peer lines, budgets, and keepers. If someone else changed the unit in the meantime, the opposite change is checked like any other edit and may be refused.

### Live checks

After every change the canvas runs the publish checks against the working tree without publishing (`POST .../organizations/{id}/validate`) and lists what they found under the outline. Each entry has a button that selects the unit on the canvas, and a unit with problems carries a count on its box. Errors stop a publish. Warnings are worth fixing but do not:

| Severity | Codes |
|---|---|
| Error | `AgentInTwoUnits`, `PeerLineToMissingUnit`, `BudgetOverParent`, `UnitDetachedFromRoot`, `OneRoot`, `NoRootUnit`, `Cycle`, `UnitNameTaken`, `TooManyUnits`, `TooManyMembers`, `TooManyPeerLines`, `BudgetPeriodTaken`, `BudgetInvalid`, `AgentInactive` |
| Warning | `UnitWithoutLead`, `KeeperDeploymentMissing` (an attached keeper whose deployment is missing or inactive), `MandateMismatch` |

Most errors cannot reach the working tree in the first place, because the unit routes refuse them at write time. They show up when something changes underneath the tree, such as an agent deactivated after it joined. A dashboard talking to an older server without the validate route runs the main checks itself and lists them the same way.

### Templates

New from template on the Organizations page, and the same button on an empty Design tab, open Build > New on its Organization cards ([Build](STUDIO.md#build)). There are twelve: Blank organization, and the eleven examples under [examples/autonomous](../examples/autonomous), from Gerbil (one keeper in a one-unit organization, `gerbil-org`) and Site reliability (a lead, three keepers, a memory curator, budgets, and peer lines) to the software steward and software builder. Every example runs on the fake harness, so none needs credentials.

Picking a card draws the organization as a network diagram before anything is created: the unit tree top-down, each lead marked, peer lines dashed, and each keeper as a badge under its agent. Use this template creates a studio draft holding the example's documents, so the organization goes through the same diff, validation, and approval as any other draft. Blank organization asks for a name and seeds a draft with an organization that has no units yet. The keepers in a template start waking within seconds of the draft being applied. The site reliability example's change rules and eval set are not part of the template, since manifests have no kind for them. Add rules afterwards on the Rules tab. Once the draft is applied, its Diff and apply tab links to the new organization's Design tab.

The Add form on the Organizations page still creates an empty organization directly, for anyone who wants to skip the draft.

### The chart as a canvas

The Chart tab keeps the card tree, and above 768 pixels a Tree and Canvas switch draws the same units on a read-only canvas instead. Each box shows the unit's health from its latest report, its spend against each budget in the current window, and its runs, escalations, and cost over the last day, 7 days, or 30 days. The activity numbers come from the [Performance](#performance) response, so they match that page. Selecting a unit lists a sample of its recent runs, each with a link to the run and to its activity trail.

![The Chart tab's canvas for the site reliability example over the last 7 days, with the reliability unit's recent runs listed beside it](images/organization-chart-canvas-light.png)

![The same chart canvas in the dark theme](images/organization-chart-canvas-dark.png)

The screenshots in this section are of the site reliability example on a live server at 1366 pixels wide, a few minutes after its first keeper round. To get the same data, run `node tests/audit/seed.mjs --out <dir> --steps gerbil,sre` in `dashboard/`, which builds and starts a server, a worker, and the dashboard from your checkout.

## Revisions, publish, and rollback

`POST .../revisions` snapshots the working tree as a `Draft` revision: its units with their members, peer lines, and budgets, and the current revision of every mandate the units name. Revisions are numbered from 1 in each organization and never change once written.

Publishing a draft makes it live. The previous live revision becomes `Superseded`, an organization in `Draft` becomes `Active`, and each pinned mandate revision becomes its mandate's current revision again if something else replaced it in the meantime. A mandate that was still `Draft` becomes `Active`, and an active one wakes under the restored revision with its interval reset. Publishing a revision that is already published answers 409 `RevisionPublished`; a revision of another organization answers 409 `RevisionMismatch`.

`POST .../rollback` returns to an earlier live revision: the one you name in `revisionId`, or by default the one that was live most recently before the current one. Garrison writes a new revision that copies the earlier snapshot, with `rollbackOfRevisionId` pointing at it, publishes the copy, restores its pinned mandate revisions, and replaces the working tree with the earlier units. Revision numbers only grow, so rolling revision 3 back to revision 1 produces revision 4. A revision that was never live answers 409 `RevisionNeverPublished`, the live revision answers `AlreadyLive`, and an organization with nothing earlier answers `NothingToRollBack`.

A rollback can land while keepers are mid-tick. `activeTicks` chooses `Finish` (the default: the tick completes, but its mandate is already back on the restored revision) or `Cancel` (Garrison cancels those tick runs first). Either way no mandate is left on a revision outside the restored snapshot. See [Rolling back while ticks are in flight](BRAKES.md#rolling-back-while-ticks-are-in-flight).

A revision can also come from an [executive](EXECUTIVES.md). Every executive draft that applies, whether change rules or a person let it through, publishes a new revision with `draftId` (the draft) and `revertDraftId` (an `Undo:` draft holding the records it changed, as they were). A rollback past such revisions restores the tree as usual and then applies their revert drafts, newest first, so the agents, deployments, mandates, templates, and assets the executive changed go back too. See [Revisions, revert drafts, and rollback](EXECUTIVES.md#revisions-revert-drafts-and-rollback).

Re-applying a manifest does not silently undo such a revision. If the manifest's tree would drop a change an executive revision made since the last manifest apply, the Organization document fails with `OrganizationDrift` and names each change, until you add it to the manifest or apply with `force=true`. See [Organization in MANIFESTS.md](MANIFESTS.md#organization).

Organizations have no environments of their own (AA-062). Every publish writes a [promotion record](REVISIONS.md#promotion) with subject `Organization`, `kind` `Promote`, source environment `draft`, and target environment `live`, carrying `organizationId` and `orgRevisionId`. A rollback writes a record of kind `Rollback` from `live` to `live` and marks the publish record of the revision it replaced as `RolledBack`. The records appear in `GET .../promotions` beside agent and app promotions. To undo an organization change, use the organization's rollback route. The promotions rollback route refuses an organization record with 409 `UseOrganizationRollback`.

## Executives

A unit lead whose deployment has `managementAccess: OrgSubtree` is that unit's executive. It may draft changes to the units below it: their agents, deployments, mandates, and the templates and assets only they use. It can never change itself, its own unit, anything above it, secrets, budgets upward, or anyone's `managementAccess`. A person decides each of its drafts unless a change rule a person wrote covers every change in it, in which case it applies at once. People follow these drafts as the organization's proposals. [EXECUTIVES.md](EXECUTIVES.md) covers authority, hard limits, change rules, and a worked example.

## The chain of command

Every feature below asks the same questions of the live revision (AA-065):

- A member's manager is its unit's lead. When the unit has no lead, it is the nearest lead above.
- A lead's manager is the nearest lead above its unit, skipping units without a lead.
- An agent with no lead above it answers to the board. In practice the board is a person: see [Escalations](#escalations).
- A lead's direct reports are the members of its unit, the leads directly below it, and the members of any unit below it that has no lead.
- An agent's chain is its manager, its manager's manager, and so on up to the CEO.
- A reporting line joins an agent and its manager. A peer line joins every agent of two units: leads and members, in either direction.

### A worked example

The organization `site-reliability` has four units:

| Unit | Parent | Lead | Members | Peer lines | Budgets |
|---|---|---|---|---|---|
| `reliability` | none | `reliability-lead` (CEO) | none | none | Day 50 USD |
| `dependencies` | `reliability` | `dependency-keeper` | `driver-auditor` | `latency` | Day 20 USD |
| `latency` | `reliability` | none | `latency-keeper`, `p95-watcher` | | |
| `capacity` | `reliability` | `capacity-keeper` | `disk-watcher` | | |

The chain of command works out like this:

| Agent | Manager | Direct reports | Chain |
|---|---|---|---|
| `reliability-lead` | The board | `dependency-keeper`, `capacity-keeper`, `latency-keeper`, `p95-watcher` | none |
| `dependency-keeper` | `reliability-lead` | `driver-auditor` | `reliability-lead` |
| `driver-auditor` | `dependency-keeper` | none | `dependency-keeper`, `reliability-lead` |
| `latency-keeper`, `p95-watcher` | `reliability-lead`, because `latency` has no lead | none | `reliability-lead` |
| `capacity-keeper` | `reliability-lead` | `disk-watcher` | `reliability-lead` |

`latency-keeper` may message `dependency-keeper` and `driver-auditor` along the peer line, and `reliability-lead` along its reporting line. It has no line to `p95-watcher`: sharing a unit makes two agents neither manager and report nor peers, so they reach each other through their manager or through an app edge. `driver-auditor` has no line to `reliability-lead` either, so a problem it finds travels up through `dependency-keeper`, or through a `Chain` report that both of them read. `capacity` has no peer lines, so `disk-watcher` writes only to `capacity-keeper`.

## What follows the chain

### Messaging

An agent may [message](MESSAGING.md#lines) its manager, its direct reports, and any agent in a unit joined to its own by a peer line, on top of app edges and replies. The other guards (frozen recipient, hop limit, thread budget, line rate) apply as before.

### Reports

A [report](REPORTS.md#who-reads-a-report)'s audience decides how far up it travels. `Manager` reaches the author's manager only. `Chain` and `Board` reach every lead in the author's chain. A manager always reads every report of its direct reports, whatever the audience; agents further up read only the `Chain` and `Board` ones. In the example, `driver-auditor`'s `Manager` report reaches `dependency-keeper`, and its `Chain` report reaches `reliability-lead` as well. Each report records the unit its author held when it was filed in `orgUnitId`, and `GET .../reports?unit=` filters on it. A keeper tick's report digest follows the same rules.

### Memory

The `OrgUnit` and `Organization` [memory scopes](AGENT_MEMORY.md#who-may-use-which-scope) follow the tree (AA-066). A run reads and writes its own unit's `OrgUnit` scope and reads the unit scopes above it. A lead also reads the unit scopes of its subtree. Every member reads the `Organization` scope, and only the CEO writes it. Nobody writes upward or sideways. In the example, `driver-auditor` writes `dependencies` and reads `reliability`; `reliability-lead` reads all four unit scopes, writes `reliability` and the organization scope, and cannot write `latency`.

### Escalations

`garrison_escalate` with `targetKind: "Manager"` goes to the raising agent's manager, as an urgent message like any escalation to an agent. Above the root it goes to the board, which Garrison asks through a person: the user the raising keeper runs as, or else the user who started the raising run. The stored escalation names whoever was chosen, with `targetKind` `Agent` or `User`. An agent with no position in a live organization, or a board with no person behind the run, is refused with 409 `ManagerUnavailable`.

A timeout with `EscalateUp` climbs the same chain. When the current target is an agent that holds a position, the next escalation goes to that agent's manager, and from the CEO to the board's person. Otherwise it goes to the keeper's default target, as described in [ESCALATIONS.md](ESCALATIONS.md#timeouts). In the example, an unanswered question from `driver-auditor` passes from `dependency-keeper` to `reliability-lead` to a person.

### Freezes

A [freeze](BRAKES.md#freezes) with `targetKind` `OrgUnit` stops every lead and member of the unit's subtree in the live revision, as if each agent were frozen. `Organization` stops every agent in the live revision and sets the organization's status to `Frozen` until the freeze is lifted. Both take an identifier or a name. Publishing, rolling back, or deleting an organization drops the freeze cache on every replica, so a freeze follows agents as they move between units.

### Budgets

A unit budget caps the known cost of every run by the agents in the unit's subtree, leads and members, over the UTC day or the UTC calendar month (AA-063). Spend comes from the usage ledger and follows the current structure: an agent that moves to another unit takes its spend for the window with it. Runs whose cost is unknown count as 0.

When a run is created, Garrison checks the agent's own unit and every unit above it, in every live organization the agent belongs to. If any of those subtrees has spent its budget, the run is refused with 409 `BudgetExhausted`, and the message names the unit, what it spent, and when the window resets. A keeper whose agent sits in a capped subtree skips its wakes: each one is recorded as a `Skipped` tick with error code `BudgetExhausted`, and the schedule moves on by one interval.

The capped unit's manager hears about it: Garrison raises an `Urgent`, non-blocking escalation that asks whether to wait or have a person raise the budget, with `wait` as the default when it times out. The manager is the nearest lead above the capped unit, so in the example `reliability-lead` hears when `dependencies` reaches 20 USD. When the root itself is capped, the notice goes to the person behind the refused run or keeper. The notice is raised once per unit, period, and window on each replica.

Spend is cached for 15 seconds per subtree, so a run that finishes inside that window can push a subtree a little past its budget. To raise a budget, change it in the working tree and publish. A usage quota with scope `OrgUnit` cannot be created by hand (400, field `scope`); unit budgets live on the organization. `GET .../spend` reports every unit's spend against its budgets in the current windows.

Because running runs keep spending after the cap, a subtree can still go past its budget. The organization's `budgetFreezeMarginPercent` (0 to 100, default 10) sets how far: once a subtree's spend in a window reaches the budget plus that margin, the budget guard freezes the unit and cancels its active runs, and the freeze stays until a person lifts it. See [Automatic freeze on a budget breach](BRAKES.md#automatic-freeze-on-a-budget-breach).

The keeper budgets in [BRAKES.md](BRAKES.md#spend-caps) still apply. A keeper in a unit with room left still stops at its own daily cap.

## What members know

A run whose agent holds a position in a live organization learns its place from two tools, a system prompt fragment, and its capability descriptor.

| Tool | What it returns |
|---|---|
| `garrison_org_chart` | The live chart: units root first with their depth, lead, members, titles, one-line mandate summaries, child units, peer lines, and budgets |
| `garrison_org_whoami` | The agent's own unit and title, whether it leads, its manager (or `managerIsBoard`), its direct reports, and its peer units |

Runs see these tools only while their agent holds a position; otherwise the tools are hidden and a call answers `NotAMember`. An agent in several organizations passes `organization` to pick one. People with Read on Organization may call both: the chart with `organization`, and whoami with `agent`. A mandate summary is the first line of the mandate's current objective, at most 200 characters. It is text people or agents wrote, so treat it as data.

Every such run also gets `builtin/org-context` appended to its system prompt, whatever system template its deployment uses. It names the organization and its mission, the agent's unit and title, its manager or the board, its direct reports, and its peer units, and points at the two tools. It is a `Fragment` with the prompt role `OrgContext`. A deployment binding for that role replaces it for one deployment, and a tenant `Fragment` template named `org-context` replaces it for the tenant. The template sees `org.name`, `org.mission`, `org.unitName`, `org.title`, `org.isLead`, `org.managerName`, `org.directReports`, `org.hasDirectReports`, `org.peerUnits`, and `org.hasPeerUnits`. See [PROMPTS.md](PROMPTS.md).

[Capability descriptors](CAPABILITIES.md) of kind `Agent` carry `org` for an agent with a position: the organization, unit, whether it leads, its title, and its mandate name and summary. An orchestrator can find who is responsible for latency without reading the chart.

Where an agent belongs to several organizations, `builtin/org-context`, the capability placement, a report's `orgUnitId`, and the `Manager` escalation target use the oldest of them. Lines, report visibility, memory, freezes, and budgets consider all of them.

## Performance

`GET /organizations/{id}/performance` tells you how the organization's agents have been doing. It reads the live revision and returns one entry per unit in chart order, each covering the unit's whole subtree, one entry per agent with a position, and the [scheduled checks](TRIGGERS.md#scheduled-checks) on their deployments. Nothing is stored; the server computes it on each read.

The window defaults to the last 7 days ending now. Pass `fromUtc` and `toUtc` (ISO 8601) to choose another; a span longer than 90 days answers 400 `ValidationFailed` with field code `WindowTooLong`. Pass `unitId` to restrict the response to that unit's subtree. A unit that is not in the organization answers 404.

```bash
curl -s "http://127.0.0.1:8700/v1.0/api/tenants/default/organizations/site-reliability/performance?unitId=dependencies&fromUtc=2026-11-19T00:00:00Z&toUtc=2026-11-26T00:00:00Z" \
  -H "Authorization: Bearer $TOKEN"
```

Each unit and agent carries the same `metrics`, over the runs its agents created in the window. Eval, shadow, and playground runs are left out, the same as in run analytics, so trying a candidate does not drag a unit's numbers down.

| Field | Meaning |
|---|---|
| `runs`, `succeeded`, `failed`, `cancelled` | Run counts by outcome |
| `successRate` | `succeeded / (succeeded + failed)`, 0 to 1. Cancelled runs do not count against it. Null when no run finished |
| `costUsd` | Known cost of the runs |
| `latencyP50Ms`, `latencyP95Ms`, `latencyP99Ms` | Over finished runs; null when none finished |
| `escalationsRaised`, `escalationRate` | Escalations the agents raised in the window, and that count over `runs` (null with no runs) |
| `loopGuardRejections` | Message sends and wakes the [loop guards](MESSAGING.md#loop-guards) refused |
| `evalScore`, `evalRuns` | Mean score (0 to 1) of completed eval runs against the scope's deployments, scheduled checks included, and how many there were |
| `sampleRunIds` | Up to 5 runs to look at: the newest failures first, then the newest successes |

A unit's numbers include every unit below it, so the root's metrics are the whole organization's. An agent's own entry has `isLead` set when it leads its unit. `checks` lists each scheduled check whose deployment belongs to an agent in scope, with its schedule, its next fire, and the newest eval run's status, score, and pass.

Reading performance needs Read on Organization. The dashboard's Performance view, reached from the organization page and the Organizations navigation, draws the same response as tables and a chart.

### What a unit lead sees

A lead manages its subtree, so it needs these numbers too. A run whose agent leads a unit in a live organization gets the run MCP tool `garrison_subordinate_performance`, with optional `unitId`, `fromUtc`, and `toUtc`. It answers the same `OrgPerformance`, restricted to the lead's own subtree, or to `unitId` when that unit is inside it.

The tool is read-only and only looks down the tree. A run whose agent leads no unit gets the error code `NotAUnitLead`. A `unitId` outside the lead's subtree gets `OutsideSubtree`, whether or not the unit exists, so a lead cannot probe the rest of the chart through it. In the example, `dependency-keeper` can read `dependencies` but not `latency` or `reliability`.

A lead sees scheduled check results but cannot change them. The checks are triggers and eval runs that only people can create, cancel, or edit, so an agent that is graded by a check cannot rewrite its own grade.

## REST

| Route | What it does |
|---|---|
| `GET /organizations` | Organizations by name. `search`, `maxResults`, `skip` |
| `POST /organizations` | Create one (`name`, `description`, `mission`, `budgetFreezeMarginPercent`, `credentialGrants`). It starts `Draft` with no units |
| `GET /organizations/{id}` | One organization, by identifier or name, with its working tree |
| `PUT /organizations/{id}` | Change the name, description, mission, `budgetFreezeMarginPercent`, or `credentialGrants` (absent keeps them), or set `status` to `Retired` or back to `Active`. The response carries `warnings` when a grant names a secret that does not exist yet |
| `DELETE /organizations/{id}` | Delete it. See [Retention and deletion](#retention-and-deletion) |
| `GET, POST /organizations/{id}/units` | List the working tree, root first, or add a unit |
| `GET, PUT, DELETE /organizations/{id}/units/{unitId}` | Read, replace, or remove a unit of the working tree |
| `GET /organizations/{id}/chart` | The chart of the live revision, or of the working tree before the first publish |
| `GET, POST /organizations/{id}/revisions` | List revisions, newest first, or snapshot the working tree (`note`) |
| `GET /organizations/{id}/revisions/{revId}` | A revision with its snapshot and pinned mandates |
| `POST /organizations/{id}/revisions/{revId}/publish` | Make a draft live |
| `POST /organizations/{id}/rollback` | Return to an earlier live revision (`revisionId`, `note`, `activeTicks`) |
| `GET /organizations/{id}/spend` | Each unit's spend against its budgets in the current windows |
| `GET /organizations/{id}/performance` | Metrics per unit and agent over a window, and scheduled checks. `fromUtc`, `toUtc`, `unitId` ([Performance](#performance)) |
| `POST /organizations/{id}/units/{unitId}/cancel-all` | Cancel everything active in a unit's subtree (`reason`). Needs Update on Organization ([BRAKES.md](BRAKES.md#cancel-everything-in-a-unit)) |
| `GET /organizations/{id}/proposals` | Executive proposals, newest change first. `status`, `maxResults`, `skip` ([EXECUTIVES.md](EXECUTIVES.md#proposals)) |
| `GET /organizations/{id}/proposals/{draftId}` | One proposal; one not yet applied carries its diff, refusals, and rule matches |
| `POST /organizations/{id}/proposals/{draftId}/decide` | Allow or deny a proposal waiting for a person (`allow`, `reason`). Needs Update on Approval |

Paths are relative to `/v1.0/api/tenants/{tenantId}`. Another tenant's organizations answer 404. See [REST_API.md](../REST_API.md#organizations) for the models.

Building the example over REST takes one call per unit, parents and peers first, then a snapshot and a publish:

```bash
B=http://127.0.0.1:8700/v1.0/api/tenants/default
H=(-H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json")

ORG=$(curl -s -X POST $B/organizations "${H[@]}" -d '{"name": "site-reliability", "mission": "Keep the status page green without paging people at night."}' | jq -r .id)
curl -s -X POST $B/organizations/$ORG/units "${H[@]}" -d '{"name": "reliability", "leadAgentId": "reliability-lead", "leadTitle": "Head of reliability", "budgets": [{"period": "Day", "amountUsd": 50}]}'
curl -s -X POST $B/organizations/$ORG/units "${H[@]}" -d '{"name": "latency", "parentUnitId": "reliability", "members": [{"agentId": "latency-keeper"}, {"agentId": "p95-watcher"}]}'
curl -s -X POST $B/organizations/$ORG/units "${H[@]}" -d '{"name": "dependencies", "parentUnitId": "reliability", "leadAgentId": "dependency-keeper", "members": [{"agentId": "driver-auditor", "title": "Driver auditor"}], "peerLines": [{"peerUnitId": "latency"}], "budgets": [{"period": "Day", "amountUsd": 20}]}'
curl -s -X POST $B/organizations/$ORG/units "${H[@]}" -d '{"name": "capacity", "parentUnitId": "reliability", "leadAgentId": "capacity-keeper", "members": [{"agentId": "disk-watcher"}]}'

REV=$(curl -s -X POST $B/organizations/$ORG/revisions "${H[@]}" -d '{"note": "First structure"}' | jq -r .id)
curl -s -X POST $B/organizations/$ORG/revisions/$REV/publish "${H[@]}"
```

## MCP tools

People and API credentials manage organizations with management tools, which run tokens never see. Member runs get the two awareness tools above.

| Tool | Permission | Arguments |
|---|---|---|
| `garrison_list_organizations` | Read on Organization | optional `search`, `skip`, `maxResults` (1 to 100, default 25) |
| `garrison_get_organization` | Read on Organization | `organization` (identifier or name). Returns it with its working tree |
| `garrison_create_organization` | Create on Organization, and Update to pass `units` | `name`; optional `description`, `mission`, `budgetFreezeMarginPercent`, `units` |
| `garrison_update_organization` | Update on Organization | `organization`; optional `name`, `description`, `mission`, `budgetFreezeMarginPercent`, `status` (`Retired`, `Active`), `units` |
| `garrison_publish_org_revision` | Update on Organization | `organization`; optional `revisionId`, `note` |
| `garrison_rollback_organization` | Update on Organization | `organization`; optional `revisionId`, `note` |
| `garrison_board_get` | Read on Organization | `organization`; optional `limit`. The board: chart with unit health, the CEO, open escalations, pending proposals, spend, briefs, unhealthy reports, freezes, and the kill switch (AA10) |
| `garrison_board_direct` | Update on Organization | `organization`, `direction`; optional `changeNote`. Publishes the direction as a `Board` revision of the CEO mandate (AA10) |
| `garrison_unit_cancel_all` | Update on Organization | `organization`, `unitId`; optional `reason`. Cancels everything active in the unit's subtree ([BRAKES.md](BRAKES.md#cancel-everything-in-a-unit)) |
| `garrison_org_chart` | Member runs; people need Read on Organization | Runs: optional `organization`. People: `organization` |
| `garrison_org_whoami` | Member runs; people need Read on Organization | Runs: optional `organization`. People: `agent`, optional `organization` |
| `garrison_subordinate_performance` | Runs whose agent leads a unit | optional `unitId`, `fromUtc`, `toUtc`. Performance of the lead's subtree ([What a unit lead sees](#what-a-unit-lead-sees)) |
| `garrison_list_org_proposals`, `garrison_get_org_proposal` | Read on Organization | `organization`; `draftId` for one. See [EXECUTIVES.md](EXECUTIVES.md#mcp-tools) |
| `garrison_decide_org_proposal` | Update on Approval, and Create on Manifest to allow | `organization`, `draftId`, `allow`, optional `reason` |

`units` replaces the whole working tree in one step. Units may name their parents and peers in any order, and a unit whose name matches an existing unit keeps that unit's identifier, so its memory and reports stay attached. `garrison_publish_org_revision` without `revisionId` snapshots the working tree and publishes it in one call. Validation failures come back as tool errors with the codes in [Validation](#validation).

```json
{
  "name": "garrison_update_organization",
  "arguments": {
    "organization": "site-reliability",
    "units": [
      { "name": "reliability", "leadAgentId": "reliability-lead", "budgets": [{ "period": "Day", "amountUsd": 50 }] },
      { "name": "dependencies", "parentUnitId": "reliability", "leadAgentId": "dependency-keeper", "members": [{ "agentId": "driver-auditor" }], "peerLines": [{ "peerUnitId": "latency" }], "budgets": [{ "period": "Day", "amountUsd": 30 }] },
      { "name": "latency", "parentUnitId": "reliability", "members": [{ "agentId": "latency-keeper" }, { "agentId": "p95-watcher" }] },
      { "name": "capacity", "parentUnitId": "reliability", "leadAgentId": "capacity-keeper", "members": [{ "agentId": "disk-watcher" }] }
    ]
  }
}
```

That call raises the `dependencies` budget in the working tree only. Nothing changes for the running agents until `garrison_publish_org_revision`.

## Live updates

The `organization:{orgId}` WebSocket channel needs Read on Organization and sends:

| Event | When | Fields |
|---|---|---|
| `organization.subscribed` | On subscribe | `organization` |
| `org.changed` | The organization, its working tree, its revisions, or its status changed, including a freeze setting it `Frozen` | `organization`, or `organizationId` and `deleted: true` once it is deleted |
| `report.filed` | A report was filed by an agent in one of its units | `organizationId`, `report` |
| `spend.updated` | Spend against the live revision's budgets moved. Checked at most every 30 seconds | `organizationId`, `spend` (one `OrgUnitSpend` per unit and period) |
| `proposal.changed` | An executive's proposal for the organization was created, edited, sent for approval, applied, or sent back | `organizationId`, `proposal` (an `OrgProposal` without its diff) |

See [WEBSOCKETS_API.md](../WEBSOCKETS_API.md).

## Permissions

| Action | Permission | Built-in roles |
|---|---|---|
| List and read organizations, units, revisions, the chart, spend, and performance; subscribe to the channel | Read on Organization | Viewer, Auditor, AgentOperator, AgentDeveloper, Editor, TenantAdmin |
| Create an organization | Create on Organization | AgentDeveloper, Editor, TenantAdmin |
| Change it, edit units, snapshot, publish, roll back, cancel everything in a unit | Update on Organization | AgentDeveloper, Editor, BoardMember, TenantAdmin |
| Delete an organization | Delete on Organization | Editor, TenantAdmin |

Run tokens never hold these permissions. An ordinary run cannot change the structure it sits in; it reads its own place through `garrison_org_chart` and `garrison_org_whoami`. An executive changes the units below it only through studio drafts, checked against its subtree, its hard limits, and the person who started its run ([EXECUTIVES.md](EXECUTIVES.md)). Change rules have their own permissions on `ChangeRule` ([EXECUTIVES.md](EXECUTIVES.md#permissions)). Every change is written to the audit log against the organization.

## Telemetry

`garrison.org.budgets.exhausted` is a gauge of unit budgets this replica has seen exhausted in their current window, by period only. It carries no organization or unit identifiers. `garrison.spend.cap.hits` counts refused runs with the scopes `org_unit_day` and `org_unit_month`. Chart reads are `org chart` spans and admission checks are `org budget check` spans. The Autonomy dashboard has an Organizations row. See [TELEMETRY.md](TELEMETRY.md).

## Retention and deletion

Organizations are kept with their tenant until someone deletes them. Revisions are never pruned, so every structure an organization ever had stays readable, and any revision that was once live can be rolled back to.

Deleting an organization deletes its units, its revisions and their snapshots, its change rules, the `OrgUnit` memory of every unit that ever appeared in it, and its `Organization` memory. It does not delete agents, mandates, apps, reports, or promotion records; reports keep their `orgUnitId`. Its agents lose their positions at once, so freezes and budgets on it stop applying. Retire an organization instead when you want to keep its history and memory but take it out of the chain of command.
