# MUSE: iceage video, footage (abhi tayyar parts: iceage-p01 se iceage-p20 tak; p11, p14, p15, p18, p19, p20 mein footage slot nahi)

Tum (Muse) PC par ho: internet aur files tumhare paas hain. Neeche ke 11 files download karo.
Saare 20 parts (p01-p20) ab bane hue hain. Footage ke baad render + join ke liye inbox/iceage-RENDER.md dekho.

Rules: sirf free sources (Pexels, Pixabay, Wikimedia Commons, NASA, Unsplash). 1920x1080 ya bari, landscape, bina watermark.
Video clip kam se kam 4 second, h264 mp4, audio ki zaroorat nahi. Photos jpg/png (png ho to naam wahi, extension .png).

## 1. iceage-p03 / nm-footprints  (image, about 3s)
- Need: Fossil human footprints at White Sands, New Mexico (close view)
- Search: White Sands fossil human footprints New Mexico NPS   (preferred source: Wikimedia Commons / NPS)
- Save as: studio/public/footage/iceage-p03/nm-footprints.jpg
- Credit text to show: Photo: <author> / <source>
- Then put the real author/source into credit="..." in studio/src/episodes/iceage-p03/shots.tsx

## 2. iceage-p03 / clovis-point  (image, about 3s)
- Need: Museum photo of a Clovis fluted stone spear point on a plain background
- Search: Clovis point fluted spear point museum   (preferred source: Wikimedia Commons)
- Save as: studio/public/footage/iceage-p03/clovis-point.jpg
- Credit text to show: Photo: <author> / Wikimedia Commons
- Then put the real author/source into credit="..." in studio/src/episodes/iceage-p03/shots.tsx

## 3. iceage-p05 / kelp-forest  (video, about 4s)
- Need: Underwater kelp forest with sunlight and small fish swimming between the stalks
- Search: kelp forest underwater fish   (preferred source: Pexels)
- Save as: studio/public/footage/iceage-p05/kelp-forest.mp4
- Credit text to show: Footage: <author> / Pexels
- Then put the real author/source into credit="..." in studio/src/episodes/iceage-p05/shots.tsx

## 4. iceage-p07 / bone-needle  (image, about 3s)
- Need: Museum photo of an Ice Age bone sewing needle with an eye (North America)
- Search: paleoindian bone needle ice age archaeology   (preferred source: Wikimedia Commons)
- Save as: studio/public/footage/iceage-p07/bone-needle.jpg
- Credit text to show: Photo: <author> / Wikimedia Commons
- Then put the real author/source into credit="..." in studio/src/episodes/iceage-p07/shots.tsx

## 5. iceage-p09 / short-faced-bear  (image, about 4s)
- Need: Museum skeleton of a giant short-faced bear (Arctodus simus)
- Search: Arctodus simus skeleton museum   (preferred source: Wikimedia Commons)
- Save as: studio/public/footage/iceage-p09/short-faced-bear.jpg
- Credit text to show: Photo: <author> / Wikimedia Commons
- Then put the real author/source into credit="..." in studio/src/episodes/iceage-p09/shots.tsx

## 6. iceage-p10 / smilodon-skull  (image, about 4s)
- Need: Museum Smilodon skull or skeleton with both long saber teeth visible
- Search: Smilodon skull museum   (preferred source: Wikimedia Commons)
- Save as: studio/public/footage/iceage-p10/smilodon-skull.jpg
- Credit text to show: Photo: <author> / Wikimedia Commons
- Then put the real author/source into credit="..." in studio/src/episodes/iceage-p10/shots.tsx

## 7. iceage-p12 / atlatl-museum  (image, about 1.5s)
- Need: Museum photo of an atlatl (spear-thrower) with a dart or hook visible
- Search: atlatl spear thrower museum   (preferred source: Wikimedia Commons)
- Save as: studio/public/footage/iceage-p12/atlatl-museum.jpg
- Credit text to show: Photo: <author> / Wikimedia Commons
- Then put the real author/source into credit="..." in studio/src/episodes/iceage-p12/shots.tsx

## 8. iceage-p13 / naco-mammoth  (image, about 3s)
- Need: Photo of the Naco mammoth kill site in Arizona, or a mammoth skeleton with stone spear points
- Search: Naco mammoth kill site Arizona Clovis   (preferred source: Wikimedia Commons)
- Save as: studio/public/footage/iceage-p13/naco-mammoth.jpg
- Credit text to show: Photo: <author> / Wikimedia Commons
- Then put the real author/source into credit="..." in studio/src/episodes/iceage-p13/shots.tsx

## 9. iceage-p13 / manis-bone-point  (image, about 1.5s)
- Need: Photo of the Manis mastodon rib with the bone point embedded in it (Washington State), or the replica
- Search: Manis mastodon rib bone point Sequim   (preferred source: Wikimedia Commons)
- Save as: studio/public/footage/iceage-p13/manis-bone-point.jpg
- Credit text to show: Photo: <author> / Wikimedia Commons
- Then put the real author/source into credit="..." in studio/src/episodes/iceage-p13/shots.tsx

## 10. iceage-p16 / anzick-site  (image, about 2.4s)
- Need: Photo of the Anzick site in Montana (rock shelter / bluff near Wilsall where the Clovis burial was found), or the monument/marker
- Search: Anzick site Wilsall Montana Clovis burial   (preferred source: Wikimedia Commons)
- Save as: studio/public/footage/iceage-p16/anzick-site.jpg
- Credit text to show: Photo: <author> / Wikimedia Commons
- Then put the real author/source into credit="..." in studio/src/episodes/iceage-p16/shots.tsx

## 11. iceage-p17 / hoyo-negro  (image, about 1.2s)
- Need: Photo of the Hoyo Negro pit in the Sac Actun cave system, Mexico (divers with lights over the dark pit, or the Naia skeleton in the cave)
- Search: Hoyo Negro Naia skeleton cave Mexico divers   (preferred source: Wikimedia Commons)
- Save as: studio/public/footage/iceage-p17/hoyo-negro.jpg
- Credit text to show: Photo: <author> / Wikimedia Commons
- Then put the real author/source into credit="..." in studio/src/episodes/iceage-p17/shots.tsx

## Aakhri step
```
cd what-if-studio
python scripts/footage.py scan
python scripts/footage.py status iceage-p03 && python scripts/footage.py status iceage-p05 && python scripts/footage.py status iceage-p07 && python scripts/footage.py status iceage-p09 && python scripts/footage.py status iceage-p10 && python scripts/footage.py status iceage-p12 && python scripts/footage.py status iceage-p13
git add -A && git commit -m "[muse] iceage: footage added" && git push
```
Jo slot MISSING ho woh owner ko batao.
