import math, random
random.seed(7)
SUN=(1180,215)
O=[]
def a(s): O.append(s)

# ---------- defs ----------
defs = f'''
<defs>
 <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#0e3a52"/>
  <stop offset="0.33" stop-color="#26707f"/>
  <stop offset="0.6" stop-color="#6cb9b2"/>
  <stop offset="0.82" stop-color="#f3dfa4"/>
  <stop offset="1" stop-color="#ffd58c"/>
 </linearGradient>
 <radialGradient id="sunWash" cx="{SUN[0]}" cy="{SUN[1]}" r="1150" gradientUnits="userSpaceOnUse">
  <stop offset="0" stop-color="#fff3c8" stop-opacity="0.95"/>
  <stop offset="0.18" stop-color="#ffd98a" stop-opacity="0.65"/>
  <stop offset="0.45" stop-color="#f6b96a" stop-opacity="0.22"/>
  <stop offset="1" stop-color="#f6b96a" stop-opacity="0"/>
 </radialGradient>
 <radialGradient id="rayFade" cx="{SUN[0]}" cy="{SUN[1]}" r="1250" gradientUnits="userSpaceOnUse">
  <stop offset="0" stop-color="#fff6d6" stop-opacity="0.75"/>
  <stop offset="0.35" stop-color="#ffe6a6" stop-opacity="0.32"/>
  <stop offset="0.75" stop-color="#ffe0a0" stop-opacity="0.08"/>
  <stop offset="1" stop-color="#ffe0a0" stop-opacity="0"/>
 </radialGradient>
 <radialGradient id="sunCore" cx="0.42" cy="0.4" r="0.6">
  <stop offset="0" stop-color="#ffffff"/>
  <stop offset="0.6" stop-color="#fff8dc"/>
  <stop offset="1" stop-color="#ffe9a8"/>
 </radialGradient>
 <linearGradient id="cloud" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#fffdf6"/>
  <stop offset="0.5" stop-color="#ffe6b8"/>
  <stop offset="1" stop-color="#f2b98e"/>
 </linearGradient>
 <linearGradient id="far" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#98c8cc"/>
  <stop offset="1" stop-color="#6aa5b2"/>
 </linearGradient>
 <linearGradient id="far2" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#86c3ae"/>
  <stop offset="1" stop-color="#4f9a92"/>
 </linearGradient>
 <linearGradient id="mid" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#a2cf74"/>
  <stop offset="0.45" stop-color="#5aa276"/>
  <stop offset="1" stop-color="#2f7a6c"/>
 </linearGradient>
 <linearGradient id="near" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#bcd96c"/>
  <stop offset="0.2" stop-color="#7fb95a"/>
  <stop offset="0.6" stop-color="#3f8f58"/>
  <stop offset="1" stop-color="#21604c"/>
 </linearGradient>
 <linearGradient id="fgL" x1="0" y1="0" x2="0.3" y2="1">
  <stop offset="0" stop-color="#3f8a57"/>
  <stop offset="1" stop-color="#173f3c"/>
 </linearGradient>
 <linearGradient id="fgR" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#4a9658"/>
  <stop offset="1" stop-color="#1a4a40"/>
 </linearGradient>
 <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#f4f2d0"/>
  <stop offset="0.25" stop-color="#a8e0d8"/>
  <stop offset="0.65" stop-color="#5cbcc6"/>
  <stop offset="1" stop-color="#2f93ad"/>
 </linearGradient>
 <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#fff0cc" stop-opacity="0"/>
  <stop offset="0.5" stop-color="#fff0cc" stop-opacity="0.3"/>
  <stop offset="1" stop-color="#fff0cc" stop-opacity="0"/>
 </linearGradient>
 <linearGradient id="trunk" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#c08a58"/>
  <stop offset="0.45" stop-color="#8a5a38"/>
  <stop offset="1" stop-color="#4e3022"/>
 </linearGradient>
 <radialGradient id="leaf" cx="1470" cy="330" r="430" gradientUnits="userSpaceOnUse">
  <stop offset="0" stop-color="#d8ec86"/>
  <stop offset="0.3" stop-color="#8fc663"/>
  <stop offset="0.65" stop-color="#3f9064"/>
  <stop offset="1" stop-color="#1f5d55"/>
 </radialGradient>
 <radialGradient id="clump" cx="0.36" cy="0.32" r="0.62">
  <stop offset="0" stop-color="#eaf59c" stop-opacity="0.6"/>
  <stop offset="0.55" stop-color="#b6dc72" stop-opacity="0.18"/>
  <stop offset="1" stop-color="#b6dc72" stop-opacity="0"/>
 </radialGradient>
 <radialGradient id="leafBack" cx="1500" cy="380" r="420" gradientUnits="userSpaceOnUse">
  <stop offset="0" stop-color="#5fa46a"/>
  <stop offset="1" stop-color="#1a4f4b"/>
 </radialGradient>
 <radialGradient id="fruit" cx="0.35" cy="0.3" r="0.75">
  <stop offset="0" stop-color="#ffe08a"/>
  <stop offset="0.35" stop-color="#ffa04a"/>
  <stop offset="1" stop-color="#d9442e"/>
 </radialGradient>
 <radialGradient id="lionFurU" cx="-45" cy="-120" r="190" gradientUnits="userSpaceOnUse">
  <stop offset="0" stop-color="#ffe3a0"/>
  <stop offset="0.5" stop-color="#f5b55a"/>
  <stop offset="1" stop-color="#c8742f"/>
 </radialGradient>
 <radialGradient id="lionFur" cx="0.35" cy="0.3" r="0.8">
  <stop offset="0" stop-color="#ffe3a0"/>
  <stop offset="0.45" stop-color="#f5b55a"/>
  <stop offset="1" stop-color="#cf7d34"/>
 </radialGradient>
 <radialGradient id="mane" cx="0.35" cy="0.3" r="0.8">
  <stop offset="0" stop-color="#e98a3c"/>
  <stop offset="0.6" stop-color="#c2602a"/>
  <stop offset="1" stop-color="#8e3f22"/>
 </radialGradient>
 <radialGradient id="cream" cx="0.4" cy="0.3" r="0.8">
  <stop offset="0" stop-color="#fffaf0"/>
  <stop offset="1" stop-color="#f2d6a8"/>
 </radialGradient>
 <radialGradient id="wool" cx="-60" cy="-150" r="190" gradientUnits="userSpaceOnUse">
  <stop offset="0" stop-color="#ffffff"/>
  <stop offset="0.45" stop-color="#fbf3e2"/>
  <stop offset="1" stop-color="#c9c3b2"/>
 </radialGradient>
 <radialGradient id="lambFace" cx="0.4" cy="0.3" r="0.8">
  <stop offset="0" stop-color="#fbeedd"/>
  <stop offset="1" stop-color="#d9b896"/>
 </radialGradient>
 <radialGradient id="bunny" cx="0.35" cy="0.3" r="0.85">
  <stop offset="0" stop-color="#f8eee2"/>
  <stop offset="0.5" stop-color="#d9c2ad"/>
  <stop offset="1" stop-color="#a5876f"/>
 </radialGradient>
 <radialGradient id="eye" cx="0.5" cy="0.6" r="0.6">
  <stop offset="0" stop-color="#5a3a26"/>
  <stop offset="1" stop-color="#1e120c"/>
 </radialGradient>
 <radialGradient id="bird" cx="0.35" cy="0.3" r="0.8">
  <stop offset="0" stop-color="#ffffff"/>
  <stop offset="1" stop-color="#ffc98a"/>
 </radialGradient>
 <radialGradient id="vignette" cx="960" cy="560" r="1150" gradientUnits="userSpaceOnUse">
  <stop offset="0.55" stop-color="#0b2a33" stop-opacity="0"/>
  <stop offset="1" stop-color="#0b2a33" stop-opacity="0.45"/>
 </radialGradient>
 <radialGradient id="shadow" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#173f3c" stop-opacity="0.55"/>
  <stop offset="1" stop-color="#173f3c" stop-opacity="0"/>
 </radialGradient>
 <filter id="blur4" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>
 <filter id="blur10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
 <filter id="blur30" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="30"/></filter>
 <filter id="blur60" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="60"/></filter>
 <filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.6"/></filter>
 <!-- rim light: warm glow on edges facing the sun (upper-left) -->
 <filter id="rim" x="-10%" y="-10%" width="120%" height="120%">
  <feOffset in="SourceAlpha" dx="5" dy="7" result="off"/>
  <feComposite in="SourceAlpha" in2="off" operator="out" result="edge"/>
  <feGaussianBlur in="edge" stdDeviation="2.2" result="edgeB"/>
  <feFlood flood-color="#fff1b8" flood-opacity="0.95"/>
  <feComposite in2="edgeB" operator="in" result="glow"/>
  <feComposite in="glow" in2="SourceAlpha" operator="in" result="glowIn"/>
  <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="glowIn"/></feMerge>
 </filter>
 <filter id="rimL" x="-10%" y="-10%" width="120%" height="120%">
  <feOffset in="SourceAlpha" dx="-6" dy="7" result="off"/>
  <feComposite in="SourceAlpha" in2="off" operator="out" result="edge"/>
  <feGaussianBlur in="edge" stdDeviation="2.2" result="edgeB"/>
  <feFlood flood-color="#fff1b8" flood-opacity="0.95"/>
  <feComposite in2="edgeB" operator="in" result="glow"/>
  <feComposite in="glow" in2="SourceAlpha" operator="in" result="glowIn"/>
  <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="glowIn"/></feMerge>
 </filter>
 <!-- form shadow: darken lower-right edges -->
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
 <clipPath id="canopyClip"><circle cx="1600" cy="470" r="120"/><circle cx="1480" cy="505" r="88"/><circle cx="1725" cy="495" r="92"/>
  <circle cx="1530" cy="400" r="92"/><circle cx="1680" cy="390" r="92"/><circle cx="1600" cy="335" r="86"/>
  <circle cx="1440" cy="575" r="58"/><circle cx="1775" cy="575" r="60"/><circle cx="1610" cy="580" r="78"/></clipPath>
 <clipPath id="streamClip"><path id="streamShape" d="M997,744 C965,762 908,778 925,806 C955,850 1035,862 985,922 C935,975 865,1020 850,1080 L1195,1080 C1165,1010 1195,955 1158,905 C1118,858 1040,842 1015,800 C1000,775 1003,758 1001,744 Z"/></clipPath>
</defs>'''

# ---------- sky ----------
a('<g id="sky"><rect width="1920" height="1080" fill="url(#sky)"/><rect width="1920" height="1080" fill="url(#sunWash)"/></g>')

# stars (fading, upper-left)
st=['<g id="stars">']
for i in range(38):
    x=random.uniform(30,820); y=random.uniform(20,330)
    d=math.hypot(x-SUN[0],y-SUN[1])
    op=max(0.0,min(0.9,(d-450)/700))*random.uniform(0.5,1)
    if op<0.08: continue
    r=random.uniform(1.2,2.8)
    st.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="#fffbe8" opacity="{op:.2f}"/>')
for (x,y,s,op) in [(140,90,14,.8),(390,60,10,.6),(250,210,9,.5),(610,120,8,.35),(80,260,8,.45)]:
    st.append(f'<g transform="translate({x},{y})" opacity="{op}"><path d="M0,-{s} Q1.5,-1.5 {s},0 Q1.5,1.5 0,{s} Q-1.5,1.5 -{s},0 Q-1.5,-1.5 0,-{s}Z" fill="#fffbe8"/><circle r="{s*0.9}" fill="#fffbe8" opacity="0.25" filter="url(#blur4)"/></g>')
st.append('</g>'); a(''.join(st))

# sun + bloom
a(f'''<g id="sun" transform="translate({SUN[0]},{SUN[1]})">
 <circle r="330" fill="#ffe7a6" opacity="0.35" filter="url(#blur60)"/>
 <circle r="170" fill="#fff1c4" opacity="0.7" filter="url(#blur30)"/>
 <circle r="92" fill="#fff8dc" opacity="0.9" filter="url(#blur10)"/>
 <circle r="66" fill="url(#sunCore)"/>
</g>''')

# clouds
def cloud(id,x,y,s,op):
    return f'''<g id="{id}" transform="translate({x},{y}) scale({s})" opacity="{op}">
 <g filter="url(#soft)" fill="url(#cloud)">
  <ellipse cx="0" cy="20" rx="190" ry="34"/>
  <circle cx="-95" cy="2" r="46"/><circle cx="-30" cy="-28" r="66"/><circle cx="50" cy="-10" r="54"/><circle cx="115" cy="10" r="38"/>
 </g></g>'''
a('<g id="clouds">'+cloud('cloud-left',430,250,1.0,0.75)+cloud('cloud-right',1690,150,0.85,0.85)+cloud('cloud-small',820,150,0.5,0.6)+'</g>')

# god rays (behind hills? put over sky, and a second softer pass over everything)
def rays(id, seedv, opmul, blur):
    random.seed(seedv)
    g=[f'<g id="{id}" style="mix-blend-mode:screen" filter="url(#{blur})" opacity="{opmul}">']
    angs=[22,38,50,66,80,93,112,128,141,158]
    for ang in angs:
        ang+=random.uniform(-3,3)
        w=random.uniform(1.2,5.5)
        L=1700
        p1=(SUN[0]+L*math.cos(math.radians(ang-w)),SUN[1]+L*math.sin(math.radians(ang-w)))
        p2=(SUN[0]+L*math.cos(math.radians(ang+w)),SUN[1]+L*math.sin(math.radians(ang+w)))
        g.append(f'<polygon points="{SUN[0]},{SUN[1]} {p1[0]:.0f},{p1[1]:.0f} {p2[0]:.0f},{p2[1]:.0f}" fill="url(#rayFade)" opacity="{random.uniform(0.5,1):.2f}"/>')
    g.append('</g>'); return ''.join(g)
a(rays('rays-back',3,0.9,'blur10'))

# birds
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
a('<g id="birds">'+'<g id="bird-1">'+bird(860,360,1.6,False,22)+'</g><g id="bird-2">'+bird(760,300,1.25,False,14)+'</g><g id="bird-3">'+bird(950,280,1.1,False,26)+'</g></g>')

# far hills
a('''<g id="hills-far">
 <path d="M0,610 C160,560 330,548 470,585 C620,520 800,515 960,575 C1110,545 1260,520 1420,560 C1580,520 1760,530 1920,570 L1920,1080 L0,1080Z" fill="url(#far)"/>
 <path d="M0,655 C200,610 380,615 560,640 C720,600 880,605 1040,640 C1220,605 1420,595 1620,625 C1760,610 1860,615 1920,625 L1920,1080 L0,1080Z" fill="url(#far2)"/>
 <rect x="0" y="520" width="1920" height="200" fill="url(#haze)"/>
</g>''')

# mid hills
a('''<g id="hills-mid">
 <path d="M0,712 C220,650 430,660 620,700 C780,665 920,660 1080,695 C1260,660 1470,640 1700,675 C1800,688 1880,682 1920,676 L1920,1080 L0,1080Z" fill="url(#mid)"/>
 <path d="M0,712 C220,650 430,660 620,700 C780,665 920,660 1080,695 C1260,660 1470,640 1700,675 C1800,688 1880,682 1920,676" fill="none" stroke="#e6f2a0" stroke-width="3" opacity="0.55" filter="url(#soft)"/>
 <rect x="0" y="640" width="1920" height="110" fill="url(#haze)" opacity="0.5"/>
</g>''')

# distant trees
dt=['<g id="distant-trees">']
for (x,y,sc) in [(250,668,1),(292,676,0.75),(690,688,0.9),(1270,664,0.85),(1310,672,0.6),(1840,670,0.8)]:
    dt.append(f'<g transform="translate({x},{y}) scale({sc})"><rect x="-3" y="-18" width="6" height="20" fill="#3f7f78"/><circle cy="-34" r="22" fill="#4f9a86"/><circle cx="-8" cy="-40" r="12" fill="#7bbd96" opacity="0.7"/></g>')
dt.append('</g>'); a(''.join(dt))

# near ground
a('''<g id="ground">
 <path d="M0,770 C300,725 600,740 860,768 C1100,735 1400,715 1920,748 L1920,1080 L0,1080Z" fill="url(#near)"/>
 <path d="M0,770 C300,725 600,740 860,768 C1100,735 1400,715 1920,748" fill="none" stroke="#f3f5a8" stroke-width="3" opacity="0.6" filter="url(#soft)"/>
 <ellipse cx="1150" cy="790" rx="520" ry="60" fill="#f6f0a0" opacity="0.18" filter="url(#blur30)"/>
</g>''')

# stream
gl=[]
random.seed(11)
pts=[(985,735),(950,775),(975,815),(1010,850),(990,895),(960,935),(940,975),(1010,960),(1060,1010),(925,1030),(1000,1050),(1100,1045),(1130,980),(1060,900),(905,1000)]
for (x,y) in pts:
    w=random.uniform(10,26)*(0.6+ (y-700)/500)
    gl.append(f'<ellipse cx="{x}" cy="{y}" rx="{w:.0f}" ry="{max(1.5,w/7):.1f}" fill="#ffffff" opacity="{random.uniform(0.45,0.85):.2f}"/>')
sp=[]
for (x,y,s) in [(972,812,12),(1005,905,16),(1080,1030,20),(940,990,14),(1000,760,9)]:
    sp.append(f'<g transform="translate({x},{y})"><circle r="{s*1.3}" fill="#fff6d0" opacity="0.6" filter="url(#blur4)"/><path d="M0,-{s} Q1.4,-1.4 {s},0 Q1.4,1.4 0,{s} Q-1.4,1.4 -{s},0 Q-1.4,-1.4 0,-{s}Z" fill="#ffffff"/></g>')
a(f'''<g id="stream">
 <path d="M1046,698 C1036,708 1012,718 1010,730 C1008,740 998,744 992,750 L1006,750 C1016,742 1024,738 1022,729 C1020,718 1044,708 1056,698Z" fill="#d6f2ea" opacity="0.85" filter="url(#soft)"/>
 <path d="M997,744 C965,762 908,778 925,806 C955,850 1035,862 985,922 C935,975 865,1020 850,1080 L1195,1080 C1165,1010 1195,955 1158,905 C1118,858 1040,842 1015,800 C1000,775 1003,758 1001,744 Z" fill="#1f5a48" transform="translate(6,8)" opacity="0.55" filter="url(#soft)"/>
 <use href="#streamShape" fill="url(#water)"/>
 <g clip-path="url(#streamClip)">
  <path d="M999,744 C975,760 940,790 975,830 C1010,870 1010,900 960,950 C920,995 960,1040 1010,1080" fill="none" stroke="#e8fbf4" stroke-width="22" opacity="0.35" filter="url(#blur10)"/>
  <g id="stream-glints">{''.join(gl)}</g>
 </g>
 <use href="#streamShape" fill="none" stroke="#eaf8d6" stroke-width="3" opacity="0.6"/>
 <g id="stream-sparkles">{''.join(sp)}</g>
</g>''')

# foreground hills (lower-left calm + right)
a('''<g id="foreground">
 <path d="M0,905 C230,868 480,880 700,935 C790,960 840,1010 860,1080 L0,1080Z" fill="url(#fgL)"/>
 <path d="M0,905 C230,868 480,880 700,935 C790,960 840,1010 860,1080" fill="none" stroke="#d8ec8a" stroke-width="3" opacity="0.5" filter="url(#soft)"/>
 <path d="M1240,1080 C1360,1000 1600,968 1920,960 L1920,1080Z" fill="url(#fgR)"/>
 <path d="M1240,1080 C1360,1000 1600,968 1920,960" fill="none" stroke="#d8ec8a" stroke-width="3" opacity="0.5" filter="url(#soft)"/>
</g>''')

# tree
random.seed(21)
lt=[]
for (x,y,r) in [(1520,395,52),(1600,330,50),(1665,385,48),(1470,500,46),(1580,455,58),(1700,480,52),(1545,560,44),(1640,560,46),(1745,560,40),(1450,575,34),(1615,268,36),(1690,320,34),(1760,470,36)]:
    lt.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#clump)"/>')
    lt.append(f'<path d="M{x-r*0.85:.0f},{y+r*0.35:.0f} A{r},{r} 0 0 0 {x+r*0.85:.0f},{y+r*0.35:.0f}" fill="none" stroke="#1d5a50" stroke-width="5" opacity="0.25" stroke-linecap="round" filter="url(#soft)"/>')
leaftex=''.join(lt)
fr=[]
for (x,y) in [(1500,470),(1560,560),(1650,470),(1720,560),(1610,400),(1440,560),(1760,470),(1530,380),(1690,350),(1590,610)]:
    fr.append(f'<g transform="translate({x},{y})"><path d="M0,-13 C2,-20 6,-22 9,-22" stroke="#5a3a22" stroke-width="2.5" fill="none"/><circle r="15" fill="url(#fruit)"/><circle cx="-5" cy="-5" r="4" fill="#fff" opacity="0.8"/></g>')
a(f'''<g id="tree">
 <ellipse id="tree-shadow" cx="1680" cy="790" rx="260" ry="34" fill="url(#shadow)"/>
 <g id="tree-trunk" filter="url(#form)">
  <path d="M1555,790 C1580,770 1588,720 1585,660 C1582,610 1570,575 1540,540 L1560,530 C1590,560 1600,580 1608,600 C1615,570 1630,545 1665,520 L1682,532 C1650,565 1636,610 1636,660 C1636,720 1645,770 1680,790 Z" fill="url(#trunk)"/>
 </g>
 <g id="tree-canopy-back" fill="url(#leafBack)">
  <circle cx="1640" cy="500" r="140"/><circle cx="1720" cy="560" r="80"/><circle cx="1690" cy="400" r="100"/>
 </g>
 <g id="tree-canopy" filter="url(#form)" fill="url(#leaf)">
  <circle cx="1600" cy="470" r="120"/><circle cx="1480" cy="505" r="88"/><circle cx="1725" cy="495" r="92"/>
  <circle cx="1530" cy="400" r="92"/><circle cx="1680" cy="390" r="92"/><circle cx="1600" cy="335" r="86"/>
  <circle cx="1440" cy="575" r="58"/><circle cx="1775" cy="575" r="60"/><circle cx="1610" cy="580" r="78"/>
 </g>
 <g id="tree-leaf-texture" clip-path="url(#canopyClip)">{leaftex}</g>
 <g id="tree-highlights" opacity="0.55" filter="url(#blur10)" fill="#f4f8a0">
  <ellipse cx="1520" cy="360" rx="50" ry="26"/><ellipse cx="1580" cy="290" rx="40" ry="18"/><ellipse cx="1455" cy="470" rx="34" ry="18"/>
 </g>
 <g id="tree-fruit">{''.join(fr)}</g>
</g>''')

# front light rays pass (subtle, over midground, before animals)
a(rays('rays-front',9,0.35,'blur30'))

# flowers + grass
fl=['<g id="flowers">']
random.seed(5)
def flower(x,y,s,c):
    petals=''.join(f'<circle cx="{6*math.cos(math.radians(k*72)):.1f}" cy="{6*math.sin(math.radians(k*72)):.1f}" r="4.6" fill="{c}"/>' for k in range(5))
    return f'<g transform="translate({x:.0f},{y:.0f}) scale({s:.2f})"><path d="M0,0 L0,16" stroke="#2f6e45" stroke-width="2"/>{petals}<circle r="3.2" fill="#ffd34d"/></g>'
cols=['#fff6f0','#ffb3c1','#ffd86b','#c9b8ff']
for i in range(30):
    x=random.uniform(1200,1900); y=random.uniform(800,1060)
    if 1550<x<1880 and 840<y<920: continue
    if 1160<x<1300 and 790<y<900: continue
    fl.append(flower(x,y,0.6+ (y-780)/420,random.choice(cols)))
for i in range(10):
    x=random.uniform(560,880); y=random.uniform(780,880)
    fl.append(flower(x,y,0.55+(y-780)/500,random.choice(cols)))
for i in range(8):
    x=random.uniform(30,640); y=random.uniform(790,860)
    fl.append(flower(x,y,0.5,random.choice(cols)))
fl.append('</g>'); a(''.join(fl))

gr=['<g id="grass">']
random.seed(8)
def tuft(x,y,s,c):
    return f'<path transform="translate({x:.0f},{y:.0f}) scale({s:.2f})" d="M-10,0 C-12,-14 -16,-22 -20,-28 C-10,-20 -6,-12 -4,0 C-3,-16 0,-30 2,-38 C4,-26 5,-14 5,0 C8,-12 13,-20 20,-26 C14,-16 11,-8 10,0Z" fill="{c}"/>'
for i in range(26):
    x=random.uniform(1180,1900); y=random.uniform(830,1070)
    gr.append(tuft(x,y,0.8+(y-800)/300,random.choice(['#3f8a4e','#5aa65a','#2f7448'])))
for i in range(12):
    x=random.uniform(20,840); y=random.uniform(930,1070)
    gr.append(tuft(x,y,0.9+(y-900)/250,random.choice(['#2d6a46','#3a7c4c'])))
gr.append('</g>'); a(''.join(gr))

# ---------- animals ----------
def eye(x,y,rx,ry):
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="url(#eye)"/><circle cx="{x+rx*0.35:.1f}" cy="{y-ry*0.4:.1f}" r="{rx*0.42:.1f}" fill="#fff"/><circle cx="{x-rx*0.35:.1f}" cy="{y+ry*0.38:.1f}" r="{rx*0.18:.1f}" fill="#fff" opacity="0.9"/>'

# lion cub
mane=''.join(f'<circle cx="{74*math.cos(math.radians(t)):.1f}" cy="{-168+74*math.sin(math.radians(t)):.1f}" r="{24 if k%2 else 21}"/>' for k,t in enumerate(range(0,360,24)))
a(f'''<g id="lion-cub" transform="translate(1395,805)">
 <ellipse cx="40" cy="4" rx="140" ry="22" fill="url(#shadow)"/>
 <g id="lion-tail"><path d="M55,-25 C110,-30 120,-70 140,-95" fill="none" stroke="#d98a3c" stroke-width="12" stroke-linecap="round"/><ellipse cx="143" cy="-104" rx="14" ry="17" fill="#b4562a" transform="rotate(25 143 -104)"/></g>
 <g id="lion-body" filter="url(#form)" fill="url(#lionFurU)">
  <ellipse cx="-52" cy="-34" rx="46" ry="38"/>
  <ellipse cx="52" cy="-34" rx="46" ry="38"/>
  <path d="M-52,-20 C-66,-80 -46,-138 0,-140 C46,-138 66,-80 52,-20 Z"/>
  <path d="M-46,-92 C-44,-60 -42,-30 -46,-12 C-40,-2 -14,-2 -10,-12 C-12,-40 -14,-70 -14,-95Z"/>
  <path d="M46,-92 C44,-60 42,-30 46,-12 C40,-2 14,-2 10,-12 C12,-40 14,-70 14,-95Z"/>
 </g>
 <g id="lion-chest">
  <g stroke="#b9682a" stroke-width="3.2" fill="none" stroke-linecap="round" opacity="0.55">
   <path d="M-14,-92 C-14,-66 -12,-38 -10,-16"/><path d="M14,-92 C14,-66 12,-38 10,-16"/>
   <path d="M-46,-80 C-44,-56 -43,-32 -46,-16"/><path d="M46,-80 C44,-56 43,-32 46,-16"/>
  </g>
  <ellipse cx="0" cy="-84" rx="22" ry="34" fill="url(#cream)" opacity="0.85"/>
  <ellipse cx="-28" cy="-8" rx="21" ry="12" fill="url(#cream)"/>
  <ellipse cx="28" cy="-8" rx="21" ry="12" fill="url(#cream)"/>
  <path d="M-34,-9 v-6 M-26,-7 v-7 M22,-7 v-7 M30,-9 v-6" stroke="#c7864a" stroke-width="2" stroke-linecap="round"/>
 </g>
 <g id="lion-head">
  <g id="lion-mane" fill="url(#mane)" filter="url(#form)"><circle cx="0" cy="-168" r="78"/>{mane}</g>
  <g filter="url(#form)">
   <circle cx="-46" cy="-214" r="19" fill="url(#lionFur)"/><circle cx="-46" cy="-212" r="9" fill="#e9967a"/>
   <circle cx="46" cy="-214" r="19" fill="url(#lionFur)"/><circle cx="46" cy="-212" r="9" fill="#e9967a"/>
   <circle cx="0" cy="-165" r="60" fill="url(#lionFur)"/>
  </g>
  <ellipse cx="-38" cy="-146" rx="11" ry="6" fill="#ff7f6a" opacity="0.45"/>
  <ellipse cx="38" cy="-146" rx="11" ry="6" fill="#ff7f6a" opacity="0.45"/>
  <ellipse cx="-14" cy="-140" rx="20" ry="15" fill="url(#cream)"/>
  <ellipse cx="14" cy="-140" rx="20" ry="15" fill="url(#cream)"/>
  <g id="lion-eyes">{eye(-23,-172,11,13)}{eye(23,-172,11,13)}</g>
  <path d="M-28,-192 q6,-5 12,-1 M16,-193 q6,-4 12,1" stroke="#a0582a" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M-10,-154 Q0,-158 10,-154 Q6,-145 0,-144 Q-6,-145 -10,-154Z" fill="#7a3a2a"/>
  <path d="M0,-144 v6 M-10,-133 Q-5,-128 0,-136 Q5,-128 10,-133" stroke="#7a3a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 </g>
</g>''')

# rabbit
a(f'''<g id="rabbit" transform="translate(1238,888) scale(1.15)">
 <ellipse cx="25" cy="3" rx="78" ry="13" fill="url(#shadow)"/>
 <g filter="url(#form)">
  <circle cx="44" cy="-34" r="15" fill="#fffaf2"/>
  <ellipse cx="8" cy="-44" rx="46" ry="46" fill="url(#bunny)"/>
  <ellipse cx="20" cy="-6" rx="32" ry="10" fill="url(#bunny)"/>
  <ellipse cx="-24" cy="-108" rx="12" ry="40" transform="rotate(-14 -24 -108)" fill="url(#bunny)"/>
  <ellipse cx="6" cy="-112" rx="12" ry="40" transform="rotate(12 6 -112)" fill="url(#bunny)"/>
  <circle cx="-10" cy="-78" r="34" fill="url(#bunny)"/>
  <ellipse cx="-16" cy="-8" rx="10" ry="8" fill="#f2e6d8"/><ellipse cx="2" cy="-8" rx="10" ry="8" fill="#f2e6d8"/>
 </g>
 <ellipse cx="-24" cy="-112" rx="5" ry="28" transform="rotate(-14 -24 -112)" fill="#f2a6a6" opacity="0.85"/>
 <ellipse cx="6" cy="-116" rx="5" ry="28" transform="rotate(12 6 -116)" fill="#f2a6a6" opacity="0.85"/>
 <ellipse cx="-10" cy="-60" rx="18" ry="12" fill="#fbf3ea"/>
 {eye(-23,-82,7,9)}{eye(4,-82,7,9)}
 <ellipse cx="-34" cy="-66" rx="7" ry="4" fill="#ff8a8a" opacity="0.45"/><ellipse cx="15" cy="-66" rx="7" ry="4" fill="#ff8a8a" opacity="0.45"/>
 <path d="M-14,-68 Q-10,-71 -6,-68 Q-10,-63 -14,-68Z" fill="#e47a8a"/>
 <path d="M-10,-64 v4 M-16,-57 Q-13,-54 -10,-58 Q-7,-54 -4,-57" stroke="#8a5a50" stroke-width="1.8" fill="none" stroke-linecap="round"/>
</g>''')

# lamb
woolc=[]
for k in range(16):
    t=math.radians(k*22.5)
    woolc.append(f'<circle cx="{88*math.cos(t):.1f}" cy="{-92+56*math.sin(t):.1f}" r="{30 if k%2 else 26}"/>')
a(f'''<g id="lamb" transform="translate(1735,912)">
 <ellipse cx="20" cy="4" rx="155" ry="22" fill="url(#shadow)"/>
 <g id="lamb-legs" fill="#5a4646">
  <rect x="44" y="-58" width="19" height="58" rx="9" fill="#3f302f"/><rect x="-44" y="-58" width="19" height="58" rx="9" fill="#3f302f"/>
  <rect x="62" y="-58" width="19" height="60" rx="9"/><rect x="-66" y="-58" width="19" height="60" rx="9"/>
 </g>
 <g id="lamb-body" filter="url(#form)" fill="url(#wool)"><ellipse cx="0" cy="-92" rx="92" ry="60"/>{''.join(woolc)}</g>
 <g id="lamb-head" transform="rotate(-6 -100 -130)">
  <g filter="url(#form)">
   <ellipse cx="-142" cy="-146" rx="26" ry="12" transform="rotate(-20 -142 -146)" fill="url(#lambFace)"/>
   <ellipse cx="-58" cy="-150" rx="26" ry="12" transform="rotate(20 -58 -150)" fill="url(#lambFace)"/>
   <ellipse cx="-100" cy="-128" rx="44" ry="48" fill="url(#lambFace)"/>
  </g>
  <ellipse cx="-142" cy="-146" rx="15" ry="6" transform="rotate(-20 -142 -146)" fill="#f2a6a6"/>
  <ellipse cx="-58" cy="-150" rx="15" ry="6" transform="rotate(20 -58 -150)" fill="#f2a6a6"/>
  <g fill="url(#wool)" filter="url(#form)"><circle cx="-100" cy="-172" r="20"/><circle cx="-122" cy="-166" r="15"/><circle cx="-78" cy="-166" r="15"/><circle cx="-90" cy="-182" r="13"/><circle cx="-112" cy="-182" r="12"/></g>
  {eye(-116,-128,9,11)}{eye(-84,-128,9,11)}
  <ellipse cx="-128" cy="-108" rx="9" ry="5" fill="#ff8a8a" opacity="0.5"/><ellipse cx="-72" cy="-108" rx="9" ry="5" fill="#ff8a8a" opacity="0.5"/>
  <path d="M-106,-103 Q-100,-106 -94,-103 Q-100,-97 -106,-103Z" fill="#b87a6a"/>
  <path d="M-108,-92 Q-104,-88 -100,-94 Q-96,-88 -92,-92" stroke="#8a5a50" stroke-width="2" fill="none" stroke-linecap="round"/>
 </g>
</g>''')

# overlays
a('''<g id="light-overlay" style="mix-blend-mode:screen"><ellipse cx="1180" cy="660" rx="520" ry="120" fill="#ffd98a" opacity="0.35" filter="url(#blur60)"/><ellipse cx="1300" cy="820" rx="420" ry="70" fill="#ffe9a8" opacity="0.18" filter="url(#blur30)"/></g>''')
a('''<g id="vignette"><rect width="1920" height="1080" fill="url(#vignette)"/></g>''')

html=f'''<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Creation Day 6 - Luminous Storybook</title>
<style>html,body{{margin:0;padding:0;background:#000;overflow:hidden}} svg{{display:block}}</style></head>
<body>
<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
{defs}
{chr(10).join(O)}
</svg>
</body></html>'''
open('/Users/chinoyoung/Code/creator/pips-bible-stories/design/style-frames/b-luminous-storybook.html','w').write(html)
print(len(html))
