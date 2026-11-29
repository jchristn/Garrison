#!/bin/sh
# Garrison bootstrap: waits for the server, creates Garrison secrets from the optional harness credentials,
# then applies the sample manifests. Idempotent; safe to re-run.
# Requires: curl, sed, grep (curlimages/curl). Inputs come from environment variables.
set -u

API="${GARRISON_API_URL:-http://garrison-server:8700}"
TENANT="${GARRISON_TENANT_ID:-default}"
KEY="${GARRISON_ADMIN_API_KEY:?GARRISON_ADMIN_API_KEY is required}"
MANIFESTS="${GARRISON_MANIFEST_DIR:-/manifests}"
BASE="${API}/v1.0/api/tenants/${TENANT}"
# Where an operator sets the harness credentials, named in the skip messages. Docker Compose names docker/.env
# and its CODEX_AUTH_JSON_FILE variable.
CREDENTIALS_SOURCE="${GARRISON_CREDENTIALS_SOURCE:-the garrison-harness-credentials Secret}"
CODEX_AUTH_VARIABLE="${GARRISON_CODEX_AUTH_VARIABLE:-CODEX_AUTH_JSON}"

log() { echo "[bootstrap] $*"; }

json_escape() {
  printf '%s' "$1" | sed -e 's/\\/\\\\/g' -e 's/"/\\"/g' -e 's/\r$//' | awk '{ printf "%s%s", (NR > 1 ? "\\n" : ""), $0 }'
}

log "waiting for ${API}/v1.0/api/health"
until curl -fs -o /dev/null "${API}/v1.0/api/health"; do sleep 3; done
log "server healthy"

# upsert_secret <name> <kind> <value>
upsert_secret() {
  name="$1"; kind="$2"; value="$3"
  body="{\"name\":\"${name}\",\"kind\":\"${kind}\",\"value\":\"$(json_escape "${value}")\",\"description\":\"Created by the Garrison bootstrap Job.\"}"
  code=$(curl -sS -o /tmp/secret.out -w '%{http_code}' -X POST "${BASE}/secrets" \
    -H "x-api-key: ${KEY}" -H "Content-Type: application/json" --data "${body}")
  if [ "${code}" = "200" ] || [ "${code}" = "201" ]; then
    log "created secret ${name}"
    return 0
  fi
  if [ "${code}" = "409" ]; then
    id=$(curl -fsS "${BASE}/secrets?search=${name}" -H "x-api-key: ${KEY}" | sed -n 's/.*"id":"\([^"]*\)".*/\1/p' | head -n 1)
    if [ -n "${id}" ]; then
      curl -fsS -o /dev/null -X PUT "${BASE}/secrets/${id}/value" -H "x-api-key: ${KEY}" \
        -H "Content-Type: application/json" --data "{\"value\":\"$(json_escape "${value}")\"}" \
        && log "updated secret ${name}" && return 0
    fi
  fi
  log "failed to create secret ${name} (HTTP ${code}): $(cat /tmp/secret.out 2>/dev/null)"
  return 1
}

# apply_manifest <file>
apply_manifest() {
  file="$1"
  code=$(curl -sS -o /tmp/apply.out -w '%{http_code}' -X POST "${BASE}/manifests/apply" \
    -H "x-api-key: ${KEY}" -H "Content-Type: application/yaml" --data-binary "@${file}")
  log "applied $(basename "${file}") (HTTP ${code}): $(cat /tmp/apply.out)"
  [ "${code}" = "200" ] || [ "${code}" = "201" ]
}

failures=0
WORK=/tmp/manifests
mkdir -p "${WORK}"

CLAUDE_SECRET=""
if [ -n "${CLAUDE_CODE_OAUTH_TOKEN:-}" ]; then
  upsert_secret claude-oauth-token ClaudeCodeOAuthToken "${CLAUDE_CODE_OAUTH_TOKEN}" && CLAUDE_SECRET=claude-oauth-token
elif [ -n "${ANTHROPIC_API_KEY:-}" ]; then
  upsert_secret anthropic-api-key AnthropicApiKey "${ANTHROPIC_API_KEY}" && CLAUDE_SECRET=anthropic-api-key
fi
# CODEX_AUTH_JSON_FILE is an alternative to CODEX_AUTH_JSON for runtimes that mount the file (Docker Compose).
if [ -z "${CODEX_AUTH_JSON:-}" ] && [ -n "${CODEX_AUTH_JSON_FILE:-}" ] && [ -s "${CODEX_AUTH_JSON_FILE}" ]; then
  CODEX_AUTH_JSON="$(cat "${CODEX_AUTH_JSON_FILE}")"
fi
CODEX_SECRET=""
if [ -n "${OPENAI_API_KEY:-}" ]; then
  upsert_secret openai-api-key OpenAiApiKey "${OPENAI_API_KEY}" && CODEX_SECRET=openai-api-key
elif [ -n "${CODEX_AUTH_JSON:-}" ]; then
  upsert_secret codex-auth-json CodexAuthJson "${CODEX_AUTH_JSON}" && CODEX_SECRET=codex-auth-json
fi
MUX_OK=""
if [ -n "${MUX_BASE_URL:-}" ]; then
  upsert_secret mux-api-key OpenAiApiKey "${MUX_API_KEY:-none}" && MUX_OK=1
fi

apply_manifest "${MANIFESTS}/agents.yaml" || failures=$((failures + 1))

if [ -n "${CLAUDE_SECRET}" ]; then
  sed "s/__CLAUDE_SECRET__/${CLAUDE_SECRET}/g" "${MANIFESTS}/deployment-claude.yaml" > "${WORK}/deployment-claude.yaml"
  apply_manifest "${WORK}/deployment-claude.yaml" || failures=$((failures + 1))
else
  log "skipping claude-helper deployment: set CLAUDE_CODE_OAUTH_TOKEN or ANTHROPIC_API_KEY in ${CREDENTIALS_SOURCE}"
fi

if [ -n "${CODEX_SECRET}" ]; then
  sed "s/__CODEX_SECRET__/${CODEX_SECRET}/g" "${MANIFESTS}/deployment-codex.yaml" > "${WORK}/deployment-codex.yaml"
  apply_manifest "${WORK}/deployment-codex.yaml" || failures=$((failures + 1))
else
  log "skipping codex-coder deployment: set OPENAI_API_KEY or ${CODEX_AUTH_VARIABLE} in ${CREDENTIALS_SOURCE}"
fi

if [ -n "${MUX_OK}" ]; then
  # MUX_CONTEXT_WINDOW and MUX_MAX_TOKENS are optional whole numbers; an unset or invalid value drops the parameter
  # so Mux uses the endpoint's own value or its default.
  MUX_WINDOW_SED="/__MUX_CONTEXT_WINDOW__/d"
  case "${MUX_CONTEXT_WINDOW:-}" in
    "") ;;
    *[!0-9]*) log "ignoring MUX_CONTEXT_WINDOW='${MUX_CONTEXT_WINDOW}': not a whole number" ;;
    *) MUX_WINDOW_SED="s#__MUX_CONTEXT_WINDOW__#${MUX_CONTEXT_WINDOW}#g" ;;
  esac
  MUX_TOKENS_SED="/__MUX_MAX_TOKENS__/d"
  case "${MUX_MAX_TOKENS:-}" in
    "") ;;
    *[!0-9]*) log "ignoring MUX_MAX_TOKENS='${MUX_MAX_TOKENS}': not a whole number" ;;
    *) MUX_TOKENS_SED="s#__MUX_MAX_TOKENS__#${MUX_MAX_TOKENS}#g" ;;
  esac
  sed -e "s#__MUX_BASE_URL__#${MUX_BASE_URL}#g" \
      -e "s#__MUX_MODEL__#${MUX_MODEL:-gpt-4o-mini}#g" \
      -e "s#__MUX_ADAPTER_TYPE__#${MUX_ADAPTER_TYPE:-openai-compatible}#g" \
      -e "${MUX_WINDOW_SED}" \
      -e "${MUX_TOKENS_SED}" \
      -e "/bootstrap removes these lines/d" \
      "${MANIFESTS}/deployment-mux.yaml" > "${WORK}/deployment-mux.yaml"
  apply_manifest "${WORK}/deployment-mux.yaml" || failures=$((failures + 1))
else
  log "skipping mux-helper deployment: set MUX_BASE_URL (and MUX_MODEL, MUX_API_KEY) in ${CREDENTIALS_SOURCE}"
fi

for extra in "${MANIFESTS}"/extra-*.yaml; do
  [ -f "${extra}" ] || continue
  apply_manifest "${extra}" || failures=$((failures + 1))
done

if [ "${failures}" -gt 0 ]; then
  log "completed with ${failures} failure(s)"
  exit 1
fi
log "completed"
