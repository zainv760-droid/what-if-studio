#!/usr/bin/env bash
# one-time per sandbox
python3 -c "import cv2, numpy, PIL" 2>/dev/null || pip install opencv-python-headless numpy pillow --break-system-packages -q
command -v ffmpeg >/dev/null || { echo "ffmpeg missing"; exit 1; }
git config user.name "${CLAUDE_NAME:-claude-worker}"; git config user.email "claude@users.noreply.github.com"
echo "setup ok"
