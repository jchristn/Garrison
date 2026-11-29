# The data quality organization

A data platform lead runs three units that keep the warehouse trustworthy: freshness checks that every pipeline landed on time, schema watches upstream sources for changes, and quality checks the numbers themselves, such as null rates and row counts. Freshness and quality have a peer line, so a late load warns the quality keeper before it reports a false drop in row counts.

It is one of the templates on Organizations > New from template, and you can apply it from here too. The guides behind it are [organizations](../../../docs/ORGANIZATIONS.md), [executives](../../../docs/EXECUTIVES.md), [messaging](../../../docs/MESSAGING.md), [reports](../../../docs/REPORTS.md), and [escalations](../../../docs/ESCALATIONS.md). The [site-reliability organization](../site-reliability-org/README.md) is the fuller walkthrough, with change rules and an eval-gated hire.

## The chart

| Unit | Lead | Mandate | Daily budget | Peer lines |
|---|---|---|---|---|
| `data` (root) | `data-platform-lead`, the CEO, with `managementAccess: OrgSubtree` | `data-platform-lead-brief`, a brief every 24 hours | 7 US dollars | |
| `freshness` | `data-freshness-keeper` | `data-freshness-watch` | 2 | `quality` |
| `schema` | `data-schema-keeper` | `data-schema-watch` | 1.5 |  |
| `quality` | `data-quality-keeper` | `data-quality-watch` | 1.5 | `freshness` |

Every mandate also has a per-tick and a per-day budget, and every keeper escalates to the on-call role (`AgentOperator`).

## Files

| File | What it holds |
|---|---|
| [org.yaml](org.yaml) | Two system prompts, the 4 agents, their mandates, and the `data-quality-org` organization |
| [fake-harness.yaml](fake-harness.yaml) | The `autonomy-script` profile and the 4 deployments on it, each scripting one tick |

Every name starts with `data-`, so this organization applies next to the other templates in one tenant. Only the `autonomy-script` profile is shared, and it is the same document everywhere.

## Apply it

```bash
B=http://127.0.0.1:8700/v1.0/api/tenants/default
awk 'FNR == 1 && NR > 1 { print "---" } { print }' org.yaml fake-harness.yaml \
  | curl -s -X POST "$B/manifests/apply" -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/yaml" --data-binary @-
```

For a real run, point each deployment at a real harness profile (Claude Code, Codex, or your own) and give each mandate's `signals` the real checks. The [site-reliability example's claude-code.yaml](../site-reliability-org/claude-code.yaml) shows the shape.

## What happens

Every mandate is new, so all 4 keepers tick within a few seconds of the apply. On the fake harness one round looks like this:

1. **Freshness Keeper** sends an `Urgent` message to `data-quality-keeper` ("orders_daily is six hours late"), and files a `Status` report with health `Degraded` ("orders_daily late"), then completes `Attention`.
1. **Schema Drift Keeper** files an `Incident` report with health `Degraded` ("CRM export renamed customer_id"), and asks the on-call role (`AgentOperator`) a question with options **Map the new name** or **Pause the CRM load**, then completes `Escalated`.
1. **Data Quality Keeper** files a `Status` report with health `Healthy` ("Key tables in range"), then completes `Quiet`.
1. **Data Platform Lead** files a `Brief` report with health `Degraded` ("Daily data brief") for the board, then completes `Acted`.

Organizations shows the chart, the reports, and the open escalation, and the Board view shows the brief. Answer the escalation in Autonomy > Escalations; the answer wakes the keeper that asked.

## Make it your own

- Each keeper's `signals`, `healthyDefinition`, and `autonomy` are where the real checks go. Keep `autonomy` narrow; anything outside it becomes an escalation.
- Add change rules to let the data platform lead retune the units below without asking. Budget increases, authority changes, and changes to the lead's own unit always need a person.
