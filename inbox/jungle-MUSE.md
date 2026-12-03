# MUSE: jungle video ka final MP4 banao (poora kaam, ek hi file mein)

Tum (Muse) PC par ho: internet, files, terminal sab tumhare paas hai. Neeche ke steps ORDER se karo. Koi step skip mat karna.
Video: "jungle" (33 second ka hook), voice aur sound repo mein pehle se tayyar hain, sirf footage lagana aur render karna hai.

## Step 0: tools check
Node.js 18+, Python 3, Git, ffmpeg install hone chahiye (`node -v`, `python --version`, `git --version`, `ffmpeg -version`).
Jo missing ho woh install karo. Git Bash use karo (bash commands ke liye).

## Step 1: repo lo
```
git clone https://github.com/zainv760-droid/what-if-studio.git
cd what-if-studio
bash setup.sh
```
Repo pehle se hai to: `cd what-if-studio && git pull`.

## Step 2: footage download karo (1 clip)
Har file yahan save hogi: `studio/public/footage/jungle-p01/` (file ka naam bilkul wahi jo neeche likha hai).
Sirf free sources: Pexels, Pixabay, Wikimedia Commons, NASA. 1920x1080 ya bari, landscape, bina watermark.
Video clip KAM SE KAM 4 second ki ho (chhoti hui to render fail ho sakta hai). Audio ki zaroorat nahi.
Agar clip bari hai to ffmpeg se trim karo: `ffmpeg -ss 0 -t 6 -i in.mp4 -c:v libx264 -pix_fmt yuv420p -an out.mp4`

## 1. congo-canopy  (video, about 4s)
- Need: Aerial shot flying over the Congo rainforest canopy, mist between the trees
- Search: congo rainforest aerial drone canopy mist   (preferred source: Pexels)
- Save as: studio/public/footage/jungle-p01/congo-canopy.mp4
- Credit text to show: Footage: <author> / Pexels  (if the real author differs, tell the owner the right credit)


## Step 3: footage register karo aur check karo
```
python scripts/footage.py scan
python scripts/footage.py status jungle-p01
```
`status` mein `OK congo-canopy` aana chahiye. MISSING aaye to Step 2 dobara karo. MISSING ke saath render mat karna.

## Step 4: credit likho
File kholo: `studio/src/episodes/jungle-p01/shots.tsx`. Shot S1 mein `credit="Footage: <author> / Pexels"` hai.
`<author>` ki jagah us clip ke asli photographer/uploader ka naam likho (jis page se download kiya wahan likha hota hai).
Agar source Pexels nahi tha to `Pexels` bhi sahi source se badlo (Pixabay, Wikimedia Commons...).

## Step 5: final render
```
cd studio
python ../scripts/master.py jungle-p01
```
Yeh render karta hai aur awaaz ko -14 LUFS par master karta hai. Kuch minute lagte hain.
Agar "browser" ka error aaye to `REMOTION_BROWSER` environment variable chrome.exe ke path par set karo aur dobara chalao.

Final file: `studio/out/jungle-p01/jungle-p01-final.mp4`

## Step 6: check karo (zaroori)
- Video lagbhag 33-34 second ki ho, 1920x1080.
- Shuru mein asli Congo footage dikhe aur neeche credit likha ho. Placeholder (neeli dhaari wala "FOOTAGE" dabba) NAHI dikhna chahiye.
- Awaaz saaf ho (voice, halki sound effects aur music), koi jagah kati hui ya bohat tez na ho.
- `studio/out/jungle-p01/report.json` mein loudness -14 LUFS ke qareeb ho.
Koi masla ho to uska screenshot ya error owner ko batao. Final mp4 owner ko do aur bata do file kahan rakhi hai.

## Step 7: GitHub par save (optional)
Sirf code/credit ka badlav push karo (mp4 aur footage push NAHI karni, woh git mein nahi jaati):
`git add -A && git commit -m "[muse] jungle-p01: footage credit" && git push`
