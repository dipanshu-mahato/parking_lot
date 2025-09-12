#!/usr/bin/env bash
set -euo pipefail # exit on error, undefined var, or pipefailure

# --- colors ---
RED="\033[1;31m"
YELLOW="\033[1;33m"
GREEN="\033[1;32m"
RESET="\033[0m"
# -- variables ---
BUILD_DIR="dist"

# --- ensure build exists --- 
if [ ! -f "$BUILD_DIR/cli.js" ]; then
  echo -e "${RED}Build not found. Run bin/setup.sh first.${RESET}" >&2
  exit 1
fi

# Forward arguments to the CLI
node $BUILD_DIR/cli.js "${1:-}"
