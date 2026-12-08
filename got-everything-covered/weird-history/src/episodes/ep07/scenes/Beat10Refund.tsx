import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Londoner } from "../../../kit/figures/Londoner";
import { CoinPouch, LedgerPage } from "../../../kit/figures/Ledger";
import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { ClerkArm, CountingRoom, Desk } from "./parts/Rooms";
import { LondonerFlatMouth } from "./parts/Faces";

const DADO = 1060;
const DESK = { x0: -40, x1: 1120, top: 1150, bottom: 1520 };
const OWNER = { x: 250, y: 1300, s: 1.75 };
const LEDGER = { x: 610, s: 1.5 };
const POUCH = { x: 840, s: 1.15 };

/**
 * Beat 10: "And the brewery even got its beer tax refunded."
 * The brewery's counting house, its chimney smoking beyond the window. The owner stands at his
 * desk; an excise ledger page slides across to him, "DUTY REFUNDED" is stamped on it (stamp sfx),
 * and a clerk's hand pushes a small purse of coin over the desk. He gives a small nod. Dry, not
 * gloating: his face stays neutral. He is drawn in 1814 dress (Londoner "man": top hat, tailcoat).
 */
export const Beat10Refund: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const stampAt = sfxLocal(10, "stamp", 63);
  const ledgerIn = smooth(ramp(f, 4, 22));
  const ledgerX = interpolate(ledgerIn, [0, 1], [1320, LEDGER.x]);
  const stamp = ramp(f, stampAt - 1, stampAt + 4);
  const pouchAt = stampAt + 4;
  const pouchIn = smooth(ramp(f, pouchAt, pouchAt + 12));
  const armOut = smooth(ramp(f, pouchAt + 13, pouchAt + 23));
  const pouchX = interpolate(pouchIn, [0, 1], [1260, POUCH.x]);
  // a small, courteous bow once the purse lands: tilt forward about his feet and back
  const nod = Math.sin(Math.PI * ramp(f, pouchAt + 13, pouchAt + 27)) * 4;
  const shake = jolt(f, stampAt, 9, 10);
  return (
    <Paper>
      <PushIn frame={f} duration={d} origin={[475, 1000]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <CountingRoom dado={DADO} win={{ x0: 560, x1: 900, top: 250, sill: 720 }} f={f} />
          <g transform={`rotate(${nod} ${OWNER.x} ${OWNER.y})`}>
            <Londoner x={OWNER.x} y={OWNER.y} scale={OWNER.s} variant="man" pose="stand" facing="right" />
            <LondonerFlatMouth x={OWNER.x} y={OWNER.y} scale={OWNER.s} />
          </g>
          <Desk x0={DESK.x0} x1={DESK.x1} top={DESK.top} bottom={DESK.bottom} />
          {/* the excise page stands on the desk, propped for him to read */}
          <LedgerPage x={ledgerX} y={DESK.top + 4} scale={LEDGER.s} stamp stampProgress={stamp} />
          {pouchIn > 0 && <CoinPouch x={pouchX} y={DESK.top + 8} scale={POUCH.s} />}
          {pouchIn > 0 && armOut < 1 && <ClerkArm hx={pouchX + 60 + 400 * armOut} hy={DESK.top - 60} />}
        </Layer>
      </PushIn>
    </Paper>
  );
};
