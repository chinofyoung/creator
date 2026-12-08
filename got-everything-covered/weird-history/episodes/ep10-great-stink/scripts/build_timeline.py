import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep10-great-stink'
EPN = 'ep10'  # public/<EPN> prefix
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


def place_sfx(tl):
    """SFX atFrame values are absolute composition frames, timed with silencedetect on the VO clips.
    Choices documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    f = lambda n, off: b[n]['startFrame'] + off
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)  # seconds into that beat's VO
    s = lambda name, at: {'file': f'{EPN}/sfx/{name}.wav', 'atFrame': int(at)}
    # offsets are seconds into the VO wavs (silencedetect); VO is not regenerated, so they stay valid
    b[1]['sfx'] = [s('slam', f(1, 2))]  # title slam
    b[2]['sfx'] = [s('stamp', f(2, 12)), s('pour', v(2, 2.9))]  # 1858 LONDON tag; "straight into the River Thames" (~2.9 s)
    b[3]['sfx'] = [s('bubble', v(3, 3.5))]  # "started to cook" (~3.5 s)
    b[4]['sfx'] = [s('stamp', v(4, 1.67))]  # "Great Stink" (~1.67 s)
    b[5]['sfx'] = [s('cough', v(5, 4.43))]  # "could barely breathe" (~4.43 s)
    b[6]['sfx'] = [s('drip', v(6, 0.25)), s('stamp', v(6, 3.8))]  # "soaked the curtains" (~0.25 s); FAILED stamp on "didn't work" (~3.8 s)
    b[7]['sfx'] = []
    b[8]['sfx'] = []
    b[9]['sfx'] = [s('gavel', v(9, 2.5)), s('stamp', v(9, 2.8))]  # gavel then APPROVED stamp at "approved" (~2.56 s)
    b[10]['sfx'] = [s('dig', v(10, 1.95))]  # "built" (~1.95 s)
    b[11]['sfx'] = [s('pop', v(11, 3.64))]  # "smell" of "really bad smell" (~3.64 s)
    tl['endCard']['sfx'] = [s('ding', tl['endCard']['startFrame'] + 6)]
    return tl


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.2):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    tl = place_sfx(plan_beats(durs, gap=gap, extra_gaps={6: 0.4, 11: 0.8}))
    for bt, l in zip(tl['beats'], lines):
        bt['caption'] = l['caption']
        bt['vo'] = f"{EPN}/vo/{l['n']:02d}.wav"
    order = ['n', 'caption', 'vo', 'voDurationSec', 'startFrame', 'durationInFrames', 'voStartFrame', 'sfx']
    tl['beats'] = [{k: b[k] for k in order} for b in tl['beats']]
    all_sfx = [x for b in tl['beats'] for x in b['sfx']] + tl['endCard'].get('sfx', [])
    for x in all_sfx:
        if probe(x['file']) <= 0:
            raise SystemExit(f"missing or empty sfx: {x['file']}")
    json.dump(tl, open(f'{EP}/timeline.json', 'w'), indent=2, ensure_ascii=False)
    sfxdur = {}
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
