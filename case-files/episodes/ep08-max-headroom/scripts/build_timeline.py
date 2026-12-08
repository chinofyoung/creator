import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep08-max-headroom'
EPN = 'ep08'  # public/<EPN> prefix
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
       'crtoff': 1.0, 'buzz': 1.0}  # crtoff/buzz stored quiet via gain_db (lines.json)
ROOMTONE_VOL = 0.18
STATIC_VOL = 0.18
STATIC_BEATS = (1, 3, 4, 6, 7)


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Offsets are seconds into each beat's VO wav, from silencedetect (-35 dB, 0.1 s) phrase boundaries.
    Stamps/folder: phrase end (ceil of seconds*30, exclusive) + 1-3 frames. Choices in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)
    vo_end = lambda n: b[n]['voStartFrame'] + math.ceil(b[n]['voDurationSec'] * 30)  # exclusive
    def s(name, at):
        f = f'ep08/sfx/{name}.wav' if name in ('crtoff', 'buzz') else f'shared/sfx/{name}.wav'
        return {'file': f, 'atFrame': int(at), 'volume': VOL[name]}
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 08 typed
                   s('stamp', v(1, 0.5)),                    # title thud
                   s('paper', v(1, 1.7)),                    # CRT print slides in, after "eighty-seven," (gap 1.38-1.65)
                   s('stamp', vo_end(1) + 2)]                # UNSOLVED just after "never caught."
    b[2]['sfx'] = [s('typewriter', v(2, 0.1)),               # tab types
                   s('paper', v(2, 0.9)),                    # skyline print
                   s('typewriter', v(2, 3.8))]               # WGN-TV · CHICAGO tag, on "W G N T V"
    b[3]['sfx'] = [s('paper', v(3, 0.0)),                    # empty news desk TV print
                   s('typewriter', v(3, 0.4)),               # 9:14 PM · SPORTS tag
                   s('crtoff', v(3, 3.85))]                  # CRT cut-out on "went black" (phrase 3.40-4.52)
    b[4]['sfx'] = [s('paper', v(4, 0.0)),                    # TV print, silhouette
                   s('paper', v(4, 2.4))]                    # figure appears, "a masked figure" (gap 1.95-2.39)
    b[5]['sfx'] = [s('paper', v(5, 0.0)),                    # control-room rack print
                   s('buzz', v(5, 1.55)),                    # buzz on "only a buzz" (phrase 1.51-2.40)
                   s('typewriter', v(5, 3.2))]               # SIGNAL CUT · UNDER 30 SEC tag
    b[6]['sfx'] = [s('paper', v(6, 0.0)),                    # armchair TV print
                   s('pin', v(6, 1.7)),                      # red string pinned to first TV
                   s('typewriter', v(6, 2.9))]               # WTTW · 11 PM tag, on "W T T W"
    b[7]['sfx'] = [s('paper', v(7, 0.0)),                    # tower print
                   s('typewriter', v(7, 1.4))]               # ≈90 SECONDS tag
    b[8]['sfx'] = [s('paper', v(8, 0.0)),                    # dish print
                   s('paper', v(8, 1.05)),                   # beam arcs
                   s('pin', v(8, 4.1))]                      # WHO HAD THE GEAR? marker note, "That took skill"
    b[9]['sfx'] = [s('paper', v(9, 0.0)),                    # memo slip
                   s('typewriter', v(9, 0.1)),
                   s('stamp', vo_end(9) + 2)]                # UNIDENTIFIED just after "identified."
    ph1 = b[10]['voStartFrame'] + math.ceil(2.052 * 30)     # "Some suspect a station insider." ends 2.052 s (silencedetect)
    b[10]['sfx'] = [s('paper', v(10, 0.0)),                  # THEORY 1 card
                    s('stamp', ph1 + 2),                     # UNPROVEN 1 just after "insider."
                    s('paper', v(10, 2.55)),                 # THEORY 2 card, at "Others," (gap 3.0-3.35 is after "Others,")
                    s('stamp', vo_end(10) + 2)]              # UNPROVEN 2 just after "underground."
    b[11]['sfx'] = [s('paper', v(11, 0.0)),                  # statute slip
                    s('typewriter', v(11, 0.1)),
                    s('pin', v(11, 3.3)),                    # string links exhibits (gap 3.21-3.81)
                    s('folder', vo_end(11)),                 # folder slap right after "mask" (slap ~1 f into clip)
                    s('stamp', vo_end(11) + 3)]              # CASE OPEN, phrase end +3, after the folder
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    for bt in tl['beats']:
        if bt['n'] in STATIC_BEATS:
            amb.append({'file': 'ep08/sfx/tvstatic.wav', 'startFrame': bt['startFrame'],
                        'durationInFrames': bt['durationInFrames'], 'volume': STATIC_VOL, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    # extra_gaps: beats 1/9/10 +0.15 give >= 10 f of visual dwell after each stamp (brief's 9/10/11 holds
    # would exceed the cap). Beat 11 needs none (folder + CASE OPEN already have 16 f). stamp.wav is inaudible after ~3 f; SfxTrack caps it. No other holds.
    eg = {1: 0.15, 9: 0.15, 10: 0.15}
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
                print('capped at beat end (SfxTrack fades it):', b['n'], x['file'], '+', over)
    print('totalFrames', tl['totalFrames'], 'sec', round(tl['totalFrames'] / FPS, 2))
    for b in tl['beats']:
        print(b['n'], b['voDurationSec'], b['startFrame'], b['durationInFrames'])
    return tl


if __name__ == '__main__':
    main()
