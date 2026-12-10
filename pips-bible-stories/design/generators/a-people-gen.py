#!/usr/bin/env python3
"""Generator: Style A paper diorama -- Noah's ark, people + animals."""
import math, re

SRC = "/Users/chinoyoung/Code/creator/pips-bible-stories/design/style-frames/a-paper-diorama.html"
OUT = "/Users/chinoyoung/Code/creator/pips-bible-stories/design/style-frames/a-paper-diorama-people.html"

src = open(SRC).read()
# reuse the exact paper filters from the approved frame
filters = src[src.index("<!-- ========== PAPER FILTERS"):src.index("<!-- ========== REUSABLE PIECES")]

INK = "#2B1A14"
BLUSH = "#E8705C"
O = []
def a(s): O.append(s)
P = 'filter="url(#piece)"'

# ------------------------------------------------------------------ helpers
def eyes(pid, dx, y, sep, lash=False, rx=5.2, ry=6.6):
    s = f'<g id="{pid}-eyes">'
    for sx in (-1, 1):
        cx = sx * sep + dx
        s += f'<ellipse cx="{cx}" cy="{y}" rx="{rx}" ry="{ry}" fill="{INK}"/>'
        s += f'<circle cx="{cx+1.8}" cy="{y-2.6}" r="2.1" fill="#FFFFFF"/>'
        if lash:
            ox = cx + sx * (rx - 0.5)
            s += f'<path d="M{ox},{y-3} l{sx*5},-4" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>'
    return s + '</g>'

def hand(cx, cy, r, skin, thumb_side=1):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{skin}"/>'
            f'<ellipse cx="{cx+thumb_side*r*0.8}" cy="{cy-r*0.35}" rx="{r*0.42}" ry="{r*0.3}" '
            f'transform="rotate({-thumb_side*35} {cx+thumb_side*r*0.8} {cy-r*0.35})" fill="{skin}"/>')

def arm(aid, sx, sy, ang, L, w0, w1, sleeve, cuff, skin, hr, thumb=1, extra_under="", hand_over=False, open_hand=False):
    """Puppet arm: origin = shoulder pivot, 0deg = hanging down; +ang swings toward viewer-left."""
    r0, r1 = w0 / 2, w1 / 2
    sl = (f'M{-r0},0 C{-r0},{L*0.55} {-r1-2},{L*0.78} {-r1},{L} Q0,{L+7} {r1},{L} '
          f'C{r1+2},{L*0.78} {r0},{L*0.55} {r0},0 A{r0},{r0} 0 0 0 {-r0},0 Z')
    cf = f'M{-r1},{L-9} Q0,{L-3} {r1},{L-9} L{r1},{L} Q0,{L+7} {-r1},{L} Z'
    if open_hand:
        cy = L + hr * 0.8
        fing = ''.join(f'<ellipse cx="{fx*hr*0.32:.1f}" cy="{cy+hr*0.95:.1f}" rx="{hr*0.2:.1f}" ry="{hr*0.42:.1f}" transform="rotate({-fx*8} {fx*hr*0.32:.1f} {cy+hr*0.95:.1f})" fill="{skin}"/>' for fx in (-1.5, -0.5, 0.5, 1.5))
        thumbp = f'<ellipse cx="{thumb*hr*0.95:.1f}" cy="{cy+hr*0.1:.1f}" rx="{hr*0.22:.1f}" ry="{hr*0.48:.1f}" transform="rotate({-thumb*40} {thumb*hr*0.95:.1f} {cy+hr*0.1:.1f})" fill="{skin}"/>'
        hnd = f'<g id="{aid}-hand" {P}>{fing}{thumbp}<ellipse cx="0" cy="{cy:.1f}" rx="{hr*0.85:.1f}" ry="{hr*0.95:.1f}" fill="{skin}"/></g>'
    else:
        hnd = f'<g id="{aid}-hand" {P}>{hand(0, L + hr*0.75, hr, skin, thumb)}</g>'
    sleeve_g = f'<g id="{aid}-sleeve" {P}><path d="{sl}" fill="{sleeve}"/><path d="{cf}" fill="{cuff}"/></g>'
    body = (sleeve_g + hnd) if hand_over else (hnd + sleeve_g)
    return f'<g id="{aid}" transform="translate({sx} {sy}) rotate({ang})">{extra_under}{body}</g>'

def sandals(pid, xs, skin, y=0):
    s = f'<g id="{pid}-feet" {P}>'
    for x in xs:
        s += (f'<ellipse cx="{x}" cy="{y-3}" rx="17" ry="7" fill="#6E4329"/>'
              f'<ellipse cx="{x+2}" cy="{y-9}" rx="13" ry="7.5" fill="{skin}"/>'
              f'<path d="M{x-8},{y-9} Q{x+2},{y-15} {x+12},{y-9}" fill="none" stroke="#6E4329" stroke-width="3.4" stroke-linecap="round"/>')
    return s + '</g>'

# ------------------------------------------------------------------ NOAH
def noah(x, y, s=1.0):
    pid = "noah"
    SK, SKD = "#B97B4E", "#9E6440"
    TUN, TUND = "#D49A45", "#B97F32"
    MAN, MANT = "#9B4234", "#E8C27A"
    CLOTH, CLOTHD = "#EEE2C9", "#D8C8A8"
    IND = "#3F5C8C"
    BEARD, BEARDS = "#FBF7EE", "#E4DCCD"
    g = f'<g id="{pid}" transform="translate({x} {y}) scale({s})">'
    # staff (behind everything, gripped by back hand)
    g += (f'<g id="{pid}-staff" {P}><path d="M-76,2 L-80,-292 C-81,-324 -44,-332 -38,-304 C-35,-292 -46,-288 -50,-296" '
          f'fill="none" stroke="#7E5233" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>')
    # back arm holds staff
    g += arm(f"{pid}-arm-back", -38, -160, 32, 70, 26, 36, MAN, CLOTH, SKD, 13, thumb=-1, hand_over=True)
    # headcloth back drape (in head space -> separate group positioned same as head)
    HX, HY = 3, -222
    g += (f'<g id="{pid}-headcloth-back" transform="translate({HX} {HY})" {P}>'
          f'<path d="M-50,-12 C-56,-52 -30,-68 0,-68 C30,-68 56,-52 50,-12 L60,62 C40,74 -40,74 -60,62 Z" fill="{CLOTHD}"/></g>')
    g += sandals(pid, (-24, 26), SK)
    g += f'<g id="{pid}-neck" {P}><rect x="-12" y="-192" width="24" height="30" rx="8" fill="{SKD}"/></g>'
    # tunic
    tun = ('M-32,-172 C-48,-162 -52,-120 -57,-62 C-60,-34 -66,-18 -67,-12 Q0,0 67,-12 '
           'C66,-18 60,-34 57,-62 C52,-120 48,-162 32,-172 Q0,-160 -32,-172 Z')
    g += (f'<g id="{pid}-tunic" {P}><path d="{tun}" fill="{TUN}"/>'
          f'<path d="M-66,-14 Q0,-2 66,-14 L64,-28 Q0,-16 -64,-28 Z" fill="{IND}"/>'
          f'<path d="M-62,-34 Q0,-23 62,-34 L61,-38 Q0,-27 -61,-38 Z" fill="{CLOTH}"/></g>')
    # mantle draped over the back shoulder and across
    man = ('M-40,-172 C-60,-150 -72,-80 -74,-20 Q-56,-12 -38,-18 C-32,-70 -2,-128 30,-170 Q-4,-178 -40,-172 Z')
    g += (f'<g id="{pid}-mantle" {P}><path d="{man}" fill="{MAN}"/>'
          f'<path d="M30,-170 C-2,-128 -32,-70 -38,-18 L-31,-19 C-25,-70 5,-126 36,-166 Z" fill="{MANT}"/></g>')
    # sash
    g += (f'<g id="{pid}-sash" {P}><path d="M-52,-104 Q0,-94 54,-104 L55,-86 Q0,-76 -53,-86 Z" fill="{CLOTH}"/>'
          f'<path d="M-52,-100 Q0,-90 54,-100 L54,-96 Q0,-86 -52,-96 Z" fill="{MAN}" opacity="0.85"/>'
          f'<path d="M30,-88 L24,-48 L34,-50 L40,-88 Z" fill="{CLOTH}"/><path d="M40,-88 L42,-52 L50,-56 L48,-90 Z" fill="{CLOTHD}"/></g>')
    # head
    dx = 4
    g += f'<g id="{pid}-head" transform="translate({HX} {HY})">'
    g += f'<g id="{pid}-face-base" {P}><ellipse cx="0" cy="0" rx="39" ry="41" fill="{SK}"/></g>'
    g += f'<g id="{pid}-features">'
    g += f'<ellipse cx="{-24+dx}" cy="11" rx="8.5" ry="6.5" fill="{BLUSH}" opacity="0.5"/><ellipse cx="{24+dx}" cy="11" rx="8.5" ry="6.5" fill="{BLUSH}" opacity="0.5"/>'
    g += eyes(pid, dx, -1, 14)
    g += (f'<g id="{pid}-brows" fill="{BEARD}"><ellipse cx="{-15+dx}" cy="-13" rx="10" ry="4.6" transform="rotate(-8 {-15+dx} -13)"/>'
          f'<ellipse cx="{15+dx}" cy="-13" rx="10" ry="4.6" transform="rotate(8 {15+dx} -13)"/></g>')
    g += '</g>'
    # beard (cut-paper lobes like the lamb's wool)
    lobes = [(-37, 2, 11), (37, 2, 11), (-35, 17, 14), (35, 17, 14), (-25, 33, 17), (25, 33, 17),
             (-12, 46, 18), (12, 46, 18), (0, 55, 19), (-6, 70, 14), (7, 72, 13), (0, 84, 10)]
    g += f'<g id="{pid}-beard" {P}>' + ''.join(f'<circle cx="{cx+dx*0.5}" cy="{cy}" r="{r}" fill="{BEARD}"/>' for cx, cy, r in lobes)
    g += f'<path d="M{-30+dx},14 Q{dx},40 {30+dx},14 Q{dx},30 {-30+dx},14 Z" fill="{BEARDS}" opacity="0.6"/></g>'
    g += f'<g id="{pid}-nose" {P}><ellipse cx="{dx+1}" cy="8" rx="4.6" ry="3.8" fill="{SKD}"/></g>'
    g += (f'<g id="{pid}-moustache" {P}><ellipse cx="{-9+dx}" cy="19" rx="13" ry="6.5" transform="rotate(14 {-9+dx} 19)" fill="#FFFFFF"/>'
          f'<ellipse cx="{9+dx}" cy="19" rx="13" ry="6.5" transform="rotate(-14 {9+dx} 19)" fill="#FFFFFF"/></g>')
    g += f'<g id="{pid}-mouth"><path d="M{-6+dx},28 Q{dx},34 {6+dx},28" fill="none" stroke="#8A4A3A" stroke-width="2.6" stroke-linecap="round"/></g>'
    g += (f'<g id="{pid}-headcloth" {P}><path d="M-47,-2 C-52,-44 -28,-64 0,-64 C28,-64 52,-44 47,-2 '
          f'C42,-14 30,-22 0,-24 C-30,-22 -42,-14 -47,-2 Z" fill="{CLOTH}"/>'
          f'<path d="M-46,-8 C-40,-22 -28,-29 0,-31 C28,-29 40,-22 46,-8 L46,-1 C40,-14 28,-22 0,-24 C-28,-22 -40,-14 -46,-1 Z" fill="{IND}"/></g>')
    g += '</g>'  # head
    # front arm raised in welcome toward the ramp
    g += arm(f"{pid}-arm-front", 40, -158, -122, 70, 26, 40, TUN, IND, SK, 14, thumb=-1, open_hand=True)
    return g + '</g>'

# ------------------------------------------------------------------ WIFE
def wife(x, y, s=1.0):
    pid = "wife"
    SK, SKD = "#C98D5D", "#AE7448"
    DRS, DRSD = "#4C6A9C", "#3D5888"
    RED, OCH, CRM = "#B5503C", "#E1A84A", "#F1E4C8"
    VEIL, VEILD = "#C8705C", "#B05E4C"
    HAIR = "#3A2620"
    HX, HY = 0, -204
    g = f'<g id="{pid}" transform="translate({x} {y}) scale({s})">'
    g += (f'<g id="{pid}-veil-back" transform="translate({HX} {HY})" {P}>'
          f'<path d="M-46,-8 C-54,-50 -30,-64 0,-64 C30,-64 54,-50 46,-8 C60,40 68,96 64,128 C30,138 -30,138 -64,128 C-68,96 -60,40 -46,-8 Z" fill="{VEILD}"/>'
          f'<path d="M-64,128 C-30,138 30,138 64,128 L63,118 C30,128 -30,128 -63,118 Z" fill="{CRM}"/></g>')
    g += sandals(pid, (-20, 22), SK)
    g += f'<g id="{pid}-neck" {P}><rect x="-11" y="-176" width="22" height="26" rx="8" fill="{SKD}"/></g>'
    drs = ('M-28,-158 C-44,-148 -48,-110 -53,-60 C-56,-34 -62,-18 -63,-12 Q0,0 63,-12 '
           'C62,-18 56,-34 53,-60 C48,-110 44,-148 28,-158 Q0,-148 -28,-158 Z')
    g += (f'<g id="{pid}-dress" {P}><path d="{drs}" fill="{DRS}"/>'
          f'<path d="M-62,-14 Q0,-2 62,-14 L60,-30 Q0,-18 -60,-30 Z" fill="{RED}"/>'
          f'<path d="M-9,-150 L9,-150 L11,-30 L-11,-30 Z" fill="{RED}"/>'
          + ''.join(f'<circle cx="0" cy="{yy}" r="3" fill="{OCH}"/>' for yy in range(-140, -36, 14))
          + ''.join(f'<circle cx="{xx}" cy="{-22 + abs(xx)*0.05}" r="2.6" fill="{OCH}"/>' for xx in range(-50, 52, 12))
          + f'<path d="M-24,-157 Q0,-136 24,-157 L20,-160 Q0,-145 -20,-160 Z" fill="{OCH}"/></g>')
    g += (f'<g id="{pid}-sash" {P}><path d="M-48,-100 Q0,-91 49,-100 L50,-86 Q0,-77 -49,-86 Z" fill="{OCH}"/>'
          f'<path d="M-30,-88 L-36,-52 L-27,-54 L-22,-88 Z" fill="{OCH}"/></g>')
    # head
    dx = 3
    g += f'<g id="{pid}-head" transform="translate({HX} {HY})">'
    g += (f'<g id="{pid}-hair" {P}><ellipse cx="-34" cy="12" rx="9" ry="22" fill="{HAIR}"/>'
          f'<ellipse cx="34" cy="12" rx="9" ry="22" fill="{HAIR}"/></g>')
    g += f'<g id="{pid}-face-base" {P}><ellipse cx="0" cy="2" rx="36" ry="38" fill="{SK}"/></g>'
    g += (f'<g id="{pid}-hair-front" {P}><path d="M-38,0 C-38,-30 -18,-42 0,-36 C18,-42 38,-30 38,0 '
          f'C30,-16 16,-22 2,-20 C-14,-24 -30,-16 -38,0 Z" fill="{HAIR}"/></g>')
    g += f'<g id="{pid}-features">'
    g += f'<ellipse cx="{-22+dx}" cy="13" rx="8" ry="6" fill="{BLUSH}" opacity="0.5"/><ellipse cx="{22+dx}" cy="13" rx="8" ry="6" fill="{BLUSH}" opacity="0.5"/>'
    g += eyes(pid, dx, 2, 13, lash=True, rx=5, ry=6.4)
    g += (f'<g id="{pid}-brows" fill="none" stroke="{HAIR}" stroke-width="2.6" stroke-linecap="round">'
          f'<path d="M{-19+dx},-9 Q{-13+dx},-13 {-7+dx},-10"/><path d="M{7+dx},-10 Q{13+dx},-13 {19+dx},-9"/></g>')
    g += f'<ellipse cx="{dx+1}" cy="12" rx="4.5" ry="3.6" fill="{SKD}"/>'
    g += f'<g id="{pid}-mouth"><path d="M{-7+dx},21 Q{dx},29 {7+dx},21 Q{dx},24 {-7+dx},21 Z" fill="#8A3D35" stroke="#8A3D35" stroke-width="2" stroke-linejoin="round"/></g>'
    g += '</g>'
    g += (f'<g id="{pid}-veil" {P}><path d="M-44,4 C-52,-44 -26,-64 0,-64 C26,-64 52,-44 44,4 '
          f'C46,-20 28,-40 0,-40 C-28,-40 -46,-20 -44,4 Z" fill="{VEIL}"/>'
          f'<path d="M-44,4 C-46,-20 -28,-40 0,-40 C28,-40 46,-20 44,4 L39,4 C41,-16 24,-34 0,-34 C-24,-34 -41,-16 -39,4 Z" fill="{CRM}"/>'
          + ''.join(f'<circle cx="{40*math.sin(t)}" cy="{-37*math.cos(t)+4}" r="2.2" fill="{RED}"/>' for t in [i*0.3-1.35 for i in range(10)])
          + '</g>')
    g += '</g>'  # head
    # basket held in front
    bk = f'<g id="{pid}-basket" transform="translate(0 -70)" {P}>'
    bk += '<circle cx="-14" cy="-8" r="11" fill="#7A3F5C"/><circle cx="2" cy="-12" r="11" fill="#8C4A6A"/><circle cx="16" cy="-7" r="10" fill="#7A3F5C"/>'
    bk += '<ellipse cx="-4" cy="-6" rx="7" ry="6" fill="#A9B65A"/>'
    bk += '<path d="M-38,-4 L38,-4 C36,20 24,30 0,30 C-24,30 -36,20 -38,-4 Z" fill="#C9984F"/>'
    bk += ''.join(f'<path d="M-36,{yy} Q0,{yy+6} 36,{yy}" fill="none" stroke="#A67635" stroke-width="2.2"/>' for yy in (4, 12, 20))
    bk += '<ellipse cx="0" cy="-4" rx="39" ry="6" fill="#B88640"/></g>'
    g += bk
    g += arm(f"{pid}-arm-back", -32, -146, -6, 54, 22, 32, DRSD, RED, SKD, 11, thumb=-1)
    g += arm(f"{pid}-arm-front", 32, -146, 6, 54, 22, 32, DRS, RED, SK, 11, thumb=1)
    return g + '</g>'

# ------------------------------------------------------------------ LAMB (small, facing right) used by Japheth
def lamb(lid, tx, ty, sc, face_left=False):
    g = f'<g id="{lid}" transform="translate({tx} {ty}) scale({sc if face_left else -sc} {sc})">'
    g += f'<g id="{lid}-legs" {P} fill="#6A5650"><rect x="-40" y="22" width="12" height="30" rx="6"/><rect x="36" y="22" width="12" height="30" rx="6"/></g>'
    g += f'<g id="{lid}-wool" {P} fill="#FFF8EC">'
    for cx, cy, r in [(-40, 4, 30), (-12, -14, 32), (22, -14, 32), (52, 2, 30), (40, 22, 26), (6, 26, 28), (-28, 24, 26), (6, 6, 36), (78, -6, 15)]:
        g += f'<circle cx="{cx}" cy="{cy}" r="{r}"/>'
    g += '</g>'
    g += f'<g id="{lid}-head"><g {P}><ellipse cx="-58" cy="-36" rx="22" ry="10" fill="#E9B79C" transform="rotate(28 -58 -36)"/>'
    g += '<ellipse cx="-76" cy="-26" rx="31" ry="35" fill="#F6DCC6" transform="rotate(-12 -76 -26)"/></g>'
    g += f'<g {P} fill="#FFF8EC"><circle cx="-80" cy="-58" r="14"/><circle cx="-64" cy="-58" r="12"/><circle cx="-92" cy="-50" r="10"/></g>'
    g += f'<g id="{lid}-eyes"><ellipse cx="-86" cy="-28" rx="6" ry="7.5" fill="{INK}"/><circle cx="-84" cy="-31" r="2.4" fill="#FFFFFF"/></g>'
    g += '<circle cx="-72" cy="-12" r="7" fill="#F08B79" opacity="0.5"/>'
    g += '<path d="M-102,-12 Q-98,-8 -96,-12" fill="none" stroke="#6B3A2A" stroke-width="2.4" stroke-linecap="round"/>'
    g += '<ellipse cx="-103" cy="-18" rx="4" ry="3" fill="#C9786A"/></g>'
    return g + '</g>'

# ------------------------------------------------------------------ JAPHETH
def japheth(x, y, s=1.0):
    pid = "japheth"
    SK, SKD = "#C4875A", "#A66D44"
    TUN, TUND = "#E9DCC1", "#D3C3A3"
    IND, RED, OLV = "#3F5C8C", "#B5503C", "#7D8B4A"
    HAIR = "#2E1E18"
    HX, HY = 0, -214
    g = f'<g id="{pid}" transform="translate({x} {y}) scale({s})">'
    # legs (knee-length tunic)
    g += f'<g id="{pid}-legs" {P}><rect x="-24" y="-66" width="17" height="60" rx="8" fill="{SKD}"/><rect x="9" y="-66" width="17" height="60" rx="8" fill="{SK}"/></g>'
    g += sandals(pid, (-16, 20), SK)
    g += f'<g id="{pid}-neck" {P}><rect x="-12" y="-186" width="24" height="28" rx="8" fill="{SKD}"/></g>'
    tun = ('M-32,-168 C-48,-158 -52,-120 -56,-90 C-58,-74 -60,-64 -60,-56 Q0,-46 60,-56 '
           'C60,-64 58,-74 56,-90 C52,-120 48,-158 32,-168 Q0,-156 -32,-168 Z')
    g += (f'<g id="{pid}-tunic" {P}><path d="{tun}" fill="{TUN}"/>'
          f'<path d="M-22,-164 L-14,-164 L-20,-52 L-28,-53 Z" fill="{IND}"/><path d="M14,-164 L22,-164 L28,-53 L20,-52 Z" fill="{IND}"/>'
          f'<path d="M-60,-58 Q0,-48 60,-58 L59,-66 Q0,-56 -59,-66 Z" fill="{IND}"/></g>')
    g += (f'<g id="{pid}-sash" {P}><path d="M-53,-108 Q0,-98 54,-108 L55,-92 Q0,-82 -54,-92 Z" fill="{OLV}"/>'
          f'<path d="M-40,-94 L-48,-62 L-38,-62 L-32,-94 Z" fill="{OLV}"/></g>')
    # head (slight friendly tilt)
    dx = 3
    g += f'<g id="{pid}-head" transform="translate({HX} {HY}) rotate(-3)">'
    hb = [(-30, -20, 18), (-14, -34, 20), (8, -36, 20), (26, -26, 18), (38, -8, 13), (-38, -6, 13)]
    g += f'<g id="{pid}-hair" {P}>' + ''.join(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{HAIR}"/>' for cx, cy, r in hb) + '</g>'
    g += (f'<g id="{pid}-ears" {P}><ellipse cx="-38" cy="6" rx="8" ry="10" fill="{SKD}"/><ellipse cx="38" cy="6" rx="8" ry="10" fill="{SKD}"/></g>')
    g += f'<g id="{pid}-face-base" {P}><ellipse cx="0" cy="2" rx="37" ry="39" fill="{SK}"/></g>'
    g += f'<g id="{pid}-beard" {P}><path d="M-37,-2 C-37,36 -18,48 0,48 C18,48 37,36 37,-2 C35,26 20,42 0,42 C-20,42 -35,26 -37,-2 Z" fill="{HAIR}"/></g>'
    g += f'<g id="{pid}-features">'
    g += f'<ellipse cx="{-22+dx}" cy="13" rx="8" ry="6" fill="{BLUSH}" opacity="0.45"/><ellipse cx="{22+dx}" cy="13" rx="8" ry="6" fill="{BLUSH}" opacity="0.45"/>'
    g += eyes(pid, dx, 1, 13)
    g += (f'<g id="{pid}-brows" fill="{HAIR}"><ellipse cx="{-14+dx}" cy="-11" rx="7.5" ry="3" transform="rotate(-6 {-14+dx} -11)"/>'
          f'<ellipse cx="{14+dx}" cy="-11" rx="7.5" ry="3" transform="rotate(6 {14+dx} -11)"/></g>')
    g += f'<ellipse cx="{dx+1}" cy="11" rx="5" ry="4" fill="{SKD}"/>'
    g += f'<g id="{pid}-mouth"><path d="M{-8+dx},21 Q{dx},29 {8+dx},21" fill="none" stroke="#7A3A2E" stroke-width="2.8" stroke-linecap="round"/></g>'
    g += '</g>'  # features
    hf = [(-22, -28, 13), (-6, -33, 14), (11, -32, 13), (25, -24, 11)]
    g += f'<g id="{pid}-hair-front" {P}>' + ''.join(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{HAIR}"/>' for cx, cy, r in hf) + '</g>'
    g += (f'<g id="{pid}-headband" {P}><path d="M-39,-12 C-30,-24 -14,-28 0,-28 C14,-28 30,-24 39,-12 L39,-4 C30,-16 14,-20 0,-20 C-14,-20 -30,-16 -39,-4 Z" fill="{RED}"/>'
          f'<path d="M-38,-8 L-54,6 L-48,10 L-36,-2 Z" fill="{RED}"/><path d="M-38,-6 L-50,18 L-44,20 L-35,-1 Z" fill="#9E4232"/></g>')
    g += '</g>'  # head
    # arms around the lamb
    g += arm(f"{pid}-arm-back", -32, -156, -12, 60, 24, 32, TUND, IND, SKD, 12, thumb=1)
    g += lamb(f"{pid}-lamb", 8, -104, 0.6, face_left=True)
    g += arm(f"{pid}-arm-front", 34, -156, 38, 56, 24, 32, TUN, IND, SK, 12, thumb=-1)
    return g + '</g>'

# ------------------------------------------------------------------ ANIMALS
def lion(lid, x, y, rot, sc, mane=True):
    body, belly, head, mn = ("#E8A64A", "#F7D394", "#F4BC5F", "#C4612B") if mane else ("#EDB45E", "#F8DCA6", "#F5C46E", None)
    g = f'<g id="{lid}" transform="translate({x} {y}) rotate({rot}) scale({sc})">'
    g += (f'<g id="{lid}-tail" {P}><path d="M-52,-58 C-80,-60 -92,-90 -84,-112" fill="none" stroke="{body}" stroke-width="10" stroke-linecap="round"/>'
          f'<circle cx="-84" cy="-116" r="11" fill="{mn or "#B9692E"}"/></g>')
    g += f'<g id="{lid}-legs-far" {P} fill="#C98A3A"><rect x="-34" y="-50" width="17" height="48" rx="8"/><rect x="30" y="-50" width="17" height="48" rx="8"/></g>'
    g += f'<g id="{lid}-body" {P}><ellipse cx="0" cy="-58" rx="60" ry="32" fill="{body}"/><ellipse cx="6" cy="-44" rx="36" ry="14" fill="{belly}"/></g>'
    g += (f'<g id="{lid}-legs" {P} fill="{body}"><rect x="-46" y="-52" width="19" height="52" rx="9"/><rect x="18" y="-52" width="19" height="52" rx="9"/>'
          f'<ellipse cx="-34" cy="-3" rx="14" ry="8" fill="#F3BE66"/><ellipse cx="30" cy="-3" rx="14" ry="8" fill="#F3BE66"/></g>')
    hx, hy = 58, -96
    g += f'<g id="{lid}-head" transform="translate({hx} {hy})">'
    if mane:
        g += f'<g {P} fill="{mn}"><circle r="44"/>' + ''.join(
            f'<circle cx="{46*math.cos(t):.1f}" cy="{46*math.sin(t):.1f}" r="17"/>' for t in [i*math.pi/6 for i in range(12)]) + '</g>'
    g += (f'<g {P}><circle cx="-26" cy="-28" r="12" fill="{head}"/><circle cx="-26" cy="-28" r="6" fill="#F8C9A0"/>'
          f'<circle cx="26" cy="-28" r="12" fill="{head}"/><circle cx="26" cy="-28" r="6" fill="#F8C9A0"/></g>')
    g += f'<g {P}><circle r="33" fill="{head}"/></g>'
    g += f'<g {P} fill="#FDE7BE"><ellipse cx="-8" cy="13" rx="12" ry="9"/><ellipse cx="8" cy="13" rx="12" ry="9"/></g>'
    g += f'<circle cx="-21" cy="8" r="6.5" fill="#F08B79" opacity="0.55"/><circle cx="21" cy="8" r="6.5" fill="#F08B79" opacity="0.55"/>'
    g += f'<g id="{lid}-eyes"><ellipse cx="-12" cy="-6" rx="5" ry="6.5" fill="{INK}"/><ellipse cx="12" cy="-6" rx="5" ry="6.5" fill="{INK}"/>'
    g += '<circle cx="-10" cy="-8.5" r="2" fill="#fff"/><circle cx="14" cy="-8.5" r="2" fill="#fff"/></g>'
    g += '<path d="M-7,4 Q0,0 7,4 Q3,10 0,10 Q-3,10 -7,4 Z" fill="#6B3A2A"/>'
    g += '<path d="M0,10 L0,14 M-6,16 Q-3,18 0,14 Q3,18 6,16" fill="none" stroke="#6B3A2A" stroke-width="2" stroke-linecap="round"/>'
    g += '</g></g>'
    return g

def giraffe(gid, x, y, rot, sc, tone=0):
    B = ["#F2C468", "#E5B358"][tone]; S = ["#C9793C", "#B86C34"][tone]; Ld = ["#D9A650", "#C99846"][tone]
    g = f'<g id="{gid}" transform="translate({x} {y}) rotate({rot}) scale({sc})">'
    g += f'<g id="{gid}-legs-far" {P} fill="{Ld}"><rect x="-30" y="-100" width="12" height="98" rx="6"/><rect x="26" y="-100" width="12" height="98" rx="6"/></g>'
    g += f'<g id="{gid}-tail" {P}><path d="M-46,-104 C-56,-96 -58,-80 -56,-66" fill="none" stroke="{Ld}" stroke-width="5" stroke-linecap="round"/><ellipse cx="-56" cy="-62" rx="5" ry="8" fill="#7A4A2A"/></g>'
    # neck (behind body front)
    g += (f'<g id="{gid}-neck" {P}><path d="M18,-124 C30,-170 40,-210 52,-246 L74,-240 C66,-200 56,-160 50,-110 Z" fill="{B}"/>'
          f'<circle cx="44" cy="-168" r="7" fill="{S}"/><circle cx="56" cy="-206" r="6" fill="{S}"/><circle cx="38" cy="-136" r="7" fill="{S}"/>'
          f'<path d="M52,-246 C40,-206 30,-168 18,-124 L13,-127 C25,-170 35,-210 47,-248 Z" fill="#B86C34"/></g>')
    g += f'<g id="{gid}-body" {P}><ellipse cx="0" cy="-118" rx="52" ry="30" fill="{B}"/>'
    for cx, cy, r in [(-28, -122, 9), (-6, -130, 10), (18, -122, 9), (-16, -104, 7), (8, -104, 8), (34, -108, 6)]:
        g += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{S}"/>'
    g += '</g>'
    g += f'<g id="{gid}-legs" {P} fill="{B}"><rect x="-40" y="-104" width="13" height="104" rx="6"/><rect x="14" y="-104" width="13" height="104" rx="6"/>'
    g += '<rect x="-41" y="-10" width="15" height="10" rx="4" fill="#6A4A3A"/><rect x="13" y="-10" width="15" height="10" rx="4" fill="#6A4A3A"/></g>'
    g += f'<g id="{gid}-head" transform="translate(66 -256)">'
    g += f'<g {P}><path d="M-8,-20 L-10,-38" stroke="#B86C34" stroke-width="5" stroke-linecap="round"/><circle cx="-10" cy="-40" r="5" fill="#8A4E2A"/>'
    g += f'<path d="M4,-20 L6,-38" stroke="#B86C34" stroke-width="5" stroke-linecap="round"/><circle cx="6" cy="-40" r="5" fill="#8A4E2A"/>'
    g += f'<ellipse cx="-22" cy="-12" rx="12" ry="6" fill="{B}" transform="rotate(-30 -22 -12)"/></g>'
    g += f'<g {P}><ellipse cx="2" cy="0" rx="24" ry="20" fill="{B}"/><ellipse cx="20" cy="8" rx="14" ry="11" fill="#F8DDA6"/></g>'
    g += f'<g id="{gid}-eyes"><ellipse cx="2" cy="-4" rx="4.5" ry="6" fill="{INK}"/><circle cx="4" cy="-6.5" r="1.8" fill="#fff"/></g>'
    g += '<circle cx="-6" cy="8" r="5.5" fill="#F08B79" opacity="0.5"/><circle cx="27" cy="5" r="2.2" fill="#8A4E2A"/>'
    g += '<path d="M18,15 Q23,18 27,14" fill="none" stroke="#6B3A2A" stroke-width="2" stroke-linecap="round"/>'
    g += '</g></g>'
    return g

def rabbit(rid, x, y, rot, sc, tone=0, face_left=False):
    F = ["#DCC3A5", "#C9AE90"][tone]; H = ["#DFC7AA", "#CDB295"][tone]
    g = f'<g id="{rid}" transform="translate({x} {y}) rotate({rot}) scale({sc if face_left else -sc} {sc})">'
    g += (f'<g {P}><ellipse cx="-40" cy="-92" rx="12" ry="34" fill="{F}" transform="rotate(-12 -40 -92)"/>'
          f'<ellipse cx="-40" cy="-90" rx="5.5" ry="24" fill="#F4B2A6" transform="rotate(-12 -40 -90)"/>'
          f'<ellipse cx="-16" cy="-94" rx="12" ry="34" fill="{F}" transform="rotate(14 -16 -94)"/>'
          f'<ellipse cx="-16" cy="-92" rx="5.5" ry="24" fill="#F4B2A6" transform="rotate(14 -16 -92)"/></g>')
    g += (f'<g {P}><circle cx="42" cy="8" r="15" fill="#FFF6EC"/><ellipse cx="4" cy="0" rx="44" ry="38" fill="{F}"/>'
          f'<ellipse cx="14" cy="32" rx="32" ry="10" fill="#CBAE8F"/><ellipse cx="-30" cy="30" rx="11" ry="8" fill="#E8D4BC"/>'
          f'<circle cx="-28" cy="-40" r="31" fill="{H}"/><ellipse cx="-44" cy="-30" rx="15" ry="11" fill="#F3E6D4"/></g>')
    g += f'<g id="{rid}-eyes"><ellipse cx="-38" cy="-46" rx="5.5" ry="7" fill="{INK}"/><circle cx="-36" cy="-48.5" r="2.2" fill="#FFFFFF"/></g>'
    g += '<ellipse cx="-57" cy="-33" rx="4" ry="3" fill="#E58A86"/><circle cx="-26" cy="-30" r="6" fill="#F08B79" opacity="0.45"/>'
    return g + '</g>'

def elephant(eid, x, y, sc, tone=0):
    B = ["#A3ACBE", "#949DB0"][tone]; D = ["#8A93A7", "#7E879B"][tone]
    g = f'<g id="{eid}" transform="translate({x} {y}) scale({sc})">'
    g += f'<g id="{eid}-tail" {P}><path d="M74,-96 C90,-90 94,-74 92,-60" fill="none" stroke="{D}" stroke-width="6" stroke-linecap="round"/><ellipse cx="92" cy="-56" rx="5" ry="8" fill="#5E6678"/></g>'
    g += f'<g id="{eid}-legs-far" {P} fill="{D}"><rect x="-44" y="-70" width="28" height="68" rx="12"/><rect x="34" y="-70" width="28" height="68" rx="12"/></g>'
    g += f'<g id="{eid}-body" {P}><ellipse cx="10" cy="-96" rx="78" ry="56" fill="{B}"/></g>'
    g += (f'<g id="{eid}-legs" {P} fill="{B}"><rect x="-58" y="-74" width="30" height="74" rx="13"/><rect x="22" y="-74" width="30" height="74" rx="13"/>'
          + ''.join(f'<ellipse cx="{cx}" cy="-5" rx="4" ry="3" fill="#E9E4DA"/>' for cx in (-50, -43, -36, 30, 37, 44)) + '</g>')
    g += f'<g id="{eid}-head" transform="translate(-66 -116)">'
    g += (f'<g id="{eid}-trunk" {P}><path d="M-34,6 C-50,30 -52,62 -40,80 C-34,90 -20,88 -22,76" fill="none" stroke="{B}" stroke-width="22" stroke-linecap="round"/></g>')
    g += f'<g {P}><circle cx="0" cy="0" r="46" fill="{B}"/></g>'
    g += f'<g id="{eid}-ear" {P}><ellipse cx="34" cy="2" rx="34" ry="42" fill="{D}" transform="rotate(-10 34 2)"/><ellipse cx="36" cy="4" rx="21" ry="28" fill="#E7B4B2" transform="rotate(-10 36 4)"/></g>'
    g += f'<g {P}><path d="M-22,26 C-30,34 -38,34 -42,30 C-36,28 -30,24 -26,20 Z" fill="#F6F0E2"/></g>'
    g += f'<g id="{eid}-eyes"><ellipse cx="-16" cy="-6" rx="5.5" ry="7" fill="{INK}"/><circle cx="-14" cy="-8.5" r="2.2" fill="#fff"/></g>'
    g += '<circle cx="-6" cy="12" r="7" fill="#F08B79" opacity="0.45"/>'
    g += '<path d="M-14,26 Q-8,31 -2,27" fill="none" stroke="#5E4A4A" stroke-width="2.2" stroke-linecap="round"/>'
    g += '</g></g>'
    return g

def bird(bid, x, y, rot, sc, body, wing, up=True, flip=False):
    sx = -sc if flip else sc
    w = 'M-6,0 C2,-26 16,-34 26,-36 C20,-20 12,-6 4,2 Z' if up else 'M-6,0 C-2,18 10,26 22,28 C18,14 10,6 4,2 Z'
    return (f'<g id="{bid}" transform="translate({x} {y}) rotate({rot}) scale({sx} {sc})">'
            f'<path d="M-26,4 C-14,-12 10,-12 22,-2 L34,-8 L28,4 C16,14 -10,16 -26,4 Z" fill="{body}"/>'
            f'<path d="{w}" fill="{wing}"/><circle cx="16" cy="-1" r="2.6" fill="#3A2420"/></g>')

# ------------------------------------------------------------------ SCENE
defs = f'''<defs>
  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#86B9DE"/>
    <stop offset="0.3" stop-color="#ADD3EA"/>
    <stop offset="0.55" stop-color="#E9E6D8"/>
    <stop offset="0.75" stop-color="#FCE2BE"/>
    <stop offset="1" stop-color="#FFE9C4"/>
  </linearGradient>
  <radialGradient id="stormCorner" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 260) scale(760 420)">
    <stop offset="0" stop-color="#7D8798" stop-opacity="0.55"/>
    <stop offset="1" stop-color="#7D8798" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="sunGlow" cx="760" cy="230" r="620" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#FFFBE6" stop-opacity="1"/>
    <stop offset="0.2" stop-color="#FFF1C8" stop-opacity="0.8"/>
    <stop offset="0.5" stop-color="#FFE2AE" stop-opacity="0.3"/>
    <stop offset="1" stop-color="#FFE2AE" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="rayGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFFBE8" stop-opacity="0.5"/>
    <stop offset="1" stop-color="#FFFBE8" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="hazeGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFF0D8" stop-opacity="0"/>
    <stop offset="0.45" stop-color="#FFF0D8" stop-opacity="0.5"/>
    <stop offset="1" stop-color="#FFF0D8" stop-opacity="0.12"/>
  </linearGradient>
  <radialGradient id="vignette" cx="960" cy="540" r="1150" gradientUnits="userSpaceOnUse">
    <stop offset="0.55" stop-color="#2E2A22" stop-opacity="0"/>
    <stop offset="1" stop-color="#2E2A22" stop-opacity="0.38"/>
  </radialGradient>
  <radialGradient id="warmWash" cx="760" cy="230" r="1400" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#FFD39A" stop-opacity="0.2"/>
    <stop offset="1" stop-color="#FFD39A" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="doorGlow" cx="1442" cy="690" r="70" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#E9A25A"/><stop offset="1" stop-color="#3B2418"/>
  </radialGradient>
  <linearGradient id="gMount" x1="0" y1="440" x2="0" y2="660" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#9EAED0"/><stop offset="1" stop-color="#BFC6DA"/>
  </linearGradient>
  <linearGradient id="gFarHill" x1="0" y1="600" x2="0" y2="760" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#C4D199"/><stop offset="1" stop-color="#A9BD82"/>
  </linearGradient>
  <linearGradient id="gMidHill" x1="0" y1="680" x2="0" y2="860" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#A3C873"/><stop offset="1" stop-color="#7FAA57"/>
  </linearGradient>
  <linearGradient id="gField" x1="0" y1="760" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#93C35E"/><stop offset="1" stop-color="#6A9B4B"/>
  </linearGradient>
  <linearGradient id="gFore" x1="0" y1="900" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#6FA74F"/><stop offset="1" stop-color="#4A8038"/>
  </linearGradient>
  <clipPath id="hullClip"><path d="M1150,516 C1182,548 1240,588 1300,592 L1960,592 L1960,816 L1330,816 C1250,804 1186,700 1150,516 Z"/></clipPath>
  <clipPath id="cabinClip"><rect x="1360" y="470" width="600" height="126"/></clipPath>
{filters}
  <g id="daisy">
    <circle cx="0" cy="-9" r="7"/><circle cx="8.5" cy="-3" r="7"/><circle cx="5.5" cy="7.5" r="7"/>
    <circle cx="-5.5" cy="7.5" r="7"/><circle cx="-8.5" cy="-3" r="7"/>
  </g>
</defs>'''
a(defs)

# L0 sky
a('<g id="L0-sky"><rect width="1920" height="1080" fill="url(#skyGrad)" filter="url(#paperSky)"/>'
  '<rect width="1920" height="1080" fill="url(#stormCorner)"/><rect width="1920" height="1080" fill="url(#sunGlow)"/></g>')
a('<g id="L1-rays" opacity="0.45" style="mix-blend-mode:screen">'
  '<polygon points="760,230 380,1080 500,1080" fill="url(#rayGrad)"/><polygon points="760,230 700,1080 820,1080" fill="url(#rayGrad)"/>'
  '<polygon points="760,230 1020,1080 1140,1080" fill="url(#rayGrad)"/></g>')
# sun (smaller morning sun)
rays = ''.join(f'<path d="M752,152 Q760,96 768,152 Z" transform="rotate({i*22.5} 760 230)"/>' for i in range(16))
a(f'<g id="L1-sun" {P}><g fill="#FFD27A">{rays}</g></g>')
a(f'<g id="L1-sun-mid" {P}><circle cx="760" cy="230" r="72" fill="#FFDB8C"/></g>')
a(f'<g id="L1-sun-core" {P}><circle cx="760" cy="230" r="55" fill="#FFF3C8"/></g>')

# L2 clouds: far grey storm clouds (left, low) + cheerful white ones
a('<g id="L2a-storm-clouds" filter="url(#pieceSoft)" opacity="0.92">'
  '<path id="storm-1" fill="#A3AAB8" d="M-30,330 C-30,290 10,270 44,282 C56,238 120,228 146,262 C176,232 236,240 244,282 C280,282 300,310 288,336 Z"/>'
  '<path id="storm-2" fill="#8E96A6" d="M150,388 C142,356 176,336 206,348 C220,312 276,306 298,338 C326,318 374,330 376,366 C404,368 420,390 410,410 L160,410 C148,404 146,396 150,388 Z"/>'
  '<path id="storm-3" fill="#B7BDC8" d="M-20,420 C-24,396 4,382 28,390 C40,366 82,362 98,386 C120,374 150,384 150,410 L-20,430 Z"/></g>')
a('<g id="L2a-rain" stroke="#8E96A6" stroke-width="3" stroke-linecap="round" opacity="0.45">'
  + ''.join(f'<path d="M{x},{y} l-8,26"/>' for x, y in [(190, 416), (225, 424), (260, 414), (295, 426), (330, 418), (40, 436), (78, 444)]) + '</g>')
a('<g id="L2b-clouds" filter="url(#pieceSoft)">'
  '<path id="cloud-a" fill="#FFF6EA" d="M1000,170 C990,134 1030,112 1062,124 C1072,86 1128,76 1152,108 C1176,86 1228,94 1234,134 C1266,134 1284,160 1272,182 Z"/>'
  '<path id="cloud-b" fill="#FFF1E2" d="M1560,140 C1552,108 1586,90 1614,100 C1626,66 1680,60 1700,90 C1730,72 1776,84 1778,118 C1808,120 1824,144 1812,164 L1568,164 C1556,158 1554,148 1560,140 Z"/>'
  '<path id="cloud-c" fill="#FFEADB" d="M470,120 C466,98 490,86 510,94 C520,70 560,68 572,90 C592,80 620,90 620,112 C638,114 644,130 636,140 L476,140 C468,136 466,128 470,120 Z"/></g>')

# L3 mountains
a('<g id="L3a-farthest-range" filter="url(#paperFar)" opacity="0.85"><path fill="#BBC3DD" d="M-20,520 C80,500 160,470 240,476 C330,482 380,450 470,458 C560,466 620,500 700,496 C790,492 860,450 960,456 C1060,462 1110,506 1200,506 C1290,506 1380,470 1480,476 C1580,482 1640,446 1740,454 C1830,462 1880,490 1940,490 L1940,1100 L-20,1100 Z"/></g>')
a('<rect x="0" y="420" width="1920" height="260" fill="url(#hazeGrad)" opacity="0.35"/>')
a('<g id="L3-far-mountains" filter="url(#paperFar)"><path fill="url(#gMount)" d="M-20,580 C110,540 190,470 300,470 C400,470 450,548 560,548 C660,548 700,496 800,496 C910,496 960,566 1060,570 C1150,574 1200,530 1300,512 C1420,490 1500,450 1620,458 C1740,466 1800,530 1940,530 L1940,1100 L-20,1100 Z"/></g>')
a('<rect id="haze-1" x="0" y="430" width="1920" height="300" fill="url(#hazeGrad)" opacity="0.55"/>')
# L4 far hills + trees
a('<g id="L4-far-hills" filter="url(#paperFar)"><path fill="url(#gFarHill)" d="M-20,650 C150,610 300,594 460,615 C600,634 700,604 830,598 C960,592 1040,628 1150,632 C1280,636 1380,600 1520,592 C1660,584 1780,610 1940,600 L1940,1100 L-20,1100 Z"/></g>')
trees = ''.join(f'<rect x="{x-2}" y="{y}" width="5" height="{h}" fill="#A98C7A"/><circle cx="{x}" cy="{y-4}" r="{r}"/>'
                for x, y, h, r in [(250, 592, 22, 14), (288, 596, 18, 11), (560, 600, 20, 12), (1070, 606, 18, 11), (1110, 610, 16, 9)])
a(f'<g id="L4b-far-trees" {P} opacity="0.8"><g fill="#9DB57A">{trees}</g></g>')
a('<rect id="haze-2" x="0" y="560" width="1920" height="200" fill="url(#hazeGrad)" opacity="0.4"/>')
# L5 mid hills
a('<g id="L5-mid-hills" filter="url(#paperMid)"><path fill="url(#gMidHill)" d="M-20,728 C180,690 360,676 560,690 C740,702 860,698 990,698 C1080,698 1150,688 1260,678 C1420,662 1600,680 1760,668 C1840,662 1900,660 1940,662 L1940,1100 L-20,1100 Z"/></g>')
a(f'<g id="L5b-mid-bushes" {P}>'
  '<path fill="#6E9F4B" d="M300,700 a26,26 0 0 1 40,-26 a30,30 0 0 1 52,4 a24,24 0 0 1 30,22 Z"/>'
  '<path fill="#6E9F4B" d="M1000,708 a22,22 0 0 1 34,-22 a26,26 0 0 1 46,4 a20,20 0 0 1 26,18 Z"/>'
  '<path fill="#7AAE55" d="M620,712 a18,18 0 0 1 28,-16 a20,20 0 0 1 36,4 a16,16 0 0 1 20,12 Z"/></g>')
# L6 main field (people + ark stand here)
a('<g id="L6-field" filter="url(#paperMid)"><path fill="url(#gField)" d="M-20,790 C200,770 420,758 640,764 C820,770 980,776 1140,772 C1400,766 1660,760 1940,752 L1940,1100 L-20,1100 Z"/></g>')

# L7 ARK
a('<g id="L7-ark">')
a('<ellipse id="ark-ground-shadow" cx="1600" cy="818" rx="420" ry="22" fill="#2E4420" opacity="0.32" filter="url(#blur6)"/>')
# cabin + roof (behind hull rail)
a('<g id="ark-cabin" filter="url(#paperMid)">'
  '<rect x="1360" y="470" width="620" height="126" fill="#B88452"/>'
  + ''.join(f'<rect x="{x}" y="470" width="4" height="126" fill="#9C6C40" opacity="0.7"/>' for x in range(1400, 1960, 44))
  + '</g>')
a(f'<g id="ark-windows" {P}>'
  + ''.join(f'<rect x="{x}" y="500" width="56" height="44" rx="8" fill="#4A2C1E"/><rect x="{x}" y="500" width="56" height="44" rx="8" fill="#F0B56A" opacity="0.25"/>' for x in (1440, 1590, 1740, 1890))
  + '</g>')
# peeking eyes in a window (an owl pair)
a('<g id="ark-window-peek">'
  '<g filter="url(#piece)"><circle cx="1606" cy="530" r="13" fill="#B98C5E"/><circle cx="1632" cy="532" r="12" fill="#A77C50"/></g>'
  '<circle cx="1602" cy="527" r="4.2" fill="#FFF3D6"/><circle cx="1611" cy="527" r="4.2" fill="#FFF3D6"/><circle cx="1602" cy="527" r="2.2" fill="#2B1A14"/><circle cx="1611" cy="527" r="2.2" fill="#2B1A14"/>'
  '<circle cx="1628" cy="529" r="4" fill="#FFF3D6"/><circle cx="1637" cy="529" r="4" fill="#FFF3D6"/><circle cx="1628" cy="529" r="2.1" fill="#2B1A14"/><circle cx="1637" cy="529" r="2.1" fill="#2B1A14"/></g>')
a('<g id="ark-roof" filter="url(#paperMid)">'
  '<path d="M1326,480 L1410,392 L1980,392 L1980,480 Z" fill="#8E5A36"/>'
  + ''.join(f'<path d="M{1326+ (480-y)*0.95:.0f},{y} L1980,{y} L1980,{y+6} L{1326+(480-y-6)*0.95:.0f},{y+6} Z" fill="#7A4A2C"/>' for y in (414, 440, 466))
  + '<path d="M1318,486 L1990,486 L1990,474 L1326,474 Z" fill="#6E4029"/></g>')
# hull
planks = ''.join(f'<rect x="1150" y="{y}" width="820" height="30" fill="{c}"/>'
                 for y, c in zip(range(500, 820, 30), ["#A06844", "#915B3B", "#9A6240", "#8C5638", "#A26A45", "#94603E", "#8A5536", "#A06844", "#915B3B", "#87533A", "#8C5638"]))
seams = ''.join(f'<rect x="1150" y="{y}" width="820" height="3" fill="#6A3E26" opacity="0.7"/>' for y in range(529, 820, 30))
pegs = ''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="#6A3E26"/>' for y in range(605, 812, 30) for x in range(1330, 1960, 120))
a(f'<g id="ark-hull" filter="url(#paperNear)"><g clip-path="url(#hullClip)">{planks}{seams}{pegs}</g></g>')
a('<g id="ark-rail" filter="url(#piece)"><path d="M1136,504 C1176,542 1238,580 1300,584 L1972,584 L1972,600 L1298,600 C1230,596 1170,556 1138,522 Z" fill="#6E4029"/><circle cx="1140" cy="508" r="9" fill="#6E4029"/></g>')
# door + glow
a('<g id="ark-door" filter="url(#piece)"><path d="M1394,740 L1394,640 Q1442,600 1490,640 L1490,740 Z" fill="#6E4029"/>'
  '<path d="M1404,740 L1404,646 Q1442,614 1480,646 L1480,740 Z" fill="url(#doorGlow)"/></g>')
a(f'<g id="ark-keel-grass" {P} fill="#6FA34E">' + ''.join(f'<path d="M{x},822 q4,-22 10,-30 q2,16 6,30 Z"/><path d="M{x+12},822 q8,-16 18,-20 q-6,10 -6,20 Z"/>' for x in range(1330, 1940, 70)) + '</g>')
a('</g>')

# L8 ramp
R = dict(p1=(1066, 884), p2=(1398, 738), p3=(1488, 738), p4=(1172, 894))
ramp_top = f'M{R["p1"][0]},{R["p1"][1]} L{R["p2"][0]},{R["p2"][1]} L{R["p3"][0]},{R["p3"][1]} L{R["p4"][0]},{R["p4"][1]} Z'
ramp_side = f'M{R["p4"][0]},{R["p4"][1]} L{R["p3"][0]},{R["p3"][1]} L{R["p3"][0]},{R["p3"][1]+16} L{R["p4"][0]},{R["p4"][1]+16} Z'
slats = ''
for i in range(1, 11):
    t = i / 11
    ax = R["p1"][0] + (R["p2"][0]-R["p1"][0])*t; ay = R["p1"][1] + (R["p2"][1]-R["p1"][1])*t
    bx = R["p4"][0] + (R["p3"][0]-R["p4"][0])*t; by = R["p4"][1] + (R["p3"][1]-R["p4"][1])*t
    slats += f'<path d="M{ax:.0f},{ay:.0f} L{bx:.0f},{by:.0f}" stroke="#7A4A2C" stroke-width="5" stroke-linecap="round"/>'
a(f'<g id="L8-ramp"><g id="ramp-side" {P}><path d="{ramp_side}" fill="#6E4029"/></g>'
  f'<g id="ramp-top" {P}><path d="{ramp_top}" fill="#B07A4C"/>{slats}</g></g>')

def on_ramp(t, side=0.5):
    ax = R["p1"][0] + (R["p2"][0]-R["p1"][0])*t; ay = R["p1"][1] + (R["p2"][1]-R["p1"][1])*t
    bx = R["p4"][0] + (R["p3"][0]-R["p4"][0])*t; by = R["p4"][1] + (R["p3"][1]-R["p4"][1])*t
    return ax + (bx-ax)*side, ay + (by-ay)*side
SLOPE = -math.degrees(math.atan2(146, 332))  # ~ -23.7

# L9 animals on the ramp: back of pair first
a('<g id="L9-ramp-animals">')
x, y = on_ramp(0.88, 0.3); a(giraffe("giraffe-2", x, y, SLOPE*0.7, 0.6, tone=1))
x, y = on_ramp(0.66, 0.7); a(giraffe("giraffe-1", x, y, SLOPE*0.7, 0.66))
x, y = on_ramp(0.4, 0.35); a(lion("lioness", x, y, SLOPE*0.6, 0.56, mane=False))
x, y = on_ramp(0.1, 0.72); a(lion("lion", x, y, SLOPE*0.6, 0.62, mane=True))
a(rabbit("rabbit-2", 1312, 936, 0, 0.4, tone=1, face_left=True))
a(rabbit("rabbit-1", 1252, 952, 0, 0.44, face_left=True))
a('</g>')

# L10 people
a('<g id="L9b-rabbit-shadows" fill="#24401C" opacity="0.25" filter="url(#blur6)"><ellipse cx="1255" cy="966" rx="34" ry="7"/><ellipse cx="1314" cy="950" rx="30" ry="6"/></g>')
a('<g id="L10-people-shadows" fill="#24401C" opacity="0.3" filter="url(#blur6)">'
  '<ellipse cx="716" cy="908" rx="80" ry="13"/><ellipse cx="862" cy="908" rx="80" ry="13"/><ellipse cx="1004" cy="912" rx="96" ry="14"/></g>')
a('<g id="L10-people">')
a(japheth(716, 906, 1.12))
a(wife(862, 906, 1.12))
a(noah(1010, 910, 1.17))
a('</g>')

# L11 foreground right mound + elephants
a('<g id="L11-mound-right" filter="url(#paperNear)"><path fill="url(#gFore)" d="M1240,1100 C1300,990 1460,948 1640,944 C1760,942 1860,936 1940,930 L1940,1100 Z"/></g>')
a('<g id="L11-elephant-shadows" fill="#1E3618" opacity="0.3" filter="url(#blur6)"><ellipse cx="1772" cy="986" rx="110" ry="14"/><ellipse cx="1580" cy="1030" rx="120" ry="15"/></g>')
a('<g id="L11-elephants">')
a(elephant("elephant-2", 1780, 984, 0.82, tone=1))
a(elephant("elephant-1", 1590, 1028, 0.95))
a('</g>')

# L12 calm foreground left (title area)
a('<g id="L12-foreground-left" filter="url(#paperNear)"><path fill="#5C9446" d="M-20,950 C170,916 380,922 540,962 C640,988 700,1040 724,1100 L-20,1100 Z"/></g>')
a('<g id="L12-flowers" filter="url(#piece)">'
  + ''.join(f'<g transform="translate({x} {y}) scale({s})" fill="{c}"><use href="#daisy"/><circle r="5" fill="#F4B53F"/></g>'
            for x, y, s, c in [(600, 860, 0.8, "#FFF7EC"), (1110, 930, 0.85, "#F7A9B8"), (1210, 960, 0.75, "#FFF7EC"),
                               (480, 830, 0.7, "#F7A9B8"), (1380, 930, 0.8, "#FFF7EC"), (1880, 1060, 1.1, "#F7A9B8"), (1440, 1060, 1.0, "#FFF7EC")])
  + '</g>')

# L13 birds: pairs flying to the ark + doves on the roof
a(f'<g id="L13-birds" {P}>'
  + bird("dove-1", 1180, 300, -6, 1.1, "#FBF6EC", "#E9E2D4", up=True)
  + bird("dove-2", 1250, 268, -10, 0.95, "#F4EEE2", "#DED6C6", up=False)
  + bird("bluebird-1", 900, 360, -8, 0.8, "#4FA3A5", "#7CC4BE", up=True)
  + bird("bluebird-2", 960, 330, -12, 0.7, "#4FA3A5", "#7CC4BE", up=False)
  + '</g>')
a(f'<g id="L13-roof-birds" {P}>'
  '<g id="roof-bird-1" transform="translate(1520 392)"><ellipse cx="0" cy="-14" rx="16" ry="13" fill="#E7735A"/><circle cx="10" cy="-24" r="9" fill="#E7735A"/><path d="M18,-25 L26,-22 L18,-20 Z" fill="#F2B84B"/><circle cx="12" cy="-26" r="2" fill="#2B1A14"/><path d="M-8,-16 C-2,-24 8,-22 10,-14 Z" fill="#F29A74"/></g>'
  '<g id="roof-bird-2" transform="translate(1556 392)"><ellipse cx="0" cy="-13" rx="15" ry="12" fill="#E9A23B"/><circle cx="-9" cy="-23" r="8.5" fill="#E9A23B"/><path d="M-17,-24 L-25,-21 L-17,-19 Z" fill="#E7735A"/><circle cx="-11" cy="-25" r="2" fill="#2B1A14"/><path d="M8,-15 C2,-23 -8,-21 -9,-13 Z" fill="#F6C56A"/></g>'
  '</g>')

# L14 atmosphere
a('<g id="L14-atmosphere" pointer-events="none"><rect width="1920" height="1080" fill="url(#warmWash)" style="mix-blend-mode:soft-light"/>'
  '<rect width="1920" height="1080" fill="url(#vignette)"/></g>')

html = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Style A - Paper Diorama - Noah's Ark (people)</title>
<style>
  html, body {{ margin: 0; padding: 0; background: #000; }}
  svg {{ display: block; width: 1920px; height: 1080px; }}
</style>
</head>
<body>
<!-- Puppet notes: each person is <g id="noah|wife|japheth"> with sub-groups
     *-head (pivot near neck; contains *-eyes for blinks, *-mouth), *-arm-front / *-arm-back
     (transform origin = shoulder, rotate to wave), *-staff, *-lamb, *-basket. -->
<svg id="frame" xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
{chr(10).join(O)}
</svg>
</body>
</html>
'''
open(OUT, "w").write(html)
print("wrote", OUT, len(html))
