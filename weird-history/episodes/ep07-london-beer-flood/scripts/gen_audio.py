import os, json, sys, subprocess, urllib.request, urllib.error

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep07-london-beer-flood'
EPN = 'ep07'  # public/<EPN> prefix
EP = f'{ROOT}/episodes/{EP_DIR}'
PUB = f'{ROOT}/public/{EPN}'
RAW = f'{EP}/scripts/raw'
for d in (RAW, f'{PUB}/vo', f'{PUB}/sfx'):
    os.makedirs(d, exist_ok=True)
KEY = os.environ.get('ELEVENLABS_API_KEY') or sys.exit('ELEVENLABS_API_KEY not set')  # env only; never printed
VOICE = 'JBFqnCBsd6RMkjVDRZzb'  # George
SETTINGS = {'stability': 0.4, 'similarity_boost': 0.75, 'style': 0.5, 'use_speaker_boost': True, 'speed': 1.05}
data = json.load(open(f'{EP}/lines.json'))


def post(url, body, out):
    r = urllib.request.Request(url, json.dumps(body).encode(),
                               {'xi-api-key': KEY, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    try:
        data = urllib.request.urlopen(r, timeout=60).read()
    except urllib.error.HTTPError as e:
        print('ERR', out, e.code, e.read()[:200])
        sys.exit(1)
    except urllib.error.URLError as e:
        print('ERR', out, 'network', e.reason)
        sys.exit(1)
    if not data:
        print('ERR', out, 'empty response')
        sys.exit(1)
    tmp = out + '.tmp'
    open(tmp, 'wb').write(data)
    os.replace(tmp, out)


def run(*a):
    subprocess.run(a, check=True, capture_output=True)


def ffmpeg_to(dst, *args):
    """Run ffmpeg into a temp file, then rename, so a failure never leaves a partial wav."""
    tmp = dst + '.tmp.wav'
    try:
        run('ffmpeg', '-y', *args, tmp)
        os.replace(tmp, dst)
    finally:
        if os.path.exists(tmp):
            os.remove(tmp)


def trim_wav(src, dst):
    af = ('silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,'
          'areverse,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,areverse')
    ffmpeg_to(dst, '-i', src, '-af', af, '-ar', '48000', '-ac', '2')


import shutil
for ep, names in (('ep01', ('slam', 'stamp', 'ding', 'whoosh')), ('ep04', ('wind', 'gavel'))):  # reused
    for n in names:
        dst = f'{PUB}/sfx/{n}.wav'
        if not os.path.exists(dst):
            shutil.copyfile(f'{ROOT}/public/{ep}/sfx/{n}.wav', dst)

chars = 0
for l in data['lines']:
    base = f"{l['n']:02d}"
    raw, wav = f'{RAW}/{base}.mp3', f'{PUB}/vo/{base}.wav'
    if not os.path.exists(raw):
        post(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128',
             {'text': l['tts'], 'model_id': 'eleven_v4', 'voice_settings': SETTINGS}, raw)
        chars += len(l['tts'])
        print('vo', base, len(l['tts']), flush=True)
    if not os.path.exists(wav):
        trim_wav(raw, wav)
for s in data['sfx']:
    raw, wav = f"{RAW}/{s['name']}.mp3", f"{PUB}/sfx/{s['name']}.wav"
    if not os.path.exists(raw):
        post('https://api.elevenlabs.io/v1/sound-generation',
             {'text': s['prompt'], 'duration_seconds': s['duration'], 'prompt_influence': 0.5}, raw)
        print('sfx', s['name'], flush=True)
    if not os.path.exists(wav):
        ffmpeg_to(wav, '-i', raw, '-ar', '48000', '-ac', '2')
print('TTS chars this run', chars)
