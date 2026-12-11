#!/usr/bin/env python3
"""
Cuts the home page's keyboard pictures out of the iPhone captures made for the
App Store (Release build of iOS 1.1, all 1320 x 2868). They are kept outside
this repository; give their directory as the first argument.

    python3 scripts/feature-shots.py path/to/store-captures [path/to/more]

Each picture is the keyboard alone, in the outline iOS draws it in: small
corners at the top, the screen's own corners at the bottom.

The outline is geometry, not colour. It is measured once, to a fraction of a
pixel, from the one capture where the keyboard's edge is unambiguous (the light
system keyboard, grey on the app's white), drawn as a smooth shape, and laid
over every capture. Nothing inside a picture can change the cut, so a photo
theme with black in it keeps all of it. Keying out the app's background colour
instead punched holes wherever a picture touched that colour.

The plates (a `plates` directory beside the captures) are keyboards from the same phone
that were cut out earlier, by colour; three illustrated themes exist only there.
They are given the same outline as the rest, so every keyboard on the page has
one shape.

Six more themes were captured for this page on 2026-12-11, on the same
simulator with the same build, with the same capture scripts: for each, `capture.sh <udid> <dir> light|dark`, then
`scene testApplyTheme SHOT_THEME=<id> SHOT_SEGMENT=<collection>`, then `scene
testVideo "SHOT_STEPS=wait:1.5|type:<keys>|wait:1.6|shot:kb-<id>"`. They are not
with the store captures; give their directory as the second argument to cut them again.
Without it they are left as they are.
Look at each capture before cutting it: three others (Mirror Lake, a Daylight
gradient, a plain colour) came back as the system keyboard, the theme not yet
through to the keyboard when the picture was taken, and were left out.

Output: src/assets/keyboards/<name>.png; Astro makes AVIF and WebP at build time.
"""
import math
import sys
from functools import lru_cache
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

if len(sys.argv) < 2:
    sys.exit(__doc__)
SRC = Path(sys.argv[1])
MORE_SRC = Path(sys.argv[2]) if len(sys.argv) > 2 else None
OUT = Path(__file__).resolve().parent.parent / 'src/assets/keyboards'
OUT.mkdir(parents=True, exist_ok=True)

REFERENCE = 'cr-kb-system-bondhu.png'

# name: (capture, the keyboard's first row). Every keyboard capture has its
# keyboard at the same height on this phone; the GIF panel stands taller. The
# rows are where the light captures show the edge (checked below); a dark
# keyboard's first two rows there are black, which the inset below clears. The
# voice panel is white on the app's white and shows no edge at all.
CUTS = {
    'native-light': ('cr-kb-system-bondhu.png', 1828),
    'theme-sunfall': ('cr-kb-sunfall-akash.png', 1828),
    'theme-blue': ('cr-kb-blue-chobi.png', 1828),
    'theme-purple': ('cr-kb-purple-golpo.png', 1828),
    'theme-red': ('cr-kb-red-shubho.png', 1828),
    'theme-pink': ('kb-a.png', 1828),
    'theme-navy': ('kb-d.png', 1828),
    'theme-saffron': ('kb-saffron.png', 1828),
    'photo': ('kb-photo-dark.png', 1828),
    'gifs': ('gifs-biral.png', 1594),
}

# name: (capture in the second directory, appearance, collection, keys typed).
MORE = {
    'theme-boreal': ('kb-illustrated_borealLights.png', 'dark', 'Illustrated', 'tara'),
    'theme-lookout': ('kb-illustrated_lookoutValley.png', 'light', 'Illustrated', 'pahar'),
    'theme-monsoon': ('kb-illustrated_monsoonReach.png', 'dark', 'Illustrated', 'megh'),
    'theme-dunes': ('kb-illustrated_silkenDunes.png', 'light', 'Illustrated', 'bali'),
    'theme-reeds': ('kb-illustrated_silverReeds.png', 'light', 'Illustrated', 'batas'),
    'theme-magenta': ('kb-dark_gradient_17.png', 'dark', 'After Dark', 'gan'),
}

# name: plate. Already cut to the keyboard, with a few rows to spare at the top.
PLATES = {
    'theme-mangrove': 'kb-mangrove.png',
    'theme-saffron-night': 'kb-saffron-night.png',
    'theme-tea': 'kb-tea.png',
}

BOTTOM = 320  # size of the region the screen's corner is measured in
TOP = 80      # size of the region the keyboard's top corner is measured in
SCALE = 4     # the outline is drawn this much larger, then reduced, to antialias it
# The light keyboard has a hairline a shade darker than itself around its edge;
# the dark keyboards have none and begin where the hairline ends. The outline is
# measured at the hairline's outer side and drawn this far inside it, so it sits
# on the keyboard's own fill in both: no hairline, no sliver of the app's black.
INSET = 2.25


def load(file: str) -> np.ndarray:
    return np.asarray(Image.open(SRC / file).convert('RGB')).astype(float)


def ink(rgb: np.ndarray, bg: np.ndarray) -> np.ndarray:
    """How far each pixel is from the app's background colour."""
    return np.abs(rgb - bg).max(axis=-1)


def top_edge(rgb: np.ndarray) -> int:
    """The keyboard's first row: the row after the last whole row of background."""
    bg = rgb[-1, 0]
    for y in range(rgb.shape[0] - 1, 0, -1):
        if ink(rgb[y], bg).max() <= 3:
            return y + 1
    raise ValueError('no background row above the keyboard')


def edge_at(line: np.ndarray, full: float) -> float:
    """Where along a scan line, coming from outside, the keyboard begins.

    The first pixel that is not background is the edge pixel; how much of the
    keyboard's colour it carries says how much of it the keyboard covers.
    """
    hits = np.nonzero(line > 3)[0]
    if hits.size == 0:
        return math.inf
    i = hits[0]
    return i + 1.0 - min(1.0, line[i] / full)


def left_corner(d: np.ndarray, rows: np.ndarray, size: int, full: float, centre):
    """Points on the keyboard's left edge where it curves, in order of angle.

    Rows are scanned in from the side and columns in from the top or bottom.
    Each scan is only exact where it meets the edge squarely, so a point is kept
    from whichever scan meets the curve at under 45 degrees there.
    """
    cx, cy = centre
    top_corner = cy > rows.mean()
    points = []
    for y in rows:  # rows, scanned in from the side
        x = edge_at(d[y, :size], full)
        if math.isfinite(x) and abs(x - cx) >= abs(y + 0.5 - cy):
            points.append((x, y + 0.5))
    for x in range(size):  # columns, scanned in from the top or the bottom
        line = d[rows, x] if top_corner else d[rows[::-1], x]
        t = edge_at(line, full)
        if not math.isfinite(t):
            continue
        y = rows[0] + t if top_corner else rows[-1] + 1 - t
        if abs(x + 0.5 - cx) < abs(y - cy):
            points.append((x + 0.5, y))
    return sorted(points, key=lambda p: math.atan2(p[1] - cy, p[0] - cx) % (2 * math.pi))


def measure():
    rgb = load(REFERENCE)
    h, w, _ = rgb.shape
    bg = rgb[-1, 0]
    d = ink(rgb, bg)
    top = top_edge(rgb)
    full = float(np.median(d[top + 300: h - 400, 4]))  # the keyboard's grey, at its edge
    rows_top = np.arange(top - 4, top + TOP)
    rows_bottom = np.arange(h - BOTTOM, h)
    tl = left_corner(d, rows_top, TOP, full, (TOP, top + TOP))
    bl = left_corner(d, rows_bottom, BOTTOM, full, (BOTTOM, h - BOTTOM))
    return w, h, top, tl, bl


W, H, REF_TOP, TOP_LEFT, BOTTOM_LEFT = measure()


@lru_cache
def outline(top: int) -> np.ndarray:
    """Alpha for a keyboard whose first row is `top`, from that row to the bottom."""
    shift = top - REF_TOP
    tl = [(x, y + shift) for x, y in TOP_LEFT]           # left side, round to the top edge
    tr = [(W - x, y) for x, y in reversed(tl)]           # top edge, round to the right side
    br = [(W - x, y) for x, y in reversed(BOTTOM_LEFT)]  # right side, round to the bottom edge
    bl = BOTTOM_LEFT                                     # bottom edge, round to the left side
    # Clockwise; the straight sides and edges join the corners by themselves.
    polygon = tl + tr + br + bl
    canvas = Image.new('1', (W * SCALE, (H - top) * SCALE), 0)
    ImageDraw.Draw(canvas).polygon([(x * SCALE, (y - top) * SCALE) for x, y in polygon], fill=1)
    inside = np.asarray(canvas)
    # Move the whole edge in by INSET, the flat sides and bottom with it, so the
    # corners run into them without a step.
    inside = ndimage.distance_transform_edt(np.pad(inside, 1)) [1:-1, 1:-1] > INSET * SCALE
    small = Image.fromarray(inside.astype(np.uint8) * 255).resize((W, H - top), Image.Resampling.BOX)
    return np.asarray(small).astype(float) / 255


def cut(pixels: np.ndarray, top: int) -> np.ndarray:
    alpha = outline(top)
    return np.dstack([pixels[top:], alpha * 255]).round().astype(np.uint8)


for name, (file, top) in CUTS.items():
    pixels = load(file)
    if pixels[-1, 0].mean() > 128:  # a light capture shows its edge: check the row
        assert top_edge(pixels) == top, (name, top_edge(pixels), top)
    out = cut(pixels, top)
    Image.fromarray(out, 'RGBA').save(OUT / f'{name}.png', optimize=True)
    print(f'{name:14} {out.shape[1]}x{out.shape[0]}  from row {top} of {file}')

for name, (file, *_) in MORE.items():
    if MORE_SRC is None or not (MORE_SRC / file).exists():
        print(f'{name:14} left as it is: no {file}')
        continue
    pixels = np.asarray(Image.open(MORE_SRC / file).convert('RGB')).astype(float)
    assert pixels.shape[:2] == (H, W), (name, pixels.shape)
    out = cut(pixels, 1828)
    Image.fromarray(out, 'RGBA').save(OUT / f'{name}.png', optimize=True)
    print(f'{name:14} {out.shape[1]}x{out.shape[0]}  from row 1828 of {file}')

KEYBOARD = H - 1828  # rows in an ordinary keyboard
for name, file in PLATES.items():
    plate = np.asarray(Image.open(SRC.parent / 'plates' / file).convert('RGBA')).astype(float)
    plate = plate[-KEYBOARD:]
    alpha = outline(1828)
    # A plate cut by colour ends a pixel or so inside this outline in places
    # (a dark keyboard's edge was keyed out with the app's black). Those
    # pixels take the colour of the nearest one that is picture.
    hole = plate[..., 3] <= 250
    assert (hole & (alpha > 0.5)).sum() < 2000, name
    _, (ys, xs) = ndimage.distance_transform_edt(hole, return_indices=True)
    plate = plate[ys, xs]
    out = np.dstack([plate[..., :3], alpha * 255]).round().astype(np.uint8)
    Image.fromarray(out, 'RGBA').save(OUT / f'{name}.png', optimize=True)
    print(f'{name:14} {out.shape[1]}x{out.shape[0]}  from plate {file}')
