import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { PersonExpr } from "../../kit/ShouldersUpPerson";
import { blinkAt, flap, keys, lerp, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, Garden, Hedge, LAND_BOUNDS, Person, Serpent, SERPENT_NECK, Vignette } from "./common";

// Beat 6, the serpent (6.1-6.6, Gen 3:1-5). The garden; the serpent on the low branch of the tree of knowledge
// (task 2's SERPENT_ON_BRANCH: neck at tree origin + (230, -232) x tree scale, here drawn in the tree's own frame).
// 6.1 "in the garden there was a serpent": it slides slowly down along the branch into its resting place; on
//     "sneakier" a slow, sly head tilt. Soft and round, smiling, no fangs, nothing sudden: sneaky, not scary.
// 6.2 "He said to the woman, 'Has God really said...'": Eve (right of the tree, behind the bushes) listens; the
//     serpent leans its head toward her. The narrator reads the words; no lip-sync, only the slow head tilt.
// 6.3 Pip flutters in at the left of the tree, ruffled and worried: "Hey! That's not what God said!"
// 6.4 Eve answers (calm). 6.5 "You won't really die": the serpent's sly tilt; Eve looks up at the fruit.
// 6.6 "The serpent was twisting God's words.": a slow pull back; Pip worried beside them.

const B = (id: string) => segById(id).startFrame - segById("6.1").startFrame;
const END = beatSpan("6").duration;
const B2 = B("6.2");
const B3 = B("6.3");
const B4 = B("6.4");
const B5 = B("6.5");
const B6 = B("6.6");

const EVE = { x: 1720, y: 860, s: 0.95 };
const PIP_AT: [number, number] = [1010, 470];
/** where the serpent starts, further up the branch (tree frame), before it slides down into place */
const SERPENT_START: [number, number] = [340, -268];

export const B6Serpent: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  // ---- the serpent: appears at the far end of the branch ("serpent" @67) and slides slowly down into place
  const slide = ramp(f, 60, 200);
  const sx = lerp(SERPENT_START[0], SERPENT_NECK[0], slide);
  const sy = lerp(SERPENT_START[1], SERPENT_NECK[1], slide);
  const sO = ramp(f, 56, 86);
  // head: a sly tilt on "sneakier" (@137), leaning toward Eve while it speaks (6.2, 6.5), a slow sway (6.6)
  const tilt = keys(
    f,
    [0, 130, 160, B2 + 40, B2 + 80, B3, B5 + 40, B5 + 80, B6, END],
    [0, 0, -8, -8, 6, 2, 2, 8, 0, -6],
  );
  const rigRot = f >= B6 ? wave(f - B6, 70, 3) : 0;

  // ---- Eve: listens (6.2), answers calmly (6.4), looks up at the fruit (6.5 "like God" @184), worried? no: calm
  let eveExpr: PersonExpr = "calm";
  if (f >= B5 + 180) eveExpr = "wonder";
  const eveTilt = f < B5 + 170 ? wave(f, 120, 3) : keys(f, [B5 + 170, B5 + 200], [0, 8]);
  const eveO = 1;

  // ---- Pip: flutters in ruffled (6.3 "Hey!" @0), stays worried beside the tree through 6.6
  let pip: React.ReactNode = null;
  if (f >= B3 - 18) {
    const t = ramp(f, B3 - 18, B3 + 6, (x) => 1 - Math.pow(1 - x, 2));
    const [px, py] = qbez(t, [500, 250], [800, 380], PIP_AT);
    const hover = t >= 1;
    const ruffle = f >= B3 && f < B3 + 70; // quick little flaps: ruffled
    pip = (
      <Pip
        x={px + (ruffle ? wave(f, 6, 3) : 0)}
        y={py + (hover ? wave(f, 46, 6) : 0)}
        scale={0.75}
        view={hover ? "3q" : "side"}
        expr="worried"
        mouth={mouth}
        headTilt={hover ? (ruffle ? wave(f, 10, 4) : 6) : undefined}
        wingL={ruffle ? flap(f, 5, 60, 120) : flap(f, 16, 40, 120)}
        wingR={ruffle ? flap(f, 5, 60, 120, 0.5) : flap(f, 16, 50, 120, 0.5)}
        feet="tuck"
        blink={hover && blinkAt(f, 90, 30)}
        scarfAngle={20 + wave(f, 10, 10)}
      />
    );
  }

  // ---- camera: wide garden, slow push to the tree (6.1); the serpent and Eve (6.2); left a little for Pip (6.3);
  // on the two of them (6.4-6.5); a slow pull back (6.6). Zoom <= 1.35.
  const k = [0, 60, 220, B2 + 20, B3 - 20, B3 + 10, B4 + 20, B5 + 40, B6, END];
  const zoom = keys(f, k, [1.02, 1.04, 1.24, 1.32, 1.32, 1.3, 1.34, 1.34, 1.3, 1.16]);
  const cx = keys(f, k, [960, 1000, 1360, 1500, 1500, 1180, 1560, 1560, 1450, 1360]);
  const cy = keys(f, k, [560, 560, 560, 600, 600, 560, 600, 600, 590, 580]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <Garden
          f={f + 2600}
          knowledgeExtra={
            sO > 0 ? (
              <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `rotate(${rigRot}deg)` }}>
                <Serpent x={sx} y={sy} f={f} tilt={tilt} opacity={sO} />
              </div>
            ) : null
          }
          front={
            <>
              {eveO > 0 ? (
                <Person
                  who="eve"
                  x={EVE.x}
                  y={EVE.y}
                  scale={EVE.s}
                  view="3q"
                  flipX
                  expr={eveExpr}
                  headTilt={eveTilt}
                  blink={blinkAt(f, 124, 60)}
                  opacity={eveO}
                />
              ) : null}
              <Hedge x={EVE.x} y={EVE.y} s={EVE.s} f={f} flip />
              {pip}
            </>
          }
        />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
