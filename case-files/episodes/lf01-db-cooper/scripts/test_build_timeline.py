import math, os, sys, unittest
sys.path.insert(0, os.path.dirname(__file__))
from build_timeline import plan_segments, beat_key

B = [('C.1', 2.0), ('C.2', 3.0), ('1.1', 4.0), ('1.2', 2.5), ('2.1', 3.3), ('3.1', 1.7), ('4.1', 2.2), ('5.1', 2.9), ('5.2', 1.4)]


def by_id(segs):
    return {s['id']: s for s in segs}


class Structure(unittest.TestCase):
    def test_order_and_kinds(self):
        segs = plan_segments(B)
        self.assertEqual([s['id'] for s in segs],
                         ['C.1', 'C.2', 'T', 'ch1', '1.1', '1.2', 'ch2', '2.1', 'ch3', '3.1', 'ch4', '4.1', 'ch5', '5.1', '5.2', 'E'])
        self.assertEqual([s['kind'] for s in segs],
                         ['vo', 'vo', 'title', 'chapter', 'vo', 'vo', 'chapter', 'vo', 'chapter', 'vo', 'chapter', 'vo', 'chapter', 'vo', 'vo', 'end'])

    def test_fixed_lengths(self):
        s = by_id(plan_segments(B))
        self.assertEqual(s['T']['durationFrames'], 150)
        for c in ('ch1', 'ch2', 'ch3', 'ch4', 'ch5'):
            self.assertEqual(s[c]['durationFrames'], 120)
        self.assertEqual(s['E']['durationFrames'], 180)

    def test_title_right_after_last_cold_open_beat(self):
        segs = plan_segments(B)
        i = [x['id'] for x in segs].index('T')
        self.assertEqual(segs[i - 1]['id'], 'C.2')

    def test_chapter_card_before_first_beat_of_each_chapter(self):
        segs = plan_segments(B)
        ids = [x['id'] for x in segs]
        for ch, first in (('ch1', '1.1'), ('ch2', '2.1'), ('ch3', '3.1'), ('ch4', '4.1'), ('ch5', '5.1')):
            self.assertEqual(ids.index(ch) + 1, ids.index(first))

    def test_non_vo_segments_have_no_audio(self):
        for s in plan_segments(B):
            if s['kind'] != 'vo':
                self.assertNotIn('audio', s)
            else:
                self.assertEqual(s['audio'], f"lf01/vo/{s['id']}.wav")


class Frames(unittest.TestCase):
    def test_contiguous_integers_no_overlap(self):
        segs = plan_segments(B)
        self.assertEqual(segs[0]['startFrame'], 0)
        for s in segs:
            self.assertIsInstance(s['startFrame'], int)
            self.assertIsInstance(s['durationFrames'], int)
            self.assertGreater(s['durationFrames'], 0)
        for prev, cur in zip(segs, segs[1:]):
            self.assertEqual(cur['startFrame'], prev['startFrame'] + prev['durationFrames'])

    def test_vo_fits_inside_segment(self):
        for s in plan_segments(B):
            if s['kind'] == 'vo':
                self.assertGreaterEqual(s['voStartFrame'], s['startFrame'])
                self.assertLessEqual(s['voStartFrame'] + math.ceil(s['voDurationSec'] * 30),
                                     s['startFrame'] + s['durationFrames'])

    def test_default_gap_is_half_second(self):
        s = by_id(plan_segments(B))
        self.assertEqual(s['C.2']['durationFrames'], math.ceil((3.0 + 0.5) * 30))

    def test_five_chapter_cards(self):
        self.assertEqual(sum(1 for x in plan_segments(B) if x['kind'] == 'chapter'), 5)

    def test_vo_length_uses_gap_and_lead_in(self):
        s = by_id(plan_segments(B, gap=0.35))
        self.assertEqual(s['C.1']['durationFrames'], math.ceil((0.3 + 2.0 + 0.35) * 30))
        self.assertEqual(s['C.1']['voStartFrame'], 9)
        self.assertEqual(s['C.2']['durationFrames'], math.ceil((3.0 + 0.35) * 30))
        self.assertEqual(s['C.2']['voStartFrame'], s['C.2']['startFrame'])
        self.assertEqual(s['5.2']['durationFrames'], math.ceil((1.4 + 0.35 + 0.4) * 30))  # tail on last VO

    def test_total(self):
        segs = plan_segments(B)
        self.assertEqual(segs[-1]['startFrame'] + segs[-1]['durationFrames'],
                         sum(x['durationFrames'] for x in segs))


class LetterSuffix(unittest.TestCase):
    L = [('C.1', 1.0), ('2.10', 2.0), ('2.10a', 1.5), ('2.10b', 1.2), ('2.11', 2.2), ('2.2', 1.1), ('3.9a', 1.0), ('3.10', 2.0)]

    def test_beat_key_order(self):
        ids = ['2.11', '2.10b', 'C.6', '2.2', '2.10', '3.9a', '2.10a', '1.1', '3.10', '3.9', 'C.1']
        self.assertEqual(sorted(ids, key=beat_key),
                         ['C.1', 'C.6', '1.1', '2.2', '2.10', '2.10a', '2.10b', '2.11', '3.9', '3.9a', '3.10'])

    def test_segments_sorted_regardless_of_input_order(self):
        ids = [x['id'] for x in plan_segments(list(reversed(self.L)))]
        self.assertEqual(ids, ['C.1', 'T', 'ch2', '2.2', '2.10', '2.10a', '2.10b', '2.11', 'ch3', '3.9a', '3.10', 'E'])

    def test_suffix_beat_is_vo_in_same_chapter_no_extra_card(self):
        s = by_id(plan_segments(self.L))
        self.assertEqual(s['2.10a']['kind'], 'vo')
        self.assertEqual(s['2.10a']['chapter'], '2')
        self.assertEqual(s['2.10a']['audio'], 'lf01/vo/2.10a.wav')
        self.assertEqual(sum(1 for x in plan_segments(self.L) if x['kind'] == 'chapter'), 2)

    def test_extra_gap_on_suffix_beat(self):
        base = by_id(plan_segments(self.L)); ext = by_id(plan_segments(self.L, extra_gaps={'2.10a': 1.0}))
        self.assertEqual(ext['2.10a']['durationFrames'], base['2.10a']['durationFrames'] + 30)
        self.assertEqual(ext['2.10b']['startFrame'], base['2.10b']['startFrame'] + 30)


class ExtraGaps(unittest.TestCase):
    def test_default_unchanged(self):
        self.assertEqual(plan_segments(B), plan_segments(B, extra_gaps=None))
        self.assertEqual(plan_segments(B), plan_segments(B, extra_gaps={}))

    def test_extra_gap_only_extends_that_beat(self):
        base = by_id(plan_segments(B)); ext = by_id(plan_segments(B, extra_gaps={'1.2': 0.8}))
        self.assertEqual(ext['1.2']['durationFrames'], math.ceil((2.5 + 0.5 + 0.8) * 30))
        self.assertEqual(ext['1.1'], base['1.1'])
        delta = ext['1.2']['durationFrames'] - base['1.2']['durationFrames']
        self.assertGreater(delta, 0)
        for later in ('ch2', '2.1', 'ch3', '3.1', 'ch4', '4.1', 'ch5', '5.1', '5.2', 'E'):
            self.assertEqual(ext[later]['startFrame'], base[later]['startFrame'] + delta)
            self.assertEqual(ext[later]['durationFrames'], base[later]['durationFrames'])

    def test_extra_gap_keys_are_string_ids(self):
        with self.assertRaises(KeyError):
            plan_segments(B, extra_gaps={'9.9': 1.0})


class Loudness(unittest.TestCase):
    def test_vo_loudness_target(self):
        import json, re, subprocess
        ep = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
        ids = [l['id'] for l in json.load(open(f'{ep}/lines.json'))['lines']]
        self.assertTrue(ids)
        self.assertGreaterEqual(sum(os.path.exists(f'{ep}/../../public/lf01/vo/{b}.wav') for b in ids), 62)
        for bid in ids:
            wav = f'{ep}/../../public/lf01/vo/{bid}.wav'
            if not os.path.exists(wav):  # round 2: 5.13-5.18 pending credits; skipped until generated
                continue
            err = subprocess.run(['ffmpeg', '-nostats', '-i', wav, '-af', 'ebur128', '-f', 'null', '-'],
                                 capture_output=True, text=True).stderr
            i = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', err)[-1])
            self.assertAlmostEqual(i, -16.0, delta=1.0, msg=f'{bid} = {i} LUFS')


if __name__ == '__main__':
    unittest.main()
