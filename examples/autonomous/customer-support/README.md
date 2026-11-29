# The customer support organization

A support lead runs three units that keep customers answered: triage watches the queue and the response-time target, tier two handles the hard cases, and knowledge finds the questions the help center cannot answer. A memory curator keeps the lead unit's shared memory tidy. Triage and knowledge have a peer line, so a run of repeat questions becomes a help article instead of more tickets.

It is one of the templates on Organizations > New from template, and you can apply it from here too. The guides behind it are [organizations](../../../docs/ORGANIZATIONS.md), [executives](../../../docs/EXECUTIVES.md), [messaging](../../../docs/MESSAGING.md), [reports](../../../docs/REPORTS.md), and [escalations](../../../docs/ESCALATIONS.md). The [site-reliability organization](../site-reliability-org/README.md) is the fuller walkthrough, with change rules and an eval-gated hire.

## The chart

| Unit | Lead | Mandate | Daily budget | Peer lines |
|---|---|---|---|---|
| `support` (root) | `cs-support-lead`, the CEO, with `managementAccess: OrgSubtree` | `cs-support-lead-brief`, a brief every 24 hours | 7 US dollars | |
| `triage` | `cs-triage-keeper` | `cs-triage-watch` | 2 | `knowledge` |
| `tier-two` | `cs-tier2-keeper` | `cs-tier-two-watch` | 1.5 |  |
| `knowledge` | `cs-knowledge-keeper` | `cs-knowledge-watch` | 1.5 | `triage` |

`cs-memory-curator` is a member of `support` with the mandate `cs-memory-curation`. It runs once a day on `builtin/memory-curator-system` and merges duplicates in the unit's shared memory.
Every mandate also has a per-tick and a per-day budget, and every keeper escalates to the on-call role (`AgentOperator`).

## Files

| File | What it holds |
|---|---|
| [org.yaml](org.yaml) | Two system prompts, the 5 agents, their mandates, and the `customer-support-org` organization |
| [fake-harness.yaml](fake-harness.yaml) | The `autonomy-script` profile and the 5 deployments on it, each scripting one tick |

Every name starts with `cs-`, so this organization applies next to the other templates in one tenant. Only the `autonomy-script` profile is shared, and it is the same document everywhere.

## Apply it

```bash
B=http://127.0.0.1:8700/v1.0/api/tenants/default
awk 'FNR == 1 && NR > 1 { print "---" } { print }' org.yaml fake-harness.yaml \
  | curl -s -X POST "$B/manifests/apply" -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/yaml" --data-binary @-
```

For a real run, point each deployment at a real harness profile (Claude Code, Codex, or your own) and give each mandate's `signals` the real checks. The [site-reliability example's claude-code.yaml](../site-reliability-org/claude-code.yaml) shows the shape.

## What happens

Every mandate is new, so all 5 keepers tick within a few seconds of the apply. On the fake harness one round looks like this:

1. **Triage Keeper** sends a message to `cs-knowledge-keeper` ("31 SSO password reset tickets today"), and files a `Status` report with health `Degraded` ("Queue past target"), then completes `Attention`.
1. **Tier Two Keeper** asks the on-call role (`AgentOperator`) a question with options **Approve three months** or **Offer one month**, then completes `Escalated`.
1. **Knowledge Keeper** files a `Status` report with health `Healthy` ("Drafted an SSO password reset article"), then completes `Acted`.
1. **Support Memory Curator** lists the unit's shared memory, then completes `Quiet`.
1. **Support Lead** files a `Brief` report with health `Degraded` ("Daily support brief") for the board, then completes `Acted`.

Organizations shows the chart, the reports, and the open escalation, and the Board view shows the brief. Answer the escalation in Autonomy > Escalations; the answer wakes the keeper that asked.

## Make it your own

- Each keeper's `signals`, `healthyDefinition`, and `autonomy` are where the real checks go. Keep `autonomy` narrow; anything outside it becomes an escalation.
- Add change rules to let the support lead retune the units below without asking. Budget increases, authority changes, and changes to the lead's own unit always need a person.
