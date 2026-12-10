"""Ep01 audio: VO (narrator Maria Moody / Pip Teddy Twinkle, with-timestamps -> alignment/<ID>.json), SFX, music.
Idempotent: skips existing files.
Usage: python3 gen_audio.py [vo|sfx|music|shorts ...]   (default: vo sfx music)   --redo <ID>[,<ID>] regenerates VO lines.
`shorts` voices shorts-lines.json (Shorts 2 and 3, ids S2.n / S3.n). A Shorts line whose tts is identical to an
episode line reuses that line's VO and alignment (no TTS call); see shorts_vo_source()."""
import base64, json, os, re, shutil, subprocess, sys, urllib.error, urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))   # = bible-stories/
EP = f'{ROOT}/episodes/ep01-in-the-beginning'
PUB = f'{ROOT}/public/ep01'
RAW = f'{EP}/scripts/raw'
ALIGN = f'{EP}/alignment'
for d in (RAW, ALIGN, f'{PUB}/vo', f'{PUB}/sfx', f'{PUB}/music'):
    os.makedirs(d, exist_ok=True)
KEY = os.environ.get('ELEVENLABS_API_KEY') or sys.exit('ELEVENLABS_API_KEY not set')  # env only; never printed
VOICES = {'narrator': 'wGcFBfKz5yUQqhqr0mVy',   # Maria Moody
          'pip': 'XjGYkUkzth8BPs29fmcV'}         # Teddy Twinkle
SETTINGS = {
    'narrator': {'stability': 0.55, 'similarity_boost': 0.8, 'style': 0.25, 'use_speaker_boost': True, 'speed': 0.92},
    'pip': {'stability': 0.3, 'similarity_boost': 0.75, 'style': 0.6, 'use_speaker_boost': True, 'speed': 1.05},
}
# Per-line overrides (merged over the speaker settings) and optional seeds. Filled in during listen-check tuning.
LINE_SETTINGS = {  # 1.4 must read curious and hushed, not scared: steadier, less emotive, a touch slower
    '1.4': {'stability': 0.5, 'style': 0.35, 'speed': 0.95},
    'S3.3': {'speed': 0.7, 'stability': 0.7},  # Short 3: the verse again, slowest allowed speed, for kids to say along
}
LINE_SEED = {'1.4': 7}
# Phrase pauses added after trimming (TTS speed bottoms out at 0.7 and barely slows the read): word index -> seconds
# of silence inserted just before that word. The alignment (words + rawAlignment) is shifted to match.
# S3.3: "In the beginning, | God created the heavens | and the earth. || Genesis, chapter one, verse one."
PAUSE_BEFORE = {'S3.3': {3: 0.4, 7: 0.4, 10: 0.5}}
MODEL = 'eleven_v4'
LUFS, TP = -16, -1.5
TRIM_KEEP = 0.05  # silenceremove keeps up to this much leading silence
data = json.load(open(f'{EP}/lines.json'))
shorts = json.load(open(f'{EP}/shorts-lines.json'))


def shorts_vo_source():
    """Shorts line id -> the id whose VO it uses: an episode line with identical tts, else itself."""
    ep_tts = {l['tts']: l['id'] for l in data['lines']}
    return {l['id']: ep_tts.get(l['tts'], l['id']) for l in shorts['lines']}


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


def do_vo(redo=(), lines=None):
    chars = 0
    for l in (data['lines'] if lines is None else lines):
        bid = l['id']
        raw, wav, aj = f'{RAW}/{bid}.mp3', f'{PUB}/vo/{bid}.wav', f'{ALIGN}/{bid}.json'
        if bid in redo:
            for p in (raw, wav, aj):
                if os.path.exists(p):
                    os.replace(p, p + '.old')
        if not os.path.exists(raw) or not os.path.exists(aj):
            sp = l['speaker']
            settings = {**SETTINGS[sp], **LINE_SETTINGS.get(bid, {})}
            body = {'text': l['tts'], 'model_id': MODEL, 'voice_settings': settings}
            if bid in LINE_SEED:
                body['seed'] = LINE_SEED[bid]
            resp = json.loads(request(
                f'https://api.elevenlabs.io/v1/text-to-speech/{VOICES[sp]}/with-timestamps?output_format=mp3_44100_128',
                body, 'application/json'))
            write_atomic(raw, base64.b64decode(resp['audio_base64']))
            al = resp.get('alignment') or resp.get('normalized_alignment')
            off = lead_silence(raw)
            write_atomic(aj, json.dumps({
                'id': bid, 'speaker': sp, 'tts': l['tts'], 'settings': settings, 'seed': LINE_SEED.get(bid),
                'note': 'Times are seconds. raw* = in the untrimmed TTS mp3; words[] are shifted by trimOffsetSec '
                        'to match public/ep01/vo/<ID>.wav (leading silence trimmed).',
                'trimOffsetSec': round(off, 3), 'words': words(al, off),
                'rawAlignment': al, 'rawNormalizedAlignment': resp.get('normalized_alignment')},
                ensure_ascii=False, indent=1).encode())
            chars += len(l['tts'])
            print('vo', bid, len(l['tts']), flush=True)
        if not os.path.exists(wav):
            trim_wav(raw, wav)
        if bid in PAUSE_BEFORE:
            add_pauses(bid, wav, aj, PAUSE_BEFORE[bid])
    print('TTS chars this run', chars)


PAUSE_FADE = 0.02  # s: fade out / in at each cut so no click


def add_pauses(bid, wav, aj, pauses):
    """Insert silence before chosen words of a trimmed VO wav (short fades at each cut); shift its alignment.
    Always rebuilt from the pristine trimmed wav (RAW/<ID>.trimmed.wav) and the unpaused alignment kept in the json,
    so the pause plan can be changed without a new TTS call. Idempotent."""
    a = json.load(open(aj))
    want = {'pauses': {str(k): v for k, v in pauses.items()}, 'fade': PAUSE_FADE}
    if a.get('pausesApplied') == want:
        return
    pristine = f'{RAW}/{bid}.trimmed.wav'
    if 'unpaused' not in a:
        if a.get('pausesApplied'):
            raise SystemExit(f'{bid}: paused alignment without an unpaused copy; regenerate with --redo {bid}')
        shutil.copyfile(wav, pristine)
        a['unpaused'] = {k: a.get(k) for k in ('words', 'rawAlignment', 'rawNormalizedAlignment')}
    a.update(json.loads(json.dumps(a['unpaused'])))
    ws = a['words']
    cuts = sorted((ws[i]['start'] - 0.04, sec) for i, sec in pauses.items())   # just before the word starts
    edges = [0.0] + [c for c, _ in cuts]
    parts, filt = [], []
    for n, t0 in enumerate(edges):
        t1 = edges[n + 1] if n + 1 < len(edges) else None
        end = f':end={t1:.3f}' if t1 is not None else ''
        fx = ',asetpts=PTS-STARTPTS'
        if n > 0:
            fx += f',afade=t=in:st=0:d={PAUSE_FADE}'
        if t1 is not None:
            fx += f',afade=t=out:st={t1 - t0 - PAUSE_FADE:.3f}:d={PAUSE_FADE}'
        filt.append(f'[0:a]atrim=start={t0:.3f}{end}{fx}[p{n}]')
        parts.append(f'[p{n}]')
        if t1 is not None:
            filt.append(f'anullsrc=r=48000:cl=stereo,atrim=duration={cuts[n][1]:.3f}[s{n}]')
            parts.append(f'[s{n}]')
    filt.append(''.join(parts) + f'concat=n={len(parts)}:v=0:a=1[out]')
    tmp = wav + '.pause.wav'
    run('ffmpeg', '-y', '-i', pristine, '-filter_complex', ';'.join(filt), '-map', '[out]', '-ar', '48000', '-ac', '2', tmp)

    def shift(t):  # trim-relative time -> time in the paused wav
        return round(t + sum(sec for c, sec in cuts if t >= c), 3)
    for w in ws:
        w['start'], w['end'] = shift(w['start']), shift(w['end'])
    off = a['trimOffsetSec']
    for key in ('rawAlignment', 'rawNormalizedAlignment'):
        r = a.get(key)
        if r:
            for k in ('character_start_times_seconds', 'character_end_times_seconds'):
                r[k] = [round(shift(t - off) + off, 3) for t in r[k]]
    a['pausesApplied'] = want
    if 'Phrase pauses' not in a['note']:
        a['note'] += (' Phrase pauses were inserted after trimming (pausesApplied: word index -> seconds); words and '
                      'rawAlignment include them; "unpaused" keeps the originals.')
    write_atomic(aj, json.dumps(a, ensure_ascii=False, indent=1).encode())
    os.replace(tmp, wav)


SFX = [  # all short and quiet; composition sets volume (<= 0.3)
    {'name': 'paper-rustle', 'duration': 1.2, 'prompt': 'very soft gentle rustle of a thin paper sheet being moved, '
     'quiet, close, delicate, no music'},
    {'name': 'paper-pop', 'duration': 0.8, 'prompt': 'one soft gentle paper pop, a small paper cutout snapping '
     'into place, quiet, dry, delicate'},
    {'name': 'light-shimmer', 'duration': 3.0, 'prompt': 'gentle warm magical light shimmer, soft glowing chime '
     'swell, airy, quiet, soothing, no melody'},
    {'name': 'page-settle', 'duration': 1.5, 'prompt': 'a book page settling down softly, quiet paper '
     'rustle then a gentle stillness, delicate'},
]
MUSIC = [
    {'name': 'bed', 'length_ms': 120000, 'prompt': 'gentle warm simple music box and soft acoustic guitar lullaby '
     'for a children\'s Bible story, slow, calm, tender, sparse, no vocals, no drums, loopable'},
    {'name': 'sting-title', 'length_ms': 5000, 'prompt': 'short warm music box title sting, a few soft rising '
     'notes resolving gently, children\'s storybook, no vocals'},
    {'name': 'end-soft', 'length_ms': 20000, 'prompt': 'very soft gentle music box and acoustic guitar ending, '
     'slow tender lullaby fade, children\'s storybook, no vocals'},
]


def do_sfx():
    for s in SFX:
        raw, wav = f"{RAW}/{s['name']}.mp3", f"{PUB}/sfx/{s['name']}.wav"
        if not os.path.exists(raw):
            write_atomic(raw, request('https://api.elevenlabs.io/v1/sound-generation',
                                      {'text': s['prompt'], 'duration_seconds': s['duration'], 'prompt_influence': 0.5},
                                      'audio/mpeg'))
            print('sfx', s['name'], flush=True)
        if not os.path.exists(wav):
            ffmpeg_to(wav, '-i', raw, '-ar', '48000', '-ac', '2')


def do_music():
    status = {}
    for m in MUSIC:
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
    parts = args or ['vo', 'sfx', 'music']
    try:
        if 'vo' in parts: do_vo(redo)
        if 'shorts' in parts:
            src = shorts_vo_source()
            do_vo(redo, [l for l in shorts['lines'] if src[l['id']] == l['id']])
            print('shorts reuse', {k: v for k, v in src.items() if k != v})
        if 'sfx' in parts: do_sfx()
    except ApiError as e:
        sys.exit(f'ERR {e}')
    if 'music' in parts: do_music()
