import { Shot } from "../../components/Camera";
import { beatStart as s } from "./timing";
import { AAAH_AT } from "./stage";

// Camera plan for ep03 (world px in the 1440-wide park, zoom). New entry = cut.
const k = (cx: number, cy: number, z: number) => ({ cx, cy, z });

export const SHOTS: Shot[] = [
  // 1 hook: wide, the truck pulls up, slow push
  { from: s(1), a: k(880, 1150, 1.0), b: k(750, 1165, 1.04), moveStart: 36, moveDur: 50 },
  // 2 Max boasts, Jess skeptical (two-shot)
  { from: s(2), a: k(760, 1170, 1.32), b: k(765, 1160, 1.4) },
  // 3 the slurp: close on Max
  { from: s(3), a: k(870, 1120, 1.85), b: k(870, 1110, 2.0) },
  // 4 "Totally fine..." then the brain freeze punch-in
  { from: s(4), a: k(820, 1160, 1.55) },
  { from: AAAH_AT, a: k(870, 1080, 2.05), b: k(870, 1070, 2.2) },
  // 5 Jess turns to the wagon
  { from: s(5), a: k(500, 1250, 1.45), b: k(490, 1260, 1.5) },
  // 6 Fern in the wagon, yawns
  { from: s(6), a: k(380, 1400, 2.0), b: k(370, 1400, 2.15) },
  // 7-8 full-screen cutaway (camera parked)
  { from: s(7), a: k(370, 1400, 2.15) },
  // 9 Jess
  { from: s(9), a: k(540, 1220, 1.6) },
  // 10 Fern deadpan
  { from: s(10), a: k(370, 1400, 2.2) },
  // 11 Jess + Fern
  { from: s(11), a: k(500, 1250, 1.45) },
  // 12 cutaway
  { from: s(12), a: k(500, 1250, 1.45) },
  // 13 Max, tongue up, frost melting
  { from: s(13), a: k(870, 1080, 2.1), b: k(870, 1090, 1.9) },
  // 14 everyone, Jess points (end card covers the tail)
  { from: s(14), a: k(640, 1200, 1.12), b: k(640, 1185, 1.2) },
];
