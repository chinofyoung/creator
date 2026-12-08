import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep02-eiffel-tower'
EPN = 'ep02'  # public/<EPN> prefix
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
    b[1]['sfx'] = [s('slam', f(1, 0) + 2)]
    b[2]['sfx'] = [s('stamp', f(2, 12))]
    b[3]['sfx'] = [s('paper', f(3, 6))]
    b[4]['sfx'] = [s('stamp', f(4, round(b[4]['durationInFrames'] * 0.3)))]
    b[5]['sfx'] = [s('stamp', f(5, round(b[5]['durationInFrames'] * 0.5)))]
    b[8]['sfx'] = [s('chime', f(8, round(b[8]['durationInFrames'] * 0.3))),
                   s('train', f(8, round(b[8]['durationInFrames'] * 0.5)))]
    b[10]['sfx'] = [s('whistle', f(10, round(b[10]['durationInFrames'] * 0.5))),
                    s('whoosh', f(10, round(b[10]['durationInFrames'] * 0.8)))]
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
