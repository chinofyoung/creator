import json, math, os, unittest
import build_timeline as bt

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
        self.segs = bt.plan_segments(self.lines, mk_vo(self.lines))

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
        segs = bt.plan_segments(self.lines, mk_vo(self.lines), extra_gaps={'1.2': 1.0})
        s = next(x for x in segs if x['id'] == '1.2')
        self.assertEqual(s['durationFrames'] - next(x for x in self.segs if x['id'] == '1.2')['durationFrames'], 30)
        self.assertEqual(base, round(0.35 * FPS))

    def test_extra_gaps_unknown_id_raises(self):
        with self.assertRaises(KeyError):
            bt.plan_segments(self.lines, mk_vo(self.lines), extra_gaps={'9.9': 1.0})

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
        self.assertEqual(bt.verse_words(words), list(range(4, 14)))
        with self.assertRaises(ValueError):
            bt.verse_words(words[:8])


SHORTS_JSON = os.path.join(bt.EP, 'shorts-timeline.json')


@unittest.skipUnless(os.path.exists(SHORTS_JSON), 'shorts-timeline.json not built')
class RealShortsTimelineTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.plans = json.load(open(SHORTS_JSON))

    def test_both_shorts_vertical_30fps(self):
        self.assertEqual(sorted(self.plans), ['S2', 'S3'])
        for p in self.plans.values():
            self.assertEqual((p['width'], p['height'], p['fps']), (1080, 1920, 30))

    def test_lengths(self):
        self.assertTrue(30 <= self.plans['S2']['durationFrames'] / 30 <= 45)
        self.assertTrue(20 <= self.plans['S3']['durationFrames'] / 30 <= 30)

    def test_segments_contiguous_and_vo_inside(self):
        for k, p in self.plans.items():
            pos = 0
            for s in p['segments']:
                self.assertEqual(s['startFrame'], pos, (k, s['id']))
                pos += s['durationFrames']
                if s['kind'] == 'vo':
                    end = s['voStartFrame'] + math.ceil(s['voDurationSec'] * 30)
                    self.assertLessEqual(end, s['startFrame'] + s['durationFrames'], s['id'])
                    self.assertTrue(os.path.exists(os.path.join(bt.PUB, s['audio'])), s['audio'])
            self.assertEqual(pos, p['durationFrames'])

    def test_mouth_only_on_pip_and_silent_at_edges(self):
        for p in self.plans.values():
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


if __name__ == '__main__':
    unittest.main()
