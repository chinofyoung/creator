#!/usr/bin/env python3
"""Scene props for the Adam and Eve design sheet (group "people-props").

The world-pieces kit (Task 5) did not exist yet, so the Day 6 key shot's backdrop, foliage,
flowers and animals are built here from the approved style frames:
  * animals (lion cub, lamb, rabbit, bird): lion(), lamb(), rabbit(), bird() sliced verbatim
    from D/generators/a-people-gen.py and run here;
  * tree, daisies, hills, sun and sky: D/style-frames/a-paper-diorama.html;
  * leafy bushes / big leaves / butterfly: new, drawn with the same pieces and palette.

Props are drawn in style-frame pixels inside scale(1/1.5), so <Piece scale={1}> shows them at
the same size as in the style frames (2 PNG px per frame px). Each prop is several paper
sub-pieces, each with the full #piece filter (its own baked down-left shadow), exactly as in the
style frames. The filter is written url('#piece') (quoted) so export.py's paper / shadow split
leaves it alone; the spec has shadow=False (the shadows are already baked in), and an invisible
margin rect keeps the baked shadows inside the PNG box.

The backdrop is a full 1920x1080 frame drawn at 1/3 scale (1 PNG px per frame px); place it with
<Piece scale={2}> at (960, 540).
"""
import math
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
GEN = os.path.normpath(os.path.join(HERE, "..", "generators", "a-people-gen.py"))
FRAME = os.path.normpath(os.path.join(HERE, "..", "style-frames", "a-paper-diorama.html"))

PQ = "filter=\"url('#piece')\""          # full #piece (paper + baked shadow), not split by export.py
PSOFTQ = "filter=\"url('#pieceSoft')\""
INK = "#2B1A14"
F = 1 / 1.5                             # frame px -> piece units


def _gen_animals():
    """lion / lamb / rabbit / bird from a-people-gen.py, verbatim, with the quoted filter."""
    src = open(GEN).read()
    ns = {"math": math, "INK": INK, "P": PQ}
    for fn in ("lamb", "lion", "rabbit", "bird"):
        m = re.search(r"^def " + fn + r"\(.*?(?=^def |^# -{10,})", src, re.S | re.M)
        exec(m.group(0), ns)
    return ns


def _frame_group(gid):
    src = open(FRAME).read()
    i = src.index(f'<g id="{gid}"')
    depth, j = 0, i
    for m in re.finditer(r"<g\b|</g>", src[i:]):
        depth += 1 if m.group(0) != "</g>" else -1
        if depth == 0:
            j = i + m.end()
            break
    return src[i:j]


def pad(x0, y0, x1, y1, m=18):
    """invisible box: makes the measured bbox include the baked shadows (frame px)."""
    return f'<rect x="{x0-m}" y="{y0-m}" width="{x1-x0+2*m}" height="{y1-y0+2*m}" fill="none"/>'


def frame_px(inner, box):
    return f'<g transform="scale({F:.6f})">{pad(*box)}{inner}</g>'


def daisy_svg(petal, centre="#F4B53F", s=1.0):
    pts = [(0, -9), (8.5, -3), (5.5, 7.5), (-5.5, 7.5), (-8.5, -3)]
    return (f'<g transform="scale({s})" {PQ}>' + ''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="{petal}"/>' for x, y in pts)
            + f'<circle r="5" fill="{centre}"/></g>')


def leaf(x, y, ang, L, W, col, vein=None):
    """pointed leaf from its stem point (x, y), pointing ang degrees (0 = up, clockwise)."""
    d = (f'M0,0 C{W*0.9:.1f},{-L*0.25:.1f} {W*0.8:.1f},{-L*0.75:.1f} 0,{-L:.1f} '
         f'C{-W*0.8:.1f},{-L*0.75:.1f} {-W*0.9:.1f},{-L*0.25:.1f} 0,0 Z')
    v = (f'<path d="M0,-4 Q{W*0.12:.1f},{-L*0.5:.1f} 0,{-L*0.88:.1f}" fill="none" stroke="{vein}" stroke-width="2.4" '
         f'stroke-linecap="round" opacity="0.7"/>') if vein else ''
    return f'<g transform="translate({x} {y}) rotate({ang})"><path d="{d}" fill="{col}"/>{v}</g>'


def bush(w, h, seed, cols, flowers):
    """a lush leafy mound, origin = bottom centre, width w, height h (frame px). The top edge is
    a solid row of overlapping leaves; flowers sit on it."""
    back, mid, front, vein = cols
    s = ''
    # solid mound (no gaps), three layered paper pieces
    mound = (f'M{-w/2},0 C{-w/2},{-h*0.55:.0f} {-w*0.32:.0f},{-h*0.8:.0f} {-w*0.12:.0f},{-h*0.78:.0f} '
             f'C{-w*0.02:.0f},{-h*0.98:.0f} {w*0.22:.0f},{-h*0.95:.0f} {w*0.3:.0f},{-h*0.76:.0f} '
             f'C{w*0.44:.0f},{-h*0.72:.0f} {w/2},{-h*0.5:.0f} {w/2},0 Z')
    s += f'<g {PQ}><path d="{mound}" fill="{back}"/></g>'
    # rim leaves on the mound's top edge
    n = max(7, int(w / 34))
    rim = ''
    for i in range(n):
        t = i / (n - 1)
        x = -w * 0.46 + w * 0.92 * t
        top = -h * (0.55 + 0.4 * math.sin(math.pi * t)) * (0.92 + 0.08 * math.sin(seed + i * 2.3))
        ang = -55 + 110 * t + 10 * math.sin(seed * 3 + i)
        L = h * (0.42 + 0.08 * math.sin(seed + i * 1.7))
        rim += leaf(round(x, 1), round(top + L * 0.55, 1), round(ang, 1), round(L, 1), round(L * 0.42, 1), mid if i % 2 else back, vein)
    s += f'<g {PQ}>{rim}</g>'
    inner = ''
    for i in range(max(4, n - 3)):
        t = (i + 0.5) / max(4, n - 3)
        x = -w * 0.38 + w * 0.76 * t
        top = -h * (0.42 + 0.34 * math.sin(math.pi * t))
        ang = -40 + 80 * t + 12 * math.sin(seed * 5 + i)
        L = h * 0.46
        inner += leaf(round(x, 1), round(top + L * 0.6, 1), round(ang, 1), round(L, 1), round(L * 0.44, 1), front, vein)
    s += f'<g {PQ}>{inner}</g>'
    for fx, fy, col, k in flowers:
        s += f'<g transform="translate({fx} {fy})">{daisy_svg(col, s=k)}</g>'
    return s


def butterfly_svg():
    w1 = ('<path d="M0,0 C-10,-30 -44,-38 -40,-12 C-38,2 -16,6 0,0 Z" fill="#F29A74"/>'
          '<path d="M0,0 C-8,12 -30,30 -32,14 C-33,6 -16,2 0,0 Z" fill="#E7735A"/>')
    dots = '<circle cx="-26" cy="-14" r="5" fill="#FFE2B0"/><circle cx="-20" cy="12" r="3.4" fill="#FFE2B0"/>'
    wings = (f'<g {PQ}>{w1}{dots}<g transform="scale(-1 1)">{w1}{dots}</g></g>')
    body = (f'<g {PQ}><ellipse cx="0" cy="2" rx="4.5" ry="15" fill="#5A3B2A"/>'
            f'<path d="M-1,-12 Q-6,-24 -11,-26 M1,-12 Q6,-24 11,-26" fill="none" stroke="#5A3B2A" stroke-width="2" stroke-linecap="round"/></g>')
    return wings + body


def backdrop_svg():
    """Day 6 sunrise: sky, sun with petal rays, clouds, far ranges, hazy hills, meadow (1920x1080)."""
    sx, sy = 960, 300
    defs = f'''<defs>
  <linearGradient id="pp-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#9AA7D6"/><stop offset="0.3" stop-color="#E8B4C2"/>
    <stop offset="0.55" stop-color="#FCCFA4"/><stop offset="0.8" stop-color="#FFE3B0"/><stop offset="1" stop-color="#FFEFC8"/>
  </linearGradient>
  <radialGradient id="pp-glow" cx="{sx}" cy="{sy}" r="820" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#FFF8DC" stop-opacity="1"/><stop offset="0.2" stop-color="#FFEFC0" stop-opacity="0.85"/>
    <stop offset="0.5" stop-color="#FFD99A" stop-opacity="0.35"/><stop offset="1" stop-color="#FFD99A" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="pp-ray" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFFBE8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFFBE8" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="pp-haze" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFE2BE" stop-opacity="0"/><stop offset="0.45" stop-color="#FFE2BE" stop-opacity="0.55"/>
    <stop offset="1" stop-color="#FFE2BE" stop-opacity="0.15"/>
  </linearGradient>
  <linearGradient id="pp-mount" x1="0" y1="440" x2="0" y2="640" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#E2A9BE"/><stop offset="1" stop-color="#EDC0BE"/></linearGradient>
  <linearGradient id="pp-far" x1="0" y1="600" x2="0" y2="760" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#C9D59C"/><stop offset="1" stop-color="#ADC084"/></linearGradient>
  <linearGradient id="pp-mid" x1="0" y1="680" x2="0" y2="900" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#A3C873"/><stop offset="1" stop-color="#7FAA57"/></linearGradient>
  <linearGradient id="pp-near" x1="0" y1="760" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#8FBF62"/><stop offset="1" stop-color="#5E9142"/></linearGradient>
  <path id="pp-ray-big" d="M{sx-14},{sy-94} Q{sx},{sy-180} {sx+14},{sy-94} Z"/>
  <path id="pp-ray-small" d="M{sx-10},{sy-80} Q{sx},{sy-144} {sx+10},{sy-80} Z"/>
</defs>'''
    s = defs
    s += '<rect x="0" y="0" width="1920" height="1080" fill="url(#pp-sky)" filter="url(#paperSky)"/>'
    s += '<rect x="0" y="0" width="1920" height="1080" fill="url(#pp-glow)"/>'
    s += ('<g opacity="0.5">' + ''.join(
        f'<polygon points="{sx},{sy} {x0},1080 {x1},1080" fill="url(#pp-ray)"/>'
        for x0, x1 in ((300, 420), (620, 740), (880, 1000), (1180, 1300), (1480, 1600))) + '</g>')
    s += (f'<g {PSOFTQ}><g fill="#FFBE62">' + ''.join(
        f'<use href="#pp-ray-small" transform="rotate({11.25 + 22.5*i} {sx} {sy})"/>' for i in range(16)) + '</g></g>')
    s += (f'<g {PQ}><g fill="#FFD27A">' + ''.join(
        f'<use href="#pp-ray-big" transform="rotate({22.5*i} {sx} {sy})"/>' for i in range(16)) + '</g></g>')
    s += f'<g {PQ}><circle cx="{sx}" cy="{sy}" r="100" fill="#FFDB8C"/></g>'
    s += f'<g {PQ}><circle cx="{sx}" cy="{sy}" r="78" fill="#FFF0BE"/></g>'
    s += (f'<g {PSOFTQ}>'
          '<path fill="#FFE9DA" d="M220,250 C210,212 250,190 282,202 C292,164 348,154 372,186 C396,164 448,172 454,212 C486,212 504,238 492,260 Z"/>'
          '<path fill="#FFF1E2" d="M1500,186 C1492,154 1526,136 1554,146 C1566,112 1620,106 1640,136 C1670,118 1716,130 1718,164 C1748,166 1764,190 1752,210 L1508,210 C1496,204 1494,194 1500,186 Z"/>'
          '</g>')
    s += ('<g filter="url(#paperFar)" opacity="0.9"><path fill="#E8BCCB" d="M-20,560 C80,540 160,500 240,505 C330,510 380,470 470,480 '
          'C560,490 620,530 700,525 C790,520 860,470 960,478 C1060,486 1110,540 1200,540 C1290,540 1380,500 1480,505 C1580,510 1640,470 1740,480 '
          'C1830,490 1880,520 1940,520 L1940,1100 L-20,1100 Z"/></g>')
    s += '<rect x="0" y="440" width="1920" height="260" fill="url(#pp-haze)" opacity="0.6"/>'
    s += ('<g filter="url(#paperFar)"><path fill="url(#pp-mount)" d="M-20,600 C110,560 190,480 300,480 C400,480 450,560 560,560 '
          'C660,560 700,505 800,505 C910,505 960,575 1060,580 C1150,585 1200,540 1300,520 C1420,496 1500,450 1620,458 C1740,466 1800,540 1940,540 '
          'L1940,1100 L-20,1100 Z"/></g>')
    s += '<rect x="0" y="420" width="1920" height="320" fill="url(#pp-haze)"/>'
    s += ('<g filter="url(#paperFar)"><path fill="url(#pp-far)" d="M-20,670 C150,620 300,600 460,625 C600,647 700,612 830,605 '
          'C960,598 1040,640 1150,645 C1280,650 1380,610 1520,600 C1660,590 1780,620 1940,610 L1940,1100 L-20,1100 Z"/></g>')
    s += (f'<g {PQ} opacity="0.8"><g fill="#9DB57A">'
          '<rect x="248" y="600" width="5" height="22" fill="#A98C7A"/><circle cx="250" cy="596" r="14"/>'
          '<rect x="286" y="604" width="5" height="18" fill="#A98C7A"/><circle cx="288" cy="600" r="11"/>'
          '<rect x="1530" y="586" width="5" height="22" fill="#A98C7A"/><circle cx="1532" cy="582" r="14"/>'
          '<rect x="1566" y="590" width="5" height="18" fill="#A98C7A"/><circle cx="1568" cy="586" r="10"/></g></g>')
    s += '<rect x="0" y="560" width="1920" height="200" fill="url(#pp-haze)" opacity="0.45"/>'
    s += ('<g filter="url(#paperMid)"><path fill="url(#pp-mid)" d="M-20,745 C180,705 360,690 560,705 C740,718 860,712 990,712 '
          'C1080,712 1150,700 1260,688 C1420,670 1600,690 1760,676 C1840,670 1900,668 1940,670 L1940,1100 L-20,1100 Z"/></g>')
    s += (f'<g {PQ}><path fill="#6E9F4B" d="M330,712 a26,26 0 0 1 40,-26 a30,30 0 0 1 52,4 a24,24 0 0 1 30,22 Z"/>'
          '<path fill="#6E9F4B" d="M1390,694 a22,22 0 0 1 34,-22 a26,26 0 0 1 46,4 a20,20 0 0 1 26,18 Z"/></g>')
    s += ('<g filter="url(#paperMid)"><path fill="url(#pp-near)" d="M-20,800 C200,770 420,780 640,800 C860,820 1080,812 1300,796 '
          'C1520,780 1740,786 1940,800 L1940,1100 L-20,1100 Z"/></g>')
    return f'<g transform="scale({1/3:.6f})">{s}</g>'


def specs():
    out = []

    def add(name, svg, pivot):
        out.append(dict(name=f"people-props/{name}", svg=svg, pivot=pivot, shadow=False))

    ns = _gen_animals()
    add("backdrop", backdrop_svg(), (320, 180))
    # tree from the creation style frame (trunk base at its origin)
    tree = _frame_group("L8-tree").replace('filter="url(#piece)"', PQ).replace(
        'transform="translate(1680 760)"', '').replace('href="#fruit"', 'href="#pp-fruit"')
    fruit = ('<defs><g id="pp-fruit"><circle cx="0" cy="0" r="14" fill="#E9553E"/>'
             '<circle cx="-4" cy="-5" r="4" fill="#FFB49A" opacity="0.75"/>'
             '<path d="M0,-13 C3,-22 10,-24 15,-21 C11,-16 6,-14 0,-13 Z" fill="#4F8A3A"/></g></defs>')
    add("tree", frame_px(fruit + tree, (-215, -515, 215, 30)), (0, 0))
    greens_a = ("#4E8A3E", "#5E9644", "#73AC52", "#3F7334")
    greens_b = ("#5E9644", "#73AC52", "#86BD5E", "#4E8A3E")
    add("bush-a", frame_px(bush(460, 230, 1.0, greens_a,
                                [(-150, -150, "#FFF7EC", 1.25), (-20, -205, "#F7A9B8", 1.35), (120, -170, "#FFF7EC", 1.2),
                                 (190, -110, "#F7A9B8", 1.1), (-210, -90, "#F7A9B8", 1.05), (40, -120, "#FFF7EC", 1.0)]),
                           (-250, -240, 250, 0)), (0, 0))
    add("bush-b", frame_px(bush(340, 190, 2.7, greens_b,
                                [(-90, -150, "#F7A9B8", 1.2), (60, -165, "#FFF7EC", 1.3), (140, -90, "#F7A9B8", 1.0),
                                 (-140, -80, "#FFF7EC", 1.0)]),
                           (-190, -200, 190, 0)), (0, 0))
    add("leaf-big", frame_px(f'<g {PQ}>' + leaf(0, 0, 0, 230, 92, "#5E9644", "#3F7334") + '</g>', (-50, -235, 50, 5)), (0, 0))
    add("daisy-white", frame_px(daisy_svg("#FFF7EC", s=1.0), (-12, -12, 12, 12)), (0, 0))
    add("daisy-pink", frame_px(daisy_svg("#F7A9B8", s=1.0), (-12, -12, 12, 12)), (0, 0))
    add("lamb", frame_px(ns["lamb"]("pp-lamb", 0, -52, 1.0, face_left=False), (-110, -125, 110, 0)), (0, 0))
    add("rabbit", frame_px(ns["rabbit"]("pp-rabbit", 0, -40, 0, 1.0, face_left=True), (-70, -145, 70, 0)), (0, 0))
    add("lion-cub", frame_px(ns["lion"]("pp-lion", 0, 0, 0, 1.0, mane=True), (-100, -170, 125, 0)), (0, 0))
    add("bird", frame_px(f'<g {PQ}>' + ns["bird"]("pp-bird", 0, 0, 0, 1.0, "#4FA3A5", "#7CC4BE", up=True) + '</g>',
                         (-30, -40, 36, 16)), (0, 0))
    add("bird-gold", frame_px(f'<g {PQ}>' + ns["bird"]("pp-bird2", 0, 0, 0, 1.0, "#E9A23B", "#F6C56A", up=True) + '</g>',
                              (-30, -40, 36, 16)), (0, 0))
    add("butterfly", frame_px(butterfly_svg(), (-45, -40, 45, 32)), (0, 0))
    return out


HIDDEN = []
GROUP = "people-props"
