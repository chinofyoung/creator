"""LF02 timeline: VO beats + title/chapter/end cards -> timeline.json (segments), music.json (music cues).
SFX atFrame values are absolute composition frames, word-synced from alignment/<ID>.json."""
import json, math, os, re, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP = f'{ROOT}/episodes/lf02-moon-hoax'
PUB = f'{ROOT}/public'
EPN = 'lf02'
FPS = 30
GAP = 0.5
EXTRA_GAPS = {'C.4': 0.6, 'C.6': 0.4, '1.9': 0.6, '2.10': 0.5, '2.17': 0.4, '2.19': 0.6, '4.12': 1.0}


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


def place_sfx(segs):
    S = {s['id']: s for s in segs}
    for s in segs:
        s['sfx'] = []

    def add(bid, name, at, volume=None, until=None):
        """until: segment id whose end caps an ambience (composition should fade the last ~15 frames)."""
        x = {'file': f'{EPN}/sfx/{name}.wav', 'atFrame': int(at)}
        if volume is not None:
            x['volume'] = volume
        flen = math.ceil(probe(f'{PUB}/{x["file"]}') * FPS)
        if until:
            end = S[until]['startFrame'] + S[until]['durationFrames']
            x['durationFrames'] = min(flen, end - x['atFrame'])
        S[bid]['sfx'].append(x)

    st = lambda bid, off=0: S[bid]['startFrame'] + off
    w = lambda bid, word, nth=0: word_frame(S[bid], word, nth)
    # Cold open
    add('C.1', 'whoosh', st('C.1', 3), volume=0.6)              # newspaper drops onto cobbles
    add('C.1', 'night', st('C.1'), volume=0.25, until='C.2')    # night street under the opening
    add('C.2', 'crank', w('C.2', 'telescope'), volume=0.5)
    add('C.2', 'wonder', w('C.2', 'life'), volume=0.6)          # the Moon fills the frame
    for n in ('Forests', 'Seas', 'Herds', 'Unicorns'):          # one hit per poster cut
        add('C.3', 'whoosh', w('C.3', n), volume=0.4)
    add('C.5', 'crowd', st('C.5'), volume=0.35, until='C.5')
    add('C.6', 'stamp', w('C.6', 'true'))                       # HOAX stamp
    add('T', 'slam', st('T', 4))
    for c in ('ch1', 'ch2', 'ch3', 'ch4'):
        add(c, 'whoosh', st(c, 2), volume=0.6)
    # Ch 1
    add('1.2', 'press', w('1.2', 'printer'), volume=0.6)
    add('1.4', 'newsboys', st('1.4'), volume=0.5, until='1.4a')
    add('1.6', 'whoosh', w('1.6', 'world'), volume=0.4)         # globe spin
    add('1.7', 'night', st('1.7'), volume=0.25, until='1.7')
    add('1.8', 'ship', st('1.8'), volume=0.4, until='1.8a')
    add('1.9', 'quill', w('1.9', 'perfect'), volume=0.5)        # pencil appears
    # Ch 2: each article opens on a page turn, then pushes into its vision
    add('2.1', 'pages', st('2.1', 3), volume=0.7)
    add('2.1a', 'pages', st('2.1a', 3), volume=0.5)
    add('2.2', 'stamp', w('2.2', 'journal'), volume=0.7)
    add('2.3', 'whoosh', w('2.3', 'exist'), volume=0.5)
    add('2.4', 'crank', st('2.4'), volume=0.5)
    add('2.4a', 'pages', st('2.4a', 3), volume=0.5)
    add('2.5', 'wonder', w('2.5', 'Moon'), volume=0.5)
    add('2.6', 'pages', st('2.6', 3), volume=0.7)
    add('2.7', 'seawaves', w('2.7', 'ocean'), volume=0.35, until='2.7')
    add('2.8', 'wonder', w('2.8', 'unicorn'), volume=0.6)
    add('2.9', 'pages', st('2.9', 3), volume=0.7)
    add('2.11', 'pages', st('2.11', 3), volume=0.7)
    add('2.12', 'whoosh', w('2.12', 'wings'), volume=0.5)       # wings spread
    add('2.14', 'stamp', w('2.14', 'man-bat'))                  # MAN-BAT stamp
    add('2.15', 'pages', st('2.15', 3), volume=0.7)
    add('2.15', 'wonder', w('2.15', 'sapphire'), volume=0.5)
    add('2.16', 'pages', st('2.16', 3), volume=0.7)
    add('2.18', 'fire', w('2.18', 'burned'), volume=0.7)
    add('2.19', 'pages', w('2.19', 'stopped'), volume=0.6)      # last page folded shut
    # Ch 3
    add('3.1', 'newsboys', st('3.1'), volume=0.5, until='3.2')
    add('3.2', 'crowd', st('3.2'), volume=0.35, until='3.2')
    add('3.4', 'press', w('3.4', 'pamphlet'), volume=0.6)
    add('3.8', 'whoosh', w('3.8', 'Herald'), volume=0.5)
    # Ch 4
    add('4.1', 'night', st('4.1'), volume=0.25, until='4.2')
    add('4.1', 'quill', w('4.1', 'Locke'), volume=0.5)
    add('4.3', 'tavern', st('4.3'), volume=0.35, until='4.3')
    add('4.3', 'stamp', w('4.3', 'hoax'), volume=0.8)           # HOAX! headline
    add('4.3a', 'pages', st('4.3a', 3), volume=0.5)             # letter slides across the desk
    add('4.3b', 'quill', st('4.3b', 6), volume=0.5)
    add('4.7', 'pages', w('4.7', 'story'), volume=0.5)
    add('4.8', 'press', w('4.8', 'hoax'), volume=0.6)
    add('4.8', 'whoosh', w('4.8', 'balloon'), volume=0.4)
    add('4.8a', 'pages', w('4.8a', 'correction'), volume=0.5)
    add('4.10', 'pages', w('4.10', 'asking'), volume=0.5)
    add('4.10a', 'pages', w('4.10a', 'obituary'), volume=0.5)
    add('4.11', 'press', st('4.11'), volume=0.6)
    add('4.12', 'night', st('4.12'), volume=0.3, until='4.12')
    add('4.12', 'wonder', st('4.12', 24), volume=0.5)           # the Moon rises
    add('E', 'ding', st('E', 6))
    return segs


def music_cues(segs):
    """Music layer, absolute frames. Beds sit ~0.12 under VO (Task 4 ducks and sets final levels)."""
    S = {s['id']: s for s in segs}
    st = lambda i: S[i]['startFrame']
    en = lambda i: S[i]['startFrame'] + S[i]['durationFrames']
    m = lambda n: f'{EPN}/music/{n}.mp3'
    cues = [
        {'file': m('bed-parlour'), 'startFrame': st('C.1'), 'endFrame': st('2.5'), 'loop': True,
         'volume': 0.12, 'fadeInFrames': 30, 'fadeOutFrames': 60, 'note': 'wry parlour: cold open to the telescope'},
        {'file': m('bed-wonder'), 'startFrame': st('2.5'), 'endFrame': en('2.16'), 'loop': True,
         'volume': 0.12, 'fadeInFrames': 60, 'fadeOutFrames': 60, 'note': 'wonder: the Moon reveals, 2.5-2.16'},
        {'file': m('bed-parlour'), 'startFrame': st('2.17'), 'endFrame': en('E'), 'loop': True,
         'volume': 0.12, 'fadeInFrames': 60, 'fadeOutFrames': 90, 'note': 'wry parlour: 2.17 to the end card'},
    ]
    for i in ('T', 'ch1', 'ch2', 'ch3', 'ch4'):
        # sting-short is 3.06 s with a natural decay; plays whole, never cut by a card
        cues.append({'file': m('sting-short'), 'startFrame': st(i), 'endFrame': st(i) + 87, 'loop': False,
                     'volume': 0.5, 'fadeInFrames': 0, 'fadeOutFrames': 0, 'note': f'sting on {i}'})
    return sorted(cues, key=lambda c: c['startFrame'])


def main():
    data = json.load(open(f'{EP}/lines.json'))
    beats = [(l['id'], probe(f"{PUB}/{EPN}/vo/{l['id']}.wav")) for l in data['lines']]
    segs = place_sfx(plan_segments(beats, gap=GAP, extra_gaps=EXTRA_GAPS))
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
