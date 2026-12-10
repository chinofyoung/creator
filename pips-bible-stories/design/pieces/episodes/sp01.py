"""Christmas special sp01 "The Very First Christmas" (Luke 2:1-20): the special's own world pieces and cast.

Groups (episode-owned, so exporting them never re-renders another episode's PNGs; world.py puts them together):
  ui         title-sp01, verse-card-sp01 (Luke 2:11), end-tease-sp01 ("Merry Christmas!" / "Next time: a really big boat!")
  bethlehem  the little town at night: night sky, ordinary twinkly stars (NO star of Bethlehem, no comet), far hills,
             the town on its hill, flat-roofed houses with warm windows, the inn and its door, the street, travellers
             in silhouette (busy, no room), a window with townsfolk peeking (8.2), a lantern, a palm, the decree scroll
             (2.1) and the winding road for the journey (2:4)
  nativity   the sheltered feeding area (back wall + front frame), the manger (feeding trough) in two halves so baby
             Jesus lies between them, straw, an oil lamp with its flame and warm lamplight, a resting cow and a donkey,
             a small paper heart (8.3, 10.5)
  shepherds  the hillside fields at night (far hills with Bethlehem's tiny lights, mid hills, near slope), a gentle
             campfire (logs + two flame frames + glow), rocks, a low sheepfold wall, a resting sheep, the dawn-blue sky (9.1)
  angels     God's glory as light only (2:9): a warm gold wash and soft rays from above (light/* language); the angel as a
             tall soft glowing paper shape with gentle wings, NO face and NO hands (readable as an angel, clearly not a
             person and not God); small glowing host shapes for the sky full of angels (2:13)
  cast       Mary, Joseph, three shepherds (an elder, a young man, a boy) and baby Jesus: full clothed figures (after
             Genesis 3:21) built with figures.py (Noah-sheet construction), a crook for the shepherds

Drawn with the shared kit (worldkit.py) in style-frame px, same paper filters and palette as Ep01 / Ep02.
Rules (CONTENT-RULES.md + spec): no halos on anyone; baby Jesus is a real baby (no glow of his own; lamplight on the scene
is fine); the only light that stands for God is angels/glory-* (and light/*); Pip is staged beside, never inside, a glow.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import figures  # noqa: E402
from worldkit import (B, BROWN, BROWN2, CREAM, KB, KL, KS, L, SOFT, SPARK, USE, daisy_at, flat, mk, txt)  # noqa: E402

# ================================================================ palette (night)
SKY_TOP, SKY_MID, SKY_LOW = "#141C46", "#20306A", "#3A4C88"
WIN, WIN2, WINGLOW = "#FFD27A", "#FFE9A8", "#FFC45C"
WALL, WALL2, WALLD, ROOF = "#A893A8", "#BBA6B4", "#8A7894", "#6E6088"
DOOR, DOORD = "#6A4430", "#4E3224"


# ================================================================ UI
def specs_ui():
    out = []
    title = "The Very First Christmas"
    out.append(mk("ui", "title-sp01", f'<g {B}>{txt(0, 36, title, 86, "#F6C56A", "#F6C56A", 22)}</g>'
                  f'<g {L}>{txt(0, 36, title, 86, BROWN)}</g>', (0, 0),
                  use="sp01 title lettering (Ep01's title style, sized to fit the plate). On ui/title-plate at y +70."))
    lines = ("For there is born to you today,", "in David’s city, a Savior,", "who is Christ the Lord.")
    verse = (f'<g {B}><rect x="-680" y="-300" width="1360" height="600" rx="54" fill="#4A62A0"/></g>'
             f'<g {L}><rect x="-660" y="-280" width="1320" height="560" rx="40" fill="{CREAM}"/></g>'
             f'<g {L}>{txt(0, -150, lines[0], 70, BROWN)}{txt(0, -62, lines[1], 70, BROWN)}{txt(0, 26, lines[2], 70, BROWN)}</g>'
             f'<g {L}><rect x="-200" y="80" width="400" height="104" rx="52" fill="#F6C56A"/></g>'
             f'<g {L}>{txt(0, 152, "Luke 2:11", 58, BROWN)}</g>'
             + flat(f'<path d="{SPARK}" transform="translate(-600 -220) scale(1.2)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(600 -220) scale(0.9)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(-600 220) scale(0.9)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(600 220) scale(1.2)" fill="#F6C56A"/>')
             + f'<g {L}>{straw_bits(-560, 250, 0.8)}{straw_bits(560, 250, 0.8, flip=True)}</g>')
    out.append(mk("ui", "verse-card-sp01", verse, (0, 0),
                  use="Memory-verse card, Luke 2:11 (WEB, verbatim: For there is born to you today, in David’s city, a Savior, "
                      "who is Christ the Lord.), over three lines. 1360x600 fpx, same layout as Ep01/Ep02. Recap (11.5), Short 3."))
    out.append(mk("ui", "end-tease-sp01", f'<g {B}>{txt(0, -104, "Merry Christmas!", 104, CREAM, CREAM, 24)}'
                  f'{txt(0, 6, "Next time:", 64, CREAM, CREAM, 20)}{txt(0, 104, "a really big boat!", 88, CREAM, CREAM, 22)}</g>'
                  f'<g {L}>{txt(0, -104, "Merry Christmas!", 104, "#B0402F")}{txt(0, 6, "Next time:", 64, BROWN2)}'
                  f'{txt(0, 104, "a really big boat!", 88, BROWN)}</g>', (0, 0),
                  use="End-card lettering matching E.1 (Merry Christmas! Next time: a really big boat!), three lines. "
                      "On ui/end-plate at plate y +20 (Ep01 put its two-line tease at +40)."))
    return out


def straw_bits(x, y, s=1.0, flip=False):
    f = -1 if flip else 1
    st = "".join(f'<path d="M0,0 L{f * dx},{dy}" stroke="{c}" stroke-width="5" stroke-linecap="round"/>'
                 for dx, dy, c in ((-30, -40, "#E9C46A"), (-6, -50, "#F2D27E"), (16, -42, "#D9A845"), (34, -28, "#E9C46A"),
                                   (-40, -18, "#D9A845")))
    return f'<g transform="translate({x} {y}) scale({s})">{st}</g>'


# ================================================================ BETHLEHEM
def house_svg(w, h, wins, door=None, stairs=None, storeys=1, awning=None, seed=0, cols=(WALL, WALLD)):
    """flat-roofed house, origin = bottom centre (fpx). wins: [(x, y, w, h, lit)], door: (x, w, h, lit)."""
    wall, side = cols
    x0, x1 = -w / 2, w / 2
    s = f'<g {B}><path d="M{x0},0 L{x0 + 4},{-h} L{x1 - 3},{-h - 2} L{x1},0 Z" fill="{wall}"/></g>'
    # roof parapet and beam ends
    beams = "".join(f'<circle cx="{x0 + 18 + i * (w - 36) / 5:.0f}" cy="{-h + 14}" r="5" fill="{DOORD}"/>' for i in range(6))
    s += f'<g {L}><rect x="{x0 - 6}" y="{-h - 14}" width="{w + 12}" height="20" rx="5" fill="{ROOF}"/>{beams}</g>'
    if storeys == 2:
        s += f'<g {L}><rect x="{x0 + 2}" y="{-h * 0.52}" width="{w - 4}" height="8" rx="3" fill="{side}"/></g>'
    glow, lit = "", ""
    for wx, wy, ww, wh, on in wins:
        d = (f'M{wx - ww / 2},{wy + wh / 2} L{wx - ww / 2},{wy - wh / 2 + ww / 2} A{ww / 2},{ww / 2} 0 0 1 {wx + ww / 2},{wy - wh / 2 + ww / 2} '
             f'L{wx + ww / 2},{wy + wh / 2} Z')
        lit += f'<path d="{d}" fill="{WIN if on else "#3E3A5E"}"/>'
        lit += f'<rect x="{wx - ww / 2 - 4}" y="{wy + wh / 2 - 2}" width="{ww + 8}" height="7" rx="3" fill="{side}"/>'
        if on:
            glow += f'<circle cx="{wx}" cy="{wy}" r="{max(ww, wh) * 1.3:.0f}" fill="url(#winglow)"/>'
            lit += f'<rect x="{wx - 1.5}" y="{wy - wh / 2 + 6}" width="3" height="{wh - 8}" fill="{WIN2}" opacity="0.9"/>'
    if door:
        dx, dw, dh, on = door
        d = f'M{dx - dw / 2},0 L{dx - dw / 2},{-dh + dw / 2} A{dw / 2},{dw / 2} 0 0 1 {dx + dw / 2},{-dh + dw / 2} L{dx + dw / 2},0 Z'
        lit += f'<path d="{d}" fill="{WIN if on else DOOR}"/>'
        if not on:
            lit += f'<path d="M{dx},{-dh + 6} L{dx},-4" stroke="{DOORD}" stroke-width="3"/><circle cx="{dx + dw * 0.3:.0f}" cy="{-dh * 0.45:.0f}" r="3.5" fill="#E9C46A"/>'
        else:
            glow += f'<ellipse cx="{dx}" cy="{-dh * 0.5:.0f}" rx="{dw * 1.4:.0f}" ry="{dh * 0.9:.0f}" fill="url(#winglow)"/>'
    s += f'<g {L}>{lit}</g>'
    if stairs:   # outside steps up the side wall to the roof
        sx, dirn = stairs
        steps = "".join(f'<rect x="{sx + dirn * i * 16 - (16 if dirn < 0 else 0)}" y="{-14 - i * (h - 20) / 8:.0f}" width="18" '
                        f'height="{14 + i * (h - 20) / 8:.0f}" fill="{side}"/>' for i in range(8))
        s += f'<g {L}>{steps}</g>'
    if awning:
        ax, aw = awning
        stripes = "".join(f'<rect x="{ax - aw / 2 + i * aw / 6:.0f}" y="{-h * 0.42 - 26:.0f}" width="{aw / 6:.0f}" height="26" '
                          f'fill="{"#C2604A" if i % 2 else "#E9C9A0"}"/>' for i in range(6))
        s += f'<g {L}>{stripes}<path d="M{ax - aw / 2},{-h * 0.42:.0f} Q{ax},{-h * 0.42 + 14:.0f} {ax + aw / 2},{-h * 0.42:.0f}" fill="none" stroke="#9E4A38" stroke-width="3"/></g>'
    defs = ('<defs><radialGradient id="winglow"><stop offset="0" stop-color="#FFD98A" stop-opacity="0.55"/>'
            '<stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient></defs>')
    return defs + flat(glow) + s


def stars_svg(seed, n_dots, n_spark, x0=-120, x1=2040, y0=-40, y1=520):
    """ordinary night-sky stars: many small dots and small sparkles of similar size; none dominant (no star of Bethlehem)."""
    rnd = _rng(seed)
    s = '<g fill="#FFF6E0">'
    for _ in range(n_dots):
        x, y = x0 + rnd() * (x1 - x0), y0 + rnd() ** 1.25 * (y1 - y0)
        s += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{1.6 + rnd() * 1.8:.1f}" opacity="{0.35 + rnd() * 0.5:.2f}"/>'
    for _ in range(n_spark):
        x, y = x0 + rnd() * (x1 - x0), y0 + rnd() ** 1.3 * (y1 - y0)
        s += f'<path d="{SPARK}" transform="translate({x:.0f} {y:.0f}) scale({0.32 + rnd() * 0.22:.2f})" opacity="{0.55 + rnd() * 0.35:.2f}"/>'
    return s + '</g>'


def _rng(seed):
    st = [seed * 9301 + 49297]

    def r():
        st[0] = (st[0] * 9301 + 49297) % 233280
        return st[0] / 233280
    return r


def town_far_svg():
    """Bethlehem on its hill (stage layer, fpx): the hill rises centre-right, little flat-roofed houses stacked up it."""
    s = ('<defs><linearGradient id="tf-hill" x1="0" y1="420" x2="0" y2="900" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" stop-color="#46507E"/><stop offset="1" stop-color="#323C66"/></linearGradient>'
         '<radialGradient id="tf-glow"><stop offset="0" stop-color="#FFD98A" stop-opacity="0.5"/>'
         '<stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient></defs>')
    hill = 'M-140,760 C200,730 520,690 760,600 C920,540 1060,470 1240,462 C1420,456 1560,520 1700,600 C1820,660 1960,700 2060,710 L2060,1100 L-140,1100 Z'
    s += f'<g filter="url(#paperFar)"><path d="{hill}" fill="url(#tf-hill)"/></g>'
    rnd = _rng(7)
    houses, glows = "", ""
    rows = [(880, 600, 7, 58), (960, 552, 8, 54), (1040, 508, 7, 50), (1100, 474, 5, 46), (820, 650, 9, 60), (760, 700, 10, 64)]
    for cx0, base, n, hh in rows:
        for i in range(n):
            x = cx0 + i * (hh * 1.15) + rnd() * 10 - (n * hh * 0.25)
            w = hh * (0.9 + rnd() * 0.5)
            h = hh * (0.7 + rnd() * 0.6)
            y = base - rnd() * 8 + (abs(x - 1240) / 900) * 60
            c = "#6A6A9A" if rnd() > 0.5 else "#5C5C8E"
            houses += f'<rect x="{x:.0f}" y="{y - h:.0f}" width="{w:.0f}" height="{h:.0f}" fill="{c}"/>'
            houses += f'<rect x="{x - 3:.0f}" y="{y - h - 5:.0f}" width="{w + 6:.0f}" height="7" fill="#4E4E80"/>'
            if rnd() > 0.25:
                wx, wy = x + w * (0.25 + rnd() * 0.4), y - h * (0.4 + rnd() * 0.3)
                houses += f'<rect x="{wx:.0f}" y="{wy:.0f}" width="{w * 0.18:.0f}" height="{h * 0.24:.0f}" rx="3" fill="{WIN}"/>'
                glows += f'<circle cx="{wx + 4:.0f}" cy="{wy + 5:.0f}" r="{hh * 0.6:.0f}" fill="url(#tf-glow)"/>'
    s += f'<g {B}>{houses}</g>' + glows
    # two palms
    for px, py, k in ((700, 712, 1.0), (1560, 560, 0.8)):
        s += f'<g transform="translate({px} {py}) scale({k})"><g {B}>{palm_inner("#2E3A60", "#3A4A72")}</g></g>'
    return s


def palm_inner(trunk, frond):
    t = f'<path d="M-6,0 C-4,-60 4,-120 14,-170 L22,-168 C14,-120 8,-60 8,0 Z" fill="{trunk}"/>'
    fr = "".join(f'<path d="M18,-170 C{18 + 70 * math.cos(math.radians(a)):.0f},{-170 + 50 * math.sin(math.radians(a)) - 20:.0f} '
                 f'{18 + 110 * math.cos(math.radians(a)):.0f},{-170 + 80 * math.sin(math.radians(a)):.0f} '
                 f'{18 + 120 * math.cos(math.radians(a)):.0f},{-170 + 100 * math.sin(math.radians(a)) + 10:.0f} '
                 f'C{18 + 80 * math.cos(math.radians(a)):.0f},{-170 + 40 * math.sin(math.radians(a)):.0f} '
                 f'{18 + 30 * math.cos(math.radians(a)):.0f},{-170 + 10 * math.sin(math.radians(a)):.0f} 18,-166 Z" fill="{frond}"/>'
                 for a in (-160, -120, -60, -20, 20, 160))
    return t + fr


def traveller(x, s, kind, col):
    """a robed traveller silhouette (night, seen against the lit windows), base at (x, 0)."""
    body = (f'<path d="M-26,0 C-28,-40 -31,-84 -27,-102 C-23,-112 -12,-115 0,-115 C12,-115 23,-112 27,-102 '
            f'C31,-84 28,-40 26,0 Z"/>'
            f'<path d="M-25,-100 C-30,-120 -24,-150 0,-152 C24,-150 30,-120 25,-100 C16,-108 -16,-108 -25,-100 Z"/>'
            f'<path d="M-27,-96 C-36,-80 -38,-56 -34,-44 L-26,-46 C-28,-60 -26,-80 -20,-94 Z"/>'
            f'<path d="M27,-96 C36,-80 38,-56 34,-44 L26,-46 C28,-60 26,-80 20,-94 Z"/>')
    if kind == "bundle":
        body += '<ellipse cx="0" cy="-158" rx="24" ry="11"/>'
    if kind == "staff":
        body += '<rect x="24" y="-150" width="5" height="150" rx="2"/>'
    if kind == "child":
        body = body
    return f'<g transform="translate({x} 0) scale({s})" fill="{col}">{body}</g>'


def specs_bethlehem():
    out = []
    U = "Bethlehem (Luke 2:4-7). "
    sky = ('<defs><linearGradient id="ns-g" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">'
           f'<stop offset="0" stop-color="{SKY_TOP}"/><stop offset="0.55" stop-color="{SKY_MID}"/>'
           f'<stop offset="1" stop-color="{SKY_LOW}"/></linearGradient>'
           '<radialGradient id="ns-lift" cx="1240" cy="760" r="900" gradientUnits="userSpaceOnUse">'
           '<stop offset="0" stop-color="#6E5E9A" stop-opacity="0.45"/><stop offset="1" stop-color="#6E5E9A" stop-opacity="0"/>'
           '</radialGradient></defs>'
           '<rect x="-96" y="-54" width="2112" height="1188" fill="url(#ns-g)" filter="url(#paperSky)"/>'
           '<rect x="-96" y="-54" width="2112" height="1188" fill="url(#ns-lift)"/>')
    out.append(mk("bethlehem", "night-sky", sky, (960, 540), k=KB, shadow=False, pad=6,
                  use=U + "Stage sky: calm deep night blue (never black), a soft violet lift low over the town. Every night scene."))
    out.append(mk("bethlehem", "stars", stars_svg(3, 120, 34), (960, 240), k=KL, shadow=False, pad=8,
                  use=U + "Ordinary night-sky stars over the upper sky: small dots and small sparkles, all about the same size. "
                          "NO star of Bethlehem, no comet (Luke has none). Twinkle with sky/star-small accents (scale 0.3-0.5)."))
    far = ('<defs><linearGradient id="bh-far" x1="0" y1="560" x2="0" y2="900" gradientUnits="userSpaceOnUse">'
           '<stop offset="0" stop-color="#34407A"/><stop offset="1" stop-color="#2A3462"/></linearGradient></defs>'
           '<g filter="url(#paperFar)"><path fill="url(#bh-far)" d="M-140,640 C120,600 300,560 480,580 C660,600 760,640 940,630 '
           'C1120,620 1260,560 1440,570 C1620,580 1760,620 2060,600 L2060,1100 L-140,1100 Z"/></g>')
    out.append(mk("bethlehem", "hills-far", far, (960, 700), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: far night hills (top ~ y 560-640). Behind town-far / shepherds layers."))
    out.append(mk("bethlehem", "town-far", town_far_svg(), (960, 700), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: the little town on its hill (centre-right, top ~ y 460), dozens of flat roofs and "
                          "warm windows, two palms. Pan to it in 1.3; backdrop for the street scenes."))
    street = ('<defs><linearGradient id="st-g" x1="0" y1="800" x2="0" y2="1100" gradientUnits="userSpaceOnUse">'
              '<stop offset="0" stop-color="#7C6C8E"/><stop offset="1" stop-color="#5E5276"/></linearGradient></defs>'
              '<g filter="url(#paperMid)"><path fill="url(#st-g)" d="M-140,830 C200,812 520,820 900,826 C1260,832 1620,812 2060,822 '
              'L2060,1100 L-140,1100 Z"/></g>'
              f'<g {B} fill="#8E7EA0">' + "".join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * 0.5:.0f}"/>' for x, y, r in
                                                   ((120, 900, 16), (380, 960, 12), (700, 880, 10), (1020, 990, 18), (1300, 900, 12),
                                                    (1600, 970, 14), (1840, 880, 10), (560, 1040, 16), (1480, 1050, 12))) + '</g>')
    out.append(mk("bethlehem", "street", street, (960, 940), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: the town street at night (packed earth, a few stones), top ~ y 820. People stand on it."))
    houses = {
        "house-a": (dict(w=300, h=250, wins=[(-60, -150, 44, 60, True)], door=(50, 70, 120, False), stairs=(-150, 1)),
                    "Single-storey house: lit window, closed door, outside steps to the roof."),
        "house-b": (dict(w=240, h=380, wins=[(-50, -300, 40, 54, True), (50, -300, 40, 54, True), (-50, -150, 40, 54, False)],
                         door=(50, 64, 116, True), storeys=2), "Two-storey house, three lit openings and a lit doorway (full of guests)."),
        "house-c": (dict(w=380, h=230, wins=[(-120, -140, 44, 58, True), (0, -140, 44, 58, True)], door=(120, 70, 118, False),
                         awning=(0, 220)), "Wide house with a striped awning and two lit windows."),
        "house-d": (dict(w=190, h=170, wins=[(-30, -100, 36, 46, True)], door=(40, 56, 96, False), cols=(WALL2, WALLD)),
                    "Small house, one lit window."),
    }
    for n, (kw, u) in houses.items():
        out.append(mk("bethlehem", n, house_svg(**kw), (0, 0), pad=24,
                      use=U + u + " Origin = bottom centre (put it on the street line ~ y 830-860). Roofs are flat (people sleep up there)."))
    # the inn: two storeys, every window lit (full), a balcony, a lantern; the door is its own piece (hinge pivot)
    inn = house_svg(560, 440, [(-200, -350, 46, 62, True), (-90, -350, 46, 62, True), (40, -350, 46, 62, True), (160, -350, 46, 62, True),
                               (-200, -170, 46, 62, True), (-90, -170, 46, 62, True), (160, -170, 46, 62, True)],
                    door=(50, 110, 170, True), storeys=2, cols=(WALL2, WALLD))
    inn += (f'<g {L}><rect x="-286" y="-262" width="572" height="12" rx="4" fill="{DOORD}"/>'
            + "".join(f'<rect x="{-276 + i * 34}" y="-300" width="7" height="40" fill="{DOORD}"/>' for i in range(17))
            + f'<rect x="-286" y="-306" width="572" height="9" rx="4" fill="{DOOR}"/></g>')
    out.append(mk("bethlehem", "inn", inn, (0, 0), pad=24,
                  use=U + "The inn (2:7 'no room'): two storeys, a balcony, every window lit. Its doorway (x +50, 110x170 fpx) is "
                          "lit; put bethlehem/inn-door over it at (x -5, y 0) to close it. Origin = bottom centre."))
    door = (f'<g {B}><path d="M0,0 L0,-115 A55,55 0 0 1 110,-115 L110,0 Z" fill="{DOOR}"/></g>'
            f'<g {L}><path d="M10,-6 L10,-112 A45,45 0 0 1 100,-112 L100,-6 Z" fill="#7E5238"/></g>'
            + flat('<path d="M55,-150 L55,-8" stroke="#4E3224" stroke-width="3"/><circle cx="84" cy="-78" r="5" fill="#E9C46A"/>'))
    out.append(mk("bethlehem", "inn-door", door, (0, 0), pad=16,
                  use=U + "The inn's door. Pivot = hinge (bottom-left). Place at inn origin + (-5, 0). Close it with scaleX 1, "
                          "swing it open with scaleX 1 -> 0.25 (2D hinge)."))
    # window with townsfolk peeking (8.2 'all who heard it wondered')
    def peeker(x, sk, cloth, band, s=1.0):
        return (f'<g transform="translate({x} 0) scale({s})"><g {B}><path d="M-34,40 C-34,6 -20,-6 0,-6 C20,-6 34,6 34,40 Z" fill="{cloth}"/>'
                f'<circle cx="0" cy="-30" r="26" fill="{sk}"/></g>'
                f'<g {L}><path d="M-30,-26 C-34,-56 34,-56 30,-26 C24,-40 -24,-40 -30,-26 Z" fill="{cloth}"/>'
                f'<path d="M-30,-30 C-20,-42 20,-42 30,-30 L30,-26 C20,-38 -20,-38 -30,-26 Z" fill="{band}"/></g>'
                + flat(f'<ellipse cx="-9" cy="-30" rx="3.6" ry="4.6" fill="#2B1A14"/><ellipse cx="9" cy="-30" rx="3.6" ry="4.6" fill="#2B1A14"/>'
                       f'<circle cx="-8" cy="-32" r="1.3" fill="#FFF"/><circle cx="10" cy="-32" r="1.3" fill="#FFF"/>'
                       f'<ellipse cx="0" cy="-17" rx="3.4" ry="4.4" fill="#5E2620"/>'
                       f'<circle cx="-17" cy="-22" r="5" fill="#E8705C" opacity="0.45"/><circle cx="17" cy="-22" r="5" fill="#E8705C" opacity="0.45"/>') + '</g>')
    wf = (f'<g {B}><path d="M-120,60 L-120,-60 A120,120 0 0 1 120,-60 L120,60 Z" fill="{WALLD}"/></g>'
          f'<g {L}><path d="M-100,56 L-100,-52 A100,100 0 0 1 100,-52 L100,56 Z" fill="{WIN}"/></g>'
          + peeker(-42, "#B07045", "#D9B989", "#3F7F86") + peeker(46, "#C08352", "#C97A5D", "#F3E7CF", 0.92)
          + f'<g {L}><rect x="-132" y="52" width="264" height="18" rx="6" fill="{WALL2}"/></g>')
    out.append(mk("bethlehem", "window-folk", wf, (0, 0), pad=20,
                  use=U + "8.2: a lit arched window with two townsfolk leaning out, amazed. Prop, origin = centre (240x260 fpx)."))
    for n, members in (("crowd-a", [(-70, 1.0, "bundle"), (0, 1.05, "plain"), (64, 0.7, "child")]),
                       ("crowd-b", [(-40, 1.0, "staff"), (40, 0.95, "bundle")])):
        sil = "".join(traveller(x, s, k, c) for (x, s, k), c in zip(members, ("#33315E", "#2C2A52", "#3A3866")))
        out.append(mk("bethlehem", n, f'<g {B}>{sil}</g>', (0, 0), pad=16,
                      use=U + "Travellers in silhouette (the town is full for the census): place in front of lit windows / doorways, "
                              "mid-distance, scale 0.5-0.9. Origin = ground centre. Drift slowly for a busy street."))
    lantern = (f'<g {B}><path d="M0,-70 L0,-40" stroke="#5E3F28" stroke-width="3"/>'
               f'<path d="M-16,-40 L16,-40 L12,-6 L-12,-6 Z" fill="#8A5A3C"/><rect x="-18" y="-46" width="36" height="8" rx="3" fill="#6E4329"/>'
               f'<rect x="-14" y="-8" width="28" height="7" rx="3" fill="#6E4329"/></g>'
               f'<g {L}><path d="M-10,-36 L10,-36 L8,-12 L-8,-12 Z" fill="{WIN}"/></g>'
               + flat('<circle cx="0" cy="-24" r="50" fill="url(#lg-g)"/>')
               + '<defs><radialGradient id="lg-g"><stop offset="0" stop-color="#FFD98A" stop-opacity="0.6"/>'
                 '<stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient></defs>')
    out.append(mk("bethlehem", "lantern", lantern, (0, -70), pad=16,
                  use=U + "Hanging lantern with a warm window of light. Pivot = hook at the top; swing +-3 deg."))
    out.append(mk("bethlehem", "palm", f'<g {B}>{palm_inner("#7A5A44", "#4E7A52")}</g>', (0, 0), pad=24,
                  use=U + "A palm tree (night-muted greens). Origin = trunk base."))
    scroll = (f'<g {B}><rect x="-200" y="-120" width="400" height="240" rx="6" fill="#F1E2C2"/></g>'
              f'<g {L}><rect x="-224" y="-132" width="36" height="264" rx="18" fill="#D8BE8E"/>'
              f'<rect x="188" y="-132" width="36" height="264" rx="18" fill="#D8BE8E"/></g>'
              + flat("".join(f'<path d="M-150,{y} q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,{0 if i % 2 else 4}" fill="none" '
                             f'stroke="#9C7A52" stroke-width="5" stroke-linecap="round" opacity="0.75"/>'
                             for i, y in enumerate((-70, -30, 10, 50))))
              + f'<g {L}><circle cx="120" cy="86" r="22" fill="#B0402F"/><circle cx="120" cy="86" r="12" fill="#C9604A"/></g>')
    out.append(mk("bethlehem", "scroll", scroll, (0, 0), pad=20,
                  use=U + "2.1: Caesar's decree as an unrolled paper scroll (wavy lines, no readable text, red seal). "
                          "Unroll with scaleX 0.1 -> 1. No ruler figure."))
    out.append(mk("bethlehem", "road", road_svg(), (960, 800), k=KL, shadow=False, pad=60,
                  use=U + "2.2-2.4 the journey: stage layer of golden-green hills with a sandy road winding from the lower left "
                          "to a far point near (1500, 560). Use over sky/dawn or sky/day; walk Joseph and Mary along it (scale "
                          "0.35 far -> 0.8 near). No donkey (Luke does not mention one)."))
    return out


def road_svg():
    s = ('<defs><linearGradient id="rd-far" x1="0" y1="540" x2="0" y2="760" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" stop-color="#D9C994"/><stop offset="1" stop-color="#C2B67E"/></linearGradient>'
         '<linearGradient id="rd-mid" x1="0" y1="640" x2="0" y2="900" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" stop-color="#B8C27A"/><stop offset="1" stop-color="#97A862"/></linearGradient>'
         '<linearGradient id="rd-near" x1="0" y1="780" x2="0" y2="1100" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" stop-color="#9DB56A"/><stop offset="1" stop-color="#76904E"/></linearGradient></defs>')
    s += ('<g filter="url(#paperFar)"><path fill="url(#rd-far)" d="M-140,640 C180,600 420,560 700,575 C980,590 1180,540 1420,548 '
          'C1660,556 1860,600 2060,590 L2060,1100 L-140,1100 Z"/></g>')
    s += ('<g filter="url(#paperMid)"><path fill="#E6CFA0" d="M1490,566 C1470,600 1330,640 1180,670 C1040,698 1060,720 1200,740 '
          'L1150,744 C990,722 980,694 1150,664 C1300,632 1440,598 1470,566 Z"/></g>')
    s += ('<g filter="url(#paperMid)"><path fill="url(#rd-mid)" d="M-140,740 C200,700 520,690 800,712 C1060,732 1300,700 1560,690 '
          'C1760,682 1920,700 2060,708 L2060,1100 L-140,1100 Z"/></g>')
    s += ('<g filter="url(#paperNear)"><path fill="#EBD3A2" d="M1200,738 C1380,770 1360,810 1080,850 C760,896 460,930 300,1100 '
          'L-60,1100 C120,920 520,870 900,826 C1150,798 1270,780 1150,744 Z"/></g>')
    s += ('<g filter="url(#paperNear)"><path fill="url(#rd-near)" d="M-140,860 C-20,850 80,860 170,880 C80,960 20,1040 -20,1100 L-140,1100 Z"/>'
          '<path fill="url(#rd-near)" d="M520,1100 C640,960 900,900 1180,858 C1500,810 1800,820 2060,840 L2060,1100 Z"/></g>')
    s += (f'<g {B} fill="#D8BE8E">' + "".join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * 0.55:.0f}"/>'
                                               for x, y, r in ((420, 950, 10), (780, 900, 8), (1060, 860, 6), (200, 1040, 12))) + '</g>')
    for x, y, k in ((1640, 700, 0.5), (1720, 690, 0.42), (330, 760, 0.6)):
        s += (f'<g transform="translate({x} {y}) scale({k})"><g {B}><rect x="-6" y="-60" width="12" height="60" fill="#8A6A4A"/>'
              f'<ellipse cx="0" cy="-80" rx="44" ry="36" fill="#7A9A52"/></g></g>')
    return s


# ================================================================ NATIVITY
def specs_nativity():
    out = []
    U = "Where the animals were fed (2:7). Never call it a stable. "
    # back wall: rough stones under a timber lintel, warm (lamplit) inside; floor with straw; doorway to the night on the right
    stones = ""
    rnd = _rng(11)
    for row in range(7):
        y = 230 + row * 74
        x = -100 + (row % 2) * 60
        while x < 2040:
            w = 90 + rnd() * 70
            c = ["#8E7464", "#9C8070", "#7E6658", "#A68A76"][int(rnd() * 4)]
            stones += f'<rect x="{x:.0f}" y="{y + rnd() * 6:.0f}" width="{w - 8:.0f}" height="66" rx="22" fill="{c}"/>'
            x += w
    back = ('<defs><linearGradient id="sb-g" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#4E3A3A"/><stop offset="1" stop-color="#6E5448"/></linearGradient>'
            '<linearGradient id="sb-floor" x1="0" y1="780" x2="0" y2="1100" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#9C7A54"/><stop offset="1" stop-color="#7E5E3E"/></linearGradient></defs>'
            '<rect x="-140" y="-60" width="2200" height="1200" fill="url(#sb-g)" filter="url(#paperSky)"/>'
            f'<g filter="url(#paperFar)">{stones}</g>'
            # an opening to the night on the right (stars visible)
            f'<g filter="url(#paperMid)"><path d="M1520,820 L1520,420 C1520,320 1600,270 1700,270 C1800,270 1880,320 1880,420 L1880,820 Z" fill="{SKY_MID}"/></g>'
            + stars_svg(21, 14, 4, 1540, 1860, 290, 600) +
            '<g filter="url(#paperMid)"><path fill="url(#sb-floor)" d="M-140,800 C300,780 700,792 1000,796 C1400,800 1700,784 2060,792 L2060,1100 L-140,1100 Z"/></g>'
            f'<g {B} fill="#D9B060">' + "".join(
                f'<path d="M{x},{y} l{dx},{dy}" stroke="#D9B060" stroke-width="5" stroke-linecap="round"/>'
                for x, y, dx, dy in ((120, 900, 40, -10), (300, 960, -36, -14), (520, 880, 44, 6), (860, 1000, -40, -8), (1160, 900, 38, -12),
                                     (1420, 980, -42, 10), (1700, 880, 40, 8), (1900, 960, -36, -10), (660, 1040, 46, -6))) + '</g>')
    out.append(mk("nativity", "shelter-back", back, (960, 540), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: the sheltered feeding area inside: rough stone wall, earth floor with straw (top ~ y 790), "
                          "an opening to the starry night on the right (x 1520-1880). Warm and calm; add nativity/lamp-glow."))
    front = (f'<g filter="url(#paperNear)"><path fill="#6E4A30" d="M-140,-60 L2060,-60 L2060,150 C1700,190 1300,170 960,180 C600,190 220,170 -140,150 Z"/>'
             '<path fill="#C9A35A" d="M-140,120 C220,140 600,160 960,150 C1300,140 1700,160 2060,120 L2060,176 C1700,200 1300,186 960,196 '
             'C600,206 220,188 -140,176 Z"/></g>'
             f'<g {B}><rect x="-60" y="120" width="70" height="1000" fill="#7A5238"/><rect x="1900" y="120" width="70" height="1000" fill="#7A5238"/></g>'
             f'<g {L}>' + "".join(f'<path d="M{x},150 l{dx},70" stroke="#E2C06E" stroke-width="6" stroke-linecap="round"/>'
                                  for x, dx in ((80, -6), (240, 4), (420, -4), (640, 6), (860, -6), (1080, 4), (1300, -4), (1520, 6), (1740, -4))) + '</g>')
    out.append(mk("nativity", "shelter-front", front, (960, 540), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer in FRONT of everything: the roof beam with straw thatch across the top (to ~ y 200) and two "
                          "wooden posts at the edges. Frames the manger scene; transparent in the middle."))
    # manger: wood trough on legs, two halves so the baby lies inside. Origin = ground centre; baby centre at (0, -118) fpx.
    mb = ('<rect x="-4" y="-80" width="8" height="80" fill="none"/>'   # keeps the ground origin inside the box
          f'<g {B}><path d="M-150,-150 L150,-150 L132,-74 L-132,-74 Z" fill="#6E4A30"/></g>'
          f'<g {L}>' + "".join(f'<path d="M{x},-150 l{dx},-26" stroke="{c}" stroke-width="7" stroke-linecap="round"/>'
                               for x, dx, c in ((-120, -14, "#E2C06E"), (-80, 6, "#D9A845"), (-40, -8, "#F2D27E"), (0, 10, "#E2C06E"),
                                                (40, -6, "#D9A845"), (80, 12, "#F2D27E"), (120, 6, "#E2C06E"))) +
          '<path d="M-140,-150 C-80,-170 80,-170 140,-150 L130,-138 L-130,-138 Z" fill="#E9C46A"/></g>')
    out.append(mk("nativity", "manger-back", mb, (0, 0), pad=20,
                  use=U + "The manger (feeding trough), back half: back boards and the straw bed. Draw, then cast/baby-*, then "
                          "manger-front at the same x, y. Origin = ground centre; the baby's centre goes at (0, -150) x scale. "
                          "~300 fpx wide: right for people at <Person scale ~0.8> with the baby at scale ~0.65."))
    mf = (f'<g {B}><path d="M-156,-118 L156,-118 L136,-52 L-136,-52 Z" fill="#8A5E3C"/>'
          '<path d="M-110,-54 L-140,0 L-122,0 L-92,-54 Z" fill="#7A5238"/><path d="M110,-54 L140,0 L122,0 L92,-54 Z" fill="#7A5238"/>'
          '<path d="M-60,-54 L-80,0 L-64,0 L-44,-54 Z" fill="#6E4A30"/><path d="M60,-54 L80,0 L64,0 L44,-54 Z" fill="#6E4A30"/></g>'
          f'<g {L}><rect x="-160" y="-126" width="320" height="16" rx="6" fill="#A0704A"/></g>'
          + flat('<path d="M-130,-96 L130,-96 M-128,-76 L128,-76" stroke="#6E4A30" stroke-width="3" opacity="0.6"/>'
                 '<circle cx="-140" cy="-118" r="4" fill="#4E3224"/><circle cx="140" cy="-118" r="4" fill="#4E3224"/>')
          + f'<g {L}>' + "".join(f'<path d="M{x},-124 l{dx},-18" stroke="{c}" stroke-width="6" stroke-linecap="round"/>'
                                 for x, dx, c in ((-140, -12, "#E2C06E"), (-100, 8, "#F2D27E"), (100, -8, "#D9A845"), (138, 12, "#E2C06E"))) + '</g>')
    out.append(mk("nativity", "manger-front", mf, (0, 0), pad=20,
                  use=U + "The manger, front half (front board, legs, straw tufts over the rim). Same origin as manger-back; "
                          "covers the lower part of the baby bundle."))
    pile = (f'<g {B}><path d="M-120,0 C-110,-50 -60,-80 0,-82 C60,-80 110,-50 120,0 Z" fill="#D9A845"/></g>'
            f'<g {L}>' + "".join(f'<path d="M{x},{y} l{dx},{dy}" stroke="{c}" stroke-width="5" stroke-linecap="round"/>'
                                 for x, y, dx, dy, c in ((-80, -30, -20, -16, "#F2D27E"), (-40, -60, 10, -22, "#E9C46A"), (0, -70, -12, -24, "#F2D27E"),
                                                         (40, -56, 16, -20, "#E9C46A"), (80, -26, 24, -12, "#F2D27E"), (-10, -30, 30, -10, "#C9963E"))) + '</g>')
    out.append(mk("nativity", "straw-pile", pile, (0, 0), pad=20, use=U + "A heap of straw. Origin = bottom centre."))
    lamp = (f'<g {B}><path d="M-34,0 C-40,-20 -20,-30 10,-30 C30,-30 44,-26 52,-20 L40,-14 C40,-4 20,4 -10,4 C-24,4 -32,2 -34,0 Z" fill="#B0603E"/></g>'
            f'<g {L}><ellipse cx="-2" cy="-26" rx="18" ry="5" fill="#8E4A30"/></g>')
    out.append(mk("nativity", "oil-lamp", lamp, (0, 0), pad=14,
                  use=U + "Clay oil lamp. Origin = bottom centre; nativity/lamp-flame goes at (46, -20). Set on a ledge or the floor."))
    ledge = (f'<g {B}><path d="M-90,0 L90,0 L82,22 L-82,22 Z" fill="#8E7464"/></g>'
             f'<g {L}><rect x="-96" y="-8" width="192" height="12" rx="5" fill="#A68A76"/></g>')
    out.append(mk("nativity", "ledge", ledge, (0, 0), pad=14,
                  use=U + "A stone ledge on the back wall for the oil lamp. Origin = top centre; set the lamp on it at (0, -6)."))
    flame = (f'<g {L}><path d="M0,0 C-12,-8 -12,-26 0,-46 C12,-26 12,-8 0,0 Z" fill="#FFC45C"/></g>'
             f'<g {L}><path d="M0,-2 C-6,-8 -6,-20 0,-32 C6,-20 6,-8 0,-2 Z" fill="#FFF3C4"/></g>')
    out.append(mk("nativity", "lamp-flame", flame.replace(L, B, 1), (0, 0), pad=12,
                  use=U + "The lamp's small flame. Pivot = base; flicker with scaleY 0.92-1.06 and rotate +-3 deg."))
    glow = ('<defs><radialGradient id="lp-g" cx="0" cy="0" r="620" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#FFE3A0" stop-opacity="0.85"/><stop offset="0.3" stop-color="#FFC46A" stop-opacity="0.38"/>'
            '<stop offset="1" stop-color="#FFB45A" stop-opacity="0"/></radialGradient></defs><circle r="620" fill="url(#lp-g)"/>')
    out.append(mk("nativity", "lamp-glow", glow, (0, 0), k=KB, shadow=False, pad=4,
                  use=U + "Warm lamplight (r 620 fpx), centred on the lamp. NOT God-light and never centred on the baby or a "
                          "head (no halo): keep it beside/above the manger. Draw with mixBlendMode 'screen' at opacity 0.5-0.8."))
    out += cow_specs() + donkey_specs()
    heart = (f'<g {B}><path d="M0,60 C-66,18 -66,-36 -30,-36 C-12,-36 0,-24 0,-12 C0,-24 12,-36 30,-36 C66,-36 66,18 0,60 Z" fill="#E7735A"/></g>'
             f'<g {L}><path d="M0,38 C-34,14 -34,-14 -16,-14 C-6,-14 0,-6 0,0 C0,-6 6,-14 16,-14 C34,-14 34,14 0,38 Z" fill="#F7A9B8"/></g>'
             + flat(f'<path d="{SPARK}" transform="translate(-44 -40) scale(0.6)" fill="#F6C56A"/>'))
    out.append(mk("nativity", "heart", heart, (0, 0), pad=16,
                  use="8.3 (Mary kept these things in her heart) and 10.5: a small paper heart that pops in beside Mary or Pip "
                      "(spring scale). Never over a head."))
    return out


def cow_specs():
    U = "Resting cow, lying down, faces left, rig origin = ground under the body centre. Order: body, head. "
    body = (f'<g {B}><path d="M-120,0 C-136,-30 -130,-92 -80,-110 C-30,-128 70,-126 120,-100 C160,-78 166,-30 150,0 Z" fill="#E8D8BE"/></g>'
            f'<g {L}><path d="M-20,-118 C10,-104 30,-70 20,-46 C0,-50 -24,-70 -40,-104 Z" fill="#9C6A44"/>'
            '<path d="M90,-104 C110,-80 120,-56 112,-36 C96,-50 80,-72 76,-104 Z" fill="#9C6A44"/></g>'
            f'<g {L}><path d="M150,-30 C180,-20 186,6 170,10 C176,-6 166,-18 146,-20 Z" fill="#D9C7A8"/>'
            '<ellipse cx="-60" cy="-6" rx="40" ry="10" fill="#D9C7A8"/><ellipse cx="80" cy="-6" rx="36" ry="9" fill="#D9C7A8"/></g>')
    head = (f'<g transform="translate(-118 -96)"><g {B}><ellipse cx="0" cy="-8" rx="44" ry="40" fill="#E8D8BE"/>'
            '<ellipse cx="-44" cy="-26" rx="22" ry="11" fill="#D9C7A8" transform="rotate(-20 -44 -26)"/>'
            '<ellipse cx="42" cy="-28" rx="20" ry="10" fill="#D9C7A8" transform="rotate(20 42 -28)"/></g>'
            f'<g {L}><path d="M-22,-44 C-26,-62 -18,-70 -12,-66 C-14,-58 -12,-50 -8,-44 Z" fill="#F3E7CF"/>'
            '<path d="M22,-44 C26,-62 18,-70 12,-66 C14,-58 12,-50 8,-44 Z" fill="#F3E7CF"/>'
            '<path d="M-10,-46 C-6,-30 6,-30 10,-46 Z" fill="#9C6A44"/></g>'
            f'<g {L}><ellipse cx="-6" cy="18" rx="30" ry="20" fill="#F2B8A8"/></g>'
            + flat('<ellipse cx="-16" cy="16" rx="4" ry="3" fill="#B86A5E"/><ellipse cx="4" cy="16" rx="4" ry="3" fill="#B86A5E"/>'
                   '<ellipse cx="-18" cy="-12" rx="5.2" ry="6.6" fill="#2B1A14"/><circle cx="-16" cy="-14.6" r="2" fill="#FFF"/>'
                   '<ellipse cx="18" cy="-12" rx="5.2" ry="6.6" fill="#2B1A14"/><circle cx="20" cy="-14.6" r="2" fill="#FFF"/>'
                   '<circle cx="-30" cy="2" r="6" fill="#F08B79" opacity="0.5"/><circle cx="30" cy="2" r="6" fill="#F08B79" opacity="0.5"/>'
                   '<path d="M-14,28 Q-6,33 2,28" fill="none" stroke="#8A4A3A" stroke-width="2.4" stroke-linecap="round"/>') + '</g>')
    return [mk("nativity", "cow-body", body, (0, -60), use=U + "Body; breathe with scaleY 1-1.02."),
            mk("nativity", "cow-head", head, (-100, -80), use=U + "Head (bead eyes, soft smile); nod / tilt +-5 deg about the neck.")]


def donkey_specs():
    U = "Donkey, standing, faces left, rig origin = ground between the feet. Order: legs, body, head. "
    DB, DD, DM = "#A89A8E", "#8A7C72", "#EDE4D8"
    legs = (f'<g {B} fill="{DD}"><rect x="-74" y="-90" width="20" height="88" rx="8"/><rect x="54" y="-90" width="20" height="88" rx="8"/>'
            f'<rect x="-48" y="-90" width="20" height="90" rx="8" fill="{DB}"/><rect x="78" y="-90" width="20" height="90" rx="8" fill="{DB}"/>'
            '<rect x="-50" y="-10" width="24" height="10" rx="4" fill="#4E3E34"/><rect x="76" y="-10" width="24" height="10" rx="4" fill="#4E3E34"/></g>')
    body = (f'<g {B}><ellipse cx="10" cy="-118" rx="100" ry="50" fill="{DB}"/>'
            f'<path d="M104,-130 C124,-124 132,-100 128,-80" fill="none" stroke="{DD}" stroke-width="7" stroke-linecap="round"/>'
            '<ellipse cx="128" cy="-76" rx="6" ry="10" fill="#4E3E34"/></g>'
            f'<g {L}><ellipse cx="10" cy="-92" rx="70" ry="20" fill="{DM}"/></g>')
    head = (f'<g transform="translate(-92 -170)"><g {B}><path d="M20,40 C10,10 0,-6 -10,-14 L-40,4 C-30,20 -10,44 0,60 Z" fill="{DB}"/>'
            f'<ellipse cx="-30" cy="-10" rx="34" ry="30" fill="{DB}"/>'
            f'<ellipse cx="-14" cy="-56" rx="10" ry="32" fill="{DB}" transform="rotate(10 -14 -56)"/>'
            f'<ellipse cx="6" cy="-52" rx="10" ry="30" fill="{DD}" transform="rotate(26 6 -52)"/></g>'
            f'<g {L}><ellipse cx="-14" cy="-56" rx="5" ry="22" fill="#E7B4B2" transform="rotate(10 -14 -56)"/>'
            f'<path d="M-6,-36 C4,-20 14,0 26,30 L18,34 C8,6 -2,-16 -12,-32 Z" fill="#4E3E34"/>'
            f'<ellipse cx="-50" cy="4" rx="24" ry="20" fill="{DM}"/></g>'
            + flat('<ellipse cx="-30" cy="-18" rx="5" ry="6.4" fill="#2B1A14"/><circle cx="-28" cy="-20.4" r="1.9" fill="#FFF"/>'
                   '<ellipse cx="-62" cy="0" rx="3.4" ry="2.6" fill="#7E6A60"/><circle cx="-16" cy="-2" r="6" fill="#F08B79" opacity="0.45"/>'
                   '<path d="M-60,14 Q-52,19 -44,14" fill="none" stroke="#6B4A3A" stroke-width="2.2" stroke-linecap="round"/>') + '</g>')
    return [mk("nativity", "donkey-legs", legs, (12, -90), use=U + "Legs."),
            mk("nativity", "donkey-body", body, (10, -118), use=U + "Body and tail; flick the tail."),
            mk("nativity", "donkey-head", head, (-82, -136), use=U + "Head with long ears; nod +-5 deg, twitch an ear.")]


# ================================================================ SHEPHERDS (hillside fields at night)
def specs_shepherds():
    out = []
    U = "Shepherds in the fields by night (2:8). "
    far = ('<defs><linearGradient id="sf-g" x1="0" y1="520" x2="0" y2="800" gradientUnits="userSpaceOnUse">'
           '<stop offset="0" stop-color="#344676"/><stop offset="1" stop-color="#2C3B66"/></linearGradient>'
           '<radialGradient id="sf-glow"><stop offset="0" stop-color="#FFD98A" stop-opacity="0.55"/>'
           '<stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient></defs>'
           '<g filter="url(#paperFar)"><path fill="url(#sf-g)" d="M-140,610 C40,580 180,540 300,540 C420,540 520,590 700,600 '
           'C900,610 1100,580 1300,590 C1500,600 1700,620 2060,600 L2060,1100 L-140,1100 Z"/></g>')
    # Bethlehem far away on the left hill: a few tiny roofs and lights
    rnd = _rng(5)
    tiny, glows = "", ""
    for i in range(14):
        x = 200 + i * 14 + rnd() * 6
        h = 10 + rnd() * 12
        y = 548 + abs(x - 300) * 0.25
        tiny += f'<rect x="{x:.0f}" y="{y - h:.0f}" width="12" height="{h:.0f}" fill="#4A4E80"/>'
        if rnd() > 0.4:
            tiny += f'<rect x="{x + 4:.0f}" y="{y - h + 4:.0f}" width="3.5" height="4" fill="{WIN}"/>'
            glows += f'<circle cx="{x + 6:.0f}" cy="{y - h + 6:.0f}" r="10" fill="url(#sf-glow)"/>'
    far += f'<g {B}>{tiny}</g>{glows}'
    out.append(mk("shepherds", "hills-far", far, (960, 680), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: far night hills (top ~ y 540-610) with little Bethlehem's lights on the left hill (~x 300)."))
    mid = ('<defs><linearGradient id="sm-g" x1="0" y1="660" x2="0" y2="960" gradientUnits="userSpaceOnUse">'
           '<stop offset="0" stop-color="#2F5060"/><stop offset="1" stop-color="#284452"/></linearGradient></defs>'
           '<g filter="url(#paperMid)"><path fill="url(#sm-g)" d="M-140,720 C160,680 420,676 700,700 C980,724 1200,690 1460,676 '
           'C1700,664 1900,690 2060,700 L2060,1100 L-140,1100 Z"/></g>'
           f'<g {B} fill="#3A6070">' + "".join(f'<path d="M{x},{y} a20,20 0 0 1 32,-14 a22,22 0 0 1 36,6 a16,16 0 0 1 20,12 Z"/>'
                                                 for x, y in ((240, 706), (1320, 690), (1720, 682))) + '</g>')
    out.append(mk("shepherds", "hills-mid", mid, (960, 820), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: mid hills, dark blue-green fields with a few bushes (top ~ y 680-720)."))
    near = ('<defs><linearGradient id="sn-g" x1="0" y1="760" x2="0" y2="1100" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#3C6266"/><stop offset="1" stop-color="#2C4A4E"/></linearGradient></defs>'
            '<g filter="url(#paperNear)"><path fill="url(#sn-g)" d="M-140,820 C200,790 520,790 860,810 C1200,830 1500,800 1760,790 '
            'C1900,786 2000,792 2060,796 L2060,1100 L-140,1100 Z"/></g>'
            f'<g {B} fill="#4E7A6E">' + "".join(
                f'<path d="M{x},{y} Q{x - 2},{y - 28} {x - 10},{y - 44} Q{x + 6},{y - 26} {x + 10},{y} Z"/>'
                f'<path d="M{x + 8},{y} Q{x + 12},{y - 34} {x + 14},{y - 56} Q{x + 20},{y - 30} {x + 22},{y} Z"/>'
                for x, y in ((60, 1060), (420, 980), (980, 1050), (1500, 990), (1860, 1070), (1240, 900), (700, 880))) + '</g>')
    out.append(mk("shepherds", "hillside", near, (960, 940), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: the near slope where the shepherds watch (top ~ y 790-830), grass tufts. People and sheep stand on it."))
    logs = (f'<g {B}><rect x="-70" y="-22" width="140" height="22" rx="11" fill="#6E4329" transform="rotate(-12)"/>'
            '<rect x="-70" y="-22" width="140" height="22" rx="11" fill="#5E3A24" transform="rotate(12)"/></g>'
            f'<g {L} fill="#8E8A9A">' + "".join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * 0.7:.0f}"/>' for x, y, r in
                                                ((-92, -4, 18), (-58, 6, 16), (-16, 10, 15), (28, 10, 16), (66, 6, 15), (96, -4, 17))) + '</g>'
            + flat('<circle cx="-44" cy="-14" r="5" fill="#C9603E"/><circle cx="40" cy="-12" r="5" fill="#C9603E"/>'))
    out.append(mk("shepherds", "campfire", logs, (0, 0), pad=16,
                  use=U + "A small, gentle campfire: crossed logs in a ring of stones. Origin = ground centre; flames at (0, -14)."))
    for n, sc, lean in (("flame-a", 1.0, 0), ("flame-b", 0.9, 6)):
        fl = (f'<g {B}><path d="M0,0 C-44,-6 -50,-44 -26,-74 C-24,-52 -10,-50 -6,-62 C-10,-90 6,-116 {18 + lean},-134 '
              f'C16,-104 40,-86 44,-56 C48,-24 36,-2 0,0 Z" fill="#F29A4A"/></g>'
              f'<g {L}><path d="M0,-4 C-26,-8 -28,-34 -12,-52 C-8,-40 2,-40 4,-52 C14,-70 {12 + lean},-82 {14 + lean},-90 '
              'C24,-66 30,-44 26,-26 C22,-10 14,-4 0,-4 Z" fill="#FFC45C"/></g>'
              f'<g {L}><path d="M2,-6 C-10,-10 -10,-26 0,-38 C6,-30 14,-28 14,-16 C14,-8 8,-6 2,-6 Z" fill="#FFF0BE"/></g>')
        out.append(mk("shepherds", n, f'<g transform="scale({sc})">{fl}</g>', (0, 0), pad=14,
                      use=U + "Campfire flame, frame " + n[-1].upper() + ": alternate a / b every 6-8 frames (gentle, never roaring). "
                              "Pivot = base, at campfire origin + (0, -14)."))
    fg = ('<defs><radialGradient id="fg-g" cx="0" cy="0" r="520" gradientUnits="userSpaceOnUse">'
          '<stop offset="0" stop-color="#FFD98A" stop-opacity="0.8"/><stop offset="0.35" stop-color="#FFB45A" stop-opacity="0.3"/>'
          '<stop offset="1" stop-color="#FFB45A" stop-opacity="0"/></radialGradient></defs><circle r="520" fill="url(#fg-g)"/>')
    out.append(mk("shepherds", "fire-glow", fg, (0, 0), k=KB, shadow=False, pad=4,
                  use=U + "Warm firelight (r 520 fpx) around the campfire; mixBlendMode 'screen', opacity 0.5-0.7, breathe +-5%. "
                          "Firelight, not God-light."))
    for n, d, col in (("rock-a", "M-80,0 C-90,-30 -60,-62 -10,-64 C40,-66 84,-40 86,0 Z", "#5E6A78"),
                      ("rock-b", "M-50,0 C-56,-24 -34,-40 0,-42 C30,-40 54,-24 52,0 Z", "#6A7684")):
        out.append(mk("shepherds", n, f'<g {B}><path d="{d}" fill="{col}"/></g><g {L}><path d="{d}" fill="#7E8A98" transform="translate(-10 -8) scale(0.6)"/></g>',
                      (0, 0), pad=14, use=U + "A rounded rock (a seat for a shepherd). Origin = bottom centre."))
    wall = f'<g {B} fill="#6E7684">' + "".join(
        f'<rect x="{x}" y="{y}" width="{w}" height="34" rx="14"/>' for x, y, w in
        ((-300, -34, 120), (-176, -36, 110), (-62, -34, 130), (72, -36, 112), (188, -34, 112),
         (-250, -68, 110), (-136, -70, 120), (-12, -68, 110), (102, -70, 120))) + '</g>'
    wall += f'<g {L} fill="#848C9A">' + "".join(f'<rect x="{x}" y="-96" width="{w}" height="30" rx="13"/>' for x, w in
                                               ((-200, 100), (-96, 110), (18, 100), (122, 90))) + '</g>'
    out.append(mk("shepherds", "fold-wall", wall, (0, 0), pad=16,
                  use=U + "A low dry-stone sheepfold wall (600 fpx). Origin = bottom centre. Sheep rest behind / beside it."))
    sheep = (f'<g {B}><path d="M-70,0 C-84,-20 -78,-56 -40,-64 C-10,-76 40,-74 66,-56 C90,-40 90,-12 76,0 Z" fill="#F3EEE4"/></g>'
             f'<g {L} fill="#FBF8F0">' + "".join(f'<circle cx="{x}" cy="{y}" r="{r}"/>' for x, y, r in
                                                 ((-40, -58, 16), (-12, -66, 18), (20, -66, 18), (50, -56, 16), (-56, -36, 14), (70, -30, 14))) + '</g>'
             f'<g {B}><ellipse cx="-78" cy="-40" rx="26" ry="22" fill="#5A4A44"/><ellipse cx="-96" cy="-52" rx="12" ry="6" fill="#4A3C36" transform="rotate(-24 -96 -52)"/></g>'
             + flat('<ellipse cx="-86" cy="-44" rx="3.6" ry="4.6" fill="#1E1410"/><circle cx="-85" cy="-46" r="1.4" fill="#FFF"/>'
                    '<path d="M-96,-32 Q-90,-28 -84,-32" fill="none" stroke="#2B1A14" stroke-width="2" stroke-linecap="round"/>'
                    '<circle cx="-72" cy="-32" r="4.5" fill="#F08B79" opacity="0.4"/>'))
    out.append(mk("shepherds", "sheep-resting", sheep, (0, 0), pad=16,
                  use=U + "A sheep lying down, resting, faces left (round, soft, smiling). Origin = ground centre. Use with "
                          "animals/lamb-* for standing sheep. Breathe with scaleY 1-1.02."))
    dawn = ('<defs><linearGradient id="db-g" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#3A4E8E"/><stop offset="0.5" stop-color="#7A8CC0"/><stop offset="0.8" stop-color="#C9B6C8"/>'
            '<stop offset="1" stop-color="#F2CDB4"/></linearGradient></defs>'
            '<rect x="-96" y="-54" width="2112" height="1188" fill="url(#db-g)" filter="url(#paperSky)"/>')
    out.append(mk("shepherds", "dawn-sky", dawn, (960, 540), k=KB, shadow=False, pad=6,
                  use=U + "9.1: the dawn-blue sky as the shepherds walk back, praising God (soft blue to peach at the horizon)."))
    return out


# ================================================================ ANGELS and GLORY (God only as light)
ANGEL = ("M0,-540 C40,-540 64,-508 68,-456 C76,-390 96,-280 122,-170 C136,-110 150,-56 152,-24 C154,-6 142,4 122,0 "
         "C102,-6 84,-6 62,2 C42,8 20,6 0,0 C-20,6 -42,8 -62,2 C-84,-6 -102,-6 -122,0 C-142,4 -154,-6 -152,-24 "
         "C-150,-56 -136,-110 -122,-170 C-96,-280 -76,-390 -68,-456 C-64,-508 -40,-540 0,-540 Z")
ANGEL_MID = ("M0,-500 C22,-496 40,-470 46,-430 C56,-360 74,-260 92,-160 C102,-104 110,-56 110,-30 C110,-14 96,-8 80,-12 "
             "C60,-16 40,-10 20,-6 C8,-4 -8,-4 -20,-6 C-40,-10 -60,-16 -80,-12 C-96,-8 -110,-14 -110,-30 "
             "C-110,-56 -102,-104 -92,-160 C-74,-260 -56,-360 -46,-430 C-40,-470 -22,-496 0,-500 Z")
ANGEL_IN = ("M0,-462 C14,-458 26,-438 30,-404 C38,-340 50,-250 60,-160 C66,-110 68,-70 64,-46 C50,-38 30,-36 0,-36 "
            "C-30,-36 -50,-38 -64,-46 C-68,-70 -66,-110 -60,-160 C-50,-250 -38,-340 -30,-404 C-26,-438 -14,-458 0,-462 Z")


def _lobes(pts, bulge):
    d = ""
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        dx, dy = x1 - x0, y1 - y0
        ln = math.hypot(dx, dy) or 1
        nx, ny = dy / ln, -dx / ln          # outward (left of travel = down/right side of the wing)
        mx, my = (x0 + x1) / 2 + nx * bulge, (y0 + y1) / 2 + ny * bulge
        d += f" Q{mx:.0f},{my:.0f} {x1},{y1}"
    return d


WING_TIPS = [(262, -150), (250, -66), (220, -20), (178, 8), (132, 20), (86, 20), (42, 12), (0, 0)]
COVERT_TIPS = [(214, -150), (196, -104), (162, -76), (122, -56), (80, -38), (38, -18), (0, 0)]


def wing_d():
    """a soft right wing, attach point (0, 0): a smooth leading edge sweeping up and out to a rounded tip, then long
    rounded feather tips hanging down back to the body (cartoon wing, cut paper)."""
    return ("M0,0 C8,-70 70,-150 150,-182 C200,-200 246,-196 264,-178 C276,-166 272,-156 262,-150"
            + _lobes(WING_TIPS, 16) + " Z")


def covert_d():
    return ("M0,0 C10,-60 64,-128 134,-156 C170,-170 200,-168 214,-158 C220,-154 218,-152 214,-150"
            + _lobes(COVERT_TIPS, 12) + " Z")


def feather_rows():
    lines = "".join(f'<path d="M{x * 0.35:.0f},{y * 0.35 - 70:.0f} Q{x * 0.7:.0f},{y * 0.7 - 50:.0f} {x - 4},{y - 14}" fill="none" '
                    f'stroke="#EBCB7A" stroke-width="3" stroke-linecap="round" opacity="0.8"/>' for x, y in WING_TIPS[1:6])
    return lines, f'<path d="{covert_d()}" fill="#F6E2A8"/>'


def specs_angels():
    out = []
    U = "Luke 2:9-14. "
    wash = ('<defs><linearGradient id="gw-l" x1="0" y1="-54" x2="0" y2="1134" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#FFEFB8" stop-opacity="0.95"/><stop offset="0.35" stop-color="#FFE3A0" stop-opacity="0.55"/>'
            '<stop offset="0.75" stop-color="#FFD98A" stop-opacity="0.12"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></linearGradient>'
            '<radialGradient id="gw-r" cx="960" cy="-120" r="1100" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#FFF8DC" stop-opacity="0.9"/><stop offset="0.45" stop-color="#FFEFC0" stop-opacity="0.35"/>'
            '<stop offset="1" stop-color="#FFEFC0" stop-opacity="0"/></radialGradient></defs>'
            '<rect x="-96" y="-54" width="2112" height="1188" fill="url(#gw-l)"/><rect x="-96" y="-54" width="2112" height="1188" fill="url(#gw-r)"/>')
    out.append(mk("angels", "glory-wash", wash, (960, 540), k=KB, shadow=False, pad=4,
                  use=U + "'The glory of the Lord shone around them' (2:9): God shown only as light, a warm gold wash from ABOVE "
                          "over the whole hillside (same language as light/*). Fade in slowly (2-3 s, opacity 0 -> 1), never a flash. "
                          "No figure, face or source shape. Pip stays at the side, never centred in it."))
    wedges = ""
    src = (960, -300)
    for i, a in enumerate(range(-48, 49, 12)):
        a0, a1 = math.radians(90 + a - 3.2), math.radians(90 + a + 3.2)
        R = 1700
        col = "url(#gr-a)" if i % 2 == 0 else "url(#gr-b)"
        wedges += (f'<path d="M{src[0]},{src[1]} L{src[0] + R * math.cos(a0):.0f},{src[1] + R * math.sin(a0):.0f} '
                   f'L{src[0] + R * math.cos(a1):.0f},{src[1] + R * math.sin(a1):.0f} Z" fill="{col}"/>')
    rays = ('<defs><radialGradient id="gr-a" cx="960" cy="-300" r="1700" gradientUnits="userSpaceOnUse">'
            '<stop offset="0.15" stop-color="#FFF3CF" stop-opacity="0.75"/><stop offset="0.55" stop-color="#FFE3A0" stop-opacity="0.3"/>'
            '<stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>'
            '<radialGradient id="gr-b" cx="960" cy="-300" r="1700" gradientUnits="userSpaceOnUse">'
            '<stop offset="0.15" stop-color="#FFFBE8" stop-opacity="0.6"/><stop offset="0.5" stop-color="#FFEFC0" stop-opacity="0.22"/>'
            '<stop offset="1" stop-color="#FFE7A6" stop-opacity="0"/></radialGradient>'
            '<filter id="gr-soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="8"/></filter></defs>'
            f'<g filter="url(#gr-soft)"><g filter="url(#paperSky)">{wedges}</g></g>')
    out.append(mk("angels", "glory-rays", rays, (960, 540), k=KB, shadow=False, pad=4,
                  use=U + "Soft paper rays fanning DOWN from above the top of the frame (source (960, -300)), with glory-wash. "
                          "Stage layer; slide x to move the source. Rotate at most +-3 deg, slowly."))
    glow = ('<defs><radialGradient id="ag-g" cx="0" cy="0" r="440" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#FFF8DC" stop-opacity="0.95"/><stop offset="0.35" stop-color="#FFEFC0" stop-opacity="0.55"/>'
            '<stop offset="0.7" stop-color="#FFE3A0" stop-opacity="0.18"/><stop offset="1" stop-color="#FFE3A0" stop-opacity="0"/>'
            '</radialGradient></defs><circle r="440" fill="url(#ag-g)"/>')
    out.append(mk("angels", "angel-glow", glow, (0, 0), k=KB, shadow=False, pad=4,
                  use=U + "Soft round glow behind the angel (r 440 fpx). Centre it on angel origin + (0, -280). Gentle pulse +-4%."))
    body = (f'<g {B}><path d="{ANGEL}" fill="#F3D58C"/></g>'
            f'<g {L}><path d="{ANGEL_MID}" fill="#FFEFC8"/></g>'
            f'<g {L}><path d="{ANGEL_IN}" fill="#FFF9EC"/></g>'
            + flat('<path d="M-30,-300 C-34,-220 -40,-140 -44,-60 M30,-300 C34,-220 40,-140 44,-60 M0,-380 L0,-60" fill="none" '
                   'stroke="#F3D58C" stroke-width="5" stroke-linecap="round" opacity="0.7"/>'
                   + "".join(f'<path d="{SPARK}" transform="translate({x} {y}) scale(0.45)" fill="#FFFFFF" opacity="0.8"/>'
                             for x, y in ((-80, -160), (88, -230), (-50, -420), (60, -90)))))
    out.append(mk("angels", "angel-body", body, (0, -270), pad=20,
                  use=U + "The angel of the Lord (2:9): a tall, soft, glowing paper shape in pale gold and cream layers, ~540 fpx "
                          "tall. NO face, NO hands, no figure details: it reads as an angel by its glow and wings, never as a "
                          "person and never as God. Rig origin = base of the shape; wings attach at (+-40, -400). Rise slowly "
                          "(y -40 over 2 s) with angel-glow; sway +-1.5 deg."))
    fl, cov = feather_rows()
    wing = ('<g transform="scale(1.25)">' + f'<g {B}><path d="{wing_d()}" fill="#FFF4DA"/></g>' + flat(fl)
            + f'<g {L}>{cov}</g></g>')
    out.append(mk("angels", "angel-wing-R", wing, (0, 0), pad=20,
                  use=U + "The angel's right wing (viewer-right), gentle feather scallops, cream and pale gold. Pivot = attach point; "
                          "place at angel origin + (40, -400), behind angel-body. Flutter slowly +-4 deg (never flapping fast)."))
    out.append(mk("angels", "angel-wing-L", f'<g transform="scale(-1 1)">{wing}</g>', (0, 0), pad=20,
                  use=U + "The angel's left wing (mirror of wing-R). Place at angel origin + (-40, -400), behind angel-body."))
    hostglow = ('<defs><radialGradient id="hg-g" cx="0" cy="-30" r="70" gradientUnits="userSpaceOnUse">'
                '<stop offset="0" stop-color="#FFF8DC" stop-opacity="0.9"/><stop offset="0.5" stop-color="#FFE3A0" stop-opacity="0.35"/>'
                '<stop offset="1" stop-color="#FFE3A0" stop-opacity="0"/></radialGradient></defs>')
    for n, s, wk, rot in (("host-a", 1.0, 1.0, 0), ("host-b", 0.85, 1.25, -8), ("host-c", 0.7, 0.85, 10)):
        mini = (hostglow + '<circle cx="0" cy="-30" r="70" fill="url(#hg-g)"/>'
                f'<g transform="rotate({rot}) scale({s})">'
                f'<g {SOFT}><g transform="translate(8 -44) scale({0.16 * wk})"><path d="{wing_d()}" fill="#FFF4DA"/></g>'
                f'<g transform="translate(-8 -44) scale({-0.16 * wk} {0.16 * wk})"><path d="{wing_d()}" fill="#FFF4DA"/></g></g>'
                f'<g {SOFT}><g transform="scale(0.12)"><path d="{ANGEL}" fill="#F6DD9A"/><path d="{ANGEL_MID}" fill="#FFF6DE"/></g></g></g>')
        out.append(mk("angels", n, mini, (0, -30), shadow=False, pad=10,
                      use=U + "'A multitude of the heavenly army' (2:13): one small glowing host shape (faceless teardrop + tiny wings "
                              "+ its own soft glow), ~90 fpx. Scatter 20-40 across the night sky (mix a / b / c, scale 0.6-1.3, "
                              "flipX some); fade in softly one by one and bob +-6 px. Pivot = centre of the glow."))
    orb = (hostglow + '<circle cx="0" cy="-30" r="70" fill="url(#hg-g)" opacity="0.5"/>'
           f'<g {SOFT}><circle cx="0" cy="-30" r="6" fill="#FFF6DE"/></g>')
    out.append(mk("angels", "host-orb", orb, (0, -30), shadow=False, pad=10,
                  use=U + "A tiny far-away glow for the back of the heavenly host (fill the sky between host-a/b/c)."))
    return out


# ================================================================ CAST (figures.py)
LOOKS = {
    "mary": dict(name="Mary", SK="#C08352", SKD="#A26A42", HAIR="#2F1F1A", HAIRS="#4E3429", BROW="#2F1F1A",
                 LIP="#97493F", MOUTH="#5E2620", TONGUE="#D9746A", lash=True, head="veil",
                 VEIL="#5B7DB1", VEILD="#48679A", VEILEDGE="#F3E7CF", body="long",
                 ROBE="#C97A5D", HEM="#8E4A36", over="panels", OVER="#5B7DB1", OVERT="#F3E7CF",
                 SASH="#F3E7CF", SASHD="#E2D2B4", SLEEVE="#C97A5D", CUFF="#8E4A36", SANDAL="#6E4329"),
    "joseph": dict(name="Joseph", SK="#A9693F", SKD="#8E5634", HAIR="#3A2418", HAIRS="#5A3A28", BROW="#3A2418",
                   LIP="#86453A", MOUTH="#5E2620", TONGUE="#D9746A", head="cloth", beard="full",
                   BEARD="#4A3020", BEARDS="#8C7A6A", MOUST="#4A3020",
                   CLOTH="#E6D8BC", CLOTHD="#CDBD9C", BAND="#7A5236", body="tunic",
                   ROBE="#C9A06A", HEM="#7A5236", STRIPE="#E6D8BC", over="mantle", OVER="#7C7F48", OVERT="#C9B77A",
                   SASH="#E6D8BC", SASHD="#7A5236", SLEEVE="#C9A06A", CUFF="#7A5236", SANDAL="#6E4329"),
    "shepherd-elder": dict(name="Elder shepherd", SK="#9A5E3A", SKD="#7F4B2D", HAIR="#A9A296", HAIRS="#8E877C", BROW="#B9B2A6",
                           LIP="#7E4034", MOUTH="#5E2620", TONGUE="#D9746A", head="cloth", beard="full",
                           BEARD="#B9B2A6", BEARDS="#8E877C", MOUST="#CFC9BE",
                           CLOTH="#EADFC8", CLOTHD="#D2C3A6", CLOTHSTRIPE="#8E5A3A", BAND="#8E3B2E", body="tunic",
                           ROBE="#8E6440", HEM="#5E3F28", STRIPE="#C9A878", over="vest", OVER="#F1E7D3", OVERD="#D8CBB2",
                           SASH="#C9A878", SASHD="#8E6440", SLEEVE="#8E6440", CUFF="#5E3F28", SANDAL="#5E3A24"),
    "shepherd-young": dict(name="Young shepherd", SK="#B07045", SKD="#93593A", HAIR="#2A1B16", HAIRS="#47302A", BROW="#2A1B16",
                           LIP="#86453A", MOUTH="#5E2620", TONGUE="#D9746A", head="cloth", beard="short", BEARD="#2A1B16",
                           CLOTH="#D9B989", CLOTHD="#BFA071", BAND="#3F7F86", body="tunic",
                           ROBE="#E0CFA8", HEM="#3F7F86", STRIPE="#B0583A", over="mantle", OVER="#B0583A", OVERT="#E8C27A",
                           SASH="#8A5A3C", SASHD="#6E4329", SLEEVE="#E0CFA8", CUFF="#3F7F86", SANDAL="#6E4329"),
    "shepherd-boy": dict(name="Boy shepherd", SK="#B8794A", SKD="#9A6038", HAIR="#2A1B16", HAIRS="#47302A", BROW="#2A1B16",
                         LIP="#97493F", MOUTH="#5E2620", TONGUE="#D9746A", head="curls", BAND="#C2402F", body="short",
                         ROBE="#D9A441", HEM="#8A5A3C", SASH="#8A5A3C", SASHD="#6E4329", SLEEVE="#D9A441", CUFF="#8A5A3C",
                         bare_forearm=True, leg_top=-84, SANDAL="#6E4329"),
}


def specs_cast():
    out = []
    for who, look in LOOKS.items():
        out += figures.person_specs(who, look)
    out += figures.prop_specs()
    USE.update(figures.USE)
    return out
