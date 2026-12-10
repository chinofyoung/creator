#!/usr/bin/env python3
"""Human cast character sheet -- Noah (layered paper diorama style).

Structure (to become a Remotion <Person> component later):
  person(pid, look, view, expr, arms, tilt)   -> full body
  head(pid, look, view, expr, tilt)           -> (behind-body layer, head layer)
  arm(aid, look, side, spec, view)            -> upper arm + forearm + hand rig (FK, or IK via target)
  hand(pose)                                  -> (back piece, front piece) in hand-local space
  ik(shoulder, wrist_target, bend)            -> shoulder / elbow angles
Coordinates: body units, feet on y=0, +y down. Rotation 0 = limb hanging straight down,
positive = swings toward viewer-left (SVG clockwise).
"""
import math, re

SRC = "/Users/chinoyoung/Code/creator/pips-bible-stories/design/style-frames/a-paper-diorama.html"
OUT = "/Users/chinoyoung/Code/creator/pips-bible-stories/design/characters/human-cast-noah-sheet.html"
src = open(SRC).read()
FILTERS_EXACT = src[src.index("<!-- ========== PAPER FILTERS"):src.index("<!-- ========== REUSABLE PIECES")]

# ------------------------------------------------------------------ palette (Noah "look")
INK = "#2B1A14"
BLUSH = "#E8705C"
NOAH = dict(
    SK="#B97B4E", SKD="#9E6440",
    TUN="#D49A45", TUND="#B97F32",
    MAN="#9B4234", MAND="#7F3329", MANT="#E8C27A",
    CLOTH="#EEE2C9", CLOTHD="#D8C8A8", IND="#3F5C8C", INDD="#324A73",
    BEARD="#FBF7EE", BEARDS="#E4DCCD", MOUST="#FFFFFF",
    SANDAL="#6E4329", STAFF="#7E5233",
    LIP="#8A4A3A", MOUTH="#5E2620", TONGUE="#D9746A", TEAR="#9CC9E8",
)

# ------------------------------------------------------------------ filter context
PF = ["piece"]          # current piece filter id (scale-compensated per section)
def P():
    return f'filter="url(#{PF[0]})"'

def piece_filter(fid, k, sb=1.0):
    """Same recipe as #piece, but compensated for a parent scale k so grain/wobble/shadow
    stay the same size on screen. sb = shadow boost for close-ups."""
    f = lambda v: f"{v:.4f}".rstrip("0").rstrip(".")
    return f'''  <filter id="{fid}" x="-30%" y="-30%" width="160%" height="170%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="{f(0.05*k)}" numOctaves="2" seed="4" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="{f(2.5/k)}" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="{f(0.9*k)} {f(0.35*k)}" numOctaves="3" seed="17" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="g"/>
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope="0.24" intercept="0.85"/>
      <feFuncG type="linear" slope="0.24" intercept="0.85"/>
      <feFuncB type="linear" slope="0.24" intercept="0.85"/>
      <feFuncA type="linear" slope="0" intercept="1"/>
    </feComponentTransfer>
    <feBlend in="cut" in2="g2" mode="multiply" result="tex"/>
    <feComposite in="tex" in2="cut" operator="in" result="paper"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="{f(3.5*sb/k)}" result="b"/>
    <feOffset in="b" dx="{f(-2*sb/k)}" dy="{f(4*sb/k)}" result="bo"/>
    <feFlood flood-color="#3A2418" flood-opacity="0.38"/>
    <feComposite in2="bo" operator="in" result="sh"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="paper"/></feMerge>
  </filter>
'''

def pieces(svg, total, wrap=lambda x: x):
    """each '|||'-separated chunk becomes its own paper piece (own shadow)."""
    return ''.join(upright(wrap(c), total) for c in svg.split('|||'))

def upright(svg, total):
    """Wrap a piece so its paper filter is evaluated world-upright (shadow always falls down-left
    no matter how the limb is rotated)."""
    if abs(total) < 0.01:
        return f'<g {P()}>{svg}</g>'
    return f'<g transform="rotate({-total:.2f})"><g {P()}><g transform="rotate({total:.2f})">{svg}</g></g></g>'

# ------------------------------------------------------------------ small geometry helpers
def cap(x1, y1, x2, y2, w, fill):
    """filled capsule (fills, not strokes, so filter bounding boxes include the full shape)."""
    r = w / 2
    L_ = math.hypot(x2 - x1, y2 - y1) or 1e-6
    nx, ny = -(y2 - y1) / L_ * r, (x2 - x1) / L_ * r
    pts = f'{x1+nx:.2f},{y1+ny:.2f} {x2+nx:.2f},{y2+ny:.2f} {x2-nx:.2f},{y2-ny:.2f} {x1-nx:.2f},{y1-ny:.2f}'
    return (f'<circle cx="{x1:.2f}" cy="{y1:.2f}" r="{r:.2f}" fill="{fill}"/><circle cx="{x2:.2f}" cy="{y2:.2f}" r="{r:.2f}" fill="{fill}"/>'
            f'<polygon points="{pts}" fill="{fill}"/>')

def line(x1, y1, x2, y2, col, w=1.2, op=1):
    return f'<path d="M{x1:.2f},{y1:.2f} L{x2:.2f},{y2:.2f}" stroke="{col}" stroke-width="{w}" stroke-linecap="round" opacity="{op}" fill="none"/>'

def fwd(deg):
    """unit direction of a limb rotated by deg (0 = straight down)."""
    r = math.radians(deg)
    return (-math.sin(r), math.cos(r))

LU, LF = 36.0, 36.0     # upper arm / forearm length (pivot to pivot)

def ik(sx, sy, tx, ty, bend=1):
    """two-bone IK -> (shoulder_deg, elbow_deg). bend=+1/-1 picks which way the elbow points."""
    dx, dy = tx - sx, ty - sy
    d = min(math.hypot(dx, dy), LU + LF - 0.01)
    phi = math.atan2(dy, dx)
    alpha = math.acos(max(-1, min(1, (LU*LU + d*d - LF*LF) / (2*LU*d))))
    psi1 = phi + bend*alpha
    ex, ey = sx + LU*math.cos(psi1), sy + LU*math.sin(psi1)
    psi2 = math.atan2(ty - ey, tx - ex)
    th1 = math.degrees(psi1) - 90
    th2 = math.degrees(psi2) - 90
    return th1, th2 - th1

# ------------------------------------------------------------------ HANDS
# hand-local space: wrist at (0,0), fingers point +y, thumb on +x (mirror=-1 flips)
def finger_set(bases, w, col, crease):
    s = ''.join(cap(bx, by, bx + L*math.sin(math.radians(a)), by + L*math.cos(math.radians(a)), w, col)
                for bx, by, a, L in bases)
    return s

def creases_between(bases, col, start=0.55, end=0.92):
    out = ''
    for (b1, b2) in zip(bases, bases[1:]):
        def pt(b, t):
            bx, by, a, L = b
            return bx + L*t*math.sin(math.radians(a)), by + L*t*math.cos(math.radians(a))
        p1 = [(pt(b1, start)[i] + pt(b2, start)[i]) / 2 for i in (0, 1)]
        p2 = [(pt(b1, end)[i] + pt(b2, end)[i]) / 2 for i in (0, 1)]
        out += line(p1[0], p1[1], p2[0], p2[1], col, 1.1, 0.75)
    return out

def hand(pose, sk, skd):
    """returns (back_piece, front_piece, grip_y). Props sit between back and front."""
    if pose in ("open", "wave", "rest"):
        spread = {"open": (16, 6, -6, -18), "wave": (7, 2, -3, -8), "rest": (5, 1, -2, -6)}[pose]
        lens = (12.5, 14, 13, 10.5) if pose != "rest" else (11, 12.5, 11.5, 9.5)
        xs = (6.4, 2.2, -2.2, -6.4)
        bases = [(xs[i], 15, spread[i], lens[i]) for i in range(4)]
        ta, tl = {"open": (58, 11), "wave": (42, 11), "rest": (22, 10)}[pose]
        f = finger_set(bases, 5.4, sk, skd)
        thumb = cap(8, 7, 8 + tl*math.sin(math.radians(ta)), 7 + tl*math.cos(math.radians(ta)), 6.2, sk)
        palm = f'<ellipse cx="0" cy="12" rx="11.2" ry="11.5" fill="{sk}"/>'
        cr = creases_between(bases, skd, 0.5, 0.95)
        detail = ''
        if pose == "open":
            detail = f'<path d="M-7.5,15.5 Q-3,13 1,7" fill="none" stroke="{skd}" stroke-width="1.1" stroke-linecap="round" opacity="0.45"/>'
        return '', thumb + f + palm + cr + detail, None
    if pose == "point":
        palm = f'<ellipse cx="0" cy="11" rx="10.8" ry="10.5" fill="{sk}"/>'
        index = cap(6, 12, 6.5, 31, 5.6, sk)
        curled = (f'<rect x="-10.5" y="13.5" width="14" height="10.5" rx="5" fill="{sk}"/>'
                  + line(-5.8, 15.5, -5.8, 23, skd, 1.1, 0.75) + line(-1.3, 15.5, -1.3, 23.5, skd, 1.1, 0.75)
                  + line(3.4, 14, 3.4, 23, skd, 1.1, 0.75))
        thumb = cap(9.5, 8, 0.5, 15.5, 6, sk) + f'<path d="M10.5,10.5 L2,17.8" stroke="{skd}" stroke-width="1" opacity="0.55" fill="none" stroke-linecap="round"/>'
        return '', index + palm + curled + '|||' + thumb, None
    if pose == "grip":
        back = f'<ellipse cx="0" cy="9" rx="11" ry="10" fill="{sk}"/>'
        xs = (7.6, 2.5, -2.6, -7.6)
        fr = ''.join(cap(x, 11.5 if i < 3 else 12.5, x, 23 if i < 3 else 22, 5.8, sk) for i, x in enumerate(xs))
        fr += ''.join(line((xs[i] + xs[i+1]) / 2, 12.5, (xs[i] + xs[i+1]) / 2, 22.5, skd, 1.1, 0.8) for i in range(3))
        thumb = cap(11.5, 5, 6.5, 14.5, 6.2, sk) + f'<path d="M12.6,7.8 L8.6,15.6" stroke="{skd}" stroke-width="1" opacity="0.5" fill="none" stroke-linecap="round"/>'
        return back, fr + '|||' + thumb, 17.5
    if pose == "pray":
        # one half of praying hands seen edge-on; the seam is on local x=0
        # palm-to-palm, fingers up: outer edge shows 4 stacked fingertips, thumb sits on the seam
        blade = (f'<path d="M0,0 C8,0 11.5,6 11.5,13 L11.5,17 C12.5,18 12.5,21 11.4,22.5 C12,24 11.8,27 10.4,28.4 '
                 f'C10.6,30.5 9.6,33 7.6,34 C6.6,37 4,38.6 1.2,38.6 C0.4,38.6 0,38.2 0,37.4 Z" fill="{sk}"/>')
        cr = ''.join(f'<path d="M{x0},{y0} Q{x0-2.4},{y0+0.8} {x0-4.6},{y0+0.4}" fill="none" stroke="{skd}" stroke-width="1.1" opacity="0.7" stroke-linecap="round"/>'
                     for x0, y0 in ((11.6, 17.2), (11.2, 22.8), (10.2, 28.6), (7.8, 34)))
        thumb = cap(3.4, 3, 4.2, 15.5, 6.4, sk) + f'<path d="M7.2,5 Q8,11 7.2,16.5" fill="none" stroke="{skd}" stroke-width="1" opacity="0.55" stroke-linecap="round"/>'
        return '', blade + cr + thumb, None
    if pose == "pray2":
        # PAIR piece (swapped in when both wrists meet). Fingers toward -y. Built from 3 stacked paper pieces
        # (back hand, front hand, thumbs) separated by '|||' so each casts its own shadow.
        def half(m, tone):
            fs = [(-12.6, -24.5, 6.0), (-10.2, -32, 6.6), (-7.0, -37.5, 7.0), (-3.6, -41, 7.2)]   # pinky..index
            out = f'<g transform="scale({m} 1)"><ellipse cx="-7.6" cy="-9" rx="8.2" ry="10" fill="{tone}"/>'
            for (x, ty, w) in fs:
                out += cap(x + 0.6, -8, x, ty, w, tone)
            for (x1, ty1, _), (x2, ty2, _) in zip(fs, fs[1:]):
                xm = (x1 + x2) / 2 + 0.3
                out += line(xm, ty1 + 2.5, xm + 0.3, ty1 + 9, skd, 1.1, 0.7)
            return out + '</g>'
        thumbs = ''.join(cap(2.9*m, -2, 2.6*m, -18.5, 6.6, sk)
                         + f'<path d="M{6.2*m},-4 Q{6.6*m},-11 {5.8*m},-18" fill="none" stroke="{skd}" stroke-width="1" opacity="0.5" stroke-linecap="round"/>'
                         for m in (-1, 1))
        return '', half(-1, sk) + '|||' + half(1, sk) + '|||' + thumbs, None
    raise ValueError(pose)

# ------------------------------------------------------------------ ARM RIG
ARM_COLORS = {
    # side "R" = Noah's right arm (under the mantle), "L" = his left arm (ochre tunic sleeve)
    "R": lambda L, shade: (L["MAND"] if shade else L["MAN"], L["MAND"] if shade else L["MAN"], L["CLOTHD"] if shade else L["CLOTH"]),
    "L": lambda L, shade: (L["TUND"] if shade else L["TUN"], L["TUND"] if shade else L["TUN"], L["INDD"] if shade else L["IND"]),
}

def arm_paths():
    r0, r1, rw = 13.5, 12.5, 19
    upper = f'M{-r0},0 L{-r1},{LU} A{r1},{r1} 0 0 0 {r1},{LU} L{r0},0 A{r0},{r0} 0 0 0 {-r0},0 Z'
    fore = (f'M{-r1},0 C{-r1},{LF*0.5} {-rw},{LF*0.72} {-rw},{LF} Q0,{LF+7} {rw},{LF} '
            f'C{rw},{LF*0.72} {r1},{LF*0.5} {r1},0 A{r1},{r1} 0 0 0 {-r1},0 Z')
    cuff = f'M{-rw},{LF-8} Q0,{LF-1.5} {rw},{LF-8} L{rw},{LF} Q0,{LF+7} {-rw},{LF} Z'
    return upper, fore, cuff

def pivot_dot(x, y, r=4.2):
    return (f'<g class="pivot"><circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="#FFF8EA" stroke="#C2402F" stroke-width="2"/>'
            f'<circle cx="{x:.1f}" cy="{y:.1f}" r="1.3" fill="#C2402F"/></g>')

def arm(aid, look, side, spec, shade=False, explode=0.0, pivots=False, base_rot=0.0):
    """spec: dict(sh, el) or dict(target=(x,y), bend), plus hand, hw (world hand angle) or hrot,
    mirror, prop(callable(grip_world_xy, total_rot) -> svg in world-upright coords relative to grip)."""
    sx, sy = spec["at"]
    if "target" in spec:
        sh, el = ik(sx, sy, *spec["target"], spec.get("bend", 1))
    else:
        sh, el = spec["sh"], spec["el"]
    t1 = sh
    t2 = sh + el
    hrot = spec["hw"] - t2 if "hw" in spec else spec.get("hrot", 0)
    t3 = t2 + hrot
    up_c, fo_c, cuff_c = ARM_COLORS[side](look, shade)
    sk = look["SKD"] if shade else look["SK"]
    skd = "#86532F" if shade else look["SKD"]
    upper_p, fore_p, cuff_p = arm_paths()
    m = spec.get("mirror", 1)
    hb, hf, gy = hand(spec.get("hand", "rest"), sk, skd)
    e = explode
    # hand group (wrist pivot)
    hg = f'<g id="{aid}-hand" data-pivot="wrist" transform="translate(0 {LF + e*0.9:.1f}) rotate({hrot:.2f})">'
    if hb:
        hg += f'<g id="{aid}-hand-back">' + upright(f'<g transform="scale({m} 1)">{hb}</g>', base_rot + t3) + '</g>'
    if spec.get("prop") and gy is not None:
        # world position of the grip point (for props such as the staff)
        ex, ey = sx + LU*fwd(t1)[0], sy + LU*fwd(t1)[1]
        wx, wy = ex + LF*fwd(t2)[0], ey + LF*fwd(t2)[1]
        gx, gyw = wx + gy*fwd(t3)[0], wy + gy*fwd(t3)[1]
        hg += f'<g transform="translate(0 {gy}) rotate({-t3:.2f})">{spec["prop"](gx, gyw)}</g>'
    hg += f'<g id="{aid}-hand-front">' + pieces(hf, base_rot + t3, lambda c: f'<g transform="scale({m} 1)">{c}</g>') + '</g>'
    if pivots:
        hg += pivot_dot(0, 0, 3.4)
    hg += '</g>'
    fore = (f'<g id="{aid}-forearm" data-pivot="elbow" transform="translate(0 {LU + e:.1f}) rotate({el:.2f})">'
            + (hg if spec.get("hand_under", True) else '')
            + upright(f'<path d="{fore_p}" fill="{fo_c}"/><path d="{cuff_p}" fill="{cuff_c}"/>', base_rot + t2)
            + ('' if spec.get("hand_under", True) else hg)
            + (pivot_dot(0, 0, 3.6) + pivot_dot(0, LF, 3.4) if pivots else '') + '</g>')
    upper = upright(f'<path d="{upper_p}" fill="{up_c}"/>', base_rot + t1)
    piv = (pivot_dot(0, 0) + pivot_dot(0, LU, 3.6)) if pivots else ''
    return (f'<g id="{aid}" data-pivot="shoulder" transform="translate({sx} {sy}) rotate({sh:.2f})">'
            f'<g id="{aid}-upper">{upper}</g>{fore}{piv}</g>')

def staff_prop(look, crook_dir=1):
    """staff held in a grip hand: drawn world-upright relative to the grip point."""
    def draw(gx, gy):
        bot = 0 - gy + 2
        top = -300 - gy
        c = crook_dir
        d = (f'M0,{bot:.1f} L0,{top:.1f} C{-1*c},{top-32:.1f} {36*c},{top-40:.1f} {42*c},{top-12:.1f} '
             f'C{45*c},{top:.1f} {34*c},{top+4:.1f} {30*c},{top-4:.1f}')
        return f'<g id="staff">' + upright(f'<path d="{d}" fill="none" stroke="{look["STAFF"]}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>', 0) + '</g>'
    return draw

# ------------------------------------------------------------------ FACE / EXPRESSIONS
EXPR = {
    #          eyes      look        brow_dy brow_in(up+) mouth         moust  blush  extras       tilt
    "neutral":  dict(eyes="bead",  look=(0, 0),    bdy=0,  bin=6,   mouth="smile",  mst=14, bl=0.5,  ex=(),          tilt=0),
    "happy":    dict(eyes="happy", look=(0, 0),    bdy=-3, bin=-2,  mouth="grin",   mst=20, bl=0.68, ex=(),          tilt=-4),
    "amazed":   dict(eyes="wide",  look=(0, -0.6), bdy=-7, bin=4,   mouth="o",      mst=8,  bl=0.55, ex=("pop",),    tilt=0),
    "sad":      dict(eyes="sad",   look=(0, 1.4),  bdy=-1, bin=22,  mouth="frown",  mst=-12, bl=0.32, ex=("tear",),  tilt=5),
    "worried":  dict(eyes="bead",  look=(1.6, 0),  bdy=-3, bin=18,  mouth="wavy",   mst=-4, bl=0.4,  ex=("sweat",),  tilt=3),
    "brave":    dict(eyes="lid",   look=(0, 0),    bdy=1,  bin=-9,  mouth="firm",   mst=10, bl=0.5,  ex=(),          tilt=-3),
    "talkA":    dict(eyes="bead",  look=(0, 0),    bdy=-1, bin=6,   mouth="talkA",  mst=14, bl=0.5,  ex=(),          tilt=0),
    "talkB":    dict(eyes="bead",  look=(0, 0),    bdy=-3, bin=6,   mouth="talkB",  mst=10, bl=0.5,  ex=(),          tilt=0),
    "think":    dict(eyes="bead",  look=(1.6, -1.8), bdy=-2, bin=0, mouth="hmm",   mst=8,  bl=0.45, ex=(),          tilt=4, brow_asym=6),
}

def eye(x, y, sx, kind, look, side, sk):
    lx, ly = look
    if kind == "happy":
        return (f'<path d="M{x-6.2*sx:.1f},{y+2.5} Q{x:.1f},{y-6.5} {x+6.2*sx:.1f},{y+2.5}" fill="none" stroke="{INK}" '
                f'stroke-width="3" stroke-linecap="round"/>')
    rx, ry = 5.2*sx, 6.6
    if kind == "wide":
        rx, ry = 5.9*sx, 7.8
    s = (f'<ellipse cx="{x+lx*sx:.1f}" cy="{y+ly:.1f}" rx="{rx:.2f}" ry="{ry}" fill="{INK}"/>'
         f'<circle cx="{x+lx*sx+1.8*sx:.1f}" cy="{y+ly-2.6:.1f}" r="{2.3 if kind == "wide" else 2.1}" fill="#FFFFFF"/>')
    if kind == "wide":
        s += f'<circle cx="{x+lx*sx-1.8*sx:.1f}" cy="{y+ly+2.8:.1f}" r="1.1" fill="#FFFFFF"/>'
    if kind == "lid":   # determined: flat-ish upper lid, lower on the inner side
        inner = -side   # +1 => inner side is +x
        yi, yo = y - 3.2, y - 5.2
        xl, xr = x - 8*sx, x + 8*sx
        yl, yr = (yo, yi) if inner > 0 else (yi, yo)
        s += f'<path d="M{xl:.1f},{y-12} L{xr:.1f},{y-12} L{xr:.1f},{yr:.1f} L{xl:.1f},{yl:.1f} Z" fill="{sk}"/>'
    if kind == "sad":   # drooping outer lid
        inner = -side
        yi, yo = y - 5.6, y - 2.6
        xl, xr = x - 8*sx, x + 8*sx
        yl, yr = (yo, yi) if inner > 0 else (yi, yo)
        s += f'<path d="M{xl:.1f},{y-12} L{xr:.1f},{y-12} L{xr:.1f},{yr:.1f} L{xl:.1f},{yl:.1f} Z" fill="{sk}"/>'
    return s

def brow(x, y, sx, inner_up, side, col):
    rot = side * inner_up
    return (f'<g transform="translate({x:.1f} {y:.1f}) rotate({rot:.1f}) scale({sx:.2f} 1)">'
            f'<path d="M-11,1.5 C-11,-3.5 -5,-5.6 1,-5.2 C7,-4.8 11.5,-2.6 11.5,0.8 C11.5,4 6,4.6 0,4.4 C-6,4.6 -11,4.8 -11,1.5 Z" fill="{col}"/></g>')

def mouth(kind, x, y, sx, L):
    lip, mo, tg = L["LIP"], L["MOUTH"], L["TONGUE"]
    g = f'<g transform="translate({x:.1f} {y:.1f}) scale({sx:.2f} 1)">'
    if kind == "smile":
        g += f'<path d="M-6.5,-1 Q0,5 6.5,-1" fill="none" stroke="{lip}" stroke-width="2.8" stroke-linecap="round"/>'
    elif kind == "grin":
        g += (f'<path d="M-11,-3 Q0,-1 11,-3 Q10,12 0,13 Q-10,12 -11,-3 Z" fill="{mo}"/>'
              f'<path d="M-6,8.5 Q0,4.5 6,8.5 Q4,12.4 0,12.5 Q-4,12.4 -6,8.5 Z" fill="{tg}"/>')
    elif kind == "o":
        g += (f'<ellipse cx="0" cy="3" rx="6" ry="7.5" fill="{mo}"/>'
              f'<ellipse cx="0" cy="7.4" rx="3.6" ry="2.4" fill="{tg}"/>')
    elif kind == "frown":
        g += f'<path d="M-8,7 Q0,-1.5 8,7" fill="none" stroke="{lip}" stroke-width="2.8" stroke-linecap="round"/>'
    elif kind == "wavy":
        g += f'<path d="M-9,2 q2.25,-3 4.5,0 q2.25,3 4.5,0 q2.25,-3 4.5,0 q2.25,3 4.5,0" fill="none" stroke="{lip}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
    elif kind == "firm":
        g += f'<path d="M-8,-1.5 Q-1,5 8.5,-2.5" fill="none" stroke="{lip}" stroke-width="3" stroke-linecap="round"/>'
    elif kind == "hmm":
        g += f'<path d="M-6,1.5 Q0,0 6,-0.5" fill="none" stroke="{lip}" stroke-width="2.8" stroke-linecap="round"/>'
    elif kind == "talkA":
        g += f'<path d="M-7.5,-2 Q0,-0.5 7.5,-2 Q6.5,6.5 0,7 Q-6.5,6.5 -7.5,-2 Z" fill="{mo}"/>'
    elif kind == "talkB":
        g += (f'<path d="M-9,-3 Q0,-2 9,-3 Q9,13 0,14 Q-9,13 -9,-3 Z" fill="{mo}"/>'
              f'<path d="M-5,9.5 Q0,6 5,9.5 Q3.5,13.4 0,13.6 Q-3.5,13.4 -5,9.5 Z" fill="{tg}"/>')
    return g + '</g>'

def drop(x, y, s, col):
    return (f'<path transform="translate({x} {y}) scale({s})" d="M0,-8 C3,-3 6,0 6,4 C6,8 3,10 0,10 C-3,10 -6,8 -6,4 C-6,0 -3,-3 0,-8 Z" fill="{col}"/>'
            f'<ellipse cx="{x-1.8*s:.1f}" cy="{y+3.5*s:.1f}" rx="{1.4*s:.1f}" ry="{2.2*s:.1f}" fill="#FFFFFF" opacity="0.7"/>')

# ------------------------------------------------------------------ HEAD (4 views)
BEARD_FRONT = [(-37, 2, 11), (37, 2, 11), (-35, 17, 14), (35, 17, 14), (-25, 33, 17), (25, 33, 17),
               (-12, 46, 18), (12, 46, 18), (0, 55, 19), (-6, 70, 14), (7, 72, 13), (0, 84, 10)]
HOOD_FRONT = ('M-47,-2 C-52,-44 -28,-64 0,-64 C28,-64 52,-44 47,-2 C42,-14 30,-22 0,-24 C-30,-22 -42,-14 -47,-2 Z')
BAND_FRONT = ('M-46,-8 C-40,-22 -28,-29 0,-31 C28,-29 40,-22 46,-8 L46,-1 C40,-14 28,-22 0,-24 C-28,-22 -40,-14 -46,-1 Z')
DRAPE_FRONT = 'M-50,-12 C-56,-52 -30,-68 0,-68 C30,-68 56,-52 50,-12 L60,62 C40,74 -40,74 -60,62 Z'

def yaw_x(x, cx=12.0, near=62/47, far=32/47):
    """3/4 yaw warp (facing viewer-right): front centre line -> cx, near half stretched, far half squeezed."""
    return cx + x*(near if x < 0 else far)

def warp_path(d, fx):
    return re.sub(r'(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)', lambda m: f'{fx(float(m.group(1))):.1f},{m.group(2)}', d)

def head(pid, L, view, expr="neutral", tilt=None, only=None):
    """returns (behind_layer, head_layer) in head-local space (centre of face = 0,0).
    only: optional set of piece names to keep (for exploded construction views)."""
    E = EXPR[expr]
    tilt = E["tilt"] if tilt is None else tilt
    SK, SKD = L["SK"], L["SKD"]
    behind = ''
    g = ''
    if view == "back":
        dome = 'M-48,-4 C-54,-48 -28,-68 0,-68 C28,-68 54,-48 48,-4 C38,6 -38,6 -48,-4 Z'
        band = 'M-50,-18 Q0,-6 50,-18 L50,-9 Q0,3 -50,-9 Z'
        g += f'<g id="{pid}-headcloth-back">' + upright(f'<path d="{DRAPE_FRONT}" fill="{L["CLOTHD"]}"/>', 0) + '</g>'
        g += f'<g id="{pid}-headcloth">' + upright(f'<path d="{dome}" fill="{L["CLOTH"]}"/><path d="{band}" fill="{L["IND"]}"/>', 0) + '</g>'
        g += (f'<g id="{pid}-headcloth-ties">' + upright(
            f'<path d="M-3,-4 L-13,26 L-5,28 L2,-2 Z" fill="{L["INDD"]}"/><path d="M1,-4 L11,24 L18,20 L5,-4 Z" fill="{L["INDD"]}"/>'
            f'<ellipse cx="0" cy="-4" rx="6" ry="5" fill="{L["IND"]}"/>', 0) + '</g>')
        return behind, f'<g id="{pid}-head" data-pivot="neck" transform="rotate({tilt} 0 36)">{g}</g>'

    if view == "front":
        X = lambda x: x
        eyes = [(-14, -1, 1.0, -1), (14, -1, 1.0, 1)]
        brows = [(-15, -13, 1.0, -1), (15, -13, 1.0, 1)]
        blush = [(-24, 11, 8.5), (24, 11, 8.5)]
        nose = (0, 8, 4.6, 3.8)
        mo = (0, 30, 1.0)
        moust = [(-9, 19, 13, -1), (9, 19, 13, 1)]
        lobes = BEARD_FRONT
        face = '<ellipse cx="0" cy="0" rx="39" ry="41" fill="{SK}"/>'
        hood, bandp, drape = HOOD_FRONT, BAND_FRONT, DRAPE_FRONT
        shade_beard = 'M-30,14 Q0,40 30,14 Q0,30 -30,14 Z'
    elif view == "q3":
        X = yaw_x
        eyes = [(X(-14) + 1, -1, 1.0, -1), (X(14) + 1, -1, 0.74, 1)]
        brows = [(X(-15) + 1, -13, 1.0, -1), (X(15) + 1, -13, 0.74, 1)]
        blush = [(X(-24) + 2, 11, 8.5), (X(24) + 2, 11, 5.5)]
        nose = (X(0) + 4, 8, 5.2, 4.0)
        mo = (X(0) + 3, 30, 0.86)
        moust = [(X(-9) + 2, 19, 13, -1), (X(9) + 2, 19, 10, 1)]
        lobes = [(X(x), y, r*(1.0 if x < 0 else 0.86)) for x, y, r in BEARD_FRONT]
        face = '<ellipse cx="1" cy="0" rx="38" ry="41" fill="{SK}"/>'
        hood, bandp, drape = warp_path(HOOD_FRONT, X), warp_path(BAND_FRONT, X), warp_path(DRAPE_FRONT, X)
        shade_beard = warp_path('M-30,14 Q0,40 30,14 Q0,30 -30,14 Z', X)
    else:  # side (profile facing viewer-right)
        X = lambda x: x
        eyes = [(21, -1, 0.78, 1)]
        brows = [(21, -13, 0.85, 1)]
        blush = [(11, 12, 7.5)]
        nose = (39, 7, 6.2, 5.2)
        mo = (34, 30, 0.55)
        moust = [(31, 19, 12, 1)]
        lobes = [(2, 10, 10), (-2, 24, 13), (2, 36, 16), (16, 44, 17), (30, 36, 12), (37, 26, 8),
                 (8, 56, 18), (24, 56, 15), (14, 70, 14), (24, 74, 11), (16, 84, 9)]
        face = '<path d="M-36,0 C-36,-24 -20,-41 2,-41 C24,-41 38,-22 38,0 C38,22 26,41 2,41 C-20,41 -36,24 -36,0 Z" fill="{SK}"/>'
        hood = ('M42,-14 C42,-46 20,-66 -8,-66 C-38,-66 -56,-44 -56,-8 L-62,58 C-46,68 -22,68 -8,60 '
                'C-8,40 -6,18 -2,2 C0,-8 4,-14 12,-17 C24,-20 36,-20 42,-14 Z')
        bandp = ('M44,-13 C32,-27 6,-29 -16,-24 C-32,-20 -46,-18 -57,-18 L-57,-10 C-46,-10 -32,-12 -16,-16 C6,-21 30,-19 44,-4 Z')
        drape = 'M-20,-60 C-46,-62 -62,-40 -60,-8 L-68,60 C-52,70 -30,70 -16,62 Z'
        hood_fold = '<path d="M-30,-8 C-34,16 -36,36 -40,62 L-33,63 C-30,38 -28,16 -25,-8 Z" fill="{CLOTHD}" opacity="0.8"/>'
        shade_beard = 'M0,24 Q18,40 34,30 Q18,34 0,24 Z'

    behind = f'<g id="{pid}-headcloth-back">' + upright(f'<path d="{drape}" fill="{L["CLOTHD"]}"/>', 0) + '</g>'
    g += f'<g id="{pid}-face-base">' + upright(face.replace("{SK}", SK), 0) + '</g>'
    feat = f'<g id="{pid}-features">'
    for bx, by, r in blush:
        feat += f'<ellipse cx="{bx:.1f}" cy="{by}" rx="{r}" ry="{r*0.76:.1f}" fill="{BLUSH}" opacity="{E["bl"]}"/>'
    feat += f'<g id="{pid}-eyes">' + ''.join(eye(x, y, sx, E["eyes"], E["look"], sd, SK) for x, y, sx, sd in eyes) + '</g>'
    feat += '</g>'
    g += feat
    basym = E.get("brow_asym", 0)
    g += (f'<g id="{pid}-brows">' + upright(''.join(
        brow(x, y + E["bdy"] - (basym if sd > 0 else 0), sx, E["bin"], sd, L["BEARD"]) for x, y, sx, sd in brows), 0) + '</g>')
    g += (f'<g id="{pid}-beard" data-pivot="chin">' + upright(
        ''.join(f'<circle cx="{cx:.1f}" cy="{cy}" r="{r:.1f}" fill="{L["BEARD"]}"/>' for cx, cy, r in lobes)
        + f'<path d="{shade_beard}" fill="{L["BEARDS"]}" opacity="0.6"/>', 0) + '</g>')
    g += f'<g id="{pid}-nose">' + upright(f'<ellipse cx="{nose[0]:.1f}" cy="{nose[1]}" rx="{nose[2]}" ry="{nose[3]}" fill="{SKD}"/>', 0) + '</g>'
    g += f'<g id="{pid}-mouth">' + mouth(E["mouth"], mo[0], mo[1], mo[2], L) + '</g>'
    ms = ''
    for mx, my, rx, sd in moust:
        rot = -sd * E["mst"]
        if view == "side":
            rot = -E["mst"] * 0.6 - 6
        ms += f'<ellipse cx="{mx:.1f}" cy="{my}" rx="{rx}" ry="6.5" transform="rotate({rot} {mx:.1f} {my})" fill="{L["MOUST"]}"/>'
    g += f'<g id="{pid}-moustache">' + upright(ms, 0) + '</g>'
    fold = hood_fold.replace("{CLOTHD}", L["CLOTHD"]) if view == "side" else ''
    g += (f'<g id="{pid}-headcloth">' + upright(f'<path d="{hood}" fill="{L["CLOTH"]}"/>{fold}<path d="{bandp}" fill="{L["IND"]}"/>', 0) + '</g>')
    ex = ''
    if "tear" in E["ex"] and view != "side":
        ex += drop(eyes[0][0] - 7, 13, 0.72, L["TEAR"])
    if "sweat" in E["ex"]:
        ex += drop(36, -12, 0.8, L["TEAR"])
    if "pop" in E["ex"]:
        for a in (-60, -35, -10):
            r = math.radians(a)
            ex += line(62*math.sin(r) + 0, -62*math.cos(r) - 8, 74*math.sin(r), -74*math.cos(r) - 8, "#E09A3A", 3.2)
        for a in (10, 35, 60):
            r = math.radians(a)
            ex += line(62*math.sin(r), -62*math.cos(r) - 8, 74*math.sin(r), -74*math.cos(r) - 8, "#E09A3A", 3.2)
    if ex:
        g += f'<g id="{pid}-fx">{ex}</g>'
    if only is not None:
        keep = re.findall(r'<g id="' + re.escape(pid) + r'-([a-z-]+)"', g)
        # split top-level piece groups
        pieces, depth, start = [], 0, 0
        for m in re.finditer(r'<g\b|</g>', g):
            if m.group(0) == '</g>':
                depth -= 1
                if depth == 0:
                    pieces.append(g[start:m.end()])
            else:
                if depth == 0:
                    start = m.start()
                depth += 1
        g = ''.join(pc for pc in pieces if re.match(r'<g id="' + re.escape(pid) + r'-(' + '|'.join(only) + r')"', pc))
    hid = f"{pid}-head" if only is None else f"{pid}-head-" + "-".join(only)
    return behind, f'<g id="{hid}" data-pivot="neck" transform="rotate({tilt} 0 36)">{g}</g>'

# ------------------------------------------------------------------ BODY (torso, legs, feet per view)
TUNIC_FRONT = ('M-32,-172 C-48,-162 -52,-120 -57,-66 C-60,-40 -66,-30 -67,-26 Q0,-14 67,-26 '
               'C66,-30 60,-40 57,-66 C52,-120 48,-162 32,-172 Q0,-160 -32,-172 Z')
HEM_FRONT = 'M-67,-26 Q0,-14 67,-26 L65,-40 Q0,-28 -65,-40 Z'
STRIPE_FRONT = 'M-63,-46 Q0,-35 63,-46 L62,-50 Q0,-39 -62,-50 Z'
MANTLE_FRONT = 'M-40,-172 C-60,-150 -72,-80 -72,-32 Q-56,-24 -38,-30 C-32,-74 -2,-128 30,-170 Q-4,-178 -40,-172 Z'
MANTLE_TRIM = 'M30,-170 C-2,-128 -32,-74 -38,-30 L-31,-31 C-25,-74 5,-126 36,-166 Z'

def mirror_path(d):
    return re.sub(r'(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)', lambda m: f'{-float(m.group(1)):.1f},{m.group(2)}', d)

def torso(pid, L, view, only=None):
    s = ''
    if view in ("front", "q3", "back"):
        man, trim = (MANTLE_FRONT, MANTLE_TRIM) if view != "back" else (mirror_path(MANTLE_FRONT), mirror_path(MANTLE_TRIM))
        tr = ' transform="translate(6 0) scale(0.88 1)"' if view == "q3" else ''
        s += f'<g{tr}>'
        s += f'<g id="{pid}-tunic">' + upright(f'<path d="{TUNIC_FRONT}" fill="{L["TUN"]}"/><path d="{HEM_FRONT}" fill="{L["IND"]}"/><path d="{STRIPE_FRONT}" fill="{L["CLOTH"]}"/>', 0) + '</g>'
        s += f'<g id="{pid}-mantle" data-pivot="shoulder">' + upright(f'<path d="{man}" fill="{L["MAN"]}"/><path d="{trim}" fill="{L["MANT"]}"/>', 0) + '</g>'
        sash = (f'<path d="M-52,-104 Q0,-94 54,-104 L55,-86 Q0,-76 -53,-86 Z" fill="{L["CLOTH"]}"/>'
                f'<path d="M-52,-100 Q0,-90 54,-100 L54,-96 Q0,-86 -52,-96 Z" fill="{L["MAN"]}" opacity="0.85"/>')
        if view != "back":
            sash += (f'<path d="M30,-88 L24,-48 L34,-50 L40,-88 Z" fill="{L["CLOTH"]}"/>'
                     f'<path d="M40,-88 L42,-52 L50,-56 L48,-90 Z" fill="{L["CLOTHD"]}"/>')
        s += f'<g id="{pid}-sash">' + upright(sash, 0) + '</g>'
        s += '</g>'
        if only:
            s = (f'<g{tr}>' + ''.join(re.findall(r'<g id="' + re.escape(pid) + r'-(?:' + '|'.join(only) + r')"[^>]*>[\s\S]*?</g></g>(?=<g id|</g>$)', s)) + '</g>')
    else:  # profile facing right
        tun = ('M-26,-172 C-40,-160 -44,-120 -46,-66 C-48,-40 -52,-30 -53,-26 Q0,-16 54,-26 '
               'C53,-30 50,-42 48,-66 C47,-96 46,-130 30,-162 C24,-170 10,-176 -26,-172 Z')
        hem = 'M-53,-26 Q0,-16 54,-26 L52,-40 Q0,-30 -51,-40 Z'
        stripe = 'M-50,-46 Q0,-37 50,-46 L50,-50 Q0,-41 -50,-50 Z'
        s += f'<g id="{pid}-tunic">' + upright(f'<path d="{tun}" fill="{L["TUN"]}"/><path d="{hem}" fill="{L["IND"]}"/><path d="{stripe}" fill="{L["CLOTH"]}"/>', 0) + '</g>'
        man = 'M-30,-174 Q-2,-182 16,-168 C2,-130 -16,-80 -30,-32 Q-46,-24 -60,-30 C-58,-80 -48,-150 -30,-174 Z'
        trim = 'M16,-168 C2,-130 -16,-80 -30,-32 L-37,-31 C-23,-80 -5,-130 9,-170 Z'
        s += f'<g id="{pid}-mantle">' + upright(f'<path d="{man}" fill="{L["MAN"]}"/><path d="{trim}" fill="{L["MANT"]}"/>', 0) + '</g>'
        sash = (f'<path d="M-44,-104 Q0,-96 47,-104 L48,-86 Q0,-78 -45,-86 Z" fill="{L["CLOTH"]}"/>'
                f'<path d="M-44,-100 Q0,-92 47,-100 L47,-96 Q0,-88 -44,-96 Z" fill="{L["MAN"]}" opacity="0.85"/>'
                f'<path d="M34,-88 L30,-48 L40,-50 L44,-88 Z" fill="{L["CLOTH"]}"/>')
        s += f'<g id="{pid}-sash">' + upright(sash, 0) + '</g>'
    return s

def legs_feet(pid, L, view):
    SK, SKD, SA = L["SK"], L["SKD"], L["SANDAL"]
    lg, ft = '', ''
    def sandal_front(x, sk):
        return (f'<ellipse cx="{x}" cy="-3" rx="17" ry="7" fill="{SA}"/><ellipse cx="{x+2}" cy="-9" rx="13" ry="7.5" fill="{sk}"/>'
                f'<path d="M{x-8},-9 Q{x+2},-15 {x+12},-9" fill="none" stroke="{SA}" stroke-width="3.4" stroke-linecap="round"/>')
    def sandal_side(x, y, sk):
        return (f'<rect x="{x-14}" y="{y-6}" width="38" height="6.5" rx="3.2" fill="{SA}"/>'
                f'<path d="M{x-12},{y-5} C{x-13},{y-15} {x-6},{y-19} {x+2},{y-17} C{x+10},{y-15} {x+20},{y-11} {x+23},{y-5} Z" fill="{sk}"/>'
                f'<path d="M{x+4},{y-16} L{x+8},{y-5}" stroke="{SA}" stroke-width="3.2" stroke-linecap="round"/>')
    if view == "front":
        for x in (-21, 21):
            lg += f'<rect x="{x-7}" y="-48" width="14" height="40" rx="7" fill="{SKD}"/>'
        ft = sandal_front(-24, SK) + sandal_front(24, SK).replace(f'cx="{26}"', 'cx="26"')
    elif view == "q3":
        lg += f'<rect x="7" y="-50" width="13" height="40" rx="6.5" fill="{SKD}"/><rect x="-18" y="-48" width="14" height="40" rx="7" fill="{SKD}"/>'
        ft = sandal_side(16, -4, SKD) + sandal_side(-14, 0, SK)
    elif view == "side":
        lg += f'<rect x="-2" y="-50" width="13" height="40" rx="6.5" fill="{SKD}"/><rect x="-14" y="-48" width="14" height="40" rx="7" fill="{SKD}"/>'
        ft = sandal_side(6, -3, SKD) + sandal_side(-12, 0, SK)
    else:  # back: heels
        for x in (-21, 21):
            lg += f'<rect x="{x-7}" y="-48" width="14" height="40" rx="7" fill="{SKD}"/>'
            ft += (f'<ellipse cx="{x}" cy="-3" rx="14" ry="6" fill="{SA}"/><ellipse cx="{x}" cy="-10" rx="10" ry="8" fill="{SK}"/>'
                   f'<path d="M{x-9},-13 Q{x},-9 {x+9},-13" fill="none" stroke="{SA}" stroke-width="3.2" stroke-linecap="round"/>')
    return (f'<g id="{pid}-legs" data-pivot="hip">' + upright(lg, 0) + '</g>',
            f'<g id="{pid}-feet" data-pivot="ankle">' + upright(ft, 0) + '</g>')

# ------------------------------------------------------------------ PERSON
HEAD_AT = {"front": (0, -222), "q3": (3, -222), "side": (4, -222), "back": (0, -222)}
SHOULDERS = {   # side -> (x, y, layer, shade)
    "front": {"R": (-38, -158, "mid", False), "L": (38, -158, "mid", False)},
    "q3":    {"R": (-31, -158, "mid", False), "L": (44, -160, "under", True)},
    "side":  {"L": (0, -158, "mid", False), "R": (8, -161, "under", True)},
    "back":  {"L": (-38, -158, "mid", False), "R": (38, -158, "mid", False)},
}

def person(pid, L, view="front", expr="neutral", arms=None, tilt=None, pivots=False):
    arms = arms or {}
    layers = {"under": '', "mid": '', "over": ''}
    for side, (sx, sy, layer, shade) in SHOULDERS[view].items():
        spec = dict(arms.get(side, {}))
        spec.setdefault("at", (sx, sy))
        if "sh" not in spec and "target" not in spec:
            sgn = 1 if sx < 0 else -1
            spec.update(sh=7*sgn, el=-9*sgn, hand="rest", mirror=sgn)
            if view == "side":
                spec.update(sh=-2, el=-10, mirror=-1)
            if view == "back":
                spec.update(mirror=-sgn)
        lay = spec.get("layer", layer)
        layers[lay] += arm(f"{pid}-arm-{side}", L, side, spec, shade=spec.get("shade", shade), pivots=pivots)
    hx, hy = HEAD_AT[view]
    behind, hd = head(pid, L, view, expr, tilt)
    legs, feet = legs_feet(pid, L, view)
    neck = f'<g id="{pid}-neck">' + upright(f'<rect x="-12" y="-194" width="24" height="32" rx="8" fill="{L["SKD"]}"/>', 0) + '</g>'
    out = f'<g id="{pid}">'
    out += layers["under"]
    if view != "back":
        out += f'<g transform="translate({hx} {hy})">{behind}</g>'
    out += legs + feet + neck + torso(pid, L, view)
    out += layers["mid"]
    out += f'<g transform="translate({hx} {hy})">{hd}</g>'
    out += layers["over"]
    return out + '</g>'

# ================================================================== SHEET
O = []
def a(s): O.append(s)
FONT = "ui-rounded, 'SF Pro Rounded', 'Arial Rounded MT Bold', 'Nunito', 'Varela Round', system-ui, sans-serif"
LBL = "#6B5242"
def text(x, y, t, size=15, anchor="middle", weight=700, fill=LBL, ls=1.2, op=1):
    return (f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" fill="{fill}" '
            f'text-anchor="{anchor}" letter-spacing="{ls}" opacity="{op}">{t}</text>')

def panel(pid, x, y, w, h, title, sub=""):
    return (f'<g id="{pid}-card"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="#FBF5E7" filter="url(#card)"/>'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="none" stroke="#E6D6B6" stroke-width="2"/>'
            + text(x + 22, y + 32, title, 15, "start", 800, "#8A6A52", 2.2)
            + (text(x + w - 22, y + 32, sub, 12, "end", 700, "#B39577", 1.0) if sub else '') + '</g>')

def shadow(cx, cy, rx):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{rx*0.13:.1f}" fill="#5A3B22" opacity="0.18" filter="url(#blur2)"/>'

L = NOAH
SCALES = {"turn": 1.2, "rig": 0.92, "build": 0.8, "face": 1.22, "hand": 2.6}
extra_filters = ''.join(piece_filter(f"piece-{k}", v, 1.0 if v < 2 else 1.25) for k, v in SCALES.items())

defs = f'''<defs>
{FILTERS_EXACT}
{extra_filters}
  <filter id="card" x="-5%" y="-5%" width="110%" height="115%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="5"/><feOffset dx="-1" dy="4" result="o"/>
    <feFlood flood-color="#7A5A3A" flood-opacity="0.16"/><feComposite in2="o" operator="in"/>
    <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>'''
a(defs)
a(f'<g id="bg"><rect width="1920" height="1080" fill="#F1E5CC" filter="url(#paperSky)"/></g>')
a('<g id="header">' + text(28, 42, "NOAH", 30, "start", 800, "#5A3B2A", 3)
  + text(150, 42, "HUMAN CAST CHARACTER SHEET  ·  rig rules for every Bible person", 17, "start", 700, "#8A6A52", 1.6)
  + text(1892, 42, "Kids Bible  ·  layered paper diorama  ·  v1", 14, "end", 700, "#A88C70", 1.4) + '</g>')

# ---------------------------------------------------------- 1. TURNAROUND
ROW1, ROW1H = 60, 452
ROW2, ROW2H = 524, 282
ROW3, ROW3H = 818, 246
a(panel("p1", 16, ROW1, 864, ROW1H, "1 · TURNAROUND", "same pieces, 4 views"))
s = SCALES["turn"]; PF[0] = "piece-turn"
feet_y = ROW1 + ROW1H - 42
a('<g id="turn-guides" stroke="#E2D2B2" stroke-width="1.5" stroke-dasharray="5 8">'
  + ''.join(f'<line x1="40" y1="{feet_y + yy*s:.0f}" x2="856" y2="{feet_y + yy*s:.0f}"/>' for yy in (-286, -222, -158, 0))
  + '</g>')
views = [("front", "FRONT"), ("q3", "3/4"), ("side", "PROFILE"), ("back", "BACK")]
for i, (v, lab) in enumerate(views):
    cx = 16 + 864*(i + 0.5)/4 - 4
    a(shadow(cx, feet_y + 2, 64))
    a(f'<g id="turn-{v}-place" transform="translate({cx:.0f} {feet_y}) scale({s})">' + person(f"turn-{v}", L, v) + '</g>')
    a(text(cx, feet_y + 28, lab, 14, "middle", 800, LBL, 2))

# ---------------------------------------------------------- 4. ARM RIG (poses)
a(panel("p4", 1304, ROW1, 600, ROW1H, "3 · ARM RIG", "upper arm + forearm + hand"))
s = SCALES["rig"]; PF[0] = "piece-rig"
rig_y = feet_y
poses = []
poses.append(("praise", "PRAISE", "happy", {
    "R": dict(target=(-104, -246), bend=1, hand="open", hw=152, mirror=-1),
    "L": dict(target=(104, -246), bend=-1, hand="open", hw=-152, mirror=1),
}, 1400))
poses.append(("think", "THINKING", "think", {
    "L": dict(target=(17, -158), bend=-1, hand="point", hw=168, mirror=-1, layer="over"),
    "R": dict(target=(6, -110), bend=1, hand="rest", hw=-80, mirror=-1, layer="mid"),
}, 1594))
poses.append(("point", "POINT + GRIP", "brave", {
    "R": dict(target=(-124, -182), bend=-1, hand="point", hw=96, mirror=-1),
    "L": dict(target=(82, -130), bend=-1, hand="grip", hw=-90, mirror=1, prop=staff_prop(L, -1)),
}, 1806))
for pid, lab, ex, arms_, cx in poses:
    a(shadow(cx, rig_y + 2, 60))
    a(f'<g id="rig-{pid}-place" transform="translate({cx} {rig_y}) scale({s})">' + person(f"rig-{pid}", L, "front", ex, arms_, pivots=True) + '</g>')
    a(text(cx, rig_y + 28, lab, 13, "middle", 800, LBL, 1.8))

# ---------------------------------------------------------- 5. CONSTRUCTION (exploded)
a(panel("p5", 892, ROW1, 400, ROW1H, "2 · CONSTRUCTION", "exploded"))
s = SCALES["build"]; PF[0] = "piece-build"
bx, by = 1070, ROW1 + ROW1H - 64
def part(name, svg, dx, dy):
    return f'<g id="explode-{name}" transform="translate({dx} {dy})">{svg}</g>'
def head_piece(keys):
    return head("kit", L, "front", "neutral", 0, only=keys.split("|"))[1]
behind, _ = head("build", L, "front", "neutral", 0)
legs, feet = legs_feet("build", L, "front")
EXH = -30
OFF = dict(drape=(-112, EXH - 14), hood=(0, EXH - 30), head=(0, EXH), beard=(112, EXH - 4),
           neck=(0, -12), torso=(0, 0), mantle=(-58, 6), legs=(0, 20), feet=(0, 36), arm=(64, 18))
exp = ''
exp += part("drape", f'<g transform="translate(0 -222)">{behind}</g>', *OFF["drape"])
exp += part("legs", legs, *OFF["legs"])
exp += part("feet", feet, *OFF["feet"])
exp += part("neck", upright(f'<rect x="-12" y="-194" width="24" height="32" rx="8" fill="{L["SKD"]}"/>', 0), *OFF["neck"])
exp += part("mantle", torso("build", L, "front", only=["mantle"]), *OFF["mantle"])
exp += part("torso", torso("build", L, "front", only=["tunic", "sash"]), *OFF["torso"])
exp += part("head", f'<g transform="translate(0 -222)">{head_piece("face-base|features|brows|nose|mouth")}</g>', *OFF["head"])
exp += part("beard", f'<g transform="translate(0 -222)">{head_piece("beard|moustache")}</g>', *OFF["beard"])
exp += part("hood", f'<g transform="translate(0 -222)">{head_piece("headcloth")}</g>', *OFF["hood"])
exp += part("arm", arm("build-arm-L", L, "L", dict(at=(38, -158), sh=-32, el=-4, hand="open", hw=-36, mirror=-1), explode=18, pivots=True), *OFF["arm"])
pv = [((0, -186 + OFF["head"][1]), (0, -194 + OFF["neck"][1] + 6)),                          # neck
      ((OFF["beard"][0], -214 + OFF["beard"][1]), (26, -214 + OFF["head"][1])),             # beard hinge -> chin
      ((OFF["drape"][0], -262 + OFF["drape"][1]), (-30, -262 + OFF["head"][1])),            # drape hinge -> head
      ((-36 + OFF["mantle"][0], -170 + OFF["mantle"][1]), (-36, -170)),                     # mantle -> shoulder
      ((38, -158), (38 + OFF["arm"][0], -158 + OFF["arm"][1])),                             # arm -> shoulder
      ((-21, -46 + OFF["legs"][1]), None), ((21, -46 + OFF["legs"][1]), None),              # hips
      ((-24, -14 + OFF["feet"][1]), None), ((24, -14 + OFF["feet"][1]), None)]              # ankles
lines_ = ''.join(f'<path d="M{p[0]},{p[1]} L{q[0]},{q[1]}" stroke="#C2402F" stroke-width="1.6" stroke-dasharray="3 4" fill="none" opacity="0.75"/>'
                 for p, q in pv if q)
dots = ''.join(pivot_dot(p[0], p[1], 4.6) for p, q in pv) + pivot_dot(-36, -170, 4.6) + pivot_dot(26, -214 + OFF["head"][1], 4.6) + pivot_dot(-30, -262 + OFF["head"][1], 4.6)
a(f'<g id="construction" transform="translate({bx} {by}) scale({s})">{exp}{lines_}{dots}</g>')
def blabel(x, y, t, anchor="start"):
    w = len(t)*7.0 + 12
    x0 = x - (w/2 if anchor == "middle" else (w - 6 if anchor == "end" else 6))
    return (f'<rect x="{x0:.1f}" y="{y-11:.1f}" width="{w:.1f}" height="15" rx="7.5" fill="#FBF5E7" opacity="0.92"/>'
            + text(x, y, t, 10, anchor, 800, "#9A7A60", 0.9))
def B(x, y):
    return bx + x*s, by + y*s
labs = [((-112, -306 + EXH - 14), "DRAPE", "middle"), ((50, -306 + EXH - 16), "HEADCLOTH", "start"),
        ((50, -306 + EXH - 2), "glued to head", "start"),
        ((166, -236 + EXH), "BEARD", "start"),
        ((-104, -96), "MANTLE", "middle"), ((6, -56), "TUNIC + SASH", "middle"),
        ((-40, 2 + OFF["feet"][1]), "FEET", "end"), ((-34, -24 + OFF["legs"][1]), "LEGS", "end"),
        ((150, -110), "UPPER ARM", "start"), ((180, -62), "FOREARM", "start"), ((176, -12), "HAND", "start")]
a('<g id="construction-labels">' + ''.join(blabel(*B(x, y), t, an) for (x, y), t, an in labs) + '</g>')
a('<g id="construction-key">' + pivot_dot(916, ROW1 + ROW1H - 20, 4.6)
  + text(927, ROW1 + ROW1H - 16, "= pivot (paper brad)  ·  dashed = attaches to", 10.5, "start", 700, "#9A7A60", 0.6) + '</g>')

# ---------------------------------------------------------- 2. EXPRESSIONS
a(panel("p2", 16, ROW2, 1888, ROW2H, "4 · EXPRESSIONS", "close-up head  ·  6 emotions + lip-flap pair  ·  only eyes, brows, lids, mouth, moustache tilt change"))
s = SCALES["face"]; PF[0] = "piece-face"
exprs = [("neutral", "CALM (default)"), ("happy", "HAPPY"), ("amazed", "AMAZED"), ("sad", "SAD"), ("worried", "WORRIED"),
         ("brave", "BRAVE / DETERMINED"), ("talkA", "TALK A · closed"), ("talkB", "TALK B · open")]
for i, (ex, lab) in enumerate(exprs):
    cx = 16 + 1888*(i + 0.5)/8
    cy = ROW2 + 136
    behind, hd = head(f"face-{ex}", L, "front", ex)
    a(f'<g id="expr-{ex}" transform="translate({cx:.0f} {cy}) scale({s})">{behind}{hd}</g>')
    a(text(cx, ROW2 + ROW2H - 16, lab, 13, "middle", 800, LBL, 1.6))
    if ex == "talkA":
        a(f'<path d="M{cx + 104:.0f},{cy - 10} l14,0 m-5,-5 l5,5 l-5,5 M{cx + 104 + 14:.0f},{cy + 10} l-14,0 m5,-5 l-5,5 l5,5" '
          f'stroke="#C9A77E" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')

# ---------------------------------------------------------- 3. HANDS
a(panel("p3", 16, ROW3, 1180, ROW3H, "5 · HANDS", "one piece tucked under the cuff  ·  4 fingers  ·  grip = 2 pieces around the prop"))
s = SCALES["hand"]; PF[0] = "piece-hand"
hands_ = [("open", "OPEN PALM"), ("point", "POINTING"), ("grip", "HOLDING (staff)"), ("wave", "WAVING"), ("pray", "PRAYING")]
r1, rw = 12.5, 19
stub = (f'M{-16.5},{LF-15} C{-17.5},{LF-9} {-rw},{LF-4} {-rw},{LF} Q0,{LF+7} {rw},{LF} '
        f'C{rw},{LF-4} {17.5},{LF-9} {16.5},{LF-15} Q0,{LF-19} {-16.5},{LF-15} Z')
_, _, cuff_p = arm_paths()
def cuff_stub(side):
    up_c, fo_c, cuff_c = ARM_COLORS[side](L, False)
    return upright(f'<path d="{stub}" fill="{fo_c}"/><path d="{cuff_p}" fill="{cuff_c}"/>', 0)
for i, (hp, lab) in enumerate(hands_):
    cx = 16 + 1180*(i + 0.5)/5
    wy = ROW3 + {"grip": 150, "pray": 150}.get(hp, 166)
    g = f'<g id="hand-{hp}" transform="translate({cx:.0f} {wy}) scale({s})">'
    if hp == "pray":
        hb, hf, _ = hand("pray2", L["SK"], L["SKD"])
        g += f'<g transform="translate(0 4)">' + pieces(hf, 0) + '</g>'
        for sd, side in ((-1, "R"), (1, "L")):
            g += f'<g transform="translate({sd*7} 3) rotate({180 - sd*26}) translate(0 {-LF})">' + cuff_stub(side) + '</g>'
    else:
        hb, hf, gy = hand(hp, L["SK"], L["SKD"])
        mir = -1 if hp in ("open", "wave") else 1
        rotd = {"open": 180, "point": 180, "grip": 270, "wave": 196}[hp]
        hg = f'<g transform="rotate({rotd})">'
        if hb:
            hg += upright(f'<g transform="scale({mir} 1)">{hb}</g>', 0)
        if hp == "grip":
            hg += f'<g transform="translate(0 {gy}) rotate({-rotd})">' + upright(f'<rect x="-5" y="-30" width="10" height="52" rx="5" fill="{L["STAFF"]}"/>', 0) + '</g>'
        hg += pieces(hf, 0, lambda c: f'<g transform="scale({mir} 1)">{c}</g>') + '</g>'
        g += hg
        g += f'<g transform="rotate({rotd}) translate(0 {-LF})">' + cuff_stub("L") + '</g>'
        if hp == "wave":
            g += ''.join(f'<path d="{d}" fill="none" stroke="#C9A77E" stroke-width="{2.4/s*2:.2f}" stroke-linecap="round"/>'
                         for d in ("M-24,-34 Q-29,-24 -25,-14", "M-30,-40 Q-37,-26 -31,-10", "M22,-42 Q27,-32 23,-22"))
    g += '</g>'
    a(g)
    a(text(cx, ROW3 + ROW3H - 16, lab, 13, "middle", 800, LBL, 1.6))

# ---------------------------------------------------------- 6. PALETTE
a(panel("p6", 1208, ROW3, 696, ROW3H, "6 · PALETTE"))
PF[0] = "piece"
sw = [("SKIN", L["SK"]), ("SKIN SHADE", L["SKD"]), ("BEARD", L["BEARD"]), ("BEARD SHADE", L["BEARDS"]),
      ("HEADCLOTH", L["CLOTH"]), ("CLOTH SHADE", L["CLOTHD"]), ("INDIGO BAND", L["IND"]), ("STAFF", L["STAFF"]),
      ("TUNIC OCHRE", L["TUN"]), ("OCHRE SHADE", L["TUND"]), ("MANTLE RED", L["MAN"]), ("MANTLE SHADE", L["MAND"]),
      ("MANTLE TRIM", L["MANT"]), ("SANDAL", L["SANDAL"]), ("INK (eyes)", INK), ("BLUSH 50%", BLUSH)]
for j, (nm, col) in enumerate(sw):
    r, c = divmod(j, 8)
    x = 1208 + 696*(c + 0.5)/8
    y = ROW3 + 78 + r*88
    a(f'<g id="swatch-{j}" {P()}><circle cx="{x:.0f}" cy="{y}" r="22" fill="{col}"/></g>')
    a(text(x, y + 38, nm, 9.5, "middle", 800, LBL, 0.6))
    a(text(x, y + 50, col.upper(), 9.5, "middle", 600, "#A88C70", 0.6))

html = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Kids Bible - Human Cast Character Sheet - Noah</title>
<style>
  html, body {{ margin: 0; padding: 0; background: #F1E5CC; }}
  svg {{ display: block; width: 1920px; height: 1080px; }}
</style>
</head>
<body>
<!-- Rig notes: every person = <g id="pid"> containing pid-arm-R / pid-arm-L (data-pivot=shoulder, child
     pid-arm-*-forearm data-pivot=elbow, child pid-arm-*-hand data-pivot=wrist), pid-head (data-pivot=neck,
     rotate about 0,36 in head space), pid-beard, pid-headcloth-back, pid-legs, pid-feet, pid-tunic, pid-mantle.
     Generated by noah-sheet-gen.py. -->
<svg id="sheet" xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
{chr(10).join(O)}
</svg>
</body>
</html>
'''
import os
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, "w").write(html)
print("wrote", OUT, len(html))
