#!/usr/bin/env python3
"""Pip the sparrow as separate paper pieces, ported from D/generators/pip-gen.py.

Every piece is drawn in Pip's local frame at scale 1 (sheet units: origin = ground
point between the feet, Pip ~175 units tall, +x = viewer right), exactly where
pip-gen.py's pip() draws it in the default pose, but UNROTATED: wings hang straight
down (0 deg), the tail and scarf end are at 0 deg, the lower beak is closed.
Remotion (P/src/kit/Pip.tsx) then rotates them about their pivots.

piece names:  pip/<view>-<part>   view in front | 3q | side | back
Each spec: dict(name, svg, pivot=(x, y) sheet units or None (= bbox centre), shadow=bool)
Hidden parts (a view that does not show a part) are listed in HIDDEN.

Geometry, palette and shapes are copied from pip-gen.py; keep them in sync.
"""

P = 'filter="url(#piece)"'
INK = "#2B1A14"
BLUSH = "#E8705C"

C = dict(
    back="#B27646", backD="#94603A", cap="#8A4528", capD="#6E3520", belly="#F4E6CA",
    cheek="#D2CBC1", wing="#9C6038", wingD="#6B3C22", bar="#F6EAD0", tail="#7C4A2C",
    beak="#EDAE45", beakD="#D38F2C", mouth="#7A2E2A", tongue="#E8806E", feet="#DC9A70",
    feetD="#BF7C55", scarf="#B5413A", scarfD="#8E2F2B", scarfS="#F1DDB4", brow="#5E321F",
)

# pip-gen VIEWS, keyed by the piece view names (q34 -> 3q)
VIEWS = {
    "front": dict(hx=0, hy=-118, fx=0, fy=-104, frx=43, fry=39, eyes=[(-15, 1.0), (15, 1.0)], ey=-111,
                  beak=(0, -103), beak_mode="front", cheeks=[(-31, 1.0), (31, 1.0)], blush=[-24, 24],
                  body=(0, -58, 54, 50, 0), belly=(0, -47, 37, 37), wings=[("L", -45, -82, True), ("R", 45, -82, True)],
                  tail=None, legs=[(-15, 1), (15, 1)], toe_dir=0),
    "3q": dict(hx=5, hy=-117, fx=13, fy=-104, frx=40, fry=38, eyes=[(1, 1.0), (28, 0.82)], ey=-111,
               beak=(16, -101), beak_mode="q34", cheeks=[(-22, 1.0)], blush=[-8, 34],
               body=(0, -58, 54, 50, -4), belly=(12, -47, 32, 36), wings=[("R", 42, -82, False), ("L", -42, -82, True)],
               tail=(-30, -34, 64, False), legs=[(-10, 1), (18, 0.9)], toe_dir=1),
    "side": dict(hx=12, hy=-116, fx=26, fy=-103, frx=32, fry=36, eyes=[(34, 0.92)], ey=-111,
                 beak=(52, -106), beak_mode="side", cheeks=[(8, 1.0)], blush=[34],
                 body=(-4, -58, 57, 48, -8), belly=(16, -48, 30, 33), wings=[("S", -6, -84, True)],
                 tail=(-52, -50, 112, False), legs=[(-8, 0.85), (6, 1)], toe_dir=1),
    "back": dict(hx=0, hy=-118, body=(0, -58, 54, 50, 0), belly=None,
                 wings=[("L", -45, -82, True), ("R", 45, -82, True)],
                 tail=(0, -40, 0, True), legs=[(-15, 1), (15, 1)], toe_dir=0),
}
WING_LEN = 0.88
SIDE_FAR_WING = (4, -88)          # pip-gen: wing(pid, "F", 4, -88, ...)
NECK = (0, -84)                   # head rotates about this point
KNOTS = {"front": (24, -73), "3q": (34, -73), "side": (-20, -84), "back": (-30, -80)}

FACE_VIEWS = ("front", "3q", "side")
EYE_KINDS = ("open", "wide", "happy", "squeeze", "half", "closed")


# ------------------------------------------------------------------ shapes (ported)
def eye_svg(kind, k):
    """One eye centred on (0, 0). 'half' is the lowered cream lid ONLY (drawn over an
    'open' eye so the pupil can still look around under it); 'closed' is the blink."""
    cx = cy = 0
    rx, ry = 7.2 * k, 9.4
    if kind == "open":
        return (f'<ellipse cx="0" cy="0" rx="{rx:.1f}" ry="{ry:.1f}" fill="{INK}"/>'
                f'<circle cx="{2.4*k:.1f}" cy="-3.4" r="2.7" fill="#FFFFFF"/>')
    if kind == "half":
        return (f'<path d="M{cx-rx-2:.1f},{cy-ry-3:.1f} L{cx+rx+2:.1f},{cy-ry-3:.1f} L{cx+rx+2:.1f},{cy-2:.1f} '
                f'Q{cx:.1f},{cy+1:.1f} {cx-rx-2:.1f},{cy-2:.1f} Z" fill="{C["belly"]}"/>'
                f'<path d="M{cx-rx-1:.1f},{cy-2:.1f} Q{cx:.1f},{cy+1:.1f} {cx+rx+1:.1f},{cy-2:.1f}" fill="none" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>')
    if kind == "wide":
        rx, ry = rx * 1.3, ry * 1.25
        return (f'<ellipse cx="0" cy="0" rx="{rx:.1f}" ry="{ry:.1f}" fill="{INK}"/>'
                f'<circle cx="{3*k:.1f}" cy="-4.2" r="3.4" fill="#FFFFFF"/>'
                f'<circle cx="{-2.6*k:.1f}" cy="4.4" r="1.6" fill="#FFFFFF"/>')
    if kind == "happy":
        w = 7.5 * k
        return f'<path d="M{-w:.1f},3 Q0,-9 {w:.1f},3" fill="none" stroke="{INK}" stroke-width="3.6" stroke-linecap="round"/>'
    if kind == "squeeze":   # '>' (d = +1); Pip.tsx mirrors it for '<'
        return ('<path d="M-6,-6 L5,0 L-6,6" fill="none" stroke="' + INK +
                '" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>')
    if kind == "closed":    # blink: the lid line, slightly lower and curved down
        w = rx + 1
        return f'<path d="M{-w:.1f},1 Q0,5 {w:.1f},1" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'
    raise ValueError(kind)


def brow_svg(k):
    return (f'<ellipse cx="-0.6" cy="1.6" rx="{7.5*k:.1f}" ry="3" fill="#3A2418" opacity="0.18"/>'
            f'<ellipse cx="0" cy="0" rx="{7.5*k:.1f}" ry="3" fill="{C["brow"]}"/>')


def front_beak_parts(bx, by):
    """front-mode beak at o=0 -> dict part -> svg (same shapes as pip-gen beak_svg)."""
    o = 1.0  # mouth piece is drawn fully open; Pip.tsx scales it down with the opening
    mouth = (f'<ellipse cx="{bx}" cy="{by+5+o*4:.1f}" rx="{8+o*1.5:.1f}" ry="{1.5+o*6:.1f}" fill="{C["mouth"]}"/>'
             f'<ellipse cx="{bx}" cy="{by+8+o*7:.1f}" rx="{4+o*1.5:.1f}" ry="{1+o*2.4:.1f}" fill="{C["tongue"]}"/>')
    lower = (f'<g {P}><path d="M{bx-9},{by+4} Q{bx},{by+6} {bx+9},{by+4} Q{bx+3},{by+12} {bx},{by+15} '
             f'Q{bx-3},{by+12} {bx-9},{by+4} Z" fill="{C["beakD"]}"/></g>')
    upper = (f'<g {P}><path d="M{bx-12},{by-1} Q{bx},{by-6} {bx+12},{by-1} Q{bx+5},{by+6} {bx},{by+9} '
             f'Q{bx-5},{by+6} {bx-12},{by-1} Z" fill="{C["beak"]}"/></g>')
    gape = {}
    for kind in ("smile", "frown"):
        s = f'<g fill="none" stroke="{C["brow"]}" stroke-width="2" stroke-linecap="round" opacity="0.75">'
        for sx in (-1, 1):
            x0 = bx + sx * 12
            if kind == "smile":
                s += f'<path d="M{x0},{by} q{sx*3},{0.5} {sx*4.5},{-3}"/>'
            else:
                s += f'<path d="M{x0},{by+1} q{sx*3},{0} {sx*4},{3}"/>'
        gape[kind] = s + '</g>'
    return dict(mouth=mouth, lower=lower, upper=upper, gape=gape)


def wing_svg(px, py, far, length=WING_LEN):
    col = C["backD"] if far else C["wing"]
    L = 66 * length
    shape = f'M-15,0 C-21,{L*0.4:.1f} -13,{L*0.8:.1f} 0,{L:.1f} C13,{L*0.8:.1f} 21,{L*0.4:.1f} 15,0 C10,-11 -10,-11 -15,0 Z'
    s = f'<g transform="translate({px} {py})"><g {P}><path d="{shape}" fill="{col}"/>'
    if not far:
        s += (f'<path d="M-17.5,{L*0.25:.1f} Q0,{L*0.36:.1f} 17.5,{L*0.25:.1f} L17,{L*0.36:.1f} Q0,{L*0.47:.1f} -17,{L*0.36:.1f} Z" fill="{C["bar"]}"/>'
              f'<path d="M-15,{L*0.56:.1f} Q0,{L*0.66:.1f} 15,{L*0.56:.1f} C12,{L*0.82:.1f} 6,{L*0.92:.1f} 0,{L:.1f} C-6,{L*0.92:.1f} -12,{L*0.82:.1f} -15,{L*0.56:.1f} Z" fill="{C["wingD"]}"/>'
              f'<path d="M0,{L*0.62:.1f} L0,{L*0.95:.1f}" stroke="{C["wing"]}" stroke-width="2.4" stroke-linecap="round"/>')
    return s + '</g></g>'


def tail_svg(px, py, k=1.0):
    feathers = ''.join(
        f'<path d="M-6,0 C-8,22 -6,40 0,48 C6,40 8,22 6,0 Z" fill="{c}" transform="rotate({a})"/>'
        for a, c in ((-22, C["tail"]), (22, C["tail"]), (0, C["wingD"])))
    return f'<g transform="translate({px} {py}) scale({k})"><g {P}>{feathers}</g></g>'


def feet_svg(legs, toe_dir, mode="stand"):
    """pip-gen feet(): mode stand (default), perch (toes hooked over a twig) or tuck (in flight)."""
    s = f'<g {P}>'
    for lx, k in legs:
        col = C["feet"] if k >= 1 else C["feetD"]
        if mode == "tuck":
            s += f'<ellipse cx="{lx+toe_dir*3}" cy="-14" rx="8" ry="5" fill="{col}"/>'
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


def scarf_parts(view):
    if view == "front":
        band = "M-45,-93 C-25,-80 25,-80 45,-93 L47,-76 C25,-60 -25,-60 -47,-76 Z"
        ribs = [(x, -86 + (12 - abs(x) * 0.12)) for x in range(-38, 40, 8)]
    elif view == "3q":
        band = "M-40,-93 C-18,-80 30,-80 50,-92 L51,-75 C30,-60 -18,-60 -42,-76 Z"
        ribs = [(x, -86 + (10 - abs(x - 8) * 0.12)) for x in range(-32, 46, 8)]
    elif view == "side":
        band = "M-22,-95 C0,-80 30,-80 50,-90 L50,-73 C30,-60 0,-60 -26,-77 Z"
        ribs = [(x, -86 + (8 - abs(x - 14) * 0.12)) for x in range(-16, 46, 8)]
    else:
        band = "M-46,-90 C-24,-98 24,-98 46,-90 L46,-73 C24,-81 -24,-81 -46,-73 Z"
        ribs = [(x, -86 - 4 + abs(x) * 0.08) for x in range(-38, 40, 8)]
    kx, ky = KNOTS[view]
    band_svg = (f'<g {P}><path d="{band}" fill="{C["scarf"]}"/>' + ''.join(
        f'<path d="M{x},{y-4:.1f} L{x},{y+5:.1f}" stroke="{C["scarfD"]}" stroke-width="2" stroke-linecap="round" opacity="0.8"/>'
        for x, y in ribs) + '</g>')
    end_svg = (f'<g transform="translate({kx} {ky})"><g {P}>'
               f'<path d="M-8,-2 L8,-2 L9,36 L-7,38 Z" fill="{C["scarf"]}"/>'
               f'<path d="M-8.4,21 L8.6,20 L8.8,27 L-8,28 Z" fill="{C["scarfS"]}"/>'
               + ''.join(f'<rect x="{fx-1.6}" y="36" width="3.4" height="7" rx="1.5" fill="{C["scarfD"]}" transform="rotate({fx*1.2} {fx} 36)"/>' for fx in (-5, -1, 3, 7))
               + f'<path d="M-2,4 L-2,34 M3,4 L3,34" stroke="{C["scarfD"]}" stroke-width="1.6" opacity="0.6"/>'
               + '</g></g>')
    knot_svg = (f'<g {P}><ellipse cx="{kx}" cy="{ky}" rx="9" ry="8" fill="{C["scarfD"]}"/>'
                f'<ellipse cx="{kx-1}" cy="{ky-1}" rx="6" ry="5" fill="{C["scarf"]}"/></g>')
    return band_svg, end_svg, knot_svg


def tuft_svg(hx, hy, view):
    if view == "side":
        base, rots = (hx - 2, hy - 45), (-40, -15, 8)
    elif view == "back":
        base, rots = (hx, hy - 46), (-22, 0, 22)
    elif view == "3q":
        base, rots = (hx + 2, hy - 46), (-30, -8, 14)
    else:
        base, rots = (hx, hy - 46), (-24, -2, 20)
    bx, by = base
    lens = (15, 20, 13)
    return (f'<g {P}>' + ''.join(
        f'<ellipse cx="{bx}" cy="{by - l/2 + 3:.1f}" rx="5" ry="{l/2+1:.1f}" transform="rotate({r} {bx} {by+3})" fill="{C["cap"]}"/>'
        for r, l in zip(rots, lens)) + '</g>'), (bx, by + 3)


CAPS = {
    "front": ('M-46,-128 C-44,-152 -26,-165 0,-165 C26,-165 44,-152 46,-128 '
              'C40,-138 30,-143 16,-144 Q6,-144 0,-140 Q-6,-144 -16,-144 C-30,-143 -40,-138 -46,-128 Z'),
    "3q": ('M-41,-120 C-44,-150 -20,-164 5,-164 C30,-164 50,-150 51,-128 '
           'C46,-138 37,-143 26,-144 Q18,-144 13,-140 Q6,-144 -4,-143 C-20,-140 -33,-132 -41,-120 Z'),
    "side": ('M55,-136 C48,-156 24,-166 4,-163 C-20,-158 -36,-138 -34,-114 C-33,-104 -30,-98 -27,-94 '
             'C-22,-110 -10,-126 6,-136 C22,-146 42,-146 55,-136 Z'),
}


# ------------------------------------------------------------------ piece list
def specs():
    out = []

    def add(view, part, svg, pivot=None):
        out.append(dict(name=f"pip/{view}-{part}", svg=svg, pivot=pivot, shadow=("url(#piece)" in svg)))

    for view, g in VIEWS.items():
        hx, hy = g["hx"], g["hy"]
        # ---- body / belly / feet
        bx, by, brx, bry, brot = g["body"]
        add(view, "body", f'<g {P}><ellipse cx="{bx}" cy="{by}" rx="{brx}" ry="{bry}" transform="rotate({brot} {bx} {by})" fill="{C["back"]}"/></g>', (bx, by))
        if g["belly"]:
            ex, ey, erx, ery = g["belly"]
            add(view, "belly", f'<g {P}><ellipse cx="{ex}" cy="{ey}" rx="{erx}" ry="{ery}" fill="{C["belly"]}"/></g>', (ex, ey))
        add(view, "feet", feet_svg(g["legs"], g["toe_dir"]), (0, -8))
        add(view, "feet-perch", feet_svg(g["legs"], g["toe_dir"], "perch"), (0, -8))
        add(view, "feet-tuck", feet_svg(g["legs"], g["toe_dir"], "tuck"), (0, -8))
        # ---- tail (pivot = rump attach point, drawn at 0 deg)
        if g["tail"]:
            tx, ty, _ang, over = g["tail"]
            add(view, "tail", tail_svg(tx, ty, 0.78 if over else 1.0), (tx, ty))
        # ---- wings (pivot = shoulder, drawn hanging down)
        for side, px, py, over in g["wings"]:
            nm = {"S": "L"}.get(side, side)   # side view: the near wing is wing-L
            add(view, f"wing-{nm}", wing_svg(px, py, far=False), (px, py))
            if not over:                      # a wing behind the body is a dark silhouette until lifted
                add(view, f"wing-{nm}-far", wing_svg(px, py, far=True), (px, py))
        if view == "side":                    # far wing, only seen when Pip flies
            add(view, "wing-R", wing_svg(*SIDE_FAR_WING, far=True), SIDE_FAR_WING)
        # ---- scarf
        band, end, knot = scarf_parts(view)
        add(view, "scarf", band, (0, -78))
        add(view, "scarf-end", end, KNOTS[view])
        if view != "back":
            add(view, "scarf-knot", knot, KNOTS[view])
        # ---- head (the head group rotates about NECK)
        add(view, "head", f'<g {P}><circle cx="{hx}" cy="{hy}" r="47" fill="{C["back"]}"/></g>', NECK)
        tsvg, tpiv = tuft_svg(hx, hy, view)
        add(view, "tuft", tsvg, tpiv)
        if view == "back":
            add(view, "cap", f'<g {P}><path d="M{hx-47},{hy-2} C{hx-47},{hy-34} {hx-26},{hy-48} {hx},{hy-48} C{hx+26},{hy-48} {hx+47},{hy-34} {hx+47},{hy-2} '
                f'C{hx+30},{hy+18} {hx-30},{hy+18} {hx-47},{hy-2} Z" fill="{C["cap"]}"/></g>', (hx, hy - 20))
            continue
        fx, fy, frx, fry = g["fx"], g["fy"], g["frx"], g["fry"]
        add(view, "face", f'<g {P}><ellipse cx="{fx}" cy="{fy}" rx="{frx}" ry="{fry}" fill="{C["belly"]}"/></g>', (fx, fy))
        add(view, "cheek", f'<g {P}>' + ''.join(
            f'<ellipse cx="{cx}" cy="-101" rx="{9*k:.1f}" ry="7.5" fill="{C["cheek"]}"/>' for cx, k in g["cheeks"]) + '</g>',
            (g["cheeks"][0][0], -101))
        add(view, "cap", f'<g {P}><path d="{CAPS[view]}" fill="{C["cap"]}"/></g>', None)
        # blush / eyes / brows are flat (unfiltered) and centred on their own origin;
        # Pip.tsx places each copy from its VIEW table.
        add(view, "blush", f'<ellipse cx="0" cy="0" rx="7.5" ry="5.2" fill="{BLUSH}"/>', (0, 0))
        k_near = g["eyes"][0][1]
        for kind in EYE_KINDS:
            add(view, f"eye-{kind}", eye_svg(kind, 1.0 if kind == "squeeze" else k_near), (0, 0))
        add(view, "brow", brow_svg(k_near), (0, 0))
        # beak
        bx, by = g["beak"]
        if g["beak_mode"] in ("front", "q34"):
            if view == "front":
                parts = front_beak_parts(bx, by)
                wrap = lambda s: s
                lower_pivot = (bx, by + 4)
                upper_pivot = (bx, by + 1)
                mouth_pivot = (bx, by + 9)
            else:
                parts = front_beak_parts(0, 0)
                frame = f'translate({bx} {by}) rotate(-14) scale(0.92 1)'
                wrap = lambda s, frame=frame: f'<g transform="{frame}">{s}</g>'
                import math
                def fr(x, y, bx=bx, by=by):
                    a = math.radians(-14)
                    x *= 0.92
                    return (round(bx + x * math.cos(a) - y * math.sin(a), 2), round(by + x * math.sin(a) + y * math.cos(a), 2))
                lower_pivot, upper_pivot, mouth_pivot = fr(0, 4), fr(0, 1), fr(0, 9)
            add(view, "mouth", wrap(parts["mouth"]), mouth_pivot)
            add(view, "beak-lower", wrap(parts["lower"]), lower_pivot)
            add(view, "beak-upper", wrap(parts["upper"]), upper_pivot)
            for kind in ("smile", "frown"):
                add(view, f"gape-{kind}", wrap(parts["gape"][kind]), upper_pivot)
        else:   # side profile beak, frame translate(bx by) scale(0.85 1)
            frame = f'translate({bx} {by}) scale(0.85 1)'
            wrap = lambda s: f'<g transform="{frame}">{s}</g>'
            hinge = (round(bx - 2 * 0.85, 2), by + 2)
            o = 1.0
            add(view, "mouth", wrap(f'<path d="M-2,2 L{18+o*2:.1f},{2+o*3:.1f} L-2,{4+o*10:.1f} Z" fill="{C["mouth"]}"/>'
                                    f'<ellipse cx="4" cy="{4+o*6:.1f}" rx="5" ry="{1+o*2:.1f}" fill="{C["tongue"]}"/>'), hinge)
            add(view, "beak-lower", wrap(f'<g {P}><path d="M-4,1 Q10,1 21,4 Q10,10 -3,9 Z" fill="{C["beakD"]}"/></g>'), hinge)
            add(view, "beak-upper", wrap(f'<g {P}><path d="M-5,-9 Q12,-9 27,2 Q12,4 -5,3 Z" fill="{C["beak"]}"/></g>'), hinge)
            add(view, "gape-smile", wrap(f'<path d="M-3,3 q-4,0 -6,-4" fill="none" stroke="{C["brow"]}" stroke-width="2.2" stroke-linecap="round"/>'), hinge)
            add(view, "gape-frown", wrap(f'<path d="M-3,3 q-4,0 -6,4" fill="none" stroke="{C["brow"]}" stroke-width="2.2" stroke-linecap="round"/>'), hinge)
    return out


# parts a view does not show -> manifest entry {"hidden": true}
HIDDEN = (["pip/front-tail"]
          + [f"pip/back-{p}" for p in ("belly", "face", "cheek", "blush", "brow", "beak-upper", "beak-lower",
                                       "mouth", "gape-smile", "gape-frown", "scarf-knot")]
          + [f"pip/back-eye-{k}" for k in EYE_KINDS])

GROUP = "pip"
