#!/bin/bash
# Render Pip's Bible Stories channel art (pure inline SVG -> headless Chrome PNG).
set -e
# Paths are relative to the repo root (this script lives in <repo>/pips-bible-stories/design/channel-art).
# Override the browser with CHROME=/path/to/chrome (default: the macOS Google Chrome app).
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$HERE/../../.." && pwd)"
OUT="$REPO/output/Pip's Bible Stories/Channel Art"
SHOTS="$REPO/docs/screenshots"
T10="${T10:-${TMPDIR:-/tmp}/pips-channel-art-check}"
export T10
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
mkdir -p "$OUT" "$SHOTS" "$T10"
EP02="$REPO/output/Pip's Bible Stories/Bible Stories/Season 1/Ep02 - The Very First Garden"
render_ep02() {
  mkdir -p "$EP02"
  # the page links the piece PNGs relatively (../../bible-stories/public/pieces), so render it from this folder
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=1280,720 --screenshot="$EP02/Thumbnail.png" "file://$HERE/thumbnail-ep02.html" 2>/dev/null
  cp "$EP02/Thumbnail.png" "$SHOTS/ep02-thumb.png"
  # Short 1 cover (+ safe-zone check) and the overlays for the Remotion Ep02Short / Ep02Short2 / Ep02Short3
  # (Short 2 / 3 covers: bible-stories/scripts/render_covers.sh ep02). The cover pages link the piece PNGs too.
  local PUB="$REPO/pips-bible-stories/bible-stories/public/short"
  mkdir -p "$PUB"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=1080,1920 --screenshot="$EP02/Short 1 cover.png" "file://$HERE/shorts-cover-ep02.html" 2>/dev/null
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=1080,1920 --screenshot="$PUB/ep02-short1-card-bg.png" "file://$HERE/short1-card-bg-ep02.html" 2>/dev/null
  # the check page is written to $T10 and links the pieces relative to this folder: copy it here to render, then remove
  cp "$T10/shorts-cover-ep02-check.html" "$HERE/.shorts-cover-ep02-check.html"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=1080,1920 --screenshot="$SHOTS/ep02-short-cover-check.png" "file://$HERE/.shorts-cover-ep02-check.html" 2>/dev/null
  rm -f "$HERE/.shorts-cover-ep02-check.html"
  for n in short1-hook short2-hook short3-hook; do
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --default-background-color=00000000 --window-size=1080,1920 --screenshot="$PUB/ep02-$n.png" "file://$HERE/${n%%-hook}-hook-ep02.html" 2>/dev/null
  done
}
# `render.sh ep02` renders only Ep02's art (Ep01 and channel art untouched)
if [ "$1" = "ep02" ]; then
  python3 "$HERE/channel-art-gen.py" ep02
  render_ep02
  echo rendered ep02
  exit 0
fi
python3 "$HERE/channel-art-gen.py"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=800,800 --screenshot="$OUT/profile-youtube-800.png" "file://$HERE/profile.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=2560,1440 --screenshot="$OUT/banner-youtube-2560x1440.png" "file://$HERE/banner.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=2560,1440 --screenshot="$SHOTS/ep01-banner-check.png" "file://$T10/banner-check.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1280,720 --screenshot="$OUT/playlist-in-the-beginning-1280x720.png" "file://$HERE/playlist-in-the-beginning.html" 2>/dev/null
EP01="$REPO/output/Pip's Bible Stories/Bible Stories/Season 1/Ep01 - In the Beginning"
mkdir -p "$EP01"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1080,1920 --screenshot="$EP01/Short 1 cover.png" "file://$HERE/shorts-cover-ep01.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1080,1920 --screenshot="$SHOTS/ep01-short-cover-check.png" "file://$T10/shorts-cover-ep01-check.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1280,720 --screenshot="$EP01/Thumbnail.png" "file://$HERE/thumbnail-ep01.html" 2>/dev/null
cp "$EP01/Thumbnail.png" "$SHOTS/ep01-thumb.png"
# Short 1 overlays for the Remotion Ep01Short (transparent hook + brand lettering, and the card background)
PUB="$REPO/pips-bible-stories/bible-stories/public/short"
mkdir -p "$PUB"
for n in hook brand; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --default-background-color=00000000 --window-size=1080,1920 --screenshot="$PUB/ep01-short1-$n.png" "file://$HERE/short1-$n-ep01.html" 2>/dev/null
done
# Shorts 2 and 3 hook lettering (Task 11). Their covers ("Short 2 cover.png", "Short 3 cover.png") are frame 0 of
# Ep01Short2 / Ep01Short3 with {"cover": true}: see bible-stories/scripts/render_covers.sh.
for n in 2 3; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --default-background-color=00000000 --window-size=1080,1920 --screenshot="$PUB/ep01-short$n-hook.png" "file://$HERE/short$n-hook-ep01.html" 2>/dev/null
done
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1080,1920 --screenshot="$PUB/ep01-short1-card-bg.png" "file://$HERE/short1-card-bg-ep01.html" 2>/dev/null
render_ep02
echo rendered
