# MUSE: iceage video, footage (abhi sirf p01-p04 tayyar hain)

Is waqt sirf neeche wali 2 photos chahiye (iceage-p03). p01, p02, p04 mein koi footage slot nahi.
Baqi parts (p05-p20) abhi bane NAHI, is liye poori video ka render/join abhi mat karo.
Photo aane ke baad shots.tsx (iceage-p03, S18 aur S23) mein credit="..." ka <author>/<source> asli naam se badlo.

---

# MUSE TASKS: footage for "iceage-p03"

You (Muse) have internet and file access on the owner's PC. Do ALL tasks below, then run the last command.

Save every file into:  studio/public/footage/iceage-p03/   (the file name MUST be exactly the id, keep the extension)

Rules: use only free-to-use sources (Pexels, Pixabay, Wikimedia Commons, NASA, Unsplash). 1920x1080 or bigger, landscape.
Videos: trim to the requested length (ffmpeg -ss <start> -t <seconds> -c copy or re-encode to h264 mp4, no audio needed).
Photos: jpg/png. Do NOT use watermarked or paid previews. Write the real author name + source for the credit.

## 1. nm-footprints  (image, about 3s)
- Need: Fossil human footprints at White Sands, New Mexico (close view)
- Search: White Sands fossil human footprints New Mexico NPS   (preferred source: Wikimedia Commons / NPS)
- Save as: studio/public/footage/iceage-p03/nm-footprints.jpg
- Credit text to show: Photo: <author> / <source>  (if the real author differs, tell the owner the right credit)

## 2. clovis-point  (image, about 3s)
- Need: Museum photo of a Clovis fluted stone spear point on a plain background
- Search: Clovis point fluted spear point museum   (preferred source: Wikimedia Commons)
- Save as: studio/public/footage/iceage-p03/clovis-point.jpg
- Credit text to show: Photo: <author> / Wikimedia Commons  (if the real author differs, tell the owner the right credit)

## LAST STEP (after all files are saved)
```
cd what-if-studio
python scripts/footage.py scan
python scripts/footage.py status iceage-p03
git add -A && git commit -m "[muse] iceage-p03: footage added" && git push
```
Then tell the owner which slots are still MISSING (if any) and the final credits you used.
