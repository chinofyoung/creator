import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep09-kryptos'
EPN = 'ep09'  # public/<EPN> prefix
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
        eg = extra_gaps.get(i + 1, 0.0)  # may be negative (a trim), but never cuts into the VO
        if gap + eg < 0:
            raise ValueError(f'beat {i + 1}: gap {gap} + extra {eg} < 0 would cut the VO')
        sec = lead + d + gap + eg + (tail if i == last else 0.0)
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
       'tumbler': 1.0, 'drawer': 1.0}  # tumbler/drawer stored at -24..-29 LUFS via gain_db (lines.json)
ROOMTONE_VOL = 0.18
STATIC_VOL = 0.18  # courtyard bed
STATIC_BEATS = (1, 2, 3, 7, 9)
# Audible phrase ends, in frames from the start of each VO wav: per-frame (30 fps) RMS on the stored wavs,
# last frame above -45 dBFS (exclusive). The wav duration is longer (decay tail + retained silence).
PE = {1: 201, 5: 113, '9a': 90, 9: 174, 10: 301, 11: 142}
EXTRA_DEFAULT = {}


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Stamps/folder: audible phrase end (PE) + 1-3 frames. Choices in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, f: b[n]['voStartFrame'] + int(f)
    pe = lambda n, k=None: b[n]['voStartFrame'] + PE[k or n]
    def s(name, at):
        f = f'ep09/sfx/{name}.wav' if name in ('tumbler', 'drawer') else f'shared/sfx/{name}.wav'
        return {'file': f, 'atFrame': int(at), 'volume': VOL[name]}
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 09 typed
                   s('stamp', v(1, 15)),                      # title thud
                   s('paper', v(1, 60)),                      # courtyard print slides in
                   s('stamp', pe(1) + 2)]                     # UNSOLVED just after "cracked."
    b[2]['sfx'] = [s('typewriter', v(2, 3)),                  # tab types
                   s('typewriter', v(2, 52)),                 # KRYPTOS card, second sentence
                   s('paper', v(2, 56))]
    b[3]['sfx'] = [s('paper', v(3, 0)),                       # screen close print
                   s('pin', v(3, 91)),                        # K1-K4 marker, "hiding four"
                   s('pin', v(3, 118))]
    b[4]['sfx'] = [s('paper', v(4, 0)),                       # desk print
                   s('typewriter', v(4, 60))]                 # CODES DESIGNED WITH CIA HELP tag
    b[5]['sfx'] = [s('pin', v(5, 3)),                         # K1 slip
                   s('pin', v(5, 12)),                        # K2 slip
                   s('pin', v(5, 21)),                        # K3 slip
                   s('stamp', pe(5) + 1),                     # SOLVED x3, rapid triple just after "three."
                   s('stamp', pe(5) + 3),
                   s('stamp', pe(5) + 5)]
    b[6]['sfx'] = [s('paper', v(6, 0)),                       # spade print
                   s('typewriter', v(6, 30)),                 # K2 · BURIED? tag
                   s('paper', v(6, 87)),                      # tomb print, "Another"
                   s('typewriter', v(6, 118))]                # K3 · TUT'S TOMB tag
    b[7]['sfx'] = [s('paper', v(7, 0)),                       # K4 band print
                   s('tumbler', v(7, 35))]                    # under the K4 circle, "just ninety-seven"
    b[8]['sfx'] = [s('paper', v(8, 0)),                       # world-clock print
                   s('pin', v(8, 94)),                        # BERLIN slip
                   s('pin', v(8, 128)),                       # CLOCK
                   s('pin', v(8, 157)),                       # NORTHEAST
                   s('pin', v(8, 195))]                       # EAST
    b[9]['sfx'] = [s('paper', v(9, 0)),                       # THEORY 1 card
                   s('stamp', pe(9, '9a') + 2),               # UNPROVEN 1 just after "location."
                   s('paper', v(9, 108)),                     # THEORY 2 card
                   s('stamp', pe(9) + 2)]                     # UNPROVEN 2 just after "Berlin."
    b[10]['sfx'] = [s('paper', v(10, 0)),                     # archive shelves print
                    s('typewriter', v(10, 50)),               # 2025 · FOUND, NOT DECIPHERED slip
                    s('drawer', v(10, 214)),                  # on "sealed" (word ~218-232; clip clunk peaks ~4 f in)
                    s('stamp', pe(10) + 2)]                   # NOT PUBLIC just after "buyer."
    b[11]['sfx'] = [s('paper', v(11, 0)),                     # pull back
                    s('pin', v(11, 73)),                      # string links exhibits
                    s('folder', pe(11)),                      # folder slap right after "it"
                    s('stamp', pe(11) + 3)]                   # CASE OPEN, phrase end +3, after the folder
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    for bt in tl['beats']:
        if bt['n'] in STATIC_BEATS:
            amb.append({'file': 'ep09/sfx/courtyard.wav', 'startFrame': bt['startFrame'],
                        'durationInFrames': bt['durationInFrames'], 'volume': STATIC_VOL, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    # extra_gaps: brief's {5:0.5, 9:0.4, 11:0.8} cannot fit 1980 f; line gaps stay 0.25 and each stamp beat gets only
    # the minimal hold (0.01 s steps) that leaves >= 10 f of visual dwell after its last stamp (controller ruling).
    eg = {}
    eg.update(holds or {})
    for n in (1, 5, 9, 10, 11):
        if n in eg:
            continue
        while True:
            tl = place_sfx(plan_beats(durs, gap=gap, extra_gaps=eg))
            bt = tl['beats'][n - 1]
            last = max(x['atFrame'] for x in bt['sfx'] if x['file'].endswith('stamp.wav'))
            if bt['startFrame'] + bt['durationInFrames'] - last >= 10:
                break
            eg[n] = round(eg.get(n, 0.0) + 0.01, 2)
    print('extra_gaps', eg)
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
                print('capped at beat end (SfxTrack fades it):', b['n'], x['file'], '+', over)
    print('totalFrames', tl['totalFrames'], 'sec', round(tl['totalFrames'] / FPS, 2))
    for b in tl['beats']:
        print(b['n'], b['voDurationSec'], b['startFrame'], b['durationInFrames'])
    return tl


if __name__ == '__main__':
    main()
