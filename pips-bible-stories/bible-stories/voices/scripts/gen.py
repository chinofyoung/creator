# Kids Bible voice auditions. Adapted from got-everything-covered/fern/voices/scripts/gen.py
# Usage: python3 scripts/gen.py [only_file_substring]   (run from voices/)
import os,json,sys,urllib.request,urllib.error
KEY=os.environ['ELEVENLABS_API_KEY']
MODEL='eleven_v4'
ONLY=sys.argv[1] if len(sys.argv)>1 else None
NARR="In the beginning, God created the heavens and the earth. The earth was empty, and dark… and very, very quiet. Then God said, 'Let there be light.' And there was light! God saw that the light was good."
PIP="Wait, wait, wait! God made the light… before the sun? Whoa. How does that even work? …I love this part!"
TAG="Good question, Pip. Let's find out."
NS=dict(stability=0.55,similarity_boost=0.8,style=0.25,use_speaker_boost=True,speed=0.92)
PS=dict(stability=0.3,similarity_boost=0.75,style=0.6,use_speaker_boost=True,speed=1.05)
# (role, direction, name, voice_id, source, description)
C=[
('narrator','grandmother','Maria Moody','wGcFBfKz5yUQqhqr0mVy','shared','Grandmotherly Storykeeper; old American female, calm, narrative_story'),
('narrator','grandmother','Grandma Rachel','0rEo3eAjssGDUCXHYENf','shared','Wise Southern Senior; friendly grandma, tall tales, old US-southern female'),
('narrator','grandmother','Beatrice','kkPJzQOWz2Oz9cUaEaQd','shared','Mature, Gentle and Engaging; old British female, warm rich tone, calm steady pace'),
('narrator','grandfather','Michael Moody','PerZoH0r6nxBZXCoIPpv','shared',"Grandfatherly, warm; old American male, 'like coming home to grandpa's house'"),
('narrator','grandfather','Spuds Oxley','NOpBlnGInO9m6vDvFkFC','shared','Grandpa; friendly Southern grandpa, tall tales, warm, gentle (very widely used)'),
('narrator','grandfather','Oliver','L1aJrPa7pLJEyYlh3Ilq','shared','Clean, British and Steady; mature, warm and kind with a hint of whimsical humor'),
('narrator','young-parent','Clara','2OEeJcYw2f3bWMzzjVMU','shared',"Children's Storyteller; middle-aged American female, warm, enchanting, pleasant"),
('narrator','young-parent','Jon','JYUzXNeyCPmymMkfcicu','shared',"Children's Storyteller; warm American male for kids' stories/bedtime, calm"),
('narrator','young-parent','Anna','Cx2PEJFdr8frSuUVB6yZ','shared',"Children's Book Narrator; young Midwestern American female, excited/upbeat, elementary-teacher feel"),
('pip','-','Teddy Twinkle','XjGYkUkzth8BPs29fmcV','shared','Cute Cartoon; sweet, playful, adorable little cartoon boy, kind, cheerful'),
('pip','-','Lily (cute)','Pt5YrLNyu6d2s3s4CVMg','shared','Soft, Cute and Sweet; young American female, soft cute tone for animated characters'),
('pip','-','Sarah (neutral)','emSmWzY0c0xtx5IFMCVv','shared','Fun, Open-minded and Youthful; young gender-neutral, believable, characters/animation'),
('pip','-','Riley','Cq8gMra8w0trADKyB4Hi','shared','Soft-Spoken and Curious; energetic expressive animated voice for children\'s content'),
('pip','-','Cherry Twinkle','XJ2fW4ybq7HouelYYGcL','shared','Bubbly and Sweet; bright, bubbly animated voice for kids content (may skew high-pitched)'),
]
def tts(vid,text,s,f):
  body=json.dumps({'text':text,'model_id':MODEL,'voice_settings':s}).encode()
  r=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128',body,{'xi-api-key':KEY,'Content-Type':'application/json','Accept':'audio/mpeg'})
  d=urllib.request.urlopen(r).read(); open(f,'wb').write(d); print('ok',f,len(d))
out=[];cnt={}
for role,dirn,n,vid,src,desc in C:
  k=(role,dirn); cnt[k]=cnt.get(k,0)+1; i=cnt[k]
  slug=n.split(' (')[0].lower().replace(' ','-')
  pre=f'narrator-{dirn}' if role=='narrator' else 'pip'
  f=f'candidates/{pre}-{i}-{slug}.mp3'
  s=NS if role=='narrator' else PS
  e=dict(role=role,direction=dirn,n=i,name=n,voice_id=vid,source=src,description=desc,model_id=MODEL,voice_settings=s,file=f)
  if role=='narrator': e['tag_file']=f'candidates/tag-{dirn}-{i}-{slug}.mp3'
  out.append(e)
  if ONLY and ONLY not in f: continue
  try:
    tts(vid,NARR if role=='narrator' else PIP,s,f)
    if role=='narrator': tts(vid,TAG,s,e['tag_file'])
  except urllib.error.HTTPError as ex:
    print('ERR',f,ex.code,ex.read()[:300])
json.dump(out,open('scripts/cands.json','w'),indent=1)
