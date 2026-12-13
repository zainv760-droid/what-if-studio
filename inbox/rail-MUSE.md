# rail — MUSE tasks (owner's PC, uses his image/video generators)
1. Make the CHARACTER SHEET first (hero + strongman, see channels/pro3d/STYLE.md). Save studio/public/footage/rail-p01/character-sheet.png and show the owner for approval.
2. For each shot S01-S14 in channels/pro3d/SHOTLIST-rail-p01.md: keyframe (sheet as reference) -> image-to-video clip (>= slot + 0.5 s, 1280x720, 30 fps).
3. Save as studio/public/footage/rail-p01/S01.mp4 ... S14.mp4. Then: python scripts/footage.py scan
4. Do not change voice words. Do not use --force. Report which shots needed re-rolls.
