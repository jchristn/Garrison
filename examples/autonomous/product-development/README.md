# The product development organization

A product lead runs four small units that build one product: discovery talks to users, engineering keeps the build and the backlog healthy, quality watches test results and bug inflow, and docs keeps the user guide in step with what ships. Engineering has peer lines to quality and docs, so a red build or a missing release note goes straight to the keeper whose job it is.

It is one of the templates on Organizations > New from template, and you can apply it from here too. The guides behind it are [organizations](../../../docs/ORGANIZATIONS.md), [executives](../../../docs/EXECUTIVES.md), [messaging](../../../docs/MESSAGING.md), [reports](../../../docs/REPORTS.md), and [escalations](../../../docs/ESCALATIONS.md). The [site-reliability organization](../site-reliability-org/README.md) is the fuller walkthrough, with change rules and an eval-gated hire.

## The chart

| Unit | Lead | Mandate | Daily budget | Peer lines |
|---|---|---|---|---|
| `product` (root) | `pd-product-lead`, the CEO, with `managementAccess: OrgSubtree` | `pd-product-lead-brief`, a brief every 24 hours | 8 US dollars | |
| `discovery` | `pd-research-keeper` | `pd-discovery-watch` | 1.5 |  |
| `engineering` | `pd-build-keeper` | `pd-build-watch` | 2 | `docs`, `quality` |
| `quality` | `pd-qa-keeper` | `pd-quality-watch` | 2 | `engineering` |
| `docs` | `pd-docs-keeper` | `pd-docs-watch` | 1 | `engineering` |

Every mandate also has a per-tick and a per-day budget, and every keeper escalates to the on-call role (`AgentOperator`).

## Files

| File | What it holds |
|---|---|
| [org.yaml](org.yaml) | Two system prompts, the 5 agents, their mandates, and the `product-development-org` organization |
| [fake-harness.yaml](fake-harness.yaml) | The `autonomy-script` profile and the 5 deployments on it, each scripting one tick |

Every name starts with `pd-`, so this organization applies next to the other templates in one tenant. Only the `autonomy-script` profile is shared, and it is the same document everywhere.

## Apply it

```bash
B=http://127.0.0.1:8700/v1.0/api/tenants/default
awk 'FNR == 1 && NR > 1 { print "---" } { print }' org.yaml fake-harness.yaml \
  | curl -s -X POST "$B/manifests/apply" -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/yaml" --data-binary @-
```

For a real run, point each deployment at a real harness profile (Claude Code, Codex, or your own) and give each mandate's `signals` the real checks. The [site-reliability example's claude-code.yaml](../site-reliability-org/claude-code.yaml) shows the shape.

## What happens

Every mandate is new, so all 5 keepers tick within a few seconds of the apply. On the fake harness one round looks like this:

1. **Research Keeper** files a `Status` report with health `Healthy` ("Interview themes this week"), then completes `Acted`.
1. **Build Keeper** sends an `Urgent` message to `pd-qa-keeper` ("Main build red: checkout test flaking"), and files a `Status` report with health `Degraded` ("Main build red for three hours"), then completes `Attention`.
1. **QA Keeper** files an `Incident` report with health `Degraded` ("Release 2.4 has two severity 2 bugs"), and asks the on-call role (`AgentOperator`) a question with options **Hold the release** or **Ship with known issues**, then completes `Escalated`.
1. **Docs Keeper** sends a message to `pd-build-keeper` ("Three merged changes need release notes"), then completes `Acted`.
1. **Product Lead** files a `Brief` report with health `Degraded` ("Weekly product brief") for the board, then completes `Acted`.

Organizations shows the chart, the reports, and the open escalation, and the Board view shows the brief. Answer the escalation in Autonomy > Escalations; the answer wakes the keeper that asked.

## Make it your own

- Each keeper's `signals`, `healthyDefinition`, and `autonomy` are where the real checks go. Keep `autonomy` narrow; anything outside it becomes an escalation.
- Add change rules to let the product lead retune the units below without asking. Budget increases, authority changes, and changes to the lead's own unit always need a person.
