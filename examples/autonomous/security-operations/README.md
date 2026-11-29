# The security operations organization

A security lead runs three units that watch for trouble: vulnerabilities tracks advisories and patch age, access reviews grants nobody uses, and incidents watches alerts. The incidents and vulnerabilities units have a peer line, so a suspicious alert can ask straight away whether the host is patched. Nothing in this organization contains, blocks, or revokes anything on its own: every containment step goes to a person first.

It is one of the templates on Organizations > New from template, and you can apply it from here too. The guides behind it are [organizations](../../../docs/ORGANIZATIONS.md), [executives](../../../docs/EXECUTIVES.md), [messaging](../../../docs/MESSAGING.md), [reports](../../../docs/REPORTS.md), and [escalations](../../../docs/ESCALATIONS.md). The [site-reliability organization](../site-reliability-org/README.md) is the fuller walkthrough, with change rules and an eval-gated hire.

## The chart

| Unit | Lead | Mandate | Daily budget | Peer lines |
|---|---|---|---|---|
| `security` (root) | `secops-security-lead`, the CEO, with `managementAccess: OrgSubtree` | `secops-security-lead-brief`, a brief every 24 hours | 8 US dollars | |
| `vulnerabilities` | `secops-vuln-keeper` | `secops-vulnerability-watch` | 2 | `incidents` |
| `access` | `secops-access-keeper` | `secops-access-review` | 1.5 |  |
| `incidents` | `secops-incident-keeper` | `secops-incident-watch` | 2.5 | `vulnerabilities` |

Every mandate also has a per-tick and a per-day budget, and every keeper escalates to the on-call role (`AgentOperator`).

## Files

| File | What it holds |
|---|---|
| [org.yaml](org.yaml) | Two system prompts, the 4 agents, their mandates, and the `security-operations-org` organization |
| [fake-harness.yaml](fake-harness.yaml) | The `autonomy-script` profile and the 4 deployments on it, each scripting one tick |

Every name starts with `secops-`, so this organization applies next to the other templates in one tenant. Only the `autonomy-script` profile is shared, and it is the same document everywhere.

## Apply it

```bash
B=http://127.0.0.1:8700/v1.0/api/tenants/default
awk 'FNR == 1 && NR > 1 { print "---" } { print }' org.yaml fake-harness.yaml \
  | curl -s -X POST "$B/manifests/apply" -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/yaml" --data-binary @-
```

For a real run, point each deployment at a real harness profile (Claude Code, Codex, or your own) and give each mandate's `signals` the real checks. The [site-reliability example's claude-code.yaml](../site-reliability-org/claude-code.yaml) shows the shape.

## What happens

Every mandate is new, so all 4 keepers tick within a few seconds of the apply. On the fake harness one round looks like this:

1. **Vulnerability Keeper** files an `Incident` report with health `Degraded` ("Two hosts behind on an openssl advisory"), then completes `Acted`.
1. **Access Review Keeper** files a `Status` report with health `Degraded` ("14 grants unused for 90 days"), then completes `Attention`.
1. **Incident Watch Keeper** sends an `Urgent` message to `secops-vuln-keeper` ("Is build-07 patched for the openssl advisory?"), and asks the on-call role (`AgentOperator`) a question with options **Block the address** or **Keep watching**, then completes `Escalated`.
1. **Security Lead** files a `Brief` report with health `Degraded` ("Daily security brief") for the board, then completes `Acted`.

Organizations shows the chart, the reports, and the open escalation, and the Board view shows the brief. Answer the escalation in Autonomy > Escalations; the answer wakes the keeper that asked.

## Make it your own

- Each keeper's `signals`, `healthyDefinition`, and `autonomy` are where the real checks go. Keep `autonomy` narrow; anything outside it becomes an escalation.
- Add change rules to let the security lead retune the units below without asking. Budget increases, authority changes, and changes to the lead's own unit always need a person.
