"""Ep01 timeline: lines.json + real VO durations -> timeline.json (segments + Pip beak track), music.json.
Frames are absolute at 30 fps. SFX atFrame values are word-synced from alignment/<ID>.json.

Also shorts-lines.json -> shorts-timeline.json: {"S2": plan, "S3": plan}, one plan per Short (1080x1920), each
{fps, width, height, durationFrames, crossfadeFrames, segments, music, sfx} like short1.json, so check_mix.py works
on it (--plan S2). A Shorts line whose tts equals an episode line's reuses that line's VO (field `src`).
Usage: python3 build_timeline.py [episode|shorts ...]   (default: both)"""
import json, math, os, re, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))   # = P (bible-stories/)
EP = f'{ROOT}/episodes/ep01-in-the-beginning'
PUB = f'{ROOT}/public'
EPN = 'ep01'
FPS = 30
# Controller may add holds here (seconds, after the named line). Empty by default.
EXTRA_GAPS = {'1.2': 0.6, '8.5': 1.0, '9.3': 0.8, '9.4': 1.0, '11.1': 3.0}
VOWELS = set('aeiouAEIOU')


def plan_segments(lines, vo_seconds, fps=30, lead_in=0.3, line_gap=0.35, beat_gap=0.7, title_frames=150,
                  end_hold_frames=150, extra_gaps=None):
    """lines: script-order dicts with id, beat, speaker. vo_seconds: id -> seconds. Inserts the title segment
    after the last beat-0 line and an 'end' hold segment after the last line. Contiguous integer frames.
    A line's segment = lead-in (first line only) + ceil(vo*fps) + gap (line_gap in-beat, beat_gap across beats,
    0 after the last line) + extra_gaps[id]."""
    extra_gaps = dict(extra_gaps or {})
    ids = [l['id'] for l in lines]
    unknown = set(extra_gaps) - set(ids)
    if unknown:
        raise KeyError(f'extra_gaps for unknown line ids: {sorted(unknown)}')
    last_zero = max((i for i, l in enumerate(lines) if l['beat'] == '0'), default=None)
    segs, f0 = [], 0

    def add(seg):
        nonlocal f0
        seg['startFrame'] = f0
        segs.append(seg)
        f0 += seg['durationFrames']

    for i, l in enumerate(lines):
        lead = round(lead_in * fps) if i == 0 else 0
        vo_frames = math.ceil(vo_seconds[l['id']] * fps)
        if i == len(lines) - 1:
            gap = 0
        elif lines[i + 1]['beat'] == l['beat']:
            gap = round(line_gap * fps)
        else:
            gap = round(beat_gap * fps)
        gap += round(extra_gaps.get(l['id'], 0.0) * fps)
        seg = {'id': l['id'], 'kind': 'vo', 'beat': l['beat'], 'speaker': l['speaker'],
               'durationFrames': lead + vo_frames + gap, 'audio': f"{EPN}/vo/{l['id']}.wav",
               'voDurationSec': round(vo_seconds[l['id']], 3)}
        add(seg)
        seg['voStartFrame'] = seg['startFrame'] + lead
        if i == last_zero:
            add({'id': 'T', 'kind': 'title', 'beat': 'T', 'durationFrames': title_frames})
    add({'id': 'E', 'kind': 'end', 'beat': 'E', 'durationFrames': end_hold_frames})
    order = ['id', 'kind', 'beat', 'speaker', 'startFrame', 'durationFrames', 'audio', 'voStartFrame', 'voDurationSec']
    return [{k: s[k] for k in order if k in s} for s in segs]


def mouth_track(alignment, fps):
    """Per-frame beak openness 0..1. A frame is 'active' if any non-space character overlaps it; vowel -> 1.0,
    consonant -> 0.5, punctuation -> 0; max over the frame's characters, then a 3-frame moving average,
    clamped, then frames with no non-space character overlap are forced to exactly 0."""
    cs = alignment['characters']
    st = alignment['character_start_times_seconds']
    en = alignment['character_end_times_seconds']
    n = math.ceil(max(en) * fps) + 1
    raw, active = [0.0] * n, [False] * n
    for c, s, e in zip(cs, st, en):
        if c.isspace():
            continue
        v = 1.0 if c in VOWELS else (0.5 if c.isalpha() else 0.0)
        f0 = max(0, int(math.floor(s * fps)))
        f1 = min(n - 1, int(math.ceil(e * fps)) - 1)
        for f in range(f0, max(f0, f1) + 1):
            if s < (f + 1) / fps and e > f / fps:
                active[f] = True
                raw[f] = max(raw[f], v)
    out = []
    for f in range(n):
        w = [raw[j] for j in (f - 1, f, f + 1) if 0 <= j < n]
        v = sum(w) / 3.0  # edges: missing neighbours count as 0
        out.append(round(min(1.0, max(0.0, v)), 3) if active[f] else 0.0)
    return out


def attach_mouths(segs, alignments, fps=30):
    """alignments: id -> alignment dict (times already relative to the trimmed wav). Pip vo segments only."""
    for s in segs:
        if s['kind'] == 'vo' and s['speaker'] == 'pip':
            s['mouth'] = mouth_track(alignments[s['id']], fps)
    return segs


# ---------- real-data build ----------

def probe(path):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', path]).decode())


def norm(w):
    return re.sub(r"[^a-z']", '', w.lower())


def load_words(bid):
    return json.load(open(f'{EP}/alignment/{bid}.json'))['words']


def trimmed_alignment(bid):
    a = json.load(open(f'{EP}/alignment/{bid}.json'))
    off = a['trimOffsetSec']
    r = a['rawAlignment']
    return {'characters': r['characters'],
            'character_start_times_seconds': [max(0.0, t - off) for t in r['character_start_times_seconds']],
            'character_end_times_seconds': [max(0.0, t - off) for t in r['character_end_times_seconds']]}


def place_sfx(segs, flen):
    S = {s['id']: s for s in segs}
    for s in segs:
        s['sfx'] = []

    def add(bid, name, at, volume):
        S[bid]['sfx'].append({'file': f'{EPN}/sfx/{name}.wav', 'atFrame': int(at), 'volume': volume,
                              'durationFrames': min(flen[name], S[bid]['startFrame'] + S[bid]['durationFrames'] - int(at))})

    st = lambda bid, off=0: S[bid]['startFrame'] + off

    def w(bid, word, nth=0, last=False):
        ws = [x for x in load_words(bid) if norm(x['word']).startswith(norm(word))]
        h = ws[-1] if last else ws[nth]
        return S[bid]['voStartFrame'] + round(h['start'] * FPS)

    add('T', 'paper-pop', st('T', 4), 0.3)
    add('1.1', 'paper-rustle', st('1.1', 2), 0.25)
    add('2.1', 'light-shimmer', w('2.1', 'light', nth=0), 0.3)        # "Let there be light"
    for lid, word in (('2.3', 'first'), ('3.4', 'second'), ('4.6', 'third'), ('5.5', 'fourth'),
                      ('6.7', 'fifth'), ('8.6', 'sixth')):
        add(lid, 'paper-pop', w(lid, word), 0.3)                     # the day number drops in
    add('9.2', 'paper-pop', w('9.2', 'seventh'), 0.3)
    for lid in ('3.1', '4.1', '5.1', '6.1', '7.1', '8.1', '9.1'):
        add(lid, 'paper-rustle', st(lid, 2), 0.25)                   # scene change
    add('11.3', 'paper-rustle', st('11.3', 2), 0.25)                 # memory verse card
    add('E', 'page-settle', st('E', 20), 0.3)
    return segs


def music_cues(segs, mlen):
    S = {s['id']: s for s in segs}
    st = lambda i: S[i]['startFrame']
    en = lambda i: S[i]['startFrame'] + S[i]['durationFrames']
    m = lambda n: f'{EPN}/music/{n}.mp3'
    # bed runs from the title to the start of the end card (loops if shorter), end variation under the end card
    return [
        {'file': m('sting-title'), 'startFrame': st('T'), 'durationFrames': min(mlen['sting-title'], en('T') - st('T')),
         'volume': 0.12, 'duckUnderVo': True, 'note': 'title sting'},
        {'file': m('bed'), 'startFrame': st('T'), 'durationFrames': st('E') - st('T'),
         'volume': 0.1, 'duckUnderVo': True, 'loop': True, 'fadeInFrames': 60, 'fadeOutFrames': 45,
         'note': 'warm music-box bed, title to end card'},
        {'file': m('end-soft'), 'startFrame': st('E'), 'durationFrames': min(mlen['end-soft'], en('E') - st('E')),
         'volume': 0.1, 'duckUnderVo': True, 'fadeOutFrames': 45, 'note': 'softer end variation'},
    ]


def main():
    data = json.load(open(f'{EP}/lines.json'))
    lines = data['lines']
    vo = {l['id']: probe(f"{PUB}/{EPN}/vo/{l['id']}.wav") for l in lines}
    segs = plan_segments(lines, vo, extra_gaps=EXTRA_GAPS)
    flen = {n: math.ceil(probe(f'{PUB}/{EPN}/sfx/{n}.wav') * FPS)
            for n in ('paper-rustle', 'paper-pop', 'light-shimmer', 'page-settle')}
    mlen = {n: math.floor(probe(f'{PUB}/{EPN}/music/{n}.mp3') * FPS) for n in ('sting-title', 'end-soft')}
    place_sfx(segs, flen)
    attach_mouths(segs, {l['id']: trimmed_alignment(l['id']) for l in lines if l['speaker'] == 'pip'}, FPS)
    cap = {l['id']: l['caption'] for l in lines}
    for s in segs:
        if s['kind'] == 'vo':
            s['caption'] = cap[s['id']]
    json.dump(segs, open(f'{EP}/timeline.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    json.dump(music_cues(segs, mlen), open(f'{EP}/music.json', 'w'), indent=2)
    total = segs[-1]['startFrame'] + segs[-1]['durationFrames']
    for s in segs:
        for x in s['sfx']:
            over = x['atFrame'] + x['durationFrames'] - (s['startFrame'] + s['durationFrames'])
            if over > 0:
                print('overrun', s['id'], x['file'], '+', over)
    print('totalFrames', total, 'sec', round(total / FPS, 2), f'({int(total / FPS // 60)}:{total / FPS % 60:05.2f})')
    for s in segs:
        print(s['id'], s['kind'], s['startFrame'], s['durationFrames'], s.get('voDurationSec', ''))
    return segs


# ---------- Shorts 2 and 3 ----------
SHORT_FPS = 30
SHORT_XF = 10
SHORT_CFG = {  # per Short: lead-in (s), gap between lines (s), extra hold after a line (s), end card frames
    'S2': {'lead_in': 0.5, 'line_gap': 0.4, 'extra': {'S2.1': 0.3, 'S2.2': 0.2, 'S2.3': 0.3, 'S2.4': 0.4, 'S2.5': 0.3},
           'card': 135},
    'S3': {'lead_in': 0.6, 'line_gap': 0.4, 'extra': {'S3.1': 0.3, 'S3.2': 0.2, 'S3.3': 0.5, 'S3.4': 0.3},
           'card': 105},
}
MEMORY_VERSE = 'In the beginning, God created the heavens and the earth.'


def plan_short(lines, vo_seconds, fps=30, lead_in=0.5, line_gap=0.4, extra=None, card_frames=135):
    """Contiguous integer-frame segments for one Short: one vo segment per line (lead-in before the first, then
    ceil(vo*fps) + gap + extra[id]), then a CARD segment. No title / end hold."""
    extra = dict(extra or {})
    unknown = set(extra) - {l['id'] for l in lines}
    if unknown:
        raise KeyError(f'extra for unknown line ids: {sorted(unknown)}')
    segs, f0 = [], 0
    for i, l in enumerate(lines):
        lead = round(lead_in * fps) if i == 0 else 0
        dur = lead + math.ceil(vo_seconds[l['id']] * fps) + round(line_gap * fps) + round(extra.get(l['id'], 0) * fps)
        segs.append({'id': l['id'], 'kind': 'vo', 'beat': l['beat'], 'speaker': l['speaker'], 'startFrame': f0,
                     'durationFrames': dur, 'voStartFrame': f0 + lead, 'voDurationSec': round(vo_seconds[l['id']], 3)})
        f0 += dur
    segs.append({'id': 'CARD', 'kind': 'card', 'beat': lines[0]['beat'], 'startFrame': f0, 'durationFrames': card_frames})
    return segs


def word_frames(words, vo_start, fps=30):
    return [{'word': w['word'], 'startFrame': vo_start + round(w['start'] * fps), 'endFrame': vo_start + round(w['end'] * fps)}
            for w in words]


def verse_words(words, verse=MEMORY_VERSE):
    """Indices of the verse's words inside a line's alignment words (punctuation and quotes ignored)."""
    toks = [norm(t) for t in verse.split()]
    ws = [norm(w['word']) for w in words]
    for i in range(len(ws) - len(toks) + 1):
        if ws[i:i + len(toks)] == toks:
            return list(range(i, i + len(toks)))
    raise ValueError('verse not found in alignment words')


def build_shorts():
    ep = {l['tts']: l['id'] for l in json.load(open(f'{EP}/lines.json'))['lines']}
    lines = json.load(open(f'{EP}/shorts-lines.json'))['lines']
    src = {l['id']: ep.get(l['tts'], l['id']) for l in lines}
    vo = {l['id']: probe(f"{PUB}/{EPN}/vo/{src[l['id']]}.wav") for l in lines}
    flen = {n: math.ceil(probe(f'{PUB}/{EPN}/sfx/{n}.wav') * SHORT_FPS)
            for n in ('paper-rustle', 'paper-pop', 'light-shimmer', 'page-settle')}
    out = {}
    for key, cfg in SHORT_CFG.items():
        ls = [l for l in lines if l['beat'] == key]
        segs = plan_short(ls, vo, SHORT_FPS, cfg['lead_in'], cfg['line_gap'], cfg['extra'], cfg['card'])
        L = {l['id']: l for l in ls}
        for s in segs:
            if s['kind'] != 'vo':
                continue
            l, sid = L[s['id']], src[s['id']]
            s['audio'] = f'{EPN}/vo/{sid}.wav'
            s['src'] = sid
            s['caption'] = l['caption']
            ws = load_words(sid)
            s['words'] = word_frames(ws, s['voStartFrame'], SHORT_FPS)
            if l.get('quote') == MEMORY_VERSE:
                s['verseWords'] = verse_words(ws)
                s['refFrame'] = next(w['startFrame'] for w in s['words'] if norm(w['word']).startswith('genesis'))
        attach_mouths(segs, {s['id']: trimmed_alignment(s['src']) for s in segs
                             if s['kind'] == 'vo' and s['speaker'] == 'pip'}, SHORT_FPS)
        S = {s['id']: s for s in segs}
        card = S['CARD']['startFrame']
        total = card + S['CARD']['durationFrames']

        def at_word(sid, word, nth=0):
            return [w for w in S[sid]['words'] if norm(w['word']).startswith(norm(word))][nth]['startFrame']

        def sfx(name, at, vol):
            return {'file': f'{EPN}/sfx/{name}.wav', 'atFrame': int(at), 'volume': vol,
                    'durationFrames': min(flen[name], total - int(at))}
        fx = [sfx('page-settle', card + 6, 0.3), sfx('paper-pop', card + 22, 0.3)]
        if key == 'S2':
            fx += [sfx('light-shimmer', at_word('S2.2', 'light'), 0.2),     # "Let there be light"
                   sfx('paper-pop', at_word('S2.2', 'first') - 4, 0.25),    # Day 1 card drops
                   sfx('paper-pop', at_word('S2.3', 'god') - 2, 0.25)]      # Day 4 card drops ("God made the sun on day four")
        else:
            fx += [sfx('paper-rustle', S['S3.2']['startFrame'], 0.2)]      # the card's words are wiped for the re-read
        out[key] = {
            'fps': SHORT_FPS, 'width': 1080, 'height': 1920, 'durationFrames': total, 'crossfadeFrames': SHORT_XF,
            'segments': segs,
            'music': [
                {'file': f'{EPN}/music/bed.mp3', 'startFrame': 0, 'durationFrames': card + SHORT_XF + 20, 'volume': 0.12,
                 'duckUnderVo': True, 'fadeInFrames': 20, 'fadeOutFrames': 40},
                {'file': f'{EPN}/music/end-soft.mp3', 'startFrame': card, 'durationFrames': S['CARD']['durationFrames'],
                 'volume': 0.1, 'duckUnderVo': False, 'fadeInFrames': 12, 'fadeOutFrames': 30},
            ],
            'sfx': sorted(fx, key=lambda x: x['atFrame']),
        }
        print(f'{key}: {total} frames = {total / SHORT_FPS:.2f} s')
        for s in segs:
            print(f"  {s['id']:5s} {s['kind']:5s} {s['startFrame']:5d} +{s['durationFrames']:4d}  vo {s.get('voDurationSec', '')}"
                  f"{'  (reuses ' + s['src'] + ')' if s.get('src', s['id']) != s['id'] else ''}")
    json.dump(out, open(f'{EP}/shorts-timeline.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    return out


if __name__ == '__main__':
    import sys
    parts = sys.argv[1:] or ['episode', 'shorts']
    if 'episode' in parts:
        main()
    if 'shorts' in parts:
        build_shorts()
