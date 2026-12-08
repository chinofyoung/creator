import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep04-flannan-isles'
EPN = 'ep04'  # public/<EPN> prefix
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
       'wave': 0.5, 'clock': 0.8}
ROOMTONE_VOL = 0.18
STORM_VOL = 0.25
STORM_BEATS = (1, 5, 8, 9)
EP_SFX = ('wave', 'clock')


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Offsets are seconds into each beat's VO wav, from silencedetect (-35 dB, 0.1 s) phrase boundaries.
    Choices are documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)
    def s(name, at, end=None):
        f = f'ep04/sfx/{name}.wav' if name in EP_SFX else f'shared/sfx/{name}.wav'
        cue = {'file': f, 'atFrame': int(at), 'volume': VOL[name]}
        if end is not None:  # hard cap (absolute, exclusive); the episode fades the clip out into it
            cue['endFrame'] = int(end)
        return cue
    vo_end = lambda n: b[n]['voStartFrame'] + math.ceil(b[n]['voDurationSec'] * 30)
    beat_end = lambda n: b[n]['startFrame'] + b[n]['durationInFrames']
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 04 typed
                   s('stamp', v(1, 0.6)),                    # title thud, on "three lighthouse keepers"
                   s('paper', v(1, 1.95)),                   # lighthouse print slides in, after "vanished"
                   s('stamp', v(1, 4.4))]                    # UNSOLVED lands near "Scottish island"
    b[2]['sfx'] = [s('typewriter', v(2, 0.1)),               # tab types
                   s('paper', v(2, 1.0)),                    # map print
                   s('pin', v(2, 2.0)),                      # Eilean Mor circled
                   s('typewriter', v(2, 3.0))]               # EILEAN MOR note typed
    b[3]['sfx'] = [s('paper', v(3, 0.0)),                    # roster card
                   s('typewriter', v(3, 0.3)),               # KEEPERS ON DUTY
                   s('typewriter', v(3, 1.9)),               # James Ducat (phrase boundary 1.89)
                   s('typewriter', v(3, 3.08)),              # Thomas Marshall
                   s('typewriter', v(3, 4.15), beat_end(3) - 4)]  # Donald MacArthur; capped 4 f before the cut
    b[4]['sfx'] = [s('paper', v(4, 0.0)),                    # steamer print
                   s('typewriter', v(4, 1.4))]               # 15 DEC 1900 tag, after pause
    b[5]['sfx'] = [s('paper', v(5, 0.0)),                    # relief ship print
                   s('paper', v(5, 1.8)),                    # calendar slip
                   s('typewriter', v(5, 2.0))]               # 11 DAYS typed
    b[6]['sfx'] = [s('paper', v(6, 0.0)),                    # kitchen print
                   s('typewriter', v(6, 0.3)),               # checklist
                   s('clock', v(6, 1.45)),                   # 3 ticks (clip 0, 0.87, 1.17 s): pause, "had", last on "stopped"
                   s('typewriter', v(6, 1.9))]               # CLOCK: STOPPED typed on "the clock had stopped"
    b[7]['sfx'] = [s('paper', v(7, 0.0)),                    # coat hooks print
                   s('typewriter', v(7, 0.5)),               # OILSKINS GONE: 2 / LEFT ON HOOK: 1 slip
                   s('pin', v(7, 3.3))]                      # red marker circles the coat, on "hanging" (RMS onset 3.3 s)
    b[8]['sfx'] = [s('paper', v(8, 0.0)),                    # west landing print
                   s('typewriter', v(8, 1.3)),               # WEST LANDING tag
                   s('pin', v(8, 4.13))]                     # string (drawn from "heavy box") pinned on "high on the cliff"
    b[9]['sfx'] = [s('paper', v(9, 0.0)),                    # empty sea print
                   s('typewriter', v(9, 0.2))]               # BODIES: NEVER FOUND
    b[10]['sfx'] = [s('paper', v(10, 0.0)),                  # theory card 1
                    s('wave', v(10, 1.9)),                   # on "a huge wave"
                    s('stamp', v(10, 3.24)),                 # UNPROVEN, local 97: just after "away" (phrase ends 3.226 s)
                    s('paper', v(10, 3.9)),                  # theory card 2, after pause
                    s('stamp', vo_end(10) + 1)]              # UNPROVEN, 1 f after the VO ends (after "save him")
    b[11]['sfx'] = [s('paper', v(11, 0.0)),                  # beam print
                    s('pin', v(11, 2.5)),                    # string links exhibits
                    s('folder', v(11, 4.0)),                 # folder closes
                    s('stamp', vo_end(11) + 1)]              # CASE OPEN 1 f after the VO ends (silencedetect: clip end 5.654 s)
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    # one continuous bed per run of consecutive storm beats (8+9 merge: no dip / loop restart at the cut)
    for bt in tl['beats']:
        if bt['n'] not in STORM_BEATS:
            continue
        last = amb[-1]
        if last['file'] == 'ep04/sfx/storm.wav' and last['startFrame'] + last['durationInFrames'] == bt['startFrame']:
            last['durationInFrames'] += bt['durationInFrames']
        else:
            amb.append({'file': 'ep04/sfx/storm.wav', 'startFrame': bt['startFrame'],
                        'durationInFrames': bt['durationInFrames'], 'volume': STORM_VOL, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    eg = {7: 0.5, 10: 0.4, 11: 0.8}  # 10: hold so stamp 2 (VO end + 1) and its 18 f clip fit in the beat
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
