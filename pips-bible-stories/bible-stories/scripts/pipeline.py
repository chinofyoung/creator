"""Episode-agnostic timeline helpers: segment planners, beak (mouth) tracks, word frames, anchors, music/SFX
placement. Everything episode-specific is passed in (episode.py loads it from <episode>/episode.json)."""
import json
import math
import re
import subprocess

VOWELS = set('aeiouAEIOU')


def plan_segments(lines, vo_seconds, public, fps=30, lead_in=0.3, line_gap=0.35, beat_gap=0.7, title_frames=150,
                  end_hold_frames=150, extra_gaps=None):
    """lines: script-order dicts with id, beat, speaker. vo_seconds: id -> seconds. `public`: public/ subdir
    holding the episode's vo/ (audio path prefix). Inserts the title segment after the last beat-0 line and an
    'end' hold segment after the last line. Contiguous integer frames.
    A line's segment = lead-in (first line only) + ceil(vo*fps) + gap (line_gap in-beat, beat_gap across beats,
    0 after the last line) + extra_gaps[id]."""
    extra_gaps = dict(extra_gaps or {})
    ids = [l['id'] for l in lines]
    unknown = set(extra_gaps) - set(ids)
    if unknown:
        raise KeyError(f'extra_gaps for unknown line ids: {sorted(unknown)}')
    last_zero = max((i for i, l in enumerate(lines) if l['beat'] == '0'), default=None)
    segs, f0 = [], 0

    def add(seg):
        nonlocal f0
        seg['startFrame'] = f0
        segs.append(seg)
        f0 += seg['durationFrames']

    for i, l in enumerate(lines):
        lead = round(lead_in * fps) if i == 0 else 0
        vo_frames = math.ceil(vo_seconds[l['id']] * fps)
        if i == len(lines) - 1:
            gap = 0
        elif lines[i + 1]['beat'] == l['beat']:
            gap = round(line_gap * fps)
        else:
            gap = round(beat_gap * fps)
        gap += round(extra_gaps.get(l['id'], 0.0) * fps)
        seg = {'id': l['id'], 'kind': 'vo', 'beat': l['beat'], 'speaker': l['speaker'],
               'durationFrames': lead + vo_frames + gap, 'audio': f"{public}/vo/{l['id']}.wav",
               'voDurationSec': round(vo_seconds[l['id']], 3)}
        add(seg)
        seg['voStartFrame'] = seg['startFrame'] + lead
        if i == last_zero:
            add({'id': 'T', 'kind': 'title', 'beat': 'T', 'durationFrames': title_frames})
    add({'id': 'E', 'kind': 'end', 'beat': 'E', 'durationFrames': end_hold_frames})
    order = ['id', 'kind', 'beat', 'speaker', 'startFrame', 'durationFrames', 'audio', 'voStartFrame', 'voDurationSec']
    return [{k: s[k] for k in order if k in s} for s in segs]


def mouth_track(alignment, fps):
    """Per-frame beak openness 0..1. A frame is 'active' if any non-space character overlaps it; vowel -> 1.0,
    consonant -> 0.5, punctuation -> 0; max over the frame's characters, then a 3-frame moving average,
    clamped, then frames with no non-space character overlap are forced to exactly 0."""
    cs = alignment['characters']
    st = alignment['character_start_times_seconds']
    en = alignment['character_end_times_seconds']
    n = math.ceil(max(en) * fps) + 1
    raw, active = [0.0] * n, [False] * n
    for c, s, e in zip(cs, st, en):
        if c.isspace():
            continue
        v = 1.0 if c in VOWELS else (0.5 if c.isalpha() else 0.0)
        f0 = max(0, int(math.floor(s * fps)))
        f1 = min(n - 1, int(math.ceil(e * fps)) - 1)
        for f in range(f0, max(f0, f1) + 1):
            if s < (f + 1) / fps and e > f / fps:
                active[f] = True
                raw[f] = max(raw[f], v)
    out = []
    for f in range(n):
        w = [raw[j] for j in (f - 1, f, f + 1) if 0 <= j < n]
        v = sum(w) / 3.0  # edges: missing neighbours count as 0
        out.append(round(min(1.0, max(0.0, v)), 3) if active[f] else 0.0)
    return out


def attach_mouths(segs, alignments, fps=30):
    """alignments: id -> alignment dict (times already relative to the trimmed wav). Pip vo segments only."""
    for s in segs:
        if s['kind'] == 'vo' and s['speaker'] == 'pip':
            s['mouth'] = mouth_track(alignments[s['id']], fps)
    return segs


def plan_short(lines, vo_seconds, fps=30, lead_in=0.5, line_gap=0.4, extra=None, card_frames=135):
    """Contiguous integer-frame segments for one Short: one vo segment per line (lead-in before the first, then
    ceil(vo*fps) + gap + extra[id]), then a CARD segment. No title / end hold."""
    extra = dict(extra or {})
    unknown = set(extra) - {l['id'] for l in lines}
    if unknown:
        raise KeyError(f'extra for unknown line ids: {sorted(unknown)}')
    segs, f0 = [], 0
    for i, l in enumerate(lines):
        lead = round(lead_in * fps) if i == 0 else 0
        dur = lead + math.ceil(vo_seconds[l['id']] * fps) + round(line_gap * fps) + round(extra.get(l['id'], 0) * fps)
        segs.append({'id': l['id'], 'kind': 'vo', 'beat': l['beat'], 'speaker': l['speaker'], 'startFrame': f0,
                     'durationFrames': dur, 'voStartFrame': f0 + lead, 'voDurationSec': round(vo_seconds[l['id']], 3)})
        f0 += dur
    segs.append({'id': 'CARD', 'kind': 'card', 'beat': lines[0]['beat'], 'startFrame': f0, 'durationFrames': card_frames})
    return segs


def montage_src(T, id_, offset, span, from_id=None, until_id=None):
    """Episode absolute frame `offset` frames into timeline segment `id_` (T: id -> episode timeline segment),
    guarded like episodeSrc in src/episode/shortKit.tsx: the clip's `span` frames must stay inside segments
    from_id..until_id (default: just `id_`), else ValueError, so a re-timed timeline.json can't silently shift a
    montage clip onto the wrong shot."""
    from_id = from_id or id_
    until_id = until_id or id_
    for k in (id_, from_id, until_id):
        if k not in T:
            raise ValueError(f"montage: timeline.json has no segment {k!r}")
    start = T[id_]["startFrame"] + offset
    lo = T[from_id]["startFrame"]
    hi = T[until_id]["startFrame"] + T[until_id]["durationFrames"]  # exclusive
    if offset < 0 or start < lo or start + span > hi:
        raise ValueError(
            f"montage: episode frames {start}-{start + span - 1} ({id_} +{offset}, {span} frames) leave "
            f"{from_id}..{until_id} ({lo}-{hi - 1}); re-check the Short's montage offsets against timeline.json")
    return start


def plan_montage_short(T, open_ids, montage, close_ids, xf, card_frames):
    """Segments for a montage Short (Short 1): the episode's own VO lines `open_ids` (each keeps its episode
    segment length and VO offset, field `src` = the episode line), then montage clips of episode footage
    (montage = {clipFrames, clips: [{day, seg, offset, from?, until?, focus}]}, each clip fading in over the
    previous one: a new clip every clipFrames - xf), then `close_ids` (the first crossfades in over the last clip),
    then a CARD crossfading in over the last line. T: id -> episode timeline segment."""
    clip = montage["clipFrames"]
    segs, f = [], 0

    def vo(id_):
        nonlocal f
        s = T[id_]
        segs.append({
            "id": id_, "kind": "vo", "beat": s["beat"], "speaker": s["speaker"],
            "startFrame": f, "durationFrames": s["durationFrames"],
            "audio": s["audio"], "voStartFrame": f + (s["voStartFrame"] - s["startFrame"]), "voDurationSec": s["voDurationSec"],
            "src": id_,
        })
        f += s["durationFrames"]

    for id_ in open_ids:
        vo(id_)
    # each source frame is a timeline segment start + an offset (never a literal episode frame)
    for m in montage["clips"]:
        segs.append({
            "id": f"M{m['day']}", "kind": "montage", "day": m["day"],
            "startFrame": f, "durationFrames": clip,
            "srcFrame": montage_src(T, m["seg"], m["offset"], clip, m.get("from"), m.get("until")),
            "focusKeys": [[a, b] for a, b in m["focus"]],
        })
        f += clip - xf
    for id_ in close_ids:
        vo(id_)
    f -= xf
    segs.append({"id": "CARD", "kind": "card", "startFrame": f, "durationFrames": card_frames})
    return segs


def word_frames(words, vo_start, fps=30):
    return [{'word': w['word'], 'startFrame': vo_start + round(w['start'] * fps), 'endFrame': vo_start + round(w['end'] * fps)}
            for w in words]


def norm(w):
    return re.sub(r"[^a-z']", '', w.lower())


def verse_words(words, verse):
    """Indices of the verse's words inside a line's alignment words (punctuation and quotes ignored)."""
    toks = [norm(t) for t in verse.split()]
    ws = [norm(w['word']) for w in words]
    for i in range(len(ws) - len(toks) + 1):
        if ws[i:i + len(toks)] == toks:
            return list(range(i, i + len(toks)))
    raise ValueError('verse not found in alignment words')


# ---------- episode data access ----------

def probe(path):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', path]).decode())


def _align(ep, bid):
    return json.load(open(ep.path('alignment', f'{bid}.json')))


def load_words(ep, bid):
    return _align(ep, bid)['words']


def trimmed_alignment(ep, bid):
    a = _align(ep, bid)
    off = a['trimOffsetSec']
    r = a['rawAlignment']
    return {'characters': r['characters'],
            'character_start_times_seconds': [max(0.0, t - off) for t in r['character_start_times_seconds']],
            'character_end_times_seconds': [max(0.0, t - off) for t in r['character_end_times_seconds']]}


# ---------- anchors (SFX / music data in episode.json) ----------
# A frame anchor: {"seg": id, "offset": n}                         -> segment start + offset
#                 {"seg": id, "word": w, "nth": 0, "last": false, "offset": n}
#                                                                  -> frame of that spoken word (alignment) + offset
# A position:     int | {"seg": id, "edge": "start"|"end", "plus": n}

def anchor_frame(ep, S, at, fps):
    seg = S[at['seg']]
    off = at.get('offset', 0)
    if 'word' not in at:
        return seg['startFrame'] + off
    ws = [x for x in load_words(ep, seg.get('src', seg['id'])) if norm(x['word']).startswith(norm(at['word']))]
    h = ws[-1] if at.get('last') else ws[at.get('nth', 0)]
    return seg['voStartFrame'] + round(h['start'] * fps) + off


def position(S, p):
    if isinstance(p, int):
        return p
    seg = S[p['seg']]
    f = seg['startFrame'] + (seg['durationFrames'] if p.get('edge', 'start') == 'end' else 0)
    return f + p.get('plus', 0)


def sfx_names(*cue_lists):
    return sorted({c['name'] for cues in cue_lists for c in cues})


def sfx_frame_lengths(ep, names, fps):
    return {n: math.ceil(probe(ep.audio_path('sfx', n)) * fps) for n in names}


def music_cues(ep, S, cues, mlen):
    """cues: [{file, start: position, end: position, capToFile?: bool, props: {...}}] -> music.json-style list.
    Duration = end - start, or min(file length, that) when capToFile."""
    out = []
    for c in cues:
        start = position(S, c['start'])
        dur = position(S, c['end']) - start
        if c.get('capToFile'):
            dur = min(mlen[c['file']], dur)
        out.append({'file': ep.audio_rel('music', c['file']), 'startFrame': start, 'durationFrames': dur,
                    **c['props']})
    return out


def music_lengths(ep, cues, fps):
    return {c['file']: math.floor(probe(ep.audio_path('music', c['file'])) * fps)
            for c in cues if c.get('capToFile')}
