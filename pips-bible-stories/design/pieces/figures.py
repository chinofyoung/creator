#!/usr/bin/env python3
"""Full-figure clothed people as paper puppets (Noah-sheet construction), for episodes after Genesis 3:21.

The construction is D/generators/noah-sheet-gen.py (the locked "human cast" rules) cut into separate pieces:
  feet (legs + sandals), body (robe / tunic + over-garment + sash, one piece of glued layers), neck,
  head (behind-the-body drape or hair, face base, nose, blush, both eyes, two brows, mouth, beard, hair,
  head covering), and three-piece arms (upper arm + forearm with cuff + hand) with Noah's hand poses.
Faces reuse people.py's Noah-sheet features (bead eyes with one highlight, oval brows, blush, darker nose).
Shadows: every paper piece has its down-left shadow as a separate PNG (screen-fixed, so it falls the same way
whatever the rotation; Noah-sheet rule).

Frames and units (all in Noah-sheet units N; K = 1 piece unit per N, so at <Person scale={1}> one N = UNIT = 1.5 px
and an adult is ~290 N = ~435 px tall; crisp to ~2x):
  person frame: origin = ground point between the feet, +y down, +x = viewer right.
  HEAD_C (0, -222) = face centre; head parts rotate about HEAD_PIVOT (0, -186) (Noah: 36 below the face centre).
  shoulders: front L (-38, -158) / R (38, -158); 3q (facing viewer-right) L (-31, -158) near, R (44, -160) far
  (drawn under the body, shaded). Arms hang down +y in their joint frames: shoulder (0, 0) -> elbow (0, LU) ->
  wrist (0, LF); rotation 0 = hanging, + = swings toward viewer-left (SVG clockwise).
  kneel: the body-kneel piece has the torso lowered by KNEEL_DY; <Person pose="kneel"> lowers neck, head and
  shoulders by the same amount and drops the feet.

piece names (group "cast"): cast/<who>-<view>-<part> for view-specific parts, cast/<who>-<part> for the neck,
arms and hands (L = viewer-left hand: thumb mirrored), cast/<prop> for shared props (crook, baby).
Head parts use pivot None (bbox centre) and are placed at their "at" anchor like people.py.
"""
import math

import people as PP  # Noah-sheet face features, yaw warp, Adam's curls / short beard

B = 'filter="url(#piece)"'
L = 'filter="url(#pieceL)"'
FLAT = 'filter="url(#pieceFlat)"'
INK = "#2B1A14"
BLUSH = "#E8705C"

HEAD_C = (0.0, -222.0)
HEAD_PIVOT = (0.0, -186.0)
LU, LF = 36.0, 36.0
GRIP_Y = 17.5          # grip point below the wrist (hand-local), where a staff passes through the fist
KNEEL_DY = 68.0
SHOULDERS = {"front": {"L": (-38.0, -158.0), "R": (38.0, -158.0)},
             "3q": {"L": (-31.0, -158.0), "R": (44.0, -160.0)}}
VIEWS = ("front", "3q")
EYES = ("bead", "wide", "happy", "closed", "half")
MOUTHS = ("soft", "smile", "o", "talk")
HANDS = ("open", "rest", "grip", "point", "wave")

USE = {}


def g(filt, inner):
    return f'<g {filt}>{inner}</g>'


def at_head(inner):
    return f'<g transform="translate({HEAD_C[0]:g} {HEAD_C[1]:g})">{inner}</g>'


def q3(inner):
    """Noah's 3/4 body: the front body squeezed toward the facing side."""
    return f'<g transform="translate(6 0) scale(0.88 1)">{inner}</g>'


cap, line = PP.cap, PP.line


# ================================================================ hands (noah-sheet-gen hand(), verbatim shapes)
def hand_parts(pose, sk, skd):
    """(back, [front layers]) in hand-local space: wrist (0, 0), fingers +y, thumb on +x before mirroring."""
    def finger_set(bases, w):
        return ''.join(cap(bx, by, bx + Ln * math.sin(math.radians(a)), by + Ln * math.cos(math.radians(a)), w, sk)
                       for bx, by, a, Ln in bases)

    def creases(bases, start, end):
        out = ''
        for b1, b2 in zip(bases, bases[1:]):
            def pt(b, t):
                bx, by, a, Ln = b
                return bx + Ln * t * math.sin(math.radians(a)), by + Ln * t * math.cos(math.radians(a))
            p1 = [(pt(b1, start)[i] + pt(b2, start)[i]) / 2 for i in (0, 1)]
            p2 = [(pt(b1, end)[i] + pt(b2, end)[i]) / 2 for i in (0, 1)]
            out += line(p1[0], p1[1], p2[0], p2[1], skd, 1.1, 0.75)
        return out

    if pose in ("open", "wave", "rest"):
        spread = {"open": (16, 6, -6, -18), "wave": (7, 2, -3, -8), "rest": (5, 1, -2, -6)}[pose]
        lens = (12.5, 14, 13, 10.5) if pose != "rest" else (11, 12.5, 11.5, 9.5)
        xs = (6.4, 2.2, -2.2, -6.4)
        bases = [(xs[i], 15, spread[i], lens[i]) for i in range(4)]
        ta, tl = {"open": (58, 11), "wave": (42, 11), "rest": (22, 10)}[pose]
        thumb = cap(8, 7, 8 + tl * math.sin(math.radians(ta)), 7 + tl * math.cos(math.radians(ta)), 6.2, sk)
        palm = f'<ellipse cx="0" cy="12" rx="11.2" ry="11.5" fill="{sk}"/>'
        detail = (f'<path d="M-7.5,15.5 Q-3,13 1,7" fill="none" stroke="{skd}" stroke-width="1.1" stroke-linecap="round" '
                  f'opacity="0.45"/>') if pose == "open" else ''
        return '', [thumb + finger_set(bases, 5.4) + palm + creases(bases, 0.5, 0.95) + detail]
    if pose == "point":
        palm = f'<ellipse cx="0" cy="11" rx="10.8" ry="10.5" fill="{sk}"/>'
        index = cap(6, 12, 6.5, 31, 5.6, sk)
        curled = (f'<rect x="-10.5" y="13.5" width="14" height="10.5" rx="5" fill="{sk}"/>'
                  + line(-5.8, 15.5, -5.8, 23, skd, 1.1, 0.75) + line(-1.3, 15.5, -1.3, 23.5, skd, 1.1, 0.75)
                  + line(3.4, 14, 3.4, 23, skd, 1.1, 0.75))
        thumb = cap(9.5, 8, 0.5, 15.5, 6, sk) + (f'<path d="M10.5,10.5 L2,17.8" stroke="{skd}" stroke-width="1" '
                                                 f'opacity="0.55" fill="none" stroke-linecap="round"/>')
        return '', [index + palm + curled, thumb]
    if pose == "grip":
        back = f'<ellipse cx="0" cy="9" rx="11" ry="10" fill="{sk}"/>'
        xs = (7.6, 2.5, -2.6, -7.6)
        fr = ''.join(cap(x, 11.5 if i < 3 else 12.5, x, 23 if i < 3 else 22, 5.8, sk) for i, x in enumerate(xs))
        fr += ''.join(line((xs[i] + xs[i + 1]) / 2, 12.5, (xs[i] + xs[i + 1]) / 2, 22.5, skd, 1.1, 0.8) for i in range(3))
        thumb = cap(11.5, 5, 6.5, 14.5, 6.2, sk) + (f'<path d="M12.6,7.8 L8.6,15.6" stroke="{skd}" stroke-width="1" '
                                                    f'opacity="0.5" fill="none" stroke-linecap="round"/>')
        return back, [fr, thumb]
    raise ValueError(pose)


# ================================================================ arms (noah-sheet-gen arm_paths())
def arm_svgs(Lk):
    r0, r1, rw = 13.5, 12.5, 19
    upper = f'M{-r0},0 L{-r1},{LU} A{r1},{r1} 0 0 0 {r1},{LU} L{r0},0 A{r0},{r0} 0 0 0 {-r0},0 Z'
    if Lk.get("bare_forearm"):     # short sleeve: the sleeve ends at the elbow, a skin forearm to the wrist
        sleeve = (f'M{-r0},0 L{-r1 - 2},{LU - 6} Q0,{LU + 2} {r1 + 2},{LU - 6} L{r0},0 A{r0},{r0} 0 0 0 {-r0},0 Z')
        up = g(B, f'<path d="{sleeve}" fill="{Lk["SLEEVE"]}"/>')
        fore = g(B, f'<g transform="translate(0 -2) scale(1.1 1.06)">{PP.forearm_svg(Lk["SK"])}</g>')
        return up, fore
    fore = (f'M{-r1},0 C{-r1},{LF * 0.5} {-rw},{LF * 0.72} {-rw},{LF} Q0,{LF + 7} {rw},{LF} '
            f'C{rw},{LF * 0.72} {r1},{LF * 0.5} {r1},0 A{r1},{r1} 0 0 0 {-r1},0 Z')
    cuff = f'M{-rw},{LF - 8} Q0,{LF - 1.5} {rw},{LF - 8} L{rw},{LF} Q0,{LF + 7} {-rw},{LF} Z'
    return (g(B, f'<path d="{upper}" fill="{Lk["SLEEVE"]}"/>'),
            g(B, f'<path d="{fore}" fill="{Lk["SLEEVE"]}"/>') + g(L, f'<path d="{cuff}" fill="{Lk["CUFF"]}"/>'))


# ================================================================ legs and feet (noah-sheet-gen legs_feet())
def feet_svg(Lk, view):
    SK, SKD, SA = Lk["SK"], Lk["SKD"], Lk["SANDAL"]
    top = Lk.get("leg_top", -48)

    def sandal_front(x):
        return (f'<ellipse cx="{x}" cy="-3" rx="17" ry="7" fill="{SA}"/><ellipse cx="{x + 2}" cy="-9" rx="13" ry="7.5" fill="{SK}"/>'
                f'<path d="M{x - 8},-9 Q{x + 2},-15 {x + 12},-9" fill="none" stroke="{SA}" stroke-width="3.4" stroke-linecap="round"/>')

    def sandal_side(x, y, sk):
        return (f'<rect x="{x - 14}" y="{y - 6}" width="38" height="6.5" rx="3.2" fill="{SA}"/>'
                f'<path d="M{x - 12},{y - 5} C{x - 13},{y - 15} {x - 6},{y - 19} {x + 2},{y - 17} C{x + 10},{y - 15} {x + 20},{y - 11} '
                f'{x + 23},{y - 5} Z" fill="{sk}"/>'
                f'<path d="M{x + 4},{y - 16} L{x + 8},{y - 5}" stroke="{SA}" stroke-width="3.2" stroke-linecap="round"/>')
    if view == "front":
        legs = ''.join(f'<rect x="{x - 7}" y="{top}" width="14" height="{-8 - top}" rx="7" fill="{SKD}"/>' for x in (-21, 21))
        ft = sandal_front(-24) + sandal_front(24)
    else:
        legs = (f'<rect x="7" y="{top - 2}" width="13" height="{-10 - top + 2}" rx="6.5" fill="{SKD}"/>'
                f'<rect x="-18" y="{top}" width="14" height="{-8 - top}" rx="7" fill="{SKD}"/>')
        ft = sandal_side(16, -4, SKD) + sandal_side(-14, 0, SK)
    return g(B, legs) + g(L, ft)


# ================================================================ bodies
# Noah's tunic, mantle and sash (front view), plus Mary's long robe and side panels, the shepherd's sheepskin and
# the boy's knee-length tunic. Person frame, front view (3q = q3()).
TUNIC = ('M-32,-172 C-48,-162 -52,-120 -57,-66 C-60,-40 -66,-30 -67,-26 Q0,-14 67,-26 '
         'C66,-30 60,-40 57,-66 C52,-120 48,-162 32,-172 Q0,-160 -32,-172 Z')
TUNIC_HEM = 'M-67,-26 Q0,-14 67,-26 L65,-40 Q0,-28 -65,-40 Z'
TUNIC_STRIPE = 'M-63,-46 Q0,-35 63,-46 L62,-50 Q0,-39 -62,-50 Z'
ROBE_LONG = ('M-32,-172 C-48,-162 -52,-120 -57,-66 C-60,-36 -68,-22 -71,-12 Q0,0 71,-12 '
             'C68,-22 60,-36 57,-66 C52,-120 48,-162 32,-172 Q0,-160 -32,-172 Z')
ROBE_LONG_HEM = 'M-71,-12 Q0,0 71,-12 L69,-25 Q0,-13 -69,-25 Z'
SHORT = ('M-31,-172 C-46,-162 -50,-124 -53,-96 C-55,-84 -58,-76 -59,-70 Q0,-60 59,-70 '
         'C58,-76 55,-84 53,-96 C50,-124 46,-162 31,-172 Q0,-160 -31,-172 Z')
SHORT_HEM = 'M-59,-70 Q0,-60 59,-70 L58,-80 Q0,-70 -58,-80 Z'
MANTLE = 'M-40,-172 C-60,-150 -72,-80 -72,-32 Q-56,-24 -38,-30 C-32,-74 -2,-128 30,-170 Q-4,-178 -40,-172 Z'
MANTLE_TRIM = 'M30,-170 C-2,-128 -32,-74 -38,-30 L-31,-31 C-25,-74 5,-126 36,-166 Z'
PANEL_L = 'M-30,-176 C-52,-170 -62,-130 -66,-60 C-67,-46 -68,-36 -66,-28 Q-58,-24 -48,-28 C-46,-90 -40,-140 -20,-168 Z'
PANEL_TRIM_L = 'M-20,-168 C-40,-140 -46,-90 -48,-28 L-42,-29 C-40,-90 -34,-138 -15,-165 Z'
VEST_L = 'M-33,-172 C-50,-162 -54,-124 -57,-84 Q-44,-76 -24,-80 C-22,-120 -18,-150 -12,-168 Z'


def sash_svg(Lk, short=False):
    y = -112 if short else -104
    s = (f'<path d="M-52,{y} Q0,{y + 10} 54,{y} L55,{y + 18} Q0,{y + 28} -53,{y + 18} Z" fill="{Lk["SASH"]}"/>'
         f'<path d="M-52,{y + 4} Q0,{y + 14} 54,{y + 4} L54,{y + 8} Q0,{y + 18} -52,{y + 8} Z" fill="{Lk["SASHD"]}" opacity="0.85"/>')
    if not short:
        s += (f'<path d="M30,{y + 16} L24,{y + 56} L34,{y + 54} L40,{y + 16} Z" fill="{Lk["SASH"]}"/>'
              f'<path d="M40,{y + 16} L42,{y + 52} L50,{y + 48} L48,{y + 14} Z" fill="{Lk["SASHD"]}"/>')
    return s


def wool_edge(d_pts, r, col):
    return ''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{col}"/>' for x, y in d_pts)


def body_layers(Lk):
    """(base, [upper layers]) for the front-view standing body."""
    kind = Lk["body"]
    if kind == "long":
        base = f'<path d="{ROBE_LONG}" fill="{Lk["ROBE"]}"/>'
        ups = [f'<path d="{ROBE_LONG_HEM}" fill="{Lk["HEM"]}"/>']
    elif kind == "short":
        base = f'<path d="{SHORT}" fill="{Lk["ROBE"]}"/>'
        ups = [f'<path d="{SHORT_HEM}" fill="{Lk["HEM"]}"/>']
    else:
        base = f'<path d="{TUNIC}" fill="{Lk["ROBE"]}"/>'
        ups = [f'<path d="{TUNIC_HEM}" fill="{Lk["HEM"]}"/><path d="{TUNIC_STRIPE}" fill="{Lk.get("STRIPE", Lk["HEM"])}"/>']
    over = Lk.get("over")
    if over == "mantle":
        ups.append(f'<path d="{MANTLE}" fill="{Lk["OVER"]}"/><path d="{MANTLE_TRIM}" fill="{Lk["OVERT"]}"/>')
    if over == "panels":     # Mary: the veil's long mantle falling down both sides of the robe
        ups.append(f'<path d="{PANEL_L}" fill="{Lk["OVER"]}"/><path d="{PP.mirror_path(PANEL_L)}" fill="{Lk["OVER"]}"/>'
                   f'<path d="{PANEL_TRIM_L}" fill="{Lk["OVERT"]}"/><path d="{PP.mirror_path(PANEL_TRIM_L)}" fill="{Lk["OVERT"]}"/>')
    if over == "vest":       # shepherd's sheepskin: two open front panels with a woolly scalloped edge
        edge = [(-12 - 1.6 * i, -168 + 7.5 * i) for i in range(12)] + [(-30 - 6.5 * i, -82 + 0.8 * i) for i in range(1, 5)]
        wl = wool_edge(edge, 7.5, Lk["OVER"])
        ups.append(f'<path d="{VEST_L}" fill="{Lk["OVER"]}"/><path d="{PP.mirror_path(VEST_L)}" fill="{Lk["OVER"]}"/>'
                   + wl + wool_edge([(-x, y) for x, y in edge], 7.5, Lk["OVER"])
                   + ''.join(f'<path d="M{sx * x - 4},{y} q4,-4 8,0" fill="none" stroke="{Lk["OVERD"]}" stroke-width="1.6" '
                             f'stroke-linecap="round"/>' for sx in (-1, 1) for x, y in ((34, -150), (40, -128), (44, -106), (30, -118), (46, -88))))
    ups.append(sash_svg(Lk, short=(kind == "short")))
    return base, ups


KNEEL_LOWER = {   # the robe over the folded legs, resting on the ground (front / 3q facing right)
    "front": ('M-60,-62 C-68,-44 -74,-20 -72,-6 C-72,-2 -68,0 -62,0 L62,0 C68,0 72,-2 72,-6 C74,-20 68,-44 60,-62 Z'),
    "3q": ('M-50,-62 C-60,-40 -64,-16 -60,-4 C-58,0 -54,0 -50,0 L92,0 C100,0 104,-6 102,-14 C100,-30 88,-42 60,-50 '
           'C30,-58 0,-64 -50,-62 Z'),
}
KNEEL_HEM = {
    "front": 'M-80,-1 L80,-1 L80,-12 L-80,-12 Z',
    "3q": 'M-70,-1 L110,-1 L110,-12 L-70,-12 Z',
}


def body_svg(Lk, view, pose, cid):
    base, ups = body_layers(Lk)
    if pose == "stand":
        inner = g(B, base) + ''.join(g(L, u) for u in ups)
        return inner if view == "front" else q3(inner)
    # kneel: the standing torso lowered by KNEEL_DY and cut at the hips, over the robe pooled on the ground
    clip = (f'<defs><clipPath id="{cid}"><rect x="-200" y="-400" width="400" height="{400 - 92}"/></clipPath></defs>')
    torso = g(B, base) + ''.join(g(L, u) for u in ups)
    torso = torso if view == "front" else q3(torso)
    lower = KNEEL_LOWER[view]
    hem = KNEEL_HEM[view]
    col = Lk["ROBE"]
    pooled = (g(B, f'<path d="{lower}" fill="{col}"/>')
              + g(L, f'<path d="{hem}" fill="{Lk["HEM"]}" clip-path="url(#{cid}-k)"/>'))
    clip += f'<defs><clipPath id="{cid}-k"><path d="{lower}"/></clipPath></defs>'
    if Lk.get("over") == "panels":   # Mary's mantle falls over her lap
        panel = ('M-56,-64 C-70,-40 -80,-14 -78,-4 Q-40,4 -8,-6 C-14,-30 -26,-52 -40,-66 Z' if view == "front" else
                 'M-48,-64 C-60,-40 -66,-14 -62,-4 Q-26,4 6,-8 C0,-32 -14,-54 -30,-66 Z')
        pooled += g(L, f'<path d="{panel}" fill="{Lk["OVER"]}"/>')
    return clip + pooled + f'<g transform="translate(0 {KNEEL_DY:g})"><g clip-path="url(#{cid})">{torso}</g></g>'


# ================================================================ heads (head-local: face centre (0, 0), Noah frame)
HOOD = 'M-47,-2 C-52,-44 -28,-64 0,-64 C28,-64 52,-44 47,-2 C42,-14 30,-22 0,-24 C-30,-22 -42,-14 -47,-2 Z'
BAND = 'M-46,-8 C-40,-22 -28,-29 0,-31 C28,-29 40,-22 46,-8 L46,-1 C40,-14 28,-22 0,-24 C-28,-22 -40,-14 -46,-1 Z'
DRAPE = 'M-50,-12 C-56,-52 -30,-68 0,-68 C30,-68 56,-52 50,-12 L60,62 C40,74 -40,74 -60,62 Z'
# Mary's veil: a soft hood that frames the face down to the jaw, falling behind the shoulders as a long drape
VEIL = ('M-47,0 C-52,-44 -28,-64 0,-64 C28,-64 52,-44 47,0 L50,40 C50,52 44,60 36,64 C40,42 41,22 39,4 '
        'C34,-18 20,-27 0,-28 C-20,-27 -34,-18 -39,4 C-41,22 -40,42 -36,64 C-44,60 -50,52 -50,40 Z')
VEIL_EDGE = ('M-39,4 C-34,-18 -20,-27 0,-28 C20,-27 34,-18 39,4 C41,22 40,42 36,64 L32,62 C35,42 35,22 33,6 '
             'C29,-13 17,-21 0,-22 C-17,-21 -29,-13 -33,6 C-35,22 -35,42 -32,62 L-36,64 C-40,42 -41,22 -39,4 Z')
VEIL_DRAPE = 'M-52,-14 C-58,-54 -30,-70 0,-70 C30,-70 58,-54 52,-14 L66,96 C44,110 -44,110 -66,96 Z'
MARY_FRINGE = ('M-33,-6 C-30,-20 -16,-27 0,-25 C16,-27 30,-20 33,-6 C26,-15 14,-19 2,-17 '
               'C-10,-20 -24,-16 -33,-6 Z')
BOY_BAND = ('M-41,-20 C-31,-30 -15,-34 0,-34 C15,-34 31,-30 41,-20 L41,-12 C31,-22 15,-26 0,-26 '
            'C-15,-26 -31,-22 -41,-12 Z')
BEARD_FRONT = [(-37, 2, 11), (37, 2, 11), (-35, 17, 14), (35, 17, 14), (-25, 33, 17), (25, 33, 17),
               (-12, 46, 18), (12, 46, 18), (0, 55, 19), (-6, 70, 14), (7, 72, 13), (0, 84, 10)]


def beard_svg(Lk, view, kind):
    X = (lambda x: x) if view == "front" else PP.yaw_x
    if kind == "short":
        return PP.adam_beard("front" if view == "front" else "3q", {"HAIR": Lk["BEARD"]})
    lobes = BEARD_FRONT[:9] if kind == "full" else BEARD_FRONT[:11]
    k = 0.86 if kind == "full" else 0.95
    s = ''.join(f'<circle cx="{X(x * k):.1f}" cy="{y * k:.1f}" r="{r * k * (1 if (view == "front" or x <= 0) else 0.86):.1f}" '
                f'fill="{Lk["BEARD"]}"/>' for x, y, r in lobes)
    shade = 'M-30,14 Q0,40 30,14 Q0,30 -30,14 Z'
    s += f'<path d="{shade if view == "front" else PP.warp_path(shade, X)}" fill="{Lk["BEARDS"]}" opacity="0.6"/>'
    # moustache (Noah's two ellipses, resting tilt)
    ms = [(-9, 19, 13, -1), (9, 19, 13, 1)] if view == "front" else [(X(-9) + 2, 19, 13, -1), (X(9) + 2, 19, 10, 1)]
    s += ''.join(f'<ellipse cx="{mx:.1f}" cy="{my}" rx="{rx}" ry="6" transform="rotate({-sd * 12} {mx:.1f} {my})" '
                 f'fill="{Lk["MOUST"]}"/>' for mx, my, rx, sd in ms)
    return s


def talk_mouth(sx, Lk):
    return (f'<g transform="scale({sx:.2f} 1)"><path d="M-7.5,-2 Q0,-0.5 7.5,-2 Q6.5,6.5 0,7 Q-6.5,6.5 -7.5,-2 Z" '
            f'fill="{Lk["MOUTH"]}"/></g>')


def head_specs(who, Lk, view, add):
    F = PP.FACE[view]
    X = (lambda x: x) if view == "front" else PP.yaw_x
    W = (lambda d: d) if view == "front" else (lambda d: PP.warp_path(d, X))
    pre = f"{who}-{view}"
    hk = Lk["head"]
    # ---- behind the body: drape / veil / hair-back
    if hk == "veil":
        add(f"{pre}-back", g(B, at_head(f'<path d="{W(VEIL_DRAPE)}" fill="{Lk["VEILD"]}"/>')),
            use="Mary's veil falling behind her shoulders. Draw first (behind the body).")
    elif hk == "cloth":
        add(f"{pre}-back", g(B, at_head(f'<path d="{W(DRAPE)}" fill="{Lk["CLOTHD"]}"/>')),
            use="Head-cloth drape behind the shoulders. Draw first (behind the body).")
    else:
        back, _front = PP.adam_hair("front" if view == "front" else "3q")
        add(f"{pre}-back", g(B, at_head(f'<g fill="{Lk["HAIR"]}">{back}</g>')), use="Curly hair behind the head. Draw first.")
    # ---- face base (+ ears when no head covering)
    fx, fy, frx, fry = F["face"]
    ears = ''
    if hk == "curls":
        ears = (f'<ellipse cx="-37" cy="6" rx="7.5" ry="10" fill="{Lk["SKD"]}"/><ellipse cx="37" cy="6" rx="7.5" ry="10" fill="{Lk["SKD"]}"/>'
                if view == "front" else f'<ellipse cx="-33" cy="6" rx="7.5" ry="10" fill="{Lk["SKD"]}"/>')
    add(f"{pre}-head", g(B, at_head(ears + f'<ellipse cx="{fx}" cy="{fy}" rx="{frx}" ry="{fry + Lk.get("jaw", 0)}" fill="{Lk["SK"]}"/>')))
    nx, ny, nrx, nry = F["nose"]
    add(f"{pre}-nose", g(B, at_head(f'<ellipse cx="{nx:.1f}" cy="{ny}" rx="{nrx}" ry="{nry}" fill="{Lk["SKD"]}"/>')))
    add(f"{pre}-blush", g(FLAT, at_head(''.join(
        f'<ellipse cx="{bx:.1f}" cy="{by}" rx="{r}" ry="{r * 0.74:.1f}" fill="{BLUSH}"/>' for bx, by, r in F["blush"]))))
    lash = Lk.get("lash", False)
    for kind in EYES:
        eyes = ''.join(f'<g transform="translate({ex:.1f} {ey})">{PP.eye_svg(kind, sx, sd, lash)}</g>' for ex, ey, sx, sd in F["eyes"])
        add(f"{pre}-eyes-{kind}", g(FLAT, at_head(eyes)))
    for (bx, by, sx, sd), side in zip(F["brows"], ("L", "R")):
        add(f"{pre}-brow-{side}", g(FLAT, at_head(f'<g transform="translate({bx:.1f} {by})">{PP.brow_svg(sx, Lk["BROW"])}</g>')))
    mx, my, msx = F["mouth"]
    if Lk.get("beard") in ("full", "long"):
        my = 30
    for kind in MOUTHS:
        m = talk_mouth(msx, Lk) if kind == "talk" else PP.mouth_svg(kind, msx, Lk)
        add(f"{pre}-mouth-{kind}", g(FLAT, at_head(f'<g transform="translate({mx:.1f} {my})">{m}</g>')))
    if Lk.get("beard"):
        add(f"{pre}-beard", g(B, at_head(beard_svg(Lk, view, Lk["beard"]))))
    # ---- hair in front / head covering
    if hk == "veil":
        add(f"{pre}-hair", g(B, at_head(f'<path d="{W(MARY_FRINGE)}" fill="{Lk["HAIR"]}"/>')))
        add(f"{pre}-covering", g(B, at_head(f'<path d="{W(VEIL)}" fill="{Lk["VEIL"]}"/>'))
            + g(L, at_head(f'<path d="{W(VEIL_EDGE)}" fill="{Lk["VEILEDGE"]}"/>')),
            use="Mary's veil (head covering), framing the face. Drawn last on the head.")
    elif hk == "cloth":
        stripe = ''
        if Lk.get("CLOTHSTRIPE"):
            stripe = ''.join(f'<path d="{W(d)}" fill="none" stroke="{Lk["CLOTHSTRIPE"]}" stroke-width="3.2" stroke-linecap="round"/>'
                             for d in ('M-44,-14 C-40,-40 -22,-55 0,-57', 'M0,-57 C22,-55 40,-40 44,-14'))
        add(f"{pre}-covering", g(B, at_head(f'<path d="{W(HOOD)}" fill="{Lk["CLOTH"]}"/>{stripe}'))
            + g(L, at_head(f'<path d="{W(BAND)}" fill="{Lk["BAND"]}"/>')),
            use="Head cloth with its band (glued to the head). Drawn last on the head.")
    else:
        _back, front = PP.adam_hair("front" if view == "front" else "3q")
        add(f"{pre}-hair", g(B, at_head(f'<g fill="{Lk["HAIR"]}">{front}</g>' + PP.adam_curl_marks(
            "front" if view == "front" else "3q", Lk["HAIRS"]))))
        add(f"{pre}-covering", g(B, at_head(f'<path d="{W(BOY_BAND)}" fill="{Lk["BAND"]}"/>')),
            use="Headband over the curls.")


# ================================================================ person
def person_specs(who, Lk, group="cast"):
    out = []

    def add(name, svg, pivot=None, meta=None, use=""):
        if pivot == (0, 0) and ("-body" in name or "-feet" in name):
            svg = '<rect x="-2" y="-30" width="4" height="30" fill="none"/>' + svg   # keeps the ground origin in the box
        d = dict(name=f"{group}/{name}", svg=svg, pivot=pivot, shadow=True,
                 meta=dict({"stageScale": 1}, **(meta or {})))
        out.append(d)
        USE[d["name"]] = use

    nm = Lk["name"]
    for view in VIEWS:
        add(f"{who}-{view}-feet", feet_svg(Lk, view), (0, 0), use=f"{nm}: legs and sandals ({view}). Pivot = ground point. Stand pose only.")
        add(f"{who}-{view}-body", body_svg(Lk, view, "stand", f"{who}{view}s"), (0, 0),
            use=f"{nm}: clothed body ({view}): robe, over-garment, sash, one glued piece. Pivot = ground point.")
        add(f"{who}-{view}-body-kneel", body_svg(Lk, view, "kneel", f"{who}{view}k"), (0, 0),
            use=f"{nm}: kneeling body ({view}); torso lowered by {KNEEL_DY:g} N, robe pooled over the legs. Pivot = ground point.")
        head_specs(who, Lk, view, add)
    add(f"{who}-neck", g(B, f'<rect x="-12" y="-194" width="24" height="32" rx="8" fill="{Lk["SKD"]}"/>'), (0, -178))
    up, fore = arm_svgs(Lk)
    add(f"{who}-upper", up, (0, 0), use=f"{nm}: upper arm, shoulder frame (pivot = shoulder, hangs down +y).")
    add(f"{who}-forearm", fore, (0, 0), use=f"{nm}: forearm with cuff, elbow frame (pivot = elbow).")
    for side, mirror in (("L", -1), ("R", 1)):
        for pose in HANDS:
            back, fronts = hand_parts(pose, Lk["SK"], Lk["SKD"])
            m = f'<g transform="scale({mirror} 1)">'
            svg = g(B, m + fronts[0] + '</g>') + ''.join(g(L, m + f + '</g>') for f in fronts[1:])
            add(f"{who}-hand-{pose}-{side}", svg, (0, 0), use=f"{nm}: {pose} hand, wrist frame (pivot = wrist).")
            if back:
                add(f"{who}-hand-{pose}-back-{side}", g(B, m + back + '</g>'), (0, 0),
                    use=f"{nm}: back half of the grip hand (drawn before the held prop).")
    return out


# ================================================================ shared props: crook, baby
def crook_svg(h=300, col="#7E5233", hi="#9C6A44"):
    """a shepherd's crook, drawn upright, pivot = the grip point (0, 0); the foot is h * 0.45 below, the crook above."""
    bot, top = h * 0.42, -h * 0.58
    d = (f'M0,{bot:.1f} L0,{top:.1f} C-1,{top - 32:.1f} 36,{top - 40:.1f} 42,{top - 12:.1f} '
         f'C45,{top:.1f} 34,{top + 4:.1f} 30,{top - 4:.1f}')
    return (g(B, f'<path d="{d}" fill="none" stroke="{col}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>')
            + g(FLAT, f'<path d="M-2,{bot - 6:.1f} L-2,{top + 6:.1f}" stroke="{hi}" stroke-width="2.4" opacity="0.6" stroke-linecap="round"/>'))


def baby_svg(awake):
    """Baby Jesus wrapped in bands of cloth (Luke 2:7, 2:12), lying with his head to the viewer-left. A real baby:
    no halo, no glow. Centre of the bundle = (0, 0)."""
    SK, SKD, HAIR = "#C08352", "#A26A42", "#2F1F1A"
    cloth, band, shade = "#F4EAD6", "#E2D2B4", "#D6C3A0"
    bundle = 'M-34,-28 C-4,-36 34,-30 50,-14 C60,-2 58,14 48,22 C30,32 -6,32 -34,24 Z'
    s = g(B, f'<path d="{bundle}" fill="{cloth}"/>')
    bands = ''.join(f'<path d="{d}" fill="none" stroke="{band}" stroke-width="8" stroke-linecap="round"/>'
                    for d in ('M-18,-30 C-2,-8 14,12 24,28', 'M20,-30 C10,-8 -2,12 -10,28', 'M42,-18 C48,-4 48,10 42,20'))
    s += g(L, f'<g clip-path="url(#bb-{int(awake)})">{bands}</g>'
           f'<path d="M-24,16 C0,22 30,20 46,10" fill="none" stroke="{shade}" stroke-width="2.4" opacity="0.6" stroke-linecap="round"/>')
    s = f'<defs><clipPath id="bb-{int(awake)}"><path d="{bundle}"/></clipPath></defs>' + s
    # head with a soft cloth fold behind it
    s += g(B, f'<path d="M-62,-30 C-80,-26 -86,4 -72,22 C-62,30 -44,28 -34,18 L-30,-26 Z" fill="{band}"/>')
    s += g(L, f'<circle cx="-50" cy="-2" r="25" fill="{SK}"/>')
    s += g(L, f'<path d="M-72,-10 C-70,-24 -58,-30 -46,-28 C-40,-27 -36,-24 -34,-20 C-42,-22 -48,-21 -54,-17 C-58,-22 -66,-20 -72,-10 Z" fill="{HAIR}"/>')
    face = (f'<ellipse cx="-62" cy="8" rx="5.5" ry="4" fill="{BLUSH}" opacity="0.45"/>'
            f'<ellipse cx="-36" cy="8" rx="5.5" ry="4" fill="{BLUSH}" opacity="0.45"/>'
            f'<ellipse cx="-49" cy="5" rx="3" ry="2.4" fill="{SKD}"/>')
    if awake:
        face += (f'<ellipse cx="-58" cy="-3" rx="3.2" ry="4" fill="{INK}"/><circle cx="-57" cy="-4.6" r="1.2" fill="#FFF"/>'
                 f'<ellipse cx="-40" cy="-3" rx="3.2" ry="4" fill="{INK}"/><circle cx="-39" cy="-4.6" r="1.2" fill="#FFF"/>'
                 f'<path d="M-53,13 Q-49,17 -45,13" fill="none" stroke="#97493F" stroke-width="2" stroke-linecap="round"/>')
    else:
        face += (f'<path d="M-62,-3 Q-58,1 -54,-3" fill="none" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>'
                 f'<path d="M-44,-3 Q-40,1 -36,-3" fill="none" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>'
                 f'<path d="M-52,13 Q-49,15.5 -46,13" fill="none" stroke="#97493F" stroke-width="2" stroke-linecap="round"/>')
    return s + g(FLAT, face)


def prop_specs(group="cast"):
    out = []

    def add(name, svg, pivot, use):
        out.append(dict(name=f"{group}/{name}", svg=svg, pivot=pivot, shadow=True, meta={"stageScale": 1}))
        USE[f"{group}/{name}"] = use
    add("crook", crook_svg(300), (0, 0), "Shepherd's crook, upright; pivot = grip point (put it at the grip hand, "
        "counter-rotated so it stays upright). Draw between hand-grip-back and hand-grip.")
    add("crook-small", crook_svg(230), (0, 0), "The boy shepherd's smaller crook; same rig as cast/crook.")
    add("baby-sleep", baby_svg(False), (0, 0), "Baby Jesus in bands of cloth, asleep (2:7, 2:12). Lies in the manger "
        "between nativity/manger-back and manger-front. Real baby: no halo, no glow; lamplight on the scene is fine.")
    add("baby-awake", baby_svg(True), (0, 0), "Baby Jesus, awake and peaceful (same bundle). Swap with baby-sleep.")
    return out


RIG = dict(headC=HEAD_C, headPivot=HEAD_PIVOT, LU=LU, LF=LF, gripY=GRIP_Y, kneelDy=KNEEL_DY, shoulders=SHOULDERS)
