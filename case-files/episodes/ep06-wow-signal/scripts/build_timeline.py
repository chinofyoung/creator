import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep06-wow-signal'
EPN = 'ep06'  # public/<EPN> prefix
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
       'printer': 1.0, 'tone': 1.0}  # printer/tone stored quiet via gain_db (lines.json)
ROOMTONE_VOL = 0.18
STATIC_VOL = 0.2
STATIC_BEATS = (1, 2, 5, 6, 7, 8, 10)


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Offsets are seconds into each beat's VO wav, from silencedetect (-35 dB, 0.1 s) phrase boundaries.
    Choices are documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)
    vo_end = lambda n: b[n]['voStartFrame'] + math.ceil(b[n]['voDurationSec'] * 30)  # exclusive
    def s(name, at):
        f = f'ep06/sfx/{name}.wav' if name in ('printer', 'tone') else f'shared/sfx/{name}.wav'
        return {'file': f, 'atFrame': int(at), 'volume': VOL[name]}
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 06 typed
                   s('stamp', v(1, 0.5)),                    # title thud, on "In nineteen seventy-seven"
                   s('paper', v(1, 1.95)),                   # Big Ear print slides in, after "seventy-seven,"
                   s('stamp', vo_end(1) + 2)]                # UNSOLVED, local 224: just after "heard again." (clip end local 222)
    b[2]['sfx'] = [s('typewriter', v(2, 0.1)),               # tab types
                   s('paper', v(2, 0.9)),                    # Big Ear print
                   s('typewriter', v(2, 1.75))]              # BIG EAR · OHIO STATE UNIV. card, "run by Ohio State"
    b[3]['sfx'] = [s('paper', v(3, 0.0)),                    # fanfold stack print
                   s('printer', v(3, 0.15)),                 # printer burst under the printout
                   s('typewriter', v(3, 1.15))]              # J. EHMAN card after "Days later,"
    b[4]['sfx'] = [s('paper', v(4, 0.0)),                    # close-up printout card
                   s('tone', v(4, 2.2)),                     # radio tone starts ~0.1 s before "he circled it" (phrase gap 2.10-2.31 s)
                   s('pin', v(4, 4.75))]                     # marker writes "Wow!" on the last word
    b[5]['sfx'] = [s('paper', v(5, 0.0)),                    # duration card
                   s('typewriter', v(5, 0.1)),               # DURATION · 72 SECONDS typed
                   s('paper', v(5, 2.4)),                    # sky-sweep diagram print
                   s('pin', v(5, 3.2))]                      # fixed point marked
    b[6]['sfx'] = [s('paper', v(6, 0.0)),                    # frequency card
                   s('typewriter', v(6, 0.1)),               # 1420 MHz line typed
                   s('pin', v(6, 2.85))]                     # WHY HERE? marker note
    b[7]['sfx'] = [s('paper', v(7, 0.0)),                    # Sagittarius chart print
                   s('typewriter', v(7, 0.9)),               # SAGITTARIUS tag
                   s('pin', v(7, 2.07))]                     # red pin at the source area, local 62, on "Sagittarius"
    b[8]['sfx'] = [s('pin', v(8, 0.1)), s('pin', v(8, 0.8)), s('pin', v(8, 1.5)),     # three slips pinned
                   # NO SIGNAL x3, a rapid triple just after "It never came back." (clip end local 146): 147/153/159
                   s('stamp', vo_end(8) + 1), s('stamp', vo_end(8) + 7), s('stamp', vo_end(8) + 13)]
    # UNPROVEN just after each question ends (silencedetect 1.616 / 3.620 s, clip end 6.079 s): 50/110/184
    b[9]['sfx'] = [s('paper', v(9, 0.0)), s('stamp', v(9, 1.67)),   # THEORY 1, after "from Earth?"
                   s('paper', v(9, 2.1)), s('stamp', v(9, 3.67)),   # THEORY 2, after "in space?"
                   s('paper', v(9, 4.05)), s('stamp', vo_end(9) + 1)]  # THEORY 3, after "out there?"
    b[10]['sfx'] = [s('paper', v(10, 0.0)),                  # 2024 study slip
                    s('typewriter', v(10, 0.4)),
                    s('stamp', vo_end(10) + 1)]              # UNPROVEN, local 163: just after "proven it."
    b[11]['sfx'] = [s('paper', v(11, 0.0)),                  # empty-field print
                    s('typewriter', v(11, 0.1)),             # DEMOLISHED 1998 tag
                    s('pin', v(11, 2.2)),                    # string links exhibits
                    s('folder', vo_end(11)),                 # local 132: folder slap (clip frame ~1) right after "explained"
                    s('stamp', vo_end(11) + 5)]              # local 137: CASE OPEN just after the slap and the last word
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    for bt in tl['beats']:
        if bt['n'] in STATIC_BEATS:
            amb.append({'file': 'ep06/sfx/static.wav', 'startFrame': bt['startFrame'],
                        'durationInFrames': bt['durationInFrames'], 'volume': STATIC_VOL, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    # Holds (s): 1/8/9/10 give >= 11 f of visual dwell after each beat's last stamp (impact + settle).
    # stamp.wav is inaudible after ~3 f (< -56 dB), so its 18 f file needn't fit; SfxTrack caps + fades it.
    # 4: breath after "Wow!" (~0.5 s). 11: folder slap + CASE OPEN hold. Beats 2/3/5/6/7 keep the 0.25 s gap.
    eg = {1: 0.19, 4: 0.25, 8: 0.56, 9: 0.17, 10: 0.17, 11: 0.24}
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
