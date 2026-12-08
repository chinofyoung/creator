"""LF01 timeline: VO beats + title/chapter/end cards -> timeline.json (segments), music.json (music cues).
SFX atFrame values are absolute composition frames, word-synced from alignment/<ID>.json."""
import json, math, os, re, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP = f'{ROOT}/episodes/lf01-db-cooper'
PUB = f'{ROOT}/public'
EPN = 'lf01'
FPS = 30
GAP = 0.55
EXTRA_GAPS = {'C.5': 0.5, '2.11': 0.8, '2.13': 0.8, '5.18': 1.2}  # cold-open end, the jump, Reno empty plane, final line


def beat_key(bid):
    """Script order: 'C.n' first, then chapter.n, with letter suffixes after their base ('2.10' < '2.10a' < '2.11')."""
    ch, rest = bid.split('.')
    m = re.fullmatch(r'(\d+)([a-z]*)', rest)
    if not m:
        raise ValueError(f'bad beat id {bid!r}')
    return (-1 if ch == 'C' else int(ch), int(m.group(1)), m.group(2))


def plan_segments(beats, fps=30, lead_in=0.3, gap=0.5, tail=0.4, extra_gaps=None,
                  title_frames=150, chapter_frames=120, end_frames=180):
    """beats: [(id, vo_seconds)] in script order, ids '<chapter>.<n>' with chapter 'C' = cold open.
    Inserts the title after the last cold-open beat, a chapter card before each chapter's first beat,
    and the end card last. Returns contiguous integer-frame segments."""
    extra_gaps = dict(extra_gaps or {})
    beats = sorted(beats, key=lambda b: beat_key(b[0]))
    ids = [b for b, _ in beats]
    unknown = set(extra_gaps) - set(ids)
    if unknown:
        raise KeyError(f'extra_gaps for unknown beats: {sorted(unknown)}')
    segs, f0 = [], 0

    def add(seg):
        nonlocal f0
        seg['startFrame'] = f0
        segs.append(seg)
        f0 += seg['durationFrames']

    last = len(beats) - 1
    cold = [i for i, b in enumerate(ids) if b.startswith('C.')]
    prev_ch = None
    for i, (bid, d) in enumerate(beats):
        ch = bid.split('.')[0]
        if ch != 'C' and ch != prev_ch:
            add({'id': f'ch{ch}', 'kind': 'chapter', 'chapter': ch, 'durationFrames': chapter_frames})
        prev_ch = ch
        lead = lead_in if i == 0 else 0.0
        sec = lead + d + gap + extra_gaps.get(bid, 0.0) + (tail if i == last else 0.0)
        seg = {'id': bid, 'kind': 'vo', 'chapter': ch, 'durationFrames': math.ceil(sec * fps),
               'audio': f'{EPN}/vo/{bid}.wav', 'voDurationSec': round(d, 3)}
        add(seg)
        seg['voStartFrame'] = seg['startFrame'] + round(lead * fps)
        if cold and i == cold[-1]:
            add({'id': 'T', 'kind': 'title', 'durationFrames': title_frames})
    add({'id': 'E', 'kind': 'end', 'durationFrames': end_frames})
    order = ['id', 'kind', 'chapter', 'startFrame', 'durationFrames', 'audio', 'voStartFrame', 'voDurationSec']
    return [{k: s[k] for k in order if k in s} for s in segs]


# ---------- real-data build ----------

def probe(path):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', path]).decode())


def norm(w):
    return re.sub(r"[^a-z']", '', w.lower())


def word_frame(seg, word, nth=0):
    """Absolute frame where `word` (nth occurrence) starts in this beat's trimmed VO."""
    ws = json.load(open(f"{EP}/alignment/{seg['id']}.json"))['words']
    hits = [w for w in ws if norm(w['word']).startswith(norm(word))]
    if len(hits) <= nth:
        raise SystemExit(f"word {word!r} not found in {seg['id']}")
    return seg['voStartFrame'] + round(hits[nth]['start'] * FPS)


NOMINAL = {'cabinhum': 22, 'jetwhine': 15, 'windroar': 15, 'thump': 2, 'lapping': 18, 'helicopter': 15,
           'phonering': 5}  # seconds requested from ElevenLabs; used only while a file is not generated yet
MISSING = []


def sfx_len(name):
    p = f'{PUB}/{EPN}/sfx/{name}.wav'
    if os.path.exists(p):
        return probe(p)
    MISSING.append(name)
    return NOMINAL[name]


def wend(seg, word=None, nth=0):
    """Absolute frame where `word` ends (default: the last word of the beat). Stamps land here."""
    ws = json.load(open(f"{EP}/alignment/{seg['id']}.json"))['words']
    if word is None:
        return seg['voStartFrame'] + round(ws[-1]['end'] * FPS)
    hits = [w for w in ws if norm(w['word']).startswith(norm(word))]
    if len(hits) <= nth:
        raise SystemExit(f"word {word!r} not found in {seg['id']}")
    return seg['voStartFrame'] + round(hits[nth]['end'] * FPS)


def place_sfx(segs):
    S = {s['id']: s for s in segs}
    for s in segs:
        s['sfx'] = []
    PENDING = []  # placements skipped because that beat's alignment does not exist yet

    def add(bid, name, at, volume=None, until=None):
        """until: segment id whose end caps an ambience. An ambience shorter than its span is tiled
        (repeats overlap 12 frames; the baked fades crossfade the seams)."""
        flen = math.ceil(sfx_len(name) * FPS)
        end = S[until]['startFrame'] + S[until]['durationFrames'] if until else None
        at = int(at)
        while True:
            x = {'file': f'{EPN}/sfx/{name}.wav', 'atFrame': at}
            if volume is not None:
                x['volume'] = volume
            if end is not None:
                x['durationFrames'] = min(flen, end - at)
            S[bid]['sfx'].append(x)
            if end is None or at + flen >= end:
                break
            at += flen - 12

    def try_(fn):
        try:
            return fn()
        except (FileNotFoundError, KeyError):  # beat/alignment not generated yet
            PENDING.append(1)
            return None

    st = lambda bid, off=0: S[bid]['startFrame'] + off
    w = lambda bid, word, nth=0: word_frame(S[bid], word, nth)
    we = lambda bid, word=None, nth=0: wend(S[bid], word, nth)

    def at(bid, fn, name, volume=None, until=None):
        f = try_(lambda: fn())
        if f is not None:
            add(bid, name, f, volume, until)
    TW, ST, PI, PA, FO = 'typewriter', 'stamp', 'pin', 'paper', 'folder'
    # Cold open
    add('C.1', 'rainloop', st('C.1'), 0.3, until='C.2')
    add('C.1', PA, st('C.1', 20), 0.5)                           # the print slides in
    at('C.2', lambda: w('C.2', 'stairs'), 'windrush', 0.4)
    at('C.3', lambda: w('C.3', 'never'), TW, 0.5)                # tag "24 NOV 1971"
    add('C.3', 'windroar', st('C.3'), 0.3, until='C.3')
    add('C.4', 'lapping', st('C.4'), 0.3, until='C.4')
    at('C.4', lambda: w('C.4', 'matched'), TW, 0.5)
    at('C.5', lambda: w('C.5', 'only'), PI, 0.6)
    at('C.5', lambda: we('C.5'), ST, 0.9)                        # UNSOLVED lands after "who was he"
    add('T', ST, st('T', 4), 0.8)
    for c in ('ch1', 'ch2', 'ch3', 'ch4', 'ch5'):
        add(c, FO, st(c, 2), 0.6)
    # Ch 1
    add('1.1', TW, st('1.1', 6), 0.5)
    at('1.2', lambda: w('1.2', 'ticket'), PI, 0.6)
    at('1.2', lambda: w('1.2', 'name'), TW, 0.5)
    at('1.3', lambda: w('1.3', 'mid-forties'), TW, 0.5)
    add('1.4', 'cabinhum', st('1.4'), 0.22, until='1.11')
    at('1.5', lambda: w('1.5', 'slipped'), PA, 0.4)
    at('1.6', lambda: we('1.6', 'bomb'), PI, 0.8)                # red pin after "bomb"
    for wd in ('dollars', 'parachutes', 'fuel'):
        at('1.8', lambda wd=wd: w('1.8', wd), TW, 0.5)
    # Ch 2
    add('2.1', 'jetwhine', st('2.1'), 0.3, until='2.3')
    at('2.2', lambda: w('2.2', 'photographed'), PA, 0.5)
    at('2.4', lambda: w('2.4', 'hurt'), TW, 0.5)                 # "NO INJURIES"
    at('2.5', lambda: w('2.5', 'Mexico'), PA, 0.5)
    for wd in ('Low', 'Slow', 'Landing', 'Wing', 'cabin', 'stairs'):
        at('2.6', lambda wd=wd: w('2.6', wd), TW, 0.45)
    at('2.7', lambda: w('2.7', 'took'), 'jetwhine', 0.4, until='2.7')
    add('2.8', 'cabinhum', st('2.8'), 0.22, until='2.10')
    at('2.10', lambda: w('2.10', 'jolt'), 'thump', 0.9)
    add('2.11', 'windroar', st('2.11'), 0.4, until='2.12')
    add('2.12', 'rainloop', st('2.12'), 0.25, until='2.12')
    add('2.13', 'jetwhine', st('2.13'), 0.3, until='2.13')
    at('2.13', lambda: we('2.13'), ST, 0.9)                      # GONE after "money"
    at('2.14', lambda: w('2.14', 'matter'), PI, 0.7)
    # Ch 3
    add('3.1', 'phonering', st('3.1'), 0.45)
    at('3.1', lambda: w('3.1', 'nor-jack'), FO, 0.6)
    at('3.2', lambda: w('3.2', 'Merwin'), TW, 0.5)
    add('3.3', 'rainloop', st('3.3'), 0.2, until='3.3')
    at('3.3', lambda: w('3.3', 'soldiers'), 'helicopter', 0.35, until='3.4')
    at('3.4', lambda: we('3.4'), ST, 0.9)                        # NO TRACE after "money"
    at('3.5', lambda: w('3.5', 'cleared'), TW, 0.5)
    at('3.6', lambda: w('3.6', 'corrected'), TW, 0.6)                 # teletype
    at('3.7', lambda: w('3.7', 'sketched'), PA, 0.5)
    at('3.8', lambda: w('3.8', 'Several'), ST, 0.5)
    at('3.8', lambda: w('3.8', 'None'), ST, 0.7)
    at('3.9', lambda: w('3.9', 'paddle'), PA, 0.4)
    # Ch 4
    add('4.1', 'lapping', st('4.1'), 0.3, until='4.3')
    at('4.2', lambda: w('4.2', 'smoothing'), 'shovel', 0.35)
    at('4.3', lambda: w('4.3', 'bundles'), TW, 0.5)
    at('4.4', lambda: we('4.4', 'matched'), ST, 0.9)             # MATCH after "matched"
    at('4.5', lambda: w('4.5', 'puzzle'), PI, 0.6)
    at('4.6', lambda: w('4.6', 'Columbia'), PI, 0.5)
    at('4.7', lambda: w('4.7', 'buried'), 'shovel', 0.45)
    at('4.8', lambda: we('4.8'), ST, 0.9)                        # UNPROVEN after "bill"
    at('4.9', lambda: w('4.9', 'partial'), TW, 0.5)
    for wd in ('cerium', 'strontium', 'titanium'):
        at('4.10', lambda wd=wd: w('4.10', wd), TW, 0.4)
    at('4.11', lambda: we('4.11'), ST, 0.9)                      # UNPROVEN after the last word
    # Ch 5
    at('5.1', lambda: w('5.1', 'three'), PA, 0.5)
    at('5.2', lambda: w('5.2', 'Richard'), PA, 0.5)
    at('5.3', lambda: w('5.3', 'arrested'), TW, 0.5)
    at('5.4', lambda: we('5.4'), ST, 0.9)                        # RULED OUT
    at('5.5', lambda: w('5.5', 'Duane'), PA, 0.5)
    at('5.6', lambda: we('5.6'), ST, 0.9)                        # RULED OUT
    at('5.7', lambda: w('5.7', 'Kenneth'), PA, 0.5)
    at('5.8', lambda: we('5.8'), ST, 0.9)                        # NOT A MATCH
    at('5.9', lambda: we('5.9'), ST, 0.9)                        # all UNPROVEN
    at('5.10', lambda: w('5.10', 'simplest'), PA, 0.5)
    at('5.12', lambda: w('5.12', 'expert'), TW, 0.5)
    at('5.12', lambda: w('5.12', 'why'), TW, 0.5)                # marker note
    at('5.13', lambda: we('5.13'), ST, 0.9)                      # both UNPROVEN
    at('5.14', lambda: w('5.14', 'indicted'), TW, 0.5)
    at('5.15', lambda: w('5.15', 'ended'), FO, 0.6)              # evidence box lid
    at('5.18', lambda: w('5.18', 'knows'), FO, 0.6)              # folder closes
    at('5.18', lambda: we('5.18'), ST, 1.0)                      # CASE OPEN just after "alive"
    add('E', 'endsting', st('E', 6), 0.7)
    if PENDING:
        print('PENDING placements (alignment missing):', len(PENDING))
    return segs


MUSIC_ON = False  # round 2: no music (credit decision pending); the rain/room-tone bed carries it


def music_cues(segs):
    """Music layer, absolute frames. Beds sit ~0.12 under VO (ducked further by the composition)."""
    if not MUSIC_ON:
        return []
    S = {s['id']: s for s in segs}
    st = lambda i: S[i]['startFrame']
    en = lambda i: S[i]['startFrame'] + S[i]['durationFrames']
    m = lambda n: f'{EPN}/music/{n}.mp3'
    cues = [
        {'file': m('bed-noir'), 'startFrame': st('C.1'), 'endFrame': en('1.11'), 'loop': True,
         'volume': 0.12, 'fadeInFrames': 45, 'fadeOutFrames': 60, 'note': 'noir bed: cold open and Ch1'},
        {'file': m('bed-tension'), 'startFrame': st('ch2'), 'endFrame': en('2.14'), 'loop': True,
         'volume': 0.12, 'fadeInFrames': 60, 'fadeOutFrames': 60, 'note': 'tension bed: Ch2 (the jump)'},
        {'file': m('bed-noir'), 'startFrame': st('ch3'), 'endFrame': en('E'), 'loop': True,
         'volume': 0.12, 'fadeInFrames': 60, 'fadeOutFrames': 90, 'note': 'noir bed: Ch3 to the end card'},
    ]
    for i in ('T', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5'):
        # sting-short is ~3 s with a natural decay; plays whole, never cut by a card
        cues.append({'file': m('sting-short'), 'startFrame': st(i), 'endFrame': st(i) + 87, 'loop': False,
                     'volume': 0.5, 'fadeInFrames': 0, 'fadeOutFrames': 0, 'note': f'sting on {i}'})
    return sorted(cues, key=lambda c: c['startFrame'])


def main():
    data = json.load(open(f'{EP}/lines.json'))
    # Only beats whose VO exists are built (5.13-5.18 pending credits); rerun after gen_audio.py adds them back.
    have = [l for l in data['lines'] if os.path.exists(f"{PUB}/{EPN}/vo/{l['id']}.wav")]
    pending = [l['id'] for l in data['lines'] if l not in have]
    if pending:
        print('PENDING beats (no VO yet):', pending)
    beats = [(l['id'], probe(f"{PUB}/{EPN}/vo/{l['id']}.wav")) for l in have]
    gaps = {k: v for k, v in EXTRA_GAPS.items() if k in {b for b, _ in beats}}
    segs = place_sfx(plan_segments(beats, gap=GAP, extra_gaps=gaps))
    cap = {l['id']: l['caption'] for l in data['lines']}
    for s in segs:
        if s['kind'] == 'vo':
            s['caption'] = cap[s['id']]
        if s['kind'] == 'chapter':
            s['label'] = data['chapters'][s['chapter']]
    json.dump(segs, open(f'{EP}/timeline.json', 'w'), indent=2, ensure_ascii=False)
    json.dump(music_cues(segs), open(f'{EP}/music.json', 'w'), indent=2)
    total = segs[-1]['startFrame'] + segs[-1]['durationFrames']
    for s in segs:
        for x in s['sfx']:
            end = x['atFrame'] + x.get('durationFrames', math.ceil(probe(f"{PUB}/{x['file']}") * FPS))
            over = end - (s['startFrame'] + s['durationFrames'])
            if over > 0:
                print('overrun', s['id'], x['file'], '+', over)
    print('totalFrames', total, 'sec', round(total / FPS, 2), f'({int(total / FPS // 60)}:{total / FPS % 60:05.2f})')
    for s in segs:
        print(s['id'], s['kind'], s['startFrame'], s['durationFrames'], s.get('voDurationSec', ''))
    return segs


if __name__ == '__main__':
    main()
