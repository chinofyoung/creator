import React from "react";
import { AirstairForest, JetNightStairs, PHOTO, Pin, Print, RedString, RiverbankBills, rotPt, Sheet, TicketStub, Typed, WashingtonSearchMap } from "../../../../kit";

type Box = { x: number; y: number; w: number; h: number; rot: number };
// Every exhibit, small and label-free, in folder-body coords (990 x 1240). Index 2 is the FBI memo slip.
const EXHIBITS: (Box & { scene?: React.ReactNode })[] = [
  { x: 40, y: 50, w: 430, h: 330, rot: -3, scene: <JetNightStairs /> },
  { x: 525, y: 60, w: 420, h: 320, rot: 2.5, scene: <TicketStub /> },
  { x: 470, y: 470, w: 480, h: 190, rot: -2 }, // FBI · NORJAK · 2016 memo
  { x: 40, y: 440, w: 410, h: 320, rot: 2, scene: <AirstairForest figure={false} /> },
  { x: 50, y: 840, w: 430, h: 330, rot: -1.5, scene: <WashingtonSearchMap labels={false} /> },
  { x: 520, y: 800, w: 430, h: 340, rot: 2, scene: <RiverbankBills /> },
];
export const MEMO = EXHIBITS[2];
const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 20], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
// string order zig-zags down the folder: jet, ticket, memo, airstair, map, riverbank
const ORDER = [0, 1, 2, 3, 4, 5];
const PINS = ORDER.map((i) => pinOf(EXHIBITS[i]));

/**
 * The whole case laid out inside the folder body: every exhibit print, the FBI memo slip (typed by
 * `memo` 0..1) and red string through all their pins (`string` 0..1, first pin pressed by `pin`).
 */
export const FolderExhibits: React.FC<{ memo: number; string: number; pin: number }> = ({ memo, string, pin }) => (
  <>
    {EXHIBITS.map(({ scene, ...b }, i) =>
      scene ? (
        <Print key={i} {...b} border={18} scene={scene} />
      ) : (
        <Sheet key={i} {...b} color={PHOTO}>
          <Typed text="FBI · NORJAK · 2016" x={30} y={56} size={38} progress={memo} />
          <div style={{ position: "absolute", left: 30, right: 30, top: 122, height: 2, background: "rgba(18,20,23,0.25)" }} />
          <div style={{ position: "absolute", left: 30, width: 300, top: 148, height: 10, background: "rgba(61,75,90,0.45)" }} />
        </Sheet>
      ),
    )}
    {PINS.map(([x, y], i) => (
      <Pin key={i} x={x} y={y} size={30} progress={i === 0 ? pin : 1} />
    ))}
    <RedString pts={PINS} sag={30} progress={string} />
  </>
);
