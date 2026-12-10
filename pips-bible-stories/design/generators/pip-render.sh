#!/bin/bash
set -e
python3 /Users/chinoyoung/Code/creator/pips-bible-stories/design/generators/pip-gen.py
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --screenshot=/Users/chinoyoung/Code/creator/docs/screenshots/ep01-pip-sheet.png file:///Users/chinoyoung/Code/creator/pips-bible-stories/design/characters/pip-sheet.html 2>/dev/null
# zoom crops via viewBox into $SCRATCH (default /tmp/pips-design-scratch)
S=${SCRATCH:-/tmp/pips-design-scratch}; mkdir -p "$S"; cd "$S"
for spec in "turn 620 80 1270 320" "expr 620 400 1270 310" "pose 620 710 1270 350" "left 30 80 560 980"; do
  set -- $spec
  W=$(python3 -c "print(round($4*2))"); H=$(python3 -c "print(round($5*2))")
  sed "s#width=\"1920\" height=\"1080\" viewBox=\"0 0 1920 1080\"#width=\"$W\" height=\"$H\" viewBox=\"$2 $3 $4 $5\"#; s#width: 1920px; height: 1080px#width: ${W}px; height: ${H}px#" /Users/chinoyoung/Code/creator/pips-bible-stories/design/characters/pip-sheet.html > zoom-$1.html
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --window-size=$W,$H --screenshot=$S/crop-$1.png file://$S/zoom-$1.html 2>/dev/null
done
echo done
