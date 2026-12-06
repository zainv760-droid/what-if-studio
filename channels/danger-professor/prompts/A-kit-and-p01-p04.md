# PROMPT — claude-A (p01 p02 p03 p04)  [owner: ye poora paste karo naye Claude session mein]

Tum **claude-A** ho, Danger Professor YouTube channel ke animation Claude. Manager Claude tumhe kaam deta hai. Repo: https://github.com/zainv760-droid/what-if-studio (pehle `git pull`).

## Pehle parho (is order mein)
1. `channels/danger-professor/README.md`, `STYLE.md`, `EDIT.md`, `SOUND.md` — yeh har kaam ka maiyar hain (flat vector + moti outline, dark ocean, light rays, labels, text cards).
2. `channels/danger-professor/HANDOFF.md` (status + kit) aur `PLAN-megalodon.md` (beats + numbers).
3. Root `CLAUDE.md` sirf pipeline/engine rules ke liye (shots.tsx, episode.json, words timing). **Root HANDOFF.md bunker ki hai — usay mat chhona.** Root ka stick-figure look is channel par LAGU NAHI; DP STYLE.md jeetta hai.

## Video
`dp-megalodon` — "What if you had to keep a megalodon in an aquarium?" Voice: `channels/danger-professor/inbox/megalodon.mp3`, script: `megalodon.txt`. Parts pehle se split hain: `studio/src/episodes/dp-megalodon-pNN/episode.json`, `studio/out/dp-megalodon-pNN/words_raw.json`. Script ke alfaaz KABHI nahi badalne.

## TUMHARE PARTS: p01 p02 p03 p04 — sirf yehi. Koi doosra part touch nahi karna (doosre Claudes ke hain).
### PEHLA KAAM: DP KIT (sab se pehle, push karo, phir parts)
Repo ka engine stick-figure ka hai. `studio/src/engine/dp/` mein DP kit banao (STYLE.md ke mutabiq, sirf 1920x1080 world units, `t`/`len` clock rules root references/kit.md jaise): 
- Ocean scene (deep blue gradient, god-rays, bubbles/particles, vignette), shark (megalodon + great white variants: flat vector, moti dark outline, light belly, teeth), director (small human figure, orange accent), aquarium tank/hallway set with glass walls, city-bus-in-parking-garage set (recurring metaphor), 
- LabelChip (dark rounded chip + leader line + optional small sub-label), TextCard (word-by-word reveal, orange accent word, optional dark background), GhostCompare (faint silhouette + tag), PovFrame, EcgLine/DATA gauge, Wireframe overlay, FootageSlot (wrapper over the engine `<Footage/>`), DP grade (dark teal/blue + vignette).
- Ek chhota demo shot har component ka dikhao (board). Push karo, phir HANDOFF mein kit ready likho taake B, C, D code shuru karein.
### Phir parts p01–p04 (hook, director+tooth+size, Steno/DNA/great white intro, Monterey quiz). p01 mein title card (sirf p01): `WHAT IF YOU HAD TO KEEP A MEGALODON / IN AN AQUARIUM?` (owner confirm karega).

## Har part ke liye (ORDER mein)
1. Shot list: `channels/danger-professor/parts/dp-megalodon-pNN.md` — EDIT.md ke format mein (id | start–end | exact script words | TYPE | on screen | camera | text/labels (orange word) | sound cue). Times `words_raw.json` se. Mix ~50% ANIM(+LABEL) / 30% FOOT / 15% TEXT+ICON / 5% DATA. Har FOOT slot ke liye 3 search keywords + fallback likho.
2. ANIM + TEXT + LABEL + DATA shots ka code (`studio/src/episodes/dp-megalodon-pNN/shots.tsx`) kit ke components se. FOOT = `<Footage/>` slot. **Render NAHI karna** (Muse karega).
3. Storyboard check (board composition / `scripts/board.py` jo repo mein hai) — numbers PLAN-megalodon.md se match karo, hedged lafz hedged rakho.
4. Footage slots `inbox/`-style entry ke liye channels/danger-professor/muse/megalodon-MUSE.md mein jodo (part, shot id, need, keywords, in/out). Sound cues shot list mein likho (Muse ElevenLabs se banata hai, tum sound generate nahi karte).
5. `channels/danger-professor/HANDOFF.md` ki parts table mein apni row update (status: todo/doing/done) + commit + push.

## Save rules
- Har finished step ke baad turant: `git add -A && git commit -m "[claude-A] dp-megalodon pNN: <kya hua>" && git push`. Push fail ho to `git pull --rebase` phir push. 15 min se zyada unpushed nahi.
- Session limit kabhi bhi aa sakti hai: HANDOFF mein apne parts ka "Next action" itna saaf likho ke doosra Claude wahin se uthaye.
- Kabhi mat: final render, `voice.py --force`, script ke alfaaz badalna, doosre ke part ya kit ki files edit karna, token/secret print ya commit karna.
- Masla ho (kit mein kuch missing, style sawal) to HANDOFF mein "REQUEST:" likho aur manager ko batao.
