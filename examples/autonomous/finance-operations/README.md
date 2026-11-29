# The finance operations organization

A finance operations lead runs three units that keep an eye on money: cloud spend looks for cost anomalies, payables checks invoices for duplicates and due dates, and variance compares actuals with the budget. Cloud spend and variance have a peer line, so a spike in spend shows up in the variance report the same day. Nothing in this organization pays, approves, or moves money. Every payment decision goes to a person.

It is one of the templates on Organizations > New from template, and you can apply it from here too. The guides behind it are [organizations](../../../docs/ORGANIZATIONS.md), [executives](../../../docs/EXECUTIVES.md), [messaging](../../../docs/MESSAGING.md), [reports](../../../docs/REPORTS.md), and [escalations](../../../docs/ESCALATIONS.md). The [site-reliability organization](../site-reliability-org/README.md) is the fuller walkthrough, with change rules and an eval-gated hire.

## The chart

| Unit | Lead | Mandate | Daily budget | Peer lines |
|---|---|---|---|---|
| `finance` (root) | `fin-ops-lead`, the CEO, with `managementAccess: OrgSubtree` | `fin-ops-lead-brief`, a brief every 24 hours | 6 US dollars | |
| `cloud-spend` | `fin-spend-keeper` | `fin-cloud-spend-watch` | 1.5 | `variance` |
| `payables` | `fin-payables-keeper` | `fin-payables-watch` | 1.5 |  |
| `variance` | `fin-variance-keeper` | `fin-variance-watch` | 1.5 | `cloud-spend` |

Every mandate also has a per-tick and a per-day budget, and every keeper escalates to the on-call role (`AgentOperator`).

## Files

| File | What it holds |
|---|---|
| [org.yaml](org.yaml) | Two system prompts, the 4 agents, their mandates, and the `finance-operations-org` organization |
| [fake-harness.yaml](fake-harness.yaml) | The `autonomy-script` profile and the 4 deployments on it, each scripting one tick |

Every name starts with `fin-`, so this organization applies next to the other templates in one tenant. Only the `autonomy-script` profile is shared, and it is the same document everywhere.

## Apply it

```bash
B=http://127.0.0.1:8700/v1.0/api/tenants/default
awk 'FNR == 1 && NR > 1 { print "---" } { print }' org.yaml fake-harness.yaml \
  | curl -s -X POST "$B/manifests/apply" -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/yaml" --data-binary @-
```

For a real run, point each deployment at a real harness profile (Claude Code, Codex, or your own) and give each mandate's `signals` the real checks. The [site-reliability example's claude-code.yaml](../site-reliability-org/claude-code.yaml) shows the shape.

## What happens

Every mandate is new, so all 4 keepers tick within a few seconds of the apply. On the fake harness one round looks like this:

1. **Cloud Spend Keeper** sends a message to `fin-variance-keeper` ("GPU spend 2.3x average since Tuesday"), and files a `Status` report with health `Degraded` ("GPU spend spike"), then completes `Attention`.
1. **Payables Keeper** asks the on-call role (`AgentOperator`) a question with options **Hold INV-2231A** or **Release it for payment**, then completes `Escalated`.
1. **Budget Variance Keeper** files a `Status` report with health `Degraded` ("Infrastructure 18 percent over plan"), then completes `Acted`.
1. **Finance Operations Lead** files a `Brief` report with health `Degraded` ("Weekly finance brief") for the board, then completes `Acted`.

Organizations shows the chart, the reports, and the open escalation, and the Board view shows the brief. Answer the escalation in Autonomy > Escalations; the answer wakes the keeper that asked.

## Make it your own

- Each keeper's `signals`, `healthyDefinition`, and `autonomy` are where the real checks go. Keep `autonomy` narrow; anything outside it becomes an escalation.
- Add change rules to let the finance operations lead retune the units below without asking. Budget increases, authority changes, and changes to the lead's own unit always need a person.
