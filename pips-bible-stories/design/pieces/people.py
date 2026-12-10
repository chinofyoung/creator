#!/usr/bin/env python3
"""Adam and Eve as paper pieces -- SHOULDERS UP ONLY (Ep01, Creation Day 6).

Modesty by construction (spec "Adam and Eve framing", option a): there is no torso piece of
any kind. Each person is a head, a neck, a shoulder band that is CUT OFF at the collarbone,
and arms used only for gestures raised near the face. <ShouldersUpPerson> (P/src/kit) clips
everything below the collarbone line ("collarboneY" on people/<who>-shoulders), so arms,
hair and paper edges below it never render, whatever the transforms.

Construction follows the Noah sheet (D/generators/noah-sheet-gen.py): bead eyes with one
highlight, oval brows, blush, a darker nose oval, darker neck, capsule arms with the same
upper-arm / forearm / hand rig and pivots, Noah's hand shapes. Faces are the young-adult
faces of the people style frame (Japheth / Noah's wife in a-people-gen.py).

Frames and units
  person frame: origin = base of the neck (centre of the collarbone line), +y down,
  +x = viewer right. Geometry is authored in Noah-sheet units ("N") and every piece is
  drawn at K = 2 piece units per N (the paper filter stays outside the scale, so the grain
  and edge wobble are the same size as on every other piece).
  At <ShouldersUpPerson scale={1}> one piece unit = UNIT (1.5) px, so the head is ~240 px tall.

piece names: people/<who>-<view>-<part> for head parts (view in front | 3q),
             people/<who>-<part> for neck, shoulders and arms (L = viewer-left, R = viewer-right)
Head parts use pivot None (= bbox centre); <ShouldersUpPerson> places them at their "at"
anchor relative to HEAD_PIVOT. Neck and shoulders pivot at the person origin. Arm pieces are
drawn in their own joint frames (shoulder / elbow / wrist at (0, 0), limb hanging down +y).
"""
import math
import re

P = 'filter="url(#piece)"'
K = 2.0                      # piece units per Noah-sheet unit
INK = "#2B1A14"
BLUSH = "#E8705C"
WHITE = "#FFFFFF"

# ------------------------------------------------------------------ rig (N units, person frame)
HEAD_C = (0.0, -58.0)        # centre of the face
HEAD_PIVOT = (0.0, -22.0)    # neck: the head group rotates about this point (Noah: 36 below face centre)
COLLARBONE_N = 18.0          # the cut line; nothing below it is ever drawn or rendered
LU, LF = 36.0, 36.0          # upper arm / forearm, pivot to pivot (Noah)
SHOULDERS = {"front": {"L": (-44.0, 8.0), "R": (44.0, 8.0)},
             "3q": {"L": (-40.0, 8.0), "R": (46.0, 7.0)}}

LOOKS = {
    "adam": dict(SK="#B07045", SKD="#93593A", HAIR="#2A1B16", HAIRS="#47302A",
                 LIP="#86453A", MOUTH="#5E2620", TONGUE="#D9746A"),
    "eve": dict(SK="#C08352", SKD="#A26A42", HAIR="#2F1F1A", HAIRS="#4E3429",
                LIP="#97493F", MOUTH="#5E2620", TONGUE="#D9746A",
                PETAL="#F7A9B8", PETALD="#E9879C", CENTRE="#F4B53F"),
}

FACE = {   # head-local (face centre = 0, 0), as on the Noah sheet
    "front": dict(face=(0, 0, 38, 40), eyes=[(-14, -1, 1.0, -1), (14, -1, 1.0, 1)],
                  brows=[(-15, -14, 1.0, -1), (15, -14, 1.0, 1)], blush=[(-24, 12, 8.5), (24, 12, 8.5)],
                  nose=(0, 9, 4.6, 3.8), mouth=(0, 22, 1.0)),
}


def yaw_x(x, cx=12.0, near=62 / 47, far=32 / 47):
    """Noah-sheet 3/4 yaw warp (facing viewer-right): centre line -> cx, near half stretched."""
    return cx + x * (near if x < 0 else far)


FACE["3q"] = dict(face=(1, 0, 38, 40),
                  eyes=[(yaw_x(-14) + 1, -1, 1.0, -1), (yaw_x(14) + 1, -1, 0.74, 1)],
                  brows=[(yaw_x(-15) + 1, -14, 1.0, -1), (yaw_x(15) + 1, -14, 0.74, 1)],
                  blush=[(yaw_x(-24) + 2, 12, 8.5), (yaw_x(24) + 2, 12, 5.5)],
                  nose=(yaw_x(0) + 4, 9, 5.2, 4.0), mouth=(yaw_x(0) + 3, 22, 0.86))


def warp_path(d, fx):
    return re.sub(r'(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)',
                  lambda m: f'{fx(float(m.group(1))):.1f},{m.group(2)}', d)


def mirror_path(d):
    return re.sub(r'(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)',
                  lambda m: f'{-float(m.group(1)):.1f},{m.group(2)}', d)


# ------------------------------------------------------------------ svg helpers
def scaled(inner):
    return f'<g transform="scale({K:g})">{inner}</g>'


def paper(inner):
    """one paper piece (own grain, wobble and baked down-left shadow)."""
    return f'<g {P}>{scaled(inner)}</g>'


def flat(inner):
    return scaled(inner)


def at_head(inner):
    return f'<g transform="translate({HEAD_C[0]:g} {HEAD_C[1]:g})">{inner}</g>'


def cap(x1, y1, x2, y2, w, fill):
    """filled capsule (noah-sheet-gen cap())."""
    r = w / 2
    L_ = math.hypot(x2 - x1, y2 - y1) or 1e-6
    nx, ny = -(y2 - y1) / L_ * r, (x2 - x1) / L_ * r
    pts = f'{x1+nx:.2f},{y1+ny:.2f} {x2+nx:.2f},{y2+ny:.2f} {x2-nx:.2f},{y2-ny:.2f} {x1-nx:.2f},{y1-ny:.2f}'
    return (f'<circle cx="{x1:.2f}" cy="{y1:.2f}" r="{r:.2f}" fill="{fill}"/><circle cx="{x2:.2f}" cy="{y2:.2f}" r="{r:.2f}" fill="{fill}"/>'
            f'<polygon points="{pts}" fill="{fill}"/>')


def line(x1, y1, x2, y2, col, w=1.2, op=1):
    return (f'<path d="M{x1:.2f},{y1:.2f} L{x2:.2f},{y2:.2f}" stroke="{col}" stroke-width="{w}" '
            f'stroke-linecap="round" opacity="{op}" fill="none"/>')


# ------------------------------------------------------------------ face features (flat, Noah shapes)
def eye_svg(kind, sx, side, lash):
    """one eye centred on (0, 0); sx = 3/4 squash, side -1 = viewer-left eye."""
    s = ''
    if kind == "happy":
        s = (f'<path d="M{-6.2*sx:.1f},2.5 Q0,-6.5 {6.2*sx:.1f},2.5" fill="none" stroke="{INK}" '
             f'stroke-width="3" stroke-linecap="round"/>')
        if lash:
            ox = side * 6.2 * sx
            s += f'<path d="M{ox:.1f},2 l{side*3.6:.1f},-2.6" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>'
        return s
    if kind == "closed":
        w = 6.2 * sx
        s = f'<path d="M{-w:.1f},1 Q0,4.6 {w:.1f},1" fill="none" stroke="{INK}" stroke-width="2.8" stroke-linecap="round"/>'
        if lash:
            s += f'<path d="M{side*w:.1f},1.4 l{side*3.6:.1f},1.6" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>'
        return s
    if kind == "half":      # Ep02: drowsy / waking (2:7) -- a bead eye with its top third under a soft, arched lid
        w = 5.2 * sx
        x2 = w * 0.953
        s = (f'<path d="M{-x2:.2f},-2 L{x2:.2f},-2 A{w:.2f},6.6 0 1 1 {-x2:.2f},-2 Z" fill="{INK}"/>'
             f'<circle cx="{1.6*sx:.1f}" cy="1" r="1.8" fill="{WHITE}"/>'
             f'<path d="M{-w-1.6:.1f},-1.2 Q0,-7 {w+1.6:.1f},-1.2" fill="none" stroke="{INK}" stroke-width="2.6" stroke-linecap="round"/>')
        if lash:
            s += f'<path d="M{side*(w+1.4):.1f},-1.4 l{side*3.8:.1f},-2" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>'
        return s
    rx, ry, hr = (5.9 * sx, 7.8, 2.3) if kind == "wide" else (5.2 * sx, 6.6, 2.1)
    s = (f'<ellipse cx="0" cy="0" rx="{rx:.2f}" ry="{ry}" fill="{INK}"/>'
         f'<circle cx="{1.8*sx:.1f}" cy="-2.6" r="{hr}" fill="{WHITE}"/>')
    if kind == "wide":
        s += f'<circle cx="{-1.8*sx:.1f}" cy="2.8" r="1.1" fill="{WHITE}"/>'
    if lash:
        ox = side * (rx - 0.5)
        s += f'<path d="M{ox:.1f},-3 l{side*4.6:.1f},-3.8" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>'
    return s


def brow_svg(sx, col, k=0.8):
    """Noah brow shape, slimmer for a young face; unrotated (the rig tilts it per expression)."""
    return (f'<g transform="scale({sx*k:.3f} {k})"><path d="M-11,1.5 C-11,-3.5 -5,-5.6 1,-5.2 C7,-4.8 11.5,-2.6 11.5,0.8 '
            f'C11.5,4 6,4.6 0,4.4 C-6,4.6 -11,4.8 -11,1.5 Z" fill="{col}"/></g>')


def mouth_svg(kind, sx, L):
    lip, mo, tg = L["LIP"], L["MOUTH"], L["TONGUE"]
    g = f'<g transform="scale({sx:.2f} 1)">'
    if kind == "soft":      # soft closed smile (Noah "smile")
        g += f'<path d="M-6.5,-1 Q0,4.5 6.5,-1" fill="none" stroke="{lip}" stroke-width="2.8" stroke-linecap="round"/>'
    elif kind == "smile":   # open happy smile (Noah "grin", a little smaller)
        g += (f'<g transform="scale(0.82)"><path d="M-11,-3 Q0,-1 11,-3 Q10,12 0,13 Q-10,12 -11,-3 Z" fill="{mo}"/>'
              f'<path d="M-6,8.5 Q0,4.5 6,8.5 Q4,12.4 0,12.5 Q-4,12.4 -6,8.5 Z" fill="{tg}"/></g>')
    elif kind == "o":       # wonder (Noah "o", smaller)
        g += (f'<g transform="scale(0.78)"><ellipse cx="0" cy="3" rx="6" ry="7.5" fill="{mo}"/>'
              f'<ellipse cx="0" cy="7.4" rx="3.6" ry="2.4" fill="{tg}"/></g>')
    elif kind == "worry":   # Ep02: worried / ashamed -- a small wobbly line
        g += f'<path d="M-6.5,1.5 Q-3.2,-1.6 0,1 Q3.2,3.4 6.5,0.2" fill="none" stroke="{lip}" stroke-width="2.6" stroke-linecap="round"/>'
    elif kind == "sad":     # Ep02: sad -- a small soft downturn (gentle, not crying)
        g += f'<path d="M-6,3 Q0,-2.4 6,3" fill="none" stroke="{lip}" stroke-width="2.8" stroke-linecap="round"/>'
    else:
        raise ValueError(kind)
    return g + '</g>'


# ------------------------------------------------------------------ hair
def _arc(cx, cy, R, a0, a1, n, r):
    """n curls of radius r along an arc (degrees, 0 = up, clockwise)."""
    out = []
    for i in range(n):
        a = math.radians(a0 + (a1 - a0) * i / (n - 1))
        out.append((round(cx + R * math.sin(a), 1), round(cy - R * math.cos(a), 1), r))
    return out


# short, tight curls (Japheth in the people style frame, without the headband): a solid cap with a
# scalloped curly edge, so it reads as one cut piece of paper, not a ring of beads
ADAM_BACK_DOME = 'M-41,0 C-46,-38 -24,-51 0,-51 C24,-51 46,-38 41,0 Z'
ADAM_BACK = _arc(0, -6, 42, -108, 108, 12, 7.2)
ADAM_FRONT_DOME = 'M-39,-4 C-41,-36 -20,-48 0,-48 C20,-48 41,-36 39,-4 C35,-18 20,-27 0,-27 C-20,-27 -35,-18 -39,-4 Z'
ADAM_FRONT = [(-37, -8, 5.2), (-33, -17, 5.6), (-25, -23, 5.8), (-15, -27, 6), (-4, -28.5, 6), (7, -28.5, 6),
              (18, -26, 6), (27, -22, 5.8), (34, -15, 5.6), (38, -7, 5.2)]
ADAM_CURL_MARKS = [(-22, -38), (-6, -42), (10, -41), (25, -35), (-30, -28), (31, -26), (0, -34), (-14, -33), (16, -32)]
# short beard: a slim band along the jaw, sideburn to sideburn, small curls on its lower edge
ADAM_BEARD = ('M-38,-2 C-38,34 -19,47 0,47 C19,47 38,34 38,-2 L34,-1 C31,21 19,36 0,37 C-19,36 -31,21 -34,-1 Z')
ADAM_BEARD_CURLS = [(-35, 18, 3.8), (-31, 29, 4.2), (-23, 38, 4.4), (-12, 44, 4.6), (0, 46, 4.6), (12, 44, 4.6),
                    (23, 38, 4.4), (31, 29, 4.2), (35, 18, 3.8)]

EVE_BACK = ('M-43,0 C-52,-46 -26,-64 0,-64 C26,-64 52,-46 43,0 C50,24 52,48 50,72 C49,90 52,104 56,118 '
            'L-56,118 C-52,104 -49,90 -50,72 C-52,48 -50,24 -43,0 Z')
EVE_FRINGE = ('M-40,4 C-42,-32 -20,-46 0,-40 C20,-46 42,-32 40,4 '
              'C35,-20 20,-30 4,-27 C-10,-33 -30,-24 -40,4 Z')
EVE_CURTAIN_L = 'M-40,-2 C-44,14 -44,30 -38,44 C-34,34 -34,18 -34,4 Z'
EVE_LOCK_L = ('M-41,18 C-46,34 -50,50 -50,62 C-50,70 -47,76 -42,75 C-38,74 -38,68 -35,66 '
              'C-32,64 -29,67 -28,61 C-28,48 -32,32 -34,20 Z')


def adam_hair(view):
    X = (lambda x: x) if view == "front" else yaw_x
    kx = (lambda x: 1.0) if view == "front" else (lambda x: 1.0 if x < 0 else 0.86)
    W = (lambda d: d) if view == "front" else (lambda d: warp_path(d, X))
    back = f'<path d="{W(ADAM_BACK_DOME)}"/>' + ''.join(
        f'<circle cx="{X(x):.1f}" cy="{y}" r="{r*kx(x):.1f}"/>' for x, y, r in ADAM_BACK)
    front = f'<path d="{W(ADAM_FRONT_DOME)}"/>' + ''.join(
        f'<circle cx="{X(x):.1f}" cy="{y}" r="{r*kx(x):.1f}"/>' for x, y, r in ADAM_FRONT)
    return back, front


def adam_curl_marks(view, col):
    X = (lambda x: x) if view == "front" else yaw_x
    return ''.join(f'<path d="M{X(x)-3:.1f},{y+1} q3,-4.5 6,0" fill="none" stroke="{col}" stroke-width="1.6" '
                   f'stroke-linecap="round" opacity="0.9"/>' for x, y in ADAM_CURL_MARKS)


def adam_beard(view, L):
    X = (lambda x: x) if view == "front" else yaw_x
    d = ADAM_BEARD if view == "front" else warp_path(ADAM_BEARD, X)
    curls = ''.join(f'<circle cx="{X(x):.1f}" cy="{y}" r="{r:.1f}" fill="{L["HAIR"]}"/>' for x, y, r in ADAM_BEARD_CURLS)
    return f'<path d="{d}" fill="{L["HAIR"]}"/>' + curls


def daisy(cx, cy, s, petal, centre):
    pts = [(0, -9), (8.5, -3), (5.5, 7.5), (-5.5, 7.5), (-8.5, -3)]
    return (f'<g transform="translate({cx} {cy}) scale({s})">'
            + ''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="{petal}"/>' for x, y in pts)
            + f'<circle r="5" fill="{centre}"/></g>')


# ------------------------------------------------------------------ hands (noah-sheet-gen hand(), open / wave)
def hand_svg(pose, sk, skd, mirror):
    """hand-local: wrist at (0, 0), fingers toward +y, thumb on +x before mirroring."""
    spread = {"open": (16, 6, -6, -18), "reach": (8, 3, -3, -9)}[pose]
    lens = {"open": (12.5, 14, 13, 10.5), "reach": (13.5, 15, 14, 11)}[pose]
    xs = (6.4, 2.2, -2.2, -6.4)
    bases = [(xs[i], 15, spread[i], lens[i]) for i in range(4)]
    ta, tl = {"open": (58, 11), "reach": (40, 11)}[pose]
    fingers = ''.join(cap(bx, by, bx + L_ * math.sin(math.radians(a)), by + L_ * math.cos(math.radians(a)), 5.4, sk)
                      for bx, by, a, L_ in bases)
    thumb = cap(8, 7, 8 + tl * math.sin(math.radians(ta)), 7 + tl * math.cos(math.radians(ta)), 6.2, sk)
    palm = f'<ellipse cx="0" cy="12" rx="11.2" ry="11.5" fill="{sk}"/>'
    cr = ''
    for b1, b2 in zip(bases, bases[1:]):
        def ptb(b, t):
            bx, by, a, L_ = b
            return bx + L_ * t * math.sin(math.radians(a)), by + L_ * t * math.cos(math.radians(a))
        p1 = [(ptb(b1, 0.5)[i] + ptb(b2, 0.5)[i]) / 2 for i in (0, 1)]
        p2 = [(ptb(b1, 0.95)[i] + ptb(b2, 0.95)[i]) / 2 for i in (0, 1)]
        cr += line(p1[0], p1[1], p2[0], p2[1], skd, 1.1, 0.75)
    detail = f'<path d="M-7.5,15.5 Q-3,13 1,7" fill="none" stroke="{skd}" stroke-width="1.1" stroke-linecap="round" opacity="0.45"/>'
    return f'<g transform="scale({0.86*mirror:.2f} 0.86)">{thumb}{fingers}{palm}{cr}{detail}</g>'


def upper_arm_svg(sk):
    r0, r1 = 9.5, 8.0
    return (f'<path d="M{-r0},0 L{-r1},{LU} A{r1},{r1} 0 0 0 {r1},{LU} L{r0},0 A{r0},{r0} 0 0 0 {-r0},0 Z" fill="{sk}"/>')


def forearm_svg(sk):
    r1, rw = 8.0, 6.4
    return (f'<path d="M{-r1},0 C{-r1},{LF*0.5} {-rw},{LF*0.75} {-rw},{LF} A{rw},{rw} 0 0 0 {rw},{LF} '
            f'C{rw},{LF*0.75} {r1},{LF*0.5} {r1},0 A{r1},{r1} 0 0 0 {-r1},0 Z" fill="{sk}"/>')


# ------------------------------------------------------------------ neck and shoulders (person frame, N)
def shoulders_path(C=COLLARBONE_N):
    """the shoulder band: rounded shoulder tops, CUT FLAT at the collarbone line y = C."""
    return (f'M-12,-7 C-26,-5 -40,-3 -48,4 C-54,9 -56,{C-4:g} -56,{C:g} L56,{C:g} '
            f'C56,{C-4:g} 54,9 48,4 C40,-3 26,-5 12,-7 Q0,-1 -12,-7 Z')


# ------------------------------------------------------------------ Ep02: Gen 3:21 clothes and Gen 3:7 fig leaves
# The first clothing ever shown, and only because the text gives it (3:21 "God made coats ... and clothed them").
# The tunic covers the shoulder band exactly and is cut flat at the same collarbone line, so it shows only as a
# neckline and shoulders (framing stays shoulders-up; it is not a torso piece).
TUNIC = {"adam": ("#C9A878", "#A78558"), "eve": ("#B9B27E", "#938D5A")}   # flax / sage, earthy


def tunic_path(C=COLLARBONE_N):
    """the shoulder band, 2 N fuller over the shoulder tops, with a rounded scoop neckline, cut flat at y = C."""
    return (f'M-15,-9.5 C-28,-7.5 -42,-5.5 -50,2.5 C-56.5,8.5 -58,{C-4:g} -58,{C:g} L58,{C:g} '
            f'C58,{C-4:g} 56.5,8.5 50,2.5 C42,-5.5 28,-7.5 15,-9.5 C11,5 -11,5 -15,-9.5 Z')


def tunic_svg(who):
    c, d = TUNIC[who]
    return (f'<path d="{tunic_path()}" fill="{c}"/>'
            f'<path d="M-15,-9.5 C-11,5 11,5 15,-9.5" fill="none" stroke="{d}" stroke-width="3.2" stroke-linecap="round"/>'
            f'<path d="M-12.6,-5.2 C-8.4,3.2 8.4,3.2 12.6,-5.2" fill="none" stroke="{d}" stroke-width="1.3" '
            f'stroke-dasharray="3 3" stroke-linecap="round" opacity="0.85"/>'
            f'<path d="M-44,0 C-40,6 -38,12 -37,{COLLARBONE_N:g} M44,0 C40,6 38,12 37,{COLLARBONE_N:g}" fill="none" stroke="{d}" '
            f'stroke-width="1.3" stroke-dasharray="3 3" opacity="0.6"/>')


FIG = ("M0,0 C-8,-6 -20,-4 -30,-10 C-46,-4 -60,-16 -52,-30 C-62,-40 -58,-58 -42,-56 C-46,-72 -34,-86 -22,-78 "
       "C-20,-92 -8,-100 0,-104 C8,-100 20,-92 22,-78 C34,-86 46,-72 42,-56 C58,-58 62,-40 52,-30 "
       "C60,-16 46,-4 30,-10 C20,-4 8,-6 0,0 Z")
FIG_VEINS = "M0,-4 L0,-92 M0,-30 L-38,-52 M0,-30 L38,-52 M0,-14 L-40,-20 M0,-14 L40,-20"


def fig_leaves_svg():
    """Gen 3:7 'they sewed fig leaves together': a row of fig leaves across the cut line (person frame, N units),
    tops at ~y 6, hanging well below the collarbone, stitched together with a little cord."""
    leaves = ''
    for x, y, ang, s, col in ((-40, 66, -18, 0.6, "#7A9E3A"), (40, 66, 18, 0.6, "#7A9E3A"),
                              (-19, 68, -7, 0.62, "#8BAE46"), (20, 68, 7, 0.62, "#8BAE46"), (0, 71, 0, 0.64, "#9ABD54")):
        leaves += (f'<g transform="translate({x} {y}) rotate({ang}) scale({s})"><path d="{FIG}" fill="{col}"/>'
                   f'<path d="{FIG_VEINS}" fill="none" stroke="#5A7A28" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/></g>')
    cord = ('<path d="M-56,28 C-34,23 -10,21 0,21 C10,21 34,23 56,28" fill="none" stroke="#8A5A3C" stroke-width="2.4" '
            'stroke-dasharray="5 4" stroke-linecap="round"/>')
    return leaves + cord


# ------------------------------------------------------------------ piece list
def specs():
    out = []

    def add(name, svg, pivot=None, meta=None):
        d = dict(name=f"people/{name}", svg=svg, pivot=pivot, shadow=("url(#piece)" in svg))
        if meta:
            d["meta"] = meta
        out.append(d)

    for who, L in LOOKS.items():
        SK, SKD, HAIR = L["SK"], L["SKD"], L["HAIR"]
        # ---- body: neck + shoulder band (pivot = person origin); NO torso piece exists
        add(f"{who}-neck", paper(f'<rect x="-11" y="-36" width="22" height="42" rx="8" fill="{SKD}"/>'), (0, 0))
        sh = (f'<path d="{shoulders_path()}" fill="{SK}"/>'
              f'<path d="M-13,-6.4 Q0,0.5 13,-6.4 Q0,4 -13,-6.4 Z" fill="{SKD}" opacity="0.55"/>')
        add(f"{who}-shoulders", paper(sh), (0, 0), meta={"collarboneY": COLLARBONE_N * K})
        # ---- Ep02 (Gen 3:21): clothes from God, over the shoulder band, cut at the same collarbone line
        add(f"{who}-tunic", paper(tunic_svg(who)), (0, 0), meta={"collarboneY": COLLARBONE_N * K})
        # ---- arms (joint frames, hanging down), L = viewer-left, R = viewer-right
        for side, mirror in (("L", -1), ("R", 1)):
            add(f"{who}-upper-{side}", paper(upper_arm_svg(SK)), (0, 0))
            add(f"{who}-forearm-{side}", paper(forearm_svg(SK)), (0, 0))
            for pose in ("open", "reach"):
                add(f"{who}-hand-{pose}-{side}", paper(hand_svg(pose, SK, SKD, mirror)), (0, 0))

        for view in ("front", "3q"):
            F = FACE[view]
            X = (lambda x: x) if view == "front" else yaw_x
            pre = f"{who}-{view}"
            fx, fy, frx, fry = F["face"]
            # ---- hair behind the head (and, for Eve, behind neck and shoulders)
            if who == "adam":
                back, front = adam_hair(view)
                add(f"{pre}-hair-back", paper(at_head(f'<g fill="{HAIR}">{back}</g>')))
            else:
                d = EVE_BACK if view == "front" else warp_path(EVE_BACK, X)
                strands = ''.join(
                    f'<path d="M{X(sx):.1f},40 C{X(sx*1.04):.1f},70 {X(sx*1.08):.1f},92 {X(sx*1.1):.1f},116" fill="none" '
                    f'stroke="{L["HAIRS"]}" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>'
                    for sx in (-47, -41, 41, 47))
                add(f"{pre}-hair-back", paper(at_head(f'<path d="{d}" fill="{HAIR}"/>{strands}')))
            # ---- face base (+ Adam's ears, glued to the face like Noah's)
            ears = ''
            if who == "adam":
                ears = (f'<ellipse cx="-37" cy="6" rx="7.5" ry="10" fill="{SKD}"/><ellipse cx="37" cy="6" rx="7.5" ry="10" fill="{SKD}"/>'
                        if view == "front" else f'<ellipse cx="-33" cy="6" rx="7.5" ry="10" fill="{SKD}"/>')
            add(f"{pre}-head", paper(at_head(ears + f'<ellipse cx="{fx}" cy="{fy}" rx="{frx}" ry="{fry}" fill="{SK}"/>')))
            if who == "adam":
                add(f"{pre}-beard", paper(at_head(adam_beard(view, L))))
            nx, ny, nrx, nry = F["nose"]
            add(f"{pre}-nose", paper(at_head(f'<ellipse cx="{nx:.1f}" cy="{ny}" rx="{nrx}" ry="{nry}" fill="{SKD}"/>')))
            add(f"{pre}-blush", flat(at_head(''.join(
                f'<ellipse cx="{bx:.1f}" cy="{by}" rx="{r}" ry="{r*0.74:.1f}" fill="{BLUSH}"/>' for bx, by, r in F["blush"]))))
            lash = who == "eve"
            for (ex, ey, sx, sd), side in zip(F["eyes"], ("L", "R")):
                for kind in ("bead", "wide", "happy", "closed", "half"):
                    add(f"{pre}-eye-{kind}-{side}",
                        flat(at_head(f'<g transform="translate({ex:.1f} {ey})">{eye_svg(kind, sx, sd, lash)}</g>')))
            for (bx, by, sx, sd), side in zip(F["brows"], ("L", "R")):
                add(f"{pre}-brow-{side}", flat(at_head(f'<g transform="translate({bx:.1f} {by})">{brow_svg(sx, HAIR)}</g>')))
            mx, my, msx = F["mouth"]
            for kind in ("smile", "o", "soft", "worry", "sad"):
                add(f"{pre}-mouth-{kind}", flat(at_head(f'<g transform="translate({mx:.1f} {my})">{mouth_svg(kind, msx, L)}</g>')))
            # ---- hair in front of the face
            if who == "adam":
                side_burns = (f'<rect x="{X(-38):.1f}" y="-14" width="6" height="22" rx="3"/>'
                              + (f'<rect x="32" y="-14" width="6" height="22" rx="3"/>' if view == "front" else ''))
                add(f"{pre}-hair", paper(at_head(f'<g fill="{HAIR}">{front}{side_burns}</g>' + adam_curl_marks(view, L["HAIRS"]))))
            else:
                fr = EVE_FRINGE if view == "front" else warp_path(EVE_FRINGE, X)
                cl = EVE_CURTAIN_L if view == "front" else warp_path(EVE_CURTAIN_L, X)
                cr = mirror_path(EVE_CURTAIN_L) if view == "front" else warp_path(mirror_path(EVE_CURTAIN_L), X)
                sheen = (f'<path d="M{X(-22):.1f},-34 Q{X(-8):.1f},-40 {X(4):.1f},-36" fill="none" stroke="{L["HAIRS"]}" '
                         f'stroke-width="2" stroke-linecap="round" opacity="0.9"/>')
                add(f"{pre}-hair", paper(at_head(f'<g fill="{HAIR}"><path d="{fr}"/><path d="{cl}"/><path d="{cr}"/></g>{sheen}')))
                # long locks falling over the front of the shoulders (rounded ends, above the cut)
                locks = [EVE_LOCK_L, mirror_path(EVE_LOCK_L)] if view == "front" else [warp_path(EVE_LOCK_L, X)]
                lk = ''.join(f'<path d="{d}" fill="{HAIR}"/>' for d in locks)
                lk += ''.join(f'<path d="M{s*38:.1f},26 C{s*42:.1f},40 {s*44:.1f},54 {s*43:.1f},68" fill="none" stroke="{L["HAIRS"]}" '
                              f'stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>'
                              for s in ((-1, 1) if view == "front" else ()))
                if view == "3q":
                    lk += (f'<path d="M{X(-38):.1f},26 C{X(-42):.1f},40 {X(-44):.1f},54 {X(-43):.1f},68" fill="none" '
                           f'stroke="{L["HAIRS"]}" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>')
                add(f"{pre}-locks", paper(at_head(lk)))
                fxy = (-31, -26) if view == "front" else (X(-31) + 2, -27)
                add(f"{pre}-flower", paper(at_head(daisy(fxy[0], fxy[1], 0.78, L["PETAL"], L["CENTRE"]))))


    # ---- Ep02 (Gen 3:7): the fig-leaf coverings, one piece for either person (person frame, pivot = base of the neck).
    # <ShouldersUpPerson figLeaves> draws it in FRONT of (outside) the collarbone clip, so it covers the cut line.
    add("fig-leaves", paper(fig_leaves_svg()), (0, 0))
    return out


HIDDEN = []
GROUP = "people"

# exported for checks / the TS rig (piece units)
RIG = dict(K=K, headPivot=(HEAD_PIVOT[0] * K, HEAD_PIVOT[1] * K), collarboneY=COLLARBONE_N * K,
           LU=LU * K, LF=LF * K,
           shoulders={v: {s: (x * K, y * K) for s, (x, y) in d.items()} for v, d in SHOULDERS.items()})

if __name__ == "__main__":
    import json
    print(json.dumps(RIG, indent=1))
    print(len(specs()), "pieces")
