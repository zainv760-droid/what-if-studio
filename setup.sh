#!/usr/bin/env bash
# One-time setup for a fresh clone (cloud sandbox or your PC with Git Bash).
set -e
cd "$(dirname "$0")/studio"
npm install --no-audit --no-fund
# Cloud sandboxes often ship Chromium via Playwright; Remotion can use it instead of downloading its own.
if [ -z "$REMOTION_BROWSER" ]; then
  CH=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux64/chrome 2>/dev/null | head -1 || true)
  if [ -n "$CH" ]; then
    echo "Found Chromium: $CH"
    echo "Run this in your shell before rendering:  export REMOTION_BROWSER=$CH"
  fi
fi
command -v ffmpeg >/dev/null || echo "WARNING: ffmpeg not found (needed for sound and master)."
echo "Setup done."
