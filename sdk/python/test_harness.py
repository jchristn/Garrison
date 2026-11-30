#!/usr/bin/env python3
"""End-to-end harness for the Garrison Python SDK.

Usage: python test_harness.py [baseUrl] [accessKey] [secretKey]
Requires a running server and a worker able to run the builtin/fake harness profile.
"""

import hashlib
import json
import os
import re
import sys
import time
import traceback
import uuid
from datetime import datetime, timedelta, timezone
from typing import Optional

import requests

from garrison_sdk import (EFFECT_POLICIES, ORGANIZATION_VALIDATION_PROBLEM_CODES, RUN_TRAIL_NODE_KINDS, EVAL_RUN_TERMINAL_STATUSES, EGRESS_PROTOCOLS, FIELD_WARNING_CODES, RUN_BLOCKED_REASONS, TRUST_LEVELS, FieldWarning, GarrisonClient,
                          GarrisonError, sign_webhook, verify_webhook)

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8700"
ACCESS = sys.argv[2] if len(sys.argv) > 2 else "access_garrison_default"
SECRET = sys.argv[3] if len(sys.argv) > 3 else "secret_garrison_default_change_me"
SUFFIX = uuid.uuid4().hex[:8]

passed = 0
failures = []
state = {}


def check(name, fn):
    global passed
    started = time.monotonic()
    try:
        fn()
        passed += 1
        print(f"PASS  {name} ({int((time.monotonic() - started) * 1000)}ms)")
    except Exception as e:  # noqa: BLE001 - harness reports every failure
        failures.append(f"{name}: {e}")
        print(f"FAIL  {name}: {e}")
        if "--verbose" in sys.argv:
            traceback.print_exc()


def require(condition, message):
    if not condition:
        raise AssertionError(message)


client = GarrisonClient(BASE)
print(f"Garrison Python SDK harness against {BASE}")


def t_health():
    require(client.health()["status"] == "healthy", "not healthy")


def t_token():
    try:
        issued = client.login_with_keys(ACCESS, SECRET)
    except GarrisonError as e:
        if e.status_code in (401, 403):
            state["auth_failed"] = e.status_code
        raise
    require(issued.get("token"), "no token")
    state["tenant"] = issued.get("tenantId")
    require(client.token_details()["principalType"] == "Credential", "unexpected principal")


def t_signed():
    signed = GarrisonClient(BASE)
    signed.use_signed_requests(ACCESS, SECRET, state.get("tenant") or "default")
    require(signed.agents.list(max_results=5)["success"], "list failed")


def t_prices():
    price = client.model_prices.create({"name": f"sdk-py-price-{SUFFIX}", "model": f"fixture-py-{SUFFIX}", "harnessType": "Generic", "inputUsdPerMillion": 0.5, "outputUsdPerMillion": 2, "cachedInputUsdPerMillion": None, "reasoningUsdPerMillion": 0, "inputIncludesCachedTokens": False, "outputIncludesReasoningTokens": True})
    try:
        saved = client.model_prices.get(price["id"])
        require(saved["inputUsdPerMillion"] == 0.5 and saved["reasoningUsdPerMillion"] == 0 and not saved["inputIncludesCachedTokens"], "price fields")
        require(any(p["id"] == price["id"] for p in client.model_prices.list(search=price["name"])["objects"]), "price list")
        saved["outputUsdPerMillion"] = 3
        require(client.model_prices.update(price["id"], saved)["outputUsdPerMillion"] == 3, "price update")
    finally:
        client.model_prices.delete(price["id"])


def t_quotas():
    quota = client.usage_quotas.create({"name": f"sdk-py-quota-{SUFFIX}", "scope": "Agent", "resourceId": state["agent"], "dailyRunLimit": 100, "dailyCostUsdLimit": 0.125})
    try:
        require(quota["enforcementEnabled"] is False and client.usage_quotas.get(quota["id"])["dailyRunLimit"] == 100, "quota fields and default monitoring")
        usage = client.usage_quotas.usage(quota["id"])
        require(usage["runsUsed"] == 0 and usage["costAccountingComplete"] and usage["windowEndUtc"], "quota usage")
        quota["dailyRunLimit"] = None
        quota["enforcementEnabled"] = True
        updated = client.usage_quotas.update(quota["id"], quota)
        require(updated.get("dailyRunLimit") is None and updated["enforcementEnabled"], "explicit enforcement opt-in")
    finally:
        client.usage_quotas.delete(quota["id"])


def t_builtin():
    profiles = client.harness_profiles.builtin()
    require(any(p["name"] == "builtin/provider-api" and p["harnessType"] == "ProviderApi" and p["outputParser"] == "ProviderApiJsonl" for p in profiles), "optional provider profile")
    require(any(p["name"] == "builtin/opencode" and p["harnessType"] == "OpenCode" and p["outputParser"] == "OpenCodeJsonl" for p in profiles), "opencode profile")
    require(any(p["name"] == "builtin/pi" and p["harnessType"] == "Pi" and p["outputParser"] == "PiJsonl" for p in profiles), "pi profile")
    fake = [p for p in profiles if p["name"] == "builtin/fake"]
    require(fake, "builtin/fake not found")
    state["fake"] = fake[0]["id"]


def t_create():
    agent = client.agents.create({"name": f"sdk-py-{SUFFIX}", "description": "Python SDK harness scratch agent."})
    state["agent"] = agent["id"]
    deployment = client.deployments.create({"name": f"sdk-py-{SUFFIX}-fake", "agentId": agent["id"], "harnessProfileId": state["fake"]})
    state["deployment"] = deployment["id"]


def t_invoke():
    run = client.agents.invoke(state["agent"], "Hello from the Python SDK", wait=True, wait_seconds=90)
    require(run["status"] == "Succeeded", f"status {run['status']} {run.get('errorMessage')}")
    require((run.get("resultText") or "").startswith("Echo:"), f"result {run.get('resultText')}")
    state["run"] = run["id"]
    state["model"] = run.get("servedModel") or "unknown"


def t_run_metrics():
    run = client.runs.get(state["run"])
    ttft = run.get("timeToFirstTokenMs")
    execution = run.get("executionMs")
    require(ttft is not None and ttft >= 0, f"timeToFirstTokenMs {ttft}")
    require(execution is not None and execution >= 0, f"executionMs {execution}")
    require(run.get("toolCallCount", 0) >= 0, f"toolCallCount {run.get('toolCallCount')}")
    trace_id = run.get("traceId")
    require(isinstance(trace_id, str) and re.fullmatch(r"[0-9a-f]{32}", trace_id) is not None, f"traceId {trace_id}")


def _window():
    now = datetime.now(timezone.utc)
    return now - timedelta(hours=1), now + timedelta(minutes=1)


def t_analytics():
    start, end = _window()
    result = client.analytics.runs(from_=start, to=end, interval="minute")
    require(result["totals"]["runs"] >= 1, f"totals.runs {result['totals']['runs']}")
    require(len(result["series"]) >= 1, "no series")
    for series in result["series"]:
        require(len(series["buckets"]) > 0, f"series {series['key']} has no buckets")
        require(all(b.get("startUtc") for b in series["buckets"]), f"series {series['key']} bucket without startUtc")


def t_analytics_group():
    start, end = _window()
    result = client.analytics.runs(from_=start, to=end, interval="auto", group_by="harness")
    require(len(result["series"]) >= 1, "no series")


def t_analytics_harness_model():
    start, end = _window()
    result = client.analytics.runs(from_=start, to=end, group_by="harnessModel")
    require(len(result["series"]) >= 1, "no series")
    for series in result["series"]:
        require("|" in series["key"], f"series key {series['key']}")
        require(" / " in series["label"], f"series label {series['label']}")


def t_analytics_dimensions():
    start, end = _window()
    dims = client.analytics.dimensions(from_=start, to=end)
    require(any(a["id"] == state["agent"] for a in dims["agents"]), "scratch agent missing from dimensions")
    require(any(d["id"] == state["deployment"] and d["agentId"] == state["agent"] for d in dims["deployments"]),
            "scratch deployment missing from dimensions")
    require(len(dims["harnesses"]) >= 1, "no harnesses")
    require(state["model"] in dims["models"], f"model {state['model']} missing from {dims['models']}")
    require(isinstance(dims["truncated"], bool), "truncated is not a bool")


def t_analytics_model():
    start, end = _window()
    matched = client.analytics.runs(from_=start, to=end, agent_id=state["agent"], model=state["model"])
    require(matched["totals"]["runs"] >= 1, f"model {state['model']} matched {matched['totals']['runs']} runs")
    none = client.analytics.runs(from_=start, to=end, agent_id=state["agent"], model="garrison-sdk-no-such-model")
    require(none["totals"]["runs"] == 0, f"unknown model matched {none['totals']['runs']} runs")


def t_analytics_invalid():
    start, end = _window()
    try:
        client.analytics.runs(from_=end, to=start)
    except GarrisonError as e:
        require(e.status_code == 400, f"status {e.status_code}")
        return
    raise AssertionError("expected 400 for from >= to")


def t_stream():
    run = client.runs.create("Stream this please", agent_id=state["agent"])
    events, final = 0, None
    for item in client.runs.stream(run["id"]):
        if "event" in item:
            events += 1
        if "run" in item:
            final = item["run"]
    require(final is not None, "no run.completed")
    require(final["status"] == "Succeeded", f"status {final['status']}")
    require(events > 0, "no events")


def t_cancel():
    run = client.runs.create("Cancel me", agent_id=state["agent"])
    try:
        client.runs.cancel(run["id"])
    except GarrisonError as e:
        if e.status_code != 409:
            raise
    final = client.runs.wait_for_completion(run["id"], timeout=60)
    require(final["status"] in ("Cancelled", "Succeeded"), f"status {final['status']}")


def t_trust_level():
    require(TRUST_LEVELS == ("Trusted", "Untrusted") and "NoIsolatingWorker" in RUN_BLOCKED_REASONS, "trust constants")
    trusted = client.deployments.get(state["deployment"])
    require(trusted.get("trustLevel") == "Trusted", f"default trustLevel {trusted.get('trustLevel')}")
    deployment = client.deployments.create({"name": f"sdk-py-{SUFFIX}-untrusted", "agentId": state["agent"], "harnessProfileId": state["fake"],
                                            "trustLevel": "Untrusted", "weight": 0})
    try:
        require(deployment["trustLevel"] == "Untrusted", f"trustLevel {deployment['trustLevel']}")
        run = client.runs.create("Untrusted input", agent_id=state["agent"], deployment_id=deployment["id"])
        read = client.runs.get(run["id"])
        require(read["trustLevel"] == "Untrusted" and read["executor"] == "KubernetesJob", f"run {read['trustLevel']} {read['executor']}")
        require(read["status"] == "Queued" and read["blockedReason"] == "NoIsolatingWorker", f"run {read['status']} {read['blockedReason']}")
        client.runs.cancel(run["id"])
    finally:
        client.deployments.delete(deployment["id"])


def t_effect_policy():
    require(EFFECT_POLICIES == ("AtMostOnce", "AtLeastOnce", "Journaled"), "effect policy constants")
    deployment = client.deployments.create({"name": f"sdk-py-{SUFFIX}-effect", "agentId": state["agent"], "harnessProfileId": state["fake"],
                                            "weight": 0})
    try:
        require(deployment["effectPolicy"] == "AtMostOnce" and deployment["retryOnNodeLoss"] is False, f"default effectPolicy {deployment['effectPolicy']}")
        body = {k: v for k, v in deployment.items() if k != "retryOnNodeLoss"}
        body["effectPolicy"] = "AtLeastOnce"
        updated = client.deployments.update(deployment["id"], body)
        require(updated["effectPolicy"] == "AtLeastOnce" and updated["retryOnNodeLoss"] is True, f"updated effectPolicy {updated['effectPolicy']}")
        conflict = dict(body, effectPolicy="AtMostOnce", retryOnNodeLoss=True)
        try:
            client.deployments.update(deployment["id"], conflict)
            raise AssertionError("conflicting effectPolicy and retryOnNodeLoss accepted")
        except GarrisonError as e:
            require(e.status_code == 400 and "EffectPolicyConflict" in str(e.body), f"conflict {e.status_code} {e.body}")
        run = client.runs.create("Effect policy", agent_id=state["agent"], deployment_id=deployment["id"])
        require(run["effectPolicy"] == "AtLeastOnce", f"run effectPolicy {run.get('effectPolicy')}")
        client.runs.cancel(run["id"])
    finally:
        client.deployments.delete(deployment["id"])


def t_egress_rules():
    require(EGRESS_PROTOCOLS == ("TCP", "UDP"), "egress protocol constants")
    rule = {"cidr": "203.0.113.0/24", "port": 443, "protocol": "TCP"}
    deployment = client.deployments.create({"name": f"sdk-py-{SUFFIX}-egress", "agentId": state["agent"], "harnessProfileId": state["fake"],
                                            "weight": 0, "egressRules": [rule]})
    try:
        read = client.deployments.get(deployment["id"])
        rules = read.get("egressRules") or []
        require(len(rules) == 1 and rules[0].get("cidr") == "203.0.113.0/24" and rules[0].get("port") == 443 and rules[0].get("protocol") == "TCP",
                f"egressRules {rules}")
        bad = dict(read, egressRules=[{"cidr": "203.0.113.7/24", "port": 443, "protocol": "TCP"}])
        try:
            client.deployments.update(deployment["id"], bad)
            raise AssertionError("CIDR with host bits accepted")
        except GarrisonError as e:
            require(e.status_code == 400 and "InvalidCidr" in str(e.body), f"bad cidr {e.status_code} {e.body}")
        run = client.runs.create("Egress allowlist", agent_id=state["agent"], deployment_id=deployment["id"])
        queued = client.runs.get(run["id"])
        require(queued["executor"] == "KubernetesJob", f"run executor {queued.get('executor')}")
        require(queued["status"] == "Queued" and queued["blockedReason"] == "NoIsolatingWorker", f"run {queued['status']} {queued['blockedReason']}")
        client.runs.cancel(run["id"])
    finally:
        client.deployments.delete(deployment["id"])


def t_manifest():
    yaml = f"apiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: sdk-py-manifest-{SUFFIX}\nspec:\n  description: Dry run only.\n"
    result = client.manifests.apply(yaml, dry_run=True)
    require(result["dryRun"], "not a dry run")
    require(result["failedCount"] == 0, f"failed {result['failedCount']}")
    require(result["items"][0]["warnings"] == [], f"unexpected warnings {result['items'][0]['warnings']}")
    clamped = client.manifests.apply(yaml.replace("description: Dry run only.", "description: Dry run only.\n  delegationMaxDepth: 99"),
                                     dry_run=True)
    warning = next((w for w in clamped["items"][0]["warnings"] if w["field"] == "delegationMaxDepth"), None)
    require(warning is not None and warning["code"] == "ValueClamped" and warning["given"] == "99" and warning["stored"] == "10",
            f"manifest warnings {clamped['items'][0]['warnings']}")


def t_clamp_warnings():
    require(FIELD_WARNING_CODES == ("ValueClamped",), "field warning codes")
    deployment = client.deployments.create({"name": f"sdk-py-{SUFFIX}-clamp", "agentId": state["agent"], "harnessProfileId": state["fake"],
                                            "weight": 0, "maxAttempts": 99})
    try:
        require(deployment["maxAttempts"] == 10, f"stored maxAttempts {deployment['maxAttempts']}")
        warning: Optional[FieldWarning] = next((w for w in deployment.get("warnings", []) if w["field"] == "maxAttempts"), None)
        require(warning is not None and warning["code"] == "ValueClamped" and warning["given"] == "99" and warning["stored"] == "10"
                and warning["message"], f"create warnings {deployment.get('warnings')}")
        body = {k: v for k, v in deployment.items() if k != "warnings"}
        body["maxAttempts"] = 3
        updated = client.deployments.update(deployment["id"], body)
        require(updated["maxAttempts"] == 3 and "warnings" not in updated, f"update warnings {updated.get('warnings')}")
        require("warnings" not in client.deployments.get(deployment["id"]), "reads carry no warnings")
    finally:
        client.deployments.delete(deployment["id"])


def t_node_containerized():
    nodes = client.nodes.list()["objects"]
    require(len(nodes) > 0, "no nodes")
    require(all(isinstance(n.get("containerized"), bool) for n in nodes), "containerized missing")
    worker = next((n for n in nodes if n["name"] == "sdk-harness-worker"), None)
    require(worker is None or worker["containerized"] is False, f"harness worker containerized {worker and worker['containerized']}")


def t_list_runs():
    page = client.runs.list(agent_id=state["agent"])
    require(page["totalRecords"] >= 3, f"total {page['totalRecords']}")
    require(all(r["agentId"] == state["agent"] for r in page["objects"]), "foreign runs")


def t_conversation_start():
    deployment = client.deployments.create({"name": f"sdk-py-{SUFFIX}-turns", "agentId": state["agent"],
                                            "harnessProfileId": state["fake"],
                                            "parameters": [{"name": "reportTurns", "value": "true"}]})
    state["conversation_deployment"] = deployment["id"]
    run = client.agents.invoke(state["agent"], "First turn from the Python SDK", wait=True, wait_seconds=90,
                               deployment_id=deployment["id"], start_conversation=True)
    require(run["status"] == "Succeeded", f"status {run['status']} {run.get('errorMessage')}")
    conversation_id = run.get("conversationId") or ""
    require(conversation_id.startswith("cnv_"), f"conversationId {conversation_id}")
    require(run.get("conversationTurn") == 1, f"conversationTurn {run.get('conversationTurn')}")
    require((run.get("resultText") or "").startswith("[turn 1] "), f"result {run.get('resultText')}")
    state["conversation"] = conversation_id


def t_conversation_continue():
    run = client.agents.invoke(state["agent"], "Second turn from the Python SDK", wait=True, wait_seconds=90,
                               conversation_id=state["conversation"])
    require(run["status"] == "Succeeded", f"status {run['status']} {run.get('errorMessage')}")
    require(run.get("conversationId") == state["conversation"], f"conversationId {run.get('conversationId')}")
    require(run.get("conversationTurn") == 2, f"conversationTurn {run.get('conversationTurn')}")
    require((run.get("resultText") or "").startswith("[turn 2] "), f"result {run.get('resultText')}")


def t_conversation_read():
    conversation = client.conversations.get(state["conversation"])
    require(conversation["turnCount"] == 2, f"turnCount {conversation['turnCount']}")
    require(conversation.get("sessionId"), "sessionId empty")
    require(conversation["deploymentId"] == state["conversation_deployment"], f"deploymentId {conversation['deploymentId']}")
    require(conversation["busy"] is False, "busy")
    page = client.conversations.list(agent_id=state["agent"])
    require(any(c["id"] == state["conversation"] for c in page["objects"]), "conversation missing from list")
    turns = client.conversations.list_runs(state["conversation"])["objects"]
    require(len(turns) == 2, f"turns {len(turns)}")
    require([r["conversationTurn"] for r in turns] == [1, 2], f"turn order {[r['conversationTurn'] for r in turns]}")
    runs = client.runs.list(conversation_id=state["conversation"])
    require(runs["totalRecords"] == 2, f"runs by conversationId {runs['totalRecords']}")


def t_run_transcript():
    markdown = client.runs.transcript_markdown(state["run"])
    require(f"sdk-py-{SUFFIX}" in markdown, "markdown lacks the agent name")
    require("Hello from the Python SDK" in markdown, "markdown lacks the input")
    transcript = client.runs.transcript(state["run"])
    require(transcript["schema"] == "garrison.transcript/v1" and transcript["kind"] == "Run", f"schema {transcript.get('schema')} kind {transcript.get('kind')}")
    require(transcript["runId"] == state["run"] and transcript["agentName"] == f"sdk-py-{SUFFIX}", f"run {transcript.get('runId')} agent {transcript.get('agentName')}")
    require(transcript["turnCount"] == 1 and len(transcript["turns"]) == 1, f"turns {transcript.get('turnCount')}")
    require(transcript["turns"][0].get("input") == "Hello from the Python SDK", f"turn input {transcript['turns'][0].get('input')}")
    require(transcript["includesThinking"] is False, "thinking included by default")


def t_input_schema():
    schema = {"type": "object", "properties": {"topic": {"type": "string"}, "count": {"type": "integer"}}, "required": ["topic"]}
    agent = client.agents.create({"name": f"sdk-py-{SUFFIX}-schema", "inputMode": "Structured", "inputSchema": schema})
    deployment = client.deployments.create({"name": f"sdk-py-{SUFFIX}-schema-fake", "agentId": agent["id"], "harnessProfileId": state["fake"]})
    try:
        stored = agent.get("inputSchema")
        require(isinstance(stored, dict) and "topic" in (stored.get("properties") or {}), f"inputSchema not stored: {stored}")
        run = client.agents.invoke(agent["id"], json.dumps({"topic": "sdk", "count": 2}), wait=True, wait_seconds=90,
                                   input_content_type="application/json")
        require(run["status"] == "Succeeded", f"valid input status {run['status']} {run.get('errorMessage')}")
        try:
            client.agents.invoke(agent["id"], json.dumps({"count": "x"}), input_content_type="application/json")
            raise AssertionError("expected 400 for an input that breaks the schema")
        except GarrisonError as e:
            require(e.status_code == 400, f"status {e.status_code}")
            require(e.field_codes.get("input.topic") == "InputSchemaViolation", f"fieldCodes {e.field_codes}")
        try:
            client.agents.invoke(agent["id"], "plain words")
            raise AssertionError("expected 400 for an input that is not JSON")
        except GarrisonError as e:
            require(e.status_code == 400 and e.field_codes.get("input") == "InputNotJson", f"status {e.status_code} fieldCodes {e.field_codes}")
    finally:
        client.deployments.delete(deployment["id"])
        client.agents.delete(agent["id"])


def t_bundle_export():
    bundle = client.manifests.export(resources=[f"Agent/sdk-py-{SUFFIX}"], follow_references=True)
    require("kind: Bundle" in bundle, "no Bundle document")
    require("kind: Agent" in bundle and f"name: sdk-py-{SUFFIX}" in bundle, "agent missing from bundle")
    require(f"sdk-py-{SUFFIX}-fake" in bundle, "followReferences did not bring the deployment")
    require("builtin/fake" in bundle, "built-in requirement missing")
    dry = client.manifests.apply(bundle, dry_run=True)
    require(dry["failedCount"] == 0, f"bundle dry run failed {dry['failedCount']}")
    try:
        client.manifests.export(kinds=["NoSuchKind"])
        raise AssertionError("expected 400 UnknownKind")
    except GarrisonError as e:
        require(e.status_code == 400 and e.field_codes.get("kinds") == "UnknownKind", f"status {e.status_code} fieldCodes {e.field_codes}")


def t_conversation_transcript():
    transcript = client.conversations.transcript(state["conversation"])
    require(transcript["kind"] == "Conversation" and transcript["conversationId"] == state["conversation"], f"kind {transcript.get('kind')}")
    require(transcript["turnCount"] == 2 and len(transcript["turns"]) == 2, f"turns {transcript.get('turnCount')}")
    require(transcript["turns"][0]["turn"] == 1 and transcript["turns"][1]["turn"] == 2, "turn order")
    markdown = client.conversations.transcript_markdown(state["conversation"])
    require("First turn from the Python SDK" in markdown and "Second turn from the Python SDK" in markdown, "markdown lacks a turn")


def t_conversation_delete():
    client.conversations.delete(state["conversation"])
    try:
        client.conversations.get(state["conversation"])
        raise AssertionError("expected 404 after delete")
    except GarrisonError as e:
        require(e.status_code == 404, f"status {e.status_code}")
    try:
        client.agents.invoke(state["agent"], "Turn for a deleted conversation", conversation_id=state["conversation"])
        raise AssertionError("expected 404 continuing a deleted conversation")
    except GarrisonError as e:
        require(e.status_code == 404, f"status {e.status_code}")


def t_control_nodes():
    page = client.control_nodes.list()
    assert page.get("respondingNodeId"), "respondingNodeId empty"
    nodes = page["objects"]
    assert any(n["status"] == "Ready" for n in nodes), f"no Ready control node among {len(nodes)}"
    leaders = [n for n in nodes if n.get("isLeader")]
    assert len(leaders) == 1, f"leaders {len(leaders)}"
    read = client.control_nodes.get(nodes[0]["id"])
    assert read["id"] == nodes[0]["id"], f"read id {read['id']}"
    assert read.get("respondingNodeId") == page["respondingNodeId"], f"read respondingNodeId {read.get('respondingNodeId')}"
    overview = client.overview()
    assert any(c["status"] == "Ready" and c["count"] >= 1 for c in overview.get("controlNodesByStatus", [])), "overview controlNodesByStatus"
    assert overview.get("leaderNodeId"), "overview leaderNodeId empty"


def _expect_status(status, fn, *args, **kwargs):
    try:
        fn(*args, **kwargs)
    except GarrisonError as e:
        require(e.status_code == status, f"status {e.status_code}, expected {status}")
        return
    raise AssertionError(f"expected {status}")


def t_approvals():
    pending = client.approvals.list(status="Pending", max_results=1)
    require(all(a["status"] == "Pending" for a in pending["objects"]), "non-pending approval in Pending list")
    require(pending["totalRecords"] >= len(pending["objects"]), f"totalRecords {pending['totalRecords']}")
    scoped = client.approvals.list(deployment_id=state["deployment"])
    require(len(scoped["objects"]) == 0, f"scratch deployment has {len(scoped['objects'])} approvals")
    _expect_status(404, client.approvals.get, f"apr_missing{SUFFIX}")
    _expect_status(404, client.approvals.decide, f"apr_missing{SUFFIX}", "Allow")


def t_approval_check():
    deployment = client.deployments.get(state["deployment"])
    require(deployment.get("approvalsEnabled") is False, f"approvalsEnabled {deployment.get('approvalsEnabled')}")
    require(deployment.get("approvalDefaultAction") == "Allow", f"approvalDefaultAction {deployment.get('approvalDefaultAction')}")
    require(deployment.get("approvalTimeoutSeconds") == 300, f"approvalTimeoutSeconds {deployment.get('approvalTimeoutSeconds')}")
    require(deployment.get("approvalTimeoutDecision") == "Allow", f"approvalTimeoutDecision {deployment.get('approvalTimeoutDecision')}")
    deployment["approvalRules"] = [{"action": "Allow", "pattern": "Bash(git status:*)"},
                                   {"action": "Deny", "pattern": "Bash(rm:*)", "description": "Python SDK harness rule."}]
    deployment["approvalDefaultAction"] = "Deny"
    deployment = client.deployments.update(state["deployment"], deployment)
    rules = deployment["approvalRules"]
    require(len(rules) == 2 and all(r["id"].startswith("dar_") for r in rules), f"rules {rules}")
    allowed = client.approvals.check(state["deployment"], "Bash", {"command": "git status --short"})
    require(allowed["action"] == "Allow" and allowed["source"] == "Rule", f"git status {allowed}")
    require(allowed["rulePattern"] == "Bash(git status:*)", f"rulePattern {allowed['rulePattern']}")
    require(allowed["approvalsEnabled"] is False, "approvalsEnabled true on a fake deployment")
    denied = client.approvals.check(state["deployment"], "Bash", {"command": "rm -rf build"})
    require(denied["action"] == "Deny" and denied["source"] == "Rule", f"rm {denied}")
    fallback = client.approvals.check(state["deployment"], "Edit", {"file_path": "src/app.py"})
    require(fallback["action"] == "Deny" and fallback["source"] == "Default", f"edit {fallback}")
    require(fallback.get("suggestedRule"), "suggestedRule empty")
    deployment["approvalsEnabled"] = True
    _expect_status(400, client.deployments.update, state["deployment"], deployment)
    run = client.runs.get(state["run"])
    require(run.get("pendingApprovals") == 0 and run.get("awaitingApproval") is False,
            f"run pendingApprovals {run.get('pendingApprovals')} awaitingApproval {run.get('awaitingApproval')}")


def t_artifacts():
    store = client.artifact_stores.create({"name": f"sdk-py-artifacts-{SUFFIX}", "kind": "Filesystem", "pathPrefix": f"sdk-py-{SUFFIX}"})
    deployment = client.deployments.get(state["deployment"])
    try:
        configured = dict(deployment, artifactStoreId=store["id"], artifactGlobs=["reports/**/*.txt"], argumentOverrides=[{"position": 0, "template": "--output-last-message"}, {"position": 1, "template": "{{run.workspaceDir}}/reports/answer.txt"}])
        client.deployments.update(deployment["id"], configured)
        run = client.agents.invoke(state["agent"], "artifact SDK payload", wait=True, wait_seconds=30, deployment_id=deployment["id"])
        require(run["status"] == "Succeeded", "artifact run failed")
        rows = client.artifacts.list(runId=run["id"], storeId=store["id"])["objects"]
        require(len(rows) == 1, "one collected artifact")
        artifact = client.artifacts.get(rows[0]["id"])
        require(artifact["name"] == "reports/answer.txt", "artifact name")
        require(b"artifact SDK payload" in client.artifacts.download(artifact["id"]), "raw bytes")
        require(client.artifacts.download_url(artifact["id"])["expiresUtc"], "download expiry")
        try:
            client.artifacts.upload(run["id"], store["id"], artifact["name"], b"late upload", run["leaseEpoch"], run.get("repairAttempts", 0))
            raise AssertionError("terminal upload accepted")
        except GarrisonError as error:
            require(error.status_code == 409, "terminal upload fence")
        client.artifacts.delete(artifact["id"])
        require(not client.artifacts.list(runId=run["id"])["objects"], "deleted artifact")
    finally:
        client.deployments.update(deployment["id"], deployment)
        client.artifact_stores.delete(store["id"])


def t_stdio_mcp():
    node = next(n for n in client.nodes.list()["objects"] if n.get("supportsMcpTests") and n["status"] == "Ready")
    server = client.mcp_servers.create({"name": f"sdk-py-stdio-{SUFFIX}", "transport": "Stdio", "command": "garrison-fake-harness", "arguments": ["--mcp-stdio"], "requiredTools": ["fixture_status"]})
    try:
        result = client.mcp_servers.test(server["id"], node_id=node["id"])
        require(result["success"] and result["nodeId"] == node["id"] and "fixture_status" in result["tools"], "worker stdio diagnostic")
    finally:
        client.mcp_servers.delete(server["id"])


def _wait_pipeline(id, done, what, seconds=90):
    deadline = time.monotonic() + seconds
    while True:
        run = client.pipeline_runs.get(id, wait_seconds=10)
        if done(run):
            return run
        require(time.monotonic() < deadline, f"pipeline run {id} never reached {what} (status {run['status']})")
        time.sleep(0.2)


def t_pipelines():
    second = client.agents.create({"name": f"sdk-py-{SUFFIX}-editor", "description": "Python SDK harness pipeline stage."})
    second_deployment = client.deployments.create({"name": f"sdk-py-{SUFFIX}-editor", "agentId": second["id"], "harnessProfileId": state["fake"]})
    pipeline = None
    try:
        name = f"sdk-py-pipeline-{SUFFIX}"
        pipeline = client.pipelines.create({"name": name, "description": "Python SDK harness pipeline.", "stages": [
            {"name": "write", "agentId": state["agent"], "requiresReview": True, "maxRevisions": 1},
            {"name": "edit", "agentId": second["id"]}]})
        require(pipeline["id"].startswith("ppl_") and pipeline["version"] == 1 and len(pipeline["stages"]) == 2, "pipeline create")
        by_name = client.pipelines.get(name)
        require(by_name["id"] == pipeline["id"] and by_name["stages"][0]["requiresReview"], "pipeline get by name")
        by_name["description"] = "Updated by the Python SDK harness."
        updated = client.pipelines.update(pipeline["id"], by_name)
        require(updated["version"] == 2 and updated["description"] == by_name["description"], "pipeline update")
        require(any(p["id"] == pipeline["id"] for p in client.pipelines.list(search=name)["objects"]), "pipeline list")
        preview = client.pipelines.preview(pipeline["id"], "Sample input", ["Sample stage one output"])
        require(len(preview["stages"]) == 2 and all(s["success"] for s in preview["stages"]), f"pipeline preview {preview}")

        key = f"sdk-py-pipeline-key-{SUFFIX}"
        run = client.pipelines.start(pipeline["id"], "Write a haiku", wait=True, wait_seconds=30, idempotency_key=key)
        require(run["status"] == "AwaitingReview", f"start waited to {run['status']}")
        require(client.pipelines.start(pipeline["id"], "Write a haiku", idempotency_key=key)["id"] == run["id"], "idempotent start")
        _expect_status(409, client.pipelines.start, pipeline["id"], "Different input", idempotency_key=key)
        reviews = client.pipeline_reviews.list(status="Pending", pipeline_run_id=run["id"])["objects"]
        require(len(reviews) == 1 and reviews[0]["position"] == 1, "one pending review")
        require(client.pipeline_reviews.get(reviews[0]["id"])["status"] == "Pending", "review get")
        _expect_status(400, client.pipeline_reviews.decide, reviews[0]["id"], "RequestChanges")
        decided = client.pipeline_reviews.decide(reviews[0]["id"], "Approve", "Looks good from Python")
        require(decided["status"] == "Approved" and decided["decisionSource"] == "User", "review approved")
        _expect_status(409, client.pipeline_reviews.decide, reviews[0]["id"], "Reject")
        finished = _wait_pipeline(run["id"], lambda r: r["status"] in ("Succeeded", "Failed", "Cancelled", "TimedOut"), "a terminal status")
        require(finished["status"] == "Succeeded" and finished["outcome"] == "Succeeded", f"pipeline finished {finished['status']} {finished.get('errorMessage')}")
        require(len(finished["runs"]) == 2 and len(finished["reviews"]) == 1, "pipeline run detail")
        require(any(r["id"] == run["id"] for r in client.pipeline_runs.list(pipeline_id=pipeline["id"])["objects"]), "pipeline runs by pipeline")
        require(all(r["status"] == "Succeeded" for r in client.pipeline_runs.list(status="Succeeded", max_results=5)["objects"]), "pipeline runs by status")

        other = client.pipelines.start(pipeline["id"], "Write another")
        _expect_status(409, client.pipelines.delete, pipeline["id"])
        client.pipeline_runs.cancel(other["id"])
        _wait_pipeline(other["id"], lambda r: r["status"] == "Cancelled", "Cancelled")
        resumed = client.pipeline_runs.retry(other["id"])
        require(resumed["status"] in ("Running", "AwaitingReview"), f"retry status {resumed['status']}")
        client.pipeline_runs.cancel(other["id"])
        _wait_pipeline(other["id"], lambda r: r["status"] == "Cancelled", "Cancelled again")
        require(client.pipeline_runs.delete(other["id"]) is None, "pipeline run delete")
        _expect_status(404, client.pipeline_runs.get, other["id"])
        require(client.pipelines.delete(pipeline["id"]) is None, "pipeline delete")
        pipeline = None
        _expect_status(404, client.pipelines.get, name)
    finally:
        if pipeline is not None:
            try:
                client.pipelines.delete(pipeline["id"])
            except GarrisonError:
                pass
        client.deployments.delete(second_deployment["id"])
        client.agents.delete(second["id"])


def t_webhook_signature():
    body = b'{"a":1}'
    now = int(time.time())
    header = sign_webhook("whsec_test_secret_value", now, body)
    require(header.startswith(f"t={now},v1=") and len(header) == len(f"t={now},v1=") + 64, f"header shape {header}")
    require(verify_webhook(header, "whsec_test_secret_value", body), "verify own signature")
    second = f"t={now},v1={'0' * 64},v1=" + header.split(",v1=", 1)[1]
    require(verify_webhook(second, "whsec_test_secret_value", body), "verify second v1")
    require(not verify_webhook(header, "whsec_other_secret_value", body), "wrong secret")
    require(not verify_webhook(sign_webhook("whsec_test_secret_value", now - 3600, body), "whsec_test_secret_value", body), "stale")


def t_triggers():
    webhook = None
    cron = None
    try:
        webhook = client.triggers.create({"name": f"sdk-py-hook-{SUFFIX}", "type": "Webhook", "agentId": state["agent"]})
        secret = webhook.get("signingSecret")
        require(webhook["id"].startswith("trg_") and secret and secret.startswith("whsec_") and webhook["signingSecretLast4"] == secret[-4:], "webhook create")
        read = client.triggers.get(webhook["name"])
        require(read["id"] == webhook["id"] and "signingSecret" not in read and read["runAsType"] == "Credential", "get hides the secret")
        delivery = f"sdk-py-delivery-{SUFFIX}"
        fire = client.triggers.deliver_webhook(webhook["id"], secret, '{"event":"push"}', delivery_id=delivery)
        require(fire["outcome"] == "Started" and fire.get("runId") and not fire.get("duplicate") and fire["deliveryId"] == delivery,
                f"signed delivery started a run: {fire}")
        repeat = client.triggers.deliver_webhook(webhook["id"], secret, '{"event":"push"}', delivery_id=delivery)
        require(repeat.get("duplicate") and repeat["id"] == fire["id"], "repeated delivery returns the same fire")
        run = client.runs.get(fire["runId"])
        require(run.get("triggerId") == webhook["id"] and run["kind"] == "Trigger", "run carries the trigger")
        require(any(r["id"] == fire["runId"] for r in client.runs.list(trigger_id=webhook["id"])["objects"]), "runs by trigger")
        try:
            client.triggers.deliver_webhook(webhook["id"], "whsec_wrong_secret_for_this_trigger", "{}")
            raise AssertionError("bad signature accepted")
        except GarrisonError as e:
            require(e.status_code == 401 and e.code == "InvalidSignature", f"bad signature: {e}")
        fires = client.triggers.list_fires(webhook["id"], outcome="Started")
        require(len(fires["objects"]) == 1 and fires["objects"][0]["id"] == fire["id"], "fire history")
        rotated = client.triggers.rotate_secret(webhook["id"])
        require(rotated.get("signingSecret") and rotated["signingSecret"] != secret, "rotate secret")
        cron = client.triggers.create({"name": f"sdk-py-cron-{SUFFIX}", "type": "Cron", "agentId": state["agent"],
                                       "cronExpression": "0 9 * * 1-5", "timeZone": "America/New_York"})
        require(cron.get("nextFireUtc") and "signingSecret" not in cron, "cron next fire")
        require(any(t["id"] == cron["id"] for t in client.triggers.list(type="Cron")["objects"]), "list by type")
    finally:
        if webhook:
            client.triggers.delete(webhook["id"])
        if cron:
            client.triggers.delete(cron["id"])


def t_keepers():
    mandate = None
    try:
        signals = [{"name": "queue depth", "description": "Pending items", "order": 1}, {"name": "error rate", "order": 2}]
        mandate = client.mandates.create({"name": f"sdk-py-keeper-{SUFFIX}", "description": "SDK keeper", "agentId": state["agent"],
                                          "deploymentId": state["deployment"],
                                          "currentRevision": {"objective": "Keep the queue healthy.", "signals": signals,
                                                              "wakeMode": "Fixed", "minIntervalSeconds": 900, "maxIntervalSeconds": 3600}})
        require(mandate["status"] == "Active" and mandate["currentRevisionNumber"] == 1, f"create with revision: {mandate}")
        require(mandate["currentRevision"]["state"] == "Published" and [x["name"] for x in mandate["currentRevision"]["signals"]] == ["queue depth", "error rate"], "signals round-trip")
        read = client.mandates.get(mandate["name"])
        require(read["id"] == mandate["id"], "get by name")
        require(any(m["id"] == mandate["id"] for m in client.mandates.list(status="Active", agent_id=state["agent"])["objects"]), "list by status")
        require(not any(m["id"] == mandate["id"] for m in client.mandates.list(status="Paused")["objects"]), "list excludes other statuses")
        updated = client.mandates.update(mandate["id"], {"name": mandate["name"], "description": "Updated by the SDK", "deploymentId": state["deployment"]})
        require(updated["description"] == "Updated by the SDK", "update description")
        draft = client.mandates.create_revision(mandate["id"], {"objective": "Keep the queue healthy and quiet.", "signals": signals,
                                                                "wakeMode": "Fixed", "minIntervalSeconds": 10, "maxIntervalSeconds": 3600,
                                                                "changeNote": "tighter"})
        require(draft["state"] == "Draft" and draft["number"] == 2, f"draft revision: {draft}")
        warning = next((w for w in draft.get("warnings", []) if w["field"] == "minIntervalSeconds"), None)
        require(warning is not None and str(warning["given"]) == "10" and str(warning["stored"]) == "60" and draft["minIntervalSeconds"] == 60, f"clamp warning: {draft.get('warnings')}")
        require(client.mandates.get_revision(mandate["id"], draft["id"])["id"] == draft["id"], "get revision")
        require(len(client.mandates.list_revisions(mandate["id"])["objects"]) == 2, "list revisions")
        published = client.mandates.publish_revision(mandate["id"], draft["id"])
        require(published["currentRevisionNumber"] == 2 and published["currentRevisionId"] == draft["id"], "publish revision")
        paused = client.mandates.pause(mandate["id"])
        require(paused["status"] == "Paused", "pause")
        resumed = client.mandates.resume(mandate["id"])
        require(resumed["status"] == "Active", "resume")
        client.mandates.wake(mandate["id"])
        tick = None
        deadline = time.time() + 30
        while time.time() < deadline:
            ticks = client.mandates.list_ticks(mandate["id"])["objects"]
            tick = next((x for x in ticks if x.get("runId")), None)
            if tick:
                break
            time.sleep(1)
        require(tick is not None, "a tick started a run")
        require(client.mandates.get_tick(tick["id"])["id"] == tick["id"], "get tick")
        runs = client.runs.list(mandate_id=mandate["id"])["objects"]
        require(any(r["id"] == tick["runId"] and r["kind"] == "Keeper" and r.get("mandateId") == mandate["id"] for r in runs), "runs by mandate")
    finally:
        if mandate:
            client.mandates.delete(mandate["id"], force=True)


def t_escalations():
    # Only runs raise escalations (garrison_escalate over MCP), so this checks the list filters, the 404s for an unknown
    # escalation, and the escalation fields on keeper revisions and notification endpoints.
    page = client.escalations.list(status="Open", severity="Urgent", target_kind="User", max_results=10)
    require(all(e["status"] == "Open" and e["severity"] == "Urgent" for e in page["objects"]), "list by status and severity")
    for call in (lambda: client.escalations.get("esc_sdk_missing"),
                 lambda: client.escalations.answer("esc_sdk_missing", text="yes"),
                 lambda: client.escalations.cancel("esc_sdk_missing", reason="no longer needed")):
        try:
            call()
            raise AssertionError("an unknown escalation was found")
        except GarrisonError as e:
            require(e.status_code == 404, f"unknown escalation answers 404: {e}")
    mandate = None
    endpoint = None
    try:
        mandate = client.mandates.create({"name": f"sdk-py-escalating-{SUFFIX}", "agentId": state["agent"], "deploymentId": state["deployment"],
                                          "currentRevision": {"objective": "Ask before restarting the scratch service.", "escalationTargetKind": "Role",
                                                              "escalationTargetId": "TenantAdmin", "minIntervalSeconds": 3600}})
        rev = mandate["currentRevision"]
        require(rev.get("escalationTargetKind") == "Role" and rev.get("escalationTargetId") == "TenantAdmin", f"keeper default escalation target: {rev}")
        try:
            client.mandates.create_revision(mandate["id"], {"objective": "x", "escalationTargetKind": "User"})
            raise AssertionError("a User target without an identifier was accepted")
        except GarrisonError as e:
            require(e.status_code == 400, f"User target without an identifier refused: {e}")
        endpoint = client.notification_endpoints.create({"name": f"sdk-py-escalations-{SUFFIX}", "url": "https://example.invalid/escalations",
                                                         "events": ["EscalationRaised", "EscalationExpired"], "escalationMinimumSeverity": "Urgent"})
        read = client.notification_endpoints.get(endpoint["id"])
        require("EscalationRaised" in read["events"] and read.get("escalationMinimumSeverity") == "Urgent", f"endpoint minimum severity: {read}")
    finally:
        if mandate:
            client.mandates.delete(mandate["id"], force=True)
        if endpoint:
            client.notification_endpoints.delete(endpoint["id"])


def t_freezes():
    # Freeze a scratch keeper, see it Frozen, lift it, see it Active; read and restore the kill switch.
    mandate = None
    before = client.freezes.get_kill_switch()
    try:
        mandate = client.mandates.create({"name": f"sdk-py-frozen-{SUFFIX}", "agentId": state["agent"], "deploymentId": state["deployment"],
                                          "currentRevision": {"objective": "Watch the scratch queue.", "minIntervalSeconds": 3600}})
        freeze = client.freezes.apply("Mandate", mandate["name"], reason="SDK harness")
        require(freeze["id"].startswith("mfz_") and freeze["active"] and freeze["targetId"] == mandate["id"], f"freeze by name: {freeze}")
        require(client.mandates.get(mandate["id"])["status"] == "Frozen", "a frozen keeper shows Frozen")
        page = client.freezes.list(target_kind="Mandate", target_id=mandate["id"], active=True)
        require([f["id"] for f in page["objects"]] == [freeze["id"]], f"list active freezes by target: {page}")
        lifted = client.freezes.lift(freeze["id"], reason="done")
        require(not lifted["active"] and lifted.get("liftReason") == "done" and lifted.get("liftedUtc"), f"lift: {lifted}")
        require(client.mandates.get(mandate["id"])["status"] == "Active", "a lifted keeper is Active again")
        require(not client.freezes.get(freeze["id"])["active"], "read a lifted freeze")
        on = client.freezes.set_kill_switch(True, reason="SDK harness")
        require(on["enabled"] and on.get("freezeId") and on.get("reason") == "SDK harness", f"kill switch on: {on}")
        off = client.freezes.set_kill_switch(False)
        require(not off["enabled"] and not off.get("freezeId"), f"kill switch off: {off}")
    finally:
        if before.get("enabled"):
            client.freezes.set_kill_switch(True, reason=before.get("reason"))
        if mandate:
            client.mandates.delete(mandate["id"], force=True)


def t_memory():
    # Agents write memory through MCP tools; the client browses, reads, and deletes. A fresh server holds none.
    scopes = client.memory.list_scopes()
    require(isinstance(scopes, list), f"list memory scopes: {scopes}")
    page = client.memory.list(scope_kind="Agent", scope_id=state["agent"], search="sdk", max_results=10)
    require(isinstance(page.get("objects"), list), f"list memory entries with filters: {page}")
    for call in (lambda: client.memory.get("mem_sdk_missing"), lambda: client.memory.delete("mem_sdk_missing", expected_version=1)):
        try:
            call()
            require(False, "an unknown memory entry is not found")
        except GarrisonError as e:
            require(e.status_code == 404, f"status {e.status_code}")


def t_messages():
    # People write to any agent with an idempotency key; agents use the garrison_*_message MCP tools.
    key = "sdk-" + uuid.uuid4().hex
    request = {"recipient": state["agent"], "subject": "SDK check", "body": "Hello from the SDK.", "idempotencyKey": key}
    sent = client.messages.send(request)
    again = client.messages.send(request)
    require(sent["id"].startswith("amg_") and again["id"] == sent["id"] and sent.get("recipientAgentId") == state["agent"] and sent.get("status") == "Queued", f"send once per idempotency key: {sent}")
    page = client.messages.list(recipient=state["agent"], status="Queued", max_results=10)
    require(any(m["id"] == sent["id"] for m in page["objects"]), "list messages by recipient and status")
    read = client.messages.get(sent["id"])
    require(read["subject"] == "SDK check" and read["threadId"] == sent["id"], f"read a message: {read}")
    thread = client.messages.thread(sent["threadId"])
    require(len(thread) >= 1 and thread[0]["id"] == sent["id"], f"read a thread: {thread}")
    try:
        client.messages.get("amg_sdk_missing")
        require(False, "an unknown message is not found")
    except GarrisonError as e:
        require(e.status_code == 404, f"status {e.status_code}")


def t_run_trail():
    # A direct invoke: the caller starts the run and the trail ends with the reply to that caller.
    run_id = state["run"]
    trail = client.runs.get_run_trail(run_id)
    require(trail["focusRunId"] == run_id and trail["truncation"] == "None" and trail["nodeCount"] == len(trail["nodes"]), f"trail header {trail.get('focusRunId')} {trail.get('truncation')}")
    nodes = {n["id"]: n for n in trail["nodes"]}
    origin = nodes.get(trail["originId"])
    require(origin is not None and origin["kind"] == "Caller" and origin.get("callerType") == "Credential" and origin.get("entrySurface") == "Rest", f"origin {origin}")
    focus = nodes.get(run_id)
    require(focus is not None and focus["isFocus"] and focus["kind"] == "Run" and focus.get("state") == "Succeeded" and focus.get("runKind") == "Invoke", f"focus {focus}")
    require(any(e["fromId"] == trail["originId"] and e["toId"] == run_id and e["kind"] == "Started" for e in trail["edges"]), "Started edge")
    require(any(n["kind"] == "Reply" for n in trail["nodes"]) and any(e["fromId"] == run_id and e["kind"] == "Replied" for e in trail["edges"]), "Reply node and Replied edge")
    require(all(k in RUN_TRAIL_NODE_KINDS for k in (n["kind"] for n in trail["nodes"])), "node kinds are known")
    without = client.runs.get_run_trail(run_id, include_effects=False)
    require(not any(n["kind"] == "Effect" for n in without["nodes"]), "include_effects False leaves out effects")
    _expect_status(404, client.runs.get_run_trail, "run_sdk_missing")


def t_organization_validate():
    # A dry run of publishing: an empty tree has no root (an Error), and a root with an active lead is valid.
    org = None
    try:
        org = client.organizations.create({"name": f"sdk-py-validate-{SUFFIX}", "mission": "Validate with the Python SDK."})
        empty = client.organizations.validate_organization(org["id"])
        require(not empty["valid"] and any(p["code"] == "NoRootUnit" and p["severity"] == "Error" and p["message"] for p in empty["problems"]), f"an empty tree reports NoRootUnit: {empty}")
        root = client.organizations.create_unit(org["id"], {"name": "board", "leadAgentId": state["agent"], "leadTitle": "CEO"})
        client.organizations.create_unit(org["id"], {"name": "unled", "parentUnitId": root["id"]})
        filled = client.organizations.validate_organization(org["name"])
        require(filled["valid"] and not any(p["severity"] == "Error" for p in filled["problems"]), f"a rooted tree is valid: {filled}")
        require(any(p["code"] == "UnitWithoutLead" and p["severity"] == "Warning" and p.get("unitId") for p in filled["problems"]), "a unit without a lead is a warning")
        require(all(p["code"] in ORGANIZATION_VALIDATION_PROBLEM_CODES for p in filled["problems"]), "problem codes are known")
        _expect_status(404, client.organizations.validate_organization, "org_sdk_missing")
    finally:
        if org is not None:
            client.organizations.delete(org["id"])


def t_organizations():
    # Unit edits change the working tree; publishing a revision makes it live.
    member = client.agents.create({"name": f"sdk-py-{SUFFIX}-org-member", "description": "Python SDK harness org unit lead."})
    org = None
    try:
        org = client.organizations.create({"name": f"sdk-py-org-{SUFFIX}", "mission": "Exercise the Python SDK."})
        require(org["id"].startswith("org_") and org["status"] == "Draft", f"create an organization: {org}")
        granted = client.organizations.update(org["id"], {"name": org["name"], "mission": "Exercise the Python SDK.", "credentialGrants": ["sdk-py-missing-secret"]})
        require(granted["credentialGrants"] == ["sdk-py-missing-secret"] and any(w["code"] == "SecretNotFound" for w in granted.get("warnings") or []),
                f"credential grants round-trip and warn about a missing secret: {granted}")
        kept = client.organizations.update(org["id"], {"name": org["name"], "mission": "Exercise the Python SDK."})
        require(kept["credentialGrants"] == ["sdk-py-missing-secret"], f"an update without credentialGrants keeps them: {kept}")
        root = client.organizations.create_unit(org["id"], {"name": "board", "leadAgentId": state["agent"], "leadTitle": "CEO"})
        require(root["id"].startswith("oun_") and root.get("parentUnitId") is None and root["leadAgentId"] == state["agent"], f"add the root unit: {root}")
        child = client.organizations.create_unit(org["id"], {"name": "engineering", "parentUnitId": root["id"], "leadAgentId": member["name"],
                                                             "leadTitle": "Head of engineering", "budgets": [{"period": "Day", "amountUsd": 5}]})
        require(child["parentUnitId"] == root["id"] and child["leadAgentId"] == member["id"] and len(child["budgets"]) == 1, f"add a child unit with a budget: {child}")
        read = client.organizations.get(org["name"])
        require(read["rootUnitId"] == root["id"] and len(read["units"]) == 2, "read an organization with its units")
        require(len(client.organizations.list_units(org["id"])) == 2, "list units")
        require(client.organizations.get_unit(org["id"], "engineering")["id"] == child["id"], "read a unit by name")
        working = client.organizations.chart(org["id"])
        require(working["source"] == "Working" and len(working["units"]) == 2, f"chart of the working tree: {working.get('source')}")

        first = client.organizations.create_revision(org["id"], "First")
        require(first["state"] == "Draft" and first["number"] == 1, f"draft a revision: {first}")
        published = client.organizations.publish(org["id"], first["id"])
        require(published["state"] == "Published", "publish a revision")
        live = client.organizations.chart(org["id"])
        require(live["source"] == "Live" and live["revisionId"] == first["id"] and any(u["id"] == child["id"] and u.get("parentUnitId") == root["id"] and (u.get("lead") or {}).get("agentId") == member["id"] for u in live["units"]), "chart of the live revision")

        child["description"] = "Builds things."
        client.organizations.update_unit(org["id"], child["id"], child)
        second = client.organizations.create_revision(org["id"], "Second")
        client.organizations.publish(org["id"], second["id"])
        rolled_back = client.organizations.rollback(org["id"], note="Back to the first")
        require(rolled_back.get("rollbackOfRevisionId") == first["id"] and rolled_back["state"] == "Published", f"roll back to the first revision: {rolled_back}")
        revisions = client.organizations.list_revisions(org["id"])
        require(len(revisions) == 3 and revisions[0]["id"] == rolled_back["id"], "list revisions newest first")
        require(len(client.organizations.get_revision(org["id"], first["id"])["units"]) == 2, "read a revision with its snapshot")

        spend = client.organizations.spend(org["id"])
        require(any(e["unitId"] == child["id"] and e["period"] == "Day" and e.get("amountUsd") == 5 and not e["exhausted"] for e in spend), f"spend against the unit budget: {spend}")

        try:
            client.organizations.get("org_sdk_missing")
            require(False, "an unknown organization is not found")
        except GarrisonError as e:
            require(e.status_code == 404, f"status {e.status_code}")

        client.organizations.delete(org["id"])
        org = None
    finally:
        if org is not None:
            client.organizations.delete(org["id"])
        client.agents.delete(member["id"])


def t_change_rules():
    # A rule pre-authorizes classes of executive change below a unit; proposals list an organization's executive drafts.
    org = None
    rule = None
    try:
        org = client.organizations.create({"name": f"sdk-py-rules-{SUFFIX}", "mission": "Exercise Python SDK change rules."})
        root = client.organizations.create_unit(org["id"], {"name": "board", "leadAgentId": state["agent"], "leadTitle": "CEO"})
        first = client.organizations.create_revision(org["id"], "First")
        client.organizations.publish(org["id"], first["id"])

        rule = client.change_rules.create({"organizationId": org["name"], "unitId": "board", "name": "retune-and-wake",
                                           "description": "Prompt and wake tuning below the board.",
                                           "classes": [{"class": "PromptRetune"}, {"class": "WakeTuning"}],
                                           "limits": [{"class": "WakeTuning", "name": "minIntervalSeconds", "minimum": 300}]})
        require(rule["id"].startswith("cru_") and rule["organizationId"] == org["id"] and rule["unitId"] == root["id"] and rule["unitName"] == "board"
                and rule["active"] and len(rule["classes"]) == 2 and len(rule["limits"]) == 1, f"create a change rule: {rule}")
        read = client.change_rules.get(rule["id"])
        require(read["name"] == "retune-and-wake" and read["organizationName"] == org["name"] and read["limits"][0]["minimum"] == 300, f"read a change rule: {read}")
        listed = client.change_rules.list(organization=org["id"], active_only=True)
        require(len(listed["objects"]) == 1 and listed["objects"][0]["id"] == rule["id"], f"list change rules by organization: {listed}")

        read["active"] = False
        read["limits"] = []
        read["classes"] = [{"class": "PromptRetune"}]
        updated = client.change_rules.update(rule["id"], read)
        require(not updated["active"] and len(updated["classes"]) == 1 and len(updated["limits"]) == 0, f"update a change rule: {updated}")

        try:
            client.change_rules.create({"organizationId": org["id"], "unitId": root["id"], "name": "bad", "classes": [{"class": "DeploymentWeight"}],
                                        "limits": [{"class": "DeploymentWeight", "name": "speed", "maximum": 1}]})
            require(False, "an unknown limit is refused")
        except GarrisonError as e:
            require(e.status_code == 400 and e.field_codes.get("limits[0].name") == "UnknownLimit", f"status {e.status_code} fieldCodes {e.field_codes}")

        proposals = client.organizations.list_proposals(org["id"])
        require(len(proposals["objects"]) == 0, f"no proposals yet: {proposals}")
        try:
            client.organizations.get_proposal(org["id"], "sdr_sdk_missing")
            require(False, "an unknown proposal is not found")
        except GarrisonError as e:
            require(e.status_code == 404, f"status {e.status_code}")

        client.change_rules.delete(rule["id"])
        try:
            client.change_rules.get(rule["id"])
            require(False, "a deleted change rule is not found")
        except GarrisonError as e:
            require(e.status_code == 404, f"status {e.status_code}")
        rule = None
    finally:
        if rule is not None:
            client.change_rules.delete(rule["id"])
        if org is not None:
            client.organizations.delete(org["id"])


def t_board():
    # The board reads the organization in one call, directs the CEO through its mandate, and talks to it.
    org = None
    mandate = None
    try:
        mandate = client.mandates.create({"name": f"sdk-py-ceo-{SUFFIX}", "agentId": state["agent"], "deploymentId": state["deployment"],
                                          "currentRevision": {"objective": "Run the SDK organization.", "minIntervalSeconds": 3600, "briefIntervalHours": 24}})
        require(mandate["currentRevision"].get("briefIntervalHours") == 24, f"briefIntervalHours round-trips: {mandate['currentRevision']}")
        org = client.organizations.create({"name": f"sdk-py-board-{SUFFIX}", "mission": "Exercise the Python SDK board."})
        client.organizations.create_unit(org["id"], {"name": "board", "leadAgentId": state["agent"], "leadMandateId": mandate["id"], "leadTitle": "CEO"})
        first = client.organizations.create_revision(org["id"], "First")
        client.organizations.publish(org["id"], first["id"])

        board = client.board.get(org["id"], limit=10)
        require(board["organizationId"] == org["id"] and "chart" in board and len(board["unitHealth"]) == 1 and "killSwitch" in board
                and isinstance(board["escalations"], list) and isinstance(board["proposals"], list) and isinstance(board["freezes"], list), f"read the board: {board}")
        ceo = board.get("ceo") or {}
        require(ceo.get("agentId") == state["agent"] and ceo.get("mandateId") == mandate["id"], f"the board names the CEO: {ceo}")

        directed = client.board.direct(org["name"], "Focus on reliability this week.", change_note="SDK harness direction")
        require(directed["mandateId"] == mandate["id"] and directed["direction"] == "Focus on reliability this week." and directed["source"] == "Board"
                and directed["state"] == "Published", f"give the CEO direction: {directed}")
        try:
            client.board.direct(org["id"], "")
            require(False, "an empty direction is refused")
        except GarrisonError as e:
            require(e.status_code == 400, f"status {e.status_code}")

        try:
            run = client.board.send_message(org["id"], "What is the state of the organization?")
            require(run["id"].startswith("run_") and run.get("conversationId"), f"message the CEO: {run}")
        except GarrisonError as e:
            if e.status_code != 409:
                raise
            print(f"  (board message skipped: {e})")

        conversations = client.board.list_conversations(org["id"])
        require(all(c.get("organizationId") == org["id"] for c in conversations["objects"]), f"list board conversations: {conversations}")
        try:
            client.board.get("org_sdk_missing")
            require(False, "an unknown organization has no board")
        except GarrisonError as e:
            require(e.status_code == 404, f"status {e.status_code}")
    finally:
        if org is not None:
            client.organizations.delete(org["id"])
        if mandate is not None:
            client.mandates.delete(mandate["id"], force=True)


def t_performance():
    # Performance reads, a cascade cancel, a rollback with the ticks option, a scheduled check, and the freeze margin.
    # The organization may have no runs, so only shapes are asserted.
    org = None
    check_set = None
    trigger = None
    try:
        org = client.organizations.create({"name": f"sdk-py-perf-{SUFFIX}", "mission": "Exercise Python SDK performance.", "budgetFreezeMarginPercent": 15})
        require(org.get("budgetFreezeMarginPercent") == 15, f"budgetFreezeMarginPercent round-trips on create: {org}")
        root = client.organizations.create_unit(org["id"], {"name": "board", "leadAgentId": state["agent"], "leadTitle": "CEO"})
        first = client.organizations.create_revision(org["id"], "First")
        client.organizations.publish(org["id"], first["id"])

        perf = client.performance.get(org["id"])
        require(perf["organizationId"] == org["id"] and perf["fromUtc"] and perf["toUtc"] and isinstance(perf["agents"], list)
                and isinstance(perf["checks"], list) and any(u["unitId"] == root["id"] and "metrics" in u for u in perf["units"]),
                f"read performance over the default window: {perf}")
        for a in perf["agents"]:
            m = a["metrics"]
            require(m["runs"] >= 0 and isinstance(m["sampleRunIds"], list) and len(m["sampleRunIds"]) <= 5, f"agent metrics shape: {a}")

        end = datetime.now(timezone.utc)
        windowed = client.performance.get(org["name"], from_utc=end - timedelta(days=1), to_utc=end, unit_id=root["id"])
        require(len(windowed["units"]) >= 1 and windowed["units"][0]["unitId"] == root["id"], f"read performance over an explicit window and unit: {windowed}")
        try:
            client.performance.get(org["id"], from_utc=end - timedelta(days=91), to_utc=end)
            require(False, "a span over 90 days is refused")
        except GarrisonError as e:
            require(e.status_code == 400, f"status {e.status_code}")

        result = client.organizations.cancel_all(org["id"], root["id"], reason="SDK harness cascade cancel")
        require(result["unitId"] == root["id"] and all(result[k] >= 0 for k in ("runsCancelled", "ticksCancelled", "escalationsWithdrawn", "messagesExpired"))
                and len(result["runIds"]) == result["runsCancelled"], f"cancel everything in a unit: {result}")
        try:
            client.organizations.cancel_all(org["id"], "oun_sdk_missing")
            require(False, "cascade cancel of an unknown unit is refused")
        except GarrisonError as e:
            require(e.status_code == 404, f"status {e.status_code}")

        second = client.organizations.create_revision(org["id"], "Second")
        client.organizations.publish(org["id"], second["id"])
        rolled = client.organizations.rollback(org["id"], note="Cancel ticks and go back", active_ticks="Cancel")
        require(rolled["rollbackOfRevisionId"] == first["id"] and rolled["state"] == "Published", f"roll back with activeTicks Cancel: {rolled}")

        current = client.organizations.get(org["id"])
        current["budgetFreezeMarginPercent"] = 0
        updated = client.organizations.update(org["id"], current)
        require(updated.get("budgetFreezeMarginPercent") == 0, f"update the freeze margin: {updated}")
        try:
            current["budgetFreezeMarginPercent"] = 101
            client.organizations.update(org["id"], current)
            require(False, "a margin over 100 is refused")
        except GarrisonError as e:
            require(e.status_code == 400, f"status {e.status_code}")

        check_set = client.eval_sets.create({"name": f"sdk-py-check-{SUFFIX}", "cases": [
            {"name": "first", "inputText": "check alpha", "checks": [{"scorer": "Contains", "argument": "alpha"}]}]})
        check_set = client.eval_sets.approve(check_set["id"])
        try:
            trigger = client.triggers.create({"name": f"sdk-py-check-{SUFFIX}", "type": "Cron", "targetType": "EvalSet", "evalSetId": check_set["id"],
                                              "deploymentId": state["deployment"], "evalRecentInputCount": 5, "cronExpression": "0 6 * * *", "active": False})
            require(trigger["targetType"] == "EvalSet" and trigger["evalSetId"] == check_set["id"] and trigger["evalRecentInputCount"] == 5,
                    f"create a scheduled check: {trigger}")
        except GarrisonError as e:
            # A scheduled check runs as a user; the harness signs in with an access key, so its run-as principal is a credential.
            if e.status_code != 400:
                raise
            print(f"  (scheduled check refused for a credential caller: {e})")
        try:
            client.triggers.create({"name": f"sdk-py-check-bad-{SUFFIX}", "type": "Cron", "targetType": "EvalSet", "evalSetId": check_set["id"],
                                    "cronExpression": "0 6 * * *"})
            require(False, "a check without a deployment is refused")
        except GarrisonError as e:
            require(e.status_code == 400, f"status {e.status_code}")
    finally:
        if trigger is not None:
            client.triggers.delete(trigger["id"])
        if check_set is not None:
            try:
                client.eval_sets.delete(check_set["id"])
            except GarrisonError:
                pass
        if org is not None:
            client.organizations.delete(org["id"])


def t_evaluation():
    # An eval set is versioned and approved by a person, an eval run grades a deployment case by case, a shadow trial
    # copies a deployment's runs to a candidate, and a canary release moves traffic to it in steps.
    agent = None
    deployments = []
    trial = None
    release = None
    try:
        agent = client.agents.create({"name": f"sdk-py-eval-{SUFFIX}", "description": "Python SDK evaluation"})
        base = client.deployments.create({"name": f"sdk-py-eval-{SUFFIX}-base", "agentId": agent["id"], "harnessProfileId": state["fake"]})
        deployments.append(base["id"])
        cand = client.deployments.create({"name": f"sdk-py-eval-{SUFFIX}-cand", "agentId": agent["id"], "harnessProfileId": state["fake"]})
        deployments.append(cand["id"])

        name = f"sdk-py-set-{SUFFIX}"
        eval_set = client.eval_sets.create({"name": name, "description": "Echo checks", "tags": ["sdk"], "cases": [
            {"name": "zero", "inputText": "case-0 alpha", "checks": [{"scorer": "Contains", "argument": "case-0"}]},
            {"name": "one", "inputText": "case-1 beta", "expectedText": "case-1", "checks": [{"scorer": "Contains"}]}]})
        require(eval_set["id"].startswith("evs_") and eval_set["version"] == 1 and eval_set["state"] == "Draft" and eval_set["origin"] == "Human"
                and eval_set["caseCount"] == 2, f"create an eval set: {eval_set}")
        added = client.eval_sets.create_case(eval_set["id"], {"name": "two", "inputText": "case-2 gamma",
                                                              "checks": [{"scorer": "Contains", "argument": "case-2", "weight": 2}]})
        require(added["id"].startswith("evc_") and added["order"] == 2 and added["checks"][0]["weight"] == 2, f"add a case: {added}")
        cases = client.eval_sets.list_cases(eval_set["id"])
        require([c["order"] for c in cases] == [0, 1, 2], f"list cases: {cases}")
        read_case = client.eval_sets.get_case(eval_set["id"], added["id"])
        read_case["name"] = "two-b"
        updated_case = client.eval_sets.update_case(eval_set["id"], added["id"], read_case)
        require(updated_case["name"] == "two-b" and updated_case["id"] == added["id"], f"update a case: {updated_case}")
        updated_set = client.eval_sets.update(eval_set["id"], {"description": "Echo checks, edited", "tags": ["sdk", "echo"]})
        require(updated_set["id"] == eval_set["id"] and updated_set["description"] == "Echo checks, edited" and updated_set["tags"] == ["sdk", "echo"],
                f"update a draft set in place: {updated_set}")
        listed = client.eval_sets.list(latest_only=True, search=name)
        require(len(listed["objects"]) == 1 and listed["objects"][0]["id"] == eval_set["id"], f"list eval sets: {listed}")

        approved = client.eval_sets.approve(eval_set["id"])
        require(approved["state"] == "Approved" and approved["approvedByName"] and approved["caseCount"] == 3, f"approve: {approved}")
        try:
            client.eval_sets.approve(eval_set["id"])
            require(False, "approving twice is refused")
        except GarrisonError as e:
            require(e.status_code == 409 and e.code == "AlreadyApproved", f"status {e.status_code} code {e.code}")
        require(client.eval_sets.get(name)["id"] == eval_set["id"], "read a set by name")

        run = client.eval_runs.create({"setId": name, "targetType": "Deployment", "deploymentId": base["id"], "threshold": 0.5})
        require(run["id"].startswith("evr_") and run["setId"] == eval_set["id"] and run["totalCases"] == 3 and run["threshold"] == 0.5, f"start an eval run: {run}")
        deadline = time.time() + 120
        while run["status"] not in EVAL_RUN_TERMINAL_STATUSES and time.time() < deadline:
            time.sleep(1)
            run = client.eval_runs.get(run["id"])
        require(run["status"] == "Completed" and run["passed"] is True and run["score"] == 1 and run["passedCases"] == 3, f"eval run completes: {run}")
        results = client.eval_runs.results(run["id"])
        require(len(results) == 3 and all(r["passed"] and r["runId"] and f"case-{r['order']}" in (r.get("outputText") or "") and r["checkResults"] for r in results),
                f"eval run results: {results}")
        runs = client.eval_runs.list(set=name)
        require(any(r["id"] == run["id"] for r in runs["objects"]), f"list eval runs by set: {runs}")
        try:
            client.eval_runs.cancel(run["id"], "too late")
            require(False, "cancelling a finished eval run is refused")
        except GarrisonError as e:
            require(e.status_code == 409 and e.code == "EvalRunFinished", f"status {e.status_code} code {e.code}")

        draft = client.eval_sets.delete_case(eval_set["id"], added["id"])
        require(draft["name"] == name and draft["version"] == 2 and draft["state"] == "Draft" and draft["previousVersionId"] == eval_set["id"]
                and draft["caseCount"] == 2, f"removing a case of an approved set makes version 2: {draft}")
        client.eval_sets.delete(draft["id"])
        require(client.eval_sets.get(name)["id"] == eval_set["id"], "the approved version remains after deleting the draft")

        trial = client.shadow_trials.create({"name": f"sdk-py-shadow-{SUFFIX}", "sourceDeploymentId": base["id"], "candidateDeploymentId": cand["name"], "samplePercent": 50})
        require(trial["id"].startswith("shd_") and trial["status"] == "Running" and trial["candidateDeploymentId"] == cand["id"]
                and trial["agentId"] == agent["id"] and trial["samplePercent"] == 50, f"start a shadow trial: {trial}")
        require(client.shadow_trials.get(trial["id"])["name"] == f"sdk-py-shadow-{SUFFIX}", "read a shadow trial")
        trials = client.shadow_trials.list(source=base["id"], status="Running")
        require([t["id"] for t in trials["objects"]] == [trial["id"]], f"list shadow trials: {trials}")
        stopped = client.shadow_trials.stop(trial["id"], "done")
        require(stopped["status"] == "Stopped" and stopped["stopReason"] == "done", f"stop a shadow trial: {stopped}")
        trial = None
        try:
            client.shadow_trials.stop(stopped["id"])
            require(False, "stopping a stopped trial is refused")
        except GarrisonError as e:
            require(e.status_code == 409 and e.code == "ShadowTrialNotRunning", f"status {e.status_code} code {e.code}")

        release = client.canary_releases.create({"agentId": agent["name"], "candidateDeploymentId": cand["id"], "baselineDeploymentId": base["id"], "maxErrorRatePercent": 10,
                                                 "steps": [{"weightPercent": 25, "minimumRuns": 1000, "minimumMinutes": 60},
                                                           {"weightPercent": 100, "minimumRuns": 1000, "minimumMinutes": 60}]})
        require(release["id"].startswith("cnr_") and release["status"] == "Running" and release["currentStepIndex"] == 0 and len(release["steps"]) == 2
                and release["baselineInitialWeight"] == 100 and release["candidateInitialWeight"] == 100, f"start a canary release: {release}")
        require(client.deployments.get(cand["id"])["weight"] < client.deployments.get(base["id"])["weight"], "the candidate gets the smaller weight")
        require(client.canary_releases.get(release["id"])["agentId"] == agent["id"], "read a canary release")
        releases = client.canary_releases.list(agent=agent["id"], status="Running")
        require([r["id"] for r in releases["objects"]] == [release["id"]], f"list canary releases: {releases}")
        try:
            client.canary_releases.create({"agentId": agent["id"], "candidateDeploymentId": cand["id"], "baselineDeploymentId": base["id"], "steps": [{"weightPercent": 50}]})
            require(False, "a last step below 100 is refused")
        except GarrisonError as e:
            require(e.status_code == 400 and e.field_codes.get("steps[0].weightPercent") == "LastStepNotFull", f"status {e.status_code} fieldCodes {e.field_codes}")
        aborted = client.canary_releases.abort(release["id"], "sdk test")
        require(aborted["status"] == "Aborted" and aborted["rollbackReason"] == "sdk test", f"abort a canary release: {aborted}")
        release = None
        require(client.deployments.get(cand["id"])["weight"] == 100 and client.deployments.get(base["id"])["weight"] == 100, "weights restored after abort")
    finally:
        if trial is not None:
            client.shadow_trials.stop(trial["id"])
        if release is not None:
            client.canary_releases.abort(release["id"])
        for d in deployments:
            client.deployments.delete(d)
        if agent is not None:
            client.agents.delete(agent["id"])


def t_reports():
    # People file reports with an idempotency key; agents file through garrison_file_report.
    key = "sdk-" + uuid.uuid4().hex
    request = {"agent": state["agent"], "title": "SDK status", "kind": "Status", "health": "Healthy", "idempotencyKey": key,
               "metrics": [{"name": "sdk_checks", "value": 3, "unit": "count"}]}
    filed = client.reports.file(request)
    again = client.reports.file(request)
    require(filed["id"].startswith("rpt_") and again["id"] == filed["id"] and filed.get("authorAgentId") == state["agent"], f"file once per idempotency key: {filed}")
    page = client.reports.list(author=state["agent"], health="Healthy", max_results=10)
    require(any(r["id"] == filed["id"] for r in page["objects"]), "list reports by author and health")
    read = client.reports.get(filed["id"])
    require(len(read["metrics"]) == 1 and read["metrics"][0]["name"] == "sdk_checks", f"read a report: {read}")
    series = client.reports.metric_series(author=state["agent"], name="sdk_checks")
    require(any(p["reportId"] == filed["id"] and p["value"] == 3 for p in series), f"metric series: {series}")
    try:
        client.reports.get("rpt_sdk_missing")
        require(False, "an unknown report is not found")
    except GarrisonError as e:
        require(e.status_code == 404, f"status {e.status_code}")


def t_notifications():
    try:
        client.notification_endpoints.create({"name": f"sdk-py-local-{SUFFIX}", "url": "http://127.0.0.1:9/x", "events": ["RunFailed"]})
        raise AssertionError("loopback URL accepted")
    except GarrisonError as e:
        codes = (e.error or {}).get("fieldCodes") or {}
        require(e.status_code == 400 and codes.get("url") == "DestinationBlocked", f"loopback refused: {e} {codes}")
    endpoint = client.notification_endpoints.create({"name": f"sdk-py-notify-{SUFFIX}", "url": "https://example.invalid/hook",
                                                     "events": ["RunSucceeded", "RunFailed"]})
    try:
        require(endpoint["id"].startswith("nep_") and endpoint.get("signingSecret") and len(endpoint["events"]) == 2, "endpoint create")
        read = client.notification_endpoints.get(endpoint["name"])
        require("signingSecret" not in read and read.get("signingSecretLast4"), "get hides the secret")
        test = client.notification_endpoints.test(endpoint["id"])
        require(test["event"] == "Test" and test["attempts"] == 1 and test["status"] in ("Pending", "Failed"), f"test delivery {test}")
        require(any(d["id"] == test["id"] for d in client.notification_endpoints.list_deliveries(endpoint["id"])["objects"]), "delivery log")
        one = client.notification_endpoints.get_delivery(endpoint["id"], test["id"])
        require(isinstance(one["payload"], dict) and one["payload"].get("event") == "Test", f"delivery payload {one['payload']}")
        read["active"] = False
        require(not client.notification_endpoints.update(endpoint["id"], read)["active"], "endpoint update")
    finally:
        client.notification_endpoints.delete(endpoint["id"])


def t_effect_operations():
    usage = client.runs.database_usage(state["run"])
    require(any(row["statements"] > 0 for row in usage) and all(row["runId"] == state["run"] and row["tenantId"] == state["tenant"] for row in usage), "per-run database attribution")
    placement = client.runs.placement(state["run"])
    require(placement["runId"] == state["run"] and "RunNotQueued" in placement["reasons"] and not placement["eligible"], "terminal placement diagnostic")
    operations = client.runs.operations(state["run"])
    require(isinstance(operations, list) and all(op["tenantId"] == state["tenant"] for op in operations), "journal metadata")
    try:
        client.runs.operations("run_missing_sdk")
        raise AssertionError("unknown journal accepted")
    except GarrisonError as error:
        require(error.status_code == 404, "unknown journal must be 404")


def t_control_plane_contracts():
    administrator = GarrisonClient(BASE)
    administrator.use_admin_api_key(os.getenv("GARRISON_SDK_ADMIN_API_KEY", "garrisonadmin"), state["tenant"])
    scratch = administrator.tenants.create({"name": f"sdk-py-weight-{SUFFIX}", "schedulingWeight": 7})
    try:
        require(scratch["schedulingWeight"] == 7, "tenant weight create")
        require(administrator.tenants.update(scratch["id"], {"schedulingWeight": 3})["schedulingWeight"] == 3, "tenant weight update")
    finally:
        administrator.tenants.delete(scratch["id"])
    rotated = administrator.settings.rotate_master_key()
    require(rotated["keyVersion"] >= 1 and rotated["failed"] == 0 and rotated["conflicts"] == 0, "rotation pass")
    repeated = administrator.settings.rotate_master_key()
    require(repeated["rotated"] == 0 and repeated["failed"] == 0, "rotation idempotence")
    broker_metadata = client.secrets.create({"name": f"sdk-py-broker-{SUFFIX}", "kind": "LeaseBroker", "brokerResource": "tenant-scoped-fixture", "brokerAudience": "fixture"})
    try:
        read = client.secrets.get(broker_metadata["id"])
        require(read["brokerResource"] == "tenant-scoped-fixture" and read["brokerAudience"] == "fixture" and not read.get("valueEncrypted"), "provider metadata round trip")
        try:
            client.secrets.set_value(read["id"], "forbidden-static-value")
            raise AssertionError("broker static value accepted")
        except GarrisonError as error:
            require(error.status_code == 400, "broker static values must be rejected")
        try:
            client.secrets.reveal(read["id"])
            raise AssertionError("broker secret revealed")
        except GarrisonError as error:
            require(error.status_code == 409 and (error.error or {}).get("code") == "NotRevealable", "broker reveal must be 409 NotRevealable")
    finally:
        client.secrets.delete(broker_metadata["id"])
    revealable = client.secrets.create({"name": f"sdk-py-reveal-{SUFFIX}", "kind": "GenericEnv", "value": f"sdk-py-reveal-one-{SUFFIX}"})
    try:
        first = client.secrets.reveal(revealable["id"])
        require(first["id"] == revealable["id"] and first["name"] == revealable["name"] and first["kind"] == "GenericEnv"
                and first["value"] == f"sdk-py-reveal-one-{SUFFIX}", "reveal returns the created value")
        client.secrets.rotate(revealable["id"], f"sdk-py-reveal-two-{SUFFIX}")
        second = client.secrets.reveal(revealable["id"])
        require(second["value"] == f"sdk-py-reveal-two-{SUFFIX}" and second["valueLast4"] == second["value"][-4:] and second["revealedUtc"], "reveal returns the rotated value")
        try:
            client.secrets.reveal("sec_missing_sdk_py")
            raise AssertionError("unknown secret revealed")
        except GarrisonError as error:
            require(error.status_code == 404, "unknown secret reveal must be 404")
    finally:
        client.secrets.delete(revealable["id"])
    pinned = client.harness_profiles.create({"name": f"sdk-py-session-{SUFFIX}", "harnessType": "Generic", "executable": "garrison-fake-harness", "sessionFormat": "sdk-fixture-v1"})
    try:
        require(client.harness_profiles.get(pinned["id"])["sessionFormat"] == "sdk-fixture-v1", "session format round trip")
    finally:
        client.harness_profiles.delete(pinned["id"])
    remote = client.agents.create({"name": f"sdk-py-remote-{SUFFIX}", "kind": "Remote", "remoteProtocol": "A2A", "remoteEndpointUrl": "http://127.0.0.1:9/a2a"})
    try:
        try:
            client.agents.invoke(remote["id"], "fixture", deployment_id=state["deployment"])
            raise AssertionError("remote deployment override accepted")
        except GarrisonError as error:
            require(error.status_code == 409 and error.error["code"] == "RemoteDeploymentUnsupported", "remote admission")
    finally:
        client.agents.delete(remote["id"])
    require(client.deployments.get(state["deployment"])["suspensionEnabled"] is False, "suspension defaults to opt out")


def t_revisions_promotion():
    agent = client.agents.create({"name": f"sdk-py-{SUFFIX}-studio", "description": "Python SDK harness revision agent."})
    dev = client.deployments.create({"name": f"sdk-py-{SUFFIX}-studio-dev", "agentId": agent["id"], "harnessProfileId": state["fake"]})
    staging = client.deployments.create({"name": f"sdk-py-{SUFFIX}-studio-staging", "agentId": agent["id"],
                                         "harnessProfileId": state["fake"], "environment": "staging"})
    try:
        require(dev.get("environment") == "dev", f"dev deployment environment {dev.get('environment')!r}")
        require(dev.get("agentRevisionId") is None, "dev deployment should be unpinned")
        require(staging.get("agentRevisionId") is None, "staging deployment should start unpinned")
        draft = client.agents.save_draft(agent["id"], {"description": "Changed by the Python SDK harness."})
        require(draft["state"] == "Draft", f"draft state {draft['state']}")
        require(client.agents.get(agent["id"]).get("draftRevisionId") == draft["id"], "agent draftRevisionId not set")
        published = client.agents.publish_revision(agent["id"], draft["id"], change_note="sdk harness")
        require(published["state"] == "Published", f"published state {published['state']}")
        require(client.agents.get(agent["id"]).get("latestPublishedRevisionId") == published["id"], "latestPublishedRevisionId not set")
        listed = client.agents.revisions(agent["id"])["objects"]
        require(any(r["id"] == published["id"] for r in listed), "published revision not listed")
        require(client.agents.get_revision(agent["id"], published["number"])["id"] == published["id"], "read by number failed")
        promotion = client.promotions.promote(agent["id"], "dev")
        require(promotion["kind"] == "Promote" and promotion["targetEnvironment"] == "staging", f"promotion {promotion}")
        pinned = client.deployments.get(staging["id"]).get("agentRevisionId")
        require(pinned == published["id"], f"staging pinned to {pinned!r}, expected {published['id']}")
        require(client.promotions.get(promotion["id"])["id"] == promotion["id"], "promotion read failed")
        require(any(p["id"] == promotion["id"] for p in client.promotions.list(agent_id=agent["id"])["objects"]), "promotion not listed")
        rollback = client.promotions.rollback(promotion["id"], note="sdk harness rollback")
        require(rollback["kind"] == "Rollback", f"rollback kind {rollback['kind']}")
        restored = client.deployments.get(staging["id"]).get("agentRevisionId")
        require(restored is None, f"staging pin after rollback {restored!r}")
        envs = client.environments.get()
        names = [e["name"] for e in sorted(envs["environments"], key=lambda e: e["position"])]
        require(envs["isDefault"] is True and names == ["dev", "staging", "prod"], f"environments {envs}")
    finally:
        client.deployments.delete(staging["id"])
        client.deployments.delete(dev["id"])
        client.agents.delete(agent["id"])


def t_file_spaces():
    # The conversation cases delete their conversation, so this case starts its own.
    started = client.agents.invoke(state["agent"], "File space turn from the Python SDK", wait=True, wait_seconds=90,
                                   deployment_id=state["conversation_deployment"], start_conversation=True)
    cid = started.get("conversationId") or ""
    require(cid.startswith("cnv_"), f"conversationId {cid}")
    text = "# Notes\n\nWritten by the Python SDK harness.\n"
    first = client.file_spaces.write("conversations", cid, "notes/a.md", text, base_version=0, media_type="text/markdown")
    require(first["version"] == 1 and not first["conflict"] and first["path"] == "notes/a.md", f"first write {first}")
    second = client.file_spaces.write("conversations", cid, "notes/a.md", "conflicting edit\n", base_version=0)
    require(second["conflict"] and second["path"] != "notes/a.md", f"stale write {second}")
    listing = client.file_spaces.list("conversations", cid)
    paths = [f["path"] for f in listing.get("files") or []]
    require("notes/a.md" in paths and second["path"] in paths, f"listing {paths}")
    require(listing.get("fileSpaceId"), "listing fileSpaceId")
    require(any(v["number"] == 1 for v in client.file_spaces.versions("conversations", cid, "notes/a.md")), "version 1 not listed")
    content = client.file_spaces.read("conversations", cid, "notes/a.md")
    require(content == text.encode("utf-8"), "content differs")
    link = client.file_spaces.download_url("conversations", cid, "notes/a.md", version=1)
    fetched = requests.get(link["url"], timeout=30)
    require(fetched.status_code == 200 and fetched.content == content, f"download url status {fetched.status_code}")
    client.file_spaces.delete("conversations", cid, second["path"])
    after = [f["path"] for f in client.file_spaces.list("conversations", cid).get("files") or []]
    require(second["path"] not in after, "conflict file not deleted")
    turns = client.conversations.list_runs(cid)["objects"]
    require(turns, "no conversation turns")
    run = client.runs.get(turns[0]["id"])
    require(run.get("fileSpaceId"), f"run fileSpaceId {run.get('fileSpaceId')}")
    by_run = [f["path"] for f in client.file_spaces.list("runs", run["id"]).get("files") or []]
    require("notes/a.md" in by_run, f"run listing {by_run}")


def t_agent_assets():
    asset = client.agent_assets.create({"name": f"sdk-py-{SUFFIX}-asset", "kind": "Skill", "description": "Python SDK harness asset."})
    agent = None
    try:
        require(asset["kind"] == "Skill" and asset.get("currentVersion", 0) == 0, f"asset {asset}")
        content = b"# SDK skill\n\nCreated by the Python SDK harness.\n"
        files = [{"path": "SKILL.md", "content": content, "mediaType": "text/markdown"}]
        first = client.agent_assets.upload(asset["id"], files, change_note="sdk harness")
        require(first["number"] == 1, f"first version {first['number']}")
        skill = next((f for f in first["files"] if f["path"] == "SKILL.md"), None)
        require(skill is not None and skill["sha256"].lower() == hashlib.sha256(content).hexdigest(), f"sha256 {skill}")
        again = client.agent_assets.upload(asset["id"], files, change_note="sdk harness")
        require(again["number"] == 1, f"identical upload returned version {again['number']}")
        require(client.agent_assets.download_file(asset["id"], 1, "SKILL.md") == content, "downloaded bytes differ")
        require(any(v["number"] == 1 for v in client.agent_assets.versions(asset["id"])), "version not listed")
        require(client.agent_assets.get_version(asset["id"], 1)["number"] == 1, "get version failed")
        require(client.agent_assets.get(asset["id"])["currentVersion"] == 1, "currentVersion not 1")
        listed = client.agent_assets.list(kind="Skill", search=asset["name"])["objects"]
        require(any(a["id"] == asset["id"] for a in listed), "asset not listed")
        agent = client.agents.create({"name": f"sdk-py-{SUFFIX}-asset-agent", "description": "Python SDK harness asset agent."})
        draft = client.agents.save_draft(agent["id"], {"description": "Pins an asset.", "assetPins": [{"assetId": asset["id"]}]})
        published = client.agents.publish_revision(agent["id"], draft["id"], change_note="sdk harness")
        require(any(p["assetId"] == asset["id"] for p in published.get("assetPins") or []), f"assetPins {published.get('assetPins')}")
        in_use = False
        try:
            client.agent_assets.delete(asset["id"])
        except GarrisonError as e:
            in_use = e.status_code == 409 and e.code == "AssetInUse"
        require(in_use, "deleting a pinned asset should fail with 409 AssetInUse")
    finally:
        if agent is not None:
            client.agents.delete(agent["id"])
        client.agent_assets.delete(asset["id"])


def t_capabilities():
    catalog = client.capabilities.list()
    require(catalog.get("totalRecords") == len(catalog["objects"]), f"totalRecords {catalog.get('totalRecords')}")
    mine = next((d for d in catalog["objects"] if d["kind"] == "Agent" and d.get("sourceAgentId") == state["agent"]), None)
    require(mine is not None, "test agent has no Agent descriptor")
    require(mine["origin"] == "Derived" and mine.get("sourceRevisionId") and mine["id"].startswith("cap_"), f"agent descriptor {mine}")
    require(all(d["kind"] == "Agent" for d in client.capabilities.list(kind="Agent")["objects"]), "kind filter")
    name = f"sdk-py-{SUFFIX}-cap"
    tag = f"sdk-py-{SUFFIX}-tag"
    schema = {"type": "object", "properties": {"text": {"type": "string"}}, "required": ["text"]}
    created = client.capabilities.create({"name": name, "kind": "McpTool", "summary": "Manual descriptor from the Python SDK harness.",
                                          "inputSchema": schema, "tags": [tag],
                                          "requirements": [{"key": "garrison.io/sdk-fixture", "value": "true"}]})
    try:
        require(created["origin"] == "Manual" and created["sourceKey"] == "manual:" + created["id"], f"manual descriptor {created}")
        require(tag in created["tags"] and any(r["key"] == "garrison.io/sdk-fixture" for r in created["requirements"]), "tags and requirements")
        require(created.get("inputSchema") == schema, f"inputSchema round trip {created.get('inputSchema')}")
        require(client.capabilities.get(created["id"])["name"] == name, "read by id")
        require(client.capabilities.get(name)["id"] == created["id"], "read by name")
        tagged = client.capabilities.list(tag=tag)["objects"]
        require(len(tagged) == 1 and tagged[0]["id"] == created["id"], f"tag filter returned {len(tagged)}")
        bad_code = None
        try:
            client.capabilities.create({"name": name + "-bad", "kind": "McpTool", "inputSchema": [1, 2]})
        except GarrisonError as e:
            bad_code = e.code if e.status_code == 400 else f"{e.status_code} {e.code}"
        require(bad_code == "InvalidJsonSchema", f"invalid schema code {bad_code}")
        duplicate_code = None
        try:
            client.capabilities.create({"name": name, "kind": "McpTool"})
        except GarrisonError as e:
            duplicate_code = e.code if e.status_code == 409 else f"{e.status_code} {e.code}"
        require(duplicate_code == "NameConflict", f"duplicate name code {duplicate_code}")
        updated = client.capabilities.update(created["id"], {**created, "summary": "Updated by the Python SDK harness."})
        require(updated["summary"] == "Updated by the Python SDK harness." and tag in updated["tags"], f"update {updated}")
        refreshed = client.capabilities.refresh()
        require(all(isinstance(refreshed.get(k), int) for k in ("agents", "harnessBuiltIns", "hints")), f"refresh {refreshed}")
        require(isinstance(refreshed.get("mcpServers"), list) and all(s.get("mcpServerId") for s in refreshed["mcpServers"]), "refresh servers")
    finally:
        client.capabilities.delete(created["id"])
    missing = None
    try:
        client.capabilities.get(created["id"])
    except GarrisonError as e:
        missing = e.status_code
    require(missing == 404, f"deleted descriptor read returned {missing}")


def t_fan_out_groups():
    groups = client.fan_out_groups.list_by_run(state["run"])
    require(groups == [], f"expected no fan-out groups, got {len(groups)}")
    _expect_status(404, client.fan_out_groups.get, "fog_missing")
    _expect_status(404, client.fan_out_groups.cancel, "fog_missing")


def t_apps():
    name = f"sdk-py-app-{SUFFIX}"
    app = client.apps.create({"name": name, "description": "Python SDK harness app.", "entryAgentId": state["agent"],
                              "members": [{"agentId": state["agent"], "role": "Talks to people"}],
                              "authMode": "Anonymous", "anonymousEnabled": True})
    try:
        require(app["id"].startswith("app_"), f"app id {app['id']}")
        require(app["slug"] == name, f"slug {app['slug']!r} should default to the name")
        by_name = client.apps.get(name)
        require(by_name["id"] == app["id"] and by_name["authMode"] == "Anonymous" and by_name["anonymousEnabled"] is True, f"read by name {by_name}")
        require([m["agentId"] for m in by_name["members"]] == [state["agent"]], f"members {by_name['members']}")
        plan = client.apps.delegation(app["id"])
        require(plan["appId"] == app["id"] and len(plan["members"]) == 1, f"delegation plan {plan}")
        draft = client.apps.create_revision(app["id"], change_note="sdk harness")
        require(draft["state"] == "Draft" and len(draft["members"]) == 1, f"app revision {draft}")
        published = client.apps.publish_revision(app["id"], draft["number"])
        require(published["state"] == "Published" and published["id"] == draft["id"], f"published {published}")
        require(client.apps.get_revision(app["id"], published["id"])["number"] == published["number"], "revision read failed")
        require(any(r["id"] == published["id"] for r in client.apps.revisions(app["id"])), "published revision not listed")
        require(client.apps.get(app["id"]).get("latestPublishedRevisionId") == published["id"], "latestPublishedRevisionId not set")
    finally:
        client.apps.delete(app["id"])


def t_studio_drafts():
    agent_name = f"sdk-py-studio-{SUFFIX}"
    draft_agent = f"sdk-py-draft-{SUFFIX}"
    app_name = f"sdk-py-studio-app-{SUFFIX}"
    live = client.agents.create({"name": agent_name, "description": "Python SDK harness studio agent."})
    draft = None
    try:
        draft = client.studio_drafts.create(title=f"sdk py studio {SUFFIX}")
        require(draft["id"].startswith("sdr_") and draft["status"] == "Open", f"draft {draft}")
        document = (f"apiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: {draft_agent}\n  description: x\n"
                    "spec:\n  displayName: x\n")
        updated = client.studio_drafts.put_item(draft["id"], "Agent", draft_agent, draft["version"], document)
        require(updated["version"] > draft["version"] and len(updated["items"]) == 1, f"put item {updated}")
        try:
            client.studio_drafts.put_item(draft["id"], "Agent", draft_agent, draft["version"], document)
            raise AssertionError("expected 409 for a stale version")
        except GarrisonError as e:
            require(e.status_code == 409 and e.code == "DraftVersionConflict", f"stale put {e.status_code} {e.code}")
        graph = client.studio_drafts.graph_operation(draft["id"], version=updated["version"], operation="AddMember",
                                                     app=app_name, agent=agent_name)
        require(graph["version"] > updated["version"], f"graph version {graph['version']}")
        require(any(n["kind"] == "AgenticApp" and n["name"] == app_name for n in graph["nodes"]), f"app node {graph['nodes']}")
        require(any(n["kind"] == "Agent" and n["name"] == agent_name and app_name in n["entryOf"] for n in graph["nodes"]), f"agent node {graph['nodes']}")
        read_graph = client.studio_drafts.graph(draft["id"])
        require(read_graph["version"] == graph["version"] and len(read_graph["nodes"]) == len(graph["nodes"]), "graph read")
        for diff in (client.studio_drafts.diff(draft["id"]), client.studio_drafts.validate(draft["id"])):
            require(diff["valid"] is True and len(diff["items"]) == 2 and all(i["change"] == "Create" for i in diff["items"]), f"diff {diff}")
        approval = client.studio_drafts.request_apply(draft["id"], graph["version"])
        require(approval["kind"] == "DraftApply" and approval.get("draftId") == draft["id"] and approval["status"] == "Pending", f"approval {approval}")
        client.approvals.decide(approval["id"], "Allow")
        applied = client.studio_drafts.get(draft["id"])
        require(applied["status"] == "Applied", f"draft status {applied['status']}")
        require(client.apps.get(app_name)["name"] == app_name, "applied app missing")
        require(any(d["id"] == draft["id"] for d in client.studio_drafts.list(mine=True)["objects"]), "draft not listed as mine")
    finally:
        if draft is not None:
            try:
                client.studio_drafts.delete(draft["id"])
            except GarrisonError:
                pass
        for delete, name in ((client.apps.delete, app_name), (client.agents.delete, draft_agent)):
            try:
                delete(name)
            except GarrisonError as e:
                if e.status_code != 404:
                    raise
        client.agents.delete(live["id"])


def t_studio_graph_preview():
    writer = f"sdk-py-preview-writer-{SUFFIX}"
    editor = f"sdk-py-preview-editor-{SUFFIX}"
    pipeline = f"sdk-py-preview-pipe-{SUFFIX}"
    manifest = (f"apiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: {writer}\n  description: x\nspec:\n  displayName: x\n"
                f"---\napiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: {editor}\n  description: x\nspec:\n  displayName: x\n"
                f"---\napiVersion: garrison/v1\nkind: Pipeline\nmetadata:\n  name: {pipeline}\nspec:\n  stages:\n"
                f"    - name: first\n      agent: {writer}\n    - name: second\n      agent: {editor}\n      requiresReview: true\n")
    preview = client.studio_drafts.preview_graph(manifest)
    require(preview["draftId"] == "" and preview["version"] == 0 and preview["nodes"]
            and all(n["inDraft"] for n in preview["nodes"]), f"preview {preview}")
    require(any(n["kind"] == "Pipeline" and n["key"] == f"Pipeline/{pipeline}" for n in preview["nodes"]), f"pipeline node {preview['nodes']}")
    stages = {e.get("index"): e for e in preview["edges"] if e.get("kind") == "Stage"}
    first, second = stages.get(1), stages.get(2)
    require(first is not None and first["from"] == pipeline and first["to"] == writer and first.get("pipeline") == pipeline
            and first["depth"] == 0 and first["fanOut"] is False, f"stage 1 edge {first}")
    require(second is not None and second["from"] == writer and second["to"] == editor and second.get("requiresReview") is True,
            f"stage 2 edge {second}")
    try:
        client.studio_drafts.preview_graph("apiVersion: garrison/v1\nkind: Secret\nmetadata:\n  name: sdk-py-preview-secret\nspec:\n  value: x\n")
        raise AssertionError("expected 400 for a Secret document")
    except GarrisonError as e:
        require(e.status_code == 400 and e.field_codes.get("manifest") == "SecretsNotAllowed", f"status {e.status_code} fieldCodes {e.field_codes}")
    seeded = client.studio_drafts.create(title=f"sdk py seeded {SUFFIX}", manifest=manifest)
    try:
        require(len(seeded["items"]) == 3 and seeded["status"] == "Open", f"seeded {seeded}")
        graph = client.studio_drafts.graph(seeded["id"])
        require(sum(1 for e in graph["edges"] if e.get("kind") == "Stage") == 2, f"seeded edges {graph['edges']}")
    finally:
        try:
            client.studio_drafts.delete(seeded["id"])
        except GarrisonError:
            pass


def t_architect_prompts():
    prompts = client.studio_drafts.list_architect_prompts()["objects"]
    require(prompts and prompts[0]["name"] == "builtin/agent-architect" and prompts[0]["isBuiltIn"] is True, f"architect prompts {prompts[:1]}")
    clone = client.prompt_templates.clone(prompts[0]["id"], f"sdk-py-architect-{SUFFIX}")
    deployment = None
    try:
        architect = client.agents.get("agent-architect")
        deployment = client.deployments.create({"name": f"sdk-py-architect-{SUFFIX}", "agentId": architect["id"],
                                                "harnessProfileId": "hrn_builtin_fake", "architectPromptTemplateId": clone["id"]})
        require(deployment.get("managementAccess") == "Drafts", f"managementAccess {deployment.get('managementAccess')}")
        selection = client.studio_drafts.get_architect_prompt(deployment["id"])
        require(selection["architectPromptTemplateId"] == clone["id"], f"selection {selection}")
        changed = client.studio_drafts.set_architect_prompt(deployment["id"], "builtin/agent-architect")
        require(changed["architectPromptName"] == "builtin/agent-architect", f"changed {changed}")
        client.prompt_templates.reset(clone["id"])
    finally:
        if deployment is not None:
            client.deployments.delete(deployment["id"])
        client.prompt_templates.delete(clone["id"])


def t_architects():
    name = f"sdk-py-arch-{SUFFIX}"
    renamed = name + "-renamed"
    architect_id = None
    credential = client.secrets.create({"name": f"sdk-py-arch-cred-{SUFFIX}", "kind": "AnthropicApiKey", "value": f"sk-ant-fake-{SUFFIX}"})
    try:
        created = client.studio_drafts.create_architect({"name": name, "description": "SDK harness architect",
                                                         "harnessProfileId": "hrn_builtin_fake",
                                                         "credentialSecretId": credential["name"]})
        architect_id = created["id"]
        require(created.get("credentialSecretId") == credential["id"] and created.get("credentialSecretName") == credential["name"],
                f"created credential {created}")
        require(created["name"] == name and created["harnessProfileId"] == "hrn_builtin_fake" and created["active"] is True
                and created.get("agentName") == "agent-architect", f"created {created}")
        require(created["architectPromptName"] == "builtin/agent-architect" and created.get("architectPromptVersion") is None, f"created prompt {created}")
        page = client.studio_drafts.list_architects(max_results=1, search=name)
        require(len(page["objects"]) == 1 and page["objects"][0]["id"] == architect_id and page["totalRecords"] == 1
                and page["maxResults"] == 1, f"list page {page}")
        require(client.studio_drafts.get_architect(architect_id)["name"] == name, "get by id")
        require(client.studio_drafts.get_architect(name)["id"] == architect_id, "get by name")
        updated = client.studio_drafts.update_architect(architect_id, {"name": renamed, "harnessProfileId": "hrn_builtin_fake",
                                                                        "model": "fake-model", "active": False,
                                                                        "architectPromptTemplateId": "builtin/agent-architect-guided"})
        require(updated["id"] == architect_id and updated["name"] == renamed and updated.get("model") == "fake-model"
                and updated["active"] is False, f"updated {updated}")
        require(updated["architectPromptName"] == "builtin/agent-architect-guided", f"updated prompt {updated}")
        unbound = client.studio_drafts.update_architect(architect_id, {"name": renamed, "harnessProfileId": "hrn_builtin_fake",
                                                                        "active": False, "credentialSecretId": ""})
        require(unbound.get("credentialSecretId") is None and unbound.get("credentialSecretName") is None, f"unbound credential {unbound}")
        first = client.studio_drafts.list_architect_prompts(max_results=1)
        require(len(first["objects"]) == 1 and first["objects"][0]["name"] == "builtin/agent-architect" and first["totalRecords"] >= 2
                and first["endOfResults"] is False, f"prompt page 1 {first}")
        second = client.studio_drafts.list_architect_prompts(max_results=1, skip=1)
        require(len(second["objects"]) == 1 and second["objects"][0]["name"] == "builtin/agent-architect-guided"
                and architect_id in second["objects"][0]["deployments"], f"prompt page 2 {second}")
        client.studio_drafts.delete_architect(architect_id)
        architect_id = None
        try:
            client.studio_drafts.get_architect(created["id"])
            raise AssertionError("a deleted architect was read")
        except GarrisonError as e:
            require(e.status_code == 404, f"read after delete {e.status_code}")
    finally:
        if architect_id is not None:
            try:
                client.studio_drafts.delete_architect(architect_id)
            except GarrisonError as e:
                if e.status_code != 404:
                    raise
        client.secrets.delete(credential["id"])


def t_app_gateway():
    bundle_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "examples", "agentic-apps", "support-triage", "support-triage.yaml")
    with open(bundle_path, encoding="utf-8") as handle:
        applied = client.manifests.apply(handle.read())
    require(applied["failedCount"] == 0, f"bundle apply {applied}")
    app = client.apps.get("support-triage")
    gateway = client.app_gateway(app["slug"])
    info = gateway.info()
    require(info["slug"] == app["slug"] and info["authMode"] == "Anonymous" and info["anonymousAllowed"] is True, f"info {info}")
    require(app.get("paletteId") == "ocean" and len(app.get("starterPrompts", [])) == 3 and app.get("darkPrimaryColor") == "#38BDF8" and app.get("cornerStyle") == "Rounded" and app.get("showPoweredBy") is True, f"app appearance {app}")
    require(info.get("paletteId") == "ocean" and len(info.get("starterPrompts", [])) == 3 and info.get("darkFilesColor") == "#072A40" and info.get("welcomeTitle") == "How can we help?"
            and info.get("agentDisplayName") == "Support" and info.get("themeDefault") == "System" and info.get("density") == "Comfortable" and info.get("allowThemeSwitch") is True and info.get("agentAvatarUrl") is None, f"info appearance {info}")
    require(gateway.logo_url().endswith(f"/v1.0/apps/{app['slug']}/logo"), gateway.logo_url())
    try:
        gateway.logo()
        raise AssertionError("an app without a logo served one")
    except GarrisonError as e:
        require(e.status_code == 404, f"logo status {e.status_code}")
    session = gateway.start_session()
    require(session["anonymous"] is True and session["token"].startswith("gas_") and gateway.token == session["token"], f"session {session}")
    started = gateway.start_conversation("My invoice was charged twice.")
    conversation_id, run_id = started["conversationId"], started["turn"]["runId"]
    events = [item["event"] for item in gateway.stream_turn(conversation_id, run_id)]
    require(events and events[-1] == "turn.completed", f"turn stream {events}")
    turn = gateway.wait_for_turn(conversation_id, run_id)
    require(turn["status"] == "Succeeded" and turn.get("answer"), f"turn {turn}")
    view = gateway.conversation(conversation_id)
    require(view["id"] == conversation_id and len(view["turns"]) == 1, f"conversation {view}")
    require(any(c["id"] == conversation_id for c in gateway.conversations()), "conversation not listed")
    require("files" in gateway.files(conversation_id), "file listing")
    stream = gateway.stream_files(conversation_id)
    first = next(stream)
    stream.close()
    require(first["conversationId"] == conversation_id and isinstance(first["changed"], list), f"files.changed {first}")
    gateway.end_session()
    require(gateway.token is None, "end_session kept the token")
    try:
        gateway.conversations()
        raise AssertionError("conversations without a session succeeded")
    except GarrisonError as e:
        require(e.status_code == 401, f"status without a session {e.status_code}")


def t_playground():
    agent = client.agents.create({"name": f"sdk-py-playground-{SUFFIX}", "description": "Python SDK harness playground agent."})
    dev = None
    try:
        dev = client.deployments.create({"name": f"sdk-py-playground-{SUFFIX}", "agentId": agent["id"],
                                         "harnessProfileId": "hrn_builtin_fake", "environment": "dev"})
        draft = client.agents.save_draft(agent["id"], {"description": f"Python SDK playground draft {SUFFIX}"})
        require(draft["state"] == "Draft", f"draft state {draft['state']}")
        run = client.agents.playground_invoke(agent["name"], "Hello from the Python SDK playground",
                                              agent_revision_id=draft["id"], wait=True, wait_seconds=60)
        require(run["status"] == "Succeeded", f"playground status {run['status']} {run.get('errorMessage')}")
        require(run.get("kind") == "Playground", f"playground kind {run.get('kind')}")
        require(run.get("agentRevisionId") == draft["id"], f"playground revision {run.get('agentRevisionId')} expected {draft['id']}")
        preview = client.deployments.compile_preview(dev["id"], "Preview the draft", agent_revision_id=draft["id"])
        require(preview.get("agentRevisionId") == draft["id"], f"preview revision {preview.get('agentRevisionId')} expected {draft['id']}")
        require(preview.get("deploymentId") == dev["id"], f"preview deployment {preview.get('deploymentId')}")
    finally:
        if dev is not None:
            try:
                client.deployments.delete(dev["id"])
            except GarrisonError as e:
                if e.status_code != 404:
                    raise
        client.agents.delete(agent["id"])


def t_cleanup():
    if "conversation_deployment" in state:
        client.deployments.delete(state["conversation_deployment"])
    if "deployment" in state:
        client.deployments.delete(state["deployment"])
    if "agent" in state:
        # Single-resource deletes answer 204 No Content (G-7), which the SDK returns as None.
        deleted = client.agents.delete(state["agent"])
        assert deleted is None, f"agent delete returned a body: {deleted!r}"


AUTH_HELP = (
    "Authentication failed (HTTP {status}): the server rejected access key {access}. The remaining checks need a "
    "signed-in client, so the harness stops here. Pass this server's keys as arguments: "
    "python test_harness.py <baseUrl> <accessKey> <secretKey>. Docker Compose and source builds default to "
    "access_garrison_default and secret_garrison_default_change_me; on Kubernetes read default-access-key and "
    "default-secret-key from Secret garrison-secrets (see README, \"Where the credentials come from\")."
)

for name, fn in [("health", t_health), ("token auth", t_token), ("signed request auth", t_signed),
                 ("model price CRUD", t_prices), ("builtin harness profiles", t_builtin), ("create agent and deployment", t_create), ("usage quota CRUD and meters", t_quotas),
                 ("invoke with wait", t_invoke), ("run transcript (Markdown and JSON)", t_run_transcript), ("run trail", t_run_trail),
                 ("input schema enforcement", t_input_schema), ("run timing metrics", t_run_metrics),
                 ("run analytics", t_analytics), ("run analytics grouped by harness", t_analytics_group),
                 ("run analytics grouped by harness and model", t_analytics_harness_model),
                 ("run analytics dimensions", t_analytics_dimensions), ("run analytics filtered by model", t_analytics_model),
                 ("run analytics rejects from >= to", t_analytics_invalid), ("stream events", t_stream), ("cancel run", t_cancel),
                 ("untrusted deployment queues without isolation", t_trust_level),
                 ("effect policy default, update, and conflict", t_effect_policy),
                 ("egress allowlist round trip, validation, and queueing", t_egress_rules),
                 ("manifest dry run", t_manifest), ("manifest bundle export", t_bundle_export), ("clamped values return ValueClamped warnings", t_clamp_warnings),
                 ("nodes report containerized", t_node_containerized), ("list runs by agent", t_list_runs),
                 ("conversation start", t_conversation_start), ("conversation continue", t_conversation_continue),
                 ("conversation read and list", t_conversation_read),
                 ("conversation transcript", t_conversation_transcript), ("conversation delete", t_conversation_delete),
                 ("control nodes", t_control_nodes),
                 ("approvals list and read", t_approvals), ("approval rules and approval check", t_approval_check),
                 ("artifact collection and binary download", t_artifacts), ("stdio MCP worker diagnostic", t_stdio_mcp),
                 ("pipelines, runs, and reviews", t_pipelines), ("webhook signature helper", t_webhook_signature),
                 ("webhook and cron triggers", t_triggers), ("keepers", t_keepers), ("escalations", t_escalations), ("freezes", t_freezes), ("memory", t_memory), ("reports", t_reports), ("messages", t_messages), ("organizations", t_organizations), ("organization validate", t_organization_validate), ("change rules", t_change_rules), ("board", t_board), ("performance and org brakes", t_performance), ("eval sets, eval runs, shadow trials, and canary releases", t_evaluation), ("notification endpoints", t_notifications), ("effect operation metadata", t_effect_operations), ("scheduling, pinned sessions, remote admission, and key rotation", t_control_plane_contracts), ("agent revisions and promotion", t_revisions_promotion), ("agent assets", t_agent_assets), ("conversation file spaces", t_file_spaces), ("capability catalog", t_capabilities), ("fan-out groups", t_fan_out_groups), ("agentic app, delegation plan, and app revision", t_apps), ("studio draft apply through an approval", t_studio_drafts), ("studio graph preview and manifest seed", t_studio_graph_preview), ("architect prompts", t_architect_prompts), ("agent architects", t_architects), ("app gateway chat with the support triage bundle", t_app_gateway), ("playground and compile preview of a draft revision", t_playground), ("cleanup", t_cleanup)]:
    check(name, fn)
    if "auth_failed" in state:
        print()
        print(AUTH_HELP.format(status=state["auth_failed"], access=ACCESS))
        sys.exit(1)

print(f"\nPassed: {passed}  Failed: {len(failures)}")
for f in failures:
    print(f"  FAIL {f}")
sys.exit(0 if not failures else 1)
