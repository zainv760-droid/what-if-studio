# MUSE: iceage video, footage (abhi tayyar parts: iceage-p01 se iceage-p05 tak)

Tum (Muse) PC par ho: internet aur files tumhare paas hain. Neeche ke 3 files download karo.
Baqi parts abhi bane NAHI, is liye poori video join mat karo.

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

## Aakhri step
```
cd what-if-studio
python scripts/footage.py scan
python scripts/footage.py status iceage-p03 && python scripts/footage.py status iceage-p05
git add -A && git commit -m "[muse] iceage: footage added" && git push
```
Jo slot MISSING ho woh owner ko batao.
