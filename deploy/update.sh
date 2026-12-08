#!/usr/bin/env bash
# Run on the VPS to get the latest built site. Needs only git; no Node.
# One-time install:  see deploy/README.md
set -euo pipefail

DIR=/var/www/axiom
BRANCH=build

git -C "$DIR" fetch --depth 1 origin "$BRANCH"
git -C "$DIR" reset --hard "origin/$BRANCH"
echo "Site updated to $(git -C "$DIR" log -1 --format='%h %s')"
