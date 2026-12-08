import React from "react";
import { ArmadaHorizon, DeskStage, Pin, PHOTO, Print, progressAt, SLATE_MID, Sheet, ShipDeparting, Typed } from "../../../kit";
import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

const SHIP = { x: 60, y: 370, w: 640, h: 500, rot: -3 };
// label margin 72 (34 px label)
const ARMADA = { x: 320, y: 760, w: 620, h: 560, rot: 2 };

/** Calendar slip: a tear-off page with ring holes, typed "1587 – 1590" and "3 YEARS". */
const CalendarSlip: React.FC<{ drop: number; pin: number }> = ({ drop, pin }) => (
  <Sheet
    x={70}
    y={960}
    w={320}
    h={250}
    rot={-5}
    color={PHOTO}
    transform={`translateY(${(1 - drop) * -50}px)`}
    opacity={Math.min(1, drop * 4)}
    shadow={1 + (1 - drop)}
  >
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 46, background: SLATE_MID }} />
    {[70, 250].map((x) => (
      <div key={x} style={{ position: "absolute", left: x - 9, top: 14, width: 18, height: 18, borderRadius: 9, background: "#121417" }} />
    ))}
    <Typed text="1587 – 1590" x={34} y={70} size={34} style={{ letterSpacing: 2 }} />
    <Typed text="3 YEARS" x={30} y={130} size={60} style={{ letterSpacing: 2 }} />
    <Pin x={160} y={24} size={30} progress={pin} />
  </Sheet>
);

/**
 * Beat 4: the departing-ship print slides in (first paper cue) on "White sailed home for supplies".
 * On "But war with Spain" the Armada print slides in over it (second paper cue) and its tag types
 * "1588 · SPANISH ARMADA" (typewriter cue). On "three years" a calendar slip "3 YEARS" drops in and is
 * pinned (pin cue).
 */
export const Beat04Armada: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [paper1, paper2] = sfxLocalAll(4, "paper"); // 3, 69
  const tw = sfxLocal(4, "typewriter"); // 87
  const pin = sfxLocal(4, "pin"); // 126
  const drop = progressAt(f, pin - 10, 10);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={3.4}>
      <DeskBase />
      <Print {...SHIP} enter={progressAt(f, paper1 - 3, 26)} from="left" clip={{ x: 60 }} scene={<ShipDeparting drift={f / d} />} />
      <Print
        {...ARMADA}
        enter={progressAt(f, paper2 - 3, 26)}
        from="right"
        pin={{ x: 310, y: 18 }}
        label="1588 · SPANISH ARMADA"
        labelProgress={progressAt(f, tw, 30)}
        scene={<ArmadaHorizon drift={f / d} />}
      />
      {drop > 0 ? <CalendarSlip drop={drop} pin={progressAt(f, pin - 3, 4)} /> : null}
    </DeskStage>
  );
};
