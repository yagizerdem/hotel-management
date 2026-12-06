#!/usr/bin/env bash
# Builds every app and package in the monorepo with turbo.
set -euo pipefail

cd "$(dirname "$0")/.."

npx turbo run build
