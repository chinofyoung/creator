#!/bin/bash
# Covers for an episode's Shorts 2 and 3 (Short 1's cover is drawn by D/channel-art/render.sh): frame 0 of
# EpNNShort2 / EpNNShort3 (SpNNShort2 / SpNNShort3 for a special) with {"cover": true} (hook lettering on; Short 3's verse fully lit), so each cover matches
# its Short's first frame. The hook lettering comes from D/channel-art (render.sh -> public/short/epNN-short{2,3}-hook.png),
# the same generator as the Short 1 cover.
# Usage: scripts/render_covers.sh [ep01|ep02|ep03|ep04|sp01]   (default ep01; Node 22: export PATH=$HOME/.nvm/versions/node/v22.22.0/bin:$PATH)
set -e
HERE="$(cd "$(dirname "$0")/.." && pwd)"
REPO="$(cd "$HERE/../.." && pwd)"   # <repo>; this script lives in <repo>/pips-bible-stories/bible-stories/scripts
SEASON="$REPO/output/Pip's Bible Stories/Bible Stories/Season 1"
EP="${1:-ep01}"
case "$EP" in
  ep01) COMP=Ep01; DEST="$SEASON/Ep01 - In the Beginning" ;;
  ep02) COMP=Ep02; DEST="$SEASON/Ep02 - The Very First Garden" ;;
  ep03) COMP=Ep03; DEST="$SEASON/Ep03 - Noah Builds a Boat" ;;
  ep04) COMP=Ep04; DEST="$SEASON/Ep04 - Safe in the Ark" ;;
  sp01) COMP=Sp01; DEST="$(dirname "$SEASON")/Specials/The Very First Christmas" ;;
  *) echo "usage: scripts/render_covers.sh [ep01|ep02|ep03|ep04|sp01]" >&2; exit 1 ;;
esac
TMP="$(mktemp -d)"
cd "$HERE"
node scripts/render_frames.mjs "${COMP}Short2" 0 --out "$TMP" --prefix short2 --props '{"cover":true}'
node scripts/render_frames.mjs "${COMP}Short3" 0 --out "$TMP" --prefix short3 --props '{"cover":true}'
mkdir -p "$DEST"
cp "$TMP/short2-0.png" "$DEST/Short 2 cover.png"
cp "$TMP/short3-0.png" "$DEST/Short 3 cover.png"
rm -rf "$TMP"
echo "wrote Short 2 cover.png and Short 3 cover.png to $DEST"
