#!/usr/bin/env python3
"""World pieces kit for Ep01 "In the Beginning" (Task 5): sky, light, water, land, plants,
sun, moon, fish, birds, animals and ui, as paper pieces in the locked diorama style.

usage:  python3 export.py world          (or one group: python3 export.py sky)
        python3 world.py --doc           (rewrite D/pieces/WORLD.md from pieces.json)

Conventions (see WORLD.md for the full list):
  * Everything is drawn in STYLE-FRAME PIXELS (fpx), the coordinates of
    D/style-frames/a-paper-diorama.html, inside scale(k). k sets the PNG resolution:
        KS = 1/1.5  props, animals, ui      2.0 PNG px per fpx   stageScale 1
        KL = 1/2    land / water / light    1.5 PNG px per fpx   stageScale 4/3
        KB = 1/3    sky gradients, glow     1.0 PNG px per fpx   stageScale 2
    <Piece scale={stageScale}> shows a piece at its style-frame size. stageScale is written
    to pieces.json for every world piece.
  * `at` (pieces.json, piece units) is the pivot in the piece's drawing frame; in fpx that is
    at * UNIT * stageScale. Drawing frames:
        stage layers (sky, land, water, light beams, vignette) and frame props drawn where
        the Creation frame has them -> origin = stage top-left, so <WorldPiece name/> at
        (0, 0) puts them exactly where the style frame does;
        rigs (animals, fish, whale, turtle, tree) -> origin = the rig's ground / centre point,
        every part of one rig shares it;
        standalone props and ui -> origin = their centre.
  * Paper: the locked filters (paper.py) at the frame's own fpx scale, so grain, wobble and
    shadow sizes match the frame exactly.
        shadow=True pieces: base layers url(#piece) (-> #piecePaper; the separate baked
        shadow PNG is their silhouette, offset down-left in screen space by <Piece>), upper
        layers url(#pieceL) (= #piece with its small shadow on the layers below; skipped in
        the shadow pass), flat details url(#pieceFlat) (no paper; skipped in the shadow pass).
        shadow=False pieces: every layer keeps its full frame filter (paperFar / Mid / Near,
        pieceSoft, #piece) with the shadow baked in; they are not meant to rotate much.
  * God is shown only as light/* (washes, rays from above), never as a face or figure. sun/* is a
    created thing, made on Day 4, and never represents God. No faces on the sun, the light or the moon. Nothing scary: the night
    void is calm deep blue, every creature is round, soft and smiling.
"""
import json
import math
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import people_props  # noqa: E402  (frame slicer + the leafy bush)

FRAME = os.path.normpath(os.path.join(HERE, "..", "style-frames", "a-paper-diorama.html"))
MANIFEST = os.path.normpath(os.path.join(HERE, "..", "..", "bible-stories", "public", "pieces", "pieces.json"))
DOC = os.path.join(HERE, "WORLD.md")

KS, KL, KB = 1 / 1.5, 1 / 2, 1 / 3
B = 'filter="url(#piece)"'
L = 'filter="url(#pieceL)"'
FLAT = 'filter="url(#pieceFlat)"'
PQ = "filter=\"url('#piece')\""
SOFT = 'filter="url(#pieceSoft)"'
INK = "#2B1A14"
BLUSHC = "#F08B79"
FONT = "'Arial Rounded MT Bold','Arial Rounded MT','SF Pro Rounded',ui-rounded,'Nunito',sans-serif"

USE = {}      # piece name -> intended use (WORLD.md)


def _src():
    return open(FRAME).read()


def frame_group(gid):
    return people_props._frame_group(gid)


def frame_def(gid):
    """a <linearGradient>/<radialGradient> from the frame's <defs>, verbatim."""
    m = re.search(r'<(linearGradient|radialGradient) id="' + re.escape(gid) + r'".*?</\1>', _src(), re.S)
    return m.group(0)


def inner_of(group_svg):
    """contents of a frame <g ...>...</g> (drops the outer tag)."""
    return group_svg[group_svg.index(">") + 1:group_svg.rindex("</g>")]


def mk(group, name, inner, pivot, k=KS, shadow=True, pad=None, use=""):
    """One piece spec. inner/pivot in fpx of the piece's drawing frame."""
    if not shadow:
        inner = inner.replace(B, PQ).replace(L, PQ)
    d = dict(name=f"{group}/{name}", svg=f'<g transform="scale({k:.6f})">{inner}</g>',
             pivot=(pivot[0] * k, pivot[1] * k), shadow=shadow,
             meta={"stageScale": round(1 / (1.5 * k), 6)})
    if shadow:
        d["shadow_k"] = k
    if pad is not None:
        d["pad"] = pad * k
    USE[d["name"]] = use
    return d


def flat(s):
    return f'<g {FLAT}>{s}</g>'


def bead_eye(cx, cy, rx=5.2, ry=6.6, hl=2.1):
    return (f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{INK}"/>'
            f'<circle cx="{cx + rx * 0.35:.1f}" cy="{cy - ry * 0.4:.1f}" r="{hl}" fill="#FFFFFF"/>')


def blush(cx, cy, r=6.5, op=0.5):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{BLUSHC}" opacity="{op}"/>'


def smile(d, col="#6B3A2A", w=2.4):
    return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round"/>'


# ---------------------------------------------------------------- stage-layer helpers
def widen(d):
    """frame landscape paths run x -20..1940; extend them to -140..2060 for camera pans."""
    d = re.sub(r'(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?) L1940,1100',
               lambda m: f'{m.group(1)},{m.group(2)} L2060,{m.group(2)} L2060,1100', d)
    m0 = re.match(r'\s*M-20,(-?\d+(?:\.\d+)?)', d)
    if m0:
        d = d.replace(' L-20,1100 Z', f' L-140,1100 L-140,{m0.group(1)} Z')
    return d


def widen_group(g):
    g = re.sub(r'd="([^"]+)"', lambda m: f'd="{widen(m.group(1))}"', g)
    return g.replace('x="0" y="', 'x="-140" y="').replace('width="1920"', 'width="2200"')


def stage(inner, defs=""):
    return (f"<defs>{defs}</defs>" if defs else "") + inner


# ================================================================ SKY
def specs_sky():
    out = []
    X0, Y0, W, H = -96, -54, 2112, 1188          # 110 % of the stage, for drifts / push-outs

    def full(name, defs, fills, use):
        body = "".join(fills)
        out.append(mk("sky", name, stage(body, defs), (960, 540), k=KB, shadow=False, pad=6, use=use))

    rect = f'x="{X0}" y="{Y0}" width="{W}" height="{H}"'
    # night void: calm, deep blue (never black), a soft lift at the horizon
    full("night-void",
         '<linearGradient id="nv-g" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" stop-color="#1C2553"/><stop offset="0.55" stop-color="#27366C"/>'
         '<stop offset="1" stop-color="#34497F"/></linearGradient>'
         '<radialGradient id="nv-lift" cx="960" cy="900" r="1100" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" stop-color="#4A62A0" stop-opacity="0.55"/><stop offset="1" stop-color="#4A62A0" stop-opacity="0"/>'
         '</radialGradient>',
         [f'<rect {rect} fill="url(#nv-g)" filter="url(#paperSky)"/>', f'<rect {rect} fill="url(#nv-lift)"/>'],
         "Before (beat 1) and the cold open: the calm deep-blue paper page. Night half of Day 1.")
    full("dawn",
         '<linearGradient id="dw-g" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" stop-color="#7C84BF"/><stop offset="0.28" stop-color="#C99BC0"/><stop offset="0.5" stop-color="#F4B3A4"/>'
         '<stop offset="0.72" stop-color="#FDD39A"/><stop offset="1" stop-color="#FFE7B5"/></linearGradient>'
         + frame_def("duskCorner"),
         [f'<rect {rect} fill="url(#dw-g)" filter="url(#paperSky)"/>', f'<rect {rect} fill="url(#duskCorner)"/>'],
         "The Creation style-frame sky (sunrise, dusky upper-left). Days 4, 6, 7; add light/glow-disc at the sun.")
    full("day",
         '<linearGradient id="dy-g" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" stop-color="#86B9DE"/><stop offset="0.3" stop-color="#ADD3EA"/><stop offset="0.55" stop-color="#E9E6D8"/>'
         '<stop offset="0.75" stop-color="#FCE2BE"/><stop offset="1" stop-color="#FFE9C4"/></linearGradient>',
         [f'<rect {rect} fill="url(#dy-g)" filter="url(#paperSky)"/>'],
         "Clear daytime sky (Noah frame palette). Days 2, 3, 5.")

    # clouds (frame cloud-a/b/c + a new d), pieceSoft, pivot = bottom centre, drawn where the frame has them
    clouds = {
        "cloud-a": ("#FFE9DA", "M300,300 C290,262 330,240 362,252 C372,214 428,204 452,236 C476,214 528,222 534,262 C566,262 584,288 572,310 Z", (437, 305)),
        "cloud-b": ("#FFF1E2", "M1520,196 C1512,164 1546,146 1574,156 C1586,122 1640,116 1660,146 C1690,128 1736,140 1738,174 C1768,176 1784,200 1772,220 L1528,220 C1516,214 1514,204 1520,196 Z", (1648, 220)),
        "cloud-c": ("#FFE2CF", "M760,470 C756,448 780,436 800,444 C810,420 850,418 862,440 C882,430 910,440 910,462 C928,464 934,480 926,490 L766,490 C758,486 756,478 760,470 Z", (845, 490)),
        "cloud-d": ("#FFEEE4", "M1100,140 C1092,116 1116,100 1140,108 C1150,80 1196,74 1214,100 C1232,84 1270,90 1274,116 C1300,114 1318,134 1308,152 L1108,152 C1098,150 1096,146 1100,140 Z", (1206, 152)),
    }
    for n, (col, d, pv) in clouds.items():
        out.append(mk("sky", n, f'<g {SOFT}><path fill="{col}" d="{d}"/></g>', pv, shadow=False, pad=40,
                      use="Paper cloud (pieceSoft, soft pink shadow). Drift slowly; pop in with a spring scale on Day 2."))

    # star field (frame L0b-stars, flat like the frame), spread over the whole upper sky
    spark = "M0,-14 C1.5,-3 3,-1.5 14,0 C3,1.5 1.5,3 0,14 C-1.5,3 -3,1.5 -14,0 C-3,-1.5 -1.5,-3 0,-14 Z"
    stars = [(120, 96, 0.9, .85), (300, 170, .55, .6), (430, 70, .7, .7), (70, 290, .45, .45), (600, 140, .4, .4),
             (215, 40, .35, .55), (760, 60, .6, .7), (980, 150, .45, .5), (1180, 70, .75, .8), (1350, 190, .5, .55),
             (1520, 90, .65, .7), (1700, 170, .45, .5), (1840, 60, .7, .75), (880, 300, .4, .4), (1600, 330, .5, .45),
             (1260, 380, .35, .35), (420, 380, .4, .4)]
    dots = [(520, 230, 3, .4), (180, 210, 2.5, .5), (360, 260, 2, .35), (40, 150, 2.5, .6), (690, 240, 2.5, .45),
            (1060, 250, 2.5, .5), (1430, 110, 2, .45), (1640, 260, 3, .4), (1900, 220, 2.5, .5), (1120, 330, 2, .35),
            (820, 180, 2, .5), (1980, 120, 2.5, .45), (-40, 60, 2.5, .5)]
    s = '<g fill="#FFF6E0">' + "".join(
        f'<path d="{spark}" transform="translate({x} {y}) scale({k})" opacity="{o}"/>' for x, y, k, o in stars)
    s += "".join(f'<circle cx="{x}" cy="{y}" r="{r}" opacity="{o}"/>' for x, y, r, o in dots) + '</g>'
    out.append(mk("sky", "stars", s, (960, 200), k=KL, shadow=False, pad=6,
                  use="Star field for the upper sky (frame sparkles, flat). Fade in on Day 4; faint over night-void."))
    out.append(mk("sky", "star-small", f'<path d="{spark}" fill="#FFF6E0"/>', (0, 0), shadow=False, pad=4,
                  use="One sparkle for twinkle accents (scale 0.4-1, pulse opacity)."))

    # the lone bright star (beat 1): a soft five-point paper star, two layers
    def star_d(R, r, n=5):
        pts = []
        for i in range(2 * n):
            a = math.pi * i / n - math.pi / 2
            rr = R if i % 2 == 0 else r
            pts.append(f"{rr * math.cos(a):.1f},{rr * math.sin(a):.1f}")
        return "M" + " L".join(pts) + " Z"
    st = (f'<g {B}><path d="{star_d(62, 30)}" fill="#FFD86E" stroke="#FFD86E" stroke-width="14" stroke-linejoin="round"/></g>'
          f'<g {L}><path d="{star_d(42, 21)}" fill="#FFF1BF" stroke="#FFF1BF" stroke-width="8" stroke-linejoin="round"/></g>')
    out.append(mk("sky", "star-bright", st, (0, 0),
                  use="The lone paper star Pip holds in the Before (beat 1). Put light/glow-disc (scale ~0.25) behind it."))
    return out


# ================================================================ LIGHT
def specs_light():
    out = []
    out.append(mk("light", "glow-disc",
                  '<defs><radialGradient id="gl-g" cx="0" cy="0" r="720" gradientUnits="userSpaceOnUse">'
                  '<stop offset="0" stop-color="#FFF8DC" stop-opacity="1"/><stop offset="0.18" stop-color="#FFEFC0" stop-opacity="0.85"/>'
                  '<stop offset="0.45" stop-color="#FFD99A" stop-opacity="0.35"/><stop offset="1" stop-color="#FFD99A" stop-opacity="0"/>'
                  '</radialGradient></defs><circle r="720" fill="url(#gl-g)"/>',
                  (0, 0), k=KB, shadow=False, pad=4,
                  use="Warm light (the frame's sunGlow, r 720 fpx). As the Day 1 flood (scale up from 0) it is God's light. "
                      "Behind the sun (Day 4 on) or a star it is only that object's glow, never God."))
    # ray fan: 16 cut-paper wedges fading outward from one point
    wedges = ""
    for i in range(16):
        a0 = math.radians(i * 22.5 - 5.5)
        a1 = math.radians(i * 22.5 + 5.5)
        R = 1400
        col = "url(#rf-a)" if i % 2 == 0 else "url(#rf-b)"
        wedges += (f'<path d="M0,0 L{R * math.cos(a0):.0f},{R * math.sin(a0):.0f} '
                   f'A{R},{R} 0 0 1 {R * math.cos(a1):.0f},{R * math.sin(a1):.0f} Z" fill="{col}"/>')
    out.append(mk("light", "ray-fan",
                  '<defs><radialGradient id="rf-a" cx="0" cy="0" r="1400" gradientUnits="userSpaceOnUse">'
                  '<stop offset="0" stop-color="#FFF3CF" stop-opacity="0.9"/><stop offset="0.3" stop-color="#FFE3A0" stop-opacity="0.42"/>'
                  '<stop offset="0.75" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>'
                  '<radialGradient id="rf-b" cx="0" cy="0" r="1400" gradientUnits="userSpaceOnUse">'
                  '<stop offset="0" stop-color="#FFFBE8" stop-opacity="0.85"/><stop offset="0.3" stop-color="#FFEFC0" stop-opacity="0.32"/>'
                  '<stop offset="0.7" stop-color="#FFE7A6" stop-opacity="0"/></radialGradient>'
                  '<filter id="rf-soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5"/></filter></defs>'
                  f'<g filter="url(#rf-soft)"><g filter="url(#paperSky)">{wedges}</g></g>',
                  (0, 0), k=KB, shadow=False, pad=4,
                  use="Day 1: paper rays fanning out from the one point of light (scale 0 -> 1, slow rotate). Pivot = the source."))
    out.append(mk("light", "light-sweep",
                  '<defs><linearGradient id="ls-g" x1="-350" y1="0" x2="350" y2="0" gradientUnits="userSpaceOnUse">'
                  '<stop offset="0" stop-color="#FFF6DA" stop-opacity="0"/><stop offset="0.5" stop-color="#FFF6DA" stop-opacity="0.7"/>'
                  '<stop offset="1" stop-color="#FFF6DA" stop-opacity="0"/></linearGradient></defs>'
                  '<rect x="-350" y="-1300" width="700" height="2600" fill="url(#ls-g)" transform="rotate(20)"/>',
                  (0, 0), k=KB, shadow=False, pad=4,
                  use="A soft diagonal band of light that sweeps across the page (slide x from -800 to 2700). Day changes, 'it was good'."))
    beams = frame_group("L1-rays").replace(' style="mix-blend-mode:screen"', "")
    out.append(mk("light", "beams", stage(beams, frame_def("rayGrad")), (1180, 330), k=KB, shadow=False, pad=4,
                  use="The frame's sun beams (5 soft rays from the sun to the ground). Home apex = the sun (1180, 330)."))
    wash = '<rect x="-96" y="-54" width="2112" height="1188" fill="url(#warmWash)"/>'
    out.append(mk("light", "warm-wash", stage(wash, frame_def("warmWash")), (960, 540), k=KB, shadow=False, pad=4,
                  use="The frame's warm light wash (centred on the sun at 1180, 330). Draw inside a "
                      "<div style={{mixBlendMode: 'soft-light'}}> like the frame, just under light/vignette."))
    vig = '<rect x="-96" y="-54" width="2112" height="1188" fill="url(#vignette)"/>'
    out.append(mk("light", "vignette", stage(vig, frame_def("vignette")), (960, 540), k=KB, shadow=False, pad=4,
                  use="The frame's warm-dark vignette; top layer of every full scene (screen-fixed, outside the Camera)."))
    return out


# ================================================================ WATER
def wave_path(top, amp, period, x0=-240, x1=2160, bottom=1140):
    """a scalloped strip: rounded crests every `period` fpx (tiles horizontally by one period)."""
    x1 = x0 + math.ceil((x1 - x0) / period) * period
    d = f"M{x0},{top}"
    x = x0
    while x < x1:
        d += (f" C{x + period * 0.18:.0f},{top - amp} {x + period * 0.32:.0f},{top - amp} {x + period * 0.5:.0f},{top}"
              f" C{x + period * 0.68:.0f},{top + amp * 0.5:.0f} {x + period * 0.82:.0f},{top + amp * 0.5:.0f} {x + period:.0f},{top}")
        x += period
    return d + f" L{x1},{bottom} L{x0},{bottom} Z"


def specs_water():
    out = []
    pad = 60
    deep = ('<defs><linearGradient id="dp-g" x1="0" y1="690" x2="0" y2="1140" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#3A5C93"/><stop offset="1" stop-color="#22396C"/></linearGradient></defs>'
            '<g filter="url(#paperMid)"><path fill="url(#dp-g)" d="M-240,700 C200,690 600,712 960,704 C1320,696 1720,690 2160,702 L2160,1140 L-240,1140 Z"/></g>'
            f'<g {B} fill="#5D7FB6" opacity="0.55">'
            '<path d="M200,760 C300,754 420,754 520,760 C420,764 300,764 200,760 Z"/>'
            '<path d="M1180,790 C1300,783 1450,783 1560,790 C1450,795 1300,795 1180,790 Z"/>'
            '<path d="M640,860 C780,852 940,852 1060,860 C940,866 780,866 640,860 Z"/>'
            '<path d="M1420,950 C1560,942 1700,942 1820,950 C1700,956 1560,956 1420,950 Z"/>'
            '<path d="M120,1000 C260,992 400,992 520,1000 C400,1006 260,1006 120,1000 Z"/></g>')
    out.append(mk("water", "deep", deep, (960, 920), k=KL, shadow=False, pad=pad,
                  use="Still, deep water for the Before (calm deep blue, faint light slivers). Top edge ~ y 700."))
    sea = ('<defs><linearGradient id="sp-g" x1="0" y1="640" x2="0" y2="1140" gradientUnits="userSpaceOnUse">'
           '<stop offset="0" stop-color="#9BD6DC"/><stop offset="0.5" stop-color="#6DB4CC"/><stop offset="1" stop-color="#4A8DB5"/></linearGradient></defs>'
           f'<g filter="url(#paperMid)"><path fill="url(#sp-g)" d="{wave_path(650, 10, 320)}"/></g>'
           '<g filter="url(#piece)" fill="#E6F6F6" opacity="0.9">'
           '<path d="M240,720 C270,712 300,712 326,720 C300,725 270,725 240,720 Z"/>'
           '<path d="M900,700 C940,690 980,690 1012,700 C980,706 940,706 900,700 Z"/>'
           '<path d="M1500,740 C1534,731 1568,731 1596,740 C1568,746 1534,746 1500,740 Z"/>'
           '<path d="M560,820 C600,810 640,810 676,820 C640,826 600,826 560,820 Z"/>'
           '<path d="M1220,860 C1262,850 1304,850 1340,860 C1304,866 1262,866 1220,860 Z"/></g>')
    out.append(mk("water", "sea-plate", sea, (960, 900), k=KL, shadow=False, pad=pad,
                  use="Bright daytime sea (Days 2, 3, 5): top edge ~ y 650, gentle scallops and cream ripples."))
    waves = [("wave-1", 760, "#86C7D6", "#BFE3EA", "paperFar", 16, 300),
             ("wave-2", 880, "#62AACA", "#A9DAE6", "paperMid", 20, 340),
             ("wave-3", 1000, "#4A8DB5", "#8FC6DC", "paperNear", 24, 380)]
    for n, top, col, crest, filt, amp, per in waves:
        body = (f'<g filter="url(#{filt})"><path fill="{col}" d="{wave_path(top, amp, per)}"/></g>'
                f'<g {B} fill="{crest}" opacity="0.85">' + "".join(
                    f'<path d="M{x + per * 0.22:.0f},{top - amp * 0.55:.0f} C{x + per * 0.3:.0f},{top - amp * 0.95:.0f} '
                    f'{x + per * 0.42:.0f},{top - amp * 0.95:.0f} {x + per * 0.5:.0f},{top - amp * 0.35:.0f} '
                    f'C{x + per * 0.4:.0f},{top - amp * 0.6:.0f} {x + per * 0.3:.0f},{top - amp * 0.6:.0f} {x + per * 0.22:.0f},{top - amp * 0.55:.0f} Z"/>'
                    for x in range(-240, 2160, per)) + '</g>')
        out.append(mk("water", n, body, (960, top + 100), k=KL, shadow=False, pad=pad,
                      use=f"Wave strip {n[-1]} of 3 (back to front), crest line ~ y {top}. about 2400 fpx wide (from x -240); tiles every {per} fpx, "
                          "so slide x by up to one period and loop. Fish swim between strips."))
    return out


# ================================================================ LAND
def specs_land():
    out = []
    pad = 60
    src = _src()

    def g(gid):
        return widen_group(frame_group(gid))

    def haze(hid):
        m = re.search(r'<rect id="' + hid + r'"[^>]*/>', src)
        return widen_group(m.group(0))
    hz = frame_def("hazeGrad")
    mountains = (g("L3a-farthest-range")
                 + '<rect x="-140" y="440" width="2200" height="260" fill="url(#hazeGrad)" opacity="0.6"/>'
                 + g("L3-far-mountains") + haze("haze-1"))
    out.append(mk("land", "mountains", stage(mountains, hz + frame_def("gMount")), (960, 560), k=KL, shadow=False, pad=pad,
                  use="Hazy pink far ranges with haze (frame L3). Home at stage origin. Furthest land layer."))
    far = g("L4-far-hills") + frame_group("L4b-far-trees") + haze("haze-2")
    out.append(mk("land", "hills-far", stage(far, hz + frame_def("gFarHill")), (960, 640), k=KL, shadow=False, pad=pad,
                  use="Far hills with tiny trees (frame L4). Day 3: slide up out of the sea."))
    mid = g("L5-mid-hills") + frame_group("L5b-mid-bushes") + g("L5c-near-mid-hill")
    out.append(mk("land", "hills-mid", stage(mid, frame_def("gMidHill") + frame_def("gMidHill2")), (960, 760), k=KL,
                  shadow=False, pad=pad, use="Mid hills with small bushes (frame L5). Day 3: slide up after hills-far."))
    stream = frame_group("L6-stream")
    out.append(mk("land", "stream", stage(stream, frame_def("streamGrad")), (1100, 900), k=KL, shadow=False, pad=pad,
                  use="The winding stream with ripples (frame L6). Sits behind hills-near."))
    near = (g("L7-bank-left") + g("L7-bank-right") + frame_group("L7a-stream-source-bush") + frame_group("L7b-stones"))
    out.append(mk("land", "hills-near", stage(near, frame_def("gBankL") + frame_def("gBankR")), (960, 900), k=KL,
                  shadow=False, pad=pad, use="Near banks either side of the stream, with stones (frame L7). Animals stand on it."))
    fore = g("L11-foreground-left") + g("L11-foreground-right") + frame_group("L11-foreground-grass")
    out.append(mk("land", "foreground", stage(fore, frame_def("gFore")), (960, 1000), k=KL, shadow=False, pad=pad,
                  use="Foreground hill (lower left) and grassy corner (lower right) (frame L11). Nearest land layer."))
    # title-card meadow: soft layered meadow under the title plate
    daisy = "".join(f'<circle cx="{x}" cy="{y}" r="7"/>' for x, y in ((0, -9), (8.5, -3), (5.5, 7.5), (-5.5, 7.5), (-8.5, -3)))

    def dz(x, y, s, col):
        return f'<g transform="translate({x} {y}) scale({s})" fill="{col}">{daisy}<circle r="5" fill="#F4B53F"/></g>'
    meadow = ('<defs><linearGradient id="md-a" x1="0" y1="760" x2="0" y2="1100" gradientUnits="userSpaceOnUse">'
              '<stop offset="0" stop-color="#A3C873"/><stop offset="1" stop-color="#7FAA57"/></linearGradient>'
              '<linearGradient id="md-b" x1="0" y1="840" x2="0" y2="1100" gradientUnits="userSpaceOnUse">'
              '<stop offset="0" stop-color="#8FBF62"/><stop offset="1" stop-color="#5E9142"/></linearGradient></defs>'
              '<g filter="url(#paperFar)"><path fill="#E8BCCB" d="M-140,790 C120,760 300,730 520,748 C760,768 900,720 1140,730 '
              'C1380,740 1560,710 1800,728 C1920,736 2000,750 2060,756 L2060,1100 L-140,1100 Z" opacity="0.9"/></g>'
              '<g filter="url(#paperMid)"><path fill="url(#md-a)" d="M-140,850 C160,808 420,800 700,826 C940,848 1120,820 1360,806 '
              'C1600,792 1840,812 2060,826 L2060,1100 L-140,1100 Z"/></g>'
              '<g filter="url(#paperNear)"><path fill="url(#md-b)" d="M-140,950 C180,914 480,920 760,948 C1040,976 1300,960 1560,936 '
              'C1760,918 1940,926 2060,936 L2060,1100 L-140,1100 Z"/></g>'
              '<g filter="url(#piece)">' + dz(260, 968, 1.1, "#FFF7EC") + dz(420, 1010, 0.9, "#F7A9B8") + dz(700, 990, 1.0, "#FFF7EC")
              + dz(1240, 1000, 1.0, "#F7A9B8") + dz(1500, 975, 1.1, "#FFF7EC") + dz(1720, 1020, 0.9, "#F7A9B8")
              + dz(560, 870, 0.7, "#FFF7EC") + dz(1380, 860, 0.7, "#FFF7EC") + '</g>'
              '<g filter="url(#piece)" fill="#4E8A3E">'
              '<path d="M90,1064 Q88,1014 76,980 Q104,1026 120,1064 Z"/><path d="M112,1064 Q117,996 120,952 Q131,1014 142,1064 Z"/>'
              '<path d="M1800,1064 Q1799,1006 1788,968 Q1814,1020 1830,1064 Z"/><path d="M1824,1064 Q1830,988 1834,938 Q1844,1007 1854,1064 Z"/>'
              '<path d="M1848,1064 Q1862,1012 1884,978 Q1874,1025 1878,1064 Z"/></g>')
    out.append(mk("land", "contact-shadow", '<ellipse rx="100" ry="14" fill="#24401C" opacity="0.28" filter="url(#blur6)"/>',
                  (0, 0), shadow=False, pad=24,
                  use="Soft ground contact shadow (frame L9). Under every standing animal; scale x to the creature's width."))
    out.append(mk("land", "meadow", meadow, (960, 930), k=KL, shadow=False, pad=pad,
                  use="Title-card meadow: soft pink far hill, two green layers, daisies and grass. Under ui/title-plate."))
    return out


# ================================================================ PLANTS
DAISY = "".join(f'<circle cx="{x}" cy="{y}" r="7"/>' for x, y in ((0, -9), (8.5, -3), (5.5, 7.5), (-5.5, 7.5), (-8.5, -3)))


def stem(h, lean=0, col="#4E8A3E", leaf=True):
    s = (f'<path d="M0,0 Q{lean * 0.5 + 3:.1f},{-h * 0.5:.1f} {lean},{-h}" fill="none" stroke="{col}" '
         f'stroke-width="4" stroke-linecap="round"/>')
    if leaf:
        s += f'<path d="M1,{-h * 0.35:.1f} C10,{-h * 0.5:.1f} 18,{-h * 0.5:.1f} 22,{-h * 0.62:.1f} C14,{-h * 0.32:.1f} 8,{-h * 0.28:.1f} 1,{-h * 0.35:.1f} Z" fill="#5E9644"/>'
    return s


def specs_plants():
    out = []
    tufts = {
        "grass-1": ("#4E8A3E", ["M-15,0 Q-16.4,-50.4 -29,-84 Q-1.5,-37.8 15,0 Z", "M7,0 Q12.2,-67.2 15,-112 Q26,-50.4 37,0 Z",
                               "M31,0 Q44,-46.8 65,-78 Q56.5,-35.1 61,0 Z"]),
        "grass-2": ("#5E9644", ["M-30,0 Q-30.8,-57.6 -42,-96 Q-16,-43.2 0,0 Z", "M-6,0 Q-0.2,-75.6 4,-126 Q13.5,-56.7 24,0 Z",
                               "M18,0 Q31.6,-51.6 54,-86 Q44,-38.7 48,0 Z"]),
        "grass-3": ("#6E9F4B", ["M-24,0 Q-23.6,-62.4 -32,-104 Q-9,-46.8 6,0 Z", "M-2,0 Q8.6,-45.6 24,-76 Q21.5,-34.2 28,0 Z",
                               "M-40,0 Q-39,-36 -46,-60 Q-24.5,-27 -10,0 Z"]),
    }
    for n, (col, ds) in tufts.items():
        body = f'<g {B} fill="{col}">' + "".join(f'<path d="{d}"/>' for d in ds) + '</g>'
        out.append(mk("plants", n, body, (0, 0), use="Grass tuft (frame foreground blades). Pivot = base; sway +-4 deg, spring up on Day 3."))
    flowers = {
        "flower-white": f'<g transform="translate(0 -30)" fill="#FFF7EC">{DAISY}<circle r="5" fill="#F4B53F"/></g>',
        "flower-pink": f'<g transform="translate(0 -30)" fill="#F7A9B8">{DAISY}<circle r="5" fill="#F4B53F"/></g>',
        "flower-yellow": ('<g transform="translate(0 -30)">' + "".join(
            f'<ellipse cx="0" cy="-8" rx="6.5" ry="9" fill="#F6C56A" transform="rotate({a})"/>' for a in range(0, 360, 60))
            + '<circle r="5.5" fill="#E9873B"/></g>'),
        "flower-coral": ('<g transform="translate(0 -30)"><path d="M-12,-6 C-14,6 -8,12 0,12 C8,12 14,6 12,-6 L7,0 L3,-12 L0,-3 L-3,-12 L-7,0 Z" fill="#E7735A"/>'
                         '<path d="M-5,-2 C-5,6 -2,9 0,9 C2,9 5,6 5,-2 L2,2 L0,-5 L-2,2 Z" fill="#F29A74"/></g>'),
    }
    for n, head in flowers.items():
        body = f'<g {B}>{stem(30)}{head}</g>'
        out.append(mk("plants", n, body, (0, 0),
                      use="Small flower on a short stem (daisy heads = the frame's). Pivot = stem base; pop in with a spring scale."))
    out.append(mk("plants", "fruit", '<g ' + B + '><circle r="14" fill="#E9553E"/><circle cx="-4" cy="-5" r="4" fill="#FFB49A" opacity="0.75"/>'
                  '<path d="M0,-13 C3,-22 10,-24 15,-21 C11,-16 6,-14 0,-13 Z" fill="#4F8A3A"/></g>', (0, 0),
                  use="One fruit (frame #fruit). Falling fruit, fruit in Pip's view."))
    # bush-a: the frame's scalloped mound, larger and two-tone
    bush_a = (f'<g {B}><path fill="#5E9644" d="M-110,0 a52,52 0 0 1 80,-50 a60,60 0 0 1 104,8 a48,48 0 0 1 60,42 Z"/></g>'
              f'<g {L}><path fill="#73AC52" d="M-74,0 a34,34 0 0 1 52,-30 a40,40 0 0 1 70,8 a30,30 0 0 1 32,22 Z"/></g>'
              f'<g {L}><path fill="#86BD5E" d="M-40,-30 a14,14 0 0 1 22,-12 a16,16 0 0 1 28,4 Z"/></g>')
    out.append(mk("plants", "bush-a", bush_a, (0, 0), use="Round paper bush (frame mid-hill bushes, bigger). Pivot = bottom centre."))
    # bush-b: the people-props leafy bush (Task 6), with base / upper layers split for the shadow pass
    lb = people_props.bush(300, 160, 2.2, ("#4E8A3E", "#5E9644", "#73AC52", "#3F7334"),
                           [(-90, -130, "#F7A9B8", 1.1), (40, -150, "#FFF7EC", 1.2), (110, -80, "#F7A9B8", 0.95)])
    lb = lb.replace(people_props.PQ, B, 1).replace(people_props.PQ, L)
    out.append(mk("plants", "bush-b", lb, (0, 0), use="Leafy flowering bush (same art as people-props/bush-*). Pivot = bottom centre."))
    # fruit tree from the frame, origin = trunk base
    trunk = frame_group("tree-trunk")
    out.append(mk("plants", "tree-trunk", trunk, (0, 0),
                  use="Fruit tree trunk (frame L8). Rig origin = trunk base; frame home (1680, 760)."))
    fruit = ('<defs><g id="wfruit"><circle cx="0" cy="0" r="14" fill="#E9553E"/>'
             '<circle cx="-4" cy="-5" r="4" fill="#FFB49A" opacity="0.75"/>'
             '<path d="M0,-13 C3,-22 10,-24 15,-21 C11,-16 6,-14 0,-13 Z" fill="#4F8A3A"/></g></defs>')
    canopy = (fruit + frame_group("tree-canopy-back")
              + frame_group("tree-canopy-mid").replace(B, L) + frame_group("tree-canopy-front").replace(B, L)
              + frame_group("tree-fruit").replace(B, L).replace('href="#fruit"', 'href="#wfruit"'))
    out.append(mk("plants", "tree-canopy", canopy, (0, -235),
                  use="Fruit tree canopy with fruit (frame L8), same rig origin as tree-trunk; pivot = top of trunk (sway +-2 deg). "
                      "Pip lands on it in Day 3."))
    sap = (f'<g {B}><path d="M0,0 C-2,-30 4,-56 0,-84" fill="none" stroke="#7A9A3E" stroke-width="6" stroke-linecap="round"/>'
           '<path d="M0,-52 C10,-70 30,-74 42,-70 C34,-56 18,-48 0,-52 Z" fill="#73AC52"/>'
           '<path d="M0,-38 C-10,-54 -30,-58 -40,-52 C-32,-40 -16,-34 0,-38 Z" fill="#5E9644"/>'
           '<path d="M0,-84 C-8,-98 -6,-112 4,-120 C12,-108 10,-94 0,-84 Z" fill="#86BD5E"/></g>')
    out.append(mk("plants", "sapling", sap, (0, 0), use="A young sapling. Pivot = base; grows with scaleY 0 -> 1 on Day 3."))
    seeds = (f'<g {B}>'
             '<path d="M-16,4 C-26,-4 -24,-18 -14,-22 C-8,-12 -8,-2 -16,4 Z" fill="#A8734E"/>'
             '<path d="M2,8 C-8,-2 -4,-18 8,-20 C12,-8 12,2 2,8 Z" fill="#8A5A3C"/>'
             '<path d="M18,10 C10,2 14,-10 24,-10 C28,-2 26,6 18,10 Z" fill="#B98559"/></g>'
             + flat('<path d="M-18,-12 C-17,-16 -15,-18 -13,-18" fill="none" stroke="#E8C79E" stroke-width="2" stroke-linecap="round"/>'
                    '<path d="M2,-10 C3,-14 5,-16 7,-16" fill="none" stroke="#C99A72" stroke-width="2" stroke-linecap="round"/>'))
    out.append(mk("plants", "seeds", seeds, (0, 0), use="Three tiny seeds (Pip: 'Even the tiny seeds?'). Show big, in a close-up."))
    return out


# ================================================================ SUN / MOON
def sun_ray(big):
    return "M-14,-94 Q0,-180 14,-94 Z" if big else "M-10,-80 Q0,-144 10,-80 Z"


def specs_sun():
    rays = f'<g {SOFT}><g fill="#FFBE62">' + "".join(
        f'<path d="{sun_ray(False)}" transform="rotate({11.25 + 22.5 * i})"/>' for i in range(16)) + '</g></g>'
    petals = f'<g {B}><g fill="#FFD27A">' + "".join(
        f'<path d="{sun_ray(True)}" transform="rotate({22.5 * i})"/>' for i in range(16)) + '</g></g>'
    disc = f'<g {B}><circle r="100" fill="#FFDB8C"/></g><g {L}><circle r="78" fill="#FFF0BE"/></g>'
    u = "The frame sun: a created thing (Day 4), never a symbol of God; no face. Rig origin = sun centre; frame home (1180, 330). "
    return [mk("sun", "rays", rays, (0, 0), shadow=False, pad=40, use=u + "Back rays (pieceSoft); rotate slowly the opposite way to petals."),
            mk("sun", "petals", petals, (0, 0), use=u + "Petal rays; slow rotate."),
            mk("sun", "disc", disc, (0, 0), use=u + "Disc + core; rise with the petals.")]


def specs_moon():
    cres = ('<defs><mask id="mn-m" maskUnits="userSpaceOnUse" x="-90" y="-90" width="180" height="180">'
            '<circle r="70" fill="#fff"/><circle cx="34" cy="-22" r="60" fill="#000"/></mask>'
            '<mask id="mn-m2" maskUnits="userSpaceOnUse" x="-90" y="-90" width="180" height="180">'
            '<circle cx="-6" cy="4" r="56" fill="#fff"/><circle cx="28" cy="-20" r="56" fill="#000"/></mask></defs>'
            f'<g {B}><circle r="70" fill="#FFE9B8" mask="url(#mn-m)"/></g>'
            f'<g {L}><circle cx="-6" cy="4" r="56" fill="#FFF6DC" mask="url(#mn-m2)"/></g>'
            + flat('<circle cx="-44" cy="14" r="6" fill="#F3DFAE"/><circle cx="-30" cy="40" r="4.5" fill="#F3DFAE"/>'
                   '<circle cx="-50" cy="-14" r="3.5" fill="#F3DFAE"/>'))
    glow = ('<defs><radialGradient id="mg-g" cx="0" cy="0" r="260" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#EEF2FF" stop-opacity="0.65"/><stop offset="0.4" stop-color="#DCE4FA" stop-opacity="0.25"/>'
            '<stop offset="1" stop-color="#DCE4FA" stop-opacity="0"/></radialGradient></defs><circle r="260" fill="url(#mg-g)"/>')
    return [mk("moon", "crescent", cres, (0, 0), use="Paper crescent moon, no face (Day 4 night). Pivot = centre of the full disc."),
            mk("moon", "glow", glow, (0, 0), k=KL, shadow=False, pad=4, use="Cool soft halo behind the moon.")]


# ================================================================ FISH, WHALE, TURTLE (all face right)
def specs_fish():
    out = []
    U = "Rig origin = body centre, faces right (flipX to swim left). "
    fish = {
        "a": dict(  # round orange, cream stripes
            base='<path d="M-20,-28 C-10,-48 14,-48 22,-30 Z" fill="#E7735A"/><ellipse rx="46" ry="34" fill="#F29A74"/>',
            upper=['<ellipse cx="-6" rx="8" ry="30" fill="#FFF1E2"/><ellipse cx="16" rx="6" ry="27" fill="#FFF1E2"/>'],
            face=bead_eye(30, -8) + blush(26, 8, 5.5, 0.55) + smile("M36,8 Q40,11 43,6"),
            tail=('<path d="M-38,0 C-56,-6 -68,-26 -76,-32 C-71,-12 -71,12 -76,32 C-68,26 -56,6 -38,0 Z" fill="#E7735A"/>', (-40, 0))),
        "b": dict(  # slim teal
            base='<path d="M-24,-18 C-12,-38 14,-36 20,-20 Z" fill="#3F8C8E"/><ellipse rx="54" ry="22" fill="#4FA3A5"/>',
            upper=['<ellipse cx="2" cy="8" rx="40" ry="10" fill="#7CC4BE"/>',
                   '<path d="M-2,4 C6,14 18,18 26,16 C18,8 8,4 -2,4 Z" fill="#3F8C8E"/>'],
            face=bead_eye(36, -5, 4.6, 6) + blush(31, 6, 4.5, 0.5) + smile("M43,5 Q46,8 49,4", w=2),
            tail=('<path d="M-46,0 C-58,-4 -70,-18 -80,-26 C-76,-10 -74,-4 -70,0 C-74,4 -76,10 -80,26 C-70,18 -58,4 -46,0 Z" fill="#3F8C8E"/>', (-48, 0))),
        "c": dict(  # round yellow
            base='<path d="M-10,-30 C-4,-48 12,-46 16,-30 Z" fill="#E9A23B"/><circle r="34" fill="#F6C56A"/>',
            upper=['<ellipse cx="2" cy="16" rx="24" ry="13" fill="#FFE2A6"/>',
                   '<circle cx="-14" cy="-10" r="4.5" fill="#E9A23B"/><circle cx="-22" cy="6" r="3.5" fill="#E9A23B"/><circle cx="-4" cy="-20" r="3.5" fill="#E9A23B"/>'],
            face=bead_eye(16, -8) + blush(13, 7, 5.5, 0.55) + smile("M24,7 Q27,10 30,5"),
            tail=('<path d="M-28,0 C-42,-16 -54,-22 -58,-14 C-56,-6 -56,6 -58,14 C-54,22 -42,16 -28,0 Z" fill="#E9A23B"/>', (-30, 0))),
        "d": dict(  # pink angelfish
            base=('<path d="M-6,-24 C-10,-56 -24,-62 -30,-64 C-20,-40 -26,-22 -20,-14 Z" fill="#E58AA0"/>'
                  '<path d="M-6,24 C-10,56 -24,62 -30,64 C-20,40 -26,22 -20,14 Z" fill="#E58AA0"/>'
                  '<path d="M44,0 C30,-26 0,-34 -30,-10 C-36,-4 -36,4 -30,10 C0,34 30,26 44,0 Z" fill="#F4A3B5"/>'),
            upper=['<path d="M8,-25 C14,-10 14,10 8,25 C2,10 2,-10 8,-25 Z" fill="#FFF1E2"/>'
                   '<path d="M-14,-18 C-8,-8 -8,8 -14,18 C-20,8 -20,-8 -14,-18 Z" fill="#FFF1E2"/>'],
            face=bead_eye(26, -6, 4.6, 6) + blush(22, 7, 4.5, 0.5) + smile("M33,7 Q36,9 39,5", w=2),
            tail=('<path d="M-26,0 C-40,-10 -50,-22 -56,-24 C-52,-8 -52,8 -56,24 C-50,22 -40,10 -26,0 Z" fill="#E58AA0"/>', (-28, 0))),
    }
    names = {"a": "round orange fish", "b": "slim teal fish", "c": "round yellow fish", "d": "pink angelfish"}
    for k, f in fish.items():
        body = f'<g {B}>{f["base"]}</g>' + "".join(f'<g {L}>{u}</g>' for u in f["upper"]) + flat(f["face"])
        out.append(mk("fish", f"fish-{k}-body", body, (0, 0), use=U + f"Fish {k}: {names[k]}, body. Bob +-3 px."))
        td, tp = f["tail"]
        out.append(mk("fish", f"fish-{k}-tail", f'<g {B}>{td}</g>', tp,
                      use=U + f"Fish {k} tail; draw BEHIND the body, wag +-15 deg about its pivot."))
    # whale (~420 fpx long)
    wbody = ('<path d="M190,10 C190,-70 120,-100 40,-96 C-40,-92 -110,-60 -160,-20 C-176,-8 -180,6 -168,12 '
             'C-120,30 -40,60 40,62 C130,64 190,50 190,10 Z" fill="#7FA7C9"/>')
    belly = ('<path d="M188,22 C170,52 120,62 40,62 C-30,60 -100,36 -150,16 C-90,28 -20,40 60,40 C120,40 168,34 188,22 Z" fill="#F3EEDF"/>')
    grooves = ''.join(f'<path d="M{x0},{y0} Q{(x0 + x1) / 2},{y0 + 3} {x1},{y1}" fill="none" stroke="#D9D0BE" stroke-width="3" stroke-linecap="round"/>'
                      for x0, y0, x1, y1 in ((-20, 46, 120, 48), (10, 54, 150, 50)))
    flipper = '<path d="M46,30 C36,60 16,84 -6,92 C2,70 16,48 24,30 Z" fill="#6E95B8"/>'
    spots = '<circle cx="60" cy="-70" r="7" fill="#9BBCD8"/><circle cx="20" cy="-62" r="5" fill="#9BBCD8"/><circle cx="84" cy="-52" r="4.5" fill="#9BBCD8"/>'
    wface = bead_eye(132, -10, 7, 9, 2.8) + blush(128, 16, 10, 0.5) + smile("M152,24 Q166,32 182,20", col="#3A4A66", w=3)
    out.append(mk("fish", "whale-body", f'<g {B}>{wbody}</g><g {L}>{belly}{grooves}</g><g {L}>{spots}</g><g {L}>{flipper}</g>' + flat(wface),
                  (0, 0), use="Friendly whale, body (Day 5). " + U + "Roll +-3 deg."))
    fluke = ('<path d="M-150,-14 C-178,-16 -198,-30 -208,-52 C-220,-72 -248,-76 -260,-64 C-242,-58 -228,-42 -224,-26 '
             'C-238,-32 -264,-28 -272,-14 C-252,-12 -228,-2 -208,4 C-186,10 -166,10 -150,6 Z" fill="#6E95B8"/>')
    out.append(mk("fish", "whale-tail", f'<g {B}>{fluke}</g>', (-160, -4),
                  use="Whale tail fluke; draw behind whale-body, sweep +-12 deg."))
    spout = ('<path d="M100,-92 C92,-126 70,-148 48,-154 C70,-160 90,-150 100,-128 C110,-150 130,-160 152,-154 C130,-148 108,-126 100,-92 Z" fill="#CFEAF2"/>'
             '<circle cx="44" cy="-162" r="6" fill="#E6F6F6"/><circle cx="156" cy="-162" r="6" fill="#E6F6F6"/>'
             '<circle cx="100" cy="-172" r="7" fill="#E6F6F6"/><circle cx="74" cy="-180" r="4" fill="#E6F6F6"/><circle cx="126" cy="-180" r="4" fill="#E6F6F6"/>')
    out.append(mk("fish", "whale-spout", f'<g {B}>{spout}</g>', (100, -92),
                  use="Whale spout (same rig origin); pop with scaleY 0 -> 1 from its base."))
    # sea turtle
    tbody = ('<path d="M-70,4 L-90,10 L-70,14 Z" fill="#93B866"/>'
             '<ellipse cx="96" cy="-4" rx="26" ry="20" fill="#A8C77A"/>'
             '<path d="M-72,10 C-68,-40 -32,-64 4,-64 C40,-64 72,-40 76,10 Z" fill="#6E9F4B"/>')
    plates = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#8FBF62"/>'
                     for x, y, rx, ry in ((2, -40, 18, 14), (-34, -22, 16, 12), (38, -22, 16, 12), (-16, -2, 14, 8), (20, -2, 14, 8)))
    rim = '<path d="M-76,8 C-30,22 40,22 80,8 L80,14 C40,28 -30,28 -76,14 Z" fill="#E6D3A0"/>'
    tface = bead_eye(104, -10) + blush(98, 4, 5.5, 0.5) + smile("M108,6 Q114,10 120,4")
    out.append(mk("fish", "turtle-body", f'<g {B}>{tbody}</g><g {L}>{rim}</g><g {L}>{plates}</g>' + flat(tface), (0, 0),
                  use="Sea turtle, shell + head (Day 5). " + U))
    out.append(mk("fish", "turtle-flipper-front", f'<g {B}><path d="M30,6 C56,18 82,40 92,60 C74,62 52,46 26,20 Z" fill="#93B866"/></g>', (36, 8),
                  use="Turtle front flipper; behind the body, paddle +-20 deg."))
    out.append(mk("fish", "turtle-flipper-back", f'<g {B}><path d="M-46,6 C-58,22 -76,34 -90,36 C-84,24 -70,12 -58,2 Z" fill="#93B866"/></g>', (-50, 8),
                  use="Turtle back flipper; behind the body, paddle +-15 deg."))
    return out


# ================================================================ BIRDS (frame bird shapes, face right)
BIRD_BODY = "M-26,4 C-14,-12 10,-12 22,-2 L34,-8 L28,4 C16,14 -10,16 -26,4 Z"
WING_UP = "M-6,0 C2,-26 16,-34 26,-36 C20,-20 12,-6 4,2 Z"
WING_DOWN = "M-6,0 C-2,18 10,26 22,28 C18,14 10,6 4,2 Z"


def specs_birds():
    out = []
    kinds = {"dove": ("#FBF6EC", "#E4DCCB", 1.3), "teal": ("#4FA3A5", "#7CC4BE", 1.0),
             "gold": ("#E9A23B", "#F6C56A", 1.0), "coral": ("#E7735A", "#F29A74", 1.0)}
    for n, (body, wing, s) in kinds.items():
        for flap, wd in (("a", WING_UP), ("b", WING_DOWN)):
            g = (f'<g transform="scale({s})"><g {B}><path d="{BIRD_BODY}" fill="{body}"/><path d="{wd}" fill="{wing}"/>'
                 f'<circle cx="16" cy="-1" r="2.6" fill="#3A2420"/></g></g>')
            out.append(mk("birds", f"{n}-{flap}", g, (0, 0),
                          use=f"{n.capitalize()} bird, flap {flap.upper()} (wing {'up' if flap == 'a' else 'down'}); "
                              "alternate a/b every 4-6 frames to fly. Faces right."))
    return out


# ================================================================ ANIMALS
def ground(inner, dy):
    return f'<g transform="translate(0 {dy})">{inner}</g>'


def split_after_first_group(inner):
    i = inner.index("</g>") + 4
    return inner[:i], inner[i:]


def specs_animals():
    out = []
    # ---- lion cub (frame L9-lion, sitting, front); rig origin = ground under the paws (frame home 830, 878)
    U = "Lion cub (frame), rig origin = ground under the paws; frame home (830, 878). Order: tail, body, head. "
    dy = -106
    out.append(mk("animals", "lion-tail", ground(frame_group("lion-tail"), dy), (40, 70 + dy), use=U + "Tail; swish +-10 deg."))
    body = frame_group("lion-body") + frame_group("lion-paws").replace(B, L)
    out.append(mk("animals", "lion-body", ground(body, dy), (0, 46 + dy), use=U + "Body and paws."))
    muzzle, details = split_after_first_group(inner_of(frame_group("lion-face")))
    head = (frame_group("lion-mane") + frame_group("lion-ears").replace(B, L) + frame_group("lion-head").replace(B, L)
            + muzzle.replace(B, L) + flat(details))
    out.append(mk("animals", "lion-head", ground(head, dy), (0, 20 + dy), use=U + "Head with mane; tilt +-8 deg about the neck."))

    # ---- lamb (frame L9-lamb, faces left); rig origin = ground under the hooves (frame home 1490, 868)
    U = "Lamb (frame), faces left, rig origin = ground under the hooves; frame home (1490, 868). Order: legs, body, head. "
    dy = -78
    out.append(mk("animals", "lamb-legs", ground(frame_group("lamb-legs"), dy), (6, 50 + dy), use=U + "Legs."))
    out.append(mk("animals", "lamb-body", ground(frame_group("lamb-wool"), dy), (6, 6 + dy), use=U + "Woolly body; breathe with scaleY 1-1.02."))
    hin = inner_of(frame_group("lamb-head"))
    first, rest = split_after_first_group(hin)
    tuft, details = split_after_first_group(rest)
    out.append(mk("animals", "lamb-head", ground(first + tuft.replace(B, L) + flat(details), dy), (-50, -20 + dy),
                  use=U + "Head; nod / tilt about the neck."))

    # ---- rabbit (frame L9-rabbit, faces left); rig origin = ground (frame home 1340, 960)
    U = "Rabbit (frame), faces left, rig origin = ground; frame home (1340, 960). Order: ears, body, head. "
    dy = -40
    out.append(mk("animals", "rabbit-ears", ground(frame_group("rabbit-ears"), dy), (-28, -62 + dy), use=U + "Ears; twitch +-8 deg."))
    rbody = (f'<g {B}><circle cx="42" cy="8" r="15" fill="#FFF6EC"/><ellipse cx="4" cy="0" rx="44" ry="38" fill="#DCC3A5"/>'
             '<ellipse cx="14" cy="32" rx="32" ry="10" fill="#CBAE8F"/><ellipse cx="-30" cy="30" rx="11" ry="8" fill="#E8D4BC"/></g>')
    out.append(mk("animals", "rabbit-body", ground(rbody, dy), (4, 0 + dy), use=U + "Body; hop by moving the whole rig."))
    rhead = (f'<g {B}><circle cx="-28" cy="-40" r="31" fill="#DFC7AA"/></g><g {L}><ellipse cx="-44" cy="-30" rx="15" ry="11" fill="#F3E6D4"/></g>'
             + flat('<ellipse cx="-38" cy="-46" rx="5" ry="6.5" fill="#3A2420"/><circle cx="-36" cy="-48.5" r="2" fill="#FFFFFF"/>'
                    '<ellipse cx="-57" cy="-33" rx="4" ry="3" fill="#E58A86"/><circle cx="-26" cy="-30" r="6" fill="#F08B79" opacity="0.45"/>'))
    out.append(mk("animals", "rabbit-head", ground(rhead, dy), (-20, -15 + dy), use=U + "Head; tilt about the neck."))

    # ---- elephant (a-people-gen elephant(), faces left); rig origin = ground between the feet
    U = "Elephant (Noah frame), faces left, rig origin = ground between the feet. Order: tail, legs-far, body, legs, head. "
    EB, ED = "#A3ACBE", "#8A93A7"
    out.append(mk("animals", "elephant-tail", f'<g {B}><path d="M74,-96 C90,-90 94,-74 92,-60" fill="none" stroke="{ED}" stroke-width="6" '
                  'stroke-linecap="round"/><ellipse cx="92" cy="-56" rx="5" ry="8" fill="#5E6678"/></g>', (74, -96), use=U + "Tail; swish."))
    out.append(mk("animals", "elephant-legs-far", f'<g {B} fill="{ED}"><rect x="-44" y="-70" width="28" height="68" rx="12"/>'
                  '<rect x="34" y="-70" width="28" height="68" rx="12"/></g>', (9, -70), use=U + "Far legs (darker)."))
    out.append(mk("animals", "elephant-body", f'<g {B}><ellipse cx="10" cy="-96" rx="78" ry="56" fill="{EB}"/></g>', (10, -96), use=U + "Body."))
    out.append(mk("animals", "elephant-legs", f'<g {B} fill="{EB}"><rect x="-58" y="-74" width="30" height="74" rx="13"/>'
                  '<rect x="22" y="-74" width="30" height="74" rx="13"/>'
                  + "".join(f'<ellipse cx="{cx}" cy="-5" rx="4" ry="3" fill="#E9E4DA"/>' for cx in (-50, -43, -36, 30, 37, 44)) + '</g>',
                  (-3, -74), use=U + "Near legs with toenails."))
    ehead = (f'<g transform="translate(-66 -116)"><g {B}><path d="M-34,6 C-50,30 -52,62 -40,80 C-34,90 -20,88 -22,76" fill="none" '
             f'stroke="{EB}" stroke-width="22" stroke-linecap="round"/><circle cx="0" cy="0" r="46" fill="{EB}"/></g>'
             f'<g {L}><ellipse cx="34" cy="2" rx="34" ry="42" fill="{ED}" transform="rotate(-10 34 2)"/>'
             '<ellipse cx="36" cy="4" rx="21" ry="28" fill="#E7B4B2" transform="rotate(-10 36 4)"/></g>'
             f'<g {L}><path d="M-22,26 C-30,34 -38,34 -42,30 C-36,28 -30,24 -26,20 Z" fill="#F6F0E2"/></g>'
             + flat(bead_eye(-16, -6, 5.5, 7, 2.2) + blush(-6, 12, 7, 0.45) + smile("M-14,26 Q-8,31 -2,27", col="#5E4A4A", w=2.2)) + '</g>')
    out.append(mk("animals", "elephant-head", ehead, (-34, -110), use=U + "Head with trunk and ear; nod +-5 deg, trunk lifts with the head."))

    # ---- giraffe (a-people-gen giraffe(), faces right); rig origin = ground between the feet
    U = "Giraffe (Noah frame), faces right, rig origin = ground between the feet. Order: legs-far, tail, neck, body, legs, head. "
    GB, GS, GL = "#F2C468", "#C9793C", "#D9A650"
    out.append(mk("animals", "giraffe-legs-far", f'<g {B} fill="{GL}"><rect x="-30" y="-100" width="12" height="98" rx="6"/>'
                  '<rect x="26" y="-100" width="12" height="98" rx="6"/></g>', (4, -100), use=U + "Far legs."))
    out.append(mk("animals", "giraffe-tail", f'<g {B}><path d="M-46,-104 C-56,-96 -58,-80 -56,-66" fill="none" stroke="{GL}" stroke-width="5" '
                  'stroke-linecap="round"/><ellipse cx="-56" cy="-62" rx="5" ry="8" fill="#7A4A2A"/></g>', (-46, -104), use=U + "Tail; swish."))
    out.append(mk("animals", "giraffe-neck", f'<g {B}><path d="M18,-124 C30,-170 40,-210 52,-246 L74,-240 C66,-200 56,-160 50,-110 Z" fill="{GB}"/>'
                  f'<circle cx="44" cy="-168" r="7" fill="{GS}"/><circle cx="56" cy="-206" r="6" fill="{GS}"/><circle cx="38" cy="-136" r="7" fill="{GS}"/>'
                  '<path d="M52,-246 C40,-206 30,-168 18,-124 L13,-127 C25,-170 35,-210 47,-248 Z" fill="#B86C34"/></g>',
                  (34, -118), use=U + "Neck; sway +-4 deg about its base (move the head with it)."))
    gspots = "".join(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{GS}"/>' for cx, cy, r in
                     ((-28, -122, 9), (-6, -130, 10), (18, -122, 9), (-16, -104, 7), (8, -104, 8), (34, -108, 6)))
    out.append(mk("animals", "giraffe-body", f'<g {B}><ellipse cx="0" cy="-118" rx="52" ry="30" fill="{GB}"/>{gspots}</g>', (0, -118), use=U + "Body."))
    out.append(mk("animals", "giraffe-legs", f'<g {B} fill="{GB}"><rect x="-40" y="-104" width="13" height="104" rx="6"/>'
                  '<rect x="14" y="-104" width="13" height="104" rx="6"/>'
                  '<rect x="-41" y="-10" width="15" height="10" rx="4" fill="#6A4A3A"/><rect x="13" y="-10" width="15" height="10" rx="4" fill="#6A4A3A"/></g>',
                  (-7, -104), use=U + "Near legs."))
    ghead = (f'<g transform="translate(66 -256)"><g {B}><path d="M-8,-20 L-10,-38" stroke="#B86C34" stroke-width="5" stroke-linecap="round"/>'
             '<circle cx="-10" cy="-40" r="5" fill="#8A4E2A"/><path d="M4,-20 L6,-38" stroke="#B86C34" stroke-width="5" stroke-linecap="round"/>'
             f'<circle cx="6" cy="-40" r="5" fill="#8A4E2A"/><ellipse cx="-22" cy="-12" rx="12" ry="6" fill="{GB}" transform="rotate(-30 -22 -12)"/>'
             f'<ellipse cx="2" cy="0" rx="24" ry="20" fill="{GB}"/></g>'
             f'<g {L}><ellipse cx="20" cy="8" rx="14" ry="11" fill="#F8DDA6"/></g>'
             + flat(bead_eye(2, -4, 4.5, 6, 1.8) + blush(-6, 8, 5.5, 0.5) + '<circle cx="27" cy="5" r="2.2" fill="#8A4E2A"/>'
                    + smile("M18,15 Q23,18 27,14", w=2)) + '</g>')
    out.append(mk("animals", "giraffe-head", ghead, (62, -244), use=U + "Head; nod +-6 deg about the top of the neck."))
    return out


# ================================================================ UI (paper cut-outs, rounded lettering)
DAY_COL = {1: "#F4B53F", 2: "#7CB8DC", 3: "#73AC52", 4: "#F29A4A", 5: "#4FA3A5", 6: "#E7735A", 7: "#A99BD0"}
CREAM, BROWN, BROWN2 = "#FFF4DC", "#5E321F", "#8A4528"


def txt(x, y, s, size, fill, stroke=None, sw=0, anchor="middle"):
    st = f' stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" paint-order="stroke"' if stroke else ""
    return (f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="bold" '
            f'text-anchor="{anchor}" fill="{fill}"{st}>{s}</text>')


def scallop(w, h, r, col, rx=40):
    """rounded plate with a scalloped (pinked-paper) edge, centred on 0."""
    s = f'<rect x="{-w / 2 + r * 0.6:.0f}" y="{-h / 2 + r * 0.6:.0f}" width="{w - r * 1.2:.0f}" height="{h - r * 1.2:.0f}" rx="{rx}" fill="{col}"/>'
    step = r * 1.55
    nx, ny = int((w - 2 * r) / step), int((h - 2 * r) / step)
    for i in range(nx + 1):
        x = -w / 2 + r + i * (w - 2 * r) / nx
        s += f'<circle cx="{x:.0f}" cy="{-h / 2 + r:.0f}" r="{r}" fill="{col}"/><circle cx="{x:.0f}" cy="{h / 2 - r:.0f}" r="{r}" fill="{col}"/>'
    for j in range(1, ny):
        y = -h / 2 + r + j * (h - 2 * r) / ny
        s += f'<circle cx="{-w / 2 + r:.0f}" cy="{y:.0f}" r="{r}" fill="{col}"/><circle cx="{w / 2 - r:.0f}" cy="{y:.0f}" r="{r}" fill="{col}"/>'
    return s


def daisy_at(x, y, s, col):
    return f'<g transform="translate({x} {y}) scale({s})" fill="{col}">{DAISY}<circle r="5" fill="#F4B53F"/></g>'


SPARK = "M0,-14 C1.5,-3 3,-1.5 14,0 C3,1.5 1.5,3 0,14 C-1.5,3 -3,1.5 -14,0 C-3,-1.5 -1.5,-3 0,-14 Z"


def day_icon(n):
    """small cut-paper icon for the recap card of day n, centred near (0, 30)."""
    if n == 1:   # light: night and day halves of one disc, a few rays on the light side
        rays = "".join(f'<path d="M-6,-70 Q0,-92 6,-70 Z" transform="translate(0 30) rotate({a})" fill="#F6C56A"/>' for a in (30, 60, 90, 120, 150))
        return (f'<g {L}>{rays}</g><g {L}><path d="M0,-22 A52,52 0 0 0 0,82 Z" fill="#34477E"/>'
                '<path d="M0,-22 A52,52 0 0 1 0,82 Z" fill="#F6C56A"/></g>'
                + flat(f'<path d="{SPARK}" transform="translate(-24 14) scale(0.5)" fill="#FFF6E0"/>'
                       '<circle cx="-30" cy="50" r="3" fill="#FFF6E0"/>'))
    if n == 2:   # sky: a window of blue with a cloud
        return (f'<g {L}><rect x="-76" y="-34" width="152" height="124" rx="20" fill="#A9D3EC"/></g>'
                f'<g {L}><path d="M-52,58 C-56,40 -38,28 -24,34 C-18,14 12,12 20,32 C36,26 52,38 48,58 Z" fill="#FFF6EC"/></g>'
                f'<g {L}><path d="M16,-6 C20,-14 30,-16 36,-10 C40,-16 50,-14 52,-6 Z" fill="#FFF6EC"/></g>')
    if n == 3:   # land and plants: hill, little tree, flower
        return (f'<g {L}><path d="M-86,98 C-52,34 52,34 86,98 Z" fill="#73AC52"/></g>'
                f'<g {L}><rect x="-6" y="0" width="12" height="50" rx="4" fill="#8A5A3C"/></g>'
                f'<g {L}><circle cx="0" cy="-8" r="30" fill="#4E8A3E"/><circle cx="-14" cy="0" r="18" fill="#66A44E"/>'
                '<circle cx="12" cy="-16" r="6" fill="#E9553E"/></g>'
                f'<g {L}>{daisy_at(48, 74, 0.7, "#FFF7EC")}{daisy_at(-50, 80, 0.6, "#F7A9B8")}</g>')
    if n == 4:   # sun, moon and stars
        pet = "".join(f'<path d="M-6,-30 Q0,-48 6,-30 Z" transform="rotate({a})" fill="#FFD27A"/>' for a in range(0, 360, 45))
        return (f'<g {L}><g transform="translate(-30 10)">{pet}<circle r="28" fill="#FFDB8C"/><circle r="20" fill="#FFF0BE"/></g></g>'
                '<defs><mask id="dc4m" maskUnits="userSpaceOnUse" x="0" y="20" width="90" height="90">'
                '<circle cx="40" cy="70" r="28" fill="#fff"/><circle cx="54" cy="60" r="24" fill="#000"/></mask></defs>'
                f'<g {L}><circle cx="40" cy="70" r="28" fill="#FFE9B8" mask="url(#dc4m)"/></g>'
                + flat(f'<path d="{SPARK}" transform="translate(48 -10) scale(0.7)" fill="#F6C56A"/>'
                       f'<path d="{SPARK}" transform="translate(-56 72) scale(0.5)" fill="#F6C56A"/>'))
    if n == 5:   # fish and birds
        return (f'<g {L}><path d="M-86,62 C-66,48 -46,48 -26,62 C-6,76 14,76 34,62 C54,48 74,48 86,58 L86,110 L-86,110 Z" fill="#5FA7C6"/></g>'
                f'<g {L}><g transform="translate(6 88) scale(0.5)"><path d="M-38,0 C-56,-6 -68,-26 -76,-32 C-71,-12 -71,12 -76,32 C-68,26 -56,6 -38,0 Z" fill="#E7735A"/>'
                '<ellipse rx="46" ry="34" fill="#F29A74"/></g></g>'
                f'<g {L}><g transform="translate(-4 -2) scale(1.4)"><path d="{BIRD_BODY}" fill="#4FA3A5"/><path d="{WING_UP}" fill="#7CC4BE"/></g></g>'
                + flat('<circle cx="24" cy="86" r="2.5" fill="#3A2420"/><circle cx="18.4" cy="-3.4" r="3" fill="#3A2420"/>'))
    if n == 6:   # animals: the lion cub's face
        mane = "".join(f'<circle cx="{34 * math.cos(t):.1f}" cy="{34 * math.sin(t):.1f}" r="15"/>' for t in [i * math.pi / 6 for i in range(12)])
        return (f'<g {L}><g transform="translate(0 30)" fill="#C4612B"><circle r="40"/>{mane}</g></g>'
                f'<g {L}><g transform="translate(0 30)"><circle cx="-24" cy="-24" r="10" fill="#EBAA4E"/><circle cx="24" cy="-24" r="10" fill="#EBAA4E"/>'
                '<circle r="30" fill="#F4BC5F"/></g></g>'
                f'<g {L}><g transform="translate(0 30)" fill="#FDE7BE"><ellipse cx="-7" cy="12" rx="10" ry="8"/><ellipse cx="7" cy="12" rx="10" ry="8"/></g></g>'
                + flat('<g transform="translate(0 30)">' + bead_eye(-11, -6, 4.2, 5.4, 1.7) + bead_eye(11, -6, 4.2, 5.4, 1.7)
                       + blush(-20, 6, 5.5, 0.55) + blush(20, 6, 5.5, 0.55)
                       + '<path d="M-6,4 Q0,0 6,4 Q3,9 0,9 Q-3,9 -6,4 Z" fill="#6B3A2A"/></g>'))
    # 7: rest -- a soft heart with sparkles (blessed and holy)
    return (f'<g {L}><path d="M0,96 C-66,52 -66,-4 -30,-4 C-12,-4 0,8 0,20 C0,8 12,-4 30,-4 C66,-4 66,52 0,96 Z" fill="#F7A9B8"/></g>'
            f'<g {L}><path d="M0,70 C-34,46 -34,18 -16,18 C-6,18 0,26 0,32 C0,26 6,18 16,18 C34,18 34,46 0,70 Z" fill="#FBD0D8"/></g>'
            + flat(f'<path d="{SPARK}" transform="translate(-60 -18) scale(0.7)" fill="#F6C56A"/>'
                   f'<path d="{SPARK}" transform="translate(62 -10) scale(0.55)" fill="#F6C56A"/>'
                   f'<path d="{SPARK}" transform="translate(58 84) scale(0.45)" fill="#F6C56A"/>'))


ICON_SCALE = {1: 1.12, 2: 1.12, 3: 1.12, 4: 1.3, 5: 1.12, 6: 1.5, 7: 1.12}


def specs_ui():
    out = []
    for n, col in DAY_COL.items():
        body = (f'<g {B}><rect x="-240" y="-110" width="480" height="220" rx="60" fill="{col}"/></g>'
                f'<g {L}><rect x="-224" y="-94" width="448" height="188" rx="46" fill="{CREAM}"/></g>'
                f'<g {L}>{txt(4, 50, f"Day {n}", 124, col)}</g>'
                f'<g {L}>{txt(0, 44, f"Day {n}", 124, BROWN)}</g>')
        out.append(mk("ui", f"day-{n}", body, (0, 0),
                      use=f"'Day {n}' paper number (480x220 fpx). Drops in at the start of Day {n}; keep inside title-safe."))
    for n, col in DAY_COL.items():
        body = (f'<g {B}><rect x="-120" y="-150" width="240" height="300" rx="28" fill="{col}"/></g>'
                f'<g {L}><rect x="-108" y="-138" width="216" height="276" rx="20" fill="{CREAM}"/></g>'
                f'<g {L}>{txt(0, -88, f"Day {n}", 48, BROWN)}</g>'
                f'<g transform="translate(0 30) scale({ICON_SCALE[n]}) translate(0 -30)">{day_icon(n)}</g>')
        out.append(mk("ui", f"daycard-{n}", body, (0, 0),
                      use=f"Small recap card for Day {n} (240x300 fpx) with its icon. The seven fan out in the recap (beat 11)."))
    plate = (f'<g {B}>{scallop(1240, 560, 26, "#F6C56A")}</g>'
             f'<g {L}><rect x="-578" y="-238" width="1156" height="476" rx="40" fill="{CREAM}"/></g>'
             f'<g {L}>{daisy_at(-540, -200, 1.6, "#F7A9B8")}{daisy_at(540, -200, 1.6, "#FFFFFF")}'
             f'{daisy_at(-540, 200, 1.6, "#FFFFFF")}{daisy_at(540, 200, 1.6, "#F7A9B8")}</g>')
    out.append(mk("ui", "title-plate", plate, (0, 0),
                  use="Blank title-card plate (1240x560 fpx), reused every episode. Put ui/title-channel and an episode title on it."))
    out.append(mk("ui", "title-channel", f'<g {B}>{txt(0, 32, "Pip’s Bible Stories", 92, "#4FA3A5", "#4FA3A5", 26)}</g>'
                  f'<g {L}>{txt(0, 32, "Pip’s Bible Stories", 92, CREAM)}</g>', (0, 0),
                  use="Channel name lettering. On the title plate at y -110 (plate-relative)."))
    out.append(mk("ui", "title-ep01", f'<g {B}>{txt(0, 46, "In the Beginning", 132, "#F6C56A", "#F6C56A", 26)}</g>'
                  f'<g {L}>{txt(0, 46, "In the Beginning", 132, BROWN)}</g>', (0, 0),
                  use="Ep01 title lettering. On the title plate at y +70."))
    verse = (f'<g {B}><rect x="-680" y="-300" width="1360" height="600" rx="54" fill="#7CB8DC"/></g>'
             f'<g {L}><rect x="-660" y="-280" width="1320" height="560" rx="40" fill="{CREAM}"/></g>'
             f'<g {L}>{txt(0, -104, "In the beginning, God created", 74, BROWN)}{txt(0, -6, "the heavens and the earth.", 74, BROWN)}</g>'
             f'<g {L}><rect x="-200" y="66" width="400" height="104" rx="52" fill="#F6C56A"/></g>'
             f'<g {L}>{txt(0, 138, "Genesis 1:1", 58, BROWN)}</g>'
             + flat(f'<path d="{SPARK}" transform="translate(-600 -220) scale(1.2)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(600 -220) scale(0.9)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(-600 220) scale(0.9)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(600 220) scale(1.2)" fill="#F6C56A"/>'))
    out.append(mk("ui", "verse-card", verse, (0, 0),
                  use="Memory-verse card, Genesis 1:1 (WEB, verbatim). 1360x600 fpx. Recap (beat 11)."))
    endp = (f'<g {B}>{scallop(1400, 760, 28, "#86BD5E")}</g>'
            f'<g {L}><rect x="-654" y="-334" width="1308" height="668" rx="44" fill="{CREAM}"/></g>'
            f'<g {L}>{daisy_at(-610, -290, 1.7, "#FFFFFF")}{daisy_at(610, -290, 1.7, "#F7A9B8")}'
            f'{daisy_at(-610, 290, 1.7, "#F7A9B8")}{daisy_at(610, 290, 1.7, "#FFFFFF")}</g>')
    out.append(mk("ui", "end-plate", endp, (0, 0),
                  use="Blank end-card plate (1400x760 fpx), reused every episode. Pip waves beside or on it."))
    out.append(mk("ui", "end-tease-ep02", f'<g {B}>{txt(0, -40, "Next time:", 72, CREAM, CREAM, 22)}'
                  f'{txt(0, 80, "the very first garden!", 100, CREAM, CREAM, 24)}</g>'
                  f'<g {L}>{txt(0, -40, "Next time:", 72, BROWN2)}{txt(0, 80, "the very first garden!", 100, BROWN)}</g>', (0, 0),
                  use="End-card tease lettering for Ep02 (matches Pip's line). On the end plate."))
    return out


# ================================================================ WORLD.md
GROUP_ORDER = ("sky", "light", "water", "land", "plants", "sun", "moon", "fish", "birds", "animals", "ui")


def all_specs():
    out = []
    for g in GROUP_ORDER:
        out += globals()["specs_" + g]()
    return out


def write_doc():
    specs = all_specs()
    with open(MANIFEST) as f:
        man = json.load(f)
    lines = [
        "# World pieces (Ep01 kit, Task 5)",
        "",
        "Generated by `python3 world.py --doc` from `world.py` and `P/public/pieces/pieces.json`. Scene tasks use only these names.",
        "Re-export: `python3 export.py world` (or one group, e.g. `python3 export.py sky`).",
        "",
        "## How to place a world piece",
        "",
        "- Draw with `<WorldPiece name=... />` (`P/src/kit/WorldPiece.tsx`). It reads `stageScale` and `at` from pieces.json.",
        "  - `x`, `y` = where the piece's **drawing origin** goes (default 0, 0). `scale` multiplies `stageScale`.",
        "  - **Stage layers** (sky, light/beams, light/vignette, water, land, clouds, sky/stars) are drawn in stage px:",
        "    `<WorldPiece name=\"land/hills-far\" />` at (0, 0) sits exactly where the Creation style frame has it.",
        "    Slide with `y={dy}` etc. Land and water extend x -140..2060 (sky -96..2016) for pans; bottoms reach y 1100+.",
        "  - **Rigs** (animals, fish, whale, turtle, tree, sun) share one origin per rig: give every part the same `x`, `y`",
        "    and they line up; rotate a part about its own pivot with `rotate`. Wrap the rig in `<Frame flipX>` to mirror it.",
        "  - **Props and ui** are drawn around their centre (pivot (0, 0)), so `x`, `y` = the centre.",
        "- Or use the raw `<Piece name x y scale={stageScale}>`: (x, y) is then the pivot.",
        "- Size: `stageScale` 1 = 2 PNG px per stage px (crisp to camera zoom 1.6 at scale 1);",
        "  4/3 = land, water, light (1.5 px, crisp to ~1.5); 2 = sky gradients and glows (1 px, soft by design).",
        "- Shadows: pieces with a `shadow` entry have their down-left drop shadow as a separate PNG (screen-fixed, rotate freely).",
        "  Pieces without one have the frame's own shadow baked in (landscape layers cast theirs up-left onto the layer behind,",
        "  like the frame); rotate those only a little.",
        "- God is shown only as `light/*` (washes, rays from above). `sun/*` is a created thing, made on Day 4, and never represents God.",
        "- Nothing has a face except the creatures (the sun and moon are faceless).",
        "",
        "Columns: size = on-screen px at stageScale (w x h); pivot = PNG px; at = pivot in drawing units (x UNIT x stageScale = stage px).",
        "",
    ]
    cur = None
    for s in specs:
        name = s["name"]
        g = name.split("/")[0]
        if g != cur:
            cur = g
            lines += ["", f"## {g}", "", "| piece | size | stageScale | pivot | at (stage px) | shadow | use |", "|---|---|---|---|---|---|---|"]
        e = man.get(name)
        if not e:
            lines.append(f"| `{name}` | (not exported) | | | | | {USE.get(name, '')} |")
            continue
        ss = e.get("stageScale", 1)
        size = f"{e['w'] / 2 * ss:.0f} x {e['h'] / 2 * ss:.0f}"
        at = e.get("at", [0, 0])
        atpx = f"{at[0] * 1.5 * ss:.0f}, {at[1] * 1.5 * ss:.0f}"
        lines.append(f"| `{name}` | {size} | {ss:g} | {e['pivot'][0]}, {e['pivot'][1]} | {atpx} | "
                     f"{'yes' if e.get('shadow') else 'baked'} | {USE.get(name, '')} |")
    lines += ["", "## Overlap with `people-props` (Task 6, kept for AdamEveSheet)", "",
              "The world pieces are canonical. `people-props/*` stays only because `AdamEveSheet` uses it:",
              "- `people-props/backdrop` = sky/dawn-like sky + sun + land layers, flattened (use the world layers instead).",
              "- `people-props/tree` = `plants/tree-trunk` + `plants/tree-canopy`.",
              "- `people-props/bush-a`, `bush-b` ~ `plants/bush-b` (same leafy-bush art); `plants/bush-a` is the frame's round bush.",
              "- `people-props/daisy-white`, `daisy-pink` ~ `plants/flower-white`, `flower-pink` (world ones have stems).",
              "- `people-props/lamb`, `rabbit`, `lion-cub` (one piece each) ~ `animals/lamb-*`, `rabbit-*`, `lion-*` (split rigs).",
              "  people-props' lion cub is the Noah-frame walking lion; the world lion is the Creation-frame sitting cub.",
              "- `people-props/bird`, `bird-gold` = `birds/teal-a`, `birds/gold-a`.",
              "- `people-props/leaf-big`, `butterfly`: no world equivalent.", ""]
    with open(DOC, "w") as f:
        f.write("\n".join(lines))
    print(f"wrote {DOC} ({len(specs)} pieces)")


if __name__ == "__main__":
    if sys.argv[1:] == ["--doc"]:
        write_doc()
    else:
        print(__doc__.split("\n\n")[1])
