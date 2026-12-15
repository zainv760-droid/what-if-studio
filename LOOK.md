# LOCKED LOOK (owner approved demo v2, 2026-12-14)
See reference images: `references/demo-stills/`. Source of truth in code: `engine/core.py` (`stick`, `lifter`, `rail`, `ENVS`, `landscape`).
- HERO ("you"): white round-head stickman with ink outline, dark spiky hair, YELLOW HOODIE (hood down, pocket, drawstrings), BLACK SHORTS, small white sneakers, dark ankle weights stamped "500 LB" (close-ups only). Faces: worry / scared / strain.
- RIVAL: gym weightlifter HUMAN (tan skin, black buzz cut, angry brows, gritted teeth, red tank top, brown belt, white wrist wraps). "MASTER" = same body bigger, gold belt + chain, black sunglasses (`gold=True, shades=True`). No monsters, no glowing eyes.
- PROP: steel rail (I-beam look, rust, bolts, "200 LB" stencil). New props must match this flat-vector, ink-outline style.
- WORLD: a DIFFERENT environment for each scene (rail yard dusk, gym, stadium track, dark warehouse, live landscape with fast day/night + 4 seasons, autumn forest trail, champion hall; add more in parts/pNN/props.py when the script needs them).
- STYLE: flat vector + ink outlines on characters, soft vignette, tiny film grain, LOW glow. Camera: slow push-ins, shake + 2-3 frame white flash on impacts, speed lines on fast moves. Text chips only for numbers/labels the script says.

## CAST (locked 2026-12-14, story "Lily / iron anklet"; see references/cast-test.png)
All are `stick(..., outfit=, hair=)` stickmen so the whole film stays one look. Age = scale `s`.
| who | call | notes |
|---|---|---|
| HERO ("you") | `outfit='hoodie', hair='spiky'`, s=1.0 | before the anklet: `weighted=False`; after the anklet is put on: `weighted=True` (dark ankle weights, "500 LB" in close-ups). Age 18 -> 28 is the same body. |
| LILY (sister) | `outfit='dress', hair='pigtails'`, face 'happy' by default | pink dress, brown pigtails with red ties. Age 6: s=0.62; age 10: 0.78; age 16: 0.92 |
| DOCTORS | `outfit='coat', hair='short', glasses=True/False` | white coats. Four of them; the fourth turns his head away (tilt) and never looks at the hero |
| OLD WOMAN | `outfit='shawl', hair='bun'`, s=0.92, stooped (lean 0.25) | purple-grey shawl/robe, grey bun. Holds out a thin iron anklet (prop: dark iron ring with a small tag, draw it in parts/<part>/props.py and reuse) |
Faces: worry scared strain happy calm. Lily happy before the illness, worry/scared after.

## CAST ADDITIONS (full story, 2026-12-15) — `stick(..., outfit=, hair=, col=, hair_col=)`
| who | call | notes |
|---|---|---|
| DAD | `outfit='shirt', hair='cap'`, s=1.02 | red-brown flannel, green cap |
| MOM | `outfit='dress', hair='long', col=(150,120,60), hair_col=(40,30,60)`, s=0.97 | teal dress, long dark hair |
| MR. VANCE | `outfit='suit', hair='slick'`, s=1.0, face='happy' (the grin), draw HUGE white teeth in close-ups | dark navy suit, red tie |
| VANCE'S MAN / EXTRAS | `outfit='shirt', hair='short', col=(110,110,110)` or any plain colour | small, background |
Test image: references/cast2-test.png. Colours (BGR) can be overridden with `col=` for any extra.
