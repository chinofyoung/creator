import React, { useContext } from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { PersonExpr } from "../../kit/ShouldersUpPerson";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lerp, lin, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, CoverBand, CUT_PX, Garden, LAND_BOUNDS, Person, Serpent, SERPENT_NECK, ShortZoomCap, Vignette } from "./common";
import { CoolTint, DriftLeaves, PaperTurn, turnFlip } from "./late";

// Beat 8, "Where are you?" (8.1-8.6, Gen 3:8-13). The garden in the cool of the day (a cool veil).
// 8.1 "they heard God walking in the garden": God is only light. A soft warm light moves slowly through the trees,
//     right to left, and the leaves stir and drift where it passes. Never a figure, never footprints. Adam and Eve,
//     in their fig-leaf coverings, are among the big leaves in front, worried, looking toward it.
// 8.2 "And they hid among the trees": they duck down behind the big leaves (rustle), only their eyes peeking.
// 8.3 "Yahweh God called to the man... 'Where are you?'": the light rests softly in the trees; a slow, gentle push in
//     and the leaves sway; held through the pause after it.
// 8.4 Pip flutters in at the left (away from the light): "Wait... didn't God know where they were?"
// 8.5 "God knew, Pip. He wanted them to come to Him.": the light grows a little warmer; Pip listens, calmer.
// 8.6 "The man said he was afraid, so he hid": Adam ashamed. "the man blamed the woman": he glances at Eve. "and the
//     woman blamed the serpent": Eve turns and glances at the serpent on its branch. Simple, quiet.
// Modesty: both only through <ShouldersUpPerson>; the leaf clump and big leaves cover far below the cut lines.

const B = (id: string) => segById(id).startFrame - segById("8.1").startFrame;
const END = beatSpan("8").duration;
const B2 = B("8.2");
const B3 = B("8.3");
const B4 = B("8.4");
const B5 = B("8.5");
const B6 = B("8.6");

const ADAM_X = 760;
const EVE_X = 1120;
const PIP_AT: [number, number] = [340, 450];

export const B8WhereAreYou: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const zoomCap = useContext(ShortZoomCap);
  const mouth = mouthAt(seg, frame);

  // ---- the light walking in the garden: from the right (8.1 "heard" @84 "walking" @106) slowly to the trees,
  // where it rests through 8.3-8.6, a little warmer on 8.5
  const lx = keys(f, [0, 90, B3 + 20, END], [2000, 1720, 1350, 1250]);
  const lightO = keys(f, [0, 40, 100], [0.15, 0.45, 0.65]) + 0.15 * ramp(f, B5, B5 + 60) - 0.1 * ramp(f, B6 + 40, B6 + 120);
  // the leaves stir where it passes: drifting leaves (8.1-8.2) and a stronger sway of the big leaves
  const stir = keys(f, [0, 60, 150, B3 + 40, B3 + 120], [0.2, 0.7, 1, 0.6, 0.35]);
  const rustle = f >= B2 + 10 && f < B2 + 40 ? wave(f, 8, 3 * (1 - lin(f, B2 + 10, B2 + 40))) : 0;
  const lsw = (i: number, a = 1) => wave(f, 70 + i * 11, 2.2 * stir * a, i) + rustle * (i % 2 ? 1 : -1);

  // ---- Adam and Eve: above the leaves, worried (8.1); duck down on "hid" (8.2 @14); peek (8.3-8.5); a little
  // higher as they answer (8.6)
  const duck = sp(f, B2 + 12, 14, 90);
  const rise = ramp(f, B6 - 10, B6 + 30) * 0.5;
  const dy = lerp(790, 900, duck) - 30 * rise;
  // 8.1 (before "hid"): the front leaves sit low so the necks and shoulder tops read; they close up as the pair ducks
  const ly = 90 * (1 - duck);
  let adamExpr: PersonExpr = "worried";
  let eveExpr: PersonExpr = "worried";
  if (f >= B6) adamExpr = "ashamed";
  if (f >= B6 + 115) adamExpr = "worried"; // glances at Eve ("the man blamed the woman" @118)
  if (f >= B6 + 172) eveExpr = "worried";
  // Adam's head: toward the light (8.1), down (hiding), toward Eve on "blamed the woman" (@118-150)
  const adamTilt = keys(f, [0, B2 + 12, B6, B6 + 110, B6 + 128, B6 + 200, B6 + 220], [-4, 4, 4, 6, -7, -7, 4]) + wave(f, 140, 1.5);
  // Eve faces Adam (flipX) and turns toward the serpent on "the woman blamed the serpent" (@175-190)
  const eveTurnT = ramp(f, B6 + 172, B6 + 186, (t) => t);
  const eveFlip = turnFlip(true, eveTurnT);
  const eveTilt = keys(f, [0, B2 + 12, B6 + 186, B6 + 200], [-3, 3, 3, -5]) + wave(f, 150, 1.5, 1);

  // ---- the serpent on its branch: there all along, half hidden in the leaves of the tree; a sly tilt (8.6 end)
  const sTilt = keys(f, [0, B6 + 200, B6 + 230], [-2, -2, 6]);

  // ---- Pip: flutters in at the left just before 8.4; curious ("Wait...") then calm (8.5), then worried (8.6)
  let pip: React.ReactNode = null;
  if (f >= B4 - 24) {
    const t = ramp(f, B4 - 24, B4 + 2, (x) => 1 - Math.pow(1 - x, 2));
    const [px, py] = qbez(t, [-200, 280], [120, 360], PIP_AT);
    const hover = t >= 1;
    let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
    if (f >= B5 + 10) expr = "neutral";
    if (f >= B6 + 100) expr = "worried";
    const drift = ramp(f, B6, B6 + 80) * 80;
    pip = (
      <Pip
        x={px + drift}
        y={py + (hover ? wave(f, 50, 6) : 0)}
        scale={0.7}
        view={hover ? "3q" : "side"}
        expr={expr}
        mouth={mouth}
        headTilt={hover ? (f < B5 ? 10 : 4) + wave(f, 80, 2) : undefined}
        wingL={flap(f, hover ? 18 : 7, 40, hover ? 110 : 140)}
        wingR={flap(f, hover ? 18 : 7, 50, hover ? 110 : 140, 0.5)}
        feet="tuck"
        blink={hover && blinkAt(f, 90, 30)}
        scarfAngle={20 + wave(f, 10, 10)}
      />
    );
  }

  // ---- camera: the wide garden (8.1, a slow drift), in to the hiding place (8.2), a slow gentle push (8.3), left
  // for Pip (8.4-8.5), right to take in the serpent's branch (8.6). Zoom <= 1.26.
  const k = [0, 140, B2 + 10, B3, B3 + 160, B4 - 6, B4 + 24, B5 + 60, B6 + 20, B6 + 160, END];
  const zoom = Math.min(zoomCap, keys(f, k, [1.0, 1.06, 1.16, 1.18, 1.26, 1.24, 1.14, 1.15, 1.16, 1.18, 1.18]));
  const cx = keys(f, k, [960, 1000, 950, 945, 940, 920, 790, 810, 1000, 1060, 1080]);
  const cy = keys(f, k, [540, 560, 610, 620, 650, 640, 600, 600, 600, 610, 610]);
  const cam = clampCam(zoom, Number.isFinite(zoomCap) ? 960 : cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <Garden
          f={f + 6100}
          knowledgeExtra={<Serpent x={SERPENT_NECK[0]} y={SERPENT_NECK[1]} f={f} tilt={sTilt} />}
          front={
            <>
              {/* the light in the trees (God only as light): a soft warm sweep and a glow, never on a person */}
              <WorldPiece name="light/light-sweep" x={lx + 120} y={300} opacity={0.55 * lightO} />
              <DriftLeaves
                f={f}
                t={lin(f, 40, B3 + 30)}
                name="garden/fig-leaf"
                opacity={0.9}
                list={[
                  [1900, 300, -700, 220, 0.3, 0],
                  [1800, 420, -800, 160, 0.26, 0.5],
                  [1650, 250, -900, 250, 0.28, 1.0],
                  [1500, 360, -700, 200, 0.24, 1.5],
                  [1350, 280, -800, 230, 0.26, 2.0],
                ]}
              />
              <WorldPiece name="garden/big-leaf-b" x={520} y={1080} rotate={-22 + lsw(0)} scale={1.1} />
              <Person who="adam" x={ADAM_X} y={dy} view="3q" expr={adamExpr} headTilt={adamTilt} blink={blinkAt(f, 110, 10)} figLeaves />
              <PaperTurn x={EVE_X} t={eveTurnT}>
                <Person
                  who="eve"
                  x={EVE_X}
                  y={dy + 10}
                  view="3q"
                  flipX={eveTurnT > 0 ? eveFlip : true}
                  expr={eveExpr}
                  headTilt={eveTilt}
                  blink={blinkAt(f, 124, 60)}
                  figLeaves
                />
              </PaperTurn>
              {/* solid leaf band just above both cut lines, behind the big leaves: no gaps between them */}
              <CoverBand x={(ADAM_X + EVE_X) / 2} top={dy + CUT_PX - 9} half={420} depth={500} seed={5} />
              <WorldPiece name="garden/leaf-clump" x={940} y={1190 + ly} scale={1.15} rotate={lsw(1, 0.5)} />
              <WorldPiece name="garden/big-leaf-a" x={560} y={1170 + ly} rotate={-14 + lsw(2)} scale={1.05} />
              <WorldPiece name="garden/big-leaf-c" x={1330} y={1170 + ly} rotate={18 + lsw(3)} scale={1.2} />
              <WorldPiece name="garden/big-leaf-a" x={1460} y={1160 + ly} rotate={30 + lsw(4)} scale={0.95} />
              <WorldPiece name="garden/big-leaf-c" x={380} y={1160 + ly} rotate={-34 + lsw(5)} scale={1.1} />
              {pip}
            </>
          }
        />
      </Camera>
      <CoolTint k={0.9 - 0.2 * ramp(f, B5, B5 + 60)} />
      {/* the warm light in the trees, over the cool veil (God only as light): soft glows in the canopies, above the
          hiding place, never on a person */}
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <Bloom x={lx} y={320} r={460} squashY={0.75} opacity={0.6 * lightO} inner="255,240,200" outer="255,206,140" />
        <Bloom x={lx + 40} y={300} r={220} squashY={0.85} opacity={0.5 * lightO} inner="255,248,226" outer="255,226,170" />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
