import os,json,re,sys,subprocess,urllib.request,urllib.error
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))
EP=f'{ROOT}/episodes/ep01-onions'; PUB=f'{ROOT}/public/ep01'; RAW=f'{EP}/scripts/raw'
os.makedirs(RAW,exist_ok=True)
KEY=os.environ['ELEVENLABS_API_KEY']
V=json.load(open(f'{ROOT}/voices/voices.json'))
CH={'jess':V['jess']['candidates'][0],'max':V['max']['candidates'][0],'fern':V['fern']['candidates'][0]}
only=set(sys.argv[1:])  # optional: beat numbers or sfx names to (re)generate
def post(url,body,out):
    r=urllib.request.Request(url,json.dumps(body).encode(),{'xi-api-key':KEY,'Content-Type':'application/json','Accept':'audio/mpeg'})
    try: open(out,'wb').write(urllib.request.urlopen(r).read())
    except urllib.error.HTTPError as e: print('ERR',out,e.code,e.read()[:200]); sys.exit(1)
def run(*a): subprocess.run(a,check=True,capture_output=True)
def trim_wav(src,dst):
    af=('silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,'
        'areverse,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,areverse')
    run('ffmpeg','-y','-i',src,'-af',af,'-ar','48000','-ac','2',dst)
def trim_mp3(wav,mp3): run('ffmpeg','-y','-i',wav,'-codec:a','libmp3lame','-b:a','128k',mp3)
# lines
rows=[]
for l in open(f'{EP}/SCRIPT.md'):
    m=re.match(r'\|\s*(\d+)\s*\|\s*(\w+|—)\s*\|\s*(.*?)\s*\|\s*(.*?)\s*\|\s*$',l)
    if m: rows.append(m.groups())
chars=0
for n,who,line,vis in rows:
    if who=='—': continue
    who=who.lower(); text=line.strip('"')
    if only and n not in only and str(int(n)) not in only: continue
    c=CH[who]; chars+=len(text)
    base=f'{int(n):02d}-{who}'
    post(f"https://api.elevenlabs.io/v1/text-to-speech/{c['voice_id']}?output_format=mp3_44100_128",
         {'text':text,'model_id':'eleven_v4','voice_settings':c['voice_settings']},f'{RAW}/{base}.mp3')
    trim_wav(f'{RAW}/{base}.mp3',f'{PUB}/vo/{base}.wav'); trim_mp3(f'{PUB}/vo/{base}.wav',f'{PUB}/vo/{base}.mp3')
    print('vo',base,len(text),flush=True)
print('TTS chars',chars)
SFX={'chop':('three quick knife chops on a wooden cutting board, cartoon kitchen, chop chop chop',1.5),
'sniffle':('cartoon sniffle, comedic sniffly nose, short',1.0),
'buzzer':('cartoon wrong-answer game show buzzer, short comedic eh-eh',1.0),
'pop':('cartoon bubble pop, short and cute',0.5),
'splash':('small cartoon water splash, light and playful',1.0),
'fridge':('refrigerator door opening and closing, cartoon kitchen',1.5),
'ting':('shiny knife sparkle ting, bright glint chime',0.7),
'ding':('bright cheerful end-card ding, single bell chime',1.0)}
for k,(p,d) in SFX.items():
    if only and k not in only: continue
    post('https://api.elevenlabs.io/v1/sound-generation',{'text':p,'duration_seconds':d,'prompt_influence':0.5},f'{RAW}/{k}.mp3')
    run('ffmpeg','-y','-i',f'{RAW}/{k}.mp3','-ar','48000','-ac','2',f'{PUB}/sfx/{k}.wav')
    trim_mp3(f'{PUB}/sfx/{k}.wav',f'{PUB}/sfx/{k}.mp3'); print('sfx',k,flush=True)
