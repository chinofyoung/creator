#!/usr/bin/env python3
"""Generator: PIP the sparrow -- official character sheet (Style A paper diorama).

pip(pid, x, y, s, **params) draws Pip from separate cut-paper pieces.
Every piece is its own <g id="{pid}-...">, so the function maps 1:1 onto a
future Remotion <Pip view expr .../> component.

Local coordinate frame (scale 1): origin = ground point between the feet,
Pip is ~165 units tall (tuft top ~ -175), ~110 wide. +x = viewer right.
"""
import math

import os

# repo-relative (the repo also syncs to Windows); __file__ is set by importers that exec this file too
_HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(_HERE, "..", "style-frames", "a-paper-diorama.html")
OUT = os.path.join(_HERE, "..", "characters", "pip-sheet.html")

src = open(SRC).read()
FILTERS = src[src.index("<!-- ========== PAPER FILTERS"):src.index("<!-- ========== REUSABLE PIECES")]

P = 'filter="url(#piece)"'
INK = "#2B1A14"
BLUSH = "#E8705C"

# ------------------------------------------------------------------ PIP PALETTE
C = dict(
    back="#B27646",     # warm sparrow brown (body / back of head)
    backD="#94603A",    # shade / far-side pieces
    cap="#8A4528",      # chestnut cap
    capD="#6E3520",
    belly="#F4E6CA",    # cream belly + face
    cheek="#D2CBC1",    # soft grey cheek patch
    wing="#9C6038",
    wingD="#6B3C22",    # primaries / streaks
    bar="#F6EAD0",      # cream wing-bar
    tail="#7C4A2C",
    beak="#EDAE45",
    beakD="#D38F2C",
    mouth="#7A2E2A",
    tongue="#E8806E",
    feet="#DC9A70",
    feetD="#BF7C55",
    scarf="#B5413A",    # madder-red knitted scarf (signature accent)
    scarfD="#8E2F2B",
    scarfS="#F1DDB4",   # cream knit stripe
    brow="#5E321F",
)

# ------------------------------------------------------------------ geometry per view
VIEWS = {
    #            head centre   face ellipse          eye xs (near,far)   eye y  beak pos   cheek xs
    "front": dict(hx=0,  hy=-118, fx=0,  fy=-104, frx=43, fry=39, eyes=[(-15, 1.0), (15, 1.0)], ey=-111,
                  beak=(0, -103), beak_mode="front", cheeks=[(-31, 1.0), (31, 1.0)], blush=[-24, 24],
                  body=(0, -58, 54, 50, 0), belly=(0, -47, 37, 37), wings=[("L", -45, -82, True), ("R", 45, -82, True)],
                  tail=None, legs=[(-15, 1), (15, 1)], toe_dir=0),
    "q34":   dict(hx=5,  hy=-117, fx=13, fy=-104, frx=40, fry=38, eyes=[(1, 1.0), (28, 0.82)], ey=-111,
                  beak=(16, -101), beak_mode="q34", cheeks=[(-22, 1.0)], blush=[-8, 34],
                  body=(0, -58, 54, 50, -4), belly=(12, -47, 32, 36), wings=[("R", 42, -82, False), ("L", -42, -82, True)],
                  tail=(-30, -34, 64, False), legs=[(-10, 1), (18, 0.9)], toe_dir=1),
    "side":  dict(hx=12, hy=-116, fx=26, fy=-103, frx=32, fry=36, eyes=[(34, 0.92)], ey=-111,
                  beak=(52, -106), beak_mode="side", cheeks=[(8, 1.0)], blush=[34],
                  body=(-4, -58, 57, 48, -8), belly=(16, -48, 30, 33), wings=[("S", -6, -84, True)],
                  tail=(-52, -50, 112, False), legs=[(-8, 0.85), (6, 1)], toe_dir=1),
    "back":  dict(hx=0,  hy=-118, body=(0, -58, 54, 50, 0), belly=None,
                  wings=[("L", -45, -82, True), ("R", 45, -82, True)],
                  tail=(0, -40, 0, True), legs=[(-15, 1), (15, 1)], toe_dir=0),
}

# ------------------------------------------------------------------ expressions
EXPR = {
    "neutral":  dict(eyes="open", look=(0, 0), brows=((0, 0), (0, 0)), beak=0.0, gape=None),
    "happy":    dict(eyes="happy", look=(0, 0), brows=((-3, 4), (-3, 4)), beak=0.5, gape="smile", blush=0.7),
    "curious":  dict(eyes="open", look=(2, -1), brows=((-1, 0), (-7, -10)), beak=0.0, gape=None, tilt=14),
    "amazed":   dict(eyes="wide", look=(0, 0), brows=((-8, 8), (-8, 8)), beak=1.0, gape=None),
    "giggling": dict(eyes="squeeze", look=(0, 0), brows=((-3, 10), (-3, 10)), beak=0.75, gape="smile", blush=0.8, tilt=-12),
    "worried":  dict(eyes="open", look=(-2, 1), brows=((-6, 30), (-6, 30)), beak=0.3, gape="frown", ey_scale=1.08),
    "thinking": dict(eyes="half", look=(3, -3), brows=((1, -6), (-7, 10)), beak=0.0, gape="flat", tilt=-6),
    "talk":     dict(eyes="open", look=(1, 0), brows=((-3, 4), (-4, 4)), beak=0.6, gape="smile", blush=0.6),
    "brave":    dict(eyes="open", look=(1, -1), brows=((0, -8), (0, -8)), beak=0.0, gape="smile", blush=0.55),
}


def eye(cx, cy, kind, k=1.0, look=(0, 0), esc=1.0, lid_fill=C["belly"]):
    rx, ry = 7.2 * k * esc, 9.4 * esc
    lx, ly = look
    if kind in ("open", "half"):
        s = (f'<ellipse cx="{cx+lx}" cy="{cy+ly}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{INK}"/>'
             f'<circle cx="{cx+lx+2.4*k:.1f}" cy="{cy+ly-3.4}" r="{2.7*esc:.1f}" fill="#FFFFFF"/>')
        if kind == "half":
            # cream eyelid piece lowered over the top half
            s += (f'<path d="M{cx-rx-2:.1f},{cy-ry-3:.1f} L{cx+rx+2:.1f},{cy-ry-3:.1f} L{cx+rx+2:.1f},{cy-2:.1f} '
                  f'Q{cx:.1f},{cy+1:.1f} {cx-rx-2:.1f},{cy-2:.1f} Z" fill="{lid_fill}"/>'
                  f'<path d="M{cx-rx-1:.1f},{cy-2:.1f} Q{cx:.1f},{cy+1:.1f} {cx+rx+1:.1f},{cy-2:.1f}" fill="none" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>')
        return s
    if kind == "wide":
        rx, ry = rx * 1.3, ry * 1.25
        return (f'<ellipse cx="{cx}" cy="{cy}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{INK}"/>'
                f'<circle cx="{cx+3*k:.1f}" cy="{cy-4.2}" r="3.4" fill="#FFFFFF"/>'
                f'<circle cx="{cx-2.6*k:.1f}" cy="{cy+4.4}" r="1.6" fill="#FFFFFF"/>')
    if kind == "happy":   # ^ ^ closed smiling eyes
        w = 7.5 * k
        return f'<path d="M{cx-w:.1f},{cy+3} Q{cx:.1f},{cy-9} {cx+w:.1f},{cy+3}" fill="none" stroke="{INK}" stroke-width="3.6" stroke-linecap="round"/>'
    if kind == "squeeze":  # > <  giggle eyes (direction set via k sign)
        d = 1 if k > 0 else -1
        return (f'<path d="M{cx-6*d},{cy-6} L{cx+5*d},{cy} L{cx-6*d},{cy+6}" fill="none" stroke="{INK}" '
                f'stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>')
    return ""


def beak_svg(pid, mode, bx, by, o, gape):
    """Upper / lower beak are separate pieces; the lower one hinges so Pip can talk."""
    s = ""
    if mode == "front":
        # mouth interior (behind beaks), grows with opening
        if o > 0:
            s += (f'<g id="{pid}-mouth"><ellipse cx="{bx}" cy="{by+5+o*4:.1f}" rx="{8+o*1.5:.1f}" ry="{1.5+o*6:.1f}" fill="{C["mouth"]}"/>'
                  f'<ellipse cx="{bx}" cy="{by+8+o*7:.1f}" rx="{4+o*1.5:.1f}" ry="{1+o*2.4:.1f}" fill="{C["tongue"]}"/></g>')
        s += (f'<g id="{pid}-beak-lower" transform="translate(0 {o*10:.1f})" {P}>'
              f'<path d="M{bx-9},{by+4} Q{bx},{by+6} {bx+9},{by+4} Q{bx+3},{by+12} {bx},{by+15} Q{bx-3},{by+12} {bx-9},{by+4} Z" fill="{C["beakD"]}"/></g>')
        s += (f'<g id="{pid}-beak-upper" {P}>'
              f'<path d="M{bx-12},{by-1} Q{bx},{by-6} {bx+12},{by-1} Q{bx+5},{by+6} {bx},{by+9} Q{bx-5},{by+6} {bx-12},{by-1} Z" fill="{C["beak"]}"/></g>')
        if gape:
            s += f'<g id="{pid}-gape" fill="none" stroke="{C["brow"]}" stroke-width="2" stroke-linecap="round" opacity="0.75">'
            for sx in (-1, 1):
                x0 = bx + sx * 12
                if gape == "smile":
                    s += f'<path d="M{x0},{by} q{sx*3},{0.5} {sx*4.5},{-3}"/>'
                elif gape == "frown":
                    s += f'<path d="M{x0},{by+1} q{sx*3},{0} {sx*4},{3}"/>'
            s += '</g>'
        return s
    if mode == "q34":
        inner = beak_svg(pid, "front", 0, 0, o, gape)
        return f'<g id="{pid}-beak" transform="translate({bx} {by}) rotate(-14) scale(0.92 1)">{inner}</g>'
    # profile beak (side)
    sx = 0.85
    t = f'translate({bx} {by}) scale({sx} 1)'
    s += f'<g id="{pid}-beak" transform="{t}">'
    if o > 0:
        s += (f'<g id="{pid}-mouth"><path d="M-2,2 L{18+o*2:.1f},{2+o*3:.1f} L-2,{4+o*10:.1f} Z" fill="{C["mouth"]}"/>'
              f'<ellipse cx="4" cy="{4+o*6:.1f}" rx="5" ry="{1+o*2:.1f}" fill="{C["tongue"]}"/></g>')
    s += (f'<g id="{pid}-beak-lower" transform="rotate({o*24:.1f} -2 2)" {P}>'
          f'<path d="M-4,1 Q10,1 21,4 Q10,10 -3,9 Z" fill="{C["beakD"]}"/></g>')
    s += (f'<g id="{pid}-beak-upper" {P}>'
          f'<path d="M-5,-9 Q12,-9 27,2 Q12,4 -5,3 Z" fill="{C["beak"]}"/></g>')
    if gape:
        if gape == "smile":
            s += f'<path id="{pid}-gape" d="M-3,3 q-4,0 -6,-4" fill="none" stroke="{C["brow"]}" stroke-width="2.2" stroke-linecap="round"/>'
        elif gape == "frown":
            s += f'<path id="{pid}-gape" d="M-3,3 q-4,0 -6,4" fill="none" stroke="{C["brow"]}" stroke-width="2.2" stroke-linecap="round"/>'
    return s + '</g>'


def wing(pid, side, px, py, ang, front=True, far=False, length=0.88):
    """Wing piece, origin = shoulder pivot; 0deg = hanging down. ang = outward lift
    (positive swings the tip away from the body for L/R; for 'S' (side view) positive swings back/up)."""
    rot = ang if side in ("L", "S") else -ang
    col = C["backD"] if far else C["wing"]
    L = 66 * length
    shape = (f'M-15,0 C-21,{L*0.4:.1f} -13,{L*0.8:.1f} 0,{L:.1f} C13,{L*0.8:.1f} 21,{L*0.4:.1f} 15,0 C10,-11 -10,-11 -15,0 Z')
    s = f'<g id="{pid}-wing-{side}" transform="translate({px} {py}) rotate({rot})"><g {P}>'
    s += f'<path d="{shape}" fill="{col}"/>'
    if not far:
        s += (f'<path d="M-17.5,{L*0.25:.1f} Q0,{L*0.36:.1f} 17.5,{L*0.25:.1f} L17,{L*0.36:.1f} Q0,{L*0.47:.1f} -17,{L*0.36:.1f} Z" fill="{C["bar"]}"/>'
              f'<path d="M-15,{L*0.56:.1f} Q0,{L*0.66:.1f} 15,{L*0.56:.1f} C12,{L*0.82:.1f} 6,{L*0.92:.1f} 0,{L:.1f} C-6,{L*0.92:.1f} -12,{L*0.82:.1f} -15,{L*0.56:.1f} Z" fill="{C["wingD"]}"/>'
              f'<path d="M0,{L*0.62:.1f} L0,{L*0.95:.1f}" stroke="{C["wing"]}" stroke-width="2.4" stroke-linecap="round"/>')
    s += '</g></g>'
    return s


def tail(pid, px, py, ang, k=1.0):
    feathers = ''.join(
        f'<path d="M-6,0 C-8,22 -6,40 0,48 C6,40 8,22 6,0 Z" fill="{c}" transform="rotate({a})"/>'
        for a, c in ((-22, C["tail"]), (22, C["tail"]), (0, C["wingD"])))
    return f'<g id="{pid}-tail" transform="translate({px} {py}) rotate({ang}) scale({k})"><g {P}>{feathers}</g></g>'


def feet(pid, legs, mode, toe_dir, lift=0):
    s = f'<g id="{pid}-feet" {P}>'
    for lx, k in legs:
        col = C["feet"] if k >= 1 else C["feetD"]
        if mode == "tuck":
            s += f'<ellipse cx="{lx+toe_dir*3}" cy="-14" rx="8" ry="5" fill="{col}"/>'
            continue
        if mode == "dangle":
            s += (f'<path d="M{lx},-14 L{lx-toe_dir*4-2},6" stroke="{col}" stroke-width="5" stroke-linecap="round"/>'
                  f'<ellipse cx="{lx-toe_dir*4-2}" cy="9" rx="5" ry="3.6" fill="{col}"/>')
            continue
        s += f'<path d="M{lx},-14 L{lx},-3" stroke="{col}" stroke-width="5.5" stroke-linecap="round"/>'
        if mode == "perch":
            # toes curl over the twig (drawn as a hook)
            s += f'<path d="M{lx-7},-2 Q{lx},-6 {lx+7},-2 Q{lx+9},4 {lx+4},6" fill="none" stroke="{col}" stroke-width="5" stroke-linecap="round"/>'
            continue
        if toe_dir == 0:
            for tx, ty, rr in ((-6, -2, 25), (0, -1, 0), (6, -2, -25)):
                s += f'<ellipse cx="{lx+tx}" cy="{ty}" rx="3.4" ry="5" transform="rotate({rr} {lx+tx} {ty})" fill="{col}"/>'
        else:
            s += (f'<ellipse cx="{lx+toe_dir*6}" cy="-2" rx="7" ry="3.3" fill="{col}"/>'
                  f'<ellipse cx="{lx+toe_dir*4}" cy="0" rx="6" ry="3" transform="rotate({toe_dir*18} {lx+toe_dir*4} 0)" fill="{col}"/>'
                  f'<ellipse cx="{lx-toe_dir*5}" cy="-2" rx="4" ry="2.6" fill="{col}"/>')
    return s + '</g>'


def scarf(pid, view, tail_ang, flutter=0):
    s = f'<g id="{pid}-scarf" {P}>'
    if view == "front":
        band = "M-45,-93 C-25,-80 25,-80 45,-93 L47,-76 C25,-60 -25,-60 -47,-76 Z"
        ribs = [(x, -86 + 0.0045 * x * x * 0 + (12 - abs(x) * 0.12)) for x in range(-38, 40, 8)]
        knot, tx = (24, -73), 24
    elif view == "q34":
        band = "M-40,-93 C-18,-80 30,-80 50,-92 L51,-75 C30,-60 -18,-60 -42,-76 Z"
        ribs = [(x, -86 + (10 - abs(x - 8) * 0.12)) for x in range(-32, 46, 8)]
        knot, tx = (34, -73), 34
    elif view == "side":
        band = "M-22,-95 C0,-80 30,-80 50,-90 L50,-73 C30,-60 0,-60 -26,-77 Z"
        ribs = [(x, -86 + (8 - abs(x - 14) * 0.12)) for x in range(-16, 46, 8)]
        knot, tx = (-20, -84), -20
    else:  # back
        band = "M-46,-90 C-24,-98 24,-98 46,-90 L46,-73 C24,-81 -24,-81 -46,-73 Z"
        ribs = [(x, -86 - 4 + abs(x) * 0.08) for x in range(-38, 40, 8)]
        knot, tx = (-30, -80), -30
    s += f'<path d="{band}" fill="{C["scarf"]}"/>'
    s += ''.join(f'<path d="M{x},{y-4:.1f} L{x},{y+5:.1f}" stroke="{C["scarfD"]}" stroke-width="2" stroke-linecap="round" opacity="0.8"/>' for x, y in ribs)
    s += '</g>'
    # hanging tail end, pivots at the knot so it can flutter
    kx, ky = knot
    s += (f'<g id="{pid}-scarf-end" transform="translate({kx} {ky}) rotate({tail_ang + flutter})"><g {P}>'
          f'<path d="M-8,-2 L8,-2 L9,36 L-7,38 Z" fill="{C["scarf"]}"/>'
          f'<path d="M-8.4,21 L8.6,20 L8.8,27 L-8,28 Z" fill="{C["scarfS"]}"/>'
          + ''.join(f'<rect x="{fx-1.6}" y="36" width="3.4" height="7" rx="1.5" fill="{C["scarfD"]}" transform="rotate({fx*1.2} {fx} 36)"/>' for fx in (-5, -1, 3, 7))
          + f'<path d="M-2,4 L-2,34 M3,4 L3,34" stroke="{C["scarfD"]}" stroke-width="1.6" opacity="0.6"/>'
          + '</g></g>')
    if view != "back":
        s += f'<g id="{pid}-scarf-knot" {P}><ellipse cx="{kx}" cy="{ky}" rx="9" ry="8" fill="{C["scarfD"]}"/><ellipse cx="{kx-1}" cy="{ky-1}" rx="6" ry="5" fill="{C["scarf"]}"/></g>'
    return s


def head(pid, view, ex, g):
    hx, hy = g["hx"], g["hy"]
    tilt = ex.get("tilt", 0)
    s = f'<g id="{pid}-head" transform="rotate({tilt} 0 -84)">'
    # head base
    s += f'<g id="{pid}-head-base" {P}><circle cx="{hx}" cy="{hy}" r="47" fill="{C["back"]}"/></g>'
    if view == "back":
        s += (f'<g id="{pid}-cap" {P}><path d="M{hx-47},{hy-2} C{hx-47},{hy-34} {hx-26},{hy-48} {hx},{hy-48} C{hx+26},{hy-48} {hx+47},{hy-34} {hx+47},{hy-2} '
              f'C{hx+30},{hy+18} {hx-30},{hy+18} {hx-47},{hy-2} Z" fill="{C["cap"]}"/></g>')
        s += tuft(pid, hx, hy, view)
        return s + '</g>'
    fx, fy, frx, fry = g["fx"], g["fy"], g["frx"], g["fry"]
    # cream face
    s += f'<g id="{pid}-face" {P}><ellipse cx="{fx}" cy="{fy}" rx="{frx}" ry="{fry}" fill="{C["belly"]}"/></g>'
    # grey cheek patch(es)
    s += f'<g id="{pid}-cheek" {P}>' + ''.join(
        f'<ellipse cx="{cx}" cy="-101" rx="{9*k:.1f}" ry="7.5" fill="{C["cheek"]}"/>' for cx, k in g["cheeks"]) + '</g>'
    # cap (chestnut) -- view specific
    if view == "front":
        cap = (f'M-46,-128 C-44,-152 -26,-165 0,-165 C26,-165 44,-152 46,-128 '
               f'C40,-138 30,-143 16,-144 Q6,-144 0,-140 Q-6,-144 -16,-144 C-30,-143 -40,-138 -46,-128 Z')
    elif view == "q34":
        cap = (f'M-41,-120 C-44,-150 -20,-164 5,-164 C30,-164 50,-150 51,-128 '
               f'C46,-138 37,-143 26,-144 Q18,-144 13,-140 Q6,-144 -4,-143 C-20,-140 -33,-132 -41,-120 Z')
    else:  # side
        cap = (f'M55,-136 C48,-156 24,-166 4,-163 C-20,-158 -36,-138 -34,-114 C-33,-104 -30,-98 -27,-94 '
               f'C-22,-110 -10,-126 6,-136 C22,-146 42,-146 55,-136 Z')
    s += f'<g id="{pid}-cap" {P}><path d="{cap}" fill="{C["cap"]}"/></g>'
    s += tuft(pid, hx, hy, view)
    # blush
    bo = ex.get("blush", 0.5)
    s += f'<g id="{pid}-blush">' + ''.join(
        f'<ellipse cx="{bx}" cy="-93" rx="7.5" ry="5.2" fill="{BLUSH}" opacity="{bo}"/>' for bx in g["blush"]) + '</g>'
    # eyes, each separate
    esc = ex.get("ey_scale", 1.0)
    for i, (exx, k) in enumerate(g["eyes"]):
        kind = ex["eyes"]
        kk = k
        if kind == "squeeze":
            kk = 1 if exx < g["fx"] else -1
            if view != "front" and i == 1:
                kk = -1
        name = "eye-L" if exx < g["fx"] or len(g["eyes"]) == 1 else "eye-R"
        s += f'<g id="{pid}-{name}">{eye(exx, g["ey"], kind, kk, ex["look"], esc)}</g>'
    # brows, each separate (dy, tilt): tilt>0 = inner end up (worried), <0 = inner end down (determined)
    (dyl, tl), (dyr, tr) = ex["brows"]
    bys = g["ey"] - 16
    brs = []
    if len(g["eyes"]) == 2:
        (xl, kl), (xr, kr) = g["eyes"]
        brs = [("L", xl, kl, dyl, -tl), ("R", xr, kr, dyr, tr)]
    else:
        (xr, kr), = g["eyes"]
        brs = [("R", xr, kr, dyr, tr)]
    for nm, bx, k, dy, rot in brs:
        s += (f'<g id="{pid}-brow-{nm}" transform="rotate({rot} {bx} {bys+dy})">'
              f'<ellipse cx="{bx-0.6}" cy="{bys+dy+1.6}" rx="{7.5*k:.1f}" ry="3" fill="#3A2418" opacity="0.18"/>'
              f'<ellipse cx="{bx}" cy="{bys+dy}" rx="{7.5*k:.1f}" ry="3" fill="{C["brow"]}"/></g>')
    # beak
    bx, by = g["beak"]
    s += beak_svg(pid, g["beak_mode"], bx, by, ex["beak"], ex["gape"])
    return s + '</g>'


def tuft(pid, hx, hy, view):
    if view == "side":
        base = (hx - 2, hy - 45)
        rots = (-40, -15, 8)
    elif view == "back":
        base = (hx, hy - 46)
        rots = (-22, 0, 22)
    elif view == "q34":
        base = (hx + 2, hy - 46)
        rots = (-30, -8, 14)
    else:
        base = (hx, hy - 46)
        rots = (-24, -2, 20)
    bx, by = base
    lens = (15, 20, 13)
    return (f'<g id="{pid}-tuft" {P}>' + ''.join(
        f'<ellipse cx="{bx}" cy="{by - l/2 + 3:.1f}" rx="5" ry="{l/2+1:.1f}" transform="rotate({r} {bx} {by+3})" fill="{C["cap"]}"/>'
        for r, l in zip(rots, lens)) + '</g>')


def pip(pid, x, y, s=1.0, view="front", expr="neutral", wings=None, tail_ang=None,
        feet_mode="stand", scarf_ang=None, scarf_flutter=0, body_rot=0, flip=False, extra_expr=None, far_wing_over=False, wing_len=0.88):
    """Draw Pip. view: front|q34|side|back.  expr: key of EXPR (or override dict via extra_expr).
    wings: dict side->angle (outward lift). body_rot rotates the whole bird around its centre."""
    g = VIEWS[view]
    ex = dict(EXPR[expr])
    if extra_expr:
        ex.update(extra_expr)
    fl = -s if flip else s
    out = f'<g id="{pid}" transform="translate({x} {y}) scale({fl} {s}) rotate({body_rot} 0 -70)">'
    wd = {"front": {"L": 12, "R": 12}, "q34": {"L": 10, "R": 14}, "side": {"S": 58}, "back": {"L": 10, "R": 10}}[view]
    if wings:
        wd.update(wings)
    # far wing (behind body)
    tx, ty, tang, tover = g["tail"] if g["tail"] else (0, 0, 0, None)
    if tail_ang is not None:
        tang = tail_ang
    behind = []
    front_w = []
    for side, px, py, over in g["wings"]:
        (front_w if (over or far_wing_over) else behind).append((side, px, py, over))
    if tover is False:
        out += tail(pid, tx, ty, tang)
    for side, px, py, over in behind:
        out += wing(pid, side, px, py, wd[side], far=abs(wd[side]) < 60, length=wing_len)
    if view == "side" and "F" in wd:   # far wing visible in flight (side view)
        out += wing(pid, "F", 4, -88, wd["F"], far=True, length=wing_len)
    out += feet(pid, g["legs"], feet_mode, g["toe_dir"])
    bx, by, brx, bry, brot = g["body"]
    out += f'<g id="{pid}-body" {P}><ellipse cx="{bx}" cy="{by}" rx="{brx}" ry="{bry}" transform="rotate({brot} {bx} {by})" fill="{C["back"]}"/></g>'
    if False:
        out += (f'<g id="{pid}-back-streaks" {P}>' + ''.join(
            f'<path d="M{cx-4},{cy} Q{cx},{cy-6} {cx+4},{cy} Q{cx},{cy+12} {cx-4},{cy} Z" fill="{C["backD"]}"/>'
            for cx, cy in ((-14, -66), (0, -70), (14, -66))) + '</g>')
    if g["belly"]:
        ex_, ey_, erx, ery = g["belly"]
        out += (f'<g id="{pid}-belly" {P}><ellipse cx="{ex_}" cy="{ey_}" rx="{erx}" ry="{ery}" fill="{C["belly"]}"/>'
                + '</g>')
    if tover:
        out += tail(pid, tx, ty, tang, k=0.78)
    sang = scarf_ang if scarf_ang is not None else {"front": 8, "q34": 10, "side": 28, "back": -6}[view]
    out += head(pid, view, ex, g)
    out += scarf(pid, view, sang, scarf_flutter)
    for side, px, py, over in front_w:
        out += wing(pid, side, px, py, wd[side], length=wing_len)
    return out + '</g>'


# ------------------------------------------------------------------ SHEET
FONT = "'Arial Rounded MT Bold','SF Pro Rounded',ui-rounded,'Nunito','Varela Round',system-ui,sans-serif"
O = []
a = O.append


def label(x, y, t, size=17, col="#6B4A35", anchor="middle", weight="normal", ls=2):
    a(f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" fill="{col}" text-anchor="{anchor}" '
      f'font-weight="{weight}" letter-spacing="{ls}">{t}</text>')


def card(cid, x, y, w, h, title=None):
    a(f'<g id="{cid}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="#FBF4E4" filter="url(#card)"/>')
    if title:
        a(f'<rect x="{x+22}" y="{y-14}" width="{len(title)*11.5+34}" height="30" rx="15" fill="{C["scarf"]}" filter="url(#piece)"/>')
        label(x + 22 + (len(title) * 11.5 + 34) / 2, y + 7, title, 15, "#FFF4E2", ls=2.5)
    a('</g>')


def ground(x, y, w, col="#D9C7A4"):
    a(f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="{w*0.13:.1f}" fill="#5A3E28" opacity="0.16" filter="url(#blur2)"/>')


defs = f'''<defs>
{FILTERS}
  <filter id="card" x="-10%" y="-10%" width="120%" height="125%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="4" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves="3" seed="23" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="g"/>
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope="0.18" intercept="0.88"/><feFuncG type="linear" slope="0.18" intercept="0.88"/>
      <feFuncB type="linear" slope="0.18" intercept="0.88"/><feFuncA type="linear" slope="0" intercept="1"/>
    </feComponentTransfer>
    <feBlend in="cut" in2="g2" mode="multiply" result="tex"/>
    <feComposite in="tex" in2="cut" operator="in" result="paper"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/>
    <feOffset in="b" dx="-3" dy="6" result="bo"/>
    <feFlood flood-color="#6B4A30" flood-opacity="0.22"/>
    <feComposite in2="bo" operator="in" result="sh"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="paper"/></feMerge>
  </filter>
  <radialGradient id="bgWarm" cx="960" cy="420" r="1250" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#F7EDD8"/><stop offset="1" stop-color="#EAD9B9"/>
  </radialGradient>
  <radialGradient id="heroGlow" cx="310" cy="470" r="330" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#FFF6DE" stop-opacity="1"/><stop offset="1" stop-color="#FFF6DE" stop-opacity="0"/>
  </radialGradient>
</defs>'''
a(defs)
a('<rect width="1920" height="1080" fill="url(#bgWarm)" filter="url(#paperSky)"/>')

# ---- header
label(40, 52, "PIP", 30, C["scarf"], "start", ls=6)
label(112, 52, "· OFFICIAL CHARACTER SHEET  ·  kids' Bible stories  ·  “you are worth more than many sparrows” — Matthew 10:29–31",
      17, "#8A6A50", "start", ls=1.2)
label(1880, 52, "STYLE A · LAYERED PAPER DIORAMA", 15, "#A08468", "end", ls=2.5)

# ---- 1. HERO
card("hero-card", 30, 90, 560, 690)
a('<rect x="30" y="90" width="560" height="690" rx="22" fill="url(#heroGlow)"/>')
# paper hill the hero stands on
a(f'<g id="hero-hill" filter="url(#paperMid)"><path d="M70,700 C150,640 260,628 330,632 C420,636 500,660 552,700 L552,760 L70,760 Z" fill="#9DC46A"/></g>')
a(f'<g {P}><path d="M90,760 C170,712 280,704 360,708 C440,712 500,730 552,760 Z" fill="#83B257"/></g>')
for fx2, fy2 in ((135, 712), (505, 718)):
    a(f'<g {P}><g fill="#FFF8EC" transform="translate({fx2} {fy2})"><circle cx="0" cy="-6" r="5"/><circle cx="6" cy="-2" r="5"/><circle cx="4" cy="5" r="5"/><circle cx="-4" cy="5" r="5"/><circle cx="-6" cy="-2" r="5"/></g><circle cx="{fx2}" cy="{fy2}" r="3.4" fill="#F2B84B"/></g>')
a(pip("pip-hero", 318, 690, 2.2, view="q34", expr="brave", extra_expr=dict(brows=((-3, 3), (-4, 3)), beak=0.35), wings={"R": 125, "L": 14}, scarf_ang=18, scarf_flutter=6))
a(f'<text x="70" y="205" font-family="{FONT}" font-size="128" fill="{C["scarf"]}" filter="url(#piece)" letter-spacing="2">Pip</text>')
label(74, 262, "the little sparrow who asks", 21, "#7A5A42", "start", ls=0.5)
label(74, 288, "the questions kids are thinking", 21, "#7A5A42", "start", ls=0.5)

# ---- 2. TURNAROUND
card("turn-card", 620, 90, 1270, 300, "TURNAROUND")
for i, (v, lab) in enumerate((("front", "FRONT"), ("q34", "3/4"), ("side", "SIDE"), ("back", "BACK"))):
    cx = 620 + 160 + i * 317
    ground(cx, 348, 80)
    a(pip(f"pip-turn-{v}", cx, 346, 1.3, view=v, expr="neutral"))
    label(cx, 376, lab, 15)

# ---- 3. EXPRESSIONS
card("expr-card", 620, 410, 1270, 290, "EXPRESSIONS")
exprs = [("curious", "q34", "CURIOUS"), ("amazed", "front", "AMAZED"), ("giggling", "front", "GIGGLING"),
         ("worried", "front", "WORRIED"), ("thinking", "q34", "THINKING"), ("happy", "front", "HAPPY")]
for i, (e, v, lab) in enumerate(exprs):
    cx = 620 + 112 + i * 209
    clip = f'clipE{i}'
    a(f'<clipPath id="{clip}"><rect x="{cx-96}" y="428" width="192" height="234" rx="16"/></clipPath>')
    a(f'<rect x="{cx-96}" y="428" width="192" height="234" rx="16" fill="#F3E6CC"/>')
    kw = {}
    if e == "thinking":
        kw["wings"] = {"L": -100}
        kw["wing_len"] = 0.8
        kw["far_wing_over"] = False
    if e == "amazed":
        kw["wings"] = {"L": 60, "R": 60}
    if e == "giggling":
        kw["wings"] = {"L": -18, "R": -18}
    if e == "worried":
        kw["wings"] = {"L": -34, "R": -34}
    if e == "happy":
        kw["wings"] = {"L": 30, "R": 30}
    a(f'<g clip-path="url(#{clip})">' + pip(f"pip-expr-{e}", cx, 712, 1.5, view=v, expr=e, **kw))
    # little paper props that support the emotion
    if e == "curious":
        a(f'<text x="{cx+58}" y="488" font-family="{FONT}" font-size="40" fill="{C["scarf"]}" filter="url(#piece)">?</text>')
    if e == "amazed":
        for sx2, sy2, r in ((cx-70, 470, 9), (cx+72, 462, 11), (cx+80, 500, 6)):
            a(f'<path d="M{sx2},{sy2-r} Q{sx2},{sy2} {sx2+r},{sy2} Q{sx2},{sy2} {sx2},{sy2+r} Q{sx2},{sy2} {sx2-r},{sy2} Q{sx2},{sy2} {sx2},{sy2-r} Z" fill="#F2B84B" filter="url(#piece)"/>')
    if e == "giggling":
        a(f'<text x="{cx+50}" y="470" font-family="{FONT}" font-size="20" fill="#8A6A50" transform="rotate(12 {cx+50} 470)">hee!</text>')
        a(f'<text x="{cx-88}" y="478" font-family="{FONT}" font-size="17" fill="#8A6A50" transform="rotate(-12 {cx-88} 478)">hee</text>')
    if e == "worried":
        a(f'<path d="M{cx+62},452 Q{cx+70},466 {cx+70},472 A8,8 0 0 1 {cx+54},472 Q{cx+54},466 {cx+62},452 Z" fill="#A9D2EA" filter="url(#piece)"/>')
    if e == "thinking":
        for j, (dx2, dy2, r) in enumerate(((58, 480, 4.5), (68, 462, 6.5), (80, 440, 9))):
            a(f'<circle cx="{cx+dx2}" cy="{dy2}" r="{r}" fill="#FFF8EC" filter="url(#piece)"/>')
    if e == "happy":
        a(f'<path d="M{cx+64},466 a6,6 0 0 1 9,-5 a6,6 0 0 1 9,5 q0,7 -9,13 q-9,-6 -9,-13 Z" fill="{BLUSH}" filter="url(#piece)"/>')
    a('</g>')
    label(cx, 685, lab, 15)

# ---- 4. POSES
card("pose-card", 620, 720, 1270, 330, "POSES")
pcx = [620 + 125 + i * 255 for i in range(5)]
# flying -- front view, wings up
cx = pcx[0]
a(f'<g fill="none" stroke="#E7D6B6" stroke-width="5" stroke-linecap="round" filter="url(#piece)"><path d="M{cx-70},960 q-10,20 -4,40"/><path d="M{cx+70},960 q10,20 4,40"/></g>')
a(pip("pip-pose-fly", cx, 960, 1.08, view="front", expr="happy", wings={"L": 150, "R": 150}, wing_len=1.05,
      feet_mode="tuck", scarf_ang=-30, scarf_flutter=0))
label(cx, 1030, "FLYING", 15)
# gliding -- q34, wings spread, tilted
cx = pcx[1]
a(f'<g fill="none" stroke="#E7D6B6" stroke-width="5" stroke-linecap="round" filter="url(#piece)"><path d="M{cx-120},880 l40,6"/><path d="M{cx-130},910 l46,2"/><path d="M{cx-116},940 l36,-2"/></g>')
a(pip("pip-pose-glide", cx + 8, 975, 1.08, view="q34", expr="talk", extra_expr=dict(beak=0.2, eyes="happy"),
      wings={"L": 96, "R": 92}, wing_len=1.1, feet_mode="tuck", scarf_ang=78, scarf_flutter=0, body_rot=12, far_wing_over=False))
label(cx, 1030, "GLIDING", 15)
# perched on a twig
cx = pcx[2]
a(f'<g id="twig" {P}><path d="M{cx-105},968 C{cx-40},958 {cx+40},962 {cx+110},952" fill="none" stroke="#7E5233" stroke-width="9" stroke-linecap="round"/>'
  f'<path d="M{cx+60},958 q18,-14 30,-30" fill="none" stroke="#7E5233" stroke-width="5" stroke-linecap="round"/>'
  f'<ellipse cx="{cx+92}" cy="924" rx="13" ry="6" transform="rotate(-50 {cx+92} 924)" fill="#7D9B4A"/>'
  f'<ellipse cx="{cx-82}" cy="978" rx="14" ry="6" transform="rotate(30 {cx-82} 978)" fill="#8FAE5A"/></g>')
a(pip("pip-pose-perch", cx - 4, 964, 1.08, view="q34", expr="neutral", feet_mode="perch",
      extra_expr=dict(eyes="open", look=(1, 0))))
label(cx, 1030, "PERCHED", 15)
# talking / explaining -- wing gesture
cx = pcx[3]
ground(cx, 990, 60)
a(pip("pip-pose-talk", cx - 6, 988, 1.08, view="q34", expr="talk", wings={"R": 128, "L": 22}))
a(f'<g {P}><path d="M{cx+62},818 h56 a14,14 0 0 1 14,14 v14 a14,14 0 0 1 -14,14 h-30 l-12,12 v-12 h-14 a14,14 0 0 1 -14,-14 v-14 a14,14 0 0 1 14,-14 Z" fill="#FFF8EC"/></g>')
a(f'<g fill="{C["scarf"]}"><circle cx="{cx+78}" cy="839" r="3.6"/><circle cx="{cx+92}" cy="839" r="3.6"/><circle cx="{cx+106}" cy="839" r="3.6"/></g>')
label(cx, 1030, "TALKING", 15)
# hopping -- in the air, feet dangling, little dust puffs
cx = pcx[4]
ground(cx, 990, 50)
a(f'<g fill="none" stroke="#D9C29C" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10"><path d="M{cx-110},985 Q{cx-60},890 {cx-14},950"/></g>')
for dx2, r in ((-30, 9), (-14, 6), (22, 7)):
    a(f'<circle cx="{cx+dx2}" cy="984" r="{r}" fill="#EFE2C6" filter="url(#piece)"/>')
a(pip("pip-pose-hop", cx + 6, 945, 1.08, view="side", expr="happy", wings={"S": 78}, feet_mode="dangle",
      scarf_ang=58, body_rot=-8, extra_expr=dict(eyes="open")))
label(cx, 1030, "HOPPING", 15)

# ---- 5. SIZE + 6. PALETTE
card("size-card", 30, 800, 560, 250, "SIZE & PALETTE")
# adult silhouette (robed, Bible-era) holding out an open hand -- Pip perches on it
sx0, sy0 = 105, 1030
a(f'<g id="adult-silhouette" filter="url(#piece)" fill="#BCA992">'
  f'<circle cx="{sx0}" cy="{sy0-188}" r="21"/>'
  f'<path d="M{sx0-30},{sy0-160} Q{sx0},{sy0-170} {sx0+30},{sy0-160} C{sx0+38},{sy0-120} {sx0+40},{sy0-60} {sx0+46},{sy0} L{sx0-46},{sy0} C{sx0-40},{sy0-60} {sx0-38},{sy0-120} {sx0-30},{sy0-160} Z"/>'
  f'<path d="M{sx0+18},{sy0-158} C{sx0+44},{sy0-140} {sx0+70},{sy0-128} {sx0+92},{sy0-124} L{sx0+92},{sy0-110} C{sx0+66},{sy0-112} {sx0+36},{sy0-122} {sx0+16},{sy0-134} Z"/>'
  f'<path d="M{sx0+88},{sy0-124} Q{sx0+104},{sy0-128} {sx0+118},{sy0-122} Q{sx0+112},{sy0-110} {sx0+92},{sy0-110} Z"/></g>')
a(pip("pip-size", sx0 + 104, sy0 - 124, 0.21, view="q34", expr="happy"))
a(f'<path d="M{sx0+136},{sy0-124} L{sx0+136},{sy0-161}" stroke="#8A6A50" stroke-width="1.5"/>'
  f'<path d="M{sx0+131},{sy0-124} h10 M{sx0+131},{sy0-161} h10" stroke="#8A6A50" stroke-width="1.5"/>')
label(sx0 + 146, sy0 - 148, "Pip ≈ 15 cm", 14, "#7A5A42", "start", ls=0.5)
label(sx0 + 146, sy0 - 130, "about one hand", 12, "#8A6A50", "start", ls=0.5)
label(sx0 + 112, sy0 - 64, "tiny-size check", 11, "#A08468", "start", ls=1)
a(pip("pip-size-thumb1", sx0 + 130, sy0 - 6, 0.3, view="front", expr="happy"))
a(pip("pip-size-thumb2", sx0 + 182, sy0 - 6, 0.3, view="side", expr="neutral"))
a(pip("pip-size-thumb3", sx0 + 226, sy0 - 6, 0.22, view="q34", expr="curious"))
# palette swatches
pal = [("cap", "chestnut cap"), ("back", "sparrow brown"), ("belly", "cream belly"), ("cheek", "grey cheek"),
       ("wingD", "wing streak"), ("beak", "beak"), ("feet", "feet"), ("scarf", "madder scarf")]
for i, (k, nm) in enumerate(pal):
    col = i % 2
    row = i // 2
    px = 368 + col * 112
    py = 846 + row * 48
    a(f'<circle cx="{px}" cy="{py}" r="15" fill="{C[k]}" filter="url(#piece)"/>')
    label(px + 21, py - 1, nm, 11, "#6B4A35", "start", ls=0.2)
    label(px + 21, py + 13, C[k], 10, "#A08468", "start", ls=0.5)

html = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Pip the Sparrow - Character Sheet</title>
<style>
  html, body {{ margin: 0; padding: 0; background: #EAD9B9; }}
  svg {{ display: block; width: 1920px; height: 1080px; }}
</style>
</head>
<body>
<!-- Puppet notes: every Pip instance is <g id="pip-..."> with sub-pieces
     -tail (pivot at rump), -wing-L / -wing-R / -wing-S (pivot = shoulder, 0deg hanging),
     -feet, -body, -belly, -head (rotate around neck 0,-84) containing -head-base, -face, -cheek,
     -cap, -tuft, -blush, -eye-L / -eye-R, -brow-L / -brow-R, -mouth, -beak-lower (hinge), -beak-upper,
     then -scarf, -scarf-end (pivot at knot, flutter), -scarf-knot. Generated by pip-gen.py pip(). -->
<svg id="sheet" xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
{chr(10).join(O)}
</svg>
</body>
</html>
'''
open(OUT, "w").write(html)
print("wrote", OUT, len(html))
