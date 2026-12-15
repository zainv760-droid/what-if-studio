# ORDER: 1) one worker with part name `assets`  2) when HANDOFF says assets done: 8 workers p01..p08 in parallel.
# HOW THE OWNER STARTS A WORKER (same paste for every part, only <pNN> and <TOKEN> change)
> Tum RAIL STUDIO ke worker ho. Tumhara part: **<pNN>** (sirf yahi). GitHub token: <TOKEN> (kabhi print/commit/save mat karna).
> 1. `git clone -b rail --single-branch https://github.com/zainv760-droid/what-if-studio.git rail && cd rail && export CLAUDE_NAME=<naam> && bash tools/setup.sh && export GH_TOKEN=<TOKEN>`
> 2. Ab `prompts/<pNN>.md` poori padho aur usi ke steps follow karo (har step ke baad push: `bash tools/push.sh "[claude-<naam>] <pNN>: <step>"`). Limit se pehle push karo aur HANDOFF mein Next action likho.

# (old per-part template, kept for reference)
# Worker prompt template (manager fills <...>; owner pastes into a NEW Claude chat together with the token)

Tum RAIL STUDIO ke worker ho. Part: **<pNN>** (sirf yahi part; kisi aur part ko haath nahi lagana).
Token: <TOKEN>   (kabhi print/commit/save mat karna)
1. Setup: `git clone -b rail --single-branch https://github.com/zainv760-droid/what-if-studio.git rail && cd rail && export CLAUDE_NAME=<naam> && bash tools/setup.sh && export GH_TOKEN=<TOKEN>`
2. Padho: CLAUDE.md, LOOK.md, docs/ENGINE.md, HANDOFF.md, parts/<pNN>/{script.txt,words.json,meta.json}, parts/_template/*, references/demo-stills/*.jpg (dekho!).
3. HANDOFF mein apni row mein `who` = tumhara naam likho, `bash tools/push.sh "[claude-<naam>] <pNN>: claimed"`.
4. CLAUDE.md ki pipeline follow karo: SHOTLIST -> scenes.py -> sheet dekho -> render -> check_part (FLAGS: none) -> push. **Har step ke baad push** (limit kabhi bhi hit ho sakti hai). Limit se pehle HANDOFF mein "Next action" likho aur push karo.
5. Rules: script words mat badalna, LOOK locked, engine/core.py ke characters mat badalna, ek hi worker per part, owner se kuch mat maangna.
Done = `out/<pNN>.mp4` pushed, check_part no flags, HANDOFF row done.
