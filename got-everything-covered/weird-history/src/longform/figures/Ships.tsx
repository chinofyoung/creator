import React from "react";
import { ink } from "../../kit/palette";
import { titleFont } from "../../kit/fonts";
import { fmt, Limb, Plate } from "../../kit/figures/shared";
import { dirOf, Facing } from "../../kit/figures/pigwar";
import { useInk } from "./lfShared";

/**
 * LF01: a two-masted merchant brig of the 1820s (the Honduras Packet, the Kennersley Castle), broadside, bow to +x.
 * All sail, no funnel, no gun ports: a black hull with a mustard sheer stripe, the ship's name painted on the quarter,
 * square sails on both masts, jibs on the bowsprit, a gaff spanker aft and the red ensign at the stern.
 * x,y = waterline at mid-ship. Scale 1 ≈ 700 px jib-boom to spanker boom, ≈ 500 px waterline to the main truck.
 */

export type SailingShipProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** Name painted on the hull, e.g. "HONDURAS PACKET". Empty string hides it. */
  name?: string;
  /** 0..1 loop: roll, heave and sea ripple. Use (frame / 70) % 1. */
  pitch?: number;
  /** "set" = under sail; "furled" = at anchor (sails bundled on the yards, anchor cable out). Default "set". */
  sails?: "set" | "furled";
  /** Draw a strip of sea over the waterline. Default true. */
  sea?: boolean;
  /** Little settler figures at the rail (dots with hats), 0–8. Default 0. */
  crowd?: number;
};

const MASTS = [
  { x: 110, h: 440 },
  { x: -100, h: 470 },
];

export const SailingShip: React.FC<SailingShipProps> = ({ x, y, scale = 1, facing = "right", name = "", pitch = 0, sails = "set", sea = true, crowd = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const dir = dirOf(facing);
  const k = ink.outline;
  const a = pitch * Math.PI * 2;
  const roll = Math.sin(a) * 1.6;
  const heave = Math.cos(a) * 5;
  const set = sails === "set";

  const hull = "M-270,-96 L-236,-100 L240,-84 Q290,-88 318,-112 L310,-66 Q292,4 220,22 L-240,22 Q-276,-6 -270,-96Z";
  const stripe = "M-262,-74 L306,-64 L302,-52 L-260,-62Z";

  // a square sail between two yards: yTop/yBot, half widths at top and bottom, bellied forward
  const square = (cx: number, yTop: number, yBot: number, ht: number, hb: number, key: string) => (
    <g key={key}>
      <Plate
        d={`M${fmt(cx - ht)},${fmt(yTop)} L${fmt(cx + ht)},${fmt(yTop)} Q${fmt(cx + hb + 12)},${fmt((yTop + yBot) / 2)} ${fmt(cx + hb)},${fmt(yBot)} Q${fmt(cx + 4)},${fmt(yBot - 12)} ${fmt(cx - hb)},${fmt(yBot)} Q${fmt(cx - hb + 12)},${fmt((yTop + yBot) / 2)} ${fmt(cx - ht)},${fmt(yTop)}Z`}
        fill={ink.paper}
        w={w * 0.8}
        off={off * 0.5}
        ht="ht-khaki"
        htOpacity={0.35}
      />
      {!lod && <path d={`M${fmt(cx)},${fmt(yTop + 4)} L${fmt(cx + 4)},${fmt(yBot - 12)}`} stroke={k} strokeWidth={w * 0.3} opacity={0.35} />}
    </g>
  );
  const yard = (cx: number, yy: number, half: number, key: string) => (
    <g key={key}>
      <Limb d={`M${fmt(cx - half)},${fmt(yy)} L${fmt(cx + half)},${fmt(yy)}`} width={6} color={ink.khaki} w={w * 0.5} off={0} />
      {!set && <Limb d={`M${fmt(cx - half + 6)},${fmt(yy + 6)} L${fmt(cx + half - 6)},${fmt(yy + 6)}`} width={12} color={ink.paper} w={w * 0.5} off={0} ht="ht-khaki" htOpacity={0.4} />}
    </g>
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <g transform={`translate(0,${fmt(heave)}) rotate(${fmt(roll)})`}>
        {/* standing rigging: stays and backstays */}
        <g stroke={k} strokeWidth={w * 0.4} fill="none" opacity={0.8}>
          <path d={`M110,-528 L392,-150 M110,-440 L330,-118 M-100,-562 L110,-440 M-100,-562 L-262,-100 M-100,-470 L-262,-96`} />
          {!lod && <path d="M90,-96 L106,-380 M130,-92 L114,-380 M-122,-98 L-104,-400 M-78,-96 L-96,-400" opacity={0.7} />}
        </g>
        {/* masts and bowsprit */}
        {MASTS.map((m) => (
          <Limb key={m.x} d={`M${m.x},-80 L${m.x},${-80 - m.h}`} width={11} color={ink.khaki} w={w * 0.7} off={off * 0.4} ht="ht-khaki" htOpacity={0.4} />
        ))}
        <Limb d="M290,-104 L400,-150" width={9} color={ink.khaki} w={w * 0.7} off={off * 0.4} />
        {/* gaff spanker on the mainmast */}
        {set ? (
          <Plate d="M-110,-400 L-300,-330 L-300,-120 L-110,-126 Q-150,-260 -110,-400Z" fill={ink.paper} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.3} />
        ) : (
          <Limb d="M-110,-130 L-300,-122" width={14} color={ink.paper} w={w * 0.5} off={0} ht="ht-khaki" htOpacity={0.4} />
        )}
        <Limb d="M-108,-128 L-306,-120 M-108,-398 L-292,-336" width={5} color={ink.khaki} w={w * 0.4} off={0} />
        {/* jibs */}
        {set && (
          <g>
            <Plate d="M118,-430 L384,-146 L190,-136Z" fill={ink.paper} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.3} />
            <Plate d="M118,-510 L396,-158 L304,-156 Q220,-300 118,-510Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} ht="ht-khaki" htOpacity={0.2} />
          </g>
        )}
        {/* square sails: course, topsail, topgallant */}
        {MASTS.map((m) => {
          const top = -80 - m.h;
          const ys = [top + 40, top + 120, top + 220, top + 330];
          const halves = [52, 74, 98, 116];
          return (
            <g key={`s${m.x}`}>
              {set && square(m.x, ys[0], ys[1] - 6, halves[0], halves[1] - 6, "tg")}
              {set && square(m.x, ys[1], ys[2] - 6, halves[1], halves[2] - 6, "ts")}
              {set && square(m.x, ys[2], ys[3] - 4, halves[2], halves[3], "c")}
              {ys.slice(0, 3).map((yy, i) => yard(m.x, yy, halves[i] + 6, `y${i}`))}
              <circle cx={m.x} cy={top - 4} r={6} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} />
            </g>
          );
        })}
        {/* red ensign at the spanker gaff */}
        <g transform="translate(-292,-344)">
          <path d="M0,0 L0,-6" stroke={k} strokeWidth={w * 0.4} />
          <Plate d={`M0,-6 Q-30,${fmt(-12 + Math.sin(a) * 4)} -62,-4 L-62,36 Q-30,${fmt(30 + Math.sin(a) * 4)} 0,34Z`} fill={ink.brick} w={w * 0.6} off={off * 0.4} />
          <rect x={-30} y={-4} width={28} height={18} fill={ink.navy} stroke={k} strokeWidth={w * 0.3} />
          {!lod && <path d="M-30,5 L-2,5 M-16,-4 L-16,14" stroke={ink.paper} strokeWidth={4} />}
        </g>
        {/* rail figures */}
        {Array.from({ length: Math.min(8, crowd) }, (_, i) => {
          const cx = -200 + i * 46;
          return (
            <g key={i}>
              <circle cx={cx} cy={-112} r={10} fill={ink.skin} stroke={k} strokeWidth={w * 0.45} />
              <path d={`M${cx - 11},-118 Q${cx},-${i % 2 ? 134 : 128} ${cx + 11},-118Z`} fill={i % 3 === 0 ? ink.mustard : k} stroke={k} strokeWidth={w * 0.3} />
            </g>
          );
        })}
        {/* hull */}
        <Plate d={hull} fill={k} w={w} off={0} />
        <path d="M-236,-100 L240,-84" stroke={ink.khaki} strokeWidth={w * 1.2} />
        <Plate d={stripe} fill={ink.mustard} w={w * 0.5} off={0} />
        {!lod && <path d="M-250,-30 L280,-22" stroke={ink.navy2} strokeWidth={w * 0.6} opacity={0.8} />}
        {/* stern windows */}
        {!lod && [-254, -240].map((sx) => <rect key={sx} x={sx} y={-92} width={8} height={12} fill={ink.mustard} stroke={k} strokeWidth={w * 0.25} />)}
        {name && (
          <text x={-150} y={-12} fontFamily={titleFont} fontSize={34} letterSpacing={3} fill={ink.paper}>
            {name}
          </text>
        )}
        {!set && (
          <g>
            <path d="M300,-70 Q330,-20 340,40" stroke={k} strokeWidth={w * 0.6} fill="none" />
          </g>
        )}
      </g>
      {sea && (
        <g>
          <path d="M-330,6 Q-290,-6 -250,6 T-170,6 T-90,6 T-10,6 T70,6 T150,6 T230,6 T310,6 T390,6 L410,6 L410,44 L-330,44Z" fill={ink.navy} stroke={k} strokeWidth={w * 0.7} />
          <path d="M-330,6 Q-290,-6 -250,6 T-170,6 T-90,6 T-10,6 T70,6 T150,6 T230,6 T310,6 T390,6 L410,6 L410,44 L-330,44Z" fill="url(#ht-navy)" opacity={0.6} />
          <path d={`M${fmt(-300 + Math.sin(a) * 10)},22 Q-260,14 -220,22 M${fmt(-40 + Math.sin(a) * 10)},24 Q0,16 40,24 M${fmt(200 + Math.sin(a) * 10)},20 Q240,12 280,20`} stroke={ink.paper} strokeWidth={w * 0.5} fill="none" opacity={0.75} />
        </g>
      )}
    </g>
  );
};
