import os,re,json,math,subprocess
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))
EP=f'{ROOT}/episodes/ep01-onions'; PUB=f'{ROOT}/public'
FPS=30
def dur(p): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{PUB}/{p}']).decode())
rows=[]
for l in open(f'{EP}/SCRIPT.md'):
    m=re.match(r'\|\s*(\d+)\s*\|\s*(\w+|—)\s*\|\s*(.*?)\s*\|\s*(.*?)\s*\|\s*$',l)
    if m: rows.append(m.groups())
sfx=lambda n,t:{'file':f'ep01/sfx/{n}.wav','atSec':round(t,3)}
beats=[];f0=0
for n,who,line,vis in rows:
    n=int(n); d=None;vo=None;w=None;ln=None
    if who!='—':
        w=who.lower(); ln=line.strip('"'); vo=f'ep01/vo/{n:02d}-{w}.wav'; d=round(dur(vo),3)
    s=[]
    if n==1: s=[sfx('chop',0),sfx('sniffle',0.8)]; sec=1.8
    elif n==4: s=[sfx('buzzer',0)]; sec=0.9
    else:
        gap=0.15 if n in (8,14) else 0.25
        sec=d+gap
        if n==6: s=[sfx('pop',4.0)]
        if n==9: s=[sfx('splash',max(0,d-1.3))]
        if n==13: s=[sfx('fridge',0.3),sfx('ting',2.4)]
        if n==16: s=[sfx('ding',d+0.1)]; sec=d+1.5
    fr=math.ceil(sec*FPS)
    beats.append(dict(n=n,who=w,line=ln,vo=vo,voDurationSec=d,sfx=s,startFrame=f0,durationInFrames=fr,visual=vis))
    f0+=fr
tl=dict(fps=FPS,width=1080,height=1920,beats=beats,totalFrames=f0)
json.dump(tl,open(f'{EP}/timeline.json','w'),indent=2,ensure_ascii=False)
# verify
t=0
for b in beats:
    assert b['startFrame']==t; t+=b['durationInFrames']
    for p in ([b['vo']] if b['vo'] else [])+[x['file'] for x in b['sfx']]: assert dur(p)>0
assert t==f0
# mix
ins=[];flt=[];i=0
def add(path,sec):
    global i
    ins.extend(['-i',f'{PUB}/{path}']); ms=int(round(sec*1000))
    flt.append(f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay={ms}|{ms}[a{i}]'); i+=1
for b in beats:
    st=b['startFrame']/FPS
    if b['vo']: add(b['vo'],st)
    for x in b['sfx']: add(x['file'],st+x['atSec'])
mix=''.join(f'[a{k}]' for k in range(i))+f'amix=inputs={i}:normalize=0:duration=longest,apad=whole_dur={f0/FPS},atrim=0:{f0/FPS},alimiter=limit=0.95[out]'
subprocess.run(['ffmpeg','-y',*ins,'-filter_complex',';'.join(flt+[mix]),'-map','[out]','-ar','48000','-ac','2',f'{EP}/animatic-audio.wav'],check=True,capture_output=True)
print('frames',f0,'sec',f0/FPS,'mix',dur('../episodes/ep01-onions/animatic-audio.wav'))
for b in beats: print(b['n'],b['who'],b['voDurationSec'],b['startFrame'],b['durationInFrames'])
