import json, math, os, unittest
import episode as episode_mod
import pipeline as bt

EP01 = episode_mod.load('ep01')
PUBLIC = EP01.public
MEMORY_VERSE = EP01.cfg['memoryVerse']['text']

FPS = 30


def mk_lines():
    spec = [('0.1', '0', 'pip'), ('0.2', '0', 'pip'), ('1.1', '1', 'narrator'), ('1.2', '1', 'narrator'),
            ('1.4', '1', 'pip'), ('2.1', '2', 'narrator'), ('E.1', 'E', 'pip')]
    return [{'id': i, 'beat': b, 'speaker': s, 'caption': 'c ' + i, 'tts': 't ' + i} for i, b, s in spec]


def mk_vo(lines):
    return {l['id']: 2.0 + 0.1 * n for n, l in enumerate(lines)}


def mk_alignment():
    # "Oh no" : O h ' ' n o ; times in seconds, with a leading silence 0.50 and a gap between words
    chars = list('Oh no')
    starts = [0.50, 0.58, 0.66, 1.00, 1.08]
    ends = [0.58, 0.66, 1.00, 1.08, 1.20]
    return {'characters': chars, 'character_start_times_seconds': starts, 'character_end_times_seconds': ends}


class PlanTests(unittest.TestCase):
    def setUp(self):
        self.lines = mk_lines()
        self.segs = bt.plan_segments(self.lines, mk_vo(self.lines), PUBLIC)

    def test_segments_contiguous_and_integer(self):
        pos = 0
        for s in self.segs:
            self.assertIsInstance(s['startFrame'], int)
            self.assertIsInstance(s['durationFrames'], int)
            self.assertEqual(s['startFrame'], pos)
            pos += s['durationFrames']

    def test_title_follows_beat_0_and_end_is_last(self):
        ids = [s['id'] for s in self.segs]
        self.assertEqual(ids[:4], ['0.1', '0.2', 'T', '1.1'])
        self.assertEqual(self.segs[ids.index('T')]['kind'], 'title')
        self.assertEqual(self.segs[ids.index('T')]['durationFrames'], 150)
        self.assertEqual(self.segs[-1]['kind'], 'end')
        self.assertEqual(self.segs[-1]['durationFrames'], 150)
        self.assertEqual(self.segs[-2]['id'], 'E.1')
        self.assertEqual(sum(s['kind'] == 'end' for s in self.segs), 1)

    def gap(self, bid):
        s = next(x for x in self.segs if x['id'] == bid)
        vo = mk_vo(self.lines)[bid]
        lead = s['voStartFrame'] - s['startFrame']
        return s['durationFrames'] - lead - math.ceil(vo * FPS)

    def test_line_gap_vs_beat_gap(self):
        self.assertEqual(self.gap('1.1'), round(0.35 * FPS))   # same beat
        self.assertEqual(self.gap('1.2'), round(0.35 * FPS))
        self.assertEqual(self.gap('0.2'), round(0.7 * FPS))    # beat 0 -> title
        self.assertEqual(self.gap('1.4'), round(0.7 * FPS))    # beat 1 -> 2
        self.assertEqual(self.gap('E.1'), 0)                   # last line: the end hold follows

    def test_first_line_has_lead_in(self):
        self.assertEqual(self.segs[0]['voStartFrame'], round(0.3 * FPS))
        self.assertEqual(self.segs[1]['voStartFrame'], self.segs[1]['startFrame'])

    def test_extra_gaps(self):
        base = self.gap('1.2')
        segs = bt.plan_segments(self.lines, mk_vo(self.lines), PUBLIC, extra_gaps={'1.2': 1.0})
        s = next(x for x in segs if x['id'] == '1.2')
        self.assertEqual(s['durationFrames'] - next(x for x in self.segs if x['id'] == '1.2')['durationFrames'], 30)
        self.assertEqual(base, round(0.35 * FPS))

    def test_extra_gaps_unknown_id_raises(self):
        with self.assertRaises(KeyError):
            bt.plan_segments(self.lines, mk_vo(self.lines), PUBLIC, extra_gaps={'9.9': 1.0})

    def test_pip_segments_have_mouth_and_narrator_dont(self):
        al = {s['id']: mk_alignment() for s in self.segs if s.get('speaker') == 'pip'}
        out = bt.attach_mouths(self.segs, al, FPS)
        for s in out:
            if s['kind'] != 'vo':
                continue
            if s['speaker'] == 'pip':
                self.assertIn('mouth', s)
            else:
                self.assertNotIn('mouth', s)


class MouthTests(unittest.TestCase):
    def setUp(self):
        self.al = mk_alignment()
        self.m = bt.mouth_track(self.al, FPS)

    def test_mouth_zero_in_silence(self):
        al = self.al
        spans = [(s, e) for c, s, e in zip(al['characters'], al['character_start_times_seconds'],
                                           al['character_end_times_seconds']) if not c.isspace()]
        silent = 0
        for f, v in enumerate(self.m):
            lo, hi = f / FPS, (f + 1) / FPS
            if not any(s < hi and e > lo for s, e in spans):
                silent += 1
                self.assertEqual(v, 0, f'frame {f}')
        self.assertGreater(silent, 5)

    def test_mouth_opens_on_first_character(self):
        f = int(self.al['character_start_times_seconds'][0] * FPS)
        self.assertGreater(self.m[f], 0.3)

    def test_mouth_length(self):
        self.assertEqual(len(self.m), math.ceil(1.20 * FPS) + 1)

    def test_mouth_values_in_unit_range(self):
        self.assertTrue(all(0.0 <= v <= 1.0 for v in self.m))
        self.assertGreater(max(self.m), 0.5)


def mk_short_lines():
    spec = [('S2.1', 'pip'), ('S2.2', 'narrator'), ('S2.3', 'narrator'), ('S2.4', 'pip')]
    return [{'id': i, 'beat': 'S2', 'speaker': sp} for i, sp in spec]


class ShortPlanTests(unittest.TestCase):
    def setUp(self):
        self.lines = mk_short_lines()
        self.vo = {l['id']: 2.0 + 0.1 * n for n, l in enumerate(self.lines)}
        self.segs = bt.plan_short(self.lines, self.vo, FPS, lead_in=0.5, line_gap=0.4, extra={'S2.2': 1.0}, card_frames=120)

    def test_contiguous_from_zero_and_card_last(self):
        pos = 0
        for s in self.segs:
            self.assertIsInstance(s['startFrame'], int)
            self.assertEqual(s['startFrame'], pos)
            pos += s['durationFrames']
        self.assertEqual(self.segs[-1]['id'], 'CARD')
        self.assertEqual(self.segs[-1]['durationFrames'], 120)

    def test_lead_gap_extra(self):
        s1, s2, s3 = self.segs[:3]
        self.assertEqual(s1['voStartFrame'], 15)
        self.assertEqual(s2['voStartFrame'], s2['startFrame'])
        self.assertEqual(s1['durationFrames'], 15 + math.ceil(2.0 * FPS) + 12)
        self.assertEqual(s2['durationFrames'], math.ceil(2.1 * FPS) + 12 + 30)

    def test_extra_unknown_raises(self):
        with self.assertRaises(KeyError):
            bt.plan_short(self.lines, self.vo, extra={'S9.9': 1})

    def test_mouth_only_on_pip(self):
        al = {s['id']: mk_alignment() for s in self.segs if s.get('speaker') == 'pip'}
        for s in bt.attach_mouths(self.segs, al, FPS):
            self.assertEqual('mouth' in s, s.get('speaker') == 'pip', s['id'])

    def test_verse_words(self):
        words = [{'word': w} for w in 'Here is our verse… “In the beginning, God created the heavens and the earth.” Genesis'.split()]
        self.assertEqual(bt.verse_words(words, MEMORY_VERSE), list(range(4, 14)))
        with self.assertRaises(ValueError):
            bt.verse_words(words[:8], MEMORY_VERSE)


class MontageShortPlanTests(unittest.TestCase):
    """plan_montage_short (Short 1): episode VO lines, montage clips of episode footage, CARD."""
    def setUp(self):
        lines = mk_lines()
        segs = bt.plan_segments(lines, mk_vo(lines), PUBLIC, FPS)
        self.T = {s['id']: s for s in segs}
        self.montage = {'clipFrames': 40, 'clips': [
            {'day': 1, 'seg': '1.1', 'offset': 5, 'focus': [[0, 900], [40, 1000]]},
            {'day': 2, 'seg': '1.2', 'offset': 0, 'until': '1.4', 'focus': [[0, 960]]},
        ]}
        self.segs = bt.plan_montage_short(self.T, ['0.1', '0.2'], self.montage, ['2.1'], 10, 120)

    def test_layout(self):
        S = {s['id']: s for s in self.segs}
        self.assertEqual([s['id'] for s in self.segs], ['0.1', '0.2', 'M1', 'M2', '2.1', 'CARD'])
        T = self.T
        # open lines keep the episode lengths and VO offsets, back to back from 0
        self.assertEqual(S['0.1']['startFrame'], 0)
        self.assertEqual(S['0.1']['durationFrames'], T['0.1']['durationFrames'])
        self.assertEqual(S['0.1']['voStartFrame'], T['0.1']['voStartFrame'] - T['0.1']['startFrame'])
        self.assertEqual(S['0.2']['startFrame'], T['0.1']['durationFrames'])
        self.assertEqual((S['0.2']['src'], S['0.2']['audio']), ('0.2', T['0.2']['audio']))
        # clips overlap by the crossfade; the close crossfades in over the last clip; CARD over the last line
        m1 = S['0.2']['startFrame'] + S['0.2']['durationFrames']
        self.assertEqual((S['M1']['startFrame'], S['M2']['startFrame']), (m1, m1 + 30))
        self.assertEqual(S['2.1']['startFrame'], m1 + 60)
        self.assertEqual(S['CARD']['startFrame'], S['2.1']['startFrame'] + S['2.1']['durationFrames'] - 10)
        self.assertEqual(S['CARD']['durationFrames'], 120)
        # source frames are segment start + offset
        self.assertEqual(S['M1']['srcFrame'], T['1.1']['startFrame'] + 5)
        self.assertEqual(S['M2']['srcFrame'], T['1.2']['startFrame'])
        self.assertEqual(S['M1']['focusKeys'], [[0, 900], [40, 1000]])

    def test_guard_raises_on_out_of_range_clip(self):
        T = self.T
        past_end = {'day': 1, 'seg': '1.1', 'offset': T['1.1']['durationFrames'] - 39, 'focus': [[0, 960]]}
        for clip in (past_end, {**past_end, 'offset': -1}, {**past_end, 'seg': 'nope', 'offset': 0}):
            with self.assertRaises(ValueError):
                bt.plan_montage_short(T, [], {'clipFrames': 40, 'clips': [clip]}, [], 10, 120)
        # 'until' widens the allowed range to later segments
        ok = {**past_end, 'until': '1.2'}
        bt.plan_montage_short(T, [], {'clipFrames': 40, 'clips': [ok]}, [], 10, 120)


SHORTS_JSON = EP01.path('shorts-timeline.json')
DIALOG = ['S2', 'S3']


@unittest.skipUnless(os.path.exists(SHORTS_JSON), 'shorts-timeline.json not built')
class RealShortsTimelineTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.plans = json.load(open(SHORTS_JSON))

    def test_all_shorts_vertical_30fps(self):
        self.assertEqual(sorted(self.plans), ['S1', 'S2', 'S3'])
        for p in self.plans.values():
            self.assertEqual((p['width'], p['height'], p['fps']), (1080, 1920, 30))

    def test_lengths(self):
        self.assertTrue(30 <= self.plans['S2']['durationFrames'] / 30 <= 45)
        self.assertTrue(20 <= self.plans['S3']['durationFrames'] / 30 <= 30)
        self.assertEqual(self.plans['S1']['durationFrames'], 1590)  # published: Ep01Short is 1590 frames

    def test_segments_contiguous_and_vo_inside(self):
        for k in DIALOG:
            p = self.plans[k]
            pos = 0
            for s in p['segments']:
                self.assertEqual(s['startFrame'], pos, (k, s['id']))
                pos += s['durationFrames']
                if s['kind'] == 'vo':
                    end = s['voStartFrame'] + math.ceil(s['voDurationSec'] * 30)
                    self.assertLessEqual(end, s['startFrame'] + s['durationFrames'], s['id'])
                    self.assertTrue(os.path.exists(os.path.join(EP01.root, 'public', s['audio'])), s['audio'])
            self.assertEqual(pos, p['durationFrames'])

    def test_short1_montage_plan(self):
        p = self.plans['S1']
        xf = p['crossfadeFrames']
        with open(EP01.path('timeline.json')) as fh:
            T = {s['id']: s for s in json.load(fh)}
        segs = p['segments']
        self.assertEqual([s['kind'] for s in segs], ['vo'] * 2 + ['montage'] * 6 + ['vo'] * 3 + ['card'])
        for a, b in zip(segs, segs[1:]):
            overlap = xf if a['kind'] == 'montage' or b['kind'] == 'card' else 0  # crossfades
            self.assertEqual(b['startFrame'], a['startFrame'] + a['durationFrames'] - overlap, b['id'])
        self.assertEqual(segs[-1]['startFrame'] + segs[-1]['durationFrames'], p['durationFrames'])
        for s in segs:
            if s['kind'] == 'vo':  # the episode's own line, same length and VO offset
                t = T[s['src']]
                self.assertEqual(s['durationFrames'], t['durationFrames'])
                self.assertEqual(s['voStartFrame'] - s['startFrame'], t['voStartFrame'] - t['startFrame'])
                self.assertTrue(os.path.exists(os.path.join(EP01.root, 'public', s['audio'])), s['audio'])
            if s['kind'] == 'montage':
                self.assertLessEqual(s['srcFrame'] + s['durationFrames'], T['E']['startFrame'])
        pops = [x['atFrame'] for x in p['sfx'] if x['file'].endswith('paper-pop.wav')]
        self.assertEqual(pops[:6], [s['startFrame'] + 20 for s in segs if s['kind'] == 'montage'])

    def test_mouth_only_on_pip_and_silent_at_edges(self):
        for p in (self.plans[k] for k in DIALOG):
            for s in p['segments']:
                if s['kind'] != 'vo':
                    self.assertNotIn('mouth', s)
                    continue
                self.assertEqual('mouth' in s, s['speaker'] == 'pip', s['id'])
                if 'mouth' in s:
                    self.assertTrue(all(0 <= v <= 1 for v in s['mouth']))
                    self.assertEqual(s['mouth'][-1], 0)
                    n = math.ceil(s['voDurationSec'] * 30)  # no beak movement after the VO ends
                    self.assertTrue(all(v == 0 for v in s['mouth'][n:]), s['id'])
                    self.assertGreater(max(s['mouth'][:n]), 0.5, s['id'])

    def test_memory_verse_word_timings(self):
        segs = [s for s in self.plans['S3']['segments'] if 'verseWords' in s]
        self.assertEqual(len(segs), 2)
        for s in segs:
            idx = s['verseWords']
            self.assertEqual(len(idx), 10)
            starts = [s['words'][i]['startFrame'] for i in idx]
            self.assertEqual(starts, sorted(starts))
            self.assertGreaterEqual(starts[0], s['voStartFrame'])
            self.assertGreater(s['refFrame'], starts[-1])
        # the second read is slower than the first
        span = lambda s: s['words'][s['verseWords'][-1]]['endFrame'] - s['words'][s['verseWords'][0]]['startFrame']
        self.assertGreater(span(segs[1]), span(segs[0]))

    def test_music_capped(self):
        for p in self.plans.values():
            for m in p['music']:
                self.assertLessEqual(m['volume'], 0.12)
            for x in p['sfx']:
                self.assertLessEqual(x['volume'], 0.3)


class EpisodeConfigTests(unittest.TestCase):
    def test_resolves_by_id_and_folder(self):
        self.assertEqual(episode_mod.resolve('ep01'), EP01.dir)
        self.assertEqual(episode_mod.resolve(EP01.dir), EP01.dir)

    def test_gaps_and_sfx_reference_known_ids(self):
        ids = {l['id'] for l in json.load(open(EP01.path('lines.json')))['lines']} | {'T', 'E'}
        cfg = EP01.cfg['episode']
        self.assertLessEqual(set(cfg['extraGaps']), ids)
        for c in cfg['sfx']:
            self.assertIn(c['at']['seg'], ids)
        short_ids = {l['id'] for l in json.load(open(EP01.path('shorts-lines.json')))['lines']} | {'CARD'}
        for p in EP01.cfg['shorts']['plans'].values():
            if 'montage' in p:  # montage Short: episode lines + clips M<day>
                self.assertLessEqual(set(p['open']) | set(p['close']), ids)
                for m in p['montage']['clips']:
                    self.assertLessEqual({m['seg'], m.get('from', m['seg']), m.get('until', m['seg'])}, ids)
                seg_ids = set(p['open']) | set(p['close']) | {f"M{m['day']}" for m in p['montage']['clips']} | {'CARD'}
            else:
                self.assertLessEqual(set(p['extra']), short_ids)
                seg_ids = short_ids
            for c in p['sfx']:
                if 'each' in c:
                    self.assertIn(c['each'], ('vo', 'montage', 'card'))
                else:
                    self.assertIn(c['at']['seg'], seg_ids)

    def test_sfx_and_music_files_exist(self):
        sh = EP01.cfg['shorts']
        sfx = EP01.cfg['episode']['sfx'] + sh['common']['sfx'] + [c for p in sh['plans'].values() for c in p['sfx']]
        for c in sfx:
            self.assertTrue(os.path.exists(EP01.audio_path('sfx', c['name'])), c['name'])
        for c in EP01.cfg['episode']['music'] + sh['common']['music']:
            self.assertTrue(os.path.exists(EP01.audio_path('music', c['file'])), c['file'])

    def test_channel_audio_library(self):
        # channel-wide sounds resolve to public/channel/, the episode's own to public/<episode>/
        self.assertEqual(EP01.audio_rel('sfx', 'paper-pop'), 'channel/sfx/paper-pop.wav')
        self.assertEqual(EP01.audio_rel('music', 'bed'), 'channel/music/bed.mp3')
        self.assertEqual(EP01.audio_rel('sfx', 'light-shimmer'), f'{PUBLIC}/sfx/light-shimmer.wav')
        lib = EP01.channel['audio']
        own = {k: {x['name'] for x in EP01.cfg['audio'][k]} for k in ('sfx', 'music')}
        for k in ('sfx', 'music'):
            for x in lib[k]:
                self.assertNotIn(x['name'], own[k], 'channel sound also listed by the episode (it would shadow it)')
                self.assertTrue(os.path.exists(EP01.audio_path(k, x['name'])), x['name'])


if __name__ == '__main__':
    unittest.main()
