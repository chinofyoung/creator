import { Shot } from "../../components/Camera";
import { beatStart as s, wordFrame } from "./timing";
import { BONK_AT } from "./stage";

// Camera plan for ep04 (world px in the 1440-wide pool, zoom). New entry = cut.
const k = (cx: number, cy: number, z: number) => ({ cx, cy, z });

const FERN_CLOSE = k(300, 1410, 2.0);
const JESS_CLOSE = k(665, 1250, 1.7);
const MAX_CLOSE = k(1000, 1330, 1.22);

export const SHOTS: Shot[] = [
  // 1 hook: wide on the pool, Jess leaps out; slow push toward her
  { from: s(1), a: k(700, 1250, 1.0), b: k(660, 1260, 1.12), moveStart: 50, moveDur: 40 },
  // 2 hand close-up insert covers the first part; then Jess's grossed-out face
  { from: s(2), a: k(665, 1200, 1.9) },
  { from: wordFrame(2, 3) - 2, a: k(665, 1215, 1.95), b: k(665, 1205, 2.05) },
  // 3 Max on the lounger, smug
  { from: s(3), a: MAX_CLOSE, b: k(1010, 1320, 1.32) },
  // 4 buzzer: X on Max, then cut to Fern waking under the umbrella
  { from: s(4), a: MAX_CLOSE },
  { from: s(4) + 13, a: FERN_CLOSE },
  // 5 Fern yawns, unimpressed
  { from: s(5), a: FERN_CLOSE, b: k(295, 1410, 2.1) },
  // 6-7 full-screen cutaway (camera parked)
  { from: s(6), a: FERN_CLOSE },
  // 8 Jess amazed
  { from: s(8), a: JESS_CLOSE, b: k(665, 1240, 1.8) },
  // 9 Fern (with the nerve card)
  { from: s(9), a: FERN_CLOSE },
  // 10 Jess
  { from: s(10), a: JESS_CLOSE },
  // 11 full-screen panel (camera parked)
  { from: s(11), a: JESS_CLOSE },
  // 12 Max and the wet beach ball (pull back a touch for the squirt)
  { from: s(12), a: k(1010, 1300, 1.38), b: k(1010, 1260, 1.25), moveStart: 60, moveDur: 14 },
  { from: BONK_AT + 2, a: k(1010, 1260, 1.25), b: k(1010, 1265, 1.3) },
  // 13 Fern deadpan
  { from: s(13), a: k(300, 1410, 2.2) },
  // 14 everyone, Jess points (end card covers the tail)
  { from: s(14), a: k(720, 1300, 1.0), b: k(720, 1290, 1.06) },
];
