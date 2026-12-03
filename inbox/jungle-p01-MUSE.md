# MUSE TASKS: footage for "jungle-p01"

You (Muse) have internet and file access on the owner's PC. Do ALL tasks below, then run the last command.

Save every file into:  studio/public/footage/jungle-p01/   (the file name MUST be exactly the id, keep the extension)

Rules: use only free-to-use sources (Pexels, Pixabay, Wikimedia Commons, NASA, Unsplash). 1920x1080 or bigger, landscape.
Videos: trim to the requested length (ffmpeg -ss <start> -t <seconds> -c copy or re-encode to h264 mp4, no audio needed).
Photos: jpg/png. Do NOT use watermarked or paid previews. Write the real author name + source for the credit.

## 1. congo-canopy  (video, about 4s)
- Need: Aerial shot flying over the Congo rainforest canopy, mist between the trees
- Search: congo rainforest aerial drone canopy mist   (preferred source: Pexels)
- Save as: studio/public/footage/jungle-p01/congo-canopy.mp4
- Credit text to show: Footage: <author> / Pexels  (if the real author differs, tell the owner the right credit)

## LAST STEP (after all files are saved)
```
cd what-if-studio
python scripts/footage.py scan
python scripts/footage.py status jungle-p01
git add -A && git commit -m "[muse] jungle-p01: footage added" && git push
```
Then tell the owner which slots are still MISSING (if any) and the final credits you used.
