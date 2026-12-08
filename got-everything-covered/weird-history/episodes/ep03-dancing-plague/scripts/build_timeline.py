import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep03-dancing-plague'
EPN = 'ep03'  # public/<EPN> prefix
EP = f'{ROOT}/episodes/{EP_DIR}'
PUB = f'{ROOT}/public'
FPS = 30


def plan_beats(vo_durations, fps=30, lead_in=0.3, gap=0.35, tail=0.4, end_card=3.0):
    beats = []
    f0 = 0
    last = len(vo_durations) - 1
    for i, d in enumerate(vo_durations):
        lead = lead_in if i == 0 else 0.0
        sec = lead + d + gap + (tail if i == last else 0.0)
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
    """SFX atFrame values are absolute composition frames. Choices documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    f = lambda n, off: b[n]['startFrame'] + off
    s = lambda name, at: {'file': f'{EPN}/sfx/{name}.wav', 'atFrame': int(at)}
    d = lambda n, pct: round(b[n]['durationInFrames'] * pct)
    b[1]['sfx'] = [s('slam', f(1, 2)), s('jig', f(1, 24))]
    b[2]['sfx'] = [s('stamp', f(2, 12)), s('jig', f(2, 30))]
    b[3]['sfx'] = [s('stamp', f(3, d(3, 0.45)))]  # DAY tag
    b[4]['sfx'] = [s('stomp', f(4, 6)), s('stamp', f(4, d(4, 0.6)))]  # HUNDREDS? stamp
    b[5]['sfx'] = [s('stamp', f(5, d(5, 0.45))), s('stamp', f(5, d(5, 0.8)))]  # DIAGNOSIS, CURE
    b[6]['sfx'] = [s('jig', f(6, 10))]
    b[7]['sfx'] = [s('slam', f(7, 12)), s('sour', f(7, 18))]  # DID NOT HELP stamp, then sour fife
    b[8]['sfx'] = [s('stamp', f(8, 10)), s('bell', f(8, d(8, 0.6)))]  # NO MUSIC sign, shrine bell
    b[9]['sfx'] = [s('bell', f(9, 8))]
    b[10]['sfx'] = [s('whoosh', f(10, d(10, 0.35))), s('whoosh', f(10, d(10, 0.55))), s('whoosh', f(10, d(10, 0.75)))]  # card flips
    b[11]['sfx'] = [s('tap', f(11, d(11, 0.8)))]
    tl['endCard']['sfx'] = [s('ding', tl['endCard']['startFrame'] + 6)]
    return tl


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.2):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    tl = place_sfx(plan_beats(durs, gap=gap))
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
    print('totalFrames', tl['totalFrames'], 'sec', round(tl['totalFrames'] / FPS, 2))
    for b in tl['beats']:
        print(b['n'], b['voDurationSec'], b['startFrame'], b['durationInFrames'])
    return tl


if __name__ == '__main__':
    main()
