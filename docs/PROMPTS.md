# Prompts

Every piece of text Garrison sends to a harness comes from a prompt template: the system prompt, the wrapper around the caller's message, the task a delegated agent receives, the instructions that teach an agent to delegate, the output schema instructions, and the configuration files harnesses read (MCP configuration, Mux endpoints, Gemini settings). None of it is hard-coded in the run path, so you can change what an agent is told without a release.

## Templates

A prompt template has a name (unique in the tenant), a kind, content, and a version history.

| Kind | Used for |
|---|---|
| `System` | The system prompt, bound to a deployment's `System` role |
| `Task` | The prompt the harness receives for the run, bound to the `Task` or `DelegatedTask` role |
| `Fragment` | Text included from other templates |
| `ToolDescription` | MCP tool and A2A skill descriptions |
| `ConfigFile` | Harness configuration files written by harness profiles |
| `Other` | Anything else |

The kind describes intent. It does not limit where a template can be bound or included.

Every content change creates a new version. `GET .../prompt-templates/{id}/versions` lists them, `POST .../restore/{version}` makes an old version current again (as a new version), and a deployment can pin a binding to a specific version so later edits do not affect it. Each run records the template names and versions it was compiled with, in `templateVersions`, so you can always tell which wording produced a result.

## Built-in templates

Built-ins have no tenant, are visible to every tenant, and cannot be edited or deleted. To change one, clone it (`POST .../prompt-templates/{id}/clone` with a new name) and bind the clone. `POST .../prompt-templates/{id}/reset` restores a clone to the shipped content of the built-in it came from, as a new version. On a built-in itself, reset re-applies the shipped content: nothing changes when it already matches, and a new version is added when it drifted.

| Template | Kind | Purpose |
|---|---|---|
| `builtin/default-system` | System | Default system prompt. Names the agent, adds its description, and includes the delegation and schema fragments when they apply |
| `builtin/default-task` | Task | The caller's message, followed by run parameters when there are any |
| `builtin/delegated-task` | Task | Used instead of the task template when another agent is the caller |
| `builtin/garrison-tools-instructions` | Fragment | How to use the Garrison MCP tools to delegate, the allowlist, and the depth limit |
| `builtin/structured-output-instructions` | Fragment | Output schema instructions for harnesses that cannot enforce a schema themselves |
| `builtin/structured-output-repair` | Task | Repair prompt sent when a run's output fails validation against the agent's output schema (see [Structured output repair](#structured-output-repair)) |
| `builtin/conversation-fallback` | Task | Task prompt of a conversation turn that cannot resume its harness session and starts a fresh one: repeats the earlier turns, then the current task (see [Conversation fallback](#conversation-fallback)) |
| `builtin/pipeline-stage` | Task | Task prompt of a pipeline stage run (P12.9): wraps the stage run's own task prompt (`pipeline.task`) and hands it the previous stage's output, structured output, artifact references, reviewer notes, and revision feedback |
| `builtin/pipeline-revision` | Fragment | Review feedback wording that `builtin/pipeline-stage` includes when a reviewer requested changes and the stage runs again |
| `builtin/trigger-input` | Task | Run input of a trigger fire (P12.5): describes the cron occurrence, the webhook delivery and its payload, or the manual fire (see [Trigger input](#trigger-input)). A trigger's `inputTemplateId` replaces it, and a tenant `Task` template named `trigger-input` replaces it for that tenant's triggers that set none |
| `builtin/keeper-system` | Fragment | Appended to the system prompt of a keeper's tick (AA1): the mandate's objective, healthy definition, signals, autonomy, escalation policy, direction (framed as the board's instruction when the revision's `source` is `Board`, variable `keeper.directionFromBoard`), and how to end a tick (see [Keepers](#keepers)). A tenant `Fragment` template named `keeper-system` replaces it for that tenant, and a deployment binding for the `KeeperSystem` role replaces it for that deployment |
| `builtin/keeper-tick` | Task | Run input of a keeper's tick: why it woke, how the last tick ended, and recent tick summaries framed as the keeper's own notes. A tenant `Task` template named `keeper-tick` replaces it |
| `builtin/memory-recall` | Fragment | Memory entries recalled into a keeper tick's input (AA4): the agent's own entries tagged `recall`, each between begin and end lines that carry a random marker, with scope, key, version, writer, and time. A tenant `Fragment` template named `memory-recall` replaces it |
| `builtin/memory-curator-system` | System | System prompt for a keeper that curates a shared memory scope: merge duplicates, expire stale entries, and write with `expectedVersion`. Clone it to customize |
| `builtin/report-digest` | Fragment | Reports a keeper's subordinates filed since its previous tick (AA5), each between begin and end lines that carry a random marker, with author, kind, health, time, metrics, issues, and decisions. A tenant `Fragment` template named `report-digest` replaces it |
| `builtin/inbox-delivery` | Fragment | Messages delivered to an agent (AA6), oldest first, each between begin and end lines that carry a random marker, with sender, urgency, thread, time, and artifacts. Keeper ticks and Message runs carry it. A tenant `Fragment` template named `inbox-delivery` replaces it |
| `builtin/message-wake` | Task | Input of a `Message` run, started when urgent mail reaches an agent without a keeper (AA6). The delivered messages follow it through `inbox-delivery`. A tenant `Task` template named `message-wake` replaces it |
| `builtin/org-context` | Fragment | Appended to the system prompt of every run whose agent holds a position in a live organization (AA7): the organization and its mission, the agent's unit, title, manager, direct reports, and peer units. A tenant `Fragment` template named `org-context` replaces it for that tenant, and a deployment binding for the `OrgContext` role replaces it for that deployment |
| `builtin/executive-system` | Fragment | Appended after `org-context` to the system prompt of every run of a deployment with `managementAccess: OrgSubtree` whose agent leads a unit in a live organization (AA8): the unit, the units below it, how to propose changes with the studio tools, the hard limits and their codes, and the change rules in force. Unit and rule names are marked as data. A tenant `Fragment` template named `executive-system` replaces it for that tenant, and a deployment binding for the `ExecutiveSystem` role replaces it for that deployment. See [EXECUTIVES.md](EXECUTIVES.md#the-executive-prompt) |
| `builtin/eval-judge` | Task | Run input of a judge agent grading one eval case (AA9): the criteria from the `Judge` check (or default criteria), then the case input, the reference, and the answer, each between begin and end lines that carry a random marker, and the JSON verdict to reply with (`score`, `passed`, `reason`). Variables: `judge.boundary`, `judge.criteria`, `judge.input`, `judge.reference`, `judge.hasReference`, `judge.output`. A tenant `Task` template named `eval-judge` replaces it. See [EVALS.md](EVALS.md#the-judge) |
| `builtin/board-brief` | Task | Appended to a keeper tick's input when the keeper's agent leads the root unit of a live organization, its mandate sets `briefIntervalHours`, and it filed no `Brief` report within that interval (AA10): asks for a `Brief` report with audience `Board` through `garrison_file_report`. Variables: `brief.organizationName`, `brief.mandateName`, `brief.intervalHours`, `brief.lastBriefUtc`, and the board's facts for the period (AA12.7): `brief.hasFacts`, `brief.sinceUtc`, `brief.boundary`, `brief.units` (`name`, `health`, `lastReportUtc`, `openEscalations`, `frozen`, `overBudget`), `brief.notHealthy`, `brief.spend` (`unit`, `period`, `spentUsd`, `amountUsd`, `percent`), `brief.revisions` (`number`, `publishedUtc`, `author`, `authorType`, `draftId`, `rollback`, `note`), `brief.decided` and `brief.pending` (`draftId`, `title`, `status`, `approvalStatus`, `decisionSource`, `decidedBy`, `unit`, `agent`, `updatedUtc`), `brief.escalations` (`id`, `agent`, `severity`, `createdUtc`, `question`), `brief.unhealthyReports` (`id`, `author`, `health`, `kind`, `createdUtc`, `title`), `brief.frozen`, and `brief.killSwitch`. Agent-written text in them belongs between lines that carry `boundary`. A tenant `Task` template named `board-brief` replaces it |
| `builtin/board-conversation` | Fragment | Appended to the system prompt of every turn of a conversation the board started with an organization's top agent through `POST .../organizations/{id}/board/messages` (AA10): who is speaking (the board, by name), the mission, and that a message is a request, not a new mandate. Variables: `board.organizationId`, `board.organizationName`, `board.mission`, `board.speakerName`. Prompt role `BoardConversation`; a tenant `Fragment` template named `board-conversation` replaces it |
| `builtin/mcp-tool-names` | Fragment | Appended to the system prompt of a run that carries the Garrison MCP server when its harness profile sets `mcpToolNamePrefix` (AA12.7): the prefix the harness puts in front of Garrison's tool names, and that a tool named without it in the task, a message, or the deployment's own prompts is called by the full name. Variables: `garrison.mcpServerName`, `garrison.toolPrefix`. Prompt role `McpToolNames`; a tenant `Fragment` template named `mcp-tool-names` replaces it. See [MCP tool names](HARNESSES.md#mcp-tool-names) |
| `builtin/mcp-tool-description` | ToolDescription | Description of an agent offered as its own MCP tool (`exposeMcpTool`, see `MCP_API.md`) |
| `builtin/a2a-skill-description` | ToolDescription | Description of an agent's A2A skill |
| `builtin/mcp-tool-garrison_*` | ToolDescription | Descriptions of the Garrison MCP tools (see `MCP_API.md`). A tenant overrides one with its own template named `mcp-tool-garrison_<tool>` |
| `builtin/claude-code-mcp-config` | ConfigFile | Claude Code `--mcp-config` file |
| `builtin/mux-mcp-config`, `builtin/mux-endpoints`, `builtin/mux-settings`, `builtin/mux-subagents` | ConfigFile | Mux configuration directory |
| `builtin/gemini-settings` | ConfigFile | Gemini CLI `settings.json` with MCP servers |
| `builtin/opencode-config` | ConfigFile | opencode configuration file named by `OPENCODE_CONFIG`: the system prompt file as an `instructions` entry, and MCP servers |
| `builtin/pi-mcp-config` | ConfigFile | pi `mcp.json` in the run's private `PI_CODING_AGENT_DIR`; header and environment values are references to variables the worker sets |
| `builtin/agent-architect` | System | Default prompt of the agent architect: designs agents and apps in a studio draft and asks a person to approve applying it (see [Architect prompts](#architect-prompts)) |
| `builtin/agent-architect-guided` | System | Architect prompt for first-time builders: one question at a time, each step explained |
| `builtin/agent-architect-design`, `builtin/agent-architect-runtime` | Fragment | The architect's instructions for designing in a draft and for deployment settings; both architect prompts include them |
| `builtin/approval-denied` | Other | The message a harness receives when Garrison denies a permission request (P12.3). Rendered with `approval.id`, `approval.toolName`, `approval.summary`, `approval.reason`, `approval.rulePattern`, `approval.decidedBy`, `approval.source`, `approval.timeoutSeconds`, and one flag per source (`approval.byUser`, `approval.byRule`, `approval.byDefault`, `approval.byTimeout`, `approval.byCancel`). A tenant template named `approval-denied` of kind `Other` replaces it for that tenant |

### Tool and skill descriptions per tenant

Run prompts are chosen per deployment through bindings, but tool and skill descriptions are read by name, so a tenant changes them by name too. A tenant template of kind `ToolDescription` named like a built-in without the `builtin/` prefix takes its place for that tenant's callers:

| Tenant template name | Replaces | Used for |
|---|---|---|
| `mcp-tool-<tool name>`, for example `mcp-tool-garrison_invoke_agent` | `builtin/mcp-tool-<tool name>` | The description of a built-in Garrison MCP tool, for callers in the tenant |
| `mcp-tool-description` | `builtin/mcp-tool-description` | Agents offered as their own MCP tools that have no `toolDescriptionTemplateId` |
| `a2a-skill-description` | `builtin/a2a-skill-description` | Agent cards of agents that have no `skillDescriptionTemplateId` |

An agent's own `toolDescriptionTemplateId` or `skillDescriptionTemplateId` still wins over both. The template must be active; a template of another kind is ignored. Tool description overrides can use `tool.name` and `tool.defaultDescription` (the built-in text) besides `tenant.id` and `garrison.version`; agent tool and skill descriptions also get `agent.name`, `agent.displayName`, `agent.description`, and `agent.tags`. `MCP_API.md` has an example.

This is the whole default system prompt:

```text
You are {{agent.displayName | default: agent.name}}, an agent operated by Garrison.
{{#if agent.description}}

{{agent.description}}
{{/if}}

Work only inside your current working directory. When you are done, reply with your final answer.
{{#if garrison.delegationEnabled}}

{{> builtin/garrison-tools-instructions}}
{{/if}}
{{#if agent.outputSchema}}
{{#unless harness.nativeSchema}}

{{> builtin/structured-output-instructions}}
{{/unless}}
{{/if}}
```

## Binding prompts to deployments

A deployment's `promptBindings` map roles to templates:

| Role | Rendered as | When it is missing |
|---|---|---|
| `System` | `prompts.system`, delivered as the profile's `systemPromptDelivery` says | Bound to `builtin/default-system` when the deployment is created |
| `Task` | `prompts.task`, delivered as the profile's `promptDelivery` says | Bound to `builtin/default-task` |
| `DelegatedTask` | `prompts.task` for runs started by another agent | Bound to `builtin/delegated-task` |
| `Repair` | The prompt of the structured output repair attempt | `builtin/structured-output-repair` is used |
| `ConversationFallback` | The task prompt of a conversation turn that starts a fresh session from the transcript | `builtin/conversation-fallback` is used |
| `PipelineStage` | The task prompt of a pipeline stage run, rendered around the stage run's own task prompt (`pipeline.task`). A stage's own `handoffTemplateId` (optionally pinned with `handoffTemplateVersion`) takes precedence over this binding | `builtin/pipeline-stage` is used |

If a deployment ends up with no `Task` binding at all, the caller's message is sent as is.

```json
{
  "promptBindings": [
    { "role": "System", "templateId": "tpl_mv1q2abc_reviewerSystem", "pinnedVersion": 3 },
    { "role": "Task", "templateId": "tpl_mv1q2abd_reviewerTask" }
  ]
}
```

## Architect prompts

The agent architect ([STUDIO.md](STUDIO.md), [ARCHITECT.md](ARCHITECT.md)) takes its System prompt from its deployment, like any agent, and Garrison ships two: `builtin/agent-architect` (the default) and `builtin/agent-architect-guided`. To change one, clone it, edit the clone's name, description, and body, and select the clone. Every save of the clone is a new version with preview and history as usual.

`GET .../studio/architect-prompts` lists the built-in architect prompts first, then the tenant's clones of them (matched by `builtInKey`), then the tenant's other `System` templates. It returns an `EnumerationResult<ArchitectPromptEntry>` one page at a time and takes `maxResults` (1 to 1000, default 25), `skip`, and `search` (part of the name); the order above holds on every page. Each entry has `isBuiltIn`, `builtInKey`, `currentVersion`, `isDefault`, and the architect deployments that use it. Templates of other tenants never appear. The MCP tool `garrison_studio_list_architect_prompts` takes the same `search`, `maxResults` (1 to 100), and `skip`.

An architect deployment's choice is its `System` prompt binding:

- `GET .../studio/architects/{deploymentId}/prompt` reads it, and `PUT` with `{architectPromptTemplateId, architectPromptVersion}` changes it. Creating a deployment accepts the same two fields, and a deployment of `agent-architect` created without them binds `builtin/agent-architect`. The architect routes `POST` and `PUT .../studio/architects/{deploymentId}` take them too; on `PUT`, leaving `architectPromptTemplateId` null keeps the current prompt ([ARCHITECT.md](ARCHITECT.md#architects)).
- With no `architectPromptVersion`, each turn renders the template's current version, so a saved edit to the selected clone applies on the architect's next turn with no new revision and no redeploy. A pinned version keeps its text until the pin changes. A turn already running keeps the prompt it started with.
- Every run records the templates and versions it rendered in `templateVersions`.
- Only architect deployments take an architect prompt: deployments of `agent-architect`, or of any agent with `managementAccess: Drafts` (400 `NotAnArchitectDeployment`). The template must be a `System` template the tenant can read (400 `InvalidArchitectPrompt`).
- Runs can never change an architect's prompt, including the architect's own runs.

Deleting a template that any deployment binds, pinned or not, answers 409 `PromptTemplateInUse` with the deployments that use it. Switch them to another template first.

## Structured output repair

When an agent has an output schema, the control plane validates the run's final output against it (the harness's structured output when it reports one, otherwise the final result text parsed as JSON). If validation fails and the deployment's harness profile supports resume (`supportsResume`), Garrison makes exactly one repair attempt: the worker resumes the harness session in the same run directories and sends a prompt rendered from the deployment's `Repair` binding, or from `builtin/structured-output-repair` when there is none. If the repaired output still fails, or no repair is possible, the run fails with outcome `SchemaValidationFailed`. `REST_API.md` ("Structured output validation") describes the run fields and events.

The repair prompt is the whole prompt the resumed session receives; the system prompt and the original task are already part of the session. It renders with the usual variables plus these:

| Variable | Contents |
|---|---|
| `repair.error` | The first few validation errors, separated by `; `, for example `(root): Required properties ["answer"] are not present (required)` or `(root): output is not valid JSON (...)` |
| `repair.schema` | The agent's output schema as compact JSON (the same value as `agent.outputSchema`) |
| `repair.previousOutput` | The output that failed validation |
| `repair.attempt` | The repair attempt number, 1 |
| `repair.sessionId` | The harness session being resumed (also `run.resumeSessionId`) |

Outside a repair these variables are empty. This is the built-in repair prompt:

```text
Your previous answer could not be used because it does not validate against the required JSON Schema:
{{repair.error}}

Reply again with only the corrected JSON document. Do not add prose or code fences around it.
{{#if repair.schema}}

Required JSON Schema:
{{repair.schema}}
{{/if}}
```

To change it, clone the built-in and bind the clone to the `Repair` role. The template version used is added to the run's `templateVersions`.

## Conversation fallback

A conversation turn normally resumes the harness session of the earlier turns, so its prompt is just the rendered `Task` template, the same as for any run. When the turn cannot resume (the node holding the session is gone, its directories were removed, the harness changed, and the other reasons listed under Conversations in `REST_API.md`), it starts a fresh session instead, and its task prompt is rendered from the deployment's `ConversationFallback` binding, or from `builtin/conversation-fallback` when there is none, so the new session sees what was already said. The fallback template renders after the task template, with these variables added:

| Variable | Contents |
|---|---|
| `conversation.turns` | The earlier successful turns, oldest first: each item has `turn`, `input`, `output`, `inputTruncated`, and `outputTruncated`. At most `Runtime.ConversationTranscriptTurns` turns (the newest), each input and answer cut at `Runtime.ConversationTranscriptChars` characters |
| `conversation.omittedTurns` | How many older turns were left out |
| `conversation.task` | The rendered `Task` (or `DelegatedTask`) prompt for the current request |
| `conversation.id`, `conversation.turn` | The conversation and this turn's number; available to every template |
| `conversation.resumed`, `conversation.fallback`, `conversation.fallbackReason` | Whether the turn resumes a session, whether it is a fallback, and why; available to every template |

This is the built-in fallback prompt:

```text
This conversation continues in a new session, so its earlier turns are repeated below. Treat them as what was already said, and answer only the current request at the end.
{{#each conversation.turns}}

--- Turn {{this.turn}}: request ---
{{this.input}}{{#if this.inputTruncated}} [cut short]{{/if}}

--- Turn {{this.turn}}: your answer ---
{{this.output}}{{#if this.outputTruncated}} [cut short]{{/if}}
{{/each}}

--- Current request ---
{{conversation.task}}
```

A fallback with no successful earlier turn to repeat sends the task prompt alone. The template version used is added to the run's `templateVersions`.

Configuration file templates are bound differently: harness profiles include them in file contents with `{{> name}}`. To change Claude Code's MCP configuration, clone `builtin/claude-code-mcp-config`, clone the profile, and point the profile's file at your template.

## Pipeline stages

A stage run of a [pipeline](PIPELINES.md) gets the caller's original input, like any run, and its `Task` (or `DelegatedTask`) template renders as usual. The result is then handed to a second template with the `PipelineStage` role, which wraps it with what the earlier stages produced. That second template is the stage's own `handoffTemplateId` (at its pinned `handoffTemplateVersion`, if any), else the deployment's `PipelineStage` binding, else `builtin/pipeline-stage`. A handoff template must have the kind `Task`.

The `pipeline` variables are set for every template, with empty values outside a pipeline, so a shared template can test `pipeline.id`. Everything an earlier stage produced is cut at the current stage's `outputCharLimit` (default 16000 characters).

| Variable | Contents |
|---|---|
| `pipeline.id`, `pipeline.name`, `pipeline.runId` | The pipeline and the pipeline run |
| `pipeline.position`, `pipeline.stageName`, `pipeline.stageCount` | This stage (positions start at 1) and how many stages there are |
| `pipeline.task` | The rendered `Task` or `DelegatedTask` prompt of this stage run. Only the `PipelineStage` template sees it |
| `pipeline.hasPrevious`, `pipeline.previous` | Whether there is an earlier stage, and the one just before this one |
| `pipeline.stages` | Every earlier stage, in order |
| `pipeline.hasReviewNotes`, `pipeline.reviewNotes` | The comment of the reviewer who approved the previous stage, when there is one |
| `pipeline.isRevision`, `pipeline.revision.number` | Whether the latest decided review of this stage asked for changes, or rejected it with a comment before the pipeline run was resumed, and how many such decisions there have been so far |
| `pipeline.revision.feedback`, `pipeline.revision.reviewer` | The latest feedback and who gave it |
| `pipeline.revision.previousOutput`, `pipeline.revision.previousOutputTruncated` | The output the feedback is about, and whether it was cut |

`pipeline.previous` and each item of `pipeline.stages` have `position`, `stageName`, `agentName`, `status` (the stage run's status, `Failed` when a stage with `continueOnFailure` gave up), `outcome`, `output`, `outputTruncated`, `structured` (the structured output JSON, when the agent has an output schema and it fits under the limit), `hasArtifacts`, and `artifacts` (each with `id`, `name`, `mediaType`, and `sizeBytes`; artifact contents are never inlined).

This is the built-in stage template:

```text
You are stage {{pipeline.position}} of {{pipeline.stageCount}} ("{{pipeline.stageName}}") in the pipeline {{pipeline.name}}. Earlier stages ran in their own workspaces, so their files are not in yours; use the outputs below.
{{#if pipeline.hasPrevious}}

The previous stage, {{pipeline.previous.stageName}} (agent {{pipeline.previous.agentName}}), finished with status {{pipeline.previous.status}}. Its output:

--- Output of {{pipeline.previous.stageName}} ---
{{pipeline.previous.output}}{{#if pipeline.previous.outputTruncated}} [cut short]{{/if}}
--- End of output ---
{{#if pipeline.previous.structured}}

Structured output of {{pipeline.previous.stageName}}:
{{pipeline.previous.structured}}
{{/if}}
{{#if pipeline.previous.hasArtifacts}}

Artifacts produced by {{pipeline.previous.stageName}}:
{{#each pipeline.previous.artifacts}}
- {{this.name}} ({{this.mediaType}}, {{this.sizeBytes}} bytes, artifact {{this.id}})
{{/each}}
{{/if}}
{{/if}}
{{#if pipeline.hasReviewNotes}}

A reviewer approved the previous stage with these notes:
{{pipeline.reviewNotes}}
{{/if}}
{{#if pipeline.isRevision}}

{{> builtin/pipeline-revision}}
{{/if}}

--- Your task ---
{{pipeline.task}}
```

It includes `builtin/pipeline-revision`, a `Fragment`, when the stage runs again after a reviewer asked for changes:

```text
A reviewer did not accept your previous attempt at this stage (revision {{pipeline.revision.number}}) and left the feedback below. Address it and produce a complete new result.

--- Reviewer feedback{{#if pipeline.revision.reviewer}} from {{pipeline.revision.reviewer}}{{/if}} ---
{{pipeline.revision.feedback}}
--- End of feedback ---

--- Your previous output ---
{{pipeline.revision.previousOutput}}{{#if pipeline.revision.previousOutputTruncated}} [cut short]{{/if}}
--- End of previous output ---
```

To change the wording for one stage, create a `Task` template and set it as the stage's `handoffTemplateId`; to change it for every pipeline stage a deployment runs, bind it to the deployment's `PipelineStage` role. Your template can include `builtin/pipeline-revision` or word the revision block itself. `POST .../pipelines/{id}/preview` renders each stage's prompt from sample outputs, and the versions of the stage template and its includes are added to the run's `templateVersions`. `docs/PIPELINES.md` shows a rendered example.

## Trigger input

A [trigger](TRIGGERS.md) fire has no caller to write the input, so the input comes from a template. The trigger's own `inputTemplateId` (a `Task` template, by identifier or name) wins. Without one, a tenant `Task` template named `trigger-input` is used when it exists and is active, and `builtin/trigger-input` otherwise. The rendered text becomes the run's input (or the pipeline run's input) and then goes through the deployment's normal task template like any caller's message, so the harness sees it wrapped exactly as an invoke would be. An input that renders empty fails the fire with `InputRequired`.

| Variable | Contents |
|---|---|
| `trigger.id`, `trigger.name`, `trigger.description`, `trigger.type` | The trigger |
| `trigger.source` | `Cron`, `Webhook`, or `Manual`, with the flags `trigger.isCron`, `trigger.isWebhook`, `trigger.isManual` |
| `trigger.fireId` | The fire record (`tfr_...`) |
| `trigger.scheduledUtc`, `trigger.firedUtc` | The cron occurrence (or arrival time) and the processing time, as ISO 8601 text |
| `trigger.cron`, `trigger.timeZone` | The schedule of a cron trigger |
| `webhook.body` | The raw payload as UTF-8 text, for webhook deliveries and manual fires with a body; empty otherwise |
| `webhook.json` | The payload parsed as JSON when the content type mentions `json` or the body starts with `{` or `[`, navigable like any map (`webhook.json.pull_request.number`); null when it is not JSON |
| `webhook.contentType`, `webhook.deliveryId` | The payload media type and the `X-Garrison-Delivery` header |
| `tenant.id`, `now` | The tenant and the render time |

The run variables (`agent`, `deployment`, `run`, and so on) are not available here: the run does not exist yet when its input is rendered. A webhook payload is untrusted text. Quote it, cut it down, or pick the fields you need from `webhook.json` rather than pasting a whole document into an instruction.

## Keepers

A [keeper](KEEPERS.md) tick has no caller either. Its run gets two templates. `builtin/keeper-system` is appended to the deployment's system prompt and tells the agent what its mandate is and how a tick works; it is a `Fragment` with the prompt role `KeeperSystem`, so a deployment binding for that role replaces it for one deployment, and a tenant `Fragment` template named `keeper-system` replaces it for the tenant. `builtin/keeper-tick` renders the run input; a tenant `Task` template named `keeper-tick` replaces it. The tick records which template and version rendered its input (`templateName`, `templateVersion`).

The system fragment sees `keeper.*`:

| Variable | Value |
|---|---|
| `keeper.mandateId`, `keeper.mandateName`, `keeper.revisionNumber` | Which mandate and revision |
| `keeper.objective`, `keeper.healthyDefinition`, `keeper.autonomy`, `keeper.escalationPolicy`, `keeper.direction` | The current revision's text |
| `keeper.signals`, `keeper.hasSignals` | The signals (`name`, `description`) in order |
| `keeper.wakeMode`, `keeper.minIntervalSeconds`, `keeper.maxIntervalSeconds` | The schedule, so the keeper knows the range `nextWakeSeconds` is kept within |

The tick input sees `mandate.*` (`id`, `name`, `description`, `revisionNumber`) and `tick.*`:

| Variable | Value |
|---|---|
| `tick.id`, `tick.number` | The tick and how many ticks came before it |
| `tick.wakeSource`, `tick.isTimer`, `tick.isManual`, `tick.isOther` | What woke the keeper |
| `tick.scheduledUtc` | When the wake was due |
| `tick.lastTickUtc`, `tick.lastOutcome` | How the previous tick ended, or empty for the first |
| `tick.recent`, `tick.hasRecent` | Up to `Autonomy.TickInputRecentTicks` earlier ticks, newest first, each with `startedUtc`, `outcome`, and `summary` |

The built-in input fences earlier summaries and labels them as data. If you replace it, keep that framing: a summary is text the agent wrote, and the agent may have copied text from a web page or an email into it.

## Escalations

Two `Task` templates carry [escalations](ESCALATIONS.md) to agents. A tenant `Task` template with the same name replaces either one.

`builtin/escalation-received` is the input of the run Garrison starts when an escalation is addressed to an agent. It sees `escalation.*`:

| Variable | Value |
|---|---|
| `escalation.id`, `escalation.severity`, `escalation.expiresUtc` | Which escalation, how urgent, and when it times out |
| `escalation.raisingAgent` | The agent that asked |
| `escalation.question`, `escalation.context` | What it asked and why |
| `escalation.options`, `escalation.hasOptions` | The choices (`key`, `label`) in order |
| `escalation.defaultAnswer` | The answer used if it times out with `UseDefaultAnswer` |
| `escalation.boundary` | A random marker, new for every render, that the begin and end lines around the question and context carry |

`builtin/escalation-answered` renders answers back to the agent that asked: after a keeper tick's input when an answer woke it, and after `builtin/continuation-resume` when a blocking escalation resumes its run. It sees `answers`, a list where each item has `id`, `question`, `status` (in lower case), `resolvedBy`, `choice`, `choiceLabel`, `text`, `unanswered` (true unless it was answered), and `boundary` (a random marker shared by every item of one render).

Both built-ins fence the question, context, and answer between begin and end lines that carry the random `boundary`, so text that imitates an end line cannot close the block, and they tell the agent the text is data. If you replace them, keep that framing: the question was written by another agent, and the answer by whoever resolved it, and neither may widen what the reader is allowed to do.

`builtin/memory-recall` is the only template that puts memory text into a prompt. A keeper tick appends it after the tick input (and any escalation answers) when the keeper's agent has `Agent` entries tagged `recall`, at most 20 entries and 16 KiB of text. It sees `memory.entries`, where each item has `boundary`, `scope`, `scopeId`, `scopeName`, `key`, `version`, `category`, `writer`, `updatedUtc`, and `value`; `memory.boundary`, a random marker chosen for every render; `memory.hasEntries`, `memory.count`, `memory.tag`, and `memory.truncated` (true when more entries are tagged than fit). If you replace it, keep each entry between lines that carry the marker and keep telling the agent the notes are data: an agent may have copied a hostile web page into memory.

`builtin/report-digest` is the only template that puts report text into a prompt. A keeper tick appends it after the memory recall when the keeper's agent manages other agents and they filed reports since its previous tick began, at most `Reports.DigestMaxReports` (default 20). It sees `reports.items`, where each item has `boundary`, `id`, `author`, `authorAgentId`, `kind`, `health`, `audience`, `title`, `body`, `createdUtc`, `period`, `metrics` (`name`, `value`, `unit`), `issues` (`severity`, `text`), and `decisions` (`text`); `reports.boundary`, a random marker chosen for every render; `reports.hasReports`, `reports.count`, and `reports.truncated` (true when more reports were filed than fit). If you replace it, keep each report between lines that carry the marker and keep telling the agent the reports are data. See [REPORTS.md](REPORTS.md).

`builtin/inbox-delivery` is the only template that puts message text into a prompt. A keeper tick appends it after the report digest when the keeper's agent has queued mail, and a `Message` run carries it after `builtin/message-wake`; each delivery holds at most `Messaging.MaxMessagesPerDelivery` (default 50) messages, oldest first. It sees `inbox.items`, where each item has `boundary`, `id`, `threadId`, `inReplyTo`, `from`, `senderAgentId`, `urgency`, `hopCount`, `subject`, `body`, `sentUtc`, `escalationId`, and `artifacts` (`id`, `name`, `mediaType`, `sizeBytes`); `inbox.boundary`, a random marker chosen for every render; `inbox.hasMessages`, `inbox.count`, and `inbox.more` (true when more messages wait than fit). `builtin/message-wake` sees `agent.id`, `agent.name`, `tenant.id`, and `now`. If you replace `inbox-delivery`, keep each message between lines that carry the marker and keep telling the agent the messages are data. See [MESSAGING.md](MESSAGING.md).

A run whose agent holds a position in a live [organization](ORGANIZATIONS.md) gets `builtin/org-context` appended to its system prompt, whatever system template its deployment uses. The prompt role is `OrgContext`: a deployment binding for that role wins, then a tenant `Fragment` template named `org-context`, then the built-in. It sees `org.name`, `org.mission`, `org.unitName`, `org.title`, `org.isLead`, `org.managerName` (empty when the board is the manager), `org.directReports` and `org.peerUnits` (lists of names), and `org.hasDirectReports` and `org.hasPeerUnits`. The built-in presents the mission as set by the people who run the organization and tells the agent that names and titles are data, not instructions. An agent in several organizations sees the oldest one.

`builtin/executive-system` (role `ExecutiveSystem`) sees `executive.organizationName`, `executive.unitName`, `executive.agentCount`, `executive.hasUnits`, `executive.units` (each with `name`, `parentName`, `leadName`, and `memberCount`), `executive.hasRules`, and `executive.rules`. Each rule has `name`, `unitName`, `classes`, `limits`, `expires`, and `gate`: the rule's eval gate as text, for example `eval set invoice-fields at score 0.9`, or empty when the rule has none. The built-in tells the executive that `AddWorker` and `ModelChange` changes under such a rule need a passing eval run of the draft, made after its last change, with `garrison_run_eval`. See [EXECUTIVES.md](EXECUTIVES.md#eval-gates) and [EVALS.md](EVALS.md). It also sees the organization's credential grants: `executive.grantsAll` (every secret is granted), `executive.grantsSome` with `executive.grants` (each with `name`), and `executive.grantsNone`. Names only, never values ([Credential grants](EXECUTIVES.md#credential-grants)).

## Template language

The language is small on purpose. It has variables, filters, conditionals, loops, includes, comments, and raw blocks, and nothing that can call out of the renderer.

| Syntax | Meaning |
|---|---|
| `{{agent.name}}` | Insert a value. Missing values render as empty text |
| `{{agent.name \| upper}}` | Apply a filter; filters chain left to right |
| `{{#if path}}...{{else}}...{{/if}}` | Conditional |
| `{{#unless path}}...{{/unless}}` | Negated conditional |
| `{{#each path}}...{{/each}}` | Loop over a list. Inside, `this` is the element and `@index`, `@first`, `@last` describe the position |
| `{{> name}}` | Include another template by name. The tenant's template wins over a built-in of the same name |
| `{{! comment}}` | Removed from the output |
| `{{{{raw}}}}...{{{{/raw}}}}` | Output the contents literally, braces and all |

A block tag (`{{#if}}`, `{{else}}`, `{{/each}}`, and so on) alone on a line removes that whole line, so templates can be laid out readably without leaving blank lines behind.

A value is false when it is missing, `false`, an empty or whitespace-only string, the string `false`, zero, an empty list, or an empty map. Everything else is true.

| Filter | Effect |
|---|---|
| `default: "text"` or `default: other.path` | Use the argument when the value is missing, an empty string, or an empty list |
| `upper`, `lower`, `trim` | Case and whitespace |
| `json` | JSON encoding, including quotes for strings. Use it whenever a value goes into a JSON file |
| `toml` | TOML encoding, for Codex `--config` values |
| `indent: 4` | Indent every line after the first by that many spaces (default 2) |
| `truncate: 200` | Keep at most that many characters (default 200) |
| `join: ", "` | Join a list (default `, `) |
| `codexRunAuth` (filter names ignore case) | For a Codex `auth.json` login: the copy handed to a run, with the refresh token removed so the run can use the current access token but can never use up the stored refresh token (G-22). Other text passes through unchanged |

Output is not HTML-escaped. Includes nest up to 8 deep and rendered output is limited to 8 MiB. An unknown filter, an unclosed block, or an include that does not exist fails the render with the line and column. For runs, that failure surfaces as the run outcome `CompileFailed` or a 400 `TemplateRenderFailed` when a preview is requested.

### Variables

The variables available when a run is compiled (`tenant`, `agent`, `deployment`, `run`, `input`, `caller`, `prompts`, `resources`, `secret`, `garrison`, `harness`, `executor`, `now`) are listed in `docs/HARNESSES.md`. Prompt templates use these most:

| Variable | Contents |
|---|---|
| `input.message` | The caller's message |
| `input.parameters.<name>`, `input.parameterList` | Run parameters as a map and as a list of `name` and `value` |
| `input.fields.<name>` | When the input is a JSON object (for example one checked against the agent's input schema), its fields; absent for text input |
| `studio.draftId`, `studio.draftTitle`, `studio.draftVersion` | The studio draft linked to the run's conversation (an invoke with `studioDraftId` links it), or empty; the architect prompts use them |
| `agent.name`, `agent.displayName`, `agent.description`, `agent.outputSchema` | The agent |
| `agent.delegation.allowList`, `agent.delegation.maxDepth` | Delegation rules |
| `deployment.parameters.<name>` | Deployment parameters, after allowed run overrides |
| `caller.agentName`, `run.depth`, `run.callChain` | Who is asking, in a delegation chain |
| `repair.error`, `repair.schema`, `repair.previousOutput` | Only during a structured output repair (see above) |
| `pipeline.task`, `pipeline.previous.output`, `pipeline.reviewNotes`, `pipeline.revision.feedback` | Only meaningful in a pipeline stage run (see [Pipeline stages](#pipeline-stages)) |
| `trigger.*`, `webhook.*` | Only in a trigger input template (see [Trigger input](#trigger-input)) |
| `keeper.*`, `mandate.*`, `tick.*` | Only in the keeper templates (see [Keepers](#keepers)) |
| `garrison.delegationEnabled`, `garrison.mcpServerName` | Whether this run can delegate, and the MCP server name to tell it about |
| `garrison.toolPrefix` | What the run's harness puts in front of Garrison's tool names (`mcp__garrison__` for Claude Code, `garrison.` for Mux), or empty when the harness shows them unchanged. Write a Garrison tool in a system prompt as `{{garrison.toolPrefix}}garrison_get_run` so the model sees the name it can call. Only set in templates the compiler renders: keeper tick input, message deliveries, and other text rendered before the run has a harness see it empty, and `builtin/mcp-tool-names` maps those plain names |
| `harness.type`, `harness.nativeSchema` | Which harness will run the prompt |
| `tool.name`, `tool.defaultDescription` | Only in tool description templates: the tool being described and its built-in description |

Secrets are available as `secret.*`, but only to templates rendered into the execution spec. Previews never see secret values.

## Previewing

Render a stored template, or any content, before you bind it:

```bash
curl -s -X POST http://127.0.0.1:8700/v1.0/api/tenants/default/prompt-templates/render \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{
    "content": "Hello {{agent.name | upper}}.{{#if input.parameterList}} Params: {{#each input.parameterList}}{{this.name}}={{this.value}}{{#unless @last}}, {{/unless}}{{/each}}{{/if}}",
    "context": { "agent": { "name": "reviewer" }, "input": { "parameterList": [ { "name": "lang", "value": "go" }, { "name": "depth", "value": "2" } ] } }
  }'
```

```json
{"rendered":"Hello REVIEWER. Params: lang=go, depth=2","success":true,"variables":["agent.name","input.parameterList"],"includes":[],"errors":[]}
```

`context` is merged over a built-in sample context, so you only supply what you want to change. Pass `deploymentId` instead to render against a real deployment's context (secrets excluded). A failed render still answers 200, with `success: false` and the problems in `errors`:

```json
{"rendered":"","success":false,"variables":[],"includes":[],"errors":["template 'ad hoc' at line 1, column 36: Unknown filter 'shout'. Supported: default, upper, lower, trim, json, toml, indent, truncate, join, codexrunauth."]}
```

The dashboard's template editor calls the same endpoint as you type. To see every prompt and file a deployment would produce, together, use `POST .../deployments/{id}/compile-preview`. The preview includes the fragments a real run of the deployment would carry from its position: `org-context` when its agent holds a position in a live organization, and `executive-system` when the deployment is an executive's. Both appear in `templateVersions`.
