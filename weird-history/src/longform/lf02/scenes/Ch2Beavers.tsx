import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { BipedBeaver } from "../../figures/MoonCreatures";
import { BeaverVillage, MoonLandscape } from "../../figures/MoonPlaces";
import { BeatProps, wordAt } from "../timeline";
import { CamKey, camAt, lerpF, Stage } from "../parts/stage";
import { ArticleOpen } from "../parts/article";

/** Day three: 2.9 the page, then the two-legged beavers and their village; 2.10 the chimney ("they had fire"). */

const W = 2400;
// Village at (VX, VY); hut 2 of 4 (scale 1) has its chimney mouth at (VX + 157, VY - 203).
const VX = 1700;
const VY = 800;
const CHIM: [number, number] = [VX + 157, VY - 203];

/** The beaver world at beat-local clock t (frames since the iris opened). */
const BeaverWorld: React.FC<{ t: number; cam: CamKey[]; f: number; fire?: number }> = ({ t, cam, f, fire = 0 }) => {
  const walkers: [number, number, number, "walk" | "carry"][] = [
    [-120, 990, 1.45, "walk"],
    [160, 1010, 1.55, "carry"],
    [420, 985, 1.35, "walk"],
  ];
  return (
    <Stage cam={camAt(cam, f)} world={[W, 1080]} bg={ink.navy}>
      <MoonLandscape width={W} height={1080} layers={["cliffs", "forest", "flowers"]} pan={t * 0.35} waveT={(t / 75) % 1} earth={false} />
      <BeaverVillage x={VX} y={VY} chimneys={4} smokeT={(t / 90) % 1} />
      {/* "which meant they had fire": a flicker and sparks at the chimney mouth */}
      {fire > 0 && (
        <g transform={`translate(${CHIM[0]},${CHIM[1]})`} opacity={fire}>
          <path
            d={`M-14,4 Q-18,-14 -6,-28 Q-4,-14 2,-20 Q${2 + Math.sin(t / 3) * 3},-40 12,-48 Q12,-26 18,-14 Q20,0 14,4Z`}
            fill={ink.brick}
            stroke={ink.outline}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <path d="M-6,4 Q-8,-8 0,-16 Q4,-6 8,-10 Q10,-2 8,4Z" fill={ink.mustard} />
          {Array.from({ length: 6 }, (_, i) => {
            const u = (t / 40 + i / 6) % 1;
            return <circle key={i} cx={Math.sin(i * 2.1 + u * 6) * 18} cy={-30 - u * 120} r={4 * (1 - u) + 1} fill={ink.mustard} stroke={ink.outline} strokeWidth={1.5} />;
          })}
        </g>
      )}
      {walkers.map(([x0, y, s, pose], i) => (
        <BipedBeaver key={i} x={x0 + Math.max(0, t) * 2.1} y={y} scale={s} pose={pose} phase={(t / 22 + i * 0.33) % 1} facing="right" />
      ))}
    </Stage>
  );
};

/** 2.9 "On the third day, readers met beavers. Beavers that walked on two legs, carried their babies in their arms, and lived in huts with smoke coming out of the chimneys." */
export const B29Beavers: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const met = wordAt("2.9", "met");
  const walked = wordAt("2.9", "walked");
  const carried = wordAt("2.9", "carried");
  const lived = wordAt("2.9", "lived");
  const smoke = wordAt("2.9", "smoke");
  const open = met - 10;
  const t = f - open;
  // camera tracks the walkers (they move 2.1 px/frame from the iris), then pans to the village
  const cam: CamKey[] = [
    [open, { x: 560, y: 760, scale: 1.45 }],
    [walked + 20, { x: 560 + (walked + 20 - open) * 2.1, y: 780, scale: 1.5 }],
    [carried + 24, { x: 560 + (carried + 24 - open) * 2.1, y: 790, scale: 1.62 }],
    [lived + 26, { x: 1640, y: 640, scale: 1.25 }],
    [smoke + 10, { x: 1690, y: 600, scale: 1.3 }],
    [327, { x: 1700, y: 580, scale: 1.34 }],
  ];
  return (
    <ArticleOpen
      f={f}
      day={3}
      pageCam={[
        [0, { x: 960, y: 520, scale: 1.02 }],
        [met + 4, { x: 960, y: 370, scale: 1.6 }],
      ]}
      irisAt={open}
      irisLen={26}
      vision={<BeaverWorld t={t} cam={cam} f={f} />}
    />
  );
};

/** 2.10 "Which meant, the paper reasoned, that they had fire." Push into one chimney; it lands on "fire". */
export const B210Fire: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const reasoned = wordAt("2.10", "reasoned");
  const fire = wordAt("2.10", "fire");
  const t = f + 327 - (wordAt("2.9", "met") - 10);
  const cam: CamKey[] = [
    [0, { x: 1700, y: 580, scale: 1.34 }],
    [reasoned - 6, { x: 1740, y: 570, scale: 1.45 }],
    [fire, { x: CHIM[0], y: CHIM[1] - 70, scale: 2.7 }],
    [130, { x: CHIM[0], y: CHIM[1] - 84, scale: 2.84 }],
  ];
  return <BeaverWorld t={t} cam={cam} f={f} fire={lerpF(f, [fire - 6, fire + 4], [0, 1], Easing.out(Easing.cubic))} />;
};
