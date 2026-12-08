import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep03-voynich'
EPN = 'ep03'  # public/<EPN> prefix
EP = f'{ROOT}/episodes/{EP_DIR}'
PUB = f'{ROOT}/public'
FPS = 30


def plan_beats(vo_durations, fps=30, lead_in=0.3, gap=0.35, tail=0.4, end_card=3.0, extra_gaps=None):
    extra_gaps = extra_gaps or {}  # {beat n: extra seconds of hold after that line}
    beats = []
    f0 = 0
    last = len(vo_durations) - 1
    for i, d in enumerate(vo_durations):
        lead = lead_in if i == 0 else 0.0
        sec = lead + d + gap + extra_gaps.get(i + 1, 0.0) + (tail if i == last else 0.0)
        dur = math.ceil(sec * fps)
        beats.append({
            'n': i + 1,
            'voDurationSec': round(d, 3),
            'startFrame': f0,
            'durationInFrames': dur,
            'voStartFrame': f0 + round(lead * fps),
            'sfx': [],
        })
        f0 += dur
    ec = round(end_card * fps)
    return {'fps': fps, 'width': 1080, 'height': 1920,
            'totalFrames': f0 + ec, 'beats': beats,
            'endCard': {'startFrame': f0, 'durationInFrames': ec}}


VOL = {'typewriter': 0.6, 'paper': 0.8, 'pin': 0.8, 'stamp': 1.0, 'folder': 0.9, 'endsting': 0.7,
       'pages': 0.8, 'scratch': 0.7}
ROOMTONE_VOL = 0.18
LIBRARY_VOL = 0.2
LIBRARY_BEATS = (2, 11)


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Offsets are seconds into each beat's VO wav, from silencedetect (-35 dB, 0.1 s) phrase boundaries.
    Choices are documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)
    def s(name, at):
        f = f'ep03/sfx/{name}.wav' if name in ('pages', 'scratch') else f'shared/sfx/{name}.wav'
        return {'file': f, 'atFrame': int(at), 'volume': VOL[name]}
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 03 typed
                   s('stamp', v(1, 0.6)),                    # title thud, on "six-hundred-year-old"
                   s('pages', v(1, 1.9)),                    # manuscript spread slides, after "old book"
                   s('stamp', v(1, 3.35))]                   # UNSOLVED lands on "can read"
    b[2]['sfx'] = [s('typewriter', v(2, 0.1)),               # tab types
                   s('paper', v(2, 1.85)),                   # index card, on "after the book dealer"
                   s('pages', v(2, 2.9))]                    # worn vellum book print, on "bought it in 1912"
    b[3]['sfx'] = [s('paper', v(3, 0.1)),                    # lab card
                   s('typewriter', v(3, 0.9)),               # RADIOCARBON line typed
                   s('stamp', v(3, 2.3))]                    # DATED on "fourteen-hundreds"
    b[4]['sfx'] = [s('paper', v(4, 0.0)),                    # glyph print
                   s('scratch', v(4, 0.7)),                  # quill scratch on "writing"
                   s('pin', v(4, 2.1))]                      # marker circle on "no one recognizes"
    b[5]['sfx'] = [s('pages', v(5, 0.05)), s('pin', v(5, 0.45)),    # plant print
                   s('paper', v(5, 1.66)), s('pin', v(5, 1.95)),    # "Star charts"
                   s('paper', v(5, 3.3)), s('pin', v(5, 3.6))]      # "tubes and pools"
    b[6]['sfx'] = [s('paper', v(6, 0.0)),                    # letter card
                   s('typewriter', v(6, 0.9)),               # "600 DUCATS" typed
                   s('pin', v(6, 2.0))]                      # LEGEND? marker note on "fortune"
    b[7]['sfx'] = [s('paper', v(7, 0.0)),                    # codebreaker desk print
                   s('typewriter', v(7, 1.4)),               # W. FRIEDMAN card, "including those who cracked"
                   s('stamp', v(7, 5.8))]                    # FAILED on "They failed"
    b[8]['sfx'] = [s('paper', v(8, 0.0)),                    # chart card
                   s('pin', v(8, 1.99))]                     # red string on "like a real language"
    b[9]['sfx'] = [s('paper', v(9, 0.0)), s('stamp', v(9, 1.85)),   # THEORY 1 · CIPHER
                   s('paper', v(9, 2.2)), s('stamp', v(9, 3.2)),    # THEORY 2 · LOST LANGUAGE
                   s('paper', v(9, 3.6)), s('stamp', v(9, 5.0))]    # THEORY 3 · HOAX
    b[10]['sfx'] = [s('paper', v(10, 0.0)), s('paper', v(10, 0.8)), s('paper', v(10, 1.35)),   # slips pile up
                    s('stamp', v(10, 3.4)), s('stamp', v(10, 4.0)), s('stamp', v(10, 4.6))]    # REJECTED x3
    b[11]['sfx'] = [s('paper', v(11, 0.0)),                  # vault shelf print
                    s('pin', v(11, 2.5)),                    # string links exhibits
                    s('folder', v(11, 3.3)),                 # folder closes on "And still"
                    s('stamp', v(11, 5.0))]                  # CASE OPEN on "single word"
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    for bt in tl['beats']:
        if bt['n'] in LIBRARY_BEATS:
            amb.append({'file': 'ep03/sfx/library.wav', 'startFrame': bt['startFrame'],
                        'durationInFrames': bt['durationInFrames'], 'volume': LIBRARY_VOL, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    eg = {9: 0.5, 11: 0.8}
    eg.update(holds or {})
    tl = place_sfx(plan_beats(durs, gap=gap, extra_gaps=eg))
    for bt, l in zip(tl['beats'], lines):
        bt['caption'] = l['caption']
        bt['vo'] = f"{EPN}/vo/{l['n']:02d}.wav"
    order = ['n', 'caption', 'vo', 'voDurationSec', 'startFrame', 'durationInFrames', 'voStartFrame', 'sfx']
    tl['beats'] = [{k: b[k] for k in order} for b in tl['beats']]
    tl['ambient'] = ambient(tl)
    all_sfx = [x for b in tl['beats'] for x in b['sfx']] + tl['endCard'].get('sfx', []) + tl['ambient']
    for x in all_sfx:
        if probe(x['file']) <= 0:
            raise SystemExit(f"missing or empty sfx: {x['file']}")
    json.dump(tl, open(f'{EP}/timeline.json', 'w'), indent=2, ensure_ascii=False)
    for b in tl['beats']:
        for x in b['sfx']:
            end = x['atFrame'] + math.ceil(probe(x['file']) * FPS)
            over = end - (b['startFrame'] + b['durationInFrames'])
            if over > 0:
                print('overrun beat', b['n'], x['file'], '+', over)
    print('totalFrames', tl['totalFrames'], 'sec', round(tl['totalFrames'] / FPS, 2))
    for b in tl['beats']:
        print(b['n'], b['voDurationSec'], b['startFrame'], b['durationInFrames'])
    return tl


if __name__ == '__main__':
    main()
