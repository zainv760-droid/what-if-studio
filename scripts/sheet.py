"""Contact sheets of the storyboard stills: 3x3 per sheet at 640x360, captioned. Run from studio/:
   python3 ../scripts/sheet.py bunker-p11 [first_shot_number last_shot_number]
Writes out/<slug>/sheet_01.jpg ... (view these instead of the 3000 px wide storyboard.jpg)."""
import sys, os, glob
from PIL import Image, ImageDraw
slug = sys.argv[1]
d = f'out/{slug}/board'
files = sorted(glob.glob(f'{d}/S*.png'), key=lambda f: int(os.path.basename(f)[1:-4]))
if len(sys.argv) > 3:
    a, b = int(sys.argv[2]), int(sys.argv[3])
    files = [f for f in files if a <= int(os.path.basename(f)[1:-4]) <= b]
W, H = 640, 360
for n in range(0, len(files), 9):
    sheet = Image.new('RGB', (W * 3, H * 3), (20, 20, 20))
    for i, f in enumerate(files[n:n + 9]):
        im = Image.open(f).convert('RGB').resize((W, H))
        dr = ImageDraw.Draw(im)
        dr.rectangle([0, 0, 90, 26], fill=(0, 0, 0))
        dr.text((6, 6), os.path.basename(f)[:-4], fill=(255, 255, 255))
        sheet.paste(im, ((i % 3) * W, (i // 3) * H))
    out = f'out/{slug}/sheet_{n // 9 + 1:02d}.jpg'
    sheet.save(out, quality=85)
    print(out)
