#!/bin/bash
set -euo pipefail # exit on error, undefined var, or pipefailure

# --- colors ---
RED="\033[1;31m"
YELLOW="\033[1;33m"
GREEN="\033[1;32m"
RESET="\033[0m"
# -- variables ---
BUILD_DIR="dist"
ROOT_FOLDER="parking_lot"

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
IGNORE_PATH_CHECK=false

while getopts "fsh" opt; do
    case "$opt" in
        f) FORCE_BUILD=true ;;
        s) SKIP_TEST=true ;;
        i) IGNORE_PATH_CHECK=true ;;
        h) usage ;;
        *) echo "Unknown option: -$OPTARG" >&2; usage ;;
    esac
done

shift $((OPTIND-1))

# --- help option ---
if [[ " $* " == *" --help "* ]]; then
    usage
fi

# --- verify npm ---
if ! command -v npm >/dev/null 2>&1; then
    echo -e "${RED}npm not found. Exiting${RESET}" >&2
    exit 1
fi

# verify if in root folder by matching root folder name
if [ "$(basename "$PWD")" != "$ROOT_FOLDER" ] && [ "$IGNORE_PATH_CHECK" = false ]; then
    echo -e "${RED}Run this script ONLY from the project's root folder: '$ROOT_FOLDER'. This prevents unexpected behaviour${RESET}" >&2
    echo -e "${YELLOW}UNSAFE: If you are already in the project's root folder (folder renamed) and want to ignore this error, use -i to ignore file path check${RESET}" >&2
    exit 1
fi

# build folder check
mkdir -p "$BUILD_DIR"
if [ "$(find "$BUILD_DIR" -mindepth 1 -print -quit)" ]; then
    if [ "$FORCE_BUILD" = true ]; then
        rm -rf "$BUILD_DIR"
        # npx tsc --build --clean
        echo -e "${YELLOW}Cleaned previous build${RESET}"
    else
        echo -e "${RED}A previous build already exists. Use -f to re-build or, in terminal type: 'npx tsc --build --clean' to clean the build and again execute this command to build again${RESET}" >&2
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

# --- build ---
echo -e "${GREEN}Building project...${RESET}"
echo "TSC $(npx tsc -v)"
npm run build

# --- tests ---
if [ "$SKIP_TEST" = true ]; then
    echo -e "${YELLOW}Skipped tests${RESET}"
else
    echo -e "${GREEN}Running tests...${RESET}"
    # npm test
    npm run test:coverage
fi
