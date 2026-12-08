"""Shared pipeline for Eps 2-5. Usage: pipeline.py <ep#> <stage> [names...]
stages: gen (TTS+SFX), phone (ep2 only), norm (VO loudness + SFX volumes), timeline (timeline.json + animatic mp3)"""
import os,json,re,sys,glob,math,shutil,subprocess,urllib.request,urllib.error
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..','..'))
N=int(sys.argv[1]); stage=sys.argv[2]; only=set(sys.argv[3:])
EP=glob.glob(f'{ROOT}/episodes/ep0{N}-*')[0]; PUB=f'{ROOT}/public/ep0{N}'; RAW=f'{EP}/scripts/raw'
for d in (RAW,f'{PUB}/vo/_orig',f'{PUB}/sfx'): os.makedirs(d,exist_ok=True)
FPS=30
V=json.load(open(f'{ROOT}/voices/voices.json'))
CH={k:V[k]['candidates'][0] for k in ('jess','max','fern')}
NEWSFX={
2:{'record_bloop':('cartoon phone video record start bloop, short soft pop-up tone',0.6),
   'playback_chime':('phone video playback start chime, two soft rising notes, short and gentle',0.8),
   'skull_hum':('low warm resonant hum, deep vibrating bass drone, cartoon science cutaway',3.0)},
3:{'truck_chime':('cheerful original ice cream truck music box jingle, bright bells, playful, simple happy melody',3.0),
   'sizzle':('hot summer heat shimmer hum with a faint sizzle, soft ambience',3.0),
   'slurp':('long cartoon straw slurp sucking up the last of a milkshake, gurgling, comedic',2.0),
   'squeak':('short cartoon rubbery squeak, quick squeeze',0.6),
   'whoosh':('soft cartoon whoosh, quick air swoosh',0.8)},
4:{'drips':('water drips falling onto pool tiles, a few slow drips',1.8),
   'zap':('short cartoon electric zap, small cute spark blip',0.7),
   'boing':('cartoon boing, springy bounce with a comedic bonk',1.0)},
5:{'scrape':('slow plastic cup scraping across a wooden table, slow drag, quiet',2.5),
   'clatter':('empty plastic cup falling off a table and clattering on the floor, bounces',1.2),
   'meow':('single short cute cat meow, friendly house cat',0.8),
   'purr':('contented cat purring, soft, close up',2.5)}}[N]
COPY={2:['buzzer','ding'],3:['ding'],4:['splash','buzzer','ding'],5:['buzzer','ding']}[N]
AMBIENT={'skull_hum','sizzle','drips','purr','scrape'}
def run(*a): return subprocess.run(a,check=True,capture_output=True)
def dur(p): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]).decode())
def post(url,body,out):
    KEY=os.environ['ELEVENLABS_API_KEY']
    r=urllib.request.Request(url,json.dumps(body).encode(),{'xi-api-key':KEY,'Content-Type':'application/json','Accept':'audio/mpeg'})
    try: open(out,'wb').write(urllib.request.urlopen(r).read())
    except urllib.error.HTTPError as e: print('ERR',out,e.code); sys.exit(1)
def mp3(wav,m): run('ffmpeg','-y','-i',wav,'-codec:a','libmp3lame','-b:a','128k',m)
def rows():
    out=[]
    for l in open(f'{EP}/SCRIPT.md'):
        m=re.match(r'\|\s*(\d+)\s*\|\s*(\w+|—)\s*\|\s*(.*?)\s*\|\s*(.*?)\s*\|\s*$',l)
        if m: out.append(m.groups())
    return out
def measure(p):
    r=subprocess.run(['ffmpeg','-nostats','-i',p,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    s=r[r.rfind('Summary:'):]
    I=float(re.search(r'I:\s+(-?[\d.]+|-inf) LUFS',s).group(1)) if 'inf LUFS' not in re.search(r'I:.*',s).group(0) else -70.0
    TP=float(re.search(r'Peak:\s+(-?[\d.]+) dBFS',s).group(1))
    return I,TP
def vo_files(): return sorted(glob.glob(f'{PUB}/vo/[0-9][0-9]-*.wav'))

if stage=='gen':
    chars=0
    for n,who,line,vis in rows():
        if who=='—': continue
        who=who.lower(); text=line.strip('"')
        if only and str(int(n)) not in only: continue
        c=CH[who]; chars+=len(text); base=f'{int(n):02d}-{who}'
        post(f"https://api.elevenlabs.io/v1/text-to-speech/{c['voice_id']}?output_format=mp3_44100_128",
             {'text':text,'model_id':'eleven_v4','voice_settings':c['voice_settings']},f'{RAW}/{base}.mp3')
        af=('silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,'
            'areverse,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,areverse')
        run('ffmpeg','-y','-i',f'{RAW}/{base}.mp3','-af',af,'-ar','48000','-ac','2',f'{PUB}/vo/{base}.wav')
        mp3(f'{PUB}/vo/{base}.wav',f'{PUB}/vo/{base}.mp3')
        print('vo',base,len(text),round(dur(f'{PUB}/vo/{base}.wav'),2),flush=True)
    print('TTS chars',chars)
    for k,(p,d) in NEWSFX.items():
        if only and k not in only: continue
        post('https://api.elevenlabs.io/v1/sound-generation',{'text':p,'duration_seconds':d,'prompt_influence':0.5},f'{RAW}/{k}.mp3')
        run('ffmpeg','-y','-i',f'{RAW}/{k}.mp3','-ar','48000','-ac','2',f'{PUB}/sfx/{k}.wav'); mp3(f'{PUB}/sfx/{k}.wav',f'{PUB}/sfx/{k}.mp3'); print('sfx',k,flush=True)
    for k in COPY:
        for e in ('wav','mp3'): shutil.copy(f'{ROOT}/public/ep01/sfx/{k}.{e}',f'{PUB}/sfx/{k}.{e}')

if stage=='phone':
    src=f'{PUB}/vo/01-jess.wav'
    run('ffmpeg','-y','-i',src,'-af','highpass=f=300,lowpass=f=3400,acompressor=threshold=-24dB:ratio=3:attack=5:release=60:makeup=2','-ar','48000','-ac','2',f'{PUB}/vo/02-jess-phone.wav')
    mp3(f'{PUB}/vo/02-jess-phone.wav',f'{PUB}/vo/02-jess-phone.mp3')

if stage=='norm':
    rep={}
    for f in vo_files():
        b=os.path.basename(f)
        if 'phone' not in b and not os.path.exists(f'{PUB}/vo/_orig/{b}'):
            shutil.copy(f,f'{PUB}/vo/_orig/{b}'); shutil.copy(f.replace('.wav','.mp3'),f'{PUB}/vo/_orig/{b[:-4]}.mp3')
    # phone line derives from normalized beat 1; originals of phone = pre-norm filtered
    for f in vo_files():
        b=os.path.basename(f)
        if 'phone' in b:
            if os.path.exists(f'{PUB}/vo/_orig/{b}'): shutil.copy(f'{PUB}/vo/_orig/{b}',f)
            else: shutil.copy(f,f'{PUB}/vo/_orig/{b}')
    for f in vo_files():
        b=os.path.basename(f); src=f'{PUB}/vo/_orig/{b}'
        I0,_=measure(src); g=-16.0-I0; lim=0.82
        for it in range(12):
            run('ffmpeg','-y','-i',src,'-af',f'volume={g}dB,alimiter=limit={lim}:level=disabled','-ar','48000','-ac','2',f)
            I,TP=measure(f)
            if TP>-1.5: lim=round(lim-0.03,3)
            elif abs(I+16)<0.04: break
            else: g+= (-16.0-I)
        mp3(f,f.replace('.wav','.mp3'))
        assert abs(dur(f)-dur(src))<0.01
        rep[b]=(I0,I,TP); print(b,round(I0,1),round(I,2),round(TP,2),flush=True)
    json.dump(rep,open(f'{EP}/scripts/vo_levels.json','w'),indent=1)
    vol={}
    for f in sorted(glob.glob(f'{PUB}/sfx/*.wav')):
        k=os.path.basename(f)[:-4]; I,TP=measure(f)
        tgt=-27.0 if k in AMBIENT else -22.5
        if k=='ding' : tgt=-22.5
        v=min(1.0,10**((tgt-I)/20)); vol[k]=dict(raw_lufs=round(I,1),volume=round(v,3),mixed_lufs=round(I+20*math.log10(v),1))
        print('sfx',k,vol[k])
    json.dump(vol,open(f'{EP}/scripts/sfx_levels.json','w'),indent=1)

if stage=='timeline':
    SV=json.load(open(f'{EP}/scripts/sfx_levels.json'))
    def S(n,t): return {'file':f'ep0{N}/sfx/{n}.wav','atSec':round(t,3),'volume':SV[n]['volume']}
    TIGHT={2:{12,13},3:{4,9,10},4:{12,13},5:{12,13,14}}[N]
    EXTRA={2:{1:0.3,2:0.4,8:0.4,9:0.4},3:{1:0.4,7:0.5,8:0.4,12:0.3,13:0.3},4:{1:0.8,2:0.4,3:0.3,6:0.5,7:0.5,11:0.4,12:0.4},5:{}}[N]  # extra hold for visuals (cutaways/reactions)
    beats=[];f0=0
    for n,who,line,vis in rows():
        n=int(n);d=None;vo=None;w=None;ln=None;s=[]
        if who!='—':
            w=who.lower();ln=line.strip('"');vo=f'ep0{N}/vo/{n:02d}-{w}.wav'
            if N==2 and n==2: pass
            d=round(dur(f'{ROOT}/public/{vo}'),3)
            sec=d+(0.15 if n in TIGHT else 0.25)
        if N==2:
            if n==1: s=[S('record_bloop',0)]
            if n==2: w='jess';vo='ep02/vo/02-jess-phone.wav';d=round(dur(f'{ROOT}/public/{vo}'),3);ln="Hi everyone, welcome back to my channel! (phone playback of beat 1)";s=[S('playback_chime',0)];sec=d+0.35
            if n==5: s=[S('buzzer',0)];sec=0.9
            if n==9: s=[S('skull_hum',0.2)]
            if n==14: s=[S('record_bloop',d+0.1)];sec=d+0.6
            if n==15: s=[S('ding',d+0.1)];sec=d+1.5
        if N==3:
            if n==1: s=[S('truck_chime',0),S('sizzle',0)];sec=2.8
            if n==3: s=[S('slurp',0)];sec=2.0
            if n==7: s=[S('squeak',d*0.5),S('whoosh',d*0.78)]
            if n==14: s=[S('ding',d+0.1)];sec=d+1.5
        if N==4:
            if n==1: s=[S('splash',0),S('drips',0.6)];sec=2.2
            if n==4: s=[S('buzzer',0)];sec=0.9
            if n==6: s=[S('zap',d*0.45)]
            if n==12: s=[S('boing',d+0.1)];sec=d+0.8
            if n==14: s=[S('ding',d+0.1)];sec=d+1.5
        if N==5:
            if n==1: s=[S('scrape',0),S('clatter',2.5)];sec=3.6
            if n==2: s=[S('meow',d+0.1)];sec=d+0.9
            if n==4: s=[S('buzzer',0)];sec=0.9
            if n==10: s=[S('purr',0.2)];sec=2.4
            if n==15: s=[S('meow',d+0.1),S('ding',d+0.8)];sec=d+1.8
        if who=='—' and 'sec' not in dir(): pass
        sec+=EXTRA.get(n,0)
        fr=math.ceil(sec*FPS)
        beats.append(dict(n=n,who=w,line=ln,vo=vo,voDurationSec=d,sfx=s,startFrame=f0,durationInFrames=fr,visual=vis)); f0+=fr
    tl=dict(fps=FPS,width=1080,height=1920,beats=beats,totalFrames=f0)
    json.dump(tl,open(f'{EP}/timeline.json','w'),indent=2,ensure_ascii=False)
    t=0
    for b in beats:
        assert b['startFrame']==t; t+=b['durationInFrames']
        for p in ([b['vo']] if b['vo'] else [])+[x['file'] for x in b['sfx']]: assert dur(f'{ROOT}/public/{p}')>0
    ins=[];flt=[];i=0
    def add(path,sec,vol):
        global i
        ins.extend(['-i',f'{ROOT}/public/{path}']); ms=int(round(sec*1000))
        flt.append(f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={vol},adelay={ms}|{ms}[a{i}]'); i+=1
    for b in beats:
        st=b['startFrame']/FPS
        if b['vo']: add(b['vo'],st,1.0)
        for x in b['sfx']: add(x['file'],st+x['atSec'],x['volume'])
    tot=f0/FPS
    mix=''.join(f'[a{k}]' for k in range(i))+f'amix=inputs={i}:normalize=0:duration=longest,apad=whole_dur={tot},atrim=0:{tot},alimiter=limit=0.95[out]'
    subprocess.run(['ffmpeg','-y',*ins,'-filter_complex',';'.join(flt+[mix]),'-map','[out]','-ar','48000','-ac','2','-codec:a','libmp3lame','-b:a','192k',f'{EP}/animatic-audio.mp3'],check=True,capture_output=True)
    print('frames',f0,'sec',tot)
    for b in beats: print(b['n'],b['who'],b['voDurationSec'],b['startFrame'],b['durationInFrames'])
