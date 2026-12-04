# SURVIVRON — locked cast, look and world (owner's character sheet)

**LOCKED.** Reference image: `references/survivron/character-sheet.jpg` (front / side / back + 4 expressions).
Look at that image before drawing any shot. Nothing below may be changed by a Claude session; only the owner can
change it. If a script needs a new character or place, ADD it to the "Added by scripts" section at the bottom the
first time it is used (same style, never edit the locked parts), then reuse it exactly.

Sections 1-2 come straight from the owner's sheet. Sections 3-4 (supporting cast, world kit) are a DRAFT by
claude-sis in the same visual language, written before the script exists: they are locked as defaults, and the owner
can override any line.

## 1. HERO (from the sheet): the kid in the yellow raincoat
- **Body:** small and simple. Big round head, tiny body, thin black stick legs, small white mitten hands that stick out
  of the sleeves. Always the same proportions: about 3 heads tall; head is roughly as wide as the shoulders.
- **Head:** plain white round face, thick black outline. Two small black dot eyes, no nose, tiny flat line mouth in the
  neutral pose (deadpan). Messy dark-brown hair: heavy bangs sweeping across the forehead, one spiky tuft on top,
  a few stray strands on the right of his head (viewer's right in the front view).
- **Hood:** mustard-yellow raincoat hood, ALWAYS up (never down, never off). Thick black outline, a darker inner
  shadow where the hood frames the face. Hair comes out of the front of the hood.
- **Coat:** mustard / ochre yellow raincoat, hip length, wide A-line, slightly open sleeves, one dark patch label on
  the chest (front view) that reads **SURVIVRON** in small yellow capital letters; on the BACK the same word is
  printed BIG in black capitals across the upper back. No other logos, no buttons, no zip details.
- **Legs and boots:** two thin black lines for legs; chunky brown boots (like short ugg-style boots), black outline.
- **Colours (sampled from the sheet, use these hex values):**
  | part | colour |
  |---|---|
  | coat / hood | `#C99A2E` (mustard), shade `#A97E1F` |
  | face + hands | `#FFFFFF`, shade `#EFEFEF` |
  | hair | `#3A2A22` |
  | boots | `#7A4A2A`, sole `#5A3420` |
  | outline (everything) | `#161616`, thick and even (about 4 px at 1080p) |
  | label patch | `#2A2418` with `#E9B93A` text |
  | sheet background only | `#D9D9D9` (never use as a scene colour) |
- **Line style:** thick, even, black outline, slightly hand-wobbled; flat fills; no gradients on the characters;
  one soft shade shape inside the hood and under the coat. Rim light from the rig is allowed on top, but never
  change the base colours.

### Expressions (from the sheet; `faceAt` swaps instantly through a blink, never morphs)
| name | face | crow reacts with |
|---|---|---|
| neutral | dot eyes, flat line mouth | calm, looking forward |
| scared | wide eyes, wobbly zig-zag mouth, one sweat drop on the left temple, brows up and pinched | feathers fluffed, shivering lines, wide white eyes, beak a little open |
| shocked | big round eyes, eyebrows high, mouth open as a tall oval with pink tongue | beak wide open, cawing |
| happy | eyes closed as happy arcs, huge open laughing mouth, pink tongue | beak open in a smile, relaxed |
| suspicious | half-lidded eyes looking to the side, one brow lowered, flat mouth | squinted eye, beak closed, side-glance |

## 2. THE CROW (his permanent partner, from the sheet)
- **Always on his LEFT shoulder** (the viewer's right in the front view; the viewer's left in the back view; in the
  side view the kid faces right and the crow sits on the near shoulder). Never switches shoulder, never flies off
  and stays away, unless a script says so for one shot.
- Small black crow: round body, black `#1E1E22` with a slightly lighter wing `#2C2C32`, short tail, tiny dark
  feet gripping the hood edge. **Orange beak** `#E8862A`, small white eye dot with black pupil.
- Reacts to every expression (table above). The crow is the comic relief: it gives the second reaction one beat
  after the kid. It does not talk. Caw is a library sfx clip only.
- Working name: none given by the owner yet. Call it "the crow" everywhere; if the script names it, add the name here.

## 3. SUPPORTING CAST (DRAFT, same style: white round faces, thick black outline, flat fills, stick legs)
Everyone is simpler than the hero. Nobody else wears yellow (yellow belongs to the hero only), nobody else has a pet
on the shoulder. All are about 3 heads tall, except where noted.
| id | who | look |
|---|---|---|
| `ranger` | the expert / guide | taller (3.5 heads), forest-green jacket `#4E6B45`, wide brown hat `#8A6A3E`, grey moustache, tan trousers, black boots, backpack with a rolled sleeping bag |
| `buddy` | friend who tags along | same size as hero, red beanie `#C4423A`, blue puffer vest `#3E6FA3` over a white T-shirt, short black hair, orange sneakers |
| `boss` | the cold, calm authority / villain | gray suit `#4A4F5C`, thin black tie, slicked hair `#17141A`, clean black shoes, polite teeth-only smile |
| `kid` | small child or sister | 2.5 heads tall, two pigtails `#3A2620`, teal coat `#3E8C86`, coral shoes `#F28C6A` |
| `grandma` | the voice of warning | round glasses, grey bun, lilac cardigan `#8E7AB5`, cane |
| `crowd` | background people | grey-blue silhouettes with white faces, no detail, never in focus |
Animals (when a script needs them) use the same outline and flat fills; bigger animals are drawn from the same
doodle language, never realistic.

## 4. WORLD AND ENVIRONMENT (DRAFT)
- **Look:** the world is a hand-drawn doodle world: thick black outlines (same weight as the characters), flat colour
  fills, muted background colours so the yellow hero always pops. No photo textures. Backgrounds have a few simple
  props and a horizon line; far things are lighter and thinner-lined.
- **Palette per place** (sky / ground):
  | place | sky | ground | extras |
  |---|---|---|---|
  | forest | `#9DB8A0` | `#5E7A52` | tall trunk lines, ferns, light shafts |
  | jungle | `#7FA58A` | `#3F6A4A` | huge leaves, vines, mist |
  | desert | `#F0D9A8` | `#D9B26E` | dunes, cacti, heat shimmer |
  | snow / arctic | `#DDE8F2` | `#F4F8FB` | blue-grey shadows, blowing snow |
  | ocean / raft | `#8FC1D9` | `#3F7FA3` | small waves as arcs, one gull |
  | cave | `#2B2B36` | `#3A3A48` | a torch glow `#F2A33D` only |
  | night | `#1E2740` | `#2C3550` | moon `#EDE6C8`, stars as dots |
  | city / street | `#B8C2CC` | `#7C8590` | grey buildings, lit windows `#F2D27A` |
  | storm | `#6B7482` | follows place | rain lines, puddles, lightning flash = one white frame |
- **Light:** every light comes from something visible (sun, fire, torch, window, lamp). Warm light `#F2A33D` against
  cool shadow. Rim light only on the side facing the light. Rain and fog are overlays, never part of the base art.
- **Weather mood:** the hero's yellow raincoat is the reason he fits every place: rain, snow, desert sun. He never
  changes clothes.
- **Props that recur:** backpack (grey), canteen, map with red X, flashlight, rope, tent (orange), campfire,
  compass. Props use the same outline weight and flat colours; label text is the mono face, never handwriting.
- **On-screen text:** same rule as `look.md`: title card, short labels, numbers in the mono face. No speech bubbles.

## 5. Added by scripts
- **Grocery video (owner decision 2026-12-05):** the Survivron hero + crow is "Pip" in the whole grocery video (p01-p15), with the grocery script and owner voice. Emma `crush`, Mr. Dunkley `suit`, Dylan `mo`, doctor `mom`, kid `sis`. Emma's yellow jacket must be a pale lemon, never the hero's mustard `#C99A2E`.
- **Style notes from the owner:** no heavy glow/blush (flat `rimSoft`, bloom <= 0.08); more detail and depth: layered planes, gradients, contact shadows, rich environments. Fake-3D in SVG, no real 3D.
- Courtyard (grocery-p01): school building, lamp posts, hedges, bin, bench, flag, trees, puddles; exported from `studio/src/episodes/grocery-p01/shots.tsx`.
