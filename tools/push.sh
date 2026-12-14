#!/usr/bin/env bash
# usage: GH_TOKEN=<token> bash tools/push.sh "[claude-name] p03: step"
# Commits everything, rebases on the remote `rail` branch, pushes. The token is only used in a header, never stored/printed.
set -e
cd "$(dirname "$0")/.."
[ -n "$GH_TOKEN" ] || { echo "set GH_TOKEN first"; exit 1; }
git add -A
big=$(git diff --cached --name-only | while read f; do [ -f "$f" ] && [ "$(stat -c %s "$f")" -gt 95000000 ] && echo "$f"; done || true)
[ -z "$big" ] || { echo "file > 95 MB, not pushing: $big"; exit 1; }
git commit -q -m "$1" || echo "(nothing new to commit)"
AUTH="Authorization: Basic $(printf 'x-access-token:%s' "$GH_TOKEN" | base64 -w0)"
git -c http.extraheader="$AUTH" pull --rebase -q origin rail 2>&1 | grep -v "^$" || true
git -c http.extraheader="$AUTH" push -q origin HEAD:rail && echo "pushed to rail"
