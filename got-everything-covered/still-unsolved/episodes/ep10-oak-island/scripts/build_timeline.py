import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep10-oak-island'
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
       'shovel': 1.0, 'flood': 1.0}  # shovel/flood stored quiet via gain_db (lines.json)
ROOMTONE_VOL = 0.18
SURF_VOL = 0.2
SURF_BEATS = (1, 2, 3, 9, 11)
EP10_SFX = ('shovel', 'flood')
# Audible phrase ends, frames from the start of each VO wav (per-frame RMS > -45 dB, last active frame + 1).
# The wav itself is longer (decay tail + retained silence), so these, not the wav duration, drive stamp cues.
AUDIBLE_END = {1: 220, 2: 93, 3: 183, 4: 176, 5: 150, 6: 170, 7: 105, 8: 107, 9: 174, 10: 173, 11: 159}
PHRASE1_END_9 = 62   # "Some believe something was buried below." (quiet run 62-78)
STAMP_OFF = 2        # stamp lands phrase end + 2 frames
DWELL = 11           # visual frames on screen after the last stamp of a beat


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Offsets are seconds into each beat's VO wav, from per-frame RMS quiet runs (>=5 f below -45 dB).
    Stamps/folder: audible phrase end + 2 frames. Choices in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)
    end = lambda n: b[n]['voStartFrame'] + AUDIBLE_END[n]  # first silent frame after the phrase
    def s(name, at):
        f = f'ep10/sfx/{name}.wav' if name in EP10_SFX else f'shared/sfx/{name}.wav'
        return {'file': f, 'atFrame': int(at), 'volume': VOL[name]}
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 10 typed
                   s('stamp', v(1, 0.5)),                    # title thud
                   s('paper', v(1, 2.4)),                    # island print slides in, after "fifty years," (quiet 2.1-2.4)
                   s('stamp', end(1) + STAMP_OFF)]           # UNSOLVED just after "never been found."
    b[2]['sfx'] = [s('typewriter', v(2, 0.1)),               # tab types
                   s('paper', v(2, 0.5)),                    # map print
                   s('typewriter', v(2, 1.3))]               # MAHONE BAY tag, after "Oak Island," (quiet 0.93-1.27)
    b[3]['sfx'] = [s('paper', v(3, 0.0)),                    # oak print
                   s('typewriter', v(3, 0.4)),               # THE STORY · 1795 tag
                   s('shovel', v(3, 5.2))]                   # on "started digging" (quiet 5.0-5.2)
    b[4]['sfx'] = [s('paper', v(4, 0.0)),                    # shaft cross-section
                   s('paper', v(4, 3.6))]                    # stone slab, at "and a stone" (quiet 3.1-3.6)
    b[5]['sfx'] = [s('paper', v(5, 0.0)),
                   s('typewriter', v(5, 0.3)),               # FIRST PRINTED ACCOUNTS slip
                   s('stamp', end(5) + STAMP_OFF)]           # UNVERIFIED just after "lost."
    b[6]['sfx'] = [s('paper', v(6, 0.0)),                    # headframe print
                   s('typewriter', v(6, 1.3)),               # 1861 · 1866 · 1909 tag, after "On record:" (quiet 0.7-1.27)
                   s('shovel', v(6, 3.3))]                   # under "dug into" (quiet 2.9-3.27)
    b[7]['sfx'] = [s('paper', v(7, 0.0)),
                   s('flood', v(7, 2.0)),                    # on "seawater flooded in" (quiet 1.7-2.0)
                   s('pin', v(7, 3.0))]                      # WHY? marker note
    b[8]['sfx'] = [s('paper', v(8, 0.0)),                    # Old Gold card
                   s('typewriter', v(8, 0.1)),
                   s('pin', v(8, 2.0))]                      # red string to headframe
    b[9]['sfx'] = [s('paper', v(9, 0.0)),                    # theory 1 card
                   s('typewriter', v(9, 0.1)),
                   s('stamp', b[9]['voStartFrame'] + PHRASE1_END_9 + STAMP_OFF),  # UNPROVEN 1 after "below."
                   s('paper', v(9, 2.6)),                    # theory 2 card, at "Others," (quiet 2.07-2.6)
                   s('stamp', end(9) + STAMP_OFF)]           # UNPROVEN 2 after "tides."
    b[10]['sfx'] = [s('paper', v(10, 0.0)),                  # study slip
                    s('typewriter', v(10, 0.1)),
                    s('stamp', end(10) + STAMP_OFF)]         # NO TUNNELS after "tunnels."
    b[11]['sfx'] = [s('paper', v(11, 0.0)),                  # folder pull back
                    s('pin', v(11, 1.8)),                    # string links exhibits, at "But" (quiet 1.3-1.8)
                    s('folder', end(11)),                    # folder slap right after "bottom"
                    s('stamp', end(11) + STAMP_OFF + 1)]     # CASE OPEN, phrase end +3, after the folder
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    for bt in tl['beats']:
        if bt['n'] in SURF_BEATS:
            amb.append({'file': 'ep10/sfx/surf.wav', 'startFrame': bt['startFrame'],
                        'durationInFrames': bt['durationInFrames'], 'volume': SURF_VOL, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}'], stdin=subprocess.DEVNULL).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    # extra_gaps: minimal holds so every beat's last stamp keeps >= DWELL visual frames (controller ruling:
    # ~10-12 f, never hold for the 18 f stamp clip). Line gaps stay 0.25 s. Beats 5/9/10/11 add 0.
    stamp_beats = {1: AUDIBLE_END[1], 5: AUDIBLE_END[5], 9: AUDIBLE_END[9], 10: AUDIBLE_END[10]}
    eg = {}
    for n, endf in stamp_beats.items():
        lead = 0.3 if n == 1 else 0.0
        need = (round(lead * 30) + endf + STAMP_OFF + DWELL) / 30 - (lead + durs[n - 1] + gap)
        if need > 0:
            eg[n] = math.ceil(need * 100) / 100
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
