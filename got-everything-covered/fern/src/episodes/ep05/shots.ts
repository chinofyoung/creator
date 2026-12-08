import { Shot } from "../../components/Camera";
import { beatStart as s, wordFrame } from "./timing";
import { HUNT_AT, MOVES_AT } from "./stage";

// Camera plan for ep05 (world px in the 1440-wide living room, zoom). New entry = cut.
const k = (cx: number, cy: number, z: number) => ({ cx, cy, z });

const FERN_CLOSE = k(210, 700, 2.0);
const CAT_CLOSE = k(585, 1440, 2.0);
const MAX_CLOSE = k(1150, 1040, 1.5);
/** Fern on the shelf + Biscuit on the table. */
const FERN_CAT = k(480, 1150, 1.25);
/** Fern on the shelf + Jess holding Biscuit. */
const FERN_JESS = k(520, 1100, 1.15);

export const SHOTS: Shot[] = [
  // 1 hook: wide on the table, Biscuit pushing the cup; slow push toward the edge
  { from: s(1), a: k(780, 960, 1.0), b: k(760, 1150, 1.2), moveStart: 18, moveDur: 50 },
  // 2 Jess, hands up; Biscuit innocent
  { from: s(2), a: k(770, 1180, 1.32), b: k(770, 1180, 1.38) },
  // 3 Max strolls in, leans in
  { from: s(3), a: k(900, 960, 1.0), b: k(900, 1010, 1.07), moveStart: 20 },
  // 4 buzzer: X on Max, then Fern wakes
  { from: s(4), a: MAX_CLOSE },
  { from: s(4) + 13, a: FERN_CLOSE },
  // 5 Fern yawns
  { from: s(5), a: FERN_CLOSE, b: k(205, 700, 2.1) },
  // 6 "Cats are hunters": Biscuit crouches at the pen; then the hunting view (tight on the table)
  { from: s(6), a: k(560, 1330, 1.6), b: k(560, 1360, 1.7) },
  { from: HUNT_AT, a: CAT_CLOSE },
  // 7 the pen goes over; push in on his huge pupils
  { from: s(7), a: CAT_CLOSE },
  { from: MOVES_AT, a: k(570, 1330, 2.2), b: k(570, 1340, 2.35) },
  // 8 Jess: "my cup is a mouse?"
  { from: s(8), a: k(900, 1100, 1.55), b: k(900, 1100, 1.62) },
  // 9 Fern + Biscuit batting the yarn; then Fern close ("one more reason...")
  { from: s(9), a: FERN_CAT },
  { from: wordFrame(9, 8), a: FERN_CLOSE, b: k(205, 690, 2.15) },
  // 10 the remote push, Jess rushes in and scoops him up
  { from: s(10), a: k(800, 1100, 1.15) },
  // 11 Fern + Jess holding smug Biscuit
  { from: s(11), a: FERN_JESS, b: k(525, 1100, 1.18) },
  // 12 Jess + Biscuit close
  { from: s(12), a: k(700, 1130, 1.55), b: k(700, 1130, 1.62) },
  // 13 Max: "So it IS revenge."
  { from: s(13), a: MAX_CLOSE },
  // 14 Fern goes back to sleep
  { from: s(14), a: k(230, 720, 2.35) },
  // 15 Jess points, holding Biscuit (end card covers the tail)
  { from: s(15), a: k(520, 1100, 1.15), b: k(520, 1095, 1.2) },
];
