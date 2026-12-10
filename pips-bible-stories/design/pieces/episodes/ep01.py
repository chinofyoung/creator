"""Ep01 "In the Beginning": the episode-only world pieces (all in the ui group): the Day 1-7 numbers and recap
cards (Creation days), the title lettering, the Genesis 1:1 memory-verse card and the end tease for Ep02.
Drawn with the shared kit (D/pieces/worldkit.py); world.py adds them to the ui group.

A new episode adds D/pieces/episodes/epNN.py with its own specs_ui() (title-epNN, verse card, end tease, ...)
and lists the module in world.py EPISODES."""
import math

from worldkit import (B, BIRD_BODY, BROWN, BROWN2, CREAM, L, SPARK, WING_UP, bead_eye, blush, daisy_at, flat, mk,
                      txt, ui_end_plate, ui_title_channel, ui_title_plate)

# ================================================================ UI (Creation days)
DAY_COL = {1: "#F4B53F", 2: "#7CB8DC", 3: "#73AC52", 4: "#F29A4A", 5: "#4FA3A5", 6: "#E7735A", 7: "#A99BD0"}


def day_icon(n):
    """small cut-paper icon for the recap card of day n, centred near (0, 30)."""
    if n == 1:   # light: night and day halves of one disc, a few rays on the light side
        rays = "".join(f'<path d="M-6,-70 Q0,-92 6,-70 Z" transform="translate(0 30) rotate({a})" fill="#F6C56A"/>' for a in (30, 60, 90, 120, 150))
        return (f'<g {L}>{rays}</g><g {L}><path d="M0,-22 A52,52 0 0 0 0,82 Z" fill="#34477E"/>'
                '<path d="M0,-22 A52,52 0 0 1 0,82 Z" fill="#F6C56A"/></g>'
                + flat(f'<path d="{SPARK}" transform="translate(-24 14) scale(0.5)" fill="#FFF6E0"/>'
                       '<circle cx="-30" cy="50" r="3" fill="#FFF6E0"/>'))
    if n == 2:   # sky: a window of blue with a cloud
        return (f'<g {L}><rect x="-76" y="-34" width="152" height="124" rx="20" fill="#A9D3EC"/></g>'
                f'<g {L}><path d="M-52,58 C-56,40 -38,28 -24,34 C-18,14 12,12 20,32 C36,26 52,38 48,58 Z" fill="#FFF6EC"/></g>'
                f'<g {L}><path d="M16,-6 C20,-14 30,-16 36,-10 C40,-16 50,-14 52,-6 Z" fill="#FFF6EC"/></g>')
    if n == 3:   # land and plants: hill, little tree, flower
        return (f'<g {L}><path d="M-86,98 C-52,34 52,34 86,98 Z" fill="#73AC52"/></g>'
                f'<g {L}><rect x="-6" y="0" width="12" height="50" rx="4" fill="#8A5A3C"/></g>'
                f'<g {L}><circle cx="0" cy="-8" r="30" fill="#4E8A3E"/><circle cx="-14" cy="0" r="18" fill="#66A44E"/>'
                '<circle cx="12" cy="-16" r="6" fill="#E9553E"/></g>'
                f'<g {L}>{daisy_at(48, 74, 0.7, "#FFF7EC")}{daisy_at(-50, 80, 0.6, "#F7A9B8")}</g>')
    if n == 4:   # sun, moon and stars
        pet = "".join(f'<path d="M-6,-30 Q0,-48 6,-30 Z" transform="rotate({a})" fill="#FFD27A"/>' for a in range(0, 360, 45))
        return (f'<g {L}><g transform="translate(-30 10)">{pet}<circle r="28" fill="#FFDB8C"/><circle r="20" fill="#FFF0BE"/></g></g>'
                '<defs><mask id="dc4m" maskUnits="userSpaceOnUse" x="0" y="20" width="90" height="90">'
                '<circle cx="40" cy="70" r="28" fill="#fff"/><circle cx="54" cy="60" r="24" fill="#000"/></mask></defs>'
                f'<g {L}><circle cx="40" cy="70" r="28" fill="#FFE9B8" mask="url(#dc4m)"/></g>'
                + flat(f'<path d="{SPARK}" transform="translate(48 -10) scale(0.7)" fill="#F6C56A"/>'
                       f'<path d="{SPARK}" transform="translate(-56 72) scale(0.5)" fill="#F6C56A"/>'))
    if n == 5:   # fish and birds
        return (f'<g {L}><path d="M-86,62 C-66,48 -46,48 -26,62 C-6,76 14,76 34,62 C54,48 74,48 86,58 L86,110 L-86,110 Z" fill="#5FA7C6"/></g>'
                f'<g {L}><g transform="translate(6 88) scale(0.5)"><path d="M-38,0 C-56,-6 -68,-26 -76,-32 C-71,-12 -71,12 -76,32 C-68,26 -56,6 -38,0 Z" fill="#E7735A"/>'
                '<ellipse rx="46" ry="34" fill="#F29A74"/></g></g>'
                f'<g {L}><g transform="translate(-4 -2) scale(1.4)"><path d="{BIRD_BODY}" fill="#4FA3A5"/><path d="{WING_UP}" fill="#7CC4BE"/></g></g>'
                + flat('<circle cx="24" cy="86" r="2.5" fill="#3A2420"/><circle cx="18.4" cy="-3.4" r="3" fill="#3A2420"/>'))
    if n == 6:   # animals: the lion cub's face
        mane = "".join(f'<circle cx="{34 * math.cos(t):.1f}" cy="{34 * math.sin(t):.1f}" r="15"/>' for t in [i * math.pi / 6 for i in range(12)])
        return (f'<g {L}><g transform="translate(0 30)" fill="#C4612B"><circle r="40"/>{mane}</g></g>'
                f'<g {L}><g transform="translate(0 30)"><circle cx="-24" cy="-24" r="10" fill="#EBAA4E"/><circle cx="24" cy="-24" r="10" fill="#EBAA4E"/>'
                '<circle r="30" fill="#F4BC5F"/></g></g>'
                f'<g {L}><g transform="translate(0 30)" fill="#FDE7BE"><ellipse cx="-7" cy="12" rx="10" ry="8"/><ellipse cx="7" cy="12" rx="10" ry="8"/></g></g>'
                + flat('<g transform="translate(0 30)">' + bead_eye(-11, -6, 4.2, 5.4, 1.7) + bead_eye(11, -6, 4.2, 5.4, 1.7)
                       + blush(-20, 6, 5.5, 0.55) + blush(20, 6, 5.5, 0.55)
                       + '<path d="M-6,4 Q0,0 6,4 Q3,9 0,9 Q-3,9 -6,4 Z" fill="#6B3A2A"/></g>'))
    # 7: rest -- a soft heart with sparkles (blessed and holy)
    return (f'<g {L}><path d="M0,96 C-66,52 -66,-4 -30,-4 C-12,-4 0,8 0,20 C0,8 12,-4 30,-4 C66,-4 66,52 0,96 Z" fill="#F7A9B8"/></g>'
            f'<g {L}><path d="M0,70 C-34,46 -34,18 -16,18 C-6,18 0,26 0,32 C0,26 6,18 16,18 C34,18 34,46 0,70 Z" fill="#FBD0D8"/></g>'
            + flat(f'<path d="{SPARK}" transform="translate(-60 -18) scale(0.7)" fill="#F6C56A"/>'
                   f'<path d="{SPARK}" transform="translate(62 -10) scale(0.55)" fill="#F6C56A"/>'
                   f'<path d="{SPARK}" transform="translate(58 84) scale(0.45)" fill="#F6C56A"/>'))


ICON_SCALE = {1: 1.12, 2: 1.12, 3: 1.12, 4: 1.3, 5: 1.12, 6: 1.5, 7: 1.12}


def specs_ui():
    """Ep01's ui pieces in WORLD.md order; the shared plates are listed here so they keep their place."""
    out = []
    for n, col in DAY_COL.items():
        body = (f'<g {B}><rect x="-240" y="-110" width="480" height="220" rx="60" fill="{col}"/></g>'
                f'<g {L}><rect x="-224" y="-94" width="448" height="188" rx="46" fill="{CREAM}"/></g>'
                f'<g {L}>{txt(4, 50, f"Day {n}", 124, col)}</g>'
                f'<g {L}>{txt(0, 44, f"Day {n}", 124, BROWN)}</g>')
        out.append(mk("ui", f"day-{n}", body, (0, 0),
                      use=f"'Day {n}' paper number (480x220 fpx). Drops in at the start of Day {n}; keep inside title-safe."))
    for n, col in DAY_COL.items():
        body = (f'<g {B}><rect x="-120" y="-150" width="240" height="300" rx="28" fill="{col}"/></g>'
                f'<g {L}><rect x="-108" y="-138" width="216" height="276" rx="20" fill="{CREAM}"/></g>'
                f'<g {L}>{txt(0, -88, f"Day {n}", 48, BROWN)}</g>'
                f'<g transform="translate(0 30) scale({ICON_SCALE[n]}) translate(0 -30)">{day_icon(n)}</g>')
        out.append(mk("ui", f"daycard-{n}", body, (0, 0),
                      use=f"Small recap card for Day {n} (240x300 fpx) with its icon. The seven fan out in the recap (beat 11)."))
    out += [ui_title_plate(), ui_title_channel()]
    out.append(mk("ui", "title-ep01", f'<g {B}>{txt(0, 46, "In the Beginning", 132, "#F6C56A", "#F6C56A", 26)}</g>'
                  f'<g {L}>{txt(0, 46, "In the Beginning", 132, BROWN)}</g>', (0, 0),
                  use="Ep01 title lettering. On the title plate at y +70."))
    verse = (f'<g {B}><rect x="-680" y="-300" width="1360" height="600" rx="54" fill="#7CB8DC"/></g>'
             f'<g {L}><rect x="-660" y="-280" width="1320" height="560" rx="40" fill="{CREAM}"/></g>'
             f'<g {L}>{txt(0, -104, "In the beginning, God created", 74, BROWN)}{txt(0, -6, "the heavens and the earth.", 74, BROWN)}</g>'
             f'<g {L}><rect x="-200" y="66" width="400" height="104" rx="52" fill="#F6C56A"/></g>'
             f'<g {L}>{txt(0, 138, "Genesis 1:1", 58, BROWN)}</g>'
             + flat(f'<path d="{SPARK}" transform="translate(-600 -220) scale(1.2)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(600 -220) scale(0.9)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(-600 220) scale(0.9)" fill="#F6C56A"/>'
                    f'<path d="{SPARK}" transform="translate(600 220) scale(1.2)" fill="#F6C56A"/>'))
    out.append(mk("ui", "verse-card", verse, (0, 0),
                  use="Memory-verse card, Genesis 1:1 (WEB, verbatim). 1360x600 fpx. Recap (beat 11)."))
    out.append(ui_end_plate())
    out.append(mk("ui", "end-tease-ep02", f'<g {B}>{txt(0, -40, "Next time:", 72, CREAM, CREAM, 22)}'
                  f'{txt(0, 80, "the very first garden!", 100, CREAM, CREAM, 24)}</g>'
                  f'<g {L}>{txt(0, -40, "Next time:", 72, BROWN2)}{txt(0, 80, "the very first garden!", 100, BROWN)}</g>', (0, 0),
                  use="End-card tease lettering for Ep02 (matches Pip's line). On the end plate."))
    return out
