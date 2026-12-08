import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MarkerCircle } from "../../../kit/marks";
import { ClipOnTie } from "../../figures/objects";
import { EvidencePrint, MarkerNote, Stamp, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { camAt, DeskStage, driftAt, lerpF, ramp, typedLines } from "../parts/stage";
import { DnaGel, ScopeView, SPECKS } from "../parts/places3";
import { EX4 } from "../parts/board";
import { FullBoard } from "../parts/fullboard";
import { Dissolve, OnDark } from "../parts/shots";

/**
 * Chapter 4, the tie: 4.9 the tie under the lab lamp beside a DNA gel with half its bands missing,
 * PARTIAL PROFILE; 4.10 the Citizen Sleuths' electron microscope: the weave at huge magnification, its
 * particles lighting up, CERIUM / STRONTIUM / PURE TITANIUM typed as they are named (illustrative);
 * 4.11 on the board, THEORY · AEROSPACE? pinned beside the tie, UNPROVEN after "industry".
 */

/** 4.9 "Then there's the tie. In 2001, the FBI took a partial DNA profile from it. But no one can be sure the DNA is his." */
export const B49Dna: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const two = wordAt("4.9", "two");
  const fbi = wordAt("4.9", "F.B.I.");
  const partial = wordAt("4.9", "partial");
  const sure = wordEnd("4.9", "sure");
  const cam = camAt(
    [
      [0, { x: 600, y: 480, scale: 1.45 }],
      [two, { x: 640, y: 500, scale: 1.35 }],
      [partial - 6, { x: 980, y: 540, scale: 1.02 }],
      [286, { x: 1000, y: 540, scale: 1.08 }],
    ],
    f,
  );
  return (
    <DeskStage
      cam={cam}
      lamp={1.1}
      overlay={
        <>
          <TypedTag text="PARTIAL PROFILE" x={1440} y={900} size={46} rot={1.5} dot enterFrame={partial - 12} typeFrames={12} />
          <MarkerNote text="HIS?" x={1500} y={120} size={110} rot={-8} enterFrame={sure} dur={8} onDark />
        </>
      }
    >
      <EvidencePrint x={140} y={190} w={820} h={620} rot={-2} enterFrame={-40} label="EXHIBIT · THE TIE" labelSize={34}>
        <ClipOnTie drift={driftAt(f, 0.3)} />
      </EvidencePrint>
      <EvidencePrint x={1020} y={200} w={760} h={560} rot={2} enterFrame={two} dur={20} label="DNA · 2001" labelSize={34}>
        <DnaGel show={ramp(f, fbi, 50)} drift={driftAt(f, 0.2)} />
      </EvidencePrint>
    </DeskStage>
  );
};

/** 4.10 "Later, independent scientists called the Citizen Sleuths put the tie under an electron microscope. In 2017, they reported more than a hundred thousand tiny particles, including rare elements like cerium and strontium, and specks of pure titanium." */
export const B410Particles: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const citizen = wordAt("4.10", "Citizen");
  const electron = wordAt("4.10", "electron");
  const reported = wordAt("4.10", "reported");
  const particles = wordEnd("4.10", "particles,");
  const cerium = wordAt("4.10", "cerium");
  const stron = wordAt("4.10", "strontium,");
  const titan = wordAt("4.10", "pure");
  const camA = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.0 }],
      [electron, { x: 940, y: 470, scale: 1.45 }],
    ],
    f,
  );
  const a = (
    <DeskStage cam={camA} lamp={1.1} overlay={<TypedTag text="CITIZEN SLEUTHS · INDEPENDENT" x={960} y={120} size={44} rot={-1.5} dot enterFrame={citizen + 6} typeFrames={18} />}>
      <EvidencePrint x={460} y={150} w={1000} h={700} rot={-1} enterFrame={-40} label="EXHIBIT · THE TIE" labelSize={34}>
        <ClipOnTie drift={driftAt(f, 0.3)} />
      </EvidencePrint>
    </DeskStage>
  );
  const at = [cerium, stron, titan];
  const tagAt: [number, number][] = [
    [360, 300],
    [1610, 400],
    [330, 830],
  ];
  const zoom = lerpF(f, [electron, 511], [1.0, 1.07]);
  const b = (
    <AbsoluteFill style={{ background: "#07090b" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <ScopeView
          mode="weave"
          open={ramp(f, electron - 6, 22)}
          focus={ramp(f, electron + 6, 40)}
          lit={lerpF(f, [reported, particles], [0, 1])}
          marks={at.map((t) => ramp(f, t, 8))}
          drift={driftAt(f, 0.15)}
        />
        <OnDark>
          {SPECKS.map((s, i) => (
            <MarkerCircle key={s.key} x={s.at[0]} y={s.at[1]} rx={46} ry={40} rot={-6 + i * 5} progress={ramp(f, at[i] + 2, 14)} strokeWidth={6} />
          ))}
        </OnDark>
      </AbsoluteFill>
      <TypedTag text="2017 · 100,000+ PARTICLES" x={480} y={110} size={40} rot={-2} dot enterFrame={reported + 9} typeFrames={16} />
      <TypedTag text="ILLUSTRATIVE" x={1650} y={985} size={28} rot={2} enterFrame={electron} />
      {SPECKS.map((s, i) => (
        <TypedTag key={s.key} text={s.key} x={tagAt[i][0]} y={tagAt[i][1]} size={44} rot={i === 1 ? 1.5 : -1.5} enterFrame={at[i]} typeFrames={Math.max(6, Math.round(s.key.length * 0.6))} />
      ))}
    </AbsoluteFill>
  );
  return <Dissolve f={f} at={electron - 8} len={12} a={a} b={b} />;
};

/** 4.11 "Their theory: the tie's owner may have worked in or around the aerospace industry. It has never named anyone." */
export const B411Aerospace: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const theory = wordAt("4.11", "theory:");
  const aero = wordAt("4.11", "aerospace");
  const land = wordEnd("4.11", "industry.") + 2;
  const named = wordAt("4.11", "named");
  const T = EX4.theory;
  const cx = T.x + T.w / 2;
  const cam = camAt(
    [
      [0, { x: 1000, y: 700, scale: 1.55 }],
      [theory + 20, { x: 900, y: 740, scale: 1.8 }],
      [land, { x: 860, y: 790, scale: 2.0 }],
      [named, { x: 870, y: 780, scale: 1.9 }],
      [239, { x: 960, y: 640, scale: 1.4 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} lamp={0.95}>
      <FullBoard
        drift={driftAt(f, 0.25, 1.2)}
        theory={ramp(f, theory - 4, 18)}
        theoryTyped={typedLines(f, ["THEORY", "AEROSPACE?"], [theory + 6, aero], 0.6)}
        tieString={ramp(f, theory + 24, 20)}
      >
        <Stamp text="UNPROVEN" x={cx + 4} y={T.y + T.h * 0.56} rot={-12} size={40} landFrame={land} dropScale={1.5} />
      </FullBoard>
    </DeskStage>
  );
};
