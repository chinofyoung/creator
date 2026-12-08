import math, os, sys, unittest
sys.path.insert(0, os.path.dirname(__file__))
from build_timeline import plan_beats, ambient

D = [2.0, 3.0, 4.0]

class T(unittest.TestCase):
    def test_frames_are_contiguous(self):
        b = plan_beats(D)['beats']
        for prev, cur in zip(b, b[1:]):
            self.assertEqual(cur['startFrame'], prev['startFrame'] + prev['durationInFrames'])
        self.assertEqual(b[0]['startFrame'], 0)

    def test_vo_fits_inside_beat(self):
        for b in plan_beats(D)['beats']:
            self.assertLessEqual(b['voStartFrame'] + math.ceil(b['voDurationSec'] * 30), b['startFrame'] + b['durationInFrames'])

    def test_end_card_is_three_seconds(self):
        p = plan_beats(D); e = p['endCard']; l = p['beats'][-1]
        self.assertEqual(e['durationInFrames'], 90)
        self.assertEqual(e['startFrame'], l['startFrame'] + l['durationInFrames'])

    def test_total_frames(self):
        p = plan_beats(D)
        self.assertEqual(p['totalFrames'], p['endCard']['startFrame'] + 90)

class ExtraGap(unittest.TestCase):
    def test_default_unchanged(self):
        self.assertEqual(plan_beats(D), plan_beats(D, extra_gaps=None))
        self.assertEqual(plan_beats(D), plan_beats(D, extra_gaps={}))

    def test_extra_gap_only_extends_that_beat(self):
        base = plan_beats(D); ext = plan_beats(D, extra_gaps={2: 0.6})
        self.assertEqual(ext['beats'][1]['durationInFrames'], math.ceil((3.0 + 0.35 + 0.6) * 30))
        self.assertEqual(ext['beats'][0], base['beats'][0])
        self.assertEqual(ext['beats'][2]['durationInFrames'], base['beats'][2]['durationInFrames'])
        self.assertEqual(ext['beats'][2]['startFrame'], base['beats'][2]['startFrame'] + ext['beats'][1]['durationInFrames'] - base['beats'][1]['durationInFrames'])
        self.assertEqual(ext['beats'][1]['voStartFrame'], base['beats'][1]['voStartFrame'])

class StormBeds(unittest.TestCase):
    def test_consecutive_storm_beats_share_one_bed(self):
        tl = plan_beats([2.0] * 11)
        storms = [a for a in ambient(tl) if 'storm' in a['file']]
        b = {x['n']: x for x in tl['beats']}
        self.assertEqual(len(storms), 3)  # beats 1, 5, and 8+9 merged
        self.assertEqual(storms[2]['startFrame'], b[8]['startFrame'])
        self.assertEqual(storms[2]['durationInFrames'], b[8]['durationInFrames'] + b[9]['durationInFrames'])

if __name__ == '__main__':
    unittest.main()
