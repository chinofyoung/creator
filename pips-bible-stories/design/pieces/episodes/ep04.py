"""Ep04 "Safe in the Ark" (Genesis 7:6-8:19): the episode's own world pieces.

Groups (episode-owned, so exporting them never re-renders another episode's PNGs; world.py puts them together):
  ui        title-ep04, verse-card-ep04 (Genesis 8:1, first clause), end-tease-ep05 ("Next time:" / "a rainbow promise!"),
            rainbow-pop (a small soft paper rainbow for the END CARD tease word only; never in the story)
  sea       gentle rounded paper sea: a calm far horizon band and three wave strips (back, mid, front; soft blues, low
            rounded crests, tile horizontally, tall enough to slide down for the waters going down, 8:3), a soft ripple
            under the floating ark (same origin as the Ep03 ark rig). Nothing else is ever in the water.
  weather   soft overcast and rain-light skies (light grey-blue, never dark), soft rounded grey-blue clouds, a cloud bank in
            two halves (they slide apart: the clouds part), light sparse paper rain strips (far, near; loop by sliding),
            soft paper wind swirls (8:1b, the wind is a created thing, not God)
  afloat    additions to the Ep03 ark rig (same origin = ground under the middle of the keel): the door-seam glow (7:16,
            warm soft light along the closed door's edges, God shown only as light), the window high on the cabin closed /
            open (8:6), the roof covering (8:13) and the hatch under it, the cabin windows lit warm at night; plus a
            close-up of the window from outside (wall with an opening, the lit room behind, the shutter) for Noah's hand
            and the dove (8:9)
  interior  the ark's cosy lamplit inside as a full-frame cut-away (three levels, back wall, beams, posts, two ladders,
            hay), a foreground beam (Pip's perch), stall fences, hay beds, a hanging oil lamp with its flame and a FLAT,
            soft, low-contrast bloom (never star-like), animals asleep (lamb, lion cub, bear cub, zebra, elephant,
            giraffe, rabbit) and a pair of little birds asleep on a perch
  ararat    the mountains of Ararat (8:4-5): a far range of rounded peaks (slides up from behind the horizon), three
            single peaks that pop up from the water, and the broad peak the ark comes to rest on
  flight    the raven (8:7: round, soft, smiling, black-violet paper, flap a/b) and the dove (8:8-12: flying a/b and
            perched, one shared head so the olive-leaf overlay fits every pose), the leaf in her beak, a big olive leaf
  dryground after the waters (8:13-19): dry green-brown ground with fresh green sprouts, sprout clusters, olive trees
            (near and far) and a far green hill with an olive tree (where the dove goes, 8:12)

The family of eight, the ark rig, food, animal pairs and birds are Ep03's (episodes/ep03.py) and are reused unchanged;
the plain night sky is sky/night-void (no stars), the clear day sky/day, the golden evening dryland/sky-golden.
Rules (CONTENT-RULES.md + spec "Content rulings" / "Anti-goals"): nothing scary (no dark clouds, no lightning, no tall or
crashing waves); no person, animal or object in the water, ever; God only as light (light/* and the door-seam glow);
glows are flat soft blooms, never star-like; no stars; no rainbow in the story (ui/rainbow-pop is for the end card).
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from worldkit import (B, BROWN, BROWN2, CREAM, KB, KL, L, SOFT, bead_eye, blush, flat, mk, smile, txt,  # noqa: E402
                      wave_path)
from episodes.ep03 import RAIL, RAILD, ROOF, ROOFD, SEAM, WOOD, door_path  # noqa: E402

ANCHOR = '<rect x="-2" y="-30" width="4" height="30" fill="none"/>'   # keeps the ark rig origin inside the box
OLIVE, OLIVED, OLIVEL = "#7E9F4A", "#5E7E38", "#A9C46E"


def closed_eye(cx, cy, w=6.0, col="#3A2420", sw=2.4):
    """a sleeping / happy closed eye: a soft downward curve."""
    return smile(f"M{cx - w:.1f},{cy:.1f} Q{cx:.1f},{cy + w * 0.7:.1f} {cx + w:.1f},{cy:.1f}", col=col, w=sw)


def olive_leaf(x, y, rot, s=1.0, col=OLIVE, vein=OLIVED):
    """a long olive leaf, base at (x, y), pointing along rot (deg, 0 = +x)."""
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">'
            f'<path d="M0,0 C10,-9 34,-10 52,-3 C56,-1 58,0 60,0 C58,0 56,1 52,3 C34,10 10,9 0,0 Z" fill="{col}"/>'
            f'<path d="M3,0 L54,0" stroke="{vein}" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/></g>')


# ================================================================ UI
def dove_icon(x, y, s=1.0, flip=False):
    """a tiny flat dove with a sprig, for the verse card corners."""
    f = -1 if flip else 1
    return (f'<g transform="translate({x} {y}) scale({s * f} {s})">'
            f'<path d="M-30,6 C-20,-14 8,-18 24,-6 L34,-10 L30,2 C18,16 -12,20 -30,6 Z" fill="#FFFFFF"/>'
            f'<path d="M-4,0 C2,-24 16,-32 26,-34 C20,-18 12,-6 4,2 Z" fill="#D6CCB8"/>'
            f'<circle cx="18" cy="-4" r="2.4" fill="#3A2420"/>'
            f'{olive_leaf(33, -4, -20, 0.42)}{olive_leaf(33, -4, 16, 0.36, OLIVEL)}</g>')


def specs_ui():
    out = []
    title = "Safe in the Ark"
    out.append(mk("ui", "title-ep04", f'<g {B}>{txt(0, 40, title, 112, "#F6C56A", "#F6C56A", 24)}</g>'
                  f'<g {L}>{txt(0, 40, title, 112, BROWN)}</g>', (0, 0),
                  use="Ep04 title lettering (Ep01's title style). On ui/title-plate at y +70."))
    # Genesis 8:1 first clause (WEB): 17 words over four lines; the card is 60 fpx taller than Ep03's
    lines = ("God remembered Noah,", "all the animals, and all", "the livestock that were", "with him in the ship.")
    ys = (-196, -118, -40, 38)
    verse = (f'<g {B}><rect x="-680" y="-330" width="1360" height="660" rx="54" fill="#6FA9C2"/></g>'
             f'<g {L}><rect x="-660" y="-310" width="1320" height="620" rx="40" fill="{CREAM}"/></g>'
             f'<g {L}>' + "".join(txt(0, y, s, 66, BROWN) for y, s in zip(ys, lines)) + '</g>'
             f'<g {L}><rect x="-200" y="98" width="400" height="100" rx="50" fill="#F6C56A"/></g>'
             f'<g {L}>{txt(0, 168, "Genesis 8:1", 56, BROWN)}</g>'
             + flat(olive_leaf(-610, -250, -30, 1.1) + olive_leaf(-612, -250, 10, 0.9, OLIVEL)
                    + olive_leaf(610, -250, 210, 1.1) + olive_leaf(612, -250, 170, 0.9, OLIVEL))
             + f'<g {L}>{dove_icon(-525, 245, 1.9)}{dove_icon(525, 245, 1.9, flip=True)}</g>')
    out.append(mk("ui", "verse-card-ep04", verse, (0, 0),
                  use="Memory-verse card, Genesis 8:1 first clause (WEB, verbatim; the WEB's ';' closed with a period): God "
                      "remembered Noah, all the animals, and all the livestock that were with him in the ship. Four lines at "
                      "66 fpx, 1360x660 fpx (60 taller than Ep03's). Soft sea-blue border, olive sprigs, two little doves. "
                      "Recap (12.3), Short 3."))
    out.append(mk("ui", "end-tease-ep05", f'<g {B}>{txt(0, -40, "Next time:", 72, CREAM, CREAM, 22)}'
                  f'{txt(0, 80, "a rainbow promise!", 100, CREAM, CREAM, 24)}</g>'
                  f'<g {L}>{txt(0, -40, "Next time:", 72, BROWN2)}{txt(0, 80, "a rainbow promise!", 100, BROWN)}</g>', (0, 0),
                  use="End-card tease lettering for Ep05 (E.1: Next time: a rainbow promise!), same two-line layout as "
                      "ui/end-tease-ep04. On ui/end-plate at plate y +40."))
    bands = ("#E98A7A", "#F2B36A", "#F4DA7A", "#9CCB7E", "#7DB4D6", "#A99AD0")
    rb = f'<g {B}>' + "".join(
        f'<path d="M{-180 + i * 16},0 A{180 - i * 16},{180 - i * 16} 0 0 1 {180 - i * 16},0 L{164 - i * 16},0 '
        f'A{164 - i * 16},{164 - i * 16} 0 0 0 {-164 + i * 16},0 Z" fill="{c}"/>' for i, c in enumerate(bands)) + '</g>'
    puff = lambda x: (f'<g {L}><circle cx="{x - 26}" cy="-4" r="26" fill="#FFFFFF"/><circle cx="{x + 4}" cy="-20" r="32" fill="#FFFFFF"/>'
                      f'<circle cx="{x + 34}" cy="-2" r="24" fill="#FFFFFF"/><rect x="{x - 52}" y="-6" width="110" height="26" rx="13" fill="#FFFFFF"/></g>')
    out.append(mk("ui", "rainbow-pop", rb + puff(-176) + puff(170), (0, 0),
                  use="END CARD ONLY (Ep05 tease): a small soft paper rainbow arc (six pastel bands) with a cloud puff at each "
                      "foot, ~460x210 fpx. Pops (spring scale) on the word 'rainbow' of E.1. Never in the story (no rainbow "
                      "before Gen 9). Pivot = the middle of the arc's base line."))
    return out


# ================================================================ SEA
def specs_sea():
    out = []
    U = "Ep04 sea (gentle, rounded, soft blues; nothing ever in the water). "
    hz = ('<defs><linearGradient id="s4-h" x1="0" y1="640" x2="0" y2="1500" gradientUnits="userSpaceOnUse">'
          '<stop offset="0" stop-color="#B7D6DA"/><stop offset="0.25" stop-color="#9CC8D2"/><stop offset="1" stop-color="#7AB2C6"/>'
          '</linearGradient></defs>'
          '<g filter="url(#paperFar)"><path fill="url(#s4-h)" d="M-240,646 C200,640 600,650 960,644 C1320,638 1720,648 2160,642 '
          'L2160,1500 L-240,1500 Z"/></g>'
          '<g filter="url(#paperFar)" fill="#E2F0EF" opacity="0.7">'
          + "".join(f'<path d="M{x},{y} C{x + w * 0.3:.0f},{y - 4} {x + w * 0.7:.0f},{y - 4} {x + w},{y} C{x + w * 0.7:.0f},{y + 3} '
                    f'{x + w * 0.3:.0f},{y + 3} {x},{y} Z"/>'
                    for x, y, w in ((120, 670, 120), (520, 662, 90), (980, 672, 140), (1420, 664, 100), (1800, 670, 110))) + '</g>')
    out.append(mk("sea", "horizon", hz, (960, 900), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: the calm far sea (top edge ~ y 640-650, soft grey-teal, faint cream ripples), down to "
                          "y 1500 so it can slide down. Behind ararat/peaks-far's base when the peaks show."))
    waves = (("wave-back", 720, 12, 360, "#8EC2CF", "#C6E4EA", "paperFar"),
             ("wave-mid", 820, 15, 420, "#6FAEC6", "#AED9E4", "paperMid"),
             ("wave-front", 940, 18, 480, "#5B9CBF", "#98CBDF", "paperNear"))
    for n, top, amp, per, col, crest, filt in waves:
        body = (f'<g filter="url(#{filt})"><path fill="{col}" d="{wave_path(top, amp, per, x0=-240 - per, x1=2160 + per, bottom=1560)}"/></g>'
                f'<g {B} fill="{crest}" opacity="0.8">' + "".join(
                    f'<path d="M{x + per * 0.2:.0f},{top - amp * 0.5:.0f} C{x + per * 0.28:.0f},{top - amp * 0.92:.0f} '
                    f'{x + per * 0.42:.0f},{top - amp * 0.92:.0f} {x + per * 0.5:.0f},{top - amp * 0.3:.0f} '
                    f'C{x + per * 0.4:.0f},{top - amp * 0.58:.0f} {x + per * 0.3:.0f},{top - amp * 0.58:.0f} {x + per * 0.2:.0f},{top - amp * 0.5:.0f} Z"/>'
                    for x in range(-240 - per, 2160 + per, per)) + '</g>')
        out.append(mk("sea", n, body, (960, top + 100), k=KL, shadow=False, pad=60,
                      use=U + f"Stage layer, wave strip ({n[5:]}), crest line ~ y {top}, low rounded crests ({amp} fpx), soft colour. "
                              f"Tiles every {per} fpx: bob it (y +-6, slow sine) and slide x by up to one period, looping. Reaches "
                              "y 1560, so slide it DOWN up to ~400 fpx for the waters going down (8:3). The floating ark goes "
                              "between wave-mid and wave-front."))
    rip = ('<defs><filter id="s4-rb" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="9"/></filter></defs>'
           '<ellipse cx="0" cy="-34" rx="620" ry="26" fill="#3E7FA6" opacity="0.28" filter="url(#s4-rb)"/>'
           + flat("".join(f'<path d="M{x},{y} C{x + w * 0.3:.0f},{y - 5} {x + w * 0.7:.0f},{y - 5} {x + w},{y}" fill="none" '
                          f'stroke="#E6F4F4" stroke-width="5" stroke-linecap="round" opacity="0.75"/>'
                          for x, y, w in ((-700, -30, 90), (-600, -12, 60), (620, -30, 90), (560, -12, 60)))))
    out.append(mk("sea", "ark-ripple", ANCHOR + rip, (0, 0), shadow=False, pad=40,
                  use=U + "A soft darker-teal ripple under the floating ark plus little cream ripple lines at bow and stern. "
                          "SAME ORIGIN as the Ep03 ark rig: give it the ark's x, y and scale; draw it after wave-mid, before the ark."))
    return out


# ================================================================ WEATHER
CL, CLM, CLD = "#E9EEF3", "#D5DEE8", "#BCC9D7"     # cloud top, body, underside (light grey-blue, never dark)


def cloud(w, h, seed=0):
    """a soft rounded paper cloud, origin = bottom centre: one silhouette of overlapping puffs (flat bottom), shaded
    top-to-bottom from a near-white top to a soft grey-blue underside (never dark)."""
    puffs = [[(-0.30, 0.42, 0.20), (-0.08, 0.62, 0.27), (0.18, 0.55, 0.24), (0.36, 0.36, 0.16)],
             [(-0.34, 0.36, 0.16), (-0.12, 0.56, 0.24), (0.12, 0.66, 0.28), (0.34, 0.40, 0.18)],
             [(-0.28, 0.40, 0.19), (0.0, 0.60, 0.26), (0.28, 0.42, 0.19)],
             [(-0.36, 0.34, 0.15), (-0.16, 0.54, 0.22), (0.08, 0.64, 0.26), (0.30, 0.48, 0.20), (0.42, 0.30, 0.12)]][seed % 4]
    body = "".join(f'<circle cx="{bx * w:.0f}" cy="{-by * h:.0f}" r="{rr * w:.0f}" fill="{CLM}"/>' for bx, by, rr in puffs)
    body += f'<rect x="{-w * 0.5:.0f}" y="{-h * 0.4:.0f}" width="{w:.0f}" height="{h * 0.4:.0f}" rx="{h * 0.2:.0f}" fill="{CLM}"/>'
    gid = f"clg{seed}{w}"
    body = body.replace(f'fill="{CLM}"', f'fill="url(#{gid})"')
    grad = (f'<defs><linearGradient id="{gid}" x1="0" y1="{-h:.0f}" x2="0" y2="0" gradientUnits="userSpaceOnUse">'
            f'<stop offset="0" stop-color="{CL}"/><stop offset="0.6" stop-color="{CLM}"/><stop offset="1" stop-color="{CLD}"/>'
            '</linearGradient></defs>')
    return grad + f'<g {SOFT}>{body}</g>'


def specs_weather():
    out = []
    U = "Ep04 weather (gentle: light grey-blue, never dark; no lightning). "
    X0, Y0, W, H = -96, -54, 2112, 1188
    rect = f'x="{X0}" y="{Y0}" width="{W}" height="{H}"'
    oc = ('<defs><linearGradient id="w4-o" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">'
          '<stop offset="0" stop-color="#A8B9CC"/><stop offset="0.45" stop-color="#C8D3DD"/><stop offset="0.75" stop-color="#E4E2D8"/>'
          '<stop offset="1" stop-color="#EFE3CC"/></linearGradient></defs>'
          f'<rect {rect} fill="url(#w4-o)" filter="url(#paperSky)"/>')
    out.append(mk("weather", "sky-overcast", oc, (960, 540), k=KB, shadow=False, pad=6,
                  use=U + "Stage sky, beats 0-2: soft overcast, light grey-blue above, still warm cream low down. No sun disc."))
    rn = ('<defs><linearGradient id="w4-r" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">'
          '<stop offset="0" stop-color="#9DB0C4"/><stop offset="0.5" stop-color="#B9C7D3"/><stop offset="1" stop-color="#D3DBDF"/>'
          '</linearGradient></defs>'
          f'<rect {rect} fill="url(#w4-r)" filter="url(#paperSky)"/>')
    out.append(mk("weather", "sky-rain", rn, (960, 540), k=KB, shadow=False, pad=6,
                  use=U + "Stage sky, beats 3-4 outside and 6: gentle rain light, soft blue-grey, lighter toward the sea. "
                          "Never darker than this. Night = sky/night-void (plain deep blue, no stars); after the rain = sky/day."))
    for i, (w, h) in enumerate(((420, 150), (520, 170), (340, 120), (600, 190))):
        out.append(mk("weather", f"cloud-{'abcd'[i]}", cloud(w, h, i), (0, 0), shadow=False, pad=40,
                      use=U + f"Soft rounded paper cloud ~{w}x{h} fpx (light grey-blue, white-ish top, soft underside). Origin = "
                              "bottom centre. Drift slowly (x +-30 over a shot)."))
    # the cloud bank: overlapping clouds across the top, as a left and a right half that slide apart (clouds part, 7.2)
    def bank(xs):
        return "".join(f'<g transform="translate({x} {y}) scale({s})">{cloud(520, 180, k)}</g>' for x, y, s, k in xs)
    left = [(-60, 170, 1.2, 0), (300, 120, 1.0, 1), (620, 200, 1.1, 2), (900, 110, 0.9, 3), (160, 290, 0.9, 1), (760, 300, 0.7, 0)]
    right = [(1040, 150, 1.0, 2), (1360, 210, 1.15, 0), (1660, 130, 1.0, 1), (1980, 200, 1.2, 3), (1220, 320, 0.75, 1), (1820, 310, 0.9, 2)]
    out.append(mk("weather", "clouds-left", bank(left), (480, 200), k=KL, shadow=False, pad=50,
                  use=U + "Stage layer: the left half of a soft cloud bank across the top (y ~ -60..330, x -380..1180). With "
                          "clouds-right it covers the sky's top; slide it left (x -0..-700) to part the clouds (7.2)."))
    out.append(mk("weather", "clouds-right", bank(right), (1440, 200), k=KL, shadow=False, pad=50,
                  use=U + "Stage layer: the right half of the cloud bank (x 760..2300). Slide right (x 0..+700) to part the clouds."))
    # rain: short slanted soft paper streaks; periodic, so slide by one period to loop
    TH = math.radians(12)
    PY = 540
    PX = -PY * math.tan(TH)

    def rain(n, ln, sw, op, seed):
        st = [seed * 7919 + 17]

        def r():
            st[0] = (st[0] * 9301 + 49297) % 233280
            return st[0] / 233280
        drops = [(r() * 2400 - 240, r() * PY - 54, 0.75 + r() * 0.5) for _ in range(n)]
        s = ""
        for k in range(-1, 3):
            for x, y, sc in drops:
                cx, cy = x + PX * k, y + PY * k
                if cy - ln > 1160 or cy + ln < -120:
                    continue
                dx, dy = -math.sin(TH) * ln * sc / 2, math.cos(TH) * ln * sc / 2
                s += (f'<path d="M{cx - dx:.0f},{cy - dy:.0f} L{cx + dx:.0f},{cy + dy:.0f}" stroke="#F2F7FA" stroke-width="{sw}" '
                      f'stroke-linecap="round" opacity="{op}"/>')
        return flat(s)
    out.append(mk("weather", "rain-far", rain(70, 24, 3.4, 0.5, 1), (960, 540), k=KL, shadow=False, pad=10,
                  use=U + f"Stage layer: light, sparse far rain (short soft streaks, leaning 12 deg). LOOP: per cycle move "
                          f"x by {PX:.0f} and y by +{PY} (one period), then jump back; ~1 cycle per 1.5 s. Opacity 0.6-1."))
    out.append(mk("weather", "rain-near", rain(26, 46, 6, 0.55, 2), (960, 540), k=KL, shadow=False, pad=10,
                  use=U + f"Stage layer: a few bigger near rain streaks (same 12 deg lean, same loop: x {PX:.0f}, y +{PY} per "
                          "cycle, a little faster than rain-far). No splashes. Fade both in at 3.1 and out at 7.2."))
    for i, (w, turns, R) in enumerate(((360, 1.25, 40), (300, 1.05, 34), (420, 1.4, 46))):
        x0, xe = -w / 2, w / 2 - R
        pts = [(x0 + t / 40 * (xe - x0), 10 * math.sin(t / 40 * math.pi * 1.5)) for t in range(41)]
        ye = pts[-1][1]
        cx, cy = xe, ye - R
        for j in range(1, 50):
            t = j / 49
            a = math.pi / 2 - t * turns * 2 * math.pi
            r = R * (1 - 0.62 * t)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
        d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts)
        sw = (f'<g {B}><path d="{d}" fill="none" stroke="#FFF8EC" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" '
              f'opacity="0.92"/></g>'
              + flat(f'<path d="{d}" fill="none" stroke="#DCE8EE" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" '
                     f'opacity="0.8"/>')
              + f'<g {B}><path d="M{x0 - 30:.0f},{34} C{x0 + w * 0.2:.0f},{24} {x0 + w * 0.45:.0f},{44} {x0 + w * 0.7:.0f},{30}" fill="none" '
                f'stroke="#FFF8EC" stroke-width="8" stroke-linecap="round" opacity="0.85"/></g>')
        out.append(mk("weather", f"wind-{'abc'[i]}", sw, (0, 0), pad=24,
                      use=U + "A soft paper wind swirl (a cream ribbon ending in a round curl, plus a thinner trailing ribbon), ~"
                              f"{w}x120 fpx, origin = centre. 7.1: drift left-to-right across the sky over the sea, scale 0.9-1.1, "
                              "fade in and out; 2-3 at a time. A created wind: never around Pip's head."))
    return out


# ================================================================ AFLOAT (adds to the Ep03 ark rig)
WIN_X, WIN_Y, WIN_W, WIN_H = 300.0, -410.0, 84.0, 66.0       # the window (8:6) on the cabin, over Ep03's right-most window


def specs_afloat():
    out = []
    U = ("Ep04 ark afloat: SAME ORIGIN as the Ep03 ark rig (ground under the middle of the keel); give it the ark's x, y, "
         "scale. Afloat = ark/cabin, ark/roof, ark/ribs, ark/planks-low, ark/planks-high, ark/pitch-coat, ark/door-closed "
         "(no ark/blocks, no ark/shadow, no ramp), the hull's lower part behind sea/wave-front. ")
    seam = ('<defs><filter id="a4-sb" x="-60%" y="-30%" width="220%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>'
            '<filter id="a4-sb2" x="-60%" y="-30%" width="220%" height="160%"><feGaussianBlur stdDeviation="3"/></filter></defs>'
            f'<path d="{door_path(-2)}" fill="none" stroke="#FFD993" stroke-width="26" opacity="0.55" filter="url(#a4-sb)"/>'
            f'<path d="{door_path(-2)}" fill="none" stroke="#FFEFC4" stroke-width="7" opacity="0.8" filter="url(#a4-sb2)"/>')
    out.append(mk("afloat", "door-seam", ANCHOR + seam, (0, 0), shadow=False, pad=50,
                  use=U + "7:16 'Yahweh shut him in': a warm, soft glow along the closed door's edges (blurred, even, no bright "
                          "point, never star-like). Draw over ark/door-closed and fade 0 -> 1 -> 0.6 as the door closes by itself "
                          "(no hand), with light/ray-fan + light/glow-disc soft from ABOVE the ark. Pip stays beside, never in it."))
    x0, y0 = WIN_X - WIN_W / 2, WIN_Y - WIN_H / 2
    frame = (f'<g {B}><rect x="{x0 - 12}" y="{y0 - 12}" width="{WIN_W + 24}" height="{WIN_H + 24}" rx="10" fill="{RAIL}"/></g>'
             f'<g {L}><rect x="{x0 - 16}" y="{y0 + WIN_H + 6}" width="{WIN_W + 32}" height="12" rx="5" fill="{RAILD}"/></g>')
    shut = (f'<g {L}><rect x="{x0}" y="{y0}" width="{WIN_W}" height="{WIN_H}" rx="6" fill="#946040"/></g>'
            + flat(f'<path d="M{WIN_X},{y0 + 4} L{WIN_X},{y0 + WIN_H - 4}" stroke="{SEAM}" stroke-width="3"/>'
                   f'<path d="M{x0 + 6},{y0 + 22} L{x0 + WIN_W - 6},{y0 + 22} M{x0 + 6},{y0 + 44} L{x0 + WIN_W - 6},{y0 + 44}" '
                   f'stroke="{SEAM}" stroke-width="2.4" opacity="0.6"/><circle cx="{WIN_X + 10}" cy="{WIN_Y}" r="4" fill="#E9C46A"/>'))
    out.append(mk("afloat", "window-closed", ANCHOR + frame + shut, (0, 0), pad=16,
                  use=U + f"The window (8:6) high on the cabin, closed: a framed, shuttered window at rig ({WIN_X:.0f}, {WIN_Y:.0f}) "
                          "over the cabin's right-most window, sill below."))
    opn = (f'<defs><linearGradient id="a4-wl" x1="0" y1="{y0}" x2="0" y2="{y0 + WIN_H}" gradientUnits="userSpaceOnUse">'
           f'<stop offset="0" stop-color="#F6CB86"/><stop offset="1" stop-color="#D99A58"/></linearGradient></defs>'
           + frame + f'<g {L}><rect x="{x0}" y="{y0}" width="{WIN_W}" height="{WIN_H}" rx="6" fill="url(#a4-wl)"/></g>'
           + flat(f'<rect x="{x0}" y="{y0 + WIN_H - 14}" width="{WIN_W}" height="14" rx="4" fill="#B97A45" opacity="0.7"/>')
           # the two shutter leaves swung open against the cabin wall
           + f'<g {L}><path d="M{x0 - 14},{y0 + 2} L{x0 - 50},{y0 - 6} L{x0 - 50},{y0 + WIN_H + 6} L{x0 - 14},{y0 + WIN_H - 2} Z" fill="#946040"/>'
           f'<path d="M{x0 + WIN_W + 14},{y0 + 2} L{x0 + WIN_W + 50},{y0 - 6} L{x0 + WIN_W + 50},{y0 + WIN_H + 6} '
           f'L{x0 + WIN_W + 14},{y0 + WIN_H - 2} Z" fill="#8C5A3A"/></g>')
    out.append(mk("afloat", "window-open", ANCHOR + opn, (0, 0), pad=16,
                  use=U + "The window open (8:6): warm lamplit inside, the two shutter leaves folded back against the cabin. "
                          "The raven and the dove fly out from here (rig point ~ (300, -410))."))
    cov_d = "M-210,-540 L-196,-566 L206,-566 L220,-540 Z"
    hatch = (f'<g {B}><path d="M-190,-540 L-186,-552 L196,-552 L200,-540 Z" fill="#5A3A26"/></g>'
             + flat('<path d="M-180,-548 L190,-548" stroke="#E9B878" stroke-width="3" opacity="0.7"/>'))
    out.append(mk("afloat", "roof-hatch", ANCHOR + hatch, (0, 0), pad=14,
                  use=U + "The opening under the roof covering (8:13): a dark wood slot with a warm edge, on the roof ridge. Draw "
                          "after ark/roof, before afloat/roof-cover."))
    cover = (f'<g {B}><path d="{cov_d}" fill="{ROOF}"/></g>'
             f'<g {L}><rect x="-214" y="-572" width="440" height="12" rx="5" fill="{RAILD}"/>'
             + "".join(f'<path d="M{x},-566 L{x - 3},-541" stroke="{ROOFD}" stroke-width="5"/>' for x in range(-150, 201, 70)) + '</g>'
             + f'<g {L}><circle cx="-180" cy="-578" r="7" fill="{RAIL}"/><circle cx="190" cy="-578" r="7" fill="{RAIL}"/></g>')
    out.append(mk("afloat", "roof-cover", ANCHOR + cover, (0, 0), pad=16,
                  use=U + "The covering of the ship (8:13): a planked panel on the roof ridge. 10.1: lift it (y -40, rotate -8 deg "
                          "about its left end ~ rig (-210, -560)) to show afloat/roof-hatch; Noah looks out (bright day)."))
    lit = ('<defs><filter id="a4-wb" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="10"/></filter></defs>'
           + "".join(f'<rect x="{x - 40}" y="-444" width="80" height="68" rx="16" fill="#FFCB7A" opacity="0.35" filter="url(#a4-wb)"/>'
                     f'<rect x="{x - 26}" y="-430" width="52" height="40" rx="7" fill="#F6C878" opacity="0.9"/>'
                     for x in (-300, -150, 0, 150)))
    out.append(mk("afloat", "windows-lit", ANCHOR + lit, (0, 0), shadow=False, pad=40,
                  use=U + "Night (4.x, 9.x): the cabin's four left windows lit warm (flat fill + a soft, even halo, no hot point). "
                          "Over ark/cabin; with afloat/window-closed on the fifth. Not God's light."))
    # close-up of the window from outside: the cabin wall with an opening, the lit room behind, the shutter
    WX0, WY0, WW, WH = 700, 300, 520, 400
    room = ('<defs><radialGradient id="a4-rm" cx="960" cy="420" r="420" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#F4C784"/><stop offset="1" stop-color="#C98A50"/></radialGradient></defs>'
            f'<g filter="url(#paperMid)"><rect x="{WX0 - 40}" y="{WY0 - 40}" width="{WW + 80}" height="{WH + 80}" fill="url(#a4-rm)"/></g>'
            + flat("".join(f'<rect x="{WX0 - 40}" y="{y}" width="{WW + 80}" height="3" fill="#B07A48" opacity="0.5"/>'
                           for y in range(WY0 - 20, WY0 + WH + 40, 46)))
            + f'<g {B}><rect x="{WX0 + 60}" y="{WY0 - 40}" width="34" height="{WH + 80}" fill="#9A6240"/>'
            f'<rect x="{WX0 + WW - 70}" y="{WY0 - 40}" width="34" height="{WH + 80}" fill="#9A6240"/>'
            f'<rect x="{WX0 + 300}" y="{WY0 + 90}" width="200" height="14" rx="4" fill="#8C5638"/>'
            f'<path d="M{WX0 + 330},{WY0 + 90} C{WX0 + 320},{WY0 + 70} {WX0 + 326},{WY0 + 50} {WX0 + 340},{WY0 + 46} L{WX0 + 356},{WY0 + 46} '
            f'C{WX0 + 370},{WY0 + 50} {WX0 + 376},{WY0 + 70} {WX0 + 366},{WY0 + 90} Z" fill="#C47A50"/>'
            f'<path d="M{WX0 + 400},{WY0 + 90} C{WX0 + 390},{WY0 + 66} {WX0 + 400},{WY0 + 40} {WX0 + 420},{WY0 + 36} '
            f'C{WX0 + 440},{WY0 + 40} {WX0 + 450},{WY0 + 66} {WX0 + 440},{WY0 + 90} Z" fill="#B86A44"/></g>')
    out.append(mk("afloat", "closeup-room", room, (960, 500), k=KL, shadow=False, pad=40,
                  use="Ep04 window close-up (8:9), stage layer: the warm lamplit room seen through the window (behind Noah). "
                      "Order: afloat/closeup-room, Noah (<Person>, shoulders and reaching arm in the opening), afloat/closeup-wall."))
    planks = "".join(f'<rect x="-140" y="{y}" width="2200" height="92" fill="{WOOD[i % len(WOOD)]}"/>'
                     f'<rect x="-140" y="{y}" width="2200" height="5" fill="{SEAM}" opacity="0.6"/>'
                     + "".join(f'<circle cx="{x}" cy="{y + 46}" r="6" fill="{SEAM}"/>' for x in range(60 + (i % 2) * 180, 2060, 360))
                     for i, y in enumerate(range(-60, 1140, 92)))
    joints = "".join(f'<rect x="{x}" y="{y}" width="5" height="92" fill="{SEAM}" opacity="0.5"/>'
                     for j, y in enumerate(range(-60, 1140, 92)) for x in range(-100 + (j * 5 % 3) * 420, 2060, 1250))
    hole = f"M{WX0},{WY0} L{WX0 + WW},{WY0} L{WX0 + WW},{WY0 + WH} L{WX0},{WY0 + WH} Z"
    wall = (f'<defs><clipPath id="a4-wall"><path clip-rule="evenodd" d="M-140,-60 L2060,-60 L2060,1140 L-140,1140 Z {hole}"/></clipPath></defs>'
            f'<g filter="url(#paperMid)"><g clip-path="url(#a4-wall)">{planks}{joints}</g></g>'
            f'<g {B}><path fill-rule="evenodd" d="M{WX0 - 34},{WY0 - 34} L{WX0 + WW + 34},{WY0 - 34} L{WX0 + WW + 34},{WY0 + WH + 34} '
            f'L{WX0 - 34},{WY0 + WH + 34} Z {hole}" fill="{RAIL}"/></g>'
            f'<g {L}><rect x="{WX0 - 54}" y="{WY0 + WH + 10}" width="{WW + 108}" height="34" rx="10" fill="{RAILD}"/>'
            f'<rect x="{WX0 - 54}" y="{WY0 + WH + 10}" width="{WW + 108}" height="8" rx="4" fill="#8A5536"/></g>'
            # the shutter leaf folded back on the left
            f'<g {L}><path d="M{WX0 - 40},{WY0 - 20} L{WX0 - 250},{WY0 - 50} L{WX0 - 250},{WY0 + WH + 40} L{WX0 - 40},{WY0 + WH + 6} Z" fill="#946040"/></g>'
            + flat(f'<path d="M{WX0 - 145},{WY0 - 32} L{WX0 - 145},{WY0 + WH + 22}" stroke="{SEAM}" stroke-width="4" opacity="0.6"/>'
                   f'<path d="M{WX0 - 240},{WY0 + 120} L{WX0 - 50},{WY0 + 110} M{WX0 - 240},{WY0 + 280} L{WX0 - 50},{WY0 + 276}" '
                   f'stroke="{SEAM}" stroke-width="3" opacity="0.5"/>'))
    out.append(mk("afloat", "closeup-wall", wall, (960, 500), k=KL, shadow=False, pad=40,
                  use=f"Ep04 window close-up (8:9), stage layer: the ark's planked cabin wall filling the frame with the open "
                      f"window (opening x {WX0}-{WX0 + WW}, y {WY0}-{WY0 + WH}; sill top y {WY0 + WH + 10}), the shutter folded back on "
                      "the left. Noah's hand reaches out over the sill; the dove lands on it. Sky beyond: draw a sky + sea BEHIND "
                      "this layer only where it shows (it covers the whole frame except the opening)."))
    return out


# ================================================================ INTERIOR
FLOOR_TOP, FLOOR_MID, FLOOR_LOW = 330, 700, 1040      # walking surfaces of the three levels (stage px)
LAMP_FLAME_AT = (46, 124)                             # flame base relative to interior/lamp's origin (hook), fpx


def specs_interior():
    out = []
    U = "Ep04 inside the ark (warm, lamplit, cosy). "
    wall_planks = "".join(f'<rect x="-140" y="{y}" width="2200" height="44" fill="{("#C08650", "#B97F4B", "#C68C55", "#BC824D")[j % 4]}"/>'
                          f'<rect x="-140" y="{y}" width="2200" height="3" fill="#8E5A36" opacity="0.4"/>'
                          for j, y in enumerate(range(-40, 1134, 44)))
    wall_planks += "".join(f'<path d="M{x},{y + 22} q60,-5 140,0 t160,0" stroke="#A56E42" stroke-width="2" fill="none" opacity="0.35"/>'
                           for j, y in enumerate(range(-40, 1134, 44)) for x in range(-40 + (j * 3 % 4) * 120, 2060, 640))
    wall_joints = "".join(f'<rect x="{x}" y="{y}" width="3" height="44" fill="#8E5A36" opacity="0.28"/>'
                          for j, y in enumerate(range(-40, 1134, 44)) for x in range(-60 + (j * 7 % 5) * 170, 2060, 860))
    floors = ""
    for top in (FLOOR_TOP, FLOOR_MID):
        floors += (f'<rect x="-140" y="{top}" width="2200" height="44" fill="#7A4A2C"/>'
                   f'<rect x="-140" y="{top}" width="2200" height="10" fill="#A06844"/>'
                   + "".join(f'<circle cx="{x}" cy="{top + 28}" r="4" fill="#5A3320"/>' for x in range(-100, 2060, 120)))
    floors += (f'<rect x="-140" y="{FLOOR_LOW}" width="2200" height="120" fill="#7A4A2C"/>'
               f'<rect x="-140" y="{FLOOR_LOW}" width="2200" height="10" fill="#A06844"/>')
    floors += '<rect x="-140" y="-80" width="2200" height="84" fill="#6E4029"/><rect x="-140" y="-6" width="2200" height="10" fill="#8A5536"/>'
    posts = ""
    for (ya, yb), xs in (((4, FLOOR_TOP), (130, 1010, 1830)), ((FLOOR_TOP + 44, FLOOR_MID), (40, 1880)),
                         ((FLOOR_MID + 44, FLOOR_LOW), (330, 980, 1630))):
        for x in xs:
            posts += (f'<rect x="{x - 18}" y="{ya}" width="36" height="{yb - ya}" fill="#8C5638"/>'
                      f'<rect x="{x - 18}" y="{ya}" width="9" height="{yb - ya}" fill="#A06844"/>')
            for s in (-1, 1):   # knee braces under the beam above
                posts += (f'<path d="M{x + s * 18},{ya + 70} L{x + s * 78},{ya} L{x + s * 104},{ya} L{x + s * 18},{ya + 100} Z" '
                          f'fill="#86532F"/>')
    def ladder(x, yb, yt):
        s = (f'<rect x="{x - 40}" y="{yt}" width="12" height="{yb - yt}" rx="4" fill="#9C6C40"/>'
             f'<rect x="{x + 28}" y="{yt}" width="12" height="{yb - yt}" rx="4" fill="#9C6C40"/>')
        s += "".join(f'<rect x="{x - 34}" y="{y}" width="68" height="10" rx="4" fill="#B88452"/>' for y in range(yb - 40, yt, -48))
        return s
    hatches = (f'<rect x="{1760 - 52}" y="{FLOOR_MID}" width="104" height="44" fill="#4A2C1E"/>'
               f'<rect x="{150 - 52}" y="{FLOOR_TOP}" width="104" height="44" fill="#4A2C1E"/>')
    ladders = ladder(1760, FLOOR_LOW, FLOOR_MID + 10) + ladder(150, FLOOR_MID, FLOOR_TOP + 10)
    def straw(y, xs):
        return "".join(f'<path d="M{x - 60},{y} Q{x - 30},{y - 22} {x},{y - 24} Q{x + 34},{y - 22} {x + 64},{y} Z" fill="#E9C46A"/>'
                       f'<path d="M{x - 30},{y - 6} l-8,-16 M{x},{y - 10} l4,-20 M{x + 30},{y - 6} l10,-14" stroke="#D9A845" '
                       f'stroke-width="3" stroke-linecap="round"/>' for x in xs)
    hay = straw(FLOOR_LOW, (90, 560, 1300, 1900)) + straw(FLOOR_TOP, (420, 1420, 1650)) + straw(FLOOR_MID, (300, 1560))
    # pegs with cosy things on the back wall: a hanging basket, bunches of dried herbs (Task 8: the rope coil that hung
    # at x 560 was dropped: it sat right above Noah's head (INSIDE_FAMILY x 560) and read as a halo ring)
    pegs = ('<circle cx="1420" cy="420" r="7" fill="#5A3320"/><path d="M1420,424 L1398,470 M1420,424 L1442,470" stroke="#8A6A4A" stroke-width="3"/>'
            '<path d="M1388,468 L1452,468 C1448,500 1436,512 1420,512 C1404,512 1392,500 1388,468 Z" fill="#C9984F"/>'
            '<path d="M1392,480 Q1420,488 1448,480" stroke="#A67635" stroke-width="2.4" fill="none"/>'
            + "".join(f'<circle cx="{x}" cy="60" r="6" fill="#5A3320"/><path d="M{x},64 L{x},82" stroke="#8A6A4A" stroke-width="3"/>'
                      + "".join(f'<path d="M{x},84 C{x + a * 0.5:.0f},{100} {x + a:.0f},{118} {x + a * 1.1:.0f},{136} '
                                f'C{x + a * 0.7:.0f},{126} {x + a * 0.2:.0f},{104} {x},84 Z" fill="{c}"/>' for a in (-18, -8, 4, 14, 22))
                      + f'<rect x="{x - 9}" y="80" width="18" height="8" rx="3" fill="#C9A878"/>'
                      for x, c in ((700, "#8FA65A"), (780, "#A9B86A"), (1180, "#8FA65A"))))
    hold = ('<defs><linearGradient id="i4-w" x1="0" y1="-54" x2="0" y2="1134" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#B97F4B"/><stop offset="0.5" stop-color="#C68C55"/><stop offset="1" stop-color="#B07646"/>'
            '</linearGradient>'
            '<radialGradient id="i4-g" cx="1180" cy="460" r="1250" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#FFD596" stop-opacity="0.38"/><stop offset="0.6" stop-color="#FFC77E" stop-opacity="0.12"/>'
            '<stop offset="1" stop-color="#7A4A2C" stop-opacity="0.18"/></radialGradient></defs>'
            f'<g filter="url(#paperFar)"><rect x="-140" y="-80" width="2200" height="1240" fill="url(#i4-w)"/></g>'
            f'<g {B}>{wall_planks}{wall_joints}</g>'
            '<rect x="-140" y="-80" width="2200" height="1240" fill="url(#i4-g)"/>'
            f'<g {B}>{pegs}</g>'
            f'<g {B}>{posts}</g>'
            f'<g {B}>{floors}{hatches}</g>'
            f'<g {B}>{ladders}</g>'
            f'<g {B}>{hay}</g>')
    out.append(mk("interior", "hold", hold, (960, 540), k=KL, shadow=False, pad=40,
                  use=U + f"Stage layer, the whole cut-away: warm plank back wall (lit a little warmer right of centre), three "
                          f"levels with walking surfaces at y {FLOOR_TOP} (top), {FLOOR_MID} (middle) and {FLOOR_LOW} (lower), the "
                          "ceiling beam, posts with knee braces, ladders (lower -> middle at x 1760, middle -> top at x 150), hay, "
                          "a basket and dried herbs on pegs. Family on the middle level; animals asleep on the lower "
                          "level; birds and small animals on the top level. Pan/zoom to a level (zoom <= 1.4)."))
    beam = (f'<g {B}><rect x="-300" y="0" width="600" height="40" rx="6" fill="#8C5638"/></g>'
            f'<g {L}><rect x="-300" y="0" width="600" height="10" rx="4" fill="#A86E46"/>'
            '<circle cx="-270" cy="24" r="5" fill="#5A3320"/><circle cx="270" cy="24" r="5" fill="#5A3320"/></g>')
    out.append(mk("interior", "beam", beam, (0, 0), pad=16,
                  use=U + "A foreground crossbeam (600 fpx), origin = the middle of its TOP edge: Pip stands on it (Pip y = beam y). "
                          "Keep it well away from interior/lamp (beat 5: Pip on a beam near Noah)."))
    def stall(w, gate):
        s = f'<g {B}>' + "".join(f'<rect x="{x - 9}" y="-104" width="18" height="104" rx="4" fill="#8C5638"/>' for x in (-w / 2, 0, w / 2)) + '</g>'
        s += f'<g {L}><rect x="{-w / 2 - 10}" y="-92" width="{w + 20}" height="18" rx="6" fill="#A06844"/>'
        s += f'<rect x="{-w / 2 - 10}" y="-48" width="{w + 20}" height="18" rx="6" fill="#9A6240"/></g>'
        if gate:
            s += flat(f'<path d="M{-w / 2 + 12},-34 L-12,-88" stroke="#7A4A2C" stroke-width="9" stroke-linecap="round"/>')
        return s
    out.append(mk("interior", "stall-a", stall(380, False), (0, 0), pad=16,
                  use=U + "A low stall fence (two rails on three posts, ~400x104 fpx), origin = bottom centre. In FRONT of a "
                          "resting pair (they peek over it)."))
    out.append(mk("interior", "stall-b", stall(300, True), (0, 0), pad=16,
                  use=U + "A shorter stall fence with a brace (gate), origin = bottom centre."))
    hb = (f'<g {B}><path d="M-170,0 C-160,-26 -100,-40 0,-42 C100,-40 160,-26 170,0 Z" fill="#E9C46A"/></g>'
          + flat("".join(f'<path d="M{x},{-4} l{d},{-26 + abs(x) * 0.08:.0f}" stroke="#D9A845" stroke-width="3" stroke-linecap="round"/>'
                         for x, d in ((-130, -6), (-90, 6), (-40, -4), (10, 8), (60, -6), (110, 6), (140, -4)))))
    out.append(mk("interior", "hay-bed", hb, (0, 0), pad=16,
                  use=U + "A flat bed of hay (~340x42 fpx) for an animal to lie on; origin = bottom centre."))
    lamp = (f'<g {B}><path d="M0,0 L-30,128 M0,0 L30,128 M0,0 L0,124" stroke="#6E4A30" stroke-width="3" fill="none"/></g>'
            f'<g {B}><circle cx="0" cy="0" r="7" fill="#5A3320"/>'
            '<path d="M-44,126 C-40,160 -18,172 4,172 C26,172 40,160 44,126 Z" fill="#B0603E"/>'
            '<path d="M36,122 C44,118 54,118 58,124 L44,132 Z" fill="#B0603E"/></g>'
            f'<g {L}><ellipse cx="0" cy="126" rx="44" ry="8" fill="#8E4A30"/></g>'
            + flat('<path d="M-34,148 Q0,158 34,148" stroke="#E9C9A0" stroke-width="4" fill="none" opacity="0.8"/>'))
    out.append(mk("interior", "lamp", lamp, (0, 0), pad=16,
                  use=U + f"A small clay oil lamp hanging on three cords from a hook; origin = the hook (sway +-2 deg about it). "
                          f"Flame: interior/lamp-flame at lamp origin + {LAMP_FLAME_AT} fpx x scale. Bloom: interior/lamp-bloom "
                          "centred on the flame. Hang it on the middle level's right side, FAR from Pip (never near his head)."))
    flame = (f'<g {B}><path d="M0,0 C-9,-6 -9,-20 0,-34 C9,-20 9,-6 0,0 Z" fill="#FFC45C"/></g>'
             f'<g {L}><path d="M0,-2 C-4,-7 -4,-15 0,-23 C4,-15 4,-7 0,-2 Z" fill="#FFE7A6"/></g>')
    out.append(mk("interior", "lamp-flame", flame, (0, 0), pad=12,
                  use=U + "The lamp's small flame (cut paper, soft yellow; no white core). Pivot = base; flicker scaleY 0.94-1.05, "
                          "rotate +-3 deg."))
    bloom = ('<defs><radialGradient id="i4-b" cx="0" cy="0" r="520" gradientUnits="userSpaceOnUse">'
             '<stop offset="0" stop-color="#FFD9A0" stop-opacity="0.5"/><stop offset="0.3" stop-color="#FFCB82" stop-opacity="0.28"/>'
             '<stop offset="0.65" stop-color="#FFC277" stop-opacity="0.08"/><stop offset="1" stop-color="#FFC277" stop-opacity="0"/>'
             '</radialGradient></defs><circle r="520" fill="url(#i4-b)"/>')
    out.append(mk("interior", "lamp-bloom", bloom, (0, 0), k=KB, shadow=False, pad=4,
                  use=U + "The lamp's light: a FLAT, soft, low-contrast warm bloom (r 520 fpx, peak opacity 0.5, no bright core, "
                          "no rays): never star-like. Centre it on the flame; draw at opacity 0.6-0.9 (mixBlendMode 'screen' "
                          "optional). Not God-light. Keep Pip's head outside its inner half (r > ~260 fpx from the flame)."))

    # ---- animals asleep (closed eyes, soft smiles), origin = ground centre, face right; flipX for the partner
    A = U + "Asleep (eyes closed, soft smile, round), origin = ground centre under the body, faces right (flipX the partner). "
    W1, W2 = "#FBF3E4", "#EFE3CC"
    lamb = (f'<g {B}><ellipse cx="0" cy="-38" rx="78" ry="38" fill="{W1}"/>'
            + "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{W1}"/>' for x, y, r in
                      ((-56, -50, 26), (-26, -66, 28), (8, -68, 28), (40, -60, 26), (-62, -24, 20), (56, -30, 22)))
            + '</g>'
            f'<g {L}><ellipse cx="78" cy="-34" rx="30" ry="24" fill="#F3DCC6"/><ellipse cx="56" cy="-48" rx="15" ry="8" fill="#E8C9AE" '
            f'transform="rotate(-25 56 -48)"/><circle cx="66" cy="-58" r="14" fill="{W2}"/></g>'
            + flat(closed_eye(82, -38, 5.5) + blush(90, -26, 5.5, 0.5) + '<ellipse cx="104" cy="-34" rx="3" ry="2.4" fill="#C77B70"/>'
                   + smile("M96,-24 Q100,-21 104,-25", col="#7A4A3A", w=2)))
    out.append(mk("interior", "sleep-lamb", lamb, (0, 0), pad=16, use=A + "A lamb curled up (~220x110 fpx). Breathe: scaleY 1-1.02."))
    LB, LM = "#E9B45A", "#C9803C"
    lion = (f'<g {B}><path d="M-110,-20 C-130,-34 -132,-56 -118,-62" stroke="{LB}" stroke-width="8" fill="none" stroke-linecap="round"/>'
            f'<circle cx="-118" cy="-64" r="9" fill="{LM}"/><ellipse cx="-6" cy="-36" rx="96" ry="36" fill="{LB}"/>'
            f'<ellipse cx="60" cy="-10" rx="34" ry="12" fill="{LB}"/></g>'
            f'<g {L}><circle cx="86" cy="-46" r="46" fill="{LM}"/><circle cx="90" cy="-42" r="32" fill="{LB}"/>'
            f'<ellipse cx="104" cy="-30" rx="15" ry="11" fill="#F8DDA6"/></g>'
            + flat(closed_eye(80, -48, 5.5) + closed_eye(104, -48, 5) + '<ellipse cx="108" cy="-36" rx="5" ry="3.6" fill="#7A4A3A"/>'
                   + blush(72, -32, 6, 0.45) + smile("M100,-26 Q106,-22 112,-27", col="#7A4A3A", w=2)))
    out.append(mk("interior", "sleep-lion", lion, (0, 0), pad=16, use=A + "A lion cub asleep, head on its paws (~270x100 fpx)."))
    BR, BRL = "#9C6B48", "#D9B48E"
    bear = (f'<g {B}><ellipse cx="0" cy="-44" rx="92" ry="44" fill="{BR}"/><ellipse cx="66" cy="-10" rx="30" ry="12" fill="{BR}"/></g>'
            f'<g {L}><circle cx="62" cy="-88" r="14" fill="{BR}"/><circle cx="62" cy="-88" r="7" fill="{BRL}"/>'
            f'<circle cx="84" cy="-56" r="40" fill="{BR}"/><ellipse cx="102" cy="-44" rx="18" ry="14" fill="{BRL}"/></g>'
            + flat(closed_eye(82, -60, 5.5) + '<ellipse cx="110" cy="-50" rx="6" ry="4.4" fill="#3A2420"/>'
                   + blush(72, -42, 6, 0.45) + smile("M98,-36 Q104,-32 110,-37", col="#5E3A2A", w=2)))
    out.append(mk("interior", "sleep-bear", bear, (0, 0), pad=16, use=A + "A bear cub asleep, curled (~240x120 fpx)."))
    ZB, ZS = "#F6F1E6", "#3A3236"
    zstr = "".join(f'<path d="M{x},-92 C{x + 8},-72 {x - 4},-52 {x + 4},-30" fill="none" stroke="{ZS}" stroke-width="8" stroke-linecap="round"/>'
                   for x in (-70, -44, -18, 8, 34))
    zebra = (f'<defs><clipPath id="i4-z"><ellipse cx="-14" cy="-44" rx="96" ry="44"/></clipPath></defs>'
             f'<g {B}><ellipse cx="-14" cy="-44" rx="96" ry="44" fill="{ZB}"/><g clip-path="url(#i4-z)">{zstr}</g>'
             f'<rect x="-60" y="-16" width="110" height="16" rx="8" fill="{ZB}"/></g>'
             f'<g {L}><path d="M50,-60 C64,-84 86,-92 104,-88 L112,-70 C96,-70 80,-62 70,-44 Z" fill="{ZB}"/>'
             f'<path d="M54,-66 C66,-84 84,-94 100,-92" fill="none" stroke="{ZS}" stroke-width="8" stroke-linecap="round"/>'
             f'<ellipse cx="114" cy="-62" rx="30" ry="20" fill="{ZB}"/><ellipse cx="136" cy="-56" rx="14" ry="12" fill="#4A4044"/>'
             f'<ellipse cx="102" cy="-84" rx="6" ry="12" fill="{ZB}" transform="rotate(-30 102 -84)"/></g>'
             + flat(closed_eye(112, -66, 5) + blush(104, -52, 5, 0.45) + smile("M128,-46 Q133,-43 138,-47", col="#F6F1E6", w=2)))
    out.append(mk("interior", "sleep-zebra", zebra, (0, 0), pad=16, use=A + "A zebra lying down, head low, asleep (~270x110 fpx)."))
    EB, ED = "#A3ACBE", "#8A93A7"
    ele = (f'<g {B}><ellipse cx="-10" cy="-62" rx="120" ry="62" fill="{EB}"/><ellipse cx="70" cy="-12" rx="44" ry="14" fill="{EB}"/>'
           f'<ellipse cx="-70" cy="-12" rx="40" ry="13" fill="{ED}"/></g>'
           f'<g {L}><circle cx="108" cy="-70" r="50" fill="{EB}"/>'
           f'<ellipse cx="80" cy="-70" rx="32" ry="40" fill="{ED}" transform="rotate(10 80 -70)"/>'
           f'<ellipse cx="80" cy="-68" rx="19" ry="26" fill="#E7B4B2" transform="rotate(10 80 -68)"/>'
           f'<path d="M142,-50 C158,-30 160,-10 146,-4 C136,0 128,-6 132,-14" fill="none" stroke="{EB}" stroke-width="20" stroke-linecap="round"/></g>'
           + flat(closed_eye(118, -80, 6) + blush(124, -58, 7, 0.45) + smile("M110,-44 Q116,-40 122,-44", col="#5E4A4A", w=2.2)))
    out.append(mk("interior", "sleep-elephant", ele, (0, 0), pad=16, use=A + "An elephant lying down asleep, trunk curled (~320x140 fpx)."))
    GB, GS = "#F2C468", "#C9793C"
    gspots = "".join(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{GS}"/>' for cx, cy, r in
                     ((-50, -50, 10), (-20, -60, 11), (10, -52, 10), (-36, -28, 8), (0, -30, 8), (34, -40, 7)))
    gir = (f'<g {B}><path d="M30,-60 C44,-110 50,-150 56,-176 L78,-172 C74,-140 66,-100 60,-50 Z" fill="{GB}"/>'
           f'<circle cx="54" cy="-120" r="7" fill="{GS}"/><circle cx="62" cy="-150" r="6" fill="{GS}"/>'
           f'<ellipse cx="-10" cy="-42" rx="76" ry="42" fill="{GB}"/>{gspots}'
           f'<ellipse cx="-50" cy="-8" rx="30" ry="9" fill="#D9A650"/><ellipse cx="40" cy="-8" rx="30" ry="9" fill="#D9A650"/></g>'
           f'<g transform="translate(72 -186)"><g {L}><path d="M-8,-20 L-10,-36" stroke="#B86C34" stroke-width="5" stroke-linecap="round"/>'
           '<circle cx="-10" cy="-38" r="5" fill="#8A4E2A"/><path d="M4,-20 L6,-36" stroke="#B86C34" stroke-width="5" stroke-linecap="round"/>'
           f'<circle cx="6" cy="-38" r="5" fill="#8A4E2A"/><ellipse cx="2" cy="0" rx="24" ry="20" fill="{GB}"/></g>'
           f'<g {L}><ellipse cx="20" cy="8" rx="14" ry="11" fill="#F8DDA6"/></g>'
           + flat(closed_eye(2, -4, 5) + blush(-6, 8, 5.5, 0.5) + smile("M18,15 Q23,18 27,14", w=2)) + '</g>')
    out.append(mk("interior", "sleep-giraffe", gir, (0, 0), pad=16,
                  use=A + "A giraffe lying down, neck up, eyes closed (~200x250 fpx; fits the lower level at scale <= 1)."))
    rab = (f'<g {B}><ellipse cx="0" cy="-26" rx="44" ry="26" fill="#DCC3A5"/><circle cx="-42" cy="-24" r="12" fill="#FFF6EC"/></g>'
           f'<g {L}><ellipse cx="26" cy="-56" rx="9" ry="26" fill="#DFC7AA" transform="rotate(60 26 -56)"/>'
           f'<circle cx="40" cy="-30" r="24" fill="#DFC7AA"/><ellipse cx="54" cy="-24" rx="11" ry="8" fill="#F3E6D4"/></g>'
           + flat(closed_eye(42, -34, 4.6) + '<ellipse cx="62" cy="-26" rx="3.4" ry="2.6" fill="#E58A86"/>' + blush(34, -22, 5, 0.45)))
    out.append(mk("interior", "sleep-rabbit", rab, (0, 0), pad=16, use=A + "A rabbit curled up asleep, ears down (~110x70 fpx)."))
    def roost_bird(x, col, wing):
        return (f'<g transform="translate({x} 0)"><g {B}><ellipse cx="0" cy="-30" rx="28" ry="24" fill="{col}"/>'
                f'<path d="M-24,-26 L-44,-20 L-26,-14 Z" fill="{wing}"/></g>'
                f'<g {L}><circle cx="16" cy="-46" r="16" fill="{col}"/><ellipse cx="-4" cy="-26" rx="18" ry="13" fill="{wing}"/></g>'
                + flat(closed_eye(20, -48, 4) + '<path d="M30,-46 L38,-43 L30,-40 Z" fill="#E9A23B"/>' + blush(22, -38, 4, 0.5)
                       + '<path d="M-6,-6 L-6,2 M8,-6 L8,2" stroke="#C9803C" stroke-width="3" stroke-linecap="round"/>') + '</g>')
    roost = (f'<g {B}><rect x="-90" y="0" width="180" height="12" rx="6" fill="#8C5638"/></g>'
             + roost_bird(-34, "#C9A27A", "#A97E58") + roost_bird(34, "#B9926C", "#96704E"))
    out.append(mk("interior", "roost-pair", roost, (0, 0), pad=16,
                  use=U + "Two little brown birds asleep side by side on a short perch (6.4 'Even little birds like me!'): "
                          "origin = the perch's top centre, ~180x70 fpx. Near (not around) Pip."))
    return out


# ================================================================ ARARAT
ROCK, ROCKD, ROCKL = "#A8916E", "#8E7A5C", "#C2AC86"
GRASS, GRASSD = "#9DB46A", "#86A058"


def peak(w, h, seed, shelf=0.0):
    """a rounded paper mountain top, origin = base centre (y 0 = where the water usually meets it); the slopes keep
    widening below the base down to y +520 so lowering the water never shows a cut edge."""
    hw = w / 2
    sh = shelf or hw * 0.14
    top = (f"M{-hw * 1.9:.0f},520 C{-hw * 1.4:.0f},260 {-hw * 1.1:.0f},80 {-hw * 0.95:.0f},{-h * 0.25:.0f} "
           f"C{-hw * 0.85:.0f},{-h * 0.75:.0f} {-hw * 0.55:.0f},{-h:.0f} {-sh:.0f},{-h:.0f} L{sh:.0f},{-h:.0f} "
           f"C{hw * 0.55:.0f},{-h:.0f} {hw * 0.85:.0f},{-h * 0.75:.0f} {hw * 0.95:.0f},{-h * 0.25:.0f} "
           f"C{hw * 1.1:.0f},80 {hw * 1.4:.0f},260 {hw * 1.9:.0f},520 Z")
    cid = f"pk{seed}"
    s = f'<defs><clipPath id="{cid}"><path d="{top}"/></clipPath></defs>'
    s += f'<g {B}><path d="{top}" fill="{ROCK}"/></g>'
    light = (f'<path d="M{-sh - hw * 0.1:.0f},{-h - 10:.0f} C{-hw * 0.5:.0f},{-h * 0.8:.0f} {-hw * 0.9:.0f},{-h * 0.2:.0f} {-hw * 1.4:.0f},300 '
             f'L{-hw * 2:.0f},600 L{-hw * 2:.0f},{-h - 20:.0f} Z" fill="{ROCKL}" opacity="0.55"/>')
    bands = "".join(f'<path d="M{-hw * 2:.0f},{y:.0f} C{-hw * 0.6:.0f},{y - 22:.0f} {hw * 0.6:.0f},{y + 22:.0f} {hw * 2:.0f},{y:.0f}" '
                    f'fill="none" stroke="{ROCKD}" stroke-width="{10 + k * 3}" stroke-linecap="round" opacity="0.28"/>'
                    for k, y in enumerate((-h * 0.45, h * 0.05 - 20, 160)))
    cap = (f'<path d="M{-hw * 0.75:.0f},{-h * 0.62:.0f} C{-hw * 0.5:.0f},{-h * 0.78:.0f} {-hw * 0.3:.0f},{-h * 0.62:.0f} {-hw * 0.1:.0f},{-h * 0.74:.0f} '
           f'C{hw * 0.15:.0f},{-h * 0.62:.0f} {hw * 0.4:.0f},{-h * 0.76:.0f} {hw * 0.75:.0f},{-h * 0.6:.0f} L{hw:.0f},{-h * 1.2:.0f} L{-hw:.0f},{-h * 1.2:.0f} Z" '
           f'fill="{GRASS}"/>'
           f'<path d="M{-hw * 0.4:.0f},{-h - 4:.0f} C{-hw * 0.2:.0f},{-h * 0.9:.0f} {hw * 0.1:.0f},{-h * 0.96:.0f} {hw * 0.35:.0f},{-h * 0.88:.0f} '
           f'L{hw * 0.4:.0f},{-h * 1.2:.0f} L{-hw * 0.4:.0f},{-h * 1.2:.0f} Z" fill="{GRASSD}" opacity="0.6"/>')
    tufts = "".join(f'<path d="M{x * hw:.0f},{y * h:.0f} q4,-16 9,-20 q2,12 5,20 Z" fill="{GRASSD}"/>'
                    for x, y in ((-0.55, -0.3), (0.5, -0.2), (0.15, -0.35), (-0.2, -0.1)))
    s += f'<g {L}><g clip-path="url(#{cid})">{light}{bands}{cap}{tufts}</g></g>'
    return s


def specs_ararat():
    out = []
    U = "Ep04 the mountains of Ararat (8:4-5): rounded, soft green-brown paper, friendly. "
    far = ('<g filter="url(#paperFar)"><path fill="#B9B4C8" opacity="0.9" d="M-140,700 C40,690 120,600 220,590 C320,580 380,660 480,668 '
           'C600,676 660,560 780,548 C900,536 960,640 1080,650 C1200,660 1260,590 1380,584 C1500,578 1560,670 1680,676 '
           'C1800,682 1880,610 1960,604 C2020,600 2050,640 2060,660 L2060,1100 L-140,1100 Z"/></g>'
           '<g filter="url(#paperFar)"><path fill="#A7B48C" d="M-140,740 C60,730 160,660 300,654 C440,648 520,720 640,724 '
           'C760,728 860,668 980,664 C1100,660 1180,724 1300,728 C1420,732 1520,676 1640,672 C1760,668 1860,728 2060,724 '
           'L2060,1100 L-140,1100 Z"/></g>')
    out.append(mk("ararat", "peaks-far", far, (960, 800), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: a far range of soft lilac and green-brown rounded peaks (tops ~ y 550-730). Draw BEHIND "
                          "sea/horizon and slide it up (y +160 -> 0) so the tops appear above the water (7.6 'visible')."))
    for n, (w, h, sd) in (("peak-a", (420, 220, 1)), ("peak-b", (560, 300, 2)), ("peak-c", (340, 170, 3))):
        out.append(mk("ararat", n, peak(w, h, sd), (0, 0), pad=20,
                      use=U + f"A single rounded mountain top (~{w}x{h} fpx above its base, a grassy cap; the slopes keep widening "
                              "520 fpx below the base so the water can cover any part). Origin = base centre. 7.6: pop up one by one from between the wave strips (y +h -> 0, "
                              "soft spring), only rock and grass: nothing on it."))
    big = f'<g transform="translate(0 370)">{peak(1300, 420, 4, shelf=320)}</g>'
    out.append(mk("ararat", "peak-ark", big + '<rect x="-2" y="-10" width="4" height="10" fill="none"/>', (0, 0), pad=20,
                  use=U + "The broad peak the ark comes to rest on (7.4): a wide rounded mountain top with a flat shelf (x -320..320). "
                          "ORIGIN = where the ark rig's origin goes (the grassy shelf top sits 50 fpx above it, so the round hull nests into the grass) (same x, y; the ark at scale s -> the "
                          "peak at scale s or a bit more). Its base line is 420 fpx below the shelf and the slopes widen down to ~940 fpx below it; the sea strips cover its lower part."))
    return out


# ================================================================ FLIGHT (raven, dove)
DOVE, DOVEW, DOVES = "#FFFFFF", "#EDE6D8", "#D6CCB8"
BEAK_TIP = (80, -32)      # the dove's beak tip in her frame (fpx): flight/dove-leaf goes here, same origin as the dove
BIRD_SIL = ("M-60,4 C-46,-18 -18,-28 6,-28 C14,-44 28,-58 48,-58 C64,-58 74,-46 72,-32 C70,-20 62,-12 54,-8 "
            "C60,8 50,26 24,32 C-6,38 -40,30 -60,4 Z")
TAIL = "M-54,-4 C-70,-14 -88,-22 -100,-20 C-104,-12 -100,-6 -96,-4 C-104,0 -104,8 -98,12 C-88,16 -70,14 -54,10 Z"
WING_UP = ("M-26,-14 C-30,-50 -12,-86 22,-104 C30,-100 30,-92 24,-86 C34,-86 36,-78 28,-70 C38,-68 38,-60 28,-54 "
           "C20,-36 12,-22 4,-12 Z")
WING_DN = ("M-26,0 C-30,34 -14,66 16,82 C24,78 22,70 16,66 C26,66 26,58 18,54 C28,50 26,42 16,40 C12,24 8,12 2,2 Z")
WING_FOLD = "M-50,2 C-38,-22 -2,-30 26,-16 C22,-2 6,10 -16,14 C-30,16 -44,12 -50,2 Z"


def bird(pose, body, wing, line, beak, cheek, smile_col, beak_d=None):
    far = ""
    if pose == "a":
        far = f'<g {B}><path d="{WING_UP}" transform="translate(16 4) rotate(8)" fill="{line}"/></g>'
    feet = ""
    if pose == "perch":
        feet = f'<g {B}><path d="M-4,28 L-6,42 M12,28 L14,42" stroke="#E8A796" stroke-width="5" stroke-linecap="round"/></g>'
    w = {"a": WING_UP, "b": WING_DN, "perch": WING_FOLD}[pose]
    feathers = {"a": "M-16,-22 C-14,-48 0,-72 18,-88 M-4,-18 C2,-40 12,-58 26,-68",
                "b": "M-16,6 C-18,30 -6,52 12,66 M-4,6 C-2,24 6,40 18,50",
                "perch": "M-36,2 C-24,-12 -2,-16 16,-12 M-30,8 C-16,0 2,-2 14,0"}[pose]
    bd = beak_d or "M66,-38 C74,-38 80,-35 82,-32 C78,-28 72,-27 66,-28 Z"
    return (feet + far + f'<g {B}><path d="{TAIL}" fill="{line}"/><path d="{BIRD_SIL}" fill="{body}"/></g>'
            f'<g {L}><path d="{w}" fill="{wing}"/></g>'
            + flat(f'<path d="{feathers}" stroke="{line}" stroke-width="3" fill="none" stroke-linecap="round"/>'
                   f'<path d="M-90,-8 L-62,-2 M-92,6 L-62,4" stroke="{body}" stroke-width="2" opacity="0.5" stroke-linecap="round"/>')
            + f'<g {L}><path d="{bd}" fill="{beak}"/></g>'
            + flat(bead_eye(54, -40, 4.4, 5.6, 1.8) + blush(54, -24, 5.5, cheek) + smile("M62,-22 Q66,-19 70,-22", col=smile_col, w=1.8)))


def dove(pose):
    return bird(pose, DOVE, DOVEW, DOVES, "#E8A796", 0.5, "#B97A6A")


def specs_flight():
    out = []
    U = "Ep04 bird (round, soft, smiling), faces right, origin = body centre; flipX to fly left. Pip is ~260 px tall at scale 1. "
    for p, nm in (("a", "wings up"), ("b", "wings down")):
        out.append(mk("flight", f"dove-{p}", dove(p), (0, 0), pad=16,
                      use=U + f"The DOVE (8:8-12), flying, {nm} (~200x150 fpx): alternate a/b every 5-6 frames. Bright white, "
                              "pink beak, happy bead eye. Never lost or sad."))
    out.append(mk("flight", "dove-perch", dove("perch"), (0, 0), pad=16,
                  use=U + "The dove perched, wing folded, little pink feet (bottom at y +40): on Noah's hand (8:9) put her origin "
                          "~40 fpx x scale above the palm; she may hop a little. Same head as dove-a/b."))
    leaf = ('<rect x="-2" y="-2" width="4" height="4" fill="none"/>'   # keeps the dove's origin inside the box
            f'<g {L}><path d="M{BEAK_TIP[0] - 8},{BEAK_TIP[1]} L{BEAK_TIP[0] + 14},{BEAK_TIP[1] + 4}" stroke="{OLIVED}" stroke-width="3" '
            f'stroke-linecap="round"/>{olive_leaf(BEAK_TIP[0] + 10, BEAK_TIP[1] + 4, 25, 0.9)}{olive_leaf(BEAK_TIP[0] + 4, BEAK_TIP[1] + 2, 70, 0.7, OLIVEL)}</g>')
    out.append(mk("flight", "dove-leaf", leaf, (0, 0), pad=14,
                  use=U + "9.2 'a freshly plucked olive leaf': the green olive sprig in her beak. SAME ORIGIN as flight/dove-a/b/"
                          "perch: draw it after the dove with the same x, y, scale, flipX (follows any pose)."))
    big = (f'<g {B}><path d="M-120,10 C-100,2 -70,0 -50,0" stroke="{OLIVED}" stroke-width="6" fill="none" stroke-linecap="round"/></g>'
           f'<g {B}>{olive_leaf(-56, 0, -4, 3.0)}</g>'
           + flat('<path d="M-30,-2 L0,-14 M0,0 L30,-12 M30,1 L56,-8 M-30,2 L0,14 M0,0 L30,12 M30,-1 L56,8" stroke="#6E8E44" '
                  'stroke-width="2" opacity="0.7" stroke-linecap="round"/>'))
    out.append(mk("flight", "olive-leaf", big, (0, 0), pad=16,
                  use="Ep04 olive leaf: a single big green olive leaf on a short stem (~250x60 fpx), origin = centre. 9.3 'A leaf! "
                      "A green leaf!' and the recap (12.2) pop."))
    for p in ("a", "b"):
        rv = bird(p, "#3B3350", "#544A6E", "#2E2840", "#5A5468", 0.6, "#C9B8E0",
                  beak_d="M66,-40 C76,-40 84,-35 86,-31 C80,-27 72,-26 66,-27 Z")
        rv += flat('<circle cx="56" cy="-41" r="6.4" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity="0.45"/>'
                   '<path d="M20,-46 C30,-54 42,-56 52,-54" stroke="#6C6288" stroke-width="4" fill="none" opacity="0.6" stroke-linecap="round"/>')
        out.append(mk("flight", f"raven-{p}", rv, (0, 0), pad=16,
                      use=U + f"The RAVEN (8:7), flying, wings {'up' if p == 'a' else 'down'} (~190x180 fpx): round, soft, smiling, "
                              "black-violet paper with a lilac sheen, never ominous. Back and forth over the water (loops), never "
                              "landing on anything in the water."))
    return out


# ================================================================ DRY GROUND
def sprout(x, y, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0,0 C0,-10 -1,-18 0,-26" stroke="#5E9142" stroke-width="3.4" '
            f'fill="none" stroke-linecap="round"/><path d="M0,-18 C-8,-26 -18,-26 -22,-20 C-14,-14 -6,-14 0,-18 Z" fill="#8CC05E"/>'
            f'<path d="M0,-24 C6,-34 18,-36 22,-30 C14,-22 6,-22 0,-24 Z" fill="#A6D06C"/></g>')


def olive_tree(h, seed=0):
    """an olive tree: a wide, low, silvery-green canopy in soft lobes over a short twisty trunk; origin = trunk base."""
    tr = (f'<g {B}><path d="M-16,0 C-6,-{h * 0.12:.0f} -26,-{h * 0.26:.0f} -8,-{h * 0.4:.0f} L-30,-{h * 0.52:.0f} L-20,-{h * 0.55:.0f} '
          f'L0,-{h * 0.44:.0f} L18,-{h * 0.56:.0f} L28,-{h * 0.52:.0f} L10,-{h * 0.38:.0f} C22,-{h * 0.24:.0f} 4,-{h * 0.12:.0f} 16,0 Z" '
          f'fill="#7E6248"/></g>')
    lobes = [(-0.42, 0.6, 0.2), (-0.2, 0.76, 0.24), (0.08, 0.8, 0.25), (0.34, 0.7, 0.22), (0.5, 0.56, 0.16), (-0.02, 0.6, 0.2)]
    can = f'<g {B}>' + "".join(f'<ellipse cx="{x * h:.0f}" cy="{-y * h:.0f}" rx="{r * h * 1.25:.0f}" ry="{r * h * 0.85:.0f}" fill="#8EA27A"/>'
                               for x, y, r in lobes) + '</g>'
    can += f'<g {L}>' + "".join(f'<ellipse cx="{x * h - 8:.0f}" cy="{-y * h - 10:.0f}" rx="{r * h * 0.8:.0f}" ry="{r * h * 0.45:.0f}" fill="#AEBF98"/>'
                                for x, y, r in lobes[1:4]) + '</g>'
    can += flat("".join(f'<ellipse cx="{(x + dx) * h:.0f}" cy="{-(y + dy) * h:.0f}" rx="{h * 0.035:.1f}" ry="{h * 0.011:.1f}" fill="#D2DCC0" '
                        f'transform="rotate({-30 + k * 25} {(x + dx) * h:.0f} {-(y + dy) * h:.0f})"/>'
                        for x, y, _ in lobes for k, (dx, dy) in enumerate(((-0.1, 0.04), (0.06, -0.05), (0.02, 0.1)))))
    return tr + can


def specs_dryground():
    out = []
    U = "Ep04 after the waters (8:13-19): dry, green-brown, fresh. "
    g = ('<defs><linearGradient id="d4-g" x1="0" y1="760" x2="0" y2="1100" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" stop-color="#B5B878"/><stop offset="0.5" stop-color="#A3AF68"/><stop offset="1" stop-color="#8E9F58"/>'
         '</linearGradient></defs>'
         '<g filter="url(#paperMid)"><path fill="url(#d4-g)" d="M-140,800 C160,782 420,770 700,778 C960,786 1180,790 1420,780 '
         'C1680,770 1880,764 2060,770 L2060,1100 L-140,1100 Z"/></g>'
         '<g filter="url(#piece)">'
         + "".join(f'<path d="M{x},{y} c{w * 0.3:.0f},-10 {w * 0.7:.0f},-10 {w},0 c{-w * 0.3:.0f},12 {-w * 0.7:.0f},12 {-w},0 Z" fill="{c}"/>'
                   for x, y, w, c in ((80, 860, 220, "#B49A6E"), (620, 900, 260, "#BCA276"), (1240, 850, 200, "#B49A6E"),
                                      (1600, 960, 280, "#BCA276"), (320, 1010, 240, "#AE9468")))
         + "".join(sprout(x, y, s) for x, y, s in ((140, 840, 1.0), (300, 900, 1.2), (520, 830, 0.9), (760, 960, 1.3), (980, 850, 1.0),
                                                   (1180, 1000, 1.3), (1360, 880, 1.0), (1560, 830, 0.9), (1740, 920, 1.2),
                                                   (1920, 860, 1.0), (430, 1040, 1.4), (1460, 1050, 1.4)))
         + '</g>')
    out.append(mk("dryground", "ground", g, (960, 900), k=KL, shadow=False, pad=60,
                  use=U + "Stage layer: the dry ground (top ~ y 765-800), soft green-gold with brown earth patches and fresh green "
                          "sprouts. The family and animals walk out onto it (y 820-1040). Far: dryland/hills-far; sky: sky/day."))
    out.append(mk("dryground", "sprouts", f'<g {B}>{sprout(-30, 0, 1.6)}{sprout(0, 4, 2.0)}{sprout(34, 2, 1.5)}</g>', (0, 0), pad=14,
                  use=U + "A little cluster of three fresh green sprouts, origin = bottom centre. Pop them up (scaleY 0 -> 1) "
                          "around the feet in 10.1-10.6."))
    out.append(mk("dryground", "olive-tree", olive_tree(300), (0, 0), pad=20,
                  use=U + "An olive tree (~300 fpx tall, silvery green, twisty trunk), origin = trunk base."))
    hill = (f'<g {B}><path d="M-260,0 C-200,-60 -100,-110 0,-112 C100,-110 200,-60 260,0 Z" fill="#9DBA6E"/></g>'
            f'<g {L}><path d="M-200,0 C-150,-40 -60,-70 20,-72 C110,-70 190,-36 230,0 Z" fill="#AECA7C"/></g>'
            f'<g transform="translate(20 -104) scale(0.36)">{olive_tree(300)}</g>')
    out.append(mk("dryground", "olive-hill", hill, (0, 0), pad=20,
                  use=U + "A far green hill with an olive tree on top (~520x220 fpx), origin = base centre: 9.5-9.6 the dove flies "
                          "away and lands in this tree (tree top ~ (20, -210)). Place it on dryland/hills-far or far ararat peaks."))
    return out
