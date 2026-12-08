import os, json, sys, subprocess, urllib.request, urllib.error

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP = f'{ROOT}/episodes/ep08-max-headroom'
PUBROOT = f'{ROOT}/public'
RAW = f'{EP}/scripts/raw'
for d in (RAW, f'{PUBROOT}/ep08/vo', f'{PUBROOT}/ep08/sfx', f'{PUBROOT}/shared/sfx'):
    os.makedirs(d, exist_ok=True)
KEY = os.environ.get('ELEVENLABS_API_KEY') or sys.exit('ELEVENLABS_API_KEY not set')  # env only; never printed
VOICE = 'nPczCjzI2devNBz1zQrb'  # Brian
SETTINGS = {'stability': 0.45, 'similarity_boost': 0.75, 'style': 0.35, 'use_speaker_boost': True, 'speed': 1.0}
data = json.load(open(f'{EP}/lines.json'))


def post(url, body, out):
    r = urllib.request.Request(url, json.dumps(body).encode(),
                               {'xi-api-key': KEY, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    try:
        d = urllib.request.urlopen(r, timeout=90).read()
    except urllib.error.HTTPError as e:
        print('ERR', out, e.code, e.read()[:200])
        sys.exit(1)
    except urllib.error.URLError as e:
        print('ERR', out, 'network', e.reason)
        sys.exit(1)
    if not d:
        print('ERR', out, 'empty response')
        sys.exit(1)
    tmp = out + '.tmp'
    open(tmp, 'wb').write(d)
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


def loopable(src, dst, xf=0.6):
    """Crossfade the tail into the head so the wav loops without a click: out = xfade(tail, head) + body."""
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                       '-of', 'csv=p=0', src]).decode())
    # loudnorm gates out beds this quiet (< -60 LUFS), so apply a measured static gain to reach -20 LUFS first
    m = subprocess.run(['ffmpeg', '-i', src, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    lufs = float(m.rsplit('I:', 1)[1].split()[0])
    gain = max(-30.0, min(60.0, -20.0 - lufs))  # may be negative for loud beds
    fc = (f'[0:a]volume={gain:.1f}dB,alimiter=limit=0.8,asplit=3[a][b][c];'
          f'[a]atrim={d - xf}:{d},asetpts=PTS-STARTPTS[tail];'
          f'[b]atrim=0:{xf},asetpts=PTS-STARTPTS[head];'
          f'[c]atrim={xf}:{d - xf},asetpts=PTS-STARTPTS[body];'
          f'[tail][head]acrossfade=d={xf}:c1=tri:c2=tri[x];[x][body]concat=n=2:v=0:a=1[o]')
    ffmpeg_to(dst, '-i', src, '-filter_complex', fc, '-map', '[o]', '-ar', '48000', '-ac', '2')


chars = 0
for l in data['lines']:
    base = f"{l['n']:02d}"
    raw, wav = f'{RAW}/{base}.mp3', f'{PUBROOT}/ep08/vo/{base}.wav'
    if not os.path.exists(raw):
        post(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128',
             {'text': l['tts'], 'model_id': 'eleven_v4', 'voice_settings': SETTINGS}, raw)
        chars += len(l['tts'])
        print('vo', base, len(l['tts']), flush=True)
    if not os.path.exists(wav):
        trim_wav(raw, wav)
for s in data['sfx']:
    key = s['name'].replace('/', '_')  # e.g. shared_stamp
    raw = f'{RAW}/{key}.mp3'
    wav = f"{PUBROOT}/{s['name'].split('/')[0]}/sfx/{s['name'].split('/')[1]}.wav"
    if os.path.exists(wav):  # shared foley already built (reuse, never regenerate)
        continue
    if not os.path.exists(raw):
        post('https://api.elevenlabs.io/v1/sound-generation',
             {'text': s['prompt'], 'duration_seconds': s['duration'], 'prompt_influence': 0.5}, raw)
        print('sfx', s['name'], flush=True)
    if not os.path.exists(wav):
        if s['name'] in ('shared/roomtone', 'ep08/tvstatic'):
            loopable(raw, wav)
        elif s.get('lead') or s.get('gain_db'):  # cut leading silence so the hit lands on its atFrame; optional gain
            ffmpeg_to(wav, '-i', raw, '-af', f"atrim=start={s.get('lead', 0)},asetpts=PTS-STARTPTS" + (f",volume={s['gain_db']}dB,alimiter=limit=0.9" if s.get('gain_db') else ''),
                      '-ar', '48000', '-ac', '2')
        elif s.get('trim'):  # API minimum is 0.5 s; cut to the requested length with a short fade
            ffmpeg_to(wav, '-i', raw, '-t', str(s['trim']), '-af', f"afade=t=out:st={s['trim'] - 0.05}:d=0.05",
                      '-ar', '48000', '-ac', '2')
        else:
            ffmpeg_to(wav, '-i', raw, '-ar', '48000', '-ac', '2')
print('TTS chars this run', chars)
