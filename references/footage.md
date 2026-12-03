# Real footage / photos (documentary-style videos)

The sandbox cannot download stock footage. The owner's tool **Muse** (PC agent with internet + files) does it.

1. In the shot code use `<Footage slug id kind want search source credit t />` (engine/footage.tsx). Missing file = labelled
   placeholder, so storyboards still work.
2. List every slot in `studio/src/episodes/<slug>/footage.json` (id, kind, want, search, source, seconds, credit).
3. Run `python scripts/footage.py todo <slug>` -> writes `inbox/<slug>-MUSE.md`. Push it. The owner gives that file to Muse.
4. Muse saves files to `studio/public/footage/<slug>/<id>.<ext>`, runs `python scripts/footage.py scan` and pushes.
5. Before rendering the owner (or Muse) runs `python scripts/footage.py status <slug>`: all slots must say OK.
Always show the credit text (`credit=`) on the shot, like the reference video does ("Footage: Author / Pexels").
Mark footage as a requirement in HANDOFF.md ("footage: waiting for Muse") until `status` is all OK.
