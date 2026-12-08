import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { dirOf, Facing } from "./napoleonic";
import { FlagCloth } from "./pigwar";

/**
 * Ep 8: a Royal Navy steam-and-sail screw frigate of the 1850s, broadside, bow to +x. A black hull with the
 * white gun-deck strake and its row of gun ports (guns run out), three square-rigged masts with paper sails,
 * a jib and a bowsprit, a tall black funnel amidships with a smoke trail, the ensign at the stern.
 * x,y = the waterline at mid-ship. Scale 1 ≈ 640 px bow to stern, ≈ 520 px waterline to main truck.
 */

export type WarshipProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** 0..1 loop: the gentle roll and heave on the swell, sea ripple and smoke drift. Use (frame / 60) % 1. */
  bob?: number;
  /** Guns run out of the ports. Default true. */
  gunsOut?: boolean;
  /** Smoke from the funnel. Default true. */
  smoke?: boolean;
  /** Draw a strip of sea over the waterline. Default true. */
  sea?: boolean;
};

/** Gun-port centres along the strake, warship-local (bow to +x), for muzzle flashes or a lit match. */
export const WARSHIP_PORTS: Pt[] = Array.from({ length: 9 }, (_, i) => [-212 + i * 50, -44]);
/** Quarterdeck spot where an admiral would stand, warship-local. */
export const WARSHIP_QUARTERDECK: Pt = [-230, -92];

const MASTS: { x: number; h: number; s: number }[] = [
  { x: 150, h: 430, s: 0.9 },
  { x: -10, h: 480, s: 1 },
  { x: -170, h: 390, s: 0.8 },
];

export const Warship: React.FC<WarshipProps> = ({ x, y, scale = 1, facing = "right", bob = 0, gunsOut = true, smoke = true, sea = true }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.3;
  const dir = dirOf(facing);
  const k = ink.outline;
  const flagId = useFigureId("ensign");
  const a = bob * Math.PI * 2;
  const roll = Math.sin(a) * 1.6;
  const heave = Math.cos(a) * 5;

  const hull = "M-300,-92 L-258,-96 L250,-84 Q300,-86 330,-104 L318,-60 Q300,10 230,24 L-250,24 Q-296,0 -300,-92Z";
  const strake = "M-292,-58 L320,-52 L314,-34 L-288,-40Z";

  const sail = (cx: number, yTop: number, yBot: number, half: number, halfBot: number, key: string) => (
    <g key={key}>
      <Plate
        d={`M${fmt(cx - half)},${fmt(yTop)} L${fmt(cx + half)},${fmt(yTop)} Q${fmt(cx + halfBot + 8)},${fmt((yTop + yBot) / 2)} ${fmt(cx + halfBot)},${fmt(yBot)} Q${fmt(cx)},${fmt(yBot - 10)} ${fmt(cx - halfBot)},${fmt(yBot)} Q${fmt(cx - halfBot + 8)},${fmt((yTop + yBot) / 2)} ${fmt(cx - half)},${fmt(yTop)}Z`}
        fill={ink.paper}
        w={w * 0.8}
        off={off * 0.5}
        ht="ht-khaki"
        htOpacity={0.22}
      />
      {!lod && <path d={`M${fmt(cx - half * 0.6)},${fmt(yTop + 6)} Q${fmt(cx - halfBot * 0.5)},${fmt((yTop + yBot) / 2)} ${fmt(cx - halfBot * 0.6)},${fmt(yBot - 6)}`} stroke={k} strokeWidth={w * 0.3} fill="none" opacity={0.35} />}
      <path d={`M${fmt(cx - half - 8)},${fmt(yTop)} L${fmt(cx + half + 8)},${fmt(yTop)}`} stroke={k} strokeWidth={w * 0.8} strokeLinecap="round" />
    </g>
  );

  const deckY = -92;
  const rigging = (
    <g stroke={k} strokeWidth={w * 0.3} opacity={0.75} fill="none">
      {/* stays bow to stern across the mast heads, and shrouds down to the channels */}
      <path d={`M352,-150 L${MASTS[0].x},${deckY - MASTS[0].h + 20} L${MASTS[1].x},${deckY - MASTS[1].h + 20} L${MASTS[2].x},${deckY - MASTS[2].h + 20} L-300,-110`} />
      {MASTS.map((m) => (
        <path key={m.x} d={`M${m.x - 34},${deckY + 4} L${m.x},${deckY - m.h * 0.42} L${m.x + 34},${deckY + 4} M${m.x - 22},${deckY + 4} L${m.x},${deckY - m.h * 0.42}`} />
      ))}
    </g>
  );

  // one merged smoke cloud streaming aft from the funnel: outlines first, then the fills over them, then a grey dot screen
  const puffList = Array.from({ length: 6 }, (_, i) => {
    const t = (bob + i / 6) % 1;
    const u = i / 5;
    return { cx: 56 - u * 230 - t * 12, cy: -312 - u * 70 - Math.sin(a + i) * 4, r: 16 + u * 22 };
  });
  const puffs = smoke && (
    <g>
      {puffList.map((p, i) => (
        <circle key={`o${i}`} cx={fmt(p.cx)} cy={fmt(p.cy)} r={fmt(p.r)} fill="none" stroke={k} strokeWidth={w * 1.2} />
      ))}
      {puffList.map((p, i) => (
        <circle key={`f${i}`} cx={fmt(p.cx)} cy={fmt(p.cy)} r={fmt(p.r)} fill={ink.paper} />
      ))}
      {puffList.map((p, i) => (
        <circle key={`h${i}`} cx={fmt(p.cx)} cy={fmt(p.cy)} r={fmt(p.r)} fill="url(#ht-navy)" opacity={0.3} />
      ))}
    </g>
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <g transform={`translate(0,${fmt(heave)}) rotate(${fmt(roll)} 0 0)`}>
        {rigging}
        {/* masts */}
        {MASTS.map((m) => (
          <g key={m.x}>
            <Limb d={`M${m.x},${deckY} L${m.x},${deckY - m.h}`} width={9 * m.s + 3} color={ink.khaki} w={w * 0.7} off={off * 0.4} />
            <path d={`M${m.x - 16},${deckY - m.h * 0.42} L${m.x + 16},${deckY - m.h * 0.42}`} stroke={k} strokeWidth={w * 1.1} strokeLinecap="round" />
          </g>
        ))}
        {/* funnel between fore and main */}
        <Plate d="M38,-96 L38,-300 L74,-300 L74,-96Z" fill={k} w={w} off={0} />
        <path d="M38,-286 L74,-286" stroke={ink.mustard} strokeWidth={w * 0.9} />
        {!lod && <path d="M45,-292 L45,-104" stroke={ink.navy2} strokeWidth={w * 0.8} opacity={0.8} />}
        {/* sails: topsail and topgallant set, courses furled */}
        {MASTS.map((m) => {
          const top = deckY - m.h;
          const s = m.s;
          return (
            <g key={`s${m.x}`}>
              {sail(m.x, top + 50, top + 120, 54 * s, 62 * s, "tg")}
              {sail(m.x, top + 128, top + 230, 76 * s, 86 * s, "ts")}
              {/* courses furled under steam: a bundle along the lower yard */}
              <path d={`M${fmt(m.x - 96 * s)},${top + 240} L${fmt(m.x + 96 * s)},${top + 240}`} stroke={k} strokeWidth={w * 0.8} strokeLinecap="round" />
              <Plate d={`M${fmt(m.x - 90 * s)},${top + 240} Q${m.x},${top + 262} ${fmt(m.x + 90 * s)},${top + 240} Q${m.x},${top + 250} ${fmt(m.x - 90 * s)},${top + 240}Z`} fill={ink.paper} w={w * 0.7} off={off * 0.3} />
            </g>
          );
        })}
        {puffs}
        {/* bowsprit, jibs */}
        <Limb d="M300,-104 L430,-150" width={8} color={ink.khaki} w={w * 0.7} off={off * 0.4} />
        <Plate d={`M${MASTS[0].x + 6},${deckY - MASTS[0].h + 70} L420,-146 L${MASTS[0].x + 10},-140 Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.22} />
        <Plate d={`M${MASTS[0].x + 6},${deckY - MASTS[0].h + 150} L352,-128 L${MASTS[0].x + 14},-120 Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.22} />
        {/* pennant at the main truck, ensign at the stern */}
        <path d={`M${MASTS[1].x},${deckY - MASTS[1].h} Q${MASTS[1].x - 60},${deckY - MASTS[1].h + 4 + Math.sin(a) * 6} ${MASTS[1].x - 120},${deckY - MASTS[1].h + 10}`} stroke={ink.brick} strokeWidth={Math.max(w * 1.2, 6)} fill="none" strokeLinecap="round" />
        <Limb d="M-300,-96 L-330,-170" width={5} color={ink.khaki} w={w * 0.6} off={0} />
        <g transform="translate(-330,-170) scale(-1,1)">
          <FlagCloth side="british" fw={84} wave={bob} w={w} off={off} lod={lod} id={flagId} />
        </g>
        {/* hull */}
        <Plate d={hull} fill={k} w={w} off={0} />
        {!lod && <path d="M-290,-80 L318,-74" stroke={ink.navy2} strokeWidth={w * 0.8} opacity={0.8} />}
        <Plate d={strake} fill={ink.paper} w={w * 0.7} off={off * 0.3} />
        {WARSHIP_PORTS.map(([px, py]) => (
          <g key={px}>
            <rect x={px - 10} y={py - 8} width={20} height={16} fill={k} />
            {/* guns run out: muzzles facing the viewer, ringed in navy2 */}
            {gunsOut && <circle cx={px} cy={py} r={5.5} fill={k} stroke={ink.navy2} strokeWidth={Math.max(w * 0.6, 2.4)} />}
          </g>
        ))}
        {/* stern gallery windows and a figurehead scroll */}
        <path d="M-292,-82 L-268,-84 L-266,-66 L-290,-64Z" fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} />
        <path d="M318,-96 Q340,-104 338,-88 Q330,-80 322,-86" stroke={ink.mustard} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
        {/* the brick boot-topping just above the water */}
        <path d="M-282,-8 L296,-6" stroke={ink.brick} strokeWidth={Math.max(w * 1.4, 7)} opacity={0.85} />
      </g>
      {sea && (
        <g>
          <path
            d={`M-380,${fmt(6 + Math.sin(a) * 3)} ${Array.from({ length: 16 }, (_, i) => `Q${-356 + i * 50},${fmt(-6 + Math.sin(a + i) * 3)} ${-330 + i * 50},${fmt(6 + Math.sin(a + i + 0.5) * 3)}`).join(" ")} L470,60 L-380,60Z`}
            fill={ink.navy2}
            stroke={k}
            strokeWidth={w * 0.8}
            strokeLinejoin="round"
          />
          <path d="M-380,24 L470,24" stroke={ink.paper} strokeWidth={w * 0.5} strokeDasharray="22 26" opacity={0.6} />
          <path d={`M330,-2 Q360,-14 380,0 M346,10 Q376,0 400,12`} stroke={ink.paper} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" opacity={0.85} />
        </g>
      )}
    </g>
  );
};
