"""LF01 timeline: VO beats + title/chapter/end cards -> timeline.json (segments), music.json (music cues).
SFX atFrame values are absolute composition frames, word-synced from alignment/<ID>.json."""
import json, math, os, re, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP = f'{ROOT}/episodes/lf01-poyais'
PUB = f'{ROOT}/public'
EPN = 'lf01'
FPS = 30
GAP = 0.5
EXTRA_GAPS = {'C.4': 0.8, 'C.5': 0.6, 'C.6': 0.4, '3.10': 1.5, '3.11': 1.0, '4.9': 0.8}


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
    add('C.1', 'whoosh', st('C.1', 3))                       # note slides in
    add('C.5', 'stamp', w('C.5', 'exist'))                    # DOES NOT EXIST stamp
    add('T', 'slam', st('T', 4))                              # title slam
    # Chapter cards: whoosh in (music sting in music.json)
    for c in ('ch1', 'ch2', 'ch3', 'ch4'):
        add(c, 'whoosh', st(c, 2), volume=0.6)
    # Ch 1
    add('1.3', 'ship', st('1.3'), volume=0.4, until='1.3')    # Atlantic crossing
    add('1.5', 'quill', w('1.5', 'married'), volume=0.5)      # wedding portrait / register
    add('1.6', 'stamp', w('1.6', 'republic'))                 # REPUBLIC banner
    add('1.7', 'splash', w('1.7', 'jumping'))                 # out of the window
    add('1.8', 'seawaves', st('1.8'), volume=0.3, until='1.8')
    # Ch 2
    add('2.2', 'quill', w('2.2', 'grant'))                    # grant signed
    add('2.3', 'coins', w('2.3', 'jewellery'), volume=0.6)    # rum & jewellery slide across
    add('2.4', 'jungle', st('2.4'), volume=0.35, until='2.4')
    add('2.5', 'carriage', w('2.5', 'London'), volume=0.6)    # steps from a carriage
    add('2.6', 'crowd', st('2.6'), volume=0.4, until='2.6')   # Guildhall banquet
    add('2.10a', 'quill', w('2.10a', 'commissions'), volume=0.5)  # commissions signed
    add('2.10b', 'stamp', w('2.10b', 'coat'))                 # coat of arms stamped
    add('2.11', 'pages', w('2.11', 'guidebook'))
    add('2.12', 'stamp', w('2.12', 'existed'))                # NOT FOUND
    add('2.13', 'coins', w('2.13', 'shillings'), volume=0.6)
    add('2.14', 'stamp', w('2.14', 'loan'))                   # bond seal
    add('2.16', 'press', w('2.16', 'printer'))
    add('2.17', 'coins', w('2.17', 'savings'), volume=0.6)
    # Ch 3 (3.7-3.11 sober: ambience only, no hits; 3.10 silent)
    add('3.1', 'ship', st('3.1'), volume=0.45, until='3.2a')  # file is 10 s, ends inside 3.2
    add('3.3', 'seawaves', st('3.3'), volume=0.35, until='3.3')
    for n in range(4):                                        # one soft whoosh per building removed
        add('3.4', 'whoosh', w('3.4', 'no', n), volume=0.5)
    add('3.5', 'jungle', st('3.5'), volume=0.35, until='3.6a')  # 15 s file, ends inside 3.6a
    add('3.6b', 'ship', st('3.6b'), volume=0.3, until='3.6b')     # second ship arrives
    add('3.7', 'rain', st('3.7'), volume=0.45, until='3.8a')  # 15 s file; 3.8a gets no hits
    add('3.9', 'seawaves', st('3.9'), volume=0.2, until='3.9a')
    add('3.11', 'seawaves', st('3.11'), volume=0.15, until='3.11')
    add('3.12', 'pages', w('3.12', 'newspapers'), volume=0.6)
    add('3.13', 'carriage', w('3.13', 'slipped'), volume=0.6)
    # Ch 4
    add('4.1', 'quill', w('4.1', 'company'), volume=0.6)
    add('4.3', 'stamp', w('4.3', 'passports'), volume=0.7)
    add('4.4', 'gavel', w('4.4', 'trial'))
    add('4.5', 'gavel', w('4.5', 'acquitted'))
    add('4.5', 'stamp', w('4.5', 'acquitted') + 12)          # ACQUITTED stamp just after the gavel
    # 4.5a: the crash; 4.6a, 4.7a (Josefa, quiet), 4.9a: no SFX
    add('4.5a', 'pages', w('4.5a', 'crash'), volume=0.6)
    add('4.11', 'seawaves', st('4.11'), volume=0.35, until='4.11')
    add('4.11', 'jungle', st('4.11'), volume=0.2, until='4.11')
    add('E', 'ding', st('E', 6))
    return segs


def music_cues(segs):
    """Music layer, absolute frames. Beds sit ~0.12 under VO (composition ducks); silence for 3.10-3.11."""
    S = {s['id']: s for s in segs}
    st = lambda i: S[i]['startFrame']
    en = lambda i: S[i]['startFrame'] + S[i]['durationFrames']
    m = lambda n: f'{EPN}/music/{n}.mp3'
    cues = [
        {'file': m('bed-wry'), 'startFrame': st('C.1'), 'endFrame': st('3.7'), 'loop': True,
         'volume': 0.12, 'fadeInFrames': 30, 'fadeOutFrames': 60, 'note': 'cold open to end of 3.6b'},
        {'file': m('bed-sombre'), 'startFrame': st('3.7'), 'endFrame': st('3.10'), 'loop': True,
         'volume': 0.12, 'fadeInFrames': 45, 'fadeOutFrames': 45, 'note': 'illness 3.7-3.9a; out before 3.10'},
        {'file': m('bed-wry'), 'startFrame': st('3.12'), 'endFrame': en('E'), 'loop': True,
         'volume': 0.1, 'fadeInFrames': 90, 'fadeOutFrames': 90, 'note': 'tone lifts at 3.12, through end card'},
    ]
    for i in ('T', 'ch1', 'ch2', 'ch3', 'ch4'):
        # sting-short is 2.9 s with a natural decay (sound ends ~1.6 s): plays whole, never cut by a card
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
