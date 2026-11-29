#!/usr/bin/env bash
# Deploys Garrison to minikube: starts minikube if needed, builds the three images into minikube's image store,
# generates secrets if missing, applies overlays/minikube, waits for rollout, and prints how to reach it.
#
# Environment:
#   MINIKUBE_PROFILE   minikube profile to use (default: minikube's active profile). Use your own, for example
#                      garrison, to keep Garrison apart from other work. minikube start switches the current kubectl
#                      context to the profile.
#   MINIKUBE_CPUS      CPUs for a new cluster (default 4)
#   MINIKUBE_MEMORY    memory for a new cluster (default 8g; 6g fits a Docker Desktop VM with 8 GB)
#   SKIP_BUILD=1       skip the image builds and use the images already in minikube
#   OBSERVABILITY=1    apply overlays/minikube-observability instead (Prometheus, Loki, Tempo, Grafana, Alloy)
source "$(dirname "$0")/common.sh"
need minikube
need kubectl

# minikube against the chosen profile. minikube also reads MINIKUBE_PROFILE itself; passing -p makes it explicit.
mk() {
  if [ -n "${MINIKUBE_PROFILE:-}" ]; then
    minikube -p "${MINIKUBE_PROFILE}" "$@"
  else
    minikube "$@"
  fi
}

# Builds one image into minikube and fails unless the build really succeeded. minikube image build can exit 0 when
# the build fails, so the log is checked for a build error and the image must be in minikube's store afterwards.
build_image() {
  local image="$1" dockerfile="$2" context="$3" buildlog
  buildlog="$(mktemp "${TMPDIR:-/tmp}/garrison-build.XXXXXX")"
  log "building ${image}"
  if ! (cd "${context}" && mk image build -t "${image}" -f "${dockerfile}" .) 2>&1 | tee "${buildlog}"; then
    fail "the build of ${image} failed (log: ${buildlog}); nothing was applied"
  fi
  if grep -Eq '^(error: |ERROR: )|failed to solve' "${buildlog}"; then
    fail "the build of ${image} failed: $(grep -E '^(error: |ERROR: )|failed to solve' "${buildlog}" | tail -n 1) (log: ${buildlog}); nothing was applied"
  fi
  if ! mk image ls 2>/dev/null | grep -Fq "${image}"; then
    fail "${image} is not in minikube's image store after its build (log: ${buildlog}); nothing was applied"
  fi
  rm -f "${buildlog}"
}

# dashboard/Dockerfile needs sdk/js, which the root .dockerignore excludes. Docker's BuildKit reads
# dashboard/Dockerfile.dockerignore instead, but minikube image build uses the root file, so the dashboard is built
# from a staged context holding only what that ignore file lets through.
stage_dashboard_context() {
  local stage="$1"
  (cd "${REPO_DIR}" && tar -cf - \
    --exclude='node_modules' --exclude='dist' --exclude='test-results' --exclude='playwright-report' \
    --exclude='.vite' --exclude='*.local' \
    dashboard app-ui sdk/js) | (cd "${stage}" && tar -xf -)
  cp "${REPO_DIR}/dashboard/Dockerfile.dockerignore" "${stage}/.dockerignore"
}

if ! mk status >/dev/null 2>&1; then
  log "starting minikube${MINIKUBE_PROFILE:+ (profile ${MINIKUBE_PROFILE})}; this switches the current kubectl context to it"
  mk start --cpus="${MINIKUBE_CPUS:-4}" --memory="${MINIKUBE_MEMORY:-8g}"
fi

if [ "${SKIP_BUILD:-0}" != "1" ]; then
  log "building images into minikube (tag ${GARRISON_TAG})"
  build_image "jchristn77/garrison-server:${GARRISON_TAG}" src/Garrison.Server/Dockerfile "${REPO_DIR}"
  build_image "jchristn77/garrison-worker:${GARRISON_TAG}" src/Garrison.Worker/Dockerfile "${REPO_DIR}"
  DASHBOARD_CONTEXT="$(mktemp -d "${TMPDIR:-/tmp}/garrison-dashboard.XXXXXX")"
  stage_dashboard_context "${DASHBOARD_CONTEXT}"
  build_image "jchristn77/garrison-dashboard:${GARRISON_TAG}" dashboard/Dockerfile "${DASHBOARD_CONTEXT}"
  rm -rf "${DASHBOARD_CONTEXT}"
fi

"${SCRIPT_DIR}/generate-secrets.sh"
OVERLAY="$(overlay_name minikube)"
log "applying overlays/${OVERLAY}"
apply_overlay "${OVERLAY}"
wait_for_rollout

log "sign in to tenant default as admin@garrison with GARRISON_ADMIN_PASSWORD (default: password)"
IP="$(mk ip)"
# With the Docker driver on macOS and Windows the node IP is not reachable from the host, so the NodePort URLs only
# help when the dashboard answers on them.
if command -v curl >/dev/null 2>&1 && ! curl -s -o /dev/null -m 5 "http://${IP}:30880/"; then
  log "the NodePorts on ${IP} are not reachable from this machine (usual with the Docker driver on macOS and Windows)."
  log "reach Garrison through a port-forward instead:"
  log "  k8s/scripts/port-forward.sh     # dashboard http://127.0.0.1:8080, REST http://127.0.0.1:8700, MCP http://127.0.0.1:8701/mcp"
  log "  other ports: REST_PORT=18070 MCP_PORT=18071 DASHBOARD_PORT=18080 k8s/scripts/port-forward.sh"
else
  log "dashboard:  http://${IP}:30880"
  log "REST API:   http://${IP}:30870"
  log "MCP:        http://${IP}:30871/mcp"
  if kubectl -n "${GARRISON_NAMESPACE}" get service garrison-grafana >/dev/null 2>&1; then
    log "Grafana:    http://${IP}:30300   Prometheus: http://${IP}:30909"
  fi
fi
log "stop the cluster with: minikube${MINIKUBE_PROFILE:+ -p ${MINIKUBE_PROFILE}} stop   (remove it with delete; docs/KUBERNETES.md)"
print_observability
