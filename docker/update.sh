#!/usr/bin/env bash
# =============================================================================
#  update.sh - pull the published Garrison images and recreate the Docker stack.
#
#  Non-destructive: named volumes (database, worker workspaces) are preserved.
#  compose.yaml names the images (jchristn77/garrison-*:v0.3.0); nothing is built here.
#  First install: run ./env-secrets.sh once so .env holds the keys and passwords.
#  For a destructive reset use docker/factory/reset.sh.
# =============================================================================
set -euo pipefail
cd "$(dirname "$0")"
docker compose pull && docker compose down && docker compose up -d && docker ps -a
