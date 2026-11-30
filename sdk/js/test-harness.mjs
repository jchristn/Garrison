// End-to-end harness for the Garrison JavaScript/TypeScript SDK.
// Usage: node test-harness.mjs [baseUrl] [accessKey] [secretKey]   (run "npm run build" first)
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { AppGatewayClient, EFFECT_POLICIES, EGRESS_PROTOCOLS, GarrisonClient, GarrisonError, ORGANIZATION_VALIDATION_PROBLEM_CODES, RUN_TRAIL_NODE_KINDS, TRUST_LEVELS, signWebhook, verifyWebhook } from "./dist/esm/index.js";

const [baseUrl = "http://127.0.0.1:8700", accessKey = "access_garrison_default", secretKey = "secret_garrison_default_change_me"] = process.argv.slice(2);
const suffix = Math.random().toString(16).slice(2, 10);
const client = new GarrisonClient(baseUrl);
const state = {};
let passed = 0;
const failures = [];

function require(condition, message) { if (!condition) throw new Error(message); }

async function check(name, fn) {
  const started = Date.now();
  try {
    await fn();
    passed++;
    console.log(`PASS  ${name} (${Date.now() - started}ms)`);
  } catch (e) {
    failures.push(`${name}: ${e.message}`);
    console.log(`FAIL  ${name}: ${e.message}`);
  }
}

console.log(`Garrison JavaScript SDK harness against ${baseUrl}`);

await check("health", async () => require((await client.health()).status === "healthy", "not healthy"));
await check("token auth", async () => {
  let issued;
  try {
    issued = await client.loginWithKeys(accessKey, secretKey);
  } catch (e) {
    if (e instanceof GarrisonError && (e.statusCode === 401 || e.statusCode === 403)) state.authFailed = e.statusCode;
    throw e;
  }
  require(issued.token, "no token");
  state.tenant = issued.tenantId;
  require((await client.tokenDetails()).principalType === "Credential", "unexpected principal");
});
if (state.authFailed) {
  console.log(`\nAuthentication failed (HTTP ${state.authFailed}): the server rejected access key ${accessKey}. ` +
    "The remaining checks need a signed-in client, so the harness stops here. Pass this server's keys as arguments: " +
    "node test-harness.mjs <baseUrl> <accessKey> <secretKey>. Docker Compose and source builds default to " +
    "access_garrison_default and secret_garrison_default_change_me; on Kubernetes read default-access-key and " +
    "default-secret-key from Secret garrison-secrets (see README, \"Where the credentials come from\").");
  process.exit(1);
}
await check("signed request auth", async () => {
  const signed = new GarrisonClient(baseUrl);
  signed.useSignedRequests(accessKey, secretKey, state.tenant ?? "default");
  require((await signed.agents.list({ maxResults: 5 })).success, "list failed");
});
await check("model price CRUD", async () => {
  const price = await client.modelPrices.create({ name: `sdk-js-price-${suffix}`, model: `fixture-js-${suffix}`, harnessType: "Generic", inputUsdPerMillion: 0.5, outputUsdPerMillion: 2, cachedInputUsdPerMillion: null, reasoningUsdPerMillion: 0, inputIncludesCachedTokens: false, outputIncludesReasoningTokens: true });
  try {
    const saved = await client.modelPrices.get(price.id);
    require(saved.inputUsdPerMillion === 0.5 && saved.reasoningUsdPerMillion === 0 && !saved.inputIncludesCachedTokens, "price fields");
    require((await client.modelPrices.list({ search: price.name })).objects.some((p) => p.id === price.id), "price list");
    const updated = await client.modelPrices.update(price.id, { ...saved, outputUsdPerMillion: 3 });
    require(updated.outputUsdPerMillion === 3, "price update");
  } finally { await client.modelPrices.delete(price.id); }
});
await check("builtin harness profiles", async () => {
  const profiles = await client.harnessProfiles.builtin();
  require(profiles.some((p) => p.name === "builtin/provider-api" && p.harnessType === "ProviderApi" && p.outputParser === "ProviderApiJsonl"), "optional provider profile");
  require(profiles.some((p) => p.name === "builtin/opencode" && p.harnessType === "OpenCode" && p.outputParser === "OpenCodeJsonl"), "opencode profile");
  require(profiles.some((p) => p.name === "builtin/pi" && p.harnessType === "Pi" && p.outputParser === "PiJsonl"), "pi profile");
  const fake = profiles.find((p) => p.name === "builtin/fake");
  require(fake, "builtin/fake not found");
  state.fake = fake.id;
});
await check("create agent and deployment", async () => {
  const agent = await client.agents.create({ name: `sdk-js-${suffix}`, description: "JavaScript SDK harness scratch agent." });
  state.agent = agent.id;
  const deployment = await client.deployments.create({ name: `sdk-js-${suffix}-fake`, agentId: agent.id, harnessProfileId: state.fake });
  state.deployment = deployment.id;
});
await check("usage quota CRUD and meters", async () => {
  const quota = await client.usageQuotas.create({ name: `sdk-js-quota-${suffix}`, scope: "Agent", resourceId: state.agent, dailyRunLimit: 100, dailyCostUsdLimit: 0.125 });
  try {
    require(quota.enforcementEnabled === false && (await client.usageQuotas.get(quota.id)).dailyRunLimit === 100, "quota fields and default monitoring");
    const usage = await client.usageQuotas.usage(quota.id);
    require(usage.runsUsed === 0 && usage.costAccountingComplete && usage.windowEndUtc, "quota usage");
    const updated = await client.usageQuotas.update(quota.id, { ...quota, dailyRunLimit: null, enforcementEnabled: true });
    require(updated.dailyRunLimit == null && updated.enforcementEnabled, "explicit enforcement opt-in");
  } finally { await client.usageQuotas.delete(quota.id); }
});
await check("invoke with wait", async () => {
  const run = await client.agents.invoke(state.agent, "Hello from the JavaScript SDK", { wait: true, waitSeconds: 90 });
  require(run.status === "Succeeded", `status ${run.status} ${run.errorMessage ?? ""}`);
  require((run.resultText ?? "").startsWith("Echo:"), `result ${run.resultText}`);
  state.run = run;
});
await check("run events carry JSON values", async () => {
  require(state.run, "no finished run");
  const page = await client.runs.events(state.run.id);
  require(page.events.length > 0, "no events");
  for (const e of page.events) {
    require(e.rawEventJson === undefined, `event ${e.sequence} still has rawEventJson`);
    require(e.rawEvent == null || typeof e.rawEvent === "object", `event ${e.sequence} rawEvent ${typeof e.rawEvent}`);
    require(e.rawEventText == null || typeof e.rawEventText === "string", `event ${e.sequence} rawEventText ${typeof e.rawEventText}`);
    require(e.toolInput == null || typeof e.toolInput === "object", `event ${e.sequence} toolInput ${typeof e.toolInput}`);
  }
  require(state.run.structuredOutputJson === undefined, "run still has structuredOutputJson");
});
await check("run transcript (Markdown and JSON)", async () => {
  require(state.run, "no finished run");
  const markdown = await client.runs.transcriptMarkdown(state.run.id);
  require(markdown.includes(`sdk-js-${suffix}`), "markdown lacks the agent name");
  require(markdown.includes("Hello from the JavaScript SDK"), "markdown lacks the input");
  const transcript = await client.runs.transcript(state.run.id);
  require(transcript.schema === "garrison.transcript/v1" && transcript.kind === "Run", `schema ${transcript.schema} kind ${transcript.kind}`);
  require(transcript.runId === state.run.id && transcript.agentName === `sdk-js-${suffix}`, `run ${transcript.runId} agent ${transcript.agentName}`);
  require(transcript.turnCount === 1 && transcript.turns.length === 1, `turns ${transcript.turnCount}`);
  require(transcript.turns[0].input === "Hello from the JavaScript SDK", `turn input ${transcript.turns[0].input}`);
  require(transcript.includesThinking === false, "thinking included by default");
});
await check("run trail", async () => {
  // A direct invoke: the caller starts the run and the trail ends with the reply to that caller.
  require(state.run, "no finished run");
  const runId = state.run.id;
  const trail = await client.runs.getRunTrail(runId);
  require(trail.focusRunId === runId && trail.truncation === "None" && trail.nodeCount === trail.nodes.length, `trail header ${trail.focusRunId} ${trail.truncation}`);
  const origin = trail.nodes.find((n) => n.id === trail.originId);
  require(origin && origin.kind === "Caller" && origin.callerType === "Credential" && origin.entrySurface === "Rest", `origin ${JSON.stringify(origin)}`);
  const focus = trail.nodes.find((n) => n.id === runId);
  require(focus && focus.isFocus && focus.kind === "Run" && focus.state === "Succeeded" && focus.runKind === "Invoke", `focus ${JSON.stringify(focus)}`);
  require(trail.edges.some((e) => e.fromId === trail.originId && e.toId === runId && e.kind === "Started"), "Started edge");
  require(trail.nodes.some((n) => n.kind === "Reply") && trail.edges.some((e) => e.fromId === runId && e.kind === "Replied"), "Reply node and Replied edge");
  require(trail.nodes.every((n) => RUN_TRAIL_NODE_KINDS.includes(n.kind)), "node kinds are known");
  const without = await client.runs.getRunTrail(runId, { includeEffects: false });
  require(!without.nodes.some((n) => n.kind === "Effect"), "includeEffects false leaves out effects");
  await expectStatus(404, () => client.runs.getRunTrail("run_sdk_missing"));
});
await check("input schema enforcement", async () => {
  const schema = { type: "object", properties: { topic: { type: "string" }, count: { type: "integer" } }, required: ["topic"] };
  const agent = await client.agents.create({ name: `sdk-js-${suffix}-schema`, inputMode: "Structured", inputSchema: schema });
  const deployment = await client.deployments.create({ name: `sdk-js-${suffix}-schema-fake`, agentId: agent.id, harnessProfileId: state.fake });
  try {
    require(agent.inputSchema && typeof agent.inputSchema === "object" && agent.inputSchema.properties?.topic?.type === "string", `inputSchema not stored ${JSON.stringify(agent.inputSchema)}`);
    require(agent.inputSchemaJson === undefined, "inputSchemaJson still returned");
    const run = await client.agents.invoke(agent.id, JSON.stringify({ topic: "sdk", count: 2 }), { waitSeconds: 90, inputContentType: "application/json" });
    require(run.status === "Succeeded", `valid input status ${run.status} ${run.errorMessage ?? ""}`);
    let codes;
    try { await client.agents.invoke(agent.id, JSON.stringify({ count: "x" }), { inputContentType: "application/json" }); } catch (e) { if (!(e instanceof GarrisonError) || e.statusCode !== 400) throw e; codes = e.fieldCodes ?? {}; }
    require(codes && codes["input.topic"] === "InputSchemaViolation", `fieldCodes ${JSON.stringify(codes)}`);
    let notJson;
    try { await client.agents.invoke(agent.id, "plain words"); } catch (e) { if (!(e instanceof GarrisonError) || e.statusCode !== 400) throw e; notJson = e.fieldCodes ?? {}; }
    require(notJson && notJson.input === "InputNotJson", `fieldCodes ${JSON.stringify(notJson)}`);
  } finally {
    await client.deployments.delete(deployment.id);
    await client.agents.delete(agent.id);
  }
});
await check("run timing fields", async () => {
  const run = state.run;
  require(run, "no finished run");
  require(typeof run.timeToFirstTokenMs === "number" && run.timeToFirstTokenMs >= 0, `timeToFirstTokenMs ${run.timeToFirstTokenMs}`);
  require(typeof run.executionMs === "number" && run.executionMs >= 0, `executionMs ${run.executionMs}`);
  require((run.toolCallCount ?? 0) >= 0, `toolCallCount ${run.toolCallCount}`);
});
await check("run trace id", async () => {
  const run = state.run;
  require(run, "no finished run");
  require(typeof run.traceId === "string" && /^[0-9a-f]{32}$/.test(run.traceId), `traceId ${run.traceId}`);
});
await check("stream events", async () => {
  const run = await client.runs.create({ input: "Stream this please", agentId: state.agent });
  let events = 0;
  let final;
  for await (const item of client.runs.stream(run.id)) {
    if (item.event) events++;
    if (item.run) final = item.run;
  }
  require(final, "no run.completed");
  require(final.status === "Succeeded", `status ${final.status}`);
  require(events > 0, "no events");
});
await check("cancel run", async () => {
  const run = await client.runs.create({ input: "Cancel me", agentId: state.agent });
  try { await client.runs.cancel(run.id); } catch (e) { if (!(e instanceof GarrisonError) || e.statusCode !== 409) throw e; }
  const final = await client.runs.waitForCompletion(run.id, 60000);
  require(["Cancelled", "Succeeded"].includes(final.status), `status ${final.status}`);
});
await check("untrusted deployment queues without isolation", async () => {
  require(TRUST_LEVELS.join(",") === "Trusted,Untrusted", "trust constants");
  const trusted = await client.deployments.get(state.deployment);
  require(trusted.trustLevel === "Trusted", `default trustLevel ${trusted.trustLevel}`);
  const deployment = await client.deployments.create({ name: `sdk-js-${suffix}-untrusted`, agentId: state.agent, harnessProfileId: state.fake, trustLevel: "Untrusted", weight: 0 });
  try {
    require(deployment.trustLevel === "Untrusted", `trustLevel ${deployment.trustLevel}`);
    const run = await client.runs.create({ input: "Untrusted input", agentId: state.agent, deploymentId: deployment.id });
    const read = await client.runs.get(run.id);
    require(read.trustLevel === "Untrusted" && read.executor === "KubernetesJob", `run ${read.trustLevel} ${read.executor}`);
    require(read.status === "Queued" && read.blockedReason === "NoIsolatingWorker", `run ${read.status} ${read.blockedReason}`);
    await client.runs.cancel(run.id);
  } finally {
    await client.deployments.delete(deployment.id);
  }
});
await check("effect policy default, update, and conflict", async () => {
  require(EFFECT_POLICIES.join(",") === "AtMostOnce,AtLeastOnce,Journaled", "effect policy constants");
  const deployment = await client.deployments.create({ name: `sdk-js-${suffix}-effect`, agentId: state.agent, harnessProfileId: state.fake, weight: 0 });
  try {
    require(deployment.effectPolicy === "AtMostOnce" && deployment.retryOnNodeLoss === false, `default effectPolicy ${deployment.effectPolicy}`);
    const { retryOnNodeLoss, ...body } = deployment;
    require(retryOnNodeLoss === false, "derived retryOnNodeLoss");
    const updated = await client.deployments.update(deployment.id, { ...body, effectPolicy: "AtLeastOnce" });
    require(updated.effectPolicy === "AtLeastOnce" && updated.retryOnNodeLoss === true, `updated effectPolicy ${updated.effectPolicy}`);
    let status = 0;
    try {
      await client.deployments.update(deployment.id, { ...body, effectPolicy: "AtMostOnce", retryOnNodeLoss: true });
    } catch (e) {
      require(e instanceof GarrisonError, `unexpected error ${e}`);
      status = e.statusCode;
      require(String(e.body).includes("EffectPolicyConflict"), `conflict body ${e.body}`);
    }
    require(status === 400, `conflict status ${status}`);
    const run = await client.runs.create({ input: "Effect policy", agentId: state.agent, deploymentId: deployment.id });
    require(run.effectPolicy === "AtLeastOnce", `run effectPolicy ${run.effectPolicy}`);
    await client.runs.cancel(run.id);
  } finally {
    await client.deployments.delete(deployment.id);
  }
});
await check("egress allowlist round trip, validation, and queueing", async () => {
  require(EGRESS_PROTOCOLS.join(",") === "TCP,UDP", "egress protocol constants");
  const deployment = await client.deployments.create({ name: `sdk-js-${suffix}-egress`, agentId: state.agent, harnessProfileId: state.fake, weight: 0,
    egressRules: [{ cidr: "203.0.113.0/24", port: 443, protocol: "TCP" }] });
  try {
    const read = await client.deployments.get(deployment.id);
    const rules = read.egressRules ?? [];
    require(rules.length === 1 && rules[0].cidr === "203.0.113.0/24" && rules[0].port === 443 && rules[0].protocol === "TCP", `egressRules ${JSON.stringify(rules)}`);
    let status = 0;
    try {
      await client.deployments.update(deployment.id, { ...read, egressRules: [{ cidr: "203.0.113.7/24", port: 443, protocol: "TCP" }] });
    } catch (e) {
      require(e instanceof GarrisonError, `unexpected error ${e}`);
      status = e.statusCode;
      require(String(e.body).includes("InvalidCidr"), `bad cidr body ${e.body}`);
    }
    require(status === 400, `bad cidr status ${status}`);
    const run = await client.runs.create({ input: "Egress allowlist", agentId: state.agent, deploymentId: deployment.id });
    const queued = await client.runs.get(run.id);
    require(queued.executor === "KubernetesJob", `run executor ${queued.executor}`);
    require(queued.status === "Queued" && queued.blockedReason === "NoIsolatingWorker", `run ${queued.status} ${queued.blockedReason}`);
    await client.runs.cancel(run.id);
  } finally {
    await client.deployments.delete(deployment.id);
  }
});
await check("manifest dry run", async () => {
  const yaml = `apiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: sdk-js-manifest-${suffix}\nspec:\n  description: Dry run only.\n`;
  const result = await client.manifests.apply(yaml, { dryRun: true });
  require(result.dryRun, "not a dry run");
  require(result.failedCount === 0, `failed ${result.failedCount}`);
  require(Array.isArray(result.items[0].warnings) && result.items[0].warnings.length === 0, `unexpected warnings ${JSON.stringify(result.items[0].warnings)}`);
  const clamped = await client.manifests.apply(yaml.replace("description: Dry run only.", "description: Dry run only.\n  delegationMaxDepth: 99"), { dryRun: true });
  const warning = (clamped.items[0].warnings ?? []).find((w) => w.field === "delegationMaxDepth");
  require(warning && warning.code === "ValueClamped" && warning.given === "99" && warning.stored === "10", `manifest warnings ${JSON.stringify(clamped.items[0].warnings)}`);
});
await check("manifest bundle export", async () => {
  const bundle = await client.manifests.export({ resources: [`Agent/sdk-js-${suffix}`], followReferences: true });
  require(bundle.includes("kind: Bundle"), "no Bundle document");
  require(bundle.includes("kind: Agent") && bundle.includes(`name: sdk-js-${suffix}`), "agent missing from bundle");
  require(bundle.includes(`sdk-js-${suffix}-fake`), "followReferences did not bring the deployment");
  require(bundle.includes("builtin/fake"), "built-in requirement missing");
  const dry = await client.manifests.apply(bundle, { dryRun: true });
  require(dry.failedCount === 0, `bundle dry run failed ${dry.failedCount}`);
  let code;
  try { await client.manifests.export({ kinds: ["NoSuchKind"] }); } catch (e) { if (!(e instanceof GarrisonError) || e.statusCode !== 400) throw e; code = e.fieldCodes?.kinds; }
  require(code === "UnknownKind", `expected 400 UnknownKind, got ${code}`);
});
await check("clamped values return ValueClamped warnings", async () => {
  const deployment = await client.deployments.create({ name: `sdk-js-${suffix}-clamp`, agentId: state.agent, harnessProfileId: state.fake, weight: 0, maxAttempts: 99 });
  try {
    require(deployment.maxAttempts === 10, `stored maxAttempts ${deployment.maxAttempts}`);
    const warning = (deployment.warnings ?? []).find((w) => w.field === "maxAttempts");
    require(warning && warning.code === "ValueClamped" && warning.given === "99" && warning.stored === "10" && warning.message, `create warnings ${JSON.stringify(deployment.warnings)}`);
    const { warnings, ...body } = deployment;
    const updated = await client.deployments.update(deployment.id, { ...body, maxAttempts: 3 });
    require(updated.maxAttempts === 3 && updated.warnings === undefined, `update warnings ${JSON.stringify(updated.warnings)}`);
    const read = await client.deployments.get(deployment.id);
    require(read.warnings === undefined, "reads carry no warnings");
  } finally {
    await client.deployments.delete(deployment.id);
  }
});
await check("nodes report containerized", async () => {
  const nodes = (await client.nodes.list()).objects;
  require(nodes.length > 0, "no nodes");
  require(nodes.every((n) => typeof n.containerized === "boolean"), "containerized missing");
  const worker = nodes.find((n) => n.name === "sdk-harness-worker");
  require(!worker || worker.containerized === false, `harness worker containerized ${worker && worker.containerized}`);
});
await check("list runs by agent", async () => {
  const page = await client.runs.list({ agentId: state.agent });
  require(page.totalRecords >= 3, `total ${page.totalRecords}`);
  require(page.objects.every((r) => r.agentId === state.agent), "foreign runs");
});
await check("run analytics", async () => {
  const now = Date.now();
  const result = await client.analytics.runs({ from: new Date(now - 3600000), to: new Date(now + 60000), interval: "minute" });
  require(result.totals.runs >= 1, `totals.runs ${result.totals.runs}`);
  require(result.series.length >= 1, "no series");
  for (const series of result.series) {
    require(series.buckets.length > 0, `series ${series.key} has no buckets`);
    require(series.buckets.every((b) => b.startUtc), `series ${series.key} bucket without startUtc`);
  }
});
await check("run analytics by harness", async () => {
  const now = Date.now();
  const result = await client.analytics.runs({ from: new Date(now - 3600000), to: new Date(now + 60000), interval: "auto", groupBy: "harness" });
  require(result.series.length >= 1, "no series");
});
await check("run analytics by harness and model", async () => {
  const now = Date.now();
  const result = await client.analytics.runs({ from: new Date(now - 3600000), to: new Date(now + 60000), groupBy: "harnessModel" });
  require(result.series.length >= 1, "no series");
  for (const series of result.series) {
    require(series.key.includes("|"), `series key ${series.key}`);
    require(series.label.includes(" / "), `series label ${series.label}`);
  }
});
await check("run analytics dimensions", async () => {
  const now = Date.now();
  const dims = await client.analytics.dimensions({ from: new Date(now - 3600000), to: new Date(now + 60000) });
  const model = state.run?.servedModel || "unknown";
  require(dims.agents.some((a) => a.id === state.agent), "scratch agent missing from dimensions");
  require(dims.deployments.some((d) => d.id === state.deployment && d.agentId === state.agent), "scratch deployment missing from dimensions");
  require(dims.harnesses.length >= 1, "no harnesses");
  require(dims.models.includes(model), `model ${model} missing from ${dims.models.join(",")}`);
  require(typeof dims.truncated === "boolean", "truncated is not a boolean");
});
await check("run analytics filtered by model", async () => {
  const now = Date.now();
  const model = state.run?.servedModel || "unknown";
  const range = { from: new Date(now - 3600000), to: new Date(now + 60000), agentId: state.agent };
  const matched = await client.analytics.runs({ ...range, model });
  require(matched.totals.runs >= 1, `model ${model} matched ${matched.totals.runs} runs`);
  const none = await client.analytics.runs({ ...range, model: "garrison-sdk-no-such-model" });
  require(none.totals.runs === 0, `unknown model matched ${none.totals.runs} runs`);
});
await check("run analytics rejects from >= to", async () => {
  const now = new Date();
  try {
    await client.analytics.runs({ from: now, to: now });
  } catch (e) {
    require(e instanceof GarrisonError && e.statusCode === 400, `unexpected error ${e.message}`);
    return;
  }
  throw new Error("expected 400");
});
await check("conversation start", async () => {
  const deployment = await client.deployments.create({
    name: `sdk-js-${suffix}-turns`, agentId: state.agent, harnessProfileId: state.fake,
    parameters: [{ name: "reportTurns", value: "true" }],
  });
  state.conversationDeployment = deployment.id;
  const run = await client.agents.invoke(state.agent, "First turn from the JavaScript SDK", { waitSeconds: 90, deploymentId: deployment.id, startConversation: true });
  require(run.status === "Succeeded", `status ${run.status} ${run.errorMessage ?? ""}`);
  require((run.conversationId ?? "").startsWith("cnv_"), `conversationId ${run.conversationId}`);
  require(run.conversationTurn === 1, `conversationTurn ${run.conversationTurn}`);
  require((run.resultText ?? "").startsWith("[turn 1] "), `result ${run.resultText}`);
  state.conversation = run.conversationId;
});
await check("conversation continue", async () => {
  const run = await client.agents.invoke(state.agent, "Second turn from the JavaScript SDK", { waitSeconds: 90, conversationId: state.conversation });
  require(run.status === "Succeeded", `status ${run.status} ${run.errorMessage ?? ""}`);
  require(run.conversationId === state.conversation, `conversationId ${run.conversationId}`);
  require(run.conversationTurn === 2, `conversationTurn ${run.conversationTurn}`);
  require((run.resultText ?? "").startsWith("[turn 2] "), `result ${run.resultText}`);
});
await check("conversation read and list", async () => {
  const conversation = await client.conversations.get(state.conversation);
  require(conversation.turnCount === 2, `turnCount ${conversation.turnCount}`);
  require(conversation.sessionId, "sessionId empty");
  require(conversation.deploymentId === state.conversationDeployment, `deploymentId ${conversation.deploymentId}`);
  require(conversation.busy === false, "busy");
  const page = await client.conversations.list({ agentId: state.agent });
  require(page.objects.some((c) => c.id === state.conversation), "conversation missing from list");
  const turns = (await client.conversations.listRuns(state.conversation)).objects;
  require(turns.length === 2, `turns ${turns.length}`);
  require(turns[0].conversationTurn === 1 && turns[1].conversationTurn === 2, `turn order ${turns.map((r) => r.conversationTurn).join(",")}`);
  const runs = await client.runs.list({ conversationId: state.conversation });
  require(runs.totalRecords === 2, `runs by conversationId ${runs.totalRecords}`);
});
await check("conversation transcript", async () => {
  const transcript = await client.conversations.transcript(state.conversation);
  require(transcript.kind === "Conversation" && transcript.conversationId === state.conversation, `kind ${transcript.kind}`);
  require(transcript.turnCount === 2 && transcript.turns.length === 2, `turns ${transcript.turnCount}`);
  require(transcript.turns[0].turn === 1 && transcript.turns[1].turn === 2, "turn order");
  const markdown = await client.conversations.transcriptMarkdown(state.conversation);
  require(markdown.includes("First turn from the JavaScript SDK") && markdown.includes("Second turn from the JavaScript SDK"), "markdown lacks a turn");
});
await check("conversation delete", async () => {
  await client.conversations.delete(state.conversation);
  let status = 0;
  try { await client.conversations.get(state.conversation); } catch (e) { if (!(e instanceof GarrisonError)) throw e; status = e.statusCode; }
  require(status === 404, `expected 404 after delete, got ${status}`);
  status = 0;
  try { await client.agents.invoke(state.agent, "Turn for a deleted conversation", { conversationId: state.conversation }); } catch (e) { if (!(e instanceof GarrisonError)) throw e; status = e.statusCode; }
  require(status === 404, `expected 404 continuing a deleted conversation, got ${status}`);
});
await check("control nodes", async () => {
  const page = await client.controlNodes.list();
  require(page.respondingNodeId, "respondingNodeId empty");
  require(page.objects.some((n) => n.status === "Ready"), `no Ready control node among ${page.objects.length}`);
  const leaders = page.objects.filter((n) => n.isLeader).length;
  require(leaders === 1, `leaders ${leaders}`);
  const read = await client.controlNodes.get(page.objects[0].id);
  require(read.id === page.objects[0].id, `read id ${read.id}`);
  require(read.respondingNodeId === page.respondingNodeId, `read respondingNodeId ${read.respondingNodeId}`);
  const overview = await client.overview();
  require((overview.controlNodesByStatus || []).some((c) => c.status === "Ready" && c.count >= 1), "overview controlNodesByStatus");
  require(overview.leaderNodeId, "overview leaderNodeId empty");
});
async function expectStatus(status, fn) {
  try {
    await fn();
  } catch (e) {
    require(e instanceof GarrisonError && e.statusCode === status, `unexpected error ${e.message}, expected ${status}`);
    return;
  }
  throw new Error(`expected ${status}`);
}
await check("approvals list and read", async () => {
  const pending = await client.approvals.list({ status: "Pending", maxResults: 1 });
  require(pending.objects.every((a) => a.status === "Pending"), "non-pending approval in Pending list");
  require(pending.totalRecords >= pending.objects.length, `totalRecords ${pending.totalRecords}`);
  const scoped = await client.approvals.list({ deploymentId: state.deployment });
  require(scoped.objects.length === 0, `scratch deployment has ${scoped.objects.length} approvals`);
  await expectStatus(404, () => client.approvals.get(`apr_missing${suffix}`));
  await expectStatus(404, () => client.approvals.decide(`apr_missing${suffix}`, { decision: "Allow" }));
});
await check("approval rules and approval check", async () => {
  let deployment = await client.deployments.get(state.deployment);
  require(deployment.approvalsEnabled === false, `approvalsEnabled ${deployment.approvalsEnabled}`);
  require(deployment.approvalDefaultAction === "Allow", `approvalDefaultAction ${deployment.approvalDefaultAction}`);
  require(deployment.approvalTimeoutSeconds === 300, `approvalTimeoutSeconds ${deployment.approvalTimeoutSeconds}`);
  require(deployment.approvalTimeoutDecision === "Allow", `approvalTimeoutDecision ${deployment.approvalTimeoutDecision}`);
  deployment.approvalRules = [
    { action: "Allow", pattern: "Bash(git status:*)" },
    { action: "Deny", pattern: "Bash(rm:*)", description: "JavaScript SDK harness rule." },
  ];
  deployment.approvalDefaultAction = "Deny";
  deployment = await client.deployments.update(state.deployment, deployment);
  require(deployment.approvalRules.length === 2 && deployment.approvalRules.every((r) => r.id.startsWith("dar_")), `rules ${JSON.stringify(deployment.approvalRules)}`);
  const allowed = await client.approvals.check(state.deployment, { toolName: "Bash", input: { command: "git status --short" } });
  require(allowed.action === "Allow" && allowed.source === "Rule", `git status ${JSON.stringify(allowed)}`);
  require(allowed.rulePattern === "Bash(git status:*)", `rulePattern ${allowed.rulePattern}`);
  require(allowed.approvalsEnabled === false, "approvalsEnabled true on a fake deployment");
  const denied = await client.approvals.check(state.deployment, { toolName: "Bash", input: { command: "rm -rf build" } });
  require(denied.action === "Deny" && denied.source === "Rule", `rm ${JSON.stringify(denied)}`);
  const fallback = await client.approvals.check(state.deployment, { toolName: "Edit", input: { file_path: "src/app.ts" } });
  require(fallback.action === "Deny" && fallback.source === "Default", `edit ${JSON.stringify(fallback)}`);
  require(fallback.suggestedRule, "suggestedRule empty");
  deployment.approvalsEnabled = true;
  await expectStatus(400, () => client.deployments.update(state.deployment, deployment));
  const run = await client.runs.get(state.run.id);
  require(run.pendingApprovals === 0 && run.awaitingApproval === false, `run pendingApprovals ${run.pendingApprovals} awaitingApproval ${run.awaitingApproval}`);
});

await check("artifact collection and binary download", async () => {
  const store = await client.artifactStores.create({ name: `sdk-js-artifacts-${suffix}`, kind: "Filesystem", pathPrefix: `sdk-js-${suffix}` });
  const deployment = await client.deployments.get(state.deployment);
  try {
    await client.deployments.update(deployment.id, { ...deployment, artifactStoreId: store.id, artifactGlobs: ["reports/**/*.txt"], argumentOverrides: [{ position: 0, template: "--output-last-message" }, { position: 1, template: "{{run.workspaceDir}}/reports/answer.txt" }] });
    const run = await client.agents.invoke(state.agent, "artifact SDK payload", { wait: true, waitSeconds: 30, deploymentId: deployment.id });
    require(run.status === "Succeeded", "artifact run failed");
    const rows = (await client.artifacts.list({ runId: run.id, storeId: store.id })).objects;
    require(rows.length === 1, "one collected artifact");
    const artifact = await client.artifacts.get(rows[0].id);
    require(artifact.name === "reports/answer.txt", "artifact name");
    require(new TextDecoder().decode(await client.artifacts.download(artifact.id)).includes("artifact SDK payload"), "raw bytes");
    require((await client.artifacts.downloadUrl(artifact.id)).expiresUtc, "download expiry");
    await expectStatus(409, () => client.artifacts.upload(run.id, store.id, artifact.name, new TextEncoder().encode("late upload"), run.leaseEpoch, run.repairAttempts ?? 0));
    await client.artifacts.delete(artifact.id);
    require((await client.artifacts.list({ runId: run.id })).objects.length === 0, "deleted artifact");
  } finally { await client.deployments.update(deployment.id, deployment); await client.artifactStores.delete(store.id); }
});
await check("pipeline definitions, runs, and reviews", async () => {
  const writer = await client.agents.create({ name: `sdk-js-pipe-writer-${suffix}`, description: "JavaScript SDK pipeline stage 1." });
  const editor = await client.agents.create({ name: `sdk-js-pipe-editor-${suffix}`, description: "JavaScript SDK pipeline stage 2." });
  const deployments = [];
  let pipeline;
  try {
    deployments.push(await client.deployments.create({ name: `sdk-js-pipe-writer-${suffix}`, agentId: writer.id, harnessProfileId: state.fake }));
    deployments.push(await client.deployments.create({ name: `sdk-js-pipe-editor-${suffix}`, agentId: editor.id, harnessProfileId: state.fake }));
    pipeline = await client.pipelines.create({
      name: `sdk-js-pipe-${suffix}`, description: "JavaScript SDK harness pipeline.",
      stages: [
        { name: "write", agentId: writer.id, requiresReview: true, maxRevisions: 1 },
        { name: "edit", agentId: editor.id, parameters: [] },
      ],
    });
    require(pipeline.id.startsWith("ppl_") && pipeline.version === 1 && pipeline.stages.length === 2, "pipeline created with stages");
    const byName = await client.pipelines.get(pipeline.name);
    require(byName.id === pipeline.id && byName.stages[0].requiresReview === true, "pipeline read by name");
    const updated = await client.pipelines.update(pipeline.id, { ...byName, description: "Updated by the JavaScript SDK." });
    require(updated.version === 2 && updated.description === "Updated by the JavaScript SDK.", "pipeline update advances version");
    require((await client.pipelines.list({ search: pipeline.name })).objects.some((p) => p.id === pipeline.id), "pipeline list");
    const preview = await client.pipelines.preview(pipeline.id, { input: "Preview input", sampleOutputs: ["Sample stage one output"] });
    require(preview.stages.length === 2 && preview.stages.every((s) => s.success && s.prompt), "pipeline preview renders every stage");

    const key = `sdk-js-pipe-key-${suffix}`;
    const started = await client.pipelines.start(pipeline.id, { input: "Write a haiku", wait: true, waitSeconds: 30 }, { idempotencyKey: key });
    require(started.id.startsWith("plr_") && started.status === "AwaitingReview", `start waits for the review gate (${started.status})`);
    const repeated = await client.pipelines.start(pipeline.id, { input: "Write a haiku" }, { idempotencyKey: key });
    require(repeated.id === started.id, "same idempotency key returns the same pipeline run");
    await expectStatus(409, () => client.pipelines.start(pipeline.id, { input: "Different input" }, { idempotencyKey: key }));

    const pending = await client.pipelineReviews.list({ status: "Pending", pipelineRunId: started.id });
    require(pending.objects.length === 1 && pending.objects[0].position === 1, "one pending review");
    const review = await client.pipelineReviews.get(pending.objects[0].id);
    require(review.id.startsWith("prv_") && review.pipelineRunId === started.id, "review read");
    await expectStatus(400, () => client.pipelineReviews.decide(review.id, { decision: "RequestChanges" }));
    const approved = await client.pipelineReviews.decide(review.id, { decision: "Approve", comment: "Looks good from the JavaScript SDK." });
    require(approved.status === "Approved" && approved.decisionSource === "User", "review approved");
    await expectStatus(409, () => client.pipelineReviews.decide(review.id, { decision: "Reject" }));

    let finished = await client.pipelineRuns.get(started.id, 30);
    if (finished.status !== "Succeeded") finished = await client.pipelineRuns.waitFor(started.id, 60000);
    require(finished.status === "Succeeded" && finished.outcome === "Succeeded", `pipeline run succeeded (${finished.status})`);
    require(finished.stages.every((s) => s.status === "Succeeded") && finished.runs.length === 2 && finished.reviews.length === 1, "detail carries stages, runs, and reviews");
    require((await client.pipelineRuns.list({ pipelineId: pipeline.id })).objects.some((r) => r.id === started.id), "pipeline runs listed by pipeline");
    require((await client.pipelineReviews.list({ pipelineId: pipeline.id })).objects.some((r) => r.id === review.id), "reviews listed by pipeline");

    const second = await client.pipelines.start(pipeline.id, { input: "Write another" });
    await expectStatus(409, () => client.pipelines.delete(pipeline.id));
    const cancelling = await client.pipelineRuns.cancel(second.id);
    require(["Cancelling", "Cancelled"].includes(cancelling.status), `cancel accepted (${cancelling.status})`);
    let cancelled = await client.pipelineRuns.waitFor(second.id, 60000);
    require(cancelled.status === "Cancelled" && cancelled.outcome === "Cancelled", `pipeline run cancelled (${cancelled.status})`);
    const resumed = await client.pipelineRuns.retry(second.id);
    require(["Running", "AwaitingReview", "Succeeded"].includes(resumed.status), `retry resumes the pipeline run (${resumed.status})`);
    if (!["Succeeded", "Failed", "Cancelled", "TimedOut"].includes(resumed.status)) await client.pipelineRuns.cancel(second.id);
    cancelled = await client.pipelineRuns.waitFor(second.id, 60000);
    require(["Cancelled", "Succeeded"].includes(cancelled.status), `resumed pipeline run ended (${cancelled.status})`);
    await client.pipelineRuns.delete(second.id);
    await expectStatus(404, () => client.pipelineRuns.get(second.id));
  } finally {
    if (pipeline) {
      for (const run of (await client.pipelineRuns.list({ pipelineId: pipeline.id, maxResults: 100 })).objects) {
        if (!["Succeeded", "Failed", "Cancelled", "TimedOut"].includes(run.status)) {
          await client.pipelineRuns.cancel(run.id).catch(() => undefined);
          await client.pipelineRuns.waitFor(run.id, 30000);
        }
      }
      await client.pipelines.delete(pipeline.id);
    }
    for (const deployment of deployments) await client.deployments.delete(deployment.id);
    await client.agents.delete(writer.id);
    await client.agents.delete(editor.id);
  }
});
await check("webhook signature helper", async () => {
  const body = '{"a":1}';
  const now = Math.floor(Date.now() / 1000);
  const header = await signWebhook("whsec_test_secret_value", now, body);
  require(header.startsWith(`t=${now},v1=`) && header.length === `t=${now},v1=`.length + 64, `header shape ${header}`);
  require(await verifyWebhook(header, "whsec_test_secret_value", body), "verify own signature");
  require(await verifyWebhook(`t=${now},v1=${"0".repeat(64)},v1=${header.split(",v1=")[1]}`, "whsec_test_secret_value", body), "verify second v1");
  require(!(await verifyWebhook(header, "whsec_other_secret_value", body)), "wrong secret");
  require(!(await verifyWebhook(await signWebhook("whsec_test_secret_value", now - 3600, body), "whsec_test_secret_value", body)), "stale");
});

await check("webhook and cron triggers", async () => {
  let webhook;
  let cron;
  try {
    webhook = await client.triggers.create({ name: `sdk-js-hook-${suffix}`, type: "Webhook", agentId: state.agent });
    const secret = webhook.signingSecret;
    require(webhook.id.startsWith("trg_") && secret?.startsWith("whsec_") && webhook.signingSecretLast4 === secret.slice(-4), "webhook create");
    const read = await client.triggers.get(webhook.name);
    require(read.id === webhook.id && read.signingSecret === undefined && read.runAsType === "Credential", "get hides the secret");
    const deliveryId = `sdk-js-delivery-${suffix}`;
    const fire = await client.triggers.deliverWebhook(webhook.id, secret, '{"event":"push"}', { deliveryId });
    require(fire.outcome === "Started" && fire.runId && !fire.duplicate && fire.deliveryId === deliveryId, `signed delivery: ${JSON.stringify(fire)}`);
    const repeat = await client.triggers.deliverWebhook(webhook.id, secret, '{"event":"push"}', { deliveryId });
    require(repeat.duplicate && repeat.id === fire.id, "repeated delivery returns the same fire");
    const run = await client.runs.get(fire.runId);
    require(run.triggerId === webhook.id && run.kind === "Trigger", "run carries the trigger");
    require((await client.runs.list({ triggerId: webhook.id })).objects.some((r) => r.id === fire.runId), "runs by trigger");
    let status = 0;
    let code;
    try { await client.triggers.deliverWebhook(webhook.id, "whsec_wrong_secret_for_this_trigger", "{}"); } catch (e) { status = e.statusCode; code = e.code; }
    require(status === 401 && code === "InvalidSignature", `bad signature: ${status} ${code}`);
    const fires = await client.triggers.listFires(webhook.id, { outcome: "Started" });
    require(fires.objects.length === 1 && fires.objects[0].id === fire.id, "fire history");
    const rotated = await client.triggers.rotateSecret(webhook.id);
    require(rotated.signingSecret && rotated.signingSecret !== secret, "rotate secret");
    cron = await client.triggers.create({ name: `sdk-js-cron-${suffix}`, type: "Cron", agentId: state.agent, cronExpression: "0 9 * * 1-5", timeZone: "America/New_York" });
    require(cron.nextFireUtc && cron.signingSecret === undefined, "cron next fire");
    require((await client.triggers.list({ type: "Cron" })).objects.some((t) => t.id === cron.id), "list by type");
  } finally {
    if (webhook) await client.triggers.delete(webhook.id);
    if (cron) await client.triggers.delete(cron.id);
  }
});

await check("keepers", async () => {
  let mandate;
  try {
    const signals = [{ name: "queue depth", description: "Pending items", order: 1 }, { name: "error rate", order: 2 }];
    mandate = await client.mandates.create({ name: `sdk-js-keeper-${suffix}`, description: "SDK keeper", agentId: state.agent, deploymentId: state.deployment,
      currentRevision: { objective: "Keep the queue healthy.", signals, wakeMode: "Fixed", minIntervalSeconds: 900, maxIntervalSeconds: 3600 } });
    require(mandate.status === "Active" && mandate.currentRevisionNumber === 1, `create with revision: ${JSON.stringify(mandate)}`);
    require(mandate.currentRevision.state === "Published" && mandate.currentRevision.signals.map((x) => x.name).join() === "queue depth,error rate", "signals round-trip");
    const read = await client.mandates.get(mandate.name);
    require(read.id === mandate.id, "get by name");
    require((await client.mandates.list({ status: "Active", agentId: state.agent })).objects.some((m) => m.id === mandate.id), "list by status");
    require(!(await client.mandates.list({ status: "Paused" })).objects.some((m) => m.id === mandate.id), "list excludes other statuses");
    const updated = await client.mandates.update(mandate.id, { name: mandate.name, description: "Updated by the SDK", deploymentId: state.deployment });
    require(updated.description === "Updated by the SDK", "update description");
    const draft = await client.mandates.createRevision(mandate.id, { objective: "Keep the queue healthy and quiet.", signals, wakeMode: "Fixed",
      minIntervalSeconds: 10, maxIntervalSeconds: 3600, changeNote: "tighter" });
    require(draft.state === "Draft" && draft.number === 2, `draft revision: ${JSON.stringify(draft)}`);
    const warning = (draft.warnings ?? []).find((w) => w.field === "minIntervalSeconds");
    require(warning && String(warning.given) === "10" && String(warning.stored) === "60" && draft.minIntervalSeconds === 60, `clamp warning: ${JSON.stringify(draft.warnings)}`);
    require((await client.mandates.getRevision(mandate.id, draft.id)).id === draft.id, "get revision");
    require((await client.mandates.listRevisions(mandate.id)).objects.length === 2, "list revisions");
    const published = await client.mandates.publishRevision(mandate.id, draft.id);
    require(published.currentRevisionNumber === 2 && published.currentRevisionId === draft.id, "publish revision");
    require((await client.mandates.pause(mandate.id)).status === "Paused", "pause");
    require((await client.mandates.resume(mandate.id)).status === "Active", "resume");
    await client.mandates.wake(mandate.id);
    let tick;
    const deadline = Date.now() + 30000;
    while (Date.now() < deadline) {
      tick = (await client.mandates.listTicks(mandate.id)).objects.find((x) => x.runId);
      if (tick) break;
      await new Promise((r) => setTimeout(r, 1000));
    }
    require(tick, "a tick started a run");
    require((await client.mandates.getTick(tick.id)).id === tick.id, "get tick");
    const runs = (await client.runs.list({ mandateId: mandate.id })).objects;
    require(runs.some((r) => r.id === tick.runId && r.kind === "Keeper" && r.mandateId === mandate.id), "runs by mandate");
  } finally {
    if (mandate) await client.mandates.delete(mandate.id, { force: true });
  }
});

await check("escalations", async () => {
  // Only runs raise escalations (garrison_escalate over MCP), so this checks the list filters, the 404s for an unknown
  // escalation, and the escalation fields on keeper revisions and notification endpoints.
  const open = await client.escalations.list({ status: "Open", severity: "Urgent", targetKind: "User", maxResults: 10 });
  require(open.objects.every((e) => e.status === "Open" && e.severity === "Urgent"), "list by status and severity");
  for (const call of [() => client.escalations.get("esc_sdk_missing"), () => client.escalations.answer("esc_sdk_missing", { text: "yes" }), () => client.escalations.cancel("esc_sdk_missing", "no longer needed")]) {
    let status = 0;
    try { await call(); } catch (e) { status = e.statusCode; }
    require(status === 404, `unknown escalation answers 404, got ${status}`);
  }
  let mandate;
  let endpoint;
  try {
    mandate = await client.mandates.create({ name: `sdk-js-escalating-${suffix}`, agentId: state.agent, deploymentId: state.deployment,
      currentRevision: { objective: "Ask before restarting the scratch service.", escalationTargetKind: "Role", escalationTargetId: "TenantAdmin", minIntervalSeconds: 3600 } });
    require(mandate.currentRevision.escalationTargetKind === "Role" && mandate.currentRevision.escalationTargetId === "TenantAdmin", "keeper default escalation target");
    let refused = 0;
    try { await client.mandates.createRevision(mandate.id, { objective: "x", escalationTargetKind: "User" }); } catch (e) { refused = e.statusCode; }
    require(refused === 400, `a User target without an identifier is refused, got ${refused}`);
    endpoint = await client.notificationEndpoints.create({ name: `sdk-js-escalations-${suffix}`, url: "https://example.invalid/escalations", events: ["EscalationRaised", "EscalationExpired"], escalationMinimumSeverity: "Urgent" });
    const read = await client.notificationEndpoints.get(endpoint.id);
    require(read.events.includes("EscalationRaised") && read.escalationMinimumSeverity === "Urgent", "endpoint minimum severity");
  } finally {
    if (mandate) await client.mandates.delete(mandate.id, { force: true });
    if (endpoint) await client.notificationEndpoints.delete(endpoint.id);
  }
});

await check("memory", async () => {
  // Agents write memory through MCP tools; the client browses, reads, and deletes. A fresh server holds none.
  const scopes = await client.memory.listScopes();
  require(Array.isArray(scopes), "list memory scopes");
  const page = await client.memory.list({ scopeKind: "Agent", scopeId: state.agent, search: "sdk", maxResults: 10 });
  require(Array.isArray(page.objects), "list memory entries with filters");
  for (const call of [() => client.memory.get("mem_sdk_missing"), () => client.memory.delete("mem_sdk_missing", 1)]) {
    let status = 0;
    try { await call(); } catch (e) { if (e instanceof GarrisonError) status = e.statusCode; else throw e; }
    require(status === 404, `an unknown memory entry is not found (${status})`);
  }
});

await check("reports", async () => {
  // People file reports with an idempotency key; agents file through garrison_file_report.
  const request = { agent: state.agent, title: "SDK status", kind: "Status", health: "Healthy", idempotencyKey: `sdk-${Date.now()}-${Math.random()}`, metrics: [{ name: "sdk_checks", value: 3, unit: "count" }] };
  const filed = await client.reports.file(request);
  const again = await client.reports.file(request);
  require(filed.id.startsWith("rpt_") && again.id === filed.id && filed.authorAgentId === state.agent, "file a report once per idempotency key");
  const page = await client.reports.list({ author: state.agent, health: "Healthy", maxResults: 10 });
  require(page.objects.some((r) => r.id === filed.id), "list reports by author and health");
  const read = await client.reports.get(filed.id);
  require(read.metrics.length === 1 && read.metrics[0].name === "sdk_checks", "read a report with its metrics");
  const series = await client.reports.metricSeries({ author: state.agent, name: "sdk_checks" });
  require(series.some((p) => p.reportId === filed.id && p.value === 3), "metric series");
  let status = 0;
  try { await client.reports.get("rpt_sdk_missing"); } catch (e) { if (e instanceof GarrisonError) status = e.statusCode; else throw e; }
  require(status === 404, `an unknown report is not found (${status})`);
});
await check("messages", async () => {
  // People write to any agent with an idempotency key; agents use the garrison_*_message MCP tools.
  const request = { recipient: state.agent, subject: "SDK check", body: "Hello from the SDK.", idempotencyKey: `sdk-${Date.now()}-${Math.random()}` };
  const sent = await client.messages.send(request);
  const again = await client.messages.send(request);
  require(sent.id.startsWith("amg_") && again.id === sent.id && sent.recipientAgentId === state.agent && sent.status === "Queued", "send a message once per idempotency key");
  const page = await client.messages.list({ recipient: state.agent, status: "Queued", maxResults: 10 });
  require(page.objects.some((m) => m.id === sent.id), "list messages by recipient and status");
  const read = await client.messages.get(sent.id);
  require(read.subject === "SDK check" && read.threadId === sent.id, "read a message");
  const thread = await client.messages.thread(sent.threadId);
  require(thread.length >= 1 && thread[0].id === sent.id, "read a thread");
  let status = 0;
  try { await client.messages.get("amg_sdk_missing"); } catch (e) { if (e instanceof GarrisonError) status = e.statusCode; else throw e; }
  require(status === 404, `an unknown message is not found (${status})`);
});
await check("organizations", async () => {
  // Unit edits change the working tree; publishing a revision makes it live.
  const member = await client.agents.create({ name: `sdk-js-${suffix}-org-member`, description: "JavaScript SDK harness org unit lead." });
  let org = null;
  try {
    org = await client.organizations.create({ name: `sdk-js-org-${suffix}`, mission: "Exercise the JavaScript SDK." });
    require(org.id.startsWith("org_") && org.status === "Draft", "create an organization");
    const root = await client.organizations.createUnit(org.id, { name: "board", leadAgentId: state.agent, leadTitle: "CEO" });
    require(root.id.startsWith("oun_") && root.parentUnitId == null && root.leadAgentId === state.agent, "add the root unit");
    const child = await client.organizations.createUnit(org.id, { name: "engineering", parentUnitId: root.id, leadAgentId: member.name, leadTitle: "Head of engineering", budgets: [{ period: "Day", amountUsd: 5 }] });
    require(child.parentUnitId === root.id && child.leadAgentId === member.id && child.budgets.length === 1, "add a child unit with a budget");
    const read = await client.organizations.get(org.name);
    require(read.rootUnitId === root.id && read.units.length === 2, "read an organization with its units");
    require((await client.organizations.listUnits(org.id)).length === 2, "list units");
    require((await client.organizations.getUnit(org.id, "engineering")).id === child.id, "read a unit by name");
    const working = await client.organizations.chart(org.id);
    require(working.source === "Working" && working.units.length === 2, `chart of the working tree (${working.source})`);

    const first = await client.organizations.createRevision(org.id, "First");
    require(first.state === "Draft" && first.number === 1, "draft a revision");
    const published = await client.organizations.publish(org.id, first.id);
    require(published.state === "Published", "publish a revision");
    const live = await client.organizations.chart(org.id);
    require(live.source === "Live" && live.revisionId === first.id && live.units.some((u) => u.id === child.id && u.parentUnitId === root.id && u.lead?.agentId === member.id), "chart of the live revision");

    child.description = "Builds things.";
    await client.organizations.updateUnit(org.id, child.id, child);
    const second = await client.organizations.createRevision(org.id, "Second");
    await client.organizations.publish(org.id, second.id);
    const rolledBack = await client.organizations.rollback(org.id, { note: "Back to the first" });
    require(rolledBack.rollbackOfRevisionId === first.id && rolledBack.state === "Published", "roll back to the first revision");
    const revisions = await client.organizations.listRevisions(org.id);
    require(revisions.length === 3 && revisions[0].id === rolledBack.id, "list revisions newest first");
    require((await client.organizations.getRevision(org.id, first.id)).units.length === 2, "read a revision with its snapshot");

    const spend = await client.organizations.spend(org.id);
    require(spend.some((e) => e.unitId === child.id && e.period === "Day" && e.amountUsd === 5 && !e.exhausted), "spend against the unit budget");

    let status = 0;
    try { await client.organizations.get("org_sdk_missing"); } catch (e) { if (e instanceof GarrisonError) status = e.statusCode; else throw e; }
    require(status === 404, `an unknown organization is not found (${status})`);

    await client.organizations.delete(org.id);
    org = null;
  } finally {
    if (org) await client.organizations.delete(org.id);
    await client.agents.delete(member.id);
  }
});
await check("organization validate", async () => {
  // A dry run of publishing: an empty tree has no root (an Error), and a root with an active lead is valid.
  let org = null;
  try {
    org = await client.organizations.create({ name: `sdk-js-validate-${suffix}`, mission: "Validate with the JavaScript SDK." });
    const empty = await client.organizations.validateOrganization(org.id);
    require(!empty.valid && empty.problems.some((p) => p.code === "NoRootUnit" && p.severity === "Error" && p.message), `an empty tree reports NoRootUnit: ${JSON.stringify(empty)}`);
    const root = await client.organizations.createUnit(org.id, { name: "board", leadAgentId: state.agent, leadTitle: "CEO" });
    await client.organizations.createUnit(org.id, { name: "unled", parentUnitId: root.id });
    const filled = await client.organizations.validateOrganization(org.name);
    require(filled.valid && !filled.problems.some((p) => p.severity === "Error"), `a rooted tree is valid: ${JSON.stringify(filled)}`);
    require(filled.problems.some((p) => p.code === "UnitWithoutLead" && p.severity === "Warning" && p.unitId), "a unit without a lead is a warning");
    require(filled.problems.every((p) => ORGANIZATION_VALIDATION_PROBLEM_CODES.includes(p.code)), "problem codes are known");
    await expectStatus(404, () => client.organizations.validateOrganization("org_sdk_missing"));
  } finally {
    if (org) await client.organizations.delete(org.id);
  }
});
await check("change rules", async () => {
  // A rule pre-authorizes classes of executive change below a unit; proposals list an organization's executive drafts.
  let org = null;
  let rule = null;
  try {
    org = await client.organizations.create({ name: `sdk-js-rules-${suffix}`, mission: "Exercise JavaScript SDK change rules." });
    const root = await client.organizations.createUnit(org.id, { name: "board", leadAgentId: state.agent, leadTitle: "CEO" });
    const first = await client.organizations.createRevision(org.id, "First");
    await client.organizations.publish(org.id, first.id);

    rule = await client.changeRules.create({
      organizationId: org.name, unitId: "board", name: "retune-and-wake", description: "Prompt and wake tuning below the board.",
      classes: [{ class: "PromptRetune" }, { class: "WakeTuning" }], limits: [{ class: "WakeTuning", name: "minIntervalSeconds", minimum: 300 }],
    });
    require(rule.id.startsWith("cru_") && rule.organizationId === org.id && rule.unitId === root.id && rule.unitName === "board" && rule.active && rule.classes.length === 2 && rule.limits.length === 1, "create a change rule");
    const read = await client.changeRules.get(rule.id);
    require(read.name === "retune-and-wake" && read.organizationName === org.name && read.limits[0].minimum === 300, "read a change rule");
    const listed = await client.changeRules.list({ organization: org.id, activeOnly: true });
    require(listed.objects.length === 1 && listed.objects[0].id === rule.id, "list change rules by organization");

    const updated = await client.changeRules.update(rule.id, { ...read, active: false, limits: [], classes: [{ class: "PromptRetune" }] });
    require(!updated.active && updated.classes.length === 1 && updated.limits.length === 0, "update a change rule");

    let status = 0;
    let code = null;
    try {
      await client.changeRules.create({ organizationId: org.id, unitId: root.id, name: "bad", classes: [{ class: "DeploymentWeight" }], limits: [{ class: "DeploymentWeight", name: "speed", maximum: 1 }] });
    } catch (e) { if (e instanceof GarrisonError) { status = e.statusCode; code = e.fieldCodes?.["limits[0].name"] ?? null; } else throw e; }
    require(status === 400 && code === "UnknownLimit", `an unknown limit is refused (${status} ${code})`);

    const proposals = await client.organizations.listProposals(org.id);
    require(proposals.objects.length === 0, "no proposals yet");
    status = 0;
    try { await client.organizations.getProposal(org.id, "sdr_sdk_missing"); } catch (e) { if (e instanceof GarrisonError) status = e.statusCode; else throw e; }
    require(status === 404, `an unknown proposal is not found (${status})`);

    await client.changeRules.delete(rule.id);
    status = 0;
    try { await client.changeRules.get(rule.id); } catch (e) { if (e instanceof GarrisonError) status = e.statusCode; else throw e; }
    require(status === 404, `a deleted change rule is not found (${status})`);
    rule = null;
  } finally {
    if (rule) await client.changeRules.delete(rule.id);
    if (org) await client.organizations.delete(org.id);
  }
});
await check("board", async () => {
  // The board reads the organization in one call, directs the CEO through its mandate, and talks to it.
  let org = null;
  let mandate = null;
  try {
    mandate = await client.mandates.create({ name: `sdk-js-ceo-${suffix}`, agentId: state.agent, deploymentId: state.deployment,
      currentRevision: { objective: "Run the SDK organization.", minIntervalSeconds: 3600, briefIntervalHours: 24 } });
    require(mandate.currentRevision.briefIntervalHours === 24, `briefIntervalHours round-trips: ${JSON.stringify(mandate.currentRevision)}`);
    org = await client.organizations.create({ name: `sdk-js-board-${suffix}`, mission: "Exercise the JavaScript SDK board." });
    await client.organizations.createUnit(org.id, { name: "board", leadAgentId: state.agent, leadMandateId: mandate.id, leadTitle: "CEO" });
    const first = await client.organizations.createRevision(org.id, "First");
    await client.organizations.publish(org.id, first.id);

    const board = await client.board.get(org.id, { limit: 10 });
    require(board.organizationId === org.id && board.chart && board.unitHealth.length === 1 && board.killSwitch
      && Array.isArray(board.escalations) && Array.isArray(board.proposals) && Array.isArray(board.freezes), `read the board: ${JSON.stringify(board)}`);
    require(board.ceo && board.ceo.agentId === state.agent && board.ceo.mandateId === mandate.id, `the board names the CEO: ${JSON.stringify(board.ceo)}`);

    const directed = await client.board.direct(org.name, { direction: "Focus on reliability this week.", changeNote: "SDK harness direction" });
    require(directed.mandateId === mandate.id && directed.direction === "Focus on reliability this week." && directed.source === "Board" && directed.state === "Published",
      `give the CEO direction: ${JSON.stringify(directed)}`);
    let status = 0;
    try { await client.board.direct(org.id, { direction: "" }); } catch (e) { if (e instanceof GarrisonError) status = e.statusCode; else throw e; }
    require(status === 400, `an empty direction is refused (${status})`);

    try {
      const run = await client.board.sendMessage(org.id, { input: "What is the state of the organization?" });
      require(run.id.startsWith("run_") && run.conversationId, `message the CEO: ${JSON.stringify(run)}`);
    } catch (e) {
      if (!(e instanceof GarrisonError) || e.statusCode !== 409) throw e;
      console.log(`  (board message skipped: ${e.message})`);
    }

    const conversations = await client.board.listConversations(org.id);
    require(conversations.objects.every((c) => c.organizationId === org.id), `list board conversations: ${JSON.stringify(conversations)}`);
    status = 0;
    try { await client.board.get("org_sdk_missing"); } catch (e) { if (e instanceof GarrisonError) status = e.statusCode; else throw e; }
    require(status === 404, `an unknown organization has no board (${status})`);
  } finally {
    if (org) await client.organizations.delete(org.id);
    if (mandate) await client.mandates.delete(mandate.id, { force: true });
  }
});
await check("performance and org brakes", async () => {
  // Performance reads, a cascade cancel, a rollback with the ticks option, a scheduled check, and the freeze margin.
  // The organization may have no runs, so only shapes are asserted.
  let org = null;
  let checkSet = null;
  let trigger = null;
  const statusOf = async (fn) => { try { await fn(); return 0; } catch (e) { if (e instanceof GarrisonError) return e.statusCode; throw e; } };
  try {
    org = await client.organizations.create({ name: `sdk-js-perf-${suffix}`, mission: "Exercise JavaScript SDK performance.", budgetFreezeMarginPercent: 15 });
    require(org.budgetFreezeMarginPercent === 15, `budgetFreezeMarginPercent round-trips on create: ${JSON.stringify(org)}`);
    const granted = await client.organizations.update(org.id, { name: org.name, mission: org.mission, budgetFreezeMarginPercent: 15, credentialGrants: ["sdk-js-missing-secret"] });
    require(JSON.stringify(granted.credentialGrants) === JSON.stringify(["sdk-js-missing-secret"]) && (granted.warnings || []).some((w) => w.code === "SecretNotFound"), `credential grants round-trip and warn about a missing secret: ${JSON.stringify(granted)}`);
    const root = await client.organizations.createUnit(org.id, { name: "board", leadAgentId: state.agent, leadTitle: "CEO" });
    const first = await client.organizations.createRevision(org.id, "First");
    await client.organizations.publish(org.id, first.id);

    const perf = await client.performance.get(org.id);
    require(perf.organizationId === org.id && perf.fromUtc && perf.toUtc && Array.isArray(perf.agents) && Array.isArray(perf.checks)
      && perf.units.some((u) => u.unitId === root.id && u.metrics), `read performance over the default window: ${JSON.stringify(perf)}`);
    require(perf.agents.every((a) => a.metrics.runs >= 0 && Array.isArray(a.metrics.sampleRunIds) && a.metrics.sampleRunIds.length <= 5), "agent metrics shape");

    const end = new Date();
    const windowed = await client.performance.get(org.name, { fromUtc: new Date(end.getTime() - 86400000), toUtc: end, unitId: root.id });
    require(windowed.units.length >= 1 && windowed.units[0].unitId === root.id, `read performance over an explicit window and unit: ${JSON.stringify(windowed)}`);
    const spanStatus = await statusOf(() => client.performance.get(org.id, { fromUtc: new Date(end.getTime() - 91 * 86400000), toUtc: end }));
    require(spanStatus === 400, `a span over 90 days is refused (${spanStatus})`);

    const result = await client.organizations.cancelAll(org.id, root.id, { reason: "SDK harness cascade cancel" });
    require(result.unitId === root.id && ["runsCancelled", "ticksCancelled", "escalationsWithdrawn", "messagesExpired"].every((k) => result[k] >= 0)
      && result.runIds.length === result.runsCancelled, `cancel everything in a unit: ${JSON.stringify(result)}`);
    const missingStatus = await statusOf(() => client.organizations.cancelAll(org.id, "oun_sdk_missing"));
    require(missingStatus === 404, `cascade cancel of an unknown unit is 404 (${missingStatus})`);

    const second = await client.organizations.createRevision(org.id, "Second");
    await client.organizations.publish(org.id, second.id);
    const rolled = await client.organizations.rollback(org.id, { note: "Cancel ticks and go back", activeTicks: "Cancel" });
    require(rolled.rollbackOfRevisionId === first.id && rolled.state === "Published", `roll back with activeTicks Cancel: ${JSON.stringify(rolled)}`);

    const current = await client.organizations.get(org.id);
    const updated = await client.organizations.update(org.id, { ...current, budgetFreezeMarginPercent: 0 });
    require(updated.budgetFreezeMarginPercent === 0, `update the freeze margin: ${JSON.stringify(updated)}`);
    const marginStatus = await statusOf(() => client.organizations.update(org.id, { ...current, budgetFreezeMarginPercent: 101 }));
    require(marginStatus === 400, `a margin over 100 is refused (${marginStatus})`);

    checkSet = await client.evalSets.create({ name: `sdk-js-check-${suffix}`, cases: [{ name: "first", inputText: "check alpha", checks: [{ scorer: "Contains", argument: "alpha" }] }] });
    checkSet = await client.evalSets.approve(checkSet.id);
    try {
      trigger = await client.triggers.create({ name: `sdk-js-check-${suffix}`, type: "Cron", targetType: "EvalSet", evalSetId: checkSet.id, deploymentId: state.deployment,
        evalRecentInputCount: 5, cronExpression: "0 6 * * *", active: false });
      require(trigger.targetType === "EvalSet" && trigger.evalSetId === checkSet.id && trigger.evalRecentInputCount === 5, `create a scheduled check: ${JSON.stringify(trigger)}`);
    } catch (e) {
      // A scheduled check runs as a user; the harness signs in with an access key, so its run-as principal is a credential.
      if (!(e instanceof GarrisonError) || e.statusCode !== 400) throw e;
      console.log(`  (scheduled check refused for a credential caller: ${e.message})`);
    }
    const noDeploymentStatus = await statusOf(() => client.triggers.create({ name: `sdk-js-check-bad-${suffix}`, type: "Cron", targetType: "EvalSet", evalSetId: checkSet.id, cronExpression: "0 6 * * *" }));
    require(noDeploymentStatus === 400, `a check without a deployment is refused (${noDeploymentStatus})`);
  } finally {
    if (trigger) await client.triggers.delete(trigger.id);
    if (checkSet) { try { await client.evalSets.delete(checkSet.id); } catch (e) { if (!(e instanceof GarrisonError)) throw e; } }
    if (org) await client.organizations.delete(org.id);
  }
});
await check("eval sets, eval runs, shadow trials, and canary releases", async () => {
  // Grade a deployment on the fake harness with an approved eval set, then shadow and canary a second deployment of the same agent.
  let agent = null;
  const deployments = [];
  let trial = null;
  let release = null;
  try {
    agent = await client.agents.create({ name: `sdk-js-eval-${suffix}`, description: "JavaScript SDK evaluation scratch agent." });
    const base = await client.deployments.create({ name: `sdk-js-eval-${suffix}-base`, agentId: agent.id, harnessProfileId: state.fake });
    deployments.push(base);
    const cand = await client.deployments.create({ name: `sdk-js-eval-${suffix}-cand`, agentId: agent.id, harnessProfileId: state.fake });
    deployments.push(cand);

    const setName = `sdk-js-set-${suffix}`;
    const set = await client.evalSets.create({
      name: setName, description: "JavaScript SDK eval set.", tags: ["sdk"],
      cases: [
        { name: "one", inputText: "case-0 alpha", checks: [{ scorer: "Contains", argument: "case-0" }] },
        { name: "two", inputText: "case-1 beta", expectedText: "case-1", checks: [{ scorer: "Contains" }] },
      ],
    });
    require(set.id.startsWith("evs_") && set.version === 1 && set.state === "Draft" && set.origin === "Human" && set.caseCount === 2, "create an eval set");
    const third = await client.evalSets.createCase(set.id, { name: "three", inputText: "case-2 gamma", checks: [{ scorer: "Contains", argument: "case-2", weight: 2 }] });
    require(third.id.startsWith("evc_") && third.order === 2 && third.checks[0].weight === 2, "add a case");
    const cases = await client.evalSets.listCases(set.id);
    require(cases.length === 3 && cases.map((c) => c.order).join(",") === "0,1,2", "list cases in order");
    const readCase = await client.evalSets.getCase(set.id, third.id);
    require(readCase.inputText === "case-2 gamma", "read a case");
    const renamed = await client.evalSets.updateCase(set.id, third.id, { ...readCase, name: "three-b" });
    require(renamed.name === "three-b" && renamed.id === third.id, "update a case");
    const edited = await client.evalSets.update(set.id, { description: "Edited by the JavaScript SDK.", tags: ["sdk", "js"] });
    require(edited.id === set.id && edited.version === 1 && edited.description === "Edited by the JavaScript SDK." && edited.tags.length === 2, "update a draft set in place");
    const listed = await client.evalSets.list({ search: setName, latestOnly: true });
    require(listed.objects.length === 1 && listed.objects[0].id === set.id, "list eval sets");
    const byName = await client.evalSets.get(setName);
    require(byName.id === set.id, "read a set by name");

    const approved = await client.evalSets.approve(set.id);
    require(approved.state === "Approved" && approved.approvedUtc && approved.caseCount === 3, "approve the set");
    let status = 0;
    let code = null;
    try { await client.evalSets.approve(set.id); } catch (e) { if (e instanceof GarrisonError) { status = e.statusCode; code = e.code; } else throw e; }
    require(status === 409 && code === "AlreadyApproved", `approving twice is refused (${status} ${code})`);

    const run = await client.evalRuns.create({ setId: setName, targetType: "Deployment", deploymentId: base.id, threshold: 0.5 });
    require(run.id.startsWith("evr_") && run.setId === set.id && run.totalCases === 3 && run.threshold === 0.5, "start an eval run");
    let done = run;
    for (let i = 0; i < 120 && (done.status === "Pending" || done.status === "Running"); i++) {
      await new Promise((r) => setTimeout(r, 1000));
      done = await client.evalRuns.get(run.id);
    }
    require(done.status === "Completed" && done.passed === true && done.score === 1 && done.passedCases === 3 && done.completedCases === 3, `the eval run completes and passes (${done.status} ${done.score} ${done.failureReason})`);
    const results = await client.evalRuns.results(run.id);
    require(results.length === 3 && results.every((r) => r.passed && r.runId && (r.outputText || "").includes(`case-${r.order}`) && r.checkResults.length === 1), "three passing case results");
    const runs = await client.evalRuns.list({ set: setName });
    require(runs.objects.some((r) => r.id === run.id), "list eval runs by set");
    status = 0; code = null;
    try { await client.evalRuns.cancel(run.id, "late"); } catch (e) { if (e instanceof GarrisonError) { status = e.statusCode; code = e.code; } else throw e; }
    require(status === 409 && code === "EvalRunFinished", `a finished eval run cannot be cancelled (${status} ${code})`);

    const next = await client.evalSets.deleteCase(set.id, third.id);
    require(next.name === setName && next.version === 2 && next.state === "Draft" && next.previousVersionId === set.id && next.caseCount === 2, `removing a case from an approved set makes version 2 (${next.version} ${next.state} ${next.caseCount})`);
    await client.evalSets.delete(next.id);
    status = 0;
    try { await client.evalSets.get(next.id); } catch (e) { if (e instanceof GarrisonError) status = e.statusCode; else throw e; }
    require(status === 404, `a deleted draft version is gone (${status})`);

    trial = await client.shadowTrials.create({ name: "sdk-js-shadow", sourceDeploymentId: base.id, candidateDeploymentId: cand.name, samplePercent: 50 });
    require(trial.id.startsWith("shd_") && trial.status === "Running" && trial.candidateDeploymentId === cand.id && trial.agentId === agent.id && trial.samplePercent === 50, "start a shadow trial");
    const readTrial = await client.shadowTrials.get(trial.id);
    require(readTrial.comparedCount === 0 && readTrial.name === "sdk-js-shadow", "read a shadow trial");
    const trials = await client.shadowTrials.list({ source: base.id, status: "Running" });
    require(trials.objects.length === 1 && trials.objects[0].id === trial.id, "list shadow trials by source");
    const stopped = await client.shadowTrials.stop(trial.id, "done");
    require(stopped.status === "Stopped" && stopped.stopReason === "done", "stop a shadow trial");
    status = 0; code = null;
    try { await client.shadowTrials.stop(trial.id); } catch (e) { if (e instanceof GarrisonError) { status = e.statusCode; code = e.code; } else throw e; }
    require(status === 409 && code === "ShadowTrialNotRunning", `stopping twice is refused (${status} ${code})`);
    trial = null;

    release = await client.canaryReleases.create({
      agentId: agent.name, candidateDeploymentId: cand.id, baselineDeploymentId: base.id, maxErrorRatePercent: 10,
      steps: [{ weightPercent: 25, minimumRuns: 1000, minimumMinutes: 60 }, { weightPercent: 100, minimumRuns: 1000, minimumMinutes: 60 }],
    });
    require(release.id.startsWith("cnr_") && release.status === "Running" && release.currentStepIndex === 0 && release.steps.length === 2 && release.candidateInitialWeight === 100 && release.baselineInitialWeight === 100, "start a canary release");
    const readRelease = await client.canaryReleases.get(release.id);
    require(readRelease.maxErrorRatePercent === 10 && readRelease.agentId === agent.id, "read a canary release");
    const releases = await client.canaryReleases.list({ agent: agent.id, status: "Running" });
    require(releases.objects.length === 1 && releases.objects[0].id === release.id, "list canary releases by agent");
    status = 0; code = null;
    try { await client.canaryReleases.create({ agentId: agent.id, candidateDeploymentId: cand.id, baselineDeploymentId: base.id, steps: [{ weightPercent: 50 }] }); } catch (e) { if (e instanceof GarrisonError) { status = e.statusCode; code = e.fieldCodes?.["steps[0].weightPercent"] ?? null; } else throw e; }
    require(status === 400 && code === "LastStepNotFull", `a release must end at 100 percent (${status} ${code})`);
    const aborted = await client.canaryReleases.abort(release.id, "sdk harness");
    require(aborted.status === "Aborted" && aborted.rollbackReason === "sdk harness", "abort a canary release");
    release = null;
    const [baseAfter, candAfter] = await Promise.all([client.deployments.get(base.id), client.deployments.get(cand.id)]);
    require(baseAfter.weight === 100 && candAfter.weight === 100, `weights are restored (${baseAfter.weight} ${candAfter.weight})`);
  } finally {
    if (trial) await client.shadowTrials.stop(trial.id, "cleanup").catch(() => {});
    if (release) await client.canaryReleases.abort(release.id, "cleanup").catch(() => {});
    for (const d of deployments) await client.deployments.delete(d.id);
    if (agent) await client.agents.delete(agent.id);
  }
});

await check("freezes", async () => {
  // Freeze a scratch keeper, see it Frozen, lift it, see it Active; read and restore the kill switch.
  let mandate;
  const before = await client.freezes.getKillSwitch();
  try {
    mandate = await client.mandates.create({ name: `sdk-js-frozen-${suffix}`, agentId: state.agent, deploymentId: state.deployment,
      currentRevision: { objective: "Watch the scratch queue.", minIntervalSeconds: 3600 } });
    const freeze = await client.freezes.apply({ targetKind: "Mandate", targetId: mandate.name, reason: "SDK harness" });
    require(freeze.id.startsWith("mfz_") && freeze.active && freeze.targetId === mandate.id, "freeze by name stores the mandate identifier");
    require((await client.mandates.get(mandate.id)).status === "Frozen", "a frozen keeper shows Frozen");
    const page = await client.freezes.list({ targetKind: "Mandate", targetId: mandate.id, active: true });
    require(page.objects.length === 1 && page.objects[0].id === freeze.id, "list active freezes by target");
    const lifted = await client.freezes.lift(freeze.id, "done");
    require(!lifted.active && lifted.liftReason === "done" && lifted.liftedUtc, "lift records the reason");
    require((await client.mandates.get(mandate.id)).status === "Active", "a lifted keeper is Active again");
    require(!(await client.freezes.get(freeze.id)).active, "read a lifted freeze");
    const on = await client.freezes.setKillSwitch(true, "SDK harness");
    require(on.enabled && on.freezeId && on.reason === "SDK harness", "kill switch on");
    const off = await client.freezes.setKillSwitch(false);
    require(!off.enabled && !off.freezeId, "kill switch off");
  } finally {
    if (before.enabled) await client.freezes.setKillSwitch(true, before.reason ?? undefined);
    if (mandate) await client.mandates.delete(mandate.id, { force: true });
  }
});

await check("notification endpoints", async () => {
  let status = 0;
  let codes;
  try { await client.notificationEndpoints.create({ name: `sdk-js-local-${suffix}`, url: "http://127.0.0.1:9/x", events: ["RunFailed"] }); } catch (e) { status = e.statusCode; codes = e.fieldCodes; }
  require(status === 400 && codes?.url === "DestinationBlocked", `loopback refused: ${status} ${JSON.stringify(codes)}`);
  const endpoint = await client.notificationEndpoints.create({ name: `sdk-js-notify-${suffix}`, url: "https://example.invalid/hook", events: ["RunSucceeded", "RunFailed"] });
  try {
    require(endpoint.id.startsWith("nep_") && endpoint.signingSecret && endpoint.events.length === 2, "endpoint create");
    const read = await client.notificationEndpoints.get(endpoint.name);
    require(read.signingSecret === undefined && read.signingSecretLast4, "get hides the secret");
    const test = await client.notificationEndpoints.test(endpoint.id);
    require(test.event === "Test" && test.attempts === 1 && (test.status === "Pending" || test.status === "Failed"), `test delivery ${JSON.stringify(test)}`);
    require((await client.notificationEndpoints.listDeliveries(endpoint.id)).objects.some((d) => d.id === test.id), "delivery log");
    const one = await client.notificationEndpoints.getDelivery(endpoint.id, test.id);
    require(one.payload && typeof one.payload === "object" && one.payload.event === "Test", `delivery payload ${JSON.stringify(one.payload)}`);
    read.active = false;
    require(!(await client.notificationEndpoints.update(endpoint.id, read)).active, "endpoint update");
  } finally {
    await client.notificationEndpoints.delete(endpoint.id);
  }
});

await check("stdio MCP worker diagnostic", async () => {
  const node = (await client.nodes.list()).objects.find((n) => n.supportsMcpTests && n.status === "Ready");
  require(node, "compatible worker");
  const server = await client.mcpServers.create({ name: `sdk-js-stdio-${suffix}`, transport: "Stdio", command: "garrison-fake-harness", arguments: ["--mcp-stdio"], requiredTools: ["fixture_status"] });
  try {
    const result = await client.mcpServers.test(server.id, node.id);
    require(result.success && result.nodeId === node.id && result.tools.includes("fixture_status"), "worker stdio diagnostic");
  } finally { await client.mcpServers.delete(server.id); }
});
await check("effect operation metadata", async () => {
  const databaseUsage = await client.runs.databaseUsage(state.run.id);
  require(databaseUsage.some(row => row.statements > 0) && databaseUsage.every(row => row.runId === state.run.id && row.tenantId === state.tenant), "per-run database attribution");
  const placement = await client.runs.placement(state.run.id);
  require(placement.runId === state.run.id && placement.reasons.includes("RunNotQueued") && !placement.eligible, "terminal placement diagnostic");
  const operations = await client.runs.operations(state.run.id);
  require(Array.isArray(operations) && operations.every((op) => op.tenantId === state.tenant), "journal metadata");
  let missing = false;
  try { await client.runs.operations("run_missing_sdk"); } catch (error) { missing = error.statusCode === 404; }
  require(missing, "unknown journal must be 404");
});
await check("scheduling, pinned sessions, remote admission, and key rotation", async () => {
  const administrator = new GarrisonClient(baseUrl);
  administrator.useAdminApiKey(process.env.GARRISON_SDK_ADMIN_API_KEY ?? "garrisonadmin", state.tenant);
  const scratch = await administrator.tenants.create({ name: `sdk-js-weight-${suffix}`, schedulingWeight: 7 });
  try {
    require(scratch.schedulingWeight === 7, "tenant weight create");
    require((await administrator.tenants.update(scratch.id, { schedulingWeight: 3 })).schedulingWeight === 3, "tenant weight update");
  } finally { await administrator.tenants.delete(scratch.id); }
  const rotated = await administrator.settings.rotateMasterKey();
  require(rotated.keyVersion >= 1 && rotated.failed === 0 && rotated.conflicts === 0, "rotation pass");
  const repeated = await administrator.settings.rotateMasterKey();
  require(repeated.rotated === 0 && repeated.failed === 0, "rotation idempotence");
  const brokerMetadata = await client.secrets.create({ name: `sdk-js-broker-${suffix}`, kind: "LeaseBroker", brokerResource: "tenant-scoped-fixture", brokerAudience: "fixture" });
  try {
    const read = await client.secrets.get(brokerMetadata.id);
    require(read.brokerResource === "tenant-scoped-fixture" && read.brokerAudience === "fixture" && read.valueEncrypted === undefined, "provider metadata round trip");
    let refused = false;
    try { await client.secrets.setValue(read.id, "forbidden-static-value"); } catch (error) { refused = error.statusCode === 400; }
    require(refused, "broker metadata rejects reusable static values");
    let revealCode;
    try { await client.secrets.reveal(read.id); } catch (error) { revealCode = error.statusCode === 409 ? error.code : `status ${error.statusCode}`; }
    require(revealCode === "NotRevealable", `broker reveal must be 409 NotRevealable, got ${revealCode}`);
  } finally { await client.secrets.delete(brokerMetadata.id); }
  const revealable = await client.secrets.create({ name: `sdk-js-reveal-${suffix}`, kind: "GenericEnv", value: `sdk-js-reveal-one-${suffix}` });
  try {
    const first = await client.secrets.reveal(revealable.id);
    require(first.id === revealable.id && first.name === revealable.name && first.kind === "GenericEnv" && first.value === `sdk-js-reveal-one-${suffix}`, "reveal returns the created value");
    await client.secrets.rotate(revealable.id, `sdk-js-reveal-two-${suffix}`);
    const second = await client.secrets.reveal(revealable.id);
    require(second.value === `sdk-js-reveal-two-${suffix}` && second.valueLast4 === second.value.slice(-4) && second.revealedUtc, "reveal returns the rotated value");
    let missingStatus;
    try { await client.secrets.reveal("sec_missing_sdk_js"); } catch (error) { missingStatus = error.statusCode; }
    require(missingStatus === 404, "unknown secret reveal must be 404");
  } finally { await client.secrets.delete(revealable.id); }
  const pinned = await client.harnessProfiles.create({ name: `sdk-js-session-${suffix}`, harnessType: "Generic", executable: "garrison-fake-harness", sessionFormat: "sdk-fixture-v1" });
  try { require((await client.harnessProfiles.get(pinned.id)).sessionFormat === "sdk-fixture-v1", "session format round trip"); }
  finally { await client.harnessProfiles.delete(pinned.id); }
  const remote = await client.agents.create({ name: `sdk-js-remote-${suffix}`, kind: "Remote", remoteProtocol: "A2A", remoteEndpointUrl: "http://127.0.0.1:9/a2a" });
  try {
    let denied = false;
    try { await client.agents.invoke(remote.id, "fixture", { deploymentId: state.deployment }); }
    catch (error) { denied = error.statusCode === 409 && error.error?.code === "RemoteDeploymentUnsupported"; }
    require(denied, "remote deployment override must be rejected before network I/O");
  } finally { await client.agents.delete(remote.id); }
  require((await client.deployments.get(state.deployment)).suspensionEnabled === false, "suspension defaults to opt out");
});
await check("agent revisions and promotion", async () => {
  const agent = await client.agents.create({ name: `sdk-js-rev-${suffix}`, description: "original" });
  const dev = await client.deployments.create({ name: `sdk-js-rev-${suffix}-dev`, agentId: agent.id, harnessProfileId: state.fake, weight: 0 });
  const staging = await client.deployments.create({ name: `sdk-js-rev-${suffix}-staging`, agentId: agent.id, harnessProfileId: state.fake, weight: 0, environment: "staging" });
  try {
    require((dev.environment ?? "dev") === "dev" && dev.agentRevisionId == null, "dev deployment defaults");
    require(staging.environment === "staging", "staging environment round trip");
    const draft = await client.agents.saveDraft(agent.id, { description: "revised" });
    require(draft.state === "Draft" && draft.description === "revised", "draft saved");
    require((await client.agents.get(agent.id)).draftRevisionId === draft.id, "agent draftRevisionId");
    const published = await client.agents.publishRevision(agent.id, draft.id, { changeNote: "sdk harness" });
    require(published.state === "Published" && published.id === draft.id, "revision published");
    require((await client.agents.get(agent.id)).latestPublishedRevisionId === published.id, "agent latestPublishedRevisionId");
    require((await client.agents.getRevision(agent.id, published.number)).id === published.id, "revision by number");
    require((await client.agents.listRevisions(agent.id)).objects.some((r) => r.id === published.id), "revision listed");
    const promotion = await client.promotions.promote({ agentId: agent.id, sourceEnvironment: "dev", note: "sdk harness" });
    require(promotion.kind === "Promote" && promotion.targetEnvironment === "staging", "promotion target defaults to staging");
    require((await client.deployments.get(staging.id)).agentRevisionId === published.id, "staging pinned to published revision");
    require((await client.promotions.get(promotion.id)).id === promotion.id, "promotion read");
    require((await client.promotions.list({ agentId: agent.id })).objects.some((p) => p.id === promotion.id), "promotion listed");
    const rollback = await client.promotions.rollback(promotion.id, { note: "undo" });
    require(rollback.kind === "Rollback", "rollback record");
    require((await client.deployments.get(staging.id)).agentRevisionId == null, "staging pin restored to null");
    const environments = await client.environments.get();
    require(environments.isDefault === true, "default environment list");
    require(environments.environments.map((e) => e.name).join(",") === "dev,staging,prod", "dev, staging, prod order");
  } finally {
    await client.deployments.delete(staging.id);
    await client.deployments.delete(dev.id);
    await client.agents.delete(agent.id);
  }
});
await check("agent assets", async () => {
  const asset = await client.agentAssets.create({ name: `sdk-js-asset-${suffix}`, kind: "Skill", description: "JS SDK harness asset." });
  let agent;
  try {
    require(asset.kind === "Skill" && (asset.currentVersion ?? 0) === 0, "asset created with no version");
    const content = new TextEncoder().encode("# SDK skill\n\nCreated by the JS SDK harness.\n");
    const expected = createHash("sha256").update(content).digest("hex");
    const files = [{ path: "SKILL.md", content, mediaType: "text/markdown" }];
    const first = await client.agentAssets.uploadVersion(asset.id, files, "sdk harness");
    require(first.number === 1, `first version ${first.number}`);
    const skill = first.files.find((f) => f.path === "SKILL.md");
    require(skill && skill.sha256.toLowerCase() === expected, `sha256 ${skill?.sha256}`);
    const again = await client.agentAssets.uploadVersion(asset.id, files, "sdk harness");
    require(again.number === 1, `identical upload returned version ${again.number}`);
    const downloaded = await client.agentAssets.downloadFile(asset.id, 1, "SKILL.md");
    require(Buffer.from(downloaded).equals(Buffer.from(content)), "downloaded bytes match");
    require((await client.agentAssets.listVersions(asset.id)).some((v) => v.number === 1), "version listed");
    require((await client.agentAssets.getVersion(asset.id, 1)).number === 1, "get version");
    require((await client.agentAssets.get(asset.id)).currentVersion === 1, "current version");
    require((await client.agentAssets.list({ kind: "Skill", search: asset.name })).objects.some((a) => a.id === asset.id), "asset listed");
    agent = await client.agents.create({ name: `sdk-js-asset-agent-${suffix}`, description: "asset pin" });
    const draft = await client.agents.saveDraft(agent.id, { description: "pins an asset", assetPins: [{ assetId: asset.id }] });
    const published = await client.agents.publishRevision(agent.id, draft.id, { changeNote: "sdk harness" });
    require((published.assetPins ?? []).some((p) => p.assetId === asset.id), `assetPins ${JSON.stringify(published.assetPins)}`);
    let inUse = false;
    try { await client.agentAssets.delete(asset.id); } catch (e) { inUse = e instanceof GarrisonError && e.statusCode === 409 && e.code === "AssetInUse"; }
    require(inUse, "deleting a pinned asset returns 409 AssetInUse");
  } finally {
    if (agent) await client.agents.delete(agent.id);
    await client.agentAssets.delete(asset.id);
  }
});
await check("conversation file spaces", async () => {
  // The conversation cases delete their conversation, so this case starts its own.
  const started = await client.agents.invoke(state.agent, "File space turn from the JavaScript SDK", { waitSeconds: 90, deploymentId: state.conversationDeployment, startConversation: true });
  const cid = started.conversationId;
  require(cid, "no conversation");
  const text = "# Notes\n\nWritten by the JavaScript SDK harness.\n";
  const first = await client.fileSpaces.write("conversations", cid, "notes/a.md", text, { baseVersion: 0, mediaType: "text/markdown" });
  require(first.version === 1 && !first.conflict && first.path === "notes/a.md", `first write ${JSON.stringify(first)}`);
  const second = await client.fileSpaces.write("conversations", cid, "notes/a.md", "conflicting edit\n", { baseVersion: 0 });
  require(second.conflict && second.path !== "notes/a.md", `stale write ${JSON.stringify(second)}`);
  const listing = await client.fileSpaces.list("conversations", cid);
  const paths = (listing.files ?? []).map((f) => f.path);
  require(paths.includes("notes/a.md") && paths.includes(second.path), `listing ${paths}`);
  require(listing.fileSpaceId, "listing fileSpaceId");
  require((await client.fileSpaces.versions("conversations", cid, "notes/a.md")).some((v) => v.number === 1), "version 1 not listed");
  const content = await client.fileSpaces.read("conversations", cid, "notes/a.md");
  require(new TextDecoder().decode(content) === text, "content differs");
  const link = await client.fileSpaces.downloadUrl("conversations", cid, "notes/a.md", 1);
  const fetched = await fetch(link.url);
  require(fetched.status === 200 && (await fetched.text()) === text, `download url status ${fetched.status}`);
  await client.fileSpaces.delete("conversations", cid, second.path);
  const after = ((await client.fileSpaces.list("conversations", cid)).files ?? []).map((f) => f.path);
  require(!after.includes(second.path), "conflict file not deleted");
  const turns = (await client.conversations.listRuns(cid)).objects;
  require(turns.length > 0, "no conversation turns");
  const run = await client.runs.get(turns[0].id);
  require(run.fileSpaceId, `run fileSpaceId ${run.fileSpaceId}`);
  const byRun = ((await client.fileSpaces.list("runs", run.id)).files ?? []).map((f) => f.path);
  require(byRun.includes("notes/a.md"), `run listing ${byRun}`);
});

await check("capability catalog", async () => {
  const catalog = await client.capabilities.list();
  require(catalog.totalRecords === catalog.objects.length, `totalRecords ${catalog.totalRecords} objects ${catalog.objects.length}`);
  const mine = catalog.objects.find((d) => d.kind === "Agent" && d.sourceAgentId === state.agent);
  require(mine, "test agent has no Agent descriptor");
  require(mine.origin === "Derived" && mine.sourceRevisionId && mine.id.startsWith("cap_"), `agent descriptor ${JSON.stringify(mine)}`);
  require((await client.capabilities.list({ kind: "Agent" })).objects.every((d) => d.kind === "Agent"), "kind filter");
  const name = `sdk-js-cap-${suffix}`;
  const tag = `sdk-js-tag-${suffix}`;
  const schema = { type: "object", properties: { text: { type: "string" } }, required: ["text"] };
  const created = await client.capabilities.create({
    name, kind: "McpTool", summary: "Manual descriptor from the JavaScript SDK harness.", inputSchema: schema,
    tags: [tag], requirements: [{ key: "garrison.io/sdk-fixture", value: "true" }],
  });
  try {
    require(created.origin === "Manual" && created.sourceKey === `manual:${created.id}`, `manual descriptor ${JSON.stringify(created)}`);
    require(created.tags.includes(tag) && created.requirements.some((r) => r.key === "garrison.io/sdk-fixture"), "tags and requirements");
    require((await client.capabilities.get(created.id)).name === name, "read by id");
    require((await client.capabilities.get(name)).id === created.id, "read by name");
    const tagged = (await client.capabilities.list({ tag })).objects;
    require(tagged.length === 1 && tagged[0].id === created.id, `tag filter returned ${tagged.length}`);
    require(created.inputSchema && created.inputSchema.required?.[0] === "text", `stored inputSchema ${JSON.stringify(created.inputSchema)}`);
    let badCode = null;
    let badFields = null;
    try { await client.capabilities.create({ name: `${name}-bad`, kind: "McpTool", inputSchema: [1, 2] }); }
    catch (e) { badCode = e instanceof GarrisonError && e.statusCode === 400 ? e.code : String(e); badFields = e.fieldCodes ?? null; }
    require(badCode === "InvalidJsonSchema", `invalid schema code ${badCode}`);
    require(!badFields || Object.keys(badFields).length === 0 || badFields.inputSchema === "InvalidJsonSchema", `invalid schema fieldCodes ${JSON.stringify(badFields)}`);
    let duplicateCode = null;
    try { await client.capabilities.create({ name, kind: "McpTool" }); }
    catch (e) { duplicateCode = e instanceof GarrisonError && e.statusCode === 409 ? e.code : String(e); }
    require(duplicateCode === "NameConflict", `duplicate name code ${duplicateCode}`);
    const updated = await client.capabilities.update(created.id, { ...created, summary: "Updated by the JavaScript SDK harness." });
    require(updated.summary === "Updated by the JavaScript SDK harness." && updated.tags.includes(tag), "update");
    const refreshed = await client.capabilities.refresh();
    require(["agents", "harnessBuiltIns", "hints"].every((k) => Number.isInteger(refreshed[k])), `refresh ${JSON.stringify(refreshed)}`);
    require(Array.isArray(refreshed.mcpServers) && refreshed.mcpServers.every((m) => m.mcpServerId), "refresh servers");
  } finally {
    await client.capabilities.delete(created.id);
  }
  let missing = 0;
  try { await client.capabilities.get(created.id); } catch (e) { missing = e instanceof GarrisonError ? e.statusCode : 0; }
  require(missing === 404, `deleted descriptor read returned ${missing}`);
});
await check("fan-out groups", async () => {
  require(state.run, "no finished run");
  const groups = await client.fanOutGroups.listByRun(state.run.id);
  require(Array.isArray(groups) && groups.length === 0, `expected no fan-out groups, got ${JSON.stringify(groups)}`);
  await expectStatus(404, () => client.fanOutGroups.get("fog_missing"));
  await expectStatus(404, () => client.fanOutGroups.cancel("fog_missing"));
});
await check("agentic app, delegation plan, app revision, and gateway", async () => {
  require(state.agent, "no scratch agent");
  const name = `sdk-js-app-${suffix}`;
  const app = await client.apps.create({
    name, description: "JavaScript SDK harness app.", entryAgentId: state.agent,
    members: [{ agentId: state.agent, role: "Talks to people" }], authMode: "Anonymous", anonymousEnabled: true,
  });
  try {
    require(app.id.startsWith("app_"), `app id ${app.id}`);
    require(app.slug === name, `slug ${app.slug} should default to the name`);
    const byName = await client.apps.get(name);
    require(byName.id === app.id && byName.authMode === "Anonymous" && byName.anonymousEnabled === true, `read by name ${JSON.stringify(byName)}`);
    require(byName.members.length === 1 && byName.members[0].agentId === state.agent, `members ${JSON.stringify(byName.members)}`);
    const plan = await client.apps.delegation(app.id);
    require(plan.appId === app.id && plan.members.length === 1, `delegation plan ${JSON.stringify(plan)}`);
    const draft = await client.apps.createRevision(app.id, "sdk harness");
    require(draft.state === "Draft" && draft.members.length === 1, `app revision ${JSON.stringify(draft)}`);
    const published = await client.apps.publishRevision(app.id, draft.number);
    require(published.state === "Published" && published.id === draft.id, `published ${JSON.stringify(published)}`);
    require((await client.apps.getRevision(app.id, published.id)).number === published.number, "revision read failed");
    require((await client.apps.revisions(app.id)).some((r) => r.id === published.id), "published revision not listed");
    require((await client.apps.get(app.id)).latestPublishedRevisionId === published.id, "latestPublishedRevisionId not set");

    const gateway = new AppGatewayClient(baseUrl, app.slug);
    const info = await gateway.info();
    require(info.slug === app.slug && info.authMode === "Anonymous" && info.anonymousAllowed === true, `app info ${JSON.stringify(info)}`);
    const session = await gateway.startSession();
    require(session.anonymous === true && session.token.startsWith("gas_") && gateway.token === session.token, `session ${JSON.stringify(session)}`);
    const conversations = await gateway.conversations();
    require(Array.isArray(conversations) && conversations.length === 0, `expected no conversations, got ${JSON.stringify(conversations)}`);
    const refused = new AppGatewayClient(baseUrl, app.slug);
    refused.token = client.transport.token;
    require(refused.token, "no management token to test with");
    await expectStatus(401, () => refused.conversations());
    await gateway.endSession();
    require(gateway.token === undefined, "endSession kept the token");
  } finally {
    await client.apps.delete(app.id);
  }
});
await check("studio draft: items, graph, diff, request-apply, and apply", async () => {
  const live = await client.agents.create({ name: `sdk-js-studio-${suffix}`, description: "JavaScript SDK harness studio member." });
  const draftAgent = `sdk-js-draft-${suffix}`;
  const appName = `sdk-js-studio-app-${suffix}`;
  let draftId;
  try {
    const draft = await client.studioDrafts.create({ title: `sdk js studio ${suffix}` });
    draftId = draft.id;
    require(draft.id.startsWith("sdr_") && draft.status === "Open" && draft.items.length === 0, `new draft ${JSON.stringify(draft)}`);
    const document = `apiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: ${draftAgent}\n  description: x\nspec:\n  displayName: x\n`;
    const withItem = await client.studioDrafts.putItem(draft.id, "Agent", draftAgent, draft.version, document);
    require(withItem.version > draft.version && withItem.items.length === 1 && withItem.items[0].name === draftAgent, `after put ${JSON.stringify(withItem)}`);
    try {
      await client.studioDrafts.putItem(draft.id, "Agent", draftAgent, draft.version, document);
      throw new Error("expected 409 for a stale version");
    } catch (e) {
      require(e instanceof GarrisonError && e.statusCode === 409 && e.error?.code === "DraftVersionConflict", `stale put: ${e.message}`);
    }
    const graph = await client.studioDrafts.graphOperation(draft.id, { version: withItem.version, operation: "AddMember", app: appName, agent: live.name });
    require(graph.version > withItem.version, `graph version ${graph.version}`);
    require(graph.nodes.some((n) => n.kind === "AgenticApp" && n.name === appName), `no app node ${JSON.stringify(graph.nodes)}`);
    require(graph.nodes.some((n) => n.kind === "Agent" && n.name === live.name && n.entryOf.includes(appName)), `no entry agent node ${JSON.stringify(graph.nodes)}`);
    const reread = await client.studioDrafts.graph(draft.id);
    require(reread.version === graph.version && reread.nodes.length === graph.nodes.length, "graph read differs");
    for (const diff of [await client.studioDrafts.diff(draft.id), await client.studioDrafts.validate(draft.id)]) {
      require(diff.valid === true && diff.items.length === 2 && diff.items.every((i) => i.change === "Create"), `diff ${JSON.stringify(diff)}`);
    }
    require((await client.studioDrafts.list({ mine: true, search: draft.title })).objects.some((d) => d.id === draft.id), "draft not listed");
    const approval = await client.studioDrafts.requestApply(draft.id, graph.version);
    require(approval.kind === "DraftApply" && approval.draftId === draft.id && approval.status === "Pending", `approval ${JSON.stringify(approval)}`);
    require((await client.studioDrafts.get(draft.id)).status === "PendingApproval", "draft not pending");
    await client.approvals.decide(approval.id, { decision: "Allow" });
    const applied = await client.studioDrafts.get(draft.id);
    require(applied.status === "Applied" && applied.manifestApplyId, `applied draft ${JSON.stringify(applied)}`);
    const app = await client.apps.get(appName);
    require(app.name === appName, "applied app missing");
  } finally {
    if (draftId) await client.studioDrafts.delete(draftId).catch(() => undefined);
    await client.apps.delete(appName).catch((e) => { if (!(e instanceof GarrisonError && e.statusCode === 404)) throw e; });
    await client.agents.delete(draftAgent).catch((e) => { if (!(e instanceof GarrisonError && e.statusCode === 404)) throw e; });
    await client.agents.delete(live.id);
  }
});
await check("studio graph preview and manifest seed", async () => {
  const writer = `sdk-js-preview-writer-${suffix}`;
  const editor = `sdk-js-preview-editor-${suffix}`;
  const pipeline = `sdk-js-preview-pipe-${suffix}`;
  const manifest =
    `apiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: ${writer}\n  description: x\nspec:\n  displayName: x\n` +
    `---\napiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: ${editor}\n  description: x\nspec:\n  displayName: x\n` +
    `---\napiVersion: garrison/v1\nkind: Pipeline\nmetadata:\n  name: ${pipeline}\nspec:\n  stages:\n` +
    `    - name: first\n      agent: ${writer}\n    - name: second\n      agent: ${editor}\n      requiresReview: true\n`;
  const preview = await client.studioDrafts.previewGraph(manifest);
  require(preview.draftId === "" && preview.version === 0 && preview.nodes.length > 0 && preview.nodes.every((n) => n.inDraft), `preview ${JSON.stringify(preview)}`);
  require(preview.nodes.some((n) => n.kind === "Pipeline" && n.key === `Pipeline/${pipeline}`), `pipeline node ${JSON.stringify(preview.nodes)}`);
  const first = preview.edges.find((e) => e.kind === "Stage" && e.index === 1);
  const second = preview.edges.find((e) => e.kind === "Stage" && e.index === 2);
  require(first && first.from === pipeline && first.to === writer && first.pipeline === pipeline && first.depth === 0 && first.fanOut === false, `stage 1 edge ${JSON.stringify(first)}`);
  require(second && second.from === writer && second.to === editor && second.requiresReview === true, `stage 2 edge ${JSON.stringify(second)}`);
  let secretCode;
  try {
    await client.studioDrafts.previewGraph("apiVersion: garrison/v1\nkind: Secret\nmetadata:\n  name: sdk-js-preview-secret\nspec:\n  value: x\n");
  } catch (e) { if (!(e instanceof GarrisonError) || e.statusCode !== 400) throw e; secretCode = e.fieldCodes?.manifest; }
  require(secretCode === "SecretsNotAllowed", `secret preview fieldCode ${secretCode}`);
  const seeded = await client.studioDrafts.create({ title: `sdk js seeded ${suffix}`, manifest });
  try {
    require(seeded.items.length === 3 && seeded.status === "Open", `seeded ${JSON.stringify(seeded)}`);
    const graph = await client.studioDrafts.graph(seeded.id);
    require(graph.edges.filter((e) => e.kind === "Stage").length === 2, `seeded edges ${JSON.stringify(graph.edges)}`);
  } finally {
    await client.studioDrafts.delete(seeded.id).catch(() => undefined);
  }
});
await check("architect prompts", async () => {
  const prompts = (await client.studioDrafts.listArchitectPrompts()).objects;
  require(prompts.length > 0 && prompts[0].name === "builtin/agent-architect" && prompts[0].isBuiltIn === true, `architect prompts ${JSON.stringify(prompts[0])}`);
  const clone = await client.promptTemplates.clone(prompts[0].id, `sdk-js-architect-${suffix}`);
  let deploymentId;
  try {
    const architect = await client.agents.get("agent-architect");
    const deployment = await client.deployments.create({
      name: `sdk-js-architect-${suffix}`, agentId: architect.id, harnessProfileId: "hrn_builtin_fake", architectPromptTemplateId: clone.id,
    });
    deploymentId = deployment.id;
    require(deployment.managementAccess === "Drafts", `managementAccess ${deployment.managementAccess}`);
    const selection = await client.studioDrafts.getArchitectPrompt(deployment.id);
    require(selection.architectPromptTemplateId === clone.id, `selection ${JSON.stringify(selection)}`);
    const reset = await client.studioDrafts.setArchitectPrompt(deployment.id, "builtin/agent-architect");
    require(reset.architectPromptName === "builtin/agent-architect", `set prompt ${JSON.stringify(reset)}`);
    await client.promptTemplates.reset(clone.id);
  } finally {
    if (deploymentId) await client.deployments.delete(deploymentId);
    await client.promptTemplates.delete(clone.id);
  }
});
await check("agent architects", async () => {
  const name = `sdk-js-arch-${suffix}`;
  const renamed = `${name}-renamed`;
  let architectId;
  const credential = await client.secrets.create({ name: `sdk-js-arch-cred-${suffix}`, kind: "AnthropicApiKey", value: `sk-ant-fake-${suffix}` });
  try {
    const created = await client.studioDrafts.createArchitect({ name, description: "SDK harness architect", harnessProfileId: "hrn_builtin_fake", credentialSecretId: credential.name });
    architectId = created.id;
    require(created.credentialSecretId === credential.id && created.credentialSecretName === credential.name, `created credential ${JSON.stringify(created)}`);
    require(created.name === name && created.harnessProfileId === "hrn_builtin_fake" && created.active === true && created.agentName === "agent-architect", `created ${JSON.stringify(created)}`);
    require(created.architectPromptName === "builtin/agent-architect" && created.architectPromptVersion == null, `created prompt ${JSON.stringify(created)}`);
    const page = await client.studioDrafts.listArchitects({ maxResults: 1, search: name });
    require(page.objects.length === 1 && page.objects[0].id === created.id && page.totalRecords === 1 && page.maxResults === 1, `list page ${JSON.stringify(page)}`);
    require((await client.studioDrafts.getArchitect(created.id)).name === name, "get by id");
    require((await client.studioDrafts.getArchitect(name)).id === created.id, "get by name");
    const updated = await client.studioDrafts.updateArchitect(created.id, {
      name: renamed, harnessProfileId: "hrn_builtin_fake", model: "fake-model", active: false, architectPromptTemplateId: "builtin/agent-architect-guided",
    });
    require(updated.id === created.id && updated.name === renamed && updated.model === "fake-model" && updated.active === false, `updated ${JSON.stringify(updated)}`);
    require(updated.architectPromptName === "builtin/agent-architect-guided", `updated prompt ${JSON.stringify(updated)}`);
    const unbound = await client.studioDrafts.updateArchitect(created.id, { name: renamed, harnessProfileId: "hrn_builtin_fake", active: false, credentialSecretId: "" });
    require(unbound.credentialSecretId == null && unbound.credentialSecretName == null, `unbound credential ${JSON.stringify(unbound)}`);
    const first = await client.studioDrafts.listArchitectPrompts({ maxResults: 1 });
    require(first.objects.length === 1 && first.objects[0].name === "builtin/agent-architect" && first.totalRecords >= 2 && first.endOfResults === false, `prompt page 1 ${JSON.stringify(first)}`);
    const second = await client.studioDrafts.listArchitectPrompts({ maxResults: 1, skip: 1 });
    require(second.objects.length === 1 && second.objects[0].name === "builtin/agent-architect-guided" && second.objects[0].deployments.includes(created.id), `prompt page 2 ${JSON.stringify(second)}`);
    await client.studioDrafts.deleteArchitect(created.id);
    architectId = undefined;
    let status = 0;
    try { await client.studioDrafts.getArchitect(created.id); } catch (e) { status = e instanceof GarrisonError ? e.statusCode : -1; }
    require(status === 404, `read after delete ${status}`);
  } finally {
    if (architectId) await client.studioDrafts.deleteArchitect(architectId).catch((e) => { if (!(e instanceof GarrisonError && e.statusCode === 404)) throw e; });
    await client.secrets.delete(credential.id);
  }
});
await check("app gateway chat with the support triage bundle", async () => {
  const bundle = readFileSync(new URL("../../examples/agentic-apps/support-triage/support-triage.yaml", import.meta.url), "utf8");
  const applied = await client.manifests.apply(bundle);
  require(applied.failedCount === 0, `bundle apply ${JSON.stringify(applied)}`);
  const app = await client.apps.get("support-triage");
  const gateway = client.appGateway(app.slug);
  const info = await gateway.info();
  require(info.slug === app.slug && info.authMode === "Anonymous" && info.anonymousAllowed === true, `info ${JSON.stringify(info)}`);
  require(app.paletteId === "ocean" && app.starterPrompts?.length === 3 && app.darkPrimaryColor === "#38BDF8" && app.cornerStyle === "Rounded" && app.showPoweredBy === true, `app appearance ${JSON.stringify(app)}`);
  require(info.paletteId === "ocean" && info.starterPrompts?.length === 3 && info.darkFilesColor === "#072A40" && info.welcomeTitle === "How can we help?" && info.agentDisplayName === "Support"
    && info.themeDefault === "System" && info.density === "Comfortable" && info.allowThemeSwitch === true && info.agentAvatarUrl == null, `info appearance ${JSON.stringify(info)}`);
  require(gateway.logoUrl().endsWith(`/v1.0/apps/${app.slug}/logo`), gateway.logoUrl());
  await expectStatus(404, () => gateway.logo());
  await gateway.startSession();
  const started = await gateway.startConversation("My invoice was charged twice.");
  const names = [];
  const completed = await gateway.streamTurn(started.conversationId, started.turn.runId, (event) => { names.push(event.event); });
  require(names.at(-1) === "turn.completed" && completed.runId === started.turn.runId, `turn stream ${names}`);
  const turn = await gateway.waitForTurn(started.conversationId, started.turn.runId);
  require(turn.status === "Succeeded" && turn.answer, `turn ${JSON.stringify(turn)}`);
  const view = await gateway.conversation(started.conversationId);
  require(view.id === started.conversationId && view.turns.length === 1, `conversation ${JSON.stringify(view)}`);
  require((await gateway.conversations()).some((c) => c.id === started.conversationId), "conversation not listed");
  require(Array.isArray((await gateway.files(started.conversationId)).files), "file listing");
  let first;
  await gateway.streamFiles(started.conversationId, (changed) => { first = changed; return false; });
  require(first && first.conversationId === started.conversationId && Array.isArray(first.changed), `files.changed ${JSON.stringify(first)}`);
  await gateway.endSession();
  await expectStatus(401, () => gateway.conversations());
});
await check("playground and compile preview of a draft revision", async () => {
  const agent = await client.agents.create({ name: `sdk-js-playground-${suffix}`, description: "JavaScript SDK harness playground agent." });
  let deploymentId;
  try {
    const dev = await client.deployments.create({ name: `sdk-js-playground-${suffix}`, agentId: agent.id, harnessProfileId: "hrn_builtin_fake", environment: "dev" });
    deploymentId = dev.id;
    const draft = await client.agents.saveDraft(agent.id, { description: `JavaScript SDK playground draft ${suffix}` });
    require(draft.state === "Draft", `draft state ${draft.state}`);
    const run = await client.agents.playgroundInvoke(agent.name, { input: "Hello from the JavaScript SDK playground", agentRevisionId: draft.id, wait: true, waitSeconds: 60 });
    require(run.status === "Succeeded", `playground status ${run.status} ${run.errorMessage}`);
    require(run.kind === "Playground", `playground kind ${run.kind}`);
    require(run.agentRevisionId === draft.id, `playground revision ${run.agentRevisionId} expected ${draft.id}`);
    const preview = await client.deployments.compilePreview(dev.id, "Preview the draft", {}, { agentRevisionId: draft.id });
    require(preview.agentRevisionId === draft.id, `preview revision ${preview.agentRevisionId} expected ${draft.id}`);
    require(preview.deploymentId === dev.id, `preview deployment ${preview.deploymentId}`);
  } finally {
    if (deploymentId) await client.deployments.delete(deploymentId).catch((e) => { if (!(e instanceof GarrisonError && e.statusCode === 404)) throw e; });
    await client.agents.delete(agent.id);
  }
});
await check("cleanup", async () => {
  if (state.conversationDeployment) await client.deployments.delete(state.conversationDeployment);
  if (state.deployment) await client.deployments.delete(state.deployment);
  if (state.agent) {
    // Single-resource deletes answer 204 No Content (G-7), which the SDK returns as undefined.
    const deleted = await client.agents.delete(state.agent);
    require(deleted === undefined, `agent delete returned a body: ${JSON.stringify(deleted)}`);
  }
});

console.log(`\nPassed: ${passed}  Failed: ${failures.length}`);
for (const f of failures) console.log(`  FAIL ${f}`);
process.exit(failures.length === 0 ? 0 : 1);
