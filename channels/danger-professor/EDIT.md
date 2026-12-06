# Danger Professor — EDIT rules (LOCKED, from sample_video + animation_demo)
Measured on the samples (59 s each): sample_video = 19 hard cuts (avg ~3 s; fast 1.5–3 s runs, then 6–11 s holds on text/animation); animation_demo = 3 hard cuts, camera moves instead.

## Rhythm
- Footage/graphics sections: change shot every ~2–3.5 s. Anything on screen >4 s must MOVE (push-in, drift, text revealing).
- Animation sections: one long continuous camera move 8–40 s. Do not chop it.
- Alternate: animation block → quick footage montage → text card → animation. Never 2 text cards back to back.
- Hook (first 5–8 s): fast, 3–5 strong visuals (metaphor icon, wide animal, shock text) before any explanation.
- Cut ON the voice: new picture lands on the key word. Text words appear exactly when spoken (use word timings).

## Zoom / motion vocabulary (use these names in shot lists)
- PUSH_IN: slow scale 100→112% over the shot (default for footage and stills).
- PUSH_FAST: 100→130% on a reveal word (teeth, eye, claw).
- PULL_OUT: reveal scale/context (small animal → huge frame).
- PAN: slow horizontal drift, parallax between layers.
- POV_FRAME: view through dark rounded frame + particles (see STYLE).
- FREEZE+LABEL: hold a frame, draw callout chips with leader lines.
- GHOST_COMPARE: faint silhouette of known object (car, bus, human) beside animal + tag.
- WIPE_TO_BLACK / DIP_BLACK: between sections. Normal cuts are hard cuts. No flashy transitions (no spins, no glitch).

## Shot types (tag every line of script with one)
- ANIM = coded vector animation (Claude makes, no render)
- FOOT = stock/real footage slot (Muse fills) — write search keywords + grade note
- TEXT = full text card (words, orange word, background)
- LABEL = callout chips over ANIM or FOOT
- DATA = graphic line (ECG, gauge, stopwatch, distance, wireframe)
- ICON = metaphor image (padlock, cage, globe...)
Target mix per 60 s: ~50% ANIM(+LABEL), ~30% FOOT, ~15% TEXT/ICON, ~5% DATA.

## Shot-list format (one row per shot; parts/<video>-pNN.md)
`id | start–end (s) | script line (exact words) | TYPE | what is on screen | camera (PUSH_IN…) | text/labels (orange word marked) | sound cue`
Rules: times come from voice word-timings, not guesses. Script words are copied exactly.

## Muse command file (muse/<video>-MUSE.md)
Per shot: exact in/out time, TYPE, for FOOT = 3 search keywords + fallback + grade (dark, teal, vignette), for ANIM = the part file/compiled clip to place, for TEXT = exact text + font/colour + reveal timing, camera move name, transition, sound cue. Header: voiceover file, total length, global grade, music, loudness target. Muse must not invent shots outside the list.

## Claude rules
- Animation Claudes: write code only, never render, push after each step, update channels/danger-professor/HANDOFF.md.
- Part = ~1 min of voice. Ranges are given per Claude so two never touch the same part.
- A part is READY when: shot list complete + animation code pushed + storyboard check done + footage slots written to MUSE file.
