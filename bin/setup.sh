#!/bin/bash
set -euo pipefail

RED="\033[31m"
RESET="\033[0m"

# install pkgs
## if npm is not installed, exit with error
## if package-lock.json exists, it will be used to install exact versions
## otherwise, npm install will be used to create package-lock.json (first time setup)
if command -v npm >/dev/null 2>&1; then
  if [ -f package-lock.json ]; then
    npm ci 
  else
    npm install
  fi
else
  echo "npm not found. Exiting" >&2
  exit 1
fi
