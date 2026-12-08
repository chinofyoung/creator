import { Shot } from "../../components/Camera";
import { beatStart as s, wordFrame } from "./timing";
import { JESS_EYE } from "./stage";

// Camera plan for ep01 (world px, zoom). A new entry = a cut.
const k = (cx: number, cy: number, z: number) => ({ cx, cy, z });

const JESS_CLOSE = k(330, 1070, 2.0);
const ONION_CLOSE = k(585, 1300, 2.6);

/** Cut to Fern + tip badges just before "Cold slows the reaction". */
export const TIPS_CUT = wordFrame(13, 9) - 4;
export const CAR_WASH_CUT = s(9) + 40;
export const CAR_WASH_ZOOM = 5.4;

export const SHOTS: Shot[] = [
  // 1 hook: Jess chopping, tears, slow push
  { from: s(1), a: k(430, 1189, 1.4), b: k(430, 1180, 1.58) },
  // 2 close on Jess
  { from: s(2), a: JESS_CLOSE, b: k(330, 1060, 2.2) },
  // 3 two-shot as Max slides in, then push in on Max for the sunglasses
  { from: s(3), a: k(560, 1033, 1.12), b: k(760, 990, 1.6), moveStart: 18, moveDur: 22 },
  // 4 buzzer: Fern + Max
  { from: s(4), a: k(720, 900, 1.5) },
  // 5 Fern close, yawns
  { from: s(5), a: k(600, 640, 2.6), b: k(600, 636, 2.75) },
  // 6 push into the onion, then the cell cutaway covers the frame
  { from: s(6), a: ONION_CLOSE, b: k(585, 1270, 5.5), moveDur: 22 },
  // 7 gas rises from the board to Jess's eyes, then push in on her face
  { from: s(7), a: k(450, 1150, 1.5), b: k(340, 1065, 2.3), moveStart: 84, moveDur: 28 },
  // 8 Jess close
  { from: s(8), a: k(330, 1070, 2.1), b: k(330, 1062, 2.25) },
  // 9 Fern medium, then the eye "car wash" close-up
  { from: s(9), a: k(640, 820, 1.7) },
  { from: CAR_WASH_CUT, a: k(JESS_EYE.x, JESS_EYE.y + 40, CAR_WASH_ZOOM), b: k(JESS_EYE.x, JESS_EYE.y + 40, CAR_WASH_ZOOM + 0.3) },
  // 10 Max medium; he ducks behind the counter
  { from: s(10), a: k(760, 1060, 1.5) },
  // 11 onion with a shield, then Fern explaining with Max peeking
  { from: s(11), a: ONION_CLOSE, b: k(585, 1290, 2.8) },
  { from: s(11) + 80, a: k(700, 1000, 1.3) },
  // 12 Jess medium
  { from: s(12), a: k(380, 1093, 1.7), b: k(370, 1080, 1.85) },
  // 13 wide (fridge + flying onion), then Fern with tip badges
  { from: s(13), a: k(540, 1000, 1.12) },
  { from: TIPS_CUT, a: k(690, 700, 1.9), b: k(680, 700, 2.0) },
  // 14 Max pops up with goggles
  { from: s(14), a: k(743, 1000, 1.6) },
  // 15 Fern deadpan
  { from: s(15), a: k(720, 800, 1.6), b: k(710, 790, 1.7) },
  // 16 Jess points, push in (end card covers the tail)
  { from: s(16), a: k(380, 1093, 1.6), b: k(400, 1075, 1.9) },
];
