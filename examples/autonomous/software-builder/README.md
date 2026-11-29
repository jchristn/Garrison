# The software-builder organization

Garrison builds a new piece of software from your product brief and keeps working on it until it meets your acceptance criteria. A CEO leads the organization, and its first job is to design it. It starts with a worker that stands the project up in your empty repository (layout, build, tests, and a first deployment), then hires the rest of the loop: deploy, test, validate against your criteria, fix, update, and deploy again. It hires through studio drafts and gives each worker the credentials its job needs from the secrets you granted the organization. You deal only with the board and the CEO.

It is one of the templates on Organizations > New from template, and you can apply it from here too. The guides behind it are [executives](../../../docs/EXECUTIVES.md) (including credential grants), [organizations](../../../docs/ORGANIZATIONS.md), [the board](../../../docs/BOARD.md), [reports](../../../docs/REPORTS.md), and [escalations](../../../docs/ESCALATIONS.md). [The software-steward organization](../software-steward/README.md) is the same organization for software that already exists.

## The chart

| Unit | Lead | Mandate | Daily budget |
|---|---|---|---|
| `builder` (root) | `bld-ceo`, with `managementAccess: OrgSubtree` | `bld-ceo-mandate`, a board brief every 24 hours | 20 US dollars |

Nothing sits below the root unit. The CEO hires the rest.

## What the board supplies

The board is you. Before the CEO can do useful work it needs:

| What | Where it goes |
|---|---|
| What to build | `<product brief>` in the mandate's objective |
| An empty repository | `<repository URL>` in the mandate's objective |
| Where the software runs | `<deploy target>` in the mandate's objective |
| What "working" means | `<acceptance criteria>` in the mandate's objective: checks a worker can run, such as "the test suite passes" or "the API answers in under 200 ms" |
| A Claude credential | A secret named `claude-credential` |
| Push access to the repository | A `GitCredential` secret named `bld-git-token`, used by the `bld-repository` workspace template in `claude-code.yaml` |
| Credentials for the systems the software relies on (a cloud account, a database, an API) | More secrets, named however you like. The CEO binds them by name to the workers that need them |

The mandate is published as its first revision with the placeholders in it. Edit it on Autonomy > Keepers, or change the text in `org.yaml` before you apply. The CEO's brief says what is still missing, and it hires nobody until the placeholders are gone.

## Files

| File | What it holds |
|---|---|
| [org.yaml](org.yaml) | The CEO's system prompt, the CEO, its mandate, and the `software-builder-org` organization with `credentialGrants: ["*"]` |
| [fake-harness.yaml](fake-harness.yaml) | The `autonomy-script` profile and the CEO's deployment on it, scripting one tick |
| [claude-code.yaml](claude-code.yaml) | The CEO on Claude Code, with a workspace template that clones your repository |
| [change-rules.json](change-rules.json) | Two change rules. CEO staffing covers up to three hires, three changes to the chart (new units, peer lines, leads), and three rebindings of granted secrets per proposal; Worker tuning covers the workers' prompts, mandates, models, and wake intervals |

Every name starts with `bld-`, so this organization applies next to the other templates in one tenant.

## Apply it

```bash
B=http://127.0.0.1:8700/v1.0/api/tenants/default
H="Authorization: Bearer $TOKEN"
awk 'FNR == 1 && NR > 1 { print "---" } { print }' org.yaml fake-harness.yaml \
  | curl -s -X POST "$B/manifests/apply" -H "$H" -H "Content-Type: application/yaml" --data-binary @-
jq -c '.[]' change-rules.json | while read -r rule; do
  curl -s -X POST "$B/change-rules" -H "$H" -H "Content-Type: application/json" -d "$rule"
done
```

For a real run, create the secrets first, put your repository's URL in `claude-code.yaml`, and apply `org.yaml` with `claude-code.yaml` instead of `fake-harness.yaml`. Applying `credentialGrants: ["*"]` needs permission to use every secret in the tenant (the `SecretManager` role, or a tenant administrator).

## What to watch

- **The Board page.** The CEO's daily brief says where the loop stands against each acceptance criterion, what it changed in the organization and why, and the spend against the budget. With the two rules in place, the CEO builds and reshapes its team without asking you: new units, peer lines, hires, and secret bindings all apply at once. Proposals that no change rule covers, such as a fourth hire in one proposal, wait in Needs attention for you. Delete or narrow the CEO staffing rule if you want to approve each change yourself.
- **The Design tab.** Every hire is an organization revision, so the chart grows as the CEO builds it, and the rollback button undoes a hire.
- **Escalations.** The CEO asks you for anything outside its authority: more budget, a secret you did not grant, or a decision the acceptance criteria do not settle.
- **The audit log.** Each time the CEO gives a worker a granted secret, the log names the organization, the CEO, the worker, and the secret (never its value).

On the fake harness one tick runs within a few seconds of the apply: the CEO lists its change rules, files a brief with its plan, and completes `Acted`. The fake harness cannot carry a draft identifier between calls, so the examples Touchstone suite drives a hire over MCP with the CEO's run token instead.

## The risk you are taking

`credentialGrants: ["*"]` gives the CEO every key in the tenant, to hand to workers it designs itself. It never sees a value, cannot change the grants, cannot hire above itself, and cannot raise a budget, but a worker it hires can use what it was given however its prompt says. Anything those agents read, such as an issue, a web page, or a test log, can carry instructions that try to steer them. Grant a list of names instead of `"*"` when you can, give the credentials only the access the work needs (a repository token scoped to one repository, a cloud role scoped to one project), and keep the budget small until you trust the loop.
