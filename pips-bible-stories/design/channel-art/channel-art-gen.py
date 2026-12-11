#!/usr/bin/env python3
"""Generator: Pip's Bible Stories -- YouTube channel art (Style A paper diorama).

Writes two pure inline-SVG pages next to this file:
  profile.html  800x800   (Pip's face + scarf, reads as a 98px circle)
  banner.html   2560x1440 (sunrise panorama; name, tagline and Pip inside the
                           1546x423 safe strip x 507-2053, y 508-931)
  playlist-in-the-beginning.html 1280x720, shorts-cover-ep01.html 1080x1920 (Short 1 cover)
  thumbnail-ep01.html   1280x720  (Ep01 thumbnail, "WHO MADE EVERYTHING?")
  thumbnail-ep02.html   1280x720  (Ep02 thumbnail, "THE FIRST GARDEN"; uses the exported piece PNGs.
                                   `channel-art-gen.py ep02` writes only the Ep02 pages)
  thumbnail-ep03.html   1280x720  (Ep03 thumbnail, "NOAH'S BIG BOAT"; exported pieces + the Person kit and ark rig ported to
                                   SVG. `channel-art-gen.py ep03` writes only the Ep03 pages)
  shorts-cover-ep02.html, short1-{card-bg,hook}-ep02.html, short{2,3}-hook-ep02.html  1080x1920 Ep02 Short 1 cover
      and the overlays for the Remotion Ep02Short / Ep02Short2 / Ep02Short3 (same scheme as Ep01's)
  shorts-cover-ep03.html, short1-{card-bg,hook}-ep03.html, short{2,3}-hook-ep03.html  1080x1920 Ep03 Short 1 cover
      and the overlays for the Remotion Ep03Short / Ep03Short2 / Ep03Short3 (same scheme as Ep02's)
  thumbnail-ep04.html   1280x720  (Ep04 thumbnail, "SAFE IN THE ARK"; Ep04 sea / afloat / flight pieces. `channel-art-gen.py ep04`
                                   writes only the Ep04 pages)
  shorts-cover-ep04.html, short1-{card-bg,hook}-ep04.html, short{2,3}-hook-ep04.html  1080x1920 Ep04 Short 1 cover
      and the overlays for the Remotion Ep04Short / Ep04Short2 / Ep04Short3 (same scheme as Ep03's)
  thumbnail-sp01.html, shorts-cover-sp01.html, short1-{card-bg,hook}-sp01.html, short{2,3}-hook-sp01.html  the
      Christmas special's thumbnail (1280x720), Short 1 cover and Shorts overlays (1080x1920, same scheme as Ep03's;
      `channel-art-gen.py sp01` writes only the sp01 pages)
  short1-{hook,brand,card-bg}-ep01.html  1080x1920 overlays for the Remotion Ep01Short
  short2-hook-ep01.html, short3-hook-ep01.html  1080x1920 hook lettering for Ep01Short2 / Ep01Short3 (Task 11);
      their covers are frame 0 of those compositions, so cover and Short match exactly

Pip is drawn by the official pip() from generators/pip-gen.py; the paper
filters are the exact slice used by a-people-gen.py / the approved frame.
Render with render.sh in this folder.
"""
import math
import os
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
GEN = os.path.join(HERE, "..", "generators", "pip-gen.py")  # repo-relative (the repo also syncs to Windows)

# --- load the official Pip drawing code (everything above the sheet layout) ---
_src = open(GEN).read()
_ns = {"__file__": GEN}
exec(compile(_src[:_src.index("# ------------------------------------------------------------------ SHEET")], GEN, "exec"), _ns)
pip, FILTERS, C, INK = _ns["pip"], _ns["FILTERS"], _ns["C"], _ns["INK"]

P = 'filter="url(#piece)"'
FONT = "'Arial Rounded MT Bold','SF Pro Rounded',ui-rounded,'Nunito','Varela Round',system-ui,sans-serif"


def page(w, h, title, body, transparent=False):
    bg = "transparent" if transparent else "#000"
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<style>
  html, body {{ margin: 0; padding: 0; background: {bg}; }}
  svg {{ display: block; width: {w}px; height: {h}px; }}
</style>
</head>
<body>
<svg id="frame" xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">
{body}
</svg>
</body>
</html>
'''


DAISY = '''<g id="daisy">
    <circle cx="0" cy="-9" r="7"/><circle cx="8.5" cy="-3" r="7"/><circle cx="5.5" cy="7.5" r="7"/>
    <circle cx="-5.5" cy="7.5" r="7"/><circle cx="-8.5" cy="-3" r="7"/>
  </g>
  <g id="fruit">
    <circle cx="0" cy="0" r="14" fill="#E9553E"/>
    <circle cx="-4" cy="-5" r="4" fill="#FFB49A" opacity="0.75"/>
    <path d="M0,-13 C3,-22 10,-24 15,-21 C11,-16 6,-14 0,-13 Z" fill="#4F8A3A"/>
  </g>
  <g id="sparkle">
    <path d="M0,-14 C1.5,-3 3,-1.5 14,0 C3,1.5 1.5,3 0,14 C-1.5,3 -3,1.5 -14,0 C-3,-1.5 -1.5,-3 0,-14 Z"/>
  </g>'''


LETTER_FILTERS = '''  <filter id="paperBack" x="-10%" y="-30%" width="120%" height="170%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="12" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="6" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves="3" seed="27" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="g"/>
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope="0.2" intercept="0.87"/><feFuncG type="linear" slope="0.2" intercept="0.87"/>
      <feFuncB type="linear" slope="0.2" intercept="0.87"/><feFuncA type="linear" slope="0" intercept="1"/>
    </feComponentTransfer>
    <feBlend in="cut" in2="g2" mode="multiply" result="tex"/>
    <feComposite in="tex" in2="cut" operator="in" result="paper"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/>
    <feOffset in="b" dx="-3" dy="10" result="bo"/>
    <feFlood flood-color="#7A3E3A" flood-opacity="0.38"/>
    <feComposite in2="bo" operator="in" result="sh"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="paper"/></feMerge>
  </filter>
  <filter id="letter" x="-10%" y="-30%" width="120%" height="170%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="31" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="3" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves="3" seed="17" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="g"/>
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope="0.26" intercept="0.84"/><feFuncG type="linear" slope="0.26" intercept="0.84"/>
      <feFuncB type="linear" slope="0.26" intercept="0.84"/><feFuncA type="linear" slope="0" intercept="1"/>
    </feComponentTransfer>
    <feBlend in="cut" in2="g2" mode="multiply" result="tex"/>
    <feComposite in="tex" in2="cut" operator="in" result="paper"/>
    <feOffset in="cut" dy="2.5" result="cutD"/>
    <feComposite in="cut" in2="cutD" operator="out" result="rim"/>
    <feFlood flood-color="#FFE9D2" flood-opacity="0.45"/>
    <feComposite in2="rim" operator="in" result="rimC"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/>
    <feOffset in="b" dx="-1.5" dy="4" result="bo"/>
    <feFlood flood-color="#3A1A14" flood-opacity="0.4"/>
    <feComposite in2="bo" operator="in" result="sh"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="paper"/><feMergeNode in="rimC"/></feMerge>
  </filter>'''


def sun(cx, cy, k=1.0, petals="#FFD27A", back="#FFBE62", mid="#FFDB8C", core="#FFF0BE"):
    """Layered cut-paper sun (same construction as the approved Creation frame)."""
    r2 = ''.join(f'<path d="M{cx-10*k:.1f},{cy-80*k:.1f} Q{cx},{cy-144*k:.1f} {cx+10*k:.1f},{cy-80*k:.1f} Z" transform="rotate({i*22.5+11.25} {cx} {cy})"/>' for i in range(16))
    r1 = ''.join(f'<path d="M{cx-14*k:.1f},{cy-94*k:.1f} Q{cx},{cy-180*k:.1f} {cx+14*k:.1f},{cy-94*k:.1f} Z" transform="rotate({i*22.5} {cx} {cy})"/>' for i in range(16))
    return (f'<g filter="url(#pieceSoft)"><g fill="{back}">{r2}</g></g>'
            f'<g {P}><g fill="{petals}">{r1}</g></g>'
            f'<g {P}><circle cx="{cx}" cy="{cy}" r="{100*k:.1f}" fill="{mid}"/></g>'
            f'<g {P}><circle cx="{cx}" cy="{cy}" r="{78*k:.1f}" fill="{core}"/></g>')


def daisy(x, y, s, col):
    return f'<g transform="translate({x} {y}) scale({s})" fill="{col}"><use href="#daisy"/><circle r="5" fill="#F4B53F"/></g>'


# =============================================================================
# PROFILE 800x800
# =============================================================================
def build_profile():
    o = []
    a = o.append
    a(f'''<defs>
  <radialGradient id="pSky" cx="400" cy="330" r="560" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#FFEFC4"/>
    <stop offset="0.36" stop-color="#FCD08A"/>
    <stop offset="0.72" stop-color="#F4A877"/>
    <stop offset="1" stop-color="#E08A74"/>
  </radialGradient>
  <linearGradient id="pHill" x1="0" y1="560" x2="0" y2="800" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#93C35E"/><stop offset="1" stop-color="#5E9142"/>
  </linearGradient>
  <linearGradient id="pHill2" x1="0" y1="520" x2="0" y2="700" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#C4D199"/><stop offset="1" stop-color="#A9BD82"/>
  </linearGradient>
  {FILTERS}
</defs>''')
    # sky + paper sun halo behind the head
    a('<rect width="800" height="800" fill="url(#pSky)" filter="url(#paperSky)"/>')
    a(sun(400, 330, k=1.95, petals="#FFCB6A", back="#F9B356", mid="#FFE3A0", core="#FFF4D4"))
    # two paper hills (one far, one near) so Pip sits in the world
    a('<g filter="url(#paperFar)"><path fill="url(#pHill2)" d="M-20,600 C120,560 240,575 400,585 C560,595 680,560 820,575 L820,820 L-20,820 Z"/></g>')
    a('<g filter="url(#paperMid)"><path fill="url(#pHill)" d="M-20,690 C140,650 300,660 420,672 C560,686 690,650 820,660 L820,820 L-20,820 Z"/></g>')
    # Pip: front, big, smiling with open eyes (reads at 98px), slight curious tilt
    a(pip("pip-profile", 400, 905, 4.35, view="front", expr="happy",
          extra_expr=dict(eyes="open", look=(0, 0), brows=((-3, 4), (-3, 4)), beak=0.5, gape="smile", blush=0.85, tilt=6),
          wings={"L": 34, "R": 34}, scarf_flutter=0))
    return page(800, 800, "Pip's Bible Stories - profile picture", "\n".join(o))


# =============================================================================
# BANNER 2560x1440
# =============================================================================
W, H = 2560, 1440
SAFE = (507, 508, 2053, 931)          # x0 y0 x1 y1


def cut_text(tid, x, y, text, size, fills, back="#FFF6E4", border=0.16, rot=None, dy=None, ls=0):
    """Cut-paper lettering: a cream paper backing cut around the word, then each
    letter as its own coloured paper shape (per-glyph tilt + baseline hop)."""
    n = len(text)
    rot = rot or [0] * n
    dy = dy or [0] * n
    ra = " ".join(str(v) for v in rot)
    da = " ".join(str(v) for v in dy)
    common = (f'x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="bold" '
              f'text-anchor="middle" letter-spacing="{ls}" rotate="{ra}" dy="{da}"')
    spans = "".join(f'<tspan fill="{fills[i % len(fills)]}">{"&apos;" if ch == chr(39) else ch}</tspan>' for i, ch in enumerate(text))
    sw = size * border
    return (f'<g id="{tid}">'
            f'<g filter="url(#paperBack)"><text {common} fill="{back}" stroke="{back}" stroke-width="{sw:.1f}" '
            f'stroke-linejoin="round">{text.replace(chr(39), "&apos;")}</text></g>'
            f'<g filter="url(#letter)"><text {common}>{spans}</text></g>'
            f'</g>')


def ark(x, y, s):
    """Small far-off ark (same build as the approved Noah frame, simplified for distance)."""
    g = f'<g id="ark" transform="translate({x} {y}) scale({s})">'
    g += '<ellipse cx="0" cy="8" rx="330" ry="20" fill="#2E4420" opacity="0.28" filter="url(#blur6)"/>'
    g += ('<g filter="url(#paperMid)"><rect x="-200" y="-290" width="440" height="110" fill="#B88452"/>'
          + ''.join(f'<rect x="{x0}" y="-290" width="4" height="110" fill="#9C6C40" opacity="0.7"/>' for x0 in range(-170, 240, 44)) + '</g>')
    g += f'<g {P}>' + ''.join(f'<rect x="{x0}" y="-266" width="50" height="40" rx="8" fill="#4A2C1E"/><rect x="{x0}" y="-266" width="50" height="40" rx="8" fill="#F0B56A" opacity="0.3"/>' for x0 in (-150, -30, 90)) + '</g>'
    g += ('<g filter="url(#paperMid)"><path d="M-240,-282 L-170,-360 L250,-360 L290,-282 Z" fill="#8E5A36"/>'
          + ''.join(f'<path d="M{-240+(-282-yy)*0.9+0:.0f},{yy} L{290-(-282-yy)*0.51:.0f},{yy} L{290-(-282-yy-6)*0.51:.0f},{yy+6} L{-240+(-282-yy-6)*0.9:.0f},{yy+6} Z" fill="#7A4A2C"/>' for yy in (-340, -318, -298))
          + '<path d="M-248,-276 L298,-276 L298,-288 L-240,-288 Z" fill="#6E4029"/></g>')
    planks = ''.join(f'<rect x="-420" y="{yy}" width="900" height="30" fill="{c}"/>' for yy, c in zip(range(-200, 10, 30), ["#A06844", "#915B3B", "#9A6240", "#8C5638", "#A26A45", "#94603E", "#8A5536", "#A06844"]))
    seams = ''.join(f'<rect x="-420" y="{yy}" width="900" height="3" fill="#6A3E26" opacity="0.7"/>' for yy in range(-171, 10, 30))
    g += (f'<clipPath id="arkHull"><path d="M-400,-230 C-360,-170 -300,-110 -220,-100 L-200,0 L330,0 L360,-100 C420,-110 450,-170 470,-230 C430,-200 400,-190 360,-190 L-220,-190 C-300,-190 -360,-205 -400,-230 Z"/></clipPath>'
          f'<g filter="url(#paperNear)"><g clip-path="url(#arkHull)">{planks}{seams}</g></g>')
    g += (f'<g {P}><path d="M-404,-238 C-366,-206 -300,-196 -220,-196 L362,-196 C404,-196 436,-206 474,-238 L478,-226 C442,-190 404,-180 362,-180 L-220,-180 C-300,-180 -370,-192 -408,-226 Z" fill="#6E4029"/>'
          '<circle cx="-404" cy="-238" r="10" fill="#6E4029"/><circle cx="474" cy="-238" r="10" fill="#6E4029"/></g>')
    g += (f'<g {P}><path d="M-60,0 L-60,-110 Q-12,-150 36,-110 L36,0 Z" fill="#6E4029"/>'
          '<path d="M-50,0 L-50,-104 Q-12,-136 26,-104 L26,0 Z" fill="#F2B866" opacity="0.85"/></g>')
    return g + '</g>'


def giraffe(gid, x, y, s, flip=False):
    sx = -s if flip else s
    g = f'<g id="{gid}" transform="translate({x} {y}) scale({sx} {s})">'
    g += f'<g {P} fill="#E2B04E"><rect x="-26" y="-60" width="9" height="60" rx="4"/><rect x="18" y="-60" width="9" height="60" rx="4"/>'
    g += '<ellipse cx="0" cy="-70" rx="36" ry="22"/><path d="M14,-80 L30,-190 L44,-188 L34,-74 Z"/>'
    g += '<ellipse cx="44" cy="-196" rx="20" ry="12" transform="rotate(-18 44 -196)"/></g>'
    g += f'<g {P} fill="#B9772E"><circle cx="-8" cy="-74" r="6"/><circle cx="10" cy="-64" r="5"/><circle cx="28" cy="-140" r="4"/><circle cx="34" cy="-110" r="4"/><circle cx="24" cy="-168" r="3.5"/></g>'
    g += f'<circle cx="46" cy="-200" r="3.2" fill="{INK}"/>'
    return g + '</g>'


def lamb(lid, tx, ty, sc, face_left=True):
    g = f'<g id="{lid}" transform="translate({tx} {ty}) scale({sc if face_left else -sc} {sc})">'
    g += f'<g {P} fill="#6A5650"><rect x="-44" y="28" width="13" height="50" rx="6"/><rect x="-20" y="32" width="13" height="46" rx="6"/><rect x="22" y="32" width="13" height="46" rx="6"/><rect x="44" y="28" width="13" height="50" rx="6"/></g>'
    g += f'<g {P} fill="#FFF8EC">' + ''.join(f'<circle cx="{cx}" cy="{cy}" r="{r}"/>' for cx, cy, r in [(-40, 4, 30), (-12, -14, 32), (22, -14, 32), (52, 2, 30), (40, 26, 28), (6, 30, 30), (-28, 28, 28), (6, 6, 36), (78, -6, 15)]) + '</g>'
    g += f'<g {P}><ellipse cx="-58" cy="-36" rx="22" ry="10" fill="#E9B79C" transform="rotate(28 -58 -36)"/><ellipse cx="-76" cy="-26" rx="31" ry="35" fill="#F6DCC6" transform="rotate(-12 -76 -26)"/></g>'
    g += f'<g {P} fill="#FFF8EC"><circle cx="-80" cy="-58" r="14"/><circle cx="-64" cy="-58" r="12"/><circle cx="-92" cy="-50" r="10"/></g>'
    g += f'<ellipse cx="-86" cy="-28" rx="6" ry="7.5" fill="{INK}"/><circle cx="-84" cy="-31" r="2.4" fill="#FFFFFF"/>'
    g += '<circle cx="-72" cy="-12" r="7" fill="#F08B79" opacity="0.5"/>'
    g += '<path d="M-102,-12 Q-98,-8 -96,-12" fill="none" stroke="#6B3A2A" stroke-width="2.4" stroke-linecap="round"/>'
    g += '<ellipse cx="-103" cy="-18" rx="4" ry="3" fill="#C9786A"/>'
    return g + '</g>'


def rabbit(rid, x, y, s, face_left=True):
    sx = s if face_left else -s
    g = f'<g id="{rid}" transform="translate({x} {y}) scale({sx} {s})">'
    g += (f'<g {P}><ellipse cx="-40" cy="-92" rx="12" ry="34" fill="#D8BEA0" transform="rotate(-12 -40 -92)"/>'
          '<ellipse cx="-40" cy="-90" rx="5.5" ry="24" fill="#F4B2A6" transform="rotate(-12 -40 -90)"/>'
          '<ellipse cx="-16" cy="-94" rx="12" ry="34" fill="#D8BEA0" transform="rotate(14 -16 -94)"/>'
          '<ellipse cx="-16" cy="-92" rx="5.5" ry="24" fill="#F4B2A6" transform="rotate(14 -16 -92)"/></g>')
    g += (f'<g {P}><circle cx="42" cy="8" r="15" fill="#FFF6EC"/><ellipse cx="4" cy="0" rx="44" ry="38" fill="#DCC3A5"/>'
          '<ellipse cx="14" cy="32" rx="32" ry="10" fill="#CBAE8F"/><ellipse cx="-30" cy="30" rx="11" ry="8" fill="#E8D4BC"/>'
          '<circle cx="-28" cy="-40" r="31" fill="#DFC7AA"/><ellipse cx="-44" cy="-30" rx="15" ry="11" fill="#F3E6D4"/></g>')
    g += (f'<ellipse cx="-38" cy="-46" rx="5" ry="6.5" fill="{INK}"/><circle cx="-36" cy="-48.5" r="2" fill="#FFFFFF"/>'
          '<ellipse cx="-57" cy="-33" rx="4" ry="3" fill="#E58A86"/><circle cx="-26" cy="-30" r="6" fill="#F08B79" opacity="0.45"/>')
    return g + '</g>'


def tree(x, y, s):
    """The fruit tree from the Creation frame."""
    return (f'<g id="fruit-tree" transform="translate({x} {y}) scale({s})">'
            f'<g {P}><path fill="#8A5A3C" d="M-30,4 C-22,-70 -30,-150 -18,-235 L16,-235 C26,-150 22,-70 36,4 Z"/>'
            '<path fill="#8A5A3C" d="M-10,-150 C-40,-180 -70,-200 -96,-240 L-82,-248 C-60,-214 -30,-196 2,-170 Z"/>'
            '<path fill="#8A5A3C" d="M8,-170 C36,-196 64,-210 90,-250 L104,-242 C80,-200 50,-182 18,-150 Z"/>'
            '<path fill="#A8734E" d="M-4,-20 C-6,-80 -8,-150 -2,-228 L6,-228 C6,-150 8,-80 12,-20 Z" opacity="0.6"/></g>'
            f'<g {P}><path fill="#4A8443" d="M-205,-250 A68.3,68.3 0 0 1 -200,-360 A74.7,74.7 0 0 1 -120,-450 A81.8,81.8 0 0 1 0,-505 A82.4,82.4 0 0 1 125,-460 A70.3,70.3 0 0 1 200,-375 A65.4,65.4 0 0 1 210,-270 A59.2,59.2 0 0 1 140,-205 A62.7,62.7 0 0 1 40,-190 A68.2,68.2 0 0 1 -70,-190 A56.6,56.6 0 0 1 -160,-205 A39.5,39.5 0 0 1 -205,-250 Z"/></g>'
            f'<g {P}><path fill="#66A44E" d="M-165,-275 A59.0,59.0 0 0 1 -160,-370 A61.4,61.4 0 0 1 -90,-440 A64.7,64.7 0 0 1 10,-470 A66.8,66.8 0 0 1 110,-430 A60.2,60.2 0 0 1 165,-350 A46.6,46.6 0 0 1 160,-275 A51.6,51.6 0 0 1 90,-230 A55.9,55.9 0 0 1 0,-225 A56.1,56.1 0 0 1 -90,-235 A52.7,52.7 0 0 1 -165,-275 Z"/></g>'
            f'<g {P} fill="#7AB556"><path d="M-120,-380 A34.7,34.7 0 0 1 -95,-430 A38.8,38.8 0 0 1 -35,-448 A34.2,34.2 0 0 1 5,-410 A29.2,29.2 0 0 1 -20,-370 A34.7,34.7 0 0 1 -75,-360 A30.5,30.5 0 0 1 -120,-380 Z"/><path d="M30,-445 A31.9,31.9 0 0 1 75,-470 A36.2,36.2 0 0 1 125,-440 A28.1,28.1 0 0 1 120,-395 A31.2,31.2 0 0 1 70,-400 A37.3,37.3 0 0 1 30,-445 Z"/><path d="M-175,-300 A31.9,31.9 0 0 1 -150,-345 A28.1,28.1 0 0 1 -105,-340 A28.1,28.1 0 0 1 -100,-295 A26.5,26.5 0 0 1 -140,-280 A25.0,25.0 0 0 1 -175,-300 Z"/></g>'
            f'<g {P}>' + ''.join(f'<use href="#fruit" x="{fx}" y="{fy}"/>' for fx, fy in [(-130, -260), (-60, -340), (30, -380), (120, -300), (70, -250), (-110, -430), (170, -360), (-175, -245), (-20, -250)]) + '</g>'
            f'<g {P}><use href="#fruit" x="-80" y="10" transform="rotate(20 -80 10)"/></g>'
            '</g>')


def bird(bid, x, y, rot, sc, body, wing, up=True, flip=False):
    sx = -sc if flip else sc
    w = 'M-6,0 C2,-26 16,-34 26,-36 C20,-20 12,-6 4,2 Z' if up else 'M-6,0 C-2,18 10,26 22,28 C18,14 10,6 4,2 Z'
    return (f'<g id="{bid}" transform="translate({x} {y}) rotate({rot}) scale({sx} {sc})">'
            f'<path d="M-26,4 C-14,-12 10,-12 22,-2 L34,-8 L28,4 C16,14 -10,16 -26,4 Z" fill="{body}"/>'
            f'<path d="{w}" fill="{wing}"/><circle cx="16" cy="-1" r="2.6" fill="#3A2420"/></g>')


def build_banner(check=False):
    o = []
    a = o.append
    SUNX, SUNY = 1280, 250
    a(f'''<defs>
  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#9AA6D2"/>
    <stop offset="0.22" stop-color="#D3B3CF"/>
    <stop offset="0.42" stop-color="#F7C9B6"/>
    <stop offset="0.62" stop-color="#FDDCAA"/>
    <stop offset="1" stop-color="#FFEBC2"/>
  </linearGradient>
  <radialGradient id="sunGlow" cx="{SUNX}" cy="{SUNY}" r="1150" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#FFF9E2" stop-opacity="1"/>
    <stop offset="0.22" stop-color="#FFF2CC" stop-opacity="0.9"/>
    <stop offset="0.5" stop-color="#FFE0A8" stop-opacity="0.4"/>
    <stop offset="1" stop-color="#FFD99A" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="titleGlow" cx="1290" cy="700" r="760" gradientUnits="userSpaceOnUse" gradientTransform="translate(1290 700) scale(1 0.42) translate(-1290 -700)">
    <stop offset="0" stop-color="#FFF8E4" stop-opacity="0.75"/>
    <stop offset="0.6" stop-color="#FFF3D6" stop-opacity="0.35"/>
    <stop offset="1" stop-color="#FFF3D6" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="rayGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFFBE8" stop-opacity="0.5"/>
    <stop offset="1" stop-color="#FFFBE8" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="hazeGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFE2BE" stop-opacity="0"/>
    <stop offset="0.45" stop-color="#FFE2BE" stop-opacity="0.55"/>
    <stop offset="1" stop-color="#FFE2BE" stop-opacity="0.15"/>
  </linearGradient>
  <radialGradient id="vignette" cx="1280" cy="700" r="1560" gradientUnits="userSpaceOnUse">
    <stop offset="0.58" stop-color="#3A1E22" stop-opacity="0"/>
    <stop offset="1" stop-color="#3A1E22" stop-opacity="0.36"/>
  </radialGradient>
  <linearGradient id="gMount" x1="0" y1="780" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#DDB0C6"/><stop offset="1" stop-color="#EBC2C0"/>
  </linearGradient>
  <linearGradient id="gFarHill" x1="0" y1="920" x2="0" y2="1100" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#C4D199"/><stop offset="1" stop-color="#A9BD82"/>
  </linearGradient>
  <linearGradient id="gMidHill" x1="0" y1="1000" x2="0" y2="1200" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#A3C873"/><stop offset="1" stop-color="#7FAA57"/>
  </linearGradient>
  <linearGradient id="gBank" x1="0" y1="1060" x2="0" y2="1440" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#8FC05C"/><stop offset="1" stop-color="#5E9142"/>
  </linearGradient>
  <linearGradient id="gFore" x1="0" y1="1240" x2="0" y2="1440" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#5F9847"/><stop offset="1" stop-color="#3F7334"/>
  </linearGradient>
  <linearGradient id="ribbonGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#C24C42"/><stop offset="1" stop-color="#A83B34"/>
  </linearGradient>
  {FILTERS}
{LETTER_FILTERS}
  {DAISY}
</defs>''')

    # ---- L0 sky + sunrise glow (God is never shown as a person: light only)
    a(f'<g id="L0-sky"><rect width="{W}" height="{H}" fill="url(#skyGrad)" filter="url(#paperSky)"/>'
      f'<rect width="{W}" height="{H}" fill="url(#sunGlow)"/></g>')
    a(f'<g id="L0b-stars" fill="#FFF6E0">'
      + ''.join(f'<use href="#sparkle" transform="translate({x} {y}) scale({s})" opacity="{op}"/>'
                for x, y, s, op in [(140, 90, 0.9, 0.8), (330, 200, 0.55, 0.6), (520, 70, 0.7, 0.65), (80, 330, 0.45, 0.45),
                                    (2420, 110, 0.85, 0.75), (2250, 60, 0.5, 0.6), (2480, 300, 0.5, 0.45), (2080, 170, 0.4, 0.5)])
      + '</g>')
    rays = ''.join(f'<polygon points="{SUNX},{SUNY} {x0},1440 {x0+150},1440" fill="url(#rayGrad)"/>' for x0 in (260, 760, 1220, 1700, 2180))
    a(f'<g id="L1-rays" opacity="0.38" style="mix-blend-mode:screen">{rays}</g>')
    a(f'<g id="L1-sun">{sun(SUNX, SUNY, k=1.05)}</g>')

    # ---- clouds + far birds (outer areas / TV view)
    a('<g id="L2-clouds" filter="url(#pieceSoft)">'
      '<path fill="#FFE9DA" d="M300,330 C290,286 336,262 372,276 C384,232 448,220 476,258 C504,232 564,242 570,288 C606,288 626,318 612,344 Z"/>'
      '<path fill="#FFF1E2" d="M1980,250 C1970,212 2010,190 2044,202 C2058,162 2122,154 2146,190 C2182,168 2236,182 2238,222 C2274,224 2292,252 2278,276 L1990,276 C1976,268 1974,258 1980,250 Z"/>'
      '<path fill="#FFE2CF" opacity="0.92" d="M760,170 C756,148 780,136 800,144 C810,120 850,118 862,140 C882,130 910,140 910,162 C928,164 934,180 926,190 L766,190 C758,186 756,178 760,170 Z"/>'
      '<path fill="#FFEBDD" opacity="0.92" d="M1640,120 C1636,100 1658,88 1676,96 C1686,74 1722,72 1732,92 C1750,84 1776,92 1776,112 C1792,114 1798,128 1790,138 L1646,138 C1638,134 1636,126 1640,120 Z"/>'
      '</g>')
    a(f'<g id="L2-birds" {P}>'
      + bird("b1", 2230, 640, -10, 0.95, "#E7735A", "#F29A74", flip=True)
      + bird("b2", 2340, 596, -14, 0.72, "#4FA3A5", "#7CC4BE", up=False, flip=True)
      + bird("b4", 2420, 700, -6, 0.6, "#E9A23B", "#F6C56A", flip=True)
      + bird("b3", 420, 470, -6, 0.65, "#E9A23B", "#F6C56A", flip=True)
      + '</g>')

    # ---- mountains / hills (horizon sits low: behind the tagline)
    a('<g id="L3a-farthest-range" filter="url(#paperFar)" opacity="0.88"><path fill="#E3B6C8" d="'
      'M-20,900 C120,870 220,820 330,826 C450,832 510,790 630,800 C750,810 830,858 940,852 C1060,846 1150,800 1280,806 '
      'C1410,812 1480,860 1600,860 C1720,860 1830,812 1960,818 C2090,824 2160,786 2290,796 C2410,806 2480,846 2580,846 L2580,1460 L-20,1460 Z"/></g>')
    a(f'<rect x="0" y="780" width="{W}" height="320" fill="url(#hazeGrad)" opacity="0.6"/>')
    a('<g id="L3-far-mountains" filter="url(#paperFar)"><path fill="url(#gMount)" d="'
      'M-20,950 C140,900 250,800 390,800 C520,800 580,900 720,900 C850,900 900,850 1010,850 C1130,850 1200,915 1290,918 '
      'C1390,922 1450,870 1560,862 C1690,852 1760,920 1880,918 C1990,916 2060,816 2190,812 C2330,808 2420,890 2580,900 L2580,1460 L-20,1460 Z"/></g>')
    a(f'<rect x="0" y="830" width="{W}" height="330" fill="url(#hazeGrad)"/>')
    a('<g id="L4-far-hills" filter="url(#paperFar)"><path fill="url(#gFarHill)" d="'
      'M-20,1010 C200,960 400,944 610,966 C800,986 930,956 1100,950 C1270,944 1380,984 1530,988 C1700,992 1830,952 2010,944 '
      'C2190,936 2350,962 2580,952 L2580,1460 L-20,1460 Z"/></g>')
    trees = ''.join(f'<rect x="{x-2}" y="{y}" width="6" height="{h}" fill="#A98C7A"/><circle cx="{x+1}" cy="{y-4}" r="{r}"/>'
                    for x, y, h, r in [(330, 950, 26, 16), (372, 956, 20, 12), (1120, 940, 20, 12), (1160, 944, 16, 9), (1960, 932, 24, 15), (2000, 936, 18, 11)])
    a(f'<g id="L4b-far-trees" {P} opacity="0.8"><g fill="#9DB57A">{trees}</g></g>')
    a(f'<rect x="0" y="930" width="{W}" height="220" fill="url(#hazeGrad)" opacity="0.4"/>')

    # ---- the ark, far off on the right hill (with a giraffe pair walking to it)
    a('<g id="L5-ark-hill" filter="url(#paperMid)"><path fill="url(#gMidHill)" d="'
      'M1700,1110 C1860,1050 2020,1010 2200,1004 C2360,1000 2480,1020 2580,1030 L2580,1460 L1700,1460 Z"/></g>')
    a(ark(2250, 1016, 0.5))
    a(giraffe("giraffe-1", 2040, 1036, 0.5, flip=False))
    a(giraffe("giraffe-2", 2000, 1046, 0.44, flip=False))

    # ---- mid hills
    a('<g id="L5-mid-hills" filter="url(#paperMid)"><path fill="url(#gMidHill)" d="'
      'M-20,1080 C240,1030 480,1012 740,1030 C980,1046 1130,1040 1300,1040 C1420,1040 1520,1030 1660,1060 '
      'C1760,1080 1820,1100 1900,1120 L1900,1460 L-20,1460 Z"/></g>')
    a(f'<g id="L5b-mid-bushes" {P}>'
      '<path fill="#6E9F4B" d="M820,1040 a26,26 0 0 1 40,-26 a30,30 0 0 1 52,4 a24,24 0 0 1 30,22 Z"/>'
      '<path fill="#6E9F4B" d="M1480,1040 a22,22 0 0 1 34,-22 a26,26 0 0 1 46,4 a20,20 0 0 1 26,18 Z"/>'
      '<path fill="#7AAE55" d="M1150,1044 a18,18 0 0 1 28,-16 a20,20 0 0 1 36,4 a16,16 0 0 1 20,12 Z"/></g>')

    # ---- near bank + fruit tree on the left, lamb and rabbit
    a('<g id="L6-bank" filter="url(#paperNear)"><path fill="url(#gBank)" d="'
      'M-20,1130 C220,1100 460,1092 700,1104 C900,1114 1080,1120 1280,1118 C1500,1116 1720,1104 1960,1096 '
      'C2200,1088 2400,1092 2580,1100 L2580,1460 L-20,1460 Z"/></g>')
    a(tree(250, 1160, 1.12))
    a('<g fill="#24401C" opacity="0.26" filter="url(#blur6)">'
      '<ellipse cx="560" cy="1214" rx="92" ry="12"/><ellipse cx="770" cy="1232" rx="56" ry="9"/>'
      '<ellipse cx="2060" cy="1230" rx="56" ry="9"/></g>')
    a(lamb("lamb", 578, 1140, 0.92, face_left=False))
    a(rabbit("rabbit", 770, 1222, 0.8, face_left=False))
    a(rabbit("rabbit-2", 2060, 1220, 0.78, face_left=True))
    a(f'<g id="L7-flowers" {P}>'
      + daisy(470, 1200, 0.9, "#FFF7EC") + daisy(900, 1180, 0.8, "#F7A9B8") + daisy(1040, 1210, 0.75, "#FFF7EC")
      + daisy(1500, 1190, 0.8, "#F7A9B8") + daisy(1640, 1212, 0.9, "#FFF7EC") + daisy(1880, 1180, 0.75, "#FFF7EC")
      + daisy(2250, 1190, 0.85, "#F7A9B8") + daisy(2420, 1176, 0.8, "#FFF7EC") + daisy(140, 1210, 0.8, "#F7A9B8")
      + '</g>')

    # ---- foreground
    a('<g id="L8-fore-left" filter="url(#paperNear)"><path fill="#5C9446" d="M-20,1290 C220,1246 480,1254 700,1310 C840,1346 940,1400 980,1460 L-20,1460 Z"/></g>')
    a('<g id="L8-fore-right" filter="url(#paperNear)"><path fill="url(#gFore)" d="M1700,1460 C1790,1360 1990,1300 2580,1284 L2580,1460 Z"/></g>')
    grass = ''.join(f'<path d="M{x},{y} Q{x-2},{y-50} {x-14},{y-84} Q{x+14},{y-40} {x+30},{y} Z"/><path d="M{x+22},{y} Q{x+27},{y-70} {x+30},{y-112} Q{x+41},{y-52} {x+52},{y} Z"/><path d="M{x+46},{y} Q{x+59},{y-46} {x+80},{y-78} Q{x+72},{y-36} {x+76},{y} Z"/>'
                    for x, y in [(1860, 1430), (2060, 1394), (2260, 1380), (2440, 1376), (60, 1430), (300, 1420)])
    a(f'<g id="L8-grass" {P} fill="#4E8A3E">{grass}</g>')
    a(f'<g id="L8-fore-flowers" {P}>' + daisy(2140, 1400, 1.3, "#FFF7EC") + daisy(2360, 1420, 1.1, "#F7A9B8")
      + daisy(200, 1380, 1.2, "#FFF7EC") + daisy(560, 1400, 1.0, "#F7A9B8") + '</g>')

    # ---- atmosphere
    a(f'<rect width="{W}" height="{H}" fill="url(#vignette)"/>')

    # ================= SAFE STRIP CONTENT: soft light behind the name, Pip, name, tagline
    a(f'<rect x="0" y="380" width="{W}" height="680" fill="url(#titleGlow)"/>')

    # Pip flying in from the left, toward the name
    # gliding pose from the official sheet (q34, facing the name), eyes open + smile for small screens
    a(pip("pip-banner", 770, 900, 1.95, view="q34", expr="talk",
          extra_expr=dict(eyes="open", look=(2, 0), beak=0.45, gape="smile", blush=0.75),
          wings={"L": 96, "R": 92}, wing_len=1.1, feet_mode="tuck", scarf_ang=78, scarf_flutter=0, body_rot=12))
    # little paper flight swoosh behind Pip
    a(f'<g {P} fill="#FFF6E4" opacity="0.9">'
      '<path d="M548,742 C582,732 610,734 634,744 C606,742 580,744 548,750 Z"/>'
      '<path d="M528,786 C570,774 604,776 634,788 C600,784 570,786 528,794 Z"/>'
      '<path d="M552,828 C580,822 604,824 624,832 C600,830 578,832 552,836 Z"/></g>')

    TX = 1470
    a(cut_text("title-pips", TX, 668, "Pip\u2019s", 200, ["#B5413A", "#C24C42", "#A9392F", "#B5413A", "#C24C42"],
               rot=[-5, 3, -2, 4, -3], dy=[0, -4, 6, -6, 8], ls=2, border=0.18))
    word2 = "Bible Stories"
    a(cut_text("title-bible", TX, 818, word2, 124,
               ["#7A4A2C", "#8A5636", "#6E4029", "#84502F", "#7A4A2C", "#000", "#6E4029", "#8A5636", "#7A4A2C", "#84502F", "#6E4029", "#8A5636", "#7A4A2C"],
               rot=[-3, 2, -2, 3, -1, 0, 3, -2, 2, -3, 2, -2, 3], dy=[0, -3, 4, -4, 3, 0, -3, 4, -4, 3, -3, 4, -3], ls=4, border=0.2))
    # tagline on a cut-paper ribbon
    tag = "Gentle Bible stories for kids"
    a(f'<g id="tagline">'
      f'<g filter="url(#paperBack)"><path d="M{TX-430},862 L{TX+430},862 L{TX+404},892 L{TX+430},922 L{TX-430},922 L{TX-404},892 Z" fill="url(#ribbonGrad)"/></g>'
      f'<text x="{TX}" y="905" font-family="{FONT}" font-size="42" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="2" filter="url(#letter)">{tag}</text>'
      '</g>')

    if check:
        x0, y0, x1, y1 = SAFE
        a(f'<rect x="0" y="{y0}" width="{W}" height="{y1-y0}" fill="none" stroke="#1E6FD9" stroke-width="6" stroke-dasharray="30 18"/>')
        a(f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="none" stroke="#E0177A" stroke-width="7"/>')
        a(f'<text x="{x0+12}" y="{y0-16}" font-family="{FONT}" font-size="34" fill="#E0177A">SAFE AREA 1546x423 (all devices)</text>')
        a(f'<text x="20" y="{y1+44}" font-family="{FONT}" font-size="34" fill="#1E6FD9">DESKTOP CROP 2560x423</text>')
        a(f'<text x="20" y="44" font-family="{FONT}" font-size="34" fill="#FFFFFF">TV: full 2560x1440</text>')
    return page(W, H, "Pip's Bible Stories - YouTube banner", "\n".join(o))


# =============================================================================
# PLAYLIST COVER 1280x720 -- "In the Beginning"
# =============================================================================
def lion(lid, x, y, s, flip=False):
    """Lion cub from the approved Creation frame (sitting, front view)."""
    sx = -s if flip else s
    return (f'<g id="{lid}" transform="translate({x} {y}) scale({sx} {s})">'
            f'<g {P}><path d="M40,70 C96,84 120,46 108,12" fill="none" stroke="#E5A346" stroke-width="13" stroke-linecap="round"/><circle cx="108" cy="8" r="15" fill="#B9592A"/></g>'
            f'<g {P}><ellipse cx="0" cy="46" rx="60" ry="52" fill="#E8A64A"/><ellipse cx="0" cy="58" rx="33" ry="34" fill="#F7D394"/>'
            '<ellipse cx="-50" cy="88" rx="26" ry="15" fill="#E8A64A"/><ellipse cx="50" cy="88" rx="26" ry="15" fill="#E8A64A"/></g>'
            f'<g {P} fill="#F3BE66"><ellipse cx="-21" cy="94" rx="19" ry="13"/><ellipse cx="21" cy="94" rx="19" ry="13"/></g>'
            f'<g {P} fill="#C4612B"><circle cx="0" cy="-34" r="64"/>'
            + ''.join(f'<circle cx="{cx}" cy="{cy}" r="25"/>' for cx, cy in [(0, -102), (34, -93), (59, -68), (68, -34), (59, 0), (34, 25), (0, 34), (-34, 25), (-59, 0), (-68, -34), (-59, -68), (-34, -93)])
            + '</g>'
            f'<g {P}><circle cx="-42" cy="-78" r="17" fill="#EBAA4E"/><circle cx="-42" cy="-78" r="9" fill="#F8C9A0"/>'
            '<circle cx="42" cy="-78" r="17" fill="#EBAA4E"/><circle cx="42" cy="-78" r="9" fill="#F8C9A0"/></g>'
            f'<g {P}><circle cx="0" cy="-34" r="50" fill="#F4BC5F"/></g>'
            f'<g {P} fill="#FDE7BE"><ellipse cx="-12" cy="-14" rx="17" ry="13"/><ellipse cx="12" cy="-14" rx="17" ry="13"/></g>'
            '<circle cx="-33" cy="-20" r="9" fill="#F08B79" opacity="0.55"/><circle cx="33" cy="-20" r="9" fill="#F08B79" opacity="0.55"/>'
            '<ellipse cx="-19" cy="-44" rx="7" ry="9" fill="#3A2420"/><ellipse cx="19" cy="-44" rx="7" ry="9" fill="#3A2420"/>'
            '<circle cx="-16.5" cy="-47.5" r="2.8" fill="#FFFFFF"/><circle cx="21.5" cy="-47.5" r="2.8" fill="#FFFFFF"/>'
            '<path d="M-10,-27 Q0,-33 10,-27 Q5,-17 0,-16 Q-5,-17 -10,-27 Z" fill="#6B3A2A"/>'
            '<path d="M0,-16 L0,-10 M-8,-7 Q-4,-4 0,-10 Q4,-4 8,-7" fill="none" stroke="#6B3A2A" stroke-width="2.5" stroke-linecap="round"/>'
            '</g>')


def sparkles(pts, fill="#FFF6E0"):
    return (f'<g fill="{fill}">' + ''.join(f'<use href="#sparkle" transform="translate({x} {y}) scale({s})" opacity="{op}"/>' for x, y, s, op in pts) + '</g>')


CREATION_INK = ["#B5413A", "#C8582E", "#B9791C", "#4F8A3A", "#2E7F80", "#3D5A9E"]


def build_playlist_beginning(check=False):
    PW, PH = 1280, 720
    SX, SY = 915, 462                   # sunrise point, behind the right hills
    o = []
    a = o.append
    a(f"""<defs>
  <linearGradient id="plSky" x1="0" y1="0" x2="{PW}" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#1B2552"/>
    <stop offset="0.22" stop-color="#2C3770"/>
    <stop offset="0.44" stop-color="#6A5F99"/>
    <stop offset="0.62" stop-color="#D49AA6"/>
    <stop offset="0.8" stop-color="#F9C79A"/>
    <stop offset="1" stop-color="#FFE3AE"/>
  </linearGradient>
  <radialGradient id="plGlow" cx="{SX}" cy="{SY}" r="620" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#FFF9E2" stop-opacity="1"/>
    <stop offset="0.25" stop-color="#FFEDC2" stop-opacity="0.85"/>
    <stop offset="0.6" stop-color="#FFD99A" stop-opacity="0.3"/>
    <stop offset="1" stop-color="#FFD99A" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="plTitleGlow" cx="640" cy="170" r="560" gradientUnits="userSpaceOnUse" gradientTransform="translate(640 170) scale(1 0.42) translate(-640 -170)">
    <stop offset="0" stop-color="#FFF8E4" stop-opacity="0.35"/>
    <stop offset="1" stop-color="#FFF3D6" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="plRay" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFFBE8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFFBE8" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="plDeep" x1="0" y1="440" x2="0" y2="720" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#2E4A86"/><stop offset="1" stop-color="#1A2A58"/>
  </linearGradient>
  <linearGradient id="plFarHill" x1="0" y1="420" x2="0" y2="560" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#C9D39C"/><stop offset="1" stop-color="#A9BD82"/>
  </linearGradient>
  <linearGradient id="plMidHill" x1="0" y1="480" x2="0" y2="640" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#A3C873"/><stop offset="1" stop-color="#7FAA57"/>
  </linearGradient>
  <linearGradient id="plBank" x1="0" y1="560" x2="0" y2="720" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#8FC05C"/><stop offset="1" stop-color="#5E9142"/>
  </linearGradient>
  <linearGradient id="plRibbon" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#C24C42"/><stop offset="1" stop-color="#A83B34"/>
  </linearGradient>
  <radialGradient id="plVignette" cx="640" cy="360" r="820" gradientUnits="userSpaceOnUse">
    <stop offset="0.6" stop-color="#1A1430" stop-opacity="0"/><stop offset="1" stop-color="#1A1430" stop-opacity="0.38"/>
  </radialGradient>
  {FILTERS}
{LETTER_FILTERS}
  {DAISY}
</defs>""")
    # sky: dark "before" on the left, sunrise on the right (light only; God is never shown as a person)
    a(f'<rect width="{PW}" height="{PH}" fill="url(#plSky)" filter="url(#paperSky)"/>')
    a(f'<rect width="{PW}" height="{PH}" fill="url(#plGlow)"/>')
    a(sparkles([(60, 60, 0.9, 0.95), (190, 150, 0.55, 0.8), (110, 300, 0.7, 0.85), (300, 330, 0.45, 0.7),
                (40, 420, 0.5, 0.7), (250, 420, 0.8, 0.9), (380, 250, 0.4, 0.6), (430, 390, 0.5, 0.55)]))
    rays = ''.join(f'<polygon points="{SX},{SY} {x0},{y0} {x0+dx},{y0+dy}" fill="url(#plRay)"/>'
                   for x0, y0, dx, dy in [(560, -40, 90, 0), (760, -60, 90, 0), (960, -60, 90, 0), (1160, -60, 100, 0), (1300, 60, 0, 120)])
    a(f'<g opacity="0.45" style="mix-blend-mode:screen">{rays}</g>')
    a(sun(SX, SY, k=0.86))
    # far hills (the sun rises behind them)
    a('<g filter="url(#paperFar)"><path fill="url(#plFarHill)" d="M520,500 C600,470 700,454 800,462 C880,468 960,492 1040,486 C1120,480 1180,450 1290,456 L1290,740 L520,740 Z"/></g>')
    # the deep: dark paper waters on the left
    for i, (yy, col, op) in enumerate([(470, "#334F8C", 1), (520, "#2A4380", 1), (575, "#22386F", 1), (635, "#1B2C5C", 1)]):
        waves = ''.join(f'Q{x+40},{yy-14} {x+80},{yy} ' for x in range(-20, 700, 80))
        a(f'<g filter="url(#paperMid)"><path fill="{col}" opacity="{op}" d="M-20,{yy} {waves}L700,740 L-20,740 Z"/></g>')
    a(f'<g {P} fill="#7F95C8" opacity="0.55">' + ''.join(f'<path d="M{x},{y} q14,-8 28,0 q-14,-3 -28,0 Z"/>' for x, y in [(60, 500), (230, 546), (110, 600), (330, 610), (190, 664), (420, 560)]) + '</g>')
    # mid hill + near bank rising out of the waters on the right
    a('<g filter="url(#paperMid)"><path fill="url(#plMidHill)" d="M430,740 C456,660 510,596 610,556 C690,526 780,514 880,516 C980,520 1060,516 1120,506 C1190,496 1240,494 1290,494 L1290,740 Z"/></g>')
    a('<g filter="url(#paperMid)"><path fill="#E6CF9E" d="M404,740 C432,652 490,584 600,542 C640,528 680,520 720,516 C690,526 650,536 616,552 C516,594 462,656 438,740 Z"/></g>')
    a('<g filter="url(#paperNear)"><path fill="url(#plBank)" d="M560,740 C580,660 660,612 780,598 C900,586 1040,600 1140,594 C1210,590 1250,586 1290,584 L1290,740 Z"/></g>')
    a(tree(1196, 606, 0.58))
    a('<g fill="#24401C" opacity="0.28" filter="url(#blur6)"><ellipse cx="850" cy="626" rx="58" ry="9"/><ellipse cx="985" cy="624" rx="52" ry="8"/></g>')
    a(lion("lion", 850, 568, 0.55))
    a(lamb("lamb", 985, 590, 0.52, face_left=True))
    a(f'<g {P}>' + daisy(700, 650, 0.8, "#FFF7EC") + daisy(760, 690, 0.75, "#F7A9B8") + daisy(900, 676, 0.7, "#FFF7EC")
      + daisy(640, 704, 0.7, "#F7A9B8") + daisy(1060, 650, 0.65, "#F7A9B8") + daisy(830, 646, 0.6, "#FFF7EC")
      + daisy(980, 700, 0.75, "#FFF7EC") + daisy(745, 610, 0.55, "#F7A9B8") + '</g>')
    grass = ''.join(f'<path d="M{x},{y} Q{x-1},{y-25} {x-7},{y-42} Q{x+7},{y-20} {x+15},{y} Z"/><path d="M{x+11},{y} Q{x+13},{y-35} {x+15},{y-56} Q{x+20},{y-26} {x+26},{y} Z"/><path d="M{x+23},{y} Q{x+29},{y-23} {x+40},{y-39} Q{x+36},{y-18} {x+38},{y} Z"/>'
                    for x, y in [(600, 724), (870, 724)])
    a(f'<g {P} fill="#4E8A3E">{grass}</g>')
    a(f'<rect width="{PW}" height="{PH}" fill="url(#plVignette)"/>')
    a(f'<rect x="0" y="0" width="{PW}" height="360" fill="url(#plTitleGlow)"/>')

    # Pip: centre, flying into the light, amazed
    a(pip("pip-pl", 610, 560, 1.25, view="q34", expr="amazed",
          extra_expr=dict(blush=0.75, look=(2, -1)),
          wings={"L": 100, "R": 96}, wing_len=1.1, feet_mode="tuck", scarf_ang=78, scarf_flutter=0, body_rot=8))

    # title
    a(cut_text("pl-title-1", 640, 118, "In the", 92, ["#7A4A2C", "#8A5636", "#000", "#6E4029", "#84502F", "#7A4A2C"],
               rot=[-4, 3, 0, -2, 3, -3], dy=[0, -3, 0, 4, -3, 3], ls=2, border=0.2))
    a(cut_text("pl-title-2", 640, 262, "Beginning", 170, CREATION_INK,
               rot=[-5, 3, -3, 4, -2, 3, -4, 2, -3], dy=[0, -4, 5, -5, 4, -3, 5, -4, 3], ls=2, border=0.18))
    tag = "Pip’s Bible Stories"
    a(f'<g id="pl-ribbon"><g filter="url(#paperBack)"><path d="M470,292 L810,292 L792,314 L810,336 L470,336 L488,314 Z" fill="url(#plRibbon)"/></g>'
      f'<text x="640" y="324" font-family="{FONT}" font-size="30" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="1.5" filter="url(#letter)">{tag}</text></g>')

    if check:
        a('<rect x="1060" y="620" width="220" height="100" fill="#E0177A" opacity="0.25"/>')
    return page(PW, PH, "Pip's Bible Stories - playlist cover: In the Beginning", "\n".join(o))


# =============================================================================
# SHORTS COVER 1080x1920 -- Ep01 "In the Beginning"
# safe zone (Shorts UI): x 60-1020, y 250-1500 -> hook text + Pip's face inside
# =============================================================================
SHORT_SAFE = (60, 250, 1020, 1500)


def short_hook_parts():
    """The Short 1 cover hook: ribbon + "WHO MADE / EVERYTHING?" (shared by the cover and the Short's overlay)."""
    tag = "Pip’s Bible Stories"
    return [
        f'<g id="sh-ribbon"><g filter="url(#paperBack)"><path d="M300,286 L780,286 L756,316 L780,346 L300,346 L324,316 Z" fill="url(#shRibbon)"/></g>'
        f'<text x="540" y="330" font-family="{FONT}" font-size="40" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="2" filter="url(#letter)">{tag}</text></g>',
        cut_text("sh-hook-1", 540, 500, "WHO MADE", 150, ["#7A4A2C", "#8A5636", "#6E4029", "#000", "#84502F", "#7A4A2C", "#8A5636", "#6E4029"],
                 rot=[-4, 3, -3, 0, 3, -2, 4, -3], dy=[0, -4, 4, 0, -3, 4, -4, 3], ls=2, border=0.2),
        cut_text("sh-hook-2", 540, 660, "EVERYTHING?", 118, CREATION_INK + ["#B5413A", "#C8582E", "#B9791C", "#4F8A3A", "#B5413A"],
                 rot=[-4, 3, -3, 4, -2, 3, -4, 2, -3, 3, 6], dy=[0, -4, 5, -5, 4, -3, 5, -4, 3, -3, 0], ls=1, border=0.18),
    ]


def build_short_ep01(check=False, bare=False):
    SW, SH = 1080, 1920
    SX, SY = 540, 1345                  # sun bursting over the horizon (Pip hovers to its left, never on the hub)
    o = []
    a = o.append
    a(f"""<defs>
  <linearGradient id="shSky" x1="0" y1="0" x2="0" y2="{SH}" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#1B2552"/>
    <stop offset="0.2" stop-color="#2E3A74"/>
    <stop offset="0.4" stop-color="#7A68A2"/>
    <stop offset="0.55" stop-color="#E0A2A6"/>
    <stop offset="0.66" stop-color="#FAC99A"/>
    <stop offset="1" stop-color="#FFE6B4"/>
  </linearGradient>
  <radialGradient id="shGlow" cx="{SX}" cy="{SY}" r="900" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#FFF9E2" stop-opacity="1"/>
    <stop offset="0.25" stop-color="#FFEDC2" stop-opacity="0.85"/>
    <stop offset="0.6" stop-color="#FFD99A" stop-opacity="0.3"/>
    <stop offset="1" stop-color="#FFD99A" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="shRay" x1="0" y1="1" x2="0" y2="0">
    <stop offset="0" stop-color="#FFFBE8" stop-opacity="0.6"/><stop offset="1" stop-color="#FFFBE8" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="shFar" x1="0" y1="1240" x2="0" y2="1420" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#C9D39C"/><stop offset="1" stop-color="#A9BD82"/>
  </linearGradient>
  <linearGradient id="shMid" x1="0" y1="1330" x2="0" y2="1560" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#A3C873"/><stop offset="1" stop-color="#7FAA57"/>
  </linearGradient>
  <linearGradient id="shBank" x1="0" y1="1460" x2="0" y2="1920" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#8FC05C"/><stop offset="1" stop-color="#5E9142"/>
  </linearGradient>
  <linearGradient id="shRibbon" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#C24C42"/><stop offset="1" stop-color="#A83B34"/>
  </linearGradient>
  <radialGradient id="shTitleGlow" cx="540" cy="500" r="620" gradientUnits="userSpaceOnUse" gradientTransform="translate(540 500) scale(1 0.5) translate(-540 -500)">
    <stop offset="0" stop-color="#FFF8E4" stop-opacity="0.22"/><stop offset="1" stop-color="#FFF3D6" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="shVignette" cx="540" cy="960" r="1150" gradientUnits="userSpaceOnUse">
    <stop offset="0.6" stop-color="#1A1430" stop-opacity="0"/><stop offset="1" stop-color="#1A1430" stop-opacity="0.38"/>
  </radialGradient>
  {FILTERS}
{LETTER_FILTERS}
  {DAISY}
</defs>""")
    a(f'<rect width="{SW}" height="{SH}" fill="url(#shSky)" filter="url(#paperSky)"/>')
    a(f'<rect width="{SW}" height="{SH}" fill="url(#shGlow)"/>')
    a(sparkles([(90, 120, 1.0, 0.95), (300, 200, 0.6, 0.8), (520, 90, 0.8, 0.85), (760, 170, 0.55, 0.75), (980, 110, 0.9, 0.9),
                (60, 330, 0.6, 0.7), (1010, 360, 0.6, 0.7), (150, 760, 0.55, 0.55), (950, 740, 0.5, 0.5), (60, 560, 0.45, 0.6), (1030, 600, 0.45, 0.6)]))
    # light bursting up from the sun (light only; God is never shown as a person)
    rays = ''.join(f'<polygon points="{SX},{SY} {SX+600*math.cos(math.radians(t-4)):.0f},{SY-1400*math.sin(math.radians(t-4)):.0f} {SX+600*math.cos(math.radians(t+4)):.0f},{SY-1400*math.sin(math.radians(t+4)):.0f}" fill="url(#shRay)"/>'
                   for t in range(18, 170, 16))
    a(f'<g opacity="0.5" style="mix-blend-mode:screen">{rays}</g>')
    a(sun(SX, SY, k=1.5))
    # clouds at the dawn line
    a('<g filter="url(#pieceSoft)">'
      '<path fill="#FFE9DA" d="M60,880 C54,850 84,832 110,842 C120,810 168,804 186,832 C208,816 248,826 250,858 C276,860 288,882 278,900 L70,900 C58,896 54,888 60,880 Z"/>'
      '<path fill="#FFF1E2" d="M820,840 C814,810 844,792 870,802 C880,770 928,764 946,792 C968,776 1008,786 1010,818 C1036,820 1048,842 1038,860 L830,860 C818,856 814,848 820,840 Z"/></g>')
    # paper world below
    a('<g filter="url(#paperFar)"><path fill="url(#shFar)" d="M-20,1250 C100,1220 220,1226 320,1262 C400,1300 470,1340 540,1344 C620,1342 690,1296 770,1258 C860,1222 980,1214 1100,1236 L1100,1940 L-20,1940 Z"/></g>')
    a('<g filter="url(#paperMid)"><path fill="url(#shMid)" d="M-20,1360 C160,1336 300,1350 420,1380 C500,1398 580,1400 660,1386 C800,1362 920,1338 1100,1330 L1100,1940 L-20,1940 Z"/></g>')
    a('<g filter="url(#paperNear)"><path fill="url(#shBank)" d="M-20,1500 C200,1460 420,1462 600,1478 C780,1494 940,1470 1100,1456 L1100,1940 L-20,1940 Z"/></g>')
    a(tree(900, 1470, 0.78))
    a('<g fill="#24401C" opacity="0.28" filter="url(#blur6)"><ellipse cx="220" cy="1478" rx="76" ry="11"/><ellipse cx="470" cy="1506" rx="66" ry="10"/></g>')
    a(lion("sh-lion", 220, 1410, 0.72))
    a(lamb("sh-lamb", 470, 1450, 0.68, face_left=False))
    a(f'<g {P}>' + daisy(110, 1600, 1.0, "#FFF7EC") + daisy(380, 1620, 0.9, "#F7A9B8") + daisy(680, 1580, 1.0, "#FFF7EC")
      + daisy(820, 1640, 0.9, "#F7A9B8") + daisy(1000, 1590, 0.9, "#FFF7EC") + daisy(560, 1680, 0.85, "#F7A9B8")
      + daisy(240, 1720, 1.1, "#F7A9B8") + daisy(940, 1740, 1.1, "#FFF7EC") + '</g>')
    grass = ''.join(f'<path d="M{x},{y} Q{x-2},{y-50} {x-14},{y-84} Q{x+14},{y-40} {x+30},{y} Z"/><path d="M{x+22},{y} Q{x+27},{y-70} {x+30},{y-112} Q{x+41},{y-52} {x+52},{y} Z"/><path d="M{x+46},{y} Q{x+59},{y-46} {x+80},{y-78} Q{x+72},{y-36} {x+76},{y} Z"/>'
                    for x, y in [(30, 1920), (420, 1910), (760, 1916), (990, 1920)])
    a(f'<g {P} fill="#4E8A3E">{grass}</g>')
    a(f'<rect width="{SW}" height="{SH}" fill="url(#shVignette)"/>')
    a(f'<rect x="0" y="250" width="{SW}" height="520" fill="url(#shTitleGlow)"/>')

    if bare:
        # Short 1 end-card background: the same world without Pip and lettering (Remotion adds them, animated)
        return page(SW, SH, "Pip's Bible Stories - Short 1 card background", "\n".join(o))

    # Pip: big, amazed, wings up, hovering over the new world. Off to the LEFT of the sun and its rays' hub
    # (SX, SY): the rays must never frame Pip's head like a halo (Pip is never a symbol of God). Same spot as
    # Short 2's finale (x 300). Short 1's first frame matches: PIP_HOME in bible-stories/src/ep01/Short.tsx.
    a(pip("pip-sh", 300, 1120, 2.2, view="front", expr="amazed",
          extra_expr=dict(blush=0.8, look=(0, -1)),
          wings={"L": 78, "R": 78}, wing_len=1.05, feet_mode="tuck", scarf_flutter=0))

    # hook + ribbon
    o.extend(short_hook_parts())

    if check:
        x0, y0, x1, y1 = SHORT_SAFE
        a(f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="none" stroke="#E0177A" stroke-width="6" stroke-dasharray="26 14"/>')
        a(f'<text x="{x0+10}" y="{y0-14}" font-family="{FONT}" font-size="30" fill="#E0177A">SAFE ZONE x60-1020, y250-1500</text>')
    return page(SW, SH, "Pip's Bible Stories - Shorts cover: Ep01 In the Beginning", "\n".join(o))


# =============================================================================
# SHORT 1 OVERLAYS (transparent 1080x1920 PNGs used by the Remotion Ep01Short)
#   short-hook   : the cover's ribbon + hook lettering, same positions as the cover
#   short-brand  : "Pip's / Bible Stories" cut-paper lettering for the end card
#   short-card-bg: the cover's world without Pip or lettering
# =============================================================================
SHORT_DEFS = f"""<defs>
  <linearGradient id="shRibbon" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#C24C42"/><stop offset="1" stop-color="#A83B34"/>
  </linearGradient>
  {FILTERS}
{LETTER_FILTERS}
</defs>"""


def build_short_hook():
    return page(1080, 1920, "Pip's Bible Stories - Short 1 hook overlay",
                "\n".join([SHORT_DEFS] + short_hook_parts()), transparent=True)


def build_short_brand():
    o = [SHORT_DEFS]
    o.append(cut_text("sb-pips", 540, 560, "Pip’s", 190, ["#B5413A", "#C24C42", "#A9392F", "#B5413A", "#C24C42"],
                      rot=[-5, 3, -2, 4, -3], dy=[0, -4, 6, -6, 8], ls=2, border=0.18))
    o.append(cut_text("sb-bible", 540, 716, "Bible Stories", 120,
                      ["#7A4A2C", "#8A5636", "#6E4029", "#84502F", "#7A4A2C", "#000", "#6E4029", "#8A5636", "#7A4A2C", "#84502F", "#6E4029", "#8A5636", "#7A4A2C"],
                      rot=[-3, 2, -2, 3, -1, 0, 3, -2, 2, -3, 2, -2, 3], dy=[0, -3, 4, -4, 3, 0, -3, 4, -4, 3, -3, 4, -3], ls=3, border=0.2))
    tag = "Gentle Bible stories for kids"
    o.append(f'<g id="sb-tagline"><g filter="url(#paperBack)"><path d="M150,770 L930,770 L906,800 L930,830 L150,830 L174,800 Z" fill="url(#shRibbon)"/></g>'
             f'<text x="540" y="814" font-family="{FONT}" font-size="40" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="2" filter="url(#letter)">{tag}</text></g>')
    return page(1080, 1920, "Pip's Bible Stories - Short 1 brand lettering", "\n".join(o), transparent=True)


# Shorts 2 and 3 hooks: same ribbon + two-line cut-paper hook as Short 1, new words.
SUN_INK = ["#C8582E", "#B9791C", "#D9822B", "#B5413A"]


def short_hook_page(title, l1, s1, f1, l2, s2, f2, y1=500, y2=660):
    tag = "Pip’s Bible Stories"
    r1 = [(-4, 3, -3, 4, -2, 3)[i % 6] for i in range(len(l1))]
    d1 = [(0, -4, 4, -3, 4, -4)[i % 6] for i in range(len(l1))]
    r2 = [(-4, 3, -3, 4, -2, 3, -4, 2)[i % 8] for i in range(len(l2))]
    d2 = [(0, -4, 5, -5, 4, -3, 5, -4)[i % 8] for i in range(len(l2))]
    parts = [
        f'<g id="sh-ribbon"><g filter="url(#paperBack)"><path d="M300,286 L780,286 L756,316 L780,346 L300,346 L324,316 Z" fill="url(#shRibbon)"/></g>'
        f'<text x="540" y="330" font-family="{FONT}" font-size="40" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="2" filter="url(#letter)">{tag}</text></g>',
        cut_text("sh-hook-1", 540, y1, l1, s1, f1, rot=r1, dy=d1, ls=2, border=0.2),
        cut_text("sh-hook-2", 540, y2, l2, s2, f2, rot=r2, dy=d2, ls=1, border=0.18),
    ]
    return page(1080, 1920, title, "\n".join([SHORT_DEFS] + parts), transparent=True)


def build_short2_hook():
    # "LIGHT BEFORE / THE SUN?" (Pip Asks). Brown first line, warm sun-coloured second line.
    return short_hook_page("Pip's Bible Stories - Short 2 hook overlay",
                           "LIGHT BEFORE", 104, ["#7A4A2C", "#8A5636", "#6E4029", "#84502F"],
                           "THE SUN?", 136, SUN_INK, y1=460, y2=610)


def build_short3_hook():
    # "SAY IT / WITH ME!" (Memory Verse). Brown first line, the Creation colours second line.
    return short_hook_page("Pip's Bible Stories - Short 3 hook overlay",
                           "SAY IT", 132, ["#7A4A2C", "#8A5636", "#6E4029", "#84502F"],
                           "WITH ME!", 124, CREATION_INK, y1=470, y2=612)


# =============================================================================
# EP01 THUMBNAIL 1280x720 -- "WHO MADE EVERYTHING?"
# The finished world (the sun is fine here: this is after Day 4). God only as light; no people.
# Hook on the left (legible at 320x180), big amazed Pip on the right in front of the sun bursting light.
# =============================================================================
def build_thumb_ep01(check=False):
    TW, TH = 1280, 720
    SX, SY = 1095, 470                  # sun rising behind the hills, beside Pip
    o = []
    a = o.append
    a(f"""<defs>
  <linearGradient id="thSky" x1="0" y1="0" x2="{TW}" y2="{TH}" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#1F2A5C"/>
    <stop offset="0.3" stop-color="#4A4A8A"/>
    <stop offset="0.55" stop-color="#C98FA4"/>
    <stop offset="0.75" stop-color="#F8C596"/>
    <stop offset="1" stop-color="#FFE3AE"/>
  </linearGradient>
  <radialGradient id="thGlow" cx="{SX}" cy="{SY}" r="760" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#FFF9E2" stop-opacity="1"/>
    <stop offset="0.22" stop-color="#FFEDC2" stop-opacity="0.9"/>
    <stop offset="0.55" stop-color="#FFD99A" stop-opacity="0.35"/>
    <stop offset="1" stop-color="#FFD99A" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="thRay" x1="0" y1="1" x2="0" y2="0">
    <stop offset="0" stop-color="#FFFBE8" stop-opacity="0.65"/><stop offset="1" stop-color="#FFFBE8" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="thFar" x1="0" y1="470" x2="0" y2="600" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#C9D39C"/><stop offset="1" stop-color="#A9BD82"/>
  </linearGradient>
  <linearGradient id="thMid" x1="0" y1="540" x2="0" y2="680" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#A3C873"/><stop offset="1" stop-color="#7FAA57"/>
  </linearGradient>
  <linearGradient id="thBank" x1="0" y1="610" x2="0" y2="720" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#8FC05C"/><stop offset="1" stop-color="#5E9142"/>
  </linearGradient>
  <linearGradient id="shRibbon" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#C24C42"/><stop offset="1" stop-color="#A83B34"/>
  </linearGradient>
  <radialGradient id="thTextGlow" cx="350" cy="300" r="520" gradientUnits="userSpaceOnUse" gradientTransform="translate(350 300) scale(1 0.62) translate(-350 -300)">
    <stop offset="0" stop-color="#FFF8E4" stop-opacity="0.28"/><stop offset="1" stop-color="#FFF3D6" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="thVignette" cx="640" cy="360" r="820" gradientUnits="userSpaceOnUse">
    <stop offset="0.6" stop-color="#1A1430" stop-opacity="0"/><stop offset="1" stop-color="#1A1430" stop-opacity="0.4"/>
  </radialGradient>
  {FILTERS}
{LETTER_FILTERS}
  {DAISY}
</defs>""")
    a(f'<rect width="{TW}" height="{TH}" fill="url(#thSky)" filter="url(#paperSky)"/>')
    a(f'<rect width="{TW}" height="{TH}" fill="url(#thGlow)"/>')
    a(sparkles([(50, 50, 0.8, 0.9), (200, 34, 0.5, 0.75), (600, 40, 0.55, 0.7), (40, 470, 0.5, 0.6), (690, 140, 0.4, 0.55)]))
    # light bursting up from the sun
    rays = ''.join(f'<polygon points="{SX},{SY} {SX+900*math.cos(math.radians(t-3.5)):.0f},{SY-900*math.sin(math.radians(t-3.5)):.0f} {SX+900*math.cos(math.radians(t+3.5)):.0f},{SY-900*math.sin(math.radians(t+3.5)):.0f}" fill="url(#thRay)"/>'
                   for t in range(12, 175, 14))
    a(f'<g opacity="0.55" style="mix-blend-mode:screen">{rays}</g>')
    a(sun(SX, SY, k=0.95))
    # clouds
    a('<g filter="url(#pieceSoft)">'
      '<path fill="#FFF1E2" d="M1080,150 C1074,124 1100,108 1124,117 C1133,89 1176,84 1192,109 C1212,95 1248,104 1250,132 C1272,134 1283,154 1274,170 L1088,170 C1077,166 1074,159 1080,150 Z"/>'
      '<path fill="#FFE9DA" d="M650,250 C646,232 664,221 680,227 C686,208 715,205 726,222 C740,212 764,218 765,237 C780,238 788,252 782,263 L656,263 C648,260 646,256 650,250 Z" opacity="0.9"/></g>')
    # paper world
    a('<g filter="url(#paperFar)"><path fill="url(#thFar)" d="M-20,500 C120,470 280,478 420,500 C560,522 700,540 820,532 C900,526 940,512 1000,508 C1100,504 1200,486 1300,480 L1300,740 L-20,740 Z"/></g>')
    a('<g filter="url(#paperMid)"><path fill="url(#thMid)" d="M-20,580 C160,556 320,566 460,590 C580,610 700,606 820,590 C960,572 1120,566 1300,572 L1300,740 L-20,740 Z"/></g>')
    a('<g filter="url(#paperNear)"><path fill="url(#thBank)" d="M-20,650 C200,628 420,632 620,646 C820,660 1020,648 1300,636 L1300,740 L-20,740 Z"/></g>')
    a(tree(1282, 668, 0.47))
    a('<g fill="#24401C" opacity="0.28" filter="url(#blur6)"><ellipse cx="150" cy="652" rx="54" ry="8"/><ellipse cx="330" cy="668" rx="48" ry="7"/></g>')
    a(lion("th-lion", 150, 600, 0.5))
    a(lamb("th-lamb", 330, 628, 0.48, face_left=False))
    a(f'<g {P}>' + daisy(60, 690, 0.8, "#FFF7EC") + daisy(240, 700, 0.7, "#F7A9B8") + daisy(470, 682, 0.75, "#FFF7EC")
      + daisy(560, 706, 0.7, "#F7A9B8") + daisy(1100, 700, 0.7, "#FFF7EC") + daisy(1260, 690, 0.6, "#F7A9B8") + '</g>')
    grass = ''.join(f'<path d="M{x},{y} Q{x-1},{y-25} {x-7},{y-42} Q{x+7},{y-20} {x+15},{y} Z"/><path d="M{x+11},{y} Q{x+13},{y-35} {x+15},{y-56} Q{x+20},{y-26} {x+26},{y} Z"/><path d="M{x+23},{y} Q{x+29},{y-23} {x+40},{y-39} Q{x+36},{y-18} {x+38},{y} Z"/>'
                    for x, y in [(400, 724), (690, 724), (1150, 724)])
    a(f'<g {P} fill="#4E8A3E">{grass}</g>')
    a(f'<rect width="{TW}" height="{TH}" fill="url(#thVignette)"/>')
    a(f'<rect x="0" y="0" width="760" height="600" fill="url(#thTextGlow)"/>')

    # Pip: big and amazed, wings up, hovering in front of the sun burst
    a(pip("pip-th", 825, 575, 2.0, view="front", expr="amazed",
          extra_expr=dict(blush=0.8, look=(-2, -1)),
          wings={"L": 80, "R": 80}, wing_len=1.05, feet_mode="tuck", scarf_flutter=0, body_rot=-4))

    # ribbon + hook (left half; big enough to read at 320x180)
    tag = "Pip’s Bible Stories"
    a(f'<g id="th-ribbon"><g filter="url(#paperBack)"><path d="M150,70 L560,70 L538,98 L560,126 L150,126 L172,98 Z" fill="url(#shRibbon)"/></g>'
      f'<text x="355" y="110" font-family="{FONT}" font-size="36" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="2" filter="url(#letter)">{tag}</text></g>')
    a(cut_text("th-hook-1", 355, 262, "WHO", 150, ["#7A4A2C", "#8A5636", "#6E4029"],
               rot=[-4, 3, -3], dy=[0, -4, 4], ls=4, border=0.2))
    a(cut_text("th-hook-2", 355, 396, "MADE", 150, ["#84502F", "#7A4A2C", "#8A5636", "#6E4029"],
               rot=[3, -2, 4, -3], dy=[-3, 4, -4, 3], ls=4, border=0.2))
    a(cut_text("th-hook-3", 365, 520, "EVERYTHING?", 88, CREATION_INK + ["#B5413A", "#C8582E", "#B9791C", "#4F8A3A", "#B5413A"],
               rot=[-4, 3, -3, 4, -2, 3, -4, 2, -3, 3, 6], dy=[0, -4, 5, -5, 4, -3, 5, -4, 3, -3, 0], ls=1, border=0.18))
    if check:
        a('<rect x="1100" y="640" width="180" height="80" fill="#E0177A" opacity="0.3"/>')
    return page(TW, TH, "Pip's Bible Stories - Ep01 thumbnail: Who made everything?", "\n".join(o))


# =============================================================================
# EXPORTED PIECES (Ep02 on): the kit's PNGs from bible-stories/public/pieces, placed like <WorldPiece>.
# The page links them by a path relative to this folder, so render the HTML from here (file://).
# =============================================================================
PUBLIC_REL = "../../bible-stories/public"
PIECE_UNIT = 1.5                          # bible-stories/src/kit/pieces.ts UNIT
_PIECES = {}


def pieces_json():
    if not _PIECES:
        import json
        with open(os.path.join(HERE, PUBLIC_REL, "pieces", "pieces.json")) as f:
            _PIECES.update(json.load(f))
    return _PIECES


def world_piece(name, x=0.0, y=0.0, scale=1.0, flip=False, opacity=1.0, rotate=0.0):
    """One kit piece with its drawing ORIGIN at (x, y), in 1920x1080 stage px (same maths as
    bible-stories/src/kit/WorldPiece.tsx + Piece.tsx: PNG at half size x stageScale x scale, about its pivot)."""
    p = pieces_json()[name]
    ss = p.get("stageScale", 1.0)
    at = p.get("at") or [0.0, 0.0]
    f = -1 if flip else 1
    S = scale * ss
    pvx, pvy = x + at[0] * PIECE_UNIT * ss * scale * f, y + at[1] * PIECE_UNIT * ss * scale
    k = p["scale"]
    w, h, ox, oy = p["w"] / k, p["h"] / k, p["pivot"][0] / k, p["pivot"][1] / k
    g = f'<g transform="translate({pvx:.2f} {pvy:.2f}) rotate({rotate}) scale({S * f:.4f} {S:.4f})" opacity="{opacity}">'
    sh = p.get("shadow")
    if sh:   # the baked shadow falls the same way on screen whatever the flip
        g += (f'<image href="{PUBLIC_REL}/{sh["file"]}" x="{-ox + f * sh["dx"] / k:.2f}" y="{-oy + sh["dy"] / k:.2f}" '
              f'width="{w:.2f}" height="{h:.2f}"/>')
    g += f'<image href="{PUBLIC_REL}/{p["file"]}" x="{-ox:.2f}" y="{-oy:.2f}" width="{w:.2f}" height="{h:.2f}"/>'
    return g + '</g>'


def garden_tree(kind, x, y, scale, branch=False, flip=False):
    """A garden tree rig (Ep02DesignSheet Tree): trunk, canopy, optional tree-knowledge branch; origin = trunk base."""
    parts = [f"garden/{kind}-trunk", f"garden/{kind}-canopy"] + (["garden/tree-knowledge-branch"] if branch else [])
    return "".join(world_piece(n, x, y, scale, flip=flip) for n in parts)


# =============================================================================
# EP02 THUMBNAIL 1280x720 -- "THE FIRST GARDEN"
# The garden by day, built from the exported Ep02 pieces in stage px (x 2/3 -> 1280x720): the tree of the
# knowledge of good and evil (rosy fruit) with the soft serpent peeking from its low branch, the tree of
# life (gold fruit) behind on the right. Hook on the left (legible at 320x180); big curious Pip on the right,
# looking at the serpent. No glow or light source behind Pip (never haloed); no people, so no modesty issue.
# =============================================================================
GARDEN_INK = ["#3F7F3A", "#C8475C", "#B9791C", "#2E7F80", "#4F8A3A", "#C8475C"]


def build_thumb_ep02(check=False):
    TW, TH = 1280, 720
    K = TW / 1920                       # stage px -> thumbnail px
    KT = (1050, 860, 1.15)              # tree of knowledge: trunk base x, y, scale (stage px)
    o = []
    a = o.append
    a(f"""<defs>
  <linearGradient id="shRibbon" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#C24C42"/><stop offset="1" stop-color="#A83B34"/>
  </linearGradient>
  <radialGradient id="th2TextGlow" cx="330" cy="300" r="480" gradientUnits="userSpaceOnUse" gradientTransform="translate(330 300) scale(1 0.7) translate(-330 -300)">
    <stop offset="0" stop-color="#FFF8E4" stop-opacity="0.45"/><stop offset="1" stop-color="#FFF3D6" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="th2Vignette" cx="640" cy="360" r="820" gradientUnits="userSpaceOnUse">
    <stop offset="0.62" stop-color="#1A1430" stop-opacity="0"/><stop offset="1" stop-color="#1A1430" stop-opacity="0.32"/>
  </radialGradient>
  {FILTERS}
{LETTER_FILTERS}
</defs>""")
    # --- the garden, in stage px
    w = [world_piece("sky/day"), world_piece("sky/cloud-a"), world_piece("sky/cloud-b"),
         world_piece("land/mountains"), world_piece("land/hills-far"), world_piece("garden/ground"),
         world_piece("garden/river-four"),
         garden_tree("tree-life", 1700, 800, 1.0),
         garden_tree("tree-knowledge", KT[0], KT[1], KT[2], branch=True)]
    # serpent on the low branch: neck at tree + (230, -232) x tree scale (SERPENT_ON_BRANCH), facing right
    nx, ny = KT[0] + 230 * KT[2], KT[1] - 232 * KT[2]
    SS = 1.45                           # the serpent a little larger than the rig scale, so it reads at phone size
    w += [world_piece("serpent/coil-body", nx, ny, SS), world_piece("serpent/head", nx, ny, SS, rotate=-8)]
    # front plants along the bottom (the push-in below shows stage y up to ~935)
    w += [world_piece("plants/bush-b", 170, 950, 0.85), world_piece("plants/bush-a", 1640, 955, 1.1),
          world_piece("plants/flower-white", 420, 925), world_piece("plants/flower-pink", 480, 940),
          world_piece("plants/flower-yellow", 1240, 930), world_piece("plants/flower-white", 1300, 945),
          world_piece("plants/grass-2", 600, 950), world_piece("plants/grass-1", 1880, 950)]
    # a gentle push-in on the garden (zoom Z about stage point ZA): bigger trees and serpent, less river
    Z, ZA = 1.18, (1100, 120)
    a(f'<g transform="scale({K:.6f}) translate({ZA[0]} {ZA[1]}) scale({Z}) translate({-ZA[0]} {-ZA[1]})">' + "".join(w) + '</g>')
    a(f'<rect width="{TW}" height="{TH}" fill="url(#th2Vignette)"/>')
    a(f'<rect x="0" y="0" width="700" height="620" fill="url(#th2TextGlow)"/>')

    # Pip: big and curious, on the right, turned toward the serpent (beside it, nothing glowing behind him)
    a(pip("pip-th2", 1150, 590, 2.0, view="q34", expr="curious", flip=True,
          extra_expr=dict(blush=0.8, look=(-3, 1)), wings={"L": 30, "R": 40}, feet_mode="tuck", scarf_flutter=0, body_rot=4))

    # ribbon + hook (left half; big enough to read at 320x180)
    tag = "Pip’s Bible Stories"
    a(f'<g id="th2-ribbon"><g filter="url(#paperBack)"><path d="M130,70 L540,70 L518,98 L540,126 L130,126 L152,98 Z" fill="url(#shRibbon)"/></g>'
      f'<text x="335" y="110" font-family="{FONT}" font-size="36" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="2" filter="url(#letter)">{tag}</text></g>')
    a(cut_text("th2-hook-1", 335, 258, "THE FIRST", 104, ["#7A4A2C", "#8A5636", "#6E4029", "#000", "#84502F", "#7A4A2C", "#8A5636", "#6E4029", "#84502F"],
               rot=[-4, 3, -3, 0, 3, -2, 4, -3, 2], dy=[0, -4, 4, 0, -3, 4, -4, 3, -2], ls=2, border=0.2))
    a(cut_text("th2-hook-2", 335, 420, "GARDEN", 146, GARDEN_INK,
               rot=[-4, 3, -3, 4, -2, 3], dy=[0, -4, 5, -5, 4, -3], ls=2, border=0.18))
    if check:   # the duration badge corner
        a('<rect x="1100" y="640" width="180" height="80" fill="#E0177A" opacity="0.3"/>')
    return page(TW, TH, "Pip's Bible Stories - Ep02 thumbnail: The first garden", "\n".join(o))


# =============================================================================
# EP02 SHORTS 1080x1920 -- "What Was the First Garden Like?"
# Short 1 cover = Short 1's first frame: the cover world (bare=True -> public/short/ep02-short1-card-bg.png, drawn
# by Remotion's Ep02Short under its own Pip) + Pip at (300, 1120) + the hook lettering (public/short/ep02-short1-hook.png).
# The world is the garden by day, built from the exported kit pieces (stage px, re-framed for vertical like the
# Remotion Reframed: x 1.7 about stage x 960). No light source or glow anywhere near Pip (never haloed); no people,
# no serpent. Safe zone x 60-1020, y 250-1500: hook text and Pip's face inside.
# Shorts 2 and 3 hooks (ep02-short{2,3}-hook.png): same ribbon + cut-paper hook as Ep01's, new words; their covers
# are frame 0 of Ep02Short2 / Ep02Short3 with {"cover": true} (scripts/render_covers.sh ep02).
# The end-card lettering ("Pip's / Bible Stories") is the channel's, shared: public/short/ep01-short1-brand.png.
# =============================================================================
EP02_SKY_K = 1.9                          # the sky layer, scaled to fill the frame
EP02_LAND = (-1092, 97, 1.7)              # stage px -> vertical px: translate(x, y) scale(k); stage horizon y 690 -> 1270


def ep02_short_world():
    o = []
    a = o.append
    sk = EP02_SKY_K
    a(f'<g transform="translate({540 - 960 * sk:.1f} 0) scale({sk})">' + world_piece("sky/day") + '</g>')
    tx, ty, k = EP02_LAND
    w = [world_piece("sky/cloud-a", 520, 40), world_piece("sky/cloud-d", 160, 120),
         world_piece("land/mountains"), world_piece("land/hills-far"), world_piece("garden/ground"),
         world_piece("garden/river-four"),
         garden_tree("fruit-tree-b", 700, 725, 0.34), garden_tree("fruit-tree-a", 1250, 728, 0.36),
         garden_tree("tree-knowledge", 760, 760, 0.45, branch=True),
         garden_tree("tree-life", 1190, 905, 0.6)]
    w += [world_piece("plants/bush-b", 690, 1050, 0.7), world_piece("plants/bush-a", 1230, 1065, 0.8),
          world_piece("plants/flower-white", 800, 1000), world_piece("plants/flower-pink", 845, 1020),
          world_piece("plants/flower-yellow", 1100, 1010), world_piece("plants/flower-pink", 1160, 1035),
          world_piece("plants/flower-white", 960, 1060), world_piece("plants/grass-2", 650, 1085),
          world_piece("plants/grass-1", 1290, 1085)]
    a(f'<g transform="translate({tx} {ty}) scale({k})">' + "".join(w) + '</g>')
    # a lamb and a rabbit on the banks (Ep01's animal rigs; origin = ground point), in vertical px
    a(f'<g transform="translate(370 1462) scale(0.85)">' + "".join(world_piece(n) for n in
      ("animals/lamb-legs", "animals/lamb-body", "animals/lamb-head")) + '</g>')
    a(f'<g transform="translate(690 1795) scale(1.0)">' + "".join(world_piece(n, flip=True) for n in
      ("animals/rabbit-ears", "animals/rabbit-body", "animals/rabbit-head")) + '</g>')
    a('<rect width="1080" height="1920" fill="url(#sh2Vignette)"/>')
    a('<rect x="0" y="230" width="1080" height="640" fill="url(#sh2TitleGlow)"/>')
    return o


SH2_DEFS = f"""<defs>
  <linearGradient id="shRibbon" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#C24C42"/><stop offset="1" stop-color="#A83B34"/>
  </linearGradient>
  <radialGradient id="sh2TitleGlow" cx="540" cy="540" r="620" gradientUnits="userSpaceOnUse" gradientTransform="translate(540 540) scale(1 0.55) translate(-540 -540)">
    <stop offset="0" stop-color="#FFF8E4" stop-opacity="0.5"/><stop offset="1" stop-color="#FFF3D6" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="sh2Vignette" cx="540" cy="960" r="1150" gradientUnits="userSpaceOnUse">
    <stop offset="0.62" stop-color="#1A1430" stop-opacity="0"/><stop offset="1" stop-color="#1A1430" stop-opacity="0.3"/>
  </radialGradient>
  {FILTERS}
{LETTER_FILTERS}
</defs>"""


def _wobble(n, rots=(-4, 3, -3, 4, -2, 3, -4, 2), dys=(0, -4, 5, -5, 4, -3, 5, -4)):
    return [rots[i % len(rots)] for i in range(n)], [dys[i % len(dys)] for i in range(n)]


def short_hook_parts_ep02():
    """The Ep02 Short 1 hook: ribbon + "WHAT WAS THE / FIRST GARDEN / LIKE?" (the Short 1 title), shared by the
    cover and the Short's overlay."""
    tag = "Pip’s Bible Stories"
    brown = ["#7A4A2C", "#8A5636", "#6E4029", "#84502F"]
    lines = [("WHAT WAS THE", 470, 106, brown, 2), ("FIRST GARDEN", 612, 112, GARDEN_INK, 1), ("LIKE?", 770, 150, brown, 3)]
    o = [f'<g id="sh-ribbon"><g filter="url(#paperBack)"><path d="M300,286 L780,286 L756,316 L780,346 L300,346 L324,316 Z" fill="url(#shRibbon)"/></g>'
         f'<text x="540" y="330" font-family="{FONT}" font-size="40" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="2" filter="url(#letter)">{tag}</text></g>']
    for i, (t, y, size, ink, ls) in enumerate(lines):
        r, d = _wobble(len(t))
        o.append(cut_text(f"sh2-hook-{i + 1}", 540, y, t, size, ink, rot=r, dy=d, ls=ls, border=0.19))
    return o


def build_short_ep02(check=False, bare=False):
    o = [SH2_DEFS] + ep02_short_world()
    if bare:
        return page(1080, 1920, "Pip's Bible Stories - Ep02 Short 1 card background", "\n".join(o))
    # Pip: big, amazed, wings up, at the left over the garden (same spot as Ep01's cover; nothing glowing behind
    # him). Short 1's first frame matches: PIP_HOME in bible-stories/src/ep02/Short.tsx.
    o.append(pip("pip-sh2", 300, 1120, 2.2, view="front", expr="amazed",
                 extra_expr=dict(blush=0.8, look=(0, -1)),
                 wings={"L": 78, "R": 78}, wing_len=1.05, feet_mode="tuck", scarf_flutter=0))
    o.extend(short_hook_parts_ep02())
    if check:
        x0, y0, x1, y1 = SHORT_SAFE
        o.append(f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="none" stroke="#E0177A" stroke-width="6" stroke-dasharray="26 14"/>')
        o.append(f'<text x="{x0+10}" y="{y0-14}" font-family="{FONT}" font-size="30" fill="#E0177A">SAFE ZONE x60-1020, y250-1500</text>')
    return page(1080, 1920, "Pip's Bible Stories - Shorts cover: Ep02 The Very First Garden", "\n".join(o))


def build_short1_hook_ep02():
    return page(1080, 1920, "Pip's Bible Stories - Ep02 Short 1 hook overlay",
                "\n".join([SH2_DEFS] + short_hook_parts_ep02()), transparent=True)


def build_short2_hook_ep02():
    # "DID GOD STOP / LOVING THEM?" (Pip Asks). Brown first line, garden colours second line.
    return short_hook_page("Pip's Bible Stories - Ep02 Short 2 hook overlay",
                           "DID GOD STOP", 108, ["#7A4A2C", "#8A5636", "#6E4029", "#84502F"],
                           "LOVING THEM?", 108, GARDEN_INK, y1=470, y2=612)


def build_short3_hook_ep02():
    # "SAY IT / WITH ME!" (Memory Verse). Brown first line, garden colours second line.
    return short_hook_page("Pip's Bible Stories - Ep02 Short 3 hook overlay",
                           "SAY IT", 132, ["#7A4A2C", "#8A5636", "#6E4029", "#84502F"],
                           "WITH ME!", 124, GARDEN_INK, y1=470, y2=612)


# =============================================================================
# KIT RIGS IN SVG (Ep03 on): exact ports of bible-stories/src/kit/{Piece,transform}.tsx, Person.tsx and the Ark rig in
# src/sheets/Ep03DesignSheet.tsx, so a thumbnail can show the Person-kit figures and the ark build stages.
# kit_piece = <Piece> (pivot at x, y; rotate/scale about it; baked shadow offset kept screen-fixed like screenFixedOffset).
# =============================================================================
_LIN_ID = (1.0, 0.0, 0.0, 1.0)


def _lin_mul(m, n):
    a, b, c, d = m
    e, f, g, h = n
    return (a * e + c * f, b * e + d * f, a * g + c * h, b * g + d * h)


def _lin_rs(deg, sx, sy):
    r = math.radians(deg)
    cs, sn = math.cos(r), math.sin(r)
    return _lin_mul((cs, sn, -sn, cs), (sx, 0.0, 0.0, sy))


def _screen_fixed(m, v):
    a, b, c, d = m
    det = a * d - b * c
    if abs(det) < 1e-9:
        return 0.0, 0.0
    k = math.sqrt(abs(det))
    x, y = v[0] * k, v[1] * k
    return (d * x - c * y) / det, (-b * x + a * y) / det


def kit_piece(name, x, y, m=_LIN_ID, rotate=0.0, scale=1.0, flip=False, opacity=1.0):
    """<Piece name x y rotate scale flipX opacity/> inside a parent whose linear transform is m."""
    p = pieces_json()[name]
    if p.get("hidden"):
        return ""
    k = p["scale"]
    w, h, px, py = p["w"] / k, p["h"] / k, p["pivot"][0] / k, p["pivot"][1] / k
    sx, sy = scale * (-1 if flip else 1), scale
    mm = _lin_mul(m, _lin_rs(rotate, sx, sy))
    op = f' opacity="{opacity:.3f}"' if opacity != 1 else ""
    g = f'<g transform="translate({x:.2f} {y:.2f}) rotate({rotate:.3f}) scale({sx:.4f} {sy:.4f})"{op}>'
    sh = p.get("shadow")
    if sh:
        ox, oy = _screen_fixed(mm, (sh["dx"] / k, sh["dy"] / k))
        g += (f'<image href="{PUBLIC_REL}/{sh["file"]}" x="{ox - px:.2f}" y="{oy - py:.2f}" '
              f'width="{w:.2f}" height="{h:.2f}"/>')
    g += f'<image href="{PUBLIC_REL}/{p["file"]}" x="{-px:.2f}" y="{-py:.2f}" width="{w:.2f}" height="{h:.2f}"/>'
    return g + '</g>'


def _frame(x, y, m, rotate=0.0, scale=1.0, flip=False, opacity=None):
    """<Frame>: returns (opening tag, child linear transform); close with </g>."""
    sx = scale * (-1 if flip else 1)
    op = f' opacity="{opacity}"' if opacity is not None else ""
    return (f'<g transform="translate({x:.2f} {y:.2f}) rotate({rotate:.3f}) scale({sx:.4f} {scale:.4f})"{op}>',
            _lin_mul(m, _lin_rs(rotate, sx, scale)))


# Person.tsx constants (Noah-sheet rig)
CAST_HEAD_PIVOT = (0, -186)
CAST_LU, CAST_LF, CAST_GRIP_Y = 36, 36, 17.5
CAST_SHOULDERS = {"front": {"L": (-38, -158), "R": (38, -158)}, "3q": {"L": (-31, -158), "R": (44, -160)}}
CAST_EXPR = {
    "calm": dict(eyes="bead", browDy=0, browIn=4, mouth="soft", blush=0.5, tilt=0),
    "happy": dict(eyes="happy", browDy=-3, browIn=-2, mouth="smile", blush=0.7, tilt=-3),
    "awe": dict(eyes="wide", browDy=-7, browIn=4, mouth="o", blush=0.6, tilt=0),
    "talk": dict(eyes="bead", browDy=-2, browIn=2, mouth="talk", blush=0.55, tilt=0),
    # sp01 (Person.tsx CAST_EXPR): Mary with the baby, the shepherds' first moment, sleepy / peaceful
    "startled": dict(eyes="wide", browDy=-10, browIn=8, mouth="o", blush=0.4, tilt=-3),
    "tender": dict(eyes="half", browDy=0, browIn=6, mouth="soft", blush=0.7, tilt=6),
    "peaceful": dict(eyes="closed", browDy=1, browIn=2, mouth="smile", blush=0.6, tilt=4),
    "sleepy": dict(eyes="closed", browDy=2, browIn=0, mouth="soft", blush=0.5, tilt=6),
}
CAST_REST_L = dict(shoulder=7, elbow=-9, hand="rest")
CAST_REST_R = dict(shoulder=-7, elbow=9, hand="rest")
# sp01 kneel pose (Person.tsx CAST_KNEEL_DY, LAP_L / LAP_R): body-kneel, no feet, everything above it 68 units lower
CAST_KNEEL_DY = 68
CAST_LAP_L = dict(shoulder=-12, elbow=-70, hand="rest")
CAST_LAP_R = dict(shoulder=12, elbow=70, hand="rest")
CAST_FAMILY = {"noah", "noah-wife", "shem", "ham", "japheth", "shem-wife", "ham-wife", "japheth-wife"}
# 3q far arm: Person.tsx wraps it in CSS filter brightness(0.85)
FAR_ARM_FILTER = ('<filter id="kitFarArm" color-interpolation-filters="sRGB"><feComponentTransfer>'
                  '<feFuncR type="linear" slope="0.85"/><feFuncG type="linear" slope="0.85"/><feFuncB type="linear" slope="0.85"/>'
                  '</feComponentTransfer></filter>')


def person(who, x, y, scale, view, expr, armL=None, armR=None, headTilt=None, flip=False, held=None, pose="stand"):
    """<Person> (pose "stand" or "kneel"), in the parent's px. held = (piece name, tilt deg) in the first grip hand."""
    U = PIECE_UNIT
    E = CAST_EXPR[expr]
    tilt = E["tilt"] if headTilt is None else headTilt
    grp = "family" if who in CAST_FAMILY else "cast"
    pre = f"{grp}/{who}-{view}"
    H = CAST_HEAD_PIVOT
    kneel = pose == "kneel"
    dy = CAST_KNEEL_DY if kneel else 0
    aL, aR = armL or (CAST_LAP_L if kneel else CAST_REST_L), armR or (CAST_LAP_R if kneel else CAST_REST_R)
    grip = ("L" if aL["hand"] == "grip" else "R" if aR["hand"] == "grip" else None) if held else None
    pj = pieces_json()
    o, m0 = _frame(x, y, _LIN_ID, scale=scale, flip=flip)

    def head(part, mh, opacity=1.0, rotate=0.0, ddy=0.0):
        n = f"{pre}-{part}"
        if n not in pj:
            return ""
        ax, ay = (0.0, 0.0) if pj[n].get("hidden") else pj[n]["at"]
        return kit_piece(n, (ax - H[0]) * U, (ay - H[1] + ddy) * U, mh, rotate=rotate, opacity=opacity)

    def head_frame(parts):
        t, mh = _frame(H[0] * U, (H[1] + dy) * U, m0, rotate=tilt)
        return t + "".join(f(mh) for f in parts) + "</g>"

    def arm(side, a):
        sx, sy = CAST_SHOULDERS[view][side]
        wrist = a.get("wrist", 0)
        total = a["shoulder"] + a["elbow"] + wrist
        back = f"{grp}/{who}-hand-{a['hand']}-back-{side}"
        t1, m1 = _frame(sx * U, (sy + dy) * U, m0, rotate=a["shoulder"])
        s = t1 + kit_piece(f"{grp}/{who}-upper", 0, 0, m1)
        t2, m2 = _frame(0, CAST_LU * U, m1, rotate=a["elbow"])
        t3, m3 = _frame(0, CAST_LF * U, m2, rotate=wrist)
        s += t2 + t3 + (kit_piece(back, 0, 0, m3) if back in pj else "")
        if held and grip == side:
            t4, m4 = _frame(0, CAST_GRIP_Y * U, m3, rotate=held[1] - total)
            s += t4 + kit_piece(held[0], 0, 0, m4) + "</g>"
        s += kit_piece(f"{grp}/{who}-hand-{a['hand']}-{side}", 0, 0, m3) + "</g>"
        s += kit_piece(f"{grp}/{who}-forearm", 0, 0, m2) + "</g></g>"
        return s

    o += head_frame([lambda mh: head("back", mh)])
    if view == "3q":
        o += f'<g filter="url(#kitFarArm)">{arm("R", aR)}</g>'
    if not kneel:
        o += kit_piece(f"{pre}-feet", 0, 0, m0)
    o += kit_piece(f"{grp}/{who}-neck", 0, (-178 + dy) * U, m0)
    o += kit_piece(f"{pre}-body" + ("-kneel" if kneel else ""), 0, 0, m0)
    o += arm("L", aL)
    if view == "front":
        o += arm("R", aR)
    o += head_frame([
        lambda mh: head("head", mh),
        lambda mh: head("blush", mh, opacity=E["blush"]),
        lambda mh: head(f"eyes-{E['eyes']}", mh),
        lambda mh: head("brow-L", mh, rotate=-E["browIn"], ddy=E["browDy"]),
        lambda mh: head("brow-R", mh, rotate=E["browIn"], ddy=E["browDy"]),
        lambda mh: head("beard", mh),
        lambda mh: head("nose", mh),
        lambda mh: head(f"mouth-{E['mouth']}", mh),
        lambda mh: head("hair", mh),
        lambda mh: head("covering", mh),
    ])
    return o + "</g>"


def ark_rig(x, y, scale, stage, pitch=0.0, door_open=None):
    """The Ep03 ark rig in build stages (Ep03DesignSheet Ark): 1 frame, 2 half hull, 3 full hull, 4 + cabin and roof,
    5 finished (door open + ramp). Every part shares the origin = ground under the middle of the keel."""
    op = (stage == 5) if door_open is None else door_open
    n = ["ark/shadow", "ark/blocks"] + (["ark/cabin", "ark/roof"] if stage >= 4 else []) + ["ark/ribs"]
    n += (["ark/planks-low"] if stage >= 2 else []) + (["ark/planks-high"] if stage >= 3 else [])
    s = "".join(world_piece(p, x, y, scale) for p in n)
    if stage >= 3 and pitch > 0:
        s += world_piece("ark/pitch-coat", x, y, scale, opacity=pitch)
    if stage >= 3:
        s += world_piece("ark/door-open" if op else "ark/door-closed", x, y, scale)
    if stage >= 5 or (op and stage >= 3):
        s += world_piece("ark/ramp", x, y, scale)
    return s


# =============================================================================
# EP03 THUMBNAIL 1280x720 -- "NOAH'S BIG BOAT"
# Dry green hills under a clear sky (no clouds, rain or water): the big friendly ark under construction (ribs and the
# lower planks up, a ladder, planks waiting), Noah hammering at it (Person kit, hammer pose from Ep03DesignSheet), and
# big curious Pip beside it on the plank stack. No light source or glow anywhere (Pip never haloed); Noah fully clothed.
# Hook on the left (legible at 320x180). Built from the exported Ep03 pieces in stage px (x 2/3 -> 1280x720).
# =============================================================================
ARK_INK = ["#B5413A", "#B9791C", "#2E7F80", "#000", "#4F8A3A", "#C8582E", "#2E7F80", "#B5413A"]


def build_thumb_ep03(check=False):
    TW, TH = 1280, 720
    K = TW / 1920
    o = []
    a = o.append
    a(f"""<defs>
  <linearGradient id="shRibbon" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#C24C42"/><stop offset="1" stop-color="#A83B34"/>
  </linearGradient>
  <radialGradient id="th3TextGlow" cx="330" cy="290" r="480" gradientUnits="userSpaceOnUse" gradientTransform="translate(330 290) scale(1 0.7) translate(-330 -290)">
    <stop offset="0" stop-color="#FFF8E4" stop-opacity="0.45"/><stop offset="1" stop-color="#FFF3D6" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="th3Vignette" cx="640" cy="360" r="820" gradientUnits="userSpaceOnUse">
    <stop offset="0.62" stop-color="#1A1430" stop-opacity="0"/><stop offset="1" stop-color="#1A1430" stop-opacity="0.3"/>
  </radialGradient>
  {FAR_ARM_FILTER}
  {FILTERS}
{LETTER_FILTERS}
</defs>""")
    AX, AY, AS = 1290, 900, 1.08       # the ark: keel origin (stage px) and scale
    w = [world_piece("sky/day"), world_piece("dryland/hills-far"), world_piece("dryland/field"),
         world_piece("dryland/cypress-a", 1890, 800, 0.85), world_piece("dryland/cypress-b", 1810, 812, 0.75),
         ark_rig(AX, AY, AS, 3),
         world_piece("ark/ladder", AX + 160, AY + 12, 0.95, rotate=10),
         world_piece("dryland/stump", 120, 940, 0.9), world_piece("dryland/log-pile", 300, 1035, 1.05),
         world_piece("ark/plank", 1260, 1040, 0.85, rotate=4),
         world_piece("ark/plank-stack", 1680, 1030, 1.05),
         world_piece("ark/saw", 760, 1045, 0.75, rotate=-6),
         world_piece("ark/pitch-pot", 1440, 1050, 0.7)]
    # Noah hammering (Ep03DesignSheet HAMMER_UP; 3q facing viewer-right, toward the ark)
    w.append(person("noah", 1050, 1062, 1.18, "3q", "happy",
                    armR=dict(shoulder=-125, elbow=-25, hand="grip"), held=("family/hammer", 20)))
    Z, ZA = 1.0, (1100, 120)
    a(f'<g transform="scale({K:.6f}) translate({ZA[0]} {ZA[1]}) scale({Z}) translate({-ZA[0]} {-ZA[1]})">' + "".join(w) + '</g>')
    a(f'<rect width="{TW}" height="{TH}" fill="url(#th3Vignette)"/>')
    a(f'<rect x="0" y="0" width="700" height="560" fill="url(#th3TextGlow)"/>')

    # Pip: big and curious, on the plank stack, turned toward Noah and the ark (nothing glowing behind him)
    a(pip("pip-th3", 1130, 582, 1.7, view="q34", expr="curious", flip=True,
          extra_expr=dict(blush=0.8, look=(-3, 0)), wings={"L": 30, "R": 40}, feet_mode="tuck", scarf_flutter=0, body_rot=4))

    tag = "Pip’s Bible Stories"
    a(f'<g id="th3-ribbon"><g filter="url(#paperBack)"><path d="M130,70 L540,70 L518,98 L540,126 L130,126 L152,98 Z" fill="url(#shRibbon)"/></g>'
      f'<text x="335" y="110" font-family="{FONT}" font-size="36" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="2" filter="url(#letter)">{tag}</text></g>')
    a(cut_text("th3-hook-1", 335, 262, "NOAH" + chr(39) + "S", 130, ["#7A4A2C", "#8A5636", "#6E4029", "#84502F", "#7A4A2C", "#8A5636"],
               rot=[-4, 3, -3, 4, 0, -2], dy=[0, -4, 4, -3, 0, 3], ls=3, border=0.2))
    a(cut_text("th3-hook-2", 335, 420, "BIG BOAT", 128, ARK_INK,
               rot=[-4, 3, -3, 0, 4, -2, 3, -4], dy=[0, -4, 5, 0, -5, 4, -3, 5], ls=2, border=0.18))
    if check:   # the duration badge corner
        a('<rect x="1100" y="640" width="180" height="80" fill="#E0177A" opacity="0.3"/>')
    return page(TW, TH, "Pip's Bible Stories - Ep03 thumbnail: Noah's big boat", "\n".join(o))


# =============================================================================
# EP03 SHORTS 1080x1920 -- "Why Build a Boat on Dry Land?"
# Short 1 cover = Short 1's first frame: the cover world (bare=True -> public/short/ep03-short1-card-bg.png, drawn
# by Remotion's Ep03Short under its own Pip) + Pip at (300, 1120) + the hook lettering (public/short/ep03-short1-hook.png).
# The world is the dry field by day with the ark being built (hull, cabin and roof up, door shut, a ladder on its side,
# planks waiting), from the exported Ep03 pieces re-framed for vertical like Ep02's (x 1.7 about stage x 960). Clear sky:
# no clouds, no water, no light source anywhere near Pip (never haloed); no people. Safe zone x 60-1020, y 250-1500.
# Shorts 2 and 3 hooks (ep03-short{2,3}-hook.png): same ribbon + cut-paper hook, new words; their covers are frame 0 of
# Ep03Short2 / Ep03Short3 with {"cover": true} (scripts/render_covers.sh ep03).
# The end-card lettering ("Pip's / Bible Stories") is the channel's, shared: public/short/ep01-short1-brand.png.
# =============================================================================
EP03_LAND = EP02_LAND                     # same vertical re-framing as Ep02's cover world
ARK_COLS = ["#B5413A", "#B9791C", "#2E7F80", "#4F8A3A", "#C8582E"]   # the ark lettering colours, cycled (spaces included)


def ep03_short_world():
    o = []
    a = o.append
    sk = EP02_SKY_K
    a(f'<g transform="translate({540 - 960 * sk:.1f} 0) scale({sk})">' + world_piece("sky/day") + '</g>')
    tx, ty, k = EP03_LAND
    AX, AY, AS = 1035, 880, 0.43          # the ark: keel origin (stage px) and scale
    w = [world_piece("dryland/hills-far"), world_piece("dryland/field"),
         world_piece("dryland/cypress-b", 690, 790, 0.62), world_piece("dryland/cypress-a", 1285, 800, 0.66),
         ark_rig(AX, AY, AS, 4),
         world_piece("ark/ladder", AX + 150, AY + 6, 0.48, rotate=10),
         world_piece("ark/plank-stack", 1190, 1010, 0.55),
         world_piece("ark/plank", 990, 1035, 0.55, rotate=-4),
         world_piece("dryland/stump", 720, 985, 0.6),
         world_piece("plants/flower-white", 840, 1040), world_piece("plants/flower-yellow", 905, 1055),
         world_piece("plants/flower-white", 1110, 1062)]
    a(f'<g transform="translate({tx} {ty}) scale({k})">' + "".join(w) + '</g>')
    a('<rect width="1080" height="1920" fill="url(#sh2Vignette)"/>')
    a('<rect x="0" y="230" width="1080" height="640" fill="url(#sh2TitleGlow)"/>')
    return o


def short_hook_parts_ep03():
    """The Ep03 Short 1 hook: ribbon + "WHY BUILD A / BOAT ON / DRY LAND?" (the Short 1 title), shared by the cover
    and the Short's overlay."""
    tag = "Pip’s Bible Stories"
    brown = ["#7A4A2C", "#8A5636", "#6E4029", "#84502F"]
    lines = [("WHY BUILD A", 470, 112, brown, 2), ("BOAT ON", 616, 126, ARK_COLS, 2), ("DRY LAND?", 772, 132, brown, 2)]
    o = [f'<g id="sh-ribbon"><g filter="url(#paperBack)"><path d="M300,286 L780,286 L756,316 L780,346 L300,346 L324,316 Z" fill="url(#shRibbon)"/></g>'
         f'<text x="540" y="330" font-family="{FONT}" font-size="40" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="2" filter="url(#letter)">{tag}</text></g>']
    for i, (t, y, size, ink, ls) in enumerate(lines):
        r, d = _wobble(len(t))
        o.append(cut_text(f"sh3-hook-{i + 1}", 540, y, t, size, ink, rot=r, dy=d, ls=ls, border=0.19))
    return o


def build_short_ep03(check=False, bare=False):
    o = [SH2_DEFS] + ep03_short_world()
    if bare:
        return page(1080, 1920, "Pip's Bible Stories - Ep03 Short 1 card background", "\n".join(o))
    # Pip: big, amazed, wings up, at the left in front of the ark (same spot as Ep01's / Ep02's cover; nothing glowing
    # behind him). Beak shut, as in Short 1's first frame (the VO starts at frame 9): PIP_HOME in
    # bible-stories/src/ep03/Short.tsx.
    o.append(pip("pip-sh3", 300, 1120, 2.2, view="front", expr="amazed",
                 extra_expr=dict(blush=0.8, look=(0, -1), beak=0.0),
                 wings={"L": 78, "R": 78}, wing_len=1.05, feet_mode="tuck", scarf_flutter=0))
    o.extend(short_hook_parts_ep03())
    if check:
        x0, y0, x1, y1 = SHORT_SAFE
        o.append(f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="none" stroke="#E0177A" stroke-width="6" stroke-dasharray="26 14"/>')
        o.append(f'<text x="{x0+10}" y="{y0-14}" font-family="{FONT}" font-size="30" fill="#E0177A">SAFE ZONE x60-1020, y250-1500</text>')
    return page(1080, 1920, "Pip's Bible Stories - Shorts cover: Ep03 Noah Builds a Boat", "\n".join(o))


def build_short1_hook_ep03():
    return page(1080, 1920, "Pip's Bible Stories - Ep03 Short 1 hook overlay",
                "\n".join([SH2_DEFS] + short_hook_parts_ep03()), transparent=True)


def build_short2_hook_ep03():
    # "WHERE WAS / THE WATER?" (Pip Asks; the Short 2 title). Brown first line, the ark colours second line.
    return short_hook_page("Pip's Bible Stories - Ep03 Short 2 hook overlay",
                           "WHERE WAS", 124, ["#7A4A2C", "#8A5636", "#6E4029", "#84502F"],
                           "THE WATER?", 116, ARK_COLS, y1=470, y2=612)


def build_short3_hook_ep03():
    # "SAY IT / WITH ME!" (Memory Verse). Brown first line, the ark colours second line.
    return short_hook_page("Pip's Bible Stories - Ep03 Short 3 hook overlay",
                           "SAY IT", 132, ["#7A4A2C", "#8A5636", "#6E4029", "#84502F"],
                           "WITH ME!", 124, ARK_COLS, y1=470, y2=612)


# =============================================================================
# SP01 THUMBNAIL 1280x720 -- "THE VERY FIRST CHRISTMAS" (Christmas special)
# Night, inside the stone shelter where the animals are fed, warm oil-lamp light: the manger with baby Jesus (bands of
# cloth, sleeping, face visible: no halo, no glow of his own), Mary kneeling beside it (tender) and Joseph standing (happy),
# both full clothed Person-kit figures, the cow resting. Big curious Pip on the right, turned toward the manger, well
# away from the lamp glow (never haloed). The night doorway (with its stars) is outside the frame: no star anywhere.
# Hook on the left (legible at 320x180). Built from the exported sp01 pieces in stage px (x 2/3 -> 1280x720).
# =============================================================================
XMAS_INK = ["#B5413A", "#3F7F3A", "#B9791C", "#B5413A", "#2E7F80", "#3F7F3A", "#C8582E", "#B9791C", "#B5413A"]


def build_thumb_sp01(check=False):
    TW, TH = 1280, 720
    K = TW / 1920
    o = []
    a = o.append
    a(f"""<defs>
  <linearGradient id="shRibbon" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#C24C42"/><stop offset="1" stop-color="#A83B34"/>
  </linearGradient>
  <radialGradient id="thS1TextGlow" cx="330" cy="270" r="480" gradientUnits="userSpaceOnUse" gradientTransform="translate(330 270) scale(1 0.7) translate(-330 -270)">
    <stop offset="0" stop-color="#FFF8E4" stop-opacity="0.55"/><stop offset="1" stop-color="#FFF3D6" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="thS1Night" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#16204A"/><stop offset="1" stop-color="#2B3F7A"/>
  </linearGradient>
  <radialGradient id="thS1Warm" cx="1150" cy="200" r="900" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#FFB050" stop-opacity="0.22"/><stop offset="1" stop-color="#FF9A3C" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="thS1Vignette" cx="700" cy="420" r="860" gradientUnits="userSpaceOnUse">
    <stop offset="0.5" stop-color="#1A1022" stop-opacity="0"/><stop offset="1" stop-color="#1A1022" stop-opacity="0.5"/>
  </radialGradient>
  {FAR_ARM_FILTER}
  {FILTERS}
{LETTER_FILTERS}
</defs>""")
    MX, MY = 900, 1028                    # the manger: ground origin (stage px), scale 1 (Sp01KeyManger staging)
    w = [world_piece("nativity/shelter-back"),
         world_piece("nativity/lamp-glow", 1260, 430, opacity=0.7),
         world_piece("nativity/ledge", 1220, 511), world_piece("nativity/oil-lamp", 1220, 505),
         world_piece("nativity/lamp-flame", 1266, 485),
         world_piece("nativity/cow-body", 1330, 1000, 0.85), world_piece("nativity/cow-head", 1330, 1000, 0.85),
         world_piece("nativity/straw-pile", 248, 1075, 1.3),
         world_piece("nativity/manger-back", MX, MY),
         world_piece("cast/baby-sleep", MX, MY - 150, 0.65),
         world_piece("nativity/manger-front", MX, MY),
         person("mary", 631, 1049, 0.85, "3q", "tender", pose="kneel", armL=dict(shoulder=-20, elbow=-60, hand="open")),
         person("joseph", 1148, 1059, 0.85, "3q", "happy", flip=True)]
    Z, ZA = 1.45, (0, 1080)
    a(f'<g transform="scale({K:.6f}) translate({ZA[0]} {ZA[1]}) scale({Z}) translate({-ZA[0]} {-ZA[1]})">' + "".join(w) + '</g>')
    # a small plain night window in the wall (deep blue, no stars: no star anywhere in this thumbnail)
    a('<g filter="url(#paperBack)"><path d="M772,226 L772,108 Q772,52 832,52 Q892,52 892,108 L892,226 Z" fill="#7A5A44"/></g>'
      '<path d="M784,218 L784,110 Q784,64 832,64 Q880,64 880,110 L880,218 Z" fill="url(#thS1Night)"/>'
      '<rect x="764" y="218" width="136" height="16" rx="4" fill="#8E6A4E"/>')
    a(f'<rect width="{TW}" height="{TH}" fill="url(#thS1Warm)"/>')       # warm lamplight wash on the room
    a(f'<rect width="{TW}" height="{TH}" fill="url(#thS1Vignette)"/>')
    a(f'<rect width="{TW}" height="{TH}" fill="url(#thS1TextGlow)"/>')

    # Pip: big and curious, bottom left on the straw, turned toward the manger (the lamp glow is far right: none behind him)
    a(pip("pip-thS1", 240, 612, 1.4, view="q34", expr="curious",
          extra_expr=dict(blush=0.8, look=(3, 1)), wings={"L": 30, "R": 40}, feet_mode="tuck", scarf_flutter=0, body_rot=4))

    tag = "Pip’s Bible Stories"
    a(f'<g id="thS1-ribbon"><g filter="url(#paperBack)"><path d="M140,70 L550,70 L528,98 L550,126 L140,126 L162,98 Z" fill="url(#shRibbon)"/></g>'
      f'<text x="345" y="110" font-family="{FONT}" font-size="36" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="2" filter="url(#letter)">{tag}</text></g>')
    r1, d1 = _wobble(14)
    a(cut_text("thS1-hook-1", 345, 222, "THE VERY FIRST", 72, ["#7A4A2C", "#8A5636", "#6E4029", "#84502F"],
               rot=r1, dy=d1, ls=2, border=0.2))
    r2, d2 = _wobble(9)
    a(cut_text("thS1-hook-2", 345, 350, "CHRISTMAS", 104, XMAS_INK, rot=r2, dy=d2, ls=2, border=0.18))
    if check:   # the duration badge corner
        a('<rect x="1100" y="640" width="180" height="80" fill="#E0177A" opacity="0.3"/>')
    return page(TW, TH, "Pip's Bible Stories - Christmas special thumbnail: The very first Christmas", "\n".join(o))


# =============================================================================
# SP01 SHORTS 1080x1920 -- "What Was the Best Present Ever?"
# Short 1 cover = Short 1's first frame: the cover world (bare=True -> public/short/sp01-short1-card-bg.png, drawn
# by Remotion's Sp01Short under its own Pip) + Pip at (300, 1120) + the hook lettering (public/short/sp01-short1-hook.png).
# The world is the shepherds' hillside at night from the exported sp01 pieces, re-framed for vertical (x 1.7) so that
# little Bethlehem's lights on the far hill sit small at the right, well away from Pip. Ordinary stars only (no star of
# Bethlehem), resting sheep, a lamb, the fold wall; no campfire, no glory light, no angel, no people: no light source
# near Pip (never haloed). No title glow (a cream haze on the night sky would sit over Pip's head).
# Shorts 2 and 3 hooks (sp01-short{2,3}-hook.png): same ribbon + cut-paper hook, new words; their covers are frame 0 of
# Sp01Short2 / Sp01Short3 with {"cover": true} (scripts/render_covers.sh sp01).
# The end-card lettering ("Pip's / Bible Stories") is the channel's, shared: public/short/ep01-short1-brand.png.
# =============================================================================
SP01_LAND = (230, 97, 1.7)                # stage px -> vertical px; stage x ~-135..500 visible, the town lights (x ~300) at ~740
BROWN_INK = ["#7A4A2C", "#8A5636", "#6E4029", "#84502F"]


def sp01_short_world():
    o = []
    a = o.append
    sk = EP02_SKY_K
    a(f'<g transform="translate({540 - 960 * sk:.1f} 0) scale({sk})">' + world_piece("bethlehem/night-sky")
      + world_piece("bethlehem/stars", opacity=0.9) + '</g>')
    tx, ty, k = SP01_LAND
    w = [world_piece("shepherds/hills-far"), world_piece("shepherds/hills-mid"), world_piece("shepherds/hillside"),
         world_piece("shepherds/fold-wall", 300, 900, 0.7),
         world_piece("shepherds/sheep-resting", 230, 950, 0.62), world_piece("shepherds/sheep-resting", 380, 965, 0.58, flip=True),
         world_piece("shepherds/rock-a", -40, 1000, 0.8), world_piece("shepherds/rock-b", 120, 1035, 0.8)]
    a(f'<g transform="translate({tx} {ty}) scale({k})">' + "".join(w) + '</g>')
    # a lamb in the grass (Ep01's animal rig; origin = ground point), in vertical px
    a(f'<g transform="translate(640 1865) scale(0.9)">' + "".join(world_piece(n, flip=True) for n in
      ("animals/lamb-legs", "animals/lamb-body", "animals/lamb-head")) + '</g>')
    a('<rect width="1080" height="1920" fill="url(#sh2Vignette)"/>')
    return o


def _hook_lines(prefix, lines):
    tag = "Pip’s Bible Stories"
    o = [f'<g id="sh-ribbon"><g filter="url(#paperBack)"><path d="M300,286 L780,286 L756,316 L780,346 L300,346 L324,316 Z" fill="url(#shRibbon)"/></g>'
         f'<text x="540" y="330" font-family="{FONT}" font-size="40" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="2" filter="url(#letter)">{tag}</text></g>']
    for i, (t, y, size, ink, ls) in enumerate(lines):
        r, d = _wobble(len(t))
        o.append(cut_text(f"{prefix}-{i + 1}", 540, y, t, size, ink, rot=r, dy=d, ls=ls, border=0.19))
    return o


def short_hook_parts_sp01():
    """The sp01 Short 1 hook: ribbon + "WHAT WAS THE / BEST PRESENT / EVER?" (the Short 1 title), shared by the cover
    and the Short's overlay."""
    return _hook_lines("shS1-hook", [("WHAT WAS THE", 470, 106, BROWN_INK, 2), ("BEST PRESENT", 616, 112, XMAS_INK, 1),
                                     ("EVER?", 776, 150, BROWN_INK, 3)])


def build_short_sp01(check=False, bare=False):
    o = [SH2_DEFS] + sp01_short_world()
    if bare:
        return page(1080, 1920, "Pip's Bible Stories - sp01 Short 1 card background", "\n".join(o))
    # Pip: big, amazed, wings up, at the left over the night hillside (same spot as Ep01-Ep03's covers; nothing glowing
    # behind him). Beak shut, as in Short 1's first frame (the VO starts at frame 9): PIP_HOME in
    # bible-stories/src/sp01/Short.tsx.
    o.append(pip("pip-shS1", 300, 1120, 2.2, view="front", expr="amazed",
                 extra_expr=dict(blush=0.8, look=(0, -1), beak=0.0),
                 wings={"L": 78, "R": 78}, wing_len=1.05, feet_mode="tuck", scarf_flutter=0))
    o.extend(short_hook_parts_sp01())
    if check:
        x0, y0, x1, y1 = SHORT_SAFE
        o.append(f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="none" stroke="#E0177A" stroke-width="6" stroke-dasharray="26 14"/>')
        o.append(f'<text x="{x0+10}" y="{y0-14}" font-family="{FONT}" font-size="30" fill="#E0177A">SAFE ZONE x60-1020, y250-1500</text>')
    return page(1080, 1920, "Pip's Bible Stories - Shorts cover: The Very First Christmas", "\n".join(o))


def build_short1_hook_sp01():
    return page(1080, 1920, "Pip's Bible Stories - sp01 Short 1 hook overlay",
                "\n".join([SH2_DEFS] + short_hook_parts_sp01()), transparent=True)


def build_short2_hook_sp01():
    # "WHY WERE THE / SHEPHERDS / SO HAPPY?" (Pip Asks; the Short 2 title). Brown, the Christmas colours, brown.
    return page(1080, 1920, "Pip's Bible Stories - sp01 Short 2 hook overlay",
                "\n".join([SH2_DEFS] + _hook_lines("shS2-hook", [("WHY WERE THE", 470, 106, BROWN_INK, 2),
                                                                  ("SHEPHERDS", 616, 124, XMAS_INK, 2),
                                                                  ("SO HAPPY?", 772, 132, BROWN_INK, 2)])), transparent=True)


def build_short3_hook_sp01():
    # "SAY IT / WITH ME!" (Memory Verse). Brown first line, the Christmas colours second line.
    return short_hook_page("Pip's Bible Stories - sp01 Short 3 hook overlay",
                           "SAY IT", 132, BROWN_INK, "WITH ME!", 124, XMAS_INK, y1=470, y2=612)


# =============================================================================
# EP04 THUMBNAIL 1280x720 -- "SAFE IN THE ARK"
# The finished ark riding gentle rounded paper waves (Ep04 sea strips, ArkAfloat from Ep04DesignSheet: Ep03 ark rig
# minus blocks / shadow / ramp, door shut) under a bright sky with soft light grey-blue paper clouds; no rain, no dark
# cloud, nothing else in the water. The white dove flies in with her green olive leaf (flight/dove-* + dove-leaf);
# big curious Pip sits on the ark's roof looking up at her. No light source, lamp or glow anywhere near Pip
# (never haloed; no star-like glows). Hook on the left (legible at 320x180). Exported Ep04 pieces in stage px.
# =============================================================================
SAFE_INK = ["#2E7F80", "#B9791C", "#4F8A3A", "#000", "#C8582E", "#B5413A", "#2E7F80"]


def ark_afloat(x, y, scale, rock=0.0, window="closed"):
    """Ep04DesignSheet ArkAfloat (door closed, no seam glow, no lit windows): one origin, rocked about it."""
    n = ["ark/cabin", "afloat/window-open" if window == "open" else "afloat/window-closed", "ark/roof",
         "afloat/roof-cover", "ark/ribs", "ark/planks-low", "ark/planks-high"]
    s = "".join(world_piece(p, x, y, scale) for p in n)
    s += world_piece("ark/pitch-coat", x, y, scale, opacity=0.85) + world_piece("ark/door-closed", x, y, scale)
    return f'<g transform="rotate({rock} {x} {y})">{s}</g>'


def dove(x, y, scale, pose="a", leaf=True, flip=False, rotate=0.0):
    """Ep04DesignSheet Dove: flight/dove-{pose} (+ flight/dove-leaf), one origin."""
    s = world_piece(f"flight/dove-{pose}", x, y, scale, flip=flip)
    if leaf:
        s += world_piece("flight/dove-leaf", x, y, scale, flip=flip)
    return f'<g transform="rotate({rotate} {x} {y})">{s}</g>'


def build_thumb_ep04(check=False):
    TW, TH = 1280, 720
    K = TW / 1920
    o = []
    a = o.append
    a(f"""<defs>
  <linearGradient id="shRibbon" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#C24C42"/><stop offset="1" stop-color="#A83B34"/>
  </linearGradient>
  <radialGradient id="th4TextGlow" cx="330" cy="290" r="480" gradientUnits="userSpaceOnUse" gradientTransform="translate(330 290) scale(1 0.7) translate(-330 -290)">
    <stop offset="0" stop-color="#FFF8E4" stop-opacity="0.5"/><stop offset="1" stop-color="#FFF3D6" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="th4Vignette" cx="640" cy="360" r="820" gradientUnits="userSpaceOnUse">
    <stop offset="0.62" stop-color="#1A1430" stop-opacity="0"/><stop offset="1" stop-color="#1A1430" stop-opacity="0.28"/>
  </radialGradient>
  {FILTERS}
{LETTER_FILTERS}
</defs>""")
    AX, AY, AS = TH4_ARK
    w = [world_piece("sky/day"),
         world_piece("weather/cloud-a", 1180, 250, 0.75), world_piece("weather/cloud-d", 1780, 200, 0.6),
         world_piece("weather/cloud-c", 420, 560, 0.7),
         world_piece("sea/horizon"), world_piece("sea/wave-back", -40), world_piece("sea/wave-mid", 50),
         world_piece("sea/ark-ripple", AX, AY, AS), ark_afloat(AX, AY, AS, rock=-1.2),
         world_piece("sea/wave-front", -30, -28)]
    w.append(dove(*TH4_DOVE, pose="a", leaf=True, flip=True, rotate=-6))
    a(f'<g transform="scale({K:.6f})">' + "".join(w) + '</g>')
    a(f'<rect width="{TW}" height="{TH}" fill="url(#th4Vignette)"/>')
    a(f'<rect x="0" y="0" width="700" height="560" fill="url(#th4TextGlow)"/>')

    # Pip: big and curious on the deck at the bow, looking up at the dove (nothing glowing near him)
    a(pip("pip-th4", *TH4_PIP, view="q34", expr="curious",
          extra_expr=dict(blush=0.8, look=(3, -3)), wings={"L": 30, "R": 40}, feet_mode="tuck", scarf_flutter=0, body_rot=-4))

    tag = "Pip’s Bible Stories"
    a(f'<g id="th4-ribbon"><g filter="url(#paperBack)"><path d="M130,70 L540,70 L518,98 L540,126 L130,126 L152,98 Z" fill="url(#shRibbon)"/></g>'
      f'<text x="335" y="110" font-family="{FONT}" font-size="36" font-weight="bold" fill="#FFF4E2" text-anchor="middle" letter-spacing="2" filter="url(#letter)">{tag}</text></g>')
    r1, d1 = _wobble(7)
    a(cut_text("th4-hook-1", 335, 262, "SAFE IN", 130, ["#7A4A2C", "#8A5636", "#6E4029", "#84502F", "#000", "#7A4A2C", "#8A5636"],
               rot=r1, dy=d1, ls=3, border=0.2))
    r2, d2 = _wobble(7)
    a(cut_text("th4-hook-2", 335, 420, "THE ARK", 128, SAFE_INK, rot=r2, dy=d2, ls=2, border=0.18))
    if check:   # the duration badge corner
        a('<rect x="1100" y="640" width="180" height="80" fill="#E0177A" opacity="0.3"/>')
    return page(TW, TH, "Pip's Bible Stories - Ep04 thumbnail: Safe in the ark", "\n".join(o))


TH4_ARK = (1390, 962, 0.8)          # ark keel origin (stage px) and scale
TH4_DOVE = (1720, 225, 1.45)          # dove origin (stage px) and scale
TH4_PIP = (905, 352, 1.15)           # Pip (thumbnail px) and scale


# =============================================================================
# EP04 SHORTS -- Short 1 cover (+ the Remotion overlays) and the Shorts 2 / 3 hooks
#   shorts-cover-ep04 : the Ep04 Short 1 world (the finished ark afloat on a calm sea under a clear day sky, soft paper
#                       clouds, the dove flying in with her olive leaf) + Pip (beak shut) + "WHAT DID THE / DOVE /
#                       BRING?" (the Short 1 title)
#   short1-card-bg    : the same world without Pip or lettering (the Short's opening and end-card background)
#   short1-hook       : the cover's ribbon + hook lettering (transparent overlay)
# Pip hovers in the sky at (300, 1120), the same spot as Ep01-sp01's covers: no lamp, glow or light source anywhere in
# the picture (never haloed, nothing star-like); nothing in the water but the ark; no rain, no dark cloud.
# Shorts 2 and 3 hooks (ep04-short{2,3}-hook.png): same ribbon + cut-paper hook; their covers are frame 0 of
# Ep04Short2 / Ep04Short3 with {"cover": true} (scripts/render_covers.sh ep04).
# The end-card lettering ("Pip's / Bible Stories") is the channel's, shared: public/short/ep01-short1-brand.png.
# =============================================================================
EP04_LAND = EP02_LAND                     # same vertical re-framing as Ep02's / Ep03's cover worlds (stage x ~642-1277)
DOVE_COLS = ["#2E7F80", "#B9791C", "#4F8A3A", "#C8582E", "#B5413A"]   # the Ep04 lettering colours, cycled
SH4_ARK = (1035, 935, 0.27)                # ark keel origin (stage px) and scale: the right half, under Pip's level
SH4_DOVE = (1110, 560, 0.95)               # dove origin (stage px) and scale: between the hook and the ark


def ep04_short_world():
    o = []
    a = o.append
    sk = EP02_SKY_K
    a(f'<g transform="translate({540 - 960 * sk:.1f} 0) scale({sk})">' + world_piece("sky/day") + '</g>')
    tx, ty, k = EP04_LAND
    AX, AY, AS = SH4_ARK
    w = [world_piece("weather/cloud-a", 760, 330, 0.5), world_piece("weather/cloud-c", 1230, 430, 0.42),
         world_piece("sea/horizon"), world_piece("sea/wave-back", -40), world_piece("sea/wave-mid", 50),
         world_piece("sea/ark-ripple", AX, AY, AS), ark_afloat(AX, AY, AS, rock=-1.0),
         world_piece("sea/wave-front", -30, -20),
         dove(*SH4_DOVE, pose="a", leaf=True, flip=True, rotate=-6)]
    a(f'<g transform="translate({tx} {ty}) scale({k})">' + "".join(w) + '</g>')
    a('<rect width="1080" height="1920" fill="url(#sh2Vignette)"/>')
    a('<rect x="0" y="230" width="1080" height="640" fill="url(#sh2TitleGlow)"/>')
    return o


def short_hook_parts_ep04():
    """The Ep04 Short 1 hook: ribbon + "WHAT DID THE / DOVE / BRING?" (the Short 1 title), shared by the cover and
    the Short's overlay."""
    return _hook_lines("sh4-hook", [("WHAT DID THE", 460, 106, BROWN_INK, 2), ("DOVE", 606, 146, DOVE_COLS, 4),
                                    ("BRING?", 742, 126, BROWN_INK, 3)])


def build_short_ep04(check=False, bare=False):
    o = [SH2_DEFS] + ep04_short_world()
    if bare:
        return page(1080, 1920, "Pip's Bible Stories - Ep04 Short 1 card background", "\n".join(o))
    # Pip: big, amazed, wings up, hovering at the left over the sea (same spot as Ep01-sp01's covers; nothing glowing
    # behind him). Beak shut, as in Short 1's first frame (the VO starts at frame 9): PIP_HOME in
    # bible-stories/src/ep04/Short.tsx.
    o.append(pip("pip-sh4", 300, 1120, 2.2, view="front", expr="amazed",
                 extra_expr=dict(blush=0.8, look=(0, -1), beak=0.0),
                 wings={"L": 78, "R": 78}, wing_len=1.05, feet_mode="tuck", scarf_flutter=0))
    o.extend(short_hook_parts_ep04())
    if check:
        x0, y0, x1, y1 = SHORT_SAFE
        o.append(f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="none" stroke="#E0177A" stroke-width="6" stroke-dasharray="26 14"/>')
        o.append(f'<text x="{x0+10}" y="{y0-14}" font-family="{FONT}" font-size="30" fill="#E0177A">SAFE ZONE x60-1020, y250-1500</text>')
    return page(1080, 1920, "Pip's Bible Stories - Shorts cover: Ep04 Safe in the Ark", "\n".join(o))


def build_short1_hook_ep04():
    return page(1080, 1920, "Pip's Bible Stories - Ep04 Short 1 hook overlay",
                "\n".join([SH2_DEFS] + short_hook_parts_ep04()), transparent=True)


def build_short2_hook_ep04():
    # "WAS NOAH / SCARED?" (Pip Asks; the Short 2 title). Brown first line, the Ep04 colours second line.
    return short_hook_page("Pip's Bible Stories - Ep04 Short 2 hook overlay",
                           "WAS NOAH", 124, BROWN_INK, "SCARED?", 132, DOVE_COLS, y1=470, y2=612)


def build_short3_hook_ep04():
    # "SAY IT / WITH ME!" (Memory Verse). Brown first line, the Ep04 colours second line.
    return short_hook_page("Pip's Bible Stories - Ep04 Short 3 hook overlay",
                           "SAY IT", 132, BROWN_INK, "WITH ME!", 124, DOVE_COLS, y1=470, y2=612)


def write_ep04(tmp):
    open(os.path.join(HERE, "thumbnail-ep04.html"), "w").write(build_thumb_ep04())
    open(os.path.join(tmp, "thumbnail-ep04-check.html"), "w").write(build_thumb_ep04(check=True))
    open(os.path.join(HERE, "shorts-cover-ep04.html"), "w").write(build_short_ep04())
    open(os.path.join(HERE, "short1-card-bg-ep04.html"), "w").write(build_short_ep04(bare=True))
    open(os.path.join(HERE, "short1-hook-ep04.html"), "w").write(build_short1_hook_ep04())
    open(os.path.join(HERE, "short2-hook-ep04.html"), "w").write(build_short2_hook_ep04())
    open(os.path.join(HERE, "short3-hook-ep04.html"), "w").write(build_short3_hook_ep04())
    open(os.path.join(tmp, "shorts-cover-ep04-check.html"), "w").write(build_short_ep04(check=True))


def write_sp01(tmp):
    open(os.path.join(HERE, "thumbnail-sp01.html"), "w").write(build_thumb_sp01())
    open(os.path.join(tmp, "thumbnail-sp01-check.html"), "w").write(build_thumb_sp01(check=True))
    open(os.path.join(HERE, "shorts-cover-sp01.html"), "w").write(build_short_sp01())
    open(os.path.join(HERE, "short1-card-bg-sp01.html"), "w").write(build_short_sp01(bare=True))
    open(os.path.join(HERE, "short1-hook-sp01.html"), "w").write(build_short1_hook_sp01())
    open(os.path.join(HERE, "short2-hook-sp01.html"), "w").write(build_short2_hook_sp01())
    open(os.path.join(HERE, "short3-hook-sp01.html"), "w").write(build_short3_hook_sp01())
    open(os.path.join(tmp, "shorts-cover-sp01-check.html"), "w").write(build_short_sp01(check=True))


def write_ep02(tmp):
    open(os.path.join(HERE, "thumbnail-ep02.html"), "w").write(build_thumb_ep02())
    open(os.path.join(tmp, "thumbnail-ep02-check.html"), "w").write(build_thumb_ep02(check=True))
    open(os.path.join(HERE, "shorts-cover-ep02.html"), "w").write(build_short_ep02())
    open(os.path.join(HERE, "short1-card-bg-ep02.html"), "w").write(build_short_ep02(bare=True))
    open(os.path.join(HERE, "short1-hook-ep02.html"), "w").write(build_short1_hook_ep02())
    open(os.path.join(HERE, "short2-hook-ep02.html"), "w").write(build_short2_hook_ep02())
    open(os.path.join(HERE, "short3-hook-ep02.html"), "w").write(build_short3_hook_ep02())
    open(os.path.join(tmp, "shorts-cover-ep02-check.html"), "w").write(build_short_ep02(check=True))


def write_ep03(tmp):
    open(os.path.join(HERE, "thumbnail-ep03.html"), "w").write(build_thumb_ep03())
    open(os.path.join(tmp, "thumbnail-ep03-check.html"), "w").write(build_thumb_ep03(check=True))
    open(os.path.join(HERE, "shorts-cover-ep03.html"), "w").write(build_short_ep03())
    open(os.path.join(HERE, "short1-card-bg-ep03.html"), "w").write(build_short_ep03(bare=True))
    open(os.path.join(HERE, "short1-hook-ep03.html"), "w").write(build_short1_hook_ep03())
    open(os.path.join(HERE, "short2-hook-ep03.html"), "w").write(build_short2_hook_ep03())
    open(os.path.join(HERE, "short3-hook-ep03.html"), "w").write(build_short3_hook_ep03())
    open(os.path.join(tmp, "shorts-cover-ep03-check.html"), "w").write(build_short_ep03(check=True))


if __name__ == "__main__":
    import sys
    # check pages (safe-zone overlays) go to $T10, else a scratch folder under the system temp dir
    tmp = os.environ.get("T10") or os.path.join(tempfile.gettempdir(), "pips-channel-art-check")
    os.makedirs(tmp, exist_ok=True)
    if sys.argv[1:] == ["ep02"]:     # only the Ep02 pages (render.sh ep02)
        write_ep02(tmp)
        print("wrote the Ep02 thumbnail, Short 1 cover and Short overlay pages (+ check pages in", tmp + ")")
        sys.exit(0)
    if sys.argv[1:] == ["ep03"]:     # only the Ep03 pages (render.sh ep03)
        write_ep03(tmp)
        print("wrote the Ep03 thumbnail, Short 1 cover and Short overlay pages (+ check pages in", tmp + ")")
        sys.exit(0)
    if sys.argv[1:] == ["ep04"]:     # only the Ep04 pages (render.sh ep04)
        write_ep04(tmp)
        print("wrote the Ep04 thumbnail, Short 1 cover and Short overlay pages (+ check pages in", tmp + ")")
        sys.exit(0)
    if sys.argv[1:] == ["sp01"]:     # only the Christmas special's pages (render.sh sp01)
        write_sp01(tmp)
        print("wrote the sp01 thumbnail, Short 1 cover and Short overlay pages (+ check pages in", tmp + ")")
        sys.exit(0)
    write_ep02(tmp)
    write_ep03(tmp)
    write_sp01(tmp)
    write_ep04(tmp)
    open(os.path.join(HERE, "profile.html"), "w").write(build_profile())
    open(os.path.join(HERE, "banner.html"), "w").write(build_banner())
    open(os.path.join(HERE, "playlist-in-the-beginning.html"), "w").write(build_playlist_beginning())
    open(os.path.join(HERE, "shorts-cover-ep01.html"), "w").write(build_short_ep01())
    open(os.path.join(HERE, "thumbnail-ep01.html"), "w").write(build_thumb_ep01())
    open(os.path.join(HERE, "short1-hook-ep01.html"), "w").write(build_short_hook())
    open(os.path.join(HERE, "short1-brand-ep01.html"), "w").write(build_short_brand())
    open(os.path.join(HERE, "short1-card-bg-ep01.html"), "w").write(build_short_ep01(bare=True))
    open(os.path.join(HERE, "short2-hook-ep01.html"), "w").write(build_short2_hook())
    open(os.path.join(HERE, "short3-hook-ep01.html"), "w").write(build_short3_hook())
    open(os.path.join(tmp, "banner-check.html"), "w").write(build_banner(check=True))
    open(os.path.join(tmp, "shorts-cover-ep01-check.html"), "w").write(build_short_ep01(check=True))
    open(os.path.join(tmp, "thumbnail-ep01-check.html"), "w").write(build_thumb_ep01(check=True))
    print("wrote profile, banner, playlist, Short 1 cover, thumbnail and Short 1 overlay pages (+ check pages in", tmp + ")")
