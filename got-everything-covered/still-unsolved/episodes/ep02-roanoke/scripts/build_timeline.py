import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep02-roanoke'
EPN = 'ep02'  # public/<EPN> prefix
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
WIND_VOL = 0.25
WIND_BEATS = (1, 5, 6, 8)
STORM_VOL = 0.4
STORM_BEATS = (9,)


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Offsets are seconds into each beat's VO wav, from silencedetect (-35 dB, 0.1 s) phrase boundaries.
    Choices are documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)
    s = lambda name, at: {'file': f'shared/sfx/{name}.wav', 'atFrame': int(at), 'volume': VOL[name]}
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 02 typed
                   s('stamp', v(1, 0.35)),                   # title thuds in, on "fifteen ninety"
                   s('paper', v(1, 1.62)),                   # palisade print slides, on "a man returned"
                   s('stamp', v(1, 4.32))]                   # UNSOLVED lands on "Everyone was gone"
    b[2]['sfx'] = [s('typewriter', v(2, 0.1)),               # tab types
                   s('paper', v(2, 1.45)),                   # map print, on "John White"
                   s('typewriter', v(2, 3.5))]               # ~115 SETTLERS note, on "a hundred and fifteen"
    b[3]['sfx'] = [s('paper', v(3, 0.1)),                    # record card
                   s('typewriter', v(3, 1.17)),              # VIRGINIA DARE typed, on her name
                   s('paper', v(3, 2.48))]                   # cradle-and-quill icon print, on "first English child"
    b[4]['sfx'] = [s('paper', v(4, 0.1)),                    # ship-sailing-away print
                   s('paper', v(4, 2.29)),                   # Armada print, on "But war with Spain"
                   s('typewriter', v(4, 2.9)),               # 1588 · SPANISH ARMADA tag
                   s('pin', v(4, 4.2))]                      # 3 YEARS slip pinned, on "three years"
    b[5]['sfx'] = [s('paper', v(5, 0.05)),                   # empty clearing print
                   s('typewriter', v(5, 3.8)),               # BODIES: NONE, on "No bodies"
                   s('typewriter', v(5, 4.6))]              # STRUGGLE: NONE, on "No sign of a fight"
    b[6]['sfx'] = [s('paper', v(6, 0.0)),                    # post print
                   {'file': 'ep02/sfx/carve.wav', 'atFrame': int(v(6, 2.95)), 'volume': 0.9}]  # CROATOAN carved as the word is spoken
    b[7]['sfx'] = [s('typewriter', v(7, 0.0)),               # agreement card typed
                   s('stamp', v(7, 5.1)),                    # NONE stamped on "no cross"
                   s('pin', v(7, 5.45))]                     # red string pinned to the post print
    b[8]['sfx'] = [s('paper', v(8, 0.0)),                    # map print
                   s('pin', v(8, 1.2)),                      # red dotted line anchored
                   s('paper', v(8, 2.35))]                   # island-at-dusk print, on "home to friendly"
    b[9]['sfx'] = [s('paper', v(9, 0.0)),                    # storm print
                   s('typewriter', v(9, 2.6))]               # WHITE NEVER RETURNED tag, on "He never came back"
    b[10]['sfx'] = [s('paper', v(10, 0.0)), s('stamp', v(10, 2.7)),    # theory 1, UNPROVEN
                    s('paper', v(10, 3.34)), s('stamp', v(10, 4.82)),  # theory 2, UNPROVEN
                    s('paper', v(10, 5.08)), s('stamp', v(10, 6.6))]  # theory 3, UNPROVEN
    b[11]['sfx'] = [{'file': 'ep02/sfx/dig.wav', 'atFrame': int(v(11, 0.1)), 'volume': 0.8},  # trowel print
                    s('pin', v(11, 2.43)),                   # string links the exhibits
                    s('folder', v(11, 4.5)),                 # folder closes, "the lost colony"
                    s('stamp', v(11, 5.3))]                  # CASE OPEN on "colony"
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    for bt in tl['beats']:
        for beats, f, vol in ((WIND_BEATS, 'ep02/sfx/wind.wav', WIND_VOL), (STORM_BEATS, 'ep02/sfx/storm.wav', STORM_VOL)):
            if bt['n'] in beats:
                amb.append({'file': f, 'startFrame': bt['startFrame'],
                            'durationInFrames': bt['durationInFrames'], 'volume': vol, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    eg = {6: 0.5, 11: 0.8}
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
