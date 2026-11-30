# Autonomy examples

Examples of agents with standing jobs. Every one runs on the scripted fake harness with no model and no credentials. The gerbil, the site-reliability organization, the software steward, and the software builder also have a Claude Code variant for a real run.

The gerbil, the site-reliability organization, and the nine organizations below them are also the templates on the dashboard's Build > New page, which previews each one as a network diagram and starts a draft from the same manifests. Every name in an organization template starts with its own prefix, so you can apply several of them into one tenant.

| Example | What it shows |
|---|---|
| [gerbil](gerbil/README.md) | One keeper watching a status page and a heartbeat file: backoff, memory between ticks, and an escalation the on-call person answers |
| [site-reliability-org](site-reliability-org/README.md) | An organization with a reliability lead (the CEO), uptime, latency, and dependency keepers, and a memory curator: peer-line messages, reports, a board brief, an escalation, budgets, change rules, and an approved eval set that gates the lead's hiring proposal |
| [product-development](product-development/README.md) | A product lead over discovery, engineering, quality, and docs keepers: a flaky build handed to QA along a peer line, a release-hold escalation, and missing release notes |
| [customer-support](customer-support/README.md) | A support lead over triage, tier two, and knowledge keepers with a memory curator: repeat questions turned into a help article, and a refund exception for a person |
| [security-operations](security-operations/README.md) | A security lead over vulnerability, access review, and incident watch keepers: an unpatched advisory, stale grants, and every containment step put to a person |
| [release-engineering](release-engineering/README.md) | A release manager over CI health, release readiness, and deploy watch keepers: a flaky suite on the release checklist and a rollback question after a bad deploy |
| [data-quality](data-quality/README.md) | A data platform lead over freshness, schema drift, and data quality keepers: a late load warned along a peer line and a renamed upstream column |
| [content-marketing](content-marketing/README.md) | A marketing lead over editorial, SEO, and community keepers: drafts only, with a person approving anything published |
| [finance-operations](finance-operations/README.md) | A finance operations lead over cloud spend, payables, and budget variance keepers: a cost spike, a likely duplicate invoice, and no keeper that can move money |
| [software-steward](software-steward/README.md) | A CEO with no fixed workers that takes over existing software: it designs and hires its own organization, hands its hires the secrets the board granted (`credentialGrants`), and runs a deploy, test, fix, and redeploy loop until the board's acceptance criteria pass |
| [software-builder](software-builder/README.md) | The same for new software: the CEO first stands the project up in an empty repository from the board's product brief, then runs the loop |

`scripts/run-autonomy-example.sh` (and `.bat` on Windows) runs the gerbil end to end against a running server and worker and checks each step. The examples Touchstone suite (`examples-sqlite`, `examples-postgresql`) applies every example and plays it on the fake harness; case `organization-templates` applies the nine template organizations side by side in one tenant, and case `credential-grants` has the software steward's CEO hire a worker with a granted secret.

The fake variants share one harness profile, `autonomy-script`: the fake harness, calling the Garrison MCP tools listed in a deployment's `step1` to `step4` parameters in order. That keeps every tick repeatable, at the cost of the keepers not really looking at anything. Swap in the Claude Code deployments to let them look.
