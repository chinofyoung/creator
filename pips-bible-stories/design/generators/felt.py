import math, random
random.seed(7)
OUT = "/Users/chinoyoung/Code/creator/pips-bible-stories/design/style-frames/d-felt-stitch.html"

def f(v): return f"{v:.1f}".rstrip('0').rstrip('.')

THREAD = 'fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#thread)"'

def stitch(d, color="#fff6e3", w=3.2, dash="9 8", op=0.95, tf=""):
    t = f' transform="{tf}"' if tf else ""
    return f'<path d="{d}"{t} stroke="{color}" stroke-width="{w}" stroke-dasharray="{dash}" opacity="{op}" {THREAD}/>'

def inset_tf(cx, cy, s):
    return f"translate({f(cx)} {f(cy)}) scale({s}) translate({f(-cx)} {f(-cy)})"

def circ_path(cx, cy, r):
    return f"M{f(cx-r)} {f(cy)}a{f(r)} {f(r)} 0 1 0 {f(2*r)} 0a{f(r)} {f(r)} 0 1 0 {f(-2*r)} 0Z"

def scallop(cx, cy, r, n, bulge=1.15, rot=0):
    pts = [(cx + r*math.cos(rot + 2*math.pi*i/n), cy + r*math.sin(rot + 2*math.pi*i/n)) for i in range(n)]
    chord = 2*r*math.sin(math.pi/n)
    br = chord/2*bulge
    d = f"M{f(pts[0][0])} {f(pts[0][1])}"
    for i in range(1, n+1):
        x, y = pts[i % n]
        d += f"A{f(br)} {f(br)} 0 0 1 {f(x)} {f(y)}"
    return d + "Z"

def knot(x, y, color, r=6):
    return (f'<g><circle cx="{f(x)}" cy="{f(y)}" r="{f(r)}" fill="{color}" filter="url(#knotf)"/>'
            f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r)}" fill="url(#knotShade)"/>'
            f'<path d="M{f(x-r*0.45)} {f(y+r*0.1)}a{f(r*0.45)} {f(r*0.45)} 0 1 1 {f(r*0.5)} {f(r*0.35)}" stroke="#000" stroke-opacity=".18" stroke-width="1.2" fill="none"/></g>')

def flower(x, y, color, s=1.0, leaves=True):
    out = []
    if leaves:
        for ang in (-35, 35):
            out.append(f'<path d="M{f(x)} {f(y+8*s)}q{f(-6*s)} {f(16*s)} 0 {f(30*s)}" stroke="#5f8a3e" stroke-width="{f(3*s)}" fill="none" stroke-linecap="round"/>')
            a = math.radians(ang+90)
            lx, ly = x + 22*s*math.cos(a)*0.6*(1 if ang>0 else -1)*-1, y + 24*s
            out.append(f'<ellipse cx="{f(x + (13*s if ang>0 else -13*s))}" cy="{f(y+26*s)}" rx="{f(9*s)}" ry="{f(4*s)}" transform="rotate({ang*-1 if ang>0 else -ang} {f(x + (13*s if ang>0 else -13*s))} {f(y+26*s)})" fill="none" stroke="#6f9a45" stroke-width="{f(2.6*s)}"/>')
    for i in range(5):
        a = 2*math.pi*i/5 - math.pi/2
        out.append(knot(x + 9*s*math.cos(a), y + 9*s*math.sin(a), color, 6*s))
    out.append(knot(x, y, "#f6c445", 5*s))
    return "<g>" + "".join(out) + "</g>"

def button(cx, cy, r, color, rim, thread="#7a3e1c"):
    h = r*0.28
    return (f'<g filter="url(#btnShadow)"><circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}" fill="{color}"/>'
            f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}" fill="url(#btnGloss)"/>'
            f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r*0.78)}" fill="none" stroke="{rim}" stroke-width="{f(r*0.09)}" opacity=".7"/>'
            + "".join(f'<circle cx="{f(cx+dx*h)}" cy="{f(cy+dy*h)}" r="{f(r*0.1)}" fill="{rim}"/>' for dx, dy in ((-1,-1),(1,-1),(-1,1),(1,1)))
            + f'<path d="M{f(cx-h)} {f(cy-h)}L{f(cx+h)} {f(cy+h)}M{f(cx+h)} {f(cy-h)}L{f(cx-h)} {f(cy+h)}" stroke="{thread}" stroke-width="{f(r*0.09)}" stroke-linecap="round"/></g>')

def bead_eye(x, y, r=8):
    return (f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r)}" fill="#2a1d1a"/>'
            f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r)}" fill="url(#beadGloss)"/>'
            f'<circle cx="{f(x+r*0.32)}" cy="{f(y-r*0.35)}" r="{f(r*0.32)}" fill="#fff"/>')

def piece(d, fill, fid="felt", extra=""):
    return f'<path d="{d}" fill="{fill}" filter="url(#{fid})" {extra}/>'

def blanket(cx, cy, r, n, tick, color, w=3):
    """blanket stitch around a circle: outer ring + inward ticks"""
    s = f'<g stroke="{color}" stroke-width="{w}" fill="none" stroke-linecap="round" filter="url(#thread)">'
    s += f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}"/>'
    for i in range(n):
        a = 2*math.pi*i/n
        s += f'<line x1="{f(cx+r*math.cos(a))}" y1="{f(cy+r*math.sin(a))}" x2="{f(cx+(r-tick)*math.cos(a))}" y2="{f(cy+(r-tick)*math.sin(a))}"/>'
    return s + "</g>"

def star(cx, cy, r, color, op):
    pts = []
    for i in range(10):
        rr = r if i % 2 == 0 else r*0.48
        a = -math.pi/2 + i*math.pi/5
        pts.append(f"{f(cx+rr*math.cos(a))},{f(cy+rr*math.sin(a))}")
    return (f'<g opacity="{op}"><polygon points="{" ".join(pts)}" fill="{color}" stroke="{color}" stroke-width="{f(r*0.35)}" stroke-linejoin="round" filter="url(#feltSm)"/>'
            f'<path d="M{f(cx-r*0.25)} {f(cy-r*0.25)}L{f(cx+r*0.25)} {f(cy+r*0.25)}M{f(cx+r*0.25)} {f(cy-r*0.25)}L{f(cx-r*0.25)} {f(cy+r*0.25)}" stroke="#fff6e3" stroke-width="2.2" stroke-linecap="round"/></g>')

def xstar(cx, cy, s, op):
    return f'<path d="M{f(cx-s)} {f(cy-s)}L{f(cx+s)} {f(cy+s)}M{f(cx+s)} {f(cy-s)}L{f(cx-s)} {f(cy+s)}" stroke="#fff3cf" stroke-width="2.6" stroke-linecap="round" opacity="{op}"/>'

def cloud(x0, x1, yb, bumps, fill="#fffaf0"):
    # bumps: list of (x, r) along top
    d = f"M{f(x0)} {f(yb)}"
    # build arcs between successive bump contact points
    prev = (x0, yb)
    for (bx, br) in bumps:
        pass
    # simpler: compose as circles union in a group
    return None

# ---------------------------------------------------------------- DEFS
defs = """
<defs>
  <linearGradient id="skyTop" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#6f8fb3"/><stop offset="1" stop-color="#8fb0c9"/>
  </linearGradient>
  <linearGradient id="skyMid" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#a6c7d4"/><stop offset="1" stop-color="#d3e4d8"/>
  </linearGradient>
  <linearGradient id="skyLow" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fbdcc6"/><stop offset="1" stop-color="#f6c2a4"/>
  </linearGradient>
  <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#fff2c4" stop-opacity=".95"/><stop offset=".55" stop-color="#ffe7a6" stop-opacity=".45"/><stop offset="1" stop-color="#ffe7a6" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="rayGrad" gradientUnits="userSpaceOnUse" x1="1740" y1="180" x2="900" y2="760">
    <stop offset="0" stop-color="#fff8dd" stop-opacity=".55"/><stop offset="1" stop-color="#fff8dd" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="knotShade" cx="0.38" cy="0.35" r="0.7">
    <stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/>
  </radialGradient>
  <radialGradient id="btnGloss" cx="0.35" cy="0.3" r="0.75">
    <stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".4" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".25"/>
  </radialGradient>
  <radialGradient id="beadGloss" cx="0.35" cy="0.3" r="0.8">
    <stop offset="0" stop-color="#8a7a74" stop-opacity=".9"/><stop offset=".5" stop-color="#2a1d1a" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.75">
    <stop offset=".6" stop-color="#3b2414" stop-opacity="0"/><stop offset="1" stop-color="#3b2414" stop-opacity=".28"/>
  </radialGradient>

  <!-- shared fibre noise -->
  <filter id="felt" x="-8%" y="-8%" width="116%" height="124%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="warp"/>
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="5" xChannelSelector="R" yChannelSelector="G" result="shape"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" seed="11" result="fib"/>
    <feDisplacementMap in="shape" in2="fib" scale="3.2" xChannelSelector="R" yChannelSelector="B" result="fuzzy"/>
    <feColorMatrix in="fib" type="matrix" values="0.6 0.5 0 0 0.25  0.6 0.5 0 0 0.25  0.6 0.5 0 0 0.25  0 0 0 0 1" result="grain"/>
    <feGaussianBlur in="fuzzy" stdDeviation="9" result="bumpSrc"/>
    <feColorMatrix in="bumpSrc" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="bump"/>
    <feDiffuseLighting in="bump" surfaceScale="5" diffuseConstant="1" lighting-color="#fff" result="light"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting>
    <feComposite in="fuzzy" in2="light" operator="arithmetic" k1="1.22" k2="0" k3="0" k4="0" result="lit"/>
    <feComposite in="lit" in2="grain" operator="arithmetic" k1="1.12" k2="0" k3="0" k4="0" result="tex"/>
    <feComposite in="tex" in2="fuzzy" operator="in" result="tex2"/>
    <feGaussianBlur in="fuzzy" stdDeviation="4" result="sb"/>
    <feOffset in="sb" dx="1" dy="5" result="so"/>
    <feFlood flood-color="#3a2212" flood-opacity=".38"/>
    <feComposite in2="so" operator="in" result="shadow"/>
    <feMerge><feMergeNode in="shadow"/><feMergeNode in="tex2"/></feMerge>
  </filter>

  <filter id="feltBig" x="-3%" y="-6%" width="106%" height="120%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="8" result="warp"/>
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="6" xChannelSelector="R" yChannelSelector="G" result="shape"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" seed="21" result="fib"/>
    <feDisplacementMap in="shape" in2="fib" scale="3.5" xChannelSelector="R" yChannelSelector="B" result="fuzzy"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="5" result="mottle"/>
    <feColorMatrix in="fib" type="matrix" values="0.62 0.5 0 0 0.25  0.62 0.5 0 0 0.25  0.62 0.5 0 0 0.25  0 0 0 0 1" result="grain"/>
    <feColorMatrix in="mottle" type="matrix" values="0.12 0 0 0 0.92  0.12 0 0 0 0.92  0.12 0 0 0 0.92  0 0 0 0 1" result="mot"/>
    <feGaussianBlur in="fuzzy" stdDeviation="14" result="bumpSrc"/>
    <feColorMatrix in="bumpSrc" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="bump"/>
    <feDiffuseLighting in="bump" surfaceScale="7" diffuseConstant="1" lighting-color="#fff" result="light"><feDistantLight azimuth="235" elevation="60"/></feDiffuseLighting>
    <feComposite in="fuzzy" in2="light" operator="arithmetic" k1="1.2" result="lit"/>
    <feComposite in="lit" in2="grain" operator="arithmetic" k1="1.12" result="t1"/>
    <feComposite in="t1" in2="mot" operator="arithmetic" k1="1.04" result="tex"/>
    <feComposite in="tex" in2="fuzzy" operator="in" result="tex2"/>
    <feGaussianBlur in="fuzzy" stdDeviation="8" result="sb"/>
    <feOffset in="sb" dx="0" dy="9" result="so"/>
    <feFlood flood-color="#3a2212" flood-opacity=".34"/>
    <feComposite in2="so" operator="in" result="shadow"/>
    <feMerge><feMergeNode in="shadow"/><feMergeNode in="tex2"/></feMerge>
  </filter>

  <filter id="feltSm" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="3" seed="3" result="fib"/>
    <feDisplacementMap in="SourceGraphic" in2="fib" scale="2.5" xChannelSelector="R" yChannelSelector="B" result="fuzzy"/>
    <feColorMatrix in="fib" type="matrix" values="0.4 0.4 0 0 0.46  0.4 0.4 0 0 0.46  0.4 0.4 0 0 0.46  0 0 0 0 1" result="grain"/>
    <feComposite in="fuzzy" in2="grain" operator="arithmetic" k1="1.05" result="tex"/>
    <feComposite in="tex" in2="fuzzy" operator="in" result="tex2"/>
    <feGaussianBlur in="fuzzy" stdDeviation="2" result="sb"/>
    <feOffset in="sb" dx="0.5" dy="2.5" result="so"/>
    <feFlood flood-color="#3a2212" flood-opacity=".35"/>
    <feComposite in2="so" operator="in" result="shadow"/>
    <feMerge><feMergeNode in="shadow"/><feMergeNode in="tex2"/></feMerge>
  </filter>

  <filter id="thread" x="-5%" y="-5%" width="110%" height="115%">
    <feDropShadow dx="0.6" dy="1.4" stdDeviation="0.7" flood-color="#2a160a" flood-opacity=".45"/>
  </filter>
  <filter id="knotf" x="-50%" y="-50%" width="200%" height="200%">
    <feDropShadow dx="0.6" dy="1.6" stdDeviation="1" flood-color="#2a160a" flood-opacity=".45"/>
  </filter>
  <filter id="btnShadow" x="-30%" y="-30%" width="160%" height="170%">
    <feDropShadow dx="1" dy="4" stdDeviation="3" flood-color="#2a160a" flood-opacity=".45"/>
  </filter>
  <filter id="tulle" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.6 1.25" result="holes"/>
    <feComposite in="SourceGraphic" in2="holes" operator="in"/>
  </filter>
</defs>
"""

L = []  # layers
def layer(id_, *items):
    L.append(f'<g id="{id_}">' + "".join(items) + "</g>")

W, H = 1920, 1080

# ---------------------------------------------------------------- SKY
def wave_edge(y, amp, n, phase=0, x0=-40, x1=1960):
    pts = []
    steps = n*2
    for i in range(steps+1):
        x = x0 + (x1-x0)*i/steps
        yy = y + amp*math.sin(phase + i*math.pi/2*1.0) * (0.7 + 0.3*math.sin(i*1.7))
        pts.append((x, yy))
    d = f"M{f(pts[0][0])} {f(pts[0][1])}"
    for i in range(1, len(pts)):
        px, py = pts[i-1]; x, y2 = pts[i]
        d += f"S{f((px+x)/2)} {f(py if i%2 else y2)} {f(x)} {f(y2)}"
    return d

def band(ytop_edge, fill, amp, n, phase, ybot=1100):
    edge = wave_edge(ytop_edge, amp, n, phase)
    d = edge + f"L1960 {ybot}L-40 {ybot}Z"
    return d, edge

skyTop = f'<rect x="-40" y="-40" width="2000" height="1160" fill="url(#skyTop)" filter="url(#feltBig)"/>'
dMid, eMid = band(250, "url(#skyMid)", 14, 5, 0.6)
dLow, eLow = band(405, "url(#skyLow)", 16, 6, 1.9)
sky = [skyTop,
       piece(dMid, "url(#skyMid)", "feltBig"),
       f'<g transform="translate(0 16)">{stitch(eMid, "#f4ead2", 3, "10 10", .8)}</g>',
       piece(dLow, "url(#skyLow)", "feltBig"),
       f'<g transform="translate(0 16)">{stitch(eLow, "#fff3dc", 3, "10 10", .85)}</g>']
layer("sky", *sky)

# fading stars (upper area, left & centre)
stars = []
for (x, y, r, op) in [(170, 95, 20, .75), (420, 60, 14, .6), (610, 150, 17, .55), (300, 200, 11, .45), (760, 70, 12, .4), (1010, 120, 9, .3), (95, 240, 9, .35)]:
    stars.append(star(x, y, r, "#fbe7a6", op))
for (x, y, s, op) in [(520, 110, 6, .55), (250, 140, 5, .5), (880, 175, 5, .35), (690, 230, 5, .35), (1150, 70, 5, .3), (365, 285, 4, .3)]:
    stars.append(xstar(x, y, s, op))
layer("stars", *stars)

# ---------------------------------------------------------------- SUN + RAYS
SX, SY = 1728, 195
rays = []
for (a, spread) in [(150, 7), (167, 5), (182, 6), (200, 5), (122, 6), (215, 4)]:
    a1, a2 = math.radians(a - spread/2), math.radians(a + spread/2)
    L_ = 1500
    rays.append(f'<polygon points="{SX},{SY} {f(SX+L_*math.cos(a1))},{f(SY-L_*math.sin(a1))} {f(SX+L_*math.cos(a2))},{f(SY-L_*math.sin(a2))}" fill="url(#rayGrad)" filter="url(#tulle)"/>')
layer("light-rays", f'<g opacity=".85">' + "".join(rays) + "</g>")

sun = [f'<circle cx="{SX}" cy="{SY}" r="260" fill="url(#sunGlow)"/>',
       piece(scallop(SX, SY, 142, 14, 1.25, 0.11), "#f8d77f", "felt"),
       piece(scallop(SX, SY, 118, 18, 1.2), "#f2ad40", "felt"),
       blanket(SX, SY, 104, 40, 12, "#fff1cf", 2.6),
       piece(circ_path(SX, SY, 92), "#f6c255", "felt"),
       button(SX, SY, 46, "#e2803a", "#9c4a1d", "#fff1cf")]
layer("sun", *sun)

# ---------------------------------------------------------------- CLOUDS
def cloud_group(id_, cx, cy, s, fill="#fffaf1"):
    circles = [(-80, 10, 48), (-30, -22, 62), (35, -30, 70), (95, 0, 52), (0, 18, 60), (-115, 30, 32), (135, 30, 34)]
    shape = "".join(f'<circle cx="{f(cx+dx*s)}" cy="{f(cy+dy*s)}" r="{f(r*s)}"/>' for dx, dy, r in circles)
    shape += f'<rect x="{f(cx-130*s)}" y="{f(cy+10*s)}" width="{f(270*s)}" height="{f(54*s)}" rx="{f(27*s)}"/>'
    out = f'<g id="{id_}"><g fill="{fill}" filter="url(#felt)">{shape}</g>'
    # stitched top contour (arcs)
    d = (f"M{f(cx-118*s)} {f(cy+42*s)}"
         f"A{f(40*s)} {f(40*s)} 0 0 1 {f(cx-72*s)} {f(cy-14*s)}"
         f"A{f(54*s)} {f(54*s)} 0 0 1 {f(cx+8*s)} {f(cy-62*s)}"
         f"A{f(60*s)} {f(60*s)} 0 0 1 {f(cx+96*s)} {f(cy-32*s)}"
         f"A{f(40*s)} {f(40*s)} 0 0 1 {f(cx+132*s)} {f(cy+40*s)}")
    out += stitch(d, "#c9b8a2", 2.8, "8 8", .8)
    return out + "</g>"
layer("clouds", cloud_group("cloud-1", 880, 215, 1.0), cloud_group("cloud-2", 330, 395, 0.62, "#fff6ea"), cloud_group("cloud-3", 1335, 95, 0.55))

# birds
def bird(x, y, s, col, wing, flip=False):
    sx = -s if flip else s
    g = f'<g transform="translate({x} {y}) scale({f(sx)} {f(s)})">'
    g += f'<path d="M-44 -2L-30 -8L-28 6Z" fill="{col}" filter="url(#feltSm)"/>'
    g += f'<path d="M-32 0C-32 -18 -6 -26 14 -18C22 -24 34 -22 38 -12C40 -2 34 8 22 12C4 20 -32 18 -32 0Z" fill="{col}" filter="url(#feltSm)"/>'
    g += f'<path d="M-16 -2C-10 -16 10 -14 14 -2C10 8 -8 10 -16 -2Z" fill="{wing}" filter="url(#feltSm)"/>'
    g += f'<path d="M-10 -1C-4 -9 6 -8 9 -1" stroke="#fff6e3" stroke-width="1.8" stroke-dasharray="3.5 3.5" fill="none" stroke-linecap="round"/>'
    g += f'<path d="M38 -14L50 -9L37 -5Z" fill="#f2a43a"/>'
    g += bead_eye(28, -10, 3.6)
    g += f'<ellipse cx="22" cy="0" rx="4" ry="2.6" fill="#f29a86" opacity=".7"/>'
    return g + "</g>"
layer("birds", bird(1060, 330, 1.35, "#e5735f", "#f6b19e"), bird(950, 395, 1.1, "#5f9fc2", "#a9d3e6"))

# ---------------------------------------------------------------- HILLS
farHill = "M-40 600C120 540 260 520 420 556C560 588 640 560 760 528C900 492 1020 520 1140 556C1260 590 1380 520 1520 500C1660 482 1800 520 1960 560L1960 1100L-40 1100Z"
farEdge = "M-40 618C120 558 260 538 420 574C560 606 640 578 760 546C900 510 1020 538 1140 574C1260 608 1380 538 1520 518C1660 500 1800 538 1960 578"
midL = "M-40 690C80 640 220 600 380 612C520 622 640 660 760 700C840 726 920 740 1000 742L1000 1100L-40 1100Z"
midLEdge = "M-40 708C80 658 220 618 380 630C520 640 640 678 760 718C840 744 920 756 990 758"
midR = "M900 720C1000 690 1100 610 1240 580C1380 552 1500 560 1620 590C1760 624 1860 660 1960 680L1960 1100L900 1100Z"
midREdge = "M930 734C1030 702 1110 628 1244 598C1380 570 1500 578 1616 608C1756 642 1858 676 1960 698"
meadow = "M-40 800C200 770 420 790 640 812C820 830 940 836 1060 830C1200 822 1320 800 1460 800C1640 800 1800 830 1960 850L1960 1100L-40 1100Z"
meadowEdge = "M-40 818C200 788 420 808 640 830C820 848 940 854 1060 848C1200 840 1320 818 1460 818C1640 818 1800 848 1960 868"
frontR = "M1180 1100C1240 980 1380 905 1560 885C1720 868 1860 890 1960 905L1960 1100Z"
frontREdge = "M1210 1100C1270 996 1396 924 1562 904C1720 887 1858 908 1960 922"

def ltree(x, y, s, col):
    return (f'<path d="M{f(x-3*s)} {f(y)}L{f(x-3*s)} {f(y-26*s)}L{f(x+3*s)} {f(y-26*s)}L{f(x+3*s)} {f(y)}Z" fill="#8a6a4e" filter="url(#feltSm)"/>'
            f'<ellipse cx="{f(x)}" cy="{f(y-40*s)}" rx="{f(18*s)}" ry="{f(24*s)}" fill="{col}" filter="url(#feltSm)"/>'
            f'<path d="M{f(x)} {f(y-56*s)}V{f(y-26*s)}" stroke="#e6efd2" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round" opacity=".8"/>')
L.append('<g id="hills-far-wrap" transform="translate(0 -46)">'); layer("hills-far", piece(farHill, "#a3bd9c", "feltBig"), stitch(farEdge, "#e9f0de", 3, "10 9", .7),
      *[ltree(x, y, sc, c) for (x, y, sc, c) in [(560, 588, .9, "#7f9f78"), (610, 584, .7, "#8aab80"), (1090, 556, .8, "#7f9f78"), (1680, 520, .85, "#7f9f78"), (1730, 526, .65, "#8aab80"), (240, 540, .7, "#8aab80")]])
L.append("</g>"); layer("hill-mid-left", piece(midL, "#bdd18c", "feltBig"), stitch(midLEdge, "#f2f4d6", 3, "10 9", .75))
layer("hill-mid-right", piece(midR, "#93b864", "feltBig"), stitch(midREdge, "#eef3cf", 3, "10 9", .8))

# ---------------------------------------------------------------- TREE (on mid-right hill)
TX = 1365
tree = []
trunk = f"M{TX-34} 610C{TX-30} 560 {TX-26} 500 {TX-38} 440C{TX-60} 420 {TX-84} 410 {TX-96} 396L{TX-80} 384C{TX-60} 398 {TX-36} 408 {TX-22} 418C{TX-18} 390 {TX-14} 370 {TX-12} 350L{TX+14} 350C{TX+16} 380 {TX+18} 400 {TX+22} 420C{TX+40} 404 {TX+64} 392 {TX+86} 376L{TX+98} 390C{TX+76} 410 {TX+50} 428 {TX+34} 446C{TX+26} 500 {TX+30} 560 {TX+38} 610C{TX+60} 618 {TX+70} 626 {TX+64} 632L{TX-62} 632C{TX-68} 624 {TX-56} 616 {TX-34} 610Z"
tree.append(piece(trunk, "#9a6a45", "felt"))
tree.append(stitch(f"M{TX-14} 600C{TX-12} 540 {TX-10} 480 {TX-4} 420", "#d9b48a", 2.6, "7 7", .9))
tree.append(stitch(f"M{TX+14} 600C{TX+12} 560 {TX+12} 520 {TX+16} 470", "#d9b48a", 2.6, "7 7", .9))
canopy_c = [(TX-150, 330, 95), (TX-70, 260, 110), (TX+60, 250, 112), (TX+160, 320, 92), (TX+100, 380, 90), (TX-90, 385, 90), (TX, 330, 120)]
shape = "".join(f'<circle cx="{c[0]}" cy="{c[1]}" r="{c[2]}"/>' for c in canopy_c)
tree.append(f'<g fill="#6f9e4a" filter="url(#feltBig)">{shape}</g>')
# lighter inner canopy layer
inner = [(TX-60, 280, 72), (TX+50, 272, 74), (TX-110, 340, 56), (TX+120, 335, 58), (TX, 340, 80)]
tree.append(f'<g fill="#86b45a" filter="url(#felt)">' + "".join(f'<circle cx="{c[0]}" cy="{c[1]}" r="{c[2]}"/>' for c in inner) + "</g>")
# canopy stitch outline (scallop arcs along top)
tree.append(stitch(f"M{TX-212} 360A80 80 0 0 1 {TX-150} 258A96 96 0 0 1 {TX-10} 168A96 96 0 0 1 {TX+130} 198A80 80 0 0 1 {TX+222} 330", "#e7f0c8", 3, "9 8", .85))
tree.append(stitch(f"M{TX-150} 400C{TX-80} 440 {TX+80} 440 {TX+160} 395", "#e7f0c8", 2.6, "8 8", .6))
# fruit
def fruit(x, y, r=21, col="#e2553f"):
    return (f'<g>{piece(circ_path(x, y, r), col, "feltSm")}'
            f'<path d="M{x-r*0.45} {y-r*0.1}A{r*0.55} {r*0.55} 0 0 1 {x+r*0.1} {y-r*0.5}" stroke="#ffd9c8" stroke-width="2.4" stroke-dasharray="4 4" fill="none" stroke-linecap="round"/>'
            f'<path d="M{x} {y-r}q2 -8 7 -11" stroke="#6b4428" stroke-width="3" fill="none" stroke-linecap="round"/>'
            f'<ellipse cx="{x+10}" cy="{y-r-5}" rx="9" ry="4.5" transform="rotate(-25 {x+10} {y-r-5})" fill="#5f8f3c" filter="url(#feltSm)"/></g>')
for (x, y, c) in [(TX-120, 300, "#e2553f"), (TX-30, 230, "#f08a3c"), (TX+90, 250, "#e2553f"), (TX+150, 350, "#f08a3c"), (TX-60, 380, "#f08a3c"), (TX+40, 360, "#e2553f"), (TX-175, 380, "#e2553f")]:
    tree.append(fruit(x, y, 21, c))
layer("fruit-tree", *tree)

# ---------------------------------------------------------------- MEADOW + STREAM
layer("meadow", piece(meadow, "#c6d98f", "feltBig"), stitch(meadowEdge, "#f6f6da", 3, "10 9", .75))

stream = ("M1004 746C1030 760 1060 772 1050 800C1036 838 980 860 990 900C1000 950 1080 980 1080 1030C1080 1060 1070 1080 1066 1100"
          "L1290 1100C1280 1060 1250 1020 1200 990C1130 950 1090 920 1110 880C1130 840 1110 800 1080 776C1060 760 1040 748 1026 740Z")
streamHi = "M1030 760C1060 780 1066 808 1046 836C1022 870 1020 900 1044 930C1080 970 1130 990 1160 1030"
layer("stream",
      piece(stream, "#6fb0cc", "felt"),
      stitch("M1040 790C1052 806 1046 822 1032 840", "#e6f6fb", 3, "8 8", .9),
      stitch("M1024 880C1030 910 1060 930 1100 952", "#e6f6fb", 3, "10 9", .9),
      stitch("M1090 990C1130 1010 1160 1040 1180 1080", "#e6f6fb", 3, "10 9", .9),
      piece("M1060 1000C1100 1010 1150 1040 1170 1080L1120 1080C1110 1050 1080 1030 1056 1018Z", "#9fd3e3", "feltSm"),
      piece("M1052 850C1046 870 1044 890 1056 905L1066 900C1058 884 1060 868 1068 852Z", "#9fd3e3", "feltSm"),
      )
def bush(cx, cy, s, col, col2, berries=None):
    cs = [(-40, 6, 30), (-12, -14, 38), (24, -8, 34), (46, 10, 24), (0, 12, 34)]
    g = f'<g fill="{col}" filter="url(#felt)">' + "".join(f'<circle cx="{f(cx+dx*s)}" cy="{f(cy+dy*s)}" r="{f(r*s)}"/>' for dx, dy, r in cs) + "</g>"
    g += stitch(f"M{f(cx-58*s)} {f(cy+4*s)}A{f(30*s)} {f(30*s)} 0 0 1 {f(cx-30*s)} {f(cy-30*s)}A{f(36*s)} {f(36*s)} 0 0 1 {f(cx+26*s)} {f(cy-36*s)}A{f(30*s)} {f(30*s)} 0 0 1 {f(cx+62*s)} {f(cy+2*s)}", col2, 2.6, "7 7", .8)
    for (bx, by) in (berries or []):
        g += knot(cx+bx*s, cy+by*s, "#e05a4a", 5.5)
    return g
layer("bush-source", bush(1022, 750, 0.95, "#5f8f43", "#dbe9b6", [(-20, -10), (14, -20), (30, 2)]))
# pebbles
peb = []
for (x, y, rx, ry, c) in [(962, 905, 14, 9, "#c9b8a5"), (985, 935, 10, 7, "#ab9a89"), (1236, 990, 15, 10, "#c9b8a5"), (1262, 1015, 10, 7, "#d8cbb8"), (1114, 860, 9, 6, "#c9b8a5")]:
    peb.append(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" filter="url(#feltSm)"/>')
layer("pebbles", *peb)

# front-right hill
layer("hill-front-right", piece(frontR, "#84ab55", "feltBig"), stitch(frontREdge, "#eef3cf", 3, "10 9", .8))

# ---------------------------------------------------------------- FLOWERS (french knots)
fl = []
for (x, y, c, s) in [(1300, 650, "#ef7d6b", 1), (1490, 640, "#fbf6ec", .9), (1580, 690, "#b99ad6", 1), (1760, 700, "#ef7d6b", .9), (1860, 740, "#f6cf5a", .9),
                     (1340, 1000, "#fbf6ec", 1.1), (1470, 960, "#ef7d6b", 1.15), (1800, 990, "#b99ad6", 1.1), (1880, 940, "#fbf6ec", 1),
                     (890, 720, "#fbf6ec", .85), (820, 700, "#f6cf5a", .8), (1180, 860, "#b99ad6", .9), (700, 860, "#fbf6ec", .8)]:
    fl.append(flower(x, y, c, s))
# grass stitches (sparse, low contrast)
for (x, y) in [(760, 940), (930, 1020), (1350, 870), (1560, 840), (1690, 1040), (1290, 760), (1780, 650)]:
    fl.append(f'<path d="M{x-10} {y}q2 -12 -4 -20M{x} {y}q0 -14 2 -26M{x+10} {y}q-2 -12 5 -20" stroke="#7a9e4c" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".9" filter="url(#thread)"/>')
layer("flowers", *fl)

# ---------------------------------------------------------------- ANIMALS
def lion(x, y, s=1.0):
    g = [f'<g id="lion-cub" transform="translate({x} {y}) scale({s})">']
    # tail
    g.append(f'<path d="M60 150C110 150 130 120 122 90" stroke="#d99a4c" stroke-width="13" fill="none" stroke-linecap="round" filter="url(#feltSm)"/>')
    g.append(piece(scallop(122, 80, 18, 7, 1.3), "#b5632f", "feltSm"))
    # body
    g.append(piece("M-62 170C-78 120 -60 70 0 66C60 70 80 120 64 170Z", "#e9a953", "felt"))
    g.append(piece("M-34 166C-42 130 -26 104 0 104C26 104 42 130 34 166Z", "#f7d7a2", "felt"))
    g.append(stitch("M-26 160C-32 132 -20 114 0 114C20 114 32 132 26 160", "#fff1d6", 2.4, "6 6", .9))
    # paws
    for px in (-34, 34):
        g.append(piece(f"M{px-26} 176C{px-26} 150 {px+26} 150 {px+26} 176Z", "#f1bb6a", "feltSm"))
        g.append(f'<path d="M{px-8} 160v12M{px+8} 160v12" stroke="#a5622e" stroke-width="2.6" stroke-linecap="round"/>')
    # mane
    g.append(piece(scallop(0, 0, 92, 15, 1.32), "#c96d32", "felt"))
    g.append(piece(scallop(0, 0, 78, 15, 1.25, 0.2), "#dc8a3e", "felt"))
    # ears
    for ex in (-52, 52):
        g.append(piece(circ_path(ex, -50, 22), "#e9a953", "feltSm"))
        g.append(piece(circ_path(ex, -50, 11), "#f4a493", "feltSm"))
    # face
    g.append(piece(circ_path(0, 4, 62), "#f0b862", "felt"))
    g.append(stitch(circ_path(0, 4, 52), "#fff1d6", 2.4, "6 6", .85))
    g.append(piece("M-36 28C-36 4 36 4 36 28C36 50 -36 50 -36 28Z", "#fbe5bd", "feltSm"))
    g.append(f'<ellipse cx="-40" cy="20" rx="12" ry="8" fill="#f29a86" opacity=".75"/><ellipse cx="40" cy="20" rx="12" ry="8" fill="#f29a86" opacity=".75"/>')
    g.append(bead_eye(-23, -10, 9) + bead_eye(23, -10, 9))
    g.append(piece("M-11 12C-11 6 11 6 11 12C11 18 4 22 0 22C-4 22 -11 18 -11 12Z", "#7d4633", "feltSm"))
    g.append(f'<path d="M0 22v6M-14 30Q-7 40 0 30Q7 40 14 30" stroke="#7d4633" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
    for wx in (-20, -26, 20, 26):
        g.append(f'<circle cx="{wx}" cy="{24 if abs(wx)==20 else 32}" r="1.8" fill="#a3683f"/>')
    g.append("</g>")
    return "".join(g)

def lamb(x, y, s=1.0):
    g = [f'<g id="lamb" transform="translate({x} {y}) scale({s})">']
    # legs
    for lx in (-50, -18, 30, 60):
        g.append(piece(f"M{lx-11} 40L{lx-11} 80C{lx-11} 88 {lx+11} 88 {lx+11} 80L{lx+11} 40Z", "#6e5650", "feltSm"))
    # fleece body
    body = [(-70, 0, 40), (-30, -30, 46), (20, -32, 46), (64, -6, 42), (50, 32, 40), (0, 30, 48), (-50, 32, 40), (0, -2, 52)]
    g.append('<g fill="#f7f0e2" filter="url(#felt)">' + "".join(f'<circle cx="{c[0]}" cy="{c[1]}" r="{c[2]}"/>' for c in body) + "</g>")
    # french-knot curls
    random.seed(3)
    for i in range(46):
        a = random.uniform(0, 2*math.pi); rr = random.uniform(0, 1)**0.6
        kx, ky = 85*rr*math.cos(a), 52*rr*math.sin(a)
        if kx < -60 and ky < -10: continue
        g.append(f'<circle cx="{f(kx)}" cy="{f(ky)}" r="{f(random.uniform(5,7.5))}" fill="#fffaf0" filter="url(#knotf)"/><circle cx="{f(kx)}" cy="{f(ky)}" r="6" fill="url(#knotShade)" opacity=".6"/>')
    # tail
    g.append(piece(circ_path(104, -8, 16), "#f7f0e2", "feltSm"))
    # head
    g.append(piece("M-150 -62C-150 -100 -80 -104 -76 -62C-74 -30 -96 -6 -114 -6C-132 -6 -150 -30 -150 -62Z", "#efd9c5", "felt"))
    # ears
    g.append(piece("M-150 -72C-176 -76 -192 -60 -184 -52C-176 -46 -160 -54 -148 -60Z", "#d7b39e", "feltSm"))
    g.append(piece("M-78 -72C-52 -78 -38 -62 -46 -54C-54 -48 -70 -56 -80 -60Z", "#d7b39e", "feltSm"))
    g.append(f'<path d="M-160 -64C-170 -64 -176 -58 -174 -55" stroke="#f3a596" stroke-width="5" fill="none" stroke-linecap="round"/>')
    # fleece tuft on head
    for (kx, ky) in [(-128, -96), (-112, -102), (-96, -96), (-120, -86), (-104, -88)]:
        g.append(f'<circle cx="{kx}" cy="{ky}" r="9" fill="#fffaf0" filter="url(#knotf)"/><circle cx="{kx}" cy="{ky}" r="9" fill="url(#knotShade)" opacity=".6"/>')
    g.append(bead_eye(-130, -56, 7) + bead_eye(-96, -56, 7))
    g.append(f'<ellipse cx="-142" cy="-36" rx="9" ry="6" fill="#f29a86" opacity=".7"/><ellipse cx="-84" cy="-36" rx="9" ry="6" fill="#f29a86" opacity=".7"/>')
    g.append(piece("M-121 -38C-121 -44 -105 -44 -105 -38C-105 -33 -109 -30 -113 -30C-117 -30 -121 -33 -121 -38Z", "#c77b6e", "feltSm"))
    g.append(f'<path d="M-113 -30v4M-123 -24Q-118 -17 -113 -24Q-108 -17 -103 -24" stroke="#8a5a4f" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
    g.append("</g>")
    return "".join(g)

def rabbit(x, y, s=1.0):
    g = [f'<g id="rabbit" transform="translate({x} {y}) scale({s})">']
    # ears
    g.append(piece("M-30 -60C-46 -120 -40 -160 -24 -160C-8 -160 -6 -110 -14 -60Z", "#cdb49c", "felt"))
    g.append(piece("M-27 -70C-36 -112 -32 -146 -24 -146C-16 -146 -16 -110 -20 -70Z", "#f3b3a6", "feltSm"))
    g.append(piece("M4 -58C6 -118 22 -150 36 -144C50 -138 34 -96 18 -56Z", "#c3a991", "felt"))
    # body
    g.append(piece("M-40 80C-70 80 -76 20 -40 0C-10 -16 50 -10 62 30C72 64 58 82 30 82Z", "#cdb49c", "felt"))
    # tail pompom
    for (kx, ky) in [(66, 46), (74, 56), (62, 58), (72, 40), (80, 48)]:
        g.append(f'<circle cx="{kx}" cy="{ky}" r="8" fill="#fffaf0" filter="url(#knotf)"/>')
    # haunch stitch
    g.append(stitch("M10 70C40 70 50 40 34 22", "#f6ead8", 2.4, "6 6", .9))
    # head
    g.append(piece("M-56 -30C-56 -76 18 -78 18 -32C18 2 -10 10 -20 10C-30 10 -56 2 -56 -30Z", "#d8c0a8", "felt"))
    g.append(piece("M-36 -14C-36 -26 -4 -26 -4 -14C-4 -2 -36 -2 -36 -14Z", "#f2e3d0", "feltSm"))
    g.append(bead_eye(-38, -36, 6.5) + bead_eye(-4, -36, 6.5))
    g.append(f'<ellipse cx="-48" cy="-18" rx="7" ry="5" fill="#f29a86" opacity=".7"/><ellipse cx="6" cy="-18" rx="7" ry="5" fill="#f29a86" opacity=".7"/>')
    g.append(f'<path d="M-25 -22C-25 -26 -15 -26 -15 -22C-15 -19 -18 -17 -20 -17C-22 -17 -25 -19 -25 -22Z" fill="#e58a86"/>')
    g.append(f'<path d="M-20 -17v3M-27 -12Q-23.5 -7 -20 -12Q-16.5 -7 -13 -12" stroke="#7d5a4a" stroke-width="2.2" fill="none" stroke-linecap="round"/>')
    # front paws
    g.append(piece("M-44 72C-44 62 -24 62 -24 72C-24 82 -44 82 -44 72Z", "#e2cdb6", "feltSm"))
    g.append(piece("M-16 74C-16 64 4 64 4 74C4 84 -16 84 -16 74Z", "#e2cdb6", "feltSm"))
    g.append("</g>")
    return "".join(g)

layer("animal-shadows", '<g fill="#2f4a1c" opacity=".22" filter="url(#knotf)"><ellipse cx="812" cy="918" rx="92" ry="12"/><ellipse cx="1232" cy="836" rx="68" ry="9"/><ellipse cx="1650" cy="946" rx="110" ry="12"/></g>')
layer("animals", rabbit(1225, 755, 0.95), lion(812, 742, 1.0), lamb(1640, 860, 1.0))

# ---------------------------------------------------------------- FRAME
frame = [f'<rect x="0" y="0" width="{W}" height="{H}" fill="url(#vignette)"/>',
         f'<rect x="26" y="26" width="{W-52}" height="{H-52}" rx="18" fill="none" stroke="#fff4dc" stroke-width="3.4" stroke-dasharray="12 11" stroke-linecap="round" opacity=".85" filter="url(#thread)"/>']
layer("frame-stitch", *frame)

svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{defs}' + "\n".join(L) + "</svg>"
html = f"""<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Kids Bible - Style D - Cozy Felt &amp; Stitch - Creation Day 6</title>
<style>html,body{{margin:0;padding:0;background:#3b2414;overflow:hidden}}svg{{display:block}}</style></head>
<body>
{svg}
</body></html>"""
open(OUT, "w").write(html)
print("ok", len(html))
