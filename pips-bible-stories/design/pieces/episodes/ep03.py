"""Ep03 "Noah Builds a Boat" (Genesis 6:5-7:5): the episode's own world pieces and cast.

Groups (episode-owned, so exporting them never re-renders another episode's PNGs; world.py puts them together):
  ui       title-ep03, verse-card-ep03 (Genesis 6:22), end-tease-ep04 ("Next time:" / "safe inside the ark!")
  dryland  the dry plain: a clear golden-afternoon sky (beats 9-10), far hills, the main dry field (NO water, no
           stream), a near grassy edge, little far-off paper houses with crop patches (beat 1), Noah's house, a
           tent, two cypress-like "gopher wood" trees, a stump and a log pile
  ark      the ark as a RIG that builds up in stages (every part shares one origin = ground under the middle of the
           keel): shadow, blocks, ribs (keel + ribs + posts = the frame), planks-low (half hull), planks-high (full
           hull + rail, the three levels hinted by two wales), cabin, roof, door-closed / door-open, ramp, pitch-coat
           (glossy overlay to fade in); plus a cut-away plan (three levels with rooms), a ladder, a single plank,
           a plank stack, a saw, the pitch pot and a pitch brush
  measure  the cubit helpers: a paper cubit ruler and a dashed elbow-to-fingertip bracket, both exactly one cubit
           on a <Person> at the same scale (67 person units: forearm 36 + open hand 31); a football-field strip
           (yard stripes, no numbers) and the ark outline at 1.5x its length, sharing one baseline
  food     food stores (6:21): baskets of grain and fruit, a sack, a pair of sacks, jars, a hay bundle
  pairs    two extra animals for the pairs (6:19-20), as rigs: a zebra and a bear cub (round, soft, smiling)
  family   Noah, his wife, Shem, Ham, Japheth and their three wives (6:10, 6:18): full clothed figures built with
           figures.py (Noah-sheet construction), drawn with <Person> (P/src/kit/Person.tsx); plus a hammer
           (Gen 4:22 bronze / iron tools exist), held with <Person held=...>

Drawn with the shared kit (worldkit.py) in style-frame px, same paper filters and palette as Ep01 / Ep02 / sp01.
Rules (CONTENT-RULES.md + spec "Content rulings"): no water, rain or clouds anywhere in these pieces; God is shown
only with the existing light/* pieces (nothing here stands for God); no neighbours or crowds; nothing scary.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import figures  # noqa: E402
from worldkit import (B, BROWN, BROWN2, CREAM, KB, KL, L, SOFT, SPARK, USE, bead_eye, blush, daisy_at, flat, mk,  # noqa: E402
                      smile, txt)

FAM_B, FAM_L, FAM_FLAT = figures.B, figures.L, figures.FLAT

# ================================================================ palette (wood, day)
WOOD = ("#A06844", "#915B3B", "#9A6240", "#8C5638", "#A26A45", "#94603E", "#8A5536", "#9E6642")
SEAM, RAIL, RAILD = "#6A3E26", "#6E4029", "#5A3320"
RIB, RIBD = "#C99A66", "#A87A4C"
CABIN, CABIND = "#B88452", "#9C6C40"
ROOF, ROOFD = "#8E5A36", "#7A4A2C"
PITCH = "#2E1C14"


# ================================================================ UI
def plank_icon(x, y, rot, s=1.0):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})"><rect x="-70" y="-13" width="140" height="26" rx="6" '
            f'fill="#B07A4C"/><path d="M-60,-3 L58,-3 M-56,6 L40,6" stroke="#8A5536" stroke-width="2.6" stroke-linecap="round"/>'
            f'<circle cx="-56" cy="0" r="3.2" fill="{SEAM}"/><circle cx="56" cy="0" r="3.2" fill="{SEAM}"/></g>')


def specs_ui():
    out = []
    title = "Noah Builds a Boat"
    out.append(mk("ui", "title-ep03", f'<g {B}>{txt(0, 40, title, 104, "#F6C56A", "#F6C56A", 24)}</g>'
                  f'<g {L}>{txt(0, 40, title, 104, BROWN)}</g>', (0, 0),
                  use="Ep03 title lettering (Ep01's title style). On ui/title-plate at y +70."))
    lines = ("Thus Noah did.", "He did all that God", "commanded him.")
    verse = (f'<g {B}><rect x="-680" y="-300" width="1360" height="600" rx="54" fill="#B07A4C"/></g>'
             f'<g {L}><rect x="-660" y="-280" width="1320" height="560" rx="40" fill="{CREAM}"/></g>'
             f'<g {L}>{txt(0, -150, lines[0], 70, BROWN)}{txt(0, -62, lines[1], 70, BROWN)}{txt(0, 26, lines[2], 70, BROWN)}</g>'
             f'<g {L}><rect x="-210" y="80" width="420" height="104" rx="52" fill="#F6C56A"/></g>'
             f'<g {L}>{txt(0, 152, "Genesis 6:22", 58, BROWN)}</g>'
             + flat(f'<path d="{SPARK}" transform="translate(-600 -220) scale(1.2)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(600 -220) scale(0.9)" fill="#F6C56A"/>')
             + f'<g {L}>{plank_icon(-540, 240, -14, 0.8)}{plank_icon(540, 240, 14, 0.8)}</g>')
    out.append(mk("ui", "verse-card-ep03", verse, (0, 0),
                  use="Memory-verse card, Genesis 6:22 (WEB, verbatim: Thus Noah did. He did all that God commanded him.), "
                      "over three lines. 1360x600 fpx, same layout as Ep01/Ep02. Wood-brown border, two little paper planks. "
                      "Recap (12.3), Short 3."))
    out.append(mk("ui", "end-tease-ep04", f'<g {B}>{txt(0, -40, "Next time:", 72, CREAM, CREAM, 22)}'
                  f'{txt(0, 80, "safe inside the ark!", 100, CREAM, CREAM, 24)}</g>'
                  f'<g {L}>{txt(0, -40, "Next time:", 72, BROWN2)}{txt(0, 80, "safe inside the ark!", 100, BROWN)}</g>', (0, 0),
                  use="End-card tease lettering for Ep04 (E.1: Next time: safe inside the ark!), same two-line layout as "
                      "ui/end-tease-ep03. On ui/end-plate at plate y +40."))
    return out


# ================================================================ DRYLAND
def _rng(seed):
    st = [seed * 9301 + 49297]

    def r():
        st[0] = (st[0] * 9301 + 49297) % 233280
        return st[0] / 233280
    return r


def tuft(x, y, s, col):
    return (f'<g transform="translate({x} {y}) scale({s})" fill="{col}"><path d="M0,0 q4,-22 10,-30 q2,16 6,30 Z"/>'
            f'<path d="M12,0 q8,-16 18,-20 q-6,10 -6,20 Z"/><path d="M-2,0 q-8,-14 -16,-18 q6,10 4,18 Z"/></g>')


def little_house(x, y, s, wall, roof):
    """far-off flat-roofed paper house, origin = bottom centre."""
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-30,0 L-29,-38 L29,-39 L30,0 Z" fill="{wall}"/>'
            f'<rect x="-34" y="-46" width="68" height="9" rx="3" fill="{roof}"/>'
            f'<path d="M-6,0 L-6,-16 A6,6 0 0 1 6,-16 L6,0 Z" fill="#7A4E36"/>'
            f'<rect x="12" y="-30" width="9" height="10" rx="2" fill="#7A4E36"/></g>')


def cypress(h, w, seed, cols=("#3F7A4A", "#4E8E57", "#5E9F62")):
    """a tall cypress-like tree (gopher wood), origin = trunk base."""
    back, mid, front = cols
    trunk = f'<g {B}><path d="M-10,0 L-7,{-h * 0.2:.0f} L7,{-h * 0.2:.0f} L10,0 Z" fill="#7A4E30"/></g>'

    def flame(cx, w0, top, bot, col):
        return (f'<path d="M{cx},{top} C{cx + w0 * 0.35},{top + (bot - top) * 0.25} {cx + w0 * 0.55},{top + (bot - top) * 0.6} '
                f'{cx + w0 * 0.42},{bot} Q{cx},{bot + 14} {cx - w0 * 0.42},{bot} C{cx - w0 * 0.55},{top + (bot - top) * 0.6} '
                f'{cx - w0 * 0.35},{top + (bot - top) * 0.25} {cx},{top} Z" fill="{col}"/>')
    s = trunk + f'<g {B}>{flame(0, w, -h, -h * 0.12, back)}</g>'
    s += f'<g {L}>{flame(-w * 0.08, w * 0.72, -h * 0.9, -h * 0.2, mid)}</g>'
    s += f'<g {L}>{flame(w * 0.1, w * 0.4, -h * 0.82, -h * 0.4, front)}</g>'
    return s


def specs_dryland():
    out = []
    U = "Ep03 dry land (no water anywhere; sky stays clear). "
    X0, Y0, W, H = -96, -54, 2112, 1188
    sky = ('<defs><linearGradient id="dg-g" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">'
           '<stop offset="0" stop-color="#8FC0DE"/><stop offset="0.35" stop-color="#BBD8E4"/><stop offset="0.6" stop-color="#F3E2C0"/>'
           '<stop offset="0.82" stop-color="#FBD49A"/><stop offset="1" stop-color="#FFDFA8"/></linearGradient>'
           '<radialGradient id="dg-w" cx="1500" cy="620" r="900" gradientUnits="userSpaceOnUse">'
           '<stop offset="0" stop-color="#FFD08A" stop-opacity="0.45"/><stop offset="1" stop-color="#FFD08A" stop-opacity="0"/>'
           '</radialGradient></defs>'
           f'<rect x="{X0}" y="{Y0}" width="{W}" height="{H}" fill="url(#dg-g)" filter="url(#paperSky)"/>'
           f'<rect x="{X0}" y="{Y0}" width="{W}" height="{H}" fill="url(#dg-w)"/>')
    out.append(mk("dryland", "sky-golden", sky, (960, 540), k=KB, shadow=False, pad=6,
                  use=U + "Stage sky: clear, bright, gentle golden afternoon low on the right (beats 9-10). No clouds, no sun disc "
                          "needed. Other beats: sky/day (no clouds)."))
    far = ('<defs><linearGradient id="dl-far" x1="0" y1="560" x2="0" y2="900" gradientUnits="userSpaceOnUse">'
           '<stop offset="0" stop-color="#A9BFA6"/><stop offset="1" stop-color="#93AE88"/></linearGradient></defs>'
           '<g filter="url(#paperFar)"><path fill="#C9C3D6" d="M-140,640 C80,590 240,540 420,556 C600,572 700,610 880,600 '
           'C1060,590 1180,530 1380,540 C1580,550 1720,600 2060,580 L2060,1100 L-140,1100 Z" opacity="0.85"/></g>'
           '<g filter="url(#paperFar)"><path fill="url(#dl-far)" d="M-140,690 C160,650 380,636 600,654 C800,670 960,646 1160,640 '
           'C1380,634 1600,662 1820,650 C1940,644 2000,648 2060,652 L2060,1100 L-140,1100 Z"/></g>'
           '<g filter="url(#paperFar)" fill="#86A27A">' + "".join(
               f'<g transform="translate({x} {y})"><rect x="-2" y="-6" width="4" height="10" fill="#8A6A4A"/>'
               f'<ellipse cx="0" cy="-14" rx="{r}" ry="{r * 1.2:.1f}"/></g>'
               for x, y, r in ((140, 660, 9), (180, 662, 7), (720, 660, 8), (1240, 645, 9), (1290, 648, 7), (1700, 656, 8))) + '</g>')
    out.append(mk("dryland", "hills-far", far, (960, 700), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: hazy lilac ridge + soft green far hills with tiny trees (top ~ y 540-650)."))
    houses = ('<g filter="url(#paperMid)">'
              '<path fill="#C9CF8A" d="M-140,735 C200,712 520,706 860,716 C1200,726 1560,708 2060,716 L2060,1100 L-140,1100 Z"/></g>'
              '<g filter="url(#piece)">'
              # crop patches: little paper fields in rows
              + "".join(f'<path d="M{x},{y} l{w},-6 l10,16 l{-w},6 Z" fill="{c}"/>' for x, y, w, c in
                        ((80, 740, 150, "#D9C46A"), (250, 734, 130, "#A9BF62"), (560, 738, 170, "#E1CF7E"),
                         (1010, 742, 150, "#B5C76A"), (1380, 732, 140, "#D9C46A"), (1690, 736, 180, "#A9BF62")))
              + "".join(little_house(x, y, s, w, r) for x, y, s, w, r in
                        ((170, 726, 1.0, "#E8CFA4", "#B07A4C"), (240, 730, 0.85, "#F0DDB8", "#9C6C40"),
                         (470, 722, 0.9, "#E2C49A", "#A0674A"), (840, 726, 1.05, "#F0DDB8", "#B07A4C"),
                         (905, 732, 0.8, "#E8CFA4", "#8E5A36"), (1180, 722, 0.95, "#E2C49A", "#B07A4C"),
                         (1500, 726, 1.0, "#F0DDB8", "#A0674A"), (1565, 730, 0.8, "#E8CFA4", "#9C6C40"),
                         (1860, 724, 0.9, "#E2C49A", "#B07A4C")))
              + '</g>')
    out.append(mk("dryland", "houses-far", houses, (960, 740), k=KL, shadow=False, pad=40,
                  use=U + "Stage layer: lots of families on the earth (1.1): little flat-roofed paper houses and crop patches "
                          "on a far meadow band (top ~ y 706). No people. Over dryland/hills-far, under dryland/field."))
    field = ('<defs><linearGradient id="dl-f" x1="0" y1="760" x2="0" y2="1100" gradientUnits="userSpaceOnUse">'
             '<stop offset="0" stop-color="#B9C86E"/><stop offset="0.5" stop-color="#9DBA5E"/><stop offset="1" stop-color="#7FA24E"/>'
             '</linearGradient></defs>'
             '<g filter="url(#paperMid)"><path fill="url(#dl-f)" d="M-140,790 C200,770 420,758 640,764 C820,770 980,776 1140,772 '
             'C1400,766 1660,760 2060,752 L2060,1100 L-140,1100 Z"/></g>'
             '<g filter="url(#piece)">'
             + "".join(tuft(x, y, s, c) for x, y, s, c in
                       ((60, 880, 1.0, "#6E9A44"), (330, 840, 0.8, "#7FA24E"), (610, 930, 1.1, "#6E9A44"),
                        (900, 860, 0.8, "#86A852"), (1180, 960, 1.0, "#6E9A44"), (1460, 850, 0.9, "#7FA24E"),
                        (1760, 900, 1.1, "#6E9A44"), (1980, 830, 0.8, "#86A852")))
             + "".join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * 0.55:.0f}" fill="#B8A88E"/>' for x, y, r in
                       ((480, 990, 14), (1320, 890, 10), (1880, 1010, 16), (220, 1040, 10)))
             + daisy_at(700, 1000, 0.9, "#FFF7EC") + daisy_at(1600, 980, 0.8, "#F7A9B8") + daisy_at(120, 960, 0.7, "#FFF7EC")
             + '</g>')
    out.append(mk("dryland", "field", field, (960, 900), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: the main dry field (frame L6 line, top ~ y 752-790), sun-warmed green-gold grass, tufts, "
                          "pebbles, a few daisies. NO stream. People, the ark and the animals stand on it (y 800-1000)."))
    near = ('<g filter="url(#paperNear)"><path fill="#7FA24E" d="M-140,960 C40,930 220,936 380,976 C460,996 520,1040 540,1100 '
            'L-140,1100 Z"/><path fill="#86A852" d="M2060,940 C1900,926 1720,944 1600,990 C1540,1014 1500,1060 1490,1100 L2060,1100 Z"/></g>'
            '<g filter="url(#piece)">' + tuft(80, 1000, 1.3, "#5E8A3E") + tuft(260, 990, 1.0, "#5E8A3E")
            + tuft(1700, 1000, 1.2, "#5E8A3E") + tuft(1900, 980, 1.0, "#5E8A3E") + '</g>')
    out.append(mk("dryland", "field-near", near, (960, 1020), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: near grassy humps, lower left and lower right corners. Nearest land layer (in front of people)."))
    # Noah's house (mud brick, flat roof, wooden door), origin = bottom centre
    hs = (f'<g {B}><path d="M-170,0 L-166,-210 L166,-212 L170,0 Z" fill="#E2C49A"/></g>'
          f'<g {L}><rect x="-182" y="-230" width="364" height="26" rx="6" fill="#A0674A"/>'
          + "".join(f'<circle cx="{-150 + i * 60}" cy="-200" r="6" fill="#7A4E36"/>' for i in range(6))
          + '</g>'
          f'<g {L}><path d="M-120,0 L-120,-120 A40,40 0 0 1 -40,-120 L-40,0 Z" fill="#8A5A3A"/>'
          f'<path d="M-80,-152 L-80,-6" stroke="#6E4029" stroke-width="3"/>'
          f'<rect x="30" y="-160" width="80" height="60" rx="10" fill="#6E4029"/><rect x="38" y="-154" width="64" height="48" rx="8" fill="#8E6A4A"/>'
          f'<rect x="24" y="-104" width="92" height="9" rx="4" fill="#C9A878"/></g>'
          # awning + pot + jar by the wall
          + f'<g {L}>' + "".join(f'<rect x="{10 + i * 24}" y="-196" width="24" height="22" fill="{"#C2604A" if i % 2 else "#F1E4C8"}"/>'
                                 for i in range(6))
          + '<path d="M10,-174 ' + " ".join(f"q12,12 24,0" for i in range(6)) + ' Z" fill="#C2604A"/></g>'
          f'<g {L}><path d="M130,0 C120,-20 122,-44 140,-52 L156,-52 C174,-44 176,-20 166,0 Z" fill="#C47A50"/>'
          f'<ellipse cx="148" cy="-54" rx="20" ry="6" fill="#A85E3A"/>'
          f'<path d="M140,-56 q-8,-26 4,-40 M150,-56 q4,-30 16,-36 M146,-56 q-2,-24 -16,-30" stroke="#5E9F62" stroke-width="6" '
          f'fill="none" stroke-linecap="round"/></g>')
    out.append(mk("dryland", "house-noah", hs, (0, 0), pad=24,
                  use=U + "Noah's house (beats 1-2): warm mud-brick, flat roof with beam ends, a wooden door, a window, a striped "
                          "awning and a potted plant. Origin = bottom centre (on the field ~ y 800-860). Beat 2: a small light/glow-disc "
                          "above it (never on a person)."))
    tent = (f'<g {B}><path d="M-200,0 L-150,-150 L0,-190 L150,-150 L200,0 Z" fill="#7A5A44"/></g>'
            f'<g {L}>' + "".join(f'<path d="M{-200 + i * 50},0 L{-150 + i * 37.5:.0f},-{150 + min(i, 8 - i) * 10} '
                                 f'L{-112 + i * 37.5:.0f},-{150 + min(i + 1, 7 - i) * 10} L{-150 + i * 50},0 Z" '
                                 f'fill="{"#E9DCC1" if i % 2 else "#6E5240"}"/>' for i in range(8)) + '</g>'
            f'<g {L}><path d="M-40,0 L-20,-120 L20,-120 L40,0 Z" fill="#3E2A20"/><path d="M-20,-120 L-60,-20 L-40,0 Z" fill="#E9DCC1"/></g>'
            f'<g {L}><path d="M-200,0 L-250,-6 M200,0 L250,-6 M-150,-150 L-240,0 M150,-150 L240,0" stroke="#8A6A4A" stroke-width="3"/></g>')
    out.append(mk("dryland", "tent", tent, (0, 0), pad=24,
                  use=U + "Striped goat-hair tent with a tied-back flap (the family's home area, next to dryland/house-noah). "
                          "Origin = bottom centre."))
    out.append(mk("dryland", "cypress-a", cypress(420, 150, 1), (0, 0), pad=24,
                  use=U + "Tall cypress-like tree: 'gopher wood' (4.1; the wood the ark is made of). Origin = trunk base; sway +-1.5 deg."))
    out.append(mk("dryland", "cypress-b", cypress(320, 130, 2, ("#46814E", "#57975C", "#69A866")), (0, 0), pad=24,
                  use=U + "Shorter cypress (pair with cypress-a in clumps of 2-3). Origin = trunk base."))
    stump = (f'<g {B}><path d="M-46,0 C-44,-30 -40,-56 -38,-70 L38,-70 C40,-56 44,-30 46,0 Q0,8 -46,0 Z" fill="#8A5A3A"/>'
             f'<path d="M-60,0 C-54,-8 -48,-10 -40,-12 L-40,0 Z M60,0 C54,-8 48,-10 40,-12 L40,0 Z" fill="#7A4E30"/></g>'
             f'<g {L}><ellipse cx="0" cy="-70" rx="40" ry="13" fill="#E2B988"/></g>'
             + flat('<ellipse cx="0" cy="-70" rx="26" ry="8" fill="none" stroke="#C99A66" stroke-width="2.4"/>'
                    '<ellipse cx="0" cy="-70" rx="12" ry="4" fill="none" stroke="#C99A66" stroke-width="2.4"/>'))
    out.append(mk("dryland", "stump", stump, (0, 0), pad=20,
                  use=U + "A cut stump with rings (Noah cut the gopher wood). Origin = base centre. No axe shown."))
    logs = (f'<g {B}>' + "".join(f'<rect x="{x - 130}" y="{y - 22}" width="260" height="44" rx="22" fill="#8A5A3A"/>'
                                 for x, y in ((-40, -22), (40, -22), (0, -62))) + '</g>'
            f'<g {L}>' + "".join(f'<ellipse cx="{x + 128}" cy="{y}" rx="16" ry="21" fill="#E2B988"/>'
                                 f'<ellipse cx="{x + 128}" cy="{y}" rx="7" ry="10" fill="none" stroke="#C99A66" stroke-width="2"/>'
                                 for x, y in ((-40, -22), (40, -22), (0, -62))) + '</g>')
    out.append(mk("dryland", "log-pile", logs, (0, 0), pad=20,
                  use=U + "Three cut gopher-wood logs, stacked (beat 4 / 7). Origin = bottom centre."))
    return out


# ================================================================ ARK (rig)
TIP, FLAT_B, FLAT_T = 600.0, 430.0, 470.0
DECK1, DECK2 = -150.0, -245.0          # the three levels: keel..DECK1, DECK1..DECK2, DECK2..rail
SPLIT = -185.0                          # planks-low / planks-high


def hull_top(x):
    a = abs(x)
    if a <= FLAT_T:
        return -330.0
    return -330.0 - 110.0 * ((a - FLAT_T) / (TIP - FLAT_T)) ** 1.5


def hull_bot(x):
    a = abs(x)
    if a <= FLAT_B:
        return -40.0
    return -40.0 - 400.0 * ((a - FLAT_B) / (TIP - FLAT_B)) ** 2


def hull_poly(k=1.0, inset=0.0):
    xs = [i * 5.0 - TIP for i in range(int(2 * TIP / 5) + 1)]
    top = [(x * k, (hull_top(x) + inset) * k) for x in xs if hull_top(x) + inset < hull_bot(x) - inset]
    bot = [(x * k, (hull_bot(x) - inset) * k) for x in reversed(xs) if hull_top(x) + inset < hull_bot(x) - inset]
    pts = top + bot
    return "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + " Z"


def plank_rows(y0, y1, x0=-640, x1=640, seed=0):
    s, i = "", 0
    y = y0
    while y > y1:
        s += f'<rect x="{x0}" y="{y - 30:.0f}" width="{x1 - x0}" height="31" fill="{WOOD[(i + seed) % len(WOOD)]}"/>'
        s += f'<rect x="{x0}" y="{y - 30:.0f}" width="{x1 - x0}" height="3" fill="{SEAM}" opacity="0.7"/>'
        off = 70 if i % 2 else 0
        s += "".join(f'<rect x="{bx}" y="{y - 30:.0f}" width="3" height="30" fill="{SEAM}" opacity="0.55"/>'
                     for bx in range(int(x0) + 160 + off, int(x1), 260))
        s += "".join(f'<circle cx="{px}" cy="{y - 15:.0f}" r="3" fill="{SEAM}"/>' for px in range(int(x0) + 100 + off, int(x1), 130))
        y -= 30
        i += 1
    return s


def wale(y, x0=-640, x1=640):
    return (f'<rect x="{x0}" y="{y - 7}" width="{x1 - x0}" height="14" fill="#6E4029"/>'
            f'<rect x="{x0}" y="{y - 7}" width="{x1 - x0}" height="3" fill="#8A5536"/>')


DOOR_X, DOOR_W, DOOR_SILL, DOOR_TOP = -170.0, 130.0, -60.0, -232.0


def door_path(inset=0.0):
    x0, x1 = DOOR_X - DOOR_W / 2 + inset, DOOR_X + DOOR_W / 2 - inset
    r = (x1 - x0) / 2
    return (f'M{x0:.0f},{DOOR_SILL - inset * 0.3:.0f} L{x0:.0f},{DOOR_TOP + r:.0f} A{r:.0f},{r:.0f} 0 0 1 {x1:.0f},{DOOR_TOP + r:.0f} '
            f'L{x1:.0f},{DOOR_SILL - inset * 0.3:.0f} Z')


ANCHOR = '<rect x="-2" y="-30" width="4" height="30" fill="none"/>'   # keeps the rig origin (ground) inside the box
RAMP = dict(p1=(-500.0, 6.0), p2=(DOOR_X - DOOR_W / 2 + 2, DOOR_SILL), p3=(DOOR_X + DOOR_W / 2 - 2, DOOR_SILL), p4=(-360.0, 14.0))


def specs_ark():
    out = []
    U = ("Ep03 ark RIG: every ark part shares one origin = the ground under the middle of the keel; give all parts the same "
         "x, y (and scale). Hull 1200 fpx long, rail at y -330, cabin roof top y -545. Draw order: shadow, blocks, cabin, roof, "
         "ribs, planks-low, planks-high, pitch-coat, door, ramp. ")
    hull = hull_poly()
    out.append(mk("ark", "shadow", '<ellipse cx="0" cy="6" rx="660" ry="30" fill="#2E4420" opacity="0.32" filter="url(#blur6)"/>',
                  (0, 0), shadow=False, pad=30, use=U + "Soft ground shadow under the ark (frame ark-ground-shadow)."))
    blocks = f'<g {B}>' + "".join(
        f'<rect x="{x - 34}" y="-20" width="68" height="20" rx="3" fill="#8C5638"/><rect x="{x - 26}" y="-42" width="52" height="24" rx="3" fill="#A06844"/>'
        for x in (-380, -190, 0, 190, 380)) + '</g>'
    blocks += f'<g {L}>' + "".join(f'<path d="M{x - 30},-10 L{x + 30},-10 M{x - 22},-30 L{x + 22},-30" stroke="{SEAM}" stroke-width="2.4" opacity="0.6"/>'
                                   for x in (-380, -190, 0, 190, 380)) + '</g>'
    out.append(mk("ark", "blocks", blocks, (0, 0), pad=20,
                  use=U + "Wooden support blocks under the keel: the boat is being built on dry land (8.1)."))
    # ribs: keel, ribs, two stringers, stem and stern posts (stage 1 = the frame)
    keel = "M" + " L".join(f"{x:.0f},{hull_bot(x) + 2:.0f}" for x in range(-600, 601, 10))
    ribs = "".join(f'<path d="M{x},{hull_bot(x) - 2:.0f} L{x},{hull_top(x) + 4:.0f}"/>' for x in range(-540, 541, 60))
    def half_w(y):   # where the hull's bottom curve reaches height y (stringers stop inside the hull)
        return FLAT_B + (TIP - FLAT_B) * math.sqrt(max(0.0, (-40.0 - y) / 400.0)) - 18
    strs = "".join(f'<path d="M{-half_w(y):.0f},{y} L{half_w(y):.0f},{y}"/>' for y in (-326, DECK1, DECK2))
    posts = "".join(f'<path d="M{s * 560},{hull_bot(560) + 4:.0f} C{s * 590},{-300} {s * 600},{-420} {s * 618},{-462}"/>' for s in (-1, 1))
    rs = (f'<g {B}><g fill="none" stroke="{RIB}" stroke-width="16" stroke-linecap="round">{ribs}</g>'
          f'<g fill="none" stroke="{RIBD}" stroke-width="13" stroke-linecap="round">{strs}</g>'
          f'<path d="{keel}" fill="none" stroke="{RAIL}" stroke-width="26" stroke-linecap="round"/>'
          f'<g fill="none" stroke="{RAIL}" stroke-width="20" stroke-linecap="round">{posts}</g></g>'
          f'<g {L}><circle cx="-620" cy="-466" r="11" fill="{RAIL}"/><circle cx="620" cy="-466" r="11" fill="{RAIL}"/></g>'
          + flat("".join(f'<circle cx="{x}" cy="{y}" r="3.4" fill="{SEAM}"/>' for x in range(-540, 541, 60) for y in (DECK1, DECK2))))
    out.append(mk("ark", "ribs", ANCHOR + rs, (0, 0), pad=24,
                  use=U + "Stage 1, the frame: keel, curved ribs, deck stringers, stem and stern posts. Alone = the skeleton "
                          "Noah starts with (7.3); stays under the planks afterwards."))
    lowclip = f'<defs><clipPath id="ak-low"><rect x="-700" y="{SPLIT - 1}" width="1400" height="300"/></clipPath><clipPath id="ak-hull"><path d="{hull}"/></clipPath></defs>'
    low = lowclip + (f'<g {B}><g clip-path="url(#ak-hull)"><g clip-path="url(#ak-low)">{plank_rows(-38, SPLIT - 40)}'
                     f'{wale(DECK1)}</g></g></g>')
    out.append(mk("ark", "planks-low", ANCHOR + low, (0, 0), pad=24,
                  use=U + "Stage 2, half hull: gopher-wood planks from the keel up to y -185, the first-level wale at y -150. "
                          "Ribs above stay visible."))
    highclip = (f'<defs><clipPath id="ak-high"><rect x="-700" y="-520" width="1400" height="{520 + SPLIT + 1}"/></clipPath>'
                f'<clipPath id="ak-hull2"><path d="{hull}"/></clipPath></defs>')
    railp = ("M" + " L".join(f"{x:.0f},{hull_top(x) + 7:.0f}" for x in range(-596, 597, 8)))
    vents = "".join(f'<rect x="{x - 14}" y="-302" width="28" height="22" rx="5" fill="#4A2C1E"/>' for x in range(-360, 361, 120))
    high = highclip + (f'<g {B}><g clip-path="url(#ak-hull2)"><g clip-path="url(#ak-high)">{plank_rows(SPLIT + 30, -470, seed=3)}'
                       f'{wale(DECK2)}</g></g></g>'
                       f'<g {L}>{vents}</g>'
                       f'<g {L}><path d="{railp}" fill="none" stroke="{RAIL}" stroke-width="16" stroke-linecap="round"/>'
                       f'<circle cx="-604" cy="-448" r="10" fill="{RAIL}"/><circle cx="604" cy="-448" r="10" fill="{RAIL}"/></g>')
    out.append(mk("ark", "planks-high", ANCHOR + high, (0, 0), pad=24,
                  use=U + "Stage 3, full hull: planks from y -185 to the rail, the second-level wale at y -245, a row of small "
                          "vents on the third level, the rail along the top with knobs on the posts. With planks-low = the hull."))
    pc = (f'<defs><clipPath id="ak-pc"><path d="{hull}"/></clipPath></defs>'
          + flat(f'<path d="{hull}" fill="{PITCH}" opacity="0.5"/>'
                 f'<g clip-path="url(#ak-pc)" fill="none" stroke="#FFF4DC" stroke-linecap="round" opacity="0.2">'
                 # glossy sheen: soft horizontal highlights along the planks (never diagonal streaks, which could read as rain)
                 + "".join(f'<path d="M{x},{y} Q{x + w / 2},{y - 5} {x + w},{y}" stroke-width="{sw}"/>'
                           for x, y, w, sw in ((-430, -300, 260, 7), (-80, -292, 340, 9), (300, -296, 200, 6),
                                               (-380, -205, 220, 6), (60, -200, 300, 8), (-200, -110, 260, 6), (240, -105, 180, 5)))
                 + '</g>'))
    out.append(mk("ark", "pitch-coat", ANCHOR + pc, (0, 0), shadow=False, pad=8,
                  use=U + "The pitch coat (6:14, 4.5 'thick and sticky'): a dark glossy overlay over the whole hull with soft "
                          "shine streaks. Fade 0 -> 1 (or wipe with a clip) over planks-high; the planks still show through."))
    cab = (f'<g {B}><rect x="-400" y="-458" width="800" height="140" fill="{CABIN}"/>'
           + "".join(f'<rect x="{x}" y="-458" width="4" height="140" fill="{CABIND}" opacity="0.7"/>' for x in range(-370, 400, 44))
           + '</g>'
           f'<g {L}>' + "".join(f'<rect x="{x - 28}" y="-432" width="56" height="44" rx="8" fill="#4A2C1E"/>'
                                f'<rect x="{x - 28}" y="-432" width="56" height="44" rx="8" fill="#F0B56A" opacity="0.22"/>'
                                for x in (-300, -150, 0, 150, 300)) + '</g>')
    out.append(mk("ark", "cabin", ANCHOR + cab, (0, 0), pad=20,
                  use=U + "Stage 4a: the cabin on the deck with five windows (the top level). Draw BEFORE the planks so the rail "
                          "covers its bottom edge."))
    roof_d = "M-450,-446 L-370,-540 L380,-540 L460,-446 Z"
    roof = (f'<defs><clipPath id="ak-roof"><path d="{roof_d}"/></clipPath></defs>'
            f'<g {B}><path d="{roof_d}" fill="{ROOF}"/></g>'
            f'<g {L}><g clip-path="url(#ak-roof)">' + "".join(f'<path d="M{-450 + (446 - y) * 0.85:.0f},{-y} L{460 - (446 - y) * 0.85:.0f},{-y} '
                                 f'L{460 - (446 - y + 6) * 0.85:.0f},{-y + 6} L{-450 + (446 - y + 6) * 0.85:.0f},{-y + 6} Z" fill="{ROOFD}"/>'
                                 for y in (470, 496, 522)) + '</g></g>'
            f'<g {L}><rect x="-462" y="-452" width="934" height="14" rx="5" fill="{RAIL}"/><rect x="-376" y="-548" width="762" height="12" '
            f'rx="5" fill="{RAILD}"/></g>')
    out.append(mk("ark", "roof", ANCHOR + roof, (0, 0), pad=20,
                  use=U + "Stage 4b: the roof (6:16) over the cabin, plank bands, eave and ridge strips. Pop on after the cabin."))
    dc = (f'<g {B}><path d="{door_path(-6)}" fill="#7A4A2C"/></g>'
          f'<g {L}><path d="{door_path(4)}" fill="#946040"/></g>'
          + flat(f'<path d="M{DOOR_X - 30},{DOOR_TOP + 40} L{DOOR_X - 30},{DOOR_SILL - 8} M{DOOR_X + 30},{DOOR_TOP + 40} '
                 f'L{DOOR_X + 30},{DOOR_SILL - 8}" stroke="{SEAM}" stroke-width="3"/>'
                 f'<path d="M{DOOR_X - 56},{DOOR_SILL - 40} L{DOOR_X + 56},{DOOR_TOP + 70}" stroke="#6E4029" stroke-width="10" '
                 f'stroke-linecap="round"/><circle cx="{DOOR_X + 40}" cy="{(DOOR_SILL + DOOR_TOP) / 2:.0f}" r="6" fill="#E9C46A"/>'))
    out.append(mk("ark", "door-closed", ANCHOR + dc, (0, 0), pad=16,
                  use=U + "The door in the side (6:16), closed: a planked arched panel with a cross brace. Stages 3-4."))
    do = (f'<defs><radialGradient id="ak-dg" cx="{DOOR_X}" cy="{DOOR_SILL - 50}" r="110" gradientUnits="userSpaceOnUse">'
          f'<stop offset="0" stop-color="#B98A5A"/><stop offset="1" stop-color="#4A2C1E"/></radialGradient></defs>'
          f'<g {B}><path d="{door_path(-8)}" fill="{RAIL}"/></g>'
          f'<g {L}><path d="{door_path(4)}" fill="url(#ak-dg)"/></g>'
          + flat(f'<path d="M{DOOR_X - DOOR_W / 2 + 10},{DOOR_SILL - 14} L{DOOR_X + DOOR_W / 2 - 10},{DOOR_SILL - 14}" stroke="#6E4029" '
                 f'stroke-width="4" opacity="0.6"/>'))
    out.append(mk("ark", "door-open", ANCHOR + do, (0, 0), pad=16,
                  use=U + "The finished ark's side door, open: a framed doorway with a softly lit wooden inside (ordinary "
                          "inside light, not God's light). Beats 9-10. Nobody goes in (boarding is Ep04)."))
    p1, p2, p3, p4 = RAMP["p1"], RAMP["p2"], RAMP["p3"], RAMP["p4"]
    top = f'M{p1[0]},{p1[1]} L{p2[0]},{p2[1]} L{p3[0]},{p3[1]} L{p4[0]},{p4[1]} Z'
    side = f'M{p4[0]},{p4[1]} L{p3[0]},{p3[1]} L{p3[0]},{p3[1] + 16} L{p4[0]},{p4[1] + 16} Z'
    slats = ""
    for i in range(1, 10):
        t = i / 10
        ax, ay = p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t
        bx, by = p4[0] + (p3[0] - p4[0]) * t, p4[1] + (p3[1] - p4[1]) * t
        slats += f'<path d="M{ax:.0f},{ay:.0f} L{bx:.0f},{by:.0f}" stroke="#7A4A2C" stroke-width="5" stroke-linecap="round"/>'
    ramp = f'<g {B}><path d="{side}" fill="{RAIL}"/><path d="{top}" fill="#B07A4C"/></g><g {L}>{slats}</g>'
    out.append(mk("ark", "ramp", ANCHOR + ramp, (0, 0), pad=20,
                  use=U + f"The ramp from the open door's sill down to the ground on the left (frame L8). Top surface corners "
                          f"(rig fpx): ground {p1}, {p4}; sill {p2}, {p3}. Animals gather at its foot; nobody boards (Ep04)."))
    # ladder (prop), origin = foot centre; lean it with rotate
    ladder = (f'<g {B}><rect x="-40" y="-380" width="12" height="380" rx="5" fill="#9C6C40"/>'
              f'<rect x="28" y="-380" width="12" height="380" rx="5" fill="#9C6C40"/></g>'
              f'<g {L}>' + "".join(f'<rect x="-34" y="{-30 - i * 48}" width="68" height="10" rx="4" fill="#B88452"/>' for i in range(8)) + '</g>')
    out.append(mk("ark", "ladder", ladder, (0, 0), pad=16,
                  use="Ep03 prop: a wooden ladder, origin = foot centre, drawn upright; lean it against the hull with rotate 8-14 deg."))
    out.append(mk("ark", "plank", f'<g {B}>{plank_icon(0, 0, 0, 2.1)}</g>', (0, 0), pad=16,
                  use="Ep03 prop: one gopher-wood plank (~300x55 fpx), origin = centre. Cold open: pops up beside Pip; beat 4."))
    stack = f'<g {B}>' + "".join(f'<g transform="translate({dx} {-28 - i * 26})">{plank_icon(0, 0, 0, 2.0)}</g>'
                                 for i, dx in enumerate((0, 8, -6, 4, -10, 6))) + '</g>'
    stack += f'<g {L}><rect x="-110" y="-166" width="14" height="166" rx="5" fill="#6E4029"/><rect x="96" y="-166" width="14" height="166" rx="5" fill="#6E4029"/></g>'
    out.append(mk("ark", "plank-stack", stack, (0, 0), pad=16,
                  use="Ep03 prop: a stack of six planks with two binding cords, origin = bottom centre (beat 4, beside the build)."))
    saw = (f'<g {B}><path d="M-150,-14 L110,-20 L110,10 L-150,6 Z" fill="#B9B8B0"/>'
           f'<path d="M100,-34 C130,-34 150,-20 150,0 C150,20 130,30 100,28 Z" fill="#8A5A3A"/></g>'
           f'<g {L}><path d="M-150,6 ' + " ".join(f"L{x + 8},{16} L{x + 16},6" for x in range(-150, 100, 16)) + ' L110,10 L-150,6 Z" fill="#9E9C94"/>'
           f'<ellipse cx="124" cy="-2" rx="10" ry="12" fill="#E9DCC1"/></g>')
    out.append(mk("ark", "saw", saw, (0, 0), pad=16,
                  use="Ep03 prop: a hand saw (bronze-grey blade, wooden handle), origin = centre (beat 4). Rock it +-6 deg to saw."))
    pot = (f'<g {B}><path d="M-70,-110 L70,-110 L58,-4 Q0,8 -58,-4 Z" fill="#8A5A3A"/></g>'
           f'<g {L}><path d="M-70,-110 L70,-110 L68,-92 L-68,-92 Z" fill="#6E4029"/><path d="M-64,-40 L64,-40 L62,-28 L-62,-28 Z" fill="#6E4029"/></g>'
           f'<g {L}><ellipse cx="0" cy="-110" rx="66" ry="14" fill="{PITCH}"/>'
           f'<path d="M-40,-104 C-42,-84 -36,-74 -40,-66 C-46,-74 -48,-90 -46,-104 Z M30,-104 C32,-92 28,-86 30,-80 C24,-86 22,-96 24,-104 Z" fill="{PITCH}"/></g>'
           f'<g {L}><path d="M20,-116 L54,-200" stroke="#9C6C40" stroke-width="10" stroke-linecap="round"/></g>'
           + flat('<path d="M-30,-114 Q-10,-120 10,-116" stroke="#FFF4DC" stroke-width="3" opacity="0.35" fill="none" stroke-linecap="round"/>'))
    out.append(mk("ark", "pitch-pot", pot, (0, 0), pad=16,
                  use="Ep03 prop: a wooden pot of thick dark pitch (6:14), drips over the rim, a brush handle standing in it. "
                      "Origin = bottom centre (beat 4)."))
    brush = (f'<g {B}><rect x="-6" y="-120" width="12" height="120" rx="5" fill="#9C6C40"/></g>'
             f'<g {L}><path d="M-16,-4 L16,-4 L18,40 Q0,50 -18,40 Z" fill="#C9A878"/><path d="M-18,22 L18,22 L18,40 Q0,50 -18,40 Z" fill="{PITCH}"/>'
             f'<rect x="-18" y="-10" width="36" height="10" rx="3" fill="#6E4029"/></g>')
    out.append(mk("ark", "pitch-brush", brush, (0, -60), pad=16,
                  use="Ep03 prop: a brush with pitch on its bristles, drawn handle-up; pivot = the middle of the handle (the grip). "
                      "Sweep it +-20 deg over a plank while ark/pitch-coat fades in."))
    # cut-away plan: three levels with rooms (6:14, 6:16)
    inner = hull_poly(inset=18)
    cut = (f'<defs><clipPath id="ak-cut"><path d="{inner}"/></clipPath></defs>'
           f'<g {B}><path d="{hull}" fill="{RAIL}"/></g>'
           f'<g {L}><path d="{inner}" fill="#EBD3A6"/></g>'
           f'<g {L}><g clip-path="url(#ak-cut)">'
           f'<rect x="-640" y="{DECK1 - 7}" width="1280" height="14" fill="#8A5536"/><rect x="-640" y="{DECK2 - 7}" width="1280" height="14" fill="#8A5536"/>'
           + "".join(f'<rect x="{x - 5}" y="{y0}" width="10" height="{y1 - y0}" fill="#9A6240"/>'
                     for y0, y1, xs in ((DECK1, -40, (-300, -60, 180, 400)), (DECK2, DECK1, (-360, -120, 120, 360)),
                                        (-330, DECK2, (-240, 0, 240)))
                     for x in xs)
           + '</g></g>'
           # little stores in the rooms: hay (bottom), sacks and jars (middle), nests (top)
           + f'<g {L}>' + "".join(f'<path d="M{x - 56},-58 Q{x - 40},-118 {x},-122 Q{x + 40},-118 {x + 56},-58 Z" fill="#E9C46A"/>'
                     f'<rect x="{x - 50}" y="-96" width="100" height="9" rx="4" fill="#A67635"/>' for x in (-400, -180, 60, 300))
           + "".join(f'<g transform="translate({x} {DECK1 - 8}) scale(1.7) translate({-x} {-(DECK1 - 8)})">'
                     f'<path d="M{x - 18},{DECK1 - 8} C{x - 22},{DECK1 - 40} {x + 22},{DECK1 - 40} {x + 18},{DECK1 - 8} Z" fill="#C9A878"/>'
                     f'<path d="M{x + 30},{DECK1 - 8} L{x + 28},{DECK1 - 36} Q{x + 40},{DECK1 - 44} {x + 52},{DECK1 - 36} L{x + 50},{DECK1 - 8} Z" fill="#C47A50"/></g>'
                     for x in (-260, -20, 220))
           + "".join(f'<path d="M{x - 34},{DECK2 - 8} Q{x},{DECK2 + 6} {x + 34},{DECK2 - 8} Q{x},{DECK2 - 20} {x - 34},{DECK2 - 8} Z" fill="#B88452"/>'
                     f'<ellipse cx="{x - 8}" cy="{DECK2 - 16}" rx="8" ry="10" fill="#FBF6EC"/><ellipse cx="{x + 9}" cy="{DECK2 - 15}" rx="8" ry="10" fill="#F3E7CF"/>'
                     for x in (-320, -120, 120, 320)) + '</g>'
           # cabin + roof on top
           + f'<g {B}><rect x="-400" y="-440" width="800" height="114" fill="{CABIN}"/></g>'
           + f'<g {L}>' + "".join(f'<rect x="{x - 24}" y="-420" width="48" height="36" rx="7" fill="#4A2C1E"/>' for x in (-280, -140, 0, 140, 280)) + '</g>'
           + f'<g {L}><path d="M-450,-430 L-370,-520 L380,-520 L460,-430 Z" fill="{ROOF}"/></g>'
           + f'<g {L}><path d="M{DOOR_X - 60},-58 L{DOOR_X - 60},-200 A60,60 0 0 1 {DOOR_X + 60},-200 L{DOOR_X + 60},-58" fill="none" '
           f'stroke="#6E4029" stroke-width="6" stroke-dasharray="14 10"/></g>')
    out.append(mk("ark", "cutaway", ANCHOR + cut, (0, 0), pad=20,
                  use="Ep03 prop (not part of the rig): the ark cut open to show the lower, second and third levels (6:16) with "
                      "rooms (6:14): hay on the lower level, sacks and jars in the middle, little nests on top, cabin and roof "
                      "above, the side door dashed. No labels or numbers. Origin = bottom centre (~1220 x 560 fpx). Beat 5.7."))
    return out


# ================================================================ MEASURE
CUBIT = 67.0   # person units: elbow -> wrist 36 (figures.LF) + open hand ~31 (palm + longest finger)


def specs_measure():
    out = []
    U = "Ep03 cubit (5.3): "
    # in person units (figures frame, stageScale 1): along +x from the elbow (0, 0)
    marks = "".join(f'<path d="M{x:.1f},-5 L{x:.1f},{-1 if i % 2 else 2}" stroke="#8A6A52" stroke-width="1.4" stroke-linecap="round"/>'
                    for i, x in enumerate([CUBIT * j / 6 for j in range(1, 6)]))
    ruler = (f'<g {FAM_B}><path d="M0,-6 L{CUBIT},-6 L{CUBIT},6 L0,6 Z" fill="#F3E7CF"/></g>'
             f'<g {FAM_FLAT}>{marks}'
             f'<rect x="0" y="-6" width="3" height="12" fill="#C2402F"/><rect x="{CUBIT - 3}" y="-6" width="3" height="12" fill="#C2402F"/></g>')
    out.append(dict(name="measure/cubit-ruler", svg=ruler, pivot=(0, 0), shadow=True, meta={"stageScale": 1}))
    USE["measure/cubit-ruler"] = (U + "a cream paper ruler exactly ONE CUBIT long on a <Person> at the same scale (67 person "
                                  "units = elbow to middle fingertip), red ends, five small ticks, no numbers. Pivot = the elbow end; "
                                  "it runs along +x. Lay it along Noah's forearm (same x, y, scale and rotation as the forearm) or "
                                  "beside Pip's wing (5.4).")
    br = (f'<g {FAM_FLAT}><path d="M4,0 L{CUBIT - 4},0" stroke="#C2402F" stroke-width="2.2" stroke-dasharray="4 3" stroke-linecap="round"/>'
          f'<path d="M0,-7 L0,7 M{CUBIT},-7 L{CUBIT},7" stroke="#C2402F" stroke-width="2.6" stroke-linecap="round"/>'
          f'<circle cx="0" cy="0" r="3" fill="#C2402F"/><circle cx="{CUBIT}" cy="0" r="3" fill="#C2402F"/></g>')
    out.append(dict(name="measure/cubit-bracket", svg=br, pivot=(0, 0), shadow=False, meta={"stageScale": 1}))
    USE["measure/cubit-bracket"] = (U + "a dashed red measuring line with end ticks, one cubit long (same rig as cubit-ruler); "
                                    "draw it just above the forearm from elbow to fingertip, growing scaleX 0 -> 1.")
    # football field and ark outline (fpx, KS), shared baseline: pivot = left end, bottom
    FL = 480
    stripes = "".join(f'<rect x="{x - 2.5}" y="-122" width="5" height="114" fill="#FFF6E0" opacity="0.9"/>'
                      for x in [48 + i * (FL - 96) / 10 for i in range(11)])
    field = (f'<g {B}><rect x="0" y="-130" width="{FL}" height="130" rx="10" fill="#6FA34E"/></g>'
             f'<g {L}><rect x="0" y="-130" width="48" height="130" rx="10" fill="#5E9142"/>'
             f'<rect x="{FL - 48}" y="-130" width="48" height="130" rx="10" fill="#5E9142"/></g>'
             + flat(stripes + f'<rect x="6" y="-124" width="{FL - 12}" height="118" rx="7" fill="none" stroke="#FFF6E0" stroke-width="4"/>'))
    out.append(mk("measure", "field", field, (0, 0), pad=16,
                  use=U + f"one football field as a green paper strip ({FL} x 130 fpx) with white yard stripes and an outline, "
                          "no numbers or words. Pivot = left end, bottom. 5.5: unroll it (scaleX 0 -> 1 from the left), then a "
                          "second field strip half-covered, next to measure/ark-outline (1.5 fields long) on the same baseline."))
    k = 1.5 * FL / 1220.0     # the ark outline is the rig's hull + cabin + roof, scaled to 1.5 fields
    sil_hull = hull_poly(k)
    sil = (f'<g transform="translate({TIP * k:.1f} 0)"><g {B}><path d="{sil_hull}" fill="#A06844"/>'
           f'<rect x="{-400 * k:.1f}" y="{-458 * k:.1f}" width="{800 * k:.1f}" height="{130 * k:.1f}" fill="#B88452"/>'
           f'<path d="M{-450 * k:.1f},{-446 * k:.1f} L{-370 * k:.1f},{-540 * k:.1f} L{380 * k:.1f},{-540 * k:.1f} L{460 * k:.1f},{-446 * k:.1f} Z" fill="#8E5A36"/></g>'
           + flat(f'<path d="{sil_hull}" fill="none" stroke="#FFF4DC" stroke-width="4" stroke-dasharray="12 9" opacity="0.8"/>'
                  f'<path d="M{-TIP * k:.1f},{-40 * k:.1f} L{TIP * k:.1f},{-40 * k:.1f}" stroke="#6E4029" stroke-width="3" opacity="0.6"/>')
           + '</g>')
    out.append(mk("measure", "ark-outline", '<rect x="0" y="-30" width="4" height="30" fill="none"/>' + sil, (0, 0), pad=16,
                  use=U + f"the ark as a flat paper silhouette with a dashed cream outline, exactly 1.5x measure/field long "
                          f"({1.5 * FL:.0f} fpx, hull bottom at y {-40 * k:.0f}). Pivot = left end (bow tip x), ground line y 0. "
                          "Put it at the same y as the field strips, same scale."))
    return out


# ================================================================ FOOD
def specs_food():
    out = []
    U = "Ep03 food stores (6:21), origin = bottom centre. "

    def basket(top):
        return (f'<g {B}><path d="M-80,-70 L80,-70 C76,-24 56,0 0,0 C-56,0 -76,-24 -80,-70 Z" fill="#C9984F"/></g>'
                f'<g {L}>{top}</g>'
                f'<g {L}><ellipse cx="0" cy="-70" rx="82" ry="12" fill="#B88640"/></g>'
                + flat("".join(f'<path d="M{-76 + j * 3},{y} Q0,{y + 10} {76 - j * 3},{y}" fill="none" stroke="#A67635" stroke-width="2.6"/>'
                               for j, y in enumerate((-54, -38, -22))))
                + flat("".join(f'<path d="M{x},-66 L{x * 0.8:.0f},-6" stroke="#A67635" stroke-width="2" opacity="0.6"/>' for x in (-50, -20, 10, 40))))
    grain = (f'<path d="M-72,-72 C-60,-118 60,-118 72,-72 Z" fill="#E9C46A"/>'
             + "".join(f'<ellipse cx="{x}" cy="{y}" rx="5" ry="3" fill="#D9A845" transform="rotate({a} {x} {y})"/>'
                       for x, y, a in ((-40, -86, 20), (-12, -100, -10), (20, -94, 30), (44, -82, -20), (0, -80, 10), (-26, -78, -30))))
    out.append(mk("food", "basket-grain", basket(grain), (0, 0), pad=16, use=U + "A woven basket heaped with golden grain."))
    fruit = (f'<circle cx="-40" cy="-84" r="22" fill="#C2402F"/><circle cx="-4" cy="-96" r="24" fill="#E9A23B"/>'
             f'<circle cx="34" cy="-84" r="21" fill="#7A3F5C"/><circle cx="58" cy="-74" r="14" fill="#8C4A6A"/>'
             f'<ellipse cx="10" cy="-76" rx="18" ry="14" fill="#A9B65A"/>'
             f'<path d="M-4,-118 q6,-12 16,-10" stroke="#5E9F62" stroke-width="5" fill="none" stroke-linecap="round"/>')
    out.append(mk("food", "basket-fruit", basket(fruit), (0, 0), pad=16,
                  use=U + "A woven basket of fruit (pomegranate, figs, a melon, grapes)."))
    sack = (f'<g {B}><path d="M-60,0 C-76,-40 -70,-110 -34,-140 L34,-140 C70,-110 76,-40 60,0 Q0,10 -60,0 Z" fill="#D2B98E"/></g>'
            f'<g {L}><path d="M-34,-140 C-30,-160 -40,-176 -24,-182 C-10,-170 10,-170 24,-182 C40,-176 30,-160 34,-140 Z" fill="#C2A97E"/>'
            f'<rect x="-38" y="-146" width="76" height="12" rx="5" fill="#8A5A3A"/></g>'
            + flat('<path d="M-40,-90 q20,10 40,0 M-30,-50 q20,8 46,0" stroke="#B49A70" stroke-width="2.4" fill="none" stroke-linecap="round"/>'))
    out.append(mk("food", "sack", sack, (0, 0), pad=16, use=U + "A tied burlap sack of grain."))
    out.append(mk("food", "sacks-pair", f'<g transform="translate(-50 0) scale(0.9)">{sack}</g><g transform="translate(46 6) scale(0.8)">{sack}</g>',
                  (0, 0), pad=16, use=U + "Two sacks leaning together."))
    jar = (f'<g {B}><path d="M-30,-130 L30,-130 C30,-110 56,-96 58,-60 C60,-24 40,0 0,0 C-40,0 -60,-24 -58,-60 C-56,-96 -30,-110 -30,-130 Z" fill="#C47A50"/></g>'
           f'<g {L}><rect x="-36" y="-144" width="72" height="18" rx="7" fill="#A85E3A"/>'
           f'<path d="M-52,-72 Q0,-60 52,-72 L54,-62 Q0,-50 -54,-62 Z" fill="#E9C9A0"/></g>')
    out.append(mk("food", "jar", jar, (0, 0), pad=16, use=U + "A round clay storage jar with a lid band and a cream stripe."))
    tall = (f'<g {B}><path d="M-22,-200 L22,-200 C22,-170 50,-150 50,-100 C50,-40 30,0 0,0 C-30,0 -50,-40 -50,-100 C-50,-150 -22,-170 -22,-200 Z" fill="#B86A44"/>'
            f'<path d="M-22,-180 C-50,-180 -52,-150 -40,-140 M22,-180 C50,-180 52,-150 40,-140" fill="none" stroke="#B86A44" stroke-width="9" stroke-linecap="round"/></g>'
            f'<g {L}><rect x="-27" y="-212" width="54" height="16" rx="6" fill="#9A5232"/>'
            + "".join(f'<path d="M-46,{y} Q0,{y + 10} 46,{y}" fill="none" stroke="#E9C9A0" stroke-width="5"/>' for y in (-110, -80)) + '</g>')
    out.append(mk("food", "jar-tall", tall, (0, 0), pad=16, use=U + "A tall two-handled clay jar (oil or water for the trip), cream stripes."))
    hay = (f'<g {B}><path d="M-90,0 C-100,-50 -80,-100 -40,-110 L40,-110 C80,-100 100,-50 90,0 Q0,10 -90,0 Z" fill="#E9C46A"/></g>'
           f'<g {L}><rect x="-94" y="-62" width="188" height="12" rx="5" fill="#A67635"/></g>'
           + flat("".join(f'<path d="M{x},{-100 + abs(x) * 0.2:.0f} L{x + 6},{-8}" stroke="#D9A845" stroke-width="2.4" stroke-linecap="round"/>'
                          for x in range(-70, 80, 20))
                  + '<path d="M-40,-110 l-10,-14 M0,-110 l4,-16 M40,-110 l10,-12" stroke="#E9C46A" stroke-width="4" stroke-linecap="round"/>'))
    out.append(mk("food", "hay", hay, (0, 0), pad=16, use=U + "A tied bundle of hay for the animals."))
    return out


# ================================================================ PAIRS (extra animals)
def specs_pairs():
    out = []
    U = ("Ep03 animal for the pairs (6:19-20), faces right, rig origin = ground between the feet; every part shares it. "
         "Make the pair with a second copy (flipX or offset, scale 0.9-1.05). ")
    ZB, ZS = "#F6F1E6", "#3A3236"
    out.append(mk("pairs", "zebra-legs-far", f'<g {B} fill="#D9D2C4"><rect x="-44" y="-86" width="16" height="84" rx="7"/>'
                  '<rect x="34" y="-86" width="16" height="84" rx="7"/></g>', (3, -86), use=U + "Zebra: far legs. Order: legs-far, tail, body, legs, head."))
    out.append(mk("pairs", "zebra-tail", f'<g {B}><path d="M-64,-118 C-76,-108 -80,-90 -78,-74" fill="none" stroke="{ZB}" stroke-width="6" '
                  f'stroke-linecap="round"/><ellipse cx="-78" cy="-68" rx="6" ry="10" fill="{ZS}"/></g>', (-64, -118), use=U + "Zebra: tail; swish."))
    stripes = "".join(f'<path d="M{x},-150 C{x + 8},-130 {x - 4},-112 {x + 4},-92" fill="none" stroke="{ZS}" stroke-width="8" stroke-linecap="round"/>'
                      for x in (-44, -20, 4, 28, 50))
    out.append(mk("pairs", "zebra-body", f'<defs><clipPath id="zb-c"><ellipse cx="0" cy="-118" rx="70" ry="38"/></clipPath></defs>'
                  f'<g {B}><ellipse cx="0" cy="-118" rx="70" ry="38" fill="{ZB}"/><g clip-path="url(#zb-c)">{stripes}</g></g>',
                  (0, -118), use=U + "Zebra: round striped body."))
    out.append(mk("pairs", "zebra-legs", f'<g {B} fill="{ZB}"><rect x="-56" y="-96" width="17" height="96" rx="8"/>'
                  '<rect x="28" y="-96" width="17" height="96" rx="8"/>'
                  f'<rect x="-57" y="-12" width="19" height="12" rx="4" fill="{ZS}"/><rect x="27" y="-12" width="19" height="12" rx="4" fill="{ZS}"/></g>'
                  + flat(f'<path d="M-56,-60 L-39,-56 M-56,-40 L-39,-36 M28,-60 L45,-56 M28,-40 L45,-36" stroke="{ZS}" stroke-width="5"/>'),
                  (-6, -96), use=U + "Zebra: near legs with little stripes and dark hooves."))
    zh = (f'<g transform="translate(78 -160)"><g {B}><path d="M-46,40 C-40,10 -24,-10 -4,-14 L10,0 C-6,10 -16,30 -18,48 Z" fill="{ZB}"/>'
          f'<path d="M-42,30 C-36,4 -22,-14 -6,-20" fill="none" stroke="{ZS}" stroke-width="9" stroke-linecap="round"/>'
          f'<ellipse cx="6" cy="-2" rx="30" ry="24" fill="{ZB}"/><ellipse cx="-6" cy="-30" rx="7" ry="14" fill="{ZB}" transform="rotate(-20 -6 -30)"/>'
          f'<ellipse cx="12" cy="-32" rx="7" ry="14" fill="{ZB}" transform="rotate(10 12 -32)"/></g>'
          f'<g {L}><ellipse cx="28" cy="8" rx="16" ry="13" fill="#4A4044"/></g>'
          + flat(f'<path d="M-14,-16 L-10,0 M-2,-22 L0,-8" stroke="{ZS}" stroke-width="5" stroke-linecap="round"/>'
                 + bead_eye(6, -6, 4.6, 6, 1.8) + blush(-4, 8, 5.5, 0.5) + '<circle cx="34" cy="4" r="2.2" fill="#1E1A1C"/>'
                 + smile("M22,16 Q27,19 32,15", col="#F6F1E6", w=2)) + '</g>')
    out.append(mk("pairs", "zebra-head", zh, (40, -136), use=U + "Zebra: head on its neck with a striped mane; nod +-6 deg about the neck base."))
    BR, BRD, BRL = "#9C6B48", "#855A3C", "#D9B48E"
    bb = (f'<g {B}><rect x="-50" y="-56" width="30" height="56" rx="13" fill="{BRD}"/><rect x="26" y="-56" width="30" height="56" rx="13" fill="{BRD}"/>'
          f'<ellipse cx="0" cy="-78" rx="74" ry="52" fill="{BR}"/>'
          f'<rect x="-36" y="-50" width="30" height="50" rx="13" fill="{BR}"/><rect x="40" y="-50" width="28" height="50" rx="13" fill="{BR}"/></g>'
          f'<g {L}><ellipse cx="-70" cy="-92" rx="10" ry="10" fill="{BR}"/></g>')
    out.append(mk("pairs", "bear-body", bb, (0, -78), use=U + "Bear cub: round body with four stubby legs. Order: body, head."))
    bh = (f'<g transform="translate(70 -110)"><g {B}><circle cx="-26" cy="-36" r="15" fill="{BR}"/><circle cx="24" cy="-38" r="15" fill="{BR}"/>'
          f'<circle cx="0" cy="0" r="44" fill="{BR}"/></g>'
          f'<g {L}><circle cx="-26" cy="-36" r="7" fill="{BRL}"/><circle cx="24" cy="-38" r="7" fill="{BRL}"/>'
          f'<ellipse cx="6" cy="14" rx="22" ry="17" fill="{BRL}"/></g>'
          + flat(bead_eye(-14, -6, 4.8, 6.2, 1.9) + bead_eye(20, -6, 4.8, 6.2, 1.9) + '<ellipse cx="6" cy="6" rx="7" ry="5" fill="#3A2420"/>'
                 + blush(-24, 12, 6, 0.45) + blush(32, 12, 6, 0.45) + smile("M-2,22 Q6,28 14,22", col="#5E3A2A", w=2.2)) + '</g>')
    out.append(mk("pairs", "bear-head", bh, (64, -96), use=U + "Bear cub: round head, front-facing, soft smile; tilt +-6 deg."))
    return out


# ================================================================ FAMILY (figures.py)
LOOKS = {
    # Noah: the Noah sheet's own palette (human-cast-noah-sheet.html / noah-sheet-gen.py NOAH)
    "noah": dict(name="Noah", SK="#B97B4E", SKD="#9E6440", HAIR="#E4DCCD", HAIRS="#D6CCBA", BROW="#FBF7EE",
                 LIP="#8A4A3A", MOUTH="#5E2620", TONGUE="#D9746A", head="cloth", beard="long",
                 BEARD="#FBF7EE", BEARDS="#E4DCCD", MOUST="#FFFFFF",
                 CLOTH="#EEE2C9", CLOTHD="#D8C8A8", BAND="#3F5C8C", body="tunic",
                 ROBE="#D49A45", HEM="#3F5C8C", STRIPE="#EEE2C9", over="mantle", OVER="#9B4234", OVERT="#E8C27A",
                 SASH="#EEE2C9", SASHD="#D8C8A8", SLEEVE="#D49A45", CUFF="#3F5C8C", SANDAL="#6E4329"),
    # Noah's wife: the style frame's wife (terracotta veil, blue robe, red hem, ochre sash), older: grey fringe
    "noah-wife": dict(name="Noah's wife", SK="#C98D5D", SKD="#AE7448", HAIR="#B9B2A6", HAIRS="#9E978C", BROW="#8E877C",
                      LIP="#97493F", MOUTH="#5E2620", TONGUE="#D9746A", lash=True, head="veil",
                      VEIL="#C8705C", VEILD="#B05E4C", VEILEDGE="#F1E4C8", body="long",
                      ROBE="#4C6A9C", HEM="#B5503C", SASH="#E1A84A", SASHD="#C98E36",
                      SLEEVE="#4C6A9C", CUFF="#B5503C", SANDAL="#6E4329"),
    # Shem: head cloth with a teal band, full dark beard, sage tunic, mustard mantle
    "shem": dict(name="Shem", SK="#A9693F", SKD="#8E5634", HAIR="#3A2418", HAIRS="#5A3A28", BROW="#3A2418",
                 LIP="#86453A", MOUTH="#5E2620", TONGUE="#D9746A", head="cloth", beard="full",
                 BEARD="#3A2418", BEARDS="#6A4A38", MOUST="#3A2418",
                 CLOTH="#E8D6B0", CLOTHD="#CDBA92", BAND="#2F6F73", body="tunic",
                 ROBE="#7FA88E", HEM="#2F5F5A", STRIPE="#E8D6B0", over="mantle", OVER="#D9A441", OVERT="#F3E7CF",
                 SASH="#F3E7CF", SASHD="#2F5F5A", SLEEVE="#7FA88E", CUFF="#2F5F5A", SANDAL="#6E4329"),
    # Ham: striped head cloth with a plum band, short beard, rust tunic, no mantle
    "ham": dict(name="Ham", SK="#8E5634", SKD="#774528", HAIR="#2A1B16", HAIRS="#47302A", BROW="#2A1B16",
                LIP="#7E4034", MOUTH="#5E2620", TONGUE="#D9746A", head="cloth", beard="short", BEARD="#2A1B16",
                CLOTH="#F0E4CC", CLOTHD="#D6C6A6", CLOTHSTRIPE="#B0583A", BAND="#7A4A6E", body="tunic",
                ROBE="#B9603F", HEM="#6E3A2A", STRIPE="#F0D9A8",
                SASH="#7A4A6E", SASHD="#5E3654", SLEEVE="#B9603F", CUFF="#6E3A2A", SANDAL="#5E3A24"),
    # Japheth: the style frame's Japheth (dark curls, red band, short beard, cream knee tunic with indigo, olive sash)
    "japheth": dict(name="Japheth", SK="#C4875A", SKD="#A66D44", HAIR="#2E1E18", HAIRS="#4E3429", BROW="#2E1E18",
                    LIP="#86453A", MOUTH="#5E2620", TONGUE="#D9746A", head="curls", BAND="#B5503C", beard="short", BEARD="#2E1E18",
                    body="short", ROBE="#E9DCC1", HEM="#3F5C8C", SASH="#7D8B4A", SASHD="#5E6A36",
                    SLEEVE="#E9DCC1", CUFF="#3F5C8C", bare_forearm=True, leg_top=-84, SANDAL="#6E4329"),
    # the sons' wives: veils, each a distinct colour
    "shem-wife": dict(name="Shem's wife", SK="#B47A4C", SKD="#99633C", HAIR="#2F1F1A", HAIRS="#4E3429", BROW="#2F1F1A",
                      LIP="#97493F", MOUTH="#5E2620", TONGUE="#D9746A", lash=True, head="veil",
                      VEIL="#D9A441", VEILD="#BE8A30", VEILEDGE="#F3E7CF", body="long",
                      ROBE="#3F7F86", HEM="#D9A441", over="panels", OVER="#D9A441", OVERT="#F3E7CF",
                      SASH="#F3E7CF", SASHD="#E2D2B4", SLEEVE="#3F7F86", CUFF="#D9A441", SANDAL="#6E4329"),
    "ham-wife": dict(name="Ham's wife", SK="#9A5E3A", SKD="#7F4B2D", HAIR="#2A1B16", HAIRS="#47302A", BROW="#2A1B16",
                     LIP="#8E4A3E", MOUTH="#5E2620", TONGUE="#D9746A", lash=True, head="veil",
                     VEIL="#8C5A86", VEILD="#744870", VEILEDGE="#F3E7CF", body="long",
                     ROBE="#EAD9B8", HEM="#8C5A86", SASH="#C2604A", SASHD="#9E4A38",
                     SLEEVE="#EAD9B8", CUFF="#8C5A86", SANDAL="#5E3A24"),
    "japheth-wife": dict(name="Japheth's wife", SK="#C99064", SKD="#AE774C", HAIR="#3A2620", HAIRS="#5A3A2E", BROW="#3A2620",
                         LIP="#97493F", MOUTH="#5E2620", TONGUE="#D9746A", lash=True, head="veil",
                         VEIL="#E07B5F", VEILD="#C4664C", VEILEDGE="#F6E9D0", body="long",
                         ROBE="#8A9A50", HEM="#E07B5F", over="panels", OVER="#E07B5F", OVERT="#F6E9D0",
                         SASH="#F6E9D0", SASHD="#E2D2B4", SLEEVE="#8A9A50", CUFF="#E07B5F", SANDAL="#6E4329"),
}


def hammer_svg():
    """a hammer drawn upright: pivot = the grip point (0, 0) on the handle; the head is at the top (person units)."""
    return (f'<g {FAM_B}><rect x="-3.6" y="-40" width="7.2" height="54" rx="3.4" fill="#8A5A3A"/></g>'
            f'<g {FAM_L}><path d="M-17,-50 L13,-50 C17,-50 19,-47 19,-44 L19,-36 C19,-33 17,-30 13,-30 L-17,-30 C-19,-30 -20,-32 -20,-34 '
            f'L-20,-46 C-20,-48 -19,-50 -17,-50 Z" fill="#8C8A84"/>'
            f'<path d="M-17,-50 L13,-50 C17,-50 19,-47 19,-44 L-20,-44 L-20,-46 C-20,-48 -19,-50 -17,-50 Z" fill="#A9A79F"/>'
            f'<rect x="-5" y="-31" width="10" height="5" rx="2" fill="#6E4029"/></g>'
            + f'<g {FAM_FLAT}><path d="M-1.2,-24 L-1.2,10" stroke="#A97A52" stroke-width="1.4" opacity="0.6" stroke-linecap="round"/></g>')


def specs_family():
    out = []
    for who, look in LOOKS.items():
        out += figures.person_specs(who, look, group="family")
    out.append(dict(name="family/hammer", svg=hammer_svg(), pivot=(0, 0), shadow=True, meta={"stageScale": 1}))
    figures.USE["family/hammer"] = ("Noah's hammer (Gen 4:22: bronze and iron tools), drawn upright; pivot = the grip point. "
                                    "Use <Person held={{ name: 'family/hammer', tilt }}> with a 'grip' hand: it sits in the fist "
                                    "between hand-grip-back and hand-grip; tilt = its world angle (0 = upright, - = head toward "
                                    "viewer-left). Tap: swing the forearm and tilt together.")
    USE.update(figures.USE)
    return out
