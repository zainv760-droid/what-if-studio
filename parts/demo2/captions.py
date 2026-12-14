"""Word-by-word captions (exact script words), timed on the real speech segments in meta.json."""
import numpy as np
from PIL import Image, ImageDraw
from engine.core import font

PHRASES = [   # (start, end, words)
    (0.00, 1.38, "Day three thousand, six hundred"), (1.38, 2.16, "and fifty-two."),
    (2.86, 4.12, "Your little sister is falling."), (4.89, 6.44, "She is ten steps behind you."),
    (7.28, 8.81, "You can hear her scream your name."), (10.12, 11.74, "And your legs keep walking away."),
    (13.28, 14.69, "Ten years earlier, she is six,"), (15.52, 17.08, "and she is eating cereal on the porch."),
    (17.92, 18.76, "You are eighteen."), (20.21, 22.04, "Lily has a fever nobody can explain."),
    (22.82, 24.25, "Three doctors have shrugged."), (24.25, 25.86, "The fourth will not look you in the eye."),
    (27.08, 28.92, "That night, an old woman at the bus stop"), (28.92, 30.61, "holds out a thin iron anklet."),
]
HOT = {'falling.', 'scream', 'away.', 'fever', 'shrugged.', 'eye.', 'anklet.'}   # shown in red


def caption(img, t):
    for k, (a, b, text) in enumerate(PHRASES):
        nxt = PHRASES[k + 1][0] if k + 1 < len(PHRASES) else 99
        if a <= t < min(b + .35, nxt):
            break
    else:
        return img
    words = text.split()
    weight = np.cumsum([0] + [len(w) + 2 for w in words]) / sum(len(w) + 2 for w in words)
    cur = max(i for i in range(len(words)) if t >= a + (b - a) * .95 * weight[i])
    pop = 1 + .10 * max(0, 1 - (t - a) / .14)
    pil = Image.fromarray(img[:, :, ::-1]); d = ImageDraw.Draw(pil)
    size = 46
    while d.textlength(text.upper(), font=font(size)) > 1140: size -= 2
    f = font(size * pop); up = [w.upper() for w in words]
    space = d.textlength(' ', font=f) * 1.25
    widths = [d.textlength(w, font=f) for w in up]
    x = 640 - (sum(widths) + space * (len(up) - 1)) / 2
    for i, (w, wd) in enumerate(zip(up, widths)):
        col = (255, 255, 255)
        if i == cur: col = (255, 80, 70) if words[i] in HOT else (255, 218, 50)
        d.text((x, 662), w, font=f, fill=col, anchor='lm', stroke_width=6, stroke_fill=(12, 12, 16))
        x += wd + space
    return np.array(pil)[:, :, ::-1].copy()
