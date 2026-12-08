import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep05-db-cooper'
EPN = 'ep05'  # public/<EPN> prefix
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
       'windrush': 0.5}
ROOMTONE_VOL = 0.18
CABIN_VOL = 0.22
RAIN_VOL = 0.2
CABIN_RUNS = ((1, 4), (6, 6))   # inclusive beat ranges
RAIN_RUNS = ((6, 7),)


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Offsets are seconds into each beat's VO wav, from silencedetect (-35 dB, 0.1 s) phrase boundaries.
    Choices are documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)
    def s(name, at, vol=None):
        f = f'ep05/sfx/{name}.wav' if name == 'windrush' else f'shared/sfx/{name}.wav'
        return {'file': f, 'atFrame': int(at), 'volume': VOL[name] if vol is None else vol}
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 05 typed
                   s('stamp', v(1, 0.6)),                    # title thud, on "nineteen seventy-one"
                   s('paper', v(1, 1.9)),                    # 727 print slides in, after "hijacked a plane"
                   s('stamp', v(1, 5.9))]                    # UNSOLVED lands on "night"
    b[2]['sfx'] = [s('typewriter', v(2, 0.1)),               # case tab types
                   s('paper', v(2, 2.0)),                    # ticket card, on "Dan Cooper"
                   s('typewriter', v(2, 3.0))]               # PASSENGER line typed, "short flight"
    b[3]['sfx'] = [s('paper', v(3, 0.0)),                    # briefcase print
                   s('paper', v(3, 1.0)),                    # note slip, "handed a flight attendant"
                   s('typewriter', v(3, 3.1))]               # BOMB line typed, "he had a bomb"
    b[4]['sfx'] = [s('paper', v(4, 0.0)),                    # money bag print
                   s('typewriter', v(4, 1.5))]               # $200,000 tag, after "$200,000"
    b[5]['sfx'] = [s('paper', v(5, 0.0)),                    # tarmac print
                   s('typewriter', v(5, 2.0))]               # SEATTLE tag, "took the money"
    b[6]['sfx'] = [s('paper', v(6, 0.0)),                    # airstair print
                   s('windrush', v(6, 3.1)),                 # door/air rush on "lowered the rear stairs"
                   s('paper', v(6, 4.4), 0.45)]              # soft marker swish: red arrow drawn on "jumped"
    b[7]['sfx'] = [s('paper', v(7, 0.0)),                    # map print
                   s('typewriter', v(7, 0.6)),               # SEARCH AREA label
                   s('stamp', v(7, 2.65))]                   # NO TRACE just after "no trace" (RMS end ~2.62 s)
    b[8]['sfx'] = [s('paper', v(8, 0.0)),                    # riverbank print
                   s('typewriter', v(8, 2.1))]               # 1980 tag typed
    b[9]['sfx'] = [s('pin', v(9, 0.3)),                      # red string runs cash -> map
                   s('pin', v(9, 1.9))]                      # marker "?" on "where was the rest"
    b[10]['sfx'] = [s('paper', v(10, 0.0)), s('stamp', v(10, 1.65)),  # THEORY 1, UNPROVEN after "jump" (~1.6 s)
                    s('paper', v(10, 2.3)), s('stamp', v(10, 5.1))]   # THEORY 2, UNPROVEN after "disappeared" (~5.06 s)
    b[11]['sfx'] = [s('paper', v(11, 0.0)),                  # memo slip
                    s('typewriter', v(11, 0.6)),             # FBI · NORJAK · 2016 typed
                    s('pin', v(11, 4.1)),                    # string links exhibits
                    s('folder', v(11, 6.0)),                 # folder closes, "Cooper really was"
                    s('stamp', v(11, 7.6))]                  # CASE OPEN just after the last word
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    bs = {x['n']: x for x in tl['beats']}
    for runs, f, vol in ((CABIN_RUNS, 'ep05/sfx/cabin.wav', CABIN_VOL), (RAIN_RUNS, 'ep05/sfx/rain.wav', RAIN_VOL)):
        for lo, hi in runs:
            st = bs[lo]['startFrame']
            en = bs[hi]['startFrame'] + bs[hi]['durationInFrames']
            amb.append({'file': f, 'startFrame': st, 'durationInFrames': en - st, 'volume': vol, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    eg = {6: 0.6, 10: 0.35, 11: 0.8}  # 10: hold so the late UNPROVEN stamp clip fits its beat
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
