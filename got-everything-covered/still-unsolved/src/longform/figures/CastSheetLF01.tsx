import React from "react";
import { AbsoluteFill } from "remotion";
import { MANILA } from "../../kit/inks";
import { TITLE, TYPE } from "../../kit/fonts";
import { DeskWide } from "../kit/DeskWide";
import { EvidencePrint } from "../kit/evidence";
import { LH, LW, SAFE } from "../kit/frame";
import { AftStairs, Boeing727, Parachute } from "./aircraft";
import { Briefcase, CashBundle, ClipOnTie, MoneyBag } from "./objects";
import { FBIMemo, NewspaperClip, Note, Ticket } from "./papers";
import { Attendant, CompositeSketch, CooperSilhouette, SearchTeam } from "./people";
import { ColumbiaRiverbank, ForestNight, MapSWWashington } from "./places";

// Contact sheets for the LF01 figures and props. Each cell is a full 1920x1080 composition scaled
// down, so what you see is what a full-frame shot (or a print on the desk) looks like.
// Props: solo = one cell's key rendered full-frame; guides draws the title-safe box (solo only).

const SETTLED = -240;

type Cell = { key: string; label: string; node: React.ReactNode };

const full = (n: React.ReactNode) => <AbsoluteFill>{n}</AbsoluteFill>;
const onDesk = (n: React.ReactNode) => <DeskWide>{n}</DeskWide>;
const inPrint = (n: React.ReactNode, label: string) =>
  onDesk(
    <EvidencePrint x={420} y={110} w={1080} h={780} rot={-1.5} enterFrame={SETTLED} label={label} labelSize={40}>
      {n}
    </EvidencePrint>,
  );

export const CELLS_A: Cell[] = [
  { key: "jet-side", label: "Boeing727 side · lights · rain", node: full(<Boeing727 view="side" lights rain drift={0.3} />) },
  { key: "jet-rear", label: "Boeing727 rear · stairs 1", node: full(<Boeing727 view="rear" stairs={1} drift={0.3} />) },
  { key: "jet-tarmac", label: "Boeing727 tarmac · stairs", node: full(<Boeing727 view="tarmac" stairs={1} lights drift={0.2} />) },
  { key: "aft", label: "AftStairs · wind · figure", node: full(<AftStairs open={1} wind={0.7} figure drift={0.3} />) },
  { key: "cooper-standing", label: "Cooper standing · raincoat", node: full(<CooperSilhouette pose="standing" raincoat drift={0.2} />) },
  { key: "cooper-seated", label: "Cooper seated · row 18", node: inPrint(<CooperSilhouette pose="seated" sunglasses drift={0.3} />, "EXHIBIT · ROW 18") },
  { key: "cooper-stairs", label: "Cooper stairs", node: full(<CooperSilhouette pose="stairs" drift={0.3} />) },
  { key: "cooper-jump", label: "Cooper jump", node: full(<CooperSilhouette pose="jump" raincoat drift={0.3} />) },
  { key: "att-reach", label: "Attendant reaching · handbag", node: full(<Attendant pose="reaching" handbag />) },
  { key: "att-walk", label: "Attendant walking", node: inPrint(<Attendant pose="walking" drift={0.4} />, "EXHIBIT · THE AISLE") },
  { key: "search", label: "SearchTeam · Huey", node: full(<SearchTeam progress={0.4} drift={0.3} />) },
  { key: "sketch", label: "CompositeSketch", node: onDesk(<CompositeSketch x={960} y={540} scale={1.6} />) },
];

export const CELLS_B: Cell[] = [
  { key: "case", label: "Briefcase open .3 · wires", node: full(<Briefcase open={0.3} wires />) },
  { key: "bag", label: "MoneyBag", node: inPrint(<MoneyBag />, "EXHIBIT · THE BAG") },
  { key: "cash", label: "CashBundle rotted 1 · sand · 3", node: full(<CashBundle rotted={1} count={3} ground="sand" />) },
  { key: "cash-clean", label: "CashBundle rotted 0", node: inPrint(<CashBundle rotted={0} count={2} />, "10,000 × $20") },
  { key: "chute-packed", label: "Parachute packed · 2", node: full(<Parachute packed count={2} />) },
  { key: "chute-open", label: "Parachute open", node: full(<Parachute open={1} drift={0.3} />) },
  { key: "tie", label: "ClipOnTie", node: inPrint(<ClipOnTie />, "EXHIBIT · THE TIE") },
  { key: "vane", label: "AftStairs · Cooper vane", node: full(<AftStairs open={0} wind={0.3} vane={1} forest={false} x={860} y={200} scale={2} />) },
  { key: "forest", label: "ForestNight · descend .5", node: full(<ForestNight rain parallax={0.3} descend={0.5} drift={0.3} />) },
  { key: "tena", label: "ColumbiaRiverbank · child · dig", node: full(<ColumbiaRiverbank child dig={1} drift={0.3} />) },
  { key: "tena-theory", label: "Riverbank · dredge · digger", node: full(<ColumbiaRiverbank dredge digger />) },
  { key: "map", label: "Map region · path · search · marks", node: full(<MapSWWashington flightPath={1} loop={1} search={1} marks={1} />) },
  { key: "map-search", label: "Map search · lewisArrow", node: full(<MapSWWashington focus="search" search={1} lewisArrow={1} marks={1} />) },
  {
    key: "papers1",
    label: "Note (folded .5) · Ticket",
    node: onDesk(
      <>
        <Note x={560} y={330} text={["I HAVE A BOMB IN", "MY BRIEFCASE."]} folded={0.5} scale={1.2} />
        <Ticket x={1260} y={720} text={["NORTHWEST ORIENT · FLT 305", "PDX → SEA", "DAN COOPER"]} scale={1.15} />
      </>,
    ),
  },
  { key: "memo", label: "FBIMemo", node: onDesk(<FBIMemo x={960} y={540} text={["NORJAK INVESTIGATION", "ACTIVE INVESTIGATION ENDED", "JULY 2016"]} date="JULY 2016" scale={1.05} redact />) },
  { key: "news", label: "NewspaperClip (illustrative)", node: onDesk(<NewspaperClip x={960} y={540} headline="'D.B. Cooper' sought in jet hijacking" deck="Man parachutes with $200,000" dateline="NOVEMBER 25, 1971" scale={1.3} />) },
];

const SafeBox: React.FC = () => (
  <svg width={LW} height={LH} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
    <rect x={SAFE.x0} y={SAFE.y0} width={SAFE.x1 - SAFE.x0} height={SAFE.y1 - SAFE.y0} fill="none" stroke="#00b3ff" strokeWidth={3} strokeDasharray="18 12" />
  </svg>
);

const Sheet: React.FC<{ title: string; cells: Cell[]; cols: number; solo?: string; guides?: boolean }> = ({ title, cells, cols, solo, guides }) => {
  if (solo) {
    const c = cells.find((k) => k.key === solo);
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        {c?.node}
        {guides ? <SafeBox /> : null}
      </AbsoluteFill>
    );
  }
  const rows = Math.ceil(cells.length / cols);
  const gap = 26;
  const top = 132;
  const cw = (LW - 2 * 110 - gap * (cols - 1)) / cols;
  const ch = (cw * 9) / 16;
  const rowH = ch + 44;
  const k = cw / LW;
  const scaleDown = Math.min(1, (LH - top - 20) / (rows * rowH));
  return (
    <DeskWide lamp={0.8}>
      <div style={{ position: "absolute", left: 0, top: 30, width: LW, textAlign: "center", fontFamily: TITLE, fontWeight: 800, fontSize: 70, color: MANILA, letterSpacing: 4 }}>{title}</div>
      <div style={{ position: "absolute", left: 0, top, width: LW, transform: `scale(${scaleDown})`, transformOrigin: "50% 0" }}>
        {cells.map((c, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          return (
            <div key={c.key} style={{ position: "absolute", left: 110 + col * (cw + gap), top: row * rowH, width: cw, height: ch + 40 }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: cw, height: ch, overflow: "hidden", outline: `3px solid ${MANILA}`, boxShadow: "0 8px 18px rgba(0,0,0,0.6)" }}>
                <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, transform: `scale(${k})`, transformOrigin: "0 0", overflow: "hidden" }}>{c.node}</div>
              </div>
              <div style={{ position: "absolute", left: 0, top: ch + 6, width: cw, textAlign: "center", fontFamily: TYPE, fontSize: 22, color: MANILA }}>{c.label}</div>
            </div>
          );
        })}
      </div>
    </DeskWide>
  );
};

/** Cast sheet A: the aircraft and the people (silhouettes only, no faces). */
export const CastSheetLF01a: React.FC<{ solo?: string; guides?: boolean }> = ({ solo, guides }) => (
  <Sheet title="LF01 CAST · AIRCRAFT & FIGURES" cells={CELLS_A} cols={4} solo={solo} guides={guides} />
);

/** Cast sheet B: props, places, maps and papers. */
export const CastSheetLF01b: React.FC<{ solo?: string; guides?: boolean }> = ({ solo, guides }) => (
  <Sheet title="LF01 CAST · PROPS, PLACES & PAPERS" cells={CELLS_B} cols={4} solo={solo} guides={guides} />
);
