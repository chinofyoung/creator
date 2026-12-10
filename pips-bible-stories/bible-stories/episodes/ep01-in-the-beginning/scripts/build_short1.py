#!/usr/bin/env python3
"""Build episodes/ep01-in-the-beginning/short1.json, the plan for Ep01Short (Short 1, "Who made everything?").

1080x1920 @ 30 fps, ~53 s:
  0.1 + 0.2   Pip's opening question, in the Short 1 cover's world, under the cover's hook lettering
  M1..M6      a vertical montage of Days 1-6 under music (Ep01 scenes re-framed; no VO; Pip's beak closed)
  10.1-10.3   "God made everything, and it was very good. And that includes you." / "...Including me?" / "Including you, Pip."
  CARD        the "Pip's Bible Stories" card (cover world + brand lettering)

VO segments keep the Ep01 timeline's own lengths and VO offsets, so the same mouth tracks and the same
check_mix.py work on the Short (segments with `audio` + `voStartFrame` + `voDurationSec`, absolute frames).
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
EP = os.path.dirname(HERE)
T = {s["id"]: s for s in json.load(open(os.path.join(EP, "timeline.json")))}

XF = 10          # crossfade frames between montage clips / into beat 10 / into the card
CLIP = 140       # montage clip length (incl. the crossfade)

segs = []
f = 0


def vo(id_):
    global f
    s = T[id_]
    segs.append({
        "id": id_, "kind": "vo", "beat": s["beat"], "speaker": s["speaker"],
        "startFrame": f, "durationFrames": s["durationFrames"],
        "audio": s["audio"], "voStartFrame": f + (s["voStartFrame"] - s["startFrame"]), "voDurationSec": s["voDurationSec"],
        "src": id_,
    })
    f += s["durationFrames"]


# 1. the question
vo("0.1")
vo("0.2")


def ep01_src(id_, offset, span=CLIP, from_id=None, until_id=None):
    """Ep01 absolute frame `offset` frames into timeline segment `id_`, guarded like ep01Src in src/ep01/shortKit.tsx:
    the clip's `span` frames must stay inside segments from_id..until_id (default: just `id_`), else a clear error,
    so a re-timed timeline.json can't silently shift a montage clip onto the wrong shot."""
    from_id = from_id or id_
    until_id = until_id or id_
    for k in (id_, from_id, until_id):
        if k not in T:
            raise SystemExit(f"build_short1: timeline.json has no segment {k!r}")
    start = T[id_]["startFrame"] + offset
    lo = T[from_id]["startFrame"]
    hi = T[until_id]["startFrame"] + T[until_id]["durationFrames"]  # exclusive
    if offset < 0 or start < lo or start + span > hi:
        raise SystemExit(
            f"build_short1: Ep01 frames {start}-{start + span - 1} ({id_} +{offset}, {span} frames) leave "
            f"{from_id}..{until_id} ({lo}-{hi - 1}); re-check the Short 1 montage offsets against timeline.json")
    return start


# 2. the montage: (day, Ep01 absolute source frame the clip starts at, focus keys [(clip frame, stage x), ...]).
# Each source frame is a timeline segment start + an offset (never a literal Ep01 frame).
MONTAGE = [
    (1, ep01_src("2.2", 12), [(0, 760), (CLIP, 880)]),                       # 2.2: the light, the golden half sweeping in (no sun: before Day 4)
    (2, ep01_src("3.3", 0, until_id="3.4"), [(0, 900), (CLIP, 1000)]),       # 3.3 from its first frame: "room to fly!" - Pip flies across the new sky
    (3, ep01_src("4.3", 132, until_id="4.4"), [(0, 1380), (CLIP, 1450)]),    # 4.3-4.4: the fruit tree; Pip lands on the twig, the seeds
    (4, ep01_src("5.1", 73), [(0, 900), (90, 900), (CLIP, 560)]),            # 5.1: the sun rises (first made on Day 4), then night and the moon
    (5, ep01_src("6.3", 51, until_id="6.4"), [(0, 1000), (CLIP, 1150)]),     # 6.3-6.4: the flock flies in over the whale; Pip joins it
    (6, ep01_src("7.1", 222, until_id="7.2"), [(0, 820), (CLIP, 1240)]),     # 7.1 into 7.2: big ones and small ones, the lion and the lamb
]
for i, (day, src, fk) in enumerate(MONTAGE):
    segs.append({
        "id": f"M{day}", "kind": "montage", "day": day,
        "startFrame": f, "durationFrames": CLIP, "srcFrame": src,
        "focusKeys": [[a, b] for a, b in fk],
    })
    f += CLIP - XF

# 3. the big idea exchange (beat 10), crossfading in over the last montage clip's tail
for id_ in ("10.1", "10.2", "10.3"):
    vo(id_)

# 4. the brand card
f -= XF
CARD = 135
segs.append({"id": "CARD", "kind": "card", "startFrame": f, "durationFrames": CARD})
total = f + CARD

m1 = next(s for s in segs if s["id"] == "M1")["startFrame"]
card = segs[-1]["startFrame"]
plan = {
    "fps": 30, "width": 1080, "height": 1920, "durationFrames": total, "crossfadeFrames": XF,
    "segments": segs,
    "music": [
        {"file": "ep01/music/bed.mp3", "startFrame": 0, "durationFrames": card + XF + 20, "volume": 0.12,
         "duckUnderVo": True, "fadeInFrames": 20, "fadeOutFrames": 40},
        {"file": "ep01/music/end-soft.mp3", "startFrame": card, "durationFrames": CARD, "volume": 0.1,
         "duckUnderVo": False, "fadeInFrames": 12, "fadeOutFrames": 30},
    ],
    "sfx": (
        [{"file": "ep01/sfx/light-shimmer.wav", "atFrame": m1 + 8, "volume": 0.25, "durationFrames": 60}]
        + [{"file": "ep01/sfx/paper-pop.wav", "atFrame": s["startFrame"] + 20, "volume": 0.3, "durationFrames": 20}
           for s in segs if s["kind"] == "montage"]
        + [{"file": "ep01/sfx/page-settle.wav", "atFrame": card + 6, "volume": 0.3, "durationFrames": 40},
           {"file": "ep01/sfx/paper-pop.wav", "atFrame": card + 22, "volume": 0.3, "durationFrames": 20}]
    ),
}
out = os.path.join(EP, "short1.json")
json.dump(plan, open(out, "w"), indent=1)
print(f"wrote {out}: {total} frames = {total / 30:.2f} s")
for s in segs:
    print(f"  {s['id']:5s} {s['kind']:8s} {s['startFrame']:5d} +{s['durationFrames']}")
