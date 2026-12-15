"""p02 part-only props. Loaded by scenes.py (one-offs; shared things live in engine/extra)."""
import math
from engine.core import *
from engine.extra.props import X, ell

SKIN = (170, 200, 240)     # BGR
SLEEVE = (190, 150, 240)   # Lily's pink dress sleeve (BGR)

def _hand(img, cam, cx, cy, up, s=1.0, flip=False, t=0.0):
    """one small hand, palm to camera. up = 5 bools [thumb, index, middle, ring, pinky] (True = finger raised)."""
    o = X(cam, cx, cy, s, 0, flip)
    o.rect(img, -34, 40, 34, 230, SLEEVE)      # sleeve + arm going off the bottom edge
    o.rect(img, -26, 20, 26, 70, SKIN, ol=0)
    o.poly(img, ell(0, 0, 46, 52), SKIN)       # palm
    for i, x in enumerate((-30, -10, 10, 30)):  # index..pinky laid out left->right
        k = i + 1
        raised = up[k]
        h = (112 if k in (2, 3) else 100) if raised else 34
        w = 21 if k != 4 else 18
        bob = 3 * math.sin(t * 9 + i) if raised else 0
        o.ink(img, (x, -34), (x * 1.12 + bob, -34 - h), w, SKIN)
    tip = (-84, -34) if up[0] else (-52, -2)
    o.ink(img, (-36, 6), tip, 22, SKIN)        # thumb
    return o

def fingers(img, cam, cx, cy, n, s=1.0, t=0.0):
    """Lily counting: two small hands, n = 0..10 fingers up (right hand first: thumb, index ... then the left)."""
    n = max(0, min(10, int(n)))
    r = [n > i for i in range(5)]
    l = [n > 5 + i for i in range(5)]
    _hand(img, cam, cx - 190 * s, cy, l, s, True, t)
    _hand(img, cam, cx + 190 * s, cy, r, s, False, t + 1)
