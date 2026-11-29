# The release engineering organization

A release manager runs three units that get changes out safely: CI keeps the pipelines green and fast, readiness tracks blockers and the changelog for the next release, and deploys watches the error rate after every rollout. CI and readiness have a peer line, so a flaky suite lands on the readiness checklist without a detour through the manager.

It is one of the templates on Organizations > New from template, and you can apply it from here too. The guides behind it are [organizations](../../../docs/ORGANIZATIONS.md), [executives](../../../docs/EXECUTIVES.md), [messaging](../../../docs/MESSAGING.md), [reports](../../../docs/REPORTS.md), and [escalations](../../../docs/ESCALATIONS.md). The [site-reliability organization](../site-reliability-org/README.md) is the fuller walkthrough, with change rules and an eval-gated hire.

## The chart

| Unit | Lead | Mandate | Daily budget | Peer lines |
|---|---|---|---|---|
| `release` (root) | `rel-release-manager`, the CEO, with `managementAccess: OrgSubtree` | `rel-release-manager-brief`, a brief every 24 hours | 7 US dollars | |
| `ci` | `rel-ci-keeper` | `rel-ci-watch` | 2 | `readiness` |
| `readiness` | `rel-readiness-keeper` | `rel-readiness-watch` | 1.5 | `ci` |
| `deploys` | `rel-deploy-keeper` | `rel-deploy-watch` | 2 |  |

Every mandate also has a per-tick and a per-day budget, and every keeper escalates to the on-call role (`AgentOperator`).

## Files

| File | What it holds |
|---|---|
| [org.yaml](org.yaml) | Two system prompts, the 4 agents, their mandates, and the `release-engineering-org` organization |
| [fake-harness.yaml](fake-harness.yaml) | The `autonomy-script` profile and the 4 deployments on it, each scripting one tick |

Every name starts with `rel-`, so this organization applies next to the other templates in one tenant. Only the `autonomy-script` profile is shared, and it is the same document everywhere.

## Apply it

```bash
B=http://127.0.0.1:8700/v1.0/api/tenants/default
awk 'FNR == 1 && NR > 1 { print "---" } { print }' org.yaml fake-harness.yaml \
  | curl -s -X POST "$B/manifests/apply" -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/yaml" --data-binary @-
```

For a real run, point each deployment at a real harness profile (Claude Code, Codex, or your own) and give each mandate's `signals` the real checks. The [site-reliability example's claude-code.yaml](../site-reliability-org/claude-code.yaml) shows the shape.

## What happens

Every mandate is new, so all 4 keepers tick within a few seconds of the apply. On the fake harness one round looks like this:

1. **CI Health Keeper** sends a message to `rel-readiness-keeper` ("Integration suite flaky: 3 of the last 20 runs"), and files a `Status` report with health `Degraded` ("Integration suite flaky"), then completes `Attention`.
1. **Release Readiness Keeper** files a `Status` report with health `Degraded` ("Release 3.2 readiness"), then completes `Acted`.
1. **Deploy Watch Keeper** asks the on-call role (`AgentOperator`) a question with options **Roll back to 3.1.3** or **Hold and keep watching**, then completes `Escalated`.
1. **Release Manager** files a `Brief` report with health `Degraded` ("Daily release brief") for the board, then completes `Acted`.

Organizations shows the chart, the reports, and the open escalation, and the Board view shows the brief. Answer the escalation in Autonomy > Escalations; the answer wakes the keeper that asked.

## Make it your own

- Each keeper's `signals`, `healthyDefinition`, and `autonomy` are where the real checks go. Keep `autonomy` narrow; anything outside it becomes an escalation.
- Add change rules to let the release manager retune the units below without asking. Budget increases, authority changes, and changes to the lead's own unit always need a person.
