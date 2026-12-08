import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep01-mary-celeste'
EPN = 'ep01'  # public/<EPN> prefix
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


VOL = {'typewriter': 0.6, 'paper': 0.8, 'pin': 0.8, 'stamp': 1.0, 'folder': 0.9, 'endsting': 0.7}
ROOMTONE_VOL = 0.18
SEA_VOL = 0.25
SEA_BEATS = (1, 4, 6, 10)


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Offsets are seconds into each beat's VO wav, from silencedetect (-35 dB, 0.1 s) phrase boundaries.
    Choices are documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)
    s = lambda name, at: {'file': f'shared/sfx/{name}.wav', 'atFrame': int(at), 'volume': VOL[name]}
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 01 typed
                   s('stamp', v(1, 0.95)),                   # title thuds onto folder, on "eighteen seventy-two"
                   s('paper', v(1, 2.75)),                   # ghost-ship print slides, on "A ship is found"
                   s('stamp', v(1, 5.5))]                    # UNSOLVED lands on "With no one on board"
    b[2]['sfx'] = [s('typewriter', v(2, 0.1)),               # folder tab types
                   s('paper', v(2, 1.9)),                    # route card, on "bound from New York"
                   s('stamp', v(2, 4.1))]                    # 1,701 BARRELS stamped on "alcohol"
    b[3]['sfx'] = [s('paper', v(3, 0.1)),                    # manifest card
                   s('typewriter', v(3, 1.15)),              # names typed, on "Captain Benjamin Briggs"
                   s('typewriter', v(3, 3.86))]              # "+ 7 CREW" typed on "and seven crew"
    b[4]['sfx'] = [s('paper', v(4, 0.1)),                    # ships print slides in
                   s('pin', v(4, 1.3))]                      # pinned as "the Dei Gratia" begins
    b[5]['sfx'] = [s('paper', v(5, 0.05)), s('pin', v(5, 0.35)),    # "seaworthy"
                   s('paper', v(5, 1.65)), s('pin', v(5, 1.95)),    # "six months of food and water"
                   s('paper', v(5, 3.85)), s('pin', v(5, 4.15))]    # "belongings left behind"
    b[6]['sfx'] = [s('paper', v(6, 0.0)),                    # deck print
                   s('pin', v(6, 2.1))]                      # marker circle / pin as "all ten people" begins
    b[7]['sfx'] = [s('typewriter', v(7, 0.0)),               # log card typed
                   s('stamp', v(7, 1.0)),                    # LAST ENTRY on "log entry"
                   s('pin', v(7, 2.45))]                     # red string pinned to the deck print
    b[8]['sfx'] = [s('paper', v(8, 0.0)),                    # theory card 1
                   s('typewriter', v(8, 0.3)),               # THEORY 1 · FUMES typed
                   s('stamp', v(8, 5.55))]                   # UNPROVEN after "fled into the lifeboat"
    b[9]['sfx'] = [s('paper', v(9, 0.0)),                    # theory card 2
                   s('stamp', v(9, 2.9)),                    # UNPROVEN on "fear of sinking"
                   s('paper', v(9, 3.5)),                    # theory card 3 on "waterspout"
                   s('stamp', v(9, 4.8))]                    # second UNPROVEN
    b[10]['sfx'] = []                                        # roomtone + sea only
    b[11]['sfx'] = [s('pin', v(11, 0.2)),                    # string links the exhibits
                    s('folder', v(11, 2.3)),                 # folder closes on "what happened"
                    s('stamp', v(11, 3.0))]                  # CASE OPEN on "Mary Celeste"
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    for bt in tl['beats']:
        if bt['n'] in SEA_BEATS:
            amb.append({'file': 'ep01/sfx/sea.wav', 'startFrame': bt['startFrame'],
                        'durationInFrames': bt['durationInFrames'], 'volume': SEA_VOL, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    eg = {10: 1.0, 11: 0.8}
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
