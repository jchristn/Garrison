# The content marketing organization

A marketing lead runs three units that keep the content pipeline moving: editorial keeps the calendar full and on time, SEO watches search rankings and suggests topics, and community follows what people say about the product. Editorial and SEO have a peer line, so a post gets its keywords before it is drafted. Everything this organization writes is a draft. A person approves anything that is published.

It is one of the templates on Organizations > New from template, and you can apply it from here too. The guides behind it are [organizations](../../../docs/ORGANIZATIONS.md), [executives](../../../docs/EXECUTIVES.md), [messaging](../../../docs/MESSAGING.md), [reports](../../../docs/REPORTS.md), and [escalations](../../../docs/ESCALATIONS.md). The [site-reliability organization](../site-reliability-org/README.md) is the fuller walkthrough, with change rules and an eval-gated hire.

## The chart

| Unit | Lead | Mandate | Daily budget | Peer lines |
|---|---|---|---|---|
| `marketing` (root) | `mkt-marketing-lead`, the CEO, with `managementAccess: OrgSubtree` | `mkt-marketing-lead-brief`, a brief every 24 hours | 6 US dollars | |
| `editorial` | `mkt-editorial-keeper` | `mkt-editorial-watch` | 1.5 | `seo` |
| `seo` | `mkt-seo-keeper` | `mkt-seo-watch` | 1.5 | `editorial` |
| `community` | `mkt-community-keeper` | `mkt-community-watch` | 1.5 |  |

Every mandate also has a per-tick and a per-day budget, and every keeper escalates to the on-call role (`AgentOperator`).

## Files

| File | What it holds |
|---|---|
| [org.yaml](org.yaml) | Two system prompts, the 4 agents, their mandates, and the `content-marketing-org` organization |
| [fake-harness.yaml](fake-harness.yaml) | The `autonomy-script` profile and the 4 deployments on it, each scripting one tick |

Every name starts with `mkt-`, so this organization applies next to the other templates in one tenant. Only the `autonomy-script` profile is shared, and it is the same document everywhere.

## Apply it

```bash
B=http://127.0.0.1:8700/v1.0/api/tenants/default
awk 'FNR == 1 && NR > 1 { print "---" } { print }' org.yaml fake-harness.yaml \
  | curl -s -X POST "$B/manifests/apply" -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/yaml" --data-binary @-
```

For a real run, point each deployment at a real harness profile (Claude Code, Codex, or your own) and give each mandate's `signals` the real checks. The [site-reliability example's claude-code.yaml](../site-reliability-org/claude-code.yaml) shows the shape.

## What happens

Every mandate is new, so all 4 keepers tick within a few seconds of the apply. On the fake harness one round looks like this:

1. **Editorial Keeper** sends a message to `mkt-seo-keeper` ("Keywords for the pricing post"), and files a `Status` report with health `Degraded` ("Two posts due without drafts"), then completes `Attention`.
1. **SEO Keeper** files a `Status` report with health `Healthy` ("Pricing page dropped four positions"), then completes `Acted`.
1. **Community Keeper** asks the on-call role (`AgentOperator`) a question with options **Post the draft** or **Have a person rewrite it**, then completes `Escalated`.
1. **Marketing Lead** files a `Brief` report with health `Degraded` ("Weekly content brief") for the board, then completes `Acted`.

Organizations shows the chart, the reports, and the open escalation, and the Board view shows the brief. Answer the escalation in Autonomy > Escalations; the answer wakes the keeper that asked.

## Make it your own

- Each keeper's `signals`, `healthyDefinition`, and `autonomy` are where the real checks go. Keep `autonomy` narrow; anything outside it becomes an escalation.
- Add change rules to let the marketing lead retune the units below without asking. Budget increases, authority changes, and changes to the lead's own unit always need a person.
