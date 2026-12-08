import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep05-war-of-the-bucket'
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


def place_sfx(tl):
    """SFX atFrame values are absolute composition frames. Choices documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    f = lambda n, off: b[n]['startFrame'] + off
    s = lambda name, at: {'file': f'{EPN}/sfx/{name}.wav', 'atFrame': int(at)}
    d = lambda n, pct: round(b[n]['durationInFrames'] * pct)
    b[1]['sfx'] = [s('slam', f(1, 2)), s('creak', f(1, d(1, 0.55)))]  # title slam, then bucket swing creak
    b[2]['sfx'] = [s('stamp', f(2, 12))]  # 1325 tag
    b[3]['sfx'] = [s('creak', f(3, d(3, 0.72))), s('tiptoe', f(3, d(3, 0.12)))]  # tiptoe in, creak as bucket unhooked
    b[4]['sfx'] = [s('stamp', b[4]['voStartFrame'] + round(b[4]['voDurationSec'] * 30 * 0.88))]  # NO stamp lands on "said no"
    b[5]['sfx'] = [s('army', f(5, 6))]
    b[6]['sfx'] = []
    b[7]['sfx'] = [s('clash', f(7, d(7, 0.12))), s('cheer', f(7, d(7, 0.9)))]  # clash (quieter at render), cheer on "Modena won"
    b[8]['sfx'] = []
    b[9]['sfx'] = [s('quill', f(9, d(9, 0.45)))]
    b[10]['sfx'] = [s('ding', f(10, d(10, 0.35)))]  # 1325 -> TODAY tag
    b[11]['sfx'] = []
    tl['endCard']['sfx'] = [s('ding', tl['endCard']['startFrame'] + 6)]
    return tl


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.2):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    tl = place_sfx(plan_beats(durs, gap=gap, extra_gaps={11: 0.4}))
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
