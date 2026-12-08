#!/usr/bin/env bash
# Pulls the newest built site on the VPS. Needs only git; no Node.
# Safe to run by hand or from cron: it does nothing when there is no new build.
set -euo pipefail

DIR=/var/www/axiom
BRANCH=build

cd "$DIR"
git fetch --depth 1 -q origin "$BRANCH"
if [ "$(git rev-parse HEAD)" != "$(git rev-parse FETCH_HEAD)" ]; then
  git reset --hard -q FETCH_HEAD
  echo "Site updated to $(git log -1 --format='%h %s')"
fi
