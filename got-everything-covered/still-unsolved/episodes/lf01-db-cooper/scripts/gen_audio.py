"""LF01 audio: VO (Brian, with-timestamps -> alignment/<ID>.json), SFX, music. Idempotent: skips existing files.
Usage: python3 gen_audio.py [vo|sfx|music ...]   (default: all)   --redo <ID> regenerates one VO line."""
import base64, json, os, re, shutil, subprocess, sys, urllib.error, urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP = f'{ROOT}/episodes/lf01-db-cooper'
PUB = f'{ROOT}/public/lf01'
RAW = f'{EP}/scripts/raw'
ALIGN = f'{EP}/alignment'
for d in (RAW, ALIGN, f'{PUB}/vo', f'{PUB}/sfx', f'{PUB}/music'):
    os.makedirs(d, exist_ok=True)
KEY = os.environ.get('ELEVENLABS_API_KEY') or sys.exit('ELEVENLABS_API_KEY not set')  # env only; never printed
VOICE = 'nPczCjzI2devNBz1zQrb'  # Brian
SETTINGS = {'stability': 0.45, 'similarity_boost': 0.75, 'style': 0.35, 'use_speaker_boost': True, 'speed': 1.0}
LUFS, TP = -16, -1.5
TRIM_KEEP = 0.05  # silenceremove keeps up to this much leading silence
data = json.load(open(f'{EP}/lines.json'))


class ApiError(Exception):
    pass


def request(url, body, accept):
    r = urllib.request.Request(url, json.dumps(body).encode(),
                               {'xi-api-key': KEY, 'Content-Type': 'application/json', 'Accept': accept})
    try:
        out = urllib.request.urlopen(r, timeout=300).read()
    except urllib.error.HTTPError as e:
        raise ApiError(f'HTTP {e.code} {e.read()[:300]!r}')
    except urllib.error.URLError as e:
        raise ApiError(f'network {e.reason}')
    if not out:
        raise ApiError('empty response')
    return out


def write_atomic(path, blob):
    tmp = path + '.tmp'
    open(tmp, 'wb').write(blob)
    os.replace(tmp, path)


def run(*a):
    return subprocess.run(a, check=True, capture_output=True)


def ffmpeg_to(dst, *args):
    tmp = dst + '.tmp.wav'
    try:
        run('ffmpeg', '-y', *args, tmp)
        os.replace(tmp, dst)
    finally:
        if os.path.exists(tmp):
            os.remove(tmp)


def measure_lufs(path):
    err = subprocess.run(['ffmpeg', '-nostats', '-i', path, '-af', 'ebur128', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', err)[-1])


def trim_wav(src, dst):
    """Trim silence, then normalise to LUFS (TP-limited). loudnorm (single or two-pass) undershoots short clips
    (-20 / -17 LUFS measured), so: gain to target, true-peak limiter at TP, re-measure and correct (2 rounds)."""
    trim = ('silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,'
            'areverse,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,areverse')
    lim = f'alimiter=limit={10 ** (TP / 20):.4f}:level=disabled:attack=2:release=50'
    t0, t1 = dst + '.t0.wav', dst + '.t1.wav'
    try:
        run('ffmpeg', '-y', '-i', src, '-af', trim, '-ar', '48000', '-ac', '2', t0)
        gain = LUFS - measure_lufs(t0)
        for _ in range(3):
            run('ffmpeg', '-y', '-i', t0, '-af', f'volume={gain:.3f}dB,{lim}', '-ar', '48000', '-ac', '2', t1)
            got = measure_lufs(t1)
            if abs(got - LUFS) <= 0.3:
                break
            gain += LUFS - got
        os.replace(t1, dst)
    finally:
        for p in (t0, t1):
            if os.path.exists(p):
                os.remove(p)


def lead_silence(src):
    """Seconds of leading silence in src at the trim threshold (what trim_wav removes, minus TRIM_KEEP)."""
    err = subprocess.run(['ffmpeg', '-i', src, '-af', 'silencedetect=n=-45dB:d=0.05', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    m = re.search(r'silence_start: (-?[\d.]+)\s*\n.*?silence_end: ([\d.]+)', err, re.S)
    if m and float(m.group(1)) <= 0.01:
        return max(0.0, float(m.group(2)) - TRIM_KEEP)
    return 0.0


def words(al, offset):
    out, cur = [], None
    for ch, s, e in zip(al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']):
        if ch.isspace():
            if cur:
                out.append(cur); cur = None
            continue
        if cur is None:
            cur = {'word': '', 'start': round(s - offset, 3)}
        cur['word'] += ch
        cur['end'] = round(e - offset, 3)
    if cur:
        out.append(cur)
    return out


def do_vo(redo=()):
    chars = 0
    for l in data['lines']:
        bid = l['id']
        raw, wav, aj = f'{RAW}/{bid}.mp3', f'{PUB}/vo/{bid}.wav', f'{ALIGN}/{bid}.json'
        if bid in redo:
            for p in (raw, wav, aj):
                if os.path.exists(p):
                    os.rename(p, p + '.old')
        if not os.path.exists(raw) or not os.path.exists(aj):
            resp = json.loads(request(
                f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128',
                {'text': l['tts'], 'model_id': 'eleven_v4', 'voice_settings': SETTINGS}, 'application/json'))
            write_atomic(raw, base64.b64decode(resp['audio_base64']))
            al = resp.get('alignment') or resp.get('normalized_alignment')
            off = lead_silence(raw)
            write_atomic(aj, json.dumps({
                'id': bid, 'tts': l['tts'],
                'note': 'Times are seconds. raw* = in the untrimmed TTS mp3; words[] are shifted by trimOffsetSec '
                        'to match public/lf01/vo/<ID>.wav (leading silence trimmed).',
                'trimOffsetSec': round(off, 3), 'words': words(al, off),
                'rawAlignment': al, 'rawNormalizedAlignment': resp.get('normalized_alignment')},
                ensure_ascii=False, indent=1).encode())
            chars += len(l['tts'])
            print('vo', bid, len(l['tts']), flush=True)
        if not os.path.exists(wav):
            trim_wav(raw, wav)
    print('TTS chars this run', chars)


def do_sfx():
    for ep, names in data['reusedSfx'].items():
        for n in names:
            dst = f'{PUB}/sfx/{n}.wav'
            if not os.path.exists(dst):
                shutil.copyfile(f'{ROOT}/public/{ep}/sfx/{n}.wav', dst)
    for s in data['sfx']:
        raw, wav = f"{RAW}/{s['name']}.mp3", f"{PUB}/sfx/{s['name']}.wav"
        if os.path.exists(wav):
            continue  # round 2: these were synthesised with ffmpeg (no credits); never overwrite
        if not os.path.exists(raw):
            write_atomic(raw, request('https://api.elevenlabs.io/v1/sound-generation',
                                      {'text': s['prompt'], 'duration_seconds': s['duration'], 'prompt_influence': 0.5},
                                      'audio/mpeg'))
            print('sfx', s['name'], flush=True)
        if not os.path.exists(wav):
            fade = s.get('fade')  # ambience: bake short fades so tiled repeats crossfade softly
            af = ['-af', f'afade=t=in:d={fade},areverse,afade=t=in:d={fade},areverse'] if fade else []
            ffmpeg_to(wav, '-i', raw, *af, '-ar', '48000', '-ac', '2')
    for d in data.get('derived', []):  # faded copies of reused ambiences (originals untouched)
        dst = f"{PUB}/sfx/{d['name']}.wav"
        if not os.path.exists(dst):
            f = d['fade']
            ffmpeg_to(dst, '-i', f"{PUB}/sfx/{d['src']}.wav",
                      '-af', f'afade=t=in:d={f},areverse,afade=t=in:d={f},areverse', '-ar', '48000', '-ac', '2')


def do_music():
    status = {}
    for m in data['music']:
        out = f"{PUB}/music/{m['name']}.mp3"
        if os.path.exists(out):
            status[m['name']] = 'exists'
            continue
        try:
            write_atomic(out, request('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128',
                                      {'prompt': m['prompt'], 'music_length_ms': m['length_ms'],
                                       'model_id': 'music_v1'}, 'audio/mpeg'))
            status[m['name']] = 'generated'
            print('music', m['name'], flush=True)
        except ApiError as e:
            status[m['name']] = f'FAILED: {e}'
            print('music', m['name'], 'FAILED', e, flush=True)
    json.dump(status, open(f'{EP}/scripts/music-status.json', 'w'), indent=2)


if __name__ == '__main__':
    args = sys.argv[1:]
    redo = ()
    if '--redo' in args:
        i = args.index('--redo'); redo = tuple(args[i + 1].split(',')); args = args[:i] + args[i + 2:]
    parts = args or ['vo', 'sfx']  # music is opt-in: `gen_audio.py music` (needs credits; dropped in round 2)
    try:
        if 'vo' in parts: do_vo(redo)
        if 'sfx' in parts: do_sfx()
    except ApiError as e:
        sys.exit(f'ERR {e}')
    if 'music' in parts: do_music()
