# Build hub plan

The user asked for one place to define an agent, a collection of agents, or an organization of agents. You start by picking a template, and the result shows as a network diagram. Today that is spread over Agents > Studio, the agent wizard, the Agents/Deployments/Apps/Pipelines create forms, Organizations > New from template, and the Manifests page.

## Decisions

- BH-001 One sidebar hub, **Build**, first under Operate after Home. Tabs: **New** (template gallery) and **Drafts** (the studio drafts list, moved from Agents > Studio). A draft's workspace stays at `/dashboard/studio/<id>`, but it is presented as Build. The legacy `/dashboard/studio` redirects to Build > Drafts.
- BH-002 Everything a person builds goes through a studio draft. A template seeds a draft. It does not apply directly the way OrgTemplateModal does today. Applying keeps the existing request-apply, approval, and apply path (StudioService, then ManifestService.ApplyAsync). That gives every build the same diff, validation, playground, and approval.
- BH-003 Gallery categories, in order:
  - **Agent:** "Describe it to the architect" (the guided agent wizard flow) and "Blank agent" (an empty draft).
  - **Team of agents:** the agentic app examples under `examples/agentic-apps` (research-overview, support-triage, doc-converter) and the `examples/multi-agent.yaml` and `examples/fan-out.yaml` examples. Include only those whose documents are all draft kinds; leave secrets out, as the org sync script does.
  - **Organization:** "Blank organization" plus the 11 org templates in `utils/orgTemplates.js`.
  - Each card has a title, a one-line description, and what it contains (counts by kind). Selecting a card shows the **network diagram preview** before anything is created. "Use this template" creates the seeded draft and opens it on its Diagram tab.
- BH-004 Preview without side effects: `POST /v1.0/api/tenants/{tenantId}/studio/graph-preview` takes `{ "manifest": "<multi-document YAML>" }` and returns a `StudioGraph`, the same shape as GET `.../studio/drafts/{id}/graph`. It is built by the existing pure `StudioService.Graph` over an in-memory draft, with every item marked `inDraft`, and resolves no live resources. Kinds outside `DraftKinds` answer 400 `UnsupportedKind`, and Secret documents answer 400 `SecretsNotAllowed`. The body limit matches the manifest apply route. Its operation scope is StudioDraft, Read. It needs a REST_API.md entry, Postman, and the SDKs (all four: `previewStudioGraph` or the idiomatic equivalent).
- BH-005 Seeded drafts: `StudioDraftCreateRequest` gains `Manifest` (string, optional). It is mutually exclusive with `FromApp` (400 `ConflictingSeed`) and goes through the same per-item validation as PUT items (same kind rules, same refusals). It creates the draft and all items in one call. It needs docs, SDKs, and Postman.
- BH-006 The graph covers every node kind the diagram draws. `StudioService.Graph` gains:
  - node kind `Pipeline` (one node per Pipeline item), with edge kind `Stage` from the pipeline node to stage 1's agent and then from stage n to stage n+1. Edge fields: `pipeline` (name), `index` (1-based target stage), and `requiresReview`.
  - node kind `Keeper` (one per Mandate item, key `Mandate/<name>`), with field `agent` and edge kind `Keeps` from keeper to agent.
  - New optional edge fields `Pipeline`, `Index`, `RequiresReview` and node field `Agent`. The new fields are nullable and default to null, so older clients ignore them.
  - Existing `Call` and `Peer` edges, `parentUnit` reporting lines, and app membership are unchanged. The dashboard draws reporting lines from `parentUnit` and unit leads/members from `lead` and `unitOf`.
- BH-007 **NetworkDiagram** is a new read-only component in `dashboard/src/components/build/` on `@xyflow/react`, with a hand-written layered layout (no new dependency):
  - Organizations draw as nested unit groups, top-down by reporting line, with the lead marked and peer lines dashed.
  - Agents not in a unit cluster by app, with the entry agent marked and call edges as arrows (fan-out labelled).
  - Pipelines draw left to right as stage chains, with review gates marked.
  - Keepers draw as small badges linked to their agent.
  - It has a legend, fit to view, zoom, and a node click that shows a side summary (kind, name, description if the graph has it, memberships).
  - Light and dark themes come from CSS tokens, it has keyboard focus and aria labels, and a "show as list" fallback, like the Learn diagrams.
  - The same component is used in the gallery preview, as the draft workspace's new default **Diagram** tab (the existing editable Graph tab stays and is renamed **Edit canvas**), and on the apply result.
- BH-008 Old entry points lead into Build:
  - the Agents header "Agent wizard" button and the empty-list buttons on Agents, Deployments and Apps go to Build > New, filtered to their category;
  - Organizations "New from template" goes to Build > New filtered to Organization, and OrgTemplateModal is removed;
  - the Home callout links to Build;
  - SetupWizard's studio step points at Build.
  - The plain create forms on the resource pages stay for direct editing but are no longer the primary "New" action.
  - The agent wizard keeps its route and is launched from the "Describe it to the architect" card. Its back link goes to Build.
  - After an organization template's draft applies, the apply result links to the new organization's Design tab (`appliedOrganizationId` logic).
- BH-009 Nothing here changes autonomy rules. Executives already write studio drafts. Graph preview is a read with no effect, so it stays an ordinary Read operation that run tokens may call like other studio reads. Seeded create follows the existing create rules for run tokens unchanged.
- BH-010 It is all in nine locales, with Vitest coverage for the gallery, preview, NetworkDiagram layout (a pure function in `utils/networkLayout.js` with unit tests), redirects, and the Diagram tab, plus Playwright specs with mocks. Touchstone covers graph-preview (shape, refusals, tenant scoping, scope map), the seeded create, and the new graph kinds on both providers. `docs/STUDIO.md` gets a "Build" section, the dashboard docs follow, and the changelog gets one line under 0.3.0 Added.

## Ownership

- Server agent: `src/`, `sdk/`, `REST_API.md`, `MCP_API.md` (only if a tool changes), `assets/postman`, `docs/STUDIO.md` (API parts). Touchstone.
- Dashboard agent: `dashboard/`, `docs/` dashboard pages, the "Build" section of `docs/STUDIO.md` after the server agent's edits (coordinate through this file's status lines).
- Lead (main session): CHANGELOG.md, CLAUDE.md, final verification, merge.

## Status

(Agents append one dated line per milestone here.)
- 2026-11-29 (server agent): BH-004, BH-005, BH-006 implemented as specified, plus these details. Preview answers `draftId: ""`, `version: 0`. Refusal field codes on field `manifest`, for preview and seed alike: `SecretsNotAllowed` (Secret), `UnsupportedKind`, `InvalidDocument` (empty, unparseable, or no `metadata.name`), and `DuplicateDocument` (same kind and name twice, new). A seed refuses Secret with `SecretsNotAllowed`; PUT items still answer `UnsupportedKind` for Secret. A seed holding exactly one AgenticApp sets `targetApp` (and the default title) to it. Items are based on the live record like PUT items. Stage edges have `app: ""`, `fanOut: false`, `depth: 0`; `requiresReview` is the target stage's flag (always set on Stage edges), and stages without an agent are skipped. Keeps edges have `from` = mandate name and `to` = agent. Node order is Organization, OrgUnit, AgenticApp, Pipeline, Agent, Keeper, then by name. Null fields are omitted from the JSON. SDK names: C# `StudioDrafts.PreviewGraphAsync`, Python `studio_drafts.preview_graph`, JS `studioDrafts.previewGraph`, Go `StudioDrafts.PreviewGraph`, with Go seeding through the new `CreateFromManifest`. Tests: Touchstone studio 25/25 on Sqlite and on Postgresql, and SDK harnesses pass in all four SDKs. The MCP tools are unchanged.
- 2026-11-29 (dashboard agent): BH-001, BH-003, BH-007, BH-008 implemented in `dashboard/`. Build is a hub first under Operate (tabs New = `buildNew` at `/dashboard/build`, Drafts = `studio` at `/dashboard/build?tab=studio`; the agent wizard is its hidden tab), so `/dashboard/studio` redirects to Drafts and drafts keep `/dashboard/studio/<id>`. The gallery (`components/build/BuildGallery.jsx`, `utils/buildTemplates.js`) seeds drafts with `createStudioDraft({ title, manifest })` and previews with `previewStudioGraph`; team manifests are generated into `utils/teamTemplateManifests.js` by `scripts/sync-org-templates.mjs` (draft kinds only; multi-agent drops two Secret documents, named in its card). NetworkDiagram is in `components/build/` over the pure `utils/networkLayout.js`. Deviation: a draft with no items opens on its Architect tab rather than the Diagram, since there is nothing to draw; OrgTemplateModal is removed and Organizations > Add still creates an empty organization directly.
- 2026-11-29 (lead): the dashboard agent stopped on network errors; the lead finished it. Peer lines route above their units' row (networkLayout peerRoute, tested), and two button height mismatches that were already on main are fixed (org chart unit toggle, trail Export JSON icon). Merged to main.
