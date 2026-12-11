#!/usr/bin/env python3
"""Captures the Android keyboard in its own themes, for the home page's themes.

    python3 scripts/feature-shots-android.py [theme ...]

Needs the obadh-android checkout beside this one, its debug build installed on
a running phone emulator (the `obadh-api35` AVD, 1080 x 2340), adb on the path
and Pillow. The emulator should be on gesture navigation, which is what most
phones show under a keyboard:

    adb shell cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.gestural

(and `...navbar.threebutton` to put it back).

Nothing is drawn. For each theme the script sets the theme through the app's
debug probe, opens the probe's text field, types a word on the keyboard and
takes a screenshot; the picture is that screenshot from the keyboard's first
row down, with the screen's corners rounded as a phone's glass rounds them.
The words in the suggestion strip are the keyboard's own for the keys typed.

Writes src/assets/keyboards/android/<theme>.png.
"""
import importlib.util
import io
import subprocess
import sys
import time
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'src/assets/keyboards/android'
PROBE = ROOT.parent / 'obadh-android/scripts/test-native-keyboard.py'

# Theme id (ObadhThemeCatalog.kt in obadh-android) and the keys typed over it.
THEMES = {
    'dark_gradient_1': 'kemon',      # Violet Supernova
    'light_gradient_7': 'golpo',     # Honey Lavender
    'dark_gradient_21': 'bhalo',     # Bluegrass Aurora
    'light_gradient_1': 'bondhu',    # Rosewater Horizon
    'teal': 'akash',                 # Jade Lagoon
    'dark_gradient_22': 'chobi',     # Twilight Ember
    'light_gradient_14': 'nodi',     # Seaside Sunrise
    'dark_gradient_28': 'shubho',    # Ember Nebula
    'light_gradient_8': 'pata',      # Clover Blush
    'black': 'rat',                  # Obsidian Ink
    'light_gradient_11': 'shopno',   # Lavender Sunrise
    'dark_gradient_17': 'gan',       # Magenta Afterdark
    'light_gradient_24': 'brishti',  # Mint Nebula
    'dark_gradient_14': 'shagor',    # Indigo Estuary
    'light_gradient_9': 'alo',       # Apricot Glow
    'dark_gradient_10': 'bon',       # Abyssal Teal
    'sand': 'cithi',                 # Desert Silk
    'dark_gradient_25': 'tara',      # Aurora Rift
    'default': 'kotha',              # the system's light keyboard
}
# The glass of a phone: barely rounded where the keyboard meets the app, and
# the screen's own corners at the bottom. Pixels, on a 1080-wide screen.
TOP_RADIUS, BOTTOM_RADIUS = 44, 104

spec = importlib.util.spec_from_file_location('native', PROBE)
n = importlib.util.module_from_spec(spec)
spec.loader.exec_module(n)


def screenshot():
    return Image.open(io.BytesIO(subprocess.check_output(['adb', 'exec-out', 'screencap', '-p']))).convert('RGB')


def outline(size):
    """White where the keyboard is, in a phone's rounded corners."""
    width, height = size
    scale = 4
    mask = Image.new('L', (width * scale, height * scale), 0)
    draw = ImageDraw.Draw(mask)
    top, bottom = TOP_RADIUS * scale, BOTTOM_RADIUS * scale
    draw.rounded_rectangle((0, 0, width * scale - 1, height * scale - 1), radius=top, fill=255)
    lower = Image.new('L', mask.size, 0)
    ImageDraw.Draw(lower).rounded_rectangle((0, 0, width * scale - 1, height * scale - 1), radius=bottom, fill=255)
    half = height * scale // 2
    mask.paste(lower.crop((0, half, width * scale, height * scale)), (0, half))
    return mask.resize(size, Image.LANCZOS)


def capture(theme, keys):
    name = 'obadh_' + theme
    n.command('configure', **{'native.theme_colors': name, 'native.theme_colors_night': name})
    n.start('bn')
    n.type_text(keys)
    n.screen()  # waits for the keyboard to be idle
    time.sleep(0.7)
    shot = screenshot()
    # The keyboard starts where the probe's plain page ends.
    page = shot.getpixel((shot.width // 2, shot.height // 2))
    assert max(page) - min(page) < 12 and min(page) > 200, ('not the probe page', page)
    top = next(y for y in range(shot.height // 2, shot.height)
               if ImageChops.difference(shot.crop((0, y, shot.width, y + 1)),
                                        Image.new('RGB', (shot.width, 1), page)).getbbox())
    keyboard = shot.crop((0, top, shot.width, shot.height))
    assert 700 < keyboard.height < 1000, ('unexpected keyboard height', keyboard.height)
    keyboard.putalpha(outline(keyboard.size))
    keyboard.save(OUT / f'{theme}.png', optimize=True)
    print(theme, keyboard.size, flush=True)


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    n.shell('ime', 'set', n.PACKAGE + '/.keyboard.ObadhInputMethodService')
    wanted = sys.argv[1:] or list(THEMES)
    for theme in wanted:
        capture(theme, THEMES[theme])
    # Leave the keyboard as the repository's own tests expect to find it.
    n.command('configure', **{'native.theme_colors': 'obadh_default', 'native.theme_colors_night': 'obadh_default'})
