"""Episode timeline: lines.json + real VO durations -> timeline.json (segments + Pip beak track), music.json.
Frames are absolute at 30 fps. SFX atFrame values are word-synced from alignment/<ID>.json.
All episode-specific data (extra gaps, SFX / music cues, Shorts plans) comes from <episode>/episode.json.

Also the episode's Shorts -> shorts-timeline.json: {"S1": plan, "S2": plan, "S3": plan}, one plan per Short
(1080x1920), each {fps, width, height, durationFrames, crossfadeFrames, segments, music, sfx}, so check_mix.py works
on it (--plan S2). Every Short comes from one config shape, episode.json "shorts.plans.<key>" (see build_shorts):
  dialog Short   (S2, S3): its lines are the shorts-lines.json lines with beat == key; a Shorts line whose tts equals
                 an episode line's reuses that line's VO (field `src`). Needs leadIn, lineGap, extra.
  montage Short  (S1): "montage" present; open/close VO lines replay episode lines with the episode timeline's own
                 lengths and VO offsets, the montage clips are episode footage (needs timeline.json built first).

Usage: python3 build_timeline.py <episode id or folder> [episode|shorts ...]   (default: both)
       e.g. python3 scripts/build_timeline.py ep01 shorts"""
import json
import math
import sys

import episode as episode_mod
from pipeline import (anchor_frame, attach_mouths, load_words, music_cues, music_lengths, norm, plan_montage_short,
                      plan_segments, plan_short, probe, sfx_frame_lengths, sfx_names, trimmed_alignment, verse_words,
                      word_frames)


def build_episode(ep):
    fps = ep.fps
    cfg = ep.cfg['episode']
    lines = json.load(open(ep.path('lines.json')))['lines']
    vo = {l['id']: probe(ep.path_pub('vo', f"{l['id']}.wav")) for l in lines}
    segs = plan_segments(lines, vo, ep.public, fps=fps, extra_gaps=cfg.get('extraGaps'))
    flen = sfx_frame_lengths(ep, sfx_names(cfg['sfx']), fps)
    mlen = music_lengths(ep, cfg['music'], fps)
    S = {s['id']: s for s in segs}
    for s in segs:
        s['sfx'] = []
    for c in cfg['sfx']:
        seg = S[c['at']['seg']]
        at = int(anchor_frame(ep, S, c['at'], fps))
        seg['sfx'].append({'file': ep.audio_rel('sfx', c['name']), 'atFrame': at, 'volume': c['volume'],
                           'durationFrames': min(flen[c['name']], seg['startFrame'] + seg['durationFrames'] - at)})
    attach_mouths(segs, {l['id']: trimmed_alignment(ep, l['id']) for l in lines if l['speaker'] == 'pip'}, fps)
    cap = {l['id']: l['caption'] for l in lines}
    for s in segs:
        if s['kind'] == 'vo':
            s['caption'] = cap[s['id']]
    json.dump(segs, open(ep.path('timeline.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    json.dump(music_cues(ep, S, cfg['music'], mlen), open(ep.path('music.json'), 'w'), indent=2)
    total = segs[-1]['startFrame'] + segs[-1]['durationFrames']
    for s in segs:
        for x in s['sfx']:
            over = x['atFrame'] + x['durationFrames'] - (s['startFrame'] + s['durationFrames'])
            if over > 0:
                print('overrun', s['id'], x['file'], '+', over)
    print('totalFrames', total, 'sec', round(total / fps, 2), f'({int(total / fps // 60)}:{total / fps % 60:05.2f})')
    for s in segs:
        print(s['id'], s['kind'], s['startFrame'], s['durationFrames'], s.get('voDurationSec', ''))
    return segs


def build_shorts(ep):
    """episode.json "shorts": {crossfadeFrames, common: {sfx, music}, plans: {key: plan config}}. Every plan gets
    the common music and SFX plus its own; shared plan keys:
      card        CARD segment length (frames)
      sfx         [{name, volume, at: anchor}] or [{name, volume, each: segment kind, offset}] (one cue per segment
                  of that kind, at its start + offset)
      sfxFrames   optional {sfx name: frames}: play only that many frames of the sound (default: the whole file)
    dialog Short: leadIn, lineGap (seconds), extra {line id: seconds}
    montage Short: open, close [episode line ids], montage {clipFrames, clips: [{day, seg, offset, from?, until?,
                   focus: [[clip frame, stage x], ...]}]} (source frame = segment start + offset, range-checked)"""
    fps = ep.fps
    cfg = ep.cfg['shorts']
    verse = ep.cfg['memoryVerse']
    xf = cfg['crossfadeFrames']
    ep_tts = {l['tts']: l['id'] for l in json.load(open(ep.path('lines.json')))['lines']}
    lines = json.load(open(ep.path('shorts-lines.json')))['lines']
    src = {l['id']: ep_tts.get(l['tts'], l['id']) for l in lines}
    vo = {l['id']: probe(ep.path_pub('vo', f"{src[l['id']]}.wav")) for l in lines}
    T = None
    all_sfx = list(cfg['common']['sfx']) + [c for p in cfg['plans'].values() for c in p['sfx']]
    flen = sfx_frame_lengths(ep, sfx_names(all_sfx), fps)
    out = {}
    for key, pc in cfg['plans'].items():
        if 'montage' in pc:
            if T is None:
                T = {s['id']: s for s in json.load(open(ep.path('timeline.json')))}
            segs = plan_montage_short(T, pc['open'], pc['montage'], pc['close'], xf, pc['card'])
        else:
            segs = dialog_short(ep, pc, [l for l in lines if l['beat'] == key], src, vo, verse)
        S = {s['id']: s for s in segs}
        total = S['CARD']['startFrame'] + S['CARD']['durationFrames']
        length = {**flen, **pc.get('sfxFrames', {})}
        fx = []
        for c in cfg['common']['sfx'] + pc['sfx']:
            if 'each' in c:
                ats = [s['startFrame'] + c['offset'] for s in segs if s['kind'] == c['each']]
            else:
                ats = [int(anchor_frame(ep, S, c['at'], fps))]
            fx += [{'file': ep.audio_rel('sfx', c['name']), 'atFrame': at, 'volume': c['volume'],
                    'durationFrames': min(length[c['name']], total - at)} for at in ats]
        out[key] = {
            'fps': fps, 'width': ep.channel['shortWidth'], 'height': ep.channel['shortHeight'],
            'durationFrames': total, 'crossfadeFrames': xf,
            'segments': segs,
            'music': music_cues(ep, S, cfg['common']['music'], {}),
            'sfx': sorted(fx, key=lambda x: x['atFrame']),
        }
        print(f'{key}: {total} frames = {total / fps:.2f} s')
        for s in segs:
            print(f"  {s['id']:5s} {s['kind']:8s} {s['startFrame']:5d} +{s['durationFrames']:4d}  vo {s.get('voDurationSec', '')}"
                  f"{'  (reuses ' + s['src'] + ')' if s.get('src', s['id']) != s['id'] else ''}")
    json.dump(out, open(ep.path('shorts-timeline.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    return out


def dialog_short(ep, pc, ls, src, vo, verse):
    """Segments of a dialog Short: its shorts-lines.json lines `ls`, with VO audio, captions, word frames, the
    memory verse's word indices and Pip's beak track."""
    fps = ep.fps
    segs = plan_short(ls, vo, fps, pc['leadIn'], pc['lineGap'], pc['extra'], pc['card'])
    L = {l['id']: l for l in ls}
    for s in segs:
        if s['kind'] != 'vo':
            continue
        l, sid = L[s['id']], src[s['id']]
        s['audio'] = f'{ep.public}/vo/{sid}.wav'
        s['src'] = sid
        s['caption'] = l['caption']
        ws = load_words(ep, sid)
        s['words'] = word_frames(ws, s['voStartFrame'], fps)
        # the memory verse's line (a verse that is the WEB's first clause keeps its ';' in the verbatim quote and
        # closes with '.' on the card, as Ep04's Gen 8:1: compare without the closing mark)
        if (l.get('quote') or '').rstrip('.;') == verse['text'].rstrip('.;'):
            s['verseWords'] = verse_words(ws, verse['text'])
            s['refFrame'] = next(w['startFrame'] for w in s['words'] if norm(w['word']).startswith(verse['refWord']))
    attach_mouths(segs, {s['id']: trimmed_alignment(ep, s['src']) for s in segs
                         if s['kind'] == 'vo' and s['speaker'] == 'pip'}, fps)
    return segs


if __name__ == '__main__':
    ep, parts = episode_mod.split_episode_arg(sys.argv[1:])
    parts = parts or ['episode', 'shorts']
    if 'episode' in parts:
        build_episode(ep)
    if 'shorts' in parts:
        build_shorts(ep)
