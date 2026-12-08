import os,json,sys,urllib.request,urllib.error
KEY=os.environ['ELEVENLABS_API_KEY']
MODEL=sys.argv[1] if len(sys.argv)>1 else 'eleven_v4'
LINES={'juno':"Wait... why do onions make me cry? I'm not even sad!",
'max':"Easy. Onions are sad, and it's contagious. Trust me, I'm basically a scientist.",
'fern':"Mmm... wrong again, Max. Cutting an onion releases a gas that stings your eyes. Your tears just wash it away."}
SET={'juno':dict(stability=0.3,similarity_boost=0.75,style=0.6,use_speaker_boost=True,speed=1.08),
'max':dict(stability=0.3,similarity_boost=0.75,style=0.55,use_speaker_boost=True,speed=1.05),
'fern':dict(stability=0.6,similarity_boost=0.8,style=0.2,use_speaker_boost=True,speed=0.9)}
C={'juno':[('Jessica','cgSgspJ2msm6clMCkdW9'),('Laura','FGY2WhTYpPnrIDTdsKH5'),('Liam','TX3LPaxmHKxFdv7VOQHJ')],
'max':[('Charlie','IKne3meq5aSn9XLyUdCD'),('Harry','SOYHLrjzK2X1ezoPC6cr'),('Callum','N2lVS1w4EtoT3dr4eOWO')],
'fern':[('Lily','pFZP5JQG7iQjIQuC4Bku'),('River','SAz9YHcvj6GT2YYXdXww'),('Bill','pqHfZKP75CvOlQylNhV4')]}
out={}
for ch,vs in C.items():
  out[ch]=[]
  for i,(n,vid) in enumerate(vs,1):
    f=f'candidates/{ch}-{i}-{n.lower()}.mp3'
    body=json.dumps({'text':LINES[ch],'model_id':MODEL,'voice_settings':SET[ch]}).encode()
    r=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128',body,{'xi-api-key':KEY,'Content-Type':'application/json','Accept':'audio/mpeg'})
    try:
      d=urllib.request.urlopen(r).read(); open(f,'wb').write(d); print('ok',f,len(d))
    except urllib.error.HTTPError as e:
      print('ERR',f,e.code,e.read()[:300]); sys.exit(1)
    out[ch].append(dict(name=n,voice_id=vid,model_id=MODEL,voice_settings=SET[ch],file=f))
json.dump(out,open('scripts/cands.json','w'),indent=1)
