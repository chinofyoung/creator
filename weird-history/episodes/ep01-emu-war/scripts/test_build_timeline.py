import math, os, sys, unittest
sys.path.insert(0, os.path.dirname(__file__))
from build_timeline import plan_beats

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

if __name__ == '__main__':
    unittest.main()
