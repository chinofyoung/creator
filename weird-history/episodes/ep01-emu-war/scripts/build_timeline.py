import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP = f'{ROOT}/episodes/ep01-emu-war'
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
    vend = lambda n: b[n]['voStartFrame'] + math.ceil(b[n]['voDurationSec'] * FPS)
    s = lambda name, at: {'file': f'ep01/sfx/{name}.wav', 'atFrame': int(at)}
    b[1]['sfx'] = [s('slam', f(1, 0) + 2)]
    b[2]['sfx'] = [s('stamp', f(2, 12))]
    b[3]['sfx'] = [s('crowd', f(3, 20))]
    b[5]['sfx'] = [s('whoosh', f(5, 15)), s('crowd', f(5, 25))]
    b[6]['sfx'] = [s('truck', f(6, 0)), s('rattle', f(6, 0) + math.floor(b[6]['durationInFrames'] * 0.55))]
    dur9 = b[9]['durationInFrames']
    b[9]['sfx'] = [s('stamp', f(9, round(dur9 * k))) for k in (0.25, 0.5, 0.75)]
    tl['endCard']['sfx'] = [s('ding', tl['endCard']['startFrame'] + 6)]
    return tl


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.35):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"ep01/vo/{l['n']:02d}.wav") for l in lines]
    tl = place_sfx(plan_beats(durs, gap=gap))
    for bt, l in zip(tl['beats'], lines):
        bt['caption'] = l['caption']
        bt['vo'] = f"ep01/vo/{l['n']:02d}.wav"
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
