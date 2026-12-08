import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep07-amelia-earhart'
EPN = 'ep07'  # public/<EPN> prefix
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
       'engine': 1.0, 'radio': 1.0}  # engine/radio stored quiet via gain_db (lines.json)
ROOMTONE_VOL = 0.18
OCEAN_VOL = 0.2
OCEAN_BEATS = (1, 4, 5, 8, 10)
ONESHOTS = ('engine', 'radio')


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Offsets are seconds into each beat's VO wav, from silencedetect (-35 dB, 0.1 s) phrase boundaries.
    Stamps sit at phrase end + 2 frames. Choices are documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)
    vo_end = lambda n: b[n]['voStartFrame'] + math.ceil(b[n]['voDurationSec'] * 30)  # exclusive
    def s(name, at):
        f = f'ep07/sfx/{name}.wav' if name in ONESHOTS else f'shared/sfx/{name}.wav'
        return {'file': f, 'atFrame': int(at), 'volume': VOL[name]}
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 07 typed
                   s('stamp', v(1, 0.5)),                    # title thud
                   s('paper', v(1, 1.75)),                   # Electra print slides in, after the 1.44-1.74 s gap
                   s('engine', v(1, 1.75)),                  # engine drone under the print
                   s('stamp', vo_end(1) + 2)]                # UNSOLVED just after "never found."
    b[2]['sfx'] = [s('typewriter', v(2, 0.1)),               # tab types
                   s('paper', v(2, 0.9))]                    # route map print
    b[3]['sfx'] = [s('typewriter', v(3, 0.1)),               # crew card
                   s('paper', v(3, 1.53)),                   # 7,000 MI TO GO slip slides in (pin - 10 f, before "seven thousand")
                   s('pin', v(3, 1.86))]                     # 7,000 MI TO GO tag, after "Fred Noonan,"
    b[4]['sfx'] = [s('paper', v(4, 0.0)),                    # island print
                   s('typewriter', v(4, 0.2)),               # HOWLAND ISLAND tag
                   s('engine', v(4, 1.3)),                   # on "took off" (gap 1.09-1.30 s)
                   s('pin', v(4, 3.57))]                     # on "speck" (after "a tiny", RMS onset ~3.57 s)
    b[5]['sfx'] = [s('paper', v(5, 0.0)),                    # Itasca print
                   s('typewriter', v(5, 0.15))]              # USCGC ITASCA tag
    b[6]['sfx'] = [s('paper', v(6, 0.0)),                    # radio set print
                   s('radio', v(6, 1.0)),                    # crackle under "Her voice came through:" and the message
                   s('typewriter', v(6, 1.71)),              # log slip as the message starts
                   s('pin', v(6, 4.24))]                     # red marker on "CANNOT SEE YOU" (phrase end 4.24 s)
    b[7]['sfx'] = [s('paper', v(7, 0.0)),                    # 8:43 log slip slides in over the 7:42 slip
                   s('typewriter', v(7, 1.6)),               # entry types under "she radioed one last position"
                   s('radio', v(7, 3.6))]                    # fades out under "heard nothing" (clip ends inside the beat)
    b[8]['sfx'] = [s('paper', v(8, 0.0)),                    # seaplane print
                   s('typewriter', v(8, 0.5)),               # SEARCH ENDS tag
                   s('stamp', vo_end(8) + 2)]                # NO TRACE just after "nothing."
    # UNPROVEN #1 just after "sank." (silencedetect 2.772 s), #2 just after the clip end
    b[9]['sfx'] = [s('paper', v(9, 0.0)),                    # THEORY 1 card
                   s('stamp', v(9, 2.772) + 2),
                   s('paper', v(9, 3.39)),                   # THEORY 2 card, after the 2.77-3.39 s gap
                   s('pin', v(9, 4.2)),                      # Nikumaroro atoll print
                   s('stamp', vo_end(9) + 2)]
    b[10]['sfx'] = [s('paper', v(10, 0.0)),                  # sonar strip print
                    s('typewriter', v(10, 0.3)),             # 2024 SONAR TARGET tag
                    s('stamp', vo_end(10) + 2)]              # RULED OUT just after "rocks."
    b[11]['sfx'] = [s('paper', v(11, 0.0)),                  # pull-back print
                    s('pin', v(11, 1.0)),                    # string links exhibits
                    s('folder', vo_end(11)),                 # folder slap (clip frame ~1) right after "Earhart."
                    s('stamp', vo_end(11) + 3)]              # CASE OPEN, phrase end + 3
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    for bt in tl['beats']:
        if bt['n'] in OCEAN_BEATS:
            amb.append({'file': 'ep07/sfx/ocean.wav', 'startFrame': bt['startFrame'],
                        'durationInFrames': bt['durationInFrames'], 'volume': OCEAN_VOL, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    # Beats 6/9/11 per brief; 1/8/10 add a short hold so the last stamp gets >= 10 f of visual dwell.
    eg = {6: 0.5, 9: 0.4, 11: 0.8, 1: 0.2, 8: 0.2, 10: 0.2}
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
