#!/usr/bin/env bash
# Build and push the Garrison server, worker, and dashboard images with the given tag and "latest".
set -euo pipefail

if [ $# -lt 1 ] || [ -z "$1" ]; then
  echo "Usage: build-all.sh <docker-image-tag>"
  echo "Example: build-all.sh v0.3.0"
  exit 1
fi

IMAGE_TAG="$1"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

"$SCRIPT_DIR/build-server.sh" "$IMAGE_TAG"
"$SCRIPT_DIR/build-worker.sh" "$IMAGE_TAG"
"$SCRIPT_DIR/build-dashboard.sh" "$IMAGE_TAG"

echo
echo "============================================"
echo "Garrison Docker build-all completed successfully!"
echo
echo "Components built and pushed:"
echo "  - Garrison Server: jchristn77/garrison-server:$IMAGE_TAG"
echo "  - Garrison Server: jchristn77/garrison-server:latest"
echo "  - Garrison Worker: jchristn77/garrison-worker:$IMAGE_TAG"
echo "  - Garrison Worker: jchristn77/garrison-worker:latest"
echo "  - Garrison Dashboard: jchristn77/garrison-dashboard:$IMAGE_TAG"
echo "  - Garrison Dashboard: jchristn77/garrison-dashboard:latest"
echo "============================================"
