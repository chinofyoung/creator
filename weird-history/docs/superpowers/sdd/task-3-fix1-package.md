# Task 3 fix round 1 diff
diff --color -ruN -x r docs/superpowers/sdd/snap/fix3-episodes/ep01-emu-war/scripts/build_timeline.py episodes/ep01-emu-war/scripts/build_timeline.py
--- docs/superpowers/sdd/snap/fix3-episodes/ep01-emu-war/scripts/build_timeline.py	2026-12-07 10:39:38
+++ episodes/ep01-emu-war/scripts/build_timeline.py	2026-12-07 10:39:47
@@ -60,9 +60,10 @@
         bt['vo'] = f"ep01/vo/{l['n']:02d}.wav"
     order = ['n', 'caption', 'vo', 'voDurationSec', 'startFrame', 'durationInFrames', 'voStartFrame', 'sfx']
     tl['beats'] = [{k: b[k] for k in order} for b in tl['beats']]
-    for b in tl['beats']:
-        for x in b['sfx']:
-            assert probe(x['file']) > 0
+    all_sfx = [x for b in tl['beats'] for x in b['sfx']] + tl['endCard'].get('sfx', [])
+    for x in all_sfx:
+        if probe(x['file']) <= 0:
+            raise SystemExit(f"missing or empty sfx: {x['file']}")
     json.dump(tl, open(f'{EP}/timeline.json', 'w'), indent=2, ensure_ascii=False)
     print('totalFrames', tl['totalFrames'], 'sec', round(tl['totalFrames'] / FPS, 2))
     for b in tl['beats']:
diff --color -ruN -x r docs/superpowers/sdd/snap/fix3-episodes/ep01-emu-war/scripts/gen_audio.py episodes/ep01-emu-war/scripts/gen_audio.py
--- docs/superpowers/sdd/snap/fix3-episodes/ep01-emu-war/scripts/gen_audio.py	2026-12-07 10:39:38
+++ episodes/ep01-emu-war/scripts/gen_audio.py	2026-12-07 10:39:47
@@ -6,7 +6,7 @@
 RAW = f'{EP}/scripts/raw'
 for d in (RAW, f'{PUB}/vo', f'{PUB}/sfx'):
     os.makedirs(d, exist_ok=True)
-KEY = os.environ['ELEVENLABS_API_KEY']  # env only; never printed
+KEY = os.environ.get('ELEVENLABS_API_KEY') or sys.exit('ELEVENLABS_API_KEY not set')  # env only; never printed
 VOICE = 'JBFqnCBsd6RMkjVDRZzb'  # George
 SETTINGS = {'stability': 0.4, 'similarity_boost': 0.75, 'style': 0.5, 'use_speaker_boost': True, 'speed': 1.05}
 data = json.load(open(f'{EP}/lines.json'))
@@ -16,20 +16,40 @@
     r = urllib.request.Request(url, json.dumps(body).encode(),
                                {'xi-api-key': KEY, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
     try:
-        open(out, 'wb').write(urllib.request.urlopen(r).read())
+        data = urllib.request.urlopen(r, timeout=60).read()
     except urllib.error.HTTPError as e:
         print('ERR', out, e.code, e.read()[:200])
         sys.exit(1)
+    except urllib.error.URLError as e:
+        print('ERR', out, 'network', e.reason)
+        sys.exit(1)
+    if not data:
+        print('ERR', out, 'empty response')
+        sys.exit(1)
+    tmp = out + '.tmp'
+    open(tmp, 'wb').write(data)
+    os.replace(tmp, out)
 
 
 def run(*a):
     subprocess.run(a, check=True, capture_output=True)
 
 
+def ffmpeg_to(dst, *args):
+    """Run ffmpeg into a temp file, then rename, so a failure never leaves a partial wav."""
+    tmp = dst + '.tmp.wav'
+    try:
+        run('ffmpeg', '-y', *args, tmp)
+        os.replace(tmp, dst)
+    finally:
+        if os.path.exists(tmp):
+            os.remove(tmp)
+
+
 def trim_wav(src, dst):
     af = ('silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,'
           'areverse,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,areverse')
-    run('ffmpeg', '-y', '-i', src, '-af', af, '-ar', '48000', '-ac', '2', dst)
+    ffmpeg_to(dst, '-i', src, '-af', af, '-ar', '48000', '-ac', '2')
 
 
 chars = 0
@@ -50,5 +70,5 @@
              {'text': s['prompt'], 'duration_seconds': s['duration'], 'prompt_influence': 0.5}, raw)
         print('sfx', s['name'], flush=True)
     if not os.path.exists(wav):
-        run('ffmpeg', '-y', '-i', raw, '-ar', '48000', '-ac', '2', wav)
+        ffmpeg_to(wav, '-i', raw, '-ar', '48000', '-ac', '2')
 print('TTS chars this run', chars)
