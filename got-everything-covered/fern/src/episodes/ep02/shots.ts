import { Shot } from "../../components/Camera";
import { beatStart as s } from "./timing";
import { TAP_AT } from "./stage";

// Camera plan for ep02 (world px in the 1440-wide bedroom, zoom). New entry = cut.
const k = (cx: number, cy: number, z: number) => ({ cx, cy, z });

/** Beat 2: Jess on the left, the phone playback insert pops out top-right. */
export const PLAYBACK_CUT = TAP_AT + 6;
export const PLAYBACK_CAM = k(820, 990, 1.75);

export const SHOTS: Shot[] = [
  // 1 hook: Jess vlogging to the ring light, slow push
  { from: s(1), a: k(845, 1120, 1.22), b: k(830, 1095, 1.34) },
  // 2 playback: Jess + phone insert
  { from: PLAYBACK_CUT, a: PLAYBACK_CAM, b: k(810, 995, 1.82) },
  // 3 horrified close
  { from: s(3), a: k(720, 1015, 1.95), b: k(720, 1010, 2.15) },
  // 4 Max on the beanbag
  { from: s(4), a: k(360, 1230, 1.42), b: k(350, 1220, 1.52) },
  // 5 buzzer: Fern wakes on the desk
  { from: s(5), a: k(1170, 1010, 1.6) },
  // 6 Fern close, yawns, then sets Max straight
  { from: s(6), a: k(1205, 1005, 2.2), b: k(1205, 1000, 2.35) },
  // 7 Jess asks
  { from: s(7), a: k(735, 1075, 1.65), b: k(730, 1060, 1.78) },
  // 8-9 full-screen cutaway (camera parked on Jess)
  { from: s(8), a: k(730, 1060, 1.78) },
  // 10 Jess points at the phone
  { from: s(10), a: k(830, 1075, 1.5), b: k(825, 1065, 1.6) },
  // 11 Fern explains (listeners panel above her)
  { from: s(11), a: k(1180, 960, 1.7), b: k(1185, 955, 1.78) },
  // 12 Max frozen, push in
  { from: s(12), a: k(360, 1230, 1.42), b: k(310, 1170, 1.9), moveStart: 10 },
  // 13 Fern deadpan
  { from: s(13), a: k(1205, 1020, 2.4) },
  // 14 Take two: Jess + ring light
  { from: s(14), a: k(845, 1105, 1.34), b: k(840, 1095, 1.4) },
  // 15 Jess points, push in (end card covers the tail)
  { from: s(15), a: k(790, 1080, 1.5), b: k(770, 1060, 1.7) },
];
