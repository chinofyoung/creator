"""Ep02 "The Very First Garden" (Genesis 2:4-3:24): the episode's own world pieces.

Groups (world.py puts them together for export.py and WORLD.md):
  ui       title-ep02, verse-card-ep02 (Genesis 3:9), end-tease-ep03 ("Next time: a really big boat!")
  garden   the garden of Eden: three fruit-tree rigs, the tree of life and the tree of the knowledge of good and
           evil (each its own rig with its own fruit), the river that parts into four streams, rising mist,
           bare earth and an earth mound (2:5-7), big hiding leaves (3:8), a fig leaf, a thorn-and-thistle sprig
           (3:18), the sunrise exit (sky, glow, garden edge, path) and single fruits for close-ups
  serpent  the serpent (3:1-5, 3:14) as a puppet: head + two body poses. Soft and round, half-lidded sly
           eyes, a smooth closed smile; no fangs, no tongue, nothing sharp. "Sneaky", never "frightening".

Drawn with the shared kit (worldkit.py) in style-frame px (fpx), same paper filters and palette as Ep01.
Light on the trees is never God's light: the tree of life's fruit is golden fruit, not a glow source.
People-only additions for Ep02 (sleep / waking / worried / sad faces, the Gen 3:21 tunics, the fig-leaf
cluster) live in people.py, because <ShouldersUpPerson> draws them.
"""
import math

from worldkit import B, BROWN, BROWN2, CREAM, KB, KL, L, SOFT, SPARK, daisy_at, flat, mk, txt

# ================================================================ geometry helpers


def blob(cx, cy, rx, ry, n, bulge=0.62, wob=0.06, seed=0.0):
    """scalloped canopy blob like the frame's tree canopy: n points on an ellipse (clockwise on screen), joined
    by outward-bulging arcs."""
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n + seed
        k = 1 + wob * math.sin(3 * a + seed * 7)
        pts.append((cx + rx * k * math.cos(a), cy + ry * k * math.sin(a)))
    d = f"M{pts[0][0]:.1f},{pts[0][1]:.1f}"
    for i in range(n):
        x0, y0 = pts[i]
        x1, y1 = pts[(i + 1) % n]
        r = math.hypot(x1 - x0, y1 - y0) * bulge
        d += f" A{r:.1f},{r:.1f} 0 0 1 {x1:.1f},{y1:.1f}"
    return d + " Z"


def catmull(pts, steps=12):
    """sample a Catmull-Rom spline through pts."""
    out = []
    P = [pts[0]] + list(pts) + [pts[-1]]
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for s in range(steps):
            t = s / steps
            t2, t3 = t * t, t * t * t
            out.append(tuple(0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2
                                    + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3) for j in (0, 1)))
    out.append(pts[-1])
    return out


def normals(pts):
    out = []
    for i in range(len(pts)):
        a = pts[max(0, i - 1)]
        b = pts[min(len(pts) - 1, i + 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        ln = math.hypot(dx, dy) or 1
        out.append((-dy / ln, dx / ln))
    return out


def ribbon(spine, w0, w1, steps=14):
    """filled ribbon along a spline, width w0 at the start to w1 at the end (round-ish ends)."""
    pts = catmull(spine, steps)
    nrm = normals(pts)
    n = len(pts)
    left, right = [], []
    for i, ((x, y), (nx, ny)) in enumerate(zip(pts, nrm)):
        w = (w0 + (w1 - w0) * i / (n - 1)) / 2
        left.append((x + nx * w, y + ny * w))
        right.append((x - nx * w, y - ny * w))
    poly = left + right[::-1]
    return "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in poly) + " Z"


def leaf_d(L_, W):
    """pointed leaf from its stem point (0, 0), pointing up."""
    return (f'M0,0 C{W * 0.9:.1f},{-L_ * 0.25:.1f} {W * 0.8:.1f},{-L_ * 0.75:.1f} 0,{-L_:.1f} '
            f'C{-W * 0.8:.1f},{-L_ * 0.75:.1f} {-W * 0.9:.1f},{-L_ * 0.25:.1f} 0,0 Z')


def leaf(x, y, ang, L_, W, col):
    return f'<path d="{leaf_d(L_, W)}" fill="{col}" transform="translate({x} {y}) rotate({ang})"/>'


FIG = ("M0,0 C-8,-6 -20,-4 -30,-10 C-46,-4 -60,-16 -52,-30 C-62,-40 -58,-58 -42,-56 C-46,-72 -34,-86 -22,-78 "
       "C-20,-92 -8,-100 0,-104 C8,-100 20,-92 22,-78 C34,-86 46,-72 42,-56 C58,-58 62,-40 52,-30 "
       "C60,-16 46,-4 30,-10 C20,-4 8,-6 0,0 Z")
FIG_VEINS = ("M0,-4 L0,-92 M0,-30 L-38,-52 M0,-30 L38,-52 M0,-14 L-40,-20 M0,-14 L40,-20")


def fig_leaf(x, y, ang, s, col, vein):
    """one fig leaf (five soft lobes), stem point (x, y), ~104*s tall."""
    return (f'<g transform="translate({x} {y}) rotate({ang}) scale({s})"><path d="{FIG}" fill="{col}"/>'
            f'<path d="{FIG_VEINS}" fill="none" stroke="{vein}" stroke-width="3" stroke-linecap="round" opacity="0.75"/></g>')


def trunk(h, wb, wt, col="#8A5A3C", hi="#A8734E", branches=True, lean=0.0):
    """a paper trunk like the frame's (L8): base at (0, 0), top at (lean, -h)."""
    t = (f'<path fill="{col}" d="M{-wb},4 C{-wb * 0.72:.0f},{-h * 0.3:.0f} {-wt * 1.5 + lean * 0.5:.0f},{-h * 0.64:.0f} '
         f'{-wt + lean:.0f},{-h} L{wt + lean:.0f},{-h} C{wt * 1.5 + lean * 0.5:.0f},{-h * 0.64:.0f} {wb * 0.72:.0f},{-h * 0.3:.0f} {wb + 6},4 Z"/>')
    if branches:
        y0 = -h * 0.62
        t += (f'<path fill="{col}" d="M-6,{y0:.0f} C-34,{y0 - 28:.0f} -62,{y0 - 46:.0f} -86,{y0 - 84:.0f} L-72,{y0 - 92:.0f} '
              f'C-52,{y0 - 60:.0f} -26,{y0 - 44:.0f} 4,{y0 - 22:.0f} Z"/>'
              f'<path fill="{col}" d="M8,{y0 - 18:.0f} C34,{y0 - 42:.0f} 58,{y0 - 56:.0f} 82,{y0 - 94:.0f} L96,{y0 - 86:.0f} '
              f'C74,{y0 - 48:.0f} 46,{y0 - 30:.0f} 16,{y0 + 2:.0f} Z"/>')
    t += (f'<path fill="{hi}" opacity="0.6" d="M-4,-20 C-6,{-h * 0.34:.0f} {-6 + lean * 0.4:.0f},{-h * 0.64:.0f} '
          f'{-2 + lean:.0f},{-h + 8} L{6 + lean:.0f},{-h + 8} C{6 + lean * 0.4:.0f},{-h * 0.64:.0f} 8,{-h * 0.34:.0f} 12,-20 Z"/>')
    return t


def fruit_round(x, y, r, col, hi, leafc="#4F8A3A"):
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}"/>'
            f'<circle cx="{x - r * 0.3:.1f}" cy="{y - r * 0.36:.1f}" r="{r * 0.3:.1f}" fill="{hi}" opacity="0.75"/>'
            f'<path d="M{x},{y - r + 1} C{x + 3},{y - r - 8} {x + 10},{y - r - 10} {x + 15},{y - r - 7} '
            f'C{x + 11},{y - r - 2} {x + 6},{y - r} {x},{y - r + 1} Z" fill="{leafc}"/>')


def fruit_pear(x, y, s, col, hi):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0,-18 C8,-18 9,-8 12,0 C18,10 16,22 0,22 '
            f'C-16,22 -18,10 -12,0 C-9,-8 -8,-18 0,-18 Z" fill="{col}"/>'
            f'<ellipse cx="-5" cy="6" rx="4" ry="6" fill="{hi}" opacity="0.7"/>'
            f'<path d="M0,-18 L2,-26" stroke="#6B4A2A" stroke-width="3" stroke-linecap="round"/>'
            f'<path d="M2,-23 C8,-30 15,-30 18,-26 C13,-22 8,-21 2,-23 Z" fill="#4F8A3A"/></g>')


def fruit_life(x, y, r):
    """the tree of life's fruit: round, golden, a cream core and one tiny glint (it is fruit, not a light)."""
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="#F2B640"/>'
            f'<circle cx="{x}" cy="{y}" r="{r * 0.68:.1f}" fill="#FFD66E"/>'
            f'<circle cx="{x - r * 0.28:.1f}" cy="{y - r * 0.3:.1f}" r="{r * 0.26:.1f}" fill="#FFF3C4"/>'
            f'<path d="M{x},{y - r + 1} C{x - 2},{y - r - 8} {x - 8},{y - r - 11} {x - 14},{y - r - 9} '
            f'C{x - 10},{y - r - 3} {x - 5},{y - r} {x},{y - r + 1} Z" fill="#3E8C6E"/>')


def fruit_knowledge(x, y, r):
    """the fruit of the tree of the knowledge of good and evil: a big rosy two-tone fruit (soft, inviting)."""
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="#C8456A"/>'
            f'<path d="M{x - r * 0.2:.1f},{y - r * 0.98:.1f} A{r},{r} 0 0 1 {x + r * 0.98:.1f},{y + r * 0.2:.1f} '
            f'C{x + r * 0.5:.1f},{y - r * 0.05:.1f} {x + r * 0.05:.1f},{y - r * 0.5:.1f} {x - r * 0.2:.1f},{y - r * 0.98:.1f} Z" '
            f'fill="#E87A8E"/>'
            f'<circle cx="{x - r * 0.34:.1f}" cy="{y - r * 0.32:.1f}" r="{r * 0.24:.1f}" fill="#FFC9C9" opacity="0.8"/>'
            f'<path d="M{x},{y - r + 1} L{x + 2},{y - r - 9}" stroke="#6B4A2A" stroke-width="3" stroke-linecap="round"/>'
            f'<path d="M{x + 2},{y - r - 6} C{x + 9},{y - r - 14} {x + 18},{y - r - 14} {x + 22},{y - r - 9} '
            f'C{x + 16},{y - r - 4} {x + 9},{y - r - 3} {x + 2},{y - r - 6} Z" fill="#4F8A3A"/>')


# ================================================================ UI
def specs_ui():
    out = []
    title = "The Very First Garden"
    out.append(mk("ui", "title-ep02", f'<g {B}>{txt(0, 40, title, 104, "#F6C56A", "#F6C56A", 24)}</g>'
                  f'<g {L}>{txt(0, 40, title, 104, BROWN)}</g>', (0, 0),
                  use="Ep02 title lettering (Ep01's title style, sized to fit the plate). On ui/title-plate at y +70."))
    lines = ("Yahweh God called to the man,", "and said to him,", "“Where are you?”")
    verse = (f'<g {B}><rect x="-680" y="-300" width="1360" height="600" rx="54" fill="#73AC52"/></g>'
             f'<g {L}><rect x="-660" y="-280" width="1320" height="560" rx="40" fill="{CREAM}"/></g>'
             f'<g {L}>{txt(0, -150, lines[0], 70, BROWN)}{txt(0, -62, lines[1], 70, BROWN)}{txt(0, 26, lines[2], 70, BROWN)}</g>'
             f'<g {L}><rect x="-200" y="80" width="400" height="104" rx="52" fill="#F6C56A"/></g>'
             f'<g {L}>{txt(0, 152, "Genesis 3:9", 58, BROWN)}</g>'
             + flat(f'<path d="{SPARK}" transform="translate(-600 -220) scale(1.2)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(600 -220) scale(0.9)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(-600 220) scale(0.9)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(600 220) scale(1.2)" fill="#F6C56A"/>')
             + f'<g {L}>{fig_leaf(-560, 250, -30, 0.7, "#73AC52", "#4E8A3E")}{fig_leaf(560, 250, 30, 0.7, "#73AC52", "#4E8A3E")}</g>')
    out.append(mk("ui", "verse-card-ep02", verse, (0, 0),
                  use="Memory-verse card, Genesis 3:9 (WEB, verbatim: Yahweh God called to the man, and said to him, "
                      "“Where are you?”), split over three lines. 1360x600 fpx, same layout as Ep01's verse-card. Recap (beat 12), Short 3."))
    out.append(mk("ui", "end-tease-ep03", f'<g {B}>{txt(0, -40, "Next time:", 72, CREAM, CREAM, 22)}'
                  f'{txt(0, 80, "a really big boat!", 100, CREAM, CREAM, 24)}</g>'
                  f'<g {L}>{txt(0, -40, "Next time:", 72, BROWN2)}{txt(0, 80, "a really big boat!", 100, BROWN)}</g>', (0, 0),
                  use="End-card tease lettering for Ep03 (Noah), same two-line layout as Ep01's end-tease-ep02. On ui/end-plate."))
    return out


# ================================================================ GARDEN: trees
TREE_U = "Rig origin = trunk base (ground); trunk and canopy share it. Draw trunk, then canopy. Canopy pivot = top of trunk (sway +-2 deg). "


def canopy(cx, cy, rx, ry, cols, fronts, fruit, seed):
    back, mid, front = cols
    s = f'<g {B}><path d="{blob(cx, cy, rx, ry, 12, seed=seed)}" fill="{back}"/></g>'
    s += f'<g {L}><path d="{blob(cx, cy + ry * 0.06, rx * 0.8, ry * 0.78, 10, seed=seed + 1.1)}" fill="{mid}"/></g>'
    s += f'<g {L}>' + "".join(f'<path d="{blob(x, y, r, r * 0.82, 6, seed=seed + i)}" fill="{front}"/>'
                              for i, (x, y, r) in enumerate(fronts)) + '</g>'
    s += f'<g {L}>{fruit}</g>'
    return s


def specs_garden():
    out = []
    # ---- three garden fruit trees ("pleasant to the sight, and good for food")
    trees = {
        "a": dict(h=230, wb=32, wt=17, rx=205, ry=150, cols=("#4A8443", "#66A44E", "#7AB556"),
                  fronts=[(-100, -400, 40), (60, -440, 38), (-150, -310, 30), (110, -330, 30)],
                  fruit=lambda: "".join(fruit_round(x, y, 14, "#F29A4A", "#FFD0A0") for x, y in
                                        ((-130, -270), (-50, -350), (30, -385), (120, -300), (70, -255), (-110, -430), (150, -390), (-20, -300))),
                  what="round canopy, orange fruit"),
        "b": dict(h=250, wb=28, wt=15, rx=140, ry=215, cols=("#3F7A45", "#5A9A52", "#76B05A"),
                  fronts=[(-60, -520, 32), (50, -470, 34), (-70, -380, 30), (60, -360, 28)],
                  fruit=lambda: "".join(fruit_pear(x, y, 0.85, "#F2C450", "#FFF0B0") for x, y in
                                        ((-80, -330), (-30, -430), (40, -520), (80, -400), (20, -330), (-60, -560), (0, -620))),
                  what="tall oval canopy, golden pears"),
        "c": dict(h=200, wb=34, wt=20, rx=255, ry=118, cols=("#4E8A3E", "#6EA94F", "#8BC064"),
                  fronts=[(-150, -330, 34), (-30, -380, 40), (110, -350, 36), (190, -290, 26)],
                  fruit=lambda: "".join(fruit_round(x, y, 12, "#8E5BA8", "#C9A6DC") for x, y in
                                        ((-180, -270), (-90, -300), (0, -260), (90, -290), (170, -250), (-40, -350), (60, -370), (210, -320))),
                  what="wide umbrella canopy, purple plums"),
    }
    for k, t in trees.items():
        h = t["h"]
        out.append(mk("garden", f"fruit-tree-{k}-trunk", f'<g {B}>{trunk(h, t["wb"], t["wt"])}</g>', (0, 0),
                      use=TREE_U + f"Garden fruit tree {k.upper()} ({t['what']}), trunk."))
        cy = -h - t["ry"] * 0.72
        out.append(mk("garden", f"fruit-tree-{k}-canopy", canopy(0, cy, t["rx"], t["ry"], t["cols"], t["fronts"], t["fruit"](), 0.3 + ord(k)),
                      (0, -h), use=TREE_U + f"Garden fruit tree {k.upper()} ({t['what']}), canopy with fruit."))

    # ---- the tree of life: broad, soft teal-green, golden fruit and cream blossoms
    h = 280
    out.append(mk("garden", "tree-life-trunk", f'<g {B}>{trunk(h, 40, 22, "#9A6A48", "#BE8E66")}</g>', (0, 0),
                  use=TREE_U + "The tree of life (middle of the garden, 2:9): paler trunk."))
    life_fruit = "".join(fruit_life(x, y, 15) for x, y in
                         ((-190, -330), (-110, -400), (-20, -450), (80, -420), (170, -360), (-60, -340), (120, -320), (10, -370), (-150, -470), (200, -440)))
    blossoms = "".join(daisy_at(x, y, 1.1, "#FFF7EC") for x, y in ((-210, -400), (-60, -520), (150, -500), (220, -330), (-130, -300)))
    out.append(mk("garden", "tree-life-canopy",
                  canopy(0, -h - 140, 270, 185, ("#3E8C7A", "#58A88E", "#7CC4A6"),
                         [(-140, -500, 42), (30, -560, 44), (160, -470, 38), (-200, -390, 30)], life_fruit + blossoms, 2.2),
                  (0, -h), use=TREE_U + "The tree of life, canopy: soft teal-green with golden fruit and cream blossoms. "
                                        "Not a light source and never God's light (no rays or glow on it)."))
    out.append(mk("garden", "life-fruit", f'<g {B}>{fruit_life(0, 0, 15)}</g>', (0, 0),
                  use="One golden fruit of the tree of life (close-ups, 3:22). Pivot = centre."))

    # ---- the tree of the knowledge of good and evil: deep green rounded canopy, big rosy fruit, a low branch
    h = 260
    out.append(mk("garden", "tree-knowledge-trunk", f'<g {B}>{trunk(h, 38, 20, "#7E5136", "#9C6C4A", lean=-10)}</g>', (0, 0),
                  use=TREE_U + "The tree of the knowledge of good and evil (2:9, 2:17): trunk. Add tree-knowledge-branch for the serpent."))
    kfruit = "".join(fruit_knowledge(x, y, 19) for x, y in
                     ((-150, -330), (-60, -420), (40, -460), (140, -380), (60, -320), (-110, -480), (180, -460)))
    out.append(mk("garden", "tree-knowledge-canopy",
                  canopy(-10, -h - 150, 235, 175, ("#3D6E3A", "#55893F", "#6FA24A"),
                         [(-120, -470, 38), (40, -530, 40), (150, -440, 34), (-180, -370, 28)], kfruit, 4.1),
                  (-10, -h), use=TREE_U + "Tree of knowledge, canopy: deeper green, big rosy two-tone fruit (distinct from the tree of life). "
                                          "Highlight it softly in 3.2 with a scene-side warm rim or slight scale-up, never with light/* God-light."))
    br = ribbon([(6, -170), (90, -190), (180, -196), (270, -186), (360, -192)], 30, 12)
    twig = ribbon([(250, -188), (285, -230), (300, -262)], 10, 5)
    bleaves = (leaf(300, -262, 20, 60, 26, "#55893F") + leaf(330, -196, 60, 56, 24, "#6FA24A") + leaf(200, -196, -30, 52, 22, "#55893F")
               + leaf(120, -192, 200, 48, 20, "#6FA24A") + leaf(362, -192, 95, 50, 22, "#55893F"))
    out.append(mk("garden", "tree-knowledge-branch",
                  f'<g {B}><path d="{br}" fill="#7E5136"/><path d="{twig}" fill="#7E5136"/></g><g {L}>{bleaves}</g>'
                  f'<g {L}>{fruit_knowledge(232, -158, 19)}</g>', (6, -180),
                  use=TREE_U + "Tree of knowledge: the low branch to the right (draw after the canopy). Pivot = where it leaves the trunk. "
                               "The serpent rests on it: put the serpent rig origin (its neck) at tree origin + (230, -232) "
                               "with serpent/coil-body (its belly then sits on the branch top). One fruit hangs under it."))
    out.append(mk("garden", "knowledge-fruit", f'<g {B}>{fruit_knowledge(0, 0, 19)}</g>', (0, 0),
                  use="One fruit of the tree of knowledge (7.1: a hand lifting fruit near the face; no bite close-up). Pivot = centre."))

    # ---- the river (2:10-14): one river out of Eden that parts into four streams (stage layer, on garden-ground)
    gdefs = ('<defs><linearGradient id="rv-g" x1="0" y1="680" x2="0" y2="1110" gradientUnits="userSpaceOnUse">'
             '<stop offset="0" stop-color="#BDE6EA"/><stop offset="0.45" stop-color="#86C7D6"/><stop offset="1" stop-color="#5FA7C6"/>'
             '</linearGradient></defs>')
    main = [(960, 690), (948, 730), (968, 775), (960, 818)]
    streams = [[(960, 815), (860, 836), (600, 862), (250, 905), (-160, 960)],
               [(960, 815), (915, 860), (800, 930), (660, 1020), (540, 1120)],
               [(960, 815), (1005, 860), (1120, 930), (1260, 1020), (1380, 1120)],
               [(960, 815), (1060, 836), (1320, 862), (1670, 905), (2080, 960)]]
    bank = (f'<path d="{ribbon(main, 34, 92)}" fill="#E6D9A8"/>'
            + "".join(f'<path d="{ribbon(s, 40, 150)}" fill="#E6D9A8"/>' for s in streams))
    water = (f'<path d="{ribbon(main, 18, 72)}" fill="url(#rv-g)"/>'
             + "".join(f'<path d="{ribbon(s, 26, 118)}" fill="url(#rv-g)"/>' for s in streams)
             + '<ellipse cx="960" cy="818" rx="52" ry="18" fill="url(#rv-g)"/>')
    rip = ""
    for s in streams:
        pts = catmull(s, 10)
        for t in (0.35, 0.6, 0.85):
            x, y = pts[int(t * (len(pts) - 1))]
            w = 12 + 34 * t
            rip += f'<path d="M{x - w:.0f},{y:.0f} C{x - w * 0.4:.0f},{y - 6:.0f} {x + w * 0.4:.0f},{y - 6:.0f} {x + w:.0f},{y:.0f} C{x + w * 0.4:.0f},{y + 3:.0f} {x - w * 0.4:.0f},{y + 3:.0f} {x - w:.0f},{y:.0f} Z"/>'
    river = (gdefs + f'<g filter="url(#paperMid)">{bank}</g><g filter="url(#paperMid)">{water}</g>'
             f'<g filter="url(#piece)" fill="#EAF7F6" opacity="0.9">{rip}</g>')
    out.append(mk("garden", "river-four", river, (960, 900), k=KL, shadow=False, pad=60,
                  use="Stage layer: the river out of Eden (source at the horizon, x 960 y 690) parting into four streams that "
                      "fan out to the bottom edge (2:10). Draw on garden/ground, under bushes and trees. Drift a light sweep over it."))
    ground = ('<defs><linearGradient id="gg-a" x1="0" y1="660" x2="0" y2="1100" gradientUnits="userSpaceOnUse">'
              '<stop offset="0" stop-color="#B5D07E"/><stop offset="1" stop-color="#86B35C"/></linearGradient>'
              '<linearGradient id="gg-b" x1="0" y1="800" x2="0" y2="1100" gradientUnits="userSpaceOnUse">'
              '<stop offset="0" stop-color="#8FBF62"/><stop offset="1" stop-color="#5E9142"/></linearGradient></defs>'
              '<g filter="url(#paperMid)"><path fill="url(#gg-a)" d="M-140,700 C200,680 520,676 800,688 C1040,698 1260,680 1500,676 '
              'C1760,672 1940,690 2060,696 L2060,1100 L-140,1100 Z"/></g>'
              '<g filter="url(#paperNear)"><path fill="url(#gg-b)" d="M-140,1000 C200,960 420,990 560,1010 L620,1100 L-140,1100 Z"/>'
              '<path fill="url(#gg-b)" d="M2060,990 C1760,960 1520,985 1400,1012 L1330,1100 L2060,1100 Z"/></g>')
    out.append(mk("garden", "ground", ground, (960, 880), k=KL, shadow=False, pad=60,
                  use="Stage layer: the garden floor (soft green from y ~690 down, two near corners). Over land/hills-far "
                      "(and hills-mid if wanted), under garden/river-four."))

    # ---- before the garden (2:5-7): bare land, an earth mound, rising mist
    bare = ('<g filter="url(#paperFar)"><path fill="#E2C8A0" d="M-140,690 C160,650 420,640 700,660 C980,680 1180,640 1460,636 '
            'C1700,632 1900,660 2060,670 L2060,1100 L-140,1100 Z"/></g>'
            '<g filter="url(#paperMid)"><path fill="#CDA77A" d="M-140,800 C220,760 520,770 820,790 C1100,808 1360,780 1640,770 '
            'C1840,764 1980,780 2060,788 L2060,1100 L-140,1100 Z"/></g>'
            '<g filter="url(#paperNear)"><path fill="#B58A60" d="M-140,950 C200,912 500,920 780,946 C1060,972 1320,956 1580,932 '
            'C1780,916 1960,926 2060,934 L2060,1100 L-140,1100 Z"/></g>'
            '<g filter="url(#piece)" fill="#D9C2A0">' + "".join(
                f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * 0.6:.0f}"/>' for x, y, r in
                ((240, 1010, 18), (290, 1020, 11), (1500, 990, 16), (1550, 1000, 10), (980, 860, 12), (620, 840, 9))) + '</g>')
    out.append(mk("garden", "bare-land", bare, (960, 880), k=KL, shadow=False, pad=60,
                  use="Stage layer: bare, plantless earth in soft sandy browns (2:5 'no plant had sprung up'). Replaces "
                      "garden/ground + hills before the garden grows. Calm, warm; under a soft sky."))
    mound = (f'<g {B}><path d="M-360,0 C-300,-60 -200,-150 -60,-160 C60,-168 220,-120 300,-60 C330,-36 350,-14 360,0 Z" fill="#B58A60"/></g>'
             f'<g {L}><path d="M-250,-20 C-180,-90 -80,-132 20,-130 C120,-128 210,-90 260,-30 C160,-60 40,-80 -60,-70 C-140,-62 -200,-44 -250,-20 Z" fill="#CDA77A"/></g>'
             f'<g {L} fill="#D9C2A0"><ellipse cx="-200" cy="-14" rx="16" ry="10"/><ellipse cx="180" cy="-24" rx="12" ry="8"/>'
             '<ellipse cx="40" cy="-40" rx="9" ry="6"/></g>')
    out.append(mk("garden", "earth-mound", mound, (0, 0),
                  use="A soft mound of earth (720x170 fpx), pivot = bottom centre. 1.3 'formed from the dust': Adam rises "
                      "from behind it (keep his collarbone cut below the mound's top edge)."))
    for n, w, col in (("mist-a", 900, "#FBF7F2"), ("mist-b", 640, "#FFFBF6")):
        hw = w / 2
        d = (f"M{-hw},0 C{-hw + 30},{-34} {-hw * 0.6:.0f},{-40} {-hw * 0.45:.0f},{-30} C{-hw * 0.3:.0f},{-70} {-hw * 0.02:.0f},{-74} "
             f"{hw * 0.1:.0f},{-46} C{hw * 0.3:.0f},{-66} {hw * 0.62:.0f},{-56} {hw * 0.66:.0f},{-30} C{hw * 0.86:.0f},{-36} {hw},{-20} {hw},0 "
             f"C{hw * 0.7:.0f},{18} {hw * 0.3:.0f},{-6} 0,{10} C{-hw * 0.3:.0f},{22} {-hw * 0.7:.0f},{4} {-hw},0 Z")
        body = (f'<g opacity="0.42" filter="url(#blur6)"><path d="{d}" fill="{col}" transform="scale(1.06 1.25)"/></g>'
                f'<g opacity="0.38"><g filter="url(#paperSky)"><path d="{d}" fill="{col}"/></g></g>')
        out.append(mk("garden", n, body, (0, 0), shadow=False, pad=40,
                      use="Rising mist (2:6): a soft, see-through band of tissue paper, pivot = centre of its base. Rise slowly "
                          "(y -40 over 4 s), fade 0 -> 1, drift x. Layer two or three at different depths, some in front of the land."))

    # ---- big leaves for hiding (3:8): Adam and Eve peek out from behind
    def big_leaf(L_, W, col, vein, hi):
        s = f'<g {B}><path d="M-6,40 C-6,20 -4,8 0,0 L6,0 C8,10 8,24 8,40 Z" fill="#4E7A34"/>{leaf(0, 0, 0, L_, W, col)}</g>'
        veins = "".join(f'<path d="M0,{-L_ * t:.0f} Q{W * 0.18:.0f},{-L_ * t - 18:.0f} {W * 0.4:.0f},{-L_ * t - 38:.0f} '
                        f'M0,{-L_ * t:.0f} Q{-W * 0.18:.0f},{-L_ * t - 18:.0f} {-W * 0.4:.0f},{-L_ * t - 38:.0f}"/>'
                        for t in (0.16, 0.3, 0.44, 0.58))
        s += (f'<g {L}><path d="{leaf_d(L_ * 0.86, W * 0.62)}" transform="translate(0 {-L_ * 0.06:.0f})" fill="{hi}"/></g>'
              + flat(f'<g fill="none" stroke="{vein}" stroke-width="4" stroke-linecap="round" opacity="0.7">'
                     f'<path d="M0,-6 L0,{-L_ * 0.9:.0f}"/>{veins}</g>'))
        return s
    out.append(mk("garden", "big-leaf-a", big_leaf(520, 210, "#4E8A3E", "#355E2A", "#5E9A48"), (0, 40),
                  use="Big broad leaf (520 fpx tall) on a short stem, pivot = stem base. Hiding set (3:8): stand several in "
                      "front of Adam and Eve, lean +-25 deg, sway +-2 deg; part two to let a face peek through."))
    out.append(mk("garden", "big-leaf-b", big_leaf(440, 230, "#5E9644", "#3F7334", "#73AC52"), (0, 40),
                  use="Big leaf B (440 fpx, rounder, lighter green), same use as big-leaf-a."))
    out.append(mk("garden", "big-leaf-c", big_leaf(380, 150, "#3F7334", "#2B5221", "#4E8A3E"), (0, 40),
                  use="Big leaf C (380 fpx, slim, dark green), same use as big-leaf-a; good for the front-most layer."))
    clump = ""
    for i, (x, ang, Lx, W, col, hi) in enumerate(((-300, -42, 420, 170, "#3F7334", "#4E8A3E"), (300, 40, 430, 170, "#3F7334", "#4E8A3E"),
                                                    (-170, -20, 520, 210, "#4E8A3E", "#5E9A48"), (170, 18, 510, 210, "#4E8A3E", "#5E9A48"),
                                                    (0, -2, 440, 200, "#5E9644", "#73AC52"))):
        clump += (f'<g {B if i == 0 else L}>{leaf(x, 0, ang, Lx, W, col)}</g>'
                  f'<g {L}><g transform="translate({x} 0) rotate({ang})"><path d="{leaf_d(Lx * 0.8, W * 0.5)}" transform="translate(0 {-Lx * 0.08:.0f})" fill="{hi}"/>'
                  f'<path d="M0,-10 L0,{-Lx * 0.86:.0f}" stroke="#355E2A" stroke-width="4" stroke-linecap="round" opacity="0.6"/></g></g>')
    out.append(mk("garden", "leaf-clump", clump, (0, 0),
                  use="A fan of five big leaves (~1000x520 fpx), pivot = bottom centre. One piece hiding screen for 8.2: put it "
                      "in front of a person so only the head shows above / between the leaves. Under the person's cut line."))
    out.append(mk("garden", "fig-leaf", f'<g {B}>{fig_leaf(0, 0, 0, 1.6, "#5E9644", "#3F7334")}</g>', (0, 0),
                  use="One fig leaf (166 fpx tall), pivot = stem. For 7.4 close-ups ('they sewed fig leaves together'). "
                      "On a person use people/fig-leaves via <ShouldersUpPerson figLeaves />."))

    # ---- thorns and thistles (3:18): small, soft, not prickly-scary
    thorn = (f'<g {B}><path d="M0,0 C-4,-40 8,-80 2,-130" fill="none" stroke="#7A8A3E" stroke-width="8" stroke-linecap="round"/>'
             '<path d="M0,-60 C-16,-70 -30,-70 -40,-62 C-28,-56 -14,-54 0,-60 Z" fill="#6E8A44"/>'
             '<path d="M3,-90 C18,-100 32,-100 40,-92 C30,-86 16,-84 3,-90 Z" fill="#6E8A44"/>'
             + "".join(f'<path d="M{x},{y} L{x + dx},{y - 6} L{x},{y - 8} Z" fill="#7A8A3E"/>' for x, y, dx in
                       ((3, -30, 9), (-1, -44, -9), (5, -108, 9), (1, -74, -8)))
             + '</g>'
             f'<g {L}><ellipse cx="2" cy="-138" rx="14" ry="12" fill="#7FA05A"/></g>'
             f'<g {L}>' + "".join(f'<path d="M2,-148 L{2 + 30 * math.sin(math.radians(a)):.1f},{-148 - 30 * math.cos(math.radians(a)):.1f}" '
                                  f'stroke="#A779C4" stroke-width="6" stroke-linecap="round"/>' for a in range(-60, 61, 15)) + '</g>')
    out.append(mk("garden", "thorn-sprig", thorn, (0, 0),
                  use="A tiny thorn-and-thistle sprig (3:18), ~190 fpx tall, pivot = base. Soft rounded thorns and a purple "
                      "thistle tuft; pops up small in 9.3. Keep it small and gentle."))

    # ---- leaving the garden (3:23): sunrise sky, glow behind the garden edge, garden wall, path
    sky = ('<defs><linearGradient id="sr-g" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">'
           '<stop offset="0" stop-color="#8E8CC4"/><stop offset="0.3" stop-color="#D9A3BE"/><stop offset="0.55" stop-color="#F8BFA0"/>'
           '<stop offset="0.75" stop-color="#FFD9A0"/><stop offset="1" stop-color="#FFEBC0"/></linearGradient>'
           '<radialGradient id="sr-h" cx="1440" cy="700" r="900" gradientUnits="userSpaceOnUse">'
           '<stop offset="0" stop-color="#FFF2CC" stop-opacity="0.85"/><stop offset="0.5" stop-color="#FFD9A0" stop-opacity="0.3"/>'
           '<stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></radialGradient></defs>'
           '<rect x="-96" y="-54" width="2112" height="1188" fill="url(#sr-g)" filter="url(#paperSky)"/>'
           '<rect x="-96" y="-54" width="2112" height="1188" fill="url(#sr-h)"/>')
    out.append(mk("garden", "sunrise-sky", sky, (960, 540), k=KB, shadow=False, pad=6,
                  use="Stage layer sky for leaving the garden (10.4-10.5): a warm sunrise, brightest low on the right (x ~1440). "
                      "Add sun/* low on the horizon there if wanted (a created thing, never God)."))
    glow = ('<defs><radialGradient id="eg-g" cx="0" cy="0" r="1" gradientUnits="objectBoundingBox" '
            'gradientTransform="translate(0.5 0.5) scale(0.5 0.5)">'
            '<stop offset="0" stop-color="#FFF6D8" stop-opacity="0.9"/><stop offset="0.5" stop-color="#FFE6B0" stop-opacity="0.4"/>'
            '<stop offset="1" stop-color="#FFE6B0" stop-opacity="0"/></radialGradient></defs>'
            '<ellipse rx="760" ry="420" fill="url(#eg-g)"/>')
    out.append(mk("garden", "edge-glow", glow, (0, 0), k=KB, shadow=False, pad=4,
                  use="Soft warm glow (1520x840 fpx) behind garden/garden-wall as they leave: the garden glows behind them. "
                      "It is the garden's own glow at sunrise, not God's light; keep it behind the trees, never on a person."))
    wall = ""
    for i, (x, w, hgt, cols) in enumerate(((-520, 300, 330, ("#3F7A45", "#5A9A52")), (-260, 340, 420, ("#4A8443", "#66A44E")),
                                           (40, 380, 380, ("#3E8C7A", "#58A88E")), (330, 330, 440, ("#4E8A3E", "#6EA94F")),
                                           (560, 280, 320, ("#3F7A45", "#5A9A52")))):
        wall += (f'<g {B if i == 0 else L}><rect x="{x - 14}" y="-140" width="28" height="140" rx="8" fill="#8A5A3C"/>'
                 f'<path d="{blob(x, -140 - hgt * 0.42, w / 2, hgt * 0.45, 10, seed=i * 1.7)}" fill="{cols[0]}"/></g>'
                 f'<g {L}><path d="{blob(x, -140 - hgt * 0.4, w * 0.38, hgt * 0.34, 8, seed=i * 2.3 + 1)}" fill="{cols[1]}"/>'
                 + "".join(fruit_round(x + dx, -140 - hgt * 0.42 + dy, 11, "#F29A4A", "#FFD0A0") for dx, dy in ((-50, 20), (40, -30), (10, 50)))
                 + '</g>')
    wall += (f'<g {L}><path d="{blob(-380, -40, 180, 70, 9, seed=0.4)}" fill="#5E9644"/><path d="{blob(450, -40, 170, 64, 9, seed=1.4)}" fill="#5E9644"/>'
             f'<path d="M-700,0 C-700,-60 -560,-80 -380,-60 C-200,-90 0,-60 200,-80 C400,-90 560,-60 700,-50 L700,0 Z" fill="#73AC52"/></g>')
    out.append(mk("garden", "garden-wall", wall, (0, 0),
                  use="The garden's edge seen from outside (~1400x560 fpx): a lush row of trees and bushes, pivot = bottom "
                      "centre. 10.4: it sits behind Adam and Eve (with garden/edge-glow behind it) as they leave."))
    path = ('<g filter="url(#paperMid)"><path fill="#E8CFA0" d="' + ribbon([(820, 1110), (900, 1000), (1080, 900), (1300, 820), (1460, 740)], 420, 40)
            + '"/></g><g filter="url(#piece)" fill="#D6B98A">' + "".join(
                f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * 0.55:.0f}"/>' for x, y, r in ((900, 1040, 16), (1020, 960, 12), (1200, 860, 9), (1350, 790, 7)))
            + '</g>')
    out.append(mk("garden", "path", path, (1100, 900), k=KL, shadow=False, pad=60,
                  use="Stage layer: a sandy path winding from the front (x ~820) to the sunrise (x ~1460, y ~740). On "
                      "garden/ground or land/hills-near, for walking out of the garden (10.4)."))
    return out


# ================================================================ SERPENT (3:1-5, 3:14)
SNAKE, SNAKED, BELLY, SPOT = "#5FAE8E", "#4A957A", "#EFE6B0", "#86C9A8"
SNAKE_U = ("The serpent, faces right; rig origin = its NECK (head and body share it). Draw the body, then the head. "
           "Soft and round, sly not scary: slow moves only, no lunges, nothing at camera. ")


def snake_body(spine, r0, r1, steps=10):
    """a soft tube along spine: overlapping circles tapering r0 -> r1, a pale belly stripe, a few round spots."""
    pts = catmull(spine, steps)
    nrm = normals(pts)
    n = len(pts)
    base, belly, spots = "", "", ""
    for i, ((x, y), (nx, ny)) in enumerate(zip(pts, nrm)):
        r = r0 + (r1 - r0) * (i / (n - 1)) ** 1.3
        base += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}"/>'
        s = 1 if ny > 0 else -1   # the normal side that points down = the belly side
        belly += f'<circle cx="{x + s * nx * r * 0.42:.1f}" cy="{y + s * ny * r * 0.42:.1f}" r="{r * 0.5:.1f}"/>'
        if i % 9 == 4 and r > 6:
            spots += f'<circle cx="{x - s * nx * r * 0.35:.1f}" cy="{y - s * ny * r * 0.35:.1f}" r="{r * 0.32:.1f}"/>'
    return (f'<g {B}><g fill="{SNAKE}">{base}</g></g>'
            f'<g {L}><g fill="{BELLY}">{belly}</g></g>'
            f'<g {L}><g fill="{SPOT}">{spots}</g></g>')


def half_eye(cx, cy):
    """half-lidded sly eye: the lower half of a round bead eye under a soft lid line, one small highlight."""
    return (f'<path d="M{cx - 8},{cy} L{cx + 8},{cy} A8,9.5 0 0 1 {cx - 8},{cy} Z" fill="#2B1A14"/>'
            f'<circle cx="{cx + 2.6}" cy="{cy + 3.2}" r="2.3" fill="#FFFFFF"/>'
            f'<path d="M{cx - 10.5},{cy + 0.5} Q{cx},{cy - 7} {cx + 10.5},{cy + 0.5}" fill="none" stroke="#2B1A14" stroke-width="2.8" stroke-linecap="round"/>')


def specs_serpent():
    out = []
    head = (f'<g {B}><path d="M-14,8 C-22,-14 -8,-44 26,-48 C62,-52 92,-36 96,-12 C99,10 82,26 50,28 C20,30 -6,26 -14,8 Z" fill="{SNAKE}"/></g>'
            f'<g {L}><path d="M4,18 C24,26 56,26 80,14 C76,24 56,30 36,30 C20,30 8,26 4,18 Z" fill="{BELLY}"/></g>'
            f'<g {L}><g fill="{SPOT}"><circle cx="16" cy="-30" r="6"/><circle cx="34" cy="-40" r="4.5"/></g></g>'
            + flat(half_eye(40, -22) + half_eye(68, -20) + '<circle cx="80" cy="2" r="6.5" fill="#F6B49A" opacity="0.7"/>'
                   + '<path d="M46,8 Q62,18 84,4" fill="none" stroke="#2E5E4C" stroke-width="2.8" stroke-linecap="round"/>'
                   + '<circle cx="90" cy="-12" r="1.8" fill="#2E5E4C"/>'))
    out.append(mk("serpent", "head", head, (4, 4),
                  use=SNAKE_U + "Head (~110x80 fpx): half-lidded sly eyes, smooth closed smile, no fangs, no tongue. "
                                "Pivot = neck; tilt +-8 deg slowly. Same head for both body poses."))
    coil = [(0, 0), (-10, 30), (-38, 54), (-84, 60), (-134, 56), (-176, 62), (-198, 90), (-200, 126), (-184, 150), (-158, 156), (-146, 138), (-156, 126)]
    out.append(mk("serpent", "coil-body", snake_body(coil, 25, 5), (0, 0),
                  use=SNAKE_U + "Body resting on a branch (6.1-6.6): lies along the branch top (belly line ~y +80 from the neck, "
                                "x -40..-180), the tail hangs in a soft curl. Pair with garden/tree-knowledge-branch "
                                "(see that piece). 'Coils slowly down a branch': slide the whole rig along the branch."))
    slink = [(0, 0), (-18, 26), (-58, 38), (-110, 30), (-160, 40), (-212, 48), (-262, 38), (-306, 44), (-340, 52)]
    out.append(mk("serpent", "slink-body", snake_body(slink, 23, 5), (0, 0),
                  use=SNAKE_U + "Low body for 3:14 ('on its belly, in the dust'): long and low, ground under it at y ~+60 from "
                                "the neck. Use the head tilted down ~10 deg; slide it away slowly (left, then off)."))
    return out
