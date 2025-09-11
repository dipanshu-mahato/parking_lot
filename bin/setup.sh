#!/bin/bash
set -euo pipefail # exit on error, undefined var, or pipefailure

# --- colors ---
RED="\033[1;31m"
YELLOW="\033[1;33m"
GREEN="\033[1;32m"
RESET="\033[0m"
# -- variables ---
BUILD_DIR="dist"

usage() {
    cat <<EOF
Usage: $0 [OPTIONS]

Options:
  -f    Remove existing dist folder if not empty, then rebuild.
  -s    Skip running npm test before build.
  -h    Show this help message and exit.

Examples:
  $0
  $0 -s
  $0 -f -s
EOF
    exit 0
}

# --- parse options ---
FORCE_BUILD=false
SKIP_TEST=false

while getopts "fsh" opt; do
    case "$opt" in
        f) FORCE_BUILD=true ;;
        s) SKIP_TEST=true ;;
        h) usage ;;
        *) echo "Unknown option: -$OPTARG" >&2; usage ;;
    esac
done

shift $((OPTIND-1))

# --- argument handling ---
if [[ " $* " == *" --help "* ]]; then
    usage
fi

# --- verify npm ---
if ! command -v npm >/dev/null 2>&1; then
    echo -e "${RED}npm not found. Exiting${RESET}" >&2
    exit 1
fi

# build folder check
mkdir -p "$BUILD_DIR"
if [ "$(find "$BUILD_DIR" -mindepth 1 -print -quit)" ]; then
    if [ "$FORCE_BUILD" = true ]; then
        rm -rf "$BUILD_DIR"
        echo "Removed previous build"
    else
        echo -e "${RED}A previous build already exists. Use --force-build to rebuild${RESET}" >&2
        exit 1
    fi
fi

# --- install packages ---
echo -e "${GREEN}Installing npm packages...${RESET}"
if [ -f package-lock.json ]; then
    npm ci
else
    npm install
fi

# --- tests ---
if [ "$SKIP_TEST" = true ]; then
    echo -e "${GREEN}Skipped tests${RESET}"
else
    echo -e "${GREEN}Running tests...${RESET}"
    npm test
fi

# --- build ---
echo -e "${GREEN}Building project...${RESET}"
echo "Typescript $(npx tsc -v)"
npm run build
