import math, random, sys, os
random.seed(7)
SUN=(560,190)
O=[]
def a(s): O.append(s)

def rg(id, stops, cx=0.35, cy=0.3, r=0.8):
    s=''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in stops)
    return f'<radialGradient id="{id}" cx="{cx}" cy="{cy}" r="{r}">{s}</radialGradient>'
def lg(id, stops, x1=0,y1=0,x2=0,y2=1):
    s=''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in stops)
    return f'<linearGradient id="{id}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">{s}</linearGradient>'

# ---------- defs (scene gradients/filters copied from the luminous storybook frame) ----------
people_grads = ''.join([
  # skins: warm olive / brown, lit from upper-left
  rg('skinN',[(0,'#f2c79c'),(0.5,'#d39a6c'),(1,'#9c6442')],0.36,0.3,0.85),
  rg('skinW',[(0,'#f6cfa6'),(0.5,'#dca476'),(1,'#a66c48')],0.36,0.3,0.85),
  rg('skinJ',[(0,'#e9b688'),(0.5,'#c4875a'),(1,'#8a5434')],0.36,0.3,0.85),
  rg('beard',[(0,'#ffffff'),(0.55,'#f1ece2'),(1,'#bdb3a4')],0.35,0.25,0.9),
  rg('hairDark',[(0,'#5a4032'),(0.6,'#33231b'),(1,'#1c130e')],0.35,0.25,0.85),
  rg('woolCloth',[(0,'#fffaf0'),(0.45,'#efe2c6'),(1,'#bba27c')],0.3,0.2,0.95),
  rg('ochre',[(0,'#ffd98a'),(0.45,'#e0a64c'),(1,'#9a6428')],0.3,0.2,0.95),
  rg('madder',[(0,'#f08a6c'),(0.45,'#c24a35'),(1,'#7a2420')],0.3,0.2,0.95),
  rg('indigo',[(0,'#7f9fd6'),(0.45,'#3f5c9c'),(1,'#1f2c58')],0.3,0.2,0.95),
  rg('mantleBrown',[(0,'#d9a46c'),(0.5,'#9c6a40'),(1,'#5c3820')],0.3,0.2,0.95),
  rg('sandal',[(0,'#c08a58'),(1,'#5c3820')]),
  rg('basket',[(0,'#f6d690'),(0.5,'#d0a050'),(1,'#8a5a28')]),
  rg('pome',[(0,'#ffb090'),(0.4,'#e0503c'),(1,'#8a1e22')]),
  rg('fig',[(0,'#c890c8'),(0.5,'#7a3a7a'),(1,'#3a1a3a')]),
  rg('grape',[(0,'#d8f0a0'),(0.5,'#8cba4a'),(1,'#4a7a2a')]),
  lg('staff',[(0,'#d9a468'),(0.5,'#8a5a32'),(1,'#5a3820')],0,0,1,0),
  rg('eleSkin',[(0,'#e2e8ee'),(0.5,'#a9b4c4'),(1,'#6e7890')]),
  rg('eleEar',[(0,'#d4dce6'),(1,'#8a94a8')]),
  rg('lioness',[(0,'#ffe8b4'),(0.5,'#f0bc6c'),(1,'#c8823c')]),
  lg('hull',[(0,'#e8b474'),(0.35,'#b9773f'),(0.8,'#7a4826'),(1,'#4a2a18')]),
  lg('cabin',[(0,'#f0c688'),(1,'#b07a44')]),
  lg('roof',[(0,'#c0703c'),(1,'#7a3c22')]),
  lg('ramp',[(0,'#e6b67a'),(1,'#a06a3a')],0,0,1,0),
  rg('doorGlow',[(0,'#ffd88a'),(0.5,'#a8602a'),(1,'#3a2014')],0.5,0.8,0.9),
  lg('stormCloud',[(0,'#e6e3e0'),(0.5,'#a8aebb'),(1,'#7a8196')]),
])

defs = f'''
<defs>
 <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#1a4a63"/>
  <stop offset="0.33" stop-color="#3a8290"/>
  <stop offset="0.6" stop-color="#8cc6b8"/>
  <stop offset="0.82" stop-color="#f6e2a8"/>
  <stop offset="1" stop-color="#ffd58c"/>
 </linearGradient>
 <radialGradient id="sunWash" cx="{SUN[0]}" cy="{SUN[1]}" r="1200" gradientUnits="userSpaceOnUse">
  <stop offset="0" stop-color="#fff3c8" stop-opacity="0.95"/>
  <stop offset="0.18" stop-color="#ffd98a" stop-opacity="0.65"/>
  <stop offset="0.45" stop-color="#f6b96a" stop-opacity="0.22"/>
  <stop offset="1" stop-color="#f6b96a" stop-opacity="0"/>
 </radialGradient>
 <radialGradient id="rayFade" cx="{SUN[0]}" cy="{SUN[1]}" r="1500" gradientUnits="userSpaceOnUse">
  <stop offset="0" stop-color="#fff6d6" stop-opacity="0.75"/>
  <stop offset="0.35" stop-color="#ffe6a6" stop-opacity="0.32"/>
  <stop offset="0.75" stop-color="#ffe0a0" stop-opacity="0.08"/>
  <stop offset="1" stop-color="#ffe0a0" stop-opacity="0"/>
 </radialGradient>
 <radialGradient id="sunCore" cx="0.42" cy="0.4" r="0.6">
  <stop offset="0" stop-color="#ffffff"/><stop offset="0.6" stop-color="#fff8dc"/><stop offset="1" stop-color="#ffe9a8"/>
 </radialGradient>
 <linearGradient id="cloud" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#fffdf6"/><stop offset="0.5" stop-color="#ffe6b8"/><stop offset="1" stop-color="#f2b98e"/>
 </linearGradient>
 <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#98c8cc"/><stop offset="1" stop-color="#6aa5b2"/></linearGradient>
 <linearGradient id="far2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86c3ae"/><stop offset="1" stop-color="#4f9a92"/></linearGradient>
 <linearGradient id="mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a2cf74"/><stop offset="0.45" stop-color="#5aa276"/><stop offset="1" stop-color="#2f7a6c"/></linearGradient>
 <linearGradient id="near" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#bcd96c"/><stop offset="0.2" stop-color="#7fb95a"/><stop offset="0.6" stop-color="#3f8f58"/><stop offset="1" stop-color="#21604c"/>
 </linearGradient>
 <linearGradient id="fgL" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#3f8a57"/><stop offset="1" stop-color="#173f3c"/></linearGradient>
 <linearGradient id="fgR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc062"/><stop offset="0.4" stop-color="#4a9658"/><stop offset="1" stop-color="#1a4a40"/></linearGradient>
 <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#fff0cc" stop-opacity="0"/><stop offset="0.5" stop-color="#fff0cc" stop-opacity="0.3"/><stop offset="1" stop-color="#fff0cc" stop-opacity="0"/>
 </linearGradient>
 <radialGradient id="lionFur" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#ffe3a0"/><stop offset="0.45" stop-color="#f5b55a"/><stop offset="1" stop-color="#cf7d34"/></radialGradient>
 <radialGradient id="mane" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#e98a3c"/><stop offset="0.6" stop-color="#c2602a"/><stop offset="1" stop-color="#8e3f22"/></radialGradient>
 <radialGradient id="cream" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f2d6a8"/></radialGradient>
 <radialGradient id="wool" cx="0.35" cy="0.25" r="0.85"><stop offset="0" stop-color="#ffffff"/><stop offset="0.45" stop-color="#fbf3e2"/><stop offset="1" stop-color="#c9c3b2"/></radialGradient>
 <radialGradient id="lambFace" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="#fbeedd"/><stop offset="1" stop-color="#d9b896"/></radialGradient>
 <radialGradient id="bunny" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stop-color="#f8eee2"/><stop offset="0.5" stop-color="#d9c2ad"/><stop offset="1" stop-color="#a5876f"/></radialGradient>
 <radialGradient id="eye" cx="0.5" cy="0.6" r="0.6"><stop offset="0" stop-color="#5a3a26"/><stop offset="1" stop-color="#1e120c"/></radialGradient>
 <radialGradient id="bird" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffc98a"/></radialGradient>
 <radialGradient id="vignette" cx="960" cy="560" r="1150" gradientUnits="userSpaceOnUse">
  <stop offset="0.55" stop-color="#0b2a33" stop-opacity="0"/><stop offset="1" stop-color="#0b2a33" stop-opacity="0.45"/>
 </radialGradient>
 <radialGradient id="shadow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#173f3c" stop-opacity="0.55"/><stop offset="1" stop-color="#173f3c" stop-opacity="0"/></radialGradient>
 <radialGradient id="backGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff2c0" stop-opacity="0.7"/><stop offset="1" stop-color="#fff2c0" stop-opacity="0"/></radialGradient>
 {people_grads}
 <filter id="blur2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
 <filter id="blur4" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>
 <filter id="blur10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
 <filter id="blur30" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="30"/></filter>
 <filter id="blur60" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="60"/></filter>
 <filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.6"/></filter>
 <filter id="rim" x="-10%" y="-10%" width="120%" height="120%">
  <feOffset in="SourceAlpha" dx="5" dy="7" result="off"/>
  <feComposite in="SourceAlpha" in2="off" operator="out" result="edge"/>
  <feGaussianBlur in="edge" stdDeviation="2.2" result="edgeB"/>
  <feFlood flood-color="#fff1b8" flood-opacity="0.95"/>
  <feComposite in2="edgeB" operator="in" result="glow"/>
  <feComposite in="glow" in2="SourceAlpha" operator="in" result="glowIn"/>
  <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="glowIn"/></feMerge>
 </filter>
 <filter id="form" x="-10%" y="-10%" width="120%" height="120%">
  <feOffset in="SourceAlpha" dx="-10" dy="-12" result="off"/>
  <feComposite in="SourceAlpha" in2="off" operator="out" result="edge"/>
  <feGaussianBlur in="edge" stdDeviation="8" result="edgeB"/>
  <feFlood flood-color="#3a2a5a" flood-opacity="0.28"/>
  <feComposite in2="edgeB" operator="in" result="sh"/>
  <feComposite in="sh" in2="SourceAlpha" operator="in" result="shIn"/>
  <feOffset in="SourceAlpha" dx="5" dy="7" result="off2"/>
  <feComposite in="SourceAlpha" in2="off2" operator="out" result="edge2"/>
  <feGaussianBlur in="edge2" stdDeviation="2" result="edge2B"/>
  <feFlood flood-color="#fff1b8" flood-opacity="0.9"/>
  <feComposite in2="edge2B" operator="in" result="glow"/>
  <feComposite in="glow" in2="SourceAlpha" operator="in" result="glowIn"/>
  <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shIn"/><feMergeNode in="glowIn"/></feMerge>
 </filter>
 <!-- softer form filter for faces (less purple, smaller offsets) -->
 <filter id="formFace" x="-10%" y="-10%" width="120%" height="120%">
  <feOffset in="SourceAlpha" dx="-7" dy="-8" result="off"/>
  <feComposite in="SourceAlpha" in2="off" operator="out" result="edge"/>
  <feGaussianBlur in="edge" stdDeviation="6" result="edgeB"/>
  <feFlood flood-color="#7a3a30" flood-opacity="0.22"/>
  <feComposite in2="edgeB" operator="in" result="sh"/>
  <feComposite in="sh" in2="SourceAlpha" operator="in" result="shIn"/>
  <feOffset in="SourceAlpha" dx="4" dy="5" result="off2"/>
  <feComposite in="SourceAlpha" in2="off2" operator="out" result="edge2"/>
  <feGaussianBlur in="edge2" stdDeviation="1.8" result="edge2B"/>
  <feFlood flood-color="#fff1b8" flood-opacity="0.95"/>
  <feComposite in2="edge2B" operator="in" result="glow"/>
  <feComposite in="glow" in2="SourceAlpha" operator="in" result="glowIn"/>
  <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shIn"/><feMergeNode in="glowIn"/></feMerge>
 </filter>
 <clipPath id="hullClip"><path id="hullShape" d="M822,402 C850,455 872,470 930,474 L1920,474 L1920,738 L1030,738 C950,728 868,600 822,402Z"/></clipPath>
</defs>'''

# ---------- sky ----------
a('<g id="sky"><rect width="1920" height="1080" fill="url(#sky)"/><rect width="1920" height="1080" fill="url(#sunWash)"/></g>')

a(f'''<g id="sun" transform="translate({SUN[0]},{SUN[1]})">
 <circle r="330" fill="#ffe7a6" opacity="0.35" filter="url(#blur60)"/>
 <circle r="170" fill="#fff1c4" opacity="0.7" filter="url(#blur30)"/>
 <circle r="92" fill="#fff8dc" opacity="0.9" filter="url(#blur10)"/>
 <circle r="66" fill="url(#sunCore)"/>
</g>''')

def cloud(id,x,y,s,op,fill='url(#cloud)'):
    return f'''<g id="{id}" transform="translate({x},{y}) scale({s})" opacity="{op}">
 <g filter="url(#soft)" fill="{fill}">
  <ellipse cx="0" cy="20" rx="190" ry="34"/>
  <circle cx="-95" cy="2" r="46"/><circle cx="-30" cy="-28" r="66"/><circle cx="50" cy="-10" r="54"/><circle cx="115" cy="10" r="38"/>
 </g></g>'''
# gathering rain clouds, far off on the right horizon
a('<g id="storm-clouds">'
  + cloud('storm-1',1770,300,1.25,0.9,'url(#stormCloud)')
  + cloud('storm-2',1560,345,0.85,0.8,'url(#stormCloud)')
  + cloud('storm-3',1880,215,0.9,0.85,'url(#stormCloud)')
  + '<g id="storm-rain" opacity="0.18" stroke="#6c7a90" stroke-width="3" stroke-linecap="round">'
  + ''.join(f'<path d="M{x},{372} l-10,{random.randint(60,110)}"/>' for x in range(1640,1920,26))
  + '</g></g>')
a('<g id="clouds">'+cloud('cloud-left',250,120,0.9,0.75)+cloud('cloud-mid',1080,150,0.6,0.7)+'</g>')

def rays(id, seedv, opmul, blur):
    random.seed(seedv)
    g=[f'<g id="{id}" style="mix-blend-mode:screen" filter="url(#{blur})" opacity="{opmul}">']
    for ang in [8,20,32,44,57,70,84,100,118,140]:
        ang+=random.uniform(-3,3); w=random.uniform(1.2,5.0); L=2000
        p1=(SUN[0]+L*math.cos(math.radians(ang-w)),SUN[1]+L*math.sin(math.radians(ang-w)))
        p2=(SUN[0]+L*math.cos(math.radians(ang+w)),SUN[1]+L*math.sin(math.radians(ang+w)))
        g.append(f'<polygon points="{SUN[0]},{SUN[1]} {p1[0]:.0f},{p1[1]:.0f} {p2[0]:.0f},{p2[1]:.0f}" fill="url(#rayFade)" opacity="{random.uniform(0.5,1):.2f}"/>')
    g.append('</g>'); return ''.join(g)
a(rays('rays-back',3,0.9,'blur10'))

def bird(x,y,s,flip,wing):
    sx=-s if flip else s
    return f'''<g transform="translate({x},{y}) scale({sx},{s})">
 <path d="M-6,-2 C-20,-{wing} -34,-{wing-4} -44,-{wing-10} C-30,-6 -16,2 -4,4Z" fill="#fff4e0"/>
 <ellipse cx="0" cy="0" rx="20" ry="12" fill="url(#bird)"/>
 <path d="M-18,-2 L-32,-8 L-28,4Z" fill="#ffd8a0"/>
 <circle cx="12" cy="-5" r="9" fill="url(#bird)"/>
 <path d="M20,-6 L28,-3 L20,-1Z" fill="#f29a3c"/>
 <circle cx="14" cy="-7" r="2.2" fill="#2a1a12"/><circle cx="14.7" cy="-7.8" r="0.8" fill="#fff"/>
 <path d="M4,-4 C10,-{wing+6} 22,-{wing+12} 30,-{wing+4} C22,-{wing-6} 12,-6 6,0Z" fill="#fff" filter="url(#rim)"/>
</g>'''
a('<g id="birds">'
  '<g id="dove-1">'+bird(820,330,1.3,False,20)+'</g>'
  '<g id="dove-2">'+bird(900,300,1.15,False,10)+'</g>'
  '<g id="bird-3">'+bird(700,250,0.9,False,24)+'</g>'
  '<g id="bird-4">'+bird(760,232,0.85,False,12)+'</g></g>')

a('''<g id="hills-far">
 <path d="M0,610 C160,560 330,548 470,585 C620,520 800,515 960,575 C1110,545 1260,520 1420,560 C1580,520 1760,530 1920,570 L1920,1080 L0,1080Z" fill="url(#far)"/>
 <path d="M0,655 C200,610 380,615 560,640 C720,600 880,605 1040,640 C1220,605 1420,595 1620,625 C1760,610 1860,615 1920,625 L1920,1080 L0,1080Z" fill="url(#far2)"/>
 <rect x="0" y="520" width="1920" height="200" fill="url(#haze)"/>
</g>''')
a('''<g id="hills-mid">
 <path d="M0,712 C220,650 430,660 620,700 C780,665 920,660 1080,695 C1260,660 1470,640 1700,675 C1800,688 1880,682 1920,676 L1920,1080 L0,1080Z" fill="url(#mid)"/>
 <path d="M0,712 C220,650 430,660 620,700 C780,665 920,660 1080,695" fill="none" stroke="#e6f2a0" stroke-width="3" opacity="0.55" filter="url(#soft)"/>
 <rect x="0" y="640" width="1920" height="110" fill="url(#haze)" opacity="0.5"/>
</g>''')
dt=['<g id="distant-trees">']
for (x,y,sc) in [(150,640,1),(192,648,0.75),(470,690,0.9),(640,686,0.7)]:
    dt.append(f'<g transform="translate({x},{y}) scale({sc})"><rect x="-3" y="-18" width="6" height="20" fill="#3f7f78"/><circle cy="-34" r="22" fill="#4f9a86"/><circle cx="-8" cy="-40" r="12" fill="#7bbd96" opacity="0.7"/></g>')
dt.append('</g>'); a(''.join(dt))

a('''<g id="ground">
 <path d="M0,770 C300,725 600,740 860,758 C1100,742 1400,730 1920,748 L1920,1080 L0,1080Z" fill="url(#near)"/>
 <path d="M0,770 C300,725 600,740 860,758 C1100,742 1400,730 1920,748" fill="none" stroke="#f3f5a8" stroke-width="3" opacity="0.6" filter="url(#soft)"/>
 <ellipse cx="900" cy="800" rx="560" ry="60" fill="#f6f0a0" opacity="0.2" filter="url(#blur30)"/>
</g>''')

# ---------- ARK ----------
planks=[]
for i,y in enumerate(range(500,740,30)):
    lift=(740-y)*0.55
    planks.append(f'<path d="M790,{y-lift:.0f} C860,{y-lift*0.2:.0f} 960,{y} 1100,{y} L1920,{y}" stroke="#5a341c" stroke-width="2.5" fill="none" opacity="0.4"/>')
    planks.append(f'<path d="M790,{y-lift+3:.0f} C860,{y-lift*0.2+3:.0f} 960,{y+3} 1100,{y+3} L1920,{y+3}" stroke="#ffd9a0" stroke-width="1.5" fill="none" opacity="0.22"/>')
    for k in range(2):
        x=1150+((i*337+k*431)%760)
        planks.append(f'<path d="M{x},{y} v30" stroke="#5a341c" stroke-width="2" opacity="0.18"/>')
for x in (1180,1420,1660,1900):
    planks.append(f'<rect x="{x-9}" y="474" width="18" height="270" fill="#7a4826" opacity="0.35"/><rect x="{x-9}" y="474" width="5" height="270" fill="#ffd9a0" opacity="0.2"/>')
cabin_planks=''.join(f'<path d="M{x},360 V474" stroke="#8a5a32" stroke-width="2" opacity="0.35"/>' for x in range(1010,1800,28))
windows=''.join(f'<g transform="translate({x},392)"><rect x="-16" y="-16" width="32" height="30" rx="4" fill="#4a2a18"/><rect x="-16" y="-16" width="32" height="30" rx="4" fill="url(#doorGlow)" opacity="0.6"/><path d="M-20,16 h40" stroke="#f0c688" stroke-width="4"/></g>' for x in range(1080,1760,110))
a(f'''<g id="ark">
 <ellipse id="ark-shadow" cx="1420" cy="742" rx="640" ry="30" fill="url(#shadow)"/>
 <g id="ark-cabin">
  <g filter="url(#form)"><rect x="990" y="352" width="900" height="124" fill="url(#cabin)"/></g>
  {cabin_planks}
  <g id="ark-windows">{windows}</g>
  <g id="ark-roof" filter="url(#form)"><path d="M960,362 L1420,262 L1920,330 L1920,374 L1420,300 L960,382Z" fill="url(#roof)"/></g>
  <path d="M960,362 L1420,262 L1920,330" fill="none" stroke="#ffd8a0" stroke-width="3" opacity="0.7"/>
 </g>
 <g id="ark-hull">
  <g filter="url(#form)"><use href="#hullShape" fill="url(#hull)"/></g>
  <g clip-path="url(#hullClip)">{''.join(planks)}
   <rect x="800" y="700" width="1120" height="40" fill="#2a1810" opacity="0.35"/>
   <ellipse cx="1100" cy="520" rx="320" ry="60" fill="#ffe0a0" opacity="0.25" filter="url(#blur30)"/>
  </g>
  <path d="M822,402 C850,455 872,470 930,474 L1920,474" fill="none" stroke="#ffe6b0" stroke-width="4" opacity="0.8"/>
  <path d="M808,392 C818,380 830,388 826,404" fill="#c98a4c" stroke="#7a4826" stroke-width="2"/>
 </g>
 <g id="ark-door">
  <rect x="1004" y="548" width="100" height="154" rx="6" fill="#d9a468"/>
  <rect x="1014" y="558" width="80" height="144" rx="4" fill="url(#doorGlow)"/>
  <ellipse cx="1054" cy="690" rx="36" ry="14" fill="#ffe2a0" opacity="0.5" filter="url(#blur4)"/>
 </g>
</g>''')

# ---------- RAMP ----------
# ramp centre line from (1054,704) down to (730,852)
def ramp_y(x): return 852 - (x-730)*(148/324)
cleats=[]
for t in [i/9 for i in range(1,9)]:
    x1=1012+(690-1012)*t; y1=700+(838-700)*t
    x2=1098+(772-1098)*t; y2=708+(866-708)*t
    cleats.append(f'<path d="M{x1:.0f},{y1:.0f} L{x2:.0f},{y2:.0f}" stroke="#8a5a32" stroke-width="5" stroke-linecap="round" opacity="0.7"/><path d="M{x1+1:.0f},{y1-3:.0f} L{x2+1:.0f},{y2-3:.0f}" stroke="#ffe0a8" stroke-width="2" opacity="0.6"/>')
a(f'''<g id="ramp">
 <path d="M772,866 L1098,708 L1098,722 L772,882Z" fill="#6a4024"/>
 <g filter="url(#form)"><path d="M690,838 L1012,700 L1098,708 L772,866Z" fill="url(#ramp)"/></g>
 {''.join(cleats)}
 <path d="M690,838 L1012,700" stroke="#ffe8b8" stroke-width="3" opacity="0.8"/>
 <ellipse cx="730" cy="862" rx="70" ry="12" fill="url(#shadow)"/>
</g>''')

# ---------- animals ----------
def eye(x,y,rx,ry):
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="url(#eye)"/><circle cx="{x+rx*0.35:.1f}" cy="{y-ry*0.4:.1f}" r="{rx*0.42:.1f}" fill="#fff"/><circle cx="{x-rx*0.35:.1f}" cy="{y+ry*0.38:.1f}" r="{rx*0.18:.1f}" fill="#fff" opacity="0.9"/>'

def lion_head(id, male=True):
    mane=''.join(f'<circle cx="{74*math.cos(math.radians(t)):.1f}" cy="{74*math.sin(math.radians(t)):.1f}" r="{24 if k%2 else 21}"/>' for k,t in enumerate(range(0,360,24)))
    m = f'<g id="{id}-mane" fill="url(#mane)" filter="url(#form)"><circle r="78"/>{mane}</g>' if male else ''
    fur = 'url(#lionFur)' if male else 'url(#lioness)'
    return f'''<g id="{id}">{m}
  <g filter="url(#form)">
   <circle cx="-46" cy="-49" r="19" fill="{fur}"/><circle cx="-46" cy="-47" r="9" fill="#e9967a"/>
   <circle cx="46" cy="-49" r="19" fill="{fur}"/><circle cx="46" cy="-47" r="9" fill="#e9967a"/>
   <circle cx="0" cy="0" r="60" fill="{fur}"/>
  </g>
  <ellipse cx="-38" cy="19" rx="11" ry="6" fill="#ff7f6a" opacity="0.45"/><ellipse cx="38" cy="19" rx="11" ry="6" fill="#ff7f6a" opacity="0.45"/>
  <ellipse cx="-14" cy="25" rx="20" ry="15" fill="url(#cream)"/><ellipse cx="14" cy="25" rx="20" ry="15" fill="url(#cream)"/>
  <g id="{id}-eyes">{eye(-23,-7,11,13)}{eye(23,-7,11,13)}</g>
  <path d="M-10,11 Q0,7 10,11 Q6,20 0,21 Q-6,20 -10,11Z" fill="#7a3a2a"/>
  <path d="M0,21 v6 M-10,32 Q-5,37 0,29 Q5,37 10,32" stroke="#7a3a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 </g>'''

def lion_walk(id,x,y,s,male,dim=0):
    fur='url(#lionFur)' if male else 'url(#lioness)'
    tuft = '#b4562a' if male else '#c8823c'
    return f'''<g id="{id}" transform="translate({x},{y}) scale({s})">
 <ellipse cx="0" cy="2" rx="90" ry="12" fill="url(#shadow)"/>
 <g id="{id}-legs-back" fill="#d08a44"><rect x="-58" y="-60" width="22" height="60" rx="11"/><rect x="30" y="-60" width="22" height="60" rx="11"/></g>
 <g id="{id}-tail"><path d="M-62,-62 C-100,-70 -108,-108 -96,-128" fill="none" stroke="#e09a4a" stroke-width="11" stroke-linecap="round"/><ellipse cx="-94" cy="-136" rx="12" ry="15" fill="{tuft}"/></g>
 <g id="{id}-body" filter="url(#form)" fill="{fur}"><ellipse cx="-5" cy="-70" rx="70" ry="38"/>
  <rect x="-44" y="-70" width="24" height="70" rx="12"/><rect x="44" y="-70" width="24" height="72" rx="12"/></g>
 <ellipse cx="-32" cy="-3" rx="16" ry="8" fill="url(#cream)"/><ellipse cx="56" cy="-3" rx="16" ry="8" fill="url(#cream)"/>
 <g transform="translate(62,-112) scale(0.62)">{lion_head(id+'-head',male)}</g>
 {f'<rect x="-120" y="-200" width="260" height="210" fill="#bfe0d0" opacity="{dim}"/>' if False else ''}
</g>'''

def elephant(id,x,y,s,tusks=False):
    return f'''<g id="{id}" transform="translate({x},{y}) scale({s})">
 <ellipse cx="0" cy="2" rx="110" ry="14" fill="url(#shadow)"/>
 <g id="{id}-legs-back" fill="#8a94a8"><rect x="-72" y="-70" width="32" height="70" rx="14"/><rect x="28" y="-70" width="32" height="70" rx="14"/></g>
 <path d="M-92,-110 C-108,-100 -110,-80 -104,-66" fill="none" stroke="#8a94a8" stroke-width="6" stroke-linecap="round"/>
 <g id="{id}-body" filter="url(#form)" fill="url(#eleSkin)"><ellipse cx="-10" cy="-112" rx="90" ry="62"/>
  <rect x="-52" y="-90" width="34" height="90" rx="15"/><rect x="48" y="-90" width="34" height="92" rx="15"/></g>
 <g fill="#d0d8e2"><ellipse cx="-35" cy="-2" rx="16" ry="5"/><ellipse cx="65" cy="-2" rx="16" ry="5"/></g>
 <g id="{id}-head" transform="translate(70,-140)">
  <g filter="url(#form)">
   <ellipse cx="-44" cy="0" rx="36" ry="46" fill="url(#eleEar)"/><ellipse cx="44" cy="0" rx="36" ry="46" fill="url(#eleEar)"/>
  </g>
  <ellipse cx="-44" cy="2" rx="22" ry="30" fill="#f2b4b4" opacity="0.7"/><ellipse cx="44" cy="2" rx="22" ry="30" fill="#f2b4b4" opacity="0.7"/>
  <g filter="url(#form)" fill="url(#eleSkin)"><circle r="44"/>
   <path d="M-16,20 C-18,50 -14,70 4,78 C18,84 30,74 26,62 C20,66 12,66 10,56 C10,44 14,32 16,20Z"/></g>
  {'<path d="M-22,34 C-28,46 -24,54 -18,56 M22,34 C28,46 24,54 18,56" stroke="#fffaf0" stroke-width="7" fill="none" stroke-linecap="round"/>' if tusks else ''}
  <g id="{id}-eyes">{eye(-17,-6,8,10)}{eye(17,-6,8,10)}</g>
  <ellipse cx="-28" cy="16" rx="9" ry="5" fill="#ff8a8a" opacity="0.45"/><ellipse cx="28" cy="16" rx="9" ry="5" fill="#ff8a8a" opacity="0.45"/>
  <path d="M-8,30 Q0,36 8,30" stroke="#5a6070" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.6"/>
 </g>
</g>'''

def rabbit(id,x,y,s):
    return f'''<g id="{id}" transform="translate({x},{y}) scale({s})">
 <ellipse cx="0" cy="3" rx="60" ry="10" fill="url(#shadow)"/>
 <g filter="url(#form)">
  <circle cx="-44" cy="-36" r="14" fill="#fffaf2"/>
  <ellipse cx="-10" cy="-38" rx="42" ry="34" fill="url(#bunny)"/>
  <ellipse cx="-30" cy="-6" rx="22" ry="9" fill="url(#bunny)"/>
  <ellipse cx="16" cy="-116" rx="11" ry="36" transform="rotate(-12 16 -116)" fill="url(#bunny)"/>
  <ellipse cx="44" cy="-118" rx="11" ry="36" transform="rotate(14 44 -118)" fill="url(#bunny)"/>
  <circle cx="30" cy="-76" r="32" fill="url(#bunny)"/>
  <ellipse cx="22" cy="-6" rx="10" ry="7" fill="#f2e6d8"/>
 </g>
 <ellipse cx="16" cy="-118" rx="5" ry="25" transform="rotate(-12 16 -118)" fill="#f2a6a6" opacity="0.85"/>
 <ellipse cx="44" cy="-120" rx="5" ry="25" transform="rotate(14 44 -120)" fill="#f2a6a6" opacity="0.85"/>
 <ellipse cx="30" cy="-60" rx="16" ry="11" fill="#fbf3ea"/>
 <g id="{id}-eyes">{eye(18,-80,6.5,8.5)}{eye(42,-80,6.5,8.5)}</g>
 <ellipse cx="8" cy="-64" rx="6" ry="4" fill="#ff8a8a" opacity="0.45"/><ellipse cx="52" cy="-64" rx="6" ry="4" fill="#ff8a8a" opacity="0.45"/>
 <path d="M26,-67 Q30,-70 34,-67 Q30,-62 26,-67Z" fill="#e47a8a"/>
 <path d="M30,-63 v4 M24,-56 Q27,-53 30,-57 Q33,-53 36,-56" stroke="#8a5a50" stroke-width="1.8" fill="none" stroke-linecap="round"/>
</g>'''

def on_ramp(x, dy=0): return (x, ramp_y(x)+dy)
ex,ey=on_ramp(965); lx,ly=on_ramp(835); rx_,ry_=on_ramp(752)
a('<g id="animals-ramp">'
  + '<g id="pair-elephants">' + elephant('elephant-2',ex+46,ey-38,0.64,False) + elephant('elephant-1',ex-6,ey+2,0.74,True) + '</g>'
  + '<g id="pair-lions">' + lion_walk('lioness',lx+36,ly-34,0.66,False) + lion_walk('lion',lx-4,ly+2,0.74,True) + '</g>'
  + '<g id="pair-rabbits">' + rabbit('rabbit-2',rx_+30,ry_-22,0.58) + rabbit('rabbit-1',rx_-6,ry_+2,0.64) + '</g>'
  + '</g>')
# atmospheric haze over ark + ramp to push it back behind the family
a('<g id="mid-haze"><rect x="0" y="380" width="1920" height="420" fill="url(#haze)" opacity="0.55"/></g>')

a(rays('rays-front',9,0.3,'blur30'))

# foreground hills
a('''<g id="foreground">
 <path d="M0,905 C230,868 480,880 700,935 C790,960 840,1010 860,1080 L0,1080Z" fill="url(#fgL)"/>
 <path d="M0,905 C230,868 480,880 700,935 C790,960 840,1010 860,1080" fill="none" stroke="#d8ec8a" stroke-width="3" opacity="0.5" filter="url(#soft)"/>
 <path d="M1060,1080 C1150,960 1400,930 1920,925 L1920,1080Z" fill="url(#fgR)"/>
 <path d="M1060,1080 C1150,960 1400,930 1920,925" fill="none" stroke="#e4f29a" stroke-width="3" opacity="0.6" filter="url(#soft)"/>
</g>''')

# flowers + grass
fl=['<g id="flowers">']
random.seed(5)
def flower(x,y,s,c):
    petals=''.join(f'<circle cx="{6*math.cos(math.radians(k*72)):.1f}" cy="{6*math.sin(math.radians(k*72)):.1f}" r="4.6" fill="{c}"/>' for k in range(5))
    return f'<g transform="translate({x:.0f},{y:.0f}) scale({s:.2f})"><path d="M0,0 L0,16" stroke="#2f6e45" stroke-width="2"/>{petals}<circle r="3.2" fill="#ffd34d"/></g>'
cols=['#fff6f0','#ffb3c1','#ffd86b','#c9b8ff']
for i in range(16):
    x=random.uniform(860,1300); y=random.uniform(800,900)
    if x<1120 and y<ramp_y(x)+45: continue
    fl.append(flower(x,y,0.55+(y-780)/500,random.choice(cols)))
for i in range(14):
    x=random.uniform(1150,1900); y=random.uniform(1020,1070)
    fl.append(flower(x,y,0.9,random.choice(cols)))
for i in range(8):
    x=random.uniform(30,640); y=random.uniform(790,860)
    fl.append(flower(x,y,0.5,random.choice(cols)))
fl.append('</g>'); a(''.join(fl))

# ---------- PEOPLE ----------
HEAD="M-48,-8 C-48,-44 -26,-60 0,-60 C27,-60 48,-44 48,-8 C48,24 30,52 0,54 C-30,52 -48,24 -48,-8Z"

def heye(p, side, x, y, rx, ry, happy=False, lashes=False, skin='#d39a6c'):
    """human eye: big dark oval with highlights, upper lid line, optional happy lower lid."""
    flick = (f'<path d="M{x+(rx+1 if side=="r" else -rx-1)},{y-ry*0.55:.1f} l{5 if side=="r" else -5},-5" stroke="#2a1a12" stroke-width="2.6" stroke-linecap="round"/>' if lashes else '')
    happyLid = (f'<path d="M{x-rx-3},{y+ry*0.55:.1f} Q{x},{y+ry*0.05:.1f} {x+rx+3},{y+ry*0.55:.1f} L{x+rx+3},{y+ry+4} L{x-rx-3},{y+ry+4}Z" fill="{skin}"/>'
                + f'<path d="M{x-rx-1},{y+ry*0.6:.1f} Q{x},{y+ry*0.1:.1f} {x+rx+1},{y+ry*0.6:.1f}" stroke="#7a4030" stroke-width="1.6" fill="none" opacity="0.55" stroke-linecap="round"/>' if happy else '')
    return f'''<g id="{p}-eye-{side}">
   <ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="url(#eye)"/>
   <circle cx="{x+rx*0.32:.1f}" cy="{y-ry*0.38:.1f}" r="{rx*0.4:.1f}" fill="#fff"/>
   <circle cx="{x-rx*0.38:.1f}" cy="{y+ry*0.36:.1f}" r="{rx*0.17:.1f}" fill="#fff" opacity="0.9"/>
   {happyLid}
   <path d="M{x-rx-1.5},{y-ry*0.25:.1f} Q{x-rx*0.6:.1f},{y-ry-2.5:.1f} {x+rx*0.2:.1f},{y-ry-1.5:.1f} Q{x+rx*0.8:.1f},{y-ry-0.5:.1f} {x+rx+1.5},{y-ry*0.3:.1f}" stroke="#2a1a12" stroke-width="2.8" fill="none" stroke-linecap="round"/>
   {flick}
  </g>'''

def hand_open(id, x, y, rot, skin, s=1):
    # fingers point to -y; palm at origin
    return f'''<g id="{id}" transform="translate({x},{y}) rotate({rot}) scale({s})" filter="url(#formFace)">
   <path d="M-10,6 C-12,-4 -12,-14 -11,-22 C-10,-28 -3,-28 -3,-22 C-2,-29 5,-29 5,-23 C6,-28 13,-27 12,-20 C12,-11 13,-2 12,6 C10,14 4,17 -1,17 C-7,17 -10,13 -10,6Z" fill="{skin}"/>
   <path d="M-8,4 C-15,0 -21,-6 -19,-10 C-17,-14 -12,-10 -7,-5Z" fill="{skin}"/>
   <path d="M-3,-21 v9 M5,-22 v9" stroke="#8a5030" stroke-width="1.3" opacity="0.4" stroke-linecap="round"/>
  </g>'''

def hand_fist(id, x, y, rot, skin, s=1):
    return f'''<g id="{id}" transform="translate({x},{y}) rotate({rot}) scale({s})" filter="url(#formFace)">
   <rect x="-13" y="-12" width="26" height="24" rx="11" fill="{skin}"/>
   <path d="M-6,-10 v8 M1,-11 v9 M8,-10 v8" stroke="#8a5030" stroke-width="1.4" opacity="0.45" stroke-linecap="round"/>
   <ellipse cx="-11" cy="2" rx="5" ry="8" fill="{skin}"/>
  </g>'''

def fold(d, w=3, op=0.22, col='#3a1a10'):
    return f'<path d="{d}" stroke="{col}" stroke-width="{w}" fill="none" opacity="{op}" stroke-linecap="round" filter="url(#soft)"/>'
def shine(d, w=3, op=0.35):
    return f'<path d="{d}" stroke="#fff4d0" stroke-width="{w}" fill="none" opacity="{op}" stroke-linecap="round" filter="url(#soft)"/>'

# ---- NOAH ----
EDGE='stroke="#3a1a10" stroke-opacity="0.18" stroke-width="1.5"'
def noah(x,y,s):
    p='noah'; skin='url(#skinN)'; flat='#d8a072'; dx=-5; HY=-382
    stripes=''.join(f'<rect x="{x0}" y="-340" width="7" height="280" fill="#5c3820" opacity="0.55"/>' for x0 in (-92,-80,-48,40,72,84))
    return f'''<g id="{p}" transform="translate({x},{y}) scale({s})">
 <ellipse id="{p}-shadow" cx="10" cy="0" rx="120" ry="16" fill="url(#shadow)"/>
 <g id="{p}-headcloth-back" transform="translate(0,{HY})" filter="url(#form)">
  <path d="M-58,-30 C-66,20 -78,60 -96,96 C-60,112 60,112 96,96 C78,60 66,20 58,-30 C50,-78 -50,-78 -58,-30Z" fill="url(#woolCloth)"/>
 </g>
 <g id="{p}-staff"><path d="M104,-2 L104,-468 C104,-500 76,-506 66,-486 C60,-472 72,-462 80,-470" fill="none" stroke="url(#staff)" stroke-width="10" stroke-linecap="round" filter="url(#form)"/></g>
 <g id="{p}-feet">
  <ellipse cx="-34" cy="-8" rx="22" ry="9" fill="url(#sandal)"/><ellipse cx="-36" cy="-12" rx="16" ry="7" fill="{skin}"/>
  <ellipse cx="30" cy="-8" rx="22" ry="9" fill="url(#sandal)"/><ellipse cx="28" cy="-12" rx="16" ry="7" fill="{skin}"/>
  <path d="M-48,-12 h26 M16,-12 h26" stroke="#6a4024" stroke-width="3"/>
 </g>
 <g id="{p}-torso">
  <g filter="url(#form)"><path d="M-62,-318 C-72,-240 -82,-120 -88,-18 Q0,-4 88,-18 C82,-120 72,-240 62,-318 Q0,-336 -62,-318Z" fill="url(#woolCloth)"/></g>
  {fold("M-20,-200 C-24,-140 -30,-80 -34,-24")}{fold("M24,-200 C26,-140 30,-80 34,-24")}{fold("M2,-190 C2,-120 4,-60 2,-14",2.5,0.15)}
  <g id="{p}-sash"><path d="M-62,-228 Q0,-212 62,-228 L64,-206 Q0,-190 -64,-206Z" fill="url(#madder)"/>
   <path d="M-20,-210 C-24,-180 -28,-150 -26,-130 L-14,-128 C-14,-150 -10,-180 -8,-208Z" fill="url(#madder)"/>
   <path d="M-62,-218 Q0,-202 62,-218" stroke="#ffd98a" stroke-width="2" fill="none" opacity="0.8"/></g>
  <g id="{p}-mantle">
   <defs><clipPath id="{p}-mantleClip"><path d="M-64,-326 C-88,-250 -100,-160 -106,-60 Q-74,-48 -40,-60 C-36,-170 -32,-260 -24,-330Z M64,-326 C88,-250 100,-160 106,-60 Q74,-48 40,-60 C36,-170 32,-260 24,-330Z"/></clipPath></defs>
   <g filter="url(#form)"><path d="M-64,-326 C-88,-250 -100,-160 -106,-60 Q-74,-48 -40,-60 C-36,-170 -32,-260 -24,-330Z M64,-326 C88,-250 100,-160 106,-60 Q74,-48 40,-60 C36,-170 32,-260 24,-330Z" fill="url(#mantleBrown)"/></g>
   <g clip-path="url(#{p}-mantleClip)">{stripes}<rect x="-110" y="-70" width="220" height="14" fill="#ffd98a" opacity="0.35"/></g>
   {fold("M-74,-270 C-84,-200 -90,-140 -92,-80",3,0.25)}{fold("M74,-270 C84,-200 90,-140 92,-80",3,0.25)}
  </g>
 </g>
 <g id="{p}-arm-right">
  <g filter="url(#form)"><path d="M50,-322 C82,-304 94,-270 98,-240 L124,-242 C120,-280 100,-322 64,-336Z" fill="url(#mantleBrown)"/>
   <path d="M92,-252 C96,-240 118,-236 128,-244 L124,-226 C112,-218 94,-222 88,-236Z" fill="url(#woolCloth)"/></g>
  {hand_fist(p+'-hand-right',105,-232,0,skin,1.1)}
 </g>
 <g id="{p}-arm-left">
  <g filter="url(#form)"><path d="M-52,-320 C-84,-306 -100,-270 -110,-236 L-84,-226 C-78,-252 -66,-276 -44,-290Z" fill="url(#mantleBrown)"/>
   <path d="M-112,-240 C-122,-228 -124,-214 -116,-206 L-88,-214 C-90,-222 -86,-228 -82,-232Z" fill="url(#woolCloth)"/></g>
  {hand_open(p+'-hand-left',-108,-198,-130,skin,1.15)}
 </g>
 <g id="{p}-head" transform="translate(0,{HY}) rotate(-3 0 60)">
  <g id="{p}-face" filter="url(#formFace)"><path d="{HEAD}" fill="{skin}"/><ellipse cx="46" cy="0" rx="9" ry="13" fill="{skin}"/></g>
  <ellipse cx="{-30+dx}" cy="16" rx="11" ry="6.5" fill="#ff7f6a" opacity="0.4"/><ellipse cx="{28+dx}" cy="16" rx="11" ry="6.5" fill="#ff7f6a" opacity="0.4"/>
  <g id="{p}-wrinkles" stroke="#8a5030" stroke-width="1.5" fill="none" opacity="0.4" stroke-linecap="round">
   <path d="M{-34+dx},-2 l-6,-3 M{-34+dx},3 l-6,2 M{34+dx},-2 l6,-3 M{34+dx},3 l6,2"/>
  </g>
  <g id="{p}-eyes">{heye(p,'l',-18+dx,-2,7.5,9.5,happy=True,skin=flat)}{heye(p,'r',18+dx,-2,7.5,9.5,happy=True,skin=flat)}</g>
  <g id="{p}-brows" fill="url(#beard)" filter="url(#formFace)">
   <path d="M{-34+dx},-14 C{-30+dx},-26 {-12+dx},-28 {-5+dx},-20 C{-14+dx},-20 {-24+dx},-16 {-34+dx},-8Z"/>
   <path d="M{34+dx},-14 C{30+dx},-26 {12+dx},-28 {5+dx},-20 C{14+dx},-20 {24+dx},-16 {34+dx},-8Z"/>
  </g>
  <g id="{p}-nose"><path d="M{-4+dx},8 Q{-10+dx},19 {-2+dx},21 Q{4+dx},21 {5+dx},17" fill="none" stroke="#9a5a3a" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/><circle cx="{-2+dx}" cy="10" r="2.4" fill="#fff" opacity="0.5"/></g>
  <g id="{p}-beard">
   <g filter="url(#form)"><path d="M-47,-10 C-54,30 -52,72 -36,104 C-26,124 -12,138 0,146 C12,138 26,124 36,104 C52,72 54,30 47,-10 C42,16 32,28 18,32 C8,24 -8,24 -18,32 C-32,28 -42,16 -47,-10Z" fill="url(#beard)" transform="translate({dx},0)"/></g>
   <g stroke="#b8afa2" stroke-width="2" fill="none" opacity="0.55" stroke-linecap="round" transform="translate({dx},0)">
    <path d="M-32,50 C-30,74 -24,96 -14,114"/><path d="M-13,60 C-11,86 -6,108 -1,130"/><path d="M14,60 C14,86 10,108 6,126"/><path d="M33,48 C31,74 25,96 16,112"/>
   </g>
   <g id="{p}-mouth"><path d="M{-9+dx},39 Q{0+dx},48 {9+dx},39 Q{0+dx},43 {-9+dx},39Z" fill="#a8463a"/></g>
   <path d="M{0+dx},22 C{-12+dx},18 {-28+dx},22 {-33+dx},37 C{-22+dx},32 {-10+dx},36 {0+dx},31 C{10+dx},36 {22+dx},32 {33+dx},37 C{28+dx},22 {12+dx},18 {0+dx},22Z" fill="url(#beard)" filter="url(#formFace)"/>
  </g>
  <g id="{p}-headcloth" filter="url(#form)">
   <path d="M-56,-14 C-60,-64 -32,-86 0,-86 C32,-86 60,-64 56,-14 C44,-30 22,-38 0,-38 C-22,-38 -44,-30 -56,-14Z" fill="url(#woolCloth)"/>
   <path d="M-56,-14 C-64,22 -70,52 -86,82 C-74,92 -60,90 -52,84 C-48,50 -46,20 -44,-10Z" fill="url(#woolCloth)"/>
   <path d="M56,-14 C64,22 70,52 86,82 C74,92 60,90 52,84 C48,50 46,20 44,-10Z" fill="url(#woolCloth)"/>
  </g>
  <g id="{p}-headcloth-stripes" stroke="#8a5a32" stroke-width="3" fill="none" opacity="0.55" stroke-linecap="round">
   <path d="M-52,-4 C-56,26 -60,52 -72,78 M-47,-2 C-50,26 -54,52 -64,80"/><path d="M52,-4 C56,26 60,52 72,78 M47,-2 C50,26 54,52 64,80"/></g>
  <path d="M-55,-30 C-36,-48 36,-48 55,-30" stroke="#7a3a24" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M-52,-33 C-34,-50 34,-50 52,-33" stroke="#e0905c" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.8"/>
 </g>
</g>'''

# ---- WIFE ----
def wife(x,y,s):
    p='wife'; skin='url(#skinW)'; dx=-6; HY=-344
    return f'''<g id="{p}" transform="translate({x},{y}) scale({s})">
 <ellipse id="{p}-shadow" cx="0" cy="0" rx="105" ry="14" fill="url(#shadow)"/>
 <g id="{p}-scarf-back" transform="translate(0,{HY})" filter="url(#form)">
  <path d="M-58,-24 C-70,30 -84,80 -100,150 C-100,240 -100,300 -96,320 Q0,334 96,320 C100,300 100,240 100,150 C84,80 70,30 60,-24 C55,-76 -55,-76 -58,-24Z" fill="url(#indigo)"/>
 </g>
 <g id="{p}-feet">
  <ellipse cx="-24" cy="-7" rx="18" ry="8" fill="url(#sandal)"/><ellipse cx="-26" cy="-10" rx="13" ry="6" fill="{skin}"/>
  <ellipse cx="22" cy="-7" rx="18" ry="8" fill="url(#sandal)"/><ellipse cx="20" cy="-10" rx="13" ry="6" fill="{skin}"/>
 </g>
 <g id="{p}-torso">
  <g filter="url(#form)"><path d="M-50,-284 C-64,-200 -74,-100 -80,-16 Q0,-4 80,-16 C74,-100 64,-200 50,-284 Q0,-298 -50,-284Z" fill="url(#madder)"/></g>
  <g stroke="#ffd98a" stroke-width="3" fill="none" opacity="0.85"><path d="M-79,-26 Q0,-12 79,-26"/><path d="M-78,-36 Q0,-22 78,-36" stroke-dasharray="4 6"/></g>
  {fold("M-16,-130 C-20,-100 -26,-60 -30,-24",3,0.25)}{fold("M20,-130 C22,-100 26,-60 30,-24",3,0.25)}
  <g id="{p}-sash"><path d="M-54,-206 Q0,-192 54,-206 L55,-188 Q0,-174 -55,-188Z" fill="url(#ochre)"/></g>
 </g>
 <g id="{p}-arms">
  <g filter="url(#form)">
   <path d="M-56,-276 C-80,-250 -84,-206 -70,-176 L-44,-178 C-54,-206 -52,-236 -40,-256Z" fill="url(#madder)" {EDGE}/>
   <path d="M54,-276 C78,-250 80,-206 66,-176 L40,-178 C50,-206 48,-236 38,-256Z" fill="url(#madder)" {EDGE}/>
  </g>
  <path d="M-72,-184 L-44,-184 M68,-184 L40,-184" stroke="#ffd98a" stroke-width="3" opacity="0.8"/>
 </g>
 <g id="{p}-basket">
  <g filter="url(#form)"><path d="M-62,-200 L62,-200 C58,-160 40,-140 0,-138 C-40,-140 -58,-160 -62,-200Z" fill="url(#basket)"/></g>
  <g stroke="#8a5a28" stroke-width="2" opacity="0.5" fill="none"><path d="M-58,-186 Q0,-176 58,-186"/><path d="M-50,-168 Q0,-158 50,-168"/><path d="M-30,-198 v54 M0,-198 v58 M30,-198 v54"/></g>
  <g id="{p}-fruit">
   <circle cx="-30" cy="-212" r="16" fill="url(#pome)"/><path d="M-30,-228 l-3,-5 h6Z" fill="#8a1e22"/>
   <circle cx="6" cy="-218" r="14" fill="url(#fig)"/>
   <g fill="url(#grape)"><circle cx="34" cy="-210" r="8"/><circle cx="44" cy="-206" r="8"/><circle cx="38" cy="-198" r="8"/><circle cx="28" cy="-200" r="7"/></g>
   <circle cx="-8" cy="-204" r="14" fill="url(#pome)"/>
   <g fill="#fff" opacity="0.7"><circle cx="-35" cy="-217" r="4"/><circle cx="2" cy="-223" r="3.5"/><circle cx="-12" cy="-209" r="3.5"/></g>
  </g>
  <path d="M-62,-200 L62,-200" stroke="#f6d690" stroke-width="6" stroke-linecap="round"/>
 </g>
 {hand_fist(p+'-hand-left',-60,-194,0,skin,1.0)}
 {hand_fist(p+'-hand-right',58,-194,0,skin,1.0)}
 <g id="{p}-head" transform="translate(0,{HY}) rotate(4 0 50)">
  <g id="{p}-face" filter="url(#formFace)"><path d="{HEAD}" fill="{skin}"/></g>
  <g id="{p}-hair"><path d="M-47,-4 C-48,-40 -24,-56 -2,-56 C22,-56 48,-42 47,-4 C42,-22 30,-34 12,-40 C8,-36 4,-36 -2,-42 C-20,-38 -40,-24 -47,-4Z" fill="url(#hairDark)"/>
   <path d="M-47,-4 C-52,10 -46,20 -50,32 C-46,30 -42,22 -43,12 C-44,4 -42,0 -42,-6Z M47,-4 C52,10 46,20 50,32 C46,30 42,22 43,12 C44,4 42,0 42,-6Z" fill="url(#hairDark)"/>
   <path d="M-30,-44 C-20,-50 -10,-50 -4,-46" stroke="#8a6a52" stroke-width="2" fill="none" opacity="0.6" stroke-linecap="round"/></g>
  <ellipse cx="{-30+dx}" cy="16" rx="11" ry="6.5" fill="#ff7f6a" opacity="0.45"/><ellipse cx="{28+dx}" cy="16" rx="11" ry="6.5" fill="#ff7f6a" opacity="0.45"/>
  <g id="{p}-eyes">{heye(p,'l',-18+dx,0,8,10.5,lashes=True)}{heye(p,'r',18+dx,0,8,10.5,lashes=True)}</g>
  <g id="{p}-brows" stroke="#3a2418" stroke-width="3.2" fill="none" stroke-linecap="round"><path d="M{-28+dx},-17 Q{-19+dx},-23 {-9+dx},-18"/><path d="M{28+dx},-17 Q{19+dx},-23 {9+dx},-18"/></g>
  <g id="{p}-nose"><path d="M{-3+dx},10 Q{-7+dx},18 {-1+dx},19" fill="none" stroke="#a5603e" stroke-width="2" stroke-linecap="round" opacity="0.6"/></g>
  <g id="{p}-mouth"><path d="M{-9+dx},29 Q{0+dx},38 {9+dx},29 Q{0+dx},33 {-9+dx},29Z" fill="#b8483c"/></g>
  <g id="{p}-scarf" filter="url(#form)">
   <path d="M-58,4 C-62,-60 -32,-82 0,-82 C32,-82 62,-60 58,4 C56,-30 40,-56 0,-58 C-40,-56 -56,-30 -58,4Z" fill="url(#indigo)"/>
   <path d="M-60,4 C-62,40 -66,70 -80,100 C-70,110 -56,110 -46,104 C-44,70 -44,36 -46,0Z" fill="url(#indigo)"/>
   <path d="M60,4 C64,40 72,80 70,140 C68,180 58,200 46,206 L30,196 C42,170 46,120 42,60 C42,40 44,20 46,0Z" fill="url(#indigo)"/>
  </g>
  <path d="M-58,0 C-56,-32 -38,-56 0,-58 C38,-56 56,-32 58,0" stroke="#ffd98a" stroke-width="3" fill="none" opacity="0.85"/>
  <path d="M46,4 C46,60 44,140 34,198" stroke="#ffd98a" stroke-width="2.5" fill="none" opacity="0.7"/>
 </g>
</g>'''

# ---- JAPHETH (with lamb) ----
def lamb_held(id):
    woolc=''.join(f'<circle cx="{46*math.cos(math.radians(k*30)):.1f}" cy="{28*math.sin(math.radians(k*30)):.1f}" r="{16 if k%2 else 14}"/>' for k in range(12))
    return f'''<g id="{id}">
  <g id="{id}-legs" fill="#3f302f"><rect x="20" y="10" width="11" height="30" rx="5" transform="rotate(-20 25 10)"/><rect x="34" y="6" width="11" height="28" rx="5" transform="rotate(-30 39 6)"/></g>
  <g id="{id}-body" filter="url(#form)" fill="url(#wool)"><ellipse rx="48" ry="30"/>{woolc}</g>
  <g id="{id}-head" transform="translate(-50,-22) rotate(-8)">
   <g filter="url(#form)">
    <ellipse cx="-24" cy="-12" rx="15" ry="7" transform="rotate(-20 -24 -12)" fill="url(#lambFace)"/>
    <ellipse cx="24" cy="-12" rx="15" ry="7" transform="rotate(20 24 -12)" fill="url(#lambFace)"/>
    <ellipse cx="0" cy="0" rx="24" ry="27" fill="url(#lambFace)"/>
   </g>
   <ellipse cx="-24" cy="-12" rx="9" ry="3.5" transform="rotate(-20 -24 -12)" fill="#f2a6a6"/><ellipse cx="24" cy="-12" rx="9" ry="3.5" transform="rotate(20 24 -12)" fill="#f2a6a6"/>
   <g fill="url(#wool)" filter="url(#form)"><circle cx="0" cy="-24" r="11"/><circle cx="-11" cy="-21" r="8"/><circle cx="11" cy="-21" r="8"/></g>
   <g id="{id}-eyes">{eye(-9,0,5,6.5)}{eye(9,0,5,6.5)}</g>
   <ellipse cx="-15" cy="11" rx="5" ry="3" fill="#ff8a8a" opacity="0.5"/><ellipse cx="15" cy="11" rx="5" ry="3" fill="#ff8a8a" opacity="0.5"/>
   <path d="M-3,13 Q0,11 3,13 Q0,16 -3,13Z" fill="#b87a6a"/>
   <path d="M-4,19 Q-2,21 0,18 Q2,21 4,19" stroke="#8a5a50" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  </g>
 </g>'''

def japheth(x,y,s):
    p='japheth'; skin='url(#skinJ)'; dx=-6
    curls=''.join(f'<circle cx="{cx}" cy="{cy}" r="{r}"/>' for cx,cy,r in
        [(-44,-26,15),(-38,-46,17),(-20,-60,18),(2,-64,19),(24,-60,18),(40,-46,17),(47,-26,14),(-50,-8,11),(50,-8,11),(-8,-70,13),(14,-72,12)])
    return f'''<g id="{p}" transform="translate({x},{y}) scale({s})">
 <ellipse id="{p}-shadow" cx="0" cy="0" rx="110" ry="15" fill="url(#shadow)"/>
 <g id="{p}-legs">
  <rect x="-36" y="-110" width="24" height="104" rx="11" fill="{skin}" filter="url(#formFace)"/>
  <rect x="12" y="-110" width="24" height="104" rx="11" fill="{skin}" filter="url(#formFace)"/>
  <ellipse cx="-26" cy="-7" rx="21" ry="9" fill="url(#sandal)"/><ellipse cx="-28" cy="-11" rx="14" ry="6" fill="{skin}"/>
  <ellipse cx="24" cy="-7" rx="21" ry="9" fill="url(#sandal)"/><ellipse cx="22" cy="-11" rx="14" ry="6" fill="{skin}"/>
  <g stroke="#6a4024" stroke-width="3" fill="none"><path d="M-38,-30 l24,-8 M-38,-46 l24,-8 M12,-30 l24,-8 M12,-46 l24,-8"/></g>
 </g>
 <g id="{p}-torso">
  <g filter="url(#form)"><path d="M-64,-360 C-74,-290 -80,-200 -82,-98 Q0,-84 82,-98 C80,-200 74,-290 64,-360 C50,-376 20,-380 0,-380 C-20,-380 -50,-376 -64,-360Z" fill="url(#ochre)"/></g>
  {fold("M-24,-230 C-28,-180 -32,-140 -34,-104",3,0.25)}{fold("M22,-230 C26,-180 30,-140 32,-104",3,0.25)}
  <g stroke="#7a2420" stroke-width="3" fill="none" opacity="0.7"><path d="M-81,-106 Q0,-92 81,-106"/></g>
  <g id="{p}-sash"><path d="M-64,-244 Q0,-228 64,-244 L66,-220 Q0,-204 -66,-220Z" fill="url(#madder)"/>
   <path d="M34,-224 C40,-194 46,-170 44,-150 L32,-150 C32,-170 26,-196 22,-222Z" fill="url(#madder)"/></g>
  <path d="M-18,-372 L0,-342 L18,-372" fill="none" stroke="#9a6428" stroke-width="3" opacity="0.6"/>
 </g>
 <g id="{p}-arm-upper">
  <g filter="url(#form)">
   <path d="M-62,-364 C-88,-344 -94,-300 -84,-266 L-58,-264 C-60,-300 -54,-330 -40,-352Z" fill="url(#ochre)" {EDGE}/>
   <path d="M62,-364 C88,-344 96,-300 88,-262 L62,-262 C64,-300 58,-330 42,-352Z" fill="url(#ochre)" {EDGE}/>
  </g>
 </g>
 <g id="{p}-neck"><path d="M-18,-394 L18,-394 L19,-364 Q0,-356 -19,-364Z" fill="{skin}" filter="url(#formFace)"/><path d="M-17,-386 Q0,-378 17,-386" stroke="#7a4228" stroke-width="3" opacity="0.3" fill="none"/></g>
 <g id="{p}-lamb" transform="translate(-6,-296)">{lamb_held('lamb')}</g>
 <g id="{p}-arm-fore">
  <g filter="url(#form)">
   <path d="M-82,-276 C-80,-250 -60,-240 -30,-242 L-26,-262 C-50,-262 -62,-268 -60,-282Z" fill="{skin}"/>
   <path d="M86,-270 C88,-250 70,-238 46,-240 L44,-260 C60,-260 64,-266 64,-276Z" fill="{skin}"/>
  </g>
  {hand_open(p+'-hand-left',-24,-254,80,skin,1.05)}
  {hand_open(p+'-hand-right',34,-262,-60,skin,1.05)}
 </g>
 <g id="{p}-head" transform="translate(0,-430) rotate(-6 0 50)">
  <g id="{p}-hair-back" fill="url(#hairDark)"><path d="M-50,-20 C-54,4 -52,18 -46,26 Q0,10 46,26 C52,18 54,4 50,-20Z"/></g>
  <g id="{p}-face" filter="url(#formFace)"><path d="{HEAD}" fill="{skin}"/><ellipse cx="47" cy="2" rx="9" ry="13" fill="{skin}"/><ellipse cx="-47" cy="2" rx="7" ry="12" fill="{skin}"/></g>
  <g id="{p}-beard"><path d="M-47,-4 C-46,30 -30,58 0,62 C30,58 46,30 47,-4 C44,20 34,34 20,40 C10,34 -10,34 -20,40 C-34,34 -44,20 -47,-4Z" fill="url(#hairDark)" opacity="0.92" transform="translate({dx/2},0)"/></g>
  <ellipse cx="{-30+dx}" cy="14" rx="10" ry="6" fill="#ff7060" opacity="0.4"/><ellipse cx="{28+dx}" cy="14" rx="10" ry="6" fill="#ff7060" opacity="0.4"/>
  <g id="{p}-eyes">{heye(p,'l',-18+dx,-2,8,10.5)}{heye(p,'r',18+dx,-2,8,10.5)}</g>
  <g id="{p}-brows" stroke="#2a1a12" stroke-width="4.5" fill="none" stroke-linecap="round"><path d="M{-29+dx},-20 Q{-19+dx},-28 {-8+dx},-22"/><path d="M{29+dx},-20 Q{19+dx},-28 {8+dx},-22"/></g>
  <g id="{p}-nose"><path d="M{-3+dx},8 Q{-8+dx},17 {-1+dx},19" fill="none" stroke="#7a4228" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/></g>
  <g id="{p}-mouth"><path d="M{-11+dx},24 Q{0+dx},26 {11+dx},24 Q{8+dx},36 {0+dx},37 Q{-8+dx},36 {-11+dx},24Z" fill="#6a2620"/><path d="M{-8+dx},25 Q{0+dx},27 {8+dx},25 L{7+dx},28 Q{0+dx},29.5 {-7+dx},28Z" fill="#fff"/><ellipse cx="{0+dx}" cy="33" rx="5" ry="2.5" fill="#e07060"/></g>
  <g id="{p}-hair" fill="url(#hairDark)" filter="url(#formFace)">{curls}</g>
  <g id="{p}-headband"><path d="M-50,-30 C-30,-46 30,-46 50,-30 L50,-20 C30,-36 -30,-36 -50,-20Z" fill="url(#madder)"/>
   <path d="M50,-26 C60,-20 66,-6 64,10 M52,-24 C64,-24 72,-14 74,0" stroke="#b8402f" stroke-width="6" fill="none" stroke-linecap="round"/></g>
 </g>
</g>'''

a('<g id="people">'
  + '<ellipse id="people-backglow" cx="1600" cy="700" rx="420" ry="300" fill="url(#backGlow)" opacity="0.5"/>'
  + japheth(1375,1000,0.98)
  + wife(1800,995,0.98)
  + noah(1600,1030,1.02)
  + '</g>')

gr=['<g id="grass">']
random.seed(8)
def tuft(x,y,s,c):
    return f'<path transform="translate({x:.0f},{y:.0f}) scale({s:.2f})" d="M-10,0 C-12,-14 -16,-22 -20,-28 C-10,-20 -6,-12 -4,0 C-3,-16 0,-30 2,-38 C4,-26 5,-14 5,0 C8,-12 13,-20 20,-26 C14,-16 11,-8 10,0Z" fill="{c}"/>'
for i in range(14):
    x=random.uniform(1100,1900); y=random.uniform(1040,1080)
    gr.append(tuft(x,y,1.1,random.choice(['#3f8a4e','#5aa65a','#2f7448'])))
for i in range(10):
    x=random.uniform(20,840); y=random.uniform(940,1070)
    gr.append(tuft(x,y,0.9+(y-900)/250,random.choice(['#2d6a46','#3a7c4c'])))
gr.append('</g>'); a(''.join(gr))

a('''<g id="light-overlay" style="mix-blend-mode:screen"><ellipse cx="900" cy="640" rx="560" ry="140" fill="#ffd98a" opacity="0.3" filter="url(#blur60)"/></g>''')
a('''<g id="vignette"><rect width="1920" height="1080" fill="url(#vignette)"/></g>''')

body='\n'.join(O)
def page(vb, w, h, title):
    return f'''<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>{title}</title>
<style>html,body{{margin:0;padding:0;background:#000;overflow:hidden}} svg{{display:block}}</style></head>
<body>
<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb}">
{defs}
{body}
</svg>
</body></html>'''
open('/Users/chinoyoung/Code/creator/pips-bible-stories/design/style-frames/b-luminous-storybook-people.html','w').write(page('0 0 1920 1080',1920,1080,"Noah's Ark - Luminous Storybook (people)"))
# zoom check page (scratch dir only)
open(''+os.environ.get('SCRATCH','/tmp/pips-design-scratch')+'/b-people-zoom.html','w').write(page(sys.argv[1] if len(sys.argv)>1 else '1250 470 640 360',1920,1080,'zoom'))
print('ok')
