#!/bin/bash
# Cuts the home page's GIF and sticker picture out of simulator recordings of
# the real panel: Obadh's GIF search, live against KLIPY, on the iPhone the App
# Store captures were made on (1320 x 2868).
#
#   scripts/feature-clip.sh <recording.mov>@<from>+<seconds> [...]
#
# Each recording is one search, made with StoreScreenshotUITests/testVideo in
# obadh-ios, recording the simulator's screen meanwhile, with the steps
#
#   media:GIFs|query:<roman>|mark:gifs|wait:5|key:Stickers|mark:stickers|wait:5
#
# and the simulator in dark appearance, which is the keyboard that sits best on
# this site's ground. An argument names one unbroken stretch of a recording:
# the second it starts at and how long it runs. The marks, less the
# recording's start, say where the GIFs and the stickers are; the choice was
# then checked by eye. A stretch that runs across the `stickers` mark shows the
# tap from one tab to the other. Nothing in the picture is staged or drawn: the
# searches, the results and both tabs are the keyboard's own.
#
# The stretches are joined by short dissolves, and the last dissolves into the
# run-in of the first, so the last frame runs into the first.
#
# The searches on the page, and the command that cut them, are in
# scripts/feature-clip.txt.
#
# Writes public/media/gifs.mp4 (H.264; VP9 came out larger at the same quality),
# src/assets/keyboards/gifs-still.png (the first frame, cut to the keyboard's
# outline, which is what shows until the clip plays) and
# public/media/gifs-outline.png (that outline alone, which the clip is shown
# through). The outline is the one scripts/feature-shots.py measured.
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd)
out=$root/public/media
mkdir -p "$out"

TOP=1594          # the panel's first row in the capture
W=720 H=694       # 1320 x 1274, reduced
FADE=0.3
CRF=${CRF:-30}   # eleven searches in 22 seconds: about 800 KB
FPS=${FPS:-24}
calc() { python3 -c "print(round($1, 3))"; }
# Each stretch is read by seeking the recording (-ss), which is the clock the
# marks keep; the timestamps a filter sees in these files run ahead of it by
# whatever the screen stood still for before the test began. The simulator
# also records a frame only when the screen changes, so the frames are evened
# out and the last one held: a still moment must last as long as it did.
cut() { echo "fps=$FPS,tpad=stop_mode=clone:stop_duration=1,trim=0:$1,setpts=PTS-STARTPTS,crop=1320:1274:0:$TOP,scale=$W:$H:flags=lanczos"; }

inputs=() lengths=() graph="" n=0 first_mov="" first_from=""
for stretch in "$@"; do
  mov=${stretch%@*} span=${stretch##*@}
  from=${span%+*} len=${span##*+}
  inputs+=(-ss "$from" -t "$len" -i "$mov") lengths+=("$len")
  graph+="[$n:v]$(cut "$len")[s$n];"
  if [ $n -eq 0 ]; then first_mov=$mov first_from=$from; fi
  n=$((n + 1))
done
[ $n -gt 0 ] || { echo "usage: $0 <recording.mov>@<from>+<seconds> ..." >&2; exit 2; }

# The run-in to the first frame, which the last stretch dissolves into.
inputs+=(-ss "$(calc "$first_from - $FADE")" -t "$FADE" -i "$first_mov") lengths+=("$FADE")
graph+="[$n:v]$(cut "$FADE")[s$n];"

so_far=${lengths[0]} last=s0
for i in $(seq 1 $n); do
  graph+="[$last][s$i]xfade=transition=fade:duration=$FADE:offset=$(calc "$so_far - $FADE")[x$i];"
  last=x$i
  so_far=$(calc "$so_far + ${lengths[$i]} - $FADE")
done
graph+="[$last]format=yuv420p[v]"

ffmpeg -v error -y "${inputs[@]}" -filter_complex "$graph" -map '[v]' -an \
  -c:v libx264 -preset veryslow -crf "$CRF" -profile:v high -movflags +faststart "$out/gifs.mp4"

# The first frame, in the keyboard's outline.
frame=$(mktemp -t gifs-frame).png
ffmpeg -v error -y -ss "$first_from" -i "$first_mov" -frames:v 1 -vf "crop=1320:1274:0:$TOP" "$frame"
python3 -I - "$frame" "$root/src/assets/keyboards" "$out/gifs-outline.png" <<'PY'
import sys
from PIL import Image
frame, keyboards = sys.argv[1], sys.argv[2]
still = Image.open(frame).convert('RGB')
alpha = Image.open(f'{keyboards}/gifs.png').getchannel('A')
still.putalpha(alpha)
still.save(f'{keyboards}/gifs-still.png', optimize=True)
# The same outline on its own, as the alpha of a white picture: a CSS mask.
mask = Image.new('L', (720, 694), 255)
mask.putalpha(alpha.resize((720, 694), Image.LANCZOS))
mask.save(sys.argv[3], optimize=True)
PY
rm -f "$frame"
ls -la "$out"/gifs* | awk '{print $5, $9}'
ffprobe -v error -show_entries format=duration -of csv=p=0 "$out/gifs.mp4"
