#!/bin/bash
# usage: noah-render.sh            -> full render to docs/screenshots
#        noah-render.sh "x y w h" name -> zoom crop to $SCRATCH/noah-zoom-<name>.png
S=${SCRATCH:-/tmp/pips-design-scratch}; mkdir -p "$S"
H=/Users/chinoyoung/Code/creator/pips-bible-stories/design/characters/human-cast-noah-sheet.html
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p /Users/chinoyoung/Code/creator/docs/screenshots
if [ -z "$1" ]; then
  "$C" --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --screenshot=/Users/chinoyoung/Code/creator/docs/screenshots/ep01-human-cast-noah-sheet.png file://$H 2>&1 | tail -1
else
  sed "s/viewBox=\"0 0 1920 1080\"/viewBox=\"$1\"/" $H > $S/noah-zoom.html
  "$C" --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --screenshot=$S/noah-zoom-$2.png file://$S/noah-zoom.html 2>&1 | tail -1
fi
